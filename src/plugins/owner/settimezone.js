const { setSetting } = require('../../lib/db');

module.exports = {
  name: 'settimezone',
  aliases: ['timezone'],
  category: 'settings',
  description: 'Badili timezone ya bot',
  ownerOnly: true,
  async execute(ctx) {
    const value = ctx.args.join(' ').trim();
    if (!value) return ctx.reply(`Tumia hivi: ${ctx.prefix}settimezone Africa/Nairobi`);
    setSetting('timezone', value);
    await ctx.reply(`Timezone imebadilika kuwa ${value}`);
  }
};
