import response from '../utils/response.js';
import { ClientError } from '../exceptions/index.js';

// eslint-disable-next-line no-unused-vars
const ErrorHandler = (err, req, res, next) => {
  if (
    err.isJoi ||
    (err.name === 'ValidationError' && Array.isArray(err.details))
  ) {
    return response(
      res,
      400,
      err.details.map((d) => d.message).join(', '),
      null,
    );
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return response(res, 400, 'Format JSON tidak valid', null);
  }

  if (err instanceof ClientError) {
    return response(res, err.statusCode, err.message, null);
  }

  if (err.code === 'LIMIT_FILE_SIZE') {
    return response(res, 400, 'Ukuran file melebihi batas 5MB', null);
  }

  if (err.code === 'LIMIT_UNEXPECTED_FILE' || err.message?.includes('MIME')) {
    return response(res, 400, err.message || 'Tipe file tidak diizinkan', null);
  }

  if (err.code === '23505') {
    return response(
      res,
      400,
      'Data sudah ada, terdapat duplikasi pada nilai unik',
      null,
    );
  }

  if (err.code === '23503') {
    return response(
      res,
      400,
      'Data referensi tidak ditemukan, pastikan data terkait sudah ada',
      null,
    );
  }

  console.error('Unhandled error:', err);
  return response(res, 500, 'Terjadi kesalahan pada server', null);
};

export default ErrorHandler;
