'use client';

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { auth } from "@/app/firebase";
import { signOut } from "firebase/auth";
import React from "react";

const navItems = [
    { label: "Home", href: "/admin/dashboard" },
    { label: "Team Register", href: "/admin/dashboard/team" },
    { label: "Scheduled List", href: "/admin/dashboard/scheduled-list" },
    { label: "Documents", href: "/admin/dashboard/documents" },
    { label: "Attendance", href: "/admin/dashboard/attendance" },
    { label: "Volunteer Register", href: "/admin/dashboard/volunteer-reg" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter(); // ✅ Correct placement

    const handleLogout = () => {
        if (!auth) return;

        signOut(auth)
            .then(() => {
                document.cookie = "token=; path=/; max-age=0";

                localStorage.removeItem("token");

                router.push("/login");
            })
            .catch((error) => {
                console.error("Logout error:", error);
                alert("Failed to log out. Please try again.");
            });
    };

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex w-64 flex-col bg-white shadow-md">
                <div className="p-4 text-xl font-bold border-b">My Dashboard</div>
                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link key={item.href} href={item.href}>
                            <Button
                                variant={pathname === item.href ? "default" : "ghost"}
                                className="w-full justify-start"
                            >
                                {item.label}
                            </Button>
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t">
                    <Button variant="destructive" className="w-full" onClick={handleLogout}>
                        Logout
                    </Button>
                </div>
            </aside>

            {/* Mobile Sidebar */}
            <Sheet>
                <SheetTrigger className="md:hidden absolute top-4 left-4 z-50">
                    <Menu className="w-6 h-6" />
                </SheetTrigger>
                <SheetContent side="left" className="w-64 bg-white">
                    <div className="p-4 text-xl font-bold border-b">My Dashboard</div>
                    <nav className="flex-1 p-4 space-y-2">
                        {navItems.map((item) => (
                            <Link key={item.href} href={item.href}>
                                <Button
                                    variant={pathname === item.href ? "default" : "ghost"}
                                    className="w-full justify-start"
                                >
                                    {item.label}
                                </Button>
                            </Link>
                        ))}
                    </nav>
                    <div className="p-4 border-t">
                        <Button variant="destructive" className="w-full" onClick={handleLogout}>
                            Logout
                        </Button>
                    </div>
                </SheetContent>
            </Sheet>

            {/* Main Content */}
            <main className="flex-1 p-6 overflow-y-auto">{children}</main>
        </div>
    );
}
