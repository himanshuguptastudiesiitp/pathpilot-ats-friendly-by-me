"use client";

import { Mail, Send, Copy, Sparkles, User, Building, Target, Check, RotateCcw, History } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

type Draft = {
    id: number;
    generated_email: string;
    company: string;
};

const fields = [
    { key: "recipientName", label: "Recipient Name", placeholder: "John Doe", icon: User },
    { key: "company", label: "Company Name", placeholder: "Tech Corp", icon: Building },
    { key: "role", label: "Their Role / Field", placeholder: "AI Research", icon: Target },
    { key: "goal", label: "Your Goal", placeholder: "exploring job opportunities", icon: Sparkles },
];

export default function ColdEmailPage() {
    const [formData, setFormData] = useState({ recipientName: "", company: "", role: "", goal: "" });
    const [generatedEmail, setGeneratedEmail] = useState("");
    const [drafts, setDrafts] = useState<Draft[]>([]);
    const [copied, setCopied] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadDrafts() {
            const res = await fetch("/api/cold-emails");
            if (!res.ok) return;
            setDrafts(await res.json());
        }
        void loadDrafts();
    }, []);

    const handleGenerate = async () => {
        setLoading(true);
        setError("");
        const res = await fetch("/api/cold-emails", {
            method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(formData),
        });
        const data = await res.json().catch(() => null);
        setLoading(false);
        if (!res.ok) { setError(data?.error || "Failed to generate email"); return; }
        setGeneratedEmail(data.generated_email);
        setDrafts((current) => [data, ...current]);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedEmail);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const allFieldsFilled = Object.values(formData).every(v => v.trim());

    return (
        <div className="space-y-6 animate-[fade-in_0.4s_ease-out]">
            <div className="flex items-center gap-4 mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-md">
                    <Mail className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">Cold Email Generator</h1>
                    <p className="text-sm text-muted-foreground">Create professional networking emails</p>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-5">
                <Card className="lg:col-span-2 border shadow-sm">
                    <CardHeader className="pb-4">
                        <CardTitle className="text-base flex items-center gap-2">
                            <Target className="h-5 w-5 text-primary" />
                            Email Details
                        </CardTitle>
                        <CardDescription>Fill in the details to generate a personalized email</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {fields.map(({ key, label, placeholder, icon: Icon }) => (
                            <div key={key}>
                                <label className="text-sm font-medium flex items-center gap-2 mb-1.5 text-foreground/80">
                                    <Icon className="h-4 w-4 text-muted-foreground" />
                                    {label}
                                </label>
                                <input
                                    type="text"
                                    value={(formData as any)[key]}
                                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                                    placeholder={placeholder}
                                    className="w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm transition-all focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary outline-none"
                                />
                            </div>
                        ))}
                        <Button onClick={handleGenerate} disabled={loading || !allFieldsFilled} className="w-full gap-2 rounded-xl mt-2">
                            <Sparkles className="h-4 w-4" />
                            {loading ? "Generating..." : "Generate Email"}
                        </Button>
                        {error && (
                            <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-xl px-3 py-2 border border-destructive/20">
                                <span className="h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />
                                {error}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="lg:col-span-3 border shadow-sm">
                    <CardHeader className="pb-4 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-base flex items-center gap-2">
                                <Mail className="h-5 w-5 text-primary" />
                                Generated Email
                            </CardTitle>
                            <CardDescription>
                                {generatedEmail ? "Your personalized email draft" : "Preview will appear here"}
                            </CardDescription>
                        </div>
                        {generatedEmail && (
                            <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="rounded-full">AI Generated</Badge>
                                <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2 rounded-xl">
                                    {copied ? <><Check className="h-4 w-4" /> Copied!</> : <><Copy className="h-4 w-4" /> Copy</>}
                                </Button>
                            </div>
                        )}
                    </CardHeader>
                    <CardContent>
                        {generatedEmail ? (
                            <div className="bg-muted/40 rounded-xl border p-5 whitespace-pre-wrap text-sm font-mono leading-relaxed min-h-[280px]">
                                {generatedEmail}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center min-h-[280px] text-center rounded-xl bg-muted/20 border border-dashed">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 mb-4">
                                    <Mail className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <p className="text-muted-foreground font-medium">No email generated yet</p>
                                <p className="text-sm text-muted-foreground/60 mt-1">Fill in the details and click generate</p>
                            </div>
                        )}
                    </CardContent>
                    {generatedEmail && (
                        <div className="px-6 pb-6 flex gap-2">
                            <Button className="gap-2 rounded-xl">
                                <Send className="h-4 w-4" />
                                Send Email
                            </Button>
                            <Button variant="outline" onClick={() => setGeneratedEmail("")} className="gap-2 rounded-xl">
                                <RotateCcw className="h-4 w-4" />
                                Clear
                            </Button>
                        </div>
                    )}
                </Card>
            </div>

            {drafts.length > 0 && (
                <Card className="border shadow-sm">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                            <History className="h-4 w-4" />
                            Saved Drafts
                        </CardTitle>
                        <CardDescription>Previously generated emails</CardDescription>
                    </CardHeader>
                    <CardContent className="pb-4">
                        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                            {drafts.slice(0, 6).map((draft) => (
                                <button
                                    key={draft.id}
                                    onClick={() => setGeneratedEmail(draft.generated_email)}
                                    className="group flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm transition-all hover:bg-accent hover:border-primary/30 hover:shadow-sm"
                                >
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-500/5 group-hover:scale-110 transition-transform">
                                        <Mail className="h-4 w-4 text-amber-500" />
                                    </div>
                                    <span className="truncate font-medium">{draft.company || "Untitled company"}</span>
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
