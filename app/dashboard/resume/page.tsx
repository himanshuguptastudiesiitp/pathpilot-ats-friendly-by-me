"use client";

import { FileSearch, Upload, CheckCircle, AlertCircle, Sparkles, FileText, Download, RotateCcw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

type Analysis = {
    id?: number;
    file_name: string;
    score: number;
    strengths: string[];
    improvements: string[];
    suggestions: string[];
};

export default function ResumeAnalyzerPage() {
    const [file, setFile] = useState<File | null>(null);
    const [analysis, setAnalysis] = useState<Analysis | null>(null);
    const [history, setHistory] = useState<Analysis[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [dragging, setDragging] = useState(false);

    useEffect(() => {
        async function loadHistory() {
            const res = await fetch("/api/resume-analyses");
            if (!res.ok) return;
            const data = await res.json();
            setHistory(data);
            if (data[0]) setAnalysis(data[0]);
        }
        void loadHistory();
    }, []);

    const analyzeResume = async () => {
        if (!file) return;
        setLoading(true);
        setError("");
        try {
            const res = await fetch("/api/resume-analyses", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ fileName: file.name }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok) { setError("Resume analyzer abhi connect nahi ho pa raha."); setLoading(false); return; }
            setAnalysis(data);
            setHistory((current) => [data, ...current]);
        } catch {
            setError("Resume analyzer abhi connect nahi ho pa raha.");
        }
        setLoading(false);
    };

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-emerald-500";
        if (score >= 60) return "text-amber-500";
        return "text-red-500";
    };

    const getScoreRing = (score: number) => {
        if (score >= 80) return "stroke-emerald-500";
        if (score >= 60) return "stroke-amber-500";
        return "stroke-red-500";
    };

    return (
        <div className="space-y-6 animate-[fade-in_0.4s_ease-out]">
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-md">
                    <FileSearch className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">AI Resume Analyzer</h1>
                    <p className="text-sm text-muted-foreground">Get personalized feedback on your resume</p>
                </div>
            </div>

            <Card className="overflow-hidden border shadow-sm">
                <div className="p-6">
                    <div
                        className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${
                            dragging ? "border-primary bg-primary/5 scale-[1.01]" : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/30"
                        }`}
                        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                        onDragLeave={() => setDragging(false)}
                        onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) setFile(f); }}
                    >
                        <div className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 transition-transform ${dragging ? "scale-110" : ""}`}>
                            {file ? <FileText className="h-8 w-8 text-primary" /> : <Upload className="h-8 w-8 text-muted-foreground" />}
                        </div>
                        <h3 className="font-semibold text-lg mb-1">
                            {file ? file.name : "Upload your resume"}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-5">
                            {file ? `${(file.size / 1024).toFixed(0)} KB` : "Drag and drop or click to browse (PDF, DOC, DOCX)"}
                        </p>
                        <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files?.[0] || null)} className="hidden" id="resume-upload" />
                        {!file && (
                            <label htmlFor="resume-upload">
                                <Button asChild variant="outline" className="cursor-pointer rounded-xl">
                                    <span>Browse Files</span>
                                </Button>
                            </label>
                        )}
                        {file && (
                            <div className="flex items-center justify-center gap-3">
                                <Button onClick={analyzeResume} disabled={loading} className="gap-2 rounded-xl shadow-sm">
                                    <Sparkles className="h-4 w-4" />
                                    {loading ? "Analyzing..." : "Analyze Resume"}
                                </Button>
                                <Button variant="ghost" size="icon" onClick={() => setFile(null)} className="rounded-xl">
                                    <RotateCcw className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </div>
                    {error && (
                        <div className="mt-4 flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-xl px-4 py-2.5 border border-destructive/20">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {error}
                        </div>
                    )}
                </div>
            </Card>

            {analysis && (
                <div className="space-y-5 animate-[fade-in_0.4s_ease-out]">
                    <Card className="overflow-hidden border shadow-sm">
                        <div className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground flex items-center gap-2 mb-1">
                                        <FileText className="h-4 w-4" />
                                        {analysis.file_name}
                                    </p>
                                    <div className="flex items-baseline gap-2 mt-2">
                                        <span className={`text-5xl font-bold ${getScoreColor(analysis.score)}`}>{analysis.score}</span>
                                        <span className="text-lg text-muted-foreground">/ 100</span>
                                    </div>
                                    <Badge variant={analysis.score >= 70 ? "default" : "secondary"} className="mt-2 rounded-full">
                                        {analysis.score >= 80 ? "Excellent" : analysis.score >= 60 ? "Good" : "Needs Improvement"}
                                    </Badge>
                                </div>
                                <div className="relative h-24 w-24">
                                    <svg className="h-24 w-24 -rotate-90" viewBox="0 0 36 36">
                                        <circle cx="18" cy="18" r="16" fill="none" className="stroke-muted" strokeWidth="3" />
                                        <circle cx="18" cy="18" r="16" fill="none" className={getScoreRing(analysis.score)} strokeWidth="3" strokeDasharray={`${analysis.score} ${100 - analysis.score}`} strokeLinecap="round" />
                                    </svg>
                                    <span className={`absolute inset-0 flex items-center justify-center text-lg font-bold ${getScoreColor(analysis.score)}`}>
                                        {analysis.score}%
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <div className="grid gap-5 md:grid-cols-2">
                        <ResultList title="Strengths" icon="check" items={analysis.strengths} gradient="from-emerald-500/10 to-emerald-500/5" iconColor="text-emerald-500" />
                        <ResultList title="Areas to Improve" icon="alert" items={analysis.improvements} gradient="from-amber-500/10 to-amber-500/5" iconColor="text-amber-500" />
                    </div>

                    <ResultList title="AI Suggestions" icon="sparkle" items={analysis.suggestions} gradient="from-blue-500/10 to-blue-500/5" iconColor="text-blue-500" />
                </div>
            )}

            {history.length > 1 && (
                <Card className="border shadow-sm overflow-hidden">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                            <Download className="h-4 w-4" />
                            Previous Analyses
                        </CardTitle>
                        <CardDescription>Click to view past results</CardDescription>
                    </CardHeader>
                    <CardContent className="pb-4">
                        <div className="space-y-2">
                            {history.slice(1, 6).map((item) => (
                                <button key={item.id ?? item.file_name} onClick={() => setAnalysis(item)} className="group flex w-full items-center justify-between rounded-xl border p-3.5 text-left text-sm transition-all hover:bg-accent hover:border-primary/30 hover:shadow-sm">
                                    <span className="flex items-center gap-2">
                                        <FileText className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                        {item.file_name}
                                    </span>
                                    <span className={`font-semibold ${getScoreColor(item.score)}`}>{item.score}/100</span>
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}

function ResultList({ title, icon, items, gradient, iconColor }: { title: string; icon: "check" | "alert" | "sparkle"; items: string[]; gradient: string; iconColor: string }) {
    const Icon = icon === "check" ? CheckCircle : icon === "alert" ? AlertCircle : Sparkles;

    return (
        <Card className="overflow-hidden border shadow-sm">
            <div className={`bg-gradient-to-r ${gradient} p-5`}>
                <h3 className="font-semibold flex items-center gap-2 text-base">
                    <Icon className={`h-5 w-5 ${iconColor}`} />
                    {title}
                </h3>
            </div>
            <CardContent className="p-5">
                <ul className="space-y-3">
                    {items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                            <Icon className={`h-4 w-4 ${iconColor} mt-0.5 shrink-0`} />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
}
