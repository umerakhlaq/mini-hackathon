
// export async function sendToOpenAI(input) {
//     const prompt = `
// I want the AI to respond exactly in the context of the user's question.
// If it's about coding, reply with relevant code.
// If it's casual, respond naturally and shortly.

// User Message: "${input}"
// `;

//     const res = await fetch("https://api.openai.com/v1/chat/completions", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
//         },
//         body: JSON.stringify({
//             model: "gpt-4o-mini",
//             messages: [{ role: "user", content: prompt }],
//         }),
//     });

//     const data = await res.json();

//     if (!res.ok) {
//         throw new Error(data.error?.message || "OpenAI API Error");
//     }

//     return data.choices?.[0]?.message?.content || "No response";
// }


// export async function sendToOpenAI(userInput) {
//     const prompt = `
//  I want the AI to respond exactly in the context of the user's question.
//  If it's about coding, reply with relevant code.
//  If it's casual, respond naturally and shortly.


//   `;

//     const res = await fetch("https://api.openai.com/v1/chat/completions", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
//         },
//         body: JSON.stringify({
//             model: "gpt-4o-mini",
//             messages: [{ role: "user", content: prompt }],
//         }),
//     });

//     const data = await res.json();
//     return data.choices?.[0]?.message?.content || "No response";
// }
