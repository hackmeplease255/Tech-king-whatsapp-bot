const express = require('express');
const env = require('../config/env');
const { getSetting, getStats } = require('../lib/db');

function startWebServer() {
  const app = express();

  app.get('/', (_req, res) => {
    const stats = getStats();
    const rows = stats.map((item) => `<li><strong>${item.key}</strong>: ${item.value}</li>`).join('');
    res.send(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${getSetting('bot_name', env.botName)} status</title>
  <style>
    body { font-family: Arial, sans-serif; background:#0f172a; color:#e2e8f0; margin:0; padding:32px; }
    .card { max-width:760px; margin:0 auto; background:#111827; border:1px solid #334155; border-radius:16px; padding:24px; }
    h1 { margin-top:0; }
    code { background:#1e293b; padding:2px 6px; border-radius:6px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>${getSetting('bot_name', env.botName)}</h1>
    <p>Original fresh starter bot for <strong>${getSetting('owner_name', env.ownerName)}</strong>.</p>
    <p>Prefix: <code>${getSetting('prefix', env.prefix)}</code></p>
    <p>Status: running</p>
    <h2>Stats</h2>
    <ul>${rows || '<li>No stats yet</li>'}</ul>
  </div>
</body>
</html>`);
  });

  app.get('/health', (_req, res) => {
    res.json({ ok: true, bot: getSetting('bot_name', env.botName) });
  });

  app.listen(env.port, () => {
    console.log(`[WEB] Status page running on port ${env.port}`);
  });
}

module.exports = { startWebServer };
