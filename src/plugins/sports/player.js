const { fetchJson } = require('../../lib/http');

module.exports = {
  name: 'player',
  category: 'sports',
  description: 'Tafuta mchezaji',
  async execute(ctx) {
    const query = ctx.args.join(' ').trim();
    if (!query) return ctx.reply(`Tumia hivi: ${ctx.prefix}player Messi`);
    const data = await fetchJson(`https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p=${encodeURIComponent(query)}`);
    const player = data.player?.[0];
    if (!player) return ctx.reply('Sijampata huyo player.');
    await ctx.reply([
      `Player: ${player.strPlayer}`,
      `Team: ${player.strTeam || '-'}`,
      `Sport: ${player.strSport || '-'}`,
      `Nationality: ${player.strNationality || '-'}`
    ].join('\n'));
  }
};
