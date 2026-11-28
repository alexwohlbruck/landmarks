/**
 * Sam Kee Building, 8 West Pender Street, Vancouver (1913; Brown & Gillam)
 * — procedural, CC0-1.0.
 * bun generators/van-sam-kee.ts
 *
 * The narrowest commercial building in the world: a two-storey strip
 * 1.5–1.9 m deep and 29 m long on the corner of Pender and Carrall. A dark
 * green-black shopfront storey of big windows and red doors; above it a
 * continuous row of maroon oriel bay windows hanging out over the sidewalk
 * under a grey metal canopy; a dark parapet with the "1913" segmental
 * pediment in the middle; the Jack Chow Insurance sign hanging from the
 * Carrall Street corner. The glass-block sidewalk vaults are the map's.
 *
 * Frame: x along Pender Street (toward 105.2°, east-south-east), y toward
 * Pender (15.2°), z up, metres; bearing 15.2. Origin at the area centroid
 * of the OSM outline; z = 0 the lowest map ground under it (Mapterhorn:
 * the street falls 0.7 m to the east), plinth G = 0.3.
 *
 * Evidence
 *  - OSM: way/147226229 (building=commercial, 2 levels, "Sam Kee Building"),
 *    29.0 × 1.9 m. The neighbour behind it, way/147226230 (Jack Chow
 *    Building, 3.5 levels), stands apart and stays the map's.
 *  - Heights: ESTIMATED from photo 1, square on to the Pender front and
 *    scaled on the OSM length (39.8 px a metre): the shopfront storey 3.5 m,
 *    the bays to 6.3 and their canopy to 6.8, the parapet 7.8, the pediment
 *    8.6. City of Vancouver building footprints 2009 (City 2009 lidar;
 *    Contains information licensed under the Open Government Licence –
 *    Vancouver) merge it with its neighbour (building 144390, 8.8 m), which
 *    agrees. The bays' 0.9 m overhang ESTIMATED from photos 2–3.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    1. "Sam Kee Building, 23 May 2024.jpg", 李月文 (Yuet Man Lee),
 *       CC BY-SA 4.0: the whole Pender front square on.
 *    2. "Sam Kee Building corner view, 30 May 2024.jpg", 李月文, CC BY-SA 4.0:
 *       the Carrall end, the bays' overhang, the sign.
 *    3. "Sam Kee Building side view, 16 May 2024.jpg", 李月文, CC BY-SA 4.0:
 *       the row of bays along Pender, from the east.
 *  Elevation 0.
 *
 * Doubts: seven bays, simplified from the photo's mix of wide and narrow
 * oriels; the gold panel lines on the parapet and base, the quoins on the
 * Carrall end and the sign's lettering are left out (the sign is a plain
 * board, glowing as neon at night); the back wall is hidden by the
 * neighbour.
 *
 * Night: windows are `window`, the sign `neon-sign`.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const G = 0.3
const body = new Part(), bay = new Part(), win = new Part(), roof = new Part(), gold = new Part(), sign = new Part()

const X0 = -14.6, X1 = 14.4, Y0 = -0.9, Y1 = 1.0
const PAR = 7.8 + G
/** A box, all six faces outward. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part = p) {
  const P = (x: number, y: number, z: number): V3 => [x, y, z]
  p.quad(P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1))
  p.quad(P(x1, y1, z0), P(x0, y1, z0), P(x0, y1, z1), P(x1, y1, z1))
  p.quad(P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1))
  p.quad(P(x0, y1, z0), P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1))
  top.quad(P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1))
  p.quad(P(x0, y1, z0), P(x1, y1, z0), P(x1, y0, z0), P(x0, y0, z0))
}
/** A flat panel on the north face (y = Y1 + d). */
const north = (p: Part, x0: number, x1: number, z0: number, z1: number, d = 0.05) =>
  p.quad([x1, Y1 + d, z0], [x0, Y1 + d, z0], [x0, Y1 + d, z1], [x1, Y1 + d, z1])

// ---- The body and parapet ----------------------------------------------------------------------
box(body, X0, X1, Y0, Y1, 0, PAR, roof)
box(gold, X0 - 0.1, X1 + 0.1, Y1 - 0.3, Y1 + 0.15, PAR - 0.15, PAR + 0.05)       // the parapet's coping
// The "1913" pediment: a segmental arch over the middle, with its gold rim.
{
  const xc = 0.0, w = 1.6, h = 0.8, N = 8, y = Y1 + 0.02
  const pt = (i: number): [number, number] => { const a = Math.PI * i / N; return [xc - w * Math.cos(a), PAR + h * Math.sin(a)] }
  for (let i = 0; i < N; i++) {
    const [ax, az] = pt(i), [bx, bz] = pt(i + 1)
    body.tri([xc, y, PAR], [ax, y, az], [bx, y, bz].map((v) => v) as V3)
    body.tri([xc, Y1 - 0.4, PAR], [bx, Y1 - 0.4, bz], [ax, Y1 - 0.4, az])
    body.quad([ax, Y1 - 0.4, az], [bx, Y1 - 0.4, bz], [bx, y, bz], [ax, y, az])
    gold.quad([ax, y + 0.03, az], [bx, y + 0.03, bz], [bx, y + 0.03, bz - 0.12], [ax, y + 0.03, az - 0.12])
  }
  north(gold, xc - 0.9, xc + 0.9, PAR + 0.05, PAR + 0.35, 0.06)            // the date tablet
}

// ---- The shopfront storey ---------------------------------------------------------------------
const NB = 7, BW = (X1 - X0) / NB
for (let k = 0; k < NB; k++) {
  const a = X0 + k * BW, b = a + BW
  // Two big windows and a red door per bay, over a low base.
  north(win, a + 0.35, a + BW * 0.42, G + 0.7, G + 3.0)
  north(bay, a + BW * 0.47, a + BW * 0.62, G, G + 2.6)
  north(win, a + BW * 0.67, b - 0.35, G + 0.7, G + 3.0)
}
// The Carrall Street end: the arched "skinniest" window (photo 2).
{
  const x = X1 + 0.05, yc = 0.05, r = 0.55, N = 6
  win.quad([x, yc - r, G + 0.8], [x, yc + r, G + 0.8], [x, yc + r, G + 2.4], [x, yc - r, G + 2.4])
  for (let i = 0; i < N; i++) {
    const a0 = Math.PI * i / N, a1 = Math.PI * (i + 1) / N
    win.tri([x, yc, G + 2.4], [x, yc - r * Math.cos(a1), G + 2.4 + r * Math.sin(a1)], [x, yc - r * Math.cos(a0), G + 2.4 + r * Math.sin(a0)])
  }
}

const rq = (p: Part, a: V3, b: V3, c: V3, d: V3) => p.quad(d, c, b, a)   // quads listed clockwise from outside
// ---- The oriel bays and their canopy -----------------------------------------------------------
const B0 = 3.5 + G, B1 = 6.3 + G, OUT = 0.9
for (let k = 0; k < NB; k++) {
  const a = X0 + k * BW + 0.1, b = a + BW - 0.2, c = 0.45   // c: the splayed sides' run
  const P = (x: number, y: number, z: number): V3 => [x, y, z]
  const yf = Y1 + OUT
  // Front, splayed sides, soffit and a top under the canopy.
  rq(bay, P(a + c, yf, B0), P(b - c, yf, B0), P(b - c, yf, B1), P(a + c, yf, B1))
  rq(bay, P(b - c, yf, B0), P(b, Y1, B0), P(b, Y1, B1), P(b - c, yf, B1))
  rq(bay, P(a, Y1, B0), P(a + c, yf, B0), P(a + c, yf, B1), P(a, Y1, B1))
  rq(bay, P(a, Y1, B0), P(b, Y1, B0), P(b - c, yf, B0), P(a + c, yf, B0))
  // A heavy bracketed sill under each bay.
  box(bay, a + c, b - c, Y1, yf - 0.1, B0 - 0.45, B0)
  // The glazing: a band on the front and on each side.
  const d = 0.04, z0 = B0 + 0.55, z1 = B1 - 0.25
  rq(win, P(a + c + 0.25, yf + d, z0), P(b - c - 0.25, yf + d, z0), P(b - c - 0.25, yf + d, z1), P(a + c + 0.25, yf + d, z1))
  const side = (p: V3, q: V3) => { rq(win, [p[0], p[1], z0], [q[0], q[1], z0], [q[0], q[1], z1], [p[0], p[1], z1]) }
  side([b - c + 0.04, yf + 0.03, 0], [b - 0.04, Y1 + 0.2, 0])
  side([a + 0.04, Y1 + 0.2, 0], [a + c - 0.04, yf + 0.03, 0])
}
// One sloped metal canopy along the whole front, over the bays.
rq(roof, [X0, Y1 + OUT + 0.3, B1], [X1, Y1 + OUT + 0.3, B1], [X1, Y1, B1 + 0.7], [X0, Y1, B1 + 0.7])
rq(roof, [X0, Y1, B1], [X1, Y1, B1], [X1, Y1 + OUT + 0.3, B1], [X0, Y1 + OUT + 0.3, B1])   // its soffit
for (const [x, s] of [[X0, -1], [X1, 1]] as [number, number][]) {
  const P = (y: number, z: number): V3 => [x, y, z]
  if (s > 0) roof.tri(P(Y1, B1), P(Y1 + OUT + 0.3, B1), P(Y1, B1 + 0.7))
  else roof.tri(P(Y1, B1), P(Y1, B1 + 0.7), P(Y1 + OUT + 0.3, B1))
}

// ---- The Jack Chow sign, hanging diagonally from the Carrall corner (photos 2–3) ----------------
{
  const cx = X1 - 0.2, cy = Y1 + 0.2, u: [number, number] = [Math.SQRT1_2, Math.SQRT1_2], n: [number, number] = [Math.SQRT1_2, -Math.SQRT1_2]
  const P = (s: number, t: number, z: number): V3 => [cx + u[0] * s + n[0] * t, cy + u[1] * s + n[1] * t, z]
  const s0 = 0.4, s1 = 3.4, z0 = 5.0 + G, z1 = 8.8 + G, t = 0.15
  sign.quad(P(s0, t, z0), P(s1, t, z0), P(s1, t, z1), P(s0, t, z1))
  sign.quad(P(s1, -t, z0), P(s0, -t, z0), P(s0, -t, z1), P(s1, -t, z1))
  sign.quad(P(s1, t, z0), P(s1, -t, z0), P(s1, -t, z1), P(s1, t, z1))
  sign.quad(P(s0, t, z1), P(s1, t, z1), P(s1, -t, z1), P(s0, -t, z1))
  sign.quad(P(s0, -t, z0), P(s1, -t, z0), P(s1, t, z0), P(s0, t, z0))
  box(body, cx - 0.05, cx + 0.05, cy - 0.05, cy + 0.6, z0, z1)   // its bracket post
}

const parts = [
  { part: body, material: finish('sam-kee-green', 0x4b5752) },
  { part: bay, material: finish('sam-kee-maroon', 0x9c5546) },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: gold, material: finish('sam-kee-gold', 0xc9a556) },
  { part: sign, material: finish('neon-sign', 0x4a5684) },
]
const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
const glb = writeGlb('Sam Kee Building', parts, { license: 'CC0-1.0', bearing: 15.2, elevation: 0 })
await Bun.write(new URL('../models/van-sam-kee.glb', import.meta.url), glb)
console.log(`van-sam-kee.glb: ${tris} triangles, ${glb.length} bytes`)
