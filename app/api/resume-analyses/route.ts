import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/configs/supabase";
import { aiResumeAnalysis } from "@/lib/ai";
import { getServerAppUser } from "@/lib/server-user";

export async function GET() {
    try {
        const user = await getServerAppUser();
        if (!user) return NextResponse.json([]);

        const { data, error } = await supabaseAdmin
            .from("resume_analyses")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Resume history load failed:", error.message);
            return NextResponse.json([]);
        }

        return NextResponse.json(data ?? []);
    } catch (error: any) {
        console.error("Resume history unavailable:", error);
        return NextResponse.json([]);
    }
}

export async function POST(req: Request) {
    try {
        const { fileName } = await req.json();
        if (!fileName?.trim()) {
            return NextResponse.json({ error: "File name is required" }, { status: 400 });
        }

        const user = await getServerAppUser().catch((error) => {
            console.error("Resume user lookup failed:", error);
            return null;
        });
        const result = await aiResumeAnalysis(fileName);

        const response = {
            file_name: fileName.trim(),
            score: result.score,
            strengths: result.strengths,
            improvements: result.improvements,
            suggestions: result.suggestions,
            saved: false,
        };

        if (!user) {
            return NextResponse.json(response, { status: 200 });
        }

        const { data, error } = await supabaseAdmin
            .from("resume_analyses")
            .insert({
                user_id: user.id,
                file_name: fileName.trim(),
                score: result.score,
                strengths: result.strengths,
                improvements: result.improvements,
                suggestions: result.suggestions,
            })
            .select("*")
            .single();

        if (error) {
            console.error("Resume analysis save failed:", error.message);
            return NextResponse.json(response, { status: 200 });
        }

        return NextResponse.json(data, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error?.message || "Server error" }, { status: 500 });
    }
}
