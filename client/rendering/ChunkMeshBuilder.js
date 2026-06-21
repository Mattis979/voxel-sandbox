/**
 * Builds Three.js meshes from chunks
 */

import * as THREE from 'three';
import { CHUNK_SIZE, BLOCK_PROPERTIES, BLOCK_TYPES } from '../../shared/constants.js';

export class ChunkMeshBuilder {
  buildChunkMesh(chunk) {
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const colors = [];
    const indices = [];

    let vertexIndex = 0;

    for (let x = 0; x < CHUNK_SIZE; x++) {
      for (let z = 0; z < CHUNK_SIZE; z++) {
        for (let y = 0; y < 256; y++) {
          const blockType = chunk.getBlock(x, y, z);
          if (blockType === BLOCK_TYPES.AIR) continue;

          const props = BLOCK_PROPERTIES[blockType];
          if (!props) continue;

          const color = new THREE.Color(props.color);
          this.addBlockVertices(vertices, colors, indices, x, y, z, color, chunk, vertexIndex);
          vertexIndex = vertices.length / 3;
        }
      }
    }

    if (vertices.length === 0) return null;

    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vertices), 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colors), 3));
    geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(indices), 1));

    const material = new THREE.MeshPhongMaterial({ vertexColors: true, flatShading: true });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(chunk.x * CHUNK_SIZE, 0, chunk.z * CHUNK_SIZE);

    return mesh;
  }

  addBlockVertices(vertices, colors, indices, x, y, z, color, chunk, vertexIndex) {
    // Add cube vertices with face culling
    const faces = [
      { dir: [1, 0, 0], verts: [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]] }, // -X
      { dir: [-1, 0, 0], verts: [[1, 0, 1], [1, 1, 1], [1, 1, 0], [1, 0, 0]] }, // +X
      { dir: [0, 1, 0], verts: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]] }, // +Y
      { dir: [0, -1, 0], verts: [[1, 0, 1], [0, 0, 1], [0, 0, 0], [1, 0, 0]] }, // -Y
      { dir: [0, 0, 1], verts: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] }, // +Z
      { dir: [0, 0, -1], verts: [[1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 0]] }, // -Z
    ];

    faces.forEach((face) => {
      const nx = x + face.dir[0];
      const ny = y + face.dir[1];
      const nz = z + face.dir[2];
      const neighbor = chunk.getBlock(nx, ny, nz);

      if (neighbor === 0) {
        // Face is visible
        const startIdx = vertexIndex + vertices.length / 3;
        face.verts.forEach((vert) => {
          vertices.push(x + vert[0], y + vert[1], z + vert[2]);
          colors.push(color.r, color.g, color.b);
        });

        indices.push(startIdx, startIdx + 1, startIdx + 2);
        indices.push(startIdx, startIdx + 2, startIdx + 3);
      }
    });
  }
}
