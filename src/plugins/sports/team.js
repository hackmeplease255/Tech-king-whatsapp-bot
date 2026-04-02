const { fetchJson } = require('../../lib/http');

module.exports = {
  name: 'team',
  category: 'sports',
  description: 'Tafuta timu ya michezo',
  async execute(ctx) {
    const query = ctx.args.join(' ').trim();
    if (!query) return ctx.reply(`Tumia hivi: ${ctx.prefix}team Arsenal`);
    const data = await fetchJson(`https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=${encodeURIComponent(query)}`);
    const team = data.teams?.[0];
    if (!team) return ctx.reply('Sijapata timu hiyo.');
    await ctx.reply([
      `Team: ${team.strTeam}`,
      `League: ${team.strLeague || '-'}`,
      `Country: ${team.strCountry || '-'}`,
      `Stadium: ${team.strStadium || '-'}`
    ].join('\n'));
  }
};
