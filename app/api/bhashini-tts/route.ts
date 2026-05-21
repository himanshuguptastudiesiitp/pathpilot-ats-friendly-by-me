import { NextResponse } from "next/server";

const BHASHINI_USER_ID = "c7498f68e189462a9b481bf52821fc07";
const BHASHINI_API_KEY = "3iJFQIcaPKESq4GXy2i7RBW9ZfynCtC0a_GYaiKroZTfhRE_Duj3KveuW50Vv3Eh";
const TTS_ENDPOINT = "https://dhruva-api.bhashini.gov.in/services/inference/tts";

export async function POST(req: Request) {
    try {
        const { text } = await req.json();
        if (!text?.trim()) {
            return NextResponse.json({ error: "Text is required" }, { status: 400 });
        }

        const response = await fetch(TTS_ENDPOINT, {
            method: "POST",
            headers: {
                "Authorization": BHASHINI_API_KEY,
                "userId": BHASHINI_USER_ID,
                "Accept": "audio/wav",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                input: {
                    text: text
                },
                config: {
                    language: "en",
                    gender: "female",
                    format: "wav",
                    samplingRate: 16000
                }
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("TTS Error:", response.status, errorText);
            return NextResponse.json({ error: "Text to speech failed" }, { status: response.status });
        }

        const audioBuffer = await response.arrayBuffer();
        const base64Audio = Buffer.from(audioBuffer).toString("base64");

        return NextResponse.json({ audio: base64Audio, format: "wav" });
    } catch (error: any) {
        console.error("TTS Exception:", error);
        return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
    }
}