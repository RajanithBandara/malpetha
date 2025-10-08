import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

async function connectToDatabase() {
    const uri = process.env.MONGODB_URI || '';
    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || 'school_registration');
    return { client, db };
}

export async function GET() {
    try {
        const { db, client } = await connectToDatabase();
        const collection = db.collection('registrations');

        // Fetch all registrations sorted by submission date (newest first)
        const registrations = await collection
            .find({})
            .sort({ submittedAt: -1 })
            .toArray();

        await client.close();

        return NextResponse.json({
            success: true,
            registrations
        });

    } catch (error) {
        console.error('Error fetching registrations:', error);
        return NextResponse.json({
            error: 'Error fetching registrations'
        }, { status: 500 });
    }
}