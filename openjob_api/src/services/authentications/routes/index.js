import { Router } from 'express';
import { login, refreshAccessToken, logout } from '../controllers/authentication-controller.js';
import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import {
  postAuthenticationSchema,
  putAuthenticationSchema,
  deleteAuthenticationSchema,
} from '../validator/schema.js';

const router = Router();

router.post('/', validate(postAuthenticationSchema), login);
router.put('/', validate(putAuthenticationSchema), refreshAccessToken);
router.delete('/', authenticateToken, validate(deleteAuthenticationSchema), logout);

export default router;
