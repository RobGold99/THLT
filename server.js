'use strict';

const config = require('./src/config');
const { createApp } = require('./src/app');

const app = createApp();
const server = app.listen(config.port, config.host, () => {
  console.log(`Tehlet Space running at http://localhost:${config.port} (${config.env})`);
});

// Finish open requests before exiting (Docker, PM2, Render, Heroku...).
const shutdown = (signal) => {
  console.log(`${signal} received, closing server...`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10000).unref();
};
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
