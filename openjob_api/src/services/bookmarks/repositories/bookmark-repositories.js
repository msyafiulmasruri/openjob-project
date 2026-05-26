import { Pool } from 'pg';
import { nanoid } from 'nanoid';
import CacheService from '../../../cache/redis-service.js';

const CACHE_TTL = 3600;

class BookmarkRepositories {
  constructor() {
    this._pool = new Pool();
  }

  _cacheKey(userId) { return `bookmarks:${userId}`; }

  async addBookmark({ jobId, userId }) {
    const existing = await this._pool.query({
      text: 'SELECT id FROM bookmarks WHERE job_id = $1 AND user_id = $2',
      values: [jobId, userId],
    });
    if (existing.rows.length) return existing.rows[0];

    const id = nanoid(16);
    const now = new Date().toISOString();

    const result = await this._pool.query({
      text: 'INSERT INTO bookmarks(id, job_id, user_id, created_at) VALUES($1,$2,$3,$4) RETURNING *',
      values: [id, jobId, userId, now],
    });

    await CacheService.delete(this._cacheKey(userId));
    return result.rows[0];
  }

  async getBookmarkById(id) {
    const result = await this._pool.query({
      text: `SELECT b.*, j.title AS job_title, c.name AS company_name
             FROM bookmarks b
             LEFT JOIN jobs      j ON b.job_id     = j.id
             LEFT JOIN companies c ON j.company_id = c.id
             WHERE b.id = $1`,
      values: [id],
    });
    return result.rows[0] || null;
  }

  async getBookmarksByUserId(userId) {
    try {
      const cached = await CacheService.get(this._cacheKey(userId));
      return { data: JSON.parse(cached), _fromCache: true };
    } catch {}

    const result = await this._pool.query({
      text: `SELECT
               b.id, b.job_id, b.user_id, b.created_at,
               j.title          AS job_title,
               j.description,
               j.job_type,
               j.experience_level,
               j.location_type,
               j.location_city,
               j.salary_min,
               j.salary_max,
               j.is_salary_visible,
               j.status,
               j.company_id,
               j.category_id,
               j.owner_id,
               c.name           AS company_name
             FROM bookmarks b
             LEFT JOIN jobs      j ON b.job_id     = j.id
             LEFT JOIN companies c ON j.company_id = c.id
             WHERE b.user_id = $1
             ORDER BY b.created_at DESC`,
      values: [userId],
    });

    await CacheService.set(this._cacheKey(userId), JSON.stringify(result.rows), CACHE_TTL);
    return { data: result.rows, _fromCache: false };
  }

  async deleteBookmarkByJobAndUser({ jobId, userId }) {
    const result = await this._pool.query({
      text: 'DELETE FROM bookmarks WHERE job_id = $1 AND user_id = $2 RETURNING id',
      values: [jobId, userId],
    });

    await CacheService.delete(this._cacheKey(userId));
    return result.rows[0] || null;
  }
}

export default new BookmarkRepositories();
