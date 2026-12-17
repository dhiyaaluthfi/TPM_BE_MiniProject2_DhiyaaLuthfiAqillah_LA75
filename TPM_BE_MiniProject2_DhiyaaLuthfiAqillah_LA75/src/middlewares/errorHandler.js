const { Prisma } = require('@prisma/client');
const { sendError } = require('../utils/response');

class AppError extends Error {
  constructor(message, statusCode = 500, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

const notFoundHandler = (req, res) => {
  return sendError(res, 404, `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`);
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.error('[Error]', err);
  }

  // Custom application error
  if (err instanceof AppError) {
    return sendError(res, err.statusCode, err.message, err.errors);
  }

  // Invalid JSON payload
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return sendError(res, 400, 'Format JSON pada request body tidak valid.');
  }

  // Prisma known request errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case 'P2002':
        return sendError(res, 400, 'Data duplikat: nilai unik sudah terdaftar di database.');
      case 'P2003':
        return sendError(
          res,
          400,
          'Operasi gagal karena data masih berelasi (foreign key constraint).'
        );
      case 'P2025':
        return sendError(res, 404, 'Data yang diminta tidak ditemukan di database.');
      default:
        return sendError(res, 400, `Kesalahan query database (${err.code}).`);
    }
  }

  // Prisma validation error
  if (err instanceof Prisma.PrismaClientValidationError) {
    return sendError(res, 400, 'Tipe data atau struktur input tidak sesuai skema database.');
  }

  // Fallback 500 Internal Server Error
  return sendError(res, 500, 'Terjadi kesalahan internal pada server.');
};

module.exports = {
  AppError,
  notFoundHandler,
  errorHandler,
};
