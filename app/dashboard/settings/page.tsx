"use client";

import { Settings as SettingsIcon, User, Bell, Shield, Mail, Check, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppUser } from "@/app/provider";

const settingsSections = [
    {
        icon: User,
        title: "Profile",
        description: "Your personal information",
        gradient: "from-blue-500/20 to-blue-500/5",
        iconBg: "from-blue-500 to-blue-600",
        items: [
            { label: "Name", key: "name" },
            { label: "Email", key: "email" },
        ]
    },
    {
        icon: Bell,
        title: "Notifications",
        description: "Manage your notification preferences",
        gradient: "from-amber-500/20 to-amber-500/5",
        iconBg: "from-amber-500 to-amber-600",
        items: [],
        status: "Coming soon"
    },
    {
        icon: Shield,
        title: "Security",
        description: "Password and authentication settings",
        gradient: "from-emerald-500/20 to-emerald-500/5",
        iconBg: "from-emerald-500 to-emerald-600",
        items: [],
        status: "Managed by Clerk"
    },
];

export default function SettingsPage() {
    const { appUser } = useAppUser();

    return (
        <div className="space-y-6 animate-[fade-in_0.4s_ease-out]">
            <div className="flex items-center gap-4 mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-600 to-slate-700 text-white shadow-md">
                    <SettingsIcon className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">Settings</h1>
                    <p className="text-sm text-muted-foreground">Manage your account preferences</p>
                </div>
            </div>

            <div className="space-y-5">
                {settingsSections.map((section) => (
                    <Card key={section.title} className="overflow-hidden border shadow-sm">
                        <div className={`bg-gradient-to-r ${section.gradient} p-5`}>
                            <div className="flex items-center gap-4">
                                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${section.iconBg} text-white shadow-sm`}>
                                    <section.icon className="h-5 w-5" />
                                </div>
                                <div className="flex-1">
                                    <h2 className="font-semibold text-base">{section.title}</h2>
                                    <p className="text-sm text-muted-foreground">{section.description}</p>
                                </div>
                                {section.status && (
                                    <Badge variant="secondary" className="rounded-full">{section.status}</Badge>
                                )}
                            </div>
                        </div>
                        {section.items.length > 0 && (
                            <CardContent className="p-5">
                                <div className="space-y-3">
                                    {section.items.map((item) => (
                                        <div key={item.label} className="flex items-center justify-between rounded-xl bg-muted/30 px-4 py-3 border">
                                            <span className="text-sm text-muted-foreground">{item.label}</span>
                                            <span className="text-sm font-medium flex items-center gap-2">
                                                <Check className="h-3.5 w-3.5 text-emerald-500" />
                                                {item.key === "name" ? (appUser?.name || "N/A") : (appUser?.email || "N/A")}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        )}
                        {!section.items.length && (
                            <CardContent className="p-5">
                                <div className="flex items-center justify-center rounded-xl bg-muted/20 border border-dashed py-8">
                                    <p className="text-sm text-muted-foreground">{section.status === "Coming soon" ? "No notification settings configured yet." : "Security settings managed by Clerk."}</p>
                                </div>
                            </CardContent>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    );
}