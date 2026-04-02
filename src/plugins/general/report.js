module.exports = {
  name: 'report',
  category: 'general',
  description: 'Tuma report kwa owner',
  async execute(ctx) {
    const text = ctx.args.join(' ').trim();
    if (!text) return ctx.reply(`Tumia hivi: ${ctx.prefix}report kuna bug kwenye ping`);
    await ctx.reply(`Report imepokelewa:\n${text}`);
  }
};
