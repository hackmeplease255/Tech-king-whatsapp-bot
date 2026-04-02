const { formatMenu } = require('../../lib/menu');

function collectCategories(registry) {
  const grouped = new Map();
  for (const command of registry.commands.values()) {
    const category = command.category || 'general';
    if (!grouped.has(category)) grouped.set(category, []);
    grouped.get(category).push(command.name);
  }

  const order = ['settings', 'sports', 'general', 'anime', 'effects', 'group', 'owner'];
  const titles = {
    settings: 'Settings',
    sports: 'Sports',
    general: 'General',
    anime: 'Anime',
    effects: 'Effects',
    group: 'Group',
    owner: 'Owner'
  };

  return order
    .filter((key) => grouped.has(key))
    .map((key) => ({ title: titles[key] || key, commands: grouped.get(key).sort() }));
}

module.exports = {
  name: 'menu',
  aliases: ['help', 'list', 'commands'],
  category: 'general',
  description: 'Onesha menu ya bot',
  async execute(ctx) {
    const categories = collectCategories(ctx.commandRegistry);
    const text = formatMenu({
      botName: ctx.botName,
      ownerName: ctx.ownerName,
      prefix: ctx.prefix,
      totalCommands: ctx.commandRegistry.commands.size,
      categories
    });

    await ctx.reply(text);
  }
};
