import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/configs/supabase";
import { aiInterviewQuestions } from "@/lib/ai";
import { getServerAppUser } from "@/lib/server-user";

export async function GET() {
    try {
        const user = await getServerAppUser();
        if (!user) return NextResponse.json([]);

        const { data, error } = await supabaseAdmin
            .from("interview_questions")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Interview history load failed:", error.message);
            return NextResponse.json([]);
        }

        return NextResponse.json(data ?? []);
    } catch (error: any) {
        console.error("Interview history unavailable:", error);
        return NextResponse.json([]);
    }
}

export async function POST(req: Request) {
    try {
        const { role } = await req.json();
        if (!role?.trim()) {
            return NextResponse.json({ error: "Target role is required" }, { status: 400 });
        }

        const user = await getServerAppUser().catch(() => null);
        const result = await aiInterviewQuestions(role);

        const response = {
            target_role: role.trim(),
            questions: result.questions,
            saved: false,
        };

        if (!user) {
            return NextResponse.json(response, { status: 200 });
        }

        const { data, error } = await supabaseAdmin
            .from("interview_questions")
            .insert({
                user_id: user.id,
                target_role: role.trim(),
                questions: result.questions,
            })
            .select("*")
            .single();

        if (error) {
            console.error("Interview save failed:", error.message);
            return NextResponse.json(response, { status: 200 });
        }

        return NextResponse.json(data, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error?.message || "Server error" }, { status: 500 });
    }
}
