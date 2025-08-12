'use client'

import { useState, useCallback, useRef } from "react"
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
import { ChevronLeft, ChevronRight } from "lucide-react"

const images = ["/carousel/carousel-home-1.jpg", "/carousel/carousel-home-2.jpg", "/carousel/carousel-home-3.jpg"]

export default function HomeCarousel() {
    const [api, setApi] = useState<CarouselApi>()
    const [selectedIndex, setSelectedIndex] = useState(0)
    useRef<typeof Autoplay | null>(null);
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
        <div className="w-full flex flex-col justify-center items-center py-6 md:py-10">
            <div className="relative w-full max-w-7xl group">
                <Carousel
                    className="w-full"
                    orientation="horizontal"
                    plugins={[Autoplay({ delay: 8000 })]}
                    opts={{ loop: true }}
                    setApi={setApi}
                >
                    <CarouselContent>
                        {images.map((src, index) => (
                            <CarouselItem key={index}>
                                <div className="relative w-full h-[320px] sm:h-[420px] md:h-[520px] lg:h-[580px] rounded-3xl overflow-hidden shadow-lg">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 z-10 pointer-events-none" />
                                    <Image
                                        src={src}
                                        alt={`Carousel Image ${index + 1}`}
                                        fill
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, 1280px"
                                        priority={index === 0}
                                    />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>

                    {/* Custom Navigation Buttons */}
                    <button
                        onClick={() => api?.scrollPrev()}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center
                                 w-12 h-12 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full shadow-lg
                                 transition-all duration-300 ease-out hover:scale-110 active:scale-95
                                 border border-gray-200/50 group/btn"
                        aria-label="Previous image"
                    >
                        <ChevronLeft className="w-5 h-5 text-gray-700 transition-transform duration-200 group-hover/btn:-translate-x-0.5" />
                    </button>

                    <button
                        onClick={() => api?.scrollNext()}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 hidden sm:flex items-center justify-center
                                 w-12 h-12 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full shadow-lg
                                 transition-all duration-300 ease-out hover:scale-110 active:scale-95
                                 border border-gray-200/50 group/btn"
                        aria-label="Next image"
                    >
                        <ChevronRight className="w-5 h-5 text-gray-700 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                    </button>

                    {/* Pagination Dots - Now positioned over the image */}
                    <div
                        className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex items-center gap-0.5 px-1 py-0.5
                                 rounded-full bg-white/30 backdrop-blur-sm shadow-sm border border-white/20
                                 sm:bottom-6 sm:gap-2 sm:px-4 sm:py-2"
                        role="tablist"
                        aria-label="Carousel navigation"
                    >
                        {images.map((_, index) => (
                            <button
                                key={index}
                                role="tab"
                                aria-selected={index === selectedIndex}
                                className={`relative transition-all duration-300 ease-out ${
                                    index === selectedIndex
                                        ? 'w-5 h-2 bg-primary rounded-full sm:w-8 sm:h-3'
                                        : 'w-2 h-2 bg-white/80 hover:bg-white rounded-full hover:scale-110 sm:w-3 sm:h-3'
                                }`}
                                onClick={() => scrollTo(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            >
                                {index === selectedIndex && (
                                    <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Hide default carousel controls */}
                    <CarouselPrevious className="hidden" />
                    <CarouselNext className="hidden" />
                </Carousel>
            </div>
        </div>
    )
}