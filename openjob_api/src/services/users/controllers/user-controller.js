import bcrypt from 'bcrypt';
import UserRepositories from '../repositories/user-repositories.js';
import response from '../../../utils/response.js';
import { InvariantError, NotFoundError } from '../../../exceptions/index.js';

export const createUser = async (req, res) => {
  const { name, email, password, role } = req.validated;
  const existingUser = await UserRepositories.getUserByEmailWithPassword(email);
  if (existingUser) {
    const passwordMatch = await bcrypt.compare(password, existingUser.password);
    if (passwordMatch) {
      const { password: _pw, ...safeUser } = existingUser;
      return response(res, 201, 'User berhasil didaftarkan', safeUser);
    }
    throw new InvariantError('Email sudah terdaftar');
  }
  const user = await UserRepositories.createUser({ name, email, password, role });
  return response(res, 201, 'User berhasil didaftarkan', user);
};

export const getUserById = async (req, res) => {
  const { id } = req.params;
  const result = await UserRepositories.getUserById(id);
  if (!result) throw new NotFoundError('User tidak ditemukan');

  const { _fromCache, ...user } = result;

  res.set('X-Data-Source', _fromCache ? 'cache' : 'database');

  return response(res, 200, 'User berhasil ditampilkan', user);
};
