const prisma = require('../utils/prismaClient');
const { sendSuccess } = require('../utils/response');
const { AppError } = require('../middlewares/errorHandler');

/**
 * GET /api/methods
 * Mendukung ?includeBrews=true untuk menyertakan relasi daftar seduhan
 */
const getAllMethods = async (req, res, next) => {
  try {
    const includeBrews = req.query.includeBrews === 'true';

    const methods = await prisma.method.findMany({
      orderBy: { id: 'asc' },
      include: {
        _count: { select: { brews: true } },
        ...(includeBrews
          ? {
              brews: {
                select: {
                  id: true,
                  namaBiji: true,
                  asal: true,
                  barista: true,
                  rating: true,
                  tanggal: true,
                },
                orderBy: { createdAt: 'desc' },
              },
            }
          : {}),
      },
    });

    return sendSuccess(res, 200, 'Daftar metode seduh berhasil diambil.', methods);
  } catch (err) {
    return next(err);
  }
};

/**
 * GET /api/methods/:id
 */
const getMethodById = async (req, res, next) => {
  try {
    const method = await prisma.method.findUnique({
      where: { id: req.parsedId },
      include: {
        brews: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!method) {
      throw new AppError(`Metode dengan ID ${req.parsedId} tidak ditemukan.`, 404);
    }

    return sendSuccess(res, 200, 'Detail metode seduh berhasil diambil.', method);
  } catch (err) {
    return next(err);
  }
};

/**
 * POST /api/methods
 */
const createMethod = async (req, res, next) => {
  try {
    const { name, description, recommendedTemp } = req.body;

    const newMethod = await prisma.method.create({
      data: {
        name: name.trim(),
        description: description ? description.trim() : null,
        recommendedTemp: recommendedTemp !== undefined ? Number(recommendedTemp) : 92,
      },
    });

    return sendSuccess(res, 201, 'Metode seduh baru berhasil ditambahkan.', newMethod);
  } catch (err) {
    return next(err);
  }
};

/**
 * PUT / PATCH /api/methods/:id
 */
const updateMethod = async (req, res, next) => {
  try {
    const { name, description, recommendedTemp } = req.body;
    const data = {};

    if (name !== undefined) data.name = name.trim();
    if (description !== undefined) data.description = description ? description.trim() : null;
    if (recommendedTemp !== undefined) data.recommendedTemp = Number(recommendedTemp);

    const updated = await prisma.method.update({
      where: { id: req.parsedId },
      data,
    });

    return sendSuccess(res, 200, 'Metode seduh berhasil diperbarui.', updated);
  } catch (err) {
    return next(err);
  }
};

/**
 * DELETE /api/methods/:id
 */
const deleteMethod = async (req, res, next) => {
  try {
    await prisma.method.delete({
      where: { id: req.parsedId },
    });

    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  getAllMethods,
  getMethodById,
  createMethod,
  updateMethod,
  deleteMethod,
};
