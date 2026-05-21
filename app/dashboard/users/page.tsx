"use client";

import { useEffect, useState } from "react";
import { useAppUser } from "@/app/provider";
import { Users as UsersIcon, Mail, User as UserIcon, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

interface AppUser {
    id: number;
    email: string;
    name: string;
}

export default function UsersPage() {
    const { appUser } = useAppUser();
    const [users, setUsers] = useState<AppUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        async function fetchUsers() {
            try {
                const res = await fetch("/api/users");
                if (res.ok) {
                    const data = await res.json();
                    setUsers(data);
                }
            } catch (error) {
                console.error("Failed to fetch users:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
    }, []);

    const filtered = users.filter(u =>
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-[fade-in_0.4s_ease-out]">
            <div className="flex items-center gap-4 mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-violet-600 text-white shadow-md">
                    <UsersIcon className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">Users</h1>
                    <p className="text-sm text-muted-foreground">Manage registered users</p>
                </div>
            </div>

            <Card className="border shadow-sm">
                <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-base">All Users</CardTitle>
                            <CardDescription>
                                {loading ? "Loading..." : `${users.length} registered user${users.length !== 1 ? 's' : ''}`}
                            </CardDescription>
                        </div>
                        {!loading && users.length > 0 && (
                            <div className="relative w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search users..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full rounded-xl border bg-background pl-9 pr-4 py-2 text-sm focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary outline-none transition-all"
                                />
                            </div>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="pb-4">
                    {loading ? (
                        <div className="space-y-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex items-center gap-4 p-4 rounded-xl border">
                                    <Skeleton className="h-10 w-10 rounded-full" />
                                    <div className="space-y-2 flex-1">
                                        <Skeleton className="h-4 w-40" />
                                        <Skeleton className="h-3 w-60" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center rounded-xl bg-muted/20 border border-dashed">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-violet-500/5 mb-4">
                                <UsersIcon className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <p className="text-muted-foreground font-medium">{search ? "No users match your search" : "No users found"}</p>
                            <p className="text-sm text-muted-foreground/60 mt-1">
                                {search ? "Try a different search term" : "Users will appear once they sign up"}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {filtered.map((user, i) => (
                                <div
                                    key={user.id}
                                    className="group flex items-center gap-4 rounded-xl border p-4 transition-all hover:bg-accent hover:border-primary/20 hover:shadow-sm"
                                    style={{ animationDelay: `${i * 50}ms` }}
                                >
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/20 to-violet-500/5 text-violet-600 font-semibold text-sm">
                                        {user.name?.charAt(0)?.toUpperCase() || "?"}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium text-sm flex items-center gap-2">
                                            {user.name || "Unnamed"}
                                            {appUser?.email === user.email && (
                                                <Badge variant="secondary" className="rounded-full text-[10px] px-2 py-0 h-5">You</Badge>
                                            )}
                                        </p>
                                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                                            <Mail className="h-3 w-3" />
                                            {user.email}
                                        </p>
                                    </div>
                                    <div className="shrink-0 text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                                        #{user.id}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}