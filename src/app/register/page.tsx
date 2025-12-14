import RegisterPage from "@/pages/RegisterPage";
import {Analytics} from "@vercel/analytics/next";
import RegistrationClosed from "./RegistrationClosed";

function Register(){
    const isOpen = process.env.NEXT_PUBLIC_REGISTRATION_OPEN === 'true';

    //return(
      //  <>
        //    <Analytics/>
          //  {isOpen ? <RegisterPage/> : <RegistrationClosed/>}
        //</>
    //)

    return(
        <>
            <Analytics/>
            <RegisterPage/>
        </>
    )
}

export default Register;