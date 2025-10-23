import { getCachedStories } from '@/lib/cached-functions';
import StoryPage from "@/pages/StoriesPage";

// This is a Server Component - it can use cached functions directly
export default async function Stories() {
    // This will be cached and reused across all users
    const stories = await getCachedStories();

    return <StoryPage initialStories={stories} />;
}
