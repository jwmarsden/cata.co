import Redis from 'ioredis';

import { REDIS_URL } from '$env/static/private';

const redis = new Redis(REDIS_URL, {
  maxRetriesPerRequest: 3,
  // Never give up: returning null closes the client for good, and every Redis
  // call then fails until the app restarts, even once Redis is back.
  retryStrategy(times) {
    return Math.min(times * 200, 5000);
  }
});

redis.on('error', (err) => console.error('[redis]', err));
redis.on('connect', () => console.log('[redis] connected'));

export default redis;