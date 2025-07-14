import { NextResponse } from 'next/server';
  import { createClient } from 'redis';
  import { MongoClient } from 'mongodb';

  // Initialize Redis client
  const redis = createClient({
        username: process.env.REDIS_USERNAME || 'default',
        password: process.env.REDIS_PASSWORD,
        socket: {
          host: process.env.REDIS_HOST,
          port: parseInt(process.env.REDIS_PORT || '6379')
        }
  });

  // Connect to Redis
  redis.connect().catch((err: Error) => console.error('Redis connection error:', err));

  // MongoDB connection function
  async function connectToDatabase() {
    const uri = process.env.MONGODB_URI || '';
    const client = new MongoClient(uri);
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || 'school_registration');
    return { client, db };
  }

  export async function POST(request: Request) {
    try {

      const sessionId = await  request.json()
      let { formData } = await request.json();

      if (!sessionId) {
        return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
      }

      if (!formData) {
        // Try to retrieve data from Redis if not provided in request
        const redisKey = `form:${sessionId}`;
        const storedData = await redis.get(redisKey);

        if (!storedData) {
          return NextResponse.json({ error: 'No form data found' }, { status: 404 });
        }

        formData = JSON.parse(storedData);
      }

      // Connect to MongoDB
      const { db, client } = await connectToDatabase();
      const collection = db.collection('registrations');

      // Insert data into MongoDB
      const result = await collection.insertOne({
        ...formData,
        sessionId,
        submittedAt: new Date()
      });

      // Delete data from Redis after successful transfer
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