/**
 * Battleship North Carolina (USS North Carolina, BB-55, commissioned 1941),
 * a museum ship since 1961 in her own slip on the Cape Fear River at
 * Wilmington, North Carolina — original procedural geometry, CC0-1.0.
 * bun generators/ilm-battleship-north-carolina.ts
 *
 * Writes models/ilm-battleship-north-carolina.glb (low) and .detail.glb: the
 * same ship with the lattice crane, rails, all the 40 mm barrels, 20 mm guns
 * and anchor gear, portholes and a finer hull.
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * water. Anchor = area centroid of the OSM outline way/45666397
 * (building=ship), 34.236535,-77.9543818. Bearing 265.8: +y is the bow, which
 * points inland to the west; +x is starboard, the marsh side; the visitor
 * centre and parking are to port.
 *
 * Identity, in order: the long flared hull in WWII dazzle paint (pale grey,
 * ocean grey and navy); three triple 16-inch turrets, No. 2 firing over
 * No. 1; the slender tower foremast with its round fighting top and radar
 * dish; two separate capped funnels; five twin 5-inch mounts a side; the
 * after directors; the stern crane and the Kingfisher floatplane.
 *
 * Evidence:
 *  - plan: OSM. The outline is 222.1 m long, the published 728 ft 9 in; its
 *    parts give the turrets, the ten 5-inch mounts and the gun tubs. Lidar
 *    puts the axis 0.5 m to port of OSM's; OSM's is kept.
 *  - heights: lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid, above
 *    the water returns (-0.5 m, and tidal): main deck 6.5 aft, 7.0 amidships,
 *    11.2 at the stem; turret roofs 11.0, 14.0 and 10.9; 01 deck 9.3; bridge
 *    17 and 19.6; tower gun platforms 21; fighting top 36; funnels 28; mainmast
 *    platform 36.5; after rangefinder 23; jib of the crane 16-17.
 *  - the pole mast's tip, 49.4 m, isn't in the lidar (its highest return is
 *    47.5): scaled from David Wilson's photo against the lidar levels.
 *  - paint: cameras were fitted to known points in Doc Searls' aerial
 *    (starboard) and Idawriter's broadside (port), and the edges of the
 *    pattern projected back on the hull, good to about 2 m. Mark Doliner's
 *    and Asylum7830's 2019 photos show the same scheme. The port side abaft
 *    the after funnel is read from oblique photos only, and the pattern on
 *    the superstructure is simplified by eye.
 *  - estimated: the hull's shape between waterline and deck, from photos;
 *    the height of the boot-topping (0.9 m; it varies with the tide).
 *  - colours are pulled lighter than the paint, as STYLE.md asks.
 *
 * Elevation 0: the map's terrain is flat river under the whole hull. y = 0
 * is the waterline; nothing below it is drawn, and no water. The hull rests
 * in mud, so she doesn't rise and fall with the tide.
 *
 * Left out: the steel cofferdam and the timber walkway round the
 * hull, separate structures standing several metres off with a strip of
 * water between, which the map draws as a footway; the visitor centre and
 * the gangways from it, for the same reason; the 55 on bow and quarters and
 * the name on the stern (lettering); flags, wires, rigging, ladders, boats.
 *
 * Night: no photo shows how she is lit, so only the bridge's windows glow.
 *
 * Photos. Wikimedia Commons: U.S.S._North_Carolina.jpg (Doc Searls, CC BY-SA
 * 2.0, 2006 aerial); USS_North_Carolina_-_panoramio.jpg and U.S.S._North_
 * Carolina_-_panoramio_(1).jpg (Idawriter, CC BY-SA 3.0); North_Carolina_
 * Battleship_Memorial.jpg (Avelino Maestas, CC BY-SA 3.0); USS_North_
 * Carolina-27527.jpg (Ken Thomas, public domain); USS_North_Carolina_
 * Battleship,_Wilmington,_NC,_February_2023.jpg (David Wilson, CC BY 2.0);
 * U.S.S._North_Carolina_Sideview.jpg (Jake Wasdin, CC BY 2.0); Wilmington_-_
 * USS_North_Carolina_-_20190626134557.jpg (Asylum7830, CC BY-SA 4.0);
 * Turrets_on_, Mast_of_ and Smokestack_of_Battleship_North_Carolina.jpg
 * (DiscoA340, CC BY-SA 4.0); USS_North_Carolina_port_bow and _port_quarter,_
 * 9_Oct_1988.jpg (U.S. Navy, public domain; form only, in the old grey).
 * Flickr: 47684041732 and 47737105571 (Mark Doliner, CC BY-SA 2.0, 2019);
 * 1956092057 (Jim / rvaphotodude, CC BY-SA 2.0); 50812198332 (Eric
 * Friedebach, CC BY 2.0). USGS NAIP for the deck. No commercial imagery.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { area, circle, triangulate, type XY } from './chi-aon-center'

type Vtx = { p: V3; n: V3 }
/** Takes a convex, planar-enough polygon that faces `n`. */
type Sink = (pts: V3[], n: V3, normals?: V3[]) => void

const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crossOf = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
/** Newell's normal: right for any polygon, even with repeated corners. */
const newell = (pts: V3[]): V3 => {
  const n: V3 = [0, 0, 0]
  pts.forEach((a, i) => { const c = crossOf(a, pts[(i + 1) % pts.length]); n[0] += c[0]; n[1] += c[1]; n[2] += c[2] })
  return n
}

/** Piecewise-linear lookup. */
const pl = (t: [number, number][]) => (y: number) => {
  if (y <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (y <= t[i][0]) {
    const [y0, v0] = t[i - 1], [y1, v1] = t[i]
    return v0 + ((v1 - v0) * (y - y0)) / (y1 - y0)
  }
  return t[t.length - 1][1]
}

// ---------------------------------------------------------------- the hull
const STERN = -103.9, STEM = 118.2
/** Half-beam at the deck edge (OSM outline, lidar amidships). */
const beam = pl([[-103.9, 1.2], [-103.5, 2.3], [-102.6, 3.4], [-101.4, 4.7], [-99.5, 5.7], [-96.8, 6.7], [-93, 7.9], [-88.7, 9.2], [-79.9, 11.4], [-65, 13.5], [-50, 15.2], [-35, 16.1], [-18, 16.6], [8, 16.6], [22, 16.1], [34, 15.3], [48, 13.8], [62, 11.9], [78.3, 9.6], [91, 7.7], [102, 6.1], [111, 4.6], [115.7, 3.0], [117.4, 1.7], [118.2, 0.15]])
/** Height of the main deck above the water (lidar). */
const deck = pl([[-104, 6.7], [-90, 6.5], [-45, 6.5], [-20, 6.7], [10, 7.0], [40, 7.4], [60, 7.9], [75, 8.4], [85, 9.0], [95, 9.6], [105, 10.3], [112, 10.8], [118.2, 11.2]])
/** Half-beam at the waterline: a fine entry forward, a tuck aft. */
const water = pl([[-101, 0.8], [-98.5, 2.8], [-95, 4.4], [-88, 6.9], [-79, 9.8], [-65, 12.8], [-50, 15.0], [-35, 16.1], [-18, 16.6], [8, 16.6], [22, 16.0], [34, 14.7], [48, 12.3], [62, 9.6], [78, 6.4], [91, 3.9], [102, 2.1], [111, 0.8], [115, 0.1]])
const BOOT = 0.9

// ---------------------------------------------------------------- the paint
type Tone = 'pale' | 'grey' | 'navy'
/** A convex patch in side view: [y, z] corners, on the port or starboard side. */
type Patch = { side: 'port' | 'stbd' | 'both'; tone: Tone; at: XY[] }
/** The hull's pattern, first match wins; measured from fitted photos. */
const HULL: Patch[] = [
  { side: 'stbd', tone: 'grey', at: [[-92, 7], [-83, 1.3], [-58, 7.1]] },
  { side: 'stbd', tone: 'pale', at: [[-50.5, 7.3], [-37.7, 7.3], [-40, 0.8], [-55.5, 0.8]] },
  { side: 'stbd', tone: 'pale', at: [[-20.5, 0.8], [-8, 7.1], [21, 7.4], [39, 2.2], [36.5, 0.8]] },
  { side: 'stbd', tone: 'pale', at: [[69, 8.5], [73, 0.8], [118.4, 0.8], [118.4, 3]] },
  { side: 'stbd', tone: 'navy', at: [[-105, 0.8], [119, 0.8], [119, 12], [-105, 12]] },
  { side: 'port', tone: 'navy', at: [[-105, 7.2], [-91, 7.2], [-80, 0.8], [-105, 0.8]] },
  { side: 'port', tone: 'navy', at: [[-80, 0.8], [-64, 7.2], [-53, 7.2], [-60, 0.8]] },
  { side: 'port', tone: 'pale', at: [[-60, 0.8], [-53, 7.2], [-36, 7.2], [-38.5, 0.8]] },
  { side: 'port', tone: 'pale', at: [[34, 0.8], [34, 3.2], [16.7, 7.4], [-9.5, 7.3], [-21.6, 4.1], [-24, 0.8]] },
  { side: 'port', tone: 'pale', at: [[63.2, 8.4], [64.8, 0.8], [118.4, 0.8], [118.4, 1.7]] },
  { side: 'port', tone: 'navy', at: [[118.4, 12], [118.4, 3.5], [100, 7], [91, 9.8], [91, 12]] },
  { side: 'port', tone: 'navy', at: [[-40, 0.8], [64.8, 0.8], [63.2, 9], [-36, 9]] },
]
/** The same for everything above the main deck. */
const UPPER: Patch[] = [
  { side: 'both', tone: 'pale', at: [[-60, 8.2], [-55.3, 8.2], [-55.3, 11], [-60, 11]] },
  { side: 'both', tone: 'navy', at: [[-25.7, 6], [34, 6], [34, 9.35], [-25.7, 9.35]] },
  { side: 'both', tone: 'pale', at: [[-29.2, 9.3], [-25, 9.3], [-25, 18], [-29.2, 18]] },
  { side: 'both', tone: 'navy', at: [[-38.5, 6], [-29.2, 6], [-29.2, 9.6], [-37, 15.7], [-38.5, 15.7]] },
  { side: 'both', tone: 'navy', at: [[-22.4, 9], [-15, 12.5], [-21.9, 24.5], [-22.4, 24.5]] },
  { side: 'both', tone: 'navy', at: [[-12.4, 9.3], [6.3, 9.3], [6.3, 16], [-12.4, 16]] },
  { side: 'stbd', tone: 'navy', at: [[6, 6], [46, 6], [46, 12.6], [24.6, 19.7], [6, 19.7]] },
  { side: 'stbd', tone: 'navy', at: [[6, 19.7], [24.6, 19.7], [16, 26], [6, 26]] },
  { side: 'port', tone: 'navy', at: [[6, 9], [33, 9], [18, 18.2], [6, 22.7]] },
  { side: 'both', tone: 'navy', at: [[29, 6], [48, 6], [44, 12.4], [31, 11.4]] },
  { side: 'both', tone: 'navy', at: [[52, 6], [67, 6], [62, 9.2], [52, 9.2]] },
]

for (const { at } of [...HULL, ...UPPER]) {
  const s = Math.sign(area(at))
  at.forEach((a, i) => {
    const b = at[(i + 1) % at.length], c = at[(i + 2) % at.length]
    if (s * ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) < -1e-9) throw new Error(`paint patch is not convex at ${b}`)
  })
}

function build(detail: boolean) {
  const pale = new Part(), grey = new Part(), navy = new Part(), teak = new Part(), black = new Part(), win = new Part()
  const tones: Record<Tone, Part> = { pale, grey, navy }

  const emit = (part: Part, v: Vtx[], flat: boolean) => {
    for (let i = 1; i < v.length - 1; i++) {
      const t = [v[0], v[i], v[i + 1]]
      const g = crossOf(minus(t[1].p, t[0].p), minus(t[2].p, t[0].p))
      if (Math.hypot(...g) < 1e-5) continue
      part.tri(t[0].p, t[1].p, t[2].p, undefined, undefined, undefined, flat ? undefined : [t[0].n, t[1].n, t[2].n])
    }
  }
  const wind = (pts: V3[], n: V3, normals?: V3[]): Vtx[] => {
    const v = pts.map((p, i) => ({ p, n: normals?.[i] ?? n }))
    return dot(newell(pts), n) < 0 ? v.reverse() : v
  }
  const solid = (part: Part): Sink => (pts, n, normals) => emit(part, wind(pts, n, normals), !normals)

  /** Keep the side of the line a→b that `sign` names (+1 left). */
  const clip = (v: Vtx[], a: XY, b: XY, sign: number): Vtx[] => {
    const d = (q: Vtx) => sign * ((b[0] - a[0]) * (q.p[2] - a[1]) - (b[1] - a[1]) * (q.p[1] - a[0]))
    const out: Vtx[] = []
    v.forEach((q, i) => {
      const r = v[(i + 1) % v.length], dq = d(q), dr = d(r)
      if (dq >= -1e-7) out.push(q)
      if ((dq > 1e-7 && dr < -1e-7) || (dq < -1e-7 && dr > 1e-7)) {
        const t = dq / (dq - dr), mix = (x: V3, y: V3): V3 => [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]
        out.push({ p: mix(q.p, r.p), n: unit(mix(q.n, r.n)) })
      }
    })
    return out.length >= 3 && Math.hypot(...newell(out.map(q => q.p))) > 1e-4 ? out : []
  }
  /** The dazzle paint: `base` where no patch covers, cut exactly at the edges. */
  const paint = (base: Tone, patches: Patch[]): Sink => (pts, n, normals) => {
    const flat = !normals
    const v = wind(pts, n, normals)
    if (Math.abs(unit(n)[2]) > 0.75) { emit(n[2] > 0 ? grey : navy, v, flat); return }
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length
    let rest = [v]
    for (const q of patches) {
      if (q.side !== 'both' && (q.side === 'port') !== cx < 0) continue
      const ring = area(q.at) < 0 ? [...q.at].reverse() : q.at
      const next: Vtx[][] = []
      for (const whole of rest) {
        let poly = whole
        const left: Vtx[][] = []
        for (let i = 0; i < ring.length && poly.length; i++) {
          const a = ring[i], b = ring[(i + 1) % ring.length]
          const o = clip(poly, a, b, -1)
          if (o.length) left.push(o)
          poly = clip(poly, a, b, 1)
        }
        if (poly.length) { emit(tones[q.tone], poly, flat); next.push(...left) } else next.push(whole)
      }
      rest = next
    }
    for (const poly of rest) emit(tones[base], poly, flat)
  }

  // ------------------------------------------------------------ solids
  const lid = (s: Sink, r: XY[], z: number, up = true) => {
    for (const t of triangulate(r)) s(t.map(i => [r[i][0], r[i][1], z] as V3), [0, 0, up ? 1 : -1])
  }
  /** Walls from ring r at z0 to ring r1 at z1; optional lids. */
  const prism = (s: Sink, r: XY[], z0: number, z1: number, o: { r1?: XY[]; top?: Sink | null; under?: boolean; smooth?: boolean } = {}) => {
    const ring = area(r) < 0 ? [...r].reverse() : r
    const up = o.r1 ? (area(o.r1) < 0 ? [...o.r1].reverse() : o.r1) : ring
    const n = ring.length
    const out = ring.map((_, i): V3 => {
      const a = ring[i], b = ring[(i + 1) % n], c = up[i]
      return unit(crossOf([b[0] - a[0], b[1] - a[1], 0], [c[0] - a[0], c[1] - a[1], z1 - z0]))
    })
    const soft = out.map((m, i): V3 => { const q = out[(i - 1 + n) % n]; return unit([m[0] + q[0], m[1] + q[1], m[2] + q[2]]) })
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      s([[...ring[i], z0], [...ring[j], z0], [...up[j], z1], [...up[i], z1]] as V3[], out[i], o.smooth ? [soft[i], soft[j], soft[j], soft[i]] : undefined)
    }
    if (o.top !== null) lid(o.top ?? s, up, z1)
    if (o.under) lid(s, ring, z0, false)
  }
  const oval = (cx: number, cy: number, rx: number, ry: number, seg: number, a0 = 0): XY[] => circle(0, 0, 1, seg, a0).map(([x, y]) => [cx + x * rx, cy + y * ry] as XY)
  const box = (s: Sink, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) => prism(s, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, { under })
  /** A ring mirrored from its starboard half, given from bow to stern. */
  const both = (h: XY[]): XY[] => [...h, ...[...h].reverse().filter(p => p[0] > 1e-6).map(([x, y]) => [-x, y] as XY)]
  const RS = detail ? 16 : 10
  /** A turned solid: profile of [radius, z] from the bottom up. */
  const turned = (s: Sink, cx: number, cy: number, prof: XY[], o: { seg?: number; ry?: number; top?: Sink | null; under?: boolean } = {}) => {
    const seg = o.seg ?? RS, k = o.ry ?? 1
    for (let i = 0; i < prof.length - 1; i++) prism(s, oval(cx, cy, prof[i][0], prof[i][0] * k, seg), prof[i][1], prof[i + 1][1], {
      r1: oval(cx, cy, prof[i + 1][0], prof[i + 1][0] * k, seg), smooth: true, top: i === prof.length - 2 ? o.top : null, under: i === 0 && o.under,
    })
  }
  /** A bar from A to B, n-sided, closed at both ends. */
  const tube = (part: Part, A: V3, B: V3, r0: number, r1 = r0, n = 4, closeA = true) => {
    const u = unit(minus(B, A)), s = solid(part)
    const e1 = unit(crossOf(u, Math.abs(u[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), e2 = crossOf(u, e1)
    const off = (k: number): V3 => { const t = ((k + 0.5) / n) * 2 * Math.PI; return [0, 1, 2].map(i => Math.cos(t) * e1[i] + Math.sin(t) * e2[i]) as V3 }
    const at = (C: V3, r: number, k: number): V3 => { const d = off(k); return [C[0] + r * d[0], C[1] + r * d[1], C[2] + r * d[2]] }
    const all = Array.from({ length: n }, (_, k) => k)
    for (const k of all) {
      const a = off(k), b = off(k + 1)
      s([at(A, r0, k), at(A, r0, k + 1), at(B, r1, k + 1), at(B, r1, k)], unit([a[0] + b[0], a[1] + b[1], a[2] + b[2]]), n > 4 ? [a, b, b, a] : undefined)
    }
    s(all.map(k => at(B, r1, k)), u)
    if (closeA) s(all.map(k => at(A, r0, k)), [-u[0], -u[1], -u[2]])
  }
  /** An open gun tub: bulwark, floor, and the walls' inside. */
  const tub = (s: Sink, r: XY[], z0: number, z1: number, o: { r0?: XY[]; under?: boolean; floor?: number } = {}) => {
    const floor = o.floor ?? z1 - 1.1
    prism(s, o.r0 ?? r, z0, z1, { r1: r, top: null, under: o.under ?? true, smooth: r.length > 6 })
    const ring = area(r) < 0 ? [...r].reverse() : r
    const c: XY = [ring.reduce((t, p) => t + p[0], 0) / ring.length, ring.reduce((t, p) => t + p[1], 0) / ring.length]
    // The floor meets the bulwark lower down, where a flared tub is narrower.
    const low = area(r) < 0 ? [...(o.r0 ?? r)].reverse() : (o.r0 ?? r), ft = (floor - z0) / (z1 - z0)
    const base = ring.map(([x, y], i) => [low[i][0] + (x - low[i][0]) * ft, low[i][1] + (y - low[i][1]) * ft] as XY)
    const within = (q: XY[]) => q.map(([x, y]) => { const l = Math.hypot(x - c[0], y - c[1]); const k = (l - 0.18) / l; return [c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k] as XY })
    const inner = within(ring), foot = within(base)
    const g = solid(grey)
    ring.forEach((_, i) => {
      const j = (i + 1) % ring.length, a = inner[i], b = inner[j]
      g([[...ring[i], z1], [...ring[j], z1], [...b, z1], [...a, z1]] as V3[], [0, 0, 1])
      g([[...foot[i], floor], [...foot[j], floor], [...b, z1], [...a, z1]] as V3[], unit([c[0] - (a[0] + b[0]) / 2, c[1] - (a[1] + b[1]) / 2, 0]))
    })
    lid(g, foot, floor)
  }
  const P = paint('grey', UPPER), DARK = paint('navy', UPPER), SKIN = paint('grey', HULL), NAVY = solid(navy), PALE = solid(pale), GREY = solid(grey), BLACK = solid(black)

  // -------------------------------------------------------------- hull
  {
    const ys = detail
      ? [-103.9, -103.5, -102.6, -101.4, -99.5, -96.8, -93, -88.7, -84, -79.9, -72, -65, -57, -50, -42, -35, -26, -18, -5, 8, 15, 22, 28, 34, 41, 48, 55, 62, 70, 78.3, 85, 91, 97, 102, 107, 111, 113.5, 115.7, 117.4, 118.2]
      : [-103.9, -102.6, -99.5, -96.8, -88.7, -79.9, -65, -50, -35, -18, 8, 22, 34, 48, 62, 78.3, 91, 102, 111, 115.7, 117.4, 118.2]
    const levels = detail ? [0, 0.22, 0.45, 0.7, 1] : [0, 0.45, 1]
    /** Starboard skin at station y: t = 0 at the boot-topping, 1 at the deck. */
    const skin = (y: number, z: number): V3 => {
      const h = deck(y), k = z / h
      const yw = Math.max(-101, Math.min(115, y))
      // The flare: hollow forward, so most of the spread is near the deck.
      const e = pl([[-104, 1], [30, 1], [70, 1.5], [118, 1.7]])(y), f = Math.pow(k, e)
      const b0 = water(yw), b1 = beam(y)
      return [b0 + (b1 - b0) * f, yw + (y - yw) * k, z]
    }
    const zs = (y: number) => [0, ...levels.map(t => BOOT + (deck(y) - BOOT) * t)]
    const grid = ys.map(y => zs(y).map(z => skin(y, z)))
    const nrm = grid.map((col, i) => col.map((_, k): V3 => {
      const a = grid[Math.max(0, i - 1)][k], b = grid[Math.min(ys.length - 1, i + 1)][k]
      const c = col[Math.max(0, k - 1)], d = col[Math.min(col.length - 1, k + 1)]
      const n = unit(crossOf(minus(b, a), minus(d, c)))
      return n[0] < 0 ? [-n[0], -n[1], -n[2]] : n
    }))
    const flip = (v: V3): V3 => [-v[0], v[1], v[2]]
    for (let i = 0; i < ys.length - 1; i++) for (let k = 0; k < grid[0].length - 1; k++) {
      const s = k === 0 ? BLACK : SKIN
      const q = [grid[i][k], grid[i + 1][k], grid[i + 1][k + 1], grid[i][k + 1]], m = [nrm[i][k], nrm[i + 1][k], nrm[i + 1][k + 1], nrm[i][k + 1]]
      for (const side of [1, -1]) {
        // Two triangles each: the skin is curved, so its quads aren't flat.
        for (const t of [[0, 1, 2], [0, 2, 3]]) {
          const p3 = t.map(j => (side > 0 ? q[j] : flip(q[j]))), n3 = t.map(j => (side > 0 ? m[j] : flip(m[j])))
          s(p3, unit([n3[0][0] + n3[1][0] + n3[2][0], n3[0][1] + n3[1][1] + n3[2][1], n3[0][2] + n3[1][2] + n3[2][2]]), n3)
        }
      }
    }
    for (const [i, s] of [[0, -1], [ys.length - 1, 1]] as [number, number][]) for (let k = 0; k < grid[0].length - 1; k++) {
      const a = grid[i][k], b = grid[i][k + 1]
      ;(k === 0 ? BLACK : NAVY)([flip(a), a, b, flip(b)], [0, s, 0])
    }
    for (let i = 0; i < ys.length - 1; i++) {
      const t = grid[i][grid[0].length - 1], u = grid[i + 1][grid[0].length - 1]
      // Teak, but for bare steel at the stem and round the stern crane.
      ;(ys[i] >= 101 || ys[i + 1] <= -96 ? GREY : solid(teak))([flip(t), t, u, flip(u)], [0, 0, 1])
    }
    if (detail) {
      // Deck-edge rail: a top rail on posts.
      const rail = (y: number, sx: number): V3 => [sx * (beam(y) - 0.25), y, deck(y)]
      for (const sx of [-1, 1]) for (let y = -90; y < 112; y += 6) {
        const a = rail(y, sx), b = rail(Math.min(112, y + 6), sx)
        tube(grey, a, [a[0], a[1], a[2] + 1.1], 0.07, 0.07, 3, false)
        tube(grey, [a[0], a[1], a[2] + 1.1], [b[0], b[1], b[2] + 1.1], 0.06, 0.06, 3, false)
      }
    }
  }

  // ----------------------------------------------------------- turrets
  /** A triple 16-inch turret: back of the house at yb, facing +y (s = 1) or -y. */
  const turret = (yb: number, s: 1 | -1, z0: number, roof: number, elev: number) => {
    const at = (u: number, v: number): XY => [v * s, yb + u * s] // u from the back of the house
    prism(P, oval(0, yb + 8.6 * s, 6.0, 6.0, detail ? 20 : 12), deck(yb + 8.6 * s) - 0.2, z0 + 0.05, { top: null, smooth: true })
    const base = [at(0, -6.2), at(9.5, -6.3), at(13.6, -5.0), at(13.6, 5.0), at(9.5, 6.3), at(0, 6.2)]
    const top = [at(0.2, -5.6), at(9.0, -5.7), at(11.4, -4.4), at(11.4, 4.4), at(9.0, 5.7), at(0.2, 5.6)]
    prism(P, base, z0, roof, { r1: top, under: true })
    // The rangefinder's armoured ears across the back of the house.
    for (const v of [-1, 1]) {
      const r = [at(0.5, 5.6 * v), at(3.1, 5.6 * v), at(3.1, 7.0 * v), at(0.5, 7.0 * v)]
      prism(P, r, roof - 1.7, roof - 0.3, { under: true })
    }
    if (detail) box(GREY, -0.8, 0.8, yb + 3.5 * s - 0.7, yb + 3.5 * s + 0.7, roof, roof + 0.5)
    const e = (elev * Math.PI) / 180, c = Math.cos(e), n = Math.sin(e), g = detail ? 10 : 6
    for (const v of [-3.0, 0, 3.0]) {
      const o = at(11.6, v), zA = z0 + 1.5
      const B = (l: number): V3 => [o[0], o[1] + s * l * c, zA + l * n]
      tube(black, B(-0.6), B(2.1), 1.0, 0.72, g, false) // the canvas bloomer
      tube(navy, B(1.6), B(12.6), 0.62, 0.45, g, false)
      tube(pale, B(12.6), B(13.8), 0.47, 0.47, g, false)
    }
  }
  turret(52.5, 1, 8.6, 11.0, 19)
  turret(31.4, 1, 11.2, 14.0, 21)
  turret(-43.6, -1, 8.1, 10.9, 16)

  // ------------------------------------------------- 5-inch twin mounts
  /** A twin 5-inch/38 mount trained `deg` forward of the beam. */
  const mount = (sx: number, x: number, y: number, z: number, deg: number) => {
    const t = (deg * Math.PI) / 180, c = Math.cos(t), n = Math.sin(t)
    const at = (u: number, v: number): XY => [sx * (x + u * c - v * n), y + u * n + v * c]
    turned(DARK, sx * x, y, [[2.1, z - 0.1], [2.1, z + 0.4]], { seg: 10, top: null })
    prism(DARK, [at(-2.5, -2.3), at(2.4, -2.3), at(2.4, 2.3), at(-2.5, 2.3)], z + 0.4, z + 3.5, { r1: [at(-2.3, -2.1), at(1.0, -2.1), at(1.0, 2.1), at(-2.3, 2.1)], under: true })
    for (const v of [-0.95, 0.95]) {
      const a = at(1.4, v), m = at(4.0, v), b = at(4.5, v)
      tube(navy, [...a, z + 2.3], [...m, z + 4.1], 0.24, 0.17, detail ? 6 : 4, false)
      tube(pale, [...m, z + 4.1], [...b, z + 4.45], 0.18, 0.18, detail ? 6 : 4, false)
    }
  }
  const D01 = 9.3
  for (const sx of [-1, 1]) {
    mount(sx, 13.4, 3.0, 7.0, 8)
    mount(sx, 13.4, -14.4, 6.8, -8)
    mount(sx, 9.0, 10.2, D01, 40)
    mount(sx, 9.0, -6.2, D01, 0)
    mount(sx, 9.0, -21.6, D01, -40)
  }

  // ------------------------------------------------------ superstructure
  const STEEL = GREY
  // The 01 deck, carrying the upper row of 5-inch mounts.
  prism(P, both([[4.5, 33.8], [10.4, 32.6], [11.6, 28], [11.6, -21.5], [9.4, -25.8], [7.2, -29]]), 6.4, D01, { top: STEEL })
  // Amidships house round the uptakes, between the two funnels and the tower.
  prism(P, both([[7.6, 6.2], [7.6, -11.8]]), D01, 14.8)
  box(P, -6.4, -2.6, -24.5, -12.6, D01, 12.4)
  // The bridge: a round-fronted house in two tiers, windows round the upper.
  const front = (w: number, y0: number, y1: number): XY[] => detail
    ? [[w * 0.3, y1], [w * 0.62, y1 - 0.9], [w * 0.88, y1 - 2.4], [w, y1 - 4.4], [w, y0]]
    : [[w * 0.42, y1], [w * 0.85, y1 - 2.0], [w, y1 - 4.4], [w, y0]]
  prism(P, both(front(5.2, 13, 26.2)), D01, 16.9)
  turned(P, 0, 26.7, [[2.9, D01], [2.9, 17.2]], { top: STEEL })
  prism(P, both(front(4.8, 13, 24.6)), 16.9, 19.6)
  prism(P, both(front(5.4, 13, 25.2)), 19.6, 20.1, { under: true })
  {
    // Bridge windows and portholes, as panels on the two round fronts.
    const row = (ring: XY[], z0: number, z1: number, step: number, w: number) => {
      const r = area(ring) < 0 ? [...ring].reverse() : ring
      r.forEach((a, i) => {
        const b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (l < 0.9 || (a[1] < 14 && b[1] < 14)) return
        const u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], o: XY = [u[1] * 0.05, -u[0] * 0.05]
        const n = Math.max(1, Math.floor((l - 0.3) / step)), half = Math.min(w, l * 0.8) / 2
        for (let k = 0; k < n; k++) {
          const c = (l * (k + 0.5)) / n
          const q = (d: number, z: number): V3 => [a[0] + u[0] * (c + d) + o[0], a[1] + u[1] * (c + d) + o[1], z]
          solid(win)([q(-half, z0), q(half, z0), q(half, z1), q(-half, z1)], [o[0], o[1], 0])
        }
      })
    }
    row(both(front(4.8, 13, 24.6)), 18.0, 18.9, detail ? 1.3 : 5, detail ? 0.7 : 4)
    if (detail) { { row(both([[5.2, 21.8], [5.2, 13]]), 15.2, 15.8, 1.3, 0.6); row(oval(0, 26.7, 2.9, 2.9, RS), 15.2, 15.8, 1.3, 0.6) } }
  }
  // Conning tower and the forward secondary director on it.
  turned(P, 0, 19.6, [[3.2, 20.1], [3.0, 22.4]], {})
  turned(P, 0, 19.6, [[1.9, 22.4], [1.9, 24.6], [2.3, 24.7], [2.2, 26.6]])
  box(GREY, -1.5, 1.5, 19.4, 19.7, 26.5, 28.1)
  // The tower foremast.
  prism(P, both([[4.7, 15.8], [4.7, 6.0]]), D01, 22.6, { r1: both([[4.0, 15.4], [4.0, 7]]) })
  for (const sx of [-1, 1]) {
    // Gun platforms either side of the tower, on brackets.
    tub(P, ([[3.6, 6.8], [7.2, 6.8], [8.4, 8.2], [8.4, 11.6], [7.2, 13], [3.6, 13]] as XY[]).map(([x, y]) => [x * sx, y] as XY), 19.5, 21.6, { r0: ([[3.6, 7.4], [6.4, 7.4], [7.2, 8.6], [7.2, 11.2], [6.4, 12.4], [3.6, 12.4]] as XY[]).map(([x, y]) => [x * sx, y] as XY) })
    for (const d of detail ? [-0.5, 0.5, 1.4, -1.4] : [-0.7, 0.7]) tube(navy, [sx * 6, 10 + d, 21.2], [sx * 9.2, 10.3 + d, 22.4], 0.11, 0.09, 4)
  }
  turned(P, 0, 11.4, [[3.0, 22.6], [2.7, 26.2]], { top: null })
  prism(P, both([[2.4, 15.6], [3.8, 14.8], [3.8, 7.4]]), 26.2, 28.6, { under: true })
  turned(P, 0, 11.4, [[2.4, 28.6], [2.1, 33.4]], { top: null })
  // The fighting top, drawn out aft to carry the pole mast.
  turned(PALE, 0, 11.2, [[2.2, 33.1], [4.6, 34.3], [4.8, 36.1]], { seg: detail ? 20 : 12, top: STEEL })
  prism(PALE, both([[3.6, 9], [0.7, 4.2]]), 34.3, 35.6, { under: true })
  // Main battery director, Mk 38, with its long rangefinder.
  turned(PALE, 0, 11.6, [[2.3, 36.1], [2.1, 39.3]], { top: STEEL })
  box(PALE, -4.9, 4.9, 11.2, 12.4, 37.6, 38.9, true)
  if (detail) box(PALE, -1.6, 1.6, 12.6, 13.6, 39.3, 40.4, true)
  tube(pale, [-8.4, 7.2, 34.35], [8.4, 7.2, 34.35], 0.2)
  // Pole mast, radar platform and the SK-2 dish, a ring on spokes.
  tube(pale, [0, 4.8, 34.5], [0, 4.8, 42], 0.38, 0.32, 6)
  tube(pale, [0, 4.8, 42], [0, 4.8, 49.4], 0.26, 0.14, detail ? 6 : 4)
  turned(PALE, 0, 6.0, [[0.6, 40.4], [1.8, 41.4], [1.8, 41.7]], { seg: 8, ry: 1.25, under: true })
  tube(pale, [0, 6.8, 41.7], [0, 7.4, 44.3], 0.22)
  if (detail) turned(PALE, 0, 4.8, [[0.5, 46.4], [0.8, 46.8]], { seg: 8, under: true })
  {
    const O: V3 = [0, 7.4, 44.4], seg = detail ? 20 : 12
    const ring = (r: number, y: number, w: number) => {
      for (let k = 0; k < seg; k++) {
        const p = (j: number): V3 => { const t = (j / seg) * 2 * Math.PI; return [O[0] + r * Math.cos(t), y, O[2] + r * Math.sin(t)] }
        tube(pale, p(k), p(k + 1), w, w, 3, false)
      }
    }
    ring(3.35, 8.5, detail ? 0.1 : 0.16)
    if (detail) ring(1.9, 7.9, 0.07)
    const ns = detail ? 10 : 6
    for (let k = 0; k < ns; k++) {
      const t = (k / ns) * 2 * Math.PI
      tube(pale, O, [3.35 * Math.cos(t), 8.5, O[2] + 3.35 * Math.sin(t)], detail ? 0.08 : 0.13, undefined, 3, false)
    }
  }
  // Funnels: oval casings, the collar, and a raked cover.
  const funnel = (y: number, rx: number, z0: number, h: number, body: Sink, band: boolean) => {
    const k = 1.32, seg = detail ? 20 : 12, o = { seg, ry: k, top: null }
    turned(body, 0, y, [[rx + 0.25, z0], [rx + 0.05, z0 + 1.5], [rx, h - (band ? 5.6 : 2.4)]], o)
    if (band) { turned(NAVY, 0, y, [[rx, h - 5.6], [rx, h - 4]], o); turned(GREY, 0, y, [[rx, h - 4], [rx, h - 2.4]], o) }
    turned(NAVY, 0, y, [[rx, h - 2.4], [rx + 0.45, h - 2]], { ...o, top: GREY })
    // The top is closed with a pale raked cover, higher forward.
    const r0 = oval(0, y, rx - 0.1, (rx - 0.1) * k, seg), tilt = (p: XY): V3 => [p[0], p[1], h - 0.5 + (0.5 * (p[1] - y)) / (rx * k)]
    r0.forEach((p, i) => { const q = r0[(i + 1) % seg], m = unit([p[0] + q[0], p[1] + q[1] - 2 * y, 0]); (band ? GREY : PALE)([[...p, h - 2], [...q, h - 2], tilt(q), tilt(p)] as V3[], m) })
    PALE(r0.map(tilt), [0, -0.1, 1])
  }
  funnel(-7.0, 2.45, 14.0, 28.4, PALE, true)
  funnel(-18.4, 2.6, D01, 28.4, P, false)
  // The pair of forward 5-inch directors (Mk 37) abreast the fore funnel.
  for (const sx of [-1, 1]) {
    tub(PALE, oval(sx * 5.7, -7.4, 3.1, 4.7, detail ? 16 : 10), 15.6, 17.6, { r0: oval(sx * 5.5, -7.2, 2.5, 4.0, detail ? 16 : 10) })
    turned(PALE, sx * 5.5, -5.6, [[2.0, 14.6], [2.0, 19.6]], { top: null })
    turned(PALE, sx * 5.5, -5.6, [[2.5, 19.6], [2.5, 21.2], [1.9, 22.4]], { seg: 8, under: true })
    tube(navy, [sx * 5.5 - 2.9, -5.6, 21.2], [sx * 5.5 + 2.9, -5.6, 21.2], 0.3, 0.3, 6)
    if (detail) for (const d of [-0.5, 0.5]) tube(navy, [sx * 6, -10 + d, 17.2], [sx * 9, -10.4 + d, 18.4], 0.1, 0.08)
    // Boat crane posts abaft the second funnel.
    turned(PALE, sx * 4.9, -27.2, [[1.5, 15], [1.4, 18.2], [0.6, 18.9], [0.6, 20.4]], { seg: 8 })
  }
  // Mainmast, its lookout platform and yard.
  tube(grey, [0, -23.0, D01], [0, -23.0, 40], 0.42, 0.24, detail ? 8 : 6)
  turned(NAVY, 0.2, -22.4, [[0.6, 34.4], [3.2, 36.0], [3.2, 36.8]], { seg: 10, ry: 0.75, under: true, top: STEEL })
  tube(grey, [-6.2, -23, 34.2], [6.2, -23, 34.2], 0.2)

  // --------------------------------------------------- after superstructure
  prism(P, both([[6.8, -25.6], [6.8, -33.6], [4.6, -36.2], [3.4, -38]]), 6.4, 15.6)
  turned(PALE, 0, -41, [[2.7, 6.4], [2.7, 15.4]], { top: null })
  tub(PALE, oval(0, -41, 2.9, 2.9, RS), 15.2, 17.3, {})
  box(P, -3.0, 3.0, -37, -26.4, 15.6, 17.6)
  for (const sx of [-1, 1]) {
    tub(PALE, oval(sx * 6.0, -30.6, 2.2, 2.5, detail ? 14 : 8), 14.6, 16.8, { floor: 15.9 })
    for (const d of detail ? [-0.4, 0.4] : [0]) tube(navy, [sx * 5.6, -30.6 + d, 16.6], [sx * 8.6, -30.8 + d, 18], 0.12, 0.08)
  }
  // After main battery director and its rangefinder.
  turned(PALE, 0, -30.8, [[2.1, 17.6], [2.0, 23.0]], {})
  box(PALE, -4.7, 4.7, -31.4, -30.2, 21.8, 23.1, true)
  tube(pale, [-1.6, -30.6, 23.6], [1.6, -30.6, 23.6], 0.75, 0.75, detail ? 10 : 6)
  // After 5-inch director in its platform, with the square radar.
  turned(P, 0, -38.0, [[2.4, 15.6], [2.2, 18]], { top: null })
  tub(P, oval(0, -38, 3.6, 3.4, RS), 17.8, 19.8, { r0: oval(0, -38, 2.9, 2.8, RS) })
  turned(P, 0, -38.4, [[2.0, 18.6], [2.0, 21.2]], { top: null })
  turned(P, 0, -38.4, [[2.5, 21.2], [2.5, 22.8], [1.9, 24.0]], { seg: 8, under: true })
  box(solid(navy), -1.5, 1.5, -38.9, -38.6, 24.0, 26.6, true)
  // 40 mm quads: tubs, each with its barrels (two drawn for four in the low model).
  const quad = (x: number, y: number, z: number, h: number, r: number, dir: XY, o: { r0?: XY[]; under?: boolean } = {}) => {
    const l = Math.hypot(...dir), u: XY = [dir[0] / l, dir[1] / l]
    tub(P, oval(x, y, r, r, detail ? 14 : 8), z, z + h, { floor: z + Math.max(0.3, h - 1.3), under: false, ...o })
    for (const d of detail ? [-0.75, -0.35, 0.35, 0.75] : [-0.6, 0.6]) {
      const a: V3 = [x - u[1] * d - u[0] * 0.8, y + u[0] * d - u[1] * 0.8, z + h - 0.4]
      tube(navy, a, [a[0] + u[0] * 3.2, a[1] + u[1] * 3.2, a[2] + 1.9], 0.14, 0.09, 4)
    }
  }
  for (const sx of [-1, 1]) {
    quad(sx * 8.9, 22.6, D01 - 0.1, 2.0, 2.7, [sx, 0.4])
    quad(sx * 11.0, -34.0, 6.4, 2.0, 2.7, [sx, -0.3])
    quad(sx * 5.3, -98.6, 5.6, 2.8, 3.0, [sx * 0.6, -1])
    turned(NAVY, sx * 5.3, -98.6, [[1.2, 4.1], [2.95, 5.62]], { seg: detail ? 14 : 8, under: true })
    if (detail) {
      turned(P, sx * 8.6, -39.2, [[1.1, 6.4], [1.1, 9.0]], { seg: 10 })
      // 20 mm singles along the forecastle, shield and barrel.
      for (const y of [68.5, 72, 84.5, 88.5, 92.5, 96.5]) {
        const x = sx * (beam(y) - 2.3), z = deck(y)
        box(PALE, x - 0.6, x + 0.6, y - 0.08, y + 0.08, z + 0.7, z + 1.7, true)
        tube(navy, [x, y, z], [x, y, z + 1.3], 0.18, 0.12, 4, false)
        tube(black, [x, y, z + 1.3], [x + sx * 0.6, y + 0.2, z + 3.2], 0.08, 0.06, 4, false)
      }
    }
  }

  // -------------------------------------------------------------- fantail
  {
    // The aircraft crane: a leaning lattice post and a level jib.
    const z = deck(-97)
    turned(GREY, 0, -98.4, [[1.3, z], [1.1, z + 1.2]], { seg: 8 })
    const A: V3[] = [[-0.9, -99, z + 1.2], [0.9, -99, z + 1.2], [0.9, -97.4, z + 1.2], [-0.9, -97.4, z + 1.2]]
    const B: V3[] = [[-0.4, -95.6, 17], [0.4, -95.6, 17], [0.45, -94.8, 15.6], [-0.45, -94.8, 15.6]]
    const T: V3 = [0, -85.6, 16.6]
    const w = detail ? 0.13 : 0.24
    if (detail) {
      A.forEach((a, i) => tube(grey, a, B[i], w))
      const on = (i: number, t: number): V3 => [0, 1, 2].map(k => A[i][k] + (B[i][k] - A[i][k]) * t) as V3
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
        const e = j % 2 ? [i, (i + 1) % 4] : [(i + 1) % 4, i]
        tube(grey, on(e[0], j / 4), on(e[1], (j + 1) / 4), 0.08, 0.08, 3, false)
      }
      const jib = (i: number, t: number): V3 => [0, 1, 2].map(k => B[i][k] + (T[k] - B[i][k]) * t) as V3
      B.forEach(b => tube(grey, b, T, 0.12))
      for (let j = 0; j < 5; j++) for (const [p, q] of [[0, 3], [1, 2]]) tube(grey, jib(j % 2 ? p : q, j / 6), jib(j % 2 ? q : p, (j + 1) / 6), 0.08, 0.08, 3, false)
      tube(black, T, [T[0], T[1], 13.4], 0.12, 0.12, 4)
    } else {
      for (const i of [0, 1]) tube(grey, A[i], B[i], w)
      tube(grey, [0, -97.4, z + 1.2], [0, -94.8, 15.6], w)
      tube(grey, [0, -95.6, 17], T, w)
      tube(grey, [0, -94.8, 15.6], T, w)
    }
    tube(grey, [0, -100.6, z], [0, -101, 12.6], 0.14, 0.1)
    tube(grey, [0, -101, 12.6], [0, -95.6, 17], 0.1, 0.1)
  }
  {
    // The port catapult and its OS2U Kingfisher, nose to the bow.
    const x = -7.0, z = 6.5
    box(GREY, x - 0.7, x + 0.7, -95.5, -78.5, z + 0.7, z + 1.4, true)
    for (const y of [-92, -87, -81.5]) turned(GREY, x, y, [[0.8, z], [0.8, z + 0.7]], { seg: 6, top: null })
    const c = z + 3.0, y0 = -85.4
    // Fuselage, centre float, wing and floats, tail.
    turned(PALE, x, -88, [[0.3, z + 1.4], [0.3, c - 0.6]], { seg: 4, top: null })
    tube(grey, [x, y0 + 1.6, z + 1.8], [x, -93, z + 1.9], 0.42, 0.2, 6)
    tube(grey, [x, y0 - 3.4, c], [x, y0, c], 0.8, 0.62, detail ? 10 : 6)
    tube(navy, [x, y0 - 3.4, c], [x, y0 - 10, c + 0.3], 0.8, 0.24, detail ? 10 : 6, false)
    if (detail) box(NAVY, x - 0.4, x + 0.4, y0 - 6.6, y0 - 2.8, c + 0.6, c + 1.1)
    const wing: XY[] = [[x - 5.4, y0 - 3.9], [x - 5.4, y0 - 2.6], [x - 1, y0 - 1.9], [x + 1, y0 - 1.9], [x + 5.4, y0 - 2.6], [x + 5.4, y0 - 3.9], [x + 1, y0 - 4.2], [x - 1, y0 - 4.2]]
    prism(PALE, wing, c - 0.45, c - 0.2, { under: true, top: NAVY })
    prism(PALE, [[x - 1.9, y0 - 10], [x + 1.9, y0 - 10], [x + 1.5, y0 - 8.8], [x - 1.5, y0 - 8.8]], c + 0.25, c + 0.42, { under: true })
    NAVY([[x + 0.08, y0 - 10.2, c + 0.3], [x + 0.08, y0 - 8.4, c + 0.3], [x + 0.08, y0 - 9.3, c + 2], [x + 0.08, y0 - 10.1, c + 2]], [1, 0, 0])
    NAVY([[x - 0.08, y0 - 10.2, c + 0.3], [x - 0.08, y0 - 8.4, c + 0.3], [x - 0.08, y0 - 9.3, c + 2], [x - 0.08, y0 - 10.1, c + 2]], [-1, 0, 0])
    tube(black, [x, y0, c], [x, y0 + 0.3, c], 0.3, 0.1, 6)
    if (detail) for (const s of [-1, 1]) {
      tube(pale, [x + s * 4.4, y0 - 2, z + 1.9], [x + s * 4.4, y0 - 5, z + 1.9], 0.25, 0.14, 6)
      tube(pale, [x + s * 4.4, y0 - 3.2, z + 1.9], [x + s * 4.4, y0 - 3.2, c - 0.45], 0.08)
    }
  }

  // The breakwater, curving round ahead of turret 1.
  for (const sx of [-1, 1]) {
    const b: XY[] = [[0.4, 80.5], [3.4, 79.2], [6.4, 75.5], [8.6, 69.5]]
    for (let i = 0; i < 3; i++) {
      const q = [b[i], b[i + 1]].map(([x, y]) => [x * sx, y] as XY), m = unit([(b[i + 1][1] - b[i][1]) * -sx, b[i + 1][0] - b[i][0], 0]), z = deck(76)
      const w: V3[] = [[...q[0], z - 0.3], [...q[1], z - 0.3], [...q[1], z + 1], [...q[0], z + 1]]
      GREY(w, m)
      GREY(w.map(p => [p[0] - m[0] * 0.15, p[1] - m[1] * 0.15, p[2]] as V3), [-m[0], -m[1], 0])
      GREY([w[3], w[2], [w[2][0] - m[0] * 0.15, w[2][1] - m[1] * 0.15, z + 1], [w[3][0] - m[0] * 0.15, w[3][1] - m[1] * 0.15, z + 1]], [0, 0, 1])
    }
  }

  // Forecastle and quarterdeck fittings, as bold masses.
  if (detail) {
    for (const sx of [-1, 1]) {
      turned(GREY, sx * 2.0, 82, [[1.0, deck(82)], [0.8, deck(82) + 1.1]], { seg: 10 })
      tube(black, [sx * 2.0, 83.4, deck(83) + 0.2], [sx * 2.4, 106, deck(106) + 0.2], 0.2, 0.2, 4)
      turned(GREY, sx * 5.6, -72, [[0.9, 6.5], [0.8, 8.0]], { seg: 8 })
    }
    turned(GREY, 0, 100, [[1.0, deck(100)], [0.8, deck(100) + 1.6]], { seg: 10 })
  }

  return [
    { part: grey, material: finish('ilm-ocean-grey', 0x8fa1b1) },
    { part: navy, material: finish('ilm-navy-blue', 0x55657c) },
    { part: pale, material: finish('ilm-pale-grey', 0xd3d8d6) },
    { part: teak, material: finish('ilm-teak', 0xc2b8a8) },
    { part: black, material: finish('ilm-boot-black', 0x4a4f57) },
    { part: win, material: PALETTE.window },
  ]
}

async function write(file: string, detail: boolean, maxTri: number, maxBytes: number) {
  const parts = build(detail).filter(x => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Battleship North Carolina', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [34.236535, -77.9543818], bearing: 265.8 })
  console.log(`${file}: ${tris} triangles, ${glb.length} bytes`)
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}

if (import.meta.main) {
  await write('ilm-battleship-north-carolina.glb', false, 8000, 250_000)
  await write('ilm-battleship-north-carolina.detail.glb', true, 40_000, 1536 * 1024)
}
