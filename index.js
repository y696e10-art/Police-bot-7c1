const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
  console.log(`تم تشغيل البوت${client.user.tag}`);
});

client.login('_MTUyNzUwNzkwNTI4NzQyMjAxMg.GO60CM.hw2_cCumGHbgyYR1P4mhv0qUzc9ZR3elBtPgkE');
