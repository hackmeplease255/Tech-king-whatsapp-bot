const { fetchJson } = require('../../lib/http');

module.exports = {
  name: 'animequote',
  aliases: ['aquote'],
  category: 'anime',
  description: 'Tuma random anime quote',
  async execute(ctx) {
    const data = await fetchJson('https://api.animechan.io/v1/quotes/random');
    const item = Array.isArray(data.data) ? data.data[0] : data.data || data;
    await ctx.reply([
      `“${item.content || item.quote}”`,
      `— ${item.character?.name || item.character || 'Unknown'}`,
      `${item.anime?.name || item.anime || ''}`.trim()
    ].filter(Boolean).join('\n'));
  }
};
