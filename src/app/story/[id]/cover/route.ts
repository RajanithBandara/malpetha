import { NextRequest, NextResponse } from 'next/server';
import { MongoClient, ObjectId } from 'mongodb';

// Global connection variable for connection reuse
let cachedClient: MongoClient | null = null;

async function connectToDatabase() {
    if (cachedClient) {
        return cachedClient.db('stories');
    }

    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI environment variable is not set');
    }

    const client = new MongoClient(process.env.MONGODB_URI as string);
    await client.connect();
    cachedClient = client;
    return client.db('stories');
}

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: storyId } = await params;

        if (!ObjectId.isValid(storyId)) {
            return new NextResponse('Invalid story ID', { status: 400 });
        }

        const db = await connectToDatabase();
        const story = await db.collection('story').findOne({ _id: new ObjectId(storyId) });

        if (!story || !story.coverImage) {
            return new NextResponse('Image not found', { status: 404 });
        }

        // Extract mime type and base64 data
        const [mimeType, base64Data] = story.coverImage.split(';base64,');
        const contentType = mimeType.replace('data:', '');

        if (!base64Data) {
            return new NextResponse('Invalid image data', { status: 400 });
        }

        // Convert base64 back to buffer
        const imageBuffer = Buffer.from(base64Data, 'base64');

        // Return image with proper headers
        return new NextResponse(imageBuffer, {
            headers: {
                'Content-Type': contentType,
                'Cache-Control': 'public, max-age=3600',
                'Content-Length': imageBuffer.length.toString(),
                'X-Robots-Tag': 'noindex', // Prevent search engine indexing
            },
        });
    } catch (error) {
        console.error('Error serving image:', error);
        return new NextResponse('Internal server error', { status: 500 });
    }
}
