# Model asset manifest (Amanverse)

Every 3D asset in the game world is **procedural**: built in code from
three.js primitives and styled with toon shading and ink outlines. Nothing is
downloaded, so there are no third-party licences or attribution duties.

| Asset | File | Source | Licence | Notes |
|---|---|---|---|---|
| Player character (Aman) | `src/world/three/Avatar.tsx` | Original, procedural | Yours | Procedural idle, walk, run, jump and typing animations. No Mixamo rig. |
| Campus buildings (9) | `src/world/three/Building.tsx` | Original, procedural | Yours | Brick mass, sandstone floor bands, instanced windows, entrance canopy, sign. |
| Trees, benches, street lights, fountain, amphitheatre, gate, boundary wall | `src/world/three/Campus.tsx` | Original, procedural | Yours | Trees are instanced (one draw call). |
| Sky with halftone dots | `src/world/three/Sky.tsx` | Original GLSL shader | Yours | |
| Project dioramas | `src/world/three/Dioramas.tsx` | Original, procedural | Yours | |
| Sign text font | drei `<Text>` default (Roboto via troika) | Google Fonts | Apache 2.0 | Loaded at runtime. |

## Why no Sketchfab, Mixamo or Poly Pizza models yet
Those sites need an account or a manual download, and every licence has to be
checked by a person. The world is built so a GLB can replace any procedural
piece later:
1. Put the file in `public/models/` (compress it with `npx gltf-transform optimize in.glb out.glb`).
2. Load it with drei's `useGLTF('/models/name.glb')` in place of the procedural mesh.
3. Add a row above with the source URL, author, licence and polygon count.

Good CC0 options to check first: Kenney (kenney.nl), Quaternius (quaternius.com), Poly Pizza CC0 filter.
