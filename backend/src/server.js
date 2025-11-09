const http = require('http');
const app = require('./app');
const connectSockets = require('./socket');
const prisma = require('./config/prisma');

const PORT = process.env.PORT || 4000;

const server = http.createServer(app);

const io = connectSockets(server);

server.listen(PORT, async () => {
  console.log(`Server listening on port ${PORT}`);
  try {
    // test DB
    await prisma.$connect();
    console.log('Prisma connected to DB');
  } catch (err) {
    console.error('Prisma connection error', err);
    process.exit(1);
  }
});

// graceful shutdown
const shutdown = async () => {
  console.log('Shutting down...');
  await prisma.$disconnect();
  server.close(() => process.exit(0));
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);