import { integer, pgTable, varchar, text, timestamp, jsonb, serial } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  role: varchar("role", { length: 20 }).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const resumeAnalyses = pgTable("resume_analyses", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  fileName: varchar("file_name", { length: 255 }).notNull(),
  score: integer("score").notNull(),
  strengths: jsonb("strengths").notNull(),
  improvements: jsonb("improvements").notNull(),
  suggestions: jsonb("suggestions").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const careerRoadmaps = pgTable("career_roadmaps", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  targetRole: varchar("target_role", { length: 255 }).notNull(),
  phases: jsonb("phases").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const coldEmailDrafts = pgTable("cold_email_drafts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  recipientName: varchar("recipient_name", { length: 255 }),
  company: varchar("company", { length: 255 }),
  role: varchar("role", { length: 255 }),
  goal: text("goal"),
  generatedEmail: text("generated_email").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const interviewQuestions = pgTable("interview_questions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  targetRole: varchar("target_role", { length: 255 }).notNull(),
  questions: jsonb("questions").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export type User = typeof users.$inferSelect;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type ResumeAnalysis = typeof resumeAnalyses.$inferSelect;
export type CareerRoadmap = typeof careerRoadmaps.$inferSelect;
export type ColdEmailDraft = typeof coldEmailDrafts.$inferSelect;
export type InterviewQuestion = typeof interviewQuestions.$inferSelect;