import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// Lazy-initialize the client so build-time collection doesn't fail
// when OPENAI_API_KEY is not yet set.
function getClient(): OpenAI {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }
  return new OpenAI({
    baseURL: process.env.OPENAI_BASE_URL,
    apiKey: process.env.OPENAI_API_KEY,
  });
}

export async function POST(req: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured. Please add it to your .env.local file." },
      { status: 500 }
    );
  }

  const openai = getClient();

  let body: { role?: string; question?: string; answer?: string };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { role, question, answer } = body;

  if (!role || !question || !answer) {
    return NextResponse.json(
      { error: "Missing required fields: role, question, answer." },
      { status: 400 }
    );
  }

  if (answer.trim().length < 10) {
    return NextResponse.json(
      { error: "Answer is too short to evaluate. Please provide a more detailed response." },
      { status: 400 }
    );
  }

  const systemPrompt = `You are an expert interview coach specializing in ${role} interviews.
Your job is to evaluate a candidate's spoken answer to an interview question and provide constructive, actionable feedback.

You must respond with valid JSON only (no markdown, no code blocks) matching this exact structure:
{
  "score": <integer 1-10>,
  "summary": "<one sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", ...],
  "weaknesses": ["<weakness 1>", "<weakness 2>", ...],
  "improvements": ["<improvement tip 1>", "<improvement tip 2>", ...]
}

Evaluation criteria:
- Relevance: Does the answer actually address the question?
- Clarity: Is the answer well-structured and easy to follow?
- Depth: Does the answer show genuine knowledge and experience?
- Conciseness: Is the answer appropriately concise without being too brief?
- Use of examples: Does the candidate use specific examples or the STAR method where appropriate?

Provide 2-4 items for strengths, weaknesses, and improvements. Be specific and constructive.`;

  const userPrompt = `Role: ${role}
Question: ${question}
Candidate's Answer: ${answer}

Please evaluate this answer and return your assessment as JSON.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.4,
      max_tokens: 800,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: "No response from AI." }, { status: 500 });
    }

    const parsed = JSON.parse(content);

    // Validate the structure
    if (
      typeof parsed.score !== "number" ||
      typeof parsed.summary !== "string" ||
      !Array.isArray(parsed.strengths) ||
      !Array.isArray(parsed.weaknesses) ||
      !Array.isArray(parsed.improvements)
    ) {
      return NextResponse.json({ error: "Invalid response format from AI." }, { status: 500 });
    }

    return NextResponse.json({
      score: Math.min(10, Math.max(1, Math.round(parsed.score))),
      summary: parsed.summary,
      strengths: parsed.strengths.slice(0, 4),
      weaknesses: parsed.weaknesses.slice(0, 4),
      improvements: parsed.improvements.slice(0, 4),
    });
  } catch (err) {
    console.error("OpenAI evaluation error:", err);
    if (err instanceof OpenAI.APIError) {
      return NextResponse.json(
        { error: `OpenAI API error: ${err.message}` },
        { status: err.status ?? 500 }
      );
    }
    return NextResponse.json({ error: "Failed to evaluate answer." }, { status: 500 });
  }
}
