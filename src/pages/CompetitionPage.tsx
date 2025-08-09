'use client'

import CompetitionPageAbout from "@/components/competition-components/CompetitionPageAbout";
import CompetitionPageRules from "@/components/competition-components/CompetitionPageRules";

export default function CompetitionPage() {
    return (
        <div className="bg-white text-gray-800">
            <CompetitionPageAbout/>
            <CompetitionPageRules/>
        </div>
    )
}
