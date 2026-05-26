import { Router } from 'express';
import {
  createCompany, getCompanies, getCompanyById, updateCompany, deleteCompany,
} from '../controllers/company-controller.js';
import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import { createCompanySchema, updateCompanySchema } from '../validator/schema.js';

const router = Router();

router.get('/', getCompanies);
router.get('/:id', getCompanyById);
router.post('/', authenticateToken, validate(createCompanySchema), createCompany);
router.put('/:id', authenticateToken, validate(updateCompanySchema), updateCompany);
router.delete('/:id', authenticateToken, deleteCompany);

export default router;
