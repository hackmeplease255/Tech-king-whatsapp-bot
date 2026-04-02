module.exports = {
  name: 'ping',
  aliases: ['speed'],
  category: 'general',
  description: 'Jaribu speed ya bot',
  async execute(ctx) {
    const start = Date.now();
    await ctx.reply('Pong...');
    const elapsed = Date.now() - start;
    await ctx.reply(`Bot: ${ctx.botName}\nSend delay: ${elapsed}ms`);
  }
};
