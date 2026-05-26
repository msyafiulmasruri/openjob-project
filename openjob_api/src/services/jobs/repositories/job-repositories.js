import { Pool } from 'pg';
import { nanoid } from 'nanoid';

class JobRepositories {
  constructor() {
    this._pool = new Pool();
  }

  async createJob({
    title, description, requirements, company_id, category_id, job_type,
    experience_level, location_type, location_city, salary_min, salary_max,
    is_salary_visible, status, ownerId,
  }) {
    const id = nanoid(16);
    const now = new Date().toISOString();

    const result = await this._pool.query({
      text: `INSERT INTO jobs(
               id, title, description, requirements,
               company_id, category_id, owner_id,
               job_type, experience_level, location_type, location_city,
               salary_min, salary_max, is_salary_visible, status,
               created_at, updated_at)
             VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
             RETURNING *`,
      values: [
        id, title, description, requirements || null,
        company_id, category_id || null, ownerId,
        job_type || null, experience_level || null, location_type || null, location_city || null,
        salary_min || null, salary_max || null, is_salary_visible ?? false, status || 'open',
        now, now,
      ],
    });
    return result.rows[0];
  }

  async getJobs({ title, companyName } = {}) {

    let text = `
      SELECT
        j.id, j.title, j.description,
        j.job_type, j.experience_level,
        j.location_type, j.location_city,
        j.salary_min, j.salary_max, j.is_salary_visible,
        j.status,
        c.name  AS company_name,
        cat.name AS category_name
      FROM jobs j
      LEFT JOIN companies  c   ON j.company_id  = c.id
      LEFT JOIN categories cat ON j.category_id = cat.id
      WHERE 1=1`;

    const values = [];
    let idx = 1;

    if (title) {
      text += ` AND j.title ILIKE $${idx}`;
      values.push(`%${title}%`);
      idx++;
    }
    if (companyName) {
      text += ` AND c.name ILIKE $${idx}`;
      values.push(`%${companyName}%`);
      idx++;
    }

    text += ' ORDER BY j.created_at DESC';
    const result = await this._pool.query({ text, values });
    return result.rows;
  }

  async getJobById(id) {
    const result = await this._pool.query({
      text: `SELECT j.*,
                    c.name  AS company_name,
                    c.location AS company_location,
                    cat.name AS category_name
             FROM jobs j
             LEFT JOIN companies  c   ON j.company_id  = c.id
             LEFT JOIN categories cat ON j.category_id = cat.id
             WHERE j.id = $1`,
      values: [id],
    });
    return result.rows[0] || null;
  }

  async getJobsByCompany(companyId) {
    const result = await this._pool.query({
      text: `SELECT j.*, c.name AS company_name, cat.name AS category_name
             FROM jobs j
             LEFT JOIN companies  c   ON j.company_id  = c.id
             LEFT JOIN categories cat ON j.category_id = cat.id
             WHERE j.company_id = $1 ORDER BY j.created_at DESC`,
      values: [companyId],
    });
    return result.rows;
  }

  async getJobsByCategory(categoryId) {
    const result = await this._pool.query({
      text: `SELECT j.*, c.name AS company_name, cat.name AS category_name
             FROM jobs j
             LEFT JOIN companies  c   ON j.company_id  = c.id
             LEFT JOIN categories cat ON j.category_id = cat.id
             WHERE j.category_id = $1 ORDER BY j.created_at DESC`,
      values: [categoryId],
    });
    return result.rows;
  }

  async updateJob({
    id, title, description, requirements, company_id, category_id, job_type,
    experience_level, location_type, location_city, salary_min, salary_max,
    is_salary_visible, status,
  }) {
    // Map "close" → "closed" (Postman collection sends "close" as status value)
    const normalizedStatus = status === 'close' ? 'closed' : status;

    const result = await this._pool.query({
      text: `UPDATE jobs SET
               title             = COALESCE($1,  title),
               description       = COALESCE($2,  description),
               requirements      = COALESCE($3,  requirements),
               company_id        = COALESCE($4,  company_id),
               category_id       = COALESCE($5,  category_id),
               job_type          = COALESCE($6,  job_type),
               experience_level  = COALESCE($7,  experience_level),
               location_type     = COALESCE($8,  location_type),
               location_city     = COALESCE($9,  location_city),
               salary_min        = COALESCE($10, salary_min),
               salary_max        = COALESCE($11, salary_max),
               is_salary_visible = COALESCE($12, is_salary_visible),
               status            = COALESCE($13, status),
               updated_at        = $14
             WHERE id = $15
             RETURNING *`,
      values: [
        title, description, requirements, company_id, category_id,
        job_type, experience_level, location_type, location_city,
        salary_min, salary_max, is_salary_visible, normalizedStatus,
        new Date().toISOString(), id,
      ],
    });
    return result.rows[0] || null;
  }

  async deleteJob(id) {
    const result = await this._pool.query({
      text: 'DELETE FROM jobs WHERE id = $1 RETURNING id',
      values: [id],
    });
    return result.rows[0] || null;
  }

  async verifyJobOwner(jobId, userId) {
    const result = await this._pool.query({
      text: 'SELECT id FROM jobs WHERE id = $1 AND owner_id = $2',
      values: [jobId, userId],
    });
    return result.rows.length > 0;
  }
}

export default new JobRepositories();
