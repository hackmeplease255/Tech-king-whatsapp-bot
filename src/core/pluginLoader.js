const fs = require('fs');
const path = require('path');

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(fullPath));
      continue;
    }
    if (entry.isFile() && entry.name.endsWith('.js')) {
      files.push(fullPath);
    }
  }
  return files;
}

function loadPlugins() {
  const pluginDir = path.resolve(__dirname, '..', 'plugins');
  const files = walk(pluginDir);
  const commands = new Map();
  const aliases = new Map();

  for (const file of files) {
    delete require.cache[require.resolve(file)];
    const plugin = require(file);
    if (!plugin || !plugin.name || typeof plugin.execute !== 'function') {
      continue;
    }
    commands.set(plugin.name, plugin);
    for (const alias of plugin.aliases || []) {
      aliases.set(alias, plugin.name);
    }
  }

  return { commands, aliases, count: files.length };
}

module.exports = { loadPlugins };
