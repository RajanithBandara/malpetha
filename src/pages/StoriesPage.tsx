'use client';

import { useState, useEffect } from 'react';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { type CarouselApi } from "@/components/ui/carousel";
import StoryCard from '@/components/stories-components/StoryCard';
import {RetroGrid} from "@/components/magicui/retro-grid";
import FlowerPathStoryLoading from "@/components/stories-components/StoryLoading";

interface Story {
    _id: string;
    id?: string;
    title: string;
    description: string;
    coverImage: string;
    pdfPath: string;
    category?: string;
    tags?: string[];
    createdAt: string;
    updatedAt: string;
}

function StoryPage() {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);
    const [count, setCount] = useState(0);
    const [mounted, setMounted] = useState(false);
    const [stories, setStories] = useState<Story[]>([]);
    const [isLoadingStories, setIsLoadingStories] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setMounted(true);
        fetchStories();
    }, []);

    const fetchStories = async () => {
        try {
            setIsLoadingStories(true);
            setError(null);

            const response = await fetch('/api/storyadd', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('Server returned non-JSON response');
            }

            const text = await response.text();

            if (!text) {
                throw new Error('Empty response from server');
            }

            let result;
            try {
                result = JSON.parse(text);
            } catch (parseError) {
                console.error('JSON parse error:', parseError);
                console.error('Response text:', text);
                throw new Error('Invalid JSON response from server');
            }

            if (result.success === false) {
                throw new Error(result.message || 'Server returned error');
            }

            const processedStories = (result.stories || []).map((story: Story) => ({
                ...story,
                id: story._id,
                category: story.category || 'Folk Story',
                pdfPath: story.pdfPath ? `/story/${story._id}/pdf` : '',
                coverImage: story.coverImage ? `/story/${story._id}/cover` : '/placeholder-image.jpg'
            }));

            console.log('Processed stories:', processedStories);
            setStories(processedStories);
        } catch (error) {
            console.error('Error fetching stories:', error);
            setError(error instanceof Error ? error.message : 'Failed to load stories');
        } finally {
            setIsLoadingStories(false);
        }
    };

    useEffect(() => {
        if (!api) {
            return;
        }

        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap() + 1);

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1);
        });
    }, [api]);

    if (!mounted) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="animate-pulse text-gray-400 font-light">Loading stories...</div>
            </div>
        );
    }

    if (isLoadingStories) {
        return (
            <>
                <FlowerPathStoryLoading/>
                <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white flex items-center justify-center">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
                        <div className="text-gray-400 font-light">Loading stories...</div>
                    </div>
                </div>
            </>
        );
    }

    if (error) {
        return (
            <>
                <RetroGrid angle={45} cellSize={75} opacity={0.2}/>
                <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white flex items-center justify-center px-4">
                    <div className="text-center">
                        <div className="text-red-500 font-medium mb-4">{error}</div>
                        <button
                            onClick={fetchStories}
                            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </>
        );
    }

    if (stories.length === 0) {
        return (
            <>
                <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white flex items-center justify-center px-4">
                    <div className="text-center">
                        <div className="text-gray-500 font-light text-lg mb-4">No stories available</div>
                        <p className="text-gray-400 text-sm">Check back later for new stories!</p>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white flex flex-col">
                {/* Subtle animated background */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-black/2 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-900/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                {/* Debug info - remove in production */}
                {process.env.NODE_ENV === 'development' && (
                    <div className="fixed top-4 right-4 bg-black/80 text-white p-2 rounded text-xs z-50 max-w-[200px]">
                        Stories loaded: {stories.length}
                        {stories.length > 0 && (
                            <div className="truncate">
                                First story PDF: {stories[0].pdfPath || 'No PDF path'}
                            </div>
                        )}
                    </div>
                )}

                {/* Carousel Container */}
                <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-8 sm:py-0 relative z-10">
                    {/* Mobile Navigation (Top) */}
                    <div className="flex md:hidden justify-center items-center gap-4 mb-6 w-full max-w-lg">
                        <button
                            onClick={() => api?.scrollPrev()}
                            className="w-10 h-10 sm:w-12 sm:h-12 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110"
                            aria-label="Previous story"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        <div className="flex-1 text-center">
                            <span className="text-sm font-light text-gray-500 tracking-[0.1em]">
                                {String(current).padStart(2, '0')} / {String(count).padStart(2, '0')}
                            </span>
                        </div>

                        <button
                            onClick={() => api?.scrollNext()}
                            className="w-10 h-10 sm:w-12 sm:h-12 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110"
                            aria-label="Next story"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    <div className="w-full max-w-lg">
                        <Carousel
                            setApi={setApi}
                            className="w-full"
                            opts={{
                                align: "center",
                                loop: true,
                            }}
                        >
                            <CarouselContent className="-ml-2 sm:-ml-4">
                                {stories.map((story) => (
                                    <CarouselItem key={story._id} className="pl-2 sm:pl-4">
                                        <StoryCard
                                            id={story.id || story._id}
                                            title={story.title}
                                            category={story.category || 'folklore'}
                                            description={story.description}
                                            coverImage={story.coverImage}
                                            pdfPath={story.pdfPath}
                                        />
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {/* Desktop Navigation (Side) - Hidden on mobile */}
                            <CarouselPrevious className="hidden md:flex left-[-60px] w-12 h-12 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl hover:bg-white transition-all hover:scale-110" />
                            <CarouselNext className="hidden md:flex right-[-60px] w-12 h-12 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl hover:bg-white transition-all hover:scale-110" />
                        </Carousel>
                    </div>

                    {/* Page Indicators */}
                    <div className="flex justify-center items-center mt-6">
                        <div className="flex space-x-2 bg-white/20 backdrop-blur-md rounded-full px-4 sm:px-5 py-2 border border-white/30 shadow-lg">
                            {Array.from({length: count}, (_, index) => (
                                <button
                                    key={index}
                                    onClick={() => api?.scrollTo(index)}
                                    className={`relative transition-all duration-300 ${
                                        index === current - 1 ? 'w-6 sm:w-8 h-2' : 'w-2 h-2'
                                    }`}
                                    aria-label={`Go to story ${index + 1}`}
                                >
                                    <div
                                        className={`absolute inset-0 rounded-full transition-all duration-300 ${
                                            index === current - 1
                                                ? 'bg-black/80 backdrop-blur-sm'
                                                : 'bg-black/40 hover:bg-black/60 backdrop-blur-sm'
                                        }`}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Desktop Story Counter - Hidden on mobile */}
                    <div className="hidden md:block text-center mt-4">
                        <span className="text-sm font-light text-gray-500 tracking-[0.1em]">
                            {String(current).padStart(2, '0')} / {String(count).padStart(2, '0')}
                        </span>
                    </div>
                </div>

                {/* Minimal bottom border */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-black/20 to-transparent"></div>
            </div>
        </>
    );
}

export default StoryPage;
