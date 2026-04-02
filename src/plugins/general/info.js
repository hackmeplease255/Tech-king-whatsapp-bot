const { getStats } = require('../../lib/db');

module.exports = {
  name: 'info',
  aliases: ['botinfo'],
  category: 'general',
  description: 'Onesha taarifa za bot',
  async execute(ctx) {
    const stats = Object.fromEntries(getStats().map((item) => [item.key, item.value]));
    await ctx.reply([
      `*${ctx.botName}*`,
      `Owner: ${ctx.ownerName}`,
      `Prefix: ${ctx.prefix}`,
      `Sender: ${ctx.senderNumber}`,
      `Commands used: ${stats.commands_executed || 0}`
    ].join('\n'));
  }
};
