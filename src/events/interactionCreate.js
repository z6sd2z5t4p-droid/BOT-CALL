export default {
  name: 'interactionCreate',
  async execute(interaction, client) {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) {
      return interaction.reply({ 
        content: '❌ Comando não encontrado!', 
        ephemeral: true 
      });
    }

    try {
      await command.execute(interaction, client);
    } catch (error) {
      console.error('Erro ao executar comando:', error);
      return interaction.reply({ 
        content: '❌ Houve um erro ao executar o comando!', 
        ephemeral: true 
      });
    }
  }
};
