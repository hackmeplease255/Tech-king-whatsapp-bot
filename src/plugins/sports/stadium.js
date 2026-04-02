const { fetchJson } = require('../../lib/http');

module.exports = {
  name: 'stadium',
  category: 'sports',
  description: 'Onesha stadium ya timu',
  async execute(ctx) {
    const query = ctx.args.join(' ').trim();
    if (!query) return ctx.reply(`Tumia hivi: ${ctx.prefix}stadium Arsenal`);
    const data = await fetchJson(`https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=${encodeURIComponent(query)}`);
    const team = data.teams?.[0];
    if (!team) return ctx.reply('Sijapata timu hiyo.');
    await ctx.reply([
      `Team: ${team.strTeam}`,
      `Stadium: ${team.strStadium || '-'}`,
      `Location: ${team.strStadiumLocation || '-'}`,
      `Capacity: ${team.intStadiumCapacity || '-'}`
    ].join('\n'));
  }
};
