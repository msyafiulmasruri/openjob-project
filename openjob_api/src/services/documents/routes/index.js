import { Router } from 'express';
import {
  uploadDocument,
  getDocuments,
  serveDocument,
  getDocumentById,
  deleteDocument,
} from '../controllers/document-controller.js';
import authenticateToken from '../../../middlewares/auth.js';
import { uploadPdf } from '../../../middlewares/upload.js';

const router = Router();

router.get('/', getDocuments);
router.get('/:id', serveDocument);
router.get('/:id/metadata', getDocumentById);
router.post('/', authenticateToken, uploadPdf.single('document'), uploadDocument);
router.delete('/:id', authenticateToken, deleteDocument);

export default router;
