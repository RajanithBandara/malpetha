'use client';

import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import Image from "next/image";

function EventPageCards(){
    return(
        <section className="py-16 px-6 md:px-16 font-poppins">
            <h2 className="text-3xl font-semibold text-center mb-12">Exploring Global Folklore</h2>
            <div className="max-w-4xl mx-auto space-y-8">
                {[
                    {
                        title: "Oral Traditions & Storytelling",
                        image: "/carousel1.jpeg",
                        desc: "Discover how stories have been passed down through generations, preserving cultural wisdom " +
                            "Discover how stories have been passed down through generations, preserving cultural wisdom and community" +
                            "Discover how stories have been passed down through generations, preserving cultural wisdom and communityDiscover how stories have been passed down through generations, preserving cultural wisdom and communityDiscover how stories have been passed down through generations, preserving cultural wisdom and communityDiscover how stories have been passed down through generations, preserving cultural wisdom and communityDiscover how stories have been passed down through generations, preserving cultural wisdom and communityDiscover how stories have been passed down through generations, preserving cultural wisdom and communityand community identity across different civilizations.",
                        align: "right"
                    },
                    {
                        title: "Mythical Creatures & Symbolism",
                        image: "/creatures.jpg",
                        desc: "Explore the fascinating world of mythical beings that populate folklore worldwide, from dragons and fairies to phoenixes and water spirits.",
                        align: "left"
                    },
                    {
                        title: "Folk Music & Dance",
                        image: "/folk-music.jpg",
                        desc: "Experience the rhythms, movements, and melodies that have shaped cultural expression and celebration across continents and centuries.",
                        align: "right"
                    },
                    {
                        title: "Traditional Crafts & Artforms",
                        image: "/crafts.jpg",
                        desc: "Admire the intricate craftsmanship and artistic traditions that tell stories through visual media, from weaving and pottery to masks and puppetry.",
                        align: "left"
                    },
                    {
                        title: "Modern Interpretations",
                        image: "/modern-folk.jpg",
                        desc: "See how contemporary artists and communities are reimagining folklore for new generations, keeping ancient traditions relevant in today's world.",
                        align: "right"
                    },
                ].map((item, i) => (
                    <Card key={i} className="shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition duration-300">
                        <div className="md:flex">
                            <div className={`rounded-lg md:w-2/5 ${item.align === "right" ? "md:order-first" : "md:order-last"}`}>
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={800}
                                    height={400}
                                    className="object-cover w-full h-full min-h-[200px]"
                                />
                            </div>
                            <div className="md:w-3/5 p-6">
                                <CardHeader className="p-0 pb-2">
                                    <CardTitle>{item.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-0">
                                    <p className="text-gray-600">{item.desc}</p>
                                </CardContent>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    )
}

export default EventPageCards;