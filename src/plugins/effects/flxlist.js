module.exports = {
  name: 'flxlist',
  aliases: ['effects', 'fxlist'],
  category: 'effects',
  description: 'Onesha text effects zilizopo',
  async execute(ctx) {
    await ctx.reply([
      'Available text effects:',
      '- neon',
      '- galaxy',
      '- gold',
      '- joker',
      '- astro',
      '',
      `Mfano: ${ctx.prefix}textfx neon Hello World`
    ].join('\n'));
  }
};
