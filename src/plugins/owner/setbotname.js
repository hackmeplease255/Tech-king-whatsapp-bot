const { setSetting } = require('../../lib/db');

module.exports = {
  name: 'setbotname',
  aliases: ['botname'],
  category: 'settings',
  description: 'Badili jina la bot',
  ownerOnly: true,
  async execute(ctx) {
    const value = ctx.args.join(' ').trim();
    if (!value) return ctx.reply(`Tumia hivi: ${ctx.prefix}setbotname yusuph.dev`);
    setSetting('bot_name', value);
    await ctx.reply(`Sawa. Bot name imebadilika kuwa ${value}`);
  }
};
