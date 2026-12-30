// ᴀsᴀʀᴛᴀsʜ-ᴍᴅ — setting/config.js
// Ye file tumhari apni hai — naam, number, channel yahan se badlo.
// Database band hai: bot local files se chalta hai, koi MongoDB nahi chahiye.
const fs = require('fs')

global.owner = "923701450583" // owner ka number, country code ke saath
global.OWNER_NAME = "ᴀsᴀʀᴛᴀsʜ-ᴍᴅ"
global.BOT_NAME = "ᴀsᴀʀᴛᴀsʜ-ᴍᴅ"
global.botName = "ᴀsᴀʀᴛᴀsʜ-ᴍᴅ"
global.botname = "ᴀsᴀʀᴛᴀsʜ-ᴍᴅ"
global.creatorName = "ᴀsᴀʀᴛᴀsʜ-ᴍᴅ"
global.author = "ᴀsᴀʀᴛᴀsʜ-ᴍᴅ"
global.footer = "ᴀsᴀʀᴛᴀsʜ-ᴍᴅ"
global.version = "V1"
global.location = "Pakistan"

global.logo = "https://i.postimg.cc/5NsDzwVZ/IMG-20261229-WA0563.jpg"
global.banner = "https://i.postimg.cc/5NsDzwVZ/IMG-20261229-WA0563.jpg"
global.menuImages = ["https://i.postimg.cc/5NsDzwVZ/IMG-20261229-WA0563.jpg"]
global.channelJid = ""
global.channelName = "ᴀsᴀʀᴛᴀsʜ-ᴍᴅ"

// Database OFF — bina database ke chalega, sessions/settings local disk par.
global.database = false
global.mongoUri = ""

global.prefa = ['.', '!', '#', '/', '@']
global.xprefix = '.'
global.status = false // false = self mode, true = public mode

global.link = "https://whatsapp.com/channel/0029Vb9eGZxKbYMPqa3Hws1R"
global.wagc = "https://whatsapp.com/channel/0029Vb9eGZxKbYMPqa3Hws1R"
global.thumbnail = "https://i.postimg.cc/5NsDzwVZ/IMG-20261229-WA0563.jpg"
global.packname = "🚩"
global.themeemoji = "🚩"

global.autoRecording = false
global.autoTyping = false
global.autorecordtype = false
global.autoread = false
global.autobio = true
global.autoswview = false

global.mess = {
  wait: "⏳ ᴀsᴀʀᴛᴀsʜ-ᴍᴅ soch raha hai...",
  success: "✔️ Done — ᴀsᴀʀᴛᴀsʜ-ᴍᴅ",
  on: "✔️ ᴀsᴀʀᴛᴀsʜ-ᴍᴅ ACTIVE",
  off: "❌ OFF",
  query: { text: "Text kahan hai?", link: "Link kahan hai?" },
  error: { fitur: "Sorry, is feature me error aaya. Dobara try karo ya owner se rabta karo." },
  only: {
    group: "Sorry, ye feature sirf group me chalti hai.",
    private: "Sorry, ye feature sirf private chat me chalti hai.",
    owner: "Aap owner nahi hain, is liye ye command use nahi kar sakte. Ye command sirf ᴀsᴀʀᴛᴀsʜ-ᴍᴅ ke owner ke liye hai.",
    premium: "👑 Ye premium command hai — premium lene ke liye owner se rabta karein.",
    admin: "Sorry, ye feature sirf group admins ke liye hai.",
    badmin: "Pehle bot ko group admin banao.",
  }
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
