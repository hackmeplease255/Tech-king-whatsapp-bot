const fs = require('fs');
const readline = require('readline');
const pino = require('pino');
const qrcode = require('qrcode-terminal');
const {
  default: makeWASocket,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  DisconnectReason,
  Browsers
} = require('@whiskeysockets/baileys');
const env = require('../config/env');
const logger = require('../lib/logger');
const { getSetting } = require('../lib/db');
const { loadPlugins } = require('./pluginLoader');
const { handleMessages } = require('./messages');

let startupNoticeSent = false;

function normalizeNumber(value) {
  return String(value || '').replace(/\D/g, '');
}

function askConsole(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

async function ensurePhoneNumber() {
  if (!env.usePairingCode) return '';

  if (env.phoneNumber) {
    if (!env.ownerNumber) env.ownerNumber = env.phoneNumber;
    return env.phoneNumber;
  }

  if (!process.stdin.isTTY) {
    logger.warn('PHONE_NUMBER haijawekwa na console prompt haipatikani. Weka namba yako kwenye .env au startup env.');
    return '';
  }

  while (true) {
    const answer = await askConsole('Weka namba yako kwa format 2557XXXXXXXX kisha bonyeza Enter: ');
    const number = normalizeNumber(answer);

    if (!number) {
      logger.warn('Hujaweka namba. Jaribu tena.');
      continue;
    }

    env.phoneNumber = number;
    if (!env.ownerNumber) env.ownerNumber = number;
    logger.info(`Tutatumia namba ${number} kupata pairing code.`);
    return number;
  }
}

function buildStartupMessage() {
  const botName = getSetting('bot_name', env.botName);
  const prefix = getSetting('prefix', env.prefix);
  const timeZone = getSetting('timezone', env.timezone) || env.timezone;
  const now = new Date();

  const time = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(now);

  const date = new Intl.DateTimeFormat('en-US', {
    timeZone,
    month: '2-digit',
    day: '2-digit',
    year: 'numeric'
  }).format(now);

  const day = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long'
  }).format(now);

  return [
    `❤️ ${botName}`,
    '',
    '━━━━━━━━━━━━━━━━━━',
    '⚙️ MODE » private',
    `⌨️ PREFIX » ${prefix}`,
    `🕒 TIME » ${time} | ${date}`,
    `📅 DAY » ${day}`,
    '━━━━━━━━━━━━━━━━━━',
    '',
    '✅ CONNECTED & ACTIVE'
  ].join('\n');
}

async function sendStartupMessage(sock) {
  const selfNumber = normalizeNumber(sock?.user?.id?.split(':')[0] || sock?.user?.id || '');
  const targetNumber = normalizeNumber(env.ownerNumber || env.phoneNumber || selfNumber);
  if (!targetNumber || startupNoticeSent) return;

  try {
    await sock.sendMessage(`${targetNumber}@s.whatsapp.net`, {
      text: buildStartupMessage()
    });
    startupNoticeSent = true;
  } catch (error) {
    logger.error({ err: error }, 'Failed to send startup message');
  }
}

async function startBot() {
  fs.mkdirSync(env.sessionDir, { recursive: true });
  await ensurePhoneNumber();

  const authState = await useMultiFileAuthState(env.sessionDir);
  const { version } = await fetchLatestBaileysVersion();
  const commandRegistry = loadPlugins();

  logger.info(`[${getSetting('bot_name', env.botName)}] Starting 1/3...`);
  logger.info('[AUTH] Preparing multi-file auth state');
  logger.info(`[${getSetting('bot_name', env.botName)}] Starting 2/3...`);
  logger.info('[DB] SQLite settings ready');
  logger.info(`[${getSetting('bot_name', env.botName)}] Starting 3/3...`);
  logger.info(`[PLUGINS] Loaded ${commandRegistry.count} plugin files.`);

  const sock = makeWASocket({
    version,
    printQRInTerminal: !env.usePairingCode,
    auth: authState.state,
    logger: pino({ level: 'silent' }),
    browser: Browsers.macOS('Safari')
  });

  sock.ev.on('creds.update', authState.saveCreds);

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr && !env.usePairingCode) {
      qrcode.generate(qr, { small: true });
    }

    if (connection === 'open') {
      logger.info(`[${getSetting('bot_name', env.botName)}] Connected successfully.`);
      await sendStartupMessage(sock);
      return;
    }

    if (connection === 'close') {
      const statusCode = lastDisconnect?.error?.output?.statusCode;
      const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
      logger.warn(`Connection closed. status=${statusCode || 'unknown'} reconnect=${shouldReconnect}`);
      if (shouldReconnect) {
        setTimeout(() => startBot().catch((error) => logger.error({ err: error }, 'Reconnect failed')), 3000);
      }
    }
  });

  if (env.usePairingCode && env.phoneNumber && !authState.state.creds.registered) {
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(env.phoneNumber);
        logger.info(`Pairing code for ${env.phoneNumber}: ${code}`);
      } catch (error) {
        logger.error({ err: error }, 'Failed to request pairing code');
      }
    }, 2500);
  } else if (env.usePairingCode && !env.phoneNumber) {
    logger.warn('PHONE_NUMBER haijawekwa. Weka namba yako kwenye .env ili upate pairing code.');
  }

  sock.ev.on('messages.upsert', async (upsert) => {
    await handleMessages({ sock, upsert, commandRegistry });
  });

  return sock;
}

module.exports = { startBot };
