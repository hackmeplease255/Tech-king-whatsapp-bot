const styles = {
  neon: (text) => `✦═━ neon ━═✦\n${text}\n✦═━════━━═✦`,
  galaxy: (text) => `✧･ﾟ: *✧･ﾟ:* ${text} *:･ﾟ✧*:･ﾟ✧`,
  gold: (text) => `👑 ${text} 👑`,
  joker: (text) => `🃏 ${text} 🃏`,
  astro: (text) => `🚀 ${text} 🌌`
};

module.exports = {
  name: 'textfx',
  aliases: ['fx'],
  category: 'effects',
  description: 'Tengeneza simple text effect',
  async execute(ctx) {
    const style = (ctx.args.shift() || '').toLowerCase();
    const text = ctx.args.join(' ').trim();

    if (!style || !text) {
      return ctx.reply(`Tumia hivi: ${ctx.prefix}textfx neon Hello World`);
    }

    if (!styles[style]) {
      return ctx.reply(`Style haipo. Tumia ${ctx.prefix}flxlist kuona zilizopo.`);
    }

    await ctx.reply(styles[style](text));
  }
};
