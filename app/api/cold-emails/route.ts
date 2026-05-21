import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/configs/supabase";
import { aiColdEmail } from "@/lib/ai";
import { getServerAppUser } from "@/lib/server-user";

export async function GET() {
    try {
        const user = await getServerAppUser();
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { data, error } = await supabaseAdmin
            .from("cold_email_drafts")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) return NextResponse.json({ error: error.message }, { status: 500 });

        return NextResponse.json(data ?? []);
    } catch (error: any) {
        return NextResponse.json({ error: error?.message || "Server error" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const user = await getServerAppUser().catch(() => null);

        const body = await req.json();
        const generated_email = await aiColdEmail(body);

        // If user is logged in, save to database
        if (user) {
            const { data, error } = await supabaseAdmin
                .from("cold_email_drafts")
                .insert({
                    user_id: user.id,
                    recipient_name: body.recipientName ?? "",
                    company: body.company ?? "",
                    role: body.role ?? "",
                    goal: body.goal ?? "",
                    generated_email,
                })
                .select("*")
                .single();

            if (error) return NextResponse.json({ error: error.message }, { status: 500 });
            return NextResponse.json({ ...data, saved: true }, { status: 201 });
        }

        // If not logged in, just return the generated email
        return NextResponse.json({ generated_email, saved: false }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error?.message || "Server error" }, { status: 500 });
    }
}
