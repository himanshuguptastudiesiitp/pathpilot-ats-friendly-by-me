"use client";

import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import { ArrowRight, Bot, CheckCircle2, FileSearch, Mail, Map, Sparkles, Target, MessageCircleQuestion, BarChart3, Users, FileText, Briefcase, Code2, Database, Globe, Star, Check, X, ChevronDown, Rocket } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const features = [
  {
    title: "AI Career Chatbot",
    description: "Ask career questions and get practical guidance in simple language.",
    icon: Bot,
  },
  {
    title: "Resume Analyzer",
    description: "Generate score, strengths, improvements, and ATS-focused suggestions.",
    icon: FileSearch,
  },
  {
    title: "Career Roadmap",
    description: "Create a phase-wise learning path for any target role.",
    icon: Map,
  },
  {
    title: "Cold Email Generator",
    description: "Write professional outreach emails for internships and networking.",
    icon: Mail,
  },
  {
    title: "Interview Practice",
    description: "Role-based questions with AI tips and preparation guidance.",
    icon: MessageCircleQuestion,
  },
];

const steps = ["Login securely", "Choose a career tool", "Generate AI guidance", "Save progress in dashboard"];

export default function Home() {
  const { user } = useUser();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl shadow-lg shadow-primary/25 transition-transform group-hover:scale-105">
              <Image src="/logo.png" alt="AI Career Coach" fill className="object-cover" priority />
            </div>
            <div>
              <p className="font-semibold leading-none">AI Career Coach</p>
              <p className="text-xs text-muted-foreground">College career assistant</p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            {!user ? (
              <SignInButton mode="modal" signUpForceRedirectUrl="/dashboard">
                <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md hover:shadow-primary/25 active:scale-[0.98]">
                  Get Started
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </SignInButton>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/dashboard" className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:block">
                  Dashboard
                </Link>
                <UserButton />
              </div>
            )}
          </div>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-32">
        <div className="flex flex-col justify-center animate-[slide-up_0.6s_ease-out]">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border bg-primary/5 px-3 py-1.5 text-sm text-muted-foreground shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            Gemini powered career guidance
          </div>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-[1.1]">
            Build your career plan with an{' '}
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">AI coach</span>
            {' '}that feels practical.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Analyze resumes, generate role-based roadmaps, practice career decisions, and create outreach emails from one polished dashboard.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-700 px-6 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]">
              Open Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/dashboard/chatbot" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border bg-card px-6 text-sm font-medium shadow-sm transition-all hover:bg-accent hover:shadow-md active:scale-[0.98]">
              Try Chatbot
              <Bot className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="animate-[slide-up_0.8s_ease-out] rounded-2xl border bg-gradient-to-b from-card to-muted/30 p-6 shadow-lg hover:shadow-xl transition-shadow">
          <div className="rounded-xl border bg-background/80 p-5 backdrop-blur-sm">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-md">
                <Target className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-lg">Full Stack Developer Plan</p>
                <p className="text-sm text-muted-foreground">Generated roadmap preview</p>
              </div>
            </div>
            <div className="space-y-3">
              {["JavaScript + React foundation", "Node.js + API development", "Database + authentication", "Projects + deployment + interviews"].map((item, index) => (
                <div key={item} className="group flex items-center gap-3 rounded-xl border bg-card p-3.5 transition-all hover:border-primary/30 hover:shadow-sm hover:-translate-y-0.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 text-sm font-semibold text-primary">
                    {index + 1}
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-bold">Everything for a strong college demo</h2>
            <p className="mt-3 text-muted-foreground text-lg">Frontend, backend APIs, auth, database-ready tables, and AI generation flow.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {features.map((feature, i) => (
              <Link
                key={feature.title}
                href="/dashboard"
                className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-lg hover:-translate-y-1"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold">How it works</h2>
            <p className="mt-3 text-muted-foreground text-lg leading-relaxed">
              Simple enough to explain in viva, strong enough to look like a complete project.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, i) => (
              <div
                key={step}
                className="group flex items-center gap-4 rounded-xl border bg-card p-5 shadow-sm transition-all hover:border-green-500/30 hover:shadow-md hover:-translate-y-0.5"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-green-600 group-hover:bg-green-500/20 transition-colors">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="font-medium">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold">Trusted by students</h2>
          <p className="mx-auto mt-3 mb-12 max-w-xl text-center text-lg text-muted-foreground">Numbers speak louder than words.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BarChart3, value: "5+", label: "AI Tools" },
              { icon: Users, value: "500+", label: "Active Users" },
              { icon: FileText, value: "1K+", label: "Resumes Analyzed" },
              { icon: Briefcase, value: "50+", label: "Career Roadmaps" },
            ].map((stat) => (
              <div key={stat.label} className="group rounded-xl border bg-card p-6 text-center shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:scale-110 transition-transform">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">Built with modern tech</h2>
            <p className="mt-3 text-lg text-muted-foreground">Powered by industry-standard tools and frameworks.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {["Next.js", "React", "TypeScript", "Tailwind CSS", "Drizzle ORM", "PostgreSQL", "Supabase", "Clerk", "Gemini AI", "Inngest", "Resend", "shadcn/ui"].map((tech) => (
              <div key={tech} className="inline-flex items-center gap-2 rounded-lg border bg-card px-4 py-2 text-sm font-medium shadow-sm transition-all hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5">
                <div className="h-2 w-2 rounded-full bg-primary" />
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">What students say</h2>
            <p className="mt-3 text-lg text-muted-foreground">Real feedback from college users.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { name: "Priya Sharma", role: "CS Student", text: "The resume analyzer helped me fix my ATS score from 40 to 85. Got 3 interview calls in a week!" },
              { name: "Rahul Verma", role: "Final Year", text: "Career roadmap feature is amazing. It gave me a clear 6-month plan for frontend roles." },
              { name: "Ananya Gupta", role: "Graduate", text: "Cold email generator saved me hours of drafting. Landed an internship at a startup." },
            ].map((review) => (
              <div key={review.name} className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md hover:-translate-y-1">
                <div className="mb-3 flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />)}
                </div>
                <p className="mb-4 text-sm text-muted-foreground leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                <div className="flex items-center gap-3 border-t pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-blue-600 text-xs font-bold text-white">{review.name.charAt(0)}</div>
                  <div>
                    <p className="text-sm font-medium">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">Simple pricing</h2>
            <p className="mt-3 text-lg text-muted-foreground">Start free, upgrade when you need more.</p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {[
              {
                name: "Free", price: "₹0", desc: "Perfect for getting started", popular: false,
                features: ["AI Career Chatbot", "Resume Analyzer (3/month)", "Basic Roadmaps", "Community support"],
                missing: ["Unlimited analyses", "Priority support"],
              },
              {
                name: "Pro", price: "₹199", desc: "For serious career planning", popular: true,
                features: ["Everything in Free", "Unlimited Resume Analysis", "Advanced Roadmaps", "Cold Email Generator", "Interview Practice", "Priority support"],
                missing: [],
              },
            ].map((plan) => (
              <div key={plan.name} className={`group relative rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-lg ${plan.popular ? "border-primary shadow-md ring-1 ring-primary" : ""}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground shadow-sm">
                    <Sparkles className="h-3 w-3" /> Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-1 text-muted-foreground text-sm">{plan.desc}</p>
                <p className="mt-4 text-4xl font-bold">{plan.price}<span className="text-base font-normal text-muted-foreground">/month</span></p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-green-500" /> {f}
                    </li>
                  ))}
                  {plan.missing.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground/60">
                      <X className="h-4 w-4 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <button className={`mt-8 flex h-11 w-full items-center justify-center rounded-lg text-sm font-medium shadow-sm transition-all active:scale-[0.98] ${plan.popular ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md" : "border bg-card hover:bg-accent"}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/40 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">Frequently asked questions</h2>
            <p className="mt-3 text-lg text-muted-foreground">Everything you need to know.</p>
          </div>
          <div className="space-y-4">
            {[
              { q: "Is this completely free?", a: "Yes! The Free plan gives you access to the chatbot, basic resume analysis, and career roadmaps at no cost." },
              { q: "How does the AI work?", a: "We use Google Gemini API to power our chatbot, resume analysis, and roadmap generation for accurate career guidance." },
              { q: "Can I export my roadmaps?", a: "Yes, you can download roadmaps as PDF or share them directly from your dashboard." },
              { q: "Is my data safe?", a: "Absolutely. Your data is encrypted and stored securely using Supabase and Neon PostgreSQL." },
            ].map((faq) => (
              <details key={faq.q} className="group rounded-xl border bg-card shadow-sm transition-all open:border-primary/30 open:shadow-md">
                <summary className="flex cursor-pointer items-center justify-between px-6 py-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <div className="border-t px-6 py-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-2xl border bg-gradient-to-b from-card to-muted/30 p-10 shadow-lg sm:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 shadow-lg shadow-primary/25">
              <Rocket className="h-7 w-7 text-white" />
            </div>
            <h2 className="mt-6 text-3xl font-bold">Ready to build your career?</h2>
            <p className="mt-3 text-lg text-muted-foreground">Join hundreds of students already using AI Career Coach.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {!user ? (
                <SignInButton mode="modal" signUpForceRedirectUrl="/dashboard">
                  <button className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-700 px-8 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]">
                    Get Started Free
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </SignInButton>
              ) : (
                <Link href="/dashboard" className="inline-flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-700 px-8 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]">
                  Go to Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="relative h-8 w-8 overflow-hidden rounded-lg shadow-sm">
                <Image src="/logo.png" alt="AI Career Coach" fill className="object-cover" />
              </div>
              <p className="text-sm font-medium">AI Career Coach</p>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} AI Career Coach. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
