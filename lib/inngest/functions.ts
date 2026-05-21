import { inngest } from "./client";
import { sendEmail, getResumeAnalysisEmailTemplate, getWeeklyReportTemplate } from "@/lib/email";

// 1. Resume Analysis Complete - Email notification
export const sendResumeAnalysisEmail = inngest.createFunction(
  { id: "send-resume-analysis-email", name: "Send Resume Analysis Email", triggers: { event: "resume.analysis.complete" } },
  async ({ event }) => {
    const { userEmail, userName, score, improvements } = event.data;

    console.log(`Sending resume analysis email to ${userEmail}`);
    console.log(`Score: ${score}, Improvements: ${improvements.length}`);

    const result = await sendEmail({
      to: userEmail,
      subject: "Your Resume Analysis is Ready! 🎉",
      html: getResumeAnalysisEmailTemplate(userName, score, improvements),
    });

    return { success: result.success, email: userEmail };
  }
);

// 2. Roadmap Generation - Background AI processing
export const generateRoadmap = inngest.createFunction(
  { id: "generate-roadmap", name: "Generate Roadmap", triggers: { event: "roadmap.generate" } },
  async ({ event }) => {
    const { userId, targetRole, currentSkills } = event.data;

    console.log(`Generating roadmap for user ${userId}, role: ${targetRole}`);

    // TODO: Call Gemini API here for roadmap generation
    // const roadmap = await generateRoadmapWithAI(targetRole, currentSkills);

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    return { success: true, userId, targetRole };
  }
);

// 3. Cold Email Scheduling - Queue for future sending
export const scheduleColdEmail = inngest.createFunction(
  { id: "schedule-cold-email", name: "Schedule Cold Email", triggers: { event: "cold-email.schedule" } },
  async ({ event }) => {
    const { userId, recipientEmail, subject, body, scheduledTime } = event.data;

    console.log(`Scheduling cold email to ${recipientEmail} at ${scheduledTime}`);

    // TODO: Store in database and send via email service at scheduled time

    return { success: true, recipientEmail, scheduledTime };
  }
);

// 4. Weekly Progress Report - Scheduled digest
export const sendWeeklyProgressReport = inngest.createFunction(
  { id: "send-weekly-progress-report", name: "Send Weekly Progress Report", triggers: { cron: "0 9 * * 1" } },
  async ({ step }) => {
    // Fetch all active users
    // const users = await db.query.users.findMany({ where: eq(users.isActive, true) });

    // For demo - send to test email
    const testEmail = "test@example.com";
    const testUserName = "User";

    console.log("Generating weekly progress report for all users");

    // TODO: Loop through users and send personalized reports
    // For now, send a demo email
    await sendEmail({
      to: testEmail,
      subject: "Your Weekly Progress Report 📊",
      html: getWeeklyReportTemplate(testUserName, {
        resumesAnalyzed: 5,
        roadmapsCreated: 2,
        coldEmailsSent: 10,
        chatbotSessions: 15,
      }),
    });

    return { success: true, usersProcessed: 1 };
  }
);

export const functions = [
  sendResumeAnalysisEmail,
  generateRoadmap,
  scheduleColdEmail,
  sendWeeklyProgressReport,
];