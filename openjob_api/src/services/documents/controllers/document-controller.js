import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import DocumentRepositories from '../repositories/document-repositories.js';
import response from '../../../utils/response.js';
import { NotFoundError, AuthorizationError, InvariantError } from '../../../exceptions/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const uploadDocument = async (req, res) => {

  if (!req.file) throw new InvariantError('File is required, only PDF files are allowed');

  const { id: userId } = req.user;
  const { originalname, filename, mimetype, size } = req.file;
  const filePath = `/uploads/${filename}`;

  const document = await DocumentRepositories.createDocument({
    userId,
    name: originalname,
    filename,
    filePath,
    fileType: mimetype,
    fileSize: size,
  });

  return response(res, 201, 'Dokumen PDF berhasil diunggah', {
    documentId: document.id,
    filename: document.filename,
    originalName: document.name,
    size: document.file_size,
    fileType: document.file_type,
    filePath: document.file_path,
    createdAt: document.created_at,
  });
};

export const getDocuments = async (req, res) => {
  const documents = await DocumentRepositories.getDocuments();
  return response(res, 200, 'Daftar dokumen berhasil ditampilkan', { documents });
};

export const getDocumentById = async (req, res) => {
  const { id } = req.params;
  const document = await DocumentRepositories.getDocumentById(id);
  if (!document) throw new NotFoundError('Dokumen tidak ditemukan');

  const fileUrl = `${req.protocol}://${req.get('host')}${document.file_path}`;
  return response(res, 200, 'Dokumen berhasil ditampilkan', { ...document, file_url: fileUrl });
};

export const serveDocument = async (req, res) => {
  const { id } = req.params;
  const document = await DocumentRepositories.getDocumentById(id);
  if (!document) throw new NotFoundError('Dokumen tidak ditemukan');

  const filePath = path.join(__dirname, '../../../../uploads', path.basename(document.file_path));

  if (!fs.existsSync(filePath)) throw new NotFoundError('File fisik tidak ditemukan');

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="${document.name}"`);
  return res.sendFile(filePath);
};

export const deleteDocument = async (req, res) => {
  const { id } = req.params;
  const { id: userId } = req.user;

  const isOwner = await DocumentRepositories.verifyDocumentOwner(id, userId);
  if (!isOwner) throw new AuthorizationError('Anda tidak berhak menghapus dokumen ini');

  const document = await DocumentRepositories.deleteDocument(id);
  if (!document) throw new NotFoundError('Dokumen tidak ditemukan');

  try {
    const filePath = path.join(process.cwd(), 'uploads', path.basename(document.file_path));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch (err) {
    console.error('Error removing file:', err.message);
  }

  return response(res, 200, 'Dokumen berhasil dihapus', { id: document.id });
};
