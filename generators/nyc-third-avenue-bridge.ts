/**
 * Third Avenue Bridge (rebuilt 2001 to 2005; swing span floated in on 29 October 2004) - procedural, CC0-1.0, no
 * textures. Low and detail models.
 * bun generators/nyc-third-avenue-bridge.ts
 *
 * The whole of its OSM outline as one placement: the swing span, its pivot pier and the long crib it swings over, both
 * rest piers, and the approaches: west over the Harlem River Drive to where the ramps part, east over the Oak Point
 * Link and the bank. Closed to the river. `warren`, `lateral`, `flight` and `lamp` are shared with
 * nyc-willis-avenue-bridge.ts, so merge this one first; it uses nyc-madison-avenue-bridge.ts in its turn.
 *
 * Which bridge this is: the first span of 1898 was changed in the 1950s and replaced whole in 2004
 * (https://en.wikipedia.org/wiki/Third_Avenue_Bridge_(New_York_City)). Every photo used is of 2006 or later and shows
 * the new span; the lidar is of 2014.
 *
 * What makes it itself, beside its neighbours: only two trusses, wide apart, their top chord nearly level and then
 * rising in two straight lines to a point over the pivot; a long ribbed cabin right across the road; portals pierced
 * by a row of round holes; one stone gatehouse, at the Bronx end, against three round granite drums; pale silver-grey
 * paint and black fences.
 *
 * Frame: x across (+x downstream, south-east), y along it towards the Bronx, z up, metres; origin over the pivot, on
 * the water. Bearing 60.27, the line of both top chords in the lidar, in the map's own mercator frame.
 *
 * Heights: z = NAVD88 + 1.55 (`nav`), the river as the map lays it. The map owns the road, the model the footways'
 * surfaces. Roadway built to (NAVD88, lidar): `road`, 11.17 at midspan, 10.8 at the ends of the span, 7.5 at the
 * outline's Manhattan end, 9.9 at its Bronx end.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014): the trusses 10.2 m either side; panels of 6.71
 * m; the top chord at each point; the cabin's deck, 17.1, and roof, 20.8; deck edges and kerbs; the gatehouse's plan
 * and roof; drums; the fenders' height, 2.9; the sign gantry; gates and lamps; both stairs' lines. From the aerial
 * (USGS NAIP): the plans of the crib and the guards. Scaled from photos: members, brackets, girders, the machinery
 * under the span, the gatehouse's stages.
 *
 * OSM: outline way/576005611; piers way/1016647515 to 1016647517, way/1016647520; stairs way/815019985 and 1280023774.
 *
 * Night: no open photo shows it lit. Its lamps and windows are lit; nothing is floodlit.
 *
 * Left out: signs and their lettering, the red and white stripes of the gates' arms, the mesh of the fences (posts and
 * rails are drawn), the cables under the deck. Doubts: the piers over land. Photos show a pier between the
 * carriageways of the drive (the deck's joint over it is at -113.5 in the state's orthophotos, orthos.its.ny.gov) and
 * the two bents either side of the rail link; the ones at -85.6, -128.9, -145.5 and 92 are estimates, as is the abutment
 * at -162. The one at -128.9 stands in the line of the barrier between the ramp to the drive and the footway behind it,
 * the only room there is. Stairs, from the lidar: landings end at 94.5, a rest at 100 to 101.5 (6.45 m), foot at 108.5. OSM draws the
 * downstream footway closer to the truss than it is, so the path there runs along the truss's posts.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence:
 * - "Third Avenue Bridge NY1.jpg", Acroterion, CC BY-SA 4.0 (2017-07-21): the downstream flank: truss, cabin and
 *   stair, gatehouse, bents by the rail link;
 * - "Third Avenue Bridge 20090530-jag9889.jpg", Jag9889, CC BY-SA 4.0 (2009): the upstream flank: drums, crib,
 *   brackets;
 * - "3rd Ave Br - Port Morris, The Bronx NY.jpg", Bebo2good1, CC BY-SA 4.0 (2023-03-29): the portal and the footway;
 * - "Third Avenue Bridge View from the Bronx.jpg", Ronavni, CC BY-SA 4.0 (2024-09-13): the portal from the Bronx;
 * - "The Central Component of the Swing Bridge 3rd Avenue.jpg", Ronavni, CC BY-SA 4.0 (2024-09-13): the cabin and its
 *   deck;
 * - "Third Avenue Bridge View from Manhattan.jpg", Ronavni, CC BY-SA 4.0 (2024-09-13): the portal from Manhattan;
 * - "Port Morris Harlem River Waterfront.jpg", E.C.B, CC BY-SA 4.0 (2021-10-11): the sign gantry and the fence;
 * - "Harlem River Drive - New York - 4295842175.jpg", Dougtone, CC BY-SA 2.0 (2006-04-14): the span over the Harlem
 *   River Drive and its pier;
 * - "NYC Third Avenue Bridge.jpg", Arnoldius, CC BY-SA 3.0 (2008-04-02): the whole swing span.
 * No look-only source was used.
 */
import { type V3 } from './mesh'
import { finish } from './palette'
import { beam } from './nyc-manhattan-bridge'
import { bead, piecewise, stations, strip } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'
import { member, save, type Kit } from './nyc-roosevelt-island-bridge'
import { crossBeams, drum, fender, floor, footway, hip, LANTERN, lattice, panes, rail, rib, straightWay, UP, type P2, type Way } from './nyc-madison-avenue-bridge'

// ---- Shared with nyc-willis-avenue-bridge ----------------------------------------------------------------------

/** One line of a swing span's truss, in half, from the middle out: panel points [y, top of the chord], braced as a Warren truss with a post at every point, the diagonals meeting at the top where `apex` says so. */
export type Warren = { nodes: P2[]; apex: (i: number) => boolean; foot: number; low: (y: number) => number; chord: number; web: number; post: number; end: number; plate: [number, number] }

export function warren(k: Kit, t: Warren, x: number) {
  const side: V3 = [1, 0, 0], last = t.nodes.length - 1, out = Math.sign(x)
  const top = (i: number, s: number): V3 => [x, s * t.nodes[i][0], t.nodes[i][1] - t.chord / 2], bot = (y: number): V3 => [x, y, t.low(y)]
  if (t.nodes[0][0]) beam(k.steel, top(0, -1), top(0, 1), t.chord, 0.6, side)
  for (const s of [-1, 1]) {
    for (let i = 0; i <= last; i++) {
      const y = s * t.nodes[i][0]
      if (i || s > 0 || t.nodes[0][0]) member(k, k.steel, top(i, s), bot(y), t.post, side, 0.5)
      if (i === last) { beam(k.steel, top(i, s), bot(s * t.foot), t.end, 0.6, side); continue }
      const y2 = s * t.nodes[i + 1][0]
      beam(k.steel, top(i, s), top(i + 1, s), t.chord, 0.6, side)
      member(k, k.steel, t.apex(i) ? top(i, s) : bot(y), t.apex(i) ? bot(y2) : top(i + 1, s), t.web, side, 0.46)
    }
    if (!k.detail) continue
    // The broad plates where the diagonals meet the chord.
    const [w, h] = t.plate
    for (let i = 0; i <= last; i++) if (t.apex(i)) {
      const [y, z] = t.nodes[i], slope = i < last ? (t.nodes[i + 1][1] - z) / (t.nodes[i + 1][0] - y) : (z - t.nodes[i - 1][1]) / (y - t.nodes[i - 1][0])
      for (const e of [-1, 1]) poly(k.steel, ([[-w, 0], [w * (i === last ? 0.55 : 1), 0], [w * 0.6, -h], [-w * 0.6, -h]] as P2[]).map(([d, g]) => [x + e * 0.32, s * (y + d), z - 0.02 + slope * d + g] as V3), [e * (out || 1), 0, 0])
    }
  }
}

/** The members between two lines of truss: a strut at each panel point and laterals from its ends to the middle of the next. */
export function lateral(k: Kit, t: Warren, a: number, b: number, w = 0.4) {
  const m = (a + b) / 2, last = t.nodes.length - 1
  for (const s of [-1, 1]) for (let i = 0; i <= last; i++) {
    const [y, z] = [s * t.nodes[i][0], t.nodes[i][1] - 0.35]
    if (i || s > 0 || t.nodes[0][0]) member(k, k.steel, [a, y, z], [b, y, z], w, UP, 0.5)
    if (i === last) continue
    const n: V3 = [m, s * t.nodes[i + 1][0], t.nodes[i + 1][1] - 0.35]
    for (const x of [a, b]) member(k, k.steel, [x, y, z], n, w * 0.75, UP, 0.3)
  }
}

/** A wall across the way from a foot that follows the ground to `top` under the road, as wide as [l, r] and `h` thick; `skew` turns it. */
export function wall(k: Kit, w: Way, s: number, l: number, r: number, h: number, top: number, foot: (o: number, s: number) => number, skew = 0) {
  const n = 4, at = (o: number, d: number, z: number): V3 => { const p = w.q(s + skew * o + d, o, 0); return [p[0], p[1], z] }
  for (let i = 0; i < n; i++) {
    const [o0, o1] = [l + ((r - l) * i) / n, l + ((r - l) * (i + 1)) / n]
    for (const d of [-h, h]) poly(k.stone, [at(o0, d, foot(o0, s)), at(o1, d, foot(o1, s)), at(o1, d, w.road(s) + top), at(o0, d, w.road(s) + top)], (() => { const t = w.n(s); return [-t[1] * d, t[0] * d, 0] as V3 })())
  }
  for (const [o, e] of [[l, -1], [r, 1]]) { const t = w.n(s); poly(k.stone, [at(o, -h, foot(o, s)), at(o, h, foot(o, s)), at(o, h, w.road(s) + top), at(o, -h, w.road(s) + top)], [t[0] * e, t[1] * e, 0]) }
  poly(k.stone, [at(l, -h, w.road(s) + top), at(r, -h, w.road(s) + top), at(r, h, w.road(s) + top), at(l, h, w.road(s) + top)], UP)
}

/** A flight of steps in the plane x = const, with its strings and rails. */
export function flight(k: Kit, x: number, ya: number, za: number, yb: number, zb: number, w = 0.55) {
  const q = (dx: number, dz: number): V3[] => [[x + dx, ya, za + dz], [x + dx, yb, zb + dz]]
  poly(k.steel, [...q(-w, 0), ...q(w, 0).reverse()], UP)
  for (const e of [-1, 1]) {
    const [a, b] = q(e * w, -0.12); strip(k.steel, a, b, 0.4, [1, 0, 0])
    if (!k.detail) continue
    for (const h of [0.5, 1]) { const [c, d] = q(e * w, h); strip(k.steel, c, d, 0.1, [1, 0, 0]) }
    for (let i = 0; i <= 4; i++) { const t = i / 4, y = ya + (yb - ya) * t, z = za + (zb - za) * t; strip(k.steel, [x + e * w, y, z], [x + e * w, y, z + 1], 0.1, [1, 0, 0]) }
  }
}

/** A street lamp: a mast with one or two arms over the road, `d` the way each reaches. */
export function lamp(k: Kit, x: number, y: number, z0: number, z1: number, arms: number[], reach = 2.6) {
  beam(k.steel, [x, y, z0], [x, y, z1], 0.2, 0.2)
  for (const d of arms) { beam(k.steel, [x, y, z1 - 0.1], [x + d * reach, y, z1 + 0.35], 0.14, 0.14); bead(k.lamp, [x + d * reach, y, z1 + 0.15], 0.28) }
}

/** The raised arm of a traffic gate on its cabinet. */
export function gate(k: Kit, x: number, y: number, z: number, top: number) {
  block(k.second, x, y, z, z + 1.5, 0.4, 0.45)
  beam(k.steel, [x, y, z + 1.4], [x, y, top], 0.16, 0.16)
}

// ---- Measured ----------------------------------------------------------------------------------------------------

const NAV = 1.55, nav = (h: number) => h + NAV
/** The roadway's crown along the bridge, NAVD88. */
const road = piecewise(([[-165, 7.45], [-150, 7.97], [-135, 8.55], [-120, 9.1], [-105, 9.65], [-90, 10.05], [-75, 10.35], [-60, 10.65], [-45, 10.9], [-30, 11.05], [-15, 11.14], [0, 11.17], [15, 11.14], [30, 11.03], [45, 10.86], [60, 10.65], [75, 10.43], [90, 10.2], [107, 9.9]] as P2[]).map(([y, z]) => [y, nav(z)]))
const way = straightWay(road)

const PANEL = 6.71, TX = 10.2, END = 53.6, WIDE = 13.4, APP = 13.2, KERB = 9.25
const SPAN: Warren = {
  nodes: [23.15, 21.68, 20.25, 18.72, 18.42, 18.12, 17.85, 17.58].map((z, i) => [i * PANEL, nav(z)] as P2), apex: (i) => i % 2 === 1,
  foot: 53.1, low: (y) => road(y) - 0.45, chord: 0.62, web: 0.66, post: 0.5, end: 0.72, plate: [1.5, 1.15],
}
const OUT_M = -162.6, OUT_B = 107.1
/** The map's ground at both landings, nearly the same across the bridge. */
const ground = (s: number) => Math.max(0, nav(piecewise(s < 0 ? [[-172, 3], [-160, 2.7], [-136, 2.6], [-124, 2.4], [-112, 2.3], [-96, 2.7], [-84, 2.4], [-80, 1.7], [-76, 0.3], [-72, -1.2], [-68, -1.55]] : [[74, -1.55], [78, -1.1], [82, 0.1], [86, 1.7], [90, 2.2], [110, 2.4]])(s)))

// ---- The swing span ----------------------------------------------------------------------------------------------

function span(k: Kit) {
  for (const e of [-1, 1]) warren(k, SPAN, e * TX)
  lateral(k, SPAN, -TX, TX)
  // The end portals: one deep box strut, pierced by a row of round holes.
  for (const s of [-1, 1]) {
    const y = s * SPAN.nodes[7][0], z = SPAN.nodes[7][1]
    block(k.steel, 0, y, z - 1.05, z, TX, 0.34, TX, 0.34, [1, 0], { bottom: true })
    if (k.detail) for (const x of stations(-8.8, 8.8, 1.36)) poly(k.shade, Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return [x + 0.2 * Math.cos(a), y + s * 0.36, z - 0.52 + 0.2 * Math.sin(a)] as V3 }), [0, s, 0])
  }
  const ys = stations(-END, END, k.detail ? PANEL : 14)
  floor(k, way, ys, -TX, TX, k.detail ? [-6.8, -3.4, 0, 3.4, 6.8] : [], 1.7)
  for (const e of [-1, 1]) {
    // The deep girder in the plane of the truss, set back in the shade of the footway.
    for (const f of k.detail ? [-1, 1] : [e]) rib(k.shade, way, ys, [e * TX + f * 0.32, 0.1], [e * TX + f * 0.32, -2.35], [f, 0])
    rib(k.shade, way, ys, [e * TX - 0.32, -2.35], [e * TX + 0.32, -2.35], [0, -1])
    // Barrier inside the truss.
    rib(k.steel, way, ys, [e * KERB, -0.1], [e * (KERB + 0.12), 0.85], [-e, 0]); rib(k.steel, way, ys, [e * (KERB + 0.12), 0.85], [e * (KERB + 0.5), 0.85], [0, 1]); rib(k.steel, way, ys, [e * (KERB + 0.5), 0.85], [e * (KERB + 0.5), -0.1], [e, 0])
    footway(k, way, ys, e * 10.55, e * WIDE, 0.03, k.steel, 0.95)
    rail(k, k.steel, way, -END, END, e * (WIDE - 0.1), { base: 0.15, h: 1.15, post: 3.4 })
    screen(k, -END, END, e * WIDE)
    // The brackets under the footway.
    for (const s of stations(-PANEL * 7.75, PANEL * 7.75, k.detail ? PANEL / 2 : PANEL * 2)) for (const d of k.detail ? [-0.12, 0.12] : [0])
      poly(k.shade, ([[TX + 0.3, -0.35], [WIDE - 0.1, -0.35], [WIDE - 0.1, -0.9], [TX + 0.3, -2.1]] as P2[]).map(([o, z]) => way.q(s + d, e * o, z)), [0, d || 1, 0])
  }
  if (k.detail) crossBeams(k.shade, way, stations(-52, 52, PANEL), -TX, TX, -0.85, -1.95)
  if (k.detail) for (const [e, i] of [[-1, 6], [1, 6], [-1, 4], [1, 4], [-1, 2], [1, 2]]) for (const s of [-1, 1]) { const y = s * i * PANEL; beam(k.steel, [e * TX, y, nav(16.3)], [e * (TX - 1.2), y, nav(16.5)], 0.12, 0.12); bead(k.lamp, [e * (TX - 1.2), y, nav(16.2)], 0.26) }
  cabin(k)
}

/** The black fence outside each footway: posts that bend in at the top. */
function screen(k: Kit, a: number, b: number, o: number) {
  if (k.detail) rail(k, k.shade, way, a, b, o - Math.sign(o) * 0.02, { base: 0.1, h: 0.42, screen: 2.45, post: 2.7 })
  else for (const s of stations(a, b, 6.7)) strip(k.shade, way.q(s, o, 0), way.q(s, o, 2.3), 0.2, [1, 0, 0])
}

/** The operator's cabin, a long ribbed box right across the road over the pivot, on a deck with a stair on the downstream side. */
function cabin(k: Kit) {
  const z = nav(17.1), box = (x: number, y: number, h: number): V3[] => [[-x, -y, h], [x, -y, h], [x, y, h], [-x, y, h]]
  solid(k.steel, box(9.75, 7, z - 0.75), box(9.75, 7, z))
  solid(k.second, box(8.9, 5.1, z), box(8.9, 5.1, nav(20.3)), [false, false])
  solid(k.second, box(9.3, 6, nav(20.3)), box(9.3, 5.6, nav(20.75)))
  for (const d of [-1, 1]) {
    const pane = (a: number, b: number) => poly(k.window, [[a, d * 5.14, nav(19.1)], [b, d * 5.14, nav(19.1)], [b, d * 5.14, nav(20)], [a, d * 5.14, nav(20)]], [0, d, 0])
    if (k.detail) for (const x of stations(-7.6, 7.6, 1.9)) pane(x - 0.8, x + 0.8); else pane(-8.4, 8.4)
    if (k.detail) for (const h of [17.5, 17.9, 18.3, 18.7]) strip(k.shade, [-8.9, d * 5.13, nav(h)], [8.9, d * 5.13, nav(h)], 0.08, [0, d, 0])
    // Glazed towards the upstream side; ribbed sheeting and a door towards the stair.
    if (d < 0) poly(k.window, [[-8.94, -4.4, nav(18.7)], [-8.94, 4.4, nav(18.7)], [-8.94, 4.4, nav(20)], [-8.94, -4.4, nav(20)]], [-1, 0, 0])
    else { poly(k.shade, [[8.94, 2.6, z], [8.94, 3.7, z], [8.94, 3.7, nav(19.2)], [8.94, 2.6, nav(19.2)]], [1, 0, 0]); if (k.detail) for (const h of stations(17.6, 20, 0.6)) strip(k.shade, [8.93, -5.1, nav(h)], [8.93, 5.1, nav(h)], 0.08, [1, 0, 0]) }
    if (!k.detail) continue
    for (const h of [0.55, 1.1]) strip(k.steel, [-9.7, d * 6.95, z + h], [9.7, d * 6.95, z + h], 0.12, [0, 1, 0])
    for (const x of stations(-9.7, 9.7, 1.6)) strip(k.steel, [x, d * 6.95, z], [x, d * 6.95, z + 1.1], 0.12, [0, 1, 0])
  }
  // The gallery outside the downstream truss, the landing below it and the footway.
  solid(k.steel, [[9.7, -1.2, z - 0.3], [12.1, -1.2, z - 0.3], [12.1, 7, z - 0.3], [9.7, 7, z - 0.3]], [[9.7, -1.2, z], [12.1, -1.2, z], [12.1, 7, z], [9.7, 7, z]])
  const l = nav(14.5)
  flight(k, 11.5, 4.2, z, -0.6, l)
  solid(k.steel, [[10.7, -2, l - 0.25], [12.9, -2, l - 0.25], [12.9, -0.5, l - 0.25], [10.7, -0.5, l - 0.25]], [[10.7, -2, l], [12.9, -2, l], [12.9, -0.5, l], [10.7, -0.5, l]])
  flight(k, 12.5, -0.6, l, 6.4, road(6) + 0.1)
  for (const y of [-1.9, 6.9]) beam(k.steel, [10.6, y, road(y) - 0.3], [12, y, y < 0 ? l - 0.2 : z - 0.3], 0.24, 0.24)
  if (k.detail) { for (const h of [0.55, 1.1]) strip(k.steel, [12.05, -1.2, z + h], [12.05, 7, z + h], 0.12, [1, 0, 0]); for (const y of stations(-1.2, 7, 1.65)) strip(k.steel, [12.05, y, z], [12.05, y, z + 1.1], 0.12, [1, 0, 0]); beam(k.steel, [0, 0, SPAN.nodes[0][1]], [0, 0, SPAN.nodes[0][1] + 1.3], 0.12, 0.12) }
}

// ---- Piers -------------------------------------------------------------------------------------------------------

/** A timber guard: a wall round `ring` on a concrete foot, with walers standing out from it. */
function guard(k: Kit, ring: P2[], w: number) {
  fender({ ...k, detail: false }, ring, w - 0.2, nav(0.7))
  const grow = (d: number): P2[] => ring.map(([x, y], i) => {
    const [a, b] = [ring[(i + ring.length - 1) % ring.length], ring[(i + 1) % ring.length]], u = Math.atan2(y - a[1], x - a[0]), v = Math.atan2(b[1] - y, b[0] - x), m = (u + v) / 2 + (Math.abs(u - v) > Math.PI ? Math.PI : 0), c = Math.cos((u - v) / 2)
    return [x + (Math.sin(m) * d) / Math.abs(c), y - (Math.cos(m) * d) / Math.abs(c)]
  })
  const [a, b, c] = [grow(0.2), grow(0.5), grow(-w)]
  ring.forEach((_, i) => {
    const j = (i + 1) % ring.length, h = (q: P2, z: number): V3 => [q[0], q[1], nav(z)], n: V3 = [a[i][0] + a[j][0] - c[i][0] - c[j][0], a[i][1] + a[j][1] - c[i][1] - c[j][1], 0]
    poly(k.shade, [h(a[i], 0.7), h(a[j], 0.7), h(a[j], 2.9), h(a[i], 2.9)], n); poly(k.shade, [h(c[i], 0), h(c[j], 0), h(c[j], 2.9), h(c[i], 2.9)], [-n[0], -n[1], 0]); poly(k.shade, [h(a[i], 2.9), h(a[j], 2.9), h(c[j], 2.9), h(c[i], 2.9)], UP)
    if (!k.detail) return
    const l = Math.hypot(a[j][0] - a[i][0], a[j][1] - a[i][1]), at = (t: number, z: number): V3 => [a[i][0] + (a[j][0] - a[i][0]) * t - n[0] * 0.15, a[i][1] + (a[j][1] - a[i][1]) * t - n[1] * 0.15, nav(z)]
    for (const z of [3.45, 3.95]) strip(k.second, at(0, z), at(1, z), 0.16, n)
    for (const t of stations(0, 1, 3 / l)) strip(k.second, at(t, 2.9), at(t, 4), 0.16, n)
  })
  if (!k.detail) return
  for (const z of [1.1, 1.8, 2.5]) ring.forEach((_, i) => {
    const j = (i + 1) % ring.length, h = (q: P2, dz: number): V3 => [q[0], q[1], nav(z + dz)], n: V3 = [b[i][0] + b[j][0] - a[i][0] - a[j][0], b[i][1] + b[j][1] - a[i][1] - a[j][1], 0]
    poly(k.second, [h(a[i], 0.17), h(a[j], 0.17), h(b[j], 0.17), h(b[i], 0.17)], UP); poly(k.shade, [h(b[i], -0.17), h(b[j], -0.17), h(b[j], 0.17), h(b[i], 0.17)], n)
  })
}

function pivot(k: Kit) {
  // The pointed stone pier, as OSM draws it, and its coping.
  const ring = (g: number, z: number): V3[] => [[14.5 + g, 0, z], [13 + g, 10.8 + g, z], [-14.2 - g, 11.2 + g, z], [-16 - g, 0, z], [-14.2 - g, -10.8 - g, z], [13 + g, -10.6 - g, z]]
  solid(k.stone, ring(0.3, 0), ring(0, nav(4.6)), [false, false]); solid(k.stone, ring(0.25, nav(4.6)), ring(0.25, nav(5.1)))
  // The bearing and its machinery under the middle of the span, between four plated legs.
  drum(k.shade, 4.4, 4.4, nav(5.1), nav(7.6), k.detail ? 20 : 10, [false, false])
  for (const x of [-1, 1]) for (const y of [-1, 1]) block(k.steel, x * 7.4, y * 6.4, nav(5.1), nav(8.2), 1.5, 0.95, 1.7, 1.05)
  for (const y of [-6.4, 6.4]) block(k.shade, 0, y, nav(7.5), nav(9), 9.8, 0.9, 9.8, 0.9, [1, 0], { bottom: true })
  for (const x of [-7.4, 7.4]) block(k.shade, x, 0, nav(7.5), nav(9), 1.1, 6, 1.1, 6, [1, 0], { bottom: true })
  if (!k.detail) return
  block(k.second, 9.6, 1, nav(5.1), nav(7.4), 0.9, 1.2); block(k.second, 9.2, -3, nav(5.1), nav(6.9), 1, 1.1); block(k.second, -9.6, -1, nav(5.1), nav(7.4), 0.9, 1.2)
  const rim = ring(0.1, nav(5.1))
  rim.forEach((a, i) => {
    const b = rim[(i + 1) % rim.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = [b[1] - a[1], a[0] - b[0], 0], at = (t: number, z: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + z]
    for (const z of [0.55, 1.1]) strip(k.steel, at(0, z), at(1, z), 0.12, n)
    for (const t of stations(0, 1, 2.4 / l)) strip(k.steel, at(t, 0), at(t, 1.1), 0.12, n)
  })
}

/** One rest pier: a wall with a rock-faced granite drum at each end, one of which carries the stone gatehouse in the Bronx. */
function rest(k: Kit, s: number) {
  const y = s < 0 ? -54.9 : 56.2, z = road(y)
  block(k.stone, 0, y, 0, nav(7), 12.6, 2.1, 12.6, 1.9)
  block(k.stone, 0, y + s * 0.5, nav(7), z - 1.5, 12.2, 1)
  for (const e of [-1, 1]) {
    const x = e * 12.7
    if (s > 0 && e > 0) { house(k, y); continue }
    drum(k.stone, 2.35, 2.2, 0, nav(5.6), k.detail ? 18 : 10, [false, false], x, y)
    drum(k.stone, 2.4, 2.4, nav(5.6), nav(5.95), k.detail ? 18 : 10, [true, true], x, y)
    drum(k.stone, 2.1, 2.1, nav(5.95), nav(8.2), k.detail ? 18 : 10, [false, true], x, y)
  }
  // The timber guard round it.
  guard(k, s < 0 ? [[-31, -53], [-20, -58.4], [18, -58.6], [29, -53.6], [18, -50], [-20, -49.9]] : [[-31, 55], [-20, 50.6], [18, 50.4], [29, 54.4], [18, 59.4], [-20, 59.2]], 0.9)
}

function house(k: Kit, y0: number) {
  const x = 15.75, y = y0 + 0.7
  block(k.stone, x - 0.5, y, 0, nav(5.7), 2.5, 2.3, 2.2, 2.1, [1, 0], { top: false })
  block(k.stone, x - 0.5, y, nav(5.7), nav(6.8), 2.2, 2.1, 2.45, 2.45, [1, 0], { top: false })
  block(k.stone, x, y, nav(6.8), nav(7.2), 2.5, 2.5, 2.5, 2.5, [1, 0], { bottom: true })
  block(k.stone, x, y, nav(7.2), nav(14.5), 2.25, 2.25, 2.2, 2.2, [1, 0], { top: false })
  block(k.stone, x, y, nav(14.1), nav(14.65), 2.4, 2.4, 2.4, 2.4, [1, 0], { bottom: true })
  hip(k.second, x, y, nav(14.65), nav(15.55), 2.95, 2.95)
  if (!k.detail) { panes(k.window, x, y, 2.24, 2.24, 1.1, nav(12.7), nav(13.8), ['n', 's', 'e', 'w']); return }
  for (const d of [-0.75, 0.75]) {
    panes(k.window, x, y + d, 2.24, 2.24, 0.42, nav(12.7), nav(13.8), ['s']); panes(k.window, x, y + d, 2.24, 2.24, 0.42, nav(12.7), nav(13.8), ['n'])
    panes(k.window, x + d, y, 2.24, 2.24, 0.42, nav(12.7), nav(13.8), ['e']); panes(k.window, x + d, y, 2.24, 2.24, 0.42, nav(12.7), nav(13.8), ['w'])
  }
  // The courses of the stone.
  for (const h of [8.7, 10.2, 11.7]) for (const [a, b, n] of [[[2.27, -2.27], [2.27, 2.27], [1, 0, 0]], [[-2.27, -2.27], [-2.27, 2.27], [-1, 0, 0]], [[-2.27, 2.27], [2.27, 2.27], [0, 1, 0]], [[-2.27, -2.27], [2.27, -2.27], [0, -1, 0]]] as [P2, P2, V3][])
    strip(k.shade, [x + a[0], y + a[1], nav(h)], [x + b[0], y + b[1], nav(h)], 0.07, n)
}

// ---- Approaches --------------------------------------------------------------------------------------------------

function approach(k: Kit, a: number, b: number) {
  const ss = stations(a, b, k.detail ? 7 : 15), [i0, i1] = [-APP + 1.1, APP - 1.1]
  floor(k, way, ss, i0, i1, k.detail ? [-9, -6, -3, 0, 3, 6, 9] : [-6, 0, 6], 1.75)
  for (const e of [-1, 1]) {
    rib(k.shade, way, ss, [e * (APP - 1.1), -0.4], [e * (APP - 1.1), -1.75], [e, 0]); rib(k.shade, way, ss, [e * (APP - 1.1), -1.75], [e * (APP - 1.6), -1.75], [0, -1])
    footway(k, way, ss, e * 9.85, e * APP, 0.05, k.stone, 0.55)
    // The concrete barrier beside the road and the steel rail on it.
    rib(k.stone, way, ss, [e * KERB, -0.1], [e * 9.5, 0.8], [-e, 0]); rib(k.stone, way, ss, [e * 9.5, 0.8], [e * 9.85, 0.8], [0, 1]); rib(k.stone, way, ss, [e * 9.85, 0.8], [e * 9.85, 0], [e, 0])
    if (k.detail) { for (const z of [1.05, 1.38]) rib(k.steel, way, ss, [e * 9.68, z - 0.14], [e * 9.68, z], [e, 0]); for (const s of stations(a, b, 2.6)) strip(k.steel, way.q(s, e * 9.68, 0.8), way.q(s, e * 9.68, 1.4), 0.16, [1, 0, 0]) }
    // The railing opens where a stair leaves for the bank.
    const cut = STAIR[e < 0 ? 0 : 1]
    for (const [u, v] of a < cut && cut < b ? [[a, cut - 1.3], [cut + 2.4, b]] : [[a, b]]) { rail(k, k.steel, way, u, v, e * (APP - 0.1), { base: 0.15, h: 1.15, post: 3.4 }); screen(k, u, v, e * APP) }
  }
  if (k.detail) crossBeams(k.shade, way, stations(a + 2, b - 2, 5.5), i0, i1, -0.85, -1.35, 0.3)
}

const MEDIAN = -113.2, SKEW = 0.07
function landings(k: Kit) {
  approach(k, OUT_M, -END - 0.35); approach(k, END + 0.35, OUT_B)
  // Clear of the Harlem River Drive's two carriageways and the ramp between them, and either side of the Oak Point Link.
  wall(k, way, -85.6, -11.8, 11.8, 0.75, -1.75, (_, s) => ground(s))
  wall(k, way, MEDIAN, -11.8, 11.8, 0.5, -1.75, (_, s) => ground(s), SKEW)
  wall(k, way, -128.9, -11.8, 11.8, 0.5, -1.75, (_, s) => ground(s), SKEW)
  wall(k, way, -145.5, -11.8, 11.8, 0.6, -1.75, (_, s) => ground(s)); wall(k, way, OUT_M + 0.6, -12.6, 12.6, 0.6, -0.5, (_, s) => ground(s))
  for (const y of [65.4, 75.2]) { wall(k, way, y, -11.9, 11.9, 0.8, -1.75, (_, s) => ground(s)); for (const e of [-1, 1]) block(k.stone, e * 12.4, y, ground(y), road(y) - 0.95, 0.75, 1.2) }
  wall(k, way, 92, -11.8, 11.8, 0.75, -1.75, (_, s) => ground(s))
  stairs(k)
  // The sign gantry over the Manhattan approach.
  const y = -86.2, [z0, z1] = [nav(16.1), nav(17.9)], gx = 14.7
  for (const e of [-1, 1]) { block(k.stone, e * 14.2, y, road(y) - 1, road(y) + 0.1, 1.2, 1.7, 1.2, 1.7, [1, 0], { bottom: true }); for (const d of [-0.7, 0.7]) member(k, k.steel, [e * gx, y + d, road(y)], [e * gx, y + d, z1], 0.26, [1, 0, 0], 0.26) }
  for (const d of k.detail ? [-0.7, 0.7] : [0]) {
    for (const z of [z0, z1]) member(k, k.steel, [-gx, y + d, z], [gx, y + d, z], 0.24, [0, 1, 0], 0.22)
    lattice(k.steel, [-gx, y + d, z1], [gx, y + d, z1], [-gx, y + d, z0], [gx, y + d, z0], k.detail ? 11 : 8, k.detail ? 0.15 : 0.2, [0, 1, 0])
  }
  // The bays that the traffic gates stand on.
  for (const [x, g] of GATES) { block(k.stone, x, g, road(g) - 0.9, road(g) + 0.08, 0.95, 1.8, 0.95, 1.8, [1, 0], { bottom: true }); if (k.detail) gate(k, x, g, road(g) + 0.08, nav(24.8)) }
  if (k.detail) for (const [y, e] of LAMPS) lamp(k, e * 9.68, y, road(y) + 0.8, road(y) + 9.2, [-e])
}
/** Where the stairs down to the Bronx bank leave the footways, west and east. */
const STAIR = [90.9, 90.9]
function stairs(k: Kit) {
  STAIR.forEach((at, i) => {
    const y = at + 1.2 // the middle of the landing
    const x = i ? 14 : -14, z = road(y) + 0.05, foot = 108.5, zf = nav(2.2), a = y + 2.4, m = 100.1, zm = nav(6.45)
    block(k.stone, x, y, z - 0.6, z, 0.9, 2.45, 0.9, 2.45, [1, 0], { bottom: true })
    flight(k, x, a, z, m, zm, 0.75); block(k.stone, x, m + 0.6, zm - 0.3, zm, 0.8, 0.65, 0.8, 0.65, [1, 0], { bottom: true }); flight(k, x, m + 1.2, zm, foot, zf, 0.75)
    block(k.stone, x, m + 0.6, ground(m), zm - 0.3, 0.4, 0.4); block(k.stone, x, y, ground(y), z - 0.6, 0.4, 0.4)
    if (k.detail) for (const h of [0.55, 1.1]) { strip(k.steel, [x + Math.sign(x) * 0.85, y - 2.4, z + h], [x + Math.sign(x) * 0.85, y + 2.4, z + h], 0.12, [1, 0, 0]); strip(k.steel, [x - 0.85, y - 2.4, z + h], [x + 0.85, y - 2.4, z + h], 0.12, [0, 1, 0]) }
  })
}
const GATES: P2[] = [[13.7, -106.8], [13.7, -89.6], [-13.7, -106.8], [13.7, 78.6], [-13.7, 78.6], [13.7, 88.6], [-13.7, 86.8]]
const LAMPS: P2[] = [[-66, 1], [-66, -1], [-98, 1], [-98, -1], [-132, 1], [-132, -1], [68, 1], [68, -1], [100, 1], [100, -1]]

function make(k: Kit) {
  span(k)
  pivot(k)
  for (const s of [-1, 1]) rest(k, s)
  landings(k)
  // The long crib the bridge swings over when it opens: timber walls pointed at both ends, open inside.
  const ring: P2[] = [[-69, 0], [-57.3, -12], [53, -13.2], [64.3, 1], [52, 13.3], [-56.6, 14]]
  guard(k, ring, 1.1)
  for (const [a, b] of [[-67, -16], [14.5, 62.5]]) block(k.stone, (a + b) / 2, 0.4, nav(2.2), nav(2.75), (b - a) / 2, 0.8, (b - a) / 2, 0.8, [1, 0], { bottom: true })
  for (const x of k.detail ? [...stations(-56, -20, 6), ...stations(18, 51, 5.5)] : [-46, -31, 28, 42]) block(k.shade, x, 0.4, nav(2), nav(2.6), 0.3, 12.8, 0.3, 12.8, [1, 0], { bottom: true })
}

if (import.meta.main) await save('nyc-third-avenue-bridge', 'Third Avenue Bridge',
  { steel: finish('third-avenue-steel', 0xbac2ca), second: finish('sheet-metal', 0xa2aaaf), shade: finish('dark-steel', 0x565b60), stone: finish('pier-granite', 0xc3b9ad), lamp: LANTERN }, make, {
    frame: 'Y up, -Z north, +X east, metres; origin over the pivot pier, on the water', bearing: 60.27, elevation: 0, datum: `z = NAVD88 + ${NAV}`, roadMidspan: road(0),
  })
