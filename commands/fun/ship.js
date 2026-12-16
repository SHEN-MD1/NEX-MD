module.exports = {
  name: "ship",
  run: async (sock, m, args) => {
    const percent = Math.floor(Math.random() * 100) + 1
    await sock.sendMessage(m.key.remoteJid, { text: `❤️ LOVE METER ❤️\n\n${args[0] || "You"} + ${args[1] || "Crush"} = ${percent}%\n\n${percent > 80 ? "Perfect Match! 💍" : percent > 50 ? "Try Karanna! 😍" : "Yaluwo wage inna 😅"}` }, { quoted: m })
  }
}