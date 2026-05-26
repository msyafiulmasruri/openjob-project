import { Router } from 'express';
import {
  createApplication, getApplications, getApplicationById,
  getApplicationsByUser, getApplicationsByJob,
  updateApplicationStatus, deleteApplication,
} from '../controllers/application-controller.js';
import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import { createApplicationSchema, updateApplicationSchema } from '../validator/schema.js';

const router = Router();

router.get('/user/:userId', authenticateToken, getApplicationsByUser);
router.get('/job/:jobId', authenticateToken, getApplicationsByJob);

router.post('/', authenticateToken, validate(createApplicationSchema), createApplication);
router.get('/', authenticateToken, getApplications);
router.get('/:id', authenticateToken, getApplicationById);
router.put('/:id', authenticateToken, validate(updateApplicationSchema), updateApplicationStatus);
router.delete('/:id', authenticateToken, deleteApplication);

export default router;
