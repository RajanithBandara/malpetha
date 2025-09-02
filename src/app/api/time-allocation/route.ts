import {NextRequest, NextResponse} from 'next/server';
import {MongoClient, ObjectId} from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'your_mongodb_connection_string';
const DATABASE_NAME = 'loadtest';
const COLLECTION_NAME = 'registrations';

let cachedClient: MongoClient | null = null;

async function connectToDatabase() {
    if (cachedClient) {
        return cachedClient;
    }

    const client = new MongoClient(MONGODB_URI);
    await client.connect();
    cachedClient = client;
    return client;
}

export async function POST(request: NextRequest) {
    try {
        const {registrationId, timeSlot} = await request.json();

        // Validate input
        if (!registrationId || !timeSlot || !timeSlot.date || !timeSlot.startTime || !timeSlot.endTime) {
            return NextResponse.json({message: 'Missing required fields'}, {status: 400});
        }

        // Validate ObjectId
        if (!ObjectId.isValid(registrationId)) {
            return NextResponse.json({message: 'Invalid registration ID'}, {status: 400});
        }

        // Connect to database
        const client = await connectToDatabase();
        const db = client.db(DATABASE_NAME);
        const collection = db.collection(COLLECTION_NAME);

        // Check if the registration exists
        const existingRegistration = await collection.findOne({_id: new ObjectId(registrationId)});
        if (!existingRegistration) {
            return NextResponse.json({message: 'Registration not found'}, {status: 404});
        }

        // Check for time slot conflicts
        const conflictingRegistration = await collection.findOne({
            'allocatedTimeSlot.date': timeSlot.date,
            $or: [
                {
                    'allocatedTimeSlot.startTime': {$lte: timeSlot.startTime},
                    'allocatedTimeSlot.endTime': {$gt: timeSlot.startTime}
                },
                {
                    'allocatedTimeSlot.startTime': {$lt: timeSlot.endTime},
                    'allocatedTimeSlot.endTime': {$gte: timeSlot.endTime}
                },
                {
                    'allocatedTimeSlot.startTime': {$gte: timeSlot.startTime},
                    'allocatedTimeSlot.endTime': {$lte: timeSlot.endTime}
                }
            ],
            _id: {$ne: new ObjectId(registrationId)}
        });

        if (conflictingRegistration) {
            return NextResponse.json({
                message: 'Time slot conflict detected',
                conflictingSchool: conflictingRegistration.schoolName
            }, {status: 409});
        }

        // Update the registration with time slot
        const updateResult = await collection.updateOne(
            {_id: new ObjectId(registrationId)},
            {
                $set: {
                    allocatedTimeSlot: {
                        date: timeSlot.date,
                        startTime: timeSlot.startTime,
                        endTime: timeSlot.endTime,
                        allocatedAt: new Date().toISOString(),
                        allocatedBy: 'admin'
                    },
                    review: 'approved',
                    lastUpdated: new Date().toISOString()
                }
            }
        );

        if (updateResult.matchedCount === 0) {
            return NextResponse.json({message: 'Registration not found'}, {status: 404});
        }

        if (updateResult.modifiedCount === 0) {
            return NextResponse.json({message: 'Failed to update registration'}, {status: 400});
        }

        // Get the updated registration
        const updatedRegistration = await collection.findOne({_id: new ObjectId(registrationId)});

        return NextResponse.json({
            message: 'Time slot allocated successfully',
            registration: updatedRegistration
        });

    } catch (error) {
        console.error('Time allocation error:', error);
        return NextResponse.json({
            message: 'Internal server error',
            error: error instanceof Error ? error.message : 'Unknown error'
        }, {status: 500});
    }
}