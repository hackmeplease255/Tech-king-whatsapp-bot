module.exports = {
  name: 'groupinfo',
  aliases: ['ginfo'],
  category: 'group',
  description: 'Onesha taarifa za group',
  groupOnly: true,
  async execute(ctx) {
    const metadata = await ctx.sock.groupMetadata(ctx.chatId);
    await ctx.reply([
      `Group: ${metadata.subject}`,
      `Members: ${metadata.participants.length}`,
      `ID: ${metadata.id}`
    ].join('\n'));
  }
};
