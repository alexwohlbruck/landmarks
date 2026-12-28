/**
 * Main entrance (Haupteingang), Heide Park Resort, Soltau: the half-timbered
 * gate house over four brick arches with its three oriel spires, the
 * hexagonal corner tower with a slate spire, and the low ticket and shop
 * wings that join them.
 *
 * Frame: metres, x along the front from the tower (left) to the ticket wing
 * (right) as seen from the forecourt, y through the gate into the park, z up,
 * turned by the bearing (61.7). Heights `h` are above the forecourt, which
 * stands G above y=0; the walls run down to y=0. Turnstiles, lamp posts,
 * bins and planting are left out.
 *
 * Sources
 * - Plan: OpenStreetMap way/129229980 (gate house), way/546211434 (tower and
 *   left wings, with parts way/1566292113 and way/1566292136) and
 *   way/546211435 (right wing), ODbL. They share walls, and the aerials
 *   DOP20 of 2026-05-02 and 2024-09-06 (LGLN, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com) show one joined roof line.
 *   The Coffee Lounge behind (way/129229954) stands apart and is left out.
 * - Heights: DOM1 minus DGM1, LGLN 2017, CC BY 4.0, same address.
 * - Current colours and signs: "Heide Park Resort Eingangsgebäude 2023.jpg",
 *   Niklabs, CC BY-SA 4.0, 2023-05-26, Wikimedia Commons.
 * - Tower and left wings: "Heide-Park Eingang.jpg", Oxfordian Kissuth,
 *   CC BY-SA 3.0, 2016-02-29, Wikimedia Commons.
 * - Gate front and ticket wing: "Heide-Park entrance (Soltau - Germany).jpg"
 *   and "Eingang Heide-Park Resort 2012.JPG", YanCoasterman, CC BY-SA 3.0,
 *   2012, Wikimedia Commons.
 *
 * Measured: outlines; gate ridge 8.7 and eaves 5.8; tower eaves 6.9 and tip
 * 12.6; wing ridges 4.7 to 5.6; a spire on the park side and the small side
 * gables (nDOM and aerials).
 * Estimated from photos: arches, oriels, windows, timbering, spire tips
 * (the 1 m height model misses them).
 * Invented: the park side of every part is in no photo; it repeats the
 * front's arches, windows and timbering without the signs.
 *
 * Simplified: the "HEIDE PARK RESORT" sign is a plain burst with two yellow
 * bands here and lettered in the detail model; its green loops are left out. The
 * ticket wing's first roof is grey shingle in 2023, its far end orange tile in 2026.
 *
 * Doubt: the tower and left wings were last photographed in 2016. The 2026
 * aerial confirms their roofs, not their shutters and stalls.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

const M = {
  white: finish('plaster-white', 0xf0ebe0),
  timber: finish('timber-dark', 0x46362b),
  red: finish('tile-red', 0x9f5546), // roof tiles, brick arches, spires, sign boards
  slate: finish('slate-blue', 0x545d69),
  yellow: finish('plaster-ochre', 0xdcb45c),
  window: PALETTE.window,
  lantern: finish('neon-lantern', 0xf3ead2),
}
type K = keyof typeof M
const G = 0.6
type P2 = [number, number]
/** A plan frame: origin, `u` along, `v` outward. */
type F = { o: P2; u: P2; v: P2 }

const FONT: Record<string, number[][]> = { // strokes x0, y0, x1, y1 on a unit cell
  H: [[0, 0, 0.26, 1], [0.6, 0, 0.86, 1], [0.26, 0.39, 0.6, 0.61]],
  E: [[0, 0, 0.26, 1], [0.26, 0, 0.8, 0.21], [0.26, 0.4, 0.68, 0.6], [0.26, 0.79, 0.8, 1]],
  I: [[0.24, 0, 0.52, 1]],
  D: [[0, 0, 0.26, 1], [0.26, 0, 0.66, 0.21], [0.26, 0.79, 0.66, 1], [0.6, 0.14, 0.86, 0.86]],
  P: [[0, 0, 0.26, 1], [0.26, 0.79, 0.7, 1], [0.26, 0.36, 0.7, 0.56], [0.58, 0.44, 0.84, 0.92]],
  A: [[0, 0, 0.26, 0.86], [0.6, 0, 0.86, 0.86], [0.12, 0.79, 0.74, 1], [0.26, 0.3, 0.6, 0.5]],
  R: [[0, 0, 0.26, 1], [0.26, 0.79, 0.7, 1], [0.26, 0.42, 0.7, 0.6], [0.58, 0.5, 0.84, 0.92], [0.56, 0, 0.84, 0.42]],
  K: [[0, 0, 0.26, 1], [0.26, 0.38, 0.52, 0.62], [0.5, 0.56, 0.84, 1], [0.5, 0, 0.84, 0.44]],
}

function build(detail: boolean) {
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>
  const P = (f: F, s: number, d: number, h: number): V3 => [f.o[0] + f.u[0] * s + f.v[0] * d, f.o[1] + f.u[1] * s + f.v[1] * d, h <= -G ? 0 : h + G]
  const dir = (f: F, s: number, d: number, h: number): V3 => [f.u[0] * s + f.v[0] * d, f.u[1] * s + f.v[1] * d, h]
  const poly = (p: Part, pts: V3[], out: V3) => p.cap(pts, dot(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), out) >= 0)
  const neg = (a: P2): P2 => [-a[0], -a[1]]
  /** A block in a frame, faces: a/b ends along, f front, k back, t top, u under. */
  const box = (p: Part, f: F, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, faces = 'abfkt') => {
    const c = (s: number, d: number, h: number) => P(f, s, d, h)
    if (faces.includes('f')) poly(p, [c(s0, d1, h0), c(s1, d1, h0), c(s1, d1, h1), c(s0, d1, h1)], dir(f, 0, 1, 0))
    if (faces.includes('k')) poly(p, [c(s0, d0, h0), c(s1, d0, h0), c(s1, d0, h1), c(s0, d0, h1)], dir(f, 0, -1, 0))
    if (faces.includes('a')) poly(p, [c(s0, d0, h0), c(s0, d1, h0), c(s0, d1, h1), c(s0, d0, h1)], dir(f, -1, 0, 0))
    if (faces.includes('b')) poly(p, [c(s1, d0, h0), c(s1, d1, h0), c(s1, d1, h1), c(s1, d0, h1)], dir(f, 1, 0, 0))
    if (faces.includes('t')) poly(p, [c(s0, d0, h1), c(s1, d0, h1), c(s1, d1, h1), c(s0, d1, h1)], [0, 0, 1])
    if (faces.includes('u')) poly(p, [c(s0, d0, h0), c(s1, d0, h0), c(s1, d1, h0), c(s0, d1, h0)], [0, 0, -1])
  }
  const panel = (p: Part, f: F, s0: number, s1: number, h0: number, h1: number, d: number) => box(p, f, s0, s1, d, d, h0, h1, 'f')
  /** A timber: a flat strip in the low model, a proud beam in the detail. */
  const beam = (f: F, s0: number, s1: number, h0: number, h1: number, d = 0) => detail ? box(S.timber, f, s0, s1, d, d + 0.05, h0, h1, 'abftu') : panel(S.timber, f, s0, s1, h0, h1, d + 0.03)
  const pane = (f: F, s: number, h: number, hw: number, hh: number, d = 0, cols = 3, rows = 3) => {
    const e = detail ? 0.08 : 0.1
    if (detail) box(S.white, f, s - hw - e, s + hw + e, d, d + 0.06, h - hh - e, h + hh + e, 'abftu')
    else panel(S.white, f, s - hw - e, s + hw + e, h - hh - e, h + hh + e, d + 0.035)
    const o = d + (detail ? 0.075 : 0.055)
    panel(S.window, f, s - hw, s + hw, h - hh, h + hh, o)
    if (!detail) return
    for (let i = 1; i < cols; i++) { const x = s - hw + (2 * hw * i) / cols; panel(S.white, f, x - 0.018, x + 0.018, h - hh, h + hh, o + 0.015) }
    for (let i = 1; i < rows; i++) { const y = h - hh + (2 * hh * i) / rows; panel(S.white, f, s - hw, s + hw, y - 0.016, y + 0.016, o + 0.015) }
  }

  // ---------------------------------------------------------- gate house ----
  const front: F = { o: [0, -4.6], u: [1, 0], v: [0, -1] }, rear: F = { o: [0, 4.4], u: [-1, 0], v: [0, 1] }
  const HWG = 7.55, FL = 2.95, JET = 0.28, TOP = 5.75
  const arches: [number, number][] = [[-5.6, 1.62], [-1.9, 1.68], [1.9, 1.68], [5.6, 1.62]] // centre, half width of the brick ring
  const N = detail ? 14 : 8, SPR = 1.15, RISE = 1.42, RING = 0.33
  for (const f of [front, rear]) {
    const w = f === front ? 1 : 0
    // The plastered arcade: piers, then the wall over each arch.
    let s = -HWG
    for (const [c, r] of [...arches, [HWG + 9, 9] as [number, number]]) { panel(S.yellow, f, s, c - r, -G, FL, 0); s = c + r }
    for (const [c, r] of arches) {
      const arc = (i: number, q: number, d: number): V3 => { const t = Math.PI * (1 - i / N); return P(f, c + (r - q) * Math.cos(t), d, SPR + (RISE - q) * Math.sin(t)) }
      const up = (i: number, d: number): V3 => P(f, c + r * Math.cos(Math.PI * (1 - i / N)), d, FL)
      const o = detail ? 0.08 : 0.05
      for (let i = 0; i < N; i++) {
        const t = Math.PI * (1 - (i + 0.5) / N), inward = dir(f, -Math.cos(t), 0, -Math.sin(t))
        poly(S.yellow, [arc(i, 0, 0), arc(i + 1, 0, 0), up(i + 1, 0), up(i, 0)], dir(f, 0, 1, 0))
        poly(S.red, [arc(i, 0, o), arc(i + 1, 0, o), arc(i + 1, RING, o), arc(i, RING, o)], dir(f, 0, 1, 0))
        poly(S.red, [arc(i, RING, o), arc(i + 1, RING, o), arc(i + 1, RING, -0.7), arc(i, RING, -0.7)], inward)
        if (detail) { poly(S.red, [arc(i, 0, o), arc(i + 1, 0, o), arc(i + 1, 0, 0), arc(i, 0, 0)], dir(f, Math.cos(t), 0, Math.sin(t)))
          const m = (q: number, e: number) => { const a = Math.PI * (1 - (i + 0.5 + e) / N); return P(f, c + (r - q) * Math.cos(a), o + 0.02, SPR + (RISE - q) * Math.sin(a)) }
          poly(S.yellow, [m(0.02, -0.06), m(0.02, 0.06), m(RING - 0.02, 0.06), m(RING - 0.02, -0.06)], dir(f, 0, 1, 0)) } // mortar joints
      }
      for (const q of [-1, 1]) {
        const a = c + q * r, b = c + q * (r - RING)
        panel(S.red, f, Math.min(a, b), Math.max(a, b), 0.3, SPR, o)
        if (detail) poly(S.red, [P(f, a, 0, 0.3), P(f, a, o, 0.3), P(f, a, o, SPR), P(f, a, 0, SPR)], dir(f, q, 0, 0))
        poly(S.red, [P(f, b, o, -G), P(f, b, -0.7, -G), P(f, b, -0.7, SPR), P(f, b, o, SPR)], dir(f, -q, 0, 0))
        box(S.yellow, f, Math.min(a, b) - 0.04, Math.max(a, b) + 0.04, 0, o + 0.05, -G, 0.3, 'abft')
      }
      if (detail) for (const h of [0.55, 0.8, 1.05]) for (const q of [-1, 1]) { const a = c + q * r, b = c + q * (r - RING); panel(S.yellow, f, Math.min(a, b), Math.max(a, b), h - 0.012, h + 0.012, o + 0.02) }
    }
    // The back of the arcade wall, so the passage has an inside.
    const inside: F = { ...f, v: neg(f.v) }
    s = -HWG
    for (const [c, r] of [...arches, [HWG + 9, 9 + RING] as [number, number]]) { panel(S.yellow, inside, s, c - r + RING, -G, FL - 0.1, 0.7); s = c + r - RING }
    for (const [c, r] of arches) for (let i = 0; i < N; i++) {
      const [a, b] = [i, i + 1].map((k) => { const t = Math.PI * (1 - k / N); return [c + (r - RING) * Math.cos(t), SPR + (RISE - RING) * Math.sin(t)] })
      poly(S.yellow, [P(inside, a[0], 0.7, a[1]), P(inside, b[0], 0.7, b[1]), P(inside, b[0], 0.7, FL - 0.1), P(inside, a[0], 0.7, FL - 0.1)], dir(inside, 0, 1, 0))
    }

    // The timbered storey, jettied out over the arches.
    const g: F = { ...f, o: [f.o[0], f.o[1] + f.v[1] * JET] }
    panel(S.white, g, -HWG, HWG, FL, TOP, 0)
    box(S.timber, g, -HWG - 0.05, HWG + 0.05, -JET, 0.09, FL - 0.1, FL + 0.16, 'abftu')
    beam(g, -HWG, HWG, 3.72, 3.86); beam(g, -HWG, HWG, 5.42, 5.56)
    const wins = [-6.45, -2.25, 2.25, 6.45], posts = w ? [-7.47, -5.5, -3.65, -3.15, -1.35, -0.75, 0.75, 1.35, 3.15, 3.65, 5.5, 7.47] : [-7.47, -5.5, -3.9, -1.35, 1.35, 3.9, 5.5, 7.47]
    for (const p of posts) beam(g, p - 0.08, p + 0.08, FL + 0.16, TOP)
    for (const x of wins) pane(g, x, 4.68, 0.72, 0.6)
    if (detail) {
      for (const q of [-1, 1]) for (const [a, b] of [[7.35, 6.0]]) poly(S.timber, [P(g, q * a, 0.055, FL + 0.2), P(g, q * (a - 0.16), 0.055, FL + 0.2), P(g, q * (a - 0.02), 0.055, 3.75), P(g, q * a, 0.055, 3.75)], dir(g, 0, 1, 0))
      for (let x = -7.2; x <= 7.21; x += 0.9) box(S.timber, g, x - 0.07, x + 0.07, -JET, 0.2, FL - 0.28, FL - 0.1, 'abfu') // joist ends
    }
  }
  // Passage: soffit, floor-high side rooms behind the outer arches.
  poly(S.timber, [P(front, -HWG, 0, FL - 0.1), P(front, HWG, 0, FL - 0.1), P(front, HWG, -9, FL - 0.1), P(front, -HWG, -9, FL - 0.1)], [0, 0, -1])
  for (const q of [-1, 1]) {
    const x = q * 3.75
    // The passage walls and the end walls, seen from inside the outer bays too.
    for (const [at, k] of [[x, -q], [x + q * 0.1, q], [q * (HWG - 0.1), -q]]) poly(S.yellow, [[at, -3.9, 0], [at, 3.7, 0], [at, 3.7, FL + G], [at, -3.9, FL + G]], [k, 0, 0])
    for (const [f, d] of [[front, -2.4], [rear, -2.4]] as [F, number][]) {
      panel(S.yellow, f, Math.min(x, q * HWG), Math.max(x, q * HWG), -G, FL, d)
      panel(S.red, f, q * 5.6 - 0.8, q * 5.6 + 0.8, 0.9, 2.1, d + 0.03)
    }
    // End walls of the gate house.
    const e: F = { o: [q * HWG, -0.1], u: [0, 1], v: [q, 0] }
    panel(S.yellow, e, -4.5, 4.5, -G, FL, 0); panel(S.white, e, -4.78, 4.78, FL, TOP, 0)
    beam(e, -4.78, 4.78, FL - 0.1, FL + 0.16); beam(e, -4.78, 4.78, 3.72, 3.86)
    for (const p of [-4.7, -3.1, -1.4, 1.4, 3.1, 4.7]) beam(e, p - 0.08, p + 0.08, FL, TOP)
    pane(e, 2.25, 4.68, 0.7, 0.6) // clear of the wings' roofs
    if (detail) for (const p of [-3.9, 3.9]) poly(S.timber, [P(e, p - 0.7, 0.055, 3.86), P(e, p - 0.5, 0.055, 3.86), P(e, p + 0.7, 0.055, TOP), P(e, p + 0.5, 0.055, TOP)], dir(e, 0, 1, 0))
  }
  // Hipped roof.
  const XE = 8.85, Y0 = -5.85, Y1 = 5.6, RIDGE = 8.7, EAVE = 5.85, RX = 5.35, T = 0.16
  const z = (h: number) => h + G
  const C: P2[] = [[-XE, Y0], [XE, Y0], [XE, Y1], [-XE, Y1]], A: V3 = [-RX, -0.1, z(RIDGE)], B: V3 = [RX, -0.1, z(RIDGE)]
  const c3 = (i: number, h: number): V3 => [C[i][0], C[i][1], z(h)]
  poly(S.red, [c3(0, EAVE), c3(1, EAVE), B, A], [0, -1, 1]); poly(S.red, [c3(2, EAVE), c3(3, EAVE), A, B], [0, 1, 1])
  poly(S.red, [c3(1, EAVE), c3(2, EAVE), B], [1, 0, 1]); poly(S.red, [c3(3, EAVE), c3(0, EAVE), A], [-1, 0, 1])
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(S.timber, [c3(i, EAVE), c3(j, EAVE), c3(j, EAVE - T), c3(i, EAVE - T)], [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][i] as V3) }
  poly(S.timber, [0, 1, 2, 3].map((i) => c3(i, EAVE - T)), [0, 0, -1])
  /** A tile roll along a hip or ridge; its edges `drop` into the roof on both sides. */
  const roll = (a: V3, b: V3, r = 0.11, m: K = 'red', drop = r) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: P2 = [-(b[1] - a[1]) / l * r, (b[0] - a[0]) / l * r], up = (p: V3, q: number, h: number): V3 => [p[0] + n[0] * q, p[1] + n[1] * q, p[2] + h]
    for (const q of [-1, 1]) poly(S[m], [up(a, q, -drop), up(b, q, -drop), up(b, 0, r), up(a, 0, r)], [n[0] * q, n[1] * q, r])
  }
  if (detail) { roll(A, B); for (const [i, e] of [[0, A], [3, A], [1, B], [2, B]] as [number, V3][]) roll(c3(i, EAVE), e) }
  // Small gables on both ends.
  for (const q of [-1, 1]) {
    const e: F = { o: [0, -0.1], u: [0, 1], v: [q, 0] }, d = 8.35, w = 1.25, top = 7.95, lo = 6.35, back = 6.2
    const eave = lo - 0.09 + (0.2 * (top - lo)) / w; poly(S.white, [P(e, 0, d - 0.2, top - 0.09), P(e, -w + 0.2, d - 0.2, eave), P(e, -w + 0.2, d - 0.2, EAVE), P(e, w - 0.2, d - 0.2, EAVE), P(e, w - 0.2, d - 0.2, eave)], [q, 0, 0])
    pane(e, 0, 6.75, 0.3, 0.36, d - 0.2, 2, 2)
    for (const k of [-1, 1]) {
      poly(S.red, [P(e, k * w, d, lo), P(e, 0, d, top), P(e, 0, back, top), P(e, k * w, back + 1, lo)], [0, k, 1])
      poly(S.timber, [P(e, k * w, d, lo - 0.1), P(e, 0, d, top - 0.1), P(e, 0, d - 0.2, top - 0.1), P(e, k * w, d - 0.2, lo - 0.1)], [0, -k, -1])
      poly(S.timber, [P(e, k * w, d, lo), P(e, 0, d, top), P(e, 0, d, top - 0.2), P(e, k * w, d, lo - 0.18)], [q, 0, 0])
      poly(S.white, [P(e, k * (w - 0.2), d - 0.2, EAVE), P(e, k * (w - 0.2), d - 0.2, eave), P(e, k * (w - 0.2), 7, eave), P(e, k * (w - 0.2), 7, EAVE)], [0, k, 0])
    }
  }

  // --------------------------------------------------------------- spires ----
  const ngon = (x: number, y: number, r: number, h: number, n: number, turn: number): V3[] => Array.from({ length: n }, (_, i) => { const t = ((i + turn) / n) * 2 * Math.PI; return [x + r * Math.cos(t), y + r * Math.sin(t), z(h)] })
  const loft = (p: Part, rings: V3[][]) => { for (let j = 0; j + 1 < rings.length; j++) { const a = rings[j], b = rings[j + 1], n = a.length; for (let i = 0; i < n; i++) p.quad(a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]) } }
  const lathe = (p: Part, x: number, y: number, prof: P2[], n: number) => loft(p, prof.map(([r, h]) => ngon(x, y, Math.max(r, 0.004), h, n, 0)))
  /** An oriel with its funnel below and spire above. `n` sides, `turn` sets a corner or a face forward. */
  const oriel = (x: number, y: number, n: number, turn: number, r: number, foot: number, sill: number, head: number, tip: number, pw: number) => {
    const at = (rr: number, h: number) => ngon(x, y, rr, h, n, turn)
    loft(S.yellow, [at(0.07, foot + 0.12), at(r * 0.45, foot + 0.45), at(r + 0.03, sill)])
    loft(S.timber, [at(r + 0.03, sill), at(r + 0.03, sill + 0.09), at(r, sill + 0.09), at(r, head)])
    loft(S.timber, [at(r, head - 0.02), at(r * 1.42, head - 0.02), at(r * 1.42, head + 0.08)])
    const skin = [at(r * 1.42, head + 0.08), at(r * 0.98, head + 0.42), at(r * 0.68, head + 1.0), at(0.06, tip)]
    loft(S.red, skin)
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const a = skin[j][i], b = skin[j + 1][i], w = detail ? 0.045 : 0.07; roll(a, b, w, 'slate', 0.02 + (w * Math.tan(Math.PI / n) * (b[2] - a[2])) / Math.hypot(b[0] - a[0], b[1] - a[1])) } // metal hips
    lathe(S.yellow, x, y, detail ? [[0.0, tip - 0.08], [0.13, tip], [0.06, tip + 0.1], [0.12, tip + 0.2], [0.1, tip + 0.3], [0.02, tip + 0.42], [0, tip + 0.75]] : [[0.12, tip - 0.05], [0.12, tip + 0.25], [0, tip + 0.6]], detail ? 8 : 4)
    lathe(S.yellow, x, y, detail ? [[0, foot - 0.12], [0.11, foot - 0.04], [0.11, foot + 0.06], [0.05, foot + 0.14]] : [[0, foot - 0.12], [0.12, foot], [0.06, foot + 0.14]], detail ? 8 : 4)
    for (let i = 0; i < n; i++) {
      const t = ((i + turn + 0.5) / n) * 2 * Math.PI, v: P2 = [Math.cos(t), Math.sin(t)], ap = r * Math.cos(Math.PI / n)
      const f: F = { o: [x + v[0] * ap, y + v[1] * ap], u: [-v[1], v[0]], v }
      if (Math.abs(y) > 1 && v[1] * Math.sign(y) < 0.2) continue
      pane(f, 0, (sill + head) / 2 + 0.03, pw, (head - sill) / 2 - 0.2, 0, 1, 1)
      if (detail) for (let k = -3; k <= 3; k++) for (const q of [-1, 1]) { // leaded lattice
        const hh = (head - sill) / 2 - 0.2, hc = (sill + head) / 2 + 0.03, s = (k / 3) * pw * 1.0, e = Math.min(pw, Math.max(-pw, s + q * pw * 0.66)), l = Math.abs(e - s) / (pw * 0.66)
        if (l < 0.1) continue
        poly(S.timber, [P(f, s - 0.012, 0.088, hc - hh), P(f, s + 0.012, 0.088, hc - hh), P(f, e + 0.012, 0.088, hc - hh + 2 * hh * l), P(f, e - 0.012, 0.088, hc - hh + 2 * hh * l)], dir(f, 0, 1, 0))
      }
    }
  }
  for (const q of [-1, 1]) oriel(q * 4.6, -5.35, 4, 0, 0.92, 2.95, 4.0, 5.45, 9.05, 0.4)
  oriel(0, -5.3, 6, 0, 0.85, 4.3, 5.35, 6.75, 10.0, 0.3)
  oriel(0.3, 5.1, 6, 0, 0.85, 4.3, 5.35, 6.75, 10.0, 0.3)

  // ---------------------------------------------------------------- signs ----
  const sg: F = { o: [0, -5.05], u: [1, 0], v: [0, -1] }
  for (const [x, w] of [[-2.65, 1.0], [2.65, 1.0], [-6.45, 1.0], [6.45, 1.0]]) {
    box(S.red, sg, x - w, x + w, 0, 0.07, 3.05, 3.55, 'abftu')
    if (detail) { panel(S.yellow, sg, x - 0.74, x + 0.74, 3.27, 3.45, 0.085); panel(S.yellow, sg, x - 0.5, x + 0.5, 3.12, 3.17, 0.085); for (let i = -3; i <= 3; i++) panel(S.red, sg, x + i * 0.2 - 0.1 - 0.018, x + i * 0.2 - 0.1 + 0.018, 3.27, 3.45, 0.1) }
  }
  {
    const f: F = { o: [0, -6.35], u: [1, 0], v: [0, -1] }, at = (s: number, h: number, d: number) => P(f, s, d, h)
    // The blue burst, two leaning yellow bands and the small lower burst.
    const burst: P2[] = [[-1.95, 5.3], [-0.95, 5.05], [-0.15, 5.65], [0.5, 5.3], [1.7, 5.6], [1.65, 4.75], [2.05, 4.05], [1.3, 3.7], [0.5, 3.35], [-0.3, 3.55], [-1.55, 3.2], [-1.35, 4.0], [-2.1, 4.35]]
    const small: P2[] = [[-0.75, 3.72], [0.85, 3.95], [1.0, 3.6], [0.85, 3.45], [0.3, 3.4], [-0.1, 3.05], [-0.35, 3.35], [-0.85, 3.3]]
    const flat = (p: Part, pts: P2[], d: number, th: number) => {
      const c = pts.reduce((a, q) => [a[0] + q[0] / pts.length, a[1] + q[1] / pts.length] as P2, [0, 0] as P2)
      pts.forEach((q, i) => {
        const r = pts[(i + 1) % pts.length]
        poly(p, [at(c[0], c[1], d), at(q[0], q[1], d), at(r[0], r[1], d)], [0, -1, 0]); poly(p, [at(c[0], c[1], d - th), at(q[0], q[1], d - th), at(r[0], r[1], d - th)], [0, 1, 0])
        poly(p, [at(q[0], q[1], d), at(r[0], r[1], d), at(r[0], r[1], d - th), at(q[0], q[1], d - th)], dir(f, (q[0] + r[0]) / 2 - c[0], 0, (q[1] + r[1]) / 2 - c[1]))
      })
    }
    flat(S.slate, burst, 0, 0.12); flat(S.yellow, small, 0.1, 0.09)
    const lean = 0.13
    const band = (s0: number, s1: number, h0: number, h1: number, d: number, p: Part) => poly(p, [at(s0, h0 + lean * s0, d), at(s1, h0 + lean * s1, d), at(s1, h1 + lean * s1, d), at(s0, h1 + lean * s0, d)], [0, -1, 0])
    band(-1.4, 0.95, 4.42, 4.96, 0.06, S.yellow); band(-0.8, 1.45, 3.88, 4.42, 0.075, S.yellow)
    if (detail) {
      const word = (t: string, s: number, h: number, w: number, k: number, d: number) => [...t].forEach((c, i) => FONT[c].forEach(([a, b, x, y]) => band(s + i * w + a * w, s + i * w + x * w, h + b * k, h + y * k, d, S.red)))
      word('HEIDE', -1.32, 4.5, 0.45, 0.38, 0.09); word('PARK', -0.66, 3.96, 0.5, 0.38, 0.1)
      band(-0.6, 0.85, 3.52, 3.58, 0.12, S.red); band(-0.6, 0.85, 3.7, 3.74, 0.12, S.red)
    }
    // Its bracket back to the wall.
    for (const s of [-0.7, 0.7]) box(S.timber, f, s - 0.04, s + 0.04, -1.5, -0.12, 4.0, 4.08, 'abtu')
  }

  // ---------------------------------------------------------------- wings ----
  type Wing = { pts: P2[]; W: number; H: number; E: number; hip: number; roof: K; far?: K; over: number; cut?: [0 | 1, number] }
  /** A mitred gable roof along a ridge line, its far end hipped. `cut` ends its near end on the plane x or y = a value, along the gate house. Returns wall frames on both sides, `side` 1 to the right of the line, `s` where each wall starts. */
  const wing = ({ pts, W, H, E, hip, roof: near, far = near, over, cut }: Wing) => {
    const n = pts.length, d = pts.slice(1).map((p, i) => { const q = pts[i], l = Math.hypot(p[0] - q[0], p[1] - q[1]); return [(p[0] - q[0]) / l, (p[1] - q[1]) / l] as P2 })
    const off = (i: number, w: number): P2 => {
      const a = d[Math.max(0, i - 1)], b = d[Math.min(d.length - 1, i)], na: P2 = [a[1], -a[0]], nb: P2 = [b[1], -b[0]]
      const k = w / (1 + na[0] * nb[0] + na[1] * nb[1]); return [pts[i][0] + (na[0] + nb[0]) * k, pts[i][1] + (na[1] + nb[1]) * k]
    }
    const at = (p: P2, h: number): V3 => [p[0], p[1], h <= -G ? 0 : z(h)]
    /** How far along the first run the cut lies from a near corner, and that corner moved onto it. */
    const slip = (p: P2) => cut ? (cut[1] - p[cut[0]]) / d[0][cut[0]] : 0, on = (p: P2): P2 => [p[0] + d[0][0] * slip(p), p[1] + d[0][1] * slip(p)]
    const e = d[n - 2], ridge = pts.map((p, i) => i === n - 1 ? [p[0] - e[0] * hip, p[1] - e[1] * hip] as P2 : i ? p : on(p))
    const walls: Record<string, { f: F; l: number; s?: number }> = {}
    for (let i = 0; i < n - 1; i++) for (const q of [1, -1]) {
      const roof = i ? far : near, v: V3 = [d[i][1] * q, -d[i][0] * q, 0], a = i ? off(i, W * q) : on(off(i, W * q)), b = off(i + 1, W * q)
      poly(S[roof], [at(a, E), at(b, E), at(ridge[i + 1], H), at(ridge[i], H)], [v[0], v[1], 1])
      poly(S.timber, [at(a, E), at(b, E), at(b, E - T), at(a, E - T)], v)
      const wa = off(i, (W - over) * q), wb0 = off(i + 1, (W - over) * q), wb: P2 = i === n - 2 ? [wb0[0] - e[0] * over, wb0[1] - e[1] * over] : wb0
      poly(S.timber, [at(a, E - T), at(b, E - T), at(wb0, E - T), at(i ? wa : on(wa), E - T)], [0, 0, -1])
      walls[`${i}${q > 0 ? 'r' : 'l'}`] = { f: { o: wa, u: d[i], v: [v[0], v[1]] }, l: Math.hypot(wb[0] - wa[0], wb[1] - wa[1]), s: i ? 0 : slip(wa) }
      if (detail) roll(at(ridge[i], H), at(ridge[i + 1], H), 0.1, roof)
    }
    const a = off(n - 1, W), b = off(n - 1, -W), out: V3 = [e[0], e[1], 0]
    poly(S[far], [at(a, E), at(b, E), at(ridge[n - 1], H)], [e[0], e[1], 1]); poly(S.timber, [at(a, E), at(b, E), at(b, E - T), at(a, E - T)], out)
    const wa = off(n - 1, W - over), bk = (p: P2): P2 => [p[0] - e[0] * over, p[1] - e[1] * over]
    poly(S.timber, [at(a, E - T), at(b, E - T), at(bk(off(n - 1, -W + over)), E - T), at(bk(wa), E - T)], [0, 0, -1])
    walls.end = { f: { o: bk(wa), u: [-e[1], e[0]], v: e }, l: 2 * (W - over) }
    return walls
  }
  /** A low timbered wall: filling, stone plinth, posts and rails. */
  const wall = ({ f, l, s: s0 = 0 }: { f: F; l: number; s?: number }, top: number, fill: K, posts: number) => {
    panel(S[fill], f, s0, l, -G, top, 0); panel(S.red, f, s0, l, -G, 0.45, 0.02)
    const gap = (l - 0.16) / posts
    for (let s = l - 0.08; s > s0 + 0.3; s -= gap) beam(f, s - 0.08, s + 0.08, 0.45, top)
    beam(f, s0, s0 + 0.16, 0.45, top)
    beam(f, s0, l, 0.45, 0.57); beam(f, s0, l, top - 0.72, top - 0.6)
  }
  /** Small round-headed panels under the eaves. */
  const arcs = ({ f }: { f: F }, s0: number, s1: number, top: number, n: number) => {
    const w = (s1 - s0) / n, k = 6
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
      const c = s0 + w * (i + 0.5), r = w * 0.4, a = (Math.PI * j) / k, b = (Math.PI * (j + 1)) / k, R = r + 0.07
      poly(S.timber, [P(f, c + r * Math.cos(a), 0.05, top - 0.58 + r * Math.sin(a)), P(f, c + R * Math.cos(a), 0.05, top - 0.58 + R * Math.sin(a)), P(f, c + R * Math.cos(b), 0.05, top - 0.58 + R * Math.sin(b)), P(f, c + r * Math.cos(b), 0.05, top - 0.58 + r * Math.sin(b))], dir(f, 0, 1, 0))
    }
  }
  /** A stall: a wide opening with a sloping awning. */
  const stall = (f: F, s: number, hw: number, awn: K, board: K = 'window') => {
    panel(S.timber, f, s - hw - 0.1, s + hw + 0.1, 0.85, 2.15, 0.055); panel(S[board], f, s - hw, s + hw, 0.95, 2.05, 0.08)
    if (detail) { for (const q of [-0.33, 0.33]) panel(S.timber, f, s + q * hw - 0.03, s + q * hw + 0.03, 0.95, 2.05, 0.095); box(S.timber, f, s - hw - 0.15, s + hw + 0.15, 0, 0.28, 0.82, 0.9, 'abftu') }
    const a = [P(f, s - hw - 0.12, 0.03, 2.4), P(f, s + hw + 0.12, 0.03, 2.4), P(f, s + hw + 0.12, 0.75, 2.12), P(f, s - hw - 0.12, 0.75, 2.12)]
    poly(S[awn], a, dir(f, 0, 0.3, 1)); poly(S[awn], a.map((p): V3 => [p[0], p[1], p[2] - 0.02]), [0, 0, -1])
    poly(S[awn], [a[3], a[2], P(f, s + hw + 0.12, 0.75, 1.97), P(f, s - hw - 0.12, 0.75, 1.97)], dir(f, 0, 1, 0))
  }

  /** The ticket wing's own back wall beside the gate house (outline: OSM; its timbering is invented). */
  const back = (y: number, x0: number, side: { f: F; s?: number }, W: number, over: number, H: number, E: number, p: P2, q: P2) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), dx = (q[0] - p[0]) / l, dy = (q[1] - p[1]) / l
    const rx = p[0] + (dx * (y - p[1])) / dy, run = W / -dy, wx = side.f.o[0] + side.f.u[0] * side.s!, ex = rx + run, f: F = { o: [0, y], u: [1, 0], v: [0, 1] }
    const h0 = H - ((rx - x0) / run) * (H - E)
    panel(S.red, f, x0, wx, -G, E - T, 0)
    poly(S.red, [P(f, x0, 0, E - T), P(f, ex, 0, E - T), P(f, ex, 0, E), P(f, rx, 0, H), P(f, x0, 0, h0)], [0, 1, 0])
    beam(f, x0, wx, 0.45, 0.57); beam(f, x0, wx, E - T - 0.12, E - T); for (const s of [x0 + 0.08, (x0 + wx) / 2, wx - 0.08]) beam(f, s - 0.08, s + 0.08, 0.57, E - T - 0.12)
    poly(S.timber, [P(f, rx, 0.04, H), P(f, ex, 0.04, E), P(f, ex, 0.04, E - T), P(f, rx, 0.04, H - 0.2)], [0, 1, 0]); poly(S.timber, [P(f, rx, 0.04, H), P(f, ex, 0.04, E), P(f, ex, 0.04, E - T), P(f, rx, 0.04, H - 0.2)], [0, -1, 0])
  }

  const TC: P2 = [-17.25, -7.3]
  { // Shop wing between gate house and tower.
    const E = 3.15, top = E - T, w = wing({ pts: [[-7.4, -0.83], [-17.0, -5.63]], W: 3.2, H: 4.7, E, hip: 0, roof: 'red', over: 0.6, cut: [0, -7.5] })
    { const e = w.end, m = e.l / 2; poly(S.white, [P(e.f, 0, 0, -G), P(e.f, e.l, 0, -G), P(e.f, e.l, 0, top + 0.1), P(e.f, m, 0, 4.6), P(e.f, 0, 0, top + 0.1)], dir(e.f, 0, 1, 0)) } // its far end, beside the tower
    // Walking from the gate to the tower the forecourt lies on the left.
    wall(w['0l'], top, 'white', 7); wall(w['0r'], top, 'white', 7)
    const f = w['0l'].f
    for (const s of [2.55, 4.45, 6.35]) stall(f, s, 0.72, 'white')
    pane(f, 1.15, 1.5, 0.3, 0.55, 0, 2, 4)
    for (const s of [2.2, 4.9, 7.6]) pane(w['0r'].f, s, 1.5, 0.5, 0.55, 0.03)
    if (detail) { arcs(w['0l'], 0.3, 7.5, top, 9); arcs(w['0r'], w['0r'].s! + 0.3, 9.5, top, 12) }
  }
  { // Pavilion left of the tower, blue glazed tiles.
    const E = 2.95, top = E - T, w = wing({ pts: [[-18.6, -6.87], [-27.4, -11.49]], W: 2.85, H: 5.05, E, hip: 2.5, roof: 'slate', over: 0.5 })
    for (const k of ['0l', '0r', 'end']) wall(w[k], top, 'red', k === 'end' ? 3 : 4)
    { const [a, b] = [w['0l'].f.o, w['0r'].f.o], q = (p: P2, h: number): V3 => [p[0], p[1], h <= -G ? 0 : z(h)], m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], k = 0.5 / Math.hypot(b[0] - a[0], b[1] - a[1]), a1: P2 = [a[0] - (b[0] - a[0]) * k, a[1] - (b[1] - a[1]) * k], b1: P2 = [b[0] + (b[0] - a[0]) * k, b[1] + (b[1] - a[1]) * k], o: V3 = [-w.end.f.v[0], -w.end.f.v[1], 0]; poly(S.red, [q(a, -G), q(b, -G), q(b, top), q(a, top)], o); poly(S.red, [q(a1, top), q(b1, top), q(b1, E), q(m, 5.05), q(a1, E)], o) } // its near end, beside the tower
    stall(w['0l'].f, 5.0, 1.3, 'red', 'red'); stall(w.end.f, 2.3, 1.0, 'red', 'red')
    pane(w['0r'].f, 5, 1.55, 0.5, 0.5)
  }
  { // Ticket wing on the right, turning the corner.
    const E = 3.45, top = E - T, w = wing({ pts: [[8.0, 0.75], [13.05, -11.05], [20.4, -13.05]], W: 2.25, H: 5.6, E, hip: 1.9, roof: 'slate', far: 'red', over: 0.45, cut: [1, 0.84] })
    back(0.84, 7.5, w['0l'], 2.25, 0.45, 5.6, E, [8.0, 0.75], [13.05, -11.05])
    for (const [k, n] of [['0r', 6], ['0l', 6], ['1r', 4], ['1l', 4], ['end', 2]] as const) wall(w[k], top, k === 'end' ? 'white' : 'red', n)
    for (const s of [6.4, 9.6]) stall(w['0r'].f, s, 1.1, 'red')
    for (const s of [2.6, 5.4]) stall(w['1r'].f, s, 1.0, 'red')
    pane(w.end.f, 0.95, 1.6, 0.36, 0.5, 0, 2, 3); for (const s of [3, 6, 9]) pane(w['0l'].f, s, 1.6, 0.45, 0.5); for (const s of [2.5, 5]) pane(w['1l'].f, s, 1.6, 0.45, 0.5)
  }

  // ---------------------------------------------------------------- tower ----
  const hex = (r: number, h: number) => ngon(TC[0], TC[1], r, h, 6, 0.5).map((p): V3 => h <= -G ? [p[0], p[1], 0] : p)
  const R1 = 3.3, R2 = 3.62, F2 = 4.45, TE = 6.95
  loft(S.white, [hex(R1, -G), hex(R1, F2)]); loft(S.white, [hex(R2, F2), hex(R2, TE - 0.1)])
  loft(S.timber, [hex(R1, F2 - 0.12), hex(R2 + 0.08, F2 - 0.12), hex(R2 + 0.08, F2 + 0.08), hex(R2, F2 + 0.08)])
  loft(S.timber, [hex(R2, TE - T), hex(4.6, TE - T), hex(4.6, TE)])
  loft(S.slate, detail ? [hex(4.6, TE), hex(3.0, 7.92), hex(2.05, 8.72), hex(0.36, 11.9)] : [hex(4.6, TE), hex(2.05, 8.65), hex(0.36, 11.9)])
  if (detail) for (let i = 0; i < 6; i++) { const a = [hex(4.6, TE)[i], hex(3.0, 7.92)[i], hex(2.05, 8.72)[i], hex(0.36, 11.9)[i]]; for (let j = 0; j < 3; j++) roll(a[j], a[j + 1], 0.09, 'slate', 0.02 + (0.09 * Math.tan(Math.PI / 6) * (a[j + 1][2] - a[j][2])) / Math.hypot(a[j + 1][0] - a[j][0], a[j + 1][1] - a[j][1])) }
  loft(S.red, [hex(0.36, 11.86), hex(0.5, 11.86), hex(0.48, 11.98), hex(0.24, 12.4)])
  lathe(S.yellow, TC[0], TC[1], detail ? [[0.27, 12.4], [0.27, 12.47], [0.1, 12.5], [0.2, 12.66], [0.18, 12.82], [0.04, 13.0], [0, 13.05]] : [[0.27, 12.4], [0.22, 12.75], [0, 13.05]], detail ? 10 : 6)
  for (let i = 0; i < 6; i++) {
    const t = (i / 6) * 2 * Math.PI, v: P2 = [Math.cos(t), Math.sin(t)], fr = (r: number): F => ({ o: [TC[0] + v[0] * r * Math.cos(Math.PI / 6), TC[1] + v[1] * r * Math.cos(Math.PI / 6)], u: [-v[1], v[0]], v })
    const a = fr(R1), b = fr(R2), h1 = R1 / 2, h2 = R2 / 2
    // Ground and middle storey.
    panel(S.red, a, -h1, h1, -G, 0.42, 0.02); panel(S.red, a, -h1, h1, 3.55, 4.2, 0.02)
    for (const s of [-h1 + 0.09, h1 - 0.09]) beam(a, s - 0.09, s + 0.09, 0.42, F2)
    beam(a, -0.08, 0.08, 2.75, F2); beam(a, -h1, h1, 2.6, 2.8); beam(a, -h1, h1, 3.45, 3.57); beam(a, -h1, h1, 4.2, 4.34)
    if (i === 5) { stall(a, 0, 1.0, 'yellow', 'yellow'); if (detail) { // the painted sun
      for (let k = 0; k < 12; k++) { const g = (k / 12) * 2 * Math.PI, p = (r: number, e: number) => P(a, r * Math.cos(g + e), 0.1, 1.45 + r * Math.sin(g + e)); poly(S.red, [p(0.2, -0.2), p(0.2, 0.2), p(0.46, 0)], dir(a, 0, 1, 0)) }
      poly(S.red, Array.from({ length: 12 }, (_, k) => P(a, 0.17 * Math.cos((k / 12) * 2 * Math.PI), 0.11, 1.45 + 0.17 * Math.sin((k / 12) * 2 * Math.PI))), dir(a, 0, 1, 0)) } }
    else if (i !== 0 && i !== 3) { if (i === 4) { panel(S.slate, a, -0.85, 0.85, 2.15, 2.5, 0.05); panel(S.yellow, a, -0.8, 0.8, 0.7, 2.15, 0.03) } pane(a, 0, 1.45, 0.36, 0.62, 0.01, 2, 4) }
    // Carved fans at the post feet.
    if (detail) for (const s of [-h1 + 0.2, 0, h1 - 0.2]) poly(S.timber, [-1, -0.75, -0.3, 0.3, 0.75, 1].map((x, k): V3 => { const q = Math.min(h1, Math.max(-h1, s + x * 0.4)); return P(a, q, 0.035, 2.8 + [0, 0.2, 0.32, 0.32, 0.2, 0][k]) }), dir(a, 0, 1, 0))
    // Upper storey: two shuttered windows a side.
    for (const s of [-h2 + 0.09, 0, h2 - 0.09]) beam(b, s - 0.08, s + 0.08, F2, TE - 0.1)
    beam(b, -h2, h2, 5.02, 5.14); beam(b, -h2, h2, 6.62, 6.78)
    for (const s of [-0.88, 0.88]) {
      pane(b, s, 5.88, 0.36, 0.56, 0, 3, 4)
      for (const q of [-1, 1]) { panel(S.yellow, b, s + q * 0.6 - 0.14, s + q * 0.6 + 0.14, 5.25, 6.5, detail ? 0.07 : 0.04); if (detail) panel(S.slate, b, s + q * 0.6 - 0.17, s + q * 0.6 + 0.17, 5.21, 6.54, 0.045) }
    }
    if (detail) for (const s of [-h2 + 0.09, 0, h2 - 0.09]) { // eaves and jetty brackets
      poly(S.timber, [P(b, s - 0.06, 0.05, 6.1), P(b, s + 0.06, 0.05, 6.1), P(b, s + 0.06, 0.62, TE - T), P(b, s - 0.06, 0.62, TE - T)], dir(b, 0, 1, -1))
      for (const q of [-1, 1]) poly(S.timber, [P(b, s + q * 0.06, 0, 6.1), P(b, s + q * 0.06, 0, TE - T), P(b, s + q * 0.06, 0.62, TE - T)], dir(b, q, 0, 0))
      poly(S.timber, [P(b, s - 0.06, 0, 6.1), P(b, s + 0.06, 0, 6.1), P(b, s + 0.06, 0.05, 6.1), P(b, s - 0.06, 0.05, 6.1)], [0, 0, -1])
    }
    // Balconies on every other side.
    if (i % 2 === 0) {
      const w = h2 + 0.05, d = 1.0, lo = F2 + 0.1, hi = 5.45
      poly(S.timber, [P(b, -w, 0, lo), P(b, w, 0, lo), P(b, w, d, lo), P(b, -w, d, lo)], [0, 0, 1])
      poly(S.timber, [P(b, -w + 0.3, 0, lo - 0.65), P(b, w - 0.3, 0, lo - 0.65), P(b, w, d, lo - 0.08), P(b, -w, d, lo - 0.08)], dir(b, 0, 0.5, -1))
      for (const q of [-1, 1]) poly(S.timber, [P(b, q * (w - 0.3), 0, lo - 0.65), P(b, q * w, d, lo - 0.08), P(b, q * w, 0, lo)], dir(b, q, 0, 0))
      const rail = (p: Part, h0: number, h1: number, o: number) => { box(p, b, -w - o, w + o, d - 0.06, d + o, h0, h1, 'abfktu'); for (const q of [-1, 1]) box(p, b, Math.min(q * w, q * (w + o)) - 0.03, Math.max(q * w, q * (w + o)) + 0.03, 0, d, h0, h1, 'abtu') }
      rail(S.timber, lo - 0.08, lo + 0.1, 0.03); rail(S.timber, hi - 0.1, hi, 0.06)
      if (detail) { const n = 14; for (let k = 0; k < n; k++) { const s = -w + ((k + 0.5) * 2 * w) / n; box(S.timber, b, s - 0.09, s + 0.09, d - 0.02, d + 0.03, lo + 0.1, hi - 0.1, 'abfk') }
        for (const q of [-1, 1]) for (let k = 0; k < 4; k++) box(S.timber, b, q * w - 0.02, q * w + 0.02, (k + 0.14) * d / 4, (k + 0.86) * d / 4, lo + 0.1, hi - 0.1, 'abfk') }
      else { box(S.timber, b, -w, w, d - 0.03, d + 0.01, lo + 0.1, hi - 0.1, 'fk'); for (const q of [-1, 1]) box(S.timber, b, q * w - 0.02, q * w + 0.02, 0, d, lo + 0.1, hi - 0.1, 'ab') }
    }
  }
  if (detail) for (const x of [-3.75, 0, 3.75]) { // lanterns on the piers
    box(S.timber, front, x - 0.02, x + 0.02, 0.02, 0.34, 2.42, 2.46, 'abftu'); box(S.lantern, front, x - 0.1, x + 0.1, 0.24, 0.44, 2.0, 2.3, 'abfk')
    const f = front, tip = P(f, x, 0.34, 2.46), c = [P(f, x - 0.13, 0.21, 2.3), P(f, x + 0.13, 0.21, 2.3), P(f, x + 0.13, 0.47, 2.3), P(f, x - 0.13, 0.47, 2.3)]
    c.forEach((p, i) => { const q = c[(i + 1) % 4]; poly(S.timber, [p, q, tip], [(p[0] + q[0]) / 2 - tip[0], (p[1] + q[1]) / 2 - tip[1], 0.2]) })
  }
  return (Object.keys(M) as K[]).map((k) => ({ part: S[k], material: M[k] }))
}

if (import.meta.main)
  for (const [detail, file, tris, bytes] of [[false, 'heidepark-haupteingang', 6500, 250_000], [true, 'heidepark-haupteingang.detail', 40_000, 1_500_000]] as const) {
    const parts = build(detail)
    const n = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Haupteingang', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 61.7, elevation: 0, height: 13.05 + G,
    })
    console.log(file, n, 'triangles', glb.length, 'bytes', parts.map((p) => p.part.triangles).join(' '))
    if (n > tris || glb.length > bytes) throw new Error('over budget')
    await Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
  }
