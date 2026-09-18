import 'dotenv/config';
import app from './src/app.js';
import prisma from './src/prismalib/prisma.js';

const PORT = process.env.PORT || 5000;

/* Start server only after DB connection */
const startServer = async () => {
  try {
    await prisma.$connect();
    console.log('Prisma connected to MYSQl successfully');

    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

    /* Graceful shutdown */
    const shutdown = async () => {
      console.log('Shutting down server...');
      await prisma.$disconnect();
      server.close(() => {
        console.log('Server closed');
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);

  } catch (error) {
    console.error('Failed to connect to database:', error);
    process.exit(1);
  }
};

startServer();
