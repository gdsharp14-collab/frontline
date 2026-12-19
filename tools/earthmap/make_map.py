"""Builds the Earth map for Warsea Conquest.

Usage: python3 make_map.py <ne_50m_admin_0_countries.geojson> <out.json> [preview.png]

Country shapes come from Natural Earth (public domain), 1:50m countries:
https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson

The world is drawn on a grid of small square cells (half a degree), countries are grouped into the
provinces listed in provinces.py, each province is split into sub-regions grown from its cities, and the
borders between regions are traced, simplified and written out as compact chains for index.html.
"""
import sys, json, math, heapq
from collections import deque, defaultdict
import numpy as np
import shapely
from shapely.geometry import shape
from provinces import P, LINKS, DROP

CS = 0.5                      # cell size, in projected degrees
X0, X1 = -169.0, 191.0        # longitudes (shifted so Chukotka sits next to the rest of Russia)
Y0, Y1 = 80.0, -56.0          # latitudes, top to bottom
W = int((X1 - X0) / CS)
H = int((Y0 - Y1) / CS)
UNIT = 3                      # map units per cell in the game
MIN_PART = 5                  # land pieces smaller than this many cells are dropped
SEA_D = 4                     # automatic sea links across water up to this many cells

# ---- projection: plain longitude/latitude, with Europe enlarged ----
FE_C = (14.0, 50.0)           # centre of the enlargement
FE_R = 26.0                   # radius in degrees
FE_M = 1.65                   # enlargement at the centre


def fe_fwd_r(r):
    if r >= FE_R:
        return r
    u = r / FE_R
    return r * (1 + (FE_M - 1) * (1 - u) ** 2)


_rt = np.linspace(0, FE_R, 4001)
_rp = np.array([fe_fwd_r(r) for r in _rt])


def proj(lon, lat):
    if lon < X0:
        lon += 360
    dx, dy = lon - FE_C[0], lat - FE_C[1]
    r = math.hypot(dx, dy)
    if 0 < r < FE_R:
        k = fe_fwd_r(r) / r
        dx, dy = dx * k, dy * k
    return FE_C[0] + dx, FE_C[1] + dy


def unproj_grid(X, Y):
    dx, dy = X - FE_C[0], Y - FE_C[1]
    rp = np.hypot(dx, dy)
    r = np.interp(rp, _rp, _rt)
    k = np.where((rp > 0) & (rp < FE_R), r / np.maximum(rp, 1e-9), 1.0)
    lon = FE_C[0] + dx * k
    lat = FE_C[1] + dy * k
    lon = np.where(lon > 180, lon - 360, lon)
    return lon, lat


def cell_of(lon, lat):
    X, Y = proj(lon, lat)
    return int((Y0 - Y) / CS), int((X - X0) / CS)


def main():
    src, out = sys.argv[1], sys.argv[2]
    png = sys.argv[3] if len(sys.argv) > 3 else None
    gj = json.load(open(src))
    xs = X0 + (np.arange(W) + 0.5) * CS
    ys = Y0 - (np.arange(H) + 0.5) * CS
    XX, YY = np.meshgrid(xs, ys)
    LON, LAT = unproj_grid(XX, YY)

    codes = []
    country = np.full((H, W), -1, np.int32)
    for f in gj['features']:
        c = f['properties']['ADM0_A3']
        if c in DROP:
            continue
        g = shape(f['geometry'])
        minx, miny, maxx, maxy = g.bounds
        m = (LON >= minx - 0.01) & (LON <= maxx + 0.01) & (LAT >= miny - 0.01) & (LAT <= maxy + 0.01)
        if not m.any():
            continue
        iy, ix = np.nonzero(m)
        inside = shapely.contains_xy(g, LON[iy, ix], LAT[iy, ix])
        if not inside.any():
            continue
        ci = len(codes)
        codes.append(c)
        country[iy[inside], ix[inside]] = ci
    # Aleutian islands at the far side of the map belong to nobody
    ci_usa = codes.index('USA')
    country[(country == ci_usa) & (XX > 150)] = -1
    # French Guiana is part of France in the source data; it goes with Brazil here
    codes.append('GUF')
    country[(country == codes.index('FRA')) & (LON < -20)] = len(codes) - 1
    # Svalbard and other far-north islands off Europe
    country[(country == codes.index('NOR')) & (LAT > 74)] = -1
    country[(country == codes.index('RUS')) & (LAT > 77)] = -1

    # ---- provinces ----
    by_c = defaultdict(list)
    for pi, p in enumerate(P):
        for c in p['cc']:
            by_c[c].append(pi)
    # a province's seed can be one (lon, lat) or a list of them (for provinces made from several areas)
    seeds = [[proj(*q) for q in (p['seed'] if isinstance(p['seed'], list) else [p['seed']])] for p in P]
    prov = np.full((H, W), -1, np.int32)
    unassigned = defaultdict(int)
    for ci, c in enumerate(codes):
        m = country == ci
        if not m.any():
            continue
        ps = by_c.get(c, [])
        if not ps:
            unassigned[c] += int(m.sum())
            continue
        if len(ps) == 1:
            prov[m] = ps[0]
        else:
            iy, ix = np.nonzero(m)
            best = None
            for pi in ps:
                d = np.minimum.reduce([(XX[iy, ix] - q[0]) ** 2 + (YY[iy, ix] - q[1]) ** 2 for q in seeds[pi]])
                if best is None:
                    best, arg = d, np.full(len(iy), pi)
                else:
                    sel = d < best
                    best = np.where(sel, d, best)
                    arg = np.where(sel, pi, arg)
            prov[iy, ix] = arg
    if unassigned:
        print('countries not in any province (dropped):', dict(unassigned), file=sys.stderr)

    # drop tiny islands
    seen = np.zeros((H, W), bool)
    for y in range(H):
        for x in range(W):
            if prov[y, x] < 0 or seen[y, x]:
                continue
            pi = prov[y, x]
            comp = [(y, x)]
            seen[y, x] = True
            q = deque(comp)
            while q:
                cy, cx = q.popleft()
                for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                    if 0 <= ny < H and 0 <= nx < W and not seen[ny, nx] and prov[ny, nx] == pi:
                        seen[ny, nx] = True
                        comp.append((ny, nx))
                        q.append((ny, nx))
            if len(comp) < MIN_PART:
                for cy, cx in comp:
                    prov[cy, cx] = -1

    # ---- sub-regions: grown from the cities, then from evenly spread extra seeds ----
    reg = np.full((H, W), -1, np.int32)
    regions = []
    for pi, p in enumerate(P):
        cells = np.argwhere(prov == pi)
        if len(cells) == 0:
            sys.exit('province %s has no land' % p['n'])
        cset = set(map(tuple, cells))
        city_seeds = []
        for (nm, lon, lat, size) in p['cities']:
            cy, cx = cell_of(lon, lat)
            if (cy, cx) not in cset:
                d = (cells[:, 0] - cy) ** 2 + (cells[:, 1] - cx) ** 2
                j = int(d.argmin())
                if d[j] > 16:
                    print('warning: city %s is %.1f cells from %s' % (nm, math.sqrt(d[j]), p['n']), file=sys.stderr)
                cy, cx = map(int, cells[j])
            city_seeds.append((cy, cx))
        sd = list(city_seeds)
        for (nm, lon, lat) in p['x']:
            cy, cx = cell_of(lon, lat)
            if (cy, cx) not in cset:
                d = (cells[:, 0] - cy) ** 2 + (cells[:, 1] - cx) ** 2
                j = int(d.argmin())
                if d[j] > 16:
                    print('warning: region %s is %.1f cells from %s' % (nm, math.sqrt(d[j]), p['n']), file=sys.stderr)
                cy, cx = map(int, cells[j])
            sd.append((cy, cx))
        lab = grow(cells, cset, sd)
        fixed = len(city_seeds)
        base = len(regions)
        for k in range(len(sd)):
            regions.append(dict(p=pi, city=(p['cities'][k] if k < fixed else None), seed=sd[k],
                                name=(p['cities'][k][0] if k < fixed else p['x'][k - fixed][0])))
        for c, l in lab.items():
            reg[c] = base + l

    # ---- region adjacency over land ----
    adj = defaultdict(int)
    for y in range(H):
        for x in range(W):
            a = reg[y, x]
            if a < 0:
                continue
            for ny, nx in ((y + 1, x), (y, x + 1)):
                if ny < H and nx < W:
                    b = reg[ny, nx]
                    if b >= 0 and b != a:
                        adj[(min(a, b), max(a, b))] += 1
    land = {k for k in adj}

    # ---- automatic sea links: short crossings between regions not already touching ----
    src_r = np.full((H, W), -1, np.int32)
    src_c = {}
    dist = np.full((H, W), 99, np.int32)
    q = deque()
    for y in range(H):
        for x in range(W):
            if reg[y, x] >= 0:
                src_r[y, x] = reg[y, x]
                src_c[(y, x)] = (y, x)
                dist[y, x] = 0
                q.append((y, x))
    sea = {}
    while q:
        y, x = q.popleft()
        for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if not (0 <= ny < H and 0 <= nx < W):
                continue
            if src_r[ny, nx] < 0:
                if dist[y, x] < SEA_D:
                    src_r[ny, nx] = src_r[y, x]
                    src_c[(ny, nx)] = src_c[(y, x)]
                    dist[ny, nx] = dist[y, x] + 1
                    q.append((ny, nx))
            elif src_r[ny, nx] != src_r[y, x]:
                a, b = src_r[y, x], src_r[ny, nx]
                key = (min(a, b), max(a, b))
                if key in land:
                    continue
                d = dist[y, x] + dist[ny, nx] + 1
                if d > SEA_D + 1:
                    continue
                ca, cb = src_c[(y, x)], src_c[(ny, nx)]
                if a > b:
                    ca, cb = cb, ca
                if key not in sea or sea[key][0] > d:
                    sea[key] = (d, ca, cb)
    links = []
    for (a, b), (d, ca, cb) in sorted(sea.items()):
        links.append([int(a), int(b), (int(ca[0]), int(ca[1])), (int(cb[0]), int(cb[1])), 0])
    for (pa, pb) in LINKS:
        ra, ca = nearest_region(reg, *cell_of(*pa))
        rb, cb = nearest_region(reg, *cell_of(*pb))
        key = (min(ra, rb), max(ra, rb))
        if ra == rb or key in land or any((l[0], l[1]) == key for l in links):
            print('note: manual link %s-%s not needed' % (pa, pb), file=sys.stderr)
            continue
        if ra > rb:
            ra, rb, ca, cb = rb, ra, cb, ca
        wrap = 1 if abs(ca[1] - cb[1]) > W / 2 else 0
        links.append([int(ra), int(rb), ca, cb, wrap])

    # ---- check every region can reach every other ----
    nb = defaultdict(set)
    for (a, b) in land:
        nb[a].add(b); nb[b].add(a)
    for l in links:
        nb[l[0]].add(l[1]); nb[l[1]].add(l[0])
    comp = {0}
    q = deque([0])
    while q:
        a = q.popleft()
        for b in nb[a]:
            if b not in comp:
                comp.add(b); q.append(b)
    if len(comp) != len(regions):
        miss = [i for i in range(len(regions)) if i not in comp]
        print('NOT CONNECTED:', [(P[regions[i]['p']]['n'], regions[i]['seed']) for i in miss], file=sys.stderr)

    # ---- names, label points ----
    for i, r in enumerate(regions):
        cells = np.argwhere(reg == i)
        r['n_cells'] = len(cells)
        r['label'] = label_point(reg, i, cells)
    # ---- borders: chains of cell edges between two labels, split at junctions ----
    chains = trace_chains(reg)
    rings = assemble_rings(chains, len(regions))

    # ---- output ----
    def enc(pts):
        # first point absolute (two numbers), then deltas as single characters
        out = []
        px, py = pts[0]
        for (x, y) in pts[1:]:
            dx, dy = x - px, y - py
            out.append(encd(dx) + encd(dy))
            px, py = x, y
        return [pts[0][0], pts[0][1], ''.join(out)]

    J = dict(
        unit=UNIT, w=W, h=H,
        provinces=[dict(n=p['n'], s=p.get('start', -1)) for p in P],
        regions=[dict(n=r['name'], p=r['p'], x=r['label'][1], y=r['label'][0],
                      **({'c': [r['city'][0], r['city'][3]]} if r['city'] else {})) for r in regions],
        adj=sorted([a, b] for (a, b) in land),
        links=[[l[0], l[1], l[2][1] + 0.5, l[2][0] + 0.5, l[3][1] + 0.5, l[3][0] + 0.5, l[4]] for l in links],
        chains=[[a, b] + enc(pts) for (a, b, pts) in chains],
        rings=rings,
    )
    s = json.dumps(J, ensure_ascii=False, separators=(',', ':'), default=lambda o: o.item())
    open(out, 'w').write(s)
    print('provinces %d, regions %d, cities %d, land borders %d, sea links %d, chains %d, %d KB' % (
        len(P), len(regions), sum(1 for r in regions if r['city']), len(land), len(links), len(chains), len(s) // 1024), file=sys.stderr)
    sizes = sorted((r['n_cells'], r['name']) for r in regions)
    print('smallest regions:', sizes[:8], file=sys.stderr)
    print('largest regions:', sizes[-5:], file=sys.stderr)
    if png:
        preview(png, reg, regions, links, chains)


ALPH = ''.join(chr(c) for c in range(35, 127) if chr(c) not in '\\`<')  # no quotes, backslash or <


def encd(d):
    h = len(ALPH) // 2 - 1
    if -h <= d <= h:
        return ALPH[d + h]
    # rare big jump: '!' then two characters
    v = d + 4000
    return '!' + ALPH[v // len(ALPH)] + ALPH[v % len(ALPH)]


def grow(cells, cset, seeds):
    """Geodesic split of one province's cells between seeds (8-neighbour Dijkstra); unreachable
    pieces (islands) go to the nearest seed in a straight line."""
    lab = {}
    dist = {}
    pq = []
    for k, s in enumerate(seeds):
        dist[s] = 0.0
        lab[s] = k
        heapq.heappush(pq, (0.0, s, k))
    while pq:
        d, c, k = heapq.heappop(pq)
        if dist.get(c, 1e18) < d or lab.get(c) != k:
            continue
        y, x = c
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                if not dy and not dx:
                    continue
                n = (y + dy, x + dx)
                if n not in cset:
                    continue
                nd = d + (1.4142 if dy and dx else 1.0)
                if nd < dist.get(n, 1e18):
                    dist[n] = nd
                    lab[n] = k
                    heapq.heappush(pq, (nd, n, k))
    for c in cset:
        if c not in lab:
            lab[c] = min(range(len(seeds)), key=lambda k: (c[0] - seeds[k][0]) ** 2 + (c[1] - seeds[k][1]) ** 2)
    return lab


def nearest_region(reg, cy, cx):
    best = None
    for r in range(0, 40):
        for y in range(max(0, cy - r), min(H, cy + r + 1)):
            for x in range(max(0, cx - r), min(W, cx + r + 1)):
                if reg[y, x] >= 0:
                    d = (y - cy) ** 2 + (x - cx) ** 2
                    if best is None or d < best[0]:
                        best = (d, int(reg[y, x]), (int(y), int(x)))
        if best:
            return best[1], best[2]
    raise SystemExit('no region near %s' % ((cy, cx),))


def label_point(reg, i, cells):
    """Deepest cell of the region's largest piece (farthest from its edge)."""
    cset = set(map(tuple, cells))
    # largest piece
    seen, best = set(), []
    for c in cset:
        if c in seen:
            continue
        comp, q = [c], deque([c])
        seen.add(c)
        while q:
            y, x = q.popleft()
            for n in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if n in cset and n not in seen:
                    seen.add(n); comp.append(n); q.append(n)
        if len(comp) > len(best):
            best = comp
    piece = set(best)
    d = {}
    q = deque()
    for (y, x) in piece:
        if any(n not in piece for n in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1))):
            d[(y, x)] = 1
            q.append((y, x))
    while q:
        y, x = q.popleft()
        for n in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if n in piece and n not in d:
                d[n] = d[(y, x)] + 1
                q.append(n)
    my = sum(c[0] for c in piece) / len(piece)
    mx = sum(c[1] for c in piece) / len(piece)
    top = max(d.values())
    # among the deepest cells (allowing a little slack), the one nearest the middle of the piece
    cand = [c for c, v in d.items() if v >= top - 1]
    y, x = min(cand, key=lambda c: (c[0] - my) ** 2 + (c[1] - mx) ** 2)
    return (y + 0.5, x + 0.5)


def L(reg, y, x):
    if 0 <= y < H and 0 <= x < W:
        return int(reg[y, x])
    return -1


def trace_chains(reg):
    # boundary edges between corners (vy, vx); each edge knows the labels on its two sides
    edges = {}  # frozenset of 2 corners -> (labA, labB)
    inc = defaultdict(list)
    for y in range(H + 1):
        for x in range(W):
            a, b = L(reg, y - 1, x), L(reg, y, x)
            if a != b:
                e = ((y, x), (y, x + 1))
                edges[e] = (min(a, b), max(a, b))
                inc[e[0]].append(e); inc[e[1]].append(e)
    for y in range(H):
        for x in range(W + 1):
            a, b = L(reg, y, x - 1), L(reg, y, x)
            if a != b:
                e = ((y, x), (y + 1, x))
                edges[e] = (min(a, b), max(a, b))
                inc[e[0]].append(e); inc[e[1]].append(e)

    def junction(v):
        if len(inc[v]) != 2:
            return True
        e1, e2 = inc[v]
        return edges[e1] != edges[e2]

    used = set()
    chains = []

    def walk(v, e):
        pair = edges[e]
        pts = [v]
        while True:
            used.add(e)
            w = e[1] if e[0] == v else e[0]
            pts.append(w)
            if junction(w):
                break
            nxt = [f for f in inc[w] if f not in used and edges[f] == pair]
            if not nxt:
                break
            v, e = w, nxt[0]
        return pair, pts

    for v in list(inc):
        if junction(v):
            for e in inc[v]:
                if e not in used:
                    pair, pts = walk(v, e)
                    chains.append((pair, pts))
    for e in list(edges):
        if e not in used:
            pair, pts = walk(e[0], e)
            chains.append((pair, pts))
    out = []
    for (a, b), pts in chains:
        sp = simplify(pts)
        out.append((a, b, [(p[1], p[0]) for p in sp]))  # (x, y) in cells
    return out


def simplify(pts, tol=0.75):
    closed = pts[0] == pts[-1]
    if closed:
        # split a loop at its farthest point so both halves keep their ends
        far = max(range(len(pts)), key=lambda i: (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2)
        a = dp(pts[:far + 1], tol)
        b = dp(pts[far:], tol)
        return a + b[1:]
    return dp(pts, tol)


def dp(pts, tol):
    if len(pts) < 3:
        return pts
    (y1, x1), (y2, x2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    L2 = dx * dx + dy * dy
    best, bi = -1, 0
    for i in range(1, len(pts) - 1):
        y, x = pts[i]
        if L2 == 0:
            d = math.hypot(x - x1, y - y1)
        else:
            d = abs(dy * (x - x1) - dx * (y - y1)) / math.sqrt(L2)
        if d > best:
            best, bi = d, i
    if best <= tol:
        return [pts[0], pts[-1]]
    return dp(pts[:bi + 1], tol)[:-1] + dp(pts[bi:], tol)


def assemble_rings(chains, n):
    """For each region, closed rings as lists of chain numbers; a negative number (-(i+1)) means
    the chain is walked backwards."""
    per = defaultdict(list)
    for i, (a, b, pts) in enumerate(chains):
        for r in (a, b):
            if r >= 0:
                per[r].append(i)
    rings = []
    for r in range(n):
        ids = per[r]
        at = defaultdict(list)
        for i in ids:
            pts = chains[i][2]
            at[pts[0]].append(i)
            at[pts[-1]].append(i)
        used = set()
        rr = []
        for i in ids:
            if i in used:
                continue
            ring = [i]
            used.add(i)
            start = chains[i][2][0]
            end = chains[i][2][-1]
            guard = 0
            while end != start and guard < 10000:
                guard += 1
                nxt = [j for j in at[end] if j not in used]
                if not nxt:
                    print('warning: open ring in region', r, file=sys.stderr)
                    break
                j = nxt[0]
                used.add(j)
                if chains[j][2][0] == end:
                    ring.append(j)
                    end = chains[j][2][-1]
                else:
                    ring.append(-(j + 1))
                    end = chains[j][2][0]
            rr.append(ring)
        rings.append(rr)
    return rings


def preview(png, reg, regions, links, chains):
    from PIL import Image, ImageDraw
    S = 3
    img = Image.new('RGB', (W * S, H * S), (16, 40, 61))
    px = img.load()
    import colorsys
    cols = []
    for i, r in enumerate(regions):
        h = (r['p'] * 0.618) % 1
        l = 0.42 + 0.08 * (i % 3)
        cols.append(tuple(int(255 * v) for v in colorsys.hls_to_rgb(h, l, 0.45)))
    arr = np.zeros((H, W, 3), np.uint8)
    arr[:] = (16, 40, 61)
    for i, c in enumerate(cols):
        arr[reg == i] = c
    img = Image.fromarray(arr).resize((W * S, H * S), Image.NEAREST)
    d = ImageDraw.Draw(img)
    for (a, b, pts) in chains:
        same = a >= 0 and b >= 0 and regions[a]['p'] == regions[b]['p']
        col = (0, 0, 0) if not same else (60, 60, 60)
        d.line([(x * S, y * S) for x, y in pts], fill=col, width=2 if not same else 1)
    for l in links:
        (ay, ax), (by, bx) = l[2], l[3]
        d.line([((ax + .5) * S, (ay + .5) * S), ((bx + .5) * S, (by + .5) * S)], fill=(255, 255, 255), width=1)
    for r in regions:
        y, x = r['label']
        if r['city']:
            col = (255, 210, 60) if r['city'][3] == 'c' else (255, 255, 255)
            rad = 4 if r['city'][3] != 's' else 2.5
            d.ellipse([x * S - rad, y * S - rad, x * S + rad, y * S + rad], fill=col)
        d.text((x * S + 4, y * S - 4), r['name'][:14], fill=(255, 255, 255))
    img.save(png)


if __name__ == '__main__':
    main()
