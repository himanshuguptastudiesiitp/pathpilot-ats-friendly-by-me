import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  try {
    const data = await resend.emails.send({
      from: "AI Career Coach <noreply@yourdomain.com>",
      to,
      subject,
      html,
    });
    return { success: true, data };
  } catch (error) {
    console.error("Email send error:", error);
    return { success: false, error };
  }
}

// Email templates
export function getResumeAnalysisEmailTemplate(userName: string, score: number, improvements: string[]) {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h1>Resume Analysis Complete! 🎉</h1>
      <p>Hi ${userName},</p>
      <p>Your resume has been analyzed. Here are the results:</p>

      <div style="background: #f0f0f0; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h2 style="margin: 0;">Score: ${score}/100</h2>
      </div>

      <h3>Areas to Improve:</h3>
      <ul>
        ${improvements.map(item => `<li>${item}</li>`).join('')}
      </ul>

      <p>Login to your dashboard to see full details and recommendations.</p>
      <a href="http://localhost:3000/dashboard/resume" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none;">View Full Analysis</a>

      <p style="margin-top: 30px; color: #666;">Best regards,<br/>AI Career Coach Team</p>
    </div>
  `;
}

export function getWeeklyReportTemplate(userName: string, stats: {
  resumesAnalyzed: number;
  roadmapsCreated: number;
  coldEmailsSent: number;
  chatbotSessions: number;
}) {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h1>Weekly Progress Report 📊</h1>
      <p>Hi ${userName},</p>
      <p>Here's your weekly activity summary:</p>

      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin: 20px 0;">
        <div style="background: #eff6ff; padding: 15px; border-radius: 8px; text-align: center;">
          <h3 style="margin: 0; color: #2563eb;">${stats.resumesAnalyzed}</h3>
          <p style="margin: 5px 0 0;">Resumes Analyzed</p>
        </div>
        <div style="background: #eff6ff; padding: 15px; border-radius: 8px; text-align: center;">
          <h3 style="margin: 0; color: #2563eb;">${stats.roadmapsCreated}</h3>
          <p style="margin: 5px 0 0;">Roadmaps Created</p>
        </div>
        <div style="background: #eff6ff; padding: 15px; border-radius: 8px; text-align: center;">
          <h3 style="margin: 0; color: #2563eb;">${stats.coldEmailsSent}</h3>
          <p style="margin: 5px 0 0;">Cold Emails Sent</p>
        </div>
        <div style="background: #eff6ff; padding: 15px; border-radius: 8px; text-align: center;">
          <h3 style="margin: 0; color: #2563eb;">${stats.chatbotSessions}</h3>
          <p style="margin: 5px 0 0;">Chatbot Sessions</p>
        </div>
      </div>

      <p>Keep up the great work! Keep using AI Career Coach to build your career.</p>
      <a href="http://localhost:3000/dashboard" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none;">Open Dashboard</a>

      <p style="margin-top: 30px; color: #666;">Best regards,<br/>AI Career Coach Team</p>
    </div>
  `;
}