import { ActivityType } from 'discord.js';

const frases = [
  'desenvolvido por rick777',
  '50 piranhas não valem uma de fé, mas imagina eu com 50 piranhas'
];

let fraseAtual = 0;

export function iniciarStatusRotativo(client) {
  // Definir status inicial
  atualizarStatus(client);

  // Mudar status a cada 10 segundos
  setInterval(() => {
    atualizarStatus(client);
  }, 10000);
}

function atualizarStatus(client) {
  const frase = frases[fraseAtual];

  client.user.setActivity(frase, {
    type: ActivityType.Custom,
    state: frase
  });

  console.log(`📊 Status alterado: ${frase}`);

  // Próxima frase
  fraseAtual = (fraseAtual + 1) % frases.length;
}
