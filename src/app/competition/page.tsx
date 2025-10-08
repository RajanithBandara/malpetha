'use client';

import CompetitionPage from "@/pages/CompetitionPage";
import {Analytics} from "@vercel/analytics/next";

function Competition() {
  return (
      <>
          <Analytics/>
          <CompetitionPage/>
      </>
  );
}

export default Competition;