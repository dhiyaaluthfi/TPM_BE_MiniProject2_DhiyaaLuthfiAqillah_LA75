const { sendError } = require('../utils/response');

const validateIdParam = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return sendError(res, 400, 'Parameter ID harus berupa bilangan bulat positif.');
  }
  req.parsedId = id;
  return next();
};

const validateMethodBody = (isPartial = false) => (req, res, next) => {
  const { name, description, recommendedTemp } = req.body || {};
  const errors = {};

  if (!isPartial || name !== undefined) {
    if (typeof name !== 'string' || name.trim().length < 2) {
      errors.name = 'Nama metode wajib diisi (minimal 2 karakter).';
    }
  }

  if (description !== undefined && description !== null && typeof description !== 'string') {
    errors.description = 'Deskripsi harus berupa teks.';
  }

  if (recommendedTemp !== undefined) {
    const temp = Number(recommendedTemp);
    if (!Number.isInteger(temp) || temp < 1 || temp > 100) {
      errors.recommendedTemp = 'Suhu rekomendasi harus bilangan bulat antara 1 - 100 °C.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return sendError(res, 400, 'Validasi data metode gagal.', errors);
  }
  return next();
};

const validateBrewBody = (isPartial = false) => (req, res, next) => {
  const body = req.body || {};
  const errors = {};

  if (!isPartial || body.namaBiji !== undefined) {
    if (typeof body.namaBiji !== 'string' || body.namaBiji.trim().length < 3) {
      errors.namaBiji = 'Nama biji kopi wajib diisi (minimal 3 karakter).';
    }
  }

  if (!isPartial || body.asal !== undefined) {
    if (typeof body.asal !== 'string' || !body.asal.trim()) {
      errors.asal = 'Asal kopi wajib diisi.';
    }
  }

  if (!isPartial || body.barista !== undefined) {
    if (typeof body.barista !== 'string' || !body.barista.trim()) {
      errors.barista = 'Nama barista wajib diisi.';
    }
  }

  if (!isPartial || body.tanggal !== undefined) {
    if (typeof body.tanggal !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(body.tanggal)) {
      errors.tanggal = 'Tanggal seduh wajib diisi dengan format YYYY-MM-DD.';
    }
  }

  if (!isPartial || body.dosis !== undefined) {
    const dosis = Number(body.dosis);
    if (!Number.isFinite(dosis) || dosis < 5 || dosis > 100) {
      errors.dosis = 'Dosis kopi harus antara 5 - 100 gram.';
    }
  }

  if (!isPartial || body.air !== undefined) {
    const air = Number(body.air);
    if (!Number.isFinite(air) || air < 50 || air > 1500) {
      errors.air = 'Volume air harus antara 50 - 1500 ml.';
    }
  }

  if (!isPartial || body.suhu !== undefined) {
    const suhu = Number(body.suhu);
    if (!Number.isInteger(suhu) || suhu < 60 || suhu > 100) {
      errors.suhu = 'Suhu air harus bilangan bulat antara 60 - 100 °C.';
    }
  }

  if (!isPartial || body.rating !== undefined) {
    const rating = Number(body.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      errors.rating = 'Rating harus bilangan bulat antara 1 - 5.';
    }
  }

  if (!isPartial || body.methodId !== undefined) {
    const methodId = Number(body.methodId);
    if (!Number.isInteger(methodId) || methodId <= 0) {
      errors.methodId = 'methodId wajib berupa ID metode yang valid.';
    }
  }

  if (body.catatan !== undefined && body.catatan !== null && typeof body.catatan !== 'string') {
    errors.catatan = 'Catatan rasa harus berupa teks.';
  }

  if (Object.keys(errors).length > 0) {
    return sendError(res, 400, 'Validasi data seduhan gagal.', errors);
  }
  return next();
};

module.exports = {
  validateIdParam,
  validateMethodBody,
  validateBrewBody,
};
