const express = require('express');
const methodRoutes = require('./methodRoutes');
const brewRoutes = require('./brewRoutes');
const { sendSuccess } = require('../utils/response');

const router = express.Router();

router.get('/health', (req, res) => {
  return sendSuccess(res, 200, 'Jurnal Seduh REST API berjalan normal.', {
    status: 'OK',
    timestamp: new Date().toISOString(),
  });
});

router.use('/methods', methodRoutes);
router.use('/brews', brewRoutes);

module.exports = router;
