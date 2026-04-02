module.exports = {
  name: 'getalias',
  category: 'general',
  description: 'Onesha aliases za command',
  async execute(ctx) {
    const name = (ctx.args[0] || '').toLowerCase();
    if (!name) return ctx.reply(`Tumia hivi: ${ctx.prefix}getalias menu`);
    const commandName = ctx.commandRegistry.commands.has(name) ? name : ctx.commandRegistry.aliases.get(name);
    if (!commandName) return ctx.reply('Sijaipata hiyo command.');
    const command = ctx.commandRegistry.commands.get(commandName);
    await ctx.reply(`Aliases: ${(command.aliases || []).join(', ') || 'Hakuna aliases.'}`);
  }
};
