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

interface Story {
    _id: string;
    id?: string;
    title: string;
    description: string;
    coverImage: string;
    pdfPath: string;
    readTime?: string;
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

            // Check if response is ok first
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            // Check if response has content
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('Server returned non-JSON response');
            }

            const text = await response.text();

            // Check if response is empty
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

            // Handle the new API response format
            if (result.success === false) {
                throw new Error(result.message || 'Server returned error');
            }

            // Process stories and convert base64 paths to API endpoints
            const processedStories = (result.stories || []).map((story: Story) => ({
                ...story,
                id: story._id, // Use _id as id if id is not present
                readTime: story.readTime || '5 min read', // Default read time
                category: story.category || 'Folk Story', // Default category
                // Convert base64 data to API endpoint URLs
                pdfPath: story.pdfPath ? `/api/pdf/${story._id}` : '',
                coverImage: story.coverImage ? `/api/image/${story._id}` : '/placeholder-image.jpg'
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
                <RetroGrid angle={45} cellSize={75} opacity={0.2}/>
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
                <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white flex items-center justify-center">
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
                <RetroGrid angle={45} cellSize={75} opacity={0.2}/>
                <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white flex items-center justify-center">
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
            <RetroGrid angle={45} cellSize={75} opacity={0.2}/>
            <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white flex flex-col">
                {/* Subtle animated background */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-black/2 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-900/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                {/* Debug info - remove in production */}
                {process.env.NODE_ENV === 'development' && (
                    <div className="fixed top-4 right-4 bg-black/80 text-white p-2 rounded text-xs z-50">
                        Stories loaded: {stories.length}
                        {stories.length > 0 && (
                            <div>
                                First story PDF: {stories[0].pdfPath || 'No PDF path'}
                            </div>
                        )}
                    </div>
                )}

                {/* Carousel Container */}
                <div className="flex-1 flex flex-col items-center justify-center px-8 relative z-10">
                    <div className="w-full max-w-lg">
                        <Carousel
                            setApi={setApi}
                            className="w-full"
                            opts={{
                                align: "center",
                                loop: true,
                            }}
                        >
                            <CarouselContent className="-ml-4">
                                {stories.map((story) => (
                                    <CarouselItem key={story._id} className="pl-4">
                                        <StoryCard
                                            id={story.id || story._id}
                                            title={story.title}
                                            description={story.description}
                                            coverImage={story.coverImage}
                                            pdfPath={story.pdfPath}
                                            readTime={story.readTime || '5 min read'}
                                        />
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="left-[-60px] w-12 h-12 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl hover:bg-white" />
                            <CarouselNext className="right-[-60px] w-12 h-12 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl hover:bg-white" />
                        </Carousel>
                    </div>

                    {/* Page Indicators */}
                    <div className="flex justify-center items-center mt-6">
                        <div className="flex space-x-2 bg-white/20 backdrop-blur-md rounded-full px-5 py-2 border border-white/30 shadow-lg">
                            {Array.from({length: count}, (_, index) => (
                                <button
                                    key={index}
                                    onClick={() => api?.scrollTo(index)}
                                    className={`relative transition-all duration-300 ${
                                        index === current - 1 ? 'w-8 h-2' : 'w-2 h-2'
                                    }`}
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

                    {/* Story Counter */}
                    <div className="text-center mt-4">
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
