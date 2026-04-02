const { setSetting } = require('../../lib/db');

module.exports = {
  name: 'setownername',
  aliases: ['ownername'],
  category: 'settings',
  description: 'Badili owner name',
  ownerOnly: true,
  async execute(ctx) {
    const value = ctx.args.join(' ').trim();
    if (!value) return ctx.reply(`Tumia hivi: ${ctx.prefix}setownername Yusuph`);
    setSetting('owner_name', value);
    await ctx.reply(`Owner name imebadilika kuwa ${value}`);
  }
};
