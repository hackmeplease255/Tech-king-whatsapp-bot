require('dotenv').config();
const { startBot } = require('./src/core/bot');
const { startWebServer } = require('./src/web/server');
const { db } = require('./src/lib/db');
const logger = require('./src/lib/logger');

async function main() {
  startWebServer();
  db.prepare('select 1').get();
  await startBot();
}

main().catch((error) => {
  logger.error({ err: error }, 'Fatal startup error');
  process.exit(1);
});
