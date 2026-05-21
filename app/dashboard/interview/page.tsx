"use client";

import { useState, useEffect } from "react";
import { MessageCircleQuestion, Sparkles, Target, Lightbulb, ChevronRight, RotateCcw, Bookmark, BookmarkCheck, ListChecks, BrainCircuit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Question = {
    question: string;
    category: string;
    tips: string;
};

type Session = {
    id?: number;
    target_role: string;
    questions: Question[];
};

const categories = [
    { key: "behavioral", label: "Behavioral", color: "bg-blue-500/10 text-blue-600" },
    { key: "technical", label: "Technical", color: "bg-violet-500/10 text-violet-600" },
    { key: "closing", label: "Closing", color: "bg-emerald-500/10 text-emerald-600" },
];

export default function InterviewPage() {
    const [role, setRole] = useState("");
    const [session, setSession] = useState<Session | null>(null);
    const [history, setHistory] = useState<Session[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showTips, setShowTips] = useState<number | null>(null);
    const [bookmarked, setBookmarked] = useState<number[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadHistory() {
            const res = await fetch("/api/interview");
            if (!res.ok) return;
            const data = await res.json();
            setHistory(data);
            if (data[0]) setSession(data[0]);
        }
        void loadHistory();
    }, []);

    const generateQuestions = async () => {
        if (!role.trim()) return;
        setLoading(true);
        setError("");
        try {
            const res = await fetch("/api/interview", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ role: role.trim() }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok) { setError("Failed to generate questions."); setLoading(false); return; }
            setSession(data);
            setHistory((current) => [data, ...current]);
            setCurrentIndex(0);
            setShowTips(null);
        } catch {
            setError("Failed to connect. Try again.");
        }
        setLoading(false);
    };

    const questions = session?.questions ?? [];
    const current = questions[currentIndex];

    const getCategoryBadge = (cat: string) => {
        const found = categories.find(c => c.key === cat);
        return found ? found.label : cat;
    };

    const getCategoryColor = (cat: string) => {
        const found = categories.find(c => c.key === cat);
        return found ? found.color : "bg-muted text-muted-foreground";
    };

    return (
        <div className="space-y-6 animate-[fade-in_0.4s_ease-out]">
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md">
                    <MessageCircleQuestion className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">Interview Practice</h1>
                    <p className="text-sm text-muted-foreground">Role-specific questions with preparation tips</p>
                </div>
            </div>

            <Card className="border shadow-sm">
                <CardContent className="p-5">
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="flex-1 relative">
                            <Target className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <input
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && generateQuestions()}
                                placeholder="Enter target role, e.g. Frontend Developer"
                                className="w-full rounded-xl border bg-background pl-10 pr-4 py-2.5 text-sm focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary outline-none transition-all"
                            />
                        </div>
                        <Button onClick={generateQuestions} disabled={loading || !role.trim()} className="gap-2 rounded-xl shrink-0">
                            <Sparkles className="h-4 w-4" />
                            {loading ? "Generating..." : "Generate Questions"}
                        </Button>
                    </div>
                    {error && (
                        <div className="mt-3 flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-xl px-4 py-2.5 border border-destructive/20">
                            {error}
                        </div>
                    )}
                </CardContent>
            </Card>

            {session && questions.length > 0 && (
                <div className="space-y-5 animate-[fade-in_0.3s_ease-out]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="rounded-full gap-1.5">
                                <BrainCircuit className="h-3.5 w-3.5" />
                                {session.target_role}
                            </Badge>
                            <Badge variant="outline" className="rounded-full gap-1.5">
                                <ListChecks className="h-3.5 w-3.5" />
                                {questions.length} questions
                            </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            {currentIndex + 1} / {questions.length}
                        </div>
                    </div>

                    <div className="flex gap-2 mb-1">
                        {questions.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => { setCurrentIndex(i); setShowTips(null); }}
                                className={`h-2 flex-1 rounded-full transition-all ${
                                    i === currentIndex ? "bg-primary scale-y-125" : "bg-muted hover:bg-muted-foreground/30"
                                }`}
                            />
                        ))}
                    </div>

                    <Card key={currentIndex} className="border shadow-sm overflow-hidden">
                        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/5 p-5">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Badge className={`rounded-full ${getCategoryColor(current.category)}`}>
                                            {getCategoryBadge(current.category)}
                                        </Badge>
                                    </div>
                                    <h3 className="text-lg font-semibold leading-relaxed">
                                        {current.question}
                                    </h3>
                                </div>
                                <button
                                    onClick={() => setBookmarked(prev =>
                                        prev.includes(currentIndex)
                                            ? prev.filter(i => i !== currentIndex)
                                            : [...prev, currentIndex]
                                    )}
                                    className="shrink-0 p-2 rounded-lg hover:bg-muted transition-colors"
                                >
                                    {bookmarked.includes(currentIndex)
                                        ? <BookmarkCheck className="h-5 w-5 text-primary" />
                                        : <Bookmark className="h-5 w-5 text-muted-foreground" />
                                    }
                                </button>
                            </div>
                        </div>
                        <CardContent className="p-5">
                            <button
                                onClick={() => setShowTips(showTips === currentIndex ? null : currentIndex)}
                                className="flex w-full items-center justify-between rounded-xl border bg-muted/30 p-3.5 text-left transition-all hover:bg-muted/50 hover:border-primary/30"
                            >
                                <div className="flex items-center gap-2.5">
                                    <Lightbulb className={`h-5 w-5 transition-colors ${showTips === currentIndex ? "text-amber-500" : "text-muted-foreground"}`} />
                                    <span className="text-sm font-medium">Preparation Tip</span>
                                </div>
                                <ChevronRight className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${showTips === currentIndex ? "rotate-90" : ""}`} />
                            </button>
                            {showTips === currentIndex && (
                                <div className="mt-3 rounded-xl bg-amber-500/5 border border-amber-500/20 p-4 text-sm leading-relaxed animate-[fade-in_0.2s_ease-out]">
                                    {current.tips}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <div className="flex items-center justify-between gap-3">
                        <Button
                            variant="outline"
                            onClick={() => { setCurrentIndex(prev => Math.max(0, prev - 1)); setShowTips(null); }}
                            disabled={currentIndex === 0}
                            className="rounded-xl"
                        >
                            Previous
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => { setCurrentIndex(0); setShowTips(null); setBookmarked([]); }}
                            className="text-muted-foreground gap-1.5 rounded-xl"
                        >
                            <RotateCcw className="h-3.5 w-3.5" /> Reset
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => { setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1)); setShowTips(null); }}
                            disabled={currentIndex === questions.length - 1}
                            className="rounded-xl"
                        >
                            Next
                        </Button>
                    </div>

                    {bookmarked.length > 0 && (
                        <Card className="border shadow-sm">
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm flex items-center gap-2">
                                    <Bookmark className="h-4 w-4 text-primary" />
                                    Bookmarked Questions ({bookmarked.length})
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="pb-4">
                                <div className="space-y-2">
                                    {bookmarked.map(i => (
                                        <button
                                            key={i}
                                            onClick={() => { setCurrentIndex(i); setShowTips(null); }}
                                            className="flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition-all hover:bg-accent hover:border-primary/30"
                                        >
                                            <Badge className={`rounded-full shrink-0 ${getCategoryColor(questions[i].category)}`}>
                                                {getCategoryBadge(questions[i].category)}
                                            </Badge>
                                            <span className="truncate">{questions[i].question}</span>
                                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground ml-auto" />
                                        </button>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            )}

            {history.length > 1 && (
                <Card className="border shadow-sm">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base">Previous Sessions</CardTitle>
                        <CardDescription>Click to reload a past set of questions</CardDescription>
                    </CardHeader>
                    <CardContent className="pb-4">
                        <div className="grid gap-2 sm:grid-cols-2">
                            {history.slice(1, 5).map((item) => (
                                <button
                                    key={item.id ?? item.target_role}
                                    onClick={() => { setSession(item); setCurrentIndex(0); setShowTips(null); }}
                                    className="group flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all hover:bg-accent hover:border-primary/30 hover:shadow-sm"
                                >
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-500/5 group-hover:scale-110 transition-transform">
                                        <MessageCircleQuestion className="h-4 w-4 text-amber-500" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium truncate">{item.target_role}</p>
                                        <p className="text-xs text-muted-foreground">{item.questions?.length || 0} questions</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
