'use client';

import {motion} from "framer-motion";
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import Image from "next/image";

function GalleryCards(){
    const events = [
        {
            id: 1,
            title: "Tech Fest 2025",
            description: "Join us for a day of innovation and creativity.",
            imageUrl: "/cardcontent.png",
            footer: "Date: Aug 15, 2025",
        },
        {
            id: 2,
            title: "Hackathon Night",
            description: "Code all night and win big!",
            imageUrl: "/cardcontent.png",
            footer: "Date: Sept 10, 2025",
        },
        {
            id: 3,
            title: "AI Conference",
            description: "Explore the future of Artificial Intelligence.",
            imageUrl: "/cardcontent.png",
            footer: "Date: Oct 1, 2025",
        },
        {
            id: 4,
            title: "Tech Fest 2025",
            description: "Join us for a day of innovation and creativity.",
            imageUrl: "/cardcontent.png",
            footer: "Date: Aug 15, 2025",
        },
        {
            id: 5,
            title: "Hackathon Night",
            description: "Code all night and win big!",
            imageUrl: "/cardcontent.png",
            footer: "Date: Sept 10, 2025",
        },
        {
            id: 6,
            title: "AI Conference",
            description: "Explore the future of Artificial Intelligence.",
            imageUrl: "/cardcontent.png",
            footer: "Date: Oct 1, 2025",
        },
        {
            id: 7,
            title: "Tech Fest 2025",
            description: "Join us for a day of innovation and creativity.",
            imageUrl: "/cardcontent.png",
            footer: "Date: Aug 15, 2025",
        },
        {
            id: 8,
            title: "Hackathon Night",
            description: "Code all night and win big!",
            imageUrl: "/cardcontent.png",
            footer: "Date: Sept 10, 2025",
        },
        {
            id: 9,
            title: "AI Conference",
            description: "Explore the future of Artificial Intelligence.",
            imageUrl: "/cardcontent.png",
            footer: "Date: Oct 1, 2025",
        },
        {
            id: 10,
            title: "Tech Fest 2025",
            description: "Join us for a day of innovation and creativity.",
            imageUrl: "/cardcontent.png",
            footer: "Date: Aug 15, 2025",
        },
        {
            id: 11,
            title: "Hackathon Night",
            description: "Code all night and win big!",
            imageUrl: "/cardcontent.png",
            footer: "Date: Sept 10, 2025",
        },
        {
            id: 12,
            title: "AI Conference",
            description: "Explore the future of Artificial Intelligence.",
            imageUrl: "/cardcontent.png",
            footer: "Date: Oct 1, 2025",
        },
    ]

    return(
        <div className="scroll-smooth font-poppins">
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {events.map((event, index) => (
                    <motion.div
                        key={event.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.05 }}
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <Card className="w-full shadow-lg hover:shadow-2xl transition-shadow duration-300">
                            <CardHeader>
                                <div className="relative w-full h-40 rounded-md overflow-hidden">
                                    <Image
                                        src={event.imageUrl}
                                        alt={event.title}
                                        layout="fill"
                                        objectFit="cover"
                                    />
                                </div>
                                <CardTitle>{event.title}</CardTitle>
                                <CardDescription>{event.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p>This is a preview of what the event offers.</p>
                            </CardContent>
                            <CardFooter>
                                <p>{event.footer}</p>
                            </CardFooter>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>


    )
}

export default GalleryCards;