import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

// Create a new client for each request instead of reusing a global client
async function connectToMongo() {
    const uri = process.env.MONGODB_URI || '';
    const client = new MongoClient(uri);
    const dbName = process.env.MONGODB_DB_NAME || 'malpetha';

    try {
        await client.connect();
        const db = client.db(dbName);
        const collection = db.collection('formData');
        return { client, collection };
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        await client.close();
        throw error;
    }
}

export async function GET(request: Request) {
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('sessionId');

    if (!sessionId) {
        return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    let client;
    try {
        const conn = await connectToMongo();
        client = conn.client;
        const formData = await conn.collection.findOne({ sessionId });

        return NextResponse.json({ formData: formData ? formData.data : null });
    } catch (error) {
        console.error('Error retrieving form data:', error);
        return NextResponse.json({ error: 'Failed to retrieve form data' }, { status: 500 });
    } finally {
        if (client) await client.close();
    }
}

export async function POST(request: Request) {
    const { sessionId, formData } = await request.json();

    if (!sessionId || !formData) {
        return NextResponse.json({ error: 'Session ID and form data are required' }, { status: 400 });
    }

    let client;
    try {
        const conn = await connectToMongo();
        client = conn.client;

        await conn.collection.updateOne(
            { sessionId },
            { $set: { sessionId, data: formData, updatedAt: new Date() } },
            { upsert: true }
        );

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error saving form data:', error);
        return NextResponse.json({ error: 'Failed to save form data' }, { status: 500 });
    } finally {
        if (client) await client.close();
    }
}

export async function DELETE(request: Request) {
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('sessionId');

    if (!sessionId) {
        return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    let client;
    try {
        const conn = await connectToMongo();
        client = conn.client;
        await conn.collection.deleteOne({ sessionId });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting form data:', error);
        return NextResponse.json({ error: 'Failed to delete form data' }, { status: 500 });
    } finally {
        if (client) await client.close();
    }
}