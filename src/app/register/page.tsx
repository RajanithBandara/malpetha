import RegisterPage from "@/pages/RegisterPage";
import {Analytics} from "@vercel/analytics/next";

function Register(){
    return(
        <>
            <Analytics/>
            <RegisterPage/>
        </>
    )
}

export default Register;