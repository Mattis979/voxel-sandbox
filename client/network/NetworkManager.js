/**
 * Network communication (WebSocket)
 */

import { PACKET_TYPES, createPacket } from '../../shared/network/packets.js';

export class NetworkManager {
  constructor(gameClient) {
    this.gameClient = gameClient;
    this.ws = null;
    this.connected = false;
  }

  async connect() {
    return new Promise((resolve, reject) => {
      const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
      const host = window.location.hostname;
      const port = 8080;
      const url = `${protocol}://${host}:${port}`;

      this.ws = new WebSocket(url);

      this.ws.onopen = () => {
        console.log('Connected to server');
        this.connected = true;
        this.sendJoin();
        resolve();
      };

      this.ws.onmessage = (event) => this.handleMessage(event.data);
      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        reject(error);
      };

      this.ws.onclose = () => {
        console.log('Disconnected from server');
        this.connected = false;
      };
    });
  }

  handleMessage(data) {
    try {
      const packet = JSON.parse(data);
      const { type, data: payload } = packet;

      switch (type) {
        case PACKET_TYPES.SERVER_JOIN_SUCCESS:
          console.log('Server join success:', payload);
          break;
        case PACKET_TYPES.CHAT_BROADCAST:
          this.gameClient.uiManager.addChatMessage(payload.playerName, payload.message);
          break;
        case PACKET_TYPES.PLAYER_JOINED:
          console.log('Player joined:', payload.playerName);
          break;
        case PACKET_TYPES.PLAYER_LEFT:
          console.log('Player left:', payload.playerName);
          break;
        default:
          console.log('Unknown packet type:', type);
      }
    } catch (error) {
      console.error('Failed to parse packet:', error);
    }
  }

  sendJoin() {
    this.send(PACKET_TYPES.CLIENT_JOIN, {
      playerName: 'Player',
      position: { x: 0, y: 64, z: 0 },
    });
  }

  sendPlayerMove(position, rotation) {
    this.send(PACKET_TYPES.PLAYER_MOVE, {
      position: { x: position.x, y: position.y, z: position.z },
      rotation,
    });
  }

  sendBlockPlace(position, blockType) {
    this.send(PACKET_TYPES.BLOCK_PLACE, {
      position: { x: position.x, y: position.y, z: position.z },
      blockType,
    });
  }

  sendBlockBreak(position) {
    this.send(PACKET_TYPES.BLOCK_BREAK, {
      position: { x: position.x, y: position.y, z: position.z },
    });
  }

  sendChatMessage(message) {
    this.send(PACKET_TYPES.CHAT_MESSAGE, { text: message });
  }

  send(type, data = {}) {
    if (!this.connected || !this.ws) {
      console.warn('Not connected to server');
      return;
    }
    const packet = createPacket(type, data);
    this.ws.send(JSON.stringify(packet));
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
    }
  }
}
