'use client';

import HomePage from "@/pages/HomePage";
import {Analytics} from "@vercel/analytics/next";

function Home() {
    return(
        <>
            <Analytics/>
            <HomePage/>
        </>
    )
}

export default Home;