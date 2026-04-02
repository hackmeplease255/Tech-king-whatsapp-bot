const { fetchJson } = require('../../lib/http');

module.exports = {
  name: 'neko',
  category: 'anime',
  description: 'Tuma random neko image',
  async execute(ctx) {
    const data = await fetchJson('https://api.waifu.pics/sfw/neko');
    await ctx.sendImage(data.url, 'Random neko');
  }
};
