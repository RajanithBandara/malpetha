'use client'

import { useState, useCallback } from "react"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious
} from "@/components/ui/carousel"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import { useEffect } from "react"
import type { CarouselApi } from "@/components/ui/carousel"

const images = ["/carousel/carousel-home-1.jpg", "/carousel/carousel-home-2.jpg", "/carousel/carousel-home-3.jpg"]

export default function HomeCarousel() {
    const [api, setApi] = useState<CarouselApi>()
    const [selectedIndex, setSelectedIndex] = useState(0)

    useEffect(() => {
        if (!api) return

        const onSelect = () => {
            setSelectedIndex(api.selectedScrollSnap())
        }

        api.on("select", onSelect)
        return () => {
            api.off("select", onSelect)
        }
    }, [api])

    const scrollTo = useCallback(
        (index: number) => api && api.scrollTo(index),
        [api]
    )

    return (
        <div className="w-full flex flex-col justify-center items-center py-4 md:py-8">
            <div className="relative w-full max-w-7xl">
                <Carousel
                    className="w-full"
                    orientation="horizontal"
                    plugins={[Autoplay({ delay: 5000 })]}
                    opts={{ loop: true }}
                    setApi={setApi}
                >
                    <CarouselContent>
                        {images.map((src, index) => (
                            <CarouselItem key={index}>
                                <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[450px] rounded-md overflow-hidden">
                                    <Image
                                        src={src}
                                        alt={`Carousel Image ${index + 1}`}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, 1280px"
                                        priority={index === 0}
                                    />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>

                    <CarouselPrevious className="hidden sm:flex h-8 w-8 sm:h-10 sm:w-10 left-2" />
                    <CarouselNext className="hidden sm:flex h-8 w-8 sm:h-10 sm:w-10 right-2" />
                </Carousel>
            </div>

            <div className="flex gap-2 mt-3 md:mt-4">
                {images.map((_, index) => (
                    <button
                        key={index}
                        className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-colors ${
                            index === selectedIndex ? 'bg-primary' : 'bg-gray-300'
                        }`}
                        onClick={() => scrollTo(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}