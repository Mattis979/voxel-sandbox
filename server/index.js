/**
 * Server entry point
 */

import { GameServer } from './GameServer.js';

const server = new GameServer();
await server.start();
