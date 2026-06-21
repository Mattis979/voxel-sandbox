/**
 * Network packet definitions
 */

export const PACKET_TYPES = {
  // Authentication
  CLIENT_JOIN: 'CLIENT_JOIN',
  SERVER_JOIN_SUCCESS: 'SERVER_JOIN_SUCCESS',
  SERVER_JOIN_FAILED: 'SERVER_JOIN_FAILED',

  // Player updates
  PLAYER_MOVE: 'PLAYER_MOVE',
  PLAYER_UPDATE: 'PLAYER_UPDATE',
  PLAYER_JOINED: 'PLAYER_JOINED',
  PLAYER_LEFT: 'PLAYER_LEFT',
  PLAYERS_LIST: 'PLAYERS_LIST',

  // World updates
  CHUNK_LOAD: 'CHUNK_LOAD',
  BLOCK_PLACE: 'BLOCK_PLACE',
  BLOCK_BREAK: 'BLOCK_BREAK',
  BLOCK_UPDATE: 'BLOCK_UPDATE',

  // Chat
  CHAT_MESSAGE: 'CHAT_MESSAGE',
  CHAT_BROADCAST: 'CHAT_BROADCAST',

  // Commands
  COMMAND_EXECUTE: 'COMMAND_EXECUTE',
  COMMAND_RESPONSE: 'COMMAND_RESPONSE',

  // Inventory
  INVENTORY_UPDATE: 'INVENTORY_UPDATE',
  SELECT_SLOT: 'SELECT_SLOT',

  // Ping/Pong
  PING: 'PING',
  PONG: 'PONG',
};

/**
 * Create a network packet
 */
export function createPacket(type, data = {}) {
  return {
    type,
    data,
    timestamp: Date.now(),
  };
}

/**
 * Parse a network packet
 */
export function parsePacket(message) {
  try {
    return JSON.parse(message);
  } catch (e) {
    console.error('Invalid packet:', e);
    return null;
  }
}
