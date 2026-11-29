/**
 * Princes' Gates, Exhibition Place, Toronto (1927, Chapman and Oxley;
 * sculptor Charles McKechnie) — original procedural geometry, CC0-1.0.
 * bun generators/tor-princes-gates.ts
 *
 * Frame: x along the gateway (+x to the south-south-east), y through it
 * (+y to the east-north-east, the front on Strachan Avenue), z up, metres;
 * origin at the anchor on the ground. Bearing 69.7 (the gate's axis from
 * its OSM parts). Anchor = area centroid of OSM way/22952678:
 * -79.4094978, 43.6347761.
 *
 * Identity (from the photos):
 *  1. The central triumphal arch: one round-headed opening between broad
 *     piers, a free-standing Corinthian column at each corner, a deep
 *     entablature and the attic.
 *  2. On top, the Winged Victory with her raised arm, seated figures at her
 *     feet and a standing statue at each corner of the attic.
 *  3. The colonnades either side, nine columns each (the provinces), under a
 *     plain entablature, ending in pylons that curve forward.
 *
 * Plan: OSM parts turned into this frame: piers way/957388506-507, columns
 * way/957388492-495 (bases 496-499, capitals 500-503), cornice 505, slab
 * 504, attic 508; colonnade entablatures 490-491 on 18 columns (way/957388466
 * and the rest, x +-11.2..33.5 every 2.8 m); end pylons 488-489 (tops
 * 486-487); junction blocks 455-456. g4 shows the arch block a little wider
 * than OSM's piers, so the piers run to x +-8.6 with an 8 m opening (OSM
 * 7.5); still inside the outline.
 * Heights:
 *  - City of Toronto 3D Massing 2025 (lidar-derived,
 *    https://open.toronto.ca/dataset/3d-massing/): top 27.2 m (the
 *    Victory's raised hand).
 *  - OSM: colonnade entablature 8.5-11, columns 1-13, cornice 13.5-16,
 *    attic 16-20, pylons 13 with tops to 15.
 *  - measured in g4 (square-on east front) and scaled to the 27.2 m top;
 *    they agree with OSM within half a metre: colonnade columns to 8.0,
 *    entablature 8.0-11.0, parapet to 11.5; arch springing 10.2, crown
 *    14.2; columns to 13.4; entablature 13.4-16.4; attic 16.4-19.6; corner
 *    statues to 22.4; the Victory's pedestal 19.6-21.6, head about 25.5,
 *    wings about 4 m across (g4: 3.7 m), drawn bold.
 *  - ground: Mapterhorn z15 0.4-1.0 m along the gate; elevation 0.
 *
 * Colours: the pale grey-buff concrete-stone from g4, pulled to the
 * palette's lightness; the sculpture whiter (trim); flat tops roof grey.
 * Night (g3): the arch and its sculpture are floodlit and the arch's
 * coffered soffit glows warm (_FLOODLIGHT, strongest on the soffit and the
 * Victory); the colonnades faintly.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  g4 "2020-09-12 Princes Gates 001.jpg", Thomas1313, CC BY-SA 4.0 — the
 *     east front square-on.
 *     https://commons.wikimedia.org/wiki/File:2020-09-12_Princes_Gates_001.jpg
 *  g1 "ExhibitionPlacePrincesGates16.jpg", Raysonho @ Open Grid Scheduler /
 *     Grid Engine, CC0 — a colonnade and the arch's corner from below.
 *     https://commons.wikimedia.org/wiki/File:ExhibitionPlacePrincesGates16.jpg
 *  g3 "ExhibitionPlacePrincesGates14.jpg", Raysonho @ Open Grid Scheduler /
 *     Grid Engine, CC0 — the arch at dusk, floodlit.
 *     https://commons.wikimedia.org/wiki/File:ExhibitionPlacePrincesGates14.jpg
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the curved end pylons are drawn from OSM only (no photo shows
 * them well); the sculpture is a bold stand-in (body, raised arm, wings);
 * the flagpoles, inscription, capitals' carving and the hippocampi are
 * left out; the west face is drawn as the mirror of the east.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { box, capPoly, ccw, column, cornice, prism, save, wall, type XY } from './atl-flatiron-building'
import { revolve } from './atl-tech-tower'

const stone = new Part(), art = new Part(), top = new Part()
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

// ── The arch ──
const PX = 8.6, OX = 4.0, Y0 = -3.4, Y1 = 2.9, SPRING = 10.2, BODY = 13.4
for (const s of [-1, 1]) box(stone, Math.min(s * OX, s * PX), Math.max(s * OX, s * PX), Y0, Y1, 0, BODY, top, 0.2)
{
  // the spandrel over the opening, front and back, and the soffit
  const n = 10, arc: [number, number][] = Array.from({ length: n + 1 }, (_, i) => [OX * Math.cos((Math.PI * i) / n), SPRING + OX * Math.sin((Math.PI * i) / n)])
  for (const [y, sg] of [[Y1, 1], [Y0, -1]] as [number, number][]) {
    for (let i = 0; i < n; i++) {
      const [x0, z0] = arc[i], [x1, z1] = arc[i + 1]
      const q: V3[] = [[x0, y, z0], [x1, y, z1], [x1, y, BODY], [x0, y, BODY]]
      // arc runs +x to -x; seen from +y that is right to left
      if (sg > 0) stone.quad(q[1], q[0], q[3], q[2]); else stone.quad(q[0], q[1], q[2], q[3])
    }
    // the plain jamb faces below the springing are the piers' own sides
  }
  for (let i = 0; i < n; i++) {
    const [x0, z0] = arc[i], [x1, z1] = arc[i + 1]
    art.quad([x0, Y0, z0], [x1, Y0, z1], [x1, Y1, z1], [x0, Y1, z0]) // the coffered soffit, lit at night
  }
  box(stone, -OX, OX, Y0, Y1, BODY - 0.01, BODY, top, 0)
  // keystone
  box(art, -0.6, 0.6, Y0 - 0.15, Y1 + 0.15, SPRING + OX - 0.3, BODY - 0.2, null, 0.05)
  // impost bands
  for (const s of [-1, 1]) box(art, Math.min(s * OX, s * (OX + 0.4)), Math.max(s * OX, s * (OX + 0.4)), Y0, Y1, SPRING - 0.6, SPRING, null, 0.05)
}
// the four free-standing columns, their bases and the entablature breaking forward over them
for (const sx of [-1, 1]) for (const [y, sy] of [[3.9, 1], [-4.4, -1]] as [number, number][]) {
  const c: XY = [sx * 6.3, y]
  box(stone, c[0] - 0.9, c[0] + 0.9, c[1] - 0.9, c[1] + 0.9, 0, 1.2, stone, 0.15)
  column(art, c, 0.6, 1.2, 12.2, 12) // lighter than the piers behind (g4)
  box(art, c[0] - 0.85, c[0] + 0.85, c[1] - 0.85, c[1] + 0.85, 12.2, BODY, null, 0.15)
  void sy
}
const ENT = rect(-PX - 0.3, PX + 0.3, -5.4, 4.9)
prism(stone, ENT, BODY, 16.4, null, 0)
cornice(art, ENT, 15.6, 0.8, 0.35, top)
// the attic, its corner statues and the Victory on her pedestal
const ATT = rect(-7.2, 7.2, Y0, Y1)
prism(stone, ATT, 16.4, 19.6, top, 0.2)
cornice(art, ATT, 19.0, 0.6, 0.2, top)
box(top, -6.0, 6.0, Y0 + 0.6, Y1 - 0.6, 19.6, 20.1, top, 0.1)
function figure(c: XY, z0: number, h: number, r: number) {
  revolve(art, c, [[r * 1.15, z0], [r, z0 + h * 0.45], [r * 0.8, z0 + h * 0.8], [r * 0.45, z0 + h * 0.84], [r * 0.55, z0 + h * 0.93], [0, z0 + h]], 8)
}
for (const sx of [-1, 1]) for (const y of [Y1 - 0.6, Y0 + 0.6]) { box(art, sx * 6.3 - 0.5, sx * 6.3 + 0.5, y - 0.5, y + 0.5, 19.6, 20.0, null, 0.08); figure([sx * 6.3, y], 20.0, 2.4, 0.42) }
{
  const yc = (Y0 + Y1) / 2
  box(art, -2.6, 2.6, yc - 1.6, yc + 1.6, 20.1, 20.6, null, 0.1)
  box(art, -1.3, 1.3, yc - 1.0, yc + 1.0, 20.6, 21.6, null, 0.12)
  // seated figures and the creatures at the corners of the base
  for (const sx of [-1, 1]) { box(art, sx * 1.9 - 0.5, sx * 1.9 + 0.5, yc - 0.6, yc + 0.6, 20.6, 21.9, null, 0.2); box(art, sx * 4.2 - 0.6, sx * 4.2 + 0.6, yc - 0.6, yc + 0.6, 20.1, 21.0, null, 0.25) }
  // the Victory: robe, body, head, raised right arm with the torch, wings
  revolve(art, [0, yc], [[0.75, 21.6], [0.62, 23.0], [0.5, 24.4], [0.42, 24.9], [0.3, 25.05], [0.33, 25.4], [0, 25.75]], 10)
  box(art, 0.35, 0.65, yc - 0.15, yc + 0.15, 24.3, 27.2, null, 0.05)
  for (const sx of [-1, 1]) {
    const r: V3 = [sx * 0.3, yc - 0.15, 24.6], t: V3 = [sx * 2.0, yc - 0.6, 26.6], o: V3 = [sx * 1.8, yc - 0.5, 22.6]
    for (const dy of [0.12, -0.12]) {
      const f = (v: V3): V3 => [v[0], v[1] + dy, v[2]]
      const pts = [f(r), f(t), f(o)]
      const g = (dy > 0) === (sx > 0) ? pts : [pts[0], pts[2], pts[1]]
      art.tri(g[0], g[1], g[2])
    }
    art.quad([r[0], r[1] - 0.12, r[2]], [t[0], t[1] - 0.12, t[2]], [t[0], t[1] + 0.12, t[2]], [r[0], r[1] + 0.12, r[2]])
    art.quad([t[0], t[1] - 0.12, t[2]], [o[0], o[1] - 0.12, o[2]], [o[0], o[1] + 0.12, o[2]], [t[0], t[1] + 0.12, t[2]])
  }
}

// ── The colonnades ──
for (const s of [-1, 1]) {
  // junction block between the arch and the colonnade
  box(stone, Math.min(s * PX, s * 9.2), Math.max(s * PX, s * 9.2), -1.6, 1.1, 0, 11.5, top, 0.15)
  for (let k = 0; k < 9; k++) {
    const x = s * (11.2 + 2.79 * k)
    box(stone, x - 0.7, x + 0.7, -1.0, 0.5, 0, 0.7, stone, 0.1)
    column(stone, [x, -0.25], 0.55, 0.7, 7.6, 10)
    box(art, x - 0.7, x + 0.7, -1.0, 0.5, 7.6, 8.0, null, 0.1)
  }
  const E = rect(Math.min(s * 9.2, s * 34.8), Math.max(s * 9.2, s * 34.8), -1.0, 0.5)
  prism(stone, E, 8.0, 11.0, null, 0)
  cornice(art, E, 10.4, 0.6, 0.25, null)
  box(stone, Math.min(s * 9.2, s * 34.8), Math.max(s * 9.2, s * 34.8), -0.8, 0.3, 11.0, 11.5, top, 0.1)
}
// ── The end pylons, curving forward ──
for (const r of [
  [[34.72, 0.30], [34.74, 1.45], [36.34, 1.47], [37.48, 1.54], [38.91, 1.88], [40.84, 2.82], [41.88, 4.07], [42.57, 4.94], [43.21, 5.87], [46.27, 3.53], [44.04, 0.76], [42.74, -0.32], [41.19, -1.39], [39.51, -2.00], [37.72, -2.30], [34.75, -2.28]],
  [[-35.07, -0.96], [-35.08, -2.24], [-38.69, -2.39], [-40.50, -1.98], [-42.15, -1.36], [-43.73, -0.40], [-45.10, 0.73], [-46.20, 2.04], [-46.59, 2.70], [-43.42, 5.17], [-42.44, 3.96], [-41.64, 3.11], [-40.45, 2.46], [-38.99, 1.93], [-37.32, 1.66], [-35.04, 1.63]],
] as XY[][]) {
  const ring = ccw(r)
  wall(stone, ring, 0, 12.4)
  capPoly(top, ring, 13.0, true)
  wall(art, ring, 12.4, 13.0)
  const cx = r.reduce((a, p) => a + p[0], 0) / r.length
  const s = Math.sign(cx)
  box(stone, s * 39.0 - 1.6, s * 39.0 + 1.6, -1.0, 1.6, 13.0, 15.0, top, 0.2)
}

const lit = (p: V3, n: V3) => {
  if (Math.abs(p[0]) < 9 && p[2] > 0.5) return n[2] > 0.75 ? 0.2 : 0.85
  return n[2] > 0.75 ? 0.05 : 0.3
}
await save('tor-princes-gates', "Princes' Gates", [
  { part: stone, material: { ...finish('pg-stone', 0xe2dacb), floodlight: lit } },
  { part: art, material: { ...PALETTE.trim, floodlight: (p: V3) => (Math.abs(p[0]) < 9 ? 1 : 0.3) } },
  { part: top, material: PALETTE.roof },
], { anchor: [43.6347761, -79.4094978], bearing: 69.7 }, 5000)
