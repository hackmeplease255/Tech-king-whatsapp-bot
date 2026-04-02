module.exports = {
  name: 'sportnews',
  aliases: ['news'],
  category: 'sports',
  description: 'Short sports placeholder command',
  async execute(ctx) {
    await ctx.reply('sportnews ipo kama starter tu kwa sasa. Nikiunganisha news API nitafanya itoe headlines live.');
  }
};
