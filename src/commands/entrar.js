import { SlashCommandBuilder } from 'discord.js';
import { joinVoiceChannel, getVoiceConnection } from '@discordjs/voice';
import { temPermissao, negarPermissao } from '../utils/permissoes.js';

export default {
  data: new SlashCommandBuilder()
    .setName('entrar')
    .setDescription('Conecta o bot ao seu canal de voz'),
  
  async execute(interaction) {
    // Verificar permissões
    if (!temPermissao(interaction)) {
      return negarPermissao(interaction);
    }
    
    const member = interaction.guild.members.cache.get(interaction.user.id);
    
    if (!member.voice.channel) {
      return interaction.reply({
        content: '❌ Você precisa estar em um canal de voz!',
        ephemeral: true
      });
    }

    try {
      const connection = joinVoiceChannel({
        channelId: member.voice.channel.id,
        guildId: interaction.guild.id,
        adapterCreator: interaction.guild.voiceAdapterCreator
      });

      interaction.reply({
        content: `✅ Conectado ao canal de voz: **${member.voice.channel.name}**`,
        ephemeral: true
      });

      // Armazenar conexão
      interaction.client.voiceConnections.set(interaction.guild.id, connection);

    } catch (error) {
      console.error('Erro ao conectar ao canal de voz:', error);
      interaction.reply({
        content: '❌ Erro ao conectar ao canal de voz!',
        ephemeral: true
      });
    }
  }
};
