import { Client, Collection, GatewayIntentBits, REST, Routes } from 'discord.js';
import { config } from './config.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readdirSync } from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Criar cliente Discord
const client = new Client({
  intents: config.intents.map(intent => GatewayIntentBits[intent])
});

// Coleções para armazenar comandos e handlers
client.commands = new Collection();
client.voiceConnections = new Collection();

// Carregar comandos
async function loadCommands() {
  const commandsPath = join(__dirname, 'commands');
  
  try {
    const commandFiles = readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    
    for (const file of commandFiles) {
      const filePath = join(commandsPath, file);
      const command = await import(`file://${filePath}`);
      const commandData = command.default || command;
      
      if (commandData.data && commandData.execute) {
        client.commands.set(commandData.data.name, commandData);
        console.log(`✓ Comando carregado: ${commandData.data.name}`);
      }
    }
  } catch (error) {
    console.error('Erro ao carregar comandos:', error);
  }
}

// Carregar eventos
async function loadEvents() {
  const eventsPath = join(__dirname, 'events');
  
  try {
    const eventFiles = readdirSync(eventsPath).filter(file => file.endsWith('.js'));
    
    for (const file of eventFiles) {
      const filePath = join(eventsPath, file);
      const event = await import(`file://${filePath}`);
      const eventData = event.default || event;
      
      if (eventData.name && eventData.execute) {
        if (eventData.once) {
          client.once(eventData.name, (...args) => eventData.execute(...args, client));
        } else {
          client.on(eventData.name, (...args) => eventData.execute(...args, client));
        }
        console.log(`✓ Evento carregado: ${eventData.name}`);
      }
    }
  } catch (error) {
    console.error('Erro ao carregar eventos:', error);
  }
}

// Registrar slash commands
async function registerSlashCommands() {
  const rest = new REST({ version: '10' }).setToken(config.token);
  
  const commands = Array.from(client.commands.values()).map(cmd => cmd.data);
  
  try {
    console.log('\n📤 Registrando slash commands...');
    
    if (config.guildId) {
      // Registrar apenas no servidor especificado (mais rápido para desenvolvimento)
      await rest.put(
        Routes.applicationGuildCommands(client.user.id, config.guildId),
        { body: commands }
      );
      console.log('✓ Comandos registrados no servidor de desenvolvimento');
    } else {
      // Registrar globalmente (pode levar até 1 hora)
      await rest.put(
        Routes.applicationCommands(client.user.id),
        { body: commands }
      );
      console.log('✓ Comandos registrados globalmente');
    }
  } catch (error) {
    console.error('Erro ao registrar comandos:', error);
  }
}

// Inicializar bot
async function init() {
  try {
    console.log('🤖 Iniciando bot Discord...\n');
    
    await loadCommands();
    console.log(`\n✓ ${client.commands.size} comando(s) carregado(s)`);
    
    await loadEvents();
    
    await client.login(config.token);
    
    // Registrar slash commands após login
    client.once('ready', async () => {
      console.log(`\n✅ Bot conectado como ${client.user.username}#${client.user.discriminator}`);
      console.log(`ID: ${client.user.id}\n`);
      
      await registerSlashCommands();
    });
    
  } catch (error) {
    console.error('❌ Erro ao inicializar bot:', error);
    process.exit(1);
  }
}

init();
