# HomeViz

A browser app for laying out a home, furnishing it, and checking finishes (tiles, patterns, paint, countertops, fabrics) in 3D under different lighting.

Built with plain JavaScript, Three.js and Vite. Everything is metric: plans are stored in cm, lengths are shown in m and areas in m².

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static build in dist/
```

## What you can do

| Area | Features |
|---|---|
| **Floor plan (2D)** | Draw rectangular rooms, polygon rooms or free walls. Snapping works to the grid, to wall corners and to 45° angles; hold **Shift** while drawing to lock to 45° steps, **Alt** to ignore snapping. Walls are split automatically at T-junctions, so each segment can take its own finish. Open-plan zones are rooms without walls, e.g. a kitchen area inside a living room. You can drag wall corners and whole walls, reshape rooms, and edit lengths as numbers. |
| **Multi-select & stretch** | Drag a rectangle over the plan to select everything inside; **Shift**+click adds or removes one thing (including a single corner), **Ctrl+A** selects all. Dragging any selected thing moves the whole selection: walls with both corners selected move as a block, walls with one selected corner stretch, and room outlines, doors, windows and furniture follow. **Shift** while dragging locks to one axis. Arrow keys nudge, and Delete removes everything selected. |
| **Doors & windows** | 7 door styles (interior, entry, French glass, double, sliding patio, pocket, open passage) and 7 window styles (casement, single, sliding, picture, divided lites, frosted, floor-to-ceiling). Each has editable width, height, sill, swing side and hinge side. |
| **Furniture** | About 120 simple parametric items across living, dining, kitchen, bedroom, bathroom, office, lighting, decor and utility (stairs, AC units, water heaters…). They snap to walls, and you can rotate, resize, duplicate and nudge them. Every item has named finish *slots* (upholstery, wood, cabinet fronts, countertop, metal, …). |
| **Materials** | About 335 procedural, real-scale materials: ~45 paint colours, wood floors (planks, herringbone, chevron, parquet, bamboo, cork), carpets, porcelain, stone, marble, terrazzo, cement/encaustic tiles, hexagon, penny, fish-scale, zellige, subway, kit-kat, brick, fluted and shaker panelling, Venetian plaster, grasscloth, wallpapers, countertops, cabinet finishes, fabrics, rugs, metals and glass. The pattern editor lets you change tile size, grout width and colour, colour mixes, surface type and gloss. |
| **Your own tiles** | *Materials → Tile from photo*: take or upload a photo and drag four corners onto one tile (perspective is corrected). Then enter its real size in cm and choose a repeat (grid, half offset, mirror, rotate, random rotation). |
| **Finish rules** | Each room has floor, wall and ceiling finishes, plus an optional tiled band: a backsplash behind counters only, a wainscot, or a shower-height band. Any wall side can override these. Furniture takes global finishes from the Styles tab unless an item overrides a slot. |
| **Styles** | 10 whole-home presets (Scandinavian, Japandi, Industrial, Mediterranean, Moody modern, Boho, Classic Parisian, Coastal, Mid-century, Modern farmhouse). |
| **Surroundings** | 9 outdoor scenes seen through the windows and in orbit view: Garden, Suburban, Urban street, City centre, Forest, Seaside, Mountains, Desert and a neutral Studio backdrop. Buildings light up at night. |
| **3D** | Orbit, or walk (first person, with wall collision). Lighting presets: Day, Sunset, Overcast and Night. Bulb colour temperature runs from 2200 K to 6500 K. There are controls for brightness, exposure, sun direction and tone mapping (Neutral by default, for faithful colours). You can also cut walls at 1.2 m, hide ceilings, and set how far doors are open. **Compare** renders the same view under 4 lighting setups side by side. Clicking any surface in 3D selects it for editing. |
| **Workspace** | Resizable, collapsible side panels (`[` / `]`), resizable split between plan and 3D, a status bar with cursor position, snap and zoom, and remembered layout and viewing preferences. |
| **Files** | Autosave, named saves in the browser, and JSON export/import. |

## Samples

* **1+1 apartment** (about 56 m²): open kitchen with island, living room, bedroom, bathroom and entry
* **Studio** (about 33 m²): kitchenette and shower room
* **2+1 family apartment** (about 88 m²): separate kitchen, laundry and two bedrooms
* **Blank canvas**

## Code map

```
src/
  main.js                 bootstrap
  store.js                plan state, undo/redo, persistence
  editor2d.js             canvas floor-plan editor
  view3d.js               three.js scene, lighting, orbit/walk, picking
  scenery.js              outdoor surroundings (ground, buildings, trees, water, panorama)
  plan/model.js           walls/rooms/openings/items + finish resolution
  plan/samples.js         sample plans
  plan/themes.js          style presets
  materials/patterns.js   procedural seamless pattern renderer (real scale)
  materials/library.js    built-in materials (+ library_more.js)
  materials/textures.js   material → THREE material cache, thumbnails
  catalog/items.js        furniture catalogue (2D symbols + 3D builders)
  catalog/items_more.js   extended catalogue
  catalog/openings3d.js   doors and windows
  ui/panels.js            sidebars, properties, 3D toolbar
  ui/materialsUI.js       material picker, pattern editor, photo-tile tool
  ui/layout.js            panel resizing/collapsing, status bar, plan overlay
  ui/menu.js, icons.js    dropdown menus, popovers, SVG icon set
```

## Notes on lighting

Interior lighting is approximate. Real-time rendering has no global illumination, so the app adds the following:

* Area lights at each window for daylight.
* A hemisphere fill light.
* A small bounce term tinted by the bulb colour.

Ceiling lights come from room area (about 140 lm/m², adjustable per room) and cast shadows, so light doesn't leak through walls. Treat colours as a guide to how finishes relate to each other under warm and cool light, not as a physically exact render.
