const { setSetting } = require('../../lib/db');

module.exports = {
  name: 'setprefix',
  aliases: ['prefix'],
  category: 'settings',
  description: 'Badili prefix ya bot',
  ownerOnly: true,
  async execute(ctx) {
    const value = (ctx.args[0] || '').trim();
    if (!value) return ctx.reply(`Tumia hivi: ${ctx.prefix}setprefix !`);
    setSetting('prefix', value);
    await ctx.reply(`Sawa. Prefix imebadilika kuwa ${value}`);
  }
};
