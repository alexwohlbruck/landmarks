/**
 * Toronto Pearson International Airport (YYZ): Terminal 1 — the 2004
 * terminal by the Airport Architects Canada joint venture (Skidmore,
 * Owings & Merrill, Moshe Safdie and Associates, Adamson Associates), with
 * its long curved Departures hall roof, the glazed north wall over the
 * departures curb, the apron control tower over the hub, and the piers:
 * the D pier to the west (its north-west and south-west arms), Pier F
 * to the south with the Hammerhead (gates E/F 67-85) at its end, and the
 * south-east F gates (82-99) — procedural, CC0-1.0, no textures.
 *
 *   bun generators/tor-pearson-terminal-1.ts
 *
 * Writes models/tor-pearson-terminal-1.glb (low) and .detail.glb (finer
 * vault, curtain-wall mullions, the exposed north columns, every jet-bridge
 * leg with its rotunda and cab). Also the YYZ/YVR
 * terminal kit (outline extrusion with glazed bands and fascias, boxes along
 * a pier spine, convex faces with explicit normals, point-in-polygon) that
 * tor-pearson-terminal-3.ts and van-yvr-main-terminal.ts import; importing
 * this file builds nothing.
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (the terminal is
 * radial, no one axis). Anchor = centroid of the OSM outline way/59439578
 * (-79.6123264, 43.6798909); it falls in the apron court between the D pier
 * and Pier F.
 *
 * y = 0 is the lowest ground under the footprint: the apron (Mapterhorn
 * reads the apron and the landside roads within 1.5 m of each other; the
 * departures curb is an elevated roadway, not part of the building).
 *
 * Identity (photos): the Departures hall, a long low vault on a curved
 * plan, concave to the north where its glass wall faces the curb and the
 * garage, the roof running on past the wall as a thin canopy with an
 * upturned lip and stopping at both ends in tall arched glass gables; the
 * roof stepping in four bands across its span (glazed risers between them);
 * radial skylight bands over every fourth arch; behind it the flat "liner" floors
 * of the hub; the apron control tower rising from a round podium where Pier
 * F leaves the hub (a pale shaft, a two-storey drum with a dark window band,
 * a neck, a dark flared cab, antennas); long flat-roofed pale-grey piers
 * with a glazed gate level under a white fascia, jet bridges all round.
 *
 * Evidence
 * - OSM: way/59439578 (aeroway=terminal, building=transportation, "Terminal
 *   1": one outline for the hub, all the piers, the Hammerhead and the
 *   bridge link north-east of the south-east pier); building:part
 *   way/1081213253 and way/1081213254 (two small parts inside the
 *   Hammerhead, 2 and 3 levels); way/1586432106 (building=yes, 3 levels)
 *   with building:parts way/1586432107 and way/1586432108, a block mapped
 *   inside the outline's square appendix at the north-west arm's root,
 *   drawn as part of the terminal at pier height; 71 aeroway=jet_bridge ways (drawn, not
 *   replaced); aeroway=gate refs (D1-D45 on the west arms, F59-F66 on Pier
 *   F, E/F67-E85 round the Hammerhead, F82-F99 on the south-east arm).
 * - Published (Canadian Consulting Engineer, "Pearson International: new
 *   Terminal 1 building structural engineering",
 *   https://www.canadianconsultingengineer.com/features/pearson-international-new-terminal-1-building-structural-engineering/):
 *   the Departures hall roof is 43 two-hinged arches on a 2.25 degree
 *   radial grid spanning 66 m between pins, every fourth arch exposed in a
 *   radial skylight; the north curtain wall is 13 m high and over 300 m
 *   long; the end walls are 13 m at the north, 20 m at the peak and 8 m at
 *   the south; the liner floors are three levels with partial fourths; the
 *   apron control tower is a 10 m shaft rising 43 m above the liner roof,
 *   70 m above the apron. Wikipedia ("Toronto Pearson International
 *   Airport"): Terminal 1 opened 2004; the apron tower holds the GTAA's
 *   apron management.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Toronto_Pearson_Airport-Terminal_1.JPG, Qyd, CC BY 2.5 (the west end
 *     gable from the departures curb: the arched glass gable, the canopy's
 *     upturned lip, the stone base);
 *   Toronto_Pearson_Airport_-_Terminal_1.JPG, Qyd, CC BY 2.5 (panorama
 *     from the apron: the hub's airside face, the tower, the hall roof);
 *   CYYZ_Toronto_Pearson_International_0024.jpg, ImagePerson, CC0 (from the
 *     air to the east: the hall's curved vault and glass east gable, the
 *     tower on its round podium at Pier F, Pier F's jet bridges);
 *   Pearson_International_Airport,_Toronto_(506136)_(26205931012).jpg and
 *     (506135)_(26205933762).jpg, Robert Linsdell, CC BY 2.0 (from the
 *     airfield: the tower's stages, the pier fascia and glazing, the hall
 *     roof's bands behind);
 *   Terminal_1_(4395427754).jpg, Tino Rossini, CC BY 2.0 (the north front
 *     and tower from the departures ramp);
 *   T1_(7854214172).jpg, BriYYZ, CC BY-SA 2.0, and
 *     Toronto_L.B._Pearson_Intl_YYZ_(5596984044).jpg, abdallahh, CC BY 2.0
 *     (pier walls, jet bridges, tower).
 * - Colours: hall roof silver metal; flat roofs a darker grey membrane;
 *   piers and liner pale grey panels with grey-teal glass, white fascias;
 *   jet bridges grey; tower pale grey with a dark band
 *   and a dark cab; jet bridges white.
 *
 * Heights. There is no open lidar here (docs/evidence.md allows USGS 3DEP
 * and county data; nothing Canadian), so heights are published or
 * photo-scaled:
 * - departures floor 13 m (the 13 m north wall under a 26 m eave:
 *   estimated, photo-scaled from the people at the west gable, Qyd);
 * - hall: north eave 26, crest 33.5 at 38% of the span, south pin 21
 *   (published wall heights 13 / 20 / 8 over the departures floor);
 * - liner roof 22 (published three levels and partial fourths), piers
 *   18.5 to the fascia top with two glazed levels (photo-scaled: the pier
 *   fascia against the hall crest and the Embraer 190's 10.6 m tail beside
 *   Pier F in Linsdell 506136);
 * - tower: published 70 m above the apron; its stages photo-scaled from
 *   the 10 m shaft in Linsdell 506136 (podium 27, i.e. 43 m under the top, drum 47.5-59.5, neck,
 *   cab 63.5-69, roof 70, antennas 74).
 * Estimated: the tower's place in plan (on Pier F's axis 35 m inside the
 *   hub's airside face, from the ImagePerson aerial and the Qyd panorama;
 *   OSM has no node for it); the canopy's 12 m reach and lip; jet-bridge
 *   floor 4.5 m (each bridge fixed to the wall at the nearest point of the
 *   outline; in the low model bridges whose roots crowd within 7 m are
 *   left out); the four roof bands' offsets (+-0.7 to 1.3 m off the arch,
 *   read from the ImagePerson aerial, not measured).
 * Left out: the elevated departures roadway and its ramps (not building),
 *   the Terminal 1 garage and the Link train station (separate OSM
 *   buildings), mullions in the low model, signage.
 * Doubts: no photo shows the north-west arm or the far end of the
 *   south-east arm closely; they are drawn like Pier F. The narrow strip in
 *   the outline running north-north-east from the south-east arm's root is
 *   drawn as an 8 m enclosed bridge (no photo). The Hammerhead is drawn at
 *   pier height; its roof may differ.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { clean, cap, walls, lathe, area, type XY } from './clt-terminal'
import { surface, panelRow, mullions, bandRow, orient, writeModel, len2, newParts, type Parts } from './la-lax-tom-bradley-terminal'
import { wallBridges } from './airport-jet-bridge'

export type { XY }

// ---------------------------------------------------------------------------
// The YYZ/YVR terminal kit

/** Point in polygon (even-odd). */
export function inPoly(p: XY, r: XY[]): boolean {
  let c = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const a = r[i], b = r[j]
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c
  }
  return c
}

/** A convex planar face (fan) facing n, wound to agree with it. */
export function face(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i < pts.length - 1; i++) p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [n, n, n])
}

/** A box on the ground plan: centre c, along unit u, half-length l, half-width w, z0..z1. */
export function orientedBox(wall: Part, top: Part, c: XY, u: XY, l: number, w: number, z0: number, z1: number) {
  const v: XY = [-u[1], u[0]]
  let r: XY[] = [[-l, -w], [l, -w], [l, w], [-l, w]].map(([s, t]) => [c[0] + u[0] * s + v[0] * t, c[1] + u[1] * s + v[1] * t] as XY)
  if (area(r) < 0) r = r.reverse()
  walls(wall, r, z0, z1); cap(top, r, z1)
}

/**
 * A flat-roofed block from an outline: walls z0..z1 (cap at z1), glazed
 * panels on every edge at least `minEdge` long between glass[0] and
 * glass[1], a white fascia band at the top. Detail adds mullions.
 */
export function outlineBlock(P: Parts, ring: XY[], z0: number, z1: number, o: { glass?: [number, number][] | null; bay?: number; detail: boolean; minEdge?: number; fascia?: number; wall?: Part; top?: Part; skip?: (a: XY, b: XY) => boolean }) {
  const r = ring
  walls(o.wall ?? P.wall, r, z0, z1)
  cap(o.top ?? P.flat, r, z1)
  const minEdge = o.minEdge ?? (o.detail ? 7 : 11)
  const bay = o.bay ?? (o.detail ? 6 : 12)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (o.skip?.(a, b)) continue
    const L = len2(a, b)
    if (L >= minEdge && o.glass) for (const [g0, g1] of o.glass) {
      panelRow(P.win, a, b, g0, g1, { bay, gap: 1.0, end: 0.8 })
      if (o.detail) mullions(P.trim, a, b, g0, g1, 2.4, 0.14, 0.1)
    }
    if (o.fascia && L >= (o.detail ? 3 : 7)) bandRow(P.trim, a, b, z1 - o.fascia, z1 + 0.15, 0.12)
  }
}

/**
 * The low model's outline: small nubs (gate stair rooms, jogs) cut off where
 * a chord under `maxChord` replaces a path over `ratio` times longer.
 */
export function denub(ring: XY[], maxChord = 10, ratio = 2.2, look = 10): XY[] {
  const n = ring.length, out: XY[] = []
  let i = 0
  while (i < n) {
    out.push(ring[i])
    let best = i + 1, path = 0
    for (let j = i + 1; j <= Math.min(n, i + look); j++) {
      path += len2(ring[(j - 1) % n], ring[j % n])
      const ch = len2(ring[i], ring[j % n])
      if (j > i + 1 && ch < maxChord && path > ratio * ch + 2) best = j
    }
    i = best
  }
  return clean(out, 0.5)
}

/** Distance from p to the nearest edge of any ring. */
export function ringDist(p: XY, rings: XY[][]): number {
  let d = Infinity
  for (const r of rings) for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / L2))
    d = Math.min(d, Math.hypot(p[0] - a[0] - t * (b[0] - a[0]), p[1] - a[1] - t * (b[1] - a[1])))
  }
  return d
}
/** Jet bridges that touch these rings (an end within `d`, or inside), building end first. */
export function ownBridges(lines: XY[][], rings: XY[][], d = 4): XY[][] {
  return orient(lines.filter((l) => [l[0], l.at(-1)!].some((p) => ringDist(p, rings) < d || rings.some((r) => inPoly(p, r)))), rings)
}

/**
 * Jet bridges fixed to the wall: each line's building end moved onto the
 * nearest point of the `rings` (gateBridge sets it into the wall). Low: one
 * box per bridge, bridges whose roots crowd within 7 m of one already drawn
 * left out; detail: every bridge with its legs, rotundas and cab (the shared
 * airport-jet-bridge).
 */
export function attachedBridges(p: Part, lines: XY[][], rings: XY[][], z: number, detail: boolean) {
  wallBridges(p, lines, rings, z, detail, { crowd: 7 })
}

/** Rooftop plant: boxes every `step` along a->b (where inside `ring`), on a roof at z. */
export function spineBoxes(P: Parts, ring: XY[], a: XY, b: XY, z: number, o: { step: number; l: number; w: number; h: number; off?: number }) {
  const L = len2(a, b), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], v: XY = [-u[1], u[0]]
  for (let s = o.step / 2; s < L; s += o.step) {
    const c: XY = [a[0] + u[0] * s + v[0] * (o.off ?? 0), a[1] + u[1] * s + v[1] * (o.off ?? 0)]
    const corners: XY[] = [[-o.l, -o.w], [o.l, -o.w], [o.l, o.w], [-o.l, o.w]].map(([p, q]) => [c[0] + u[0] * p + v[0] * q, c[1] + u[1] * p + v[1] * q] as XY)
    if (corners.every((q) => inPoly(q, ring))) orientedBox(P.wall, P.flat, c, u, o.l, o.w, z, z + o.h)
  }
}

/** Materials: the six parts, jet bridges sharing `trim`, `metal` slot used for structural glass. */
export type Kit = Parts

// ---------------------------------------------------------------------------
// Terminal 1

export const ANCHOR = { lng: -79.6123264, lat: 43.6798909 }
export const BEARING = 0

/** Centre of the north front's arc (fitted to OSM, 28 nodes within 0.65 m), radius 195. */
const C: XY = [63.3, 356.3]
const R0 = 195, SPAN = 66, R1 = R0 + SPAN, A0 = -137.6, A1 = -48.6
const pol = (r: number, a: number): XY => [C[0] + r * Math.cos((a * Math.PI) / 180), C[1] + r * Math.sin((a * Math.PI) / 180)]
const Z_DEP = 13, Z_LINER = 22, Z_PIER = 18.5, Z_JB = 4.5, Z_EAVE = 26, Z_CREST = 33.5, Z_SOUTH = 21, CREST_S = 0.38
const REACH = 12, ROOF_T = 1.2
/** The roof's bands across the span (fractions of it) and how far each stands off the smooth arch: the steps the aerial shows. */
const BANDS = [0, 0.2, 0.5, 0.76, 1], OFF = [-1.3, 0.7, -0.2, -1.1]
const band = (s: number) => (s < BANDS[1] ? 0 : s < BANDS[2] ? 1 : s < BANDS[3] ? 2 : 3)
/** The smooth arch over the departures floor: north eave 26, crest 33.5, south pin 21. */
function zs(r: number): number {
  const s = Math.min(1, Math.max(0, (r - R0) / SPAN))
  return s <= CREST_S ? Z_EAVE + (Z_CREST - Z_EAVE) * Math.sin((Math.PI / 2) * (s / CREST_S)) : Z_SOUTH + (Z_CREST - Z_SOUTH) * Math.cos((Math.PI / 2) * ((s - CREST_S) / (1 - CREST_S)))
}
/** Hall roof height at radius r: the arch stepped in four bands, and the canopy beyond the north wall. */
function zr(r: number, k?: number): number {
  if (r < R0) { const t = (R0 - r) / REACH; return Z_EAVE + OFF[0] - 4.6 * Math.pow(t, 0.8) + 1.4 * Math.pow(t, 5) }
  return zs(r) + OFF[k ?? band(Math.min(0.9999, (r - R0) / SPAN))]
}
/** Radii from ra to rb in n steps, with the band edges in (each twice, a hair apart). */
function radii(ra: number, rb: number, n: number): number[] {
  const out = Array.from({ length: n + 1 }, (_, i) => ra + ((rb - ra) * i) / n)
  for (const b of BANDS.slice(1, -1)) { const r = R0 + SPAN * b; if (r > ra && r < rb) out.push(r - 0.01, r + 0.01) }
  return out.sort((p, q) => p - q)
}

/** The hub: outline nodes in the hall's sector out to r 372 (the airside faces), without the gate nubs. */
function hubRing(): XY[] {
  const drop = new Set<number>()
  for (const [i0, i1] of [[2, 5], [9, 19], [24, 35], [367, 377], [382, 391], [395, 404]]) for (let i = i0; i <= i1; i++) drop.add(i)
  return clean(T1.filter((p, i) => {
    if (drop.has(i)) return false
    const r = Math.hypot(p[0] - C[0], p[1] - C[1]), a = (Math.atan2(p[1] - C[1], p[0] - C[0]) * 180) / Math.PI
    return r <= 372 && a >= -142 && a <= -44
  }), 0.3)
}

function hall(P: Parts, G: Part, detail: boolean) {
  const nu = detail ? 22 : 10, nv = detail ? 40 : 14, nc = detail ? 6 : 3
  const ang = (v: number) => A0 + (A1 - A0) * v
  // the vault, north wall to south pins
  for (let k = 0; k < 4; k++) {
    const ra = R0 + SPAN * BANDS[k], rb = R0 + SPAN * BANDS[k + 1], n = Math.max(2, Math.round((nu * (BANDS[k + 1] - BANDS[k])) + 1))
    surface(P.roof, (u, v) => { const r = ra + (rb - ra) * u; const [x, y] = pol(r, ang(v)); return [x, y, zr(r, k)] }, n, nv)
    if (k === 0) continue
    // the step between band k-1 and k: a glazed riser
    for (let j = 0; j < nv; j++) {
      const a = ang(j / nv), b = ang((j + 1) / nv), m = ((a + b) / 2) * Math.PI / 180
      const za = zr(ra, k - 1), zb = zr(ra, k), up = zb > za
      const [xa, ya] = pol(ra, a), [xb, yb] = pol(ra, b)
      const n3: V3 = up ? [-Math.cos(m), -Math.sin(m), 0] : [Math.cos(m), Math.sin(m), 0]
      face(G, [[xa, ya, Math.min(za, zb)], [xb, yb, Math.min(za, zb)], [xb, yb, Math.max(za, zb)], [xa, ya, Math.max(za, zb)]], n3)
    }
  }
  // the canopy over the curb: top, soffit, the lip's edge
  surface(P.roof, (u, v) => { const r = R0 - REACH + REACH * u; const [x, y] = pol(r, ang(v)); return [x, y, zr(r)] }, nc, nv)
  surface(P.flat, (u, v) => { const r = R0 - REACH + REACH * u; const [x, y] = pol(r, ang(v)); return [x, y, zr(r) - ROOF_T] }, nc, nv, false)
  for (let j = 0; j < nv; j++) {
    const a = ang(j / nv), b = ang((j + 1) / nv), r = R0 - REACH, za = zr(r)
    const [xa, ya] = pol(r, a), [xb, yb] = pol(r, b), m = (a + b) / 2
    const n: V3 = [-Math.cos((m * Math.PI) / 180), -Math.sin((m * Math.PI) / 180), 0]
    face(P.trim, [[xa, ya, za - ROOF_T], [xb, yb, za - ROOF_T], [xb, yb, za + 0.05], [xa, ya, za + 0.05]], n)
  }
  // the south edge, where the vault lands on the liner roof
  for (let j = 0; j < nv; j++) {
    const a = ang(j / nv), b = ang((j + 1) / nv), m = (a + b) / 2
    const [xa, ya] = pol(R1, a), [xb, yb] = pol(R1, b)
    face(P.roof, [[xa, ya, Z_LINER], [xb, yb, Z_LINER], [xb, yb, zr(R1)], [xa, ya, zr(R1)]], [Math.cos((m * Math.PI) / 180), Math.sin((m * Math.PI) / 180), 0])
  }
  // the north glass wall: backing over the liner, glass bays (one per arch) from the departures level to the eave
  const bays = detail ? 40 : 14
  for (let j = 0; j < bays; j++) {
    const a = ang(j / bays), b = ang((j + 1) / bays), m = (a + b) / 2, n: V3 = [-Math.cos((m * Math.PI) / 180), -Math.sin((m * Math.PI) / 180), 0]
    const [xa, ya] = pol(R0, a), [xb, yb] = pol(R0, b)
    face(P.wall, [[xa, ya, Z_LINER], [xb, yb, Z_LINER], [xb, yb, Z_EAVE], [xa, ya, Z_EAVE]], n)
    const g = 0.35 / (R0 * Math.PI / 180), [ga, gb] = [a + g, b - g]
    const [pa, qa] = pol(R0 - 0.08, ga), [pb, qb] = pol(R0 - 0.08, gb)
    face(P.win, [[pa, qa, Z_PIER + 0.4], [pb, qb, Z_PIER + 0.4], [pb, qb, Z_EAVE - 0.6], [pa, qa, Z_EAVE - 0.6]], n)
    if (detail) { // a transom every 4 m (the curtain wall's channels) and the exposed north columns
      for (const z of [Z_DEP + 4, Z_DEP + 8, Z_DEP + 12]) {
        const [pa2, qa2] = pol(R0 - 0.14, a), [pb2, qb2] = pol(R0 - 0.14, b)
        face(P.trim, [[pa2, qa2, z - 0.12], [pb2, qb2, z - 0.12], [pb2, qb2, z + 0.12], [pa2, qa2, z + 0.12]], n)
      }
      if (j % 2 === 0) { const [cx, cy] = pol(R0 - 4.5, a); lathe(P.trim, cx, cy, [[0.01, Z_PIER], [0.4, Z_PIER], [0.4, zr(R0 - 4.5) - ROOF_T], [0.01, zr(R0 - 4.5) - ROOF_T]], 8) }
    }
  }
  // the end gables: arched glass from the liner roof to the vault, a fascia on the roof edge
  for (const [aE, sgn] of [[A0, -1], [A1, 1]] as [number, number][]) {
    const t: V3 = [-Math.sin((aE * Math.PI) / 180) * sgn, Math.cos((aE * Math.PI) / 180) * sgn, 0]
    const rs = radii(R0, R1, detail ? 16 : 8)
    for (let i = 0; i < rs.length - 1; i++) {
      const ra = rs[i], rb = rs[i + 1]
      const [xa, ya] = pol(ra, aE), [xb, yb] = pol(rb, aE)
      face(P.win, [[xa, ya, Z_LINER], [xb, yb, Z_LINER], [xb, yb, zr(rb) - 0.9], [xa, ya, zr(ra) - 0.9]], t)
      face(P.trim, [[xa, ya, zr(ra) - 0.9], [xb, yb, zr(rb) - 0.9], [xb, yb, zr(rb) + 0.06], [xa, ya, zr(ra) + 0.06]], t)
      if (detail && i % 3 === 1) { const [mx, my] = [xb + t[0] * 0.1, yb + t[1] * 0.1]; face(P.trim, [[mx - 0.1 * t[1], my + 0.1 * t[0], Z_LINER], [mx + 0.1 * t[1], my - 0.1 * t[0], Z_LINER], [mx + 0.1 * t[1], my - 0.1 * t[0], zr(rb) - 0.9], [mx - 0.1 * t[1], my + 0.1 * t[0], zr(rb) - 0.9]], t) }
    }
    for (let i = 0; i < nc; i++) { // the canopy's end
      const ra = R0 - REACH + (REACH * i) / nc, rb = R0 - REACH + (REACH * (i + 1)) / nc
      const [xa, ya] = pol(ra, aE), [xb, yb] = pol(rb, aE)
      face(P.trim, [[xa, ya, zr(ra) - ROOF_T], [xb, yb, zr(rb) - ROOF_T], [xb, yb, zr(rb) + 0.05], [xa, ya, zr(ra) + 0.05]], t)
    }
  }
  // radial skylights over every fourth arch (9 degrees apart): a raised glazed lantern
  // along the exposed arch, its white crown rib standing over the roof (the humps
  // seen along the roof from the airfield)
  for (let k = 1; k * 9 < A1 - A0 - 2; k++) {
    const a = A0 + k * 9, hw = (2.0 / (R0 * Math.PI)) * 180, hc = (0.7 / (R0 * Math.PI)) * 180, H = 1.6
    const rs = radii(R0 + 1.0, R1 - 1.0, detail ? 14 : 3)
    for (let i = 0; i < rs.length - 1; i++) {
      const ra = rs[i], rb = rs[i + 1]
      if (rb - ra < 0.1) continue
      const za = zr(ra), zb = zr(rb), m = (a * Math.PI) / 180, dz = (zb - za) / (rb - ra)
      const P3 = (r: number, aa: number, z: number): V3 => { const [x, y] = pol(r, aa); return [x, y, z] }
      for (const sg of [-1, 1]) { // the glazed sides, sloping in to the crown
        const tn: V3 = [-Math.sin(m) * sg, Math.cos(m) * sg, 0.8]
        face(G, [P3(ra, a + sg * hw, za + 0.1), P3(rb, a + sg * hw, zb + 0.1), P3(rb, a + sg * hc, zb + H), P3(ra, a + sg * hc, za + H)], tn)
      }
      face(P.trim, [P3(ra, a - hc, za + H), P3(rb, a - hc, zb + H), P3(rb, a + hc, zb + H), P3(ra, a + hc, za + H)], [-dz * Math.cos(m), -dz * Math.sin(m), 1])
    }
    for (const [r, sg] of [[R0 + 1.0, -1], [R1 - 1.0, 1]] as [number, number][]) { // the lantern's ends
      const z = zr(r), m = (a * Math.PI) / 180, n: V3 = [Math.cos(m) * sg, Math.sin(m) * sg, 0]
      const [x0, y0] = pol(r, a - hw), [x1, y1] = pol(r, a + hw), [x2, y2] = pol(r, a + hc), [x3, y3] = pol(r, a - hc)
      face(G, [[x0, y0, z + 0.1], [x1, y1, z + 0.1], [x2, y2, z + H], [x3, y3, z + H]], n)
    }
  }
}

/** The apron control tower on its round podium (published 70 m; stages photo-scaled). */
function apronTower(P: Parts, detail: boolean) {
  const [x, y] = TOWER, seg = detail ? 24 : 16
  lathe(P.wall, x, y, [[0.01, Z_LINER], [15, Z_LINER], [15, 27], [0.01, 27]], seg)
  if (detail) for (let k = 0; k < seg; k += 2) { const a0 = (k / seg) * 2 * Math.PI, a1 = ((k + 1) / seg) * 2 * Math.PI; const n: V3 = [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), 0]; face(P.win, [[x + 15.06 * Math.cos(a0), y + 15.06 * Math.sin(a0), 22], [x + 15.06 * Math.cos(a1), y + 15.06 * Math.sin(a1), 22], [x + 15.06 * Math.cos(a1), y + 15.06 * Math.sin(a1), 25.5], [x + 15.06 * Math.cos(a0), y + 15.06 * Math.sin(a0), 25.5]], n) }
  lathe(P.roof, x, y, [[0.01, 27], [5, 27], [5, 47.5], [0.01, 47.5]], seg) // the shaft, pale metal
  lathe(P.wall, x, y, [[5, 47.5], [8.75, 47.8], [8.75, 50.8], [0.01, 50.8]], seg)
  lathe(P.win, x, y, [[0.01, 50.8], [8.8, 50.8], [8.8, 53.2], [0.01, 53.2]], seg) // the drum's dark window band
  lathe(P.wall, x, y, [[0.01, 53.2], [8.75, 53.2], [8.75, 59.5], [6.25, 59.8], [0.01, 59.8]], seg)
  lathe(P.roof, x, y, [[0.01, 59.8], [6.25, 59.8], [6.25, 63.5], [0.01, 63.5]], seg) // the neck
  lathe(P.win, x, y, [[0.01, 63.5], [8.4, 63.5], [9.1, 69], [0.01, 69]], seg) // the cab, leaning out
  lathe(P.trim, x, y, [[0.01, 68.9], [9.5, 68.9], [9.5, 69.6], [7.5, 70], [0.01, 70]], seg)
  for (const [dx, dy, h] of [[2, 1, 74], [-2.5, -1, 73], [0.5, -3, 72.5]] as [number, number, number][]) lathe(P.trim, x + dx, y + dy, [[0.01, 70], [0.16, 70], [0.1, h], [0.01, h]], 6)
}

export function build(detail: boolean) {
  const P = newParts(), G = new Part()
  const T = detail ? clean(T1MAIN(), 0.35) : denub(clean(T1MAIN(), 1.0))
  // piers and the whole footprint: pale walls, the glazed gate level, the white fascia
  outlineBlock(P, T, 0, Z_PIER, { glass: [[4.2, 8.6], [10.2, 16.8]], detail, fascia: 1.3, minEdge: detail ? 6 : 18, bay: detail ? 7 : 24 })
  // the hub's liner floors
  const hub = hubRing()
  walls(P.wall, hub, Z_PIER, Z_LINER); cap(P.flat, hub, Z_LINER)
  for (let i = 0; i < hub.length; i++) { const a = hub[i], b = hub[(i + 1) % hub.length]; if (len2(a, b) > (detail ? 4 : 9)) bandRow(P.trim, a, b, Z_LINER - 1.0, Z_LINER + 0.15, 0.12); if (len2(a, b) > 12) panelRow(P.win, a, b, Z_PIER + 0.6, Z_LINER - 1.3, { bay: detail ? 6 : 20, gap: 1.0, end: 1 }) }
  hall(P, G, detail)
  apronTower(P, detail)
  // jet bridges
  attachedBridges(P.flat, ownBridges(JB, [T1]), [T], Z_JB, detail)
  // the narrow enclosed link north-north-east of the south-east arm (OSM; no photo): 8 m
  outlineBlock(P, clean(SLIVER_(), 0.2), 0, 8, { glass: null, detail, fascia: 0.8 })
  const mats: Array<{ part: Part; material: MaterialSpec }> = [
    { part: P.roof, material: finish('yyz-t1-roof-silver', 0xccd1d4, 0.4) },
    { part: P.wall, material: finish('yyz-t1-wall', 0xd5d5cf) },
    { part: P.win, material: { name: 'window', color: 0x67838d, roughness: 0.35 } },
    { part: P.flat, material: finish('yyz-t1-roof-flat', 0xa3a8ab) },
    { part: P.trim, material: PALETTE.trim },
    { part: G, material: PALETTE.glass },
  ]
  return mats
}

/** The outline without the narrow link (nodes 93-96), and the link itself. */
const T1MAIN = (): XY[] => [...T1.slice(0, 93), ...T1.slice(97)]
const SLIVER_ = (): XY[] => T1.slice(92, 98)

/** The apron tower's centre (estimated, see the header). */
const TOWER: XY = [57, 22]

// ---------------------------------------------------------------------------
// OSM geometry in the model frame (tools: the OSM API map call, simplified to 0.5 m)

// way/59439578: 660 vertices
export const T1: XY[] = [[80.6, -10.2], [97.6, -25.0], [102.7, -19.2], [98.8, -15.8], [96.2, -18.7], [83.1, -7.4], [92.7, 3.3], [111.9, 20.8], [134.0, 36.7], [145.3, 19.0], [144.7, 18.7], [147.0, 15.0], [147.8, 14.9], [148.8, 4.2], [151.8, 4.4], [150.8, 16.1], [150.2, 17.0], [156.2, 21.0], [153.9, 24.4], [148.0, 20.7], [136.6, 38.3], [154.8, 48.8], [175.0, 58.0], [183.3, 60.9], [190.4, 41.1], [189.7, 40.9], [191.0, 37.0], [191.6, 37.2], [193.0, 33.2], [200.9, 35.9], [199.9, 39.0], [194.9, 37.2], [194.6, 38.2], [201.2, 40.5], [199.9, 44.5], [193.2, 42.1], [186.2, 61.9], [188.5, 62.7], [192.5, 50.7], [217.8, 54.8], [221.0, 38.5], [220.3, 38.4], [220.7, 35.2], [265.7, -12.1], [266.7, -12.9], [295.1, -19.4], [305.0, -29.9], [302.7, -32.2], [305.5, -34.2], [307.2, -32.3], [327.6, -53.6], [325.3, -55.9], [328.1, -57.8], [329.9, -56.0], [352.3, -79.7], [350.0, -81.7], [351.0, -82.9], [352.8, -83.8], [354.7, -82.0], [376.2, -104.8], [373.9, -106.9], [374.9, -108.0], [376.6, -108.9], [378.5, -107.2], [399.5, -129.4], [397.3, -131.5], [400.2, -133.5], [401.7, -131.8], [407.5, -137.9], [442.2, -105.6], [431.3, -93.9], [421.4, -103.2], [403.2, -84.3], [413.2, -74.8], [403.5, -64.6], [393.6, -73.9], [377.0, -56.9], [386.9, -47.4], [375.7, -35.4], [365.8, -44.7], [347.6, -25.7], [357.5, -16.3], [347.8, -6.1], [338.0, -15.3], [320.9, 2.3], [330.9, 11.6], [327.0, 15.7], [329.2, 17.9], [320.5, 26.5], [322.1, 27.8], [319.8, 30.4], [318.3, 29.0], [315.3, 32.4], [327.4, 92.7], [363.3, 143.5], [360.9, 145.8], [324.9, 96.5], [312.8, 38.9], [312.5, 29.8], [319.5, 22.5], [310.2, 13.7], [309.1, 15.1], [306.5, 12.7], [309.6, 9.4], [287.5, -11.6], [270.3, -8.0], [227.0, 38.0], [224.0, 57.5], [225.6, 57.8], [227.7, 64.2], [224.6, 67.6], [200.1, 63.3], [199.1, 66.1], [201.0, 66.8], [195.0, 88.0], [199.9, 89.3], [196.4, 96.5], [216.4, 107.6], [245.3, 127.9], [267.0, 147.1], [263.0, 151.4], [270.3, 159.1], [267.1, 162.0], [263.0, 157.9], [257.0, 163.8], [259.4, 166.2], [206.1, 218.0], [205.2, 217.0], [202.4, 219.6], [184.0, 203.0], [170.2, 192.9], [146.3, 179.6], [132.0, 173.5], [116.4, 168.6], [90.7, 162.7], [75.8, 161.2], [58.8, 161.0], [34.2, 163.2], [21.2, 165.7], [9.2, 168.8], [-14.9, 178.0], [-42.7, 192.5], [-47.5, 195.8], [-69.8, 213.2], [-88.2, 231.7], [-143.0, 180.2], [-143.1, 177.9], [-147.0, 178.7], [-160.7, 197.2], [-144.3, 234.6], [-111.0, 265.9], [-137.2, 293.5], [-171.2, 261.5], [-153.1, 242.7], [-169.1, 205.9], [-243.9, 284.6], [-254.0, 275.1], [-352.1, 377.3], [-355.6, 374.0], [-345.6, 362.5], [-350.9, 357.0], [-345.9, 351.9], [-344.7, 353.0], [-339.7, 332.0], [-336.1, 332.7], [-341.3, 354.8], [-337.3, 354.7], [-310.9, 326.9], [-321.1, 317.1], [-293.8, 288.3], [-311.5, 270.9], [-315.5, 274.9], [-317.7, 272.8], [-310.3, 265.3], [-307.4, 266.3], [-308.7, 268.2], [-291.0, 285.4], [-250.8, 243.1], [-269.5, 226.1], [-262.6, 218.9], [-260.1, 221.3], [-264.4, 225.8], [-248.6, 240.8], [-222.6, 213.6], [-223.2, 213.0], [-209.3, 198.5], [-205.9, 175.1], [-232.2, 174.0], [-232.4, 177.2], [-236.7, 177.1], [-236.5, 173.7], [-240.4, 173.6], [-239.5, 159.7], [-236.5, 160.0], [-237.1, 170.7], [-236.1, 170.7], [-235.9, 164.6], [-231.3, 164.8], [-231.5, 170.8], [-205.8, 172.2], [-204.9, 156.9], [-205.4, 136.9], [-207.7, 115.5], [-239.9, 85.0], [-254.5, 100.4], [-254.0, 100.8], [-256.4, 103.2], [-276.2, 106.7], [-276.7, 103.5], [-259.5, 100.9], [-263.6, 96.5], [-261.3, 94.0], [-256.8, 98.2], [-242.2, 83.0], [-285.2, 42.3], [-299.7, 57.6], [-297.1, 60.1], [-300.8, 64.0], [-303.4, 61.5], [-314.2, 72.9], [-316.5, 70.7], [-305.7, 59.3], [-310.3, 55.1], [-306.5, 51.3], [-302.0, 55.4], [-287.5, 40.2], [-311.9, 17.1], [-321.4, 26.9], [-322.4, 26.0], [-337.5, 41.7], [-334.8, 44.2], [-338.5, 48.1], [-341.2, 45.6], [-348.4, 53.1], [-350.7, 51.0], [-343.4, 43.5], [-347.9, 39.2], [-344.3, 35.3], [-339.7, 39.6], [-324.6, 23.8], [-353.6, -3.7], [-368.1, 11.0], [-368.4, 12.6], [-370.7, 15.0], [-371.3, 14.4], [-375.6, 18.7], [-390.9, 11.3], [-388.8, 9.0], [-376.2, 15.0], [-373.4, 12.4], [-377.8, 8.3], [-375.6, 5.8], [-371.1, 10.0], [-355.9, -5.9], [-384.9, -33.2], [-388.2, -29.9], [-414.4, -20.0], [-415.5, -23.1], [-410.0, -25.1], [-412.2, -30.8], [-409.1, -32.0], [-406.9, -26.3], [-390.0, -32.6], [-387.3, -35.4], [-393.5, -41.4], [-390.3, -46.4], [-406.3, -57.3], [-409.7, -52.2], [-412.5, -54.2], [-407.0, -62.3], [-404.2, -60.3], [-404.5, -59.9], [-388.5, -49.1], [-382.7, -56.9], [-404.1, -74.1], [-401.4, -77.5], [-398.9, -75.5], [-399.5, -74.7], [-398.3, -73.7], [-394.5, -78.5], [-391.8, -76.4], [-395.7, -71.5], [-380.6, -59.4], [-366.4, -74.1], [-368.9, -76.7], [-368.5, -101.0], [-369.0, -100.8], [-371.4, -105.6], [-370.8, -105.8], [-379.0, -121.5], [-373.0, -124.3], [-365.1, -109.2], [-361.0, -111.1], [-358.4, -105.9], [-362.4, -104.0], [-362.1, -79.0], [-353.5, -85.1], [-354.6, -86.4], [-346.1, -110.7], [-352.0, -112.7], [-350.8, -115.9], [-338.5, -111.6], [-339.6, -108.4], [-340.8, -108.2], [-347.5, -87.5], [-311.1, -53.1], [-296.1, -68.9], [-296.1, -69.7], [-299.0, -72.5], [-296.9, -74.8], [-286.3, -65.6], [-289.3, -62.6], [-293.8, -66.7], [-308.9, -50.8], [-290.3, -33.3], [-275.2, -49.2], [-277.8, -51.7], [-274.1, -55.6], [-271.5, -53.2], [-267.3, -57.5], [-252.3, -43.3], [-254.5, -41.1], [-267.1, -53.0], [-269.2, -50.9], [-264.7, -46.7], [-268.4, -42.9], [-272.8, -47.0], [-288.0, -31.1], [-276.5, -20.3], [-283.8, -12.6], [-259.3, 10.4], [-244.8, -4.8], [-244.8, -5.6], [-249.7, -10.3], [-241.3, -19.3], [-238.9, -17.1], [-245.3, -10.4], [-235.0, -1.6], [-238.0, 1.6], [-242.4, -2.6], [-257.0, 12.6], [-242.0, 26.9], [-227.3, 11.7], [-230.0, 9.2], [-226.3, 5.3], [-223.7, 7.7], [-218.5, 2.3], [-216.2, 4.4], [-221.4, 9.9], [-217.0, 14.1], [-220.6, 18.0], [-225.0, 13.8], [-239.6, 29.1], [-193.2, 72.9], [-178.7, 57.7], [-178.7, 56.9], [-184.6, 51.4], [-182.5, 49.1], [-176.5, 54.6], [-176.0, 54.1], [-168.9, 60.9], [-171.9, 64.0], [-176.3, 59.9], [-190.8, 75.1], [-180.3, 85.2], [-154.3, 86.1], [-123.6, 83.8], [-126.8, 63.0], [-127.5, 62.5], [-133.0, 63.3], [-134.3, 54.1], [-131.3, 53.7], [-130.5, 60.0], [-128.0, 59.7], [-128.0, 59.0], [-117.3, 57.4], [-116.7, 61.4], [-123.8, 62.5], [-120.5, 83.3], [-102.3, 79.8], [-88.5, 76.1], [-71.9, 70.4], [-79.8, 50.9], [-80.3, 51.2], [-82.0, 47.2], [-81.3, 46.9], [-85.2, 37.3], [-82.6, 36.2], [-78.6, 45.9], [-71.9, 43.1], [-70.2, 47.0], [-76.9, 49.8], [-69.0, 69.3], [-47.8, 59.7], [-22.1, 44.4], [-34.2, 27.0], [-34.7, 27.4], [-37.0, 24.0], [-36.5, 23.6], [-42.5, 15.1], [-40.1, 13.3], [-34.0, 21.8], [-28.2, 17.7], [-25.7, 21.1], [-31.7, 25.3], [-19.5, 42.6], [-5.2, 31.7], [10.9, 17.2], [28.8, -2.3], [36.4, -12.2], [35.6, -38.5], [11.1, -37.3], [10.9, -47.0], [14.3, -47.1], [14.5, -41.0], [35.5, -41.5], [34.1, -95.7], [12.9, -95.3], [12.9, -91.6], [7.6, -91.5], [7.5, -95.0], [-2.9, -94.8], [-3.0, -96.2], [-3.0, -98.0], [7.4, -98.2], [7.3, -104.4], [12.8, -104.4], [12.9, -98.4], [34.0, -98.9], [33.4, -121.1], [12.3, -120.8], [12.3, -120.1], [-2.0, -120.3], [-2.0, -123.4], [8.8, -123.8], [8.7, -129.8], [12.1, -129.9], [12.2, -123.9], [33.3, -124.4], [31.6, -188.0], [7.1, -186.9], [7.1, -188.8], [6.9, -196.7], [10.3, -196.7], [10.4, -190.6], [31.5, -191.2], [29.6, -264.4], [8.4, -263.9], [8.4, -263.4], [5.0, -263.3], [5.0, -263.9], [-31.2, -262.9], [-31.2, -266.1], [4.9, -267.0], [4.7, -273.1], [8.2, -273.2], [8.4, -267.1], [29.5, -267.7], [28.4, -310.5], [30.3, -310.6], [30.3, -313.2], [21.2, -310.0], [8.6, -303.3], [-2.4, -294.5], [-8.0, -288.5], [-23.6, -302.0], [-24.7, -301.0], [-42.9, -316.6], [-55.7, -301.8], [-51.7, -298.2], [-60.5, -288.0], [-78.1, -288.0], [-78.1, -291.0], [-63.6, -291.2], [-60.9, -292.4], [-56.2, -297.9], [-57.9, -299.3], [-62.6, -294.0], [-72.1, -302.2], [-67.4, -307.5], [-74.2, -313.4], [-77.0, -314.4], [-126.3, -314.3], [-126.2, -317.5], [-74.2, -317.6], [-65.3, -309.9], [-52.4, -324.8], [-68.0, -338.5], [-57.5, -350.0], [-74.4, -355.6], [-75.5, -351.9], [-86.2, -340.8], [-104.4, -341.1], [-104.5, -344.1], [-88.9, -344.0], [-86.5, -345.0], [-78.5, -353.4], [-77.5, -356.6], [-84.2, -358.8], [-80.2, -370.7], [-91.5, -374.5], [-90.2, -378.5], [-69.1, -371.4], [-70.6, -367.4], [-47.0, -359.2], [-38.0, -366.1], [-19.7, -377.1], [1.0, -385.7], [-4.3, -402.8], [-27.1, -396.1], [-32.2, -407.3], [-38.9, -404.2], [-44.0, -415.3], [-41.2, -416.6], [-37.3, -408.5], [-30.8, -411.5], [-25.9, -401.2], [-23.9, -400.3], [-5.2, -405.9], [-7.2, -412.6], [4.8, -416.1], [6.8, -410.0], [25.3, -415.5], [26.5, -417.2], [24.5, -433.0], [28.5, -433.5], [31.2, -413.0], [7.9, -406.0], [13.0, -389.3], [30.4, -392.8], [50.4, -394.1], [62.4, -393.7], [81.0, -391.1], [85.2, -408.4], [77.9, -410.2], [82.1, -427.5], [85.0, -426.7], [81.8, -412.6], [85.9, -411.6], [87.6, -418.4], [99.7, -415.5], [98.1, -408.6], [127.1, -401.7], [129.1, -402.7], [133.4, -411.2], [136.2, -409.7], [130.2, -397.7], [97.4, -405.4], [93.3, -388.2], [101.4, -385.7], [123.8, -376.0], [142.5, -364.2], [143.1, -365.0], [165.3, -373.8], [160.8, -385.2], [179.9, -392.8], [181.0, -389.9], [165.0, -383.5], [168.3, -374.9], [174.9, -377.5], [179.6, -365.9], [173.0, -363.3], [174.3, -360.1], [185.5, -349.3], [188.1, -348.4], [215.8, -348.8], [215.8, -345.7], [185.4, -345.2], [171.4, -358.4], [169.9, -362.1], [153.4, -355.6], [164.5, -344.8], [149.6, -330.3], [163.3, -316.1], [174.9, -327.3], [208.1, -327.9], [208.1, -324.8], [177.9, -324.3], [175.1, -323.0], [165.5, -313.8], [170.4, -308.7], [161.4, -300.1], [156.5, -305.1], [154.8, -303.5], [161.5, -296.6], [164.1, -295.5], [174.1, -295.7], [174.1, -292.6], [161.2, -292.5], [150.4, -303.5], [154.3, -307.4], [140.6, -321.6], [123.5, -304.8], [122.3, -306.0], [107.3, -291.6], [94.5, -302.6], [85.4, -308.0], [77.0, -311.7], [67.9, -314.1], [67.9, -311.5], [70.0, -311.3], [71.4, -257.6], [92.4, -258.2], [92.3, -264.3], [95.7, -264.4], [95.8, -258.3], [116.9, -258.9], [116.9, -255.8], [95.9, -255.2], [95.9, -254.6], [71.4, -254.5], [72.9, -195.4], [94.1, -196.1], [94.0, -202.3], [98.3, -202.4], [98.4, -196.2], [99.5, -196.3], [99.2, -206.4], [102.4, -206.5], [102.7, -193.2], [98.5, -193.2], [98.0, -192.5], [98.3, -177.7], [95.2, -177.6], [94.9, -192.4], [94.2, -193.0], [73.0, -192.4], [75.2, -114.3], [96.3, -114.8], [96.8, -115.4], [96.4, -134.5], [99.5, -134.5], [99.9, -115.5], [104.8, -115.1], [105.0, -105.9], [101.8, -105.9], [101.7, -111.9], [100.7, -111.9], [100.8, -105.7], [96.5, -105.7], [96.3, -111.6], [75.3, -111.2], [76.1, -80.9], [101.5, -82.1], [101.7, -72.3], [97.4, -72.2], [97.3, -78.2], [76.2, -77.8], [77.1, -42.8], [98.2, -43.3], [98.1, -49.5], [102.4, -49.5], [102.7, -39.7], [102.2, -39.7], [102.3, -26.9], [99.1, -26.9], [98.9, -39.5], [98.2, -40.1], [77.2, -39.6], [77.9, -13.4]]
// way/1081213253: 4 vertices
export const P1: XY[] = [[148.7, -313.3], [140.6, -321.6], [149.6, -330.3], [157.7, -321.8]]
// way/1081213254: 4 vertices
export const P2: XY[] = [[148.7, -313.3], [157.7, -321.8], [170.4, -308.7], [161.4, -300.1]]
// 71 aeroway=jet_bridge ways
export const JB: XY[][] = [[[-609.2, 200.8], [-613.0, 199.1], [-622.2, 210.1], [-625.3, 211.2]], [[-611.2, 219.5], [-614.9, 219.6], [-620.6, 240.8], [-622.6, 241.1]], [[-579.4, 235.8], [-582.0, 232.7], [-598.8, 235.3]], [[-590.1, 297.4], [-590.1, 293.3], [-600.9, 281.8]], [[-581.9, 359.9], [-583.5, 356.0], [-597.9, 360.9]], [[-565.8, 394.7], [-567.2, 391.7], [-587.5, 395.4]], [[-561.4, 445.2], [-579.3, 417.8], [-580.6, 418.3]], [[-544.5, 486.1], [-545.9, 482.1], [-564.2, 472.4]], [[-513.6, 509.3], [-514.7, 506.0], [-548.5, 505.2]], [[11.1, -39.1], [6.4, -39.2], [-7.1, -59.6], [-8.0, -63.6]], [[-12.6, -117.5], [-12.9, -113.1], [-4.4, -96.3], [-3.0, -96.2]], [[-3.6, -147.3], [-3.8, -122.1], [-2.0, -122.1]], [[-353.0, 333.7], [-353.8, 338.0], [-350.7, 354.0], [-349.3, 355.4]], [[-351.7, 304.4], [-353.5, 306.7], [-337.6, 330.0], [-338.1, 332.3]], [[-307.4, 266.3], [-306.4, 265.2], [-304.3, 244.1], [-302.7, 241.0]], [[-310.8, 236.7], [-312.8, 239.5], [-311.2, 265.5], [-311.0, 266.4]], [[-268.4, 225.1], [-271.2, 222.7], [-257.6, 200.3]], [[-238.1, 159.8], [-238.0, 157.9], [-249.9, 148.8], [-251.5, 145.7]], [[-296.3, 83.2], [-293.2, 84.7], [-278.9, 105.4], [-276.5, 105.0]], [[-350.0, 71.3], [-345.9, 74.2], [-318.4, 74.3], [-315.4, 71.8]], [[-388.7, 43.9], [-386.2, 46.2], [-353.2, 54.2], [-350.3, 51.6]], [[-412.6, -0.4], [-410.4, 1.9], [-389.8, 10.1]], [[-441.6, -24.9], [-440.2, -21.7], [-420.3, -19.8], [-415.0, -21.7]], [[-394.2, -98.7], [-397.4, -95.1], [-402.3, -77.7], [-402.1, -76.5]], [[-402.2, -108.1], [-405.2, -105.1], [-406.8, -75.1], [-403.5, -74.9]], [[-317.2, -107.7], [-321.0, -109.2], [-338.8, -108.3], [-340.8, -108.2]], [[-312.6, -115.1], [-316.6, -117.3], [-345.6, -113.7]], [[-377.3, -159.0], [-380.7, -157.7], [-377.4, -122.2]], [[-363.3, -145.9], [-366.4, -145.3], [-370.8, -124.2], [-372.5, -123.3]], [[-439.7, -77.0], [-440.6, -73.0], [-408.6, -59.9]], [[-273.7, -84.8], [-277.4, -86.3], [-294.7, -75.8], [-296.2, -74.2]], [[-240.2, -52.3], [-243.8, -53.5], [-254.5, -45.3]], [[-218.4, -17.0], [-221.2, -19.2], [-240.3, -18.3]], [[-208.0, 26.7], [-210.9, 23.5], [-216.9, 5.2]], [[-160.4, 55.2], [-181.0, 50.5]], [[-109.6, 50.7], [-131.2, 54.8]], [[-64.7, 32.9], [-68.4, 34.7], [-82.2, 37.2]], [[-18.7, 2.4], [-21.7, 5.5], [-39.7, 13.9]], [[-9.5, -214.1], [-7.6, -211.8], [1.6, -188.7], [7.1, -188.8]], [[-56.6, -251.8], [-53.8, -250.2], [-34.7, -263.9], [-31.2, -264.0]], [[-103.2, -287.0], [-100.5, -283.3], [-81.8, -288.9], [-78.1, -289.0]], [[-152.7, -321.0], [-151.6, -318.6], [-130.9, -315.7], [-126.3, -315.6]], [[-146.6, -333.2], [-144.4, -330.0], [-115.2, -319.2], [-115.2, -317.5]], [[-120.1, -364.0], [-121.0, -360.5], [-109.9, -342.6], [-104.4, -342.6]], [[-77.7, -401.8], [-79.5, -400.3], [-88.2, -377.9]], [[-68.9, -398.1], [-70.4, -396.5], [-83.9, -376.4]], [[-37.5, -437.5], [-40.8, -436.6], [-41.2, -416.6]], [[-24.9, -426.2], [-28.0, -425.0], [-38.3, -410.6]], [[44.9, -443.2], [40.7, -441.7], [28.9, -430.3]], [[46.0, -428.5], [41.7, -428.4], [29.9, -423.0]], [[103.0, -442.7], [99.1, -442.9], [83.5, -429.4], [82.7, -427.3]], [[153.2, -406.7], [150.2, -408.3], [136.1, -405.2], [134.3, -405.9]], [[154.8, -420.0], [151.8, -421.4], [132.0, -411.3], [133.2, -410.7]], [[204.8, -377.9], [202.1, -381.8], [180.6, -391.0]], [[239.3, -343.9], [238.5, -347.0], [215.8, -346.8]], [[193.3, -306.7], [197.6, -309.4], [205.9, -324.7]], [[171.5, -267.2], [174.2, -270.0], [170.2, -292.6]], [[125.1, -233.3], [126.7, -236.5], [112.6, -253.2], [112.5, -255.7]], [[116.1, -162.2], [115.6, -166.4], [96.8, -173.6], [96.7, -177.7]], [[119.6, -188.3], [119.5, -192.4], [102.5, -203.5]], [[131.7, -92.5], [131.5, -95.9], [105.0, -105.9]], [[131.1, -122.6], [131.1, -125.9], [99.6, -132.0]], [[127.6, -55.9], [127.5, -59.5], [101.6, -77.4]], [[125.2, -17.5], [123.4, -21.5], [102.3, -26.9]], [[177.8, 17.3], [175.4, 15.4], [151.5, 7.8]], [[215.3, 25.6], [211.9, 26.0], [201.7, 37.0], [200.5, 37.1]], [[345.4, 26.9], [348.3, 24.5], [350.6, -9.1]], [[372.9, -14.1], [375.6, -16.8], [378.6, -38.5]], [[401.5, -39.7], [404.4, -42.5], [406.3, -67.6]], [[432.4, -78.1], [435.2, -80.6], [434.0, -96.7]], [[314.6, 30.1], [314.0, 34.0], [326.1, 94.8], [361.0, 143.6]]]

if (import.meta.main) {
  const o = { bearing: BEARING, height: 74 }
  await writeModel('tor-pearson-terminal-1.glb', 'Toronto Pearson Terminal 1', build(false), { ...o, maxTris: 8000, maxBytes: 250_000 })
  await writeModel('tor-pearson-terminal-1.detail.glb', 'Toronto Pearson Terminal 1', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
