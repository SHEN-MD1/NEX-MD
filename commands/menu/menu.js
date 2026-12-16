module.exports = {
  name: "menu",
  run: async (sock, m) => {
    const txt = `*🤖 NEX BOT - 800+ COMMANDS*\n\n*OWNER:* +94782767837\n*PREFIX:* .\n\n*📥 DOWNLOAD*\n.menu\n.song\n.video\n.tiktok\n\n*🎮 FUN*\n.ship\n.marry\n.jail\n.roast\n\n*🇱🇰 LANKA*\n.news\n.weather\n.cricket\n.dollar\n\n*🛠️ TOOLS*\n.sticker\n.qr\n.pdf\n\nType *.help* for full list`
    await sock.sendMessage(m.key.remoteJid, { text: txt }, { quoted: m })
  }
}