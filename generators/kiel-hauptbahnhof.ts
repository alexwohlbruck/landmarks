/**
 * Kiel Hauptbahnhof, Germany: the entrance building of 1895-1911 (rebuilt plainly from 1950, converted by
 * Stefan Rimpf 1999-2004) with the Kaisertreppe to the fjord, the old concourse vaults and the three-aisled
 * train shed of 2006. They join above ground and make one model.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-hauptbahnhof.glb and
 * models/kiel-hauptbahnhof.detail.glb. The wall and window helpers come from kiel-rathaus.ts.
 *
 * Sources (all looked at for this model; nothing copied from any map or 3D imagery):
 *  - LoD2 building model (roof heights, wall lines), DGM1 (ground) and DOP20 (plan of roofs, skylights and the
 *    Kaisertreppe), GeoBasis-DE/LVermGeo SH, CC BY 4.0, https://www.schleswig-holstein.de/LVERMGEOSH/
 *  - OpenStreetMap way/151308863 and its parts, OpenStreetMap contributors, ODbL 1.0
 *  - "Kiel Hauptbahnhof", de.wikipedia.org, CC BY-SA 4.0 (dates, architects)
 *  - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Kiel Hauptbahnhof (5894229882).jpg", Cornelius Kibelka, CC BY-SA 2.0 (north front, measured)
 *    "Kiel Railway Station east front.JPG", Helge Hoifodt, CC BY-SA 3.0
 *    "Bahnhofsbrücke und Hauptbahnhof Kiel (2024).jpg", JoachimKohler-HB, CC BY-SA 4.0 (harbour front, measured)
 *    "Hauptbahnhof-Kiel.jpg", Hempel-Fotodesign, CC BY-SA 4.0
 *    "2019-06-19 - Kieler Hauptbahnhof.jpg", Fabian Horst, CC BY-SA 4.0 (from above)
 *    "Kiel Bahnhofsvorplatz Nordeingang.jpg" and "Hauptbahnhof Kiel Panorama Sonnenuntergang.jpg", Ichwarsnur, CC BY-SA 4.0
 *    "Bahnhofsvorplatz Kiel im Jahr 2022.jpg" (CC BY 4.0) and "Bahnhofshalle Kiel.jpg" (CC BY-SA 4.0), DYVER
 *    "Kiel station 2024.jpg", Smiley.toerist, CC BY-SA 4.0
 *    "Kieler Hauptbahnhof.jpg", R.Bajela, CC BY-SA 4.0 (south end of the shed at dusk)
 *    "Kiel, train station, 20220820.jpg" and "Buss 92S utanför Kiel Hauptbahnhof, 20220820.jpg", AleWi, CC BY-SA 4.0
 *    "Sophienblatt (01) (53140538553).jpg", Rüdiger Stehn, CC BY-SA 2.0
 *    Night: "Kiel central station, at night.jpg", Carsten Tolkmit, CC BY-SA 2.0; "20151022 205931 Hauptbahnhof
 *    Kiel.jpg", Kim Holger Kelting, CC BY-SA 4.0
 *
 * Measured: outline, eaves, ridges, vault crowns and tower tops (LoD2), skylight spacing and ramps (DOP20), window axes
 * and bands of the north and harbour fronts (photos against LoD2). Published: dates and architects.
 * Estimated: relief depths, ornament, the Sophienblatt front (two oblique photos: window rows regular, entrances left
 * out), the curve of the vaults near the valleys (photos show it steeper than LoD2), columns, ramp heights, the
 * concourse's harbour-side wall behind the trees, the south and rear walls of the wings, the two canopies and the lift at
 * the north-west corner (plan from OSM and DOP20, heights from OSM, posts invented).
 * State shown: 2024. Left out: Sophienhof and its footbridge, the CAP, the kerbside bus shelters, flags, posters, platforms, rails.
 *
 * Local frame: +y points away from the square (bearing 198.2), x = 0 near the portal's axis, heights above sea level.
 */
import { PALETTE, finish } from './palette'
import type { MaterialSpec, V3 } from './mesh'
import { Face, Kit, write, type Hole, type P2 } from './kiel-rathaus'

const OX = -1, OY = 60, Z0 = 2.5 // heights are authored above sea level; Z0 is the model's foot
class Asl extends Kit { tri(m: string, a: V3, b: V3, c: V3) { const f = (p: V3): V3 => [p[0], p[1], p[2] - Z0]; super.tri(m, f(a), f(b), f(c)) } }

/** The shed is lit from below against its white vaults; the harbour entrance from the stairs. */
const floodlight = (p: V3, n: V3) => {
  const x = p[0] + OX, y = p[1] + OY, z = p[2] + Z0
  if (y > 34.6 && z > 16.5 && n[2] < -0.02) return 0.85
  if (x < -40.7 && y > 0 && y < 9.6 && z < 13.6) return 0.75
  return 0
}
const D = 'dark', S = 'stone', B = 'brown', R = 'red', G = 'window', Z = 'zinc'
const MATS: Record<string, MaterialSpec> = {
  red: { ...finish('kiel-station-red-brick', 0xb0553f), floodlight },
  brown: finish('kiel-station-brown-brick', 0x8f5747),
  stone: { ...finish('kiel-station-sandstone', 0xcbb992), floodlight },
  zinc: { ...finish('kiel-station-zinc', 0xc3c8cc, 0.55), floodlight },
  dark: finish('kiel-station-steel', 0x555a61, 0.7),
  window: PALETTE.window,
}

/** Letters in cap heights: convex pieces, and a width. */
const r4 = (a: number, b: number, c: number, d: number): P2[] => [[a, c], [b, c], [b, d], [a, d]]
const GLYPH: Record<string, [number, P2[][]]> = {
  H: [0.6, [r4(0, 0.2, 0, 1), r4(0.4, 0.6, 0, 1), r4(0.2, 0.4, 0.4, 0.6)]],
  A: [0.66, [[[0, 0], [0.2, 0], [0.43, 1], [0.23, 1]], [[0.46, 0], [0.66, 0], [0.43, 1], [0.23, 1]], r4(0.18, 0.48, 0.2, 0.36)]],
  U: [0.6, [r4(0, 0.2, 0, 1), r4(0.4, 0.6, 0, 1), r4(0.2, 0.4, 0, 0.2)]],
  P: [0.56, [r4(0, 0.2, 0, 1), r4(0.2, 0.56, 0.81, 1), r4(0.2, 0.56, 0.4, 0.59), r4(0.37, 0.56, 0.59, 0.81)]],
  T: [0.56, [r4(0, 0.56, 0.8, 1), r4(0.18, 0.38, 0, 0.8)]],
  B: [0.58, [r4(0, 0.2, 0, 1), r4(0.2, 0.54, 0.81, 1), r4(0.2, 0.58, 0.41, 0.59), r4(0.2, 0.58, 0, 0.19), r4(0.36, 0.54, 0.59, 0.81), r4(0.38, 0.58, 0.19, 0.41)]],
  N: [0.62, [r4(0, 0.2, 0, 1), r4(0.42, 0.62, 0, 1), [[0.38, 0], [0.62, 0], [0.24, 1], [0, 1]]]],
  O: [0.64, [r4(0, 0.2, 0.18, 0.82), r4(0.44, 0.64, 0.18, 0.82), [[0.18, 0], [0.46, 0], [0.64, 0.2], [0, 0.2]], [[0, 0.8], [0.64, 0.8], [0.46, 1], [0.18, 1]]]],
  F: [0.52, [r4(0, 0.2, 0, 1), r4(0.2, 0.52, 0.8, 1), r4(0.2, 0.46, 0.4, 0.59)]],
  D: [0.62, [r4(0, 0.2, 0, 1), r4(0.42, 0.62, 0.2, 0.8), [[0.2, 0], [0.44, 0], [0.62, 0.2], [0.2, 0.2]], [[0.2, 0.8], [0.62, 0.8], [0.44, 1], [0.2, 1]]]],
}
const width = (t: string) => [...t].reduce((n, c) => n + GLYPH[c][0] + 0.14, -0.14)
function sign(f: Face, m: string, t: string, u: number, z: number, h: number, d1: number, d0: number, back = false) {
  let q = u - (width(t) * h) / 2
  for (const c of t) { for (const p of GLYPH[c][1]) { const w = p.map(([a, b]): P2 => [q + a * h, z + b * h]); f.slab(m, w, d1, d0); if (back) f.k.poly(m, w.map(([a, b]) => f.at(a, b, d0)).reverse()) } q += (GLYPH[c][0] + 0.14) * h }
}

const FOOT = Z0, TERR = 17, COP = 17.35, ATT = 20
/** Half of a vault, from the crown: [out from the axis, height]. */
const HALL: P2[] = [[0, 23.2], [3.3, 23], [6, 22.4], [8, 21.4], [9.4, 19.8]]
const SHED: P2[] = [[0, 23.9], [3.3, 23.5], [6, 22.55], [8, 21.05], [9.4, 18.9]]

function build(detail: boolean) {
  const k = new Asl(OX, OY, detail)
  const beam = (m: string, a: V3, b: V3, w: number, h = w, cap = false) => {
    // a bar of w x h between two points, its ends open into what it meets
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], up = Math.abs(d[2]) > 0.9 * Math.hypot(...d), s: V3 = up ? [1, 0, 0] : ((l) => [d[1] / l, -d[0] / l, 0] as V3)(Math.hypot(d[0], d[1]))
    const c: V3 = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]], l = Math.hypot(...c), t: V3 = [c[0] / l, c[1] / l, c[2] / l]
    const P = (p: V3, i: number, j: number): V3 => [p[0] + (s[0] * i * w + t[0] * j * h) / 2, p[1] + (s[1] * i * w + t[1] * j * h) / 2, p[2] + (s[2] * i * w + t[2] * j * h) / 2]
    const q: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    q.forEach(([i, j], n) => { const [e, f] = q[(n + 1) % 4]; k.quad(m, P(a, e, f), P(a, i, j), P(b, i, j), P(b, e, f)) }); if (cap) k.poly(m, [...q].reverse().map(([i, j]) => P(b, i, j)))
  }
  const band = (f: Face, m: string, u0: number, u1: number, z0: number, z1: number, d: number, skip = 'b') => f.block(m, u0 === 0 ? -d : u0, u1 === f.L ? u1 + d : u1, z0, z1, d, 0, skip)
  const frame = (f: Face, u: number, w: number, z0: number, z1: number, t = 0.22, d = 0.1) => {
    f.block(S, u - w / 2 - t, u - w / 2, z0 - t, z1 + t, d); f.block(S, u + w / 2, u + w / 2 + t, z0 - t, z1 + t, d); f.block(S, u - w / 2, u + w / 2, z1, z1 + t, d, 0, 'blr'); f.block(S, u - w / 2, u + w / 2, z0 - t, z0, d, 0, 'blr')
  }

  /** The glazed storey of the conversion: a dark window wall set back on the terrace, a steel cage before it. */
  const SET = 0.9
  const attic = (f: Face, u0: number, u1: number, in0 = SET, in1 = SET) => {
    const n = Math.max(1, Math.round((u1 - u0) / 2.75)), w = (u1 - u0) / n, d = -SET
    band(f, D, u0, u1, TERR, COP, 0.22)
    k.quad(D, f.at(u0, COP, 0), f.at(u1, COP, 0), f.at(u1 - in1, COP, d), f.at(u0 + in0, COP, d))
    const holes: Hole[] = []
    if (detail) for (let i = 0; i < n; i++) { const a = Math.max(u0 + w * i + 0.3, u0 + in0 + 0.15), b = Math.min(u0 + w * (i + 1) - 0.3, u1 - in1 - 0.15); if (b - a > 0.6) holes.push({ u0: a, u1: b, z0: 17.9, z1: 19.35, depth: 0.12, bars: [b - a > 1.6 ? 2 : 1, []], bar: D }) }
    else holes.push({ u0: u0 + in0 + 0.3, u1: u1 - in1 - 0.3, z0: 17.9, z1: 19.35 })
    f.wall(D, u0 + in0, u1 - in1, COP, ATT, holes, d)
    for (let i = 0; i <= n; i += detail ? 1 : 3) {
      const u = Math.min(u1 - 0.1, Math.max(u0 + 0.1, u0 + w * i))
      f.block(D, u - 0.09, u + 0.09, COP, ATT - 0.3, -0.02, -0.2, 'tu'); if (detail && i && i < n) f.block(D, u - 0.06, u + 0.06, ATT - 0.27, ATT - 0.1, -0.2, d, 'blr'), f.block(D, u - 0.06, u + 0.06, ATT - 0.27, ATT - 0.1, -0.2, d, 'btu')
    }
    f.block(D, u0, u1, ATT - 0.3, ATT, 0.02, -0.24, '')
    if (detail) f.block(D, u0, u1, 18.6, 18.68, -0.06, -0.14, '')
  }

  // ---- north front: the two brick wings
  const yN = -23.4, yP = -24.5
  const nl = k.face([-26.4, yN], [-9.3, yN]), nr = k.face([10, yN], [27.1, yN]), pl = k.face([-36.9, yP], [-26.4, yP]), pr = k.face([27.1, yP], [37.2, yP])
  const tall = (u: number): Hole => ({ u0: u - 1.5, u1: u + 1.5, z0: 8.55, z1: 15.3, depth: 0.35, bars: [2, [0.25, 0.5, 0.75]], bar: D })
  const shop = (u: number, z0: number, w = 2.6): Hole => ({ u0: u - w / 2, u1: u + w / 2, z0, z1: 6.95, depth: 0.3, bars: [2, []], bar: D })
  const brick = (f: Face, ax: number[], base: Hole[], m = B) => { f.wall(m, 0, f.L, 7.7, TERR, ax.map(tall)); f.wall(S, 0, f.L, FOOT, 7.7, base); if (detail) { for (const u of ax) frame(f, u, 3, 8.55, 15.3); band(f, S, 0, f.L, 7.55, 7.75, 0.08); band(f, D, 0, f.L, FOOT, 4.4, 0.06) } }
  brick(nl, [-24.2, -18.7, -13.2].map((x) => x + 26.4), [-24.2, -18.7, -13.2].map((x) => shop(x + 26.4, 4.5)))
  brick(nr, [12.9, 18.3, 23.7].map((x) => x - 10), [12.9, 18.3, 23.7].map((x) => shop(x - 10, 4.75)))
  const wide = (f: Face, u: number, base: Hole[]) => {
    const g: Hole[] = detail ? [-1.35, 0, 1.35].flatMap((o) => [[8.7, 11.55], [12.1, 15.2]].map(([a, b]): Hole => ({ u0: u + o - 0.5, u1: u + o + 0.5, z0: a, z1: b, depth: 0.3, bars: [1, [0.5]], bar: D, reveal: S }))) : [{ u0: u - 1.85, u1: u + 1.85, z0: 8.7, z1: 15.2 }]
    f.wall(B, 0, f.L, 7.7, TERR, detail ? [{ u0: u - 2, u1: u + 2, z0: 8.55, z1: 15.35, depth: 0, back: null }] : g); if (detail) { f.wall(S, u - 2, u + 2, 8.55, 15.35, g, 0); frame(f, u, 4, 8.55, 15.35, 0.15); band(f, S, 0, f.L, 7.55, 7.75, 0.08); band(f, D, 0, f.L, FOOT, 4.4, 0.06) }
    f.wall(S, 0, f.L, FOOT, 7.7, base)
  }
  wide(pl, 5.3, [shop(4, 4.5, 1.3), shop(6.2, 4.5, 1.3)]); wide(pr, 5, [shop(2.8, 4.9, 1.1), shop(5.4, 4.9, 1.1)])
  // their short returns, and the blank end towards the harbour
  const jl = k.face([-26.4, yP], [-26.4, yN]), jr = k.face([27.1, yN], [27.1, yP])
  for (const f of [jl, jr]) { f.wall(B, 0, f.L, 7.7, TERR); f.wall(S, 0, f.L, FOOT, 7.7); band(f, D, 0, f.L, TERR, COP, 0.22) }
  const el = k.face([-36.9, -17.4], [-36.9, yP]); el.wall(B, 0, el.L, 7.7, TERR); el.wall(S, 0, el.L, FOOT, 7.7, [{ u0: 2.2, u1: 5, z0: 4.6, z1: 6.4, depth: 0.12, bars: [2, []], bar: S }]); if (detail) { band(el, S, 0, el.L, 7.55, 7.75, 0.08); band(el, D, 0, el.L, FOOT, 4.4, 0.06) }
  attic(nl, 0, nl.L, 0, 0); attic(nr, 0, nr.L, 0, 0); attic(pl, 0, pl.L, SET, 0); attic(pr, 0, pr.L, 0, SET); attic(el, 0, el.L, 0, SET)
  for (const [x, s] of [[-26.4, 1], [27.1, -1]] as P2[]) { const f = s > 0 ? k.face([x, yP + SET], [x, yN + SET]) : k.face([x, yN + SET], [x, yP + SET]); f.wall(D, 0, f.L, COP, ATT); const t: V3[] = [[x, yP + SET, ATT], [x, yN + SET, ATT], [x, -19.2, 21.05]]; k.poly(D, s > 0 ? t : t.reverse()) }

  // ---- the flat roof between the north-west corner and the footbridge, and its lift (plan from OSM and DOP20, 8 m by OSM; no photo of it)
  k.box(Z, 37.1, 39.13, -24.4, -17.35, 11.85, 12.2, 'lrb'); k.box(Z, 39.13, 44.2, -25.8, -18.1, 11.85, 12.2, ''); k.box(Z, 39.13, 41.63, -30.42, -25.8, 11.85, 12.2, 'b')
  k.box(D, 39.3, 41.45, -30.25, -28.05, FOOT, 11.86, 'tu'); for (const [x, y] of [[43.8, -25.4], [43.8, -18.5]]) k.box(D, x - 0.14, x + 0.14, y - 0.14, y + 0.14, FOOT, 11.86, 'tu')
  // the lower canopy along the pavement (4 m by OSM)
  k.box(Z, 39.45, 44.25, -17.35, 8.1, 8.3, 8.6, 'l'); for (const y of detail ? [-16.6, -8.7, -0.8, 7.3] : [-16.6, 7.3]) k.box(D, 43.7, 43.94, y - 0.12, y + 0.12, FOOT, 8.31, 'tu')

  // ---- the entrance block with its great arch
  const PX0 = -9.3, PX1 = 10, PY = -27.5, pf = k.face([PX0, PY], [PX1, PY]), C = 0.35 - PX0, TOP = 21.7
  pf.wall(B, 0, pf.L, 8.95, TOP, [{ u0: C - 5.55, u1: C + 5.55, z0: 8.95, z1: 18.85, rise: 5.55, seg: detail ? 20 : 10, depth: 0.9, cut: true, reveal: B }])
  pf.wall(S, 0, pf.L, FOOT, 8.95, [{ u0: C - 5.55, u1: C + 5.55, z0: 4.15, z1: 7.95, depth: 0.9, cut: true, bars: [7, [0.72]], bar: D }])
  // the broad ring is weathered brown stone, hardly lighter than the brick: its steps give it shape, a thin pale edge ends it
  for (const [r0, r1, d, m] of (detail ? [[5.5, 6.05, 0.16, B], [6.05, 6.8, 0.32, B], [6.8, 7.05, 0.24, S]] : [[6.7, 7.05, 0.14, S]]) as [number, number, number, string][]) {
    pf.arch(m, C, 13.3, r0, r1, d, detail ? 20 : 10); for (const s of [-1, 1]) pf.block(m, C + (s * (r0 + r1)) / 2 - (r1 - r0) / 2, C + (s * (r0 + r1)) / 2 + (r1 - r0) / 2, 8.95, 13.3, d, 0, 'btu') }
  if (detail) {
    // the iron tracery: a transom, uprights, and rings round the clock
    pf.block(D, C - 5.5, C + 5.5, 13.15, 13.4, -0.72, -0.9, 'blr')
    for (let i = -4; i <= 4; i++) if (i) pf.block(D, C + i * 1.1 - 0.05, C + i * 1.1 + 0.05, 8.95, 13.15, -0.78, -0.9, 'btu')
    for (const z of [10.3, 11.7]) pf.block(D, C - 5.5, C + 5.5, z - 0.05, z + 0.05, -0.8, -0.9, 'blr')
    const ringBar = (r: number, w: number) => { const n = 16; for (let i = 0; i < n; i++) { const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, p = (q: number, t: number): P2 => [C + q * Math.cos(t), 13.4 + q * Math.sin(t)]; k.poly(D, [p(r, a), p(r + w, a), p(r + w, b), p(r, b)].map(([u, z]) => pf.at(u, z, -0.8))) } }
    ringBar(2.4, 0.12); ringBar(3.7, 0.12); ringBar(4.8, 0.1)
    for (let i = 1; i < 12; i++) { const a = (Math.PI * i) / 12, s = Math.sin(a), c = Math.cos(a), r0 = 2.45, r1 = 5.4, h = 0.05; k.poly(D, ([[r0, -h], [r1, -h], [r1, h], [r0, h]] as P2[]).map(([r, t]) => pf.at(C + r * c - t * s, 13.4 + r * s + t * c, -0.79))) }
    for (const o of [-1.4, 1.4]) pf.block(D, C + o - 0.05, C + o + 0.05, 13.4, 15.3, -0.8, -0.9, 'btu')
  }
  { // the clock on its pendulum bar
    const n = detail ? 20 : 8, u = C, z = 14.75, ring = (r: number): P2[] => Array.from({ length: n }, (_, i) => [u + r * Math.cos((2 * Math.PI * i) / n), z + r * Math.sin((2 * Math.PI * i) / n)])
    pf.slab(D, ring(0.98), -0.5, -0.9); pf.slab(Z, ring(0.86), -0.42, -0.5)
    if (detail) { for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, s = Math.sin(a), c = Math.cos(a), p = (r: number, t: number): P2 => [u + r * c - t * s, z + r * s + t * c]; pf.slab(D, [p(0.62, -0.035), p(0.78, -0.035), p(0.78, 0.035), p(0.62, 0.035)], -0.36, -0.42) }
      pf.slab(D, [[u - 0.05, z - 0.1], [u + 0.05, z - 0.1], [u + 0.04, z + 0.66], [u - 0.04, z + 0.66]], -0.35, -0.42); pf.slab(D, [[u + 0.08, z - 0.08], [u + 0.1, z + 0.03], [u - 0.38, z + 0.3], [u - 0.42, z + 0.2]], -0.35, -0.42) } else pf.block(D, u - 0.06, u + 0.06, z, z + 0.6, -0.35, -0.42)
  }
  const pw = k.face([PX0, -2.6], [PX0, PY]), pe = k.face([PX1, PY], [PX1, -2.6]), pb = k.face([PX1, -2.6], [PX0, -2.6])
  for (const f of [pw, pe]) { f.wall(B, 0, f.L, 8.95, TOP); f.wall(S, f === pw ? f.L - 4.1 : 0, f === pw ? f.L : 4.1, FOOT, 8.95) } pb.wall(B, 0, pb.L, 20, TOP)
  for (const f of [pf, pw, pe, pb]) { if (detail) { band(f, S, 0, f.L, 21.05, 21.25, 0.12); if (f !== pb) { const n = Math.round(f.L / 0.95); for (let i = 0; i < n; i++) f.block(S, ((i + 0.5) * f.L) / n - 0.16, ((i + 0.5) * f.L) / n + 0.16, 21.3, 21.62, 0.3, 0, 'b') } } band(f, D, 0, f.L, 21.62, 22.1, 0.5) }
  if (detail) for (const [f, a, b] of [[pf, 0, C - 5.55], [pf, C + 5.55, pf.L], [pw, pw.L - 4.1, pw.L], [pe, 0, 4]] as [Face, number, number][]) band(f, D, a, b, FOOT, 4.4, 0.06)
  { const a = PX0 - 0.5, b = PX1 + 0.5, c = PY - 0.5, d = -2.1, t = 24.1, m = 0.35; k.poly(D, [[a, c, 22.1], [b, c, 22.1], [m, -23.3, t]]); k.poly(D, [[b, c, 22.1], [b, d, 22.1], [m, d, t], [m, -23.3, t]]); k.poly(D, [[a, d, 22.1], [a, c, 22.1], [m, -23.3, t], [m, d, t]]); k.poly(D, [[b, d, 22.1], [a, d, 22.1], [m, d, t]]) }
  const badge = (f: Face, u: number, z: number) => { f.block(R, u - 1.05, u + 1.05, z - 0.8, z + 0.8, 0.22); f.block(Z, u - 0.9, u + 0.9, z - 0.65, z + 0.65, 0.29, 0.22); if (detail) sign(f, R, 'DB', u, z - 0.42, 0.84, 0.36, 0.29) }
  badge(pw, pw.L - 2.6, 19.4)
  // canopy, its slatted rim and the station's name
  k.box(D, -6.4, 7.1, -35.2, PY + 0.05, 8.35, 8.8, 'b')
  if (detail) { for (let i = 0; i < 15; i++) { const x = -6.2 + i * 0.94; beam(D, [x, -35.2, 8.6], [x, -37.6, 8.6], 0.09, 0.2) } k.box(D, -8.6, 9.3, -37.75, -37.55, 8.48, 8.75); for (const x of [-8.5, 9.2]) k.box(D, x - 0.09, x + 0.09, -37.6, PY + 0.02, 8.48, 8.72, 'b'); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const y = -36.6 + i * 1.05; beam(D, [s < 0 ? -6.4 : 7.1, y, 8.6], [s < 0 ? -8.5 : 9.2, y, 8.6], 0.09, 0.2) } }
  for (const x of [-5.6, 6.3]) k.box(D, x - 0.14, x + 0.14, -34.6, -34.3, FOOT, 8.4, 'tu')
  { const f = k.face([-6.4, -35], [7.1, -35]); if (detail) { k.box(D, -4.8, 5.5, -35, -34.88, 8.8, 8.95, 'u'); sign(f, Z, 'HAUPTBAHNHOF', 6.75, 8.95, 0.95, 0, -0.1, true) } else k.box(Z, -4.7, 5.4, -35, -34.9, 9, 9.75), k.box(D, -4.7, 5.4, -35, -34.9, 8.8, 9, 'tu') }

  // ---- the old harbour front
  const xm = -40.5, em = k.face([xm, 22.2], [xm, -12.6]), U = (y: number) => 22.2 - y, es = k.face([-28.2, 22.2], [xm, 22.2])
  const axN = [-1.1, -4.4, -7.7].map(U), axS = [17.2, 13.9, 10.6].map(U)
  const old = (f: Face, ax: number[], u0: number, u1: number) => {
    f.wall(R, u0, u1, 8.3, TERR, ax.flatMap((u): Hole[] => [{ u0: u - 0.85, u1: u + 0.85, z0: 8.75, z1: 11.9, rise: 0.85, depth: 0.35, seg: detail ? 10 : 5, bars: [1, [0.4, 0.7]], bar: Z }, ...[-0.58, 0.58].map((o): Hole => ({ u0: u + o - 0.42, u1: u + o + 0.42, z0: 13.75, z1: detail ? 15.5 : 15.35, rise: detail ? 0.42 : undefined, depth: 0.3, seg: detail ? 8 : 4, bars: [1, [0.5]], bar: Z }))]))
    f.wall(S, u0, u1, FOOT, 8.3, ax.map((u): Hole => ({ u0: u - 0.6, u1: u + 0.6, z0: 4.3, z1: 6.3, depth: 0.3, bars: [1, [0.5]], bar: D })))
    const e = (z0: number, z1: number, d: number) => f.block(S, u0, u1, z0, z1, d)
    e(8.05, 8.4, 0.28); e(13.35, 13.65, 0.14); e(15.95, TERR, 0.16)
    if (detail) { e(16.6, TERR, 0.34); e(6.75, 6.95, 0.1); f.block(D, u0, u1, FOOT, 4, 0.12) }
    for (const u of ax) {
      f.arch(S, u, 11.05, 0.85, 1.3, 0.14, detail ? 8 : 5)
      if (detail) { for (const s of [-1, 1]) f.block(S, u + s * 1.07 - 0.22, u + s * 1.07 + 0.22, 8.4, 11.05, 0.14, 0, 'btu'); f.block(S, u - 0.2, u + 0.2, 11.8, 12.65, 0.34); f.block(S, u - 1.15, u + 1.15, 8.4, 8.72, 0.2, 0, 'bu')
        for (const o of [-0.58, 0.58]) f.arch(S, u + o, 15.08, 0.42, 0.62, 0.12, 6); for (const o of [-1.1, 0, 1.1]) f.block(S, u + o - 0.11, u + o + 0.11, 13.65, 15.08, 0.12, 0, 'btu') }
    }
  }
  old(em, axS, 0, U(9)); old(em, axN, U(0.6), em.L); old(es, [2.4, 6.2, 10], 0, es.L)
  if (detail) for (const [f, u] of [[em, 1.05], [em, em.L - 1.05], [es, es.L - 0.8]] as [Face, number][]) { // corner piers with their cartouches
    f.block(S, u - 0.75, u + 0.75, 13.7, 15.95, 0.2); f.boss(S, u, 14.9, 0.55, 0.85, 0.5, 0.2, 8) }
  { const c = k.face([xm, -12.6], [-39, -12.6]); c.wall(S, 0, c.L, FOOT, 8.3); c.wall(R, 0, c.L, 8.3, COP); k.quad(D, [xm, -12.6, COP], [-39, -12.6, COP], [-39, -10.7, COP], [xm, -10.7, COP]) }
  // the emperor's entrance
  const xr = -43.65, rf = k.face([xr, 9], [xr, 0.6]), rs = [k.face([xm, 9], [xr, 9]), k.face([xr, 0.6], [xm, 0.6])], m = rf.L / 2, DOOR = 5.7
  rf.wall(S, 0, rf.L, FOOT, 8.3, [{ u0: m - 1.95, u1: m + 1.95, z0: DOOR, z1: 8.3, depth: 0.9, cut: true, bars: [3, [0.85]], bar: D, reveal: S }]); rf.wall(S, m - 2.85, m + 2.85, 8.3, TERR, [{ u0: m - 1.95, u1: m + 1.95, z0: 8.3, z1: 13, rise: 1.95, depth: 0.9, cut: true, seg: detail ? 14 : 8, bars: [3, [0.35]], bar: D, reveal: S }])
  for (const [a, b] of [[0, m - 2.85], [m + 2.85, rf.L]]) { rf.wall(R, a, b, 8.3, 13.4); rf.wall(S, a, b, 13.4, TERR) }
  rf.arch(S, m, 11.05, 1.95, 2.75, 0.22, detail ? 14 : 8); for (const s of [-1, 1]) rf.block(S, m + s * 2.35 - 0.4, m + s * 2.35 + 0.4, 8.3, 11.05, 0.22, 0, 'btu')
  for (const f of rs) { f.wall(R, 0, f.L, 8.3, TERR); f.wall(S, 0, f.L, FOOT, 8.3) }
  for (const f of [rf, ...rs]) { const e = (z0: number, z1: number, d: number) => { const a = f === rs[1] ? 0 : f === rf ? -d : 0, b = f === rf ? f.L + d : f.L; f.block(S, a, b, z0, z1, d) }; e(8.05, 8.4, 0.28); e(15.95, TERR, 0.16); if (detail) { e(16.6, TERR, 0.38); if (f !== rf) e(13.35, 13.65, 0.14) } }
  rf.slab(S, detail ? [[m, 12.6], [m + 0.55, 13.2], [m + 0.8, 14.2], [m + 0.65, 15.6], [m, 16.1], [m - 0.65, 15.6], [m - 0.8, 14.2], [m - 0.55, 13.2]] : [[m, 12.7], [m + 0.8, 14.2], [m, 16], [m - 0.8, 14.2]], 0.5)
  if (detail) { rf.boss(S, m, 14.4, 0.5, 0.9, 0.85, 0.5, 10); for (const s of [-1, 1]) { rf.block(S, m + s * 3.5 - 0.5, m + s * 3.5 + 0.5, 13.7, 16.5, 0.3); rf.boss(S, m + s * 3.5, 15.2, 0.42, 0.9, 0.6, 0.3, 8); rf.block(S, m + s * 2 - 0.9, m + s * 2 + 0.9, 13.9, 15.6, 0.1) } }
  // its canopy, hung from the wall
  k.box(D, -47.9, xr + 0.05, 1.5, 8.1, 9.25, 9.6, 'r')
  { const f = k.face([-47.8, 8.1], [-47.8, 1.5]); if (detail) { sign(f, Z, 'HAUPTBAHNHOF', 3.3, 9.6, 0.62, 0, -0.1, true); for (const y of [2, 7.6]) beam(D, [-47.4, y, 9.6], [xr - 0.05, y, 12.6], 0.09) } else k.box(Z, -47.8, -47.7, 1.7, 7.9, 9.62, 10.15) }
  // attics
  attic(es, 2.6, es.L, 0, SET); k.box(D, -30.9, -28.18, 22, 22.42, TERR, COP, 'u'); attic(em, 0, U(9), SET, -SET); attic(em, U(0.6), em.L, -SET, 0); attic(rf, 0, rf.L); attic(rs[0], 0, rs[0].L + 0, -SET, SET); attic(rs[1], 0, rs[1].L, SET, -SET)

  // ---- the tower and its steel lantern
  const tx = -39.35, t1 = -33, ty0 = -17.5, ty1 = -10.8, TT = 22.3
  const tf = k.face([tx, ty1], [tx, ty0]), tn = k.face([tx, ty0], [t1, ty0]), ts = k.face([t1, ty1], [tx, ty1]), tw = k.face([t1, ty0], [t1, ty1]), tm = 4.25
  tf.wall(S, 0, tf.L, FOOT, 8.3, [{ u0: tm - 0.8, u1: tm + 0.8, z0: 3.75, z1: 6.3, depth: 0.35, bars: [1, [0.8]], bar: D }])
  tf.wall(R, 0, tf.L, 8.3, TT, [{ u0: tm - 0.8, u1: tm + 0.8, z0: 8.7, z1: 10.9, depth: 0.35, bars: [1, [0.6]], bar: Z }, { u0: tm - 0.8, u1: tm + 0.8, z0: 12.2, z1: 14.3, rise: 0.8, seg: detail ? 10 : 5, depth: 0.35, bars: [1, [0.45]], bar: Z }, { u0: tm - 0.8, u1: tm + 0.8, z0: 17.85, z1: 20.1, depth: 0.3, bars: [2, []], bar: S }])
  tn.wall(S, 0, 2.6, FOOT, 8.3); tn.wall(R, 0, tn.L, 8.3, TT); ts.wall(R, 0, ts.L, TERR, TT); tw.wall(R, 0, tw.L, TERR, TT)
  for (const [f, L] of [[tf, tf.L], [tn, 2.4]] as [Face, number][]) for (const [z0, z1, d] of [[8.05, 8.4, 0.28], [13.35, 13.65, 0.14], [15.95, 16.6, 0.16], [16.6, 17.45, 0.4]]) if (detail || z0 !== 13.35) f.block(S, f === tf ? 0 : -d, f === tf ? L + d : L, z0, z1, d)
  tf.arch(S, tm, 13.5, 0.8, 1.35, 0.16, detail ? 10 : 5); if (detail) { for (const s of [-1, 1]) tf.block(S, tm + s * 1.05 - 0.25, tm + s * 1.05 + 0.25, 8.4, 13.5, 0.16, 0, 'btu'); tf.block(S, tm - 0.8, tm + 0.8, 10.9, 12.2, 0.12, 0, 'blr'); tf.boss(S, tm, 11.55, 0.6, 0.4, 0.3, 0.12, 8); tf.block(S, tm - 0.22, tm + 0.22, 14.2, 15, 0.36); band(tf, D, 0, tm - 0.8, FOOT, 4, 0.12); band(tf, D, tm + 0.8, tf.L, FOOT, 4, 0.12) } else tf.block(S, tm - 0.8, tm + 0.8, 10.9, 12.2, 0.12)
  badge(tf, tm, 21.15)
  for (const f of [tf, tn, ts, tw]) band(f, D, 0, f.L, TT - 0.25, TT + 0.15, 0.2); k.box(D, tx, t1, ty0, ty1, TT, TT + 0.15, 'lrfbu')
  { const w = 0.24, a = tx + 0.12, b = t1 - 0.12, c = ty0 + 0.12, d = ty1 - 0.12, z0 = TT + 0.15, z1 = 28.4, cx = (a + b) / 2, cy = (c + d) / 2, h = 1, top = 35.9
    const post = (x: number, y: number, p: number, q: number, s = w) => k.box(D, x - s / 2, x + s / 2, y - s / 2, y + s / 2, p, q, 'tu')
    const ring = (x0: number, x1: number, y0: number, y1: number, z: number, s = w) => { k.box(D, x0 - s / 2, x1 + s / 2, y0 - s / 2, y0 + s / 2, z - s, z); k.box(D, x0 - s / 2, x1 + s / 2, y1 - s / 2, y1 + s / 2, z - s, z); for (const x of [x0, x1]) k.box(D, x - s / 2, x + s / 2, y0 + s / 2, y1 - s / 2, z - s, z, 'fb') }
    for (const x of [a, b]) for (const y of [c, d]) { post(x, y, z0, z1 - w); if (detail) { post(x + (x < cx ? 0.75 : -0.75), y, z0, z1 - w); post(x, y + (y < cy ? 0.75 : -0.75), z0, z1 - w) } }
    ring(a, b, c, d, z1); ring(a, b, c, d, z0 + 0.45)
    if (detail) { ring(a, b, c, d, z1 - 0.39, 0.22); for (const x of [cx - h, cx + h]) beam(D, [x, c, z1 - 0.5], [x, d, z1 - 0.5], 0.2); for (const y of [cy - h, cy + h]) beam(D, [a, y, z1 - 0.5], [b, y, z1 - 0.5], 0.2)
      for (const y of [c, d]) { beam(D, [a + 0.8, y, z0 + 0.4], [b - 0.8, y, z1 - 0.8], 0.06); beam(D, [b - 0.8, y, z0 + 0.4], [a + 0.8, y, z1 - 0.8], 0.06) } }
    for (const x of [cx - h, cx + h]) for (const y of [cy - h, cy + h]) post(x, y, z0, top - 0.2, 0.2)
    for (const z of detail ? [25.6, 28.4, 30.9, 33.4, top] : [28.4, 32.1, top]) ring(cx - h, cx + h, cy - h, cy + h, z, 0.22)
    if (detail) { k.box(D, cx - h, cx + h, cy - 0.08, cy + 0.08, top - 0.2, top - 0.02, 'lr') }
    k.box(D, cx - 0.06, cx + 0.06, cy - 0.06, cy + 0.06, top - 0.1, 40.2, 'u'); if (!detail) k.box(D, cx - h, cx + h, cy - 0.1, cy + 0.1, top - 0.22, top - 0.02, 'lr') }

  // ---- the long wing on the Sophienblatt
  const XW = 39.5, YE = 60.6, wf = k.face([XW, yP + 7.1], [XW, YE]), wn = k.face([37.2, yP], [37.2, yP + 7.1]), wj = k.face([37.2, yP + 7.1], [XW, yP + 7.1]), wS = k.face([XW, YE], [30.1, YE]), wi = k.face([30.1, YE], [30.1, 27.1]), W0 = -yP - 7.1
  const nW = 24, us = Array.from({ length: nW }, (_, i) => ((i + 0.5) * wf.L) / nW)
  const pairs = (list: number[]): Hole[] => detail ? list.flatMap((u) => [[8.9, 11.6], [13.3, 15.6]].map(([a, b]): Hole => ({ u0: u - 0.65, u1: u + 0.65, z0: a, z1: b, depth: 0.28, bars: [1, [0.4]], bar: Z }))) : [[8.9, 11.6], [13.3, 15.6]].flatMap(([a, b]) => list.filter((_, i) => i % 2 === 0).map((u, i): Hole => ({ u0: u - 0.65, u1: list[i * 2 + 1] + 0.65, z0: a, z1: b })))
  wf.wall(B, 0, wf.L, FOOT, TERR, pairs(us)); if (detail) for (const u of us) for (const z of [8.9, 13.3]) wf.block(S, u - 0.78, u + 0.78, z - 0.18, z, 0.12)
  for (const f of [wn, wj, wS]) { f.wall(B, 0, f.L, 7.7, TERR, f === wS ? pairs([2.4, 6.6]) : []); f.wall(f === wS ? B : S, 0, f.L, FOOT, 7.7) }
  wi.wall(B, 0, wi.L, FOOT, TERR)
  attic(wn, 0, wn.L, SET, -SET); attic(wf, 0, 53.6 + W0); band(wj, D, 0, wj.L, TERR, COP, 0.1, 'bl'); band(wf, D, 53.6 + W0, wf.L, TERR, COP, 0.22); band(wS, D, 0, wS.L, TERR, COP, 0.22); band(wi, D, 0, wi.L, TERR, COP, 0.22)
  k.box(D, 30.1, XW, 52.6, YE, TERR, COP, 'lrfbu')
  k.poly(D, [[36.3, -17.4, COP], [XW, -17.4, COP], [XW, -16.4, COP], [36.3, -16.4, COP]])
  { const f = k.face([XW - SET, 52.7], [30.1, 52.7]); f.wall(D, 0, f.L, COP, ATT) } { const f = k.face([36.3, -17.4 + SET], [XW - SET, -17.4 + SET]); f.wall(D, 0, f.L, COP, ATT) }

  // ---- roofs of the wings, and the flat courts behind them
  const q = 21.05, ih = 19.7, ey = yN + SET, ep = yP + SET
  k.poly(Z, [[-36, ep, ATT], [-26.4, ep, ATT], [-26.4, -19.2, q], [-32, -19.2, q]]); k.poly(Z, [[-26.4, ey, ATT], [PX0, ey, ATT], [PX0, -19.2, q], [-26.4, -19.2, q]]); k.poly(Z, [[-36, -13.9, ATT], [-36, ep, ATT], [-32, -19.2, q]]); k.poly(Z, [[PX0, -13.9, ATT], [-36, -13.9, ATT], [-32, -19.2, q], [PX0, -19.2, q]])
  k.poly(Z, [[PX1, ey, ATT], [27.1, ey, ATT], [27.1, -19.2, q], [PX1, -19.2, q]]); k.poly(Z, [[27.1, ep, ATT], [36.3, ep, ATT], [33.8, -19.2, q], [27.1, -19.2, q]]); k.poly(Z, [[30.1, -13.9, ih], [PX1, -13.9, ih], [PX1, -19.2, q], [33.8, -19.2, q]])
  k.poly(Z, [[36.3, ep, ATT], [36.3, -16.5, ATT], [33.8, -16.5, q], [33.8, -19.2, q]]); k.poly(Z, [[38.6, -16.5, ATT], [38.6, 52.7, ATT], [33.8, 52.7, q], [33.8, -16.5, q]]); k.poly(Z, [[30.1, 52.7, ih], [30.1, -13.9, ih], [33.8, -19.2, q], [33.8, 52.7, q]]); k.tri(D, [38.6, 52.7, ATT], [30.1, 52.7, ih], [33.8, 52.7, q]); k.tri(D, [36.3, -16.5, ATT], [38.6, -16.5, ATT], [33.8, -16.5, q])
  k.poly(Z, [[-39.6, 21.3, ATT], [-39.6, -10.8, ATT], [-35, -10.8, q], [-35, 17.5, q]]); k.poly(Z, [[-30.8, 21.3, ATT], [-39.6, 21.3, ATT], [-35, 17.5, q]]); k.poly(Z, [[-30.8, -10.8, ATT], [-30.8, 21.3, ATT], [-35, 17.5, q], [-35, -10.8, q]])
  { const a = [-42.75, 8.1, ATT] as V3, b = [-42.75, 1.5, ATT] as V3; k.poly(Z, [a, b, [-39, 1.5, 20.4], [-39, 8.1, 20.4]]); for (const [y, s] of [[8.1, 1], [1.5, -1]] as P2[]) { const p: V3[] = [[-42.75, y, ATT], [-39, y, 20.4], [-39, y, 19.9], [-42.75, y, 19.9]]; k.poly(D, s > 0 ? p : p.reverse()) } }
  k.poly(D, [[-33.3, -10.8, TERR - 0.1], [-30.8, -10.8, TERR - 0.1], [-30.8, -10.8, ATT], [-33.3, -10.8, 20.62]])
  const court = (x0: number, x1: number, y0: number, y1: number) => k.quad(D, [x0, y0, TERR], [x1, y0, TERR], [x1, y1, TERR], [x0, y1, TERR])
  court(-36, PX0, -14, -5.9); court(-31, -26.5, -6, 22.2); court(PX1, 30.2, -14, -5.9); court(27, 30.2, -6, 34.5)
  for (const [a, b] of [[[PX0, -13.9], [-33, -13.9]], [[30.1, -13.9], [PX1, -13.9]], [[-30.8, -10.8], [-30.8, 21.3]], [[30.1, 52.7], [30.1, -13.9]]] as [P2, P2][]) { const f = k.face(a, b), n = Math.floor(f.L / 3); f.wall(D, 0, f.L, TERR, a[0] < 0 ? ATT : ih, detail ? Array.from({ length: n }, (_, i): Hole => ({ u0: ((i + 0.5) * f.L) / n - 0.9, u1: ((i + 0.5) * f.L) / n + 0.9, z0: 17.9, z1: 19.2, depth: 0.1 })) : []) }

  // ---- the vaults: old concourse, cross-vaulted, then the shed
  const both = (a: P2[]) => { const h = detail ? a : [a[0], a[2], a[3], a[4]]; return [...h.slice(1).reverse().map(([x, z]): P2 => [-x, z]), ...h] }, prof = both(HALL)
  const AX = [-18.3, 0.5, 19.3]
  const shape = (i: number, a = SHED): P2[] => { const p = both(a).map(([x, z]): P2 => [AX[i] + x, z]), z = a === SHED ? 18 : 18.5; if (i === 0) p.unshift([AX[0] - 9.95, 17.2], [AX[0] - 9.8, z]); if (i === 2) p.push([AX[2] + 9.8, z], [AX[2] + 9.95, 17.2]); return p }
  const YS = 34.5
  const barrel = (m: string, p: P2[], y0: number, y1: number, dz: number) => { for (let j = 0; j + 1 < p.length; j++) k.quad(m, [p[j][0], y0, p[j][1] - dz], [p[j + 1][0], y0, p[j + 1][1] - dz], [p[j + 1][0], y1, p[j + 1][1] - dz], [p[j][0], y1, p[j][1] - dz]) }
  const end = (P: (t: number, z: number, d: number) => V3, p: P2[]) => { // a glazed gable in its dark rim, seen from its front
    const c: P2 = [(p[0][0] + p[p.length - 1][0]) / 2, 20.6], inn = p.map(([x, z]): P2 => [c[0] + (x - c[0]) * 0.86, z > 19 ? c[1] + (z - c[1]) * 0.8 : z])
    for (let j = 0; j + 1 < p.length; j++) k.quad(D, P(inn[j][0], inn[j][1], 0), P(inn[j + 1][0], inn[j + 1][1], 0), P(p[j + 1][0], p[j + 1][1], 0), P(p[j][0], p[j][1], 0))
    k.poly(G, inn.slice().reverse().map(([x, z]) => P(x, z, 0)).reverse().reverse()); { const a = p[0], b = p[p.length - 1], c = inn[0], d = inn[p.length - 1]; k.poly(D, [P(a[0], 16.9, 0), P(b[0], 16.9, 0), P(b[0], b[1], 0), P(d[0], d[1], 0), P(c[0], c[1], 0), P(a[0], a[1], 0)]) }
    if (detail) for (let i = -3; i <= 3; i++) { const x = c[0] + i * 1.8; k.quad(D, P(x - 0.06, 20.5, 0.07), P(x + 0.06, 20.5, 0.07), P(x + 0.06, 22.7 - Math.abs(i) * 0.22, 0.07), P(x - 0.06, 22.7 - Math.abs(i) * 0.22, 0.07)) }
  }
  const lowered = (i: number) => shape(i, HALL)
  for (let i = 0; i < 3; i++) barrel(D, lowered(i), i === 1 ? -2.4 : -6, YS, 0)
  for (const i of [0, 2]) { const p = lowered(i), P = (t: number, z: number, d: number): V3 => [t, -6 - d, z], c = AX[i], core = p.filter(([, z]) => z > 19.5); end(P, core); const t = i ? 1 : -1, q: V3[] = [[c + t * 9.4, -6, 16.9], [c + t * 9.95, -6, 16.9], [c + t * 9.95, -6, 17.2], [c + t * 9.8, -6, 18.5], [c + t * 9.4, -6, 19.8]]; k.poly(D, i ? q : q.reverse()) }
  { const cy = 5.5, w = prof.map(([x, z]): P2 => [cy + x, z]); for (let j = 0; j + 1 < w.length; j++) { const a = w[j], b = w[j + 1]; k.quad(D, [28.4, a[0], a[1]], [28.4, b[0], b[1]], [-27.6, b[0], b[1]], [-27.6, a[0], a[1]]) }
    end((t, z, d) => [-27.6 - d, 2 * cy - t, z], w); end((t, z, d) => [28.4 + d, t, z], w) }
  for (let i = 0; i < 3; i++) { // the glazed ridges
    const a = AX[i] - 2.95, b = AX[i] + 2.95, y0 = 14.6, y1 = 33.4, zb = 22.3, ze = 23.45, zt = 25.6, m0 = AX[i]
    k.quad(G, [a, y1, zb], [a, y0, zb], [a, y0, ze], [a, y1, ze]); k.quad(G, [b, y0, zb], [b, y1, zb], [b, y1, ze], [b, y0, ze]); k.quad(G, [a, y1, ze], [a, y0, ze], [m0, y0, zt], [m0, y1, zt]); k.quad(G, [b, y0, ze], [b, y1, ze], [m0, y1, zt], [m0, y0, zt])
    k.poly(G, [[a, y0, zb], [b, y0, zb], [b, y0, ze], [m0, y0, zt], [a, y0, ze]]); k.poly(G, [[b, y1, zb], [a, y1, zb], [a, y1, ze], [m0, y1, zt], [b, y1, ze]])
    if (detail) { for (let n = 0; n <= 8; n++) { const y = y0 + ((y1 - y0) * n) / 8; beam(D, [a, y, ze], [m0, y, zt], 0.12); beam(D, [b, y, ze], [m0, y, zt], 0.12); for (const x of [a, b]) beam(D, [x, y, zb], [x, y, ze], 0.12) } for (const x of [a, b]) beam(D, [x, y0, ze], [x, y1, ze], 0.14); beam(D, [m0, y0 - 0.05, zt], [m0, y1 + 0.05, zt], 0.16) }
  }
  { const a = -7.2, b = 8.2, c = -1.4, d = 10.8, z = 22.6, t: V3 = [0.5, 4.7, 24.6]; const p: V3[] = [[a, c, z], [b, c, z], [b, d, z], [a, d, z]]; k.loft(D, [p.map((v): V3 => [v[0], v[1], 20.5]), p], false); p.forEach((v, i) => { k.tri(G, v, p[(i + 1) % 4], t); if (detail) beam(D, v, t, 0.16); if (detail) beam(D, v, p[(i + 1) % 4], 0.16) }) }
  // the concourse's outer walls between the wings and the shed
  { const f = k.face([-28.25, YS], [-28.25, 22.2]); f.wall(Z, 0, f.L, FOOT, 17.2, detail ? [0, 1, 2, 3].flatMap((i): Hole[] => [[4.2, 8.6], [9.4, 13], [13.8, 16.4]].map(([a, b]) => ({ u0: 0.6 + i * 2.9, u1: 2.9 + i * 2.9, z0: a, z1: b, depth: 0.2, bars: [2, [0.5]], bar: D }))) : [{ u0: 0.6, u1: 11.7, z0: 4.2, z1: 16.4 }]) }

  // the train shed: sixteen bays, an eye of glass over each
  const N = 16, STEP = 7.47, YE0 = 154, eye = (x: number) => (Math.abs(x) >= 8 ? 0 : 2.4 * Math.sqrt(1 - (x / 8) ** 2)), south = (x: number) => YE0 + 3.2 * Math.max(0, 1 - (x / 9.4) ** 2), mid = (n: number) => 40.2 + n * STEP
  const skin = (i: number, dz: number, under: boolean) => {
    const p = shape(i), Q = (x: number, z: number, y: number): V3 => [x, y, z - dz], put = (m: string, a: V3, b: V3, c: V3, d: V3) => (under ? k.quad(m, a, d, c, b) : k.quad(m, a, b, c, d))
    for (let j = 0; j + 1 < p.length; j++) {
      const [x0, z0] = p[j], [x1, z1] = p[j + 1], e0 = eye(x0 - AX[i]), e1 = eye(x1 - AX[i]); let a0 = YS, a1 = YS
      if (e0 + e1 > 0) for (let n = 0; n < N; n++) {
        const c = mid(n); put(Z, Q(x0, z0, a0), Q(x1, z1, a1), Q(x1, z1, c - e1), Q(x0, z0, c - e0))
        if (detail) { // the opening goes right through the vault; its pane sits inside, clear of both faces
          const H = (x: number, z: number, y: number, d: number): V3 => [x, y, z - d], g = under ? 0.3 : 0.15, q: V3[] = [...(e0 ? [H(x0, z0, c - e0, g)] : []), H(x1, z1, c - e1, g), ...(e1 ? [H(x1, z1, c + e1, g)] : []), H(x0, z0, c + e0, g)]
          k.poly(G, under ? q.reverse() : q)
          if (!under) { k.quad(Z, H(x1, z1, c - e1, 0.45), H(x0, z0, c - e0, 0.45), H(x0, z0, c - e0, 0), H(x1, z1, c - e1, 0)); k.quad(Z, H(x0, z0, c + e0, 0.45), H(x1, z1, c + e1, 0.45), H(x1, z1, c + e1, 0), H(x0, z0, c + e0, 0)) }
        } else if (e0 && e1) put(G, Q(x0, z0, c - e0), Q(x1, z1, c - e1), Q(x1, z1, c + e1), Q(x0, z0, c + e0)); else { const t: V3[] = e0 ? [Q(x0, z0, c - e0), Q(x1, z1, c), Q(x0, z0, c + e0)] : [Q(x0, z0, c), Q(x1, z1, c - e1), Q(x1, z1, c + e1)]; k.poly(G, under ? t.reverse() : t) }
        a0 = c + e0; a1 = c + e1
      }
      put(Z, Q(x0, z0, a0), Q(x1, z1, a1), Q(x1, z1, south(x1 - AX[i]) - (under ? 0.4 : 0)), Q(x0, z0, south(x0 - AX[i]) - (under ? 0.4 : 0)))
    }
  }
  for (let i = 0; i < 3; i++) {
    skin(i, 0, false); const p = shape(i), T = 0.45
    if (detail) skin(i, T, true); else for (let j = 0; j + 1 < p.length; j++) k.quad(Z, [p[j][0], YS, p[j][1] - T], [p[j][0], south(p[j][0] - AX[i]), p[j][1] - T], [p[j + 1][0], south(p[j + 1][0] - AX[i]), p[j + 1][1] - T], [p[j + 1][0], YS, p[j + 1][1] - T])
    for (let j = 0; j + 1 < p.length; j++) { // the edges at both ends
      const [x0, z0] = p[j], [x1, z1] = p[j + 1], s0 = south(x0 - AX[i]), s1 = south(x1 - AX[i])
      if (!detail) k.quad(Z, [x1, s1, z1 - T], [x0, s0, z0 - T], [x0, s0, z0], [x1, s1, z1]); k.quad(Z, [x0, YS, 17], [x1, YS, 17], [x1, YS, z1], [x0, YS, z0])
    }
    { const h = lowered(i); for (let j = 0; j + 1 < h.length; j++) k.quad(D, [h[j + 1][0], YS, 17], [h[j][0], YS, 17], [h[j][0], YS, h[j][1]], [h[j + 1][0], YS, h[j + 1][1]]) }
    if (detail) { // the broad white band round the open end
      const c = AX[i], I = p.map(([x, z]): P2 => [c + (x - c) * 0.93, z - (z > 18.5 ? 0.95 : 0.35)]), S0 = (x: number) => south(Math.max(-9.4, Math.min(9.4, x - c)))
      for (let j = 0; j + 1 < p.length; j++) { const [a, b] = [p[j], p[j + 1]], [e, f] = [I[j], I[j + 1]], ya = S0(a[0]), yb = S0(b[0]); k.quad(Z, [f[0], yb, f[1]], [e[0], ya, e[1]], [a[0], ya, a[1]], [b[0], yb, b[1]]); k.quad(Z, [f[0], yb, f[1]], [f[0], yb - 1.1, f[1]], [e[0], ya - 1.1, e[1]], [e[0], ya, e[1]]); k.quad(Z, [f[0], yb - 1.1, f[1]], [b[0], yb - 1.1, b[1]], [a[0], ya - 1.1, a[1]], [e[0], ya - 1.1, e[1]]) }
      for (const j of [0, p.length - 1]) { const a = p[j], e = I[j], y = S0(a[0]), q: V3[] = [[a[0], y, a[1]], [a[0], y - 1.1, a[1]], [e[0], y - 1.1, e[1]], [e[0], y, e[1]]]; k.poly(Z, j ? q : q.reverse()) } }
    if (detail) for (let n = 0; n <= N; n++) { // ribs
      const y = 36.5 + n * STEP - (n ? 0.1 : 0); if (y > 153.8) continue
      const P = (j: number, dz: number, s: number): V3 => [p[j][0], y + s * 0.16, p[j][1] - dz]
      for (let j = 0; j + 1 < p.length; j++) { if (Math.abs(p[j][0] - p[j + 1][0]) < 0.6) continue; k.quad(D, P(j, 0.85, -1), P(j + 1, 0.85, -1), P(j + 1, T, -1), P(j, T, -1)); k.quad(D, P(j + 1, 0.85, 1), P(j, 0.85, 1), P(j, T, 1), P(j + 1, T, 1)); k.quad(D, P(j, 0.85, 1), P(j + 1, 0.85, 1), P(j + 1, 0.85, -1), P(j, 0.85, -1)) }
    }
  }
  for (const [x, s] of [[AX[0] - 9.95, -1], [AX[2] + 9.95, 1]] as P2[]) k.box(Z, s > 0 ? x : x - 0.2, s > 0 ? x + 0.2 : x, YS, YE0, 16.75, 17.25)
  const V = (x: number, zt: number, rows: number[], dy: number) => { for (const y of rows) for (const s of [-1, 1]) { const e = Math.min(153.6, y + s * dy); if (detail && Math.abs(x) < 25) k.box(D, x - 0.32, x + 0.32, e - 0.35, e + 0.35, zt - 0.3, zt + 0.02, 't'); beam(D, [x, y + s * 0.2, FOOT + 0.2], [x, e, zt], 0.6, 0.45, detail && Math.abs(x) > 25) } }
  const feet = Array.from({ length: detail ? N : N / 4 }, (_, n) => (detail ? mid(n) : mid(4 * n) + STEP * 1.5)), dy = detail ? STEP / 2 - 0.2 : STEP * 1.5
  V((AX[0] + AX[1]) / 2, 18.7, feet, dy); V((AX[1] + AX[2]) / 2, 18.7, feet, dy); if (detail) { V(-27.1, 19.1, feet, dy); V(28.1, 19.1, feet, dy) }
  // glass screens along both sides, and across the head of the shed
  for (const [x, s] of [[-28.15, -1], [28.95, 1]] as P2[]) {
    const f = s < 0 ? k.face([x, 150], [x, YS + 0.12]) : k.face([x, YS + 0.12], [x, 150]), hi = 17.4
    f.block(D, 0.1, f.L - 0.1, FOOT, hi, 0.05, -0.05, 'u'); const n = detail ? 31 : 6
    // dark see-through glass: steel grey, with a lamp or a sign behind a few panes only (a lit material would glow as one wall)
    const rows = detail ? [...(s < 0 ? [6.5] : []), 8.3, 10.1, 11.9, 13.7, 15.5, 17] : []
    for (let i = 0; i < n; i++) for (let j = 0; j + 1 < rows.length; j++) if ((i * 7 + j * 11 + (s < 0 ? 3 : 0)) % 13 === 0) f.block(G, (i * f.L) / n + (i ? 0 : 0.2), ((i + 1) * f.L) / n - (i === n - 1 ? 0.2 : 0), rows[j], rows[j + 1], 0.115, detail ? -0.115 : 0.05, 'btlr')
    for (let i = 0; i <= n; i++) { const u = Math.min(f.L - 0.12, Math.max(0.12, (i * f.L) / n)); f.block(Z, u - 0.12, u + 0.12, FOOT, 17.5, 0.2, detail ? -0.2 : 0.05, detail ? 'u' : 'bu') }
    for (const z of detail ? [...(s < 0 ? [6.5] : []), 8.3, 10.1, 11.9, 13.7, 15.5, 17] : [17]) f.block(Z, 0, f.L, z - 0.1, z + 0.1, 0.17, detail ? -0.17 : 0.05, detail ? 'lr' : 'blr')
  }
  { const f = k.face([28.8, YS + 0.3], [-28.2, YS + 0.3]); f.wall(D, 0, f.L, FOOT, 9.6)
    for (let i = 0; i < 3; i++) { const p = shape(i); k.poly(G, [[p[p.length - 1][0], YS + 0.3, 9.6], [p[0][0], YS + 0.3, 9.6], ...p.map(([x, z]): V3 => [x, YS + 0.3, z - 0.3])]) ; if (detail) for (let n = -4; n <= 4; n++) { const x = AX[i] + n * 2, z = [23.9, 23.65, 23.25, 22.55, 21.05][Math.abs(n)] + 0.1; k.box(D, x - 0.07, x + 0.07, YS + 0.3, YS + 0.45, 9.6, z - 0.3, 'ftu') } if (detail) for (const z of [13, 16.4, 19.6]) k.box(D, AX[i] - 9.2, AX[i] + 9.2, YS + 0.3, YS + 0.42, z - 0.08, z + 0.08, 'flr') } }

  // ---- the Kaisertreppe: two curved ramps up to a landing, a flight down to the quay between them
  { const CX = -84.5, CY = 4.6, r0 = 33.4, r1 = 38, A = 0.45, n = detail ? 9 : 4, crest = 5.25, HA = 0.105, P = (r: number, a: number, z: number): V3 => [CX + r * Math.cos(a), CY + r * Math.sin(a), z], h = (a: number) => (Math.abs(a) <= HA ? crest : crest - ((Math.abs(a) - HA) / (A - HA)) * (crest - 3.1))
    const as = [...Array.from({ length: n + 1 }, (_, i) => -A + ((A - HA) * i) / n), ...Array.from({ length: n + 1 }, (_, i) => HA + ((A - HA) * i) / n)], w = 0.35, up = 0.45
    for (let i = 0; i + 1 < as.length; i++) {
      const a = as[i], b = as[i + 1], za = h(a), zb = h(b), flat = Math.abs(a + b) < 1e-6
      k.quad(S, P(r0 + w, a, za), P(r1 - w, a, za), P(r1 - w, b, zb), P(r0 + w, b, zb))
      for (const [q0, q1, side] of [[r0, r0 + w, 0], [r1 - w, r1, 1]] as [number, number, number][]) { if (flat) { if (!side) k.quad(R, P(q0, b, FOOT), P(q0, a, FOOT), P(q0, a, za), P(q0, b, zb)), k.quad(S, P(q0, a, za), P(q1, a, za), P(q1, b, zb), P(q0, b, zb)); else k.quad(R, P(q1, a, FOOT), P(q1, b, FOOT), P(q1, b, zb), P(q1, a, za)), k.quad(S, P(q0, a, za), P(q1, a, za), P(q1, b, zb), P(q0, b, zb)); continue }
        k.quad(S, P(q0, a, za + up), P(q1, a, za + up), P(q1, b, zb + up), P(q0, b, zb + up)); k.quad(side ? S : R, P(q0, b, side ? zb : FOOT), P(q0, a, side ? za : FOOT), P(q0, a, za + up), P(q0, b, zb + up)); k.quad(side ? R : S, P(q1, a, side ? FOOT : za), P(q1, b, side ? FOOT : zb), P(q1, b, zb + up), P(q1, a, za + up)) }
    }
    for (const s of [-1, 1]) { const a = s * A, z = 3.1; for (const [q0, q1, zt] of [[r0, r0 + w, z + up], [r0 + w, r1 - w, z], [r1 - w, r1, z + up]]) { const p = [P(q0, a, FOOT), P(q1, a, FOOT), P(q1, a, zt), P(q0, a, zt)]; k.poly(S, s < 0 ? p : p.reverse()) }
      for (const [q0, q1] of [[r0, r0 + w], [r1 - w, r1]]) { const p = [P(q0, s * HA, crest), P(q1, s * HA, crest), P(q1, s * HA, crest + up), P(q0, s * HA, crest + up)]; k.poly(S, s > 0 ? p : p.reverse()) } }
    // bridge and steps to the door, flight to the quay
    const steps = (x0: number, x1: number, z0: number, z1: number, c: number, y0: number, y1: number) => { for (let i = 0; i < c; i++) { const xa = x0 + ((x1 - x0) * i) / c, xb = x0 + ((x1 - x0) * (i + 1)) / c, z = z0 + ((z1 - z0) * (i + 1)) / c, zp = i ? z0 + ((z1 - z0) * i) / c : FOOT; k.quad(S, [xa, y1, zp], [xa, y0, zp], [xa, y0, z], [xa, y1, z]); k.quad(S, [xa, y0, z], [xb, y0, z], [xb, y1, z], [xa, y1, z]); k.quad(S, [xa, y0, FOOT], [xb, y0, FOOT], [xb, y0, z], [xa, y0, z]); k.quad(S, [xb, y1, FOOT], [xa, y1, FOOT], [xa, y1, z], [xb, y1, z]) } }
    steps(-46.8, -44.9, crest - 0.1, DOOR, detail ? 3 : 1, 1.6, 7.9); k.box(S, -44.9, xr + 0.05, 1.6, 7.9, FOOT, DOOR, 'lru')
    steps(-55.6, -51, 3.15, crest, detail ? 12 : 5, 1.9, 7.3); for (const y of [1.5, 7.3]) { const z0 = 3.7, z1 = crest + 0.45, y1 = y + 0.4; const s: V3[] = [[-55.9, y, FOOT], [-50.9, y, FOOT], [-50.9, y, z1], [-55.9, y, z0]]; k.poly(R, s); k.poly(R, s.map((v): V3 => [v[0], y1, v[2]]).reverse()); k.quad(S, [-55.9, y, z0], [-50.9, y, z1], [-50.9, y1, z1], [-55.9, y1, z0]); k.quad(S, [-55.9, y1, FOOT], [-55.9, y, FOOT], [-55.9, y, z0], [-55.9, y1, z0]); k.quad(S, [-50.9, y, crest], [-50.9, y1, crest], [-50.9, y1, z1], [-50.9, y, z1]) }
    if (detail) for (const s of [-1, 1]) for (let i = 0; i <= 8; i++) { const a = s * (HA + 0.01 + ((A - HA - 0.02) * i) / 8), b = s * (HA + 0.01 + ((A - HA - 0.02) * (i + 1)) / 8); for (const r of [r0 + w / 2, r1 - w / 2]) { const p = P(r, a, h(a) + up); k.box(D, p[0] - 0.04, p[0] + 0.04, p[1] - 0.04, p[1] + 0.04, p[2] - 0.02, p[2] + 0.55, 'tu'); if (i < 8) beam(D, P(r, a, h(a) + up + 0.56), P(r, b, h(b) + up + 0.56), 0.08) } } }
  return k
}

if (import.meta.main) {
  write('kiel-hauptbahnhof', 'Kiel Hauptbahnhof', build(false), MATS, 6500, 244900)
  write('kiel-hauptbahnhof', 'Kiel Hauptbahnhof', build(true), MATS, 39900, 1490000)
}
