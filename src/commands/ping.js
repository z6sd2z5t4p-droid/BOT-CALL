import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Retorna a latência do bot'),
  
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('🏓 Pong!')
      .addFields(
        { 
          name: 'Latência do Bot', 
          value: `${interaction.client.ws.ping}ms`, 
          inline: true 
        },
        { 
          name: 'Status', 
          value: '✅ Online', 
          inline: true 
        }
      )
      .setTimestamp();

    interaction.reply({ embeds: [embed] });
  }
};
