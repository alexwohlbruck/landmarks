/**
 * Kollegiengebäude I and II, Schwerin (Schloßstraße): the state chancellery
 * of Mecklenburg-Vorpommern. Kollegiengebäude I (Demmler after Wünsch,
 * completed 1834) is a white neoclassical block with two wings that frame a
 * forecourt on Schloßstraße, where a four-column Ionic portico stands on a
 * rusticated base; pedimented wing ends with statues and the iron lantern
 * cages on the roof. Kollegiengebäude II (Georg Daniel, 1892) is a cream
 * courtyard block with pedimented pavilions. A pale yellow gateway, three
 * arches under a windowed gallery, joins the two above ground, so they are
 * one model. Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-kollegiengebaeude.ts
 * Writes models/schwerin-kollegiengebaeude.glb (Low) and
 * models/schwerin-kollegiengebaeude.detail.glb (High).
 *
 * Frame: x along the chancellery's back wall to the south-east (bearing
 * 138.2), y towards Schloßstraße (bearing 48.2); anchor 11.4150176 E,
 * 53.6265986 N, bearing 48.2.
 *
 * Sources (open evidence only):
 * - OpenStreetMap: way/25537962 (Kollegiengebäude I) and its parts
 *   210005690, 210005697, 210005698, 210005699, 210005700, the gateway
 *   part way/592248767 (building:part=bridge, 7-10 m) and relation/1393936
 *   (Kollegiengebäude II, outer way 96820600, courtyard way 96820533).
 * - © GeoBasis-DE/M-V: DOM1 and DGM1 (dom_wcs mv_dom1, dgm_wcs mv_dgm) and
 *   the 20 cm orthophoto (WMS_MV_DOP), sampled in this frame with UTM grid
 *   north corrected (2.88° west of true).
 * - Wikimedia Commons photos: "Schwerin, Staatskanzlei des Landes
 *   Mecklenburg-Vorpommern, Tor.jpg" (Dguendel, CC BY 4.0); "Staatskanzlei
 *   des Landes Mecklenburg-Vorpommern.jpg" (Dr.Xos, CC BY-SA 4.0); "State
 *   Chancellery of Mecklenburg-Vorpommern in Schwerin (1)/(2)" and "Ministry
 *   of Finance of Mecklenburg-Vorpommern in Schwerin (1)" (Krzysztof Golik,
 *   CC BY-SA 4.0); "Schwerin Staatskanzlei Rueckseite 2007-07-04.jpg"
 *   (Niteshift, CC BY 3.0); "2012.02.26.121156 Staatskanzlei Schwerin.jpg"
 *   (Hermann Luyken, CC0); "Schwerin, Staatskanzlei.jpg" (Berlinschneid,
 *   CC BY-SA 4.0); "Kollegiengebäude II (Schwerin) 01.jpg" (Marcel Rogge,
 *   CC BY-SA 4.0); "Schwerin Staatskanzlei Kollegiengebäude I 2011-06-01
 *   010.JPG" (Niteshift, CC BY-SA 3.0).
 *
 * Measured / published / estimated (heights H in metres above 40.0 m
 * a.s.l.; the model's z = 0 is at H = FOOT, 0.3 m under the lowest map
 * terrain, 40.32):
 * - Plans: OSM outlines; the portico's depth (to y = 9.2, OSM 7.5) and
 *   the stair from the DOM.
 * - Roofs (DOM): every cornice tops out at 21.9-22.0, the shallow slate
 *   roofs at 23.8-24.1; the wings and the portico are gabled across the
 *   ends (pediments), the main block and Kollegiengebäude II hipped with
 *   flat tops. The gateway's roof is at 14.0, the back terrace at 9.4.
 * - Ground (DGM, embedded below): 0.2-1 behind Kollegiengebäude I and on
 *   the south side of II, 2.5-3.4 in the forecourt, 4.3-4.8 on the north
 *   side of II. Plinths, doors and the stair follow it.
 * - Storeys and window rows: from the photos, scaled to the 19.4 m from
 *   the forecourt to the cornice top. Bays counted on the photos (11 on
 *   the main back front, 3 on each wing end, 9 on the wing sides);
 *   Kollegiengebäude II's courtyard and west side are estimated (not seen
 *   in the photos).
 * - Night: the windows glow (offices); nothing is floodlit in the evidence.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, poly, type XY, type Face, type Kit } from './schwerin-staatstheater'

// ---- heights (H, above 40.0 m a.s.l.) ------------------------------------
const FOOT = 0.02 // the model's z = 0
const EAVE = 21.9, COR0 = 21.0, COR1 = 21.95, CORD = 0.55, ZB = 21.5
const ROOF_K = 0.3, ROOF_K2 = 0.37, TOP1 = 23.8, TOP2 = 24.0

type Row = { z0: number; z1: number; w: number; hood?: boolean; base?: boolean }
// Kollegiengebäude I
const R1 = {
  base: { z0: 1.6, z1: 3.0, w: 1.0, base: true } as Row,
  gf: { z0: 4.9, z1: 7.4, w: 1.2 } as Row,
  f1: { z0: 9.7, z1: 12.7, w: 1.3, hood: true } as Row,
  f2: { z0: 14.8, z1: 17.4, w: 1.2 } as Row,
  mz: { z0: 18.6, z1: 19.2, w: 0.8 } as Row,
}
const BAND1: [number, number] = [8.4, 9.1]
// Kollegiengebäude II
const R2 = {
  base: { z0: 2.0, z1: 3.6, w: 1.0, base: true } as Row,
  gf: { z0: 5.5, z1: 8.3, w: 1.2 } as Row,
  f1: { z0: 10.5, z1: 13.3, w: 1.3, hood: true } as Row,
  f2: { z0: 14.5, z1: 16.9, w: 1.2 } as Row,
  mz: { z0: 18.2, z1: 18.8, w: 0.7 } as Row,
}
const BAND2: [number, number] = [9.2, 9.8]

// ---- ground (DGM1, H) every 6 m in x from -66, every 4 m in y from -26 ----
const GROUND = [
  [0.02, 0.51, 0.76, 0.73, 0.11, 0.14, 0.18, 0.31, 0.30, 0.44, 0.39, 0.33, 0.28, 0.22, 0.19, 0.21, 0.19, 0.19, 0.18, 0.16, 0.18, 0.22, 0.25],
  [0.22, 0.37, 0.48, 0.55, 0.29, 0.36, 0.66, 1.05, 0.70, 0.53, 0.57, 0.47, 0.47, 0.32, 0.33, 0.27, 0.29, 0.35, 0.39, 0.35, 0.25, 0.18, 0.29],
  [0.50, 0.59, 0.61, 0.71, 0.75, 0.84, 0.82, 1.04, 0.92, 0.70, 0.72, 0.77, 0.62, 0.46, 0.38, 0.42, 0.37, 0.49, 0.48, 0.43, 0.38, 0.41, 0.35],
  [0.83, 0.94, 0.85, 1.07, 1.13, 1.24, 1.13, 1.16, 1.17, 1.05, 1.04, 0.96, 0.89, 0.50, 0.47, 0.51, 0.45, 0.52, 0.57, 0.50, 0.50, 0.54, 0.59],
  [1.17, 1.43, 1.07, 1.42, 1.46, 1.47, 1.38, 1.44, 1.47, 1.30, 1.41, 1.46, 1.24, 0.53, 0.83, 0.66, 0.74, 0.79, 0.75, 0.74, 0.57, 0.68, 0.69],
  [1.35, 1.44, 1.42, 1.42, 1.42, 1.48, 1.62, 1.64, 1.67, 1.57, 1.67, 1.75, 1.55, 1.13, 1.35, 1.53, 1.46, 1.33, 1.19, 1.11, 0.82, 0.64, 0.77],
  [1.47, 1.49, 1.47, 1.39, 1.40, 1.51, 1.85, 2.02, 2.07, 1.91, 1.98, 2.27, 2.03, 1.98, 1.91, 2.08, 2.02, 2.06, 1.75, 1.39, 1.21, 0.93, 0.84],
  [1.57, 1.49, 1.49, 1.45, 1.48, 1.57, 2.12, 2.46, 2.60, 2.35, 2.30, 2.59, 2.54, 2.59, 2.51, 2.74, 3.13, 3.05, 2.38, 1.86, 1.40, 0.97, 0.95],
  [1.86, 1.87, 1.68, 1.78, 1.71, 2.13, 2.57, 2.93, 2.82, 2.57, 2.63, 2.87, 2.88, 2.92, 3.04, 3.10, 3.37, 3.51, 2.63, 2.10, 1.70, 1.24, 1.06],
  [2.15, 2.44, 3.03, 2.55, 2.47, 2.84, 3.02, 3.19, 3.18, 2.91, 2.91, 3.26, 3.48, 3.14, 3.22, 3.08, 3.43, 3.13, 2.70, 2.42, 1.92, 1.55, 1.22],
  [2.58, 3.21, 3.75, 3.84, 3.79, 3.34, 3.56, 3.58, 3.48, 3.22, 3.22, 3.59, 3.49, 3.37, 3.21, 2.96, 2.88, 2.80, 2.61, 2.41, 2.10, 1.60, 1.27],
  [3.82, 3.85, 4.31, 4.68, 4.45, 4.29, 4.14, 3.87, 3.88, 3.66, 3.52, 3.60, 3.46, 3.35, 3.14, 2.88, 2.75, 2.61, 2.43, 2.25, 2.00, 1.75, 1.46],
  [4.56, 4.40, 4.56, 4.66, 4.67, 4.58, 4.53, 4.42, 4.17, 3.90, 3.72, 3.58, 3.45, 3.33, 3.11, 2.89, 2.75, 2.58, 2.36, 2.15, 1.93, 1.71, 1.45],
  [4.91, 4.74, 4.71, 4.63, 4.54, 4.46, 4.40, 4.32, 4.20, 4.05, 3.77, 3.62, 3.46, 3.32, 3.17, 2.95, 2.75, 2.56, 2.34, 2.17, 1.97, 1.78, 1.53],
]
function ground(x: number, y: number): number {
  const fx = Math.min(Math.max((x + 66) / 6, 0), 21.999), fy = Math.min(Math.max((y + 26) / 4, 0), 12.999)
  const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j
  const r0 = GROUND[j], r1 = GROUND[j + 1]
  return (r0[i] * (1 - u) + r0[i + 1] * u) * (1 - v) + (r1[i] * (1 - u) + r1[i + 1] * u) * v
}

// ---- plans --------------------------------------------------------------
// Kollegiengebäude I, counter-clockwise (back wall y = -14.65, wings to Schloßstraße)
const KG1: XY[] = [[-2.2, -14.65], [19.7, -14.65], [19.7, -19.3], [40.1, -19.3], [40.1, -14.65], [62.1, -14.65], [62.1, 14.62], [48.9, 14.62], [48.9, 2.12], [36.47, 2.12], [36.47, 9.2], [23.38, 9.2], [23.38, 2.12], [10.95, 2.12], [10.95, 14.5], [-2.2, 14.5]]
const KG1_TOP: XY[] = [[-2.2, -14.65], [62.1, -14.65], ...KG1.slice(6)]
const KG1_MID: XY[] = [[-2.2, -14.65], [62.1, -14.65], [62.1, 14.62], [48.9, 14.62], [48.9, 2.12], [10.95, 2.12], [10.95, 14.5], [-2.2, 14.5]]
// Kollegiengebäude II, counter-clockwise; its courtyard clockwise (faces look into it)
const KG2: XY[] = [[-60.4, -22.2], [-45.5, -22.2], [-45.5, -22.75], [-34.1, -22.75], [-34.1, -22.1], [-18.6, -22.1], [-18.6, -5.95], [-17.5, -5.95], [-17.5, 5.4], [-18.5, 5.4], [-18.5, 22.6], [-29.9, 22.6], [-29.9, 20.9], [-38.0, 20.9], [-38.0, 22.05], [-42.2, 22.05], [-42.2, 20.85], [-50.35, 20.85], [-50.35, 22.55], [-61.7, 22.55], [-62.05, 20.8], [-61.7, 11.45], [-60.25, -20.6]]
const COURT: XY[] = [[-35.6, -10.1], [-54.3, -10.1], [-54.3, 4.2], [-35.6, 4.2]]
// the gateway between them
const GATE = { x0: -17.5, x1: -2.2, y0: -1.8, y1: 1.4, top: 14.0, g: 2.1 }

const bays = (s0: number, s1: number, n: number) => Array.from({ length: n }, (_: unknown, i: number) => s0 + ((s1 - s0) * (i + 0.5)) / n)

type Plane = { a: number; b: number; c: number }
const pz = (p: Plane, q: XY) => p.a * q[0] + p.b * q[1] + p.c
const rising = (q0: XY, dir: XY, z0: number, k: number): Plane => ({ a: k * dir[0], b: k * dir[1], c: z0 - k * (q0[0] * dir[0] + q0[1] * dir[1]) })
const flat = (z: number): Plane => ({ a: 0, b: 0, c: z })

export function buildKollegien(detail: boolean) {
  const K: Kit = makeKit(detail)
  const white = new Part(), cream = new Part(), slate = new Part(), pale = new Part(), win = new Part(), stone = new Part()
  const { fbox, fpoly, pane } = K
  let last = 0
  const mark = (label: string) => {
    const n = [white, cream, slate, pale, win, stone].reduce((s: number, p: Part) => s + p.triangles, 0)
    if (process.env.PROFILE) console.log(`${detail ? 'D' : 'L'} ${label}: ${n - last}`)
    last = n
  }

  // ---- roof solids (min of planes over a convex footprint) -------------
  const hAt = (planes: Plane[], q: XY) => Math.min(...planes.map((p: Plane) => pz(p, q)))
  function clip(ring: XY[], f: (q: XY) => number): XY[] {
    const out: XY[] = []
    ring.forEach((a: XY, i: number) => {
      const b = ring[(i + 1) % ring.length], fa = f(a), fb = f(b)
      if (fa >= 0) out.push(a)
      if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]) }
    })
    return out
  }
  const area = (r: XY[]) => r.reduce((s: number, p: XY, i: number) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
  function roofSolid(part: Part, foot0: XY[], planes: Plane[], open: number[] = [0, 1, 2, 3, 4, 5]) {
    const foot = area(foot0) > 0 ? foot0 : [...foot0].reverse()
    planes.forEach((P: Plane, i: number) => {
      let r = foot
      planes.forEach((Q: Plane, j: number) => { if (j !== i) r = clip(r, (q: XY) => pz(Q, q) - pz(P, q) + 1e-9) })
      if (r.length >= 3 && Math.abs(area(r)) > 1e-4) poly(part, r.map((q: XY): V3 => [q[0], q[1], pz(P, q)]), [-P.a, -P.b, 1])
    })
    foot.forEach((a: XY, k: number) => {
      if (open.includes(k)) return
      const b = foot[(k + 1) % foot.length]
      const ts = [0, 1]
      for (let i = 0; i < planes.length; i++) for (let j = i + 1; j < planes.length; j++) {
        const fa = pz(planes[i], a) - pz(planes[j], a), fb = pz(planes[i], b) - pz(planes[j], b)
        if ((fa > 0) !== (fb > 0) && Math.abs(fa - fb) > 1e-12) ts.push(fa / (fa - fb))
      }
      const at = (t: number): XY => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
      const top = [...new Set(ts.map((t: number) => Math.round(t * 1e6) / 1e6))].sort((p: number, q: number) => p - q).map((t: number) => at(t))
      poly(part, [[a[0], a[1], ZB], [b[0], b[1], ZB], ...top.reverse().map((q: XY): V3 => [q[0], q[1], hAt(planes, q)])], [b[1] - a[1], a[0] - b[0], 0])
    })
    poly(part, foot.map((q: XY): V3 => [q[0], q[1], ZB]), [0, 0, -1])
  }
  const fp = (F: Face, s: number, d: number): XY => [F.a[0] + F.t[0] * s + F.o[0] * d, F.a[1] + F.t[1] * s + F.o[1] * d]
  const fRect = (F: Face, s0: number, s1: number, d0: number, d1: number): XY[] => [fp(F, s0, d0), fp(F, s1, d0), fp(F, s1, d1), fp(F, s0, d1)]
  const gAt = (F: Face, s: number) => ground(...fp(F, s, 0.5))
  const gMax = (F: Face, s0: number, s1: number) => Math.max(gAt(F, s0), gAt(F, (s0 + s1) / 2), gAt(F, s1))

  // ---- facade pieces ------------------------------------------------------
  const wallQuad = (part: Part, F: Face, h0: number, h1: number, s0 = 0, s1 = F.L) => fpoly(part, F, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], 0)
  /** A window: glass 6 cm proud; High adds a sill, a mullion cross and the hood. */
  function window(W: Part, F: Face, s: number, r: Row, plain = false) {
    const w = r.w, z0 = r.z0, z1 = r.z1
    pane(win, F, s, w, z0, z1, 0.06)
    if (r.hood) fbox(W, F, s - w / 2 - 0.25, s + w / 2 + 0.25, z1 + 0.2, z1 + 0.5, 0, 0.26, 'k')
    if (!detail || plain) return
    fbox(W, F, s - w / 2 - 0.12, s + w / 2 + 0.12, z0 - 0.16, z0, 0, 0.16, 'k')
    if (z1 - z0 > 1) {
      fbox(W, F, s - 0.04, s + 0.04, z0, z1, 0.06, 0.12, 'kb')
      const zt = z0 + (z1 - z0) * 0.72
      fbox(W, F, s - w / 2, s + w / 2, zt - 0.04, zt + 0.04, 0.06, 0.12, 'kl r')
    }
    if (r.hood) fbox(W, F, s - w / 2 - 0.15, s + w / 2 + 0.15, z1, z1 + 0.2, 0, 0.12, 'k') // frieze under the hood
  }
  type Skip = (s: number, r: Row) => boolean
  const holes = new Map<Face, [number, number, number, number][]>() // s0, s1, z0, z1 of what the rustication must stop at
  const hole = (F: Face, s0: number, s1: number, z0: number, z1: number) => (holes.get(F) ?? holes.set(F, []).get(F)!).push([s0, s1, z0, z1])
  function windows(W: Part, F: Face, ss: number[], rows: Row[], skip: Skip = () => false, plain = false) {
    for (const s of ss) for (const r of rows) {
      if (skip(s, r)) continue
      if (r.z0 < gMax(F, s - r.w / 2, s + r.w / 2) + 0.6) continue
      window(W, F, s, r, plain)
      hole(F, s - r.w / 2 - 0.15, s + r.w / 2 + 0.15, r.z0 - 0.2, r.z1 + 0.1)
    }
  }
  /** High: the banded rustication of the ground floor, as fillets every 0.5 m between the openings. */
  function rustic(W: Part, F: Face, z1: number) {
    if (!detail) return
    const hs = holes.get(F) ?? []
    for (let h = z1 - 0.45; h > 1.0; h -= 0.5) {
      const cuts = hs.filter((q: [number, number, number, number]) => h + 0.05 > q[2] && h - 0.05 < q[3]).sort((p: [number, number, number, number], q: [number, number, number, number]) => p[0] - q[0])
      let a = 0.05
      for (const q of [...cuts, [F.L - 0.05, F.L, 0, 0] as [number, number, number, number]]) {
        const b = q[0]
        if (b - a > 0.3 && h > gMax(F, a, b) + 1.2) fbox(W, F, a, b, h - 0.04, h + 0.04, 0, 0.05, 'klr')
        a = Math.max(a, q[1])
      }
    }
  }
  /** The stone plinth: 8 cm proud, its top following the ground (+1 m), kept under the basement windows where there are any (`cap`) and under the ground-floor ones (`cap2`). */
  function plinth(F: Face, cap: number, cap2: number, s0 = 0, s1 = F.L) {
    const n = Math.max(1, Math.ceil((s1 - s0) / 4))
    const ss = Array.from({ length: n + 1 }, (_: unknown, i: number) => s0 - 0.08 + ((s1 - s0 + 0.16) * i) / n)
    const tops = ss.map((s: number) => { const g = gAt(F, Math.min(Math.max(s, 0), F.L)); return Math.max(Math.min(g + 1.0, g + 0.45 > cap ? cap2 : cap), g + 0.3) })
    const pts: XY[] = [...ss.map((s: number): XY => [s, FOOT]).reverse(), ...ss.map((s: number, i: number): XY => [s, tops[i]])]
    fpoly(stone, F, pts.reverse(), 0.08)
    for (let i = 0; i < n; i++) {
      const a = ss[i], b = ss[i + 1]
      poly(stone, [F.P(a, tops[i], 0), F.P(b, tops[i + 1], 0), F.P(b, tops[i + 1], 0.08), F.P(a, tops[i], 0.08)], [0, 0, 1])
    }
  }
  /** A pediment on face F over s0..s1: tympanum and raking cornices over a roof whose eaves lie 0.3 outside the walls. */
  function pediment(W: Part, F: Face, s0: number, s1: number, apex: number) {
    const half = (s1 - s0) / 2 + 0.3, k = (apex - EAVE) / half, c = (s0 + s1) / 2
    const H = (s: number) => EAVE + k * (half - Math.abs(s - c))
    fpoly(W, F, [[s0, COR1 - 0.02], [s1, COR1 - 0.02], [c, apex - 0.1]], 0)
    for (const [sa, sb] of [[s0 - CORD, c], [s1 + CORD, c]] as [number, number][]) {
      const p = (s: number, dz: number, d: number) => F.P(s, H(s) + dz, d)
      const up = 0.08, dn = -0.4, d0 = -0.1, d1 = CORD
      const sg = sb > sa ? 1 : -1
      poly(W, [p(sa, dn, d1), p(sb, dn, d1), p(sb, up, d1), p(sa, up, d1)], F.N)
      poly(W, [p(sa, up, d0), p(sb, up, d0), p(sb, up, d1), p(sa, up, d1)], [-sg * k * F.t[0], -sg * k * F.t[1], 1])
      poly(W, [p(sa, dn, d0), p(sb, dn, d0), p(sb, dn, d1), p(sa, dn, d1)], [sg * k * F.t[0], sg * k * F.t[1], -1])
      poly(W, [p(sa, dn, d0), p(sa, dn, d1), p(sa, up, d1), p(sa, up, d0)], [-sg * F.t[0], -sg * F.t[1], 0])
      poly(W, [p(sa, dn, d0), p(sb, dn, d0), p(sb, up, d0), p(sa, up, d0)], [-F.N[0], -F.N[1], 0])
    }
    return { x: fp(F, c, 0.25), z: apex + 0.08 }
  }
  /** The roof over a pedimented bay of face F (s0..s1, front at d = 0): ridge across the face. */
  function gableRoof(R: Part, F: Face, s0: number, s1: number, apex: number, back: number) {
    const half = (s1 - s0) / 2 + 0.3, k = (apex - EAVE) / half
    const L = fp(F, s0 - 0.3, 0), Rr = fp(F, s1 + 0.3, 0)
    roofSolid(R, fRect(F, s0 - 0.3, s1 + 0.3, -back, -0.08), [rising(L, F.t, EAVE, k), rising(Rr, [-F.t[0], -F.t[1]], EAVE, k), flat(apex)])
  }
  /** A corner or wall pilaster, High only. */
  function pilaster(W: Part, F: Face, s: number, w: number, h0: number, h1: number) {
    if (!detail) return
    fbox(W, F, s - w / 2, s + w / 2, h0, h1, 0, 0.18, 'kb')
    fbox(W, F, s - w / 2 - 0.08, s + w / 2 + 0.08, h1 - 0.35, h1, 0, 0.26, 'k')
  }
  function statue(x: number, y: number, z: number) {
    K.box(white, x - 0.4, x + 0.4, y - 0.4, y + 0.4, z - 0.3, z + 0.35, 'b')
    K.lump(white, x, y, z + 1.15, 0.36, 0.3, 0.85)
    K.lump(white, x, y, z + 2.15, 0.16, 0.16, 0.2)
  }
  function lantern(x: number, y: number, z: number) {
    if (!detail) {
      K.lathe(stone, x, y, [[0.08, z], [0.08, z + 0.9], [0.38, z + 0.9], [0.38, z + 2.1], [0.46, z + 2.1], [0, z + 2.3]], 6)
      return
    }
    K.cyl(stone, x, y, 0.08, 0.08, z, z + 0.9, 6)
    for (const zz of [z + 0.9, z + 1.5, z + 2.05]) K.lathe(stone, x, y, [[0.4, zz], [0.4, zz + 0.07], [0.0, zz + 0.0701]], 10, { bottom: true })
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8, bx = x + 0.37 * Math.cos(a), by = y + 0.37 * Math.sin(a)
      K.box(stone, bx - 0.03, bx + 0.03, by - 0.03, by + 0.03, z + 0.9, z + 2.1, 'tb')
    }
    K.lathe(stone, x, y, [[0.46, z + 2.1], [0.46, z + 2.16], [0.0, z + 2.35]], 10, { bottom: true })
  }

  // =========================================================================
  // Kollegiengebäude I
  // =========================================================================
  const F1 = face([-2.2, -14.65], [62.1, -14.65]) // back front
  const P1 = face([19.7, -14.65], [19.7, -19.3]), P2 = face([19.7, -19.3], [40.1, -19.3]), P3 = face([40.1, -19.3], [40.1, -14.65])
  const F2 = face([62.1, -14.65], [62.1, 14.62]) // south-east side
  const F3 = face([62.1, 14.62], [48.9, 14.62]) // south-east wing end
  const F4 = face([48.9, 14.62], [48.9, 2.12])
  const F5 = face([48.9, 2.12], [36.47, 2.12])
  const F6 = face([36.47, 2.12], [36.47, 9.2]), F7 = face([36.47, 9.2], [23.38, 9.2]), F8 = face([23.38, 9.2], [23.38, 2.12])
  const F9 = face([23.38, 2.12], [10.95, 2.12])
  const F10 = face([10.95, 2.12], [10.95, 14.5])
  const F11 = face([10.95, 14.5], [-2.2, 14.5]) // north-west wing end
  const F12 = face([-2.2, 14.5], [-2.2, -14.65]) // north-west side, the gateway at s 13.1..16.3
  const F13 = face([36.47, 2.12], [23.38, 2.12]) // the wall in the portico

  for (const F of [F1, F2, F3, F4, F5, F9, F10, F11, F12]) wallQuad(white, F, FOOT, EAVE)
  for (const F of [P1, P2, P3, F6, F7, F8]) wallQuad(white, F, FOOT, BAND1[1])
  for (const F of [F6, F7, F8]) wallQuad(white, F, 19.9, EAVE)
  wallQuad(white, F13, BAND1[1], 19.9)
  K.cap(pale, [[19.7, -19.3], [40.1, -19.3], [40.1, -14.65], [19.7, -14.65]], [], BAND1[1])
  K.cap(white, [[23.38, 2.12], [36.47, 2.12], [36.47, 9.2], [23.38, 9.2]], [], BAND1[1])
  poly(white, [[23.38, 2.12, 19.9], [36.47, 2.12, 19.9], [36.47, 9.2, 19.9], [23.38, 9.2, 19.9]], [0, 0, -1])
  K.band(white, KG1, 0, 0.15, BAND1[0], BAND1[1])
  K.band(white, KG1_TOP, 0, CORD, COR0, COR1)
  if (detail) {
    K.band(white, KG1_TOP, 0, 0.1, 19.9, 20.3)
    K.band(white, KG1_MID, 0, 0.08, 14.3, 14.5)
  }
  for (const F of [F1, P1, P2, P3, F2, F3, F4, F5, F6, F7, F8, F9, F10, F11, F12]) plinth(F, R1.base.z0 - 0.15, R1.gf.z0 - 0.15)
  mark('KG I walls')

  const all1 = [R1.base, R1.gf, R1.f1, R1.f2, R1.mz]
  const wing = (c: number) => [c - 3.4, c, c + 3.4]
  windows(white, F1, [...wing(6.575), ...bays(13.15, 51.1, 11), ...wing(57.7)], all1, (s: number, r: Row) => s > 21.4 && s < 42.8 && r.z0 < 9.2)
  windows(white, F2, bays(0, F2.L, 9), all1)
  windows(white, F3, wing(6.6), all1)
  windows(white, F4, bays(0, F4.L, 3), all1)
  windows(white, F5, bays(0, F5.L, 3), all1)
  windows(white, F9, bays(0, F9.L, 3), all1)
  windows(white, F10, bays(0, F10.L, 3), all1)
  windows(white, F11, wing(6.575), all1)
  windows(white, F12, bays(0, F12.L, 9), all1, (s: number, r: Row) => s > 12.4 && s < 17.0 && r.z0 < 14.2)
  windows(white, F13, [3.47, 6.545, 9.62], [R1.f1, R1.f2, R1.mz])
  windows(white, P2, bays(0, P2.L, 6), [R1.base, R1.gf])
  mark('KG I windows')

  // pilasters: wing ends and wing corners
  for (const [F, s0, s1] of [[F1, 0, 13.15], [F1, 51.1, 64.3], [F3, 0, 13.2], [F11, 0, 13.15]] as [Face, number, number][]) {
    for (const s of [s0 + 0.45, s0 + (s1 - s0) * 0.37, s0 + (s1 - s0) * 0.63, s1 - 0.45]) pilaster(white, F, s, s === s0 + 0.45 || s === s1 - 0.45 ? 0.9 : 0.7, BAND1[1], 19.9)
  }
  for (const F of [F2, F12]) { pilaster(white, F, 0.45, 0.9, BAND1[1], 19.9); pilaster(white, F, F.L - 0.45, 0.9, BAND1[1], 19.9) }

  // roofs: two gabled wings, the hipped main block between them, the portico's gable
  const kw = (TOP1 - EAVE) / 6.875
  roofSolid(slate, [[-2.5, -14.57], [11.25, -14.57], [11.25, 14.42], [-2.5, 14.42]], [rising([-2.5, 0], [1, 0], EAVE, kw), rising([11.25, 0], [-1, 0], EAVE, kw)])
  roofSolid(slate, [[48.6, -14.57], [62.4, -14.57], [62.4, 14.54], [48.6, 14.54]], [rising([48.6, 0], [1, 0], EAVE, (TOP1 - EAVE) / 6.9), rising([62.4, 0], [-1, 0], EAVE, (TOP1 - EAVE) / 6.9)])
  roofSolid(slate, [[4.4, -14.95], [55.5, -14.95], [55.5, 2.42], [4.4, 2.42]], [rising([0, -14.95], [0, 1], EAVE, ROOF_K), rising([0, 2.42], [0, -1], EAVE, ROOF_K), flat(TOP1)])
  const kp = (23.95 - EAVE) / 6.845
  roofSolid(slate, [[23.08, -5], [36.77, -5], [36.77, 9.12], [23.08, 9.12]], [rising([23.08, 0], [1, 0], EAVE, kp), rising([36.77, 0], [-1, 0], EAVE, kp)], [1, 2, 3])
  const peds1 = [pediment(white, F1, 0, 13.15, TOP1), pediment(white, F1, 51.1, 64.3, TOP1), pediment(white, F3, 0, 13.2, TOP1), pediment(white, F11, 0, 13.15, TOP1), pediment(white, F7, 0, 13.09, 23.95)]
  for (const p of peds1) statue(p.x[0], p.x[1], p.z)
  mark('KG I roofs')

  // the portico: four Ionic columns on the rusticated base, the stair and three doors
  for (const x of [24.9, 28.3, 31.7, 35.1]) K.column(white, x, 8.55, 0.55, BAND1[1], 19.9, 'ionic')
  if (detail) for (const s of [0.5, 12.59]) fbox(white, F13, s - 0.45, s + 0.45, BAND1[1], 19.9, 0, 0.2, 'kb')
  for (let i = 0; i < 4; i++) K.box(pale, 23.0, 36.85, 9.2 + 0.6 * i, 9.2 + 0.6 * (i + 1), FOOT, 4.6 - 0.3 * i, i ? 'sb' : 'b')
  for (const s of [3.4, 6.545, 9.69]) {
    pane(stone, F7, s, 1.5, 4.6, 7.9, 0.06)
    if (detail) fbox(white, F7, s - 1.05, s + 1.05, 7.9, 8.2, 0, 0.18, 'k')
  }
  pane(stone, P2, P2.L / 2, 1.4, gAt(P2, P2.L / 2) + 0.05, 3.6, 0.06) // the back door
  hole(P2, P2.L / 2 - 0.9, P2.L / 2 + 0.9, 0, 3.8)
  for (const s of [3.4, 6.545, 9.69]) hole(F7, s - 1.1, s + 1.1, 0, 8.3)
  for (const F of [F1, F2, F3, F4, F5, F6, F7, F8, F9, F10, F11, F12, P1, P2, P3]) rustic(white, F, BAND1[0])
  if (detail) {
    K.railing(stone, [19.75, -19.25], [40.05, -19.25], BAND1[1], 1.0)
    K.railing(stone, [19.75, -14.7], [19.75, -19.25], BAND1[1], 1.0)
    K.railing(stone, [40.05, -19.25], [40.05, -14.7], BAND1[1], 1.0)
  }
  // the lantern cages: at the pediment corners and over the main block
  for (const [x, y] of [[-1.9, -14.4], [10.6, -14.4], [48.6, -14.4], [61.8, -14.4], [-1.9, 14.2], [10.6, 14.2], [48.6, 14.3], [61.8, 14.3]] as XY[]) lantern(x, y, COR1)
  for (const [x, y] of [[21, -13.2], [39, -13.2], [17, 0.9], [43, 0.9]] as XY[]) lantern(x, y, EAVE + ROOF_K * 1.5 - 0.05)
  mark('KG I portico, lanterns')

  // =========================================================================
  // The gateway
  // =========================================================================
  {
    const { x0, x1, y0, y1, top, g } = GATE
    const GS = face([x0, y0], [x1, y0]), GN = face([x1, y1], [x0, y1])
    const c = (x0 + x1) / 2
    const openings = [{ x: c - 4.7, w: 1.8, spring: g + 2.8 }, { x: c, w: 4.6, spring: g + 4.2 }, { x: c + 4.7, w: 1.8, spring: g + 2.8 }]
    const n = detail ? 10 : 6
    const outline = (o: { x: number; w: number; spring: number }): [number, number][] => {
      const pts: [number, number][] = [[o.x - o.w / 2, FOOT], [o.x - o.w / 2, o.spring]]
      for (let i = 1; i < n; i++) { const a = Math.PI - (Math.PI * i) / n; pts.push([o.x + (o.w / 2) * Math.cos(a), o.spring + (o.w / 2) * Math.sin(a)]) }
      pts.push([o.x + o.w / 2, o.spring], [o.x + o.w / 2, FOOT])
      return pts
    }
    for (const F of [GS, GN]) {
      const sx = (x: number) => (F === GS ? x - x0 : x1 - x)
      const pts: XY[] = [[0, FOOT]]
      const ops = F === GS ? openings : [...openings].reverse()
      for (const o of ops) {
        const ol = outline(o).map(([x, h]: [number, number]): XY => [sx(x), h])
        pts.push(...(F === GS ? ol : ol.reverse()))
      }
      pts.push([F.L, FOOT], [F.L, top], [0, top])
      fpoly(cream, F, pts, 0)
      fbox(cream, F, 0, F.L, g + 7.3, g + 7.9, 0, 0.25, 'klr')
      fbox(cream, F, 0, F.L, top - 0.6, top + 0.05, 0, 0.35, 'lr') // its back shows over the roof
      for (let k = 0; k < 6; k++) for (const dx of [-0.4, 0.4]) pane(win, F, (F.L * (k + 0.5)) / 6 + dx, 0.55, g + 8.6, g + 10.5, 0.06)
      if (detail) {
        for (const o of ops) {
          const s = sx(o.x)
          fbox(cream, F, s - o.w / 2 - 0.35, s - o.w / 2, o.spring - 0.25, o.spring, 0, 0.12, 'k')
          fbox(cream, F, s + o.w / 2, s + o.w / 2 + 0.35, o.spring - 0.25, o.spring, 0, 0.12, 'k')
          fbox(cream, F, s - 0.25, s + 0.25, o.spring + o.w / 2 + 0.01, o.spring + o.w / 2 + 0.45, 0, 0.15, 'k')
        }
        for (const x of [x0 + 1.0, c - 3.05, c + 3.05, x1 - 1.0]) fbox(cream, F, sx(x) - 0.3, sx(x) + 0.3, g, g + 7.3, 0, 0.15, 'kb')
        for (let k = 0; k <= 6; k++) fbox(cream, F, Math.max(0, (F.L * k) / 6 - 0.2), Math.min(F.L, (F.L * k) / 6 + 0.2), g + 7.9, top - 0.6, 0, 0.1, 'kb')
        for (const dx of [-3.4, 3.4]) fbox(cream, F, sx(c) + dx - 0.7, sx(c) + dx + 0.7, g + 5.2, g + 6.6, 0, 0.08, 'k') // relief panels
      }
    }
    // the soffits through the arches
    for (const o of openings) {
      const ol = outline(o)
      for (let i = 0; i < ol.length - 1; i++) {
        const [pX, pH] = ol[i], [qX, qH] = ol[i + 1]
        poly(cream, [[pX, y0, pH], [qX, y0, qH], [qX, y1, qH], [pX, y1, pH]], [qH - pH, 0, -(qX - pX)])
      }
    }
    K.cap(pale, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], [], top)
  }
  mark('gateway')

  // =========================================================================
  // Kollegiengebäude II
  // =========================================================================
  const ring = KG2.map((a: XY, i: number) => face(a, KG2[(i + 1) % KG2.length]))
  for (const F of ring) wallQuad(cream, F, FOOT, EAVE)
  const court = COURT.map((a: XY, i: number) => face(a, COURT[(i + 1) % COURT.length]))
  for (const F of court) wallQuad(cream, F, FOOT, EAVE)
  K.band(cream, KG2, 0, 0.15, BAND2[0], BAND2[1])
  K.band(cream, KG2, 0, CORD, COR0, COR1)
  if (detail) K.band(cream, KG2, 0, 0.1, 19.6, 20.0)
  for (const F of court) {
    fbox(cream, F, -0.15, F.L + 0.15, BAND2[0], BAND2[1], 0, 0.15, 'k')
    fbox(cream, F, -0.45, F.L + 0.45, COR0, COR1, 0, 0.45, 'k')
  }
  for (const F of [...ring, ...court]) plinth(F, R2.base.z0 - 0.15, R2.gf.z0 - 0.15)
  mark('KG II walls')

  const all2 = [R2.base, R2.gf, R2.f1, R2.f2, R2.mz]
  const [S1, , S2, , S3, E1, , E2, , E3, N1, , N2, , N3, , N4, , N5, , W2, W3] = ring
  windows(cream, S1, bays(0, S1.L, 4), all2)
  windows(cream, S2, bays(0, S2.L, 3), all2)
  windows(cream, S3, bays(0, S3.L, 4), all2)
  windows(cream, E1, bays(0, E1.L, 5), all2)
  windows(cream, E2, bays(0, E2.L, 3), all2, (s: number, r: Row) => s > 3.4 && s < 8.0 && r.z0 < 14.2)
  windows(cream, E3, bays(0, E3.L, 5), all2)
  windows(cream, N1, bays(0, N1.L, 3), all2)
  windows(cream, N2, bays(0, N2.L, 2), all2)
  windows(cream, N3, [N3.L / 2], [R2.f1, R2.f2, R2.mz])
  windows(cream, N4, bays(0, N4.L, 2), all2)
  windows(cream, N5, bays(0, N5.L, 3), all2)
  windows(cream, W2, bays(0, W2.L, 3), all2)
  windows(cream, W3, bays(0, W3.L, 9), all2)
  const inner = [R2.gf, { ...R2.f1, hood: false }, R2.f2, R2.mz]
  court.forEach((F: Face) => windows(cream, F, bays(0, F.L, Math.round(F.L / 3.6)), inner, () => false, true)) // courtyard: plain panes (estimated, unseen)
  // the north entrance: a door under a small porch
  {
    const gN = gAt(N3, N3.L / 2)
    pane(stone, N3, N3.L / 2, 1.5, gN + 0.15, gN + 3.6, 0.06)
    if (detail) {
      for (const s of [0.6, N3.L - 0.6]) { const q = fp(N3, s, 0.75); K.column(cream, q[0], q[1], 0.28, gN + 0.15, gN + 4.3, 'tuscan') }
      fbox(cream, N3, 0.1, N3.L - 0.1, gN + 4.3, gN + 4.9, 0, 1.1, 'k')
      K.box(stone, -42.0, -38.2, 22.05, 23.2, FOOT, gN + 0.15, 'b')
    }
  }
  hole(N3, N3.L / 2 - 1.0, N3.L / 2 + 1.0, 0, 9)
  for (const F of ring) if (F.L > 2) rustic(cream, F, BAND2[0])
  mark('KG II windows')
  for (const F of [S2, E2, N1, N5]) for (const s of [0.45, F.L - 0.45]) pilaster(cream, F, s, 0.9, BAND2[1], 19.6)
  for (const F of [S1, S3, E1, E3, W3]) for (const s of [0.45, F.L - 0.45]) pilaster(cream, F, s, 0.9, BAND2[1], 19.6)

  // roofs: four hipped ranges with flat tops, the pavilions' gables, the porch bay
  {
    const A: XY = [-60.25, -20.6], B: XY = [-61.7, 11.45]
    const wl = (y: number) => A[0] + ((y - A[1]) * (B[0] - A[0])) / (B[1] - A[1]) - 0.3
    const nW: XY = (() => { const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy); return [dy / L, -dx / L] })() // into the building
    const yN = 21.2, yS = -22.4, xE = -18.25, k2 = ROOF_K2
    const PW = rising([wl(0), 0], [nW[0], nW[1]], EAVE, k2), PE = rising([xE, 0], [-1, 0], EAVE, k2)
    const PN = rising([0, yN], [0, -1], EAVE, k2), PS = rising([0, yS], [0, 1], EAVE, k2), T = flat(TOP2)
    roofSolid(pale, [[wl(3.9), 3.9], [xE, 3.9], [xE, yN], [wl(yN), yN]], [PN, rising([0, 3.9], [0, 1], EAVE, k2), PW, PE, T])
    roofSolid(pale, [[wl(yS), yS], [xE, yS], [xE, -9.8], [wl(-9.8), -9.8]], [PS, rising([0, -9.8], [0, -1], EAVE, k2), PW, PE, T])
    roofSolid(pale, [[wl(yS), yS], [-54.0, yS], [-54.0, yN], [wl(yN), yN]], [PW, rising([-54.0, 0], [-1, 0], EAVE, k2), PN, PS, T])
    roofSolid(pale, [[-35.9, yS], [xE, yS], [xE, yN], [-35.9, yN]], [PE, rising([-35.9, 0], [1, 0], EAVE, k2), PN, PS, T])
    for (const F of [N1, N5]) gableRoof(pale, F, 0, F.L, TOP2, 8)
    gableRoof(pale, E2, 0, E2.L, TOP2, 8)
    gableRoof(pale, S2, 0, S2.L, TOP2, 8)
    const kq = 1.2
    roofSolid(pale, fRect(N3, -0.3, N3.L + 0.3, -6, 0.3), [rising(fp(N3, -0.3, 0), N3.t, EAVE, kq), rising(fp(N3, N3.L + 0.3, 0), [-N3.t[0], -N3.t[1]], EAVE, kq), rising(fp(N3, 0, 0.3), [-N3.o[0], -N3.o[1]], EAVE, ROOF_K2), flat(23.6)])
    const peds2 = [N1, N5, E2, S2].map((F: Face) => pediment(cream, F, 0, F.L, TOP2))
    if (detail) for (const p of peds2) K.lump(cream, p.x[0], p.x[1], p.z + 0.3, 0.3, 0.12, 0.45)
  }
  mark('KG II roofs')

  for (const p of [white, cream, slate, pale, win, stone]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= FOOT
  return { white, cream, slate, pale, win, stone }
}

if (import.meta.main) {
  const WHITE = finish('render-white', 0xeceae4)
  const CREAM = finish('render-cream', 0xe4d9bb)
  const SLATE = finish('slate-grey', 0x6b7075)
  const PALE = finish('roof-grey', 0x9ea2a6)
  const STONE = finish('stone-dark', 0x6e6259)
  for (const detail of [false, true]) {
    const m = buildKollegien(detail)
    writeModel(`models/schwerin-kollegiengebaeude${detail ? '.detail' : ''}.glb`, 'schwerin-kollegiengebaeude', [
      { part: m.white, material: WHITE },
      { part: m.cream, material: CREAM },
      { part: m.slate, material: SLATE },
      { part: m.pale, material: PALE },
      { part: m.win, material: PALETTE.window },
      { part: m.stone, material: STONE },
    ])
  }
}
