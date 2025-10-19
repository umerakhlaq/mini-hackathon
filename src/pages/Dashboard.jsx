import { useState, useEffect, useRef } from "react";
import OpenAI from "openai";
import { jsPDF } from "jspdf";
import { supabase } from "../Supabase";
import {
  FaPaperPlane,
  FaPlus,
  FaSignOutAlt,
  FaRedo,
  FaFilePdf,
  FaBrain,
  FaHistory,
  FaUser,
  FaRobot,
  FaDownload,
  FaTrash
} from "react-icons/fa";
import { useAuth } from "../AuthContext";

export default function ChatApp() {
  const { user } = useAuth();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);

  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true,
  });

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🧠 Fetch chat history from Supabase
  useEffect(() => {
    if (user) fetchHistory();
  }, [user]);

  const fetchHistory = async () => {
    const { data, error } = await supabase
      .from("ideas")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error && data) {
      const grouped = Object.values(
        data.reduce((acc, item) => {
          if (!acc[item.conversation_id]) acc[item.conversation_id] = [];
          acc[item.conversation_id].push(item);
          return acc;
        }, {})
      );
      setHistory(grouped);
    } else {
      console.error("Fetch Error:", error?.message);
    }
  };

  // 🚀 Send Message
  const handleSend = async () => {
    if (!input.trim()) return;
    if (!user || !user.id) {
      alert("User not logged in!");
      return;
    }

    const newMessage = { role: "user", content: input };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: updatedMessages,
      });

      const aiReply = response.choices[0].message.content;
      const newAiMsg = { role: "assistant", content: aiReply };
      const finalMsgs = [...updatedMessages, newAiMsg];
      setMessages(finalMsgs);

      const convoId = conversationId || Date.now().toString();
      setConversationId(convoId);

      const { data, error } = await supabase
        .from("ideas")
        .insert([
          {
            user_id: user.id,
            conversation_id: convoId,
            user_input: input,
            ai_output: aiReply,
          },
        ])
        .select();

      if (error) console.error("Supabase Insert Error:", error.message);
      else console.log("Saved:", data);

      fetchHistory();
    } catch (err) {
      console.error("AI Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔁 Regenerate (replace same AI reply)
  const handleRegenerate = async (index) => {
    const userMessage = messages[index - 1];
    if (!userMessage || userMessage.role !== "user") return;

    setLoading(true);
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: messages.slice(0, index + 1),
      });

      const aiReply = response.choices[0].message.content;

      const updated = [...messages];
      updated[index] = { role: "assistant", content: aiReply };
      setMessages(updated);

      await supabase
        .from("ideas")
        .update({ ai_output: aiReply })
        .eq("conversation_id", conversationId)
        .eq("user_input", userMessage.content);

      console.log("Regenerated and updated!");
    } catch (err) {
      console.error("Regenerate Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 📄 Download single message as PDF
  const handleDownloadPDF = (userMsg, aiMsg) => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(41, 98, 255);
    doc.text("PitchCraft AI Conversation", 20, 20);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);

    const userText = `You:\n${userMsg}`;
    const aiText = `AI Assistant:\n${aiMsg}`;

    const userLines = doc.splitTextToSize(userText, 170);
    const aiLines = doc.splitTextToSize(aiText, 170);

    doc.text(userLines, 20, 40);
    doc.text(aiLines, 20, 40 + (userLines.length * 7) + 10);

    doc.save("PitchCraft_Conversation.pdf");
  };

  // 🗑️ Delete conversation
  const handleDeleteConversation = async (conversationId) => {
    if (window.confirm("Are you sure you want to delete this conversation?")) {
      const { error } = await supabase
        .from("ideas")
        .delete()
        .eq("conversation_id", conversationId);

      if (error) {
        console.error("Delete Error:", error.message);
      } else {
        fetchHistory();
        if (conversationId === conversationId) {
          setMessages([]);
          setConversationId(null);
        }
      }
    }
  };

  // 🕘 Select old conversation
  const handleSelectHistory = (convo) => {
    setConversationId(convo[0].conversation_id);
    const formatted = convo
      .map((msg) => [
        { role: "user", content: msg.user_input },
        { role: "assistant", content: msg.ai_output },
      ])
      .flat();
    setMessages(formatted.reverse());
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  // New conversation
  const handleNewConversation = () => {
    setMessages([]);
    setConversationId(null);
    setInput("");
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-indigo-600 p-2 rounded-lg"
      >
        <FaHistory />
      </button>

      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 fixed md:relative w-80 bg-white/10 backdrop-blur-lg border-r border-white/20 p-6 space-y-6 overflow-y-auto z-40 h-full`}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-cyan-400 to-blue-500 p-2 rounded-lg">
              <FaBrain className="text-white text-xl" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">PitchCraft AI</h1>
              <p className="text-xs text-gray-300">AI Assistant</p>
            </div>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* User Info */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-full">
              <FaUser className="text-white text-sm" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user?.email}
              </p>
              <p className="text-xs text-gray-400">Welcome back!</p>
            </div>
          </div>
        </div>

        {/* New Chat Button */}
        <button
          onClick={handleNewConversation}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-xl font-medium transition-all duration-300 shadow-lg"
        >
          <FaPlus className="text-white" />
          <span>New Conversation</span>
        </button>

        {/* History Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
              Conversation History
            </h2>
            <FaHistory className="text-gray-400 text-sm" />
          </div>

          <div className="space-y-2">
            {history.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <FaBrain className="text-3xl mx-auto mb-2 opacity-50" />
                <p className="text-sm">No conversations yet</p>
                <p className="text-xs">Start chatting to see history</p>
              </div>
            ) : (
              history.map((convo, i) => (
                <div
                  key={i}
                  className="group relative bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 transition-all duration-300 cursor-pointer"
                  onClick={() => handleSelectHistory(convo)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {convo[0]?.user_input.slice(0, 40)}...
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {convo.length} messages • {new Date(convo[0]?.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteConversation(convo[0].conversation_id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-400 transition-all duration-300"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Logout Button */}
        <div className="pt-4 border-t border-white/10">
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              window.location.reload();
            }}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-200 hover:text-white rounded-xl font-medium transition-all duration-300"
          >
            <FaSignOutAlt />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full">
        {/* Chat Header */}
        <div className="bg-white/5 backdrop-blur-lg border-b border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-green-400 to-blue-500 p-2 rounded-lg">
                <FaRobot className="text-white text-lg" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">AI Assistant</h2>
                <p className="text-xs text-gray-400">Ready to help you craft perfect pitches</p>
              </div>
            </div>
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors"
            >
              <FaHistory />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-slate-900/50 to-purple-900/50">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6 rounded-2xl shadow-2xl">
                <FaBrain className="text-white text-4xl" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">Welcome to PitchCraft AI</h3>
                <p className="text-gray-300 max-w-md">
                  Start a conversation to get AI-powered assistance with your pitch ideas,
                  business plans, and creative projects.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl">
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="text-cyan-400 text-lg font-bold mb-2">💡 Ideas</div>
                  <p className="text-sm text-gray-300">Brainstorm creative concepts</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="text-purple-400 text-lg font-bold mb-2">🚀 Pitches</div>
                  <p className="text-sm text-gray-300">Craft compelling pitches</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="text-green-400 text-lg font-bold mb-2">📈 Strategy</div>
                  <p className="text-sm text-gray-300">Develop business strategies</p>
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
              >
                <div className={`flex space-x-3 max-w-4xl ${msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className={`p-2 rounded-lg ${msg.role === "user"
                        ? "bg-gradient-to-r from-purple-500 to-pink-500"
                        : "bg-gradient-to-r from-green-400 to-blue-500"
                      }`}>
                      {msg.role === "user" ? (
                        <FaUser className="text-white text-sm" />
                      ) : (
                        <FaRobot className="text-white text-sm" />
                      )}
                    </div>
                  </div>

                  {/* Message Content */}
                  <div className="flex-1">
                    <div
                      className={`p-4 rounded-2xl backdrop-blur-lg border ${msg.role === "user"
                          ? "bg-gradient-to-r from-indigo-500 to-purple-600 border-indigo-400/30 text-white"
                          : "bg-white/10 border-white/20 text-white"
                        }`}
                    >
                      <div className="whitespace-pre-line">{msg.content}</div>
                    </div>

                    {/* Action Buttons for AI Messages */}
                    {msg.role === "assistant" && (
                      <div className="flex space-x-2 mt-3">
                        <button
                          onClick={() => handleRegenerate(i)}
                          disabled={loading}
                          className="flex items-center space-x-2 px-3 py-2 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-200 rounded-lg text-sm font-medium transition-all duration-300 disabled:opacity-50"
                        >
                          <FaRedo size={12} />
                          <span>Regenerate</span>
                        </button>
                        <button
                          onClick={() =>
                            handleDownloadPDF(messages[i - 1]?.content, msg.content)
                          }
                          className="flex items-center space-x-2 px-3 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-200 rounded-lg text-sm font-medium transition-all duration-300"
                        >
                          <FaFilePdf size={12} />
                          <span>Export PDF</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Loading Indicator */}
          {loading && (
            <div className="flex justify-start space-x-3">
              <div className="flex-shrink-0">
                <div className="bg-gradient-to-r from-green-400 to-blue-500 p-2 rounded-lg">
                  <FaRobot className="text-white text-sm" />
                </div>
              </div>
              <div className="bg-white/10 border border-white/20 rounded-2xl p-4 backdrop-blur-lg">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white/5 backdrop-blur-lg border-t border-white/10 p-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex space-x-4">
              <div className="flex-1">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-400 px-4 py-3 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 backdrop-blur-lg"
                  placeholder="Type your message... (Press Enter to send)"
                  disabled={loading}
                />
              </div>
              <button
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg flex items-center space-x-2 disabled:cursor-not-allowed"
              >
                <FaPaperPlane />
                <span>Send</span>
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              PitchCraft AI • Powered by OpenAI GPT-4 • Your creative assistant
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}