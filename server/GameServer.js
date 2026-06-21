/**
 * Main game server
 */

import WebSocket from 'ws';
import { createServer } from 'https';
import { readFileSync } from 'fs';
import { WorldManager } from './world/WorldManager.js';
import { PlayerManager } from './multiplayer/PlayerManager.js';
import { ChatManager } from './chat/ChatManager.js';
import { CommandProcessor } from './commands/CommandProcessor.js';
import { PACKET_TYPES, createPacket } from '../shared/network/packets.js';
import { SERVER_PORT } from '../shared/constants.js';

export class GameServer {
  constructor() {
    this.worldManager = new WorldManager();
    this.playerManager = new PlayerManager();
    this.chatManager = new ChatManager();
    this.commandProcessor = new CommandProcessor();
    this.wss = null;
  }

  async start() {
    try {
      // Create HTTPS server
      const options = {
        key: readFileSync('./server.key').catch(() => null),
        cert: readFileSync('./server.cert').catch(() => null),
      };

      const httpServer = createServer((req, res) => {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Voxel Sandbox Server');
      });

      // Create WebSocket server
      this.wss = new WebSocket.Server({ server: httpServer });

      this.wss.on('connection', (ws) => this.onClientConnect(ws));

      httpServer.listen(SERVER_PORT, '0.0.0.0', () => {
        console.log(`🎮 Server running on ws://0.0.0.0:${SERVER_PORT}`);
      });
    } catch (error) {
      console.error('Failed to start server:', error);
      process.exit(1);
    }
  }

  onClientConnect(ws) {
    console.log(`📍 Client connected. Total: ${this.wss.clients.size}`);

    ws.on('message', (data) => this.handleMessage(ws, data));
    ws.on('close', () => this.onClientDisconnect(ws));
    ws.on('error', (error) => console.error('WebSocket error:', error));
  }

  handleMessage(ws, data) {
    try {
      const packet = JSON.parse(data);
      const { type, data: payload } = packet;

      switch (type) {
        case PACKET_TYPES.CLIENT_JOIN:
          this.playerManager.onPlayerJoin(ws, payload);
          this.broadcast(PACKET_TYPES.PLAYER_JOINED, {
            playerId: ws.playerId,
            playerName: payload.playerName,
            position: payload.position,
          });
          break;

        case PACKET_TYPES.PLAYER_MOVE:
          this.playerManager.updatePlayerPosition(ws.playerId, payload.position, payload.rotation);
          break;

        case PACKET_TYPES.CHAT_MESSAGE:
          this.chatManager.onMessage(ws.playerId, payload.text);
          const player = this.playerManager.getPlayer(ws.playerId);
          this.broadcast(PACKET_TYPES.CHAT_BROADCAST, {
            playerId: ws.playerId,
            playerName: player ? player.name : 'Unknown',
            message: payload.text,
          });
          break;

        case PACKET_TYPES.BLOCK_PLACE:
          this.worldManager.placeBlock(payload.position, payload.blockType);
          this.broadcast(PACKET_TYPES.BLOCK_UPDATE, payload);
          break;

        case PACKET_TYPES.BLOCK_BREAK:
          this.worldManager.breakBlock(payload.position);
          this.broadcast(PACKET_TYPES.BLOCK_UPDATE, { ...payload, blockType: 0 });
          break;

        default:
          console.log('Unknown packet type:', type);
      }
    } catch (error) {
      console.error('Failed to handle message:', error);
    }
  }

  onClientDisconnect(ws) {
    if (ws.playerId) {
      const player = this.playerManager.getPlayer(ws.playerId);
      this.playerManager.onPlayerLeave(ws.playerId);
      this.broadcast(PACKET_TYPES.PLAYER_LEFT, {
        playerId: ws.playerId,
        playerName: player ? player.name : 'Unknown',
      });
    }
    console.log(`📍 Client disconnected. Total: ${this.wss.clients.size}`);
  }

  broadcast(type, data = {}) {
    const packet = createPacket(type, data);
    const message = JSON.stringify(packet);
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }
}
