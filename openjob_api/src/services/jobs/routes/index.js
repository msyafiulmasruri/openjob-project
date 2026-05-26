import { Router } from 'express';
import {
  createJob, getJobs, getJobById,
  getJobsByCompany, getJobsByCategory, updateJob, deleteJob,
} from '../controllers/job-controller.js';
import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import { createJobSchema, updateJobSchema } from '../validator/schema.js';

const router = Router();

router.get('/company/:companyId', getJobsByCompany);
router.get('/category/:categoryId', getJobsByCategory);

router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/', authenticateToken, validate(createJobSchema), createJob);
router.put('/:id', authenticateToken, validate(updateJobSchema), updateJob);
router.delete('/:id', authenticateToken, deleteJob);

export default router;
