/**
 * Bell tower of the Far Caves, Kyiv Pechersk Lavra (1752 to 1761): a square rusticated foot, an open bell stage with free
 * Corinthian columns, diagonal piers on the corners under gold spires, and a gold dome in three steps. Coarse and detail
 * model from one set of measures; helpers come from the two cathedrals of this batch.
 *
 * Frame: origin at the centre of the OSM outline, 30.5623890 E 50.4319464 N, bearing 347.3. In the code +y is the north
 * side (compass 347), +x the east side with the door. Heights in the code count from the foot of the rusticated wall,
 * 0.31 m over the paving; UP is added at the end.
 *
 * UP 2.0: under the footprint the map's ground (Mapterhorn) climbs by 1.8 m, from the north-east corner to the west side.
 * The paving line of the model lies at 1.7 m, just over the highest ground, so nothing is buried. Below it stands a plain
 * granite block (the real north side stands on a stepped block too); it shows by 1.2 to 1.5 m at the east door, 0.8 to 1.9 m
 * along the north side, 0.1 to 1.2 m along the south side and 0.1 to 0.8 m in the west.
 *
 * Published: 41 m (Ukrainian Wikipedia), taken from the paving to the tip of the cross.
 * Measured: one symmetric tower (cornice corners, spires, ball, tip) fitted to five photos with free cameras, 3.6 px
 * left over on 1280 px wide photos; scaled to the 41 m it is 12.7 m wide, OSM has 13.15 by 12.9. Openings and ornaments
 * from rays through the same cameras, dome profile from the near-level view of 2021.
 * Estimated: depth of walls and reliefs, the bells and their frame, the chamber. The stucco scrolls are rows of leaves.
 * Not seen: the lower half of the west side, hidden in every photo found; its upper half shows a closed oculus with a
 * painting and the stucco of the door side, so it is given the same blind arch as the east door.
 * Left out: mobile phone aerials, floodlights and loudspeakers in the bell arches, the graveyard wall, steps and railing.
 * Colour: repainted; photos of 2018 to 2024 show white on an almost white ground with turquoise ledges, not the strong
 * light blue of 2005. Photos of 2020 to 2024 show the tower whole and without scaffolding outside.
 * Night: not floodlit (dusk photo of 2016), so nothing glows.
 *
 * Photos (Wikimedia Commons): see the references of the placement.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { block, domeCross, lathe, mould, ngon, on, plane, plate, raise, save, type Plane } from './kyiv-saint-sophia-cathedral'
import { arc, archRing, band, courses, girdle, shift, sheet, stud, type Light, type P2 } from './kyiv-st-volodymyrs-cathedral'

const UP = 2.0, FOOT = -0.31, Q = Math.SQRT1_2
const WHITE = finish('plaster-white', 0xf3f2ee), PALE = finish('plaster-pale-blue', 0xe3eaee), TEAL = finish('ledge-turquoise', 0x80c3c8, 0.7)
const LEAF = finish('gold-leaf', 0xe6b64c, 0.26, 1), GRANITE = finish('plinth-granite', 0x8d8a85), DARK = finish('iron-dark', 0x3a3a3b)
const ICON = finish('icon-ground', 0x8a6a44), ROBE = finish('icon-robe', 0x7a3530), BLUE = finish('icon-robe-blue', 0x3d5a70), SHADE = finish('chamber-brick', 0x6b645c), GLASS = { name: 'glass', color: 0x3f474d, roughness: 0.3 }

/** Measures of one level: wall, strip, inner and outer edge of the strip, corner pier (distance on the diagonal, half width). */
type Lev = { w: number; s: number; a: number; b: number; D: number; W: number }
const LOW: Lev = { w: 5.3, s: 5.88, a: 1.37, b: 3.01, D: 7.49, W: 1.0 }, PED: Lev = { w: 5.2, s: 5.86, a: 1.68, b: 2.69, D: 7.5, W: 0.97 }, ENT: Lev = { w: 5.0, s: 5.89, a: 1.75, b: 2.7, D: 7.49, W: 1.04 }
const turnBy = ([x, y]: P2, k: number): P2 => (k === 0 ? [x, y] : turnBy([-y, x], k - 1))
/** From the middle bay of one side round the corner to the middle bay of the next. */
const corner = (l: Lev): P2[] => {
  const xi = (l.D - l.W) * Q - ((l.D + l.W) * Q - l.w), h: P2[] = [[l.a, -l.w], [l.a, -l.s], [l.b, -l.s], [l.b, -l.w], [xi, -l.w], [(l.D - l.W) * Q, -(l.D + l.W) * Q]]
  return [...h, ...h.map(([x, y]) => [-y, -x] as P2).reverse()]
}
const ring = (l: Lev): P2[] => [0, 1, 2, 3].flatMap((k) => corner(l).map((p) => turnBy(p, k)))
/** The ring moved outward with mitred corners. */
const out = (r: P2[], o: number, z: number): V3[] => r.map((p, i) => {
  const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], n = (u: P2, v: P2) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [(v[1] - u[1]) / l, -(v[0] - u[0]) / l] }, m = n(a, p), k = n(p, b), d = 1 + m[0] * k[0] + m[1] * k[1]
  return [p[0] + ((m[0] + k[0]) * o) / d, p[1] + ((m[1] + k[1]) * o) / d, z]
})
/** A level face from the ring to the axis. */
const disk = (p: Part, r: V3[], up: boolean) => r.forEach((a, i) => { const b = r[(i + 1) % r.length], c: V3 = [0, 0, a[2]]; up ? p.tri(a, b, c) : p.tri(b, a, c) })

function tower(fine: boolean) {
  const W = new Part(), P = new Part(), T = new Part(), AU = new Part(), GL = new Part(), IC = new Part()
  const GR = new Part(), DK = fine ? new Part() : GL, RO = fine ? new Part() : IC, BL = fine ? new Part() : IC, SH = fine ? new Part() : W
  const sides = [0, 1, 2, 3].map((k) => { const [x, y] = turnBy([0, -1], k); return { o: [0, 0, 0], n: [x, y, 0], u: [-y, x, 0] } as Plane }) // south, east, north, west
  const piers = [0, 1, 2, 3].map((k) => { const [x, y] = turnBy([Q, -Q], k); return { o: [0, 0, 0], n: [x, y, 0], u: [-y, x, 0] } as Plane })
  const at = (F: Plane, d: number) => shift(F, 0, d)

  // ----- stucco: a pale field with a white rim and leaves up its middle, on both sides and across
  const leaves = (F: Plane, u0: number, u1: number, z0: number, z1: number) => {
    const w = u1 - u0, h = z1 - z0, nc = Math.max(1, Math.round(w / 0.4)), nr = Math.max(1, Math.round(h / 0.44)), a = w / nc, b = h / nr
    for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
      const u = u0 + a * (i + 0.5), z = z0 + b * (j + 0.5), m = (nc > 1 ? i * 2 < nc : j % 2) ? 1 : -1
      stud(W, F, u + m * a * 0.16, z + b * 0.12, a * 0.3, b * 0.15, 0.06, 0.09, 0.7 * m); stud(W, F, u - m * a * 0.24, z - b * 0.1, a * 0.2, b * 0.13, 0.06, 0.07, -0.9 * m); stud(W, F, u + m * a * 0.14, z - b * 0.33, a * 0.24, b * 0.1, 0.06, 0.07, -0.3 * m)
    }
  }
  const field = (F: Plane, u0: number, u1: number, z0: number, z1: number) => {
    if (!fine) return // almost white on white
    plate(P, F, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], 0, 0.06); leaves(F, u0 + 0.05, u1 - 0.05, z0 + 0.05, z1 - 0.05)
  }
  let robes = 0
  const disc = (c: P2, r: number, n: number): P2[] => arc(c[0], c[1], r, n, 0, 2 * Math.PI).slice(0, -1)
  const hoop = (p: Part, F: Plane, c: P2, r0: number, r1: number, d0: number, d1: number, n: number) => { archRing(p, F, c[0], c[1], r0, r1, c[1], d0, d1, n); band(p, F, arc(c[0], c[1], r1, n, 2 * Math.PI, Math.PI), arc(c[0], c[1], r0, n, 2 * Math.PI, Math.PI), d0, d1) }
  /** A painted saint: ground, robe and face, or only the ground in the coarse model. */
  const saint = (F: Plane, poly: P2[], c: P2, r: number, d: number) => { plate(IC, F, poly, 0, d); if (fine) {
    const p = (q: P2[]) => q.map(([x, y]) => [c[0] + x * r, c[1] + y * r] as P2), R = robes++ % 2 ? RO : BL
    plate(R, F, p([[-0.42, -0.8], [0.42, -0.8], [0.46, -0.1], [0.24, 0.24], [-0.24, 0.24], [-0.46, -0.1]]), d, d + 0.06); plate(AU, F, p(arc(0, 0.46, 0.25, 6, 0, 2 * Math.PI).slice(0, -1)), d, d + 0.06)
  } }

  // ===== foot: granite block, base moulding, rusticated wall
  const low = ring(LOW)
  mould(GR, out(low, 0.28, 0).map((v) => [v[0], v[1]] as P2), [[0, -UP], [0, FOOT]])
  mould(W, low, fine ? [[0.28, FOOT], [0.28, FOOT + 0.12], [0.16, FOOT + 0.22], [0.1, 0.02], [0, 0.05]] : [[0.28, FOOT], [0, 0.05]])
  const C1: P2[] = fine ? [[0, 7.45], [0.07, 7.5], [0.07, 8.02], [0.15, 8.1], [0.15, 8.3], [0.25, 8.52], [0.25, 8.72]] : [[0, 7.7], [0.25, 8.6], [0.25, 8.72]]
  for (let k = 0; k < 4; k++) {
    const F = at(sides[k], LOW.w), a = LOW.a + 0.14, // runs on behind the strips, whose grooves would open a slit
       door = k % 2 === 1, open = k === 1
    girdle(W, corner(LOW).map((p) => turnBy(p, k)), fine ? courses(0.05, 7.45, true, 0.465) : [[0, 0.05], [0, 7.7]])
    const top: P2[] = [[-a, fine ? 7.45 : 7.7], [a, fine ? 7.45 : 7.7]], ho: P2 = [0, 6.05]
    if (door) {
      const L: Light = { u: 0, w: 2.04, sill: FOOT + 0.06, top: 4.1, fill: open ? GL : W, depth: 0.5 }
      if (fine) { sheet(W, F, top, FOOT + 0.06, [L], { seg: 10 }); archRing(W, F, 0, 3.08, 1.02, 1.34, FOOT + 0.06, 0, 0.16, 10); archRing(T, F, 0, 3.08, 1.34, 1.42, 3.5, 0, 0.3, 8); for (const m of [-1, 1]) block(W, F, m * 1.18 - 0.19, m * 1.18 + 0.19, 2.98, 3.22, 0, 0.24) }
      else { sheet(W, F, top, FOOT, []); sheet(open ? GL : W, at(F, 0.08), arc(0, 3.08, 1.02, 4), FOOT, [], { rim: 0.08 }) }
      if (fine && open) { // the glazed door: leaves, bars, rays of the fanlight
        const E = at(F, -0.5); block(DK, E, -1.02, 1.02, 2.98, 3.12, 0, 0.1); block(DK, E, -0.05, 0.05, FOOT, 2.98, 0, 0.09); for (const u of [-0.98, 0.98]) block(DK, E, u - 0.05, u + 0.05, FOOT, 3, 0, 0.08)
        for (const z of [1, 2]) block(DK, E, -1.02, 1.02, z, z + 0.06, 0, 0.07); block(DK, E, -1.02, 1.02, FOOT + 0.06, 0.55, 0, 0.08)
        for (const t of [0.52, 1.05, Math.PI / 2, 2.09, 2.62]) { const c = Math.cos(t), s = Math.sin(t), e = 0.025; plate(DK, E, [[0.1 * c + e * s, 3.1 + 0.1 * s - e * c], [c + e * s, 3.1 + 0.95 * s - e * c], [c - e * s, 3.1 + 0.95 * s + e * c], [0.1 * c - e * s, 3.1 + 0.1 * s + e * c]], 0, 0.06) }
      }
      // the long painting with its stucco frame, clouds and angels beside it
      if (fine) { plate(W, F, [[-0.78, 4.72], [0.78, 4.72], [0.78, 5.24], [-0.78, 5.24]], 0, 0.1); plate(IC, F, [[-0.66, 4.8], [0.66, 4.8], [0.66, 5.16], [-0.66, 5.16]], 0.1, 0.16); for (const u of [-0.35, 0, 0.35]) stud(RO, F, u, 4.97, 0.1, 0.16, 0.16, 0.05) }
      else IC.quad(on(F, -0.66, 4.78, 0.1), on(F, 0.66, 4.78, 0.1), on(F, 0.66, 5.18, 0.1), on(F, -0.66, 5.18, 0.1))
    } else {
      const win: Light = { u: 0, w: 0.8, sill: 1.5, top: 3.12, flat: true, fill: GL, depth: 0.28, bars: fine ? DK : undefined, fr: fine ? [0.2, 0.12] : undefined }
      if (fine) {
        girdle(W, [on(F, -a, 0), on(F, a, 0)].map((v) => [v[0], v[1]] as P2), courses(0.05, 1.25, true, 0.465)); sheet(W, F, top, 1.25, [win]); block(W, F, -0.72, 0.72, 1.14, 1.3, 0, 0.2); block(W, F, -0.72, 0.72, 3.34, 3.5, 0, 0.22)
        for (const m of [-1, 1]) for (let i = 0; i < 3; i++) block(W, F, m * 1.0 - 0.3, m * 1.0 + 0.3, 1.5 + i * 0.57, 1.5 + i * 0.57 + 0.45, 0, 0.05)
        sheet(W, at(F, 0.14), arc(0, 4.42, 0.48, 8), 3.66, [], { rim: 0.14, foot: true }); saint(at(F, 0.14), disc([0, 4.28], 0.24, 10), [0, 4.28], 0.24, 0.05)
      } else { sheet(W, F, top, 0.05, []); GL.quad(on(F, -0.4, 1.5, 0.07), on(F, 0.4, 1.5, 0.07), on(F, 0.4, 3.12, 0.07), on(F, -0.4, 3.12, 0.07)) }
    }
    // the oculus in its wreath; on the west side a painting closes it
    if (fine) {
      hoop(W, F, ho, 0.58, 0.84, 0, 0.3, 14); if (k === 3) saint(F, disc(ho, 0.57, 14), ho, 0.5, 0.07); else plate(GL, F, disc(ho, 0.57, 14), 0, 0.07)
      for (let i = 0; i < 14; i++) { const t = (i * 2 * Math.PI) / 14; stud(W, F, 1.06 * Math.cos(t), ho[1] + 1.06 * Math.sin(t), 0.13, 0.2, 0, 0.15, t) }
      for (const m of [-1, 1]) { for (let i = 0; i < 5; i++) stud(W, F, m * 1.2, 7.2 - i * 0.62 - (i > 1 ? 0.25 : 0), 0.13, 0.24, 0, 0.13, 0.3 * m); if (door) for (const [u, z, r] of [[1.08, 4.35, 0.2], [0.98, 4.72, 0.16], [1.12, 5.02, 0.18]]) stud(W, F, m * u, z, r, r, 0, 0.18) }
      for (const m of [-1, 1]) for (const [z0, z1] of [[6.72, 7.4], [4.55, 5.4]]) leaves(at(F, -0.05), m * 1.1 - 0.24, m * 1.1 + 0.24, z0, z1)
      stud(W, F, 0, 7.18, 0.34, 0.22, 0, 0.2)
    } else { const d = disc(ho, 0.62, 8); plate(k === 3 ? IC : GL, F, d, 0, 0.1) }
  }
  mould(W, low, C1); mould(T, low, [[0.25, 8.72], [0.25, 8.78], [-0.34, 8.98]])
  if (fine) { // the pale frieze with its hanging tassels
    const fr = (F: Plane, u0: number, u1: number) => { const n = Math.max(2, Math.round((u1 - u0) / 0.24)), s = (u1 - u0) / n; plate(P, F, [[u0 + 0.03, 7.56], [u1 - 0.03, 7.56], [u1 - 0.03, 7.97], [u0 + 0.03, 7.97]], 0, 0.06); for (let i = 0; i < n; i++) { const u = u0 + s * (i + 0.5); W.tri(on(F, u - s * 0.38, 7.97, 0.06), on(F, u, 7.6, 0.07), on(F, u + s * 0.38, 7.97, 0.13)) } }
    for (const F of sides) { fr(at(F, LOW.w + 0.07), -1.28, 1.28); for (const m of [-1, 1]) fr(at(F, LOW.s + 0.07), m * 2.19 - 0.86, m * 2.19 + 0.86) }
    for (const F of piers) fr(at(F, LOW.D + 0.07), -1.05, 1.05)
  }

  const inner = (z: number) => sides.flatMap((_, k) => ([[3.9, -4.45], [4.45, -3.9]] as P2[]).map((p) => [...turnBy(p, k), z] as V3)) // floor and ceiling of the bell chamber

  // ===== pedestals with their fields and paintings
  const ped = ring(PED)
  mould(W, ped, fine ? [[0.1, 8.75], [0.1, 9.02], [0, 9.1], [0, 10.52], [0.1, 10.62], [0.1, 10.72], [0.23, 10.88], [0.23, 11.0]] : [[0, 8.75], [0, 10.6], [0.23, 10.9], [0.23, 11.0]])
  mould(T, ped, [[0.23, 11.0], [0.23, 11.06], [-0.3, 11.18]]); disk(fine ? T : W, out(ped, -0.3, 11.18), true); if (fine) disk(SH, inner(11.26), true)
  sides.forEach((F, k) => {
    for (const m of [-1, 1]) { field(at(F, PED.s), m * 2.185 - 0.33, m * 2.185 + 0.33, 9.25, 10.4); if (fine) field(at(F, PED.w), m * 3.18 - 0.3, m * 3.18 + 0.3, 9.25, 10.4); field(at(F, PED.w), m * 1.06 - 0.45, m * 1.06 + 0.45, 9.25, 10.4) }
    const G = at(F, PED.w), c: P2 = [0, 9.82]; if (fine) { hoop(W, G, c, 0.42, 0.56, 0, 0.17, 12); saint(G, disc(c, 0.42, 12), c, 0.4, 0.08) } else plate(IC, G, disc(c, 0.46, 6), 0, 0.12); void k
  })
  for (const F of piers) field(at(F, PED.D), -0.75, 0.75, 9.25, 10.4)
  if (fine) for (const F of piers) for (const m of [-1, 1]) { const S: Plane = { o: on(F, m * PED.W, 0, PED.D), n: [F.u[0] * m, F.u[1] * m, 0], u: [-F.u[1] * m, F.u[0] * m, 0] }; field(S, m > 0 ? 0.12 : -0.8, m > 0 ? 0.8 : -0.12, 9.25, 10.4) }

  // ===== bell stage: walls with cut corners, arches, free columns
  const Yw = 4.85, t = 0.75, xc = 6.35 / Q - Yw, xi = xc - t * 0.42, H = 17.55
  sides.forEach((F0, k) => {
    const F = at(F0, Yw), L: Light = { u: 0, w: 2.94, sill: 11.18, top: 15.75, depth: t }, I: Plane = { o: on(F, 0, 0, -t), u: [-F.u[0], -F.u[1], 0], n: [-F.n[0], -F.n[1], 0] }
    if (fine) { sheet(W, F, [[-xc, H], [xc, H]], 11.1, [{ ...L, sill: 11.1 }], { seg: 12 }); sheet(SH, I, [[-xi, H], [xi, H]], 11.1, [{ ...L, sill: 11.1, depth: 0 }], { seg: 12 }) }
    else { sheet(W, F, [[-xc, H], [xc, H]], 11.1, []); sheet(GL, at(F, 0.07), arc(0, 14.28, 1.47, 5), 11.18, []) }
    archRing(W, F, 0, 14.28, 1.47, fine ? 1.95 : 1.9, fine ? 14.28 : 11.18, 0, 0.2, fine ? 12 : 4)
    if (fine) {
      archRing(W, F, 0, 14.28, 1.78, 2.0, 14.28, 0.2, 0.28, 12)
      for (const m of [-1, 1]) { block(W, F, m * 1.69 - 0.3, m * 1.69 + 0.3, 14.06, 14.3, 0, 0.34); block(W, F, m * 1.69 - 0.22, m * 1.69 + 0.22, 11.08, 14.06, 0, 0.16); leaves(at(F, 0.1), m * 1.69 - 0.16, m * 1.69 + 0.16, 11.5, 13.9)
        block(W, F, m * 2.22 - 0.3, m * 2.22 + 0.3, 11.08, H, 0, 0.18); field(F, m * 3.25 - 0.42, m * 3.25 + 0.42, 11.75, 16.75); stud(W, F, m * 3.25, 16.95, 0.4, 0.24, 0, 0.16); block(W, F, m * 3.25 - 0.55, m * 3.25 + 0.55, 11.08, 11.5, 0, 0.1) 
        plate(W, F, [[m * 1.55 - 0.24, 16.3], [m * 1.55 + 0.24, 16.3], [m * 1.55 + 0.24, 17.4], [m * 1.55 - 0.24, 17.4]], 0, 0.08); saint(at(F, 0.08), [[m * 1.55 - 0.17, 16.38], [m * 1.55 + 0.17, 16.38], [m * 1.55 + 0.17, 17.32], [m * 1.55 - 0.17, 17.32]], [m * 1.55, 16.9], 0.3, 0.06) }
      hoop(W, F, [0, 17.02], 0.4, 0.56, 0, 0.28, 12); saint(F, disc([0, 17.02], 0.4, 12), [0, 17.02], 0.38, 0.15); for (const m of [-1, 1]) for (const [u, z] of [[0.78, 17.2], [0.84, 16.75], [0.6, 16.5]]) stud(W, F, m * u, z, 0.2, 0.13, 0, 0.16, m * 0.6)
      for (const z of [11.75, 12.25]) { block(DK, at(F, -0.35), -1.47, 1.47, z, z + 0.06, -0.03, 0.03); DK.quad(on(F, 1.47, z, -0.38), on(F, -1.47, z, -0.38), on(F, -1.47, z + 0.06, -0.38), on(F, 1.47, z + 0.06, -0.38)) }
    } else { for (const m of [-1, 1]) field(F, m * 3.25 - 0.42, m * 3.25 + 0.42, 11.75, 16.75); plate(IC, F, disc([0, 17.02], 0.42, 6), 0, 0.12) }
  })
  for (const F of piers) { // the cut corner and the pilaster on it
    const h = (xc - Yw) * Q, G = at(F, 6.35), w = Math.abs(h); W.quad(on(G, -w, 11.1), on(G, w, 11.1), on(G, w, H), on(G, -w, H)); if (fine) { const wi = Math.abs((xi - (Yw - t)) * Q), J = at(F, (xi + Yw - t) * Q); SH.quad(on(J, wi, 11.1), on(J, -wi, 11.1), on(J, -wi, H), on(J, wi, H)) }
  }
  const column = (c: V3, n: V3) => {
    const at2: P2 = [c[0], c[1]], r = 0.3, cap = fine ? 0.24 : 0
    lathe(W, at2, fine ? [[0.42, 11.16], [0.42, 11.3], [0.34, 11.42], [0.37, 11.5], [r, 11.58], [r, 13.4], [0.255, 16.5], [0.3, 16.55], [0.25, 16.62], [0.27, 16.95], [0.42, 17.36]] : [[0.38, 11.16], [0.27, 16.6], [0.42, 17.5]], fine ? 10 : 5, true)
    if (!cap) return
    const u: V3 = [-n[1], n[0], 0], F: Plane = { o: [c[0], c[1], 0], u, n }; block(W, F, -0.42, 0.42, 17.36, H, -0.42, 0.42); W.quad(on(F, 0.42, 17.36, -0.42), on(F, -0.42, 17.36, -0.42), on(F, -0.42, H, -0.42), on(F, 0.42, H, -0.42))
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, m: V3 = [n[0] * Math.cos(a) + u[0] * Math.sin(a), n[1] * Math.cos(a) + u[1] * Math.sin(a), 0], G: Plane = { o: [c[0] + m[0] * 0.255, c[1] + m[1] * 0.255, 0], n: m, u: [-m[1], m[0], 0] }; stud(W, G, 0, 16.82, 0.1, 0.17, 0, 0.12); if (i % 2) stud(W, at(G, 0.06), 0, 17.2, 0.12, 0.13, 0, 0.18) }
  }
  for (const F of sides) for (const m of [-1, 1]) column(on(F, m * 2.22, 0, 5.47), F.n)
  for (const F of piers) for (const m of [-1, 1]) column(on(F, m * 0.55, 0, 7.05), F.n)

  // ===== entablature, broken forward over the columns, and the gold roof
  const ent = ring(ENT)
  disk(W, out(ent, 0, 17.5), false); if (fine) disk(SH, inner(17.44), false)
  mould(W, ent, fine ? [[0, 17.5], [0, 17.72], [0.07, 17.78], [0.07, 18.08], [0.15, 18.14], [0.28, 18.36], [0.34, 18.38], [0.5, 18.62], [0.5, 18.75]] : [[0, 17.5], [0, 18.1], [0.5, 18.6], [0.5, 18.75]])
  if (fine) { const orn = (F: Plane, u0: number, u1: number) => { const n = Math.max(1, Math.round((u1 - u0) / 0.42)), s = (u1 - u0) / n; for (let i = 0; i < n; i++) stud(W, F, u0 + s * (i + 0.5), 17.93, s * 0.4, 0.12, 0, 0.08) }; for (const F of sides) { orn(at(F, ENT.w + 0.07), -1.6, 1.6); for (const m of [-1, 1]) orn(at(F, ENT.s + 0.07), m * 2.225 - 0.5, m * 2.225 + 0.5) } for (const F of piers) orn(at(F, ENT.D + 0.07), -1.05, 1.05) }
  mould(AU, ent, [[0.5, 18.75], [0.54, 18.8]])
  const eave = out(ent, 0.54, 18.8), N = 10, TU = Math.PI / 10, Rf = 4.15
  const foot = eave.map(([x, y]) => { const a = Math.atan2(y, x), s = (Math.PI * 2) / N, f = Math.round((a - TU) / s) * s + TU, r = (Rf * Math.cos(Math.PI / N)) / Math.cos(a - f); return [r * Math.cos(a), r * Math.sin(a), 19.8] as V3 })
  eave.forEach((a, i) => { const j = (i + 1) % eave.length; AU.quad(a, eave[j], foot[j], foot[i]) })
  // the dome in three steps: ten gores, a ridge to the east and west
  const D1: P2[] = [[4.15, 19.7], [4.45, 20.5], [4.68, 21.5], [4.62, 22.2], [4.1, 23.0], [3.1, 23.75], [2.35, 24.3], [2.15, 24.55], [2.3, 24.6], [2.3, 24.75], [2.1, 24.85]]
  const D2: P2[] = [[2.1, 27.4], [2.25, 27.5], [2.55, 27.82], [2.55, 27.95], [2.28, 28.6], [2.42, 29.0], [2.52, 29.45], [2.4, 29.95], [1.8, 30.55], [1.25, 31.0], [1.15, 31.2], [1.27, 31.25], [1.16, 31.42]]
  const D3: P2[] = [[1.16, 33.35], [1.52, 33.72], [1.52, 33.84], [1.22, 34.4], [1.36, 34.85], [1.42, 35.25], [1.2, 35.95], [0.65, 36.6], [0.25, 37.2], [0.12, 37.9]]
  const keep = (l: P2[], ix: number[]) => (fine ? l : ix.map((i) => l[i]))
  const solid = (l: P2[]) => lathe(AU, [0, 0], l, N, false, TU)
  solid([...keep(D1, [0, 2, 4, 6, 8]), ...keep(D2, [0, 3, 4, 6, 8, 10]), ...keep(D3, [0, 2, 3, 5, 7, 9])])
  domeCross(AU, [0, 0], 38.1, 40.69, 0.24, { yaw: Math.PI / 2, fine, span: 0.65 })
  for (const [r, z0, z1, w] of [[2.1, 25.0, 27.2, 0.66], [1.16, 31.55, 33.2, 0.34]]) for (let i = 0; i < N; i++) { // painted saints round both lanterns
    const c = ngon([0, 0], r, N, 0, TU), F0 = plane(c[i], c[(i + 1) % N]), h = Math.hypot(c[0][0] - c[1][0], c[0][1] - c[1][1]) / 2, F = shift(F0, h), a: P2[] = [[-w / 2, z0], [w / 2, z0], ...arc(0, z1 - w / 2, w / 2, fine ? 4 : 2, 0, Math.PI)]
    if (!fine) { if (r > 2) plate(IC, F, [[-w / 2, z0], [w / 2, z0], [w / 2, z1], [-w / 2, z1]], 0, 0.08); continue }
    saint(F, a, [0, (z0 + z1) / 2], w * 0.9, 0.07); if (r > 2) block(AU, shift(F, h), -0.07, 0.07, 24.85, 27.4, -0.1, 0.1)
  }
  for (const F of piers) { // gold spires with balls and rayed stars
    const sq = (c: number, h: number, w: number, z: number): V3[] => [on(F, -w, z, c + h), on(F, w, z, c + h), on(F, w, z, c - h), on(F, -w, z, c - h)]
    AU.loft([sq(6.5, 1.53, 1.58, 18.8), sq(6.47, 1.12, 1.16, 19.4), ...(fine ? [sq(6.44, 0.86, 0.88, 20.5)] : []), sq(6.42, 0.05, 0.05, 26.1)])
    const c = on(F, 0, 0, 6.42), q: P2 = [c[0], c[1]]; lathe(AU, q, fine ? [[0.05, 26.0], [0.19, 26.2], [0.19, 26.35], [0.04, 26.52], [0.03, 27.1]] : [[0, 26.0], [0.18, 26.28], [0.03, 27.1]], fine ? 8 : 4, true)
    const S = at(F, 6.42); for (let i = 0; i < (fine ? 14 : 4); i++) { const a = (i * 2 * Math.PI) / (fine ? 14 : 4), x = Math.cos(a), y = Math.sin(a), e = fine ? 0.035 : 0.08, l = 0.48, m = [on(S, -y * e, 27.2 + x * e), on(S, 0, 27.2, e), on(S, y * e, 27.2 - x * e), on(S, 0, 27.2, -e)], tip = on(S, x * l, 27.2 + y * l); for (let j = 0; j < 4; j++) AU.tri(m[(j + 1) % 4], m[j], tip) }
  }

  if (fine) { // the bell chamber: beams, and bells hung from them
    const S = sides[0]; for (const z of [15.1]) for (const d of [-1.6, 0, 1.6]) { block(DK, at(S, d), -4.05, 4.05, z, z + 0.22, -0.1, 0.1); DK.quad(on(S, 4.05, z, d - 0.1), on(S, -4.05, z, d - 0.1), on(S, -4.05, z + 0.22, d - 0.1), on(S, 4.05, z + 0.22, d - 0.1)) }
    for (const [x, y, s] of [[0, 0, 1.5], [-1.7, 1.6, 0.8], [1.7, 1.6, 0.9], [-1.5, -1.6, 0.7], [0.1, -1.6, 0.55], [1.6, -1.6, 0.8]]) lathe(DK, [x, y], [[0, 15.1 - 1.2 * s], [0.6 * s, 15.1 - 1.2 * s], [0.42 * s, 15.1 - 0.9 * s], [0.3 * s, 15.1 - 0.35 * s], [0, 15.15]], 10, true)
  }

  raise([...new Set([W, P, T, AU, GL, IC, GR, DK, RO, BL, SH])], UP)
  const all: { part: Part; material: MaterialSpec }[] = [{ part: W, material: WHITE }, { part: P, material: PALE }, { part: GR, material: GRANITE }, { part: T, material: TEAL }, { part: AU, material: LEAF }, { part: GL, material: GLASS }, { part: IC, material: ICON }]
  const list = fine ? all : all.filter((p) => p.part !== P)
  if (fine) list.push({ part: DK, material: DARK }, { part: RO, material: ROBE }, { part: BL, material: BLUE }, { part: SH, material: SHADE })
  return list
}

if (import.meta.main) for (const fine of [false, true]) {
  const l = tower(fine)
  if (process.env.RAW) { const { writeGlb } = await import('./mesh'), u = l.filter((p) => p.part.triangles), g = writeGlb('raw', u); await Bun.write(`${process.env.RAW}${fine ? '.detail' : ''}.glb`, g); console.log(u.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '), u.reduce((s, p) => s + p.part.triangles, 0), g.length) } // a quick look without the closing step
  else save('kyiv-lavra-far-caves-bell-tower', 'Bell Tower of the Far Caves', l, fine)
}
