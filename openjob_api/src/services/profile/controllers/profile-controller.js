import UserRepositories from '../../users/repositories/user-repositories.js';
import ApplicationRepositories from '../../applications/repositories/application-repositories.js';
import BookmarkRepositories from '../../bookmarks/repositories/bookmark-repositories.js';
import response from '../../../utils/response.js';
import { NotFoundError } from '../../../exceptions/index.js';

export const getProfile = async (req, res) => {
  const { id } = req.user;
  const result = await UserRepositories.getUserById(id);
  if (!result) throw new NotFoundError('User tidak ditemukan');
  const { _fromCache, ...user } = result;
  return response(res, 200, 'Profile berhasil ditampilkan', user);
};

export const getProfileApplications = async (req, res) => {
  const { id } = req.user;
  const result = await ApplicationRepositories.getApplicationsByUserId(id);
  return response(res, 200, 'Daftar lamaran Anda berhasil ditampilkan', {
    applications: result.data,
  });
};

export const getProfileBookmarks = async (req, res) => {
  const { id } = req.user;
  const result = await BookmarkRepositories.getBookmarksByUserId(id);
  return response(res, 200, 'Daftar bookmark Anda berhasil ditampilkan', {
    bookmarks: result.data,
  });
};
