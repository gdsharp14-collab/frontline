# Earth map tools

- `provinces.py`: the provinces (which countries each one covers), their cities (name, longitude, latitude, size `s` / `l` / `c`), named regions without a city, the home provinces, and sea links the automatic search misses.
- `make_map.py`: builds the map from Natural Earth's 1:50m country shapes (public domain):
  `python3 make_map.py ne_50m_admin_0_countries.geojson earth.json [preview.png]`
  (needs `numpy`, `shapely`, and `pillow` for the preview). Download the shapes from
  https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson
- The contents of `earth.json` go into `index.html` as `const EARTH=...;` (one line near the top of the game script).
- `balance.js`: plays computer-only games on the map in `index.html`: `node tools/earthmap/balance.js 200`.
