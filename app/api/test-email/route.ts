import { NextResponse } from "next/server";
import { triggerResumeAnalysisComplete } from "@/lib/inngest/trigger";
import { sendEmail, getResumeAnalysisEmailTemplate } from "@/lib/email";

export const dynamic = "force-dynamic";

export async function GET() {
  // Test 1: Direct email send
  let emailResult;
  try {
    emailResult = await sendEmail({
      to: "test@example.com",
      subject: "Test Email from AI Career Coach",
      html: getResumeAnalysisEmailTemplate("Test User", 85, [
        "Add more keywords",
        "Improve work experience",
        "Add certifications"
      ])
    });
  } catch (error: any) {
    emailResult = { error: error?.message || "Email send failed" };
  }

  // Test 2: Trigger Inngest event (optional - may fail if not configured)
  let triggerResult;
  try {
    triggerResult = await triggerResumeAnalysisComplete({
      userId: "test_user_123",
      userEmail: "test@example.com",
      userName: "Test User",
      score: 85,
      improvements: ["Add keywords", "Improve summary"]
    });
  } catch (error: any) {
    triggerResult = { error: error?.message || "Inngest trigger failed" };
  }

  return NextResponse.json({
    directEmail: emailResult,
    inngestTrigger: triggerResult,
    message: "Test completed!"
  });
}