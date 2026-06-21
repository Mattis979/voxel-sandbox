/**
 * Global game constants
 */

export const CHUNK_SIZE = 16; // 16x16x16 blocks per chunk
export const CHUNK_HEIGHT = 256; // World height
export const VIEW_DISTANCE = 8; // Chunks to render in each direction

// Block IDs
export const BLOCK_TYPES = {
  AIR: 0,
  GRASS: 1,
  DIRT: 2,
  STONE: 3,
  SAND: 4,
  WATER: 5,
  OAK_LOG: 6,
  OAK_LEAVES: 7,
};

// Block properties
export const BLOCK_PROPERTIES = {
  [BLOCK_TYPES.AIR]: { name: 'Air', solid: false, transparent: true },
  [BLOCK_TYPES.GRASS]: { name: 'Grass', solid: true, transparent: false, color: 0x7cb342 },
  [BLOCK_TYPES.DIRT]: { name: 'Dirt', solid: true, transparent: false, color: 0x8d6e63 },
  [BLOCK_TYPES.STONE]: { name: 'Stone', solid: true, transparent: false, color: 0x757575 },
  [BLOCK_TYPES.SAND]: { name: 'Sand', solid: true, transparent: false, color: 0xfdd835 },
  [BLOCK_TYPES.WATER]: { name: 'Water', solid: false, transparent: true, color: 0x2196f3 },
  [BLOCK_TYPES.OAK_LOG]: { name: 'Oak Log', solid: true, transparent: false, color: 0x6d4c41 },
  [BLOCK_TYPES.OAK_LEAVES]: { name: 'Oak Leaves', solid: true, transparent: false, color: 0x558b2f },
};

// Player constants
export const PLAYER_SPEED = 0.1;
export const PLAYER_JUMP_FORCE = 0.5;
export const PLAYER_GRAVITY = 0.01;
export const PLAYER_HEIGHT = 1.8;
export const PLAYER_REACH = 5; // Block placement reach distance

// Network
export const SERVER_PORT = 8080;
export const SERVER_HOST = 'localhost';

// Hotbar
export const HOTBAR_SIZE = 9;

// Terrain generation
export const TERRAIN_SCALE = 0.05; // Perlin noise scale
export const TERRAIN_HEIGHT_MULTIPLIER = 64; // Max height variation
export const TERRAIN_BASE_HEIGHT = 64; // Sea level
