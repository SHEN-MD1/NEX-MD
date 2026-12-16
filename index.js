const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys')
const pino = require('pino')
const fs = require('fs')
const config = require('./config')

async function startNEX() {
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const sock = makeWASocket({
    logger: pino({ level: 'silent' }),
    printQRInTerminal: true,
    auth: state,
    browser: ["NEX BOT", "Chrome", "1.0"]
  })
  sock.ev.on('creds.update', saveCreds)

  const commands = new Map()
  const folders = fs.readdirSync('./commands')
  for (const folder of folders) {
    const files = fs.readdirSync(`./commands/${folder}`)
    for (const file of files) {
      const cmd = require(`./commands/${folder}/${file}`)
      commands.set(cmd.name, cmd)
    }
  }
  console.log(`NEX LOADED ${commands.size} COMMANDS`)

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0]
    if (!m.message || m.key.fromMe) return
    const text = m.message.conversation || m.message.extendedTextMessage?.text || ""
    if (!text.startsWith(config.prefix)) return
    const args = text.slice(1).trim().split(/ +/)
    const cmdName = args.shift().toLowerCase()
    const cmd = commands.get(cmdName)
    if (cmd) {
      try { await cmd.run(sock, m, args, config) } catch(e){ console.log(e) }
    }
  })

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect } = update
    if (connection === 'close') {
      if (lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut) startNEX()
    } else if (connection === 'open') {
      console.log('NEX BOT ONLINE 🔥')
    }
  })

  if (!sock.authState.creds.registered) {
    const code = await sock.requestPairingCode("94782767837")
    console.log("PAIR CODE:", code)
  }
}
startNEX()