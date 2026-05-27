# Workflow Forge — Technical Architecture

## System Overview

Workflow Forge is a **client-side single-page application (SPA)** built with React, TypeScript, and Tailwind CSS. It simulates a full-stack AI automation platform using only frontend technologies — all data is preloaded, all state is managed in-memory, and all "backend" interactions are simulated with timeouts and mock responses.

The architecture prioritizes **visual polish**, **interactive depth**, and **modular extensibility** over real backend connectivity. Every feature is fully functional within the browser.

---

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        BROWSER                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   React UI  │  │  Zustand    │  │   In-Memory Data    │  │
│  │  Components │◄─┤   Stores    │◄─┤   (Demo Content)    │  │
│  │             │  │             │  │                     │  │
│  │  - Landing  │  │  - App      │  │  - 6 Workflows      │  │
│  │  - Canvas   │  │  - Auth     │  │  - 6 AI Agents      │  │
│  │  - Views    │  │  - Workflow │  │  - 8 Templates      │  │
│  │  - Panels   │  │             │  │  - Governance       │  │
│  │  - Layout   │  │             │  │  - Code Outputs     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
│         │                  │                  │              │
│         ▼                  ▼                  ▼              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              EXTERNAL LIBRARIES                      │    │
│  │  React Flow  │  Framer Motion  │  Recharts  │  etc  │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## State Management Architecture

### Zustand Store Pattern

The application uses **three specialized Zustand stores** instead of a single monolithic state container. This follows the principle of colocating state with the features that use it most.

#### 1. `appStore` — UI & Navigation State

**Responsibilities:**
- Current view routing (`canvas`, `templates`, `governance`, etc.)
- Sidebar and right panel visibility
- Command palette open/close
- Global toast notifications
- Chat message history
- Search queries
- Simulation mode and speed

**Why Zustand:** Lightweight, no provider wrapping needed, excellent TypeScript support, minimal boilerplate compared to Redux or Context API.

```typescript
// Key pattern: Actions are defined inline in the store
setView: (view) => set((s) => ({ previousView: s.currentView, currentView: view }))
```

#### 2. `authStore` — Authentication & User State

**Responsibilities:**
- User object (name, email, avatar, role, workspace)
- Authentication status
- Admin flag derived from role
- Login/register/logout actions (simulated with timeouts)
- OAuth provider simulation

**Design Decision:** Auth is fully simulated. In a real app, this would integrate with a backend API, JWT tokens, and refresh token logic. The store structure is designed to make that migration trivial.

#### 3. `workflowStore` — Canvas & Execution State

**Responsibilities:**
- Current workflow (nodes, edges, metadata)
- Workflow list/collection
- Selected nodes
- Undo/redo history stack
- Execution runs and current execution
- Governance reports
- Code generation outputs

**Key Pattern — History Stack:**
```typescript
history: { nodes: WorkflowNode[]; edges: WorkflowEdge[] }[]
historyIndex: number

pushHistory: () => {
  const w = get().currentWorkflow;
  if (!w) return;
  const { history, historyIndex } = get();
  const newHistory = history.slice(0, historyIndex + 1);
  newHistory.push({ nodes: [...w.nodes], edges: [...w.edges] });
  set({ history: newHistory, historyIndex: newHistory.length - 1 });
}
```

This implements a classic command pattern for undo/redo without external libraries.

---

## Component Architecture

### Layered Component Hierarchy

```
App.tsx
└── AppShell.tsx          # Layout shell: sidebar + topbar + main + right panel
    ├── Sidebar.tsx       # Collapsible navigation
    ├── TopBar.tsx        # Command bar, breadcrumbs, actions
    ├── CommandPalette.tsx # Global CMD+K overlay
    ├── <Main Content>    # View router
    │   ├── LandingPage.tsx
    │   ├── AuthScreen.tsx
    │   ├── WorkflowCanvas.tsx
    │   ├── TemplatesView.tsx
    │   ├── GovernanceView.tsx
    │   ├── AnalyticsView.tsx
    │   ├── DocumentationView.tsx
    │   ├── SimulationView.tsx
    │   ├── CodeGenView.tsx
    │   ├── ProjectsView.tsx
    │   ├── SettingsView.tsx
    │   └── AgentOrchestrationView.tsx
    └── <Right Panel>
        ├── AIAssistantPanel.tsx
        ├── AgentPanel.tsx
        ├── PropertiesPanel.tsx
        └── LogsPanel.tsx
```

### Component Design Principles

1. **Single Responsibility:** Each view component owns one major feature
2. **Composition over Inheritance:** Layout components compose view components
3. **Controlled State:** Form inputs use local state; global state only for shared data
4. **Animation Isolation:** Framer Motion animations are self-contained per component
5. **Type Safety:** All components use strict TypeScript with explicit prop types

---

## Canvas Architecture (React Flow)

### Node System

**Custom Node Component:** `CustomNode.tsx`
- Renders 13+ node types with distinct colors and icons
- Status-aware styling (idle, running, success, error, warning)
- Agent badge overlay for AI-assigned nodes
- Animated running state with pulse border

**Node Type Registry:**
```typescript
const nodeTypes = {
  trigger: CustomNode,
  decision: CustomNode,
  api: CustomNode,
  ai: CustomNode,
  email: CustomNode,
  database: CustomNode,
  delay: CustomNode,
  approval: CustomNode,
  file: CustomNode,
  webhook: CustomNode,
  script: CustomNode,
  slack: CustomNode,
  teams: CustomNode,
  github: CustomNode,
  docker: CustomNode,
};
```

### Canvas Interactions

| Interaction | Implementation |
|-------------|----------------|
| Drag & Drop | HTML5 Drag API + React Flow `onDrop` |
| Connect Nodes | React Flow `onConnect` + `addEdge` |
| Select Node | `onNodeClick` → updates `selectedNodes` in store |
| Pan/Zoom | React Flow built-in + custom tool toggle |
| Snap to Grid | `snapToGrid` with 15px grid |
| Minimap | React Flow `MiniMap` with custom node colors |
| Undo/Redo | Custom history stack in `workflowStore` |

### Data Flow (Canvas)

```
User Action (drag, connect, delete)
    ↓
React Flow Event Handler
    ↓
Push to History Stack (for undo)
    ↓
Update Local React Flow State (nodes/edges)
    ↓
Sync to Workflow Store (on workflow switch)
```

---

## View Routing Architecture

No React Router is used. Instead, a **simple state-based router** lives in `AppShell.tsx`:

```typescript
const renderContent = () => {
  switch (currentView) {
    case 'canvas': return <WorkflowCanvas />;
    case 'templates': return <TemplatesView />;
    case 'governance': return <GovernanceView />;
    // ... etc
  }
};
```

**Why no React Router?**
- This is a desktop-app-like experience, not a traditional website
- All views share the same layout shell (sidebar, topbar, panels)
- View transitions are animated with Framer Motion `AnimatePresence`
- Deep linking is not a requirement for this demo

**Migration Path:** If deep linking becomes needed, React Router can be added with minimal changes. The `View` type and `setView` action map directly to route definitions.

---

## Data Architecture

### Demo Data Layer (`src/data/demoData.ts`)

All application data is centralized in a single file. This includes:

- **6 complete workflows** with nodes, edges, and metadata
- **6 AI agents** with personalities, recommendations, and statuses
- **8 marketplace templates** with previews and ROI data
- **1 governance report** with 6 risks and mitigations
- **4 code outputs** (n8n, Python, Docker, GitHub Actions)
- **12 execution logs** with realistic timestamps
- **3 projects** with workflow associations

**Design Decision:** Centralizing demo data makes it easy to:
1. Replace with API calls later
2. Add more demo content
3. Understand the data model at a glance
4. Maintain consistency across components

### Type System (`src/types/index.ts`)

All data structures are strictly typed:

```typescript
interface Workflow {
  id: string;
  name: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  // ... etc
}

interface Agent {
  id: string;
  name: string;
  role: string;
  status: 'idle' | 'thinking' | 'active' | 'warning';
  recommendations: Recommendation[];
  // ... etc
}
```

---

## Animation Architecture

### Framer Motion Patterns

**1. Page Transitions:**
```typescript
<motion.div
  key={currentView}
  initial={{ opacity: 0, x: 10 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -10 }}
  transition={{ duration: 0.2 }}
>
```

**2. Staggered Lists:**
```typescript
{items.map((item, i) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.05 }}
  />
))}
```

**3. AnimatePresence for Conditional Rendering:**
Used for toasts, command palette, simulation controls, and expandable sections.

### CSS Animation System

Custom animations defined in `index.css`:
- `pulse-glow` — Orange neon glow effect
- `float` — Gentle floating motion
- `gradient-shift` — Animated background gradients
- `scanline` — CRT monitor effect
- `typing` / `blink` — Terminal cursor effects

---

## Styling Architecture

### Tailwind CSS 4 with Custom Theme

The application uses Tailwind CSS v4 with a custom theme defined in `index.css`:

```css
@theme {
  --color-bg-primary: #0a0a0f;
  --color-bg-secondary: #111118;
  --color-accent-orange: #f97316;
  --color-text-primary: #f1f5f9;
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

### Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `bg-primary` | `#0a0a0f` | Page background |
| `bg-secondary` | `#111118` | Card/panel backgrounds |
| `bg-elevated` | `#1e1e2e` | Hover states, elevated surfaces |
| `accent-orange` | `#f97316` | Primary actions, highlights |
| `border-subtle` | `#252530` | Dividers, subtle borders |
| `text-primary` | `#f1f5f9` | Headings, primary text |
| `text-secondary` | `#94a3b8` | Body text, descriptions |

### Glassmorphism Pattern

```css
.glass {
  background: rgba(17, 17, 24, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(42, 42, 56, 0.5);
}
```

Used for: panels, modals, command palette, floating toolbars, cards.

---

## Feature-Specific Architecture

### AI Assistant Panel

- **State:** Chat messages stored in `appStore`
- **Interaction:** User types → message added → simulated AI response after 1.5s delay
- **Suggestions:** Pre-defined prompt buttons for common actions
- **Context:** Aware of current workflow name via store subscription

### Agent Orchestration

- **Data:** 6 agents with unique colors, avatars, and personalities
- **Recommendations:** Typed by severity (suggestion, warning, error, optimization)
- **Collaboration View:** Timeline of all recommendations across agents
- **Status Simulation:** Agents cycle through idle/thinking/active states

### Execution Simulator

- **State Machine:** Steps progress through pending → running → success/error
- **Timing:** Each step has a realistic duration; playback speed is adjustable (0.5x–4x)
- **Metrics:** Real-time calculation of total duration, cost, and token usage
- **Visual Feedback:** Corresponding canvas nodes animate during simulation

### Code Generation

- **Multi-Format:** n8n JSON, Python, Docker Compose, GitHub Actions YAML
- **Security:** Each output includes warnings and dependency lists
- **Export:** Copy to clipboard + download as file using Blob API

### Governance Engine

- **Risk Scoring:** 0-100 scale with color-coded severity
- **Categories:** Data, Security, Compliance, Cost, Reliability, AI
- **Compliance Mapping:** GDPR, SOC 2, CCPA frameworks tracked
- **Mitigations:** Each risk includes actionable remediation steps

---

## Performance Considerations

1. **React Flow Optimization:**
   - Custom nodes use `memo()` to prevent unnecessary re-renders
   - `nodesConnectable` and `nodesDraggable` disabled during simulation
   - Minimap uses simplified node colors instead of full rendering

2. **Animation Performance:**
   - Framer Motion uses `transform` and `opacity` only (GPU-accelerated)
   - `will-change` applied to animated elements
   - Particle canvas uses `requestAnimationFrame` with cleanup

3. **State Updates:**
   - Zustand selectors prevent unnecessary re-renders
   - Large arrays (logs) are capped at 500 entries
   - History stack is sliced to prevent unbounded growth

4. **Bundle Size:**
   - Tree-shakeable libraries (Lucide, Recharts)
   - React Flow loaded on-demand within canvas view
   - No heavy charting libraries on non-analytics views

---

## Extensibility Points

### Adding a New Node Type

1. Add entry to `nodePalette` in `WorkflowCanvas.tsx`
2. Add color to `typeColors` in `CustomNode.tsx`
3. Add icon to `iconMap` in `CustomNode.tsx`
4. Register in `nodeTypes` object

### Adding a New View

1. Create component in `src/components/views/`
2. Add to `View` type in `src/types/index.ts`
3. Add case to `renderContent()` in `AppShell.tsx`
4. Add nav item in `Sidebar.tsx`

### Adding a New Agent

1. Add agent object to `demoAgents` array in `demoData.ts`
2. Agent automatically appears in all agent-related views

### Connecting to a Real Backend

1. Create `src/services/api.ts` with fetch/axios wrappers
2. Replace demo data initialization in `AppShell.tsx` with API calls
3. Add loading states and error handling to stores
4. The existing type system requires no changes

---

## Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| No real backend | Focus on frontend depth and visual quality |
| Zustand over Redux | Simpler API, less boilerplate, perfect for this scale |
| No React Router | Desktop-app paradigm; views are modes, not pages |
| Centralized demo data | Easy to understand, easy to replace with APIs |
| CSS-in-JS via Tailwind | Consistent design system, fast iteration |
| Framer Motion | Best-in-class React animations |
| React Flow | Industry standard for node-based editors |

---

## Future Architecture Evolution

### Phase 1: Real Backend Integration
- Add `src/services/` layer with API clients
- Implement JWT auth flow
- Replace demo data with API calls
- Add WebSocket for real-time agent updates

### Phase 2: Collaborative Editing
- Integrate Yjs or similar CRDT library
- Add presence indicators
- Implement operational transforms for canvas

### Phase 3: Plugin System
- Define plugin API interface
- Dynamic component loading
- Custom node type registration by plugins

### Phase 4: AI Integration
- Replace simulated responses with OpenAI/Claude API
- Streaming response handling
- Agent orchestration with real LLM calls

---

*Architecture designed for scalability, maintainability, and visual impact.*
