/**
 * Client entry point
 */

import { GameClient } from './GameClient.js';

const client = new GameClient();
await client.initialize();
