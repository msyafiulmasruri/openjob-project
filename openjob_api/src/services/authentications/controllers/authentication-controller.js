import AuthenticationRepositories from '../repositories/authentication-repositories.js';
import UserRepositories from '../../users/repositories/user-repositories.js';
import TokenManager from '../../../security/token-manager.js';
import response from '../../../utils/response.js';
import { AuthenticationError, InvariantError } from '../../../exceptions/index.js';

export const login = async (req, res) => {
  const { email, password } = req.validated;

  const userId = await UserRepositories.verifyUserCredential(email, password);
  if (!userId) throw new AuthenticationError('Email atau password salah');

  const accessToken = TokenManager.generateAccessToken({ id: userId });
  const refreshToken = TokenManager.generateRefreshToken({ id: userId });

  await AuthenticationRepositories.addRefreshToken(refreshToken);

  return response(res, 200, 'Login berhasil', { accessToken, refreshToken });
};

export const refreshAccessToken = async (req, res) => {
  const { refreshToken } = req.validated;

  const isValid = await AuthenticationRepositories.verifyRefreshToken(refreshToken);
  if (!isValid) throw new InvariantError('Refresh token tidak valid');

  const { id } = TokenManager.verifyRefreshToken(refreshToken);
  const accessToken = TokenManager.generateAccessToken({ id });

  return response(res, 200, 'Access token berhasil diperbarui', { accessToken });
};

export const logout = async (req, res) => {
  const { refreshToken } = req.validated;

  const isValid = await AuthenticationRepositories.verifyRefreshToken(refreshToken);
  if (!isValid) throw new InvariantError('Refresh token tidak valid');

  await AuthenticationRepositories.deleteRefreshToken(refreshToken);
  return response(res, 200, 'Logout berhasil', null);
};
