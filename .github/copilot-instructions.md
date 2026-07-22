# Discord Voice Bot - Instruções de Desenvolvimento

Estrutura completa para um bot do Discord com funcionalidades de call/voz.

## ✅ Checklist de Configuração

- [ ] Clonar/criar o repositório
- [ ] Instalar dependências com `npm install`
- [ ] Criar arquivo `.env` com token do bot
- [ ] Registrar bot no Discord Developer Portal
- [ ] Configurar intents e permissões
- [ ] Executar o bot com `npm start` ou `npm run dev`

## 🎯 Próximos Passos

1. **Obter Token do Bot**
   - Ir para https://discord.com/developers/applications
   - Criar nova aplicação
   - Ir para aba "Bot" e copiar token

2. **Configurar Permissões**
   - Intents necessárias: Message Content Intent, Server Members Intent
   - Permissões: Send Messages, Connect, Speak, Use Voice Activity

3. **Adicionar Bot ao Servidor**
   - OAuth2 → URL Generator
   - Selecionar scopes: `bot`, `applications.commands`
   - Copiar URL e abrir no navegador

## 📝 Arquivo `.env`

```
DISCORD_TOKEN=seu_token_aqui
GUILD_ID=seu_guild_id_aqui
PREFIX=/
```

## 🚀 Comandos Disponíveis

- `/entrar` - Conecta o bot ao seu canal de voz
- `/sair` - Desconecta o bot do canal de voz
- `/ping` - Mostra latência do bot

## 🔗 Referências

- [Discord.js Documentation](https://discord.js.org/)
- [Discord API Docs](https://discord.com/developers/docs)
- [Voice Module Guide](https://github.com/discordjs/voice)

## 📝 Notas de Desenvolvimento

Veja `DESENVOLVIMENTO.md` para mais detalhes sobre como adicionar comandos e recursos.
