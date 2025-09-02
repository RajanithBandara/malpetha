import { NextResponse } from 'next/server';
import { MongoClient, ObjectId } from 'mongodb';

async function connectToDatabase() {
    const uri = process.env.MONGODB_URI || '';
    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || 'school_registration');
    return { client, db };
}

export async function POST(request: Request) {
    try {
        const { registrationId, timeSlot } = await request.json();

        if (!registrationId) {
            return NextResponse.json({ error: 'Registration ID is required' }, { status: 400 });
        }

        if (!timeSlot || !timeSlot.date || !timeSlot.startTime || !timeSlot.endTime) {
            return NextResponse.json({ error: 'Time slot details are required' }, { status: 400 });
        }

        const { db, client } = await connectToDatabase();
        const collection = db.collection('registrations');

        const result = await collection.updateOne(
            { _id: new ObjectId(registrationId) },
            {
                $set: {
                    timeSlot: {
                        date: timeSlot.date,
                        startTime: timeSlot.startTime,
                        endTime: timeSlot.endTime
                    },
                    timeAllocatedAt: new Date()
                }
            }
        );

        await client.close();

        if (result.matchedCount === 0) {
            return NextResponse.json({ error: 'Registration not found' }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: 'Time allocation saved successfully'
        });

    } catch (error) {
        console.error('Error allocating time:', error);
        return NextResponse.json({
            error: 'Error allocating time'
        }, { status: 500 });
    }
}