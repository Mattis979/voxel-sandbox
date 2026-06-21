# Voxel Sandbox 🎮

A 3D multiplayer voxel sandbox game prototype, inspired by early Minecraft versions.

## Features

- **3D Voxel World** - Block-based terrain with dynamic chunk loading
- **Multiplayer** - Real-time client-server synchronization
- **Block Interactions** - Place and break blocks
- **Chat System** - Real-time multiplayer chat
- **Player Movement** - First-person camera with physics
- **Inventory System** - Hotbar with block selection
- **Commands** - Basic server commands
- **Persistence** - Save/load world and player data

## Project Structure

```
.
├── client/                 # Frontend (Three.js)
│   ├── rendering/         # 3D rendering & chunks
│   ├── input/            # Keyboard/mouse input
│   ├── ui/               # HUD & UI elements
│   └── player/           # Client-side player logic
├── server/                # Backend (Node.js)
│   ├── world/            # World & chunk management
│   ├── multiplayer/      # Player synchronization
│   ├── chat/             # Chat system
│   ├── commands/         # Command processing
│   └── persistence/      # Save/load system
├── shared/                # Shared code
│   ├── models/           # Data structures
│   ├── network/          # Packet definitions
│   └── constants/        # Game constants
└── index.html            # Entry point
```

## Getting Started

### Installation

```bash
npm install
```

### Development

Run both client and server in development mode:

```bash
npm run dev
```

Or run separately:

```bash
# Terminal 1: Client (Vite dev server on http://localhost:5173)
npm run dev:client

# Terminal 2: Server (WebSocket on ws://localhost:8080)
npm run dev:server
```

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Game Controls

- **W/A/S/D** - Move
- **Space** - Jump
- **Mouse** - Look around
- **Left Click** - Break block
- **Right Click** - Place block
- **1-9** - Select hotbar slot
- **T** - Open chat
- **ESC** - Close chat / Pause

## Roadmap

- [x] Project structure
- [ ] 3D world rendering (Phase 1)
- [ ] Player movement & physics (Phase 2)
- [ ] Block interaction (Phase 3)
- [ ] Multiplayer sync (Phase 4)
- [ ] Chat system (Phase 5)
- [ ] UI/HUD (Phase 6)
- [ ] Commands (Phase 7)
- [ ] Persistence (Phase 8)
- [ ] Optimization (Phase 9)

## Architecture

### Client-Server Model

```
Client (Browser)
  ↓ WebSocket ↓
Server (Node.js)
  ├─ World Manager
  ├─ Player Manager
  ├─ Chat Manager
  └─ Command Processor
```

### Network Protocol

JSON-based packets for easy debugging and modification:

```typescript
// Client → Server
{ type: "PLAYER_MOVE", data: { x, y, z, yaw, pitch } }
{ type: "BLOCK_PLACE", data: { x, y, z, blockType } }
{ type: "CHAT_MESSAGE", data: { text } }

// Server → Client
{ type: "WORLD_UPDATE", data: { ... } }
{ type: "PLAYER_JOINED", data: { playerId, name, position } }
```

## License

MIT
