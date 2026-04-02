const { fetchJson } = require('../../lib/http');

module.exports = {
  name: 'fixtures',
  aliases: ['nextmatch'],
  category: 'sports',
  description: 'Onesha mechi zijazo za timu',
  async execute(ctx) {
    const query = ctx.args.join(' ').trim();
    if (!query) return ctx.reply(`Tumia hivi: ${ctx.prefix}fixtures Arsenal`);
    const teamData = await fetchJson(`https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=${encodeURIComponent(query)}`);
    const team = teamData.teams?.[0];
    if (!team) return ctx.reply('Sijapata timu hiyo.');

    const data = await fetchJson(`https://www.thesportsdb.com/api/v1/json/123/eventsnext.php?id=${team.idTeam}`);
    const events = (data.events || []).slice(0, 3);
    if (!events.length) return ctx.reply('Hakuna fixtures nilizopata kwa sasa.');

    const lines = [`Next fixtures for ${team.strTeam}:`];
    for (const event of events) {
      lines.push(`- ${event.dateEvent || '-'} | ${event.strEvent}`);
    }
    await ctx.reply(lines.join('\n'));
  }
};
