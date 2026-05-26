import { Pool } from 'pg';
import { nanoid } from 'nanoid';

class DocumentRepositories {
  constructor() {
    this._pool = new Pool();
  }

  async createDocument({ userId, name, filename, filePath, fileType, fileSize }) {
    const id = nanoid(16);
    const now = new Date().toISOString();

    const result = await this._pool.query({
      text: `INSERT INTO documents(id, user_id, name, filename, file_path, file_type, file_size, created_at, updated_at)
             VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      values: [id, userId, name, filename, filePath, fileType, fileSize, now, now],
    });
    return result.rows[0];
  }

  async getDocuments() {
    const result = await this._pool.query(
      'SELECT d.*, u.name AS uploader_name FROM documents d LEFT JOIN users u ON d.user_id = u.id ORDER BY d.created_at DESC',
    );
    return result.rows;
  }

  async getDocumentById(id) {
    const result = await this._pool.query({
      text: 'SELECT d.*, u.name AS uploader_name FROM documents d LEFT JOIN users u ON d.user_id = u.id WHERE d.id = $1',
      values: [id],
    });
    return result.rows[0] || null;
  }

  async deleteDocument(id) {
    const result = await this._pool.query({
      text: 'DELETE FROM documents WHERE id = $1 RETURNING *',
      values: [id],
    });
    return result.rows[0] || null;
  }

  async verifyDocumentOwner(documentId, userId) {
    const result = await this._pool.query({
      text: 'SELECT id FROM documents WHERE id = $1 AND user_id = $2',
      values: [documentId, userId],
    });
    return result.rows.length > 0;
  }
}

export default new DocumentRepositories();
