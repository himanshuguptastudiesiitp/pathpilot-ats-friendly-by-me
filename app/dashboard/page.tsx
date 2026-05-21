"use client";

import { useState } from "react";
import { LayoutDashboard, FileSearch, Map, Mail, Zap, Bot, Sparkles, TrendingUp, ChevronRight, Play, ArrowUpRight, MessageCircleQuestion } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppUser } from "@/app/provider";
import Link from "next/link";

const aiTools = [
    {
        icon: Bot,
        title: "AI Career Chatbot",
        description: "Get personalized career advice and answers to your questions",
        gradient: "from-blue-500 to-blue-600",
        bg: "bg-blue-500/10",
        href: "/dashboard/chatbot"
    },
    {
        icon: FileSearch,
        title: "AI Resume Analyzer",
        description: "Analyze your resume and get improvement suggestions",
        gradient: "from-emerald-500 to-emerald-600",
        bg: "bg-emerald-500/10",
        href: "/dashboard/resume"
    },
    {
        icon: Map,
        title: "Career Roadmap",
        description: "Generate your personalized career path with milestones",
        gradient: "from-violet-500 to-violet-600",
        bg: "bg-violet-500/10",
        href: "/dashboard/roadmap"
    },
    {
        icon: Mail,
        title: "Cold Email Generator",
        description: "Create professional cold emails for networking",
        gradient: "from-rose-500 to-rose-600",
        bg: "bg-rose-500/10",
        href: "/dashboard/cold-email"
    },
    {
        icon: MessageCircleQuestion,
        title: "Interview Practice",
        description: "Role-based questions with AI tips and prep guidance",
        gradient: "from-amber-500 to-orange-600",
        bg: "bg-amber-500/10",
        href: "/dashboard/interview"
    },
];

const workshops = [
    { title: "Resume Building Masterclass", progress: 75, lessons: 8, completed: 6 },
    { title: "AI Interview Preparation", progress: 45, lessons: 10, completed: 4 },
    { title: "Career Transition Guide", progress: 20, lessons: 12, completed: 2 },
];

const tabs = [
    { id: "overview" as const, label: "Overview", icon: LayoutDashboard },
    { id: "workshop" as const, label: "Workshop", icon: Play },
    { id: "tools" as const, label: "AI Tools", icon: Bot },
];

export default function DashboardPage() {
    const { appUser } = useAppUser();
    const [activeTab, setActiveTab] = useState<"overview" | "workshop" | "tools">("overview");

    return (
        <div className="space-y-6 animate-[fade-in_0.4s_ease-out]">
            <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 p-6 shadow-lg sm:p-8">
                <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-white/5 blur-2xl"></div>
                <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-blue-500/10 blur-xl"></div>
                <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-white sm:text-3xl">
                            Welcome back, {appUser?.name?.split(" ")[0] || "User"}
                        </h1>
                        <p className="mt-1.5 flex items-center gap-2 text-white/80">
                            <Sparkles className="h-4 w-4 text-amber-300" />
                            Your AI-powered career companion
                        </p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400"></span>
                        </span>
                        <span className="text-sm text-white/80">All systems operational</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-1 rounded-xl bg-muted/50 p-1 border">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                                isActive
                                    ? "bg-card text-foreground shadow-sm border"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            <tab.icon className={`h-4 w-4 ${isActive ? "text-primary" : ""}`} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {activeTab === "overview" && (
                <div className="space-y-6 animate-[fade-in_0.3s_ease-out]">
                    <div className="grid gap-4 md:grid-cols-3">
                        {[
                            { icon: Zap, value: "5", label: "AI Tools Available", gradient: "from-primary/20 to-primary/5" },
                            { icon: Play, value: "3", label: "Active Workshops", gradient: "from-emerald-500/20 to-emerald-500/5" },
                            { icon: TrendingUp, value: "47%", label: "Avg. Progress", gradient: "from-violet-500/20 to-violet-500/5" },
                        ].map((stat) => (
                            <Card key={stat.label} className="group p-5 hover:shadow-md transition-all hover:-translate-y-0.5">
                                <div className="flex items-center gap-4">
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient} group-hover:scale-110 transition-transform`}>
                                        <stat.icon className="h-6 w-6 text-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold">{stat.value}</p>
                                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">AI Career Tools</h2>
                            <Link href="/dashboard/chatbot" className="text-sm text-primary hover:underline flex items-center gap-1">
                                View all <ArrowUpRight className="h-3 w-3" />
                            </Link>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            {aiTools.map((tool) => (
                                <Link key={tool.title} href={tool.href}>
                                    <Card className="group relative overflow-hidden p-5 transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-pointer">
                                        <div className={`absolute inset-0 bg-gradient-to-br ${tool.bg} opacity-0 group-hover:opacity-100 transition-opacity`} />
                                        <div className="relative z-10 flex items-start gap-4">
                                            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tool.gradient} text-white shadow-sm`}>
                                                <tool.icon className="h-6 w-6" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-medium flex items-center gap-2">
                                                    {tool.title}
                                                    <ChevronRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                                                </h3>
                                                <p className="text-sm text-muted-foreground mt-1">{tool.description}</p>
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {activeTab === "workshop" && (
                <div className="space-y-4 animate-[fade-in_0.3s_ease-out]">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold">Your Workshops</h2>
                        <Badge variant="secondary" className="rounded-full">{workshops.length} active</Badge>
                    </div>
                    {workshops.map((workshop, index) => (
                        <Card key={index} className="p-5 transition-all hover:shadow-md hover:-translate-y-0.5">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-medium">{workshop.title}</h3>
                                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">{workshop.completed}/{workshop.lessons} lessons</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2.5 mb-2 overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-primary to-blue-500 transition-all duration-1000 ease-out"
                                    style={{ width: `${workshop.progress}%` }}
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="text-xs text-muted-foreground">{workshop.progress}% complete</p>
                                <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
                                    Continue <ChevronRight className="h-3 w-3" />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {activeTab === "tools" && (
                <div className="grid gap-5 md:grid-cols-2 animate-[fade-in_0.3s_ease-out]">
                    {aiTools.map((tool) => (
                        <Card key={tool.title} className="group overflow-hidden p-6 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer border-t-4" style={{ borderTopColor: 'var(--primary)' }}>
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${tool.bg} rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity`} />
                            <div className="relative z-10">
                                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${tool.gradient} text-white shadow-lg mb-5 group-hover:scale-110 transition-transform`}>
                                    <tool.icon className="h-7 w-7" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg flex items-center gap-2">
                                        {tool.title}
                                        <Sparkles className="h-4 w-4 text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </h3>
                                </div>
                                <p className="text-sm text-muted-foreground mt-2 mb-5 leading-relaxed">{tool.description}</p>
                                <Button asChild className="w-full gap-2 rounded-xl">
                                    <Link href={tool.href}>
                                        Start Now
                                        <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                                    </Link>
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <div className="flex items-center justify-between rounded-xl border bg-card/50 px-5 py-3.5 backdrop-blur-sm">
                <span className="text-sm font-medium text-muted-foreground">System Status</span>
                <div className="flex items-center gap-5">
                    {[
                        { label: "AI Engine", color: "bg-green-500" },
                        { label: "Database", color: "bg-green-500" },
                        { label: "Auth", color: "bg-green-500" },
                    ].map((item) => (
                        <div key={item.label} className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full ${item.color} shadow-sm ${item.color.replace('bg-', 'shadow-')}/50`}></span>
                            <span className="text-xs text-muted-foreground">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
