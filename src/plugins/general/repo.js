module.exports = {
  name: 'repo',
  category: 'general',
  description: 'Onesha taarifa za repo ya bot',
  async execute(ctx) {
    await ctx.reply([
      `Bot: ${ctx.botName}`,
      'Repo: local custom build',
      'Maintainer: yusuph.dev'
    ].join('\n'));
  }
};
