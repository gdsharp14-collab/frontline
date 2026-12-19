# 3D battle preview (sample, Dec 2026)

A look at what the autobattler could look like in 3D, in five switchable art styles (pick one with the Art style menu, or open the page with #mini, #toon, #table, #grit or #holo). Not part of the game yet.

- `engine.js` is the battle engine copied unchanged from `tester/index.html` (v0.11). The 3D page only draws what the engine decides, so results match the tester exactly.
- `lib/` holds three.js r170 (MIT licence, see `three-LICENSE.txt`) so the page needs no build step and no outside servers. It runs as plain files on GitHub Pages.
- All models, textures and effects are drawn in code (no image or model files).
