'use client'

import Navbar from "@/components/NavBar"
import EventPageHero from "@/components/event-components/EventPageHero";
import EventPageAbout from "@/components/event-components/EventPageAbout";
import EventPageCards from "@/components/event-components/EventPageCards";
import EventPageTimeline from "@/components/event-components/EventPageTimeline";
import EventPageRegister from "@/components/event-components/EventPageRegister";

export default function EventPage() {
    return (
        <div className="scroll-smooth">
            <Navbar />
            <EventPageHero/>
            <EventPageAbout/>
            <EventPageCards/>
            <EventPageTimeline/>
            <EventPageRegister/>
        </div>
    )
}