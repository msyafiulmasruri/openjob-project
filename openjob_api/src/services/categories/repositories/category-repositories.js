import { Pool } from 'pg';
import { nanoid } from 'nanoid';

class CategoryRepositories {
  constructor() {
    this._pool = new Pool();
  }

  async createCategory({ name, description }) {
    const id = nanoid(16);
    const now = new Date().toISOString();
    const result = await this._pool.query({
      text: 'INSERT INTO categories(id, name, description, created_at, updated_at) VALUES($1, $2, $3, $4, $5) RETURNING *',
      values: [id, name, description || null, now, now],
    });
    return result.rows[0];
  }

  async getCategories() {

    const result = await this._pool.query(
      'SELECT id, name, description, created_at FROM categories ORDER BY name ASC',
    );
    return result.rows;
  }

  async getCategoryById(id) {
    const result = await this._pool.query({
      text: 'SELECT * FROM categories WHERE id = $1',
      values: [id],
    });
    return result.rows[0] || null;
  }

  async updateCategory({ id, name, description }) {
    const result = await this._pool.query({
      text: 'UPDATE categories SET name = COALESCE($1, name), description = COALESCE($2, description), updated_at = $3 WHERE id = $4 RETURNING *',
      values: [name, description, new Date().toISOString(), id],
    });
    return result.rows[0] || null;
  }

  async deleteCategory(id) {
    const result = await this._pool.query({
      text: 'DELETE FROM categories WHERE id = $1 RETURNING id',
      values: [id],
    });
    return result.rows[0] || null;
  }
}

export default new CategoryRepositories();
