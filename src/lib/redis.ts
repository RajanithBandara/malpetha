// src/lib/redis.ts
import { createClient } from 'redis';
import type { RedisClientType } from 'redis';

// Create Redis client with your credentials
const redis: RedisClientType = createClient({
      username: process.env.REDIS_USERNAME || 'default',
      password: process.env.REDIS_PASSWORD,
      socket: {
        host: process.env.REDIS_HOST,
        port: parseInt(process.env.REDIS_PORT || '6379', 10)
      }
    });

// Connect to Redis (only once when module is imported)
redis.connect().catch((err: Error) => console.error('Redis connection error:', err));

// Handle connection errors
redis.on('error', (err: Error) => console.error('Redis Client Error:', err));

export const saveFormData = async (sessionId: string, data: unknown): Promise<void> => {
  // Set expiration to 1 hour (3600 seconds)
  await redis.set(`form:${sessionId}`, JSON.stringify(data), { EX: 3600 });
};

export const getFormData = async (sessionId: string): Promise<unknown> => {
  const data = await redis.get(`form:${sessionId}`);
  return data ? JSON.parse(data) : null;
};

export const deleteFormData = async (sessionId: string): Promise<void> => {
  await redis.del(`form:${sessionId}`);
};