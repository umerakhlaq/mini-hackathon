import { useState } from "react";
import OpenAI from "openai";

function App() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY,
        dangerouslyAllowBrowser: true, // sirf testing ke liye
      });

      const prompt = `Generate a creative startup name, tagline, and short pitch for this idea: "${idea}"`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      });

      setResult(response.choices[0].message.content);
    } catch (error) {
      console.error("Error:", error);
      alert("AI request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>🚀 PitchCraft AI (OpenAI Demo)</h1>
      <textarea
        rows="4"
        placeholder="Describe your startup idea..."
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate Pitch"}
      </button>

      {result && (
        <div style={{ marginTop: "20px", whiteSpace: "pre-line" }}>
          <h2>Result:</h2>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default App;
