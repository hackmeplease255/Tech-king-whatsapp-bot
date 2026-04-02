function formatMenu({ botName, ownerName, prefix, totalCommands, categories }) {
  const lines = [
    `Good Evening, ${ownerName}!`,
    '',
    `📅 Date: ${new Date().toLocaleDateString('en-GB')}`,
    `⏰ Time: ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`,
    `📂 Categories: ${categories.length}`,
    `🧩 Total Commands: ${totalCommands}`,
    `📌 Prefix: [ ${prefix} ]`,
    '',
    '────────────────────'
  ];

  for (const category of categories) {
    lines.push('');
    lines.push(`【 ${category.title.toUpperCase()} 】`);
    for (const command of category.commands) {
      lines.push(`${prefix}${command}`);
    }
    lines.push('────────────────────');
  }

  lines.push('');
  lines.push(`${botName} connected & active`);
  return lines.join('\n');
}

module.exports = { formatMenu };
