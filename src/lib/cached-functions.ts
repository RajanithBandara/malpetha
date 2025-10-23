'use cache';

// Cache database queries for 1 hour (3600 seconds)
export async function getCachedStories() {
    'use cache';

    const { MongoClient } = await import('mongodb');
    const client = new MongoClient(process.env.MONGODB_URI!);

    try {
        await client.connect();
        const db = client.db('stories');
        const stories = await db.collection('story').find({}).toArray();

        return stories.map(story => ({
            _id: story._id.toString(),
            id: story._id.toString(),
            title: story.title,
            description: story.description,
            coverImage: story.coverImage,
            pdfPath: story.pdfPath,
            category: story.category,
            readTime: story.readTime,
            createdAt: story.createdAt,
            updatedAt: story.updatedAt
        }));
    } finally {
        await client.close();
    }
}

// Cache with custom revalidation time (5 minutes)
// Cache expensive calculation
// Cache current year - this should be cached for a day
// Cache with tag for on-demand revalidation
// Helper to revalidate cache by tag (call this after data changes)
// Cache life helper types
function cacheLife(duration: 'seconds' | 'minutes' | 'hours' | 'days' | 'weeks' | 'max') {
    // This is a placeholder - Next.js will handle this internally
}
