'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AdminPanel from "@/pages/AdminPanel";

export default function Admin() {
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
        }
    }, [router]);

    return <AdminPanel />;
}
