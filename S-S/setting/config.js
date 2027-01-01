
// ASARTASH MD - Main Configuration
// Edit your bot settings in this file.

const fs = require('fs');

// ==========================================
// OWNER SETTINGS
// ==========================================

const config = {
  owner: "923701450583",
  OWNER_NAME: "ASARTASH MD",

  BOT_NAME: "ASARTASH MD",
  botName: "ASARTASH MD",
  botname: "ASARTASH MD",

  creatorName: "ASARTASH MD",
  author: "ASARTASH MD",
  footer: "ASARTASH MD",

  version: "V1",
  location: "Pakistan",

  // ========================================
  // BOT IMAGES
  // ========================================

  logo: "https://i.postimg.cc/5NsDzwVZ/IMG-20261229-WA0563.jpg",

  banner: "https://i.postimg.cc/5NsDzwVZ/IMG-20261229-WA0563.jpg",

  menuImages: [
    "https://i.postimg.cc/5NsDzwVZ/IMG-20261229-WA0563.jpg"
  ],

  thumbnail: "https://i.postimg.cc/5NsDzwVZ/IMG-20261229-WA0563.jpg",

  // ========================================
  // WHATSAPP CHANNEL
  // ========================================

  channelJid: "",
  channelName: "ASARTASH MD",

  link: "https://whatsapp.com/channel/0029Vb9eGZxKbYMPqa3Hws1R",

  wagc: "https://whatsapp.com/channel/0029Vb9eGZxKbYMPqa3Hws1R",

  // ========================================
  // DATABASE SETTINGS
  // ========================================

  database: false,
  mongoUri: "",

  // ========================================
  // COMMAND PREFIX SETTINGS
  // ========================================

  prefa: ['.', '!', '#', '/', '@'],
  xprefix: '.',

  // ========================================
  // BOT MODE
  // ========================================

  status: false,

  // ========================================
  // GROUP SECURITY SETTINGS
  // ========================================

  antilink: "off",

  // ========================================
  // AUTOMATIC FEATURES
  // ========================================

  autoRecording: false,
  autoTyping: false,
  autorecordtype: false,
  autoread: false,
  autobio: true,
  autoswview: false,

  // ========================================
  // STICKER SETTINGS
  // ========================================

  packname: "ASARTASH MD",
  themeemoji: "🚩",

  // ========================================
  // BOT MESSAGES
  // ========================================

  mess: {
    wait: "⏳ ASARTASH MD is processing your request...",

    success: "✔️ Successfully completed — ASARTASH MD",

    on: "✔️ FEATURE ACTIVATED",

    off: "❌ FEATURE DEACTIVATED",

    query: {
      text: "Please provide some text.",
      link: "Please provide a link."
    },

    error: {
      fitur: "Sorry, an error occurred while using this feature. Please try again or contact the owner."
    },

    only: {
      group: "Sorry, this feature can only be used in groups.",

      private: "Sorry, this feature can only be used in private chats.",

      owner: "Sorry, this command is only available to the bot owner.",

      premium: "👑 This is a premium command. Please contact the owner.",

      admin: "Sorry, this command is only available to group administrators.",

      badmin: "Please make the bot a group administrator first."
    }
  }
};

// ==========================================
// GLOBAL COMPATIBILITY
// ==========================================

Object.assign(global, config);

// Keep global.config available for command files.
global.config = config;

// Export configuration for require().
module.exports = config;

// ==========================================
// AUTO RELOAD CONFIGURATION
// ==========================================

const file = require.resolve(__filename);

fs.watchFile(file, () => {
  fs.unwatchFile(file);

  console.log(
    '\x1b[0;32m' +
    __filename +
    ' \x1b[1;32mupdated!\x1b[0m'
  );

  delete require.cache[file];
  require(file);
});
