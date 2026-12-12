const fs = require('fs');
const path = require('path');
const env = process.env;

const config = {
  botName: 'AZAZEL MD',
  edition: 'DEMON EDITION V1',
  version: '1.0.0',
  prefix: env.PREFIX || '.',
  // Your number, country code, no + (e.g. 94771234567)
  ownerNumber: (env.OWNER_NUMBER || '94XXXXXXXXX').replace(/\D/g, ''),
  ownerName: env.OWNER_NAME || 'PAVAN',
  // Main (owner) session: 'public' = everyone can use commands, 'private' = owner only
  mode: env.MODE || 'public',
  // Sub-bots (other linked numbers): 'self' = only that number, 'public' = everyone
  linkedMode: env.LINKED_MODE || 'self',
  // Only the owner can create sub-bots (.pair)
  pairAccess: 'owner',
  // Password for the web pairing page. Empty = web page works only on localhost (Termux).
  pairPassword: env.PAIR_PASSWORD || '',
  // Max bots (main + sub-bots)
  maxSessions: parseInt(env.MAX_SESSIONS) || 5,
  sessionsDir: env.SESSIONS_DIR || path.join(__dirname, 'sessions'),
  port: parseInt(env.PORT) || 3000,

  // AI commands (.ai .gpt .translate .caption): free key at https://aistudio.google.com/apikey
  geminiApiKey: env.GEMINI_API_KEY || '',

  stickerPack: 'AZAZEL MD',
  stickerAuthor: 'PAVAN',
  footer: '> ⚡ POWERED BY PAVAN | AZAZEL MD',

  // main session only
  autoStatusSeen: true,
  autoStatusReact: true,
  statusEmojis: ['🔥', '👹', '💀', '😈', '🖤', '❤️‍🔥', '😎', '👑'],

  maxFileMB: 60,
  maxSongMinutes: 15,
  broadcastLimit: 20
};

// settings changed from chat (.setprefix) are saved here
const settingsFile = path.join(path.dirname(config.sessionsDir), 'settings.json');
try { Object.assign(config, JSON.parse(fs.readFileSync(settingsFile, 'utf8'))); } catch {}
config.saveSettings = () => {
  try { fs.writeFileSync(settingsFile, JSON.stringify({ prefix: config.prefix }, null, 2)); } catch (e) { console.log('settings error:', e.message); }
};

module.exports = config;
