'use client'

import Navbar from "@/components/NavBar"
import CompetitionPageAbout from "@/components/competition-components/CompetitionPageAbout";
import CompetitionPageRules from "@/components/competition-components/CompetitionPageRules";

export default function CompetitionPage() {
    return (
        <div className="bg-white text-gray-800">
            <Navbar />
            <CompetitionPageAbout/>
            <CompetitionPageRules/>
        </div>
    )
}
