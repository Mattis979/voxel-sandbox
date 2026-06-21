/**
 * 3D renderer using Three.js
 */

import * as THREE from 'three';
import { ChunkMeshBuilder } from './ChunkMeshBuilder.js';
import { BLOCK_PROPERTIES } from '../../shared/constants.js';

export class Renderer {
  constructor(world) {
    this.world = world;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas'), antialias: true });
    this.chunkMeshes = new Map();
    this.meshBuilder = new ChunkMeshBuilder();
  }

  initialize() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x87ceeb, 1); // Sky blue
    this.camera.position.set(0, 100, 0);
    this.scene.background = new THREE.Color(0x87ceeb);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(50, 100, 50);
    this.scene.add(directionalLight);

    // Handle window resize
    window.addEventListener('resize', () => this.onWindowResize());
  }

  render(player, world) {
    // Update camera position
    this.camera.position.copy(new THREE.Vector3(player.position.x, player.position.y + 1.6, player.position.z));

    // Update camera rotation
    const euler = new THREE.Euler(player.rotation.pitch, player.rotation.yaw, 0, 'YXZ');
    this.camera.quaternion.setFromEuler(euler);

    // Update visible chunks
    this.updateChunkMeshes(world, player.position);

    // Render
    this.renderer.render(this.scene, this.camera);
  }

  updateChunkMeshes(world, playerPosition) {
    const loadedChunks = new Set();

    for (const [key] of world.loadedChunks) {
      loadedChunks.add(key);
      if (!this.chunkMeshes.has(key)) {
        const [x, z] = key.split(',').map(Number);
        const chunk = world.getChunk(x, z);
        const mesh = this.meshBuilder.buildChunkMesh(chunk);
        if (mesh) {
          this.scene.add(mesh);
          this.chunkMeshes.set(key, mesh);
        }
      }
    }

    // Remove unloaded chunks
    for (const [key, mesh] of this.chunkMeshes) {
      if (!loadedChunks.has(key)) {
        this.scene.remove(mesh);
        this.chunkMeshes.delete(key);
      }
    }
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  dispose() {
    this.renderer.dispose();
  }
}
