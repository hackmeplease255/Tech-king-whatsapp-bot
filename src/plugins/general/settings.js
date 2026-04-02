const { getSetting } = require('../../lib/db');
const env = require('../../config/env');

module.exports = {
  name: 'settings',
  aliases: ['botsettings'],
  category: 'settings',
  description: 'Onesha settings za sasa',
  async execute(ctx) {
    await ctx.reply([
      `botname: ${getSetting('bot_name', env.botName)}`,
      `ownername: ${getSetting('owner_name', env.ownerName)}`,
      `prefix: ${getSetting('prefix', env.prefix)}`,
      `timezone: ${getSetting('timezone', env.timezone)}`,
      'mode: private'
    ].join('\n'));
  }
};
