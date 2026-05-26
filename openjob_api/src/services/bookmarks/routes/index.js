import { Router } from 'express';
import { addBookmark, getBookmarkById, deleteBookmark, getBookmarks } from '../controllers/bookmark-controller.js';
import authenticateToken from '../../../middlewares/auth.js';

const bookmarksJobRouter = Router();
bookmarksJobRouter.post('/:jobId/bookmark', authenticateToken, addBookmark);
bookmarksJobRouter.get('/:jobId/bookmark/:id', authenticateToken, getBookmarkById);
bookmarksJobRouter.delete('/:jobId/bookmark', authenticateToken, deleteBookmark);

const bookmarksRouter = Router();
bookmarksRouter.get('/', authenticateToken, getBookmarks);

export { bookmarksJobRouter, bookmarksRouter };
