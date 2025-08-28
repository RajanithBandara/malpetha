'use client';

import Navbar from "@/components/NavBar";
import { usePathname } from "next/navigation";

function NavbarHandler() {
    const pathname = usePathname();
    const isRegisterPage = pathname === '/register' || pathname?.startsWith('/register/') || pathname === '/register-opensoon';
    const isLoadingPage = pathname === '/' ;
    const isAdminpage = pathname?.startsWith('/admin/');

    if (isRegisterPage || isLoadingPage || isAdminpage) {
        return null;
    }

    return <Navbar />;
}

export default NavbarHandler;