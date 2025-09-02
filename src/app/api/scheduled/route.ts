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
    let client;

    try {
        const { db, client: dbClient } = await connectToDatabase();
        client = dbClient;

        // Find all registrations that have a timeSlot field
        const registrations = await db.collection('registrations')
            .find({
                'allocatedTimeSlot': { $exists: true },
                'allocatedTimeSlot.date': { $exists: true },
                'allocatedTimeSlot.startTime': { $exists: true },
                'allocatedTimeSlot.endTime': { $exists: true }
            })
            .sort({ 'timeSlot.date': 1, 'timeSlot.startTime': 1 })
            .toArray();

        return NextResponse.json({
            success: true,
            registrations
        });

    } catch (error) {
        console.error('Error fetching scheduled registrations:', error);
        return NextResponse.json(
            { error: 'Failed to fetch scheduled registrations' },
            { status: 500 }
        );
    } finally {
        if (client) {
            await client.close();
        }
    }
}