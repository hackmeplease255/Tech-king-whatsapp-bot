module.exports = {
  name: 'getdesc',
  category: 'general',
  description: 'Onesha maelezo ya command',
  async execute(ctx) {
    const name = (ctx.args[0] || '').toLowerCase();
    if (!name) return ctx.reply(`Tumia hivi: ${ctx.prefix}getdesc ping`);
    const commandName = ctx.commandRegistry.commands.has(name) ? name : ctx.commandRegistry.aliases.get(name);
    if (!commandName) return ctx.reply('Sijaipata hiyo command.');
    const command = ctx.commandRegistry.commands.get(commandName);
    await ctx.reply([
      `Name: ${command.name}`,
      `Category: ${command.category || 'general'}`,
      `Description: ${command.description || 'Hakuna description.'}`
    ].join('\n'));
  }
};
