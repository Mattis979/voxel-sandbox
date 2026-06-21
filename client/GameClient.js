/**
 * Main game client
 */

import { World } from './world/World.js';
import { Player } from '../shared/models/Player.js';
import { InputManager } from './input/InputManager.js';
import { NetworkManager } from './network/NetworkManager.js';
import { UIManager } from './ui/UIManager.js';
import { Renderer } from './rendering/Renderer.js';
import { Vector3 } from '../shared/models/Vector3.js';

export class GameClient {
  constructor() {
    this.player = null;
    this.world = null;
    this.inputManager = null;
    this.networkManager = null;
    this.uiManager = null;
    this.renderer = null;
    this.isRunning = false;
    this.lastFrameTime = Date.now();
    this.frameCount = 0;
    this.fps = 0;
  }

  async initialize() {
    try {
      // Init network
      this.networkManager = new NetworkManager(this);
      await this.networkManager.connect();

      // Init player
      this.player = new Player('player-local', 'Player', new Vector3(0, 64, 0));

      // Init world
      this.world = new World();

      // Init renderer
      this.renderer = new Renderer(this.world);
      this.renderer.initialize();

      // Init UI
      this.uiManager = new UIManager(this);
      this.uiManager.initialize();

      // Init input
      this.inputManager = new InputManager(this);
      this.inputManager.initialize();

      this.isRunning = true;
      this.startGameLoop();

      // Hide loading screen
      document.getElementById('loading').classList.add('hidden');
    } catch (error) {
      console.error('Failed to initialize game:', error);
      alert('Failed to initialize game: ' + error.message);
    }
  }

  startGameLoop() {
    const loop = () => {
      const now = Date.now();
      const deltaTime = (now - this.lastFrameTime) / 1000;
      this.lastFrameTime = now;

      // Update
      this.update(deltaTime);

      // Render
      this.renderer.render(this.player, this.world);

      // FPS counter
      this.frameCount++;
      if (this.frameCount % 30 === 0) {
        this.fps = Math.round(1 / deltaTime);
        this.uiManager.updateDebugInfo({
          fps: this.fps,
          position: this.player.position,
          chunks: this.world.loadedChunks.size,
          players: 1,
        });
      }

      if (this.isRunning) {
        requestAnimationFrame(loop);
      }
    };
    requestAnimationFrame(loop);
  }

  update(deltaTime) {
    if (!this.player || !this.world) return;

    // Update input
    const movement = this.inputManager.getMovementInput();
    this.player.velocity = movement;

    // Update player
    this.player.position = this.player.position.add(this.player.velocity);

    // Update world
    this.world.update(this.player.position);

    // Send position to server
    this.networkManager.sendPlayerMove(this.player.position, this.player.rotation);
  }

  onBlockPlace(position, blockType) {
    this.world.setBlock(position.x, position.y, position.z, blockType);
    this.networkManager.sendBlockPlace(position, blockType);
  }

  onBlockBreak(position) {
    this.world.setBlock(position.x, position.y, position.z, 0); // Air
    this.networkManager.sendBlockBreak(position);
  }

  onChatMessage(message) {
    this.uiManager.addChatMessage('You', message);
    this.networkManager.sendChatMessage(message);
  }

  dispose() {
    this.isRunning = false;
    this.renderer?.dispose();
    this.networkManager?.disconnect();
  }
}
