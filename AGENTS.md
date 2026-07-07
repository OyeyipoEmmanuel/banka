# Project Overview: Banka
Banka is a decentralized, peer-to-peer football watch-party desktop application built for the Tether Developers Cup. It allows users to join private rooms via a shared key to chat and interact with a synced tactical whiteboard in real-time. 

## Technology Stack
- **UI Framework:** React 18 (via Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS, shadcnUI
- **Runtime Environment:** Pear Desktop (NOT a standard web browser)
- **P2P Networking:** Hyperswarm (for peer discovery), Hypercore/Autobase (for state syncing)

## Core Architectural Rules

### 1. The P2P Paradigm (No Servers)
- **DO NOT** suggest, write, or implement any cloud backends, REST APIs, WebSockets (Socket.io), or external databases (Firebase, Supabase).
- All data synchronization must happen via the Pears Stack (`hyperswarm` and `hypercore`).
- Treat `hypercore` as a local, append-only database. 
- Treat `hyperswarm` as the transport layer that automatically syncs the `hypercore` logs between peers.

### 2. Frontend Standards
- Prioritize clean, maintainable code architecture. Component files should be modular, strictly typed, and focused on a single responsibility.
- Optimize for speed and performance. The UI must feel snappy and responsive, avoiding unnecessary re-renders, especially when drawing to the HTML Canvas (the tactical whiteboard).
- Use Zustand as React Context and custom hooks (e.g., `useP2PNetwork`) to abstract the complex Hyperswarm/Hypercore logic away from the presentational components. UI components should only consume state and dispatch actions.

### 3. Execution Environment
- The app runs in the Pear Runtime. Do not rely on standard browser-only APIs that might conflict with Pear's module resolution.
- Node.js core modules (like `fs`, `crypto`, `path`) are handled by Pear's bare equivalents (e.g., `bare-fs`). Use Pear's native capabilities where standard web APIs fall short.

### 4. Code Generation Guidelines
- When generating React components, always use functional components with standard React Hooks.
- Ensure Tailwind classes are organized logically (layout, spacing, typography, colors).
- When writing P2P logic, always include thorough error handling and connection state management (e.g., handling peers connecting/disconnecting gracefully).

## Specific Feature Implementations
- **The Chat (Pub Feed):** Implemented using `autobase` to merge multiple users' `hypercore` text logs into a single linear timeline.
- **The Whiteboard:** Implemented using an HTML5 Canvas. Do not sync image data. Sync the raw X/Y coordinate strokes over the P2P connection so peers can render the paths locally.
- **The VAR Button:** A simple broadcast event that triggers a high-priority UI animation overlay across all connected clients.