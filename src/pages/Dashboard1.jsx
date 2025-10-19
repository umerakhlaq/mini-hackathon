// OPEN AI KA CODE SAHI HAI START 

// import { useState } from "react";
// import OpenAI from "openai";

// export default function PitchCraft() {
//   const [idea, setIdea] = useState("");
//   const [history, setHistory] = useState([]); // store all chats
//   const [activeIndex, setActiveIndex] = useState(null); // selected chat
//   const [loading, setLoading] = useState(false);

//   const handleGenerate = async () => {
//     if (!idea.trim()) return;
//     setLoading(true);
//     try {
//       const openai = new OpenAI({
//         apiKey: import.meta.env.VITE_OPENAI_API_KEY,
//         dangerouslyAllowBrowser: true, // testing only
//       });

//       const prompt = `Generate a creative startup name, tagline, and short pitch for this idea: "${idea}"`;

//       const response = await openai.chat.completions.create({
//         model: "gpt-4o-mini",
//         messages: [{ role: "user", content: prompt }],
//       });

//       const aiResponse = response.choices[0].message.content;

//       const newChat = { id: Date.now(), idea, response: aiResponse };
//       setHistory((prev) => [newChat, ...prev]);
//       setActiveIndex(0);
//       setIdea("");
//     } catch (err) {
//       console.error(err);
//       alert("AI request failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const activeChat = history[activeIndex] || null;

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar */}
//       <div className="w-64 bg-gray-900 text-white flex flex-col">
//         <div className="p-4 font-semibold text-lg border-b border-gray-700">
//           PitchCraft AI
//         </div>
//         <div className="flex-1 overflow-y-auto">
//           {history.length === 0 ? (
//             <p className="text-gray-400 text-sm p-4">No history yet</p>
//           ) : (
//             history.map((chat, index) => (
//               <div
//                 key={chat.id}
//                 onClick={() => setActiveIndex(index)}
//                 className={`p-3 cursor-pointer border-b border-gray-800 ${
//                   index === activeIndex
//                     ? "bg-gray-800"
//                     : "hover:bg-gray-700 transition"
//                 }`}
//               >
//                 <p className="truncate text-sm text-gray-200">{chat.idea}</p>
//               </div>
//             ))
//           )}
//         </div>
//         <div className="p-4 border-t border-gray-700 text-center text-sm text-gray-400">
//           © PitchCraft AI
//         </div>
//       </div>

//       {/* Main Area */}
//       <div className="flex-1 flex flex-col">
//         <div className="flex-1 p-8 overflow-y-auto">
//           {activeChat ? (
//             <div>
//               <h2 className="text-xl font-semibold mb-2 text-gray-800">
//                 💡 Your Idea:
//               </h2>
//               <p className="mb-6 text-gray-700 bg-gray-50 p-3 rounded-lg">
//                 {activeChat.idea}
//               </p>

//               <h2 className="text-xl font-semibold mb-2 text-gray-800">
//                 🤖 AI Response:
//               </h2>
//               <p className="whitespace-pre-line bg-white p-4 rounded-lg shadow text-gray-800">
//                 {activeChat.response}
//               </p>
//             </div>
//           ) : (
//             <div className="text-gray-400 text-center mt-40">
//               💬 Start by describing your startup idea...
//             </div>
//           )}
//         </div>

//         {/* Input Area */}
//         <div className="p-4 border-t bg-white">
//           <div className="flex space-x-2">
//             <textarea
//               rows="2"
//               value={idea}
//               onChange={(e) => setIdea(e.target.value)}
//               placeholder="Describe your startup idea..."
//               className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//             <button
//               onClick={handleGenerate}
//               disabled={loading}
//               className={`px-4 py-2 rounded-lg text-white ${
//                 loading
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-indigo-600 hover:bg-indigo-700 transition"
//               }`}
//             >
//               {loading ? "Generating..." : "Generate"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// OPEN AI KA CODE SAHI HAI END



// import { useState } from "react";
// import OpenAI from "openai";

// export default function PitchCraft() {
//   const [idea, setIdea] = useState("");
//   const [history, setHistory] = useState([]);
//   const [activeIndex, setActiveIndex] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleGenerate = async () => {
//     if (!idea.trim()) return;
//     setLoading(true);
//     try {
//       const openai = new OpenAI({
//         apiKey: import.meta.env.VITE_OPENAI_API_KEY,
//         dangerouslyAllowBrowser: true,
//       });

//       const prompt = `text: You are a startup pitch assistant.
//         Task: Generate a startup name, tagline, short pitch and website landing page content for the following business idea.
// If the text does not sound like a business idea, answer to text in a natural tone not more than a line and at the end, just add: "Please provide your business idea."

// Business Idea: ${idea} `

//       const response = await openai.chat.completions.create({
//         model: "gpt-4o-mini",
//         messages: [{ role: "user", content: prompt }],
//       });

//       const aiResponse = response.choices[0].message.content;

//       const newChat = { id: Date.now(), idea, response: aiResponse };
//       setHistory((prev) => [newChat, ...prev]);
//       setActiveIndex(0);
//       setIdea("");
//     } catch (err) {
//       console.error(err);
//       alert("AI request failed. Check API key or network.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const activeChat = history[activeIndex] || null;

//   return (
//     <div className="flex h-screen bg-gradient-to-br from-indigo-50 to-white text-gray-900">
//       {/* Sidebar */}
//       <div className="w-72 bg-gray-900 text-white flex flex-col shadow-xl">
//         <div className="p-5 font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600">
//           PitchCraft 🚀
//         </div>
//         <div className="flex-1 overflow-y-auto custom-scrollbar">
//           {history.length === 0 ? (
//             <p className="text-gray-400 text-sm p-5">
//               No saved pitches yet. Start by typing your idea!
//             </p>
//           ) : (
//             history.map((chat, index) => (
//               <div
//                 key={chat.id}
//                 onClick={() => setActiveIndex(index)}
//                 className={`p - 3 cursor - pointer transition - all ${index === activeIndex
//                     ? "bg-indigo-600"
//                     : "hover:bg-gray-800 border-b border-gray-800"
//                   } `}
//               >
//                 <p className="truncate text-sm font-medium">
//                   {chat.idea || "Untitled Idea"}
//                 </p>
//               </div>
//             ))
//           )}
//         </div>
//         <div className="p-3 border-t border-gray-700 text-center text-xs text-gray-400">
//           © 2025 PitchCraft AI
//         </div>
//       </div>

//       {/* Main Area */}
//       <div className="flex-1 flex flex-col">
//         {/* Header */}
//         <div className="border-b bg-white/70 backdrop-blur-md p-4 shadow-sm flex justify-between items-center">
//           <h1 className="font-semibold text-xl text-gray-800">
//             AI Startup Pitch Generator
//           </h1>
//           <span className="text-sm text-gray-500">
//             Build startup pitches in seconds ⚡
//           </span>
//         </div>

//         {/* Output Section */}
//         <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
//           {activeChat ? (
//             <div className="space-y-6 animate-fadeIn">
//               <div className="bg-white p-6 rounded-2xl shadow-md border">
//                 <h2 className="text-lg font-semibold mb-2 text-indigo-700">
//                   💡 Your Idea
//                 </h2>
//                 <p className="text-gray-700">{activeChat.idea}</p>
//               </div>

//               <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl shadow-inner border">
//                 <h2 className="text-lg font-semibold mb-3 text-indigo-700">
//                   🤖 AI-Generated Pitch
//                 </h2>
//                 <pre className="whitespace-pre-wrap text-gray-800 leading-relaxed">
//                   {activeChat.response}
//                 </pre>
//               </div>
//             </div>
//           ) : (
//             <div className="text-center text-gray-400 mt-32 text-lg">
//               💬 Describe your startup idea to get started...
//             </div>
//           )}
//         </div>

//         {/* Input Section */}
//         <div className="p-4 border-t bg-white/80 backdrop-blur-md">
//           <div className="flex space-x-2">
//             <textarea
//               rows="2"
//               value={idea}
//               onChange={(e) => setIdea(e.target.value)}
//               placeholder="Describe your startup idea... (e.g. an app that connects students with mentors)"
//               className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
//             />
//             <button
//               onClick={handleGenerate}
//               disabled={loading}
//               className={`px - 6 py - 2.5 rounded - xl font - semibold text - white shadow ${loading
//                   ? "bg-gray-400 cursor-not-allowed"
//                   : "bg-indigo-600 hover:bg-indigo-700 transition"
//                 } `}
//             >
//               {loading ? "Generating..." : "✨ Generate"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// OPEN AI CODE BILKU SAHI HAI START 

// import { useState, useRef, useEffect } from "react";
// import OpenAI from "openai";

// export default function PitchCraft() {
//   const [messages, setMessages] = useState([]); // single chat thread
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const messagesEndRef = useRef(null);

//   // scroll to bottom after each message
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleSend = async () => {
//     if (!input.trim()) return;
//     const userMessage = { role: "user", content: input };
//     setMessages((prev) => [...prev, userMessage]);
//     setLoading(true);

//     try {
//       const openai = new OpenAI({
//         apiKey: import.meta.env.VITE_OPENAI_API_KEY,
//         dangerouslyAllowBrowser: true,
//       });

//       // smarter prompt for conversation + startup ideas
//       const prompt = `
// I want the AI to respond according to my question. If I ask about React, it should give me React code. If I ask about a specific programming language, it should answer in that language. Basically, I want responses that exactly match the context of my question.

// Startup Name:
// Tagline:
// Pitch:

// If the message is casual or a question, respond naturally in a conversational tone.
// Keep responses short and friendly.

// User Message: "${input}"
// `;

//       const response = await openai.chat.completions.create({
//         model: "gpt-4o-mini",
//         messages: [{ role: "user", content: prompt }],
//       });

//       const aiText = response.choices[0].message.content.trim();
//       const aiMessage = { role: "assistant", content: aiText };
//       setMessages((prev) => [...prev, aiMessage]);
//       setInput("");
//     } catch (err) {
//       console.error(err);
//       setMessages((prev) => [
//         ...prev,
//         {
//           role: "assistant",
//           content:
//             "⚠️ Something went wrong while generating the pitch. Please check your API key or network.",
//         },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSend();
//     }
//   };

//   return (
//     <div className="flex flex-col h-screen bg-gradient-to-br from-indigo-50 to-white">
//       {/* Header */}
//       <header className="p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow">
//         <h1 className="text-2xl font-bold">PitchCraft 💡</h1>
//         <p className="text-sm opacity-80">
//           Your AI Startup Partner – Chat Style 🚀
//         </p>
//       </header>

//       {/* Chat Section */}
//       <div className="flex-1 overflow-y-auto p-6 space-y-4">
//         {messages.length === 0 && (
//           <div className="text-center text-gray-400 mt-20">
//             👋 Start by saying hello or describing your startup idea!
//           </div>
//         )}

//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             className={`flex ${
//               msg.role === "user" ? "justify-end" : "justify-start"
//             }`}
//           >
//             <div
//               className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
//                 msg.role === "user"
//                   ? "bg-indigo-600 text-white rounded-br-none"
//                   : "bg-white border text-gray-800 rounded-bl-none"
//               }`}
//             >
//               <p className="whitespace-pre-wrap">{msg.content}</p>
//             </div>
//           </div>
//         ))}
//         <div ref={messagesEndRef} />
//       </div>

//       {/* Input Area */}
//       <div className="p-4 border-t bg-white backdrop-blur-md">
//         <div className="flex space-x-2">
//           <textarea
//             rows="1"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={handleKeyPress}
//             placeholder="Type your message or startup idea..."
//             className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
//           />
//           <button
//             onClick={handleSend}
//             disabled={loading}
//             className={`px-5 py-2.5 rounded-xl font-semibold text-white transition ${
//               loading
//                 ? "bg-gray-400 cursor-not-allowed"
//                 : "bg-indigo-600 hover:bg-indigo-700"
//             }`}
//           >
//             {loading ? "Thinking..." : "Send"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


// OPEN AI CODE BILKU SAHI HAI END







import { useState, useEffect } from "react";

export default function PitchCraft() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chats, setChats] = useState([]); // all saved chats
  const [activeChat, setActiveChat] = useState(null); // current chat id

  // send message to OpenAI using fetch
  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const prompt = `
I want the AI to respond exactly in the context of the user's question.
If it's about coding, reply with relevant code.
If it's casual, respond naturally and shortly.


User Message: "${input}"
`;

      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await res.json();
      const aiReply = data.choices?.[0]?.message?.content || "No response";
      const aiMessage = { role: "assistant", content: aiReply };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Something went wrong. Try again!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // create new chat & save old one in history
  const handleNewChat = () => {
    if (messages.length > 0) {
      const chatTitle = messages[0]?.content.slice(0, 25) || "Untitled Chat";
      const newChat = {
        id: Date.now(),
        title: chatTitle,
        messages,
      };
      setChats((prev) => [newChat, ...prev]);
    }
    setMessages([]);
    setActiveChat(null);
  };

  // load chat history when clicked
  const handleLoadChat = (chat) => {
    setMessages(chat.messages);
    setActiveChat(chat.id);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar for history */}
      <aside className="w-64 bg-white border-r shadow-sm flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-lg font-bold text-indigo-600">PitchCraft 💡</h2>
          <button
            onClick={handleNewChat}
            className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-indigo-700"
          >
            New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.length === 0 ? (
            <p className="text-gray-400 text-center mt-8">No history yet</p>
          ) : (
            chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => handleLoadChat(chat)}
                className={`w-full text-left px-4 py-2 hover:bg-indigo-50 ${
                  chat.id === activeChat ? "bg-indigo-100 text-indigo-700" : ""
                }`}
              >
                {chat.title}
              </button>
            ))
          )}
        </div>
      </aside>

      {/* Main Chat Window */}
      <main className="flex-1 flex flex-col">
        {/* Chat Header */}
        <header className="p-4 bg-indigo-600 text-white flex justify-between items-center shadow">
          <h1 className="font-semibold">
            {activeChat
              ? chats.find((c) => c.id === activeChat)?.title
              : "New Conversation"}
          </h1>
          {loading && (
            <span className="text-sm opacity-75 animate-pulse">Thinking...</span>
          )}
        </header>

        {/* Messages Section */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-br from-indigo-50 to-white">
          {messages.length === 0 ? (
            <div className="text-gray-400 text-center mt-20">
              👋 Start a new chat or load a previous one!
            </div>
          ) : (
            messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2 shadow ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-white border text-gray-800 rounded-bl-none"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t bg-white flex space-x-2">
          <textarea
            rows="1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 resize-none"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className={`px-5 py-2 rounded-xl font-semibold text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
      </main>
    </div>
  );
}

