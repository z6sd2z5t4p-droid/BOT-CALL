import { config } from '../config.js';

export function temPermissao(interaction) {
  const membro = interaction.member;
  
  // Verificar se é administrador
  if (membro.permissions.has('Administrator')) {
    return true;
  }
  
  // Verificar se é o usuário autorizado
  if (config.usuarioAutorizado && interaction.user.id === config.usuarioAutorizado) {
    return true;
  }
  
  // Verificar se é o dono da aplicação
  if (interaction.user.id === interaction.client.application.owner.id) {
    return true;
  }
  
  return false;
}

export function negarPermissao(interaction) {
  return interaction.reply({
    content: '❌ Você não tem permissão para usar este comando!\n(Apenas administradores e usuários autorizados podem usar)',
    ephemeral: true
  });
}
