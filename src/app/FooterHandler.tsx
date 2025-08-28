'use client';

import {usePathname} from "next/navigation";
import Footer from "@/components/Footer";

function FooterHandler(){
    const usepathname = usePathname();
    const isRegisterpage = usepathname === '/register' || usepathname === '/register-opensoon' || usepathname?.startsWith('/register/');
    const isLoadingPage = usepathname === '/' ;
    const isAdminpage = usepathname?.startsWith('/admin/');

    if (isRegisterpage || isLoadingPage || isAdminpage) {
        return null
    }

    return <Footer/>
}


export default FooterHandler;