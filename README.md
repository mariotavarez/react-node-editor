<div align="center">

# ⬡ React Node Editor

**Build workflows visually. Connect logic like building blocks.**

A drag-and-drop node graph editor for designing data workflows, automation pipelines, and logic flows — built with React 19 and a dark, polished UI.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.1-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)

<img src=".github/preview.svg" alt="React Node Editor preview" width="800"/>

</div>

---

## What is this?

React Node Editor is a visual workflow builder where you drag nodes onto a canvas, connect them with edges, and export the whole thing as JSON. Think Zapier's flow builder, or a stripped-down n8n — in your browser, with no backend required.

Built as a showcase of React 19 with `@xyflow/react` v12, Tailwind CSS v4, and full Atomic Design architecture.

```bash
git clone https://github.com/mariotavarez/react-node-editor.git
cd react-node-editor
npm install
npm run dev
```

---

## Features

- **Drag-and-Drop Canvas** — Powered by `@xyflow/react` with smooth pan, zoom, and node snapping
- **Node Palette** — Left sidebar with collapsible categories; drag any node type onto the canvas
- **4 Distinct Node Types** — Trigger · Action · Condition · Output, each with a unique color and fields
- **Branching Logic** — `If/Else` condition nodes with separate True and False output handles
- **Properties Panel** — Click any node to edit its fields in a right-side panel
- **JSON Export** — Download your complete workflow as a structured JSON file
- **Pre-loaded Example** — Starts with a 6-node webhook → HTTP → condition → notify pipeline
- **Minimap** — Corner overview for navigating large flows
- **Dark Theme** — `bg-gray-950` canvas with violet/indigo gradient accents

---

## Node Types

| Node | Header | Use For |
|---|---|---|
| **Trigger** | 🟢 Green | Entry points — Webhook, Schedule, Manual start |
| **Action** | 🔵 Blue | HTTP Request, Transform Data, Filter |
| **Condition** | 🟡 Amber | If/Else branching with True/False outputs |
| **Output** | 🟣 Purple | Notify (Slack), Log to console, Webhook response |

---

## Quick Start

```bash
git clone https://github.com/mariotavarez/react-node-editor.git
cd react-node-editor
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Structure — Atomic Design

```
src/
├── atoms/
│   ├── Button.tsx          # primary / ghost / danger variants + sizes
│   ├── Badge.tsx           # 5 color variants (default/success/warning/error/info)
│   ├── Tooltip.tsx         # hover tooltip (4 positions, with arrow)
│   └── IconButton.tsx      # icon-only square button
├── molecules/
│   ├── NodeTypeCard.tsx    # draggable palette entry with drag transfer data
│   ├── PropertyRow.tsx     # renders text/number/select/textarea/boolean fields
│   └── Toolbar.tsx         # grouped action buttons with separators
├── organisms/
│   ├── NodePalette.tsx     # left sidebar with collapsible node categories
│   ├── PropertiesPanel.tsx # right panel — selected node form or tips
│   ├── EditorCanvas.tsx    # @xyflow/react canvas with custom nodes + drop zone
│   └── TopBar.tsx          # title, node/edge count, zoom controls, export
├── templates/
│   └── EditorLayout.tsx    # 3-column layout: palette + canvas + properties
├── pages/
│   └── EditorPage.tsx      # all state: nodes, edges, selection, export handler
├── nodes/
│   ├── TriggerNode.tsx     # green header, input/output handles, editable fields
│   ├── ActionNode.tsx      # blue header, HTTP/transform/filter
│   ├── ConditionNode.tsx   # amber header, dual True/False source handles
│   └── OutputNode.tsx      # purple header, notify/log/webhook
├── data/
│   └── defaultFlow.ts      # pre-wired 6-node example workflow
└── types/index.ts
```

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 5.7 | Type safety (strict mode) |
| Tailwind CSS | v4 | Vite plugin — zero config |
| @xyflow/react | 12 | Node graph canvas engine |
| Lucide React | 0.344 | Icon set |
| Vite | 6.2 | Build tool |

## Tailwind CSS v4

```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ plugins: [react(), tailwindcss()] })
```

```css
/* src/index.css */
@import "tailwindcss";
@import "@xyflow/react/dist/style.css";
```

---

## License

MIT © [Mario Tavarez](https://github.com/mariotavarez)
