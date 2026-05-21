import { currentUser } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/configs/supabase";

export type ServerAppUser = {
    id: number;
    email: string;
    name: string;
};

export async function getServerAppUser(): Promise<ServerAppUser | null> {
    const clerkUser = await currentUser();
    const email = clerkUser?.primaryEmailAddress?.emailAddress;

    if (!email) return null;

    const name = clerkUser.fullName ?? "";

    const { data, error } = await supabaseAdmin
        .from("users")
        .upsert({ email, name }, { onConflict: "email" })
        .select("id,email,name")
        .single();

    if (error || !data) {
        throw new Error(error?.message || "Unable to load app user");
    }

    return data as ServerAppUser;
}

export function careerReply(message: string) {
    const lower = message.toLowerCase();

    if (lower.includes("full stack") || lower.includes("fullstack") || lower.includes("roadmap")) {
        return `Bilkul. 6 months ka practical Full Stack Developer roadmap:

Month 1: HTML, CSS, JavaScript basics strong karo. DOM, events, arrays, objects, promises daily practice karo.
Month 2: React sikho: components, props, state, hooks, routing. Ek portfolio website banao.
Month 3: Backend start karo: Node.js, Express.js, REST APIs, authentication basics.
Month 4: Database add karo: MongoDB ya PostgreSQL, CRUD, relations, API integration.
Month 5: 2 full-stack projects banao: job portal, task manager, ecommerce, ya college management system.
Month 6: Deployment, GitHub README, resume, DSA basics, interview questions, mock interviews.

Daily plan: 2 hr coding, 1 hr DSA, 30 min revision. Har week ek small feature deploy karo.`;
    }

    if (lower.includes("resume")) {
        return "Start with a sharp summary, add measurable impact to each project, and mirror the keywords from the job description.";
    }

    if (lower.includes("interview")) {
        return "Prepare 5 STAR stories, revise core CS/role concepts, and do one mock interview before applying to serious roles.";
    }

    if (lower.includes("data") || lower.includes("ai")) {
        return "Build Python, SQL, statistics, and one deployed project. A small but complete project beats many unfinished tutorials.";
    }

    return "Pick one target role, list its top 5 required skills, then build a 30-day plan with one portfolio outcome. I can help you break that down.";
}

export function buildColdEmail(input: {
    recipientName?: string;
    company?: string;
    role?: string;
    goal?: string;
}) {
    const recipientName = input.recipientName?.trim() || "there";
    const company = input.company?.trim() || "your company";
    const role = input.role?.trim() || "your field";
    const goal = input.goal?.trim() || "potential opportunities";

    return `Subject: Opportunity to Connect

Hi ${recipientName},

I hope you are doing well. I came across ${company} and was impressed by the work your team is doing in ${role}.

I am currently exploring ${goal} and would love to learn more about your experience. I believe my background and interest in this space could help me contribute meaningfully.

Would you be open to a brief conversation this week?

Best regards,
[Your Name]`;
}

export function resumeAnalysis(fileName: string) {
    const score = Math.min(92, Math.max(68, 72 + (fileName.length % 18)));

    return {
        score,
        strengths: [
            "Clear resume structure",
            "Relevant technical skills are visible",
            "Project and experience sections are easy to scan",
        ],
        improvements: [
            "Add measurable outcomes to achievements",
            "Use more role-specific keywords for ATS",
            "Keep bullet points action-oriented and concise",
        ],
        suggestions: [
            "Tailor the resume for each job description",
            "Add numbers such as users, speed, revenue, or accuracy where possible",
            "Put the strongest project in the top half of the resume",
        ],
    };
}

export function buildInterviewQuestions(role: string) {
  const r = role.trim().toLowerCase() || "software engineer";
  const questions = [
    {
      question: `Tell me about yourself and why you're interested in ${r}.`,
      category: "behavioral",
      tips: "Keep it under 2 minutes. Start with your current situation, then your relevant experience, and end with why this role excites you."
    },
    {
      question: `What technical skills do you bring to a ${r} role?`,
      category: "technical",
      tips: "List 3-4 key skills with brief examples of how you've used them in projects or coursework."
    },
    {
      question: "Describe a challenging project you worked on.",
      category: "behavioral",
      tips: "Use STAR method: Situation, Task, Action, Result. Focus on your specific contribution."
    },
    {
      question: "Where do you see yourself in 5 years?",
      category: "behavioral",
      tips: "Show ambition aligned with the role. Mention skills you want to build and impact you want to make."
    },
    {
      question: "Do you have any questions for me?",
      category: "closing",
      tips: "Always ask 2-3 questions about team culture, growth opportunities, or recent projects."
    }
  ];
  return { role: role.trim() || "Software Engineer", questions };
}

export function buildRoadmap(targetRole: string) {
    const role = targetRole.trim() || "AI Engineer";

    return [
        {
            phase: "Phase 1",
            title: "Foundation",
            duration: "1-2 months",
            items: [`Understand ${role} responsibilities`, "Revise programming basics", "Build Git and portfolio habits"],
        },
        {
            phase: "Phase 2",
            title: "Core Skills",
            duration: "2-4 months",
            items: ["Practice SQL and data handling", "Complete role-focused projects", "Write clean documentation"],
        },
        {
            phase: "Phase 3",
            title: "Portfolio",
            duration: "1-2 months",
            items: ["Deploy one complete project", "Create case studies", "Improve resume with project metrics"],
        },
        {
            phase: "Phase 4",
            title: "Job Ready",
            duration: "1 month",
            items: ["Prepare interview stories", "Apply with targeted outreach", "Track applications weekly"],
        },
    ];
}
