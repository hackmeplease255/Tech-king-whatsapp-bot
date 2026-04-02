module.exports = {
  name: 'getcategory',
  aliases: ['categories'],
  category: 'general',
  description: 'Onesha categories za command',
  async execute(ctx) {
    const categories = Array.from(new Set(Array.from(ctx.commandRegistry.commands.values()).map((x) => x.category || 'general'))).sort();
    await ctx.reply(`Categories:\n- ${categories.join('\n- ')}`);
  }
};
