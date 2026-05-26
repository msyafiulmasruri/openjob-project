import { Router } from 'express';
import { getProfile, getProfileApplications, getProfileBookmarks } from '../controllers/profile-controller.js';
import authenticateToken from '../../../middlewares/auth.js';

const router = Router();

router.use(authenticateToken);

router.get('/', getProfile);
router.get('/applications', getProfileApplications);
router.get('/bookmarks', getProfileBookmarks);

export default router;
