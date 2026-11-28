/**
 * Fondation Louis Vuitton (Frank Gehry, 2006–14), Bois de Boulogne —
 * procedural, CC0-1.0, no textures. bun generators/paris-fondation-louis-vuitton.ts
 *
 * Frame: bearing 0 (x east, y north); the building's long axis runs about
 * east–west. Anchor: the area centroid of way/309626332, lng 2.2633142,
 * lat 48.8766729.
 *
 * Covers and replaces: way/309626332 only (building=yes, no height, no
 * parts). The Kiosque à musique, the Orangerie and the Jardin
 * d'Acclimatation's buildings nearby stand apart and are not touched.
 *
 * Evidence
 * - OSM (measured): the outline, 122 × 52 m.
 * - Published (fr.wikipedia, "Fondation d'entreprise Louis-Vuitton"): over
 *   40 m high; a 9 m ground floor, a 6 m technical floor, a 9 m gallery
 *   floor and 9 m light-well volumes, wrapped by twelve glass sails (3,600
 *   fritted panels on steel and glulam beams) over the white "iceberg"
 *   (Ductal concrete, 19,000 panels), with tree-planted terraces, standing
 *   in a water basin whose cascade drops to the lower level on the west.
 * - Photos (Flickr, Guilhem Vellut, CC BY 2.0):
 *   · "Fondation Louis Vuitton @ Jardin d'acclimatation @ Paris" 24082323786 —
 *     the sails from below: big curved glass shells, pale horizontal
 *     mullions, the white icebergs under them.
 *     https://www.flickr.com/photos/22539273@N00/24082323786
 *   · the same series, 23740485329 — the entrance front: a tall pointed
 *     sail over the doors, a towering white iceberg beside it, a rounded
 *     sail and the timber frame at the east.
 *     https://www.flickr.com/photos/22539273@N00/23740485329
 *   · the same series, 24108388615 — the sails' overlap and lean.
 *     https://www.flickr.com/photos/22539273@N00/24108388615
 *   · "Fondation Louis Vuitton 5.jpg" and "Jardin d'acclimatation -
 *     Fondation Louis Vuitton.jpg", Moktarama, CC BY 3.0 (Commons) — the
 *     silhouette from the Jardin d'Acclimatation: the highest sail lifted
 *     on its timber frame at one end, lower sails stepping down.
 *     https://commons.wikimedia.org/wiki/File:Fondation_Louis_Vuitton_5.jpg
 *     https://commons.wikimedia.org/wiki/File:Jardin_d%27acclimatation_-_Fondation_Louis_Vuitton.jpg
 *   Rejected: the 2016 photos with Daniel Buren's coloured films (temporary).
 * - Estimated: the basin floor y = 0 and the street 7 m above it (Mapterhorn,
 *   below); the floors as published from the street; the icebergs' plan, the
 *   sails' positions, spans, lean and tops (44–46 m above the basin) from
 *   the photos; nine sails drawn of the twelve (the smallest are folded
 *   into their neighbours).
 * - Ground: Mapterhorn shows the basin and cascade on the west and south
 *   about 7 m below the street and, as an artefact, the building itself as
 *   a 30–43 m bump at the north-east of the footprint (which also
 *   places the highest sails there). The model is kept
 *   true to the photos; terrain.ts check flags tops buried in that bump
 *   (see docs/evidence.md, "Terrain that is wrong for the site").
 * - Simplified: the sails are single smooth shells with a pale frame and
 *   two mullions each (no frit, no panel joints); the glulam and steel
 *   frame is reduced to a few struts; the cascade and basin are ground and
 *   not modelled; no trees on the terraces.
 * - Night: the ground-floor glazing glows (`window`); the sails stay
 *   `glass` and the icebergs carry _FLOODLIGHT (lit from below at night).
 */
import { Part, type V3, sub, cross } from './mesh'
import { PALETTE, finish } from './palette'
import { save } from './dc-white-house'
import { type XY, capPoly } from './nyc-570-lexington'

const white = new Part(), sailGlass = new Part(), frame = new Part(), win = new Part(), deck = new Part()

const unit = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]

/** A square bar from a to b, `w` wide (four sides). */
function bar(p: Part, a: V3, b: V3, w: number) {
  const d = unit(sub(b, a)), ref: V3 = Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const s = unit(cross(d, ref)), u = unit(cross(s, d)), h = w / 2
  const off = [[-h, -h], [h, -h], [h, h], [-h, h]]
  const A = off.map(([i, j]) => add(add(a, s, i), u, j)), B = off.map(([i, j]) => add(add(b, s, i), u, j))
  for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; p.quad(A[k], A[l], B[l], B[k]) }
}

// ---- The outline (OSM, this frame), counter-clockwise.
const OUT: XY[] = ([
  [-5.1, 15.3], [-39.3, 26.5], [-47.8, 22.5], [-50.4, 20.6], [-52.1, 15.7], [-57.1, 14.7], [-60.2, 11.4], [-59.2, 6.0], [-56.1, 4.1],
  [-53.8, 2.5], [-54.0, -3.2], [-51.5, -4.9], [-49.0, -6.7], [-44.5, -8.9], [-37.9, -10.5], [-32.4, -14.3], [-24.6, -18.1], [-18.2, -18.1],
  [-9.1, -28.7], [-4.1, -21.6], [-2.7, -17.6], [4.6, -18.2], [15.8, -21.8], [19.8, -30.6], [36.2, -23.8], [35.6, -18.8], [46.5, -12.3],
  [58.2, -1.9], [61.9, 1.4], [58.3, 6.9], [49.0, 15.7], [44.5, 15.3], [32.7, 14.3], [31.9, 8.7], [23.2, 21.4], [13.7, 20.9], [11.1, 20.2],
  [7.8, 15.0], [4.3, 12.0], [-0.1, 13.8],
] as XY[])
const inside = (p: XY, poly = OUT) => {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < xi + ((p[1] - yi) * (xj - xi)) / (yj - yi)) c = !c
  }
  return c
}
const C: XY = [0, 0]
const shrink = (r: XY[], k: number): XY[] => r.map(([x, y]) => [C[0] + (x - C[0]) * k, C[1] + (y - C[1]) * k * 0.94])

// ---- The base: the lower level on the basin (white, y 0–7) and the glazed
// ground floor at street level (7–15), set inside the outline.
const STREET = 7, GF = 15
const base = shrink(OUT, 0.86)
function walls(p: Part, ring: XY[], z0: number, z1: number) {
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
}
walls(white, base, 0, STREET)
walls(win, shrink(OUT, 0.74), STREET, GF)
capPoly(deck, base, STREET)

// ---- The icebergs: white rounded masses, leaning and tapering a little,
// with planted terraces (deck) on top; light-well volumes rise from some.
function berg(cx: number, cy: number, rx: number, ry: number, z0: number, z1: number, lean: XY = [0, 0], taper = 0.9) {
  const N = 14, ring = (k: number, z: number, t: number): V3 => {
    const a = (2 * Math.PI * k) / N, c = Math.cos(a), s = Math.sin(a)
    const e = 0.45 // superellipse: squarish, rounded corners
    const x = Math.sign(c) * Math.pow(Math.abs(c), e) * rx * t, y = Math.sign(s) * Math.pow(Math.abs(s), e) * ry * t
    const f = (z - z0) / (z1 - z0)
    return [cx + x + lean[0] * f, cy + y + lean[1] * f, z]
  }
  const zs = [z0, (z0 + z1) / 2, z1], ts = [1, (1 + taper) / 2 + 0.04, taper]
  const rings = zs.map((z, i) => Array.from({ length: N }, (_, k) => ring(k, z, ts[i])))
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    for (let l = 0; l < 2; l++) white.quad(rings[l][i], rings[l][j], rings[l + 1][j], rings[l + 1][i])
  }
  capPoly(deck, rings[2].map(([x, y]) => [x, y] as XY), z1)
}
berg(-41, 7, 13, 11, STREET, 25, [-1, 1])
berg(-43, 9, 7, 6, 25, 30, [0, 0], 0.85)
berg(-17, 0, 11, 13, STREET, 26, [0, -1])
berg(4, -5, 11, 10, STREET, 32, [1, -2], 0.85)
berg(24, 2, 10, 11, STREET, 30, [1, 1])
berg(25, 0, 6, 6, 30, 37, [0, 0], 0.85)
berg(43, -3, 10, 9, STREET, 31, [2, 0])

// ---- The sails: curved glass shells, each a band of a cylinder whose
// section bulges out at the bottom and curls back over the icebergs at the
// top, so the sails roof the building as they do; a pale frame with two
// mullions each. `c` is the sail's outermost line, `a` its outward direction
// (degrees, 0 = east, 90 = north), `R` the section radius, `zc` its centre.
type Sail = { c: XY; a: number; R: number; zc: number; w: number; skew: number }
const SAILS: Sail[] = [
  { c: [-48, 11], a: 150, R: 18, zc: 19.5, w: 34, skew: 0.3 },
  { c: [-26, 17], a: 100, R: 17, zc: 19, w: 34, skew: -0.3 },
  { c: [1, 10], a: 80, R: 16, zc: 18.5, w: 30, skew: 0.35 },
  { c: [25, 11], a: 80, R: 19, zc: 20, w: 32, skew: 0.4 },
  { c: [48, 5], a: 35, R: 24, zc: 23.5, w: 38, skew: 0.35 }, // the highest sail, lifted on its timber frame
  { c: [30, -17], a: 290, R: 21, zc: 21, w: 30, skew: -0.45 }, // over the entrance
  { c: [5, -14], a: 268, R: 16, zc: 18.5, w: 30, skew: 0.3 },
  { c: [-24, -11], a: 250, R: 17, zc: 19, w: 32, skew: -0.3 },
  { c: [-52, -1], a: 195, R: 13, zc: 16.5, w: 18, skew: 0.25 },
]
let outside = 0
for (const S of SAILS) {
  const r = (S.a * Math.PI) / 180, n: XY = [Math.cos(r), Math.sin(r)], t: XY = [-n[1], n[0]]
  const NU = 6, NV = 5
  const P = (iu: number, iv: number): V3 => {
    const u = -1 + (2 * iu) / NU, v = iv / NV
    const f1 = ((98 + 40 * S.skew * u) * Math.PI) / 180, f0 = (-40 * Math.PI) / 180
    const f = f0 + (f1 - f0) * v
    const out = S.R * (Math.cos(f) - 1) - 3 * u * u
    const z = S.zc + S.R * Math.sin(f)
    const half = (S.w / 2) * (1 - 0.15 * Math.sin(f))
    const p: V3 = [S.c[0] + t[0] * u * half + n[0] * out, S.c[1] + t[1] * u * half + n[1] * out, z]
    if (!inside([p[0], p[1]])) outside++
    return p
  }
  const G = Array.from({ length: NU + 1 }, (_, i) => Array.from({ length: NV + 1 }, (_, j) => P(i, j)))
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) sailGlass.quad(G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1])
  for (let i = 0; i < NU; i++) { bar(frame, G[i][0], G[i + 1][0], 0.5); bar(frame, G[i][NV], G[i + 1][NV], 0.6) }
  for (let j = 0; j < NV; j++) { bar(frame, G[0][j], G[0][j + 1], 0.5); bar(frame, G[NU][j], G[NU][j + 1], 0.5) }
  for (const j of [2, 4]) for (let i = 0; i < NU; i++) bar(frame, G[i][j], G[i + 1][j], 0.3)
  // two posts from the lower level to the sail's foot
  for (const i of [1, NU - 1]) { const q = G[i][0]; bar(frame, [q[0], q[1], STREET], q, 0.5) }
}
if (outside) console.warn(`sail points outside the outline: ${outside}`)

const lit = (p: V3, nn: V3) => (nn[2] > 0.7 ? 0.15 : Math.max(0.3, 1 - p[2] / 45))
console.log({ white: white.triangles, sail: sailGlass.triangles, frame: frame.triangles, win: win.triangles, deck: deck.triangles })
if (import.meta.main) await save('paris-fondation-louis-vuitton', 'Fondation Louis Vuitton', [
  { part: white, material: { ...finish('flv-ductal', 0xf0eee8), floodlight: lit } },
  { part: sailGlass, material: { name: 'glass', color: 0xa9cfe0, roughness: 0.2, opacity: 0.6, doubleSided: true } },
  { part: frame, material: finish('flv-frame', 0xdcdfe0) },
  { part: win, material: PALETTE.window },
  { part: deck, material: finish('flv-terrace', 0xb9bfb4) },
], { bearing: 0, osm: 'way/309626332', footprint: [122.5, 52.5], height: 46 })
