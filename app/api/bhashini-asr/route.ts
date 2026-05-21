import { NextResponse } from "next/server";

const BHASHINI_USER_ID = "c7498f68e189462a9b481bf52821fc07";
const BHASHINI_API_KEY = "3iJFQIcaPKESq4GXy2i7RBW9ZfynCtC0a_GYaiKroZTfhRE_Duj3KveuW50Vv3Eh";
const ASR_ENDPOINT = "https://dhruva-api.bhashini.gov.in/services/inference/asr";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const audioFile = formData.get("audio") as File;

        if (!audioFile) {
            return NextResponse.json({ error: "Audio file required" }, { status: 400 });
        }

        // Convert to buffer
        const arrayBuffer = await audioFile.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64Audio = buffer.toString("base64");

        const payload = {
            pipelineTasks: [
                {
                    taskType: "asr",
                    config: {
                        language: {
                            sourceLanguage: "en"
                        },
                        transcriptionFormat: "transcript",
                        audioFormat: "wav",
                        samplingRate: 16000,
                        model: "saarika:v1"
                    },
                    input: {
                        source: base64Audio
                    }
                }
            ],
            inferenceId: `infer_${Date.now()}`
        };

        const response = await fetch(ASR_ENDPOINT, {
            method: "POST",
            headers: {
                "Authorization": BHASHINI_API_KEY,
                "userId": BHASHINI_USER_ID,
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("ASR Error:", response.status, errorText);
            return NextResponse.json({
                error: "Speech recognition failed",
                details: errorText
            }, { status: response.status });
        }

        const data = await response.json();

        // Parse response - Bhashini returns in different format
        let transcription = "";
        if (data?.pipelineResponse?.[0]?.output) {
            transcription = data.pipelineResponse[0].output[0]?.source || "";
        } else if (data?.output?.[0]?.source) {
            transcription = data.output[0].source;
        }

        return NextResponse.json({ text: transcription, raw: data });
    } catch (error: any) {
        console.error("ASR Exception:", error);
        return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
    }
}