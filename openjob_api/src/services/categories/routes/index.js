import { Router } from 'express';
import {
  createCategory, getCategories, getCategoryById, updateCategory, deleteCategory,
} from '../controllers/category-controller.js';
import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import { createCategorySchema, updateCategorySchema } from '../validator/schema.js';

const router = Router();

router.get('/', getCategories);
router.get('/:id', getCategoryById);
router.post('/', authenticateToken, validate(createCategorySchema), createCategory);
router.put('/:id', authenticateToken, validate(updateCategorySchema), updateCategory);
router.delete('/:id', authenticateToken, deleteCategory);

export default router;
