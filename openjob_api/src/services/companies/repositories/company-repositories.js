import { Pool } from 'pg';
import { nanoid } from 'nanoid';
import CacheService from '../../../cache/redis-service.js';

const CACHE_TTL = 3600;

class CompanyRepositories {
  constructor() {
    this._pool = new Pool();
  }

  _cacheKey(id) {
    return `companies:${id}`;
  }

  async createCompany({ name, description, location, website, ownerId }) {
    const id = nanoid(16);
    const now = new Date().toISOString();

    const result = await this._pool.query({
      text: `INSERT INTO companies(id, name, description, location, website, owner_id, created_at, updated_at)
             VALUES($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      values: [id, name, description || null, location || null, website || null, ownerId, now, now],
    });
    return result.rows[0];
  }

  async getCompanies() {

    const result = await this._pool.query(
      'SELECT id, name, description, location, website, created_at FROM companies ORDER BY created_at DESC',
    );
    return result.rows;
  }

  async getCompanyById(id) {
    try {
      const cached = await CacheService.get(this._cacheKey(id));
      return { ...JSON.parse(cached), _fromCache: true };
    } catch {}

    const result = await this._pool.query({
      text: 'SELECT c.*, u.name as owner_name FROM companies c LEFT JOIN users u ON c.owner_id = u.id WHERE c.id = $1',
      values: [id],
    });

    const company = result.rows[0] || null;

    if (company) {
      await CacheService.set(this._cacheKey(id), JSON.stringify(company), CACHE_TTL);
    }

    return company;
  }

  async updateCompany({ id, name, description, location, website }) {
    const result = await this._pool.query({
      text: `UPDATE companies SET
               name = COALESCE($1, name),
               description = COALESCE($2, description),
               location = COALESCE($3, location),
               website = COALESCE($4, website),
               updated_at = $5
             WHERE id = $6 RETURNING *`,
      values: [name, description, location, website, new Date().toISOString(), id],
    });

    await CacheService.delete(this._cacheKey(id));

    return result.rows[0] || null;
  }

  async deleteCompany(id) {
    const result = await this._pool.query({
      text: 'DELETE FROM companies WHERE id = $1 RETURNING id',
      values: [id],
    });

    await CacheService.delete(this._cacheKey(id));

    return result.rows[0] || null;
  }

  async verifyCompanyOwner(companyId, userId) {
    const result = await this._pool.query({
      text: 'SELECT id FROM companies WHERE id = $1 AND owner_id = $2',
      values: [companyId, userId],
    });
    return result.rows.length > 0;
  }
}

export default new CompanyRepositories();
