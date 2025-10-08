'use client';

import StoryPage from "@/pages/StoriesPage";
import { Analytics} from "@vercel/analytics/next";


function StoriesPage(){
    return(
        <>
            <Analytics/>
            <StoryPage/>
        </>
    )
}

export default StoriesPage;