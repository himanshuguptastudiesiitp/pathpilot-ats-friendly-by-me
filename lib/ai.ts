import { buildColdEmail, buildInterviewQuestions, buildRoadmap, careerReply, resumeAnalysis } from "@/lib/server-user";

const GOOGLE_MODEL = process.env.GOOGLE_AI_MODEL || process.env.GEMINI_MODEL || "gemini-2.5-flash";
const GOOGLE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GOOGLE_MODEL}:generateContent`;
const OPENAI_URL = "https://api.openai.com/v1/responses";
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-5.4-mini";

type ResumeResult = ReturnType<typeof resumeAnalysis>;
type RoadmapResult = ReturnType<typeof buildRoadmap>;

async function aiResponse(input: string, instructions: string, schema?: object) {
    try {
        const googleText = await googleResponse(input, instructions, schema);
        if (googleText) return googleText;
    } catch (error) {
        console.error("Google AI request failed:", error);
    }

    try {
        return await openAIResponse(input, instructions, schema);
    } catch (error) {
        console.error("OpenAI request failed:", error);
        return null;
    }
}

async function googleResponse(input: string, instructions: string, schema?: object) {
    const apiKey = process.env.GOOGLE_AI_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) return null;

    const prompt = schema
        ? `${instructions}\n\nReturn valid JSON that matches this schema:\n${JSON.stringify(schema)}\n\nUser input:\n${input}`
        : `${instructions}\n\nUser input:\n${input}`;

    const res = await fetch(GOOGLE_URL, {
        method: "POST",
        headers: {
            "x-goog-api-key": apiKey,
            "content-type": "application/json",
        },
        body: JSON.stringify({
            contents: [
                {
                    role: "user",
                    parts: [{ text: prompt }],
                },
            ],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 1200,
                ...(schema ? { responseMimeType: "application/json" } : {}),
            },
        }),
    });

    if (!res.ok) {
        const message = await res.text().catch(() => "");
        console.error("Google AI API error:", res.status, message);
        return null;
    }

    const data = await res.json();
    return data.candidates?.[0]?.content?.parts
        ?.map((part: any) => part.text)
        .filter(Boolean)
        .join("\n") || null;
}

async function openAIResponse(input: string, instructions: string, schema?: object) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return null;

    const body: Record<string, unknown> = {
        model: OPENAI_MODEL,
        instructions,
        input,
        max_output_tokens: 1200,
    };

    if (schema) {
        body.text = {
            format: {
                type: "json_schema",
                name: "career_coach_response",
                schema,
                strict: true,
            },
        };
    }

    const res = await fetch(OPENAI_URL, {
        method: "POST",
        headers: {
            authorization: `Bearer ${apiKey}`,
            "content-type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!res.ok) {
        const message = await res.text().catch(() => "");
        console.error("OpenAI API error:", res.status, message);
        return null;
    }

    const data = await res.json();
    return data.output_text || data.output?.flatMap((item: any) => item.content ?? [])
        .map((content: any) => content.text)
        .filter(Boolean)
        .join("\n") || null;
}

function parseJson<T>(text: string | null, fallback: T): T {
    if (!text) return fallback;

    try {
        return JSON.parse(text) as T;
    } catch {
        const match = text.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
        if (!match) return fallback;

        try {
            return JSON.parse(match[0]) as T;
        } catch {
            return fallback;
        }
    }
}

export async function aiCareerReply(message: string) {
    const fallback = careerReply(message);
    const text = await aiResponse(
        message,
        "You are an AI career coach for college students. Reply in clear, practical Hinglish or English based on the user's language. Keep it under 120 words."
    );

    return text || fallback;
}

export async function aiColdEmail(input: {
    recipientName?: string;
    company?: string;
    role?: string;
    goal?: string;
}) {
    const fallback = buildColdEmail(input);
    const text = await aiResponse(
        JSON.stringify(input),
        "Generate a professional cold email for a college student. Return only the email body with a subject line. Keep it concise and natural."
    );

    return text || fallback;
}

export async function aiResumeAnalysis(fileName: string): Promise<ResumeResult> {
    const fallback = resumeAnalysis(fileName);
    const schema = {
        type: "object",
        additionalProperties: false,
        required: ["score", "strengths", "improvements", "suggestions"],
        properties: {
            score: { type: "number" },
            strengths: { type: "array", items: { type: "string" } },
            improvements: { type: "array", items: { type: "string" } },
            suggestions: { type: "array", items: { type: "string" } },
        },
    };

    const text = await aiResponse(
        `Resume file name: ${fileName}. Create a realistic ATS-style resume analysis for a college project demo.`,
        "Return JSON only. Score must be 0-100. Give exactly 3 strengths, 3 improvements, and 3 suggestions.",
        schema
    );

    return parseJson<ResumeResult>(text, fallback);
}

type InterviewResult = ReturnType<typeof buildInterviewQuestions>;

export async function aiInterviewQuestions(role: string): Promise<InterviewResult> {
  const fallback = buildInterviewQuestions(role);
  const schema = {
    type: "object",
    additionalProperties: false,
    required: ["role", "questions"],
    properties: {
      role: { type: "string" },
      questions: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["question", "category", "tips"],
          properties: {
            question: { type: "string" },
            category: { type: "string" },
            tips: { type: "string" },
          },
        },
      },
    },
  };

  const text = await aiResponse(
    `Target role: ${role || "Software Engineer"}`,
    "Generate 5-7 interview questions for a college student applying to this role. Include behavioral, technical, and closing questions with preparation tips. Return JSON only.",
    schema
  );

  return parseJson<InterviewResult>(text, fallback);
}

export async function aiRoadmap(targetRole: string): Promise<RoadmapResult> {
    const fallback = buildRoadmap(targetRole);
    const schema = {
        type: "array",
        items: {
            type: "object",
            additionalProperties: false,
            required: ["phase", "title", "duration", "items"],
            properties: {
                phase: { type: "string" },
                title: { type: "string" },
                duration: { type: "string" },
                items: { type: "array", items: { type: "string" } },
            },
        },
    };

    const text = await aiResponse(
        `Target role: ${targetRole || "AI Engineer"}`,
        "Create a 4-phase career roadmap for a college student. Return JSON only. Each phase needs 3 practical milestones.",
        schema
    );

    return parseJson<RoadmapResult>(text, fallback);
}
