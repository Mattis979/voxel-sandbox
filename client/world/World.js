/**
 * Client-side world manager
 */

import { Chunk } from '../../shared/models/Chunk.js';
import { CHUNK_SIZE, VIEW_DISTANCE } from '../../shared/constants.js';
import { Vector3 } from '../../shared/models/Vector3.js';

export class World {
  constructor() {
    this.chunks = new Map(); // key: "x,z"
    this.loadedChunks = new Map(); // key: "x,z"
  }

  getChunkKey(x, z) {
    return `${x},${z}`;
  }

  getChunkCoords(position) {
    const chunkX = Math.floor(position.x / CHUNK_SIZE);
    const chunkZ = Math.floor(position.z / CHUNK_SIZE);
    return { chunkX, chunkZ };
  }

  getChunk(chunkX, chunkZ) {
    const key = this.getChunkKey(chunkX, chunkZ);
    if (!this.chunks.has(key)) {
      this.chunks.set(key, new Chunk(chunkX, chunkZ));
    }
    return this.chunks.get(key);
  }

  getBlock(x, y, z) {
    const chunkX = Math.floor(x / CHUNK_SIZE);
    const chunkZ = Math.floor(z / CHUNK_SIZE);
    const localX = ((x % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
    const localZ = ((z % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;

    const chunk = this.getChunk(chunkX, chunkZ);
    return chunk.getBlock(localX, y, localZ);
  }

  setBlock(x, y, z, blockType) {
    const chunkX = Math.floor(x / CHUNK_SIZE);
    const chunkZ = Math.floor(z / CHUNK_SIZE);
    const localX = ((x % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
    const localZ = ((z % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;

    const chunk = this.getChunk(chunkX, chunkZ);
    return chunk.setBlock(localX, y, localZ, blockType);
  }

  update(playerPosition) {
    const { chunkX, chunkZ } = this.getChunkCoords(playerPosition);

    // Load chunks around player
    for (let x = chunkX - VIEW_DISTANCE; x <= chunkX + VIEW_DISTANCE; x++) {
      for (let z = chunkZ - VIEW_DISTANCE; z <= chunkZ + VIEW_DISTANCE; z++) {
        const key = this.getChunkKey(x, z);
        if (!this.loadedChunks.has(key)) {
          this.getChunk(x, z); // Ensure chunk exists
          this.loadedChunks.set(key, true);
        }
      }
    }

    // Unload distant chunks
    for (const [key] of this.loadedChunks) {
      const [x, z] = key.split(',').map(Number);
      if (Math.abs(x - chunkX) > VIEW_DISTANCE || Math.abs(z - chunkZ) > VIEW_DISTANCE) {
        this.loadedChunks.delete(key);
      }
    }
  }
}
