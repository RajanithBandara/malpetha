import { NextRequest, NextResponse } from 'next/server';
import { MongoClient, Db } from 'mongodb';
import { ObjectId } from 'mongodb';
import fs from 'fs';
import path from 'path';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = 'stories';

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

async function connectToDatabase() {
    if (cachedClient && cachedDb) {
        return { client: cachedClient, db: cachedDb };
    }

    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    const db = client.db(DB_NAME);

    cachedClient = client;
    cachedDb = db;

    return { client, db };
}

export async function POST(request: NextRequest) {
    try {
        const { db } = await connectToDatabase();

        const formData = await request.formData();

        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const category = formData.get('category') as string;
        const readTime = formData.get('readTime') as string;
        const coverImageFile = formData.get('coverImage') as File;
        const pdfFile = formData.get('pdf') as File;

        if (!coverImageFile || !pdfFile) {
            return NextResponse.json({ error: 'Cover image and PDF are required' }, { status: 400 });
        }

        // Create directories if they don't exist
        const imageDir = path.join(process.cwd(), 'public', 'images');
        const pdfDir = path.join(process.cwd(), 'public', 'pdfs');

        if (!fs.existsSync(imageDir)) {
            fs.mkdirSync(imageDir, { recursive: true });
        }
        if (!fs.existsSync(pdfDir)) {
            fs.mkdirSync(pdfDir, { recursive: true });
        }

        // Handle cover image
        const imageExtension = path.extname(coverImageFile.name);
        const imageName = `story-${Date.now()}${imageExtension}`;
        const imagePath = path.join(imageDir, imageName);

        const imageBuffer = Buffer.from(await coverImageFile.arrayBuffer());
        fs.writeFileSync(imagePath, imageBuffer);

        // Handle PDF file
        const pdfExtension = path.extname(pdfFile.name);
        const pdfName = `story-${Date.now()}${pdfExtension}`;
        const pdfPath = path.join(pdfDir, pdfName);

        const pdfBuffer = Buffer.from(await pdfFile.arrayBuffer());
        fs.writeFileSync(pdfPath, pdfBuffer);

        const story = {
            id: `story-${Date.now()}`,
            title,
            description,
            category,
            readTime,
            coverImage: `/images/${imageName}`,
            pdfUrl: `/pdfs/${pdfName}`,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        const result = await db.collection('story').insertOne(story);

        return NextResponse.json({
            success: true,
            story: { ...story, _id: result.insertedId }
        }, { status: 201 });

    } catch (error) {
        console.error('Error creating story:', error);
        return NextResponse.json({ error: 'Failed to create story' }, { status: 500 });
    }
}

export async function GET() {
    try {
        const { db } = await connectToDatabase();
        const stories = await db.collection('story').find({}).toArray();
        return NextResponse.json({ stories });
    } catch (error) {
        console.error('Error fetching stories:', error);
        return NextResponse.json({ error: 'Failed to fetch stories' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const storyId = searchParams.get('id');

        if (!storyId) {
            return NextResponse.json({ error: 'Story ID is required' }, { status: 400 });
        }

        const { db } = await connectToDatabase();

        // Get story details to delete files
        const story = await db.collection('story').findOne({ _id: new ObjectId(storyId) });

        if (story) {
            // Delete files from filesystem
            const imagePath = path.join(process.cwd(), 'public', story.coverImage);
            const pdfPath = path.join(process.cwd(), 'public', story.pdfUrl);

            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
            if (fs.existsSync(pdfPath)) {
                fs.unlinkSync(pdfPath);
            }
        }

        // Delete from database
        const result = await db.collection('story').deleteOne({ _id: new ObjectId(storyId) });

        if (result.deletedCount === 0) {
            return NextResponse.json({ error: 'Story not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true, message: 'Story deleted successfully' });

    } catch (error) {
        console.error('Error deleting story:', error);
        return NextResponse.json({ error: 'Failed to delete story' }, { status: 500 });
    }
}

