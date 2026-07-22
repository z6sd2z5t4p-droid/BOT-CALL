# Discord Voice Bot

Um bot do Discord moderno e funcional para gerenciar áudio e calls em canais de voz.

## 🚀 Características

- Conectar e desconectar de canais de voz
- Reproduzir áudio em canais de voz
- Gerenciar fila de reprodução
- Comandos interativos via slash commands
- Sistema extensível de eventos
- Suporte a múltiplos servidores

## 📋 Pré-requisitos

- Node.js 16.9.0 ou superior
- npm ou yarn
- FFmpeg instalado no sistema
- Um bot criado no [Discord Developer Portal](https://discord.com/developers/applications)

## 🔧 Instalação

1. **Clone o repositório ou crie o projeto**
```bash
cd "bot call discord"
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env
```
Edite o arquivo `.env` e adicione seu token do bot.

4. **Configure o bot no Discord Developer Portal**
   - Vá para [Discord Developer Portal](https://discord.com/developers/applications)
   - Clique em "New Application"
   - Vá para a aba "Bot" e clique em "Add Bot"
   - Copie o token e adicione ao arquivo `.env`
   - Ative as "Privileged Gateway Intents" (Message Content Intent, Server Members Intent)
   - Na aba "OAuth2" → "URL Generator", selecione:
     - Scopes: `bot`, `applications.commands`
     - Permissions: `Send Messages`, `Connect`, `Speak`, `Use Voice Activity`, `Manage Roles`
   - Use a URL gerada para adicionar o bot ao seu servidor

## 🎮 Uso

**Desenvolvimento (com auto-reload)**
```bash
npm run dev
```

**Produção**
```bash
npm start
```

## 📁 Estrutura de Pastas

```
.
├── src/
│   ├── index.js                 # Arquivo principal do bot
│   ├── config.js                # Configurações do bot
│   ├── commands/                # Comandos do bot
│   ├── events/                  # Listeners de eventos
│   ├── voice/                   # Handlers de áudio/voz
│   └── utils/                   # Funções utilitárias
├── .env.example                 # Exemplo de variáveis de ambiente
├── .gitignore
├── package.json
└── README.md
```

## 📝 Criando um Comando

Exemplo em `src/commands/join.js`:

```javascript
export default {
  data: {
    name: 'join',
    description: 'Conecta o bot ao seu canal de voz'
  },
  async execute(interaction) {
    // Seu código aqui
  }
};
```

## 🔗 Recursos Úteis

- [Discord.js Documentation](https://discord.js.org/)
- [Discord API Documentation](https://discord.com/developers/docs)
- [Discord.js Voice Documentation](https://github.com/discordjs/voice)

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório.

## 📄 Licença

MIT
