import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

// MongoDB connection setup
const uri = process.env.MONGODB_URI || '';
const client = new MongoClient(uri);
const dbName = process.env.MONGODB_DB_NAME || 'malpetha';
const collectionName = 'formData';

async function connectToMongo() {
    try {
        await client.connect();
        return client.db(dbName).collection(collectionName);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
}

export async function GET(request: Request) {
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('sessionId');

    if (!sessionId) {
        return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    try {
        const collection = await connectToMongo();
        const formData = await collection.findOne({ sessionId });
        await client.close();

        return NextResponse.json({ formData: formData ? formData.data : null });
    } catch (error) {
        console.error('Error retrieving form data:', error);
        return NextResponse.json({ error: 'Failed to retrieve form data' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const { sessionId, formData } = await request.json();

    if (!sessionId || !formData) {
        return NextResponse.json({ error: 'Session ID and form data are required' }, { status: 400 });
    }

    try {
        const collection = await connectToMongo();

        // Update if exists, insert if not
        await collection.updateOne(
            { sessionId },
            { $set: { sessionId, data: formData, updatedAt: new Date() } },
            { upsert: true }
        );

        await client.close();
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error saving form data:', error);
        return NextResponse.json({ error: 'Failed to save form data' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('sessionId');

    if (!sessionId) {
        return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    try {
        const collection = await connectToMongo();
        await collection.deleteOne({ sessionId });
        await client.close();

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting form data:', error);
        return NextResponse.json({ error: 'Failed to delete form data' }, { status: 500 });
    }
}