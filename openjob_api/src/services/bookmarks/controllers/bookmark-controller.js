import BookmarkRepositories from '../repositories/bookmark-repositories.js';
import JobRepositories from '../../jobs/repositories/job-repositories.js';
import response from '../../../utils/response.js';
import { NotFoundError } from '../../../exceptions/index.js';

export const addBookmark = async (req, res) => {
  const { jobId } = req.params;
  const { id: userId } = req.user;

  const job = await JobRepositories.getJobById(jobId);
  if (!job) throw new NotFoundError('Lowongan tidak ditemukan');

  const bookmark = await BookmarkRepositories.addBookmark({ jobId, userId });
  return response(res, 201, 'Bookmark berhasil ditambahkan', bookmark);
};

export const getBookmarkById = async (req, res) => {
  const { id } = req.params;
  const bookmark = await BookmarkRepositories.getBookmarkById(id);
  if (!bookmark) throw new NotFoundError('Bookmark tidak ditemukan');
  return response(res, 200, 'Bookmark berhasil ditampilkan', bookmark);
};

export const deleteBookmark = async (req, res) => {
  const { jobId } = req.params;
  const { id: userId } = req.user;

  const deleted = await BookmarkRepositories.deleteBookmarkByJobAndUser({ jobId, userId });
  if (!deleted) throw new NotFoundError('Bookmark tidak ditemukan');

  return response(res, 200, 'Bookmark berhasil dihapus', deleted);
};

export const getBookmarks = async (req, res) => {
  const { id: userId } = req.user;
  const result = await BookmarkRepositories.getBookmarksByUserId(userId);

  res.set('X-Data-Source', result._fromCache ? 'cache' : 'database');

  return response(res, 200, 'Daftar bookmark berhasil ditampilkan', { bookmarks: result.data });
};
