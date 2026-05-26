import { createClient } from 'redis';

class CacheService {
  constructor() {
    this._client = createClient({
      socket: {
        host: process.env.REDIS_HOST || 'localhost',
      },
    });

    this._client.on('error', (err) => {
      console.error('Redis error:', err.message);
    });

    this._client.connect().catch((err) => {
      console.error('Redis connection failed:', err.message);
    });
  }

  async set(key, value, expirationInSecond = 3600) {
    await this._client.set(key, value, { EX: expirationInSecond });
  }

  async get(key) {
    const result = await this._client.get(key);
    if (result === null) throw new Error('Cache tidak ditemukan');
    return result;
  }

  async delete(key) {
    return this._client.del(key);
  }
}

export default new CacheService();
