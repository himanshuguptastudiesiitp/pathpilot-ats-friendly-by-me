import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/configs/supabase";
import { aiRoadmap } from "@/lib/ai";
import { getServerAppUser } from "@/lib/server-user";

export async function GET() {
    try {
        const user = await getServerAppUser();
        if (!user) return NextResponse.json([]);

        const { data, error } = await supabaseAdmin
            .from("career_roadmaps")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Roadmap history load failed:", error.message);
            return NextResponse.json([]);
        }

        return NextResponse.json(data ?? []);
    } catch (error: any) {
        console.error("Roadmap history unavailable:", error);
        return NextResponse.json([]);
    }
}

export async function POST(req: Request) {
    try {
        const { targetRole } = await req.json();
        const role = targetRole?.trim() || "AI Engineer";
        const user = await getServerAppUser().catch((error) => {
            console.error("Roadmap user lookup failed:", error);
            return null;
        });
        const phases = await aiRoadmap(role);

        const response = {
            target_role: role,
            phases,
            saved: false,
        };

        if (!user) {
            return NextResponse.json(response, { status: 200 });
        }

        const { data, error } = await supabaseAdmin
            .from("career_roadmaps")
            .insert({
                user_id: user.id,
                target_role: role,
                phases,
            })
            .select("*")
            .single();

        if (error) {
            console.error("Roadmap save failed:", error.message);
            return NextResponse.json(response, { status: 200 });
        }

        return NextResponse.json(data, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ error: error?.message || "Server error" }, { status: 500 });
    }
}
