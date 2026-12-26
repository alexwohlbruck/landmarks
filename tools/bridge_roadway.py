#!/usr/bin/env python3
"""Survey the roadways, paths and tracks of bridges from lidar into catalog/roadways/.

    python3 tools/bridge_roadway.py [<landmark-id> ...] [--redo] [--ramps] [--dataset NAME] [--out DIR] [--jobs N]

For each landmark whose model is a bridge (all of them without ids), finds the
`bridge=*` highway and railway ways of OSM on it, joins them end to end, and
reads the height of the deck every 10 m from the newest USGS 3DEP point cloud
that shows it. Writes catalog/roadways/<landmark-id>.json, described under
"Roadway profiles" in docs/bridge-heights.md.

A deck is followed along its line: at each place the point cloud may show
several surfaces (the deck, a truss over it, a deck above, the water), and the
one chosen is where most returns lie that also continues the deck without a
grade no road has. Ways whose deck cannot be followed so, because another deck
hides it or no survey covers it, are listed under `unsurveyed` with the reason.
A deck hidden by the one above it is taken from that one where LEVELS has the
distance between the two, and from the lidar where it comes out from under it.

Needs the packages of tools/lidar.py: pip install -r tools/requirements.txt.
Nothing is kept on disk but the result.
"""
import argparse, glob, hashlib, io, json, math, os, re, sys, time, urllib.parse, urllib.request
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor, as_completed

import laspy
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import USER_AGENT, mercator  # noqa: E402

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
KEEP = None
OVERPASS = os.environ.get('OVERPASS_URL', 'https://overpass-api.de/api/interpreter')
BASE = 'https://s3-us-west-2.amazonaws.com/usgs-lidar-public/'
INDEX = 'https://raw.githubusercontent.com/hobuinc/usgs-lidar/master/boundaries/resources.geojson'
STEP = 10         # metres between places read
REACH = 1.75      # metres around a place whose returns are read: a lane, not the parapet
SPACING = 0.45    # metres between returns wanted; finer point-cloud tiles are not fetched
CLUSTER = 0.6     # metres of height without returns that part two surfaces
GRADE = 0.09      # steepest a deck runs
LEAST = 6         # returns that make a surface
FIT = 25          # metres either side a height is fitted over
OFF = 0.35        # metres a reading may lie off its neighbours' line
WHOLE = 0.6       # share of a way that must be read
STEEPEST = 0.12   # climb between two places that no deck has: the readings pass to another surface there
GAP = 60          # metres a deck is carried over unread, as under a gantry or cross-brace
UNDER = 9         # metres aside of an upper deck's line within which it hides a lower one
RAMPS = 300       # metres of ramp and approach followed on from a bridge's own ways
MAIN = 2500       # the same along the bridge's own carriageways, which are followed until they are on the ground
LINK = 100        # longest stretch not tagged as a bridge that is followed from one bridge to the next, as ramps are often mapped
BESIDE = 4        # the same for a path, which is narrower
SAME = 0.6        # metres within which a surface is that upper deck's

# Metres from an upper roadway down to the one it hides, as the bridge's
# generator records it: from drawings and photos, since lidar can't see it.
# By the start of the landmark's id.
LEVELS = {
    'bos-tobin-bridge': 9.9,
    'cin-brent-spence-bridge': 7.1,
    'cle-detroit-superior-bridge': 7.4,
    'niagara-whirlpool-rapids-bridge': 6.3,
    'nyc-george-washington-bridge': 8.4,
    'nyc-verrazzano-narrows-bridge': 7.3,
    'pdx-fremont-bridge': 9.5,
    'pit-fort-duquesne-bridge': 6.3,
    'sf-bay-bridge-west': 8.1,
}

# Layers OSM has wrong, by way, as the ways around them and the lidar show.
LAYERS = {
    16247690: 3,  # southern half of Brent Spence's upper roadway, which way/159588797 brings on layer 3
}

# Ways whose readings are not of their deck, and what they are of.
MISREAD = {
    1173588200: 'both places read the truss over the deck',
    1076039724: 'reads the truss over the deck, 20 m above it',
    348027805: 'reads the river, under the upper deck',
    688282979: 'built after the lidar was flown, which shows the river',
    846447659: 'reads the ground under it',
}

# Bridges newer than the lidar over them, which shows the river: by the start of the landmark's id.
UNBUILT = ('det-gordie-howe-bridge',)


def get(url, data=None, tries=5):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, data=data, headers={'User-Agent': USER_AGENT})
            return urllib.request.urlopen(req, timeout=300).read()
        except Exception as e:
            if getattr(e, 'code', 0) in (403, 404) or i == tries - 1:
                raise
            time.sleep(5 * (i + 1))


def overpass(query):
    """Elements a query finds. A busy server answers with a page instead: asked again after a pause."""
    kept = KEEP and os.path.join(KEEP, hashlib.sha256(query.encode()).hexdigest()[:16] + '.json')
    if kept and os.path.exists(kept):
        return json.load(open(kept))
    for wait in (1, 10, 30, 60, 120, 120):
        time.sleep(wait)
        try:
            found = json.loads(get(OVERPASS, urllib.parse.urlencode({'data': query}).encode(), 1))
            if 'remark' in found:
                raise ValueError(found['remark'])
            if kept:
                json.dump(found['elements'], open(kept, 'w'))
            return found['elements']
        except (OSError, ValueError) as e:
            print(f'  Overpass: {e}', file=sys.stderr, flush=True)
    sys.exit('Overpass does not answer; try again later')


# --- the ways on a bridge

def rings(el):
    lines = [el['geometry']] if 'geometry' in el else [m['geometry'] for m in el.get('members', []) if m.get('role') in ('outer', '') and 'geometry' in m]
    return [[(p['lon'], p['lat']) for p in line] for line in lines]


def inside(p, ring):
    hit = False
    for i in range(len(ring)):
        (x1, y1), (x2, y2) = ring[i - 1], ring[i]
        if (y1 > p[1]) != (y2 > p[1]) and p[0] < x1 + (p[1] - y1) * (x2 - x1) / (y2 - y1):
            hit = not hit
    return hit


def length(way):
    line = [(p['lon'], p['lat']) for p in way['geometry']]
    frame = Frame(*line[0])
    return frame.walk([frame.xy(p) for p in line], 1e9)[1][-1]


def ramps(mine, ways):
    """
    The roads and paths on bridges that lead on from a landmark's ways, end to
    end: its own carriageways to MAIN metres from them, everything else to RAMPS.
    A carriageway goes on in a way of its class and number, as long as only one does.
    """
    ends = lambda w: (w['nodes'][0], w['nodes'][-1])
    road = lambda w: (w['tags'].get('highway'), w['tags'].get('ref'), w['tags'].get('oneway')) if w['tags'].get('ref') else None
    # Metres from the landmark to a node: by any way, and by a road's own carriageway alone.
    reached = {n: 0.0 for w in mine for n in w['nodes']}
    along = {(n, road(w)): 0.0 for w in mine if road(w) for n in ends(w)}
    own, found, todo = {w['id'] for w in mine}, {}, [w for w in ways if kind_of(w['tags']) != 'rail']
    # The carriageways first, so that ramps leave them where they are, not at the end of a way round.
    while True:
        near = {}
        for w in todo:
            if road(w) is None or w['id'] in own or w['id'] in found:
                continue
            for n in ends(w):
                if (n, road(w)) in along:
                    near.setdefault((along[n, road(w)], n, road(w)), []).append(w)
        near = [(k, v[0]) for k, v in near.items() if len(v) == 1 and k[0] < MAIN]
        if not near:
            break
        (at, _, mark), way = min(near, key=lambda t: (t[0][0], t[1]['id']))
        found[way['id']] = way
        for n in ends(way):
            along[n, mark] = min(along.get((n, mark), math.inf), at + length(way))
            reached[n] = min(reached.get(n, math.inf), at + length(way))
    while True:
        # The nearest way not yet followed, so that each is reached the shortest way round.
        near = [(min(reached[n] for n in ends(w) if n in reached), w['id'], w) for w in todo
                if w['id'] not in own and w['id'] not in found and any(n in reached for n in ends(w))]
        near = [t for t in near if t[0] < RAMPS]
        if not near:
            return list(found.values())
        at, _, way = min(near)
        found[way['id']] = way
        for n in ends(way):
            reached[n] = min(reached.get(n, math.inf), at + length(way))


def bridge_ways(landmarks, follow=None):
    """OSM's bridge ways on each landmark, by its id; with `follow`, the ramps and approaches joined to them too, but for those it gives as another landmark's."""
    refs = sorted({r for l in landmarks for r in l.get('replaces', [])})
    found = {}
    for k in ('way', 'relation'):
        ids = [r.split('/')[1] for r in refs if r.startswith(k)]
        for i in range(0, len(ids), 60):
            for e in overpass(f'[out:json][timeout:120];{k}(id:{",".join(ids[i:i + 60])});out geom;'):
                found[f"{k}/{e['id']}"] = e
    areas, boxes, own_of = {}, {}, {}
    for l in landmarks:
        own = [found[r] for r in l.get('replaces', []) if r in found]
        outlines = [r for e in own if e.get('tags', {}).get('man_made') == 'bridge' for r in rings(e)]
        towers = [] if outlines else [r for e in own for r in rings(e)] or [[(l['lng'], l['lat'])]]
        areas[l['id']] = (outlines, towers)
        own_of[l['id']] = own
        pts = [p for r in outlines or towers for p in r]
        pad = 0.0002 if outlines else 0.0006
        if follow is not None:
            pad += MAIN / 80e3
        boxes[l['id']] = (min(p[1] for p in pts) - pad, min(p[0] for p in pts) - pad, max(p[1] for p in pts) + pad, max(p[0] for p in pts) + pad)
    ways, plain = {}, {}
    ids = [l['id'] for l in landmarks]
    for i in range(0, len(ids), 4):
        kinds = ['[highway][bridge][bridge!=no]', '[railway][bridge][bridge!=no]'] + (['[highway][!bridge][!tunnel][!area]'] if follow is not None else [])
        q = ''.join(f'way{k}({",".join(f"{v:.6f}" for v in boxes[n])});' for n in ids[i:i + 4] for k in kinds)
        for e in overpass(f'[out:json][timeout:120];({q});out geom;'):
            (ways if 'bridge' in e['tags'] else plain)[e['id']] = e
        print(f'  ways of {min(i + 4, len(ids))} of {len(ids)} bridges', file=sys.stderr, flush=True)
    bridged = {n for w in ways.values() for n in (w['nodes'][0], w['nodes'][-1])}
    ways.update((i, w) for i, w in plain.items() if w['nodes'][0] in bridged and w['nodes'][-1] in bridged and length(w) <= LINK)
    out = {}
    for name in ids:
        outlines, towers = areas[name]
        s, w, n, e = boxes[name]
        mine = []
        for way in ways.values():
            if way['id'] in plain:
                continue
            line = [(p['lon'], p['lat']) for p in way['geometry']]
            if not any(w <= x <= e and s <= y <= n for x, y in line) and (follow is not None or not outlines):
                continue
            frame = Frame(*line[0])
            pts = frame.walk([frame.xy(p) for p in line], 5)[0]
            if outlines:
                here = sum(any(inside(frame.lonlat(p), r) for r in outlines) for p in pts) / len(pts)
                if here < 0.5:
                    continue
            else:
                near = min(math.dist(p, frame.xy(q)) for p in pts for r in towers for q in r)
                if near > (30 if own_of[name] else 60):
                    continue
            if unread(way['tags']):
                continue
            mine.append(way)
        if follow is not None:
            others = {i for l, own in follow.items() if l != name for i in own}
            here = [v for v in ways.values() if v['id'] not in others and not unread(v['tags']) and any(w <= p['lon'] <= e and s <= p['lat'] <= n for p in v['geometry'])]
            mine += ramps(mine, here)
        out[name] = mine
    return out


def unread(tags):
    """Whether a bridge way has no deck to read: a closed line, a platform, or steps."""
    return ('highway' not in tags and tags.get('railway') in ('abandoned', 'razed', 'dismantled', 'proposed', 'platform')) or tags.get('highway') in ('proposed', 'steps', 'elevator', 'corridor')


def kind_of(tags):
    if 'highway' not in tags:
        return 'rail'
    return 'path' if tags['highway'] in ('footway', 'path', 'cycleway', 'pedestrian', 'bridleway', 'track') else 'road'


def layer_of(tags):
    try:
        return int(float(tags.get('layer', 1)))
    except ValueError:
        return 1


class Frame:
    """Metres east and north of a point; good to a millimetre in a metre over a bridge."""
    def __init__(self, lon, lat):
        self.lon, self.lat = lon, lat
        self.kx, self.ky = 111412.84 * math.cos(math.radians(lat)) - 93.5 * math.cos(3 * math.radians(lat)), 111132.954 - 559.822 * math.cos(2 * math.radians(lat))

    def xy(self, p):
        return ((p[0] - self.lon) * self.kx, (p[1] - self.lat) * self.ky)

    def lonlat(self, p):
        return (self.lon + p[0] / self.kx, self.lat + p[1] / self.ky)

    @staticmethod
    def walk(line, step):
        """Points along a line: its own, and others so that none is over `step` apart. With their distances along it."""
        pts, at = [line[0]], [0.0]
        for a, b in zip(line, line[1:]):
            d = math.dist(a, b)
            n = max(1, math.ceil(d / step))
            for i in range(1, n + 1):
                pts.append((a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n))
                at.append(at[-1] + d / n)
        return pts, at


def chains(ways):
    """Ways joined end to end where just two of a kind and layer meet: (kind, layer, way ids, nodes)."""
    layer_at = lambda w: LAYERS.get(w['id'], layer_of(w['tags']))
    ends = {}
    for w in ways:
        for n in {w['nodes'][0], w['nodes'][-1]}:
            ends.setdefault((kind_of(w['tags']), layer_at(w), n), []).append(w['id'])
    by_id, done, out = {w['id']: w for w in ways}, set(), []
    for w in ways:
        if w['id'] in done:
            continue
        kind, layer = kind_of(w['tags']), layer_at(w)
        ids, nodes, geo = [w['id']], list(w['nodes']), list(w['geometry'])
        done.add(w['id'])
        for _ in range(2):  # on from its end, then from its start
            while True:
                here = ends[(kind, layer, nodes[-1])]
                nxt = [i for i in here if i not in done]
                if len(here) != 2 or len(nxt) != 1:
                    break
                o = by_id[nxt[0]]
                n, g = (o['nodes'], o['geometry']) if o['nodes'][0] == nodes[-1] else (o['nodes'][::-1], o['geometry'][::-1])
                ids.append(o['id'])
                nodes += n[1:]
                geo += g[1:]
                done.add(o['id'])
            ids, nodes, geo = ids[::-1], nodes[::-1], geo[::-1]
        out.append({'kind': kind, 'layer': layer, 'ways': ids, 'line': [(p['lon'], p['lat']) for p in geo]})
    return out


# --- the point cloud

_index = None


def covering(lon, lat):
    """3DEP point clouds over a point, newest first."""
    global _index
    _index = _index or json.loads(get(INDEX))['features']
    found = []
    for f in _index:
        g = f['geometry']
        polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        if any(inside((lon, lat), p[0]) and not any(inside((lon, lat), h) for h in p[1:]) for p in polys):
            found.append(f['properties']['name'])
    return sorted(found, key=lambda n: (-year(n), n))


def year(name):
    """The last year in a survey's name. A pair like B23 is the year it was ordered, near enough."""
    t = [int(v) for v in re.findall(r'(?<!\d)(20\d\d)(?!\d)', name)] + [2000 + int(v) for v in re.findall(r'_[A-Z](\d\d)$', name)]
    return max(t or [0])


class Cloud:
    """One EPT point cloud, read around places."""
    def __init__(self, name):
        self.name = name
        self.ept = json.loads(get(f'{BASE}{name}/ept.json'))
        self.hier = json.loads(get(f'{BASE}{name}/ept-hierarchy/0-0-0-0.json'))
        b = self.ept['bounds']
        self.x0, self.y0, self.width = b[0], b[1], b[3] - b[0]

    def keys(self, centres, reach, k):
        """Tiles with a place in or near them, down to the spacing wanted."""
        out, todo = [], [((0, 0, 0, 0), np.arange(len(centres)))]
        while todo:
            (d, x, y, z), mine = todo.pop()
            key = f'{d}-{x}-{y}-{z}'
            if key not in self.hier:
                continue
            if self.hier[key] == -1:
                self.hier.update(json.loads(get(f'{BASE}{self.name}/ept-hierarchy/{key}.json')))
            if self.hier.get(key, 0) > 0:
                out.append(key)
            w = self.width / 2 ** (d + 1)
            if w * 2 / self.ept.get('span', 128) / k <= SPACING:
                continue
            for dx in (0, 1):
                for dy in (0, 1):
                    a, b = self.x0 + (2 * x + dx) * w, self.y0 + (2 * y + dy) * w
                    c = centres[mine]
                    near = (c[:, 0] > a - reach) & (c[:, 0] < a + w + reach) & (c[:, 1] > b - reach) & (c[:, 1] < b + w + reach)
                    if near.any():
                        todo += [((d + 1, 2 * x + dx, 2 * y + dy, 2 * z + dz), mine[near]) for dz in (0, 1)]
        return out

    def around(self, places):
        """The returns within REACH of each (lon, lat): arrays of (height, class)."""
        m = np.array([mercator(*p) for p in places])
        k = float(m[:, 2].mean())
        reach = REACH * k
        centres = m[:, :2]
        cell = 4 * reach
        cells = {}
        for i, (x, y) in enumerate(centres):
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    cells.setdefault((int(x // cell) + dx, int(y // cell) + dy), []).append(i)
        packed = {c: np.array(v) for c, v in cells.items()}
        found = [[] for _ in places]

        def read(key):
            las = laspy.read(io.BytesIO(get(f'{BASE}{self.name}/ept-data/{key}.laz')))
            x, y = np.asarray(las.x), np.asarray(las.y)
            code = (x // cell).astype(np.int64) * 10 ** 9 + (y // cell).astype(np.int64)
            keep = np.isin(code, wanted)
            c = np.asarray(las.classification)
            keep &= (c != 7) & (c != 18)
            return x[keep], y[keep], np.asarray(las.z)[keep], c[keep]

        wanted = np.array([a * 10 ** 9 + b for a, b in packed])
        with ThreadPoolExecutor(8) as pool:
            for x, y, z, c in pool.map(read, self.keys(centres, reach, k)):
                cx, cy = (x // cell).astype(np.int64), (y // cell).astype(np.int64)
                order = np.lexsort((cy, cx))
                x, y, z, c, cx, cy = (v[order] for v in (x, y, z, c, cx, cy))
                cut = np.flatnonzero((np.diff(cx) != 0) | (np.diff(cy) != 0)) + 1
                for lo, hi in zip(np.r_[0, cut], np.r_[cut, len(x)]):
                    if hi <= lo:
                        continue
                    for i in packed[(int(cx[lo]), int(cy[lo]))]:
                        near = (x[lo:hi] - centres[i, 0]) ** 2 + (y[lo:hi] - centres[i, 1]) ** 2 <= reach ** 2
                        if near.any():
                            found[i].append(np.stack([z[lo:hi][near], c[lo:hi][near]], 1))
        return [np.concatenate(f) if f else np.zeros((0, 2)) for f in found]


# --- following a deck

def surfaces(returns):
    """The surfaces the returns at a place show: (height, returns, whether the survey calls it ground or water)."""
    out = []
    # Water under a bridge that was down for rebuilding is not its deck.
    if len(returns):
        returns = returns[returns[:, 1] != 9]
    if len(returns) < LEAST:
        return out
    r = returns[np.argsort(returns[:, 0])]
    cut = np.flatnonzero(np.diff(r[:, 0]) > CLUSTER) + 1
    for part in np.split(r, cut):
        # A tall cluster is a truss or a wall with the deck in it: its densest half metre.
        z = part[:, 0]
        best = max(((np.searchsorted(z, h + 0.3) - i), i) for i, h in enumerate(z[:: max(1, len(z) // 200)]) for i in [np.searchsorted(z, h)])
        n, i = best
        if n < LEAST:
            continue
        low = np.isin(part[i:i + n, 1], (2, 9)).mean() > 0.5
        out.append((float(np.quantile(z[i:i + n], 0.35)), int(n), bool(low)))
    return out


def follow(options, at):
    """One surface at each place, or None: the cheapest path is through many returns, near where the last one leads."""
    skip = 1.2
    best = [(0.0, None, None)]  # (cost, place, option) of each state; states are readings and the start
    states = [(None, 0.0, None, 0.0)]  # (place, height, before, cost)
    ends = [0]
    for i, opts in enumerate(options):
        fresh = []
        most = max((n for _, n, _ in opts), default=1)
        for z, n, low in opts:
            cost = 0.8 * (1 - n / most) + (0.7 if low else 0)
            pick = (skip * i, None)
            for j in ends:
                place, h, _, c = states[j]
                if place is None:
                    continue
                run = at[i] - at[place]
                over = abs(z - h) - GRADE * run - 0.15
                if over > 0:
                    continue
                c += skip * (i - place - 1) + 4 * abs(z - h) / max(run, 1)
                if c < pick[0]:
                    pick = (c, j)
            fresh.append((i, z, pick[1], pick[0] + cost - skip))
        for s in fresh:
            states.append(s)
            ends.append(len(states) - 1)
        ends = [j for j in ends if states[j][0] is None or at[i] - at[states[j][0]] < 4 * GAP][-80:]
    last = min(range(1, len(states)), key=lambda j: states[j][3] - skip * 0 + skip * (len(options) - 1 - states[j][0]), default=None)
    out = [None] * len(options)
    while last is not None:
        place, z, before, _ = states[last]
        if place is None:
            break
        out[place] = z
        last = before
    return out


def fitted(at, z):
    """Heights fitted along the deck, None where unread too far around, and how far the readings lie off them."""
    have = [i for i, v in enumerate(z) if v is not None]
    s, v = np.array([at[i] for i in have]), np.array([z[i] for i in have])
    keep = np.ones(len(have), bool)

    def fit(x, among):
        near = among & (np.abs(s - x) <= FIT)
        for wide in (2 * FIT, GAP + FIT):
            if near.sum() >= 4 and s[near].min() <= x + 5 and s[near].max() >= x - 5:
                break
            near = among & (np.abs(s - x) <= wide)
        if near.sum() < 2:
            return None
        d = s[near] - x
        if np.abs(d).min() > GAP / 2:
            return None
        order = 2 if near.sum() >= 5 and d.min() < -8 and d.max() > 8 else 1
        weight = np.exp(-(d / FIT) ** 2)
        return float(np.polyfit(d, v[near], order, w=np.sqrt(weight))[-1])

    for _ in range(4):
        off = np.array([abs(v[i] - f) if (f := fit(s[i], keep)) is not None else 9 for i in range(len(have))])
        now = off <= max(OFF, 1.5 * float(np.median(off)))
        if (now == keep).all():
            break
        keep = now
    out = [fit(x, keep) for x in at]
    off = [abs(v[i] - out[have[i]]) for i in range(len(have)) if keep[i] and out[have[i]] is not None]
    return out, off, keep.sum()


def whole(line, frame):
    """The longest stretch of a profile without a step or a gap, and the share of it that is."""
    xy = [frame.xy(p) for p in line]
    run = [math.dist(a, b) for a, b in zip(xy, xy[1:])]
    cuts = [0] + [i + 1 for i, d in enumerate(run) if d > 2 * STEP + 1 or abs(line[i + 1][2] - line[i][2]) > STEEPEST * d] + [len(line)]
    first, last = max(zip(cuts, cuts[1:]), key=lambda c: sum(run[c[0]:c[1] - 1]))
    return line[first:last], sum(run[first:last - 1]) / max(sum(run), 1e-9)


def over(place, layer, frame, laid):
    """Heights of the decks of higher layers already read that pass over or beside a place: (height, way)."""
    x, y = frame.xy(place)
    out = []
    for way, above, aside, (west, south, east, north), points, heights in laid:
        if above <= layer or not (west <= place[0] <= east and south <= place[1] <= north):
            continue
        d, h = min((math.dist((x, y), frame.xy(p)), h) for p, h in zip(points, heights))
        if d < aside:
            out.append((h, way))
    return out


def decks(lines, spans, places, returns, level):
    """
    Reads each line's deck, the upper ones first: (heights, how far the
    readings lie off them, why there are none, the upper deck they were taken
    from) for each. Where a deck passes under one already read, the surface of
    that one is not taken for it.
    """
    found, laid = [None] * len(lines), []
    for k in sorted(range(len(lines)), key=lambda k: -lines[k]['layer']):
        first, at = spans[k]
        mine = places[first:first + len(at)]
        frame = Frame(*mine[0])
        options, hidden = [], []
        for place, r in zip(mine, returns[first:first + len(at)]):
            tops = over(place, lines[k]['layer'], frame, laid)
            opts = [o for o in surfaces(r) if all(abs(o[0] - h) > SAME for h, _ in tops)]
            if tops and level:
                h, way = max(tops)
                # Its own reading, where some of it shows beside the upper deck, is better.
                if not any(abs(o[0] - (h - level)) < 1.5 for o in opts):
                    opts.append((h - level, max([o[1] for o in opts], default=1), False))
                    hidden.append(way)
            elif tops:
                hidden.append(max(tops)[1])
            options.append(opts)
        z = follow(options, at)
        if any(w in MISREAD for w in lines[k]['ways']):
            found[k] = (None, None, next(MISREAD[w] for w in lines[k]['ways'] if w in MISREAD), None)
            continue
        read = sum(v is not None for v in z)
        why = heights = off = None
        if read < max(2, WHOLE * len(z)):
            under = len(hidden) > 0.3 * len(z)
            why = f'under the deck of way {max(set(hidden), key=hidden.count)}' if under else f'{read} of {len(z)} places read'
        else:
            heights, off, kept = fitted(at, z)
            if kept < WHOLE * len(z):
                why = f'readings scatter: {kept} of {len(z)} agree'
        found[k] = (heights, off, why, max(set(hidden), key=hidden.count) if level and hidden else None)
        if not why:
            have = [(p, h) for p, h in zip(mine, heights) if h is not None]
            xs, ys = [p[0] for p, _ in have], [p[1] for p, _ in have]
            laid.append((lines[k]['ways'][0], lines[k]['layer'], BESIDE if lines[k]['kind'] == 'path' else UNDER, (min(xs) - 2e-4, min(ys) - 2e-4, max(xs) + 2e-4, max(ys) + 2e-4), [p for p, _ in have], [h for _, h in have]))
    return found


def survey(landmark, ways, dataset):
    lines = chains(ways)
    places, spans = [], []
    for c in lines:
        frame = Frame(*c['line'][0])
        pts, at = frame.walk([frame.xy(p) for p in c['line']], STEP)
        spans.append((len(places), at))
        places += [frame.lonlat(p) for p in pts]
    result = {'landmark': landmark['id'], 'datum': 'NAVD88', 'source': None, 'roadways': [], 'unsurveyed': []}
    if not places:
        return result
    if landmark['id'].startswith(UNBUILT):
        result['unsurveyed'] = [{'kind': c['kind'], 'layer': c['layer'], 'ways': c['ways'], 'why': 'built after the lidar was flown'} for c in lines]
        return result
    names = [dataset] if dataset else covering(*places[len(places) // 2])[:4]
    level = next((v for k, v in LEVELS.items() if landmark['id'].startswith(k)), None)
    best = None
    for name in names:
        try:
            returns = Cloud(name).around(places)
        except Exception as e:
            print(f'  {name}: {e}', file=sys.stderr)
            continue
        found = decks(lines, spans, places, returns, level)
        read = sum(len(at) for (_, at), f in zip(spans, found) if not f[2])
        if best is None or read > best[0] * 1.1:
            best = (read, name, found)
        if read > 0.8 * len(places):
            break
    if best is None:
        result['unsurveyed'] = [{'kind': c['kind'], 'layer': c['layer'], 'ways': c['ways'], 'why': 'no 3DEP point cloud'} for c in lines]
        return result
    result['source'] = f'USGS 3DEP lidar, {best[1]}'
    for c, (first, at), (heights, off, why, upper) in zip(lines, spans, best[2]):
        head = {'kind': c['kind'], 'layer': c['layer'], 'ways': c['ways']}
        if why:
            result['unsurveyed'].append({**head, 'why': why})
            continue
        # Every place of the line itself, and as many between that none is over 20 m apart.
        own = {(round(x, 7), round(y, 7)) for x, y in c['line']}
        line, since = [], 0.0
        for i, (p, h) in enumerate(zip(places[first:first + len(at)], heights)):
            key = (round(p[0], 7), round(p[1], 7))
            if h is None:
                continue
            if key in own or not line or at[i] - since >= 2 * STEP - 1e-6 or (i + 1 < len(at) and at[i + 1] - since > 2 * STEP):
                line.append([key[0], key[1], round(h, 2)])
                since = at[i]
        line, share = whole(line, Frame(*line[0][:2]))
        if share < WHOLE:
            result['unsurveyed'].append({**head, 'why': 'readings pass from one surface to another'})
            continue
        spread = round(float(np.sqrt(np.mean(np.square(off)))), 2) if off and not upper else None
        source = {'source': f'{level} m under way {upper} where that hides it, as the generator records it; lidar elsewhere'} if upper else {}
        result['roadways'].append({**head, 'spread': spread, **source, 'line': line})
    return result


def written(result):
    """JSON with one place to a line of eight, as short as it stays readable."""
    text = json.dumps(result, indent=2, ensure_ascii=False)
    pack = lambda m: '[' + ', '.join(v.strip() for v in m.group(1).split(',')) + ']'
    text = re.sub(r'\[([^\[\]{}]*)\]', pack, text)
    return text + '\n'


def main():
    p = argparse.ArgumentParser(description=__doc__.split('\n\n')[0])
    p.add_argument('ids', nargs='*')
    p.add_argument('--redo', action='store_true', help='also those that have a file')
    p.add_argument('--ramps', action='store_true', help=f"also the ramps and approaches joined to the bridge, to {RAMPS} m past it, and its own carriageways to {MAIN} m")
    p.add_argument('--dataset', default='', help='EPT name; default: the newest that shows the bridge')
    p.add_argument('--jobs', type=int, default=3, help='bridges read at once')
    p.add_argument('--keep', help="folder to keep Overpass' answers in, to read again without asking for them")
    p.add_argument('--out', default=os.path.join(ROOT, 'catalog/roadways'))
    a = p.parse_args()
    read = lambda d: [json.load(open(f)) for f in sorted(glob.glob(os.path.join(ROOT, 'catalog', d, '*.json')))]
    bridges = {m['id'] for m in read('models') if m.get('type') == 'bridge'}
    marks = [l for l in read('landmarks') if l['model'] in bridges and (not a.ids or l['id'] in a.ids)]
    os.makedirs(a.out, exist_ok=True)
    path = lambda l: os.path.join(a.out, l['id'] + '.json')
    marks = [l for l in marks if a.redo or a.ids or not os.path.exists(path(l))]
    if a.keep:
        global KEEP
        KEEP = a.keep
        os.makedirs(KEEP, exist_ok=True)
    surveyed = {r['landmark']: [i for w in r['roadways'] + r['unsurveyed'] for i in w['ways']] for r in read('roadways')}
    ways = bridge_ways(marks, surveyed if a.ramps else None)
    with ProcessPoolExecutor(a.jobs) as pool:
        work = {pool.submit(survey, l, ways.get(l['id'], []), a.dataset): l for l in marks}
        for done in as_completed(work):
            l, r = work[done], done.result()
            with open(path(l), 'w') as f:
                f.write(written(r))
            peak = max((q[2] for w in r['roadways'] for q in w['line']), default=None)
            print(f"{l['id']}: {len(r['roadways'])} surveyed, {len(r['unsurveyed'])} not, top {peak}, "
                  f"spread {max((w['spread'] or 0 for w in r['roadways']), default=0)}, {r['source']}", flush=True)


if __name__ == '__main__':
    main()
