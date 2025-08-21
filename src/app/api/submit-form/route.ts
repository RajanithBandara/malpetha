import { NextResponse } from 'next/server';
import { createClient } from 'redis';
import { MongoClient } from 'mongodb';

const redis = createClient({
      username: process.env.REDIS_USERNAME || 'default',
      password: process.env.REDIS_PASSWORD,
      socket: {
        host: process.env.REDIS_HOST,
        port: parseInt(process.env.REDIS_PORT || '6379')
      }
});

redis.connect().catch((err: Error) => console.error('Redis connection error:', err));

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

    let finalFormData = formData;

    if (!finalFormData) {
      const redisKey = `form:${sessionId}`;
      const storedData = await redis.get(redisKey);

      if (!storedData) {
        return NextResponse.json({ error: 'No form data found' }, { status: 404 });
      }

      finalFormData = JSON.parse(storedData);
    }

    const { db, client } = await connectToDatabase();
    const collection = db.collection('registrations');

    const result = await collection.insertOne({
      ...finalFormData,
      sessionId,
      submittedAt: new Date()
    });

    if (result.acknowledged) {
      await redis.del(`form:${sessionId}`);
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