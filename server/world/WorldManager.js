/**
 * Server-side world management
 */

import { Chunk } from '../../shared/models/Chunk.js';
import { CHUNK_SIZE, BLOCK_TYPES } from '../../shared/constants.js';

export class WorldManager {
  constructor() {
    this.chunks = new Map();
    this.generateTerrain();
  }

  generateTerrain() {
    // Simple terrain generation - flat terrain for now
    for (let chunkX = -5; chunkX < 5; chunkX++) {
      for (let chunkZ = -5; chunkZ < 5; chunkZ++) {
        const chunk = new Chunk(chunkX, chunkZ);

        // Fill chunk with basic terrain
        for (let x = 0; x < CHUNK_SIZE; x++) {
          for (let z = 0; z < CHUNK_SIZE; z++) {
            // Grass at y=63
            chunk.setBlock(x, 63, z, BLOCK_TYPES.GRASS);
            // Dirt below
            for (let y = 50; y < 63; y++) {
              chunk.setBlock(x, y, z, BLOCK_TYPES.DIRT);
            }
            // Stone deep
            for (let y = 0; y < 50; y++) {
              chunk.setBlock(x, y, z, BLOCK_TYPES.STONE);
            }
          }
        }

        const key = `${chunkX},${chunkZ}`;
        this.chunks.set(key, chunk);
      }
    }
  }

  getChunkKey(x, z) {
    return `${x},${z}`;
  }

  getChunk(x, z) {
    const key = this.getChunkKey(x, z);
    if (!this.chunks.has(key)) {
      const chunk = new Chunk(x, z);
      this.chunks.set(key, chunk);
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

  placeBlock(position, blockType) {
    this.setBlock(position.x, position.y, position.z, blockType);
  }

  breakBlock(position) {
    this.setBlock(position.x, position.y, position.z, BLOCK_TYPES.AIR);
  }
}
