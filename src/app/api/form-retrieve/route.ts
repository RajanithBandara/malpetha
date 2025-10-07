
import { NextRequest, NextResponse } from 'next/server';
import { MongoClient, Db } from 'mongodb';
import path from 'path';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';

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
            return NextResponse.json(
                { error: 'Cover image and PDF are required' },
                { status: 400 }
            );
        }

        // Create directories if they don't exist
        const imageDir = path.join(process.cwd(), 'public', 'images');
        const pdfDir = path.join(process.cwd(), 'public', 'pdfs');

        if (!existsSync(imageDir)) {
            await mkdir(imageDir, { recursive: true });
        }

        if (!existsSync(pdfDir)) {
            await mkdir(pdfDir, { recursive: true });
        }

        // Handle cover image
        const imageBytes = await coverImageFile.arrayBuffer();
        const imageBuffer = Buffer.from(imageBytes);
        const imageExtension = path.extname(coverImageFile.name);
        const imageName = `story-${Date.now()}${imageExtension}`;
        const imagePath = path.join(imageDir, imageName);

        await writeFile(imagePath, imageBuffer);

        // Handle PDF file
        const pdfBytes = await pdfFile.arrayBuffer();
        const pdfBuffer = Buffer.from(pdfBytes);
        const pdfExtension = path.extname(pdfFile.name);
        const pdfName = `story-${Date.now()}${pdfExtension}`;
        const pdfPath = path.join(pdfDir, pdfName);

        await writeFile(pdfPath, pdfBuffer);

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

        const result = await db.collection('stories').insertOne(story);

        return NextResponse.json(
            { success: true, story: { ...story, _id: result.insertedId } },
            { status: 201 }
        );
    } catch (error) {
        console.error('Error creating story:', error);
        return NextResponse.json(
            { error: 'Failed to create story' },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const { db } = await connectToDatabase();
        const stories = await db.collection('stories').find({}).toArray();

        return NextResponse.json({ stories }, { status: 200 });
    } catch (error) {
        console.error('Error fetching stories:', error);
        return NextResponse.json(
            { error: 'Failed to fetch stories' },
            { status: 500 }
        );
    }
}