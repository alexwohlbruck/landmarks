/**
 * Pacific Coliseum (Q832644), Hastings Park, Vancouver (1968) — procedural, CC0-1.0.
 * bun generators/van-pacific-coliseum.ts
 *
 * The round arena: a drum ringed by tall folded precast fins in a sawtooth,
 * pale and shadowed in turn, a glazed concourse band near the top, a pale
 * fascia ring and the shallow domed roof; the low flat-roofed annex wrapped
 * round its south-west side, uphill.
 *
 * Frame: x east, y north, z up, metres (bearing 0). Origin at the area
 * centroid of the OSM outline way/49796369; z = 0 the lowest ground, at the
 * drum's east side.
 *
 * Evidence
 *  - OSM: way/49796369 (building=yes, "Pacific Coliseum"): the drum, a circle
 *    of radius about 55.5 m centred at (4.0, 14.2) here, and the annex to the
 *    south-west, all one outline with no parts.
 *  - Heights: City of Vancouver building footprints 2009 (City 2009 lidar;
 *    Contains information licensed under the Open Government Licence –
 *    Vancouver), building 150187: the roof's centre 28.0 m over a base of
 *    32.5 m (top 60.5), its outer ring 24.9 (top 56.4), the drum's base
 *    31.5; the annex's flat roof top 42.1 over a base of 36.5. Taken from
 *    the drum's base (31.5): the dome's crown 29.0, the fascia 24.5, the
 *    annex roof 10.6. MEASURED. Mapterhorn agrees the site falls about 6 m
 *    from the annex west to the drum's east side.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    1. "Pacific Coliseum aerial view 2026.jpg", Canmenwalker, CC BY 4.0: the
 *       drum, its fins, the fascia, the roof, the annex roofs.
 *    2. "Vancouver Pacific Coliseum.jpg", Станіслав Настенко, CC BY-SA 3.0:
 *       the fins and the glazed band from the south-west.
 *    3. "Pacific Coliseum (30308131510).jpg", Jeff Hitchcock, CC BY 2.0: the
 *       entrance under the concourse, the glazed band.
 *    4. "PacificColiseum.jpg", Horge, GFDL / CC BY-SA 3.0 (1995): the fins.
 *  Elevation 0.
 *
 * Estimated: 64 folds round the drum (counted on the visible half in photo
 * 1), each 1.4 m deep; the fins from 5 to 19.5 m; the glazed band under the
 * roof's edge 19.5–22.5 (photos 1 and 3), the fascia to 24.5;
 * the annex's glazing; the dome's profile between the measured ring and
 * crown.
 *
 * Night: the glazed band and the annex glazing are `window`.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { prism } from './berlin-chancellery'
import { ccw, type XY } from './berlin-kit'
import { PALETTE, finish } from './palette'
import clipping from 'polygon-clipping'

const OUTLINE: XY[] = [[42.4, -29.2], [51.9, -17.0], [57.4, -3.9], [59.5, 12.9], [58.9, 19.2], [57.7, 25.4], [49.5, 43.2], [36.6, 56.5], [27.8, 61.9], [18.2, 65.6], [-1.2, 67.7], [-18.4, 63.8], [-33.4, 55.2], [-42.0, 46.6], [-48.6, 36.3], [-52.3, 26.7], [-54.2, 16.6], [-53.5, 0.8], [-58.3, 0.1], [-58.8, -43.4], [-52.4, -43.4], [-52.3, -58.0], [-14.1, -58.1], [17.4, -58.2], [45.3, -58.3], [52.5, -58.6], [56.0, -58.4], [56.7, -39.5], [42.4, -39.5]]

const fin = new Part(), finShade = new Part(), wall = new Part(), win = new Part(), roofP = new Part(), annex = new Part(), dome = new Part()
const C: XY = [4.0, 14.2], R = 54.0, FOLD = 1.4, NF = 64
const Z0 = 0, PLINTH = 5.0, FIN_TOP = 19.5, GL1 = 22.5, FASCIA = 24.5
const P = (r: number, a: number, z: number): V3 => [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a), z]

// ---- The drum ---------------------------------------------------------------------------------
const NS = 96
/** A ring wall at radius r from z0 to z1 into part p, outward. */
function ringWall(p: Part, r: number, z0: number, z1: number, n = NS) {
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    p.quad(P(r, a0, z0), P(r, a1, z0), P(r, a1, z1), P(r, a0, z1))
  }
}
ringWall(wall, R + 0.4, Z0, PLINTH)          // the plinth and concourse level
ringWall(wall, R, PLINTH, FIN_TOP)            // the drum behind the fins
ringWall(win, R, FIN_TOP, GL1)                // the glazed band under the roof's edge
// The folded fins: a sawtooth in plan, each fold a sunlit face and a shaded one.
for (let i = 0; i < NF; i++) {
  const a0 = (2 * Math.PI * i) / NF, a1 = (2 * Math.PI * (i + 1)) / NF, am = (a0 + a1) / 2
  const base0 = (z: number) => P(R, a0, z), tip = (z: number) => P(R + FOLD, am, z), base1 = (z: number) => P(R, a1, z)
  for (const [zA, zB] of [[PLINTH, FIN_TOP]]) {
    fin.quad(base0(zA), tip(zA), tip(zB), base0(zB))
    finShade.quad(tip(zA), base1(zA), base1(zB), tip(zB))
    // The folds' tops and undersides.
    fin.tri(base0(zB), tip(zB), base1(zB))
    if (zA > PLINTH + 0.1) fin.tri(base0(zA), base1(zA), tip(zA))
  }
}
// The fascia ring and the shallow dome.
ringWall(wall, R + FOLD + 0.3, GL1, FASCIA)
for (let i = 0; i < NS; i++) {
  const a0 = (2 * Math.PI * i) / NS, a1 = (2 * Math.PI * (i + 1)) / NS
  wall.quad(P(R, a0, GL1), P(R + FOLD + 0.3, a0, GL1), P(R + FOLD + 0.3, a1, GL1), P(R, a1, GL1))
  // A ledge over the fins' heads.
  wall.quad(P(R, a0, FIN_TOP), P(R + FOLD + 0.1, a0, FIN_TOP), P(R + FOLD + 0.1, a1, FIN_TOP), P(R, a1, FIN_TOP))
}
const prof: [number, number][] = [[R + FOLD + 0.3, FASCIA], [R - 0.5, FASCIA], [R - 1, FASCIA + 0.6], [44, 26.4], [32, 27.7], [18, 28.6], [6, 29.0], [0, 29.0]]
for (let k = 0; k + 1 < prof.length; k++) {
  for (let i = 0; i < NS; i++) {
    const a0 = (2 * Math.PI * i) / NS, a1 = (2 * Math.PI * (i + 1)) / NS
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const part = k === 0 ? wall : dome
    if (r1 === 0) part.tri(P(r0, a0, z0), P(r0, a1, z0), P(0, 0, z1))
    else part.quad(P(r0, a0, z0), P(r0, a1, z0), P(r1, a1, z1), P(r1, a0, z1))
  }
}

// ---- The annex: the outline less the drum, flat-roofed at its lidar height ----------------------
const ANNEX = 10.6
const circle: XY[] = Array.from({ length: 64 }, (_, i) => [C[0] + (R + 0.3) * Math.cos((2 * Math.PI * i) / 64), C[1] + (R + 0.3) * Math.sin((2 * Math.PI * i) / 64)] as XY)
const closed = (r: XY[]) => [...r, r[0]]
for (const poly of clipping.difference([closed(OUTLINE)] as any, [closed(circle)] as any) as unknown as XY[][][]) {
  const r = poly[0].slice(0, -1) as XY[]
  const area = Math.abs(r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2)
  if (area < 30) continue
  prism(annex, roofP, r, 0, ANNEX)
  // Glazed entrances along its long walls.
  const c = ccw(r)
  for (let i = 0; i < c.length; i++) {
    const a = c[i], b = c[(i + 1) % c.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 12) continue
    const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, d = 0.05
    const Q = (s: number, z: number): V3 => [a[0] + ux * s + uy * d, a[1] + uy * s - ux * d, z]
    win.quad(Q(2, 6.4), Q(L - 2, 6.4), Q(L - 2, 9.4), Q(2, 9.4))
  }
}

const parts = [
  { part: fin, material: finish('coliseum-fin', 0xe9e6df) },
  { part: finShade, material: finish('coliseum-fin-shade', 0xa9aaa8) },
  { part: merged(wall, annex), material: finish('coliseum-concrete', 0xcfccc4) },
  { part: win, material: PALETTE.window },
  { part: roofP, material: PALETTE.roof },
  { part: dome, material: finish('coliseum-roof', 0xd9d8d2) },
]
function merged(...ps: Part[]) { const o = new Part(); for (const p of ps) for (const k of ['pos', 'nrm', 'uv'] as const) o[k].push(...p[k]); return o }
const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
const glb = writeGlb('Pacific Coliseum', parts, { license: 'CC0-1.0', bearing: 0, elevation: 0 })
await Bun.write(new URL('../models/van-pacific-coliseum.glb', import.meta.url), glb)
console.log(`van-pacific-coliseum.glb: ${tris} triangles, ${glb.length} bytes`)
