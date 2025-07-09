'use client';
import { useRouter } from "next/navigation"; // Fixed capitalization
import { useState, useEffect } from "react"; // Added missing imports
import AdminPanel from "@/pages/AdminPanel";

export default function Admin() {
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check for auth token
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
        } else {
            // Here you could verify the token validity with your API
            setIsAuthorized(true);
        }
        setIsLoading(false);
    }, [router]);

    if (isLoading) {
        return <div>Loading...</div>; // or a spinner
    }

    if (!isAuthorized) {
        return null; // Nothing to render while redirecting
    }

    return <AdminPanel />;
}