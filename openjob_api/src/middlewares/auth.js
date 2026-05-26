import TokenManager from '../security/token-manager.js';
import response from '../utils/response.js';

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return response(res, 401, 'Unauthorized: Token tidak ditemukan', null);
  }

  try {
    const token = authHeader.split('Bearer ')[1];
    const payload = TokenManager.verify(token);
    req.user = payload;
    return next();
  } catch (error) {
    return response(res, 401, error.message, null);
  }
};

export default authenticateToken;
