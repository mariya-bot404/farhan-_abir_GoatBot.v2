
module.exports = {
  config: {
    name: "introo",
    aliases: ["it"],
    version: "1.0",
    author: "Farhan Abir",
    countDown: 5,
    role: 0,
    shortDescription: {
      en: "Bot introduction"
    },
    longDescription: {
      en: "Shows bot introduction"
    },
    category: "info",
    guide: {
      en: "{pn}"
    }
  },

  onStart: async function ({ message }) {
    const intro = `
🕊️✰→ ʜɪɴᴀᴛᴀ ʙɓ'ᴢ ←✰💋
『 𝐁𝐎𝐓 𝐈𝐍𝐓𝐑𝐎𝐃𝐔𝐂𝐓𝐈𝐎𝐍 』

👋 𝐇𝐞𝐥𝐥𝐨 𝐄𝐯𝐞𝐫𝐲𝐨𝐧𝐞! 💗

✨ 𝐖𝐞𝐥𝐜𝐨𝐦𝐞 𝐓𝐨 𝐌𝐲 𝐌𝐞𝐬𝐬𝐞𝐧𝐠𝐞𝐫 𝐁𝐨𝐭!

🕊️ Bot Name: ʜɪɴᴀᴛᴀ ʙɓ'ᴢ

👑 Developer: ⏤͟͞Αβιя βɓ'ζ 🌚🥂

⚡ 𝐕𝐞𝐫𝐬𝐢𝐨𝐧 : 𝟐.𝟎

💚 𝐒𝐭𝐚𝐭𝐮𝐬 : 𝐎𝐧𝐥𝐢𝐧𝐞

━━━━━━━━━━━━━━━

🌸 𝐓𝐡𝐚𝐧𝐤𝐬 𝐅𝐨𝐫 𝐔𝐬𝐢𝐧𝐠 𝐌𝐲 𝐁𝐨𝐭!

『 𝐏𝐎𝐖𝐄𝐑𝐄𝐃 𝐁𝐘 𝐅𝐀𝐑𝐇𝐀𝐍 𝐀𝐁𝐈𝐑 』
    `;

    return message.reply(intro);
  }
};
