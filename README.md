# React Node Editor

> Visual drag-and-drop workflow builder built with React 19, TypeScript, and Tailwind CSS v4

![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square&logo=react)
![TypeScript 5.7](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS 4.1](https://img.shields.io/badge/Tailwind%20CSS-4.1-06B6D4?style=flat-square&logo=tailwindcss)
![Vite 6.2](https://img.shields.io/badge/Vite-6.2-646CFF?style=flat-square&logo=vite)

## Preview

![ Demo](.github/demo.gif)

---

## Features

- 🎨 **Dark-first UI** — polished `bg-gray-950` theme with violet/indigo accents
- 🧲 **Drag-and-drop palette** — drag node types from the sidebar directly onto the canvas
- 🔗 **Visual connections** — draw edges between nodes with smooth-step curves
- 🌿 **4 node categories** — Triggers, Actions, Conditions, and Outputs
- ✏️ **Live property editor** — click any node to edit its fields in the right panel
- 📤 **One-click JSON export** — downloads a complete `workflow.json` with nodes & edges
- 🗺️ **Minimap + controls** — zoom, pan, fit-view, and a color-coded minimap
- ⌨️ **Keyboard support** — Backspace to delete selected nodes, Shift for multi-select
- ⚡ **React 19 + Vite 6** — ultra-fast HMR and modern React APIs

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.0 | UI framework |
| TypeScript | 5.7 | Type safety |
| Vite | 6.2 | Build tool & dev server |
| Tailwind CSS | 4.1 | Utility-first styling |
| @xyflow/react | 12.x | Node graph / canvas engine |
| lucide-react | 0.344 | Icon set |
| clsx | 2.1 | Class merging utility |

---

## Quick Start

```bash
git clone https://github.com/mariotavarez/react-node-editor.git
cd react-node-editor
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Folder Structure

```
src/
├── atoms/                  # Primitive UI building blocks
│   ├── Button.tsx          # primary / ghost / danger variants + sm/md/lg sizes
│   ├── Badge.tsx           # colored pill (default, success, warning, error, info)
│   ├── Tooltip.tsx         # hover tooltip wrapper with 4 positions
│   └── IconButton.tsx      # square icon-only button
│
├── molecules/              # Combinations of atoms
│   ├── NodeTypeCard.tsx    # draggable card in the node palette sidebar
│   ├── PropertyRow.tsx     # labeled form field for the properties panel
│   └── Toolbar.tsx         # horizontal toolbar with optional separators
│
├── organisms/              # Complex, self-contained sections
│   ├── NodePalette.tsx     # left sidebar — collapsible categories of node types
│   ├── PropertiesPanel.tsx # right panel — selected node fields + empty state
│   ├── EditorCanvas.tsx    # @xyflow/react canvas with drop handling
│   └── TopBar.tsx          # header bar — branding, stats, zoom, export
│
├── templates/
│   └── EditorLayout.tsx    # structural layout: topbar + 3-column flex body
│
├── pages/
│   └── EditorPage.tsx      # root page — all state, handlers, ReactFlowProvider
│
├── nodes/                  # Custom @xyflow/react node components
│   ├── TriggerNode.tsx     # green header — Webhook / Schedule / Manual
│   ├── ActionNode.tsx      # blue header — HTTP Request / Transform / Filter
│   ├── ConditionNode.tsx   # amber header — If/Else / Switch / Wait (dual handles)
│   └── OutputNode.tsx      # purple header — Log / Notify / Webhook Response
│
├── data/
│   └── defaultFlow.ts      # 6-node example workflow with pre-wired edges
│
├── types/
│   └── index.ts            # shared TypeScript interfaces and types
│
├── App.tsx
├── main.tsx
└── index.css               # @import "tailwindcss" + @xyflow styles
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server at localhost:5173 |
| `npm run build` | Type-check then compile for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Lint source files with ESLint |

---

## License

MIT © [Mario Tavarez](https://github.com/mariotavarez)
