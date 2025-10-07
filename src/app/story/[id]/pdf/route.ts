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

        if (!story || !story.pdfPath) {
            return new NextResponse('PDF not found', { status: 404 });
        }

        // Extract base64 data from the data URL format
        const base64Data = story.pdfPath.split(',')[1];
        if (!base64Data) {
            return new NextResponse('Invalid PDF data', { status: 400 });
        }

        // Convert base64 back to buffer
        const pdfBuffer = Buffer.from(base64Data, 'base64');

        // Return PDF with proper headers
        return new NextResponse(pdfBuffer, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `inline; filename="${story.title.replace(/[^a-z0-9]/gi, '_')}.pdf"`,
                'Cache-Control': 'public, max-age=3600',
                'Content-Length': pdfBuffer.length.toString(),
                'X-Robots-Tag': 'noindex', // Prevent search engine indexing
            },
        });
    } catch (error) {
        console.error('Error serving PDF:', error);
        return new NextResponse('Internal server error', { status: 500 });
    }
}
