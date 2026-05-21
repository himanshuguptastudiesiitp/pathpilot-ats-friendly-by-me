import { inngest } from "./client";

// Trigger resume analysis complete event
export async function triggerResumeAnalysisComplete(data: {
  userId: string;
  userEmail: string;
  userName: string;
  score: number;
  improvements: string[];
}) {
  return inngest.send({
    name: "resume.analysis.complete",
    data,
  });
}

// Trigger roadmap generation event
export async function triggerRoadmapGeneration(data: {
  userId: string;
  targetRole: string;
  currentSkills: string[];
}) {
  return inngest.send({
    name: "roadmap.generate",
    data,
  });
}

// Trigger cold email scheduling event
export async function triggerColdEmailSchedule(data: {
  userId: string;
  recipientEmail: string;
  subject: string;
  body: string;
  scheduledTime: string;
}) {
  return inngest.send({
    name: "cold-email.schedule",
    data,
  });
}

// Weekly report cron triggered by Inngest dashboard - no manual trigger needed