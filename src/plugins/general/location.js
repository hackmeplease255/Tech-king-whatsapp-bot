module.exports = {
  name: 'location',
  category: 'general',
  description: 'Tuma location ya default',
  async execute(ctx) {
    await ctx.sendLocation(-6.7924, 39.2083, 'Dar es Salaam', 'Default bot location');
  }
};
