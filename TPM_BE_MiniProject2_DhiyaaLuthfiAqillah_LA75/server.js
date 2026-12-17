const app = require('./app');
const config = require('./src/config/app.config');
const prisma = require('./src/utils/prismaClient');

const server = app.listen(config.port, () => {
  console.log(`Server Jurnal Seduh berjalan di http://localhost:${config.port}`);
  console.log(`REST API tersedia di http://localhost:${config.port}/api`);
});

// Graceful shutdown
const shutdown = async () => {
  console.log('Menutup server dan koneksi database...');
  await prisma.$disconnect();
  server.close(() => process.exit(0));
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
