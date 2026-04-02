const { fetchJson } = require('../../lib/http');

module.exports = {
  name: 'waifu',
  category: 'anime',
  description: 'Tuma random waifu image',
  async execute(ctx) {
    const data = await fetchJson('https://api.waifu.pics/sfw/waifu');
    await ctx.sendImage(data.url, 'Random waifu');
  }
};
