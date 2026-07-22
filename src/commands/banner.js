import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { temPermissao, negarPermissao } from '../utils/permissoes.js';

export default {
  data: new SlashCommandBuilder()
    .setName('banner')
    .setDescription('Muda o banner do bot')
    .addAttachmentOption(option =>
      option
        .setName('imagem')
        .setDescription('Imagem para o novo banner (PNG, JPG ou GIF - recomendado 1920x540px)')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  
  async execute(interaction) {
    // Verificar permissões
    if (!temPermissao(interaction)) {
      return negarPermissao(interaction);
    }
    
    const attachment = interaction.options.getAttachment('imagem');

    // Validar tipo de arquivo
    const tiposValidos = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
    
    if (!tiposValidos.includes(attachment.contentType)) {
      return interaction.reply({
        content: '❌ A imagem deve ser PNG, JPG, GIF ou WEBP!',
        ephemeral: true
      });
    }

    // Validar tamanho (Discord limita a 8MB)
    if (attachment.size > 8 * 1024 * 1024) {
      return interaction.reply({
        content: '❌ A imagem deve ter no máximo 8MB!',
        ephemeral: true
      });
    }

    try {
      // Buscar o buffer da imagem
      const response = await fetch(attachment.url);
      const buffer = await response.buffer();

      // Atualizar banner do bot
      await interaction.client.user.setBanner(buffer);

      const embed = {
        color: 0x00ff00,
        title: '✅ Banner alterado com sucesso!',
        description: 'O novo banner foi aplicado ao perfil do bot.',
        image: {
          url: attachment.url
        },
        footer: {
          text: 'Tamanho recomendado: 1920x540px'
        },
        timestamp: new Date()
      };

      interaction.reply({
        embeds: [embed],
        ephemeral: true
      });

    } catch (error) {
      console.error('Erro ao mudar banner:', error);
      
      let mensagemErro = '❌ Erro ao mudar o banner do bot!';
      
      if (error.code === 'RATE_LIMITED') {
        mensagemErro = '⏰ Você está mudando o banner muito frequentemente. Aguarde alguns minutos.';
      } else if (error.message.includes('Invalid Form Body')) {
        mensagemErro = '❌ Formato de imagem inválido. Tente novamente com outra imagem.';
      }

      interaction.reply({
        content: mensagemErro,
        ephemeral: true
      });
    }
  }
};
