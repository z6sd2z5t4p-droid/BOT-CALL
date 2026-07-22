import { createAudioPlayer, createAudioResource, AudioPlayerStatus } from '@discordjs/voice';
import { createReadStream } from 'fs';
import { join } from 'path';

export function createMusicPlayer() {
  const player = createAudioPlayer();

  player.on(AudioPlayerStatus.Idle, () => {
    console.log('🎵 Áudio finalizado');
  });

  player.on('error', error => {
    console.error('❌ Erro no player de áudio:', error);
  });

  return player;
}

export function playAudio(connection, audioPath) {
  const player = createMusicPlayer();

  try {
    const resource = createAudioResource(
      createReadStream(audioPath, { bitrate: 'auto' }),
      { inputType: 'unknown' }
    );

    player.play(resource);
    connection.subscribe(player);

    return player;
  } catch (error) {
    console.error('❌ Erro ao reproduzir áudio:', error);
    return null;
  }
}

export function stopAudio(player) {
  if (player) {
    player.stop();
  }
}
