const prisma = require('../utils/prismaClient');
const { sendSuccess } = require('../utils/response');
const { AppError } = require('../middlewares/errorHandler');

/**
 * GET /api/brews
 * Mendukung query ?search=..., ?sort=terbaru|rating|nama, ?methodId=...
 */
const getAllBrews = async (req, res, next) => {
  try {
    const { search, sort, methodId } = req.query;

    const where = {};
    if (methodId) {
      const parsedMethodId = Number(methodId);
      if (!Number.isInteger(parsedMethodId) || parsedMethodId <= 0) {
        throw new AppError('Parameter methodId tidak valid.', 400);
      }
      where.methodId = parsedMethodId;
    }

    if (search && search.trim()) {
      const q = search.trim();
      where.OR = [
        { namaBiji: { contains: q } },
        { asal: { contains: q } },
        { barista: { contains: q } },
        { method: { name: { contains: q } } },
      ];
    }

    let orderBy = { createdAt: 'desc' };
    if (sort === 'rating') orderBy = [{ rating: 'desc' }, { createdAt: 'desc' }];
    else if (sort === 'nama') orderBy = { namaBiji: 'asc' };

    const brews = await prisma.brew.findMany({
      where,
      orderBy,
      include: {
        method: {
          select: {
            id: true,
            name: true,
            recommendedTemp: true,
          },
        },
      },
    });

    return sendSuccess(res, 200, 'Daftar seduhan berhasil diambil.', brews, {
      total: brews.length,
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * GET /api/brews/:id
 */
const getBrewById = async (req, res, next) => {
  try {
    const brew = await prisma.brew.findUnique({
      where: { id: req.parsedId },
      include: {
        method: {
          select: {
            id: true,
            name: true,
            description: true,
            recommendedTemp: true,
          },
        },
      },
    });

    if (!brew) {
      throw new AppError(`Seduhan dengan ID ${req.parsedId} tidak ditemukan.`, 404);
    }

    return sendSuccess(res, 200, 'Detail seduhan berhasil diambil.', brew);
  } catch (err) {
    return next(err);
  }
};

/**
 * POST /api/brews
 */
const createBrew = async (req, res, next) => {
  try {
    const { namaBiji, asal, barista, tanggal, dosis, air, suhu, rating, catatan, methodId } =
      req.body;

    // Pastikan methodId ada di tabel methods
    const methodExists = await prisma.method.findUnique({
      where: { id: Number(methodId) },
    });
    if (!methodExists) {
      throw new AppError(`Metode dengan ID ${methodId} tidak ditemukan.`, 404);
    }

    const newBrew = await prisma.brew.create({
      data: {
        namaBiji: namaBiji.trim(),
        asal: asal.trim(),
        barista: barista.trim(),
        tanggal,
        dosis: Number(dosis),
        air: Number(air),
        suhu: Number(suhu),
        rating: Number(rating),
        catatan: catatan ? catatan.trim() : null,
        methodId: Number(methodId),
      },
      include: {
        method: {
          select: { id: true, name: true, recommendedTemp: true },
        },
      },
    });

    return sendSuccess(res, 201, 'Catatan seduhan baru berhasil disimpan.', newBrew);
  } catch (err) {
    return next(err);
  }
};

/**
 * PUT / PATCH /api/brews/:id
 */
const updateBrew = async (req, res, next) => {
  try {
    const { namaBiji, asal, barista, tanggal, dosis, air, suhu, rating, catatan, methodId } =
      req.body;

    const data = {};
    if (namaBiji !== undefined) data.namaBiji = namaBiji.trim();
    if (asal !== undefined) data.asal = asal.trim();
    if (barista !== undefined) data.barista = barista.trim();
    if (tanggal !== undefined) data.tanggal = tanggal;
    if (dosis !== undefined) data.dosis = Number(dosis);
    if (air !== undefined) data.air = Number(air);
    if (suhu !== undefined) data.suhu = Number(suhu);
    if (rating !== undefined) data.rating = Number(rating);
    if (catatan !== undefined) data.catatan = catatan ? catatan.trim() : null;

    if (methodId !== undefined) {
      const methodExists = await prisma.method.findUnique({
        where: { id: Number(methodId) },
      });
      if (!methodExists) {
        throw new AppError(`Metode dengan ID ${methodId} tidak ditemukan.`, 404);
      }
      data.methodId = Number(methodId);
    }

    const updated = await prisma.brew.update({
      where: { id: req.parsedId },
      data,
      include: {
        method: {
          select: { id: true, name: true, recommendedTemp: true },
        },
      },
    });

    return sendSuccess(res, 200, 'Catatan seduhan berhasil diperbarui.', updated);
  } catch (err) {
    return next(err);
  }
};

/**
 * DELETE /api/brews/:id
 */
const deleteBrew = async (req, res, next) => {
  try {
    await prisma.brew.delete({
      where: { id: req.parsedId },
    });

    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  getAllBrews,
  getBrewById,
  createBrew,
  updateBrew,
  deleteBrew,
};
