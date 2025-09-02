import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

async function connectToDatabase() {
    const uri = process.env.MONGODB_URI || '';
    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || 'loadtest');
    return { client, db };
}

export async function GET() {
    let client;

    try {
        const { db, client: dbClient } = await connectToDatabase();
        client = dbClient;

        // Find all registrations with complete information
        const registrations = await db.collection('registrations')
            .find({
                schoolName: { $exists: true }
            })
            .sort({ schoolName: 1 })
            .toArray();

        return NextResponse.json({
            success: true,
            registrations
        });

    } catch (error) {
        console.error('Error fetching registrations:', error);
        return NextResponse.json(
            { error: 'Failed to fetch registrations' },
            { status: 500 }
        );
    } finally {
        if (client) {
            await client.close();
        }
    }
}