const env = require('../config/env');
const { getSetting } = require('../lib/db');

function normalizeNumber(value) {
  return (value || '').replace(/\D/g, '');
}

function extractText(message = {}) {
  return (
    message.conversation ||
    message.extendedTextMessage?.text ||
    message.imageMessage?.caption ||
    message.videoMessage?.caption ||
    message.documentMessage?.caption ||
    ''
  );
}

function extractQuotedText(msg) {
  const quoted = msg?.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  if (!quoted) return '';
  return extractText(quoted).trim();
}

function buildContext({ sock, msg, body, commandName, args, commandRegistry }) {
  const remoteJid = msg.key.remoteJid;
  const participant = msg.key.participant || remoteJid;
  const senderNumber = normalizeNumber(participant.split('@')[0]);
  const ownerNumber = normalizeNumber(env.ownerNumber);
  const currentPrefix = getSetting('prefix', env.prefix);

  return {
    sock,
    msg,
    body,
    args,
    commandName,
    commandRegistry,
    chatId: remoteJid,
    senderJid: participant,
    senderNumber,
    isGroup: remoteJid.endsWith('@g.us'),
    isOwner: ownerNumber && senderNumber === ownerNumber,
    prefix: currentPrefix,
    botName: getSetting('bot_name', env.botName),
    ownerName: getSetting('owner_name', env.ownerName),
    quotedText: extractQuotedText(msg),
    reply: async (text) => sock.sendMessage(remoteJid, { text }, { quoted: msg }),
    sendImage: async (url, caption = '') => sock.sendMessage(remoteJid, { image: { url }, caption }, { quoted: msg }),
    sendLocation: async (degreesLatitude, degreesLongitude, name, address) =>
      sock.sendMessage(remoteJid, {
        location: { degreesLatitude, degreesLongitude, name, address }
      }, { quoted: msg })
  };
}

module.exports = { buildContext };
