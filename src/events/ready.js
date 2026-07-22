import { iniciarStatusRotativo } from '../utils/statusRotativo.js';

export default {
  name: 'ready',
  once: true,
  execute(client) {
    console.log(`⚡ ${client.user.tag} está online!`);
    
    // Iniciar status rotativo
    iniciarStatusRotativo(client);
  }
};
