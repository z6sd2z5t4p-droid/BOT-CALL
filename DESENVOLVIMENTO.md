# Guia de Desenvolvimento

## 🎯 Adicionando Novos Comandos

Para criar um novo comando, crie um arquivo em `src/commands/`:

```javascript
import { SlashCommandBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('seu_comando')
    .setDescription('Descrição do seu comando'),
  
  async execute(interaction) {
    await interaction.reply('Resposta aqui');
  }
};
```

## 🎧 Trabalhando com Voz

### Conectar ao canal de voz
```javascript
import { joinVoiceChannel } from '@discordjs/voice';

const connection = joinVoiceChannel({
  channelId: channelId,
  guildId: guildId,
  adapterCreator: guild.voiceAdapterCreator
});
```

### Reproduzir áudio
```javascript
import { playAudio } from '../voice/audioPlayer.js';

playAudio(connection, '/caminho/para/audio.mp3');
```

## 📝 Adicionando Novos Eventos

Crie um arquivo em `src/events/`:

```javascript
export default {
  name: 'nome_do_evento',
  once: false, // true para eventos que executam uma única vez
  async execute(args, client) {
    // Seu código aqui
  }
};
```

## 🔧 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```
DISCORD_TOKEN=seu_token_aqui
GUILD_ID=seu_guild_id_aqui (opcional)
PREFIX=/
```

## 🚀 Estrutura de Pastas Recomendada

```
src/
├── commands/          # Slash commands
├── events/            # Event listeners
├── voice/             # Funções relacionadas a voz
├── utils/             # Funções utilitárias
├── config.js          # Configuração global
└── index.js           # Arquivo principal
```

## 💡 Dicas

1. **Sempre verifique se o usuário está em um canal de voz** antes de operações relacionadas a voz
2. **Use try-catch** em operações async
3. **Responda sempre ao interaction** (mesmo que com um erro)
4. **Use `ephemeral: true`** para mensagens privadas
5. **Trate erros de permissão** adequadamente

## 🔗 Recursos Úteis

- [Discord.js Docs](https://discord.js.org/)
- [Voice Module Docs](https://discord.js.org/docs/packages/voice)
- [Discord API Reference](https://discord.com/developers/docs)
