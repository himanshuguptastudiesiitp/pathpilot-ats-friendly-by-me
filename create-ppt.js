const PptxGenJS = require("pptxgenjs");

const pptx = new PptxGenJS();

// Set presentation properties
pptx.layout = "LAYOUT_16x9";
pptx.title = "AI Career Coach - Final Year Project";
pptx.author = "Student Name";
pptx.subject = "Final Year Project Presentation";

// Define color scheme
const primaryColor = "1E40AF"; // Blue
const accentColor = "3B82F6"; // Lighter blue
const textColor = "1F2937"; // Dark gray
const lightGray = "F3F4F6";

// =====================
// SLIDE 1: Title Slide
// =====================
let slide1 = pptx.addSlide();
slide1.background = { color: primaryColor };
slide1.addText("AI Career Coach", {
  x: 1, y: 2.5, w: 8, h: 1,
  fontSize: 44, bold: true, color: "FFFFFF", fontFace: "Arial"
});
slide1.addText("An Intelligent Career Guidance System for College Students", {
  x: 1, y: 3.5, w: 8, h: 0.6,
  fontSize: 20, color: "BFDBFE", fontFace: "Arial"
});
slide1.addText("Final Year Project Presentation", {
  x: 1, y: 5, w: 8, h: 0.5,
  fontSize: 18, color: "93C5FD", fontFace: "Arial"
});
slide1.addText("Submitted to: Department of Computer Science", {
  x: 1, y: 5.8, w: 8, h: 0.4,
  fontSize: 14, color: "93C5FD", fontFace: "Arial"
});

// =====================
// SLIDE 2: Problem Statement
// =====================
let slide2 = pptx.addSlide();
slide2.addText("Problem Statement", {
  x: 0.5, y: 0.4, w: 9, h: 0.6,
  fontSize: 32, bold: true, color: primaryColor
});

slide2.addText("Why This Project?", {
  x: 0.5, y: 1.3, w: 9, h: 0.5,
  fontSize: 20, bold: true, color: textColor
});

const problems = [
  "Students lack personalized career guidance",
  "Resume screening is time-consuming",
  "Career roadmaps are unclear",
  "No automated tools for job outreach"
];

let yPos = 2;
problems.forEach((prob, i) => {
  slide2.addText("• " + prob, {
    x: 0.5, y: yPos, w: 8, h: 0.5,
    fontSize: 16, color: textColor
  });
  yPos += 0.5;
});

slide2.addText("Solution: AI-powered career assistant that provides instant, personalized guidance", {
  x: 0.5, y: 4.8, w: 9, h: 0.5,
  fontSize: 14, italic: true, color: accentColor
});

// =====================
// SLIDE 3: Features
// =====================
let slide3 = pptx.addSlide();
slide3.addText("Project Features", {
  x: 0.5, y: 0.4, w: 9, h: 0.6,
  fontSize: 32, bold: true, color: primaryColor
});

const features = [
  { title: "AI Career Chatbot", desc: "Ask career questions and get practical guidance" },
  { title: "Resume Analyzer", desc: "Generate score, strengths & ATS suggestions" },
  { title: "Career Roadmap", desc: "Create phase-wise learning path for any role" },
  { title: "Cold Email Generator", desc: "Write professional outreach emails" }
];

let fx = 0.5, fy = 1.4;
features.forEach((feat, i) => {
  // Box
  slide3.addShape(pptx.ShapeType.rect, {
    x: fx, y: fy, w: 4.2, h: 1.6,
    fill: { color: i % 2 === 0 ? "DBEAFE" : "EFF6FF" },
    line: { color: accentColor, width: 1 }
  });
  slide3.addText(feat.title, {
    x: fx + 0.3, y: fy + 0.2, w: 3.6, h: 0.5,
    fontSize: 16, bold: true, color: primaryColor
  });
  slide3.addText(feat.desc, {
    x: fx + 0.3, y: fy + 0.7, w: 3.6, h: 0.7,
    fontSize: 12, color: textColor
  });
  if (i % 2 === 0) fx += 4.4;
  else { fx = 0.5; fy += 1.8; }
});

// =====================
// SLIDE 4: Tech Stack
// =====================
let slide4 = pptx.addSlide();
slide4.addText("Technology Stack", {
  x: 0.5, y: 0.4, w: 9, h: 0.6,
  fontSize: 32, bold: true, color: primaryColor
});

slide4.addText("Frontend", {
  x: 0.5, y: 1.2, w: 4, h: 0.4, fontSize: 18, bold: true, color: primaryColor
});
slide4.addText("• Next.js 16 (React 19)\n• Tailwind CSS\n• Radix UI Components\n• React Flow (Roadmaps)", {
  x: 0.5, y: 1.6, w: 4, h: 1.5, fontSize: 14, color: textColor
});

slide4.addText("Backend & Database", {
  x: 5.2, y: 1.2, w: 4, h: 0.4, fontSize: 18, bold: true, color: primaryColor
});
slide4.addText("• Next.js API Routes\n• NeonDB (PostgreSQL)\n• Drizzle ORM\n• Inngest (Background Jobs)", {
  x: 5.2, y: 1.6, w: 4, h: 1.5, fontSize: 14, color: textColor
});

slide4.addText("AI & Authentication", {
  x: 0.5, y: 3.4, w: 4, h: 0.4, fontSize: 18, bold: true, color: primaryColor
});
slide4.addText("• Google Gemini AI\n• Clerk Authentication\n• Resend (Emails)", {
  x: 0.5, y: 3.8, w: 4, h: 1, fontSize: 14, color: textColor
});

slide4.addText("Development Tools", {
  x: 5.2, y: 3.4, w: 4, h: 0.4, fontSize: 18, bold: true, color: primaryColor
});
slide4.addText("• TypeScript\n• Drizzle Kit (Migrations)\n• Recharts (Charts)", {
  x: 5.2, y: 3.8, w: 4, h: 1, fontSize: 14, color: textColor
});

// =====================
// SLIDE 5: System Architecture
// =====================
let slide5 = pptx.addSlide();
slide5.addText("System Architecture", {
  x: 0.5, y: 0.4, w: 9, h: 0.6,
  fontSize: 32, bold: true, color: primaryColor
});

// Architecture diagram boxes
slide5.addShape(pptx.ShapeType.rect, {
  x: 0.5, y: 1.3, w: 2, h: 0.8, fill: { color: accentColor }, line: { color: primaryColor }
});
slide5.addText("User (Student)", { x: 0.5, y: 1.5, w: 2, h: 0.4, fontSize: 12, color: "FFFFFF", align: "center" });

slide5.addShape(pptx.ShapeType.rect, {
  x: 3.5, y: 1.3, w: 2, h: 0.8, fill: { color: accentColor }, line: { color: primaryColor }
});
slide5.addText("Next.js App", { x: 3.5, y: 1.5, w: 2, h: 0.4, fontSize: 12, color: "FFFFFF", align: "center" });

slide5.addShape(pptx.ShapeType.rect, {
  x: 6.5, y: 1.3, w: 2, h: 0.8, fill: { color: accentColor }, line: { color: primaryColor }
});
slide5.addText("Google Gemini AI", { x: 6.5, y: 1.5, w: 2, h: 0.4, fontSize: 12, color: "FFFFFF", align: "center" });

// Arrow
slide5.addText("→", { x: 2.5, y: 1.5, w: 1, h: 0.5, fontSize: 24, color: primaryColor });
slide5.addText("→", { x: 5.5, y: 1.5, w: 1, h: 0.5, fontSize: 24, color: primaryColor });

slide5.addShape(pptx.ShapeType.rect, {
  x: 3.5, y: 2.6, w: 2, h: 0.8, fill: { color: "D1FAE5" }, line: { color: "059669" }
});
slide5.addText("NeonDB Database", { x: 3.5, y: 2.8, w: 2, h: 0.4, fontSize: 12, color: "065F46", align: "center" });

slide5.addText("↓", { x: 4.2, y: 2.3, w: 0.5, h: 0.3, fontSize: 20, color: primaryColor });

slide5.addText("Clerk Authentication (OAuth & JWT)", {
  x: 0.5, y: 4, w: 9, h: 0.4, fontSize: 14, bold: true, color: primaryColor
});
slide5.addText("Secure user login with Google/GitHub OAuth, session management, and protected routes", {
  x: 0.5, y: 4.4, w: 9, h: 0.4, fontSize: 12, color: textColor
});

// =====================
// SLIDE 6: Database Schema
// =====================
let slide6 = pptx.addSlide();
slide6.addText("Database Schema", {
  x: 0.5, y: 0.4, w: 9, h: 0.6,
  fontSize: 32, bold: true, color: primaryColor
});

const tables = [
  { name: "users", cols: "id, clerk_id, email, name, created_at" },
  { name: "resumes", cols: "id, user_id, file_url, score, analysis, created_at" },
  { name: "roadmaps", cols: "id, user_id, target_role, phases (JSON), created_at" },
  { name: "cold_emails", cols: "id, user_id, recipient, subject, body, created_at" }
];

let ty = 1.3;
tables.forEach((table) => {
  slide6.addShape(pptx.ShapeType.rect, {
    x: 0.5, y: ty, w: 9, h: 1,
    fill: { color: "F3F4F6" }, line: { color: "D1D5DB" }
  });
  slide6.addText(table.name.toUpperCase(), {
    x: 0.7, y: ty + 0.15, w: 2, h: 0.3,
    fontSize: 14, bold: true, color: primaryColor
  });
  slide6.addText(table.cols, {
    x: 2.5, y: ty + 0.15, w: 6.5, h: 0.6,
    fontSize: 11, color: textColor
  });
  ty += 1.1;
});

slide6.addText("Powered by NeonDB (Serverless PostgreSQL)", {
  x: 0.5, y: 5.5, w: 9, h: 0.4,
  fontSize: 12, italic: true, color: accentColor
});

// =====================
// SLIDE 7: How It Works
// =====================
let slide7 = pptx.addSlide();
slide7.addText("How It Works", {
  x: 0.5, y: 0.4, w: 9, h: 0.6,
  fontSize: 32, bold: true, color: primaryColor
});

const steps = [
  { num: "1", title: "Login Securely", desc: "Sign in via Clerk (Google/GitHub)" },
  { num: "2", title: "Choose Tool", desc: "Select chatbot, resume, roadmap, or email" },
  { num: "3", title: "AI Generation", desc: "Gemini AI processes request" },
  { num: "4", title: "Save & View", desc: "Results saved to dashboard" }
];

let sy = 1.3;
steps.forEach((step) => {
  // Number circle
  slide7.addShape(pptx.ShapeType.ellipse, {
    x: 0.5, y: sy, w: 0.6, h: 0.6, fill: { color: primaryColor }
  });
  slide7.addText(step.num, {
    x: 0.5, y: sy + 0.1, w: 0.6, h: 0.4,
    fontSize: 16, bold: true, color: "FFFFFF", align: "center"
  });
  slide7.addText(step.title, {
    x: 1.3, y: sy, w: 4, h: 0.4, fontSize: 16, bold: true, color: textColor
  });
  slide7.addText(step.desc, {
    x: 1.3, y: sy + 0.35, w: 4, h: 0.3, fontSize: 12, color: "6B7280"
  });
  sy += 1;
});

// =====================
// SLIDE 8: Future Scope
// =====================
let slide8 = pptx.addSlide();
slide8.addText("Future Enhancements", {
  x: 0.5, y: 0.4, w: 9, h: 0.6,
  fontSize: 32, bold: true, color: primaryColor
});

const future = [
  "Job listing integration with real-time listings",
  "Interview preparation with AI mock sessions",
  "Skill assessment and certification tracking",
  "Industry-specific mentor matching",
  "Mobile app development"
];

let fy2 = 1.4;
future.forEach((item) => {
  slide8.addText("• " + item, {
    x: 0.5, y: fy2, w: 8, h: 0.5,
    fontSize: 16, color: textColor
  });
  fy2 += 0.6;
});

slide8.addText("This project can scale into a full-fledged career platform!", {
  x: 0.5, y: 5.2, w: 9, h: 0.4,
  fontSize: 14, italic: true, color: accentColor
});

// =====================
// SLIDE 9: Conclusion
// =====================
let slide9 = pptx.addSlide();
slide9.background = { color: primaryColor };
slide9.addText("Conclusion", {
  x: 0.5, y: 1, w: 9, h: 0.7,
  fontSize: 36, bold: true, color: "FFFFFF"
});

slide9.addText("✓ AI-powered personalized career guidance\n✓ Modern tech stack with Next.js 16\n✓ Secure authentication with Clerk\n✓ Serverless database with NeonDB\n✓ Real AI integration with Gemini", {
  x: 0.5, y: 2, w: 9, h: 2,
  fontSize: 18, color: "FFFFFF"
});

slide9.addText("A complete full-stack solution perfect for final year demonstration!", {
  x: 0.5, y: 4.5, w: 9, h: 0.5,
  fontSize: 16, italic: true, color: "93C5FD"
});

slide9.addText("Thank You!", {
  x: 0.5, y: 5.5, w: 9, h: 0.6,
  fontSize: 28, bold: true, color: "FFFFFF"
});

// Save the presentation
pptx.writeFile({ fileName: "AI_Career_Coach_Presentation.pptx" })
  .then(() => console.log("Presentation created successfully!"))
  .catch(err => console.error(err));