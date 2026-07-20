# Private Credit Map — Explorer (v1)

An open, interactive map of the tokenized private credit ecosystem. Built with React + Vite.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## What's inside

Four sections (left sidebar):

- **Ecosystem** — the overview. The factory-line explanation, the seven layers, and the JAAA worked example.
- **Explorer** — the centerpiece. Projects arranged as a 7-layer stack. Click any card to light up its connections across layers and open a detail drawer. Filter by layer and chain, search, or trace the JAAA flow.
- **Directory** — category cards plus a sortable, searchable table of every project.
- **Glossary** — plain-language definitions (private credit, corporate credit, ABF, tranches, CLO, oracles, and more).

## Where to edit

All content lives in `src/data/` — you do not touch components to add a project:

- `src/data/layers.js` — the seven layers and their descriptions.
- `src/data/projects.js` — every node. Add one object to the array with `id`, `name`, `layer`, `chains`, `what`, and `conns` (ids it links to). Edges draw automatically, both directions.
- `src/data/glossary.js` — glossary terms grouped by theme.

Design tokens (colors, layer palette, fonts) are in `src/styles/tokens.css`.

## Folder structure

```
private-credit-map/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   ├── tokens.css        # colors, layer palette, type scale
    │   └── global.css        # all component styles, organized by section
    ├── data/
    │   ├── layers.js         # the 7 layers
    │   ├── projects.js       # every project + connection edges
    │   └── glossary.js       # glossary terms
    └── components/
        ├── Sidebar.jsx
        ├── Ecosystem.jsx
        ├── Directory.jsx
        ├── Glossary.jsx
        └── Explorer/
            ├── Explorer.jsx      # map + filters + connection engine + drawer
            ├── LayerBand.jsx     # one horizontal layer
            ├── ProjectCard.jsx   # a single project card
            └── DetailDrawer.jsx  # slide-in detail panel
```

## v2 ideas

- Live TVL / yield from RWA.xyz and DefiLlama, refreshed on a schedule.
- Per-project source links and launch dates.
- A saved-view / permalink so a selected project is shareable by URL.
- Export the current filtered view to CSV.
- A force-directed "graph mode" toggle alongside the layered "stack mode".
