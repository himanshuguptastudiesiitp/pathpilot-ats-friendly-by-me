"use client";

import { Bot, MessageCircle, Mic, Volume2, VolumeX, MicOff, SendHorizonal, Sparkles, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState, useRef } from "react";

type ChatMessage = {
    id?: number;
    role: "user" | "assistant";
    content: string;
};

const sampleQuestions = [
    "How do I transition into AI engineering?",
    "What skills do I need for a data science role?",
    "How can I improve my resume?",
    "What career path should I take?",
];

export default function ChatbotPage() {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: "assistant", content: "Hi! I'm your AI Career Coach. How can I help you today?" },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [isRecording, setIsRecording] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [autoSpeak, setAutoSpeak] = useState(false);
    const recognitionRef = useRef<any>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        async function loadMessages() {
            const res = await fetch("/api/chat");
            if (!res.ok) return;
            const data = await res.json();
            if (data.length) setMessages(data);
        }
        void loadMessages();
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const handleSend = async () => {
        const message = input.trim();
        if (!message || loading) return;
        setInput("");
        setError("");
        setLoading(true);
        setMessages((current) => [...current, { role: "user", content: message }]);
        const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ message }),
        });
        const data = await res.json().catch(() => null);
        setLoading(false);
        if (!res.ok) {
            setError("AI service abhi connect nahi ho pa rahi. Server restart karo ya API key/network check karo.");
            return;
        }
        setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
        if (autoSpeak) speakText(data.reply);
    };

    const startRecording = () => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) { setError("Browser doesn't support voice input. Use Chrome or Edge."); return; }
        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = "en-US";
        recognition.onstart = () => { setIsRecording(true); setError(""); };
        recognition.onresult = (event: any) => { setInput(event.results[0][0].transcript); };
        recognition.onerror = () => { setError("Voice recognition failed - try again"); setIsRecording(false); };
        recognition.onend = () => setIsRecording(false);
        recognition.start();
    };

    const stopRecording = () => { recognitionRef.current?.stop(); setIsRecording(false); };

    const speakText = async (text: string) => {
        setIsSpeaking(true);
        try {
            const res = await fetch("/api/bhashini-tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
            const data = await res.json();
            if (data.audio) {
                const audio = new Audio(`data:audio/wav;base64,${data.audio}`);
                audio.onended = () => setIsSpeaking(false);
                audio.onerror = () => fallbackToBrowserTTS(text);
                await audio.play();
                return;
            }
        } catch { }
        fallbackToBrowserTTS(text);
    };

    const fallbackToBrowserTTS = (text: string) => {
        if (!("speechSynthesis" in window)) { setIsSpeaking(false); return; }
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-US"; utterance.rate = 1;
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        speechSynthesis.speak(utterance);
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col animate-[fade-in_0.4s_ease-out]">
            <div className="flex items-center gap-4 mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md">
                    <Bot className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">AI Career Chatbot</h1>
                    <p className="text-sm text-muted-foreground">Get instant career guidance</p>
                </div>
                <Badge variant="secondary" className="ml-auto rounded-full">
                    {messages.filter(m => m.role === "assistant").length} responses
                </Badge>
            </div>

            <Card className="flex-1 flex flex-col mb-4 overflow-hidden border shadow-sm">
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {messages.map((msg, i) => (
                        <div key={msg.id ?? i} className={`flex items-start gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                            {msg.role === "assistant" && (
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xs font-bold mt-1 shadow-sm">
                                    AI
                                </div>
                            )}
                            <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                                msg.role === "user"
                                    ? "bg-primary text-primary-foreground rounded-tr-md"
                                    : "bg-muted/80 rounded-tl-md border"
                            }`}>
                                {msg.content}
                            </div>
                            {msg.role === "user" && (
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary mt-1">
                                    <User className="h-4 w-4" />
                                </div>
                            )}
                        </div>
                    ))}
                    {loading && (
                        <div className="flex items-start gap-3">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xs font-bold shadow-sm">
                                AI
                            </div>
                            <div className="bg-muted/80 rounded-2xl rounded-tl-md px-5 py-3.5 border">
                                <div className="flex gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                                    <span className="h-2 w-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                                    <span className="h-2 w-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                                </div>
                            </div>
                        </div>
                    )}
                    {error && (
                        <div className="flex justify-center">
                            <div className="bg-destructive/10 text-destructive text-sm rounded-xl px-4 py-2 border border-destructive/20">
                                {error}
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="border-t bg-muted/20 p-4">
                    <div className="flex gap-2 items-center">
                        <Button
                            type="button"
                            variant={isRecording ? "destructive" : "outline"}
                            size="icon"
                            onClick={isRecording ? stopRecording : startRecording}
                            disabled={loading}
                            title={isRecording ? "Stop Recording" : "Voice Input"}
                            className="shrink-0 rounded-xl"
                        >
                            {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                        </Button>
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Ask me anything about your career..."
                                className="w-full rounded-xl border bg-background px-4 py-2.5 pr-10 text-sm focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary outline-none transition-all"
                            />
                        </div>
                        <Button onClick={handleSend} disabled={loading || !input.trim()} className="shrink-0 rounded-xl gap-2">
                            <SendHorizonal className="h-4 w-4" />
                            Send
                        </Button>
                        {messages.length > 1 && (
                            <Button
                                type="button"
                                variant={autoSpeak ? "default" : "outline"}
                                size="icon"
                                onClick={() => setAutoSpeak(!autoSpeak)}
                                title={autoSpeak ? "Auto-Speak ON" : "Auto-Speak OFF"}
                                className="shrink-0 rounded-xl"
                            >
                                {autoSpeak ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                            </Button>
                        )}
                    </div>
                    {isRecording && (
                        <div className="mt-2 flex items-center gap-2 text-destructive text-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75"></span>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-destructive"></span>
                            </span>
                            Recording... Speak now!
                        </div>
                    )}
                </div>
            </Card>

            <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground font-medium mr-1">Try asking:</span>
                {sampleQuestions.map((q) => (
                    <button
                        key={q}
                        onClick={() => setInput(q)}
                        className="group text-xs px-3 py-1.5 rounded-full border bg-card hover:bg-accent hover:border-primary/30 transition-all hover:-translate-y-0.5"
                    >
                        {q}
                    </button>
                ))}
            </div>
        </div>
    );
}
