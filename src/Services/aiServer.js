const API_URL = "http://localhost:3000/api/ai";

export async function askAI(messages, system) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, system }),
  });

  if (!res.ok) {
    throw new Error("Could not reach the AI. Make sure the server is running.");
  }

  const data = await res.json();
  return data.reply;
}