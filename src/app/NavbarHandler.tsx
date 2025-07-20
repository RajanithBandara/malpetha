'use client';

import Navbar from "@/components/NavBar";
import { usePathname } from "next/navigation";

function NavbarHandler() {
    const pathname = usePathname();
    const isRegisterPage = pathname === '/register' || pathname?.startsWith('/register/');
    const isLoadingPage = pathname === '/' ;

    if (isRegisterPage || isLoadingPage) {
        return null;
    }

    return <Navbar />;
}

export default NavbarHandler;