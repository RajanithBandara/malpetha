'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import {auth} from "@/app/firebase";
import {signOut} from "@firebase/auth";

export default function Dashboard() {

    function handleLogout() {
        if (auth) {
            signOut(auth)
                .then(() => {
                    console.log("User signed out.");
                    localStorage.removeItem("token"); // optional
                    window.location.href = "/login"; // redirect to login page
                })
                .catch((error) => {
                    console.error("Logout error:", error);
                });
        }
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="hidden md:flex w-64 flex-col bg-white shadow-md">
                <div className="p-4 text-xl font-bold border-b">My Dashboard</div>
                <nav className="flex-1 p-4 space-y-2">
                    <Button variant="ghost" className="w-full justify-start">Home</Button>
                    <Button variant="ghost" className="w-full justify-start">Analytics</Button>
                    <Button variant="ghost" className="w-full justify-start">Settings</Button>
                </nav>
                <div className="p-4 border-t">
                    <Button variant="default" className="w-full" onClick={handleLogout}>Logout</Button>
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
                        <Button variant="ghost" className="w-full justify-start">Home</Button>
                        <Button variant="ghost" className="w-full justify-start">Analytics</Button>
                        <Button variant="ghost" className="w-full justify-start">Settings</Button>
                    </nav>
                    <div className="p-4 border-t">
                        <Button variant="default" className="w-full">Logout</Button>
                    </div>
                </SheetContent>
            </Sheet>

            {/* Main Content */}
            <main className="flex-1 p-6 overflow-y-auto">
                <h1 className="text-2xl font-bold mb-4">Welcome Back 👋</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Users</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-semibold">1,230</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Revenue</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-semibold">$8,450</p>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
