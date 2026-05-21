import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/configs/supabase";
import { aiCareerReply } from "@/lib/ai";
import { getServerAppUser } from "@/lib/server-user";

export async function GET() {
    try {
        const user = await getServerAppUser();
        if (!user) return NextResponse.json([]);

        const { data, error } = await supabaseAdmin
            .from("chat_messages")
            .select("id,role,content,created_at")
            .eq("user_id", user.id)
            .order("created_at", { ascending: true });

        if (error) {
            console.error("Chat history load failed:", error.message);
            return NextResponse.json([]);
        }

        return NextResponse.json(data ?? []);
    } catch (error: any) {
        console.error("Chat history unavailable:", error);
        return NextResponse.json([]);
    }
}

export async function POST(req: Request) {
    try {
        const { message } = await req.json();
        if (!message?.trim()) {
            return NextResponse.json({ error: "Message is required" }, { status: 400 });
        }

        const user = await getServerAppUser().catch((error) => {
            console.error("Chat user lookup failed:", error);
            return null;
        });
        const reply = await aiCareerReply(message);

        if (!user) {
            return NextResponse.json({
                messages: [
                    { role: "user", content: message.trim() },
                    { role: "assistant", content: reply },
                ],
                reply,
                saved: false,
            }, { status: 200 });
        }

        const rows = [
            { user_id: user.id, role: "user", content: message.trim() },
            { user_id: user.id, role: "assistant", content: reply },
        ];

        const { data, error } = await supabaseAdmin
            .from("chat_messages")
            .insert(rows)
            .select("id,role,content,created_at");

        if (error) {
            console.error("Chat save failed:", error.message);
            return NextResponse.json({ messages: rows, reply, saved: false }, { status: 200 });
        }

        return NextResponse.json({ messages: data ?? [], reply, saved: true }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error?.message || "Server error" }, { status: 500 });
    }
}
