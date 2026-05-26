import { Router } from 'express';
import { createUser, getUserById } from '../controllers/user-controller.js';
import validate from '../../../middlewares/validate.js';
import { createUserSchema } from '../validator/schema.js';

const router = Router();

router.post('/', validate(createUserSchema), createUser);
router.get('/:id', getUserById);

export default router;
