import { Pool } from 'pg';

class ApplicationService {
  constructor() {
    this._pool = new Pool();
  }

  async getApplicationWithOwner(applicationId) {
    const query = {
      text: `SELECT
               a.id          AS application_id,
               a.created_at  AS apply_date,
               u.name        AS applicant_name,
               u.email       AS applicant_email,
               j.title       AS job_title,
               owner.name    AS owner_name,
               owner.email   AS owner_email
             FROM applications a
             LEFT JOIN users u     ON a.user_id  = u.id
             LEFT JOIN jobs  j     ON a.job_id   = j.id
             LEFT JOIN users owner ON j.owner_id = owner.id
             WHERE a.id = $1`,
      values: [applicationId],
    };

    const result = await this._pool.query(query);
    return result.rows[0] || null;
  }
}

export default ApplicationService;
