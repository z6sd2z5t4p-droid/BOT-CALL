export const config = {
  token: process.env.DISCORD_TOKEN,
  guildId: process.env.GUILD_ID,
  prefix: process.env.PREFIX || '/',
  
  // ID do usuário autorizado (além de admins)
  usuarioAutorizado: process.env.USUARIO_AUTORIZADO || '',
  
  // Configurações de cliente
  intents: [
    'Guilds',
    'GuildMembers',
    'GuildMessages',
    'DirectMessages',
    'MessageContent',
    'GuildVoiceStates',
    'DirectMessageReactions',
    'GuildMessageReactions'
  ]
};

export default config;
