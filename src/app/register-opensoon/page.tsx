'use client';

import TimerCount from "@/components/timer-components/TimerCount";

function RegisterOpensoon(){

    const TargetDate = new Date(2025, 7, 14, 16); // Set your target date here
    return(
        <TimerCount targetDate={TargetDate} redirectUrl={'/register'} />
    )
}

export default RegisterOpensoon;