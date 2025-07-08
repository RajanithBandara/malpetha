'use client';

import Navbar from "@/components/NavBar";
import HomeCarousel from "@/components/home-components/HomeCarousel";
import HomeEventDescription from "@/components/home-components/HomeEventDescription";
import HomeCompetitionDesc from "@/components/home-components/HomeCompetitionDesc";

function HomePage() {
    return(
        <>
            <div className={"scroll-smooth"}>
                <Navbar/>
                <HomeCarousel/>
                <HomeEventDescription/>
                <HomeCompetitionDesc/>
            </div>
        </>
    )
}

export default HomePage;