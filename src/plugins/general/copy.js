module.exports = {
  name: 'copy',
  category: 'general',
  description: 'Rudia text uliyoandika au uliyoquote',
  async execute(ctx) {
    const text = ctx.args.join(' ').trim() || ctx.quotedText;
    if (!text) return ctx.reply(`Tumia hivi: ${ctx.prefix}copy habari yako`);
    await ctx.reply(text);
  }
};
