import { Pool } from 'pg';
import { nanoid } from 'nanoid';
import bcrypt from 'bcrypt';
import CacheService from '../../../cache/redis-service.js';

const CACHE_TTL = 3600;

class UserRepositories {
  constructor() {
    this._pool = new Pool();
  }

  _cacheKey(id) { return `users:${id}`; }

  async createUser({ name, email, password, role = 'user' }) {
    const id = nanoid(16);
    const hashedPassword = await bcrypt.hash(password, 10);
    const now = new Date().toISOString();
    const result = await this._pool.query({
      text: `INSERT INTO users(id, name, email, password, role, created_at, updated_at)
             VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id, name, email, role, created_at, updated_at`,
      values: [id, name, email, hashedPassword, role, now, now],
    });
    return result.rows[0];
  }

  async getUserById(id) {
    try {
      const cached = await CacheService.get(this._cacheKey(id));
      return { ...JSON.parse(cached), _fromCache: true };
    } catch { }

    const result = await this._pool.query({
      text: 'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = $1',
      values: [id],
    });
    const user = result.rows[0] || null;
    if (user) await CacheService.set(this._cacheKey(id), JSON.stringify(user), CACHE_TTL);
    return user;
  }

  async verifyNewEmail(email) {
    const result = await this._pool.query({ text: 'SELECT id FROM users WHERE email = $1', values: [email] });
    return result.rows.length > 0;
  }

  async getUserByEmailWithPassword(email) {
    const result = await this._pool.query({
      text: 'SELECT id, name, email, role, password, created_at, updated_at FROM users WHERE email = $1',
      values: [email],
    });
    return result.rows[0] || null;
  }

  async verifyUserCredential(email, password) {
    const result = await this._pool.query({ text: 'SELECT id, password FROM users WHERE email = $1', values: [email] });
    if (!result.rows.length) return null;
    const { id, password: hashed } = result.rows[0];
    return (await bcrypt.compare(password, hashed)) ? id : null;
  }

  async getUserEmailById(id) {
    const result = await this._pool.query({ text: 'SELECT name, email FROM users WHERE id = $1', values: [id] });
    return result.rows[0] || null;
  }

  async invalidateCache(id) { await CacheService.delete(this._cacheKey(id)); }
}

export default new UserRepositories();
