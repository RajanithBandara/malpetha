'use client';

import Navbar from "@/components/NavBar";
import { usePathname } from "next/navigation";

function NavbarHandler() {
    const pathname = usePathname();
    const isRegisterPage = pathname === '/register' || pathname?.startsWith('/register/') || pathname === '/register-opensoon';
    const isLoadingPage = pathname === '/' ;
    const isAdminpage = pathname?.startsWith('/admin/');
    const isLoginPage = pathname === '/login' ||  pathname === '/vlog'  || pathname?.startsWith('/vlog/');

    if (isRegisterPage || isLoadingPage || isAdminpage || isLoginPage) {
        return null;
    }

    return <Navbar />;
}

export default NavbarHandler;