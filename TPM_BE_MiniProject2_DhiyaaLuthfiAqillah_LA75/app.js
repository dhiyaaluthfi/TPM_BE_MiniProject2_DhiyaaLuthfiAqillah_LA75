const path = require('path');
const express = require('express');
const cors = require('cors');
const config = require('./src/config/app.config');
const apiRoutes = require('./src/routes');
const { notFoundHandler, errorHandler, AppError } = require('./src/middlewares/errorHandler');

const app = express();

// Middleware CORS agar frontend dapat mengakses API tanpa hambatan cross-origin
app.use(
  cors({
    origin: config.corsOrigin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Simulate-Error'],
  })
);

// Body parser JSON & URL-encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Demo simulasi error server dari frontend (opsional via header X-Simulate-Error: true)
app.use('/api', (req, res, next) => {
  if (req.headers['x-simulate-error'] === 'true') {
    return next(new AppError('Simulasi error server aktif (500 Internal Server Error).', 500));
  }
  return next();
});

// Mount REST API routes
app.use('/api', apiRoutes);

// Sajikan frontend Week 1 yang sudah terintegrasi
app.use(express.static(path.join(__dirname, 'public')));

// Handler 404 & Global Error Middleware
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
