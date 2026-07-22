import { getVoiceConnection } from '@discordjs/voice';

export function getConnectionStats(guildId) {
  const connection = getVoiceConnection(guildId);

  if (!connection) {
    return null;
  }

  return {
    guildId: guildId,
    state: connection.state.status,
    channel: connection.joinConfig.channelId
  };
}

export function disconnectFromVoice(guildId) {
  const connection = getVoiceConnection(guildId);

  if (connection) {
    connection.destroy();
    return true;
  }

  return false;
}

export function isConnected(guildId) {
  const connection = getVoiceConnection(guildId);
  return connection !== undefined;
}
