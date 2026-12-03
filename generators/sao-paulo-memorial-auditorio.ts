/**
 * Auditório Simón Bolívar, Memorial da América Latina, São Paulo —
 * procedural, CC0-1.0, no textures. bun generators/sao-paulo-memorial-auditorio.ts
 * Writes models/sao-paulo-memorial-auditorio.glb (low) and .detail.glb
 * (detail: the end glazing in bays with a transom, the canopy wall's round
 * windows and triangular openings, the vault rims' and annex's copings,
 * finer curves).
 *
 * Oscar Niemeyer, 1989; rebuilt after the 2013 fire. Frame: x east-south-east
 * (placed at bearing 13, so x points 103°), y across; anchor -46.662064,
 * -23.526836, inside the OSM outline way/171487631.
 *
 * Massing (rework 3). The aerial p3 shows THREE long concrete vaults side by
 * side, not two: their crowns and the two deep valleys between them run the
 * whole length, and each vault's east end is a dark recessed arch. From the
 * ground only two arches show at once (p1, p2, p6), the third hidden behind.
 * The OSM outline, turned onto the Memorial's grid (bearing 96°, the line of
 * the pmsp-traced neighbours way/320839647 and way/320729084, so the vaults'
 * axis is 7° off this frame's x), is a symmetric trapezoid with square ends:
 * 93 m long (axis -47.5..45.5), 79.6 m across at the west end and 55.5 m at
 * the east. So the vaults taper: each keeps its parabolic section and shrinks
 * by 0.70 from west to east, which matches the crowns sinking eastward in p3
 * and p6. Section, ESTIMATED: each vault 32.1 m across at its springing,
 * 21 m high at the west end (14.6 m at the east), the valleys at 0.45 of the
 * height; heights from p3 (scaled against the 42 m Parlatino) and p6 (a
 * person at the rim's foot). OSM's 7.8 m is not the vaults' height.
 *
 * Forms from the photos:
 * - the vaults are bare grey concrete with a thick rim round each end; the
 *   ends are dark glass set back about 1.5 m, in tall bays with one transom
 *   (p1, p2, p6);
 * - the entrance canopy at the west end (p4, p5; the OSM block in front of
 *   the middle vault, 10 m by 25 m): a white shell springing from the ground
 *   on one side and arching over to a free edge, open beneath, over a curved
 *   white wall with round windows and a row of small triangular openings.
 *   Which side it springs from is ESTIMATED (south);
 * - the east annex (the rounded OSM block beyond the middle vault's east end):
 *   a white box about 10 m tall, seen in p3 standing before the east arches.
 *
 * Colours: grey concrete vaults, white canopy, wall and annex, dark glass in
 * the vaults' ends. Night: the ends glow, the vaults are floodlit.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Auditório Simón Bolívar 01.jpg — Dornicke, public domain
 *  p2 Auditório Simón Bolívar 02.jpg — Dornicke, public domain
 *  p3 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 *  p4 Auditório Simon Bolívar (Memorial da América Latina) (5613976861).jpg — paulisson miura, CC BY 2.0
 *  p5 Memorial da América Latina. (46709677245).jpg — Governo do Estado de São Paulo, CC BY 2.0
 *  p6 Visita técnica às obras de restauro do auditório do Memorial da América Latina (31086414980).jpg — Governo do Estado de São Paulo, CC BY 2.0
 * Look-only sources: none. Doubts: the vaults' heights and the taper are
 * estimated (the taper follows the OSM outline and p3); the canopy's springing
 * side; the annex's height and walls (no photo shows it close).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { barrel, finishModel, prism, type XY } from './sao-paulo-ipiranga-west-kit'

const ID = 'sao-paulo-memorial-auditorio'
// The vaults' own axes: a along the vaults (bearing 96°), v across, both in metres.
const TURN = (7 * Math.PI) / 180, CT = Math.cos(TURN), ST = Math.sin(TURN)
const R = (a: number, v: number): [number, number] => [a * CT - v * ST, a * ST + v * CT]
const A0 = -47.5, A1 = 45.5, KE = 55.5 / 79.6, V0 = 0.2
const S = 32.1, D = 23.8, H = 21 // springing span, spacing, west-end height
const k = (a: number) => 1 + ((a - A0) / (A1 - A0)) * (KE - 1)

function build(DET: boolean) {
  const shell = new Part(), white = new Part(), glass = new Part(), frame = new Part()
  const z = (u: number) => H * (1 - ((2 * u) / S) ** 2)

  // --- The three tapering vaults, each stopped in the valleys where it meets its neighbours.
  for (const [uc, u0, u1] of [[D, -D / 2, S / 2], [0, -D / 2, D / 2], [-D, -S / 2, D / 2]] as [number, number, number][]) {
    const map = (a: number, u: number, zz: number): V3 => {
      const kk = k(a), [x, y] = R(a, V0 + (uc + u) * kk)
      return [x, y, zz * kk]
    }
    barrel({
      shell, rim: shell, glass, frame: DET ? frame : null, map, u0, u1, z, ends: [() => A0, () => A1],
      n: DET ? 26 : 16, rows: DET ? 10 : 6, rimT: 0.9, set: 3.0, grid: 3.2,
    })
  }

  // --- The entrance canopy before the middle vault's west end (p4, p5), on the OSM block.
  const P = (a: number, v: number, zz: number): V3 => { const [x, y] = R(a, v); return [x, y, zz] }
  {
    const a0 = -57.6, a1 = -47.2, vs = -12.4, vn = 12.4, top = 7.5, T = 0.5
    const n = DET ? 20 : 10, sweep = Math.PI * 0.62
    const prof: [number, number][] = Array.from({ length: n + 1 }, (_, j) => {
      const t = Math.sin(sweep * (j / n)), c = 1 - Math.cos(sweep * (j / n))
      return [vs + ((vn - vs) * c) / (1 - Math.cos(sweep)), top * t]
    })
    const as = DET ? [a0, (a0 * 2 + a1) / 3, (a0 + a1 * 2) / 3, a1] : [a0, (a0 + a1) / 2, a1]
    const rows: V3[][] = as.map((a) => prof.map(([v, zz]) => P(a, v, Math.max(0, zz))))
    // The skin, both sides.
    const out = P((a0 + a1) / 2, vs, 40)
    const sub = (p: V3, q: V3): V3 => [p[0] - q[0], p[1] - q[1], p[2] - q[2]]
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n; j++) {
      const A = rows[i][j], B = rows[i + 1][j], C = rows[i + 1][j + 1], E = rows[i][j + 1]
      const u = sub(B, A), w = sub(E, A)
      let nn: V3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]
      const l = Math.hypot(...nn) || 1
      nn = [nn[0] / l, nn[1] / l, nn[2] / l]
      if (nn[0] * (out[0] - A[0]) + nn[1] * (out[1] - A[1]) + nn[2] * (out[2] - A[2]) < 0) nn = [-nn[0], -nn[1], -nn[2]]
      const m: V3 = [-nn[0], -nn[1], -nn[2]]
      white.tri(A, B, C, undefined, undefined, undefined, [nn, nn, nn]); white.tri(A, C, E, undefined, undefined, undefined, [nn, nn, nn])
      white.tri(A, C, B, undefined, undefined, undefined, [m, m, m]); white.tri(A, E, C, undefined, undefined, undefined, [m, m, m])
    }
    // The thick edges: the free edge's lip and the two ends.
    const q = (A: V3, B: V3, C: V3, E: V3, nn: V3) => { white.tri(A, B, C, undefined, undefined, undefined, [nn, nn, nn]); white.tri(A, C, E, undefined, undefined, undefined, [nn, nn, nn]) }
    const [lv, lz] = prof[n], nN: V3 = [-ST, CT, 0]
    q(P(a1, lv, lz), P(a0, lv, lz), P(a0, lv, lz - (DET ? 0.7 : 0.6)), P(a1, lv, lz - (DET ? 0.7 : 0.6)), nN)
    for (const [a, f] of [[a0, -1], [a1, 1]] as [number, number][]) {
      const nn: V3 = [f * CT, f * ST, 0]
      for (let j = 0; j < n; j++) {
        const [va, za] = prof[j], [vb, zb] = prof[j + 1]
        const s = f < 0 ? [P(a, vb, zb), P(a, va, za), P(a, va, Math.max(0, za - T)), P(a, vb, Math.max(0, zb - T))] : [P(a, va, za), P(a, vb, zb), P(a, vb, Math.max(0, zb - T)), P(a, va, Math.max(0, za - T))]
        q(s[0], s[1], s[2], s[3], nn)
      }
    }
    // The curved wall beneath, bulging west (p4), 4.4 m high.
    const nw = DET ? 16 : 8, wv0 = -10, wv1 = 9, wh = 4.4
    const wa = (v: number) => -49.0 - 2.6 * (1 - (((v - (wv0 + wv1) / 2) / ((wv1 - wv0) / 2)) ** 2))
    const wall: XY[] = []
    for (let j = 0; j <= nw; j++) { const v = wv0 + ((wv1 - wv0) * j) / nw; wall.push(R(wa(v), v)) }
    for (let j = nw; j >= 0; j--) { const v = wv0 + ((wv1 - wv0) * j) / nw; wall.push(R(wa(v) + 0.5, v)) }
    prism(white, wall, 0, wh)
    // Round windows (p4): dark discs on the wall's face; in detail a row of small triangles above them.
    const disc = (v: number, zc: number, r: number, m: number) => {
      const a = wa(v) - 0.04, nrm: V3 = [-CT, -ST, 0]
      for (let i = 0; i < m; i++) {
        const t0 = (2 * Math.PI * i) / m, t1 = (2 * Math.PI * (i + 1)) / m
        const c = P(a, v, zc), p0 = P(a, v + r * Math.cos(t0), zc + r * Math.sin(t0)), p1 = P(a, v + r * Math.cos(t1), zc + r * Math.sin(t1))
        glass.tri(c, p1, p0, undefined, undefined, undefined, [nrm, nrm, nrm])
      }
    }
    const holes = DET ? [-7.5, -5, -2.5, 2.5, 5, 7.5] : [-6, -2.5, 2.5, 6]
    for (const v of holes) disc(v, 2.2, DET ? 0.6 : 0.7, DET ? 12 : 8)
    if (DET) {
      const nrm: V3 = [-CT, -ST, 0]
      for (let i = 0; i < 13; i++) {
        const v = wv0 + 1.2 + ((wv1 - wv0 - 2.4) * i) / 12, a = wa(v) - 0.04, w = 0.35
        glass.tri(P(a, v - w, 3.9), P(a, v, 3.25), P(a, v + w, 3.9), undefined, undefined, undefined, [nrm, nrm, nrm])
      }
    }
  }

  // --- The east annex beyond the middle vault's end (OSM; p3): a rounded white box.
  {
    const m = DET ? 14 : 8, ac = 54.7, ar = 5.1, cv = -1.6, bv = 8.9
    // A stadium (straight east and west sides, round north and south ends) and its neck to the vault.
    const end = (cy: number, f0: number) => Array.from({ length: m + 1 }, (_, i) => {
      const f = f0 + (Math.PI * i) / m
      return R(ac + ar * Math.cos(f), cy + ar * Math.sin(f))
    })
    const ring: XY[] = [R(44.6, -2.7), R(ac - ar, -2.7), ...end(cv - (bv - ar), Math.PI), ...end(cv + (bv - ar), 0), R(ac - ar, 3.5), R(44.6, 3.5)]
    const hA = 8
    prism(white, ring, 0, hA)
    if (DET) {
      // A coping lip round its top.
      const lip: XY[] = ring.map(([x, y]) => {
        const [cx, cy] = R(ac, cv), dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1
        return [x + (dx / l) * 0.25, y + (dy / l) * 0.25] as XY
      })
      prism(white, lip, hA - 0.6, hA + 0.15)
    }
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.8 ? 0.15 : 0.55)
  return [
    { part: shell, material: { ...finish('niemeyer-concrete', 0xdcd9d1), floodlight: lit } },
    { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
    { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
    { part: frame, material: finish('glazing-frame', 0x8a9096) },
  ]
}

const extras = { bearing: 13, osm: 'way/171487631', footprint: [119, 80], height: H }
await finishModel(ID, 'Auditório Simón Bolívar', build(false), extras, 5000)
await finishModel(ID, 'Auditório Simón Bolívar', build(true), extras, 40000, true)
