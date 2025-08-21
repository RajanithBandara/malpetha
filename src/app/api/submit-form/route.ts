import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

// Create a reusable connection function
async function connectToDatabase() {
    const uri = process.env.MONGODB_URI || '';
    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || 'school_registration');
    return { client, db };
}

export async function POST(request: Request) {
    try {
        const requestBody = await request.json();
        const { sessionId, formData } = requestBody;

        if (!sessionId) {
            return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
        }

        // Connect to database
        const { db, client } = await connectToDatabase();

        // If formData is not provided, try to get it from MongoDB instead of Redis
        let finalFormData = formData;
        if (!finalFormData) {
            const tempFormData = await db.collection('formData').findOne({ sessionId });

            if (!tempFormData) {
                await client.close();
                return NextResponse.json({ error: 'No form data found' }, { status: 404 });
            }

            finalFormData = tempFormData.data;
        }

        // Insert the final form data into registrations collection
        const collection = db.collection('registrations');
        const result = await collection.insertOne({
            ...finalFormData,
            sessionId,
            submittedAt: new Date()
        });

        if (result.acknowledged) {
            // Remove temporary form data from MongoDB instead of Redis
            await db.collection('formData').deleteOne({ sessionId });
            await client.close();

            return NextResponse.json({
                success: true,
                message: 'Form data submitted successfully'
            });
        } else {
            await client.close();
            return NextResponse.json({
                error: 'Failed to save data to database'
            }, { status: 500 });
        }

    } catch (error) {
        console.error('Error processing form submission:', error);
        return NextResponse.json({
            error: 'Error processing submission'
        }, { status: 500 });
    }
}