const { fetchJson } = require('../../lib/http');

module.exports = {
  name: 'megumin',
  category: 'anime',
  description: 'Tuma random Megumin image',
  async execute(ctx) {
    const data = await fetchJson('https://api.waifu.pics/sfw/megumin');
    await ctx.sendImage(data.url, 'Megumin');
  }
};
