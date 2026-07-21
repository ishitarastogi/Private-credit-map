# Private Credit Map — Explorer (v1)

An open, interactive map of the tokenized private credit ecosystem. Built with React + Vite + React Flow (@xyflow/react).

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

- **Ecosystem** — "Private Credit Ecosystem" map. Clusters of logo circles grouped by layer, no clutter. Hover a circle for its name, click for details, click a layer label for its explanation.
- **Explorer** — the centerpiece. A real interactive node-edge graph (React Flow). Seven layer columns, one node per project, one line per real relationship. Click a node to isolate its connections and open a detail drawer. Pan, zoom, minimap, search, chain filter, layer toggles, show/hide all links, and a Trace JAAA shortcut.
- **Directory** — category cards plus a sortable, searchable table of every project.
- **Glossary** — plain-language definitions (private credit, corporate credit, ABF, tranches, CLO, oracles, and more).

## Where to edit

All content lives in `src/data/` — you do not touch components to add a project:

- `src/data/layers.js` — the seven layers and their descriptions.
- `src/data/projects.js` — every node. Add one object to the array with `id`, `name`, `layer`, `chains`, `what`, and `conns` (ids it links to). Edges draw automatically, both directions.
- `src/data/glossary.js` — glossary terms grouped by theme.
- `src/data/links.js` — website + X handle per project. The Explorer derives each project's logo from its website favicon; if a site has none, the circle shows the project's initials. To use exact logos, drop image files in `public/logos/<id>.png` and point the LogoNode at them.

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
            ├── Explorer.jsx        # the React Flow graph: canvas, filters, highlight logic
            ├── graphLayout.js      # turns projects/conns into positioned nodes + deduped edges
            ├── ProjectNode.jsx     # a single graph node
            ├── LayerHeaderNode.jsx # the column header per layer (with info tooltip)
            └── DetailDrawer.jsx    # slide-in detail panel
```

## v2 ideas

- Live TVL / yield from RWA.xyz and DefiLlama, refreshed on a schedule.
- Per-project source links and launch dates.
- A saved-view / permalink so a selected project is shareable by URL.
- Export the current filtered view to CSV.
- A force-directed "graph mode" toggle alongside the layered "stack mode".
