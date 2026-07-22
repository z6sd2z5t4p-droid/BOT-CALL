import { SlashCommandBuilder } from 'discord.js';
import { getVoiceConnection } from '@discordjs/voice';
import { temPermissao, negarPermissao } from '../utils/permissoes.js';

export default {
  data: new SlashCommandBuilder()
    .setName('sair')
    .setDescription('Desconecta o bot do canal de voz'),
  
  async execute(interaction) {
    // Verificar permissões
    if (!temPermissao(interaction)) {
      return negarPermissao(interaction);
    }
    
    const connection = getVoiceConnection(interaction.guild.id);

    if (!connection) {
      return interaction.reply({
        content: '❌ O bot não está conectado a nenhum canal de voz!',
        ephemeral: true
      });
    }

    try {
      connection.destroy();
      interaction.client.voiceConnections.delete(interaction.guild.id);

      interaction.reply({
        content: '✅ Desconectado do canal de voz',
        ephemeral: true
      });

    } catch (error) {
      console.error('Erro ao desconectar:', error);
      interaction.reply({
        content: '❌ Erro ao desconectar do canal de voz!',
        ephemeral: true
      });
    }
  }
};
