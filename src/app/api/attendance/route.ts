import { NextResponse } from 'next/server';
import { MongoClient, ObjectId } from 'mongodb';

async function connectToDatabase() {
    const uri = process.env.MONGODB_URI || '';
    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || 'loadtest');
    return { client, db };
}

export async function POST(request: Request) {
    let client;

    try {
        const { id, attendance } = await request.json();
        const { db, client: dbClient } = await connectToDatabase();
        client = dbClient;

        // Update the registration with attendance information
        const result = await db.collection('registrations').findOneAndUpdate(
            { _id: new ObjectId(id) },
            { $set: { attendance } },
            { returnDocument: 'after' }
        );

        if (!result) {
            return NextResponse.json(
                { error: 'Registration not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            attendance: result.attendance
        });

    } catch (error) {
        console.error('Error updating attendance:', error);
        return NextResponse.json(
            { error: 'Failed to update attendance' },
            { status: 500 }
        );
    } finally {
        if (client) {
            await client.close();
        }
    }
}