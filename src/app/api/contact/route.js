import { NextResponse } from "next/server";
import { askGroq } from "@/lib/groq";
import { COMPANY_CONTEXT } from "@/lib/company-context";

export async function POST(request) {
  try {
    const body = await request.json();
    const { prompt } = body;

    if (!prompt || !prompt.trim()) {
      return NextResponse.json(
        { error: "Prompt is required." },
        { status: 400 }
      );
    }

    const reply = await askGroq(prompt.trim(), COMPANY_CONTEXT);

    return NextResponse.json({ reply }, { status: 200 });
  } catch (error) {
    console.error("Groq API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate response from AI." },
      { status: 500 }
    );
  }
}