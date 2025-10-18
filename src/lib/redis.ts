import { createClient, type RedisClientType } from 'redis';

// Create a reusable Redis client
let client: RedisClientType | null = null;

const getRedisClient = async (): Promise<RedisClientType> => {
    if (client && client.isOpen) {
        return client;
    }

    client = createClient({
        username: process.env.REDIS_USERNAME || 'default',
        password: process.env.REDIS_PASSWORD,
        socket: {
            host: process.env.REDIS_HOST || '127.0.0.1',
            port: Number(process.env.REDIS_PORT) || 6379,
        },
    });

    client.on('error', (err) => console.error('Redis Client Error', err));

    await client.connect();
    return client;
};

export const saveFormData = async (sessionId: string, data: unknown): Promise<void> => {
    try {
        const redis = await getRedisClient();
        await redis.set(`form:${sessionId}`, JSON.stringify(data), { EX: 604800 });
    } catch (error) {
        console.error('Error saving form data:', error);
    }
};

export const getFormData = async (sessionId: string): Promise<unknown> => {
    try {
        const redis = await getRedisClient();
        const data = await redis.get(`form:${sessionId}`);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error retrieving form data:', error);
        return null;
    }
};

export const deleteFormData = async (sessionId: string): Promise<void> => {
    try {
        const redis = await getRedisClient();
        await redis.del(`form:${sessionId}`);
    } catch (error) {
        console.error('Error deleting form data:', error);
    }
};
