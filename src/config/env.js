const path = require('path');

function toBool(value, fallback = false) {
  if (value === undefined || value === null || value === '') return fallback;
  return ['1', 'true', 'yes', 'on'].includes(String(value).trim().toLowerCase());
}

module.exports = {
  port: Number(process.env.PORT || 3000),
  prefix: process.env.PREFIX || '.',
  botName: process.env.BOT_NAME || 'yusuph.dev',
  ownerName: process.env.OWNER_NAME || 'Yusuph',
  ownerNumber: (process.env.OWNER_NUMBER || '').replace(/\D/g, ''),
  timezone: process.env.TIMEZONE || 'Africa/Nairobi',
  autoRead: toBool(process.env.AUTO_READ, false),
  authMethod: (process.env.AUTH_METHOD || 'pairing').toLowerCase(),
  phoneNumber: (process.env.PHONE_NUMBER || '').replace(/\D/g, ''),
  usePairingCode: toBool(process.env.USE_PAIRING_CODE, true),
  sessionDir: path.resolve(process.env.SESSION_DIR || './src/auth/session')
};
