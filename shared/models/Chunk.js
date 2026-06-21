import { CHUNK_SIZE, BLOCK_TYPES } from '../constants.js';

/**
 * Chunk - 16x16x16 block container
 */
export class Chunk {
  constructor(x, z) {
    this.x = x;
    this.z = z;
    // Flat array: [x + z*CHUNK_SIZE + y*CHUNK_SIZE*CHUNK_SIZE]
    this.blocks = new Uint8Array(CHUNK_SIZE * CHUNK_SIZE * CHUNK_SIZE);
    this.isDirty = true; // Needs mesh rebuild
    this.mesh = null;
  }

  getBlock(x, y, z) {
    if (x < 0 || x >= CHUNK_SIZE || y < 0 || y >= 256 || z < 0 || z >= CHUNK_SIZE) {
      return BLOCK_TYPES.AIR;
    }
    const index = x + z * CHUNK_SIZE + y * CHUNK_SIZE * CHUNK_SIZE;
    return this.blocks[index] || BLOCK_TYPES.AIR;
  }

  setBlock(x, y, z, blockType) {
    if (x < 0 || x >= CHUNK_SIZE || y < 0 || y >= 256 || z < 0 || z >= CHUNK_SIZE) {
      return false;
    }
    const index = x + z * CHUNK_SIZE + y * CHUNK_SIZE * CHUNK_SIZE;
    this.blocks[index] = blockType;
    this.isDirty = true;
    return true;
  }

  serialize() {
    return {
      x: this.x,
      z: this.z,
      blocks: Array.from(this.blocks),
    };
  }

  static deserialize(data) {
    const chunk = new Chunk(data.x, data.z);
    chunk.blocks = new Uint8Array(data.blocks);
    return chunk;
  }
}
