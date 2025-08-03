'use client';

import {usePathname} from "next/navigation";
import Footer from "@/components/Footer";

function FooterHandler(){
    const usepathname = usePathname();
    const isRegisterpage = usepathname === '/register' || usepathname === '/register-opensoon' || usepathname?.startsWith('/register/');
    const isLoadingPage = usepathname === '/' ;

    if (isRegisterpage || isLoadingPage) {
        return null
    }

    return <Footer/>
}


export default FooterHandler;