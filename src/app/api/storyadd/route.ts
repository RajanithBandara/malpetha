import { NextRequest, NextResponse } from 'next/server';
import { MongoClient, ObjectId } from 'mongodb';
import fs from 'fs';
import path from 'path';

// Global connection variable for connection reuse
let cachedClient: MongoClient | null = null;

async function connectToDatabase() {
    if (cachedClient) {
        return cachedClient.db('stories'); // Replace with your actual database name
    }

    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI environment variable is not set');
    }

    const client = new MongoClient(process.env.MONGODB_URI as string);
    await client.connect();
    cachedClient = client;
    return client.db('stories'); // Replace with your actual database name
}

export async function GET() {
    try {
        console.log('Fetching stories from database...');

        const db = await connectToDatabase();
        const stories = await db.collection('story').find({}).toArray();

        console.log(`Found ${stories.length} stories`);

        // Ensure we always return valid JSON
        return NextResponse.json({
            success: true,
            stories: stories || [],
            count: stories.length
        });
    } catch (error) {
        console.error('Error fetching stories:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch stories',
                message: error instanceof Error ? error.message : 'Unknown error',
                stories: []
            },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        console.log('Creating new story...');

        const formData = await request.formData();
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const tags = formData.get('tags') as string;
        const coverImage = formData.get('coverImage') as File;
        const pdfFile = formData.get('pdf') as File;

        // Validate required fields
        if (!title || !description) {
            return NextResponse.json(
                { success: false, error: 'Title and description are required' },
                { status: 400 }
            );
        }

        // Check file sizes (Vercel has 4.5MB limit for hobby plan)
        if (coverImage && coverImage.size > 4 * 1024 * 1024) {
            return NextResponse.json(
                { success: false, error: 'Cover image too large. Maximum 4MB allowed.' },
                { status: 400 }
            );
        }

        if (pdfFile && pdfFile.size > 4 * 1024 * 1024) {
            return NextResponse.json(
                { success: false, error: 'PDF file too large. Maximum 4MB allowed.' },
                { status: 400 }
            );
        }

        let coverImagePath = '';
        let pdfPath = '';

        // Handle file uploads
        if (coverImage && coverImage.size > 0) {
            const coverImageBuffer = Buffer.from(await coverImage.arrayBuffer());
            const coverImageFilename = `cover-${Date.now()}-${coverImage.name}`;
            coverImagePath = `/images/${coverImageFilename}`;

            // Ensure images directory exists
            const imagesDir = path.join(process.cwd(), 'public', 'images');
            if (!fs.existsSync(imagesDir)) {
                fs.mkdirSync(imagesDir, { recursive: true });
            }

            fs.writeFileSync(path.join(imagesDir, coverImageFilename), coverImageBuffer);
        }

        if (pdfFile && pdfFile.size > 0) {
            const pdfBuffer = Buffer.from(await pdfFile.arrayBuffer());
            const pdfFilename = `pdf-${Date.now()}-${pdfFile.name}`;
            pdfPath = `/pdfs/${pdfFilename}`;

            // Ensure pdfs directory exists
            const pdfsDir = path.join(process.cwd(), 'public', 'pdfs');
            if (!fs.existsSync(pdfsDir)) {
                fs.mkdirSync(pdfsDir, { recursive: true });
            }

            fs.writeFileSync(path.join(pdfsDir, pdfFilename), pdfBuffer);
        }

        // Save to database
        const db = await connectToDatabase();
        const story = {
            title,
            description,
            tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
            coverImage: coverImagePath,
            pdfPath,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await db.collection('story').insertOne(story);

        console.log('Story created successfully:', result.insertedId);

        return NextResponse.json({
            success: true,
            message: 'Story created successfully',
            storyId: result.insertedId
        });
    } catch (error) {
        console.error('Error creating story:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to create story',
                message: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest) {
    try {
        console.log('Deleting story...');

        const { searchParams } = new URL(request.url);
        const storyId = searchParams.get('id');

        if (!storyId) {
            return NextResponse.json(
                { success: false, error: 'Story ID is required' },
                { status: 400 }
            );
        }

        if (!ObjectId.isValid(storyId)) {
            return NextResponse.json(
                { success: false, error: 'Invalid story ID format' },
                { status: 400 }
            );
        }

        const db = await connectToDatabase();

        // Get story details before deletion to clean up files
        const story = await db.collection('story').findOne({ _id: new ObjectId(storyId) });

        if (!story) {
            return NextResponse.json(
                { success: false, error: 'Story not found' },
                { status: 404 }
            );
        }

        // Delete files if they exist
        if (story.coverImage) {
            const coverImagePath = path.join(process.cwd(), 'public', story.coverImage);
            if (fs.existsSync(coverImagePath)) {
                fs.unlinkSync(coverImagePath);
            }
        }

        if (story.pdfPath) {
            const pdfFilePath = path.join(process.cwd(), 'public', story.pdfPath);
            if (fs.existsSync(pdfFilePath)) {
                fs.unlinkSync(pdfFilePath);
            }
        }

        // Delete from database
        const result = await db.collection('story').deleteOne({ _id: new ObjectId(storyId) });

        if (result.deletedCount === 0) {
            return NextResponse.json(
                { success: false, error: 'Failed to delete story' },
                { status: 500 }
            );
        }

        console.log('Story deleted successfully:', storyId);

        return NextResponse.json({
            success: true,
            message: 'Story deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting story:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to delete story',
                message: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
}
