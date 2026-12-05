import Groq from "groq-sdk";

export async function askGroq(prompt, systemInstruction = "") {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not set in .env.local");
  }

  if (!prompt || typeof prompt !== "string") {
    throw new Error("A valid prompt string is required.");
  }

  const groq = new Groq({ apiKey });

  const messages = [];

  if (systemInstruction) {
    messages.push({
      role: "system",
      content: systemInstruction,
    });
  }

  messages.push({
    role: "user",
    content: prompt,
  });

  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    messages,
    temperature: 0.7,
    max_tokens: 1024,
  });

  return completion.choices[0]?.message?.content || "";
}