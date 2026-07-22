import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { temPermissao, negarPermissao } from '../utils/permissoes.js';

export default {
  data: new SlashCommandBuilder()
    .setName('nome')
    .setDescription('Muda o nome do bot')
    .addStringOption(option =>
      option
        .setName('novo_nome')
        .setDescription('Novo nome para o bot (máximo 32 caracteres)')
        .setRequired(true)
        .setMaxLength(32)
        .setMinLength(1)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
  
  async execute(interaction) {
    // Verificar permissões
    if (!temPermissao(interaction)) {
      return negarPermissao(interaction);
    }
    
    const novoNome = interaction.options.getString('novo_nome');

    try {
      // Atualizar nome do bot
      await interaction.client.user.setUsername(novoNome);

      interaction.reply({
        content: `✅ Nome do bot alterado com sucesso para **${novoNome}**`,
        ephemeral: true
      });

    } catch (error) {
      console.error('Erro ao mudar nome:', error);
      
      let mensagemErro = '❌ Erro ao mudar o nome do bot!';
      
      if (error.code === 'RATE_LIMITED') {
        mensagemErro = '⏰ Você está mudando o nome muito frequentemente. Aguarde alguns minutos.';
      } else if (error.code === 'INVALID_FORM_BODY') {
        mensagemErro = '❌ Nome inválido. Use apenas letras, números e underscores.';
      }

      interaction.reply({
        content: mensagemErro,
        ephemeral: true
      });
    }
  }
};
