'use client'


import Navbar from "@/components/NavBar";
import GalleryCards from "@/components/event-gallery-components/GalleryCards";

export default function EventGallery() {
    return (
        <div className={"scroll-smooth"}>
        <Navbar/>
        <GalleryCards/>
        </div>
    )
}