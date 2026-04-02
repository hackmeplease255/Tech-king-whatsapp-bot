const env = require('../config/env');
const logger = require('../lib/logger');
const { incStat, getSetting } = require('../lib/db');
const { buildContext } = require('./context');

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

async function handleMessages({ sock, upsert, commandRegistry }) {
  const messages = upsert.messages || [];

  for (const msg of messages) {
    if (!msg.message) continue;

    const body = extractText(msg.message).trim();
    if (!body) continue;

    if (env.autoRead) {
      sock.readMessages([msg.key]).catch(() => {});
    }

    const prefix = getSetting('prefix', env.prefix);
    if (!body.startsWith(prefix)) continue;

    const tokens = body.slice(prefix.length).trim().split(/\s+/).filter(Boolean);
    const rawName = (tokens.shift() || '').toLowerCase();
    if (!rawName) continue;

    const { commands, aliases } = commandRegistry;
    const commandName = commands.has(rawName) ? rawName : aliases.get(rawName);
    if (!commandName) continue;

    const command = commands.get(commandName);
    const ctx = buildContext({
      sock,
      msg,
      body,
      commandName,
      args: tokens,
      commandRegistry
    });

    if (command.ownerOnly && !ctx.isOwner) {
      await ctx.reply('Hii command ni ya owner tu.');
      continue;
    }

    if (command.groupOnly && !ctx.isGroup) {
      await ctx.reply('Hii command inafanya kazi kwenye group tu.');
      continue;
    }

    try {
      incStat('commands_executed');
      logger.info({ command: command.name, sender: ctx.senderNumber, fromMe: !!msg.key.fromMe }, 'Command executed');
      await command.execute(ctx);
    } catch (error) {
      logger.error({ err: error, command: command.name }, 'Command failed');
      await ctx.reply('Kuna tatizo kidogo wakati wa ku-run command hiyo.');
    }
  }
}

module.exports = { handleMessages };
