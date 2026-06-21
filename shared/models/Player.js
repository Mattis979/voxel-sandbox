import { Vector3 } from './Vector3.js';

/**
 * Player model (shared between client and server)
 */
export class Player {
  constructor(id, name, position = new Vector3(0, 64, 0)) {
    this.id = id;
    this.name = name;
    this.position = position.copy();
    this.velocity = new Vector3(0, 0, 0);
    this.rotation = { yaw: 0, pitch: 0 };
    this.isGrounded = false;
    this.inventory = new Array(9).fill(0); // Hotbar with 9 slots
    this.selectedSlot = 0;
    this.health = 20;
    this.hunger = 20;
    this.lastUpdate = Date.now();
  }

  update(deltaTime = 0.016) {
    // Server-side physics updates
    this.velocity.y -= 0.01; // Gravity
    this.position = this.position.add(this.velocity);
    this.lastUpdate = Date.now();
  }

  serialize() {
    return {
      id: this.id,
      name: this.name,
      position: { x: this.position.x, y: this.position.y, z: this.position.z },
      rotation: this.rotation,
      health: this.health,
      hunger: this.hunger,
    };
  }

  static deserialize(data) {
    const player = new Player(data.id, data.name, new Vector3(data.position.x, data.position.y, data.position.z));
    player.rotation = data.rotation;
    player.health = data.health;
    player.hunger = data.hunger;
    return player;
  }
}
