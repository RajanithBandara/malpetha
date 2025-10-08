'use client';

import EventPage from "@/pages/EventPage";
import {Analytics} from "@vercel/analytics/next";

function Event(){
    return(
        <>
            <Analytics/>
            <EventPage/>
        </>
    );
}

export default Event;