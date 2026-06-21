/**
 * Server-side player management
 */

import { Player } from '../../shared/models/Player.js';
import { Vector3 } from '../../shared/models/Vector3.js';
import { v4 as uuidv4 } from 'uuid';

export class PlayerManager {
  constructor() {
    this.players = new Map(); // playerId -> Player
  }

  onPlayerJoin(ws, data) {
    const playerId = uuidv4();
    const player = new Player(playerId, data.playerName || 'Player', new Vector3(data.position.x, data.position.y, data.position.z));
    this.players.set(playerId, player);
    ws.playerId = playerId;
    console.log(`✅ Player joined: ${player.name} (${playerId})`);
  }

  onPlayerLeave(playerId) {
    const player = this.players.get(playerId);
    if (player) {
      console.log(`❌ Player left: ${player.name}`);
      this.players.delete(playerId);
    }
  }

  getPlayer(playerId) {
    return this.players.get(playerId);
  }

  updatePlayerPosition(playerId, position, rotation) {
    const player = this.players.get(playerId);
    if (player) {
      player.position = new Vector3(position.x, position.y, position.z);
      player.rotation = rotation;
    }
  }

  getAllPlayers() {
    return Array.from(this.players.values());
  }
}
