/**
 * Input handling (keyboard, mouse)
 */

import { Vector3 } from '../../shared/models/Vector3.js';

export class InputManager {
  constructor(gameClient) {
    this.gameClient = gameClient;
    this.keys = {};
    this.mouse = { x: 0, y: 0, deltaX: 0, deltaY: 0 };
    this.locked = false;
  }

  initialize() {
    document.addEventListener('keydown', (e) => this.onKeyDown(e));
    document.addEventListener('keyup', (e) => this.onKeyUp(e));
    document.addEventListener('mousemove', (e) => this.onMouseMove(e));
    document.addEventListener('click', (e) => this.onClick(e));
    document.addEventListener('mousedown', (e) => this.onMouseDown(e));

    // Request pointer lock
    document.addEventListener('click', () => {
      if (!this.locked) {
        document.body.requestPointerLock();
      }
    });

    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === document.body;
    });
  }

  onKeyDown(event) {
    const key = event.key.toLowerCase();
    this.keys[key] = true;

    // Chat
    if (key === 't') {
      event.preventDefault();
      this.gameClient.uiManager.openChat();
    }

    // Debug
    if (key === 'f3') {
      event.preventDefault();
      this.gameClient.uiManager.toggleDebug();
    }

    // Escape
    if (key === 'escape') {
      this.gameClient.uiManager.closeChat();
      document.exitPointerLock();
    }
  }

  onKeyUp(event) {
    this.keys[event.key.toLowerCase()] = false;
  }

  onMouseMove(event) {
    if (!this.locked) return;

    this.mouse.deltaX = event.movementX;
    this.mouse.deltaY = event.movementY;

    const sensitivity = 0.002;
    this.gameClient.player.rotation.yaw -= this.mouse.deltaX * sensitivity;
    this.gameClient.player.rotation.pitch -= this.mouse.deltaY * sensitivity;

    // Clamp pitch
    this.gameClient.player.rotation.pitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.gameClient.player.rotation.pitch));
  }

  onClick(event) {
    // Block interaction
    if (event.button === 0) {
      // Left click - break
      console.log('Block break');
    } else if (event.button === 2) {
      // Right click - place
      console.log('Block place');
    }
  }

  onMouseDown(event) {
    if (event.button === 2) {
      event.preventDefault();
    }
  }

  getMovementInput() {
    const speed = 0.05;
    const velocity = new Vector3(0, 0, 0);

    const yaw = this.gameClient.player.rotation.yaw;
    const forward = new Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    const right = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

    if (this.keys['w']) velocity = velocity.add(forward.multiply(speed));
    if (this.keys['s']) velocity = velocity.add(forward.multiply(-speed));
    if (this.keys['a']) velocity = velocity.add(right.multiply(-speed));
    if (this.keys['d']) velocity = velocity.add(right.multiply(speed));

    // Vertical movement (for now, until we implement proper physics)
    if (this.keys[' ']) velocity.y += speed;
    if (this.keys['shift']) velocity.y -= speed;

    return velocity;
  }
}
