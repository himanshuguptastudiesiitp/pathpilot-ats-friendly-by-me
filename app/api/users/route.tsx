import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/configs/supabase";

export async function GET() {
    try {
        const clerkUser = await currentUser();
        const email = clerkUser?.primaryEmailAddress?.emailAddress;

        if (!email) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const adminEmails = (process.env.ADMIN_EMAILS ?? "")
            .split(",")
            .map((item) => item.trim().toLowerCase())
            .filter(Boolean);

        const query = supabaseAdmin
            .from("users")
            .select("*")
            .order("id", { ascending: true });

        const { data, error } = adminEmails.includes(email.toLowerCase())
            ? await query
            : await query.eq("email", email);

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json(data, { status: 200 });
    } catch (error: any) {
        return NextResponse.json(
            { error: error?.message || "Server error" },
            { status: 500 }
        );
    }
}
