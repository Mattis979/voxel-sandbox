/**
 * Server-side save/load system
 */

import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

export class SaveManager {
  constructor(savePath = './saves') {
    this.savePath = savePath;
    if (!existsSync(savePath)) {
      mkdirSync(savePath, { recursive: true });
    }
  }

  saveWorld(worldManager) {
    const worldData = {
      chunks: [],
      timestamp: Date.now(),
    };

    for (const [key, chunk] of worldManager.chunks) {
      worldData.chunks.push(chunk.serialize());
    }

    const path = join(this.savePath, 'world.json');
    writeFileSync(path, JSON.stringify(worldData, null, 2));
    console.log(`💾 World saved to ${path}`);
  }

  loadWorld(worldManager) {
    const path = join(this.savePath, 'world.json');
    if (!existsSync(path)) {
      console.log('No world save found');
      return;
    }

    const data = JSON.parse(readFileSync(path, 'utf8'));
    for (const chunkData of data.chunks) {
      const chunk = Chunk.deserialize(chunkData);
      const key = worldManager.getChunkKey(chunk.x, chunk.z);
      worldManager.chunks.set(key, chunk);
    }
    console.log(`📂 World loaded from ${path}`);
  }

  savePlayer(player) {
    const playerData = player.serialize();
    const path = join(this.savePath, `player_${player.id}.json`);
    writeFileSync(path, JSON.stringify(playerData, null, 2));
  }

  loadPlayer(playerId) {
    const path = join(this.savePath, `player_${playerId}.json`);
    if (!existsSync(path)) {
      return null;
    }
    const data = JSON.parse(readFileSync(path, 'utf8'));
    return Player.deserialize(data);
  }
}
