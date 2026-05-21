"use client";

import { Bot, FileSearch, LayoutDashboard, Mail, Map, Settings, Users, PanelLeft, ChevronLeft, MessageCircleQuestion } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/app/_components/ThemeToggle";
import { useState } from "react";
import { usePathname } from "next/navigation";

const menuGroups = [
    {
        label: "Main",
        items: [
            { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
        ],
    },
    {
        label: "AI Tools",
        items: [
            { label: "AI Chatbot", icon: Bot, href: "/dashboard/chatbot" },
            { label: "Interview Practice", icon: MessageCircleQuestion, href: "/dashboard/interview" },
            { label: "Resume Analyzer", icon: FileSearch, href: "/dashboard/resume" },
            { label: "Career Roadmap", icon: Map, href: "/dashboard/roadmap" },
            { label: "Cold Email", icon: Mail, href: "/dashboard/cold-email" },
        ],
    },
    {
        label: "Management",
        items: [
            { label: "Users", icon: Users, href: "/dashboard/users" },
            { label: "Settings", icon: Settings, href: "/dashboard/settings" },
        ],
    },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [isExpanded, setIsExpanded] = useState(true);
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 dark:from-slate-950 dark:to-blue-950/20">
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 ease-out glass-sidebar ${isExpanded ? "w-60" : "w-16"}`}
            >
                <div className="flex h-14 items-center gap-3 border-b border-sidebar-border px-3">
                    <Link href="/dashboard" className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-blue-600 font-bold text-primary-foreground shadow-sm">
                            AI
                        </div>
                        <span className={`whitespace-nowrap text-base font-semibold transition-all duration-300 ${isExpanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}`}>
                            Career Coach
                        </span>
                    </Link>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-sidebar-foreground/50 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
                    >
                        <ChevronLeft className={`h-4 w-4 transition-transform duration-200 ${!isExpanded && "rotate-180"}`} />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto px-2 py-4 scrollbar-thin">
                    {menuGroups.map((group) => (
                        <div key={group.label} className="mb-5">
                            <div className={`mb-2 px-3 text-xs font-semibold uppercase tracking-widest text-sidebar-foreground/40 transition-all duration-300 ${isExpanded ? "opacity-100" : "opacity-0 h-0 overflow-hidden"}`}>
                                {group.label}
                            </div>
                            <div className="space-y-0.5">
                                {group.items.map((item) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            title={item.label}
                                            className={`flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all duration-200 ${isActive
                                                ? "bg-primary/15 text-primary shadow-sm"
                                                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                            }`}
                                        >
                                            <item.icon className={`h-5 w-5 shrink-0 transition-all ${isActive ? "text-primary" : "text-sidebar-foreground/50"}`} />
                                            <span className={`whitespace-nowrap transition-all duration-300 ${isExpanded ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}`}>
                                                {item.label}
                                            </span>
                                            {isActive && (
                                                <span className={`ml-auto h-1.5 w-1.5 rounded-full bg-primary transition-all duration-300 ${isExpanded ? "opacity-100" : "opacity-0"}`} />
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                <div className="border-t border-sidebar-border p-3">
                    <ThemeToggle />
                    <p className={`mt-2 text-center text-xs text-sidebar-foreground/30 transition-all duration-300 ${isExpanded ? "opacity-100" : "opacity-0 h-0 overflow-hidden"}`}>
                        © 2026 AI Career Coach
                    </p>
                </div>
            </aside>

            <main className={`min-h-screen transition-all duration-300 ${isExpanded ? "pl-60" : "pl-16"}`}>
                <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
                    {children}
                </div>
            </main>
        </div>
    );
}
