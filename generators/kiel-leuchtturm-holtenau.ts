/**
 * Leuchtturm Holtenau, Kiel (1895): the brick lighthouse at the mouth of the Kiel Canal, with the octagonal memorial hall (Dreikaiserhalle)
 * at its foot, procedural geometry, CC0-1.0.
 *
 * Frame: x east, y north, z up, metres. Origin at the middle of the hall. The heights in this file count from the gravel in front of the
 *   entrance; the model is then raised by UP, because the drawn ground falls about 0.2 m towards the canal and the map sinks a flat model 0.3 m.
 *
 * Published: tower 20 m (de.wikipedia, OSM), dedicated 21 June 1895; reliefs and inscription as below.
 * Measured: plan of the hall, the stair turret and the porch from OSM's building parts, checked on the state's LoD2 and orthophoto.
 *   Heights and widths from Suessen's photo of 2017 and Ichwarsnur's aerial of 2019, both cameras solved together on the hall's plan:
 *   coping 6.4 m, band 13.2, gallery 15.6, ball over the dome 20.75 m, each within 0.3 m. The entrance is measured on Pehlemann's
 *   straight-on photo.
 * Estimated: the flagpole's height (24.3 m), the depth of recesses, the turret's windows on the canal side.
 * Not seen on any photo, drawn as plain brick: the hall's north-north-west face, behind the trees.
 *
 * Reliefs: the North Sea and the Baltic, two mermaids who join hands over the door, the imperial eagle under the gallery and the iron door with its
 *   oak and sun are simplified. The inscription is complete, in plain capitals.
 * Left out: the benches, bollards and the fence outside, the lightning conductor, the lamp's optics, the brick courses, the iron strap of the door.
 *
 * Night: Suessen's dusk photos of 2021 show the lantern shining, green and white, and no light on the building. The lantern and the windows glow.
 *
 * Photos (Wikimedia Commons), for proportions and colours only: the list is in the placement's references.
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (DOP20, LoD2). Building parts: OpenStreetMap contributors, ODbL. Ground: Mapterhorn.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type P2 = [number, number]
type Place = (u: number, z: number, w: number) => V3
const ID = 'kiel-leuchtturm-holtenau', UP = 0.5, D = Math.PI / 180
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mid = (q: V3[]): V3 => q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
function poly(p: Part, q: V3[], out: V3) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) c = plus(c, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  const w = dot(c, out) < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < w.length; i++) if (len(cross(sub(w[i], w[0]), sub(w[i + 1], w[0]))) > 1e-6) p.tri(w[0], w[i], w[i + 1])
}
function body(p: Part, rings: V3[][], caps: [boolean, boolean] = [true, true]) {
  const n = rings[0].length
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]
    poly(p, q, sub(mid(q), mid([...rings[k], ...rings[k + 1]])))
  }
  const a = rings[0], b = rings[rings.length - 1]
  if (caps[0]) poly(p, a, sub(mid(a), mid(rings[1]))); if (caps[1]) poly(p, b, sub(mid(b), mid(rings[rings.length - 2])))
}
/** A wall's own axes: u to the reader's right, z up, w out of the wall, which looks towards `deg` (counter-clockwise from east). */
const wall = (deg: number, apothem: number, c: P2 = [0, 0]): Place => { const n: P2 = [Math.cos(deg * D), Math.sin(deg * D)]; return (u, z, w) => [c[0] + n[0] * (apothem + w) - n[1] * u, c[1] + n[1] * (apothem + w) + n[0] * u, z] }
const out = (at: Place) => sub(at(0, 0, 1), at(0, 0, 0))
/** A block on a wall; its back is open. */
const block = (p: Part, at: Place, q: P2[], w0: number, w1: number) => body(p, [q.map(([u, z]) => at(u, z, w0)), q.map(([u, z]) => at(u, z, w1))], [false, true])
const box = (p: Part, at: Place, u0: number, u1: number, z0: number, z1: number, w0: number, w1: number) => block(p, at, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], w0, w1)
/** A profile [w, z] run along a wall from u0 to u1; ends that turn a corner of the octagon are mitred. */
function run(p: Part, at: Place, a: number, prof: P2[], u0: number | null, u1: number | null) {
  const T = Math.tan(22.5 * D), l = (w: number) => u0 ?? -(a + w) * T, r = (w: number) => u1 ?? (a + w) * T
  for (let i = 0; i + 1 < prof.length; i++) { const [w, z] = prof[i], [v, y] = prof[i + 1], n: V3 = plus([0, 0, w - v] as V3, out(at), y - z); poly(p, [at(l(w), z, w), at(r(w), z, w), at(r(v), y, v), at(l(v), y, v)], n) }
  for (const [u, s] of [[u0, -1], [u1, 1]] as [number | null, number][]) if (u !== null) poly(p, [at(u, prof[0][1], 0), ...prof.map(([w, z]) => at(u, z, Math.max(w, 0))), at(u, prof[prof.length - 1][1], 0)], sub(at(s, 0, 0), at(0, 0, 0)))
}
const ring = (c: P2, r: number, z: number, n: number, turn = 0): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * (i + turn)) / n; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z] })
/** A round body: radius and height of each ring, shaded smooth around. */
function lathe(p: Part, c: P2, prof: P2[], n: number, caps: [boolean, boolean] = [false, false], turn = 0.5) {
  for (let k = 0; k + 1 < prof.length; k++) {
    const [r, z] = prof[k], [s, y] = prof[k + 1], a = ring(c, r, z, n, turn), b = ring(c, s, y, n, turn), l = Math.hypot(y - z, r - s) || 1
    const nm = (i: number): V3 => { const t = (2 * Math.PI * (i + turn)) / n; return [(Math.cos(t) * (y - z)) / l, (Math.sin(t) * (y - z)) / l, (r - s) / l] }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (r > 1e-6) p.tri(a[i], a[j], b[j], undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i + 1)]); if (s > 1e-6) p.tri(a[i], b[j], b[i], undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i)]) }
  }
  const f = prof[0], e = prof[prof.length - 1]
  if (caps[0]) poly(p, ring(c, f[0], f[1], n, turn), [0, 0, -1]); if (caps[1]) poly(p, ring(c, e[0], e[1], n, turn), [0, 0, 1])
}

// ---- measures, metres over the gravel
const R = 3.78, A = R * Math.cos(22.5 * D), E = R * Math.sin(22.5 * D) // the hall: corner radius, distance and half width of a face
const CORNICE = 4.95, FLOOR = 5.35, COPING = 6.3
const TURRET: P2 = [-1.5, -3.85], TR = 1.53
const FACES = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5]

/**
 * The heights over the tower's foot were first read with one scale per photo. Two cameras solved together put the band, the gallery and the
 * lantern 0.65 m higher, so the shaft is stretched by that much and all above it moved up; below 7.8 m nothing changes
 * (the tip of the turret's roof, at 9.2 m, rises by 0.2 m with it, to the 9.4 m between the photos' values).
 */
const raise = (z: number) => z + 0.65 * Math.max(0, Math.min(1, (z - 7.8) / (12.3 - 7.8)))

/** A round wall of flat facets; `holes` are windows [direction, z0, z1] cut into the facet nearest to that direction, with stone over and under them. */
function drum(wallPart: Part, stone: Part, glass: Part, c: P2, r0: number, r1: number, z0: number, z1: number, n: number, holes: [number, number, number][], half: number) {
  const step = 360 / n, k = Math.cos((step / 2) * D), t = Math.sin((step / 2) * D), rad = (z: number) => r0 + ((r1 - r0) * (z - z0)) / (z1 - z0)
  for (let i = 0; i < n; i++) {
    const deg = i * step, at = wall(deg, 0, c), P = (u: number, z: number, w: number) => at(u, z, rad(z) * k + w), o = out(at), e = (z: number) => rad(z) * t
    const hs = holes.filter(([h]) => Math.abs(((((h - deg) % 360) + 540) % 360) - 180) <= step / 2 - 1e-6).sort((a, b) => a[1] - b[1])
    let z = z0
    const plain = (a: number, b: number) => {
      // smooth across the facets, so the shaft reads round
      const m = (s: number): V3 => [Math.cos((deg + (s * step) / 2) * D), Math.sin((deg + (s * step) / 2) * D), 0], q = [P(-e(a), a, 0), P(e(a), a, 0), P(e(b), b, 0), P(-e(b), b, 0)]
      wallPart.tri(q[0], q[1], q[2], undefined, undefined, undefined, [m(-1), m(1), m(1)]); wallPart.tri(q[0], q[2], q[3], undefined, undefined, undefined, [m(-1), m(1), m(-1)])
    }
    for (const [, a, b] of hs) {
      plain(z, a)
      for (const s of [-1, 1]) { poly(wallPart, [P(s * e(a), a, 0), P(s * half, a, 0), P(s * half, b, 0), P(s * e(b), b, 0)], o); poly(wallPart, [P(s * half, a, 0), P(s * half, a, -0.25), P(s * half, b, -0.25), P(s * half, b, 0)], sub(at(-s, 0, 0), at(0, 0, 0))) }
      poly(glass, [P(-half, a, -0.25), P(half, a, -0.25), P(half, b, -0.25), P(-half, b, -0.25)], o)
      for (const [y0, y1] of [[a - 0.16, a + 0.01], [b - 0.01, b + 0.2]]) body(stone, [-0.28, 0.08].map((w) => [[-half - 0.12, y0], [half + 0.12, y0], [half + 0.12, y1], [-half - 0.12, y1]].map(([u, y]) => P(u, y, w))), [false, true])
      z = b
    }
    plain(z, z1)
  }
}

function lighthouse(fine: boolean) {
  const brick = new Part(), stone = new Part(), iron = new Part(), copper = new Part(), glass = new Part(), light = new Part()
  const n = fine ? 24 : 16

  // ---- the hall: eight brick faces over a base with a sloping stone cap
  const arcN = fine ? 12 : 6
  const PLINTH: P2[] = [[0.3, -UP], [0.3, 0.25], [0.2, 0.34], [0.1, 0.34]], BASE: P2[] = [[0.14, 0.32], [0.14, 1.18]], CAP: P2[] = [[0.1, 1.16], [0.22, 1.16], [0.22, 1.3], [-0.02, 1.48]]
  const CORN: P2[] = [[-0.02, CORNICE], [0.08, CORNICE], [0.08, 5.1], [0.2, 5.16], [0.2, 5.3], [-0.02, 5.42]], COPE: P2[] = [[-0.1, COPING - 0.02], [0.1, COPING - 0.02], [0.1, COPING + 0.14], [-0.12, COPING + 0.24], [-0.36, COPING + 0.14], [-0.36, COPING - 0.02], [-0.1, COPING - 0.02]]
  for (const deg of FACES) {
    const at = wall(deg, A), o = out(at), door = deg === 337.5, win = [22.5, 202.5, 292.5].includes(deg)
    const cut = 0.84
    for (const [p, prof] of [[stone, PLINTH], [brick, BASE], [stone, CAP]] as [Part, P2[]][]) if (door) { run(p, at, A, prof, null, -cut); run(p, at, A, prof, cut, null) } else run(p, at, A, prof, null, null)
    run(stone, at, A, CORN, null, null); run(stone, at, A, COPE, null, null)
    if (!door && !win) poly(brick, [at(-E, 1.4, 0), at(E, 1.4, 0), at(E, CORNICE + 0.05, 0), at(-E, CORNICE + 0.05, 0)], o)
    else {
      // an arched opening: brick around it, its reveal, voussoirs of stone
      const h = door ? cut : 0.6, sill = door ? 0.3 : 1.5, spring = door ? 2.8 : 2.72, z0 = door ? 0.3 : 1.4, z1 = CORNICE + 0.05, d = door ? 0.5 : 0.36
      const arc: P2[] = Array.from({ length: arcN + 1 }, (_, i) => { const a = (Math.PI * i) / arcN; return [h * Math.cos(a), spring + h * Math.sin(a)] })
      for (const s of [-1, 1]) poly(brick, [at(s * E, z0, 0), at(s * h, z0, 0), at(s * h, spring, 0), at(s * h, z1, 0), at(s * E, z1, 0)], o)
      if (!door) poly(brick, [at(-h, z0, 0), at(h, z0, 0), at(h, sill, 0), at(-h, sill, 0)], o)
      for (let i = 0; i < arcN; i++) poly(brick, [at(...arc[i], 0), at(arc[i][0], z1, 0), at(arc[i + 1][0], z1, 0), at(...arc[i + 1], 0)], o)
      const line: P2[] = [[h, sill], ...arc, [-h, sill]], centre = at(0, spring - 0.5, 0)
      for (let i = 0; i + 1 < line.length; i++) { const q = [at(...line[i], 0), at(...line[i], -d), at(...line[i + 1], -d), at(...line[i + 1], 0)]; poly(brick, q, sub(centre, mid([q[0], q[3]]))) }
      const stones: number[][] = door ? [[81, 99, 0.62], [36, 47, 0.38], [133, 144, 0.38]] : [[80, 100, 0.52], [36, 50, 0.36], [130, 144, 0.36]]
      const pt = (a: number, r: number): P2 => [r * Math.cos(a * D), spring + r * Math.sin(a * D)]
      for (const [a, b, l] of stones) block(stone, at, [pt(a, h), pt(a, h + l), pt(b, h + l), pt(b, h)], 0, 0.08)
      for (const s of [-1, 1]) box(stone, at, Math.min(s * h, s * (h + 0.38)), Math.max(s * h, s * (h + 0.38)), spring - 0.34, spring, 0, 0.08)
      if (win) {
        poly(glass, [at(-h, sill, -d), at(h, sill, -d), ...arc.map((q) => at(...q, -d))], o)
        block(stone, at, [[-0.84, 1.4], [0.84, 1.4], [0.84, 1.6], [-0.84, 1.6]], -d - 0.02, 0.12)
        // the iron glazing bars, in front of the glass
        const bar = (u0: number, u1: number, y0: number, y1: number) => box(iron, at, u0, u1, y0, y1, -d - 0.02, -d + 0.07)
        const b = fine ? 0.025 : 0.04
        for (const u of fine ? [-0.22, 0.22] : [0]) bar(u - b, u + b, 1.58, spring + Math.sqrt(h * h - u * u) - 0.01)
        for (const y of fine ? [2, 2.38, spring] : [2.15, spring]) bar(-h + 0.01, h - 0.01, y - b, y + b)
        if (fine) for (let i = 0; i < arcN; i++) block(iron, at, [arc[i], arc[i + 1], [arc[i + 1][0] * 0.88, spring + (arc[i + 1][1] - spring) * 0.88], [arc[i][0] * 0.88, spring + (arc[i][1] - spring) * 0.88]], -d - 0.02, -d + 0.09)
      } else entrance(at, o, d)
    }
    if (deg === 67.5) plaque(at)
    // ---- the parapet: five upright openings in each face, dark inside
    const pf = (u: number, z: number, w: number) => at(u, z, w - 0.02), slots = [-2, -1, 0, 1, 2].map((i) => i * 0.42), hw = 0.115, s0 = 5.6, s1 = 6.08, dp = 0.16
    const eL = (A - 0.02) * Math.tan(22.5 * D)
    poly(brick, [pf(-eL, 5.38, 0), pf(eL, 5.38, 0), pf(eL, s0, 0), pf(-eL, s0, 0)], o); poly(brick, [pf(-eL, s1, 0), pf(eL, s1, 0), pf(eL, COPING, 0), pf(-eL, COPING, 0)], o)
    const cuts = [-eL, ...slots.flatMap((u) => [u - hw, u + hw]), eL]
    for (let i = 0; i < cuts.length; i += 2) poly(brick, [pf(cuts[i], s0, 0), pf(cuts[i + 1], s0, 0), pf(cuts[i + 1], s1, 0), pf(cuts[i], s1, 0)], o)
    for (const u of slots) {
      poly(iron, [pf(u - hw, s0, -dp), pf(u + hw, s0, -dp), pf(u + hw, s1, -dp), pf(u - hw, s1, -dp)], o)
      for (const s of [-1, 1]) poly(brick, [pf(u + s * hw, s0, 0), pf(u + s * hw, s0, -dp), pf(u + s * hw, s1, -dp), pf(u + s * hw, s1, 0)], sub(at(-s, 0, 0), at(0, 0, 0)))
      poly(brick, [pf(u - hw, s0, 0), pf(u + hw, s0, 0), pf(u + hw, s0, -dp), pf(u - hw, s0, -dp)], [0, 0, 1]); poly(brick, [pf(u - hw, s1, 0), pf(u + hw, s1, 0), pf(u + hw, s1, -dp), pf(u - hw, s1, -dp)], [0, 0, -1])
    }
    const li = (A - 0.3) * Math.tan(22.5 * D); poly(brick, [at(-li, FLOOR, -0.3), at(li, FLOOR, -0.3), at(li, COPING, -0.3), at(-li, COPING, -0.3)], plus([0, 0, 0], o, -1))
  }
  poly(stone, ring([0, 0], (A - 0.28) / Math.cos(22.5 * D), FLOOR, 8), [0, 0, 1])

  function entrance(at: Place, o: V3, d: number) {
    const s = 2.8
    poly(brick, [at(-0.84, 0.3, -d), at(0.84, 0.3, -d), at(0.84, s, -d), at(-0.84, s, -d)], o)
    // three steps, returned at the sides
    for (const [z, hw, w] of [[0.15, 1.75, 1.35], [0.3, 1.45, 1.05], [0.45, 1.15, 0.75]]) { const q = (y: number): V3[] => [at(-hw, y, -d - 0.05), at(hw, y, -d - 0.05), at(hw, y, w), at(-hw, y, w)]; if (z > 0.4) body(stone, [[at(-0.86, 0.29, -d - 0.05), at(0.86, 0.29, -d - 0.05), at(0.86, 0.29, w), at(-0.86, 0.29, w)], [at(-0.86, z, -d - 0.05), at(0.86, z, -d - 0.05), at(0.86, z, w), at(-0.86, z, w)]], [false, true]); else body(stone, [q(-UP), q(z)], [false, true]) }
    box(stone, at, -0.86, 0.86, 2.47, s, -d - 0.02, -0.2)
    // the tympanum
    const m = fine ? 12 : 6, arc = (r: number): P2[] => Array.from({ length: m + 1 }, (_, i) => [r * Math.cos((Math.PI * i) / m), s - 0.02 + r * Math.sin((Math.PI * i) / m)])
    poly(iron, arc(fine ? 0.74 : 0.86).map((q) => at(...q, -0.34)), o)
    if (fine) { const a = arc(0.86), b = arc(0.71); for (let i = 0; i < m; i++) block(brick, at, [a[i], a[i + 1], b[i + 1], b[i]], -0.36, -0.24) }
    // the door: glass behind an iron grille
    const g = -d + 0.06; poly(glass, [at(-0.62, 0.5, g), at(0.62, 0.5, g), at(0.62, 2.42, g), at(-0.62, 2.42, g)], o)
    const bar = (u0: number, u1: number, z0: number, z1: number, w = 0.15) => box(iron, at, u0, u1, z0, z1, -d - 0.02, -d + w)
    bar(-0.68, -0.56, 0.44, 2.48); bar(0.56, 0.68, 0.44, 2.48); bar(-0.57, 0.57, 0.44, 0.62); bar(-0.57, 0.57, 2.36, 2.48)
    const sun: P2 = [0, 1.75], r0 = 0.23, r1 = 0.32, k = fine ? 16 : 8, c = (r: number, i: number): P2 => [sun[0] + r * Math.cos((2 * Math.PI * i) / k), sun[1] + r * Math.sin((2 * Math.PI * i) / k)]
    for (let i = 0; i < k; i++) body(iron, [-d + 0.02, -d + 0.17].map((w) => [c(r0, i), c(r1, i), c(r1, i + 1), c(r0, i + 1)].map((q) => at(...q, w))), [false, true])
    if (!fine) { bar(-0.07, 0.07, 0.6, 1.45); return }
    for (let i = 0; i < 24; i++) { const a = (2 * Math.PI * (i + 0.5)) / 24, l = i % 2 ? 0.5 : 0.44, f = (r: number, t: number): P2 => [sun[0] + r * Math.cos(a + t), sun[1] + r * Math.sin(a + t)]; block(iron, at, [f(0.3, -0.07), f(l, -0.015), f(l, 0.015), f(0.3, 0.07)], -d + 0.02, -d + 0.13) }
    // the oak: trunk, roots and boughs with leaves
    const pen = new Pen(), place = (u: number, v: number, w: number) => at(u, v, -d + 0.02 + w)
    for (const e of [-1, 1]) {
      pen.moveTo([0, 0.95]).quadTo([e * 0.2, 1.05], [e * 0.5, 0.95], 4); pen.moveTo([0, 1.05]).quadTo([e * 0.25, 1.25], [e * 0.52, 1.24], 4); pen.moveTo([0, 1.2]).quadTo([e * 0.3, 1.32], [e * 0.52, 1.5], 4)
      pen.moveTo([0, 0.85]).quadTo([e * 0.2, 0.8], [e * 0.52, 0.74], 4); pen.moveTo([0, 0.72]).lineTo([e * 0.3, 0.62]); pen.moveTo([0, 0.7]).lineTo([e * 0.14, 0.61])
      pen.moveTo([e * 0.56, 2.0]).quadTo([e * 0.4, 2.1], [e * 0.36, 2.36], 3); pen.moveTo([e * 0.56, 2.2]).lineTo([e * 0.44, 2.28])
    }
    strokes(iron, pen.paths, { width: 0.045, depth: 0.1, place }); const trunk = new Pen(); trunk.moveTo([0, 0.6]).lineTo([0, 1.45]); strokes(iron, trunk.paths, { width: 0.12, depth: 0.12, place })
    for (const e of [-1, 1]) for (const [u, v, a] of [[0.3, 1.1, 0.5], [0.47, 1.06, -0.6], [0.36, 1.34, 0.9], [0.46, 1.34, -0.4], [0.24, 0.9, 1.2], [0.42, 0.86, 0.4], [0.18, 1.32, 1.2], [0.47, 1.6, 1.2], [0.3, 0.7, 0.2], [0.5, 2.12, 2.2]]) {
      const f = (l: number, s: number): P2 => [e * (u + l * Math.cos(a) - s * Math.sin(a)), v + l * Math.sin(a) + s * Math.cos(a)]; block(iron, at, [f(-0.07, 0), f(0, -0.045), f(0.08, 0), f(0, 0.045)], -d + 0.02, -d + 0.14)
    }
    // North Sea and Baltic: two mermaids, their tails to the sides, join hands in the middle
    const tp = (u: number, v: number, w: number) => at(u, v, -0.36 + w)
    for (const e of [-1, 1]) {
      const t = new Pen(); t.moveTo([e * 0.58, 2.88]).quadTo([e * 0.44, 2.84], [e * 0.38, 2.95], 4).quadTo([e * 0.24, 2.84], [e * 0.26, 3.02], 4); strokes(copper, t.paths, { width: 0.1, depth: 0.09, place: tp })
      const b = new Pen(); b.moveTo([e * 0.26, 2.96]).quadTo([e * 0.3, 3.12], [e * 0.24, 3.24], 3); strokes(copper, b.paths, { width: 0.12, depth: 0.1, place: tp })
      const a = new Pen(); a.moveTo([e * 0.24, 3.2]).quadTo([e * 0.12, 3.14], [0, 3.06], 3); a.moveTo([e * 0.27, 3.2]).quadTo([e * 0.38, 3.2], [e * 0.42, 3.08], 3); a.moveTo([e * 0.62, 2.96]).lineTo([e * 0.55, 2.86]).lineTo([e * 0.66, 2.84]); strokes(copper, a.paths, { width: 0.045, depth: 0.1, place: tp })
      block(copper, at, Array.from({ length: 8 }, (_, i) => [e * 0.22 + 0.055 * Math.cos((i * Math.PI) / 4), 3.32 + 0.065 * Math.sin((i * Math.PI) / 4)] as P2), -0.36, -0.25)
    }
  }

  function plaque(at: Place) {
    // the frame of granite on two little consoles, the tablet of bronze, its inscription in gilt letters (stone colour here)
    box(stone, at, -1, 1, 2.45, 4.12, -0.02, 0.12); box(stone, at, -1.08, 1.08, 4.1, 4.32, -0.02, 0.22); for (const s of [-1, 1]) box(stone, at, Math.min(s * 1, s * 0.6), Math.max(s * 1, s * 0.6), 2.28, 2.47, -0.02, 0.12)
    box(copper, at, -0.72, 0.72, 2.78, 3.86, 0.1, 0.22)
    if (!fine) return
    for (const [a, b, c, d] of [[-0.78, 0.78, 3.84, 3.92], [-0.78, 0.78, 2.72, 2.8], [-0.78, -0.7, 2.79, 3.85], [0.7, 0.78, 2.79, 3.85]]) box(iron, at, a, b, c, d, 0.1, 0.29)
    const text: [string, number, number, number][] = [['KAISER WILHELM II.', 3.56, 0.125, 1.18], ['VOLLZOG DIE WEIHE DES', 3.4, 0.07, 0.76], ['NORD-OSTSEE-KANALS', 3.23, 0.09, 0.92], ['UND UEBERGAB IHN DEM WELTVERKEHR', 3.08, 0.065, 1.18], ['AM 21.JUNI 1895.', 2.93, 0.07, 0.54]]
    for (const [line, v0, cap, width] of text) {
      const l = write(line), s = width / l.width, u0 = -width / 2
      strokes(stone, l.paths, { width: 0.15, depth: 0.045, place: (u, v, w) => at(u0 + u * s, v0 + v * cap, 0.215 + w) })
    }
  }

  // ---- the stair turret, its stepped stone roof, and the roof that joins it to the tower
  const c = TURRET, tn = fine ? 22 : 14
  lathe(stone, c, [[TR + 0.28, -UP], [TR + 0.28, 0.25], [TR + 0.18, 0.34], [TR + 0.1, 0.34]], tn); lathe(brick, c, [[TR + 0.14, 0.32], [TR + 0.12, 1.18]], tn); lathe(stone, c, [[TR + 0.1, 1.16], [TR + 0.22, 1.16], [TR + 0.22, 1.3], [TR - 0.03, 1.48]], tn)
  drum(brick, stone, glass, c, TR, TR, 1.4, 5, tn, [[256, 2.85, 3.6]], 0.15); lathe(stone, c, CORN.map(([w, z]) => [TR + w, z] as P2), tn)
  drum(brick, stone, glass, c, TR - 0.03, TR - 0.03, 5.36, 6.62, tn, [[194, 5.62, 6.1], [253, 5.62, 6.1], [312, 5.62, 6.1]], 0.16)
  const cone: P2[] = [[TR - 0.05, 6.55], [TR + 0.14, 6.55], [TR + 0.14, 6.68]]
  for (let i = 0, m = fine ? 7 : 4; i < m; i++) { const r = (t: number) => (TR + 0.06) * (1 - t) ** 1.15 + 0.14, z = (t: number) => 6.7 + 1.85 * t; cone.push([r(i / m) + (i ? 0.07 : 0), z(i / m) + (i ? -0.02 : 0.03)], [r(i / m) + (i ? 0.06 : 0), z(i / m) + 0.06], [r((i + 1) / m), z((i + 1) / m)]) }
  cone.push([0.14, 8.55], [0.1, 8.68], [0.2, 8.84], [0.17, 9.02], [0.05, 9.2], [0, 9.24]); lathe(stone, c, cone, tn)
  {
    const dir = Math.atan2(c[1], c[0]), at = (v: number, z: number, s: number): V3 => [Math.cos(dir) * s - Math.sin(dir) * v, Math.sin(dir) * s + Math.cos(dir) * v, z]
    const prof: P2[] = [[-0.98, 6.3], [-0.98, 6.45], [-0.78, 6.5], [-0.7, 6.76], [-0.52, 6.8], [-0.44, 7.04], [-0.26, 7.08], [-0.16, 7.3], [0.16, 7.3], [0.26, 7.08], [0.44, 7.04], [0.52, 6.8], [0.7, 6.76], [0.78, 6.5], [0.98, 6.45], [0.98, 6.3]]
    const a = prof.map(([v, z]) => at(v, z, 1.6)), b = prof.map(([v, z]) => at(v, z, 3.7))
    for (let i = 0; i < prof.length; i++) { const j = (i + 1) % prof.length, q = [a[i], a[j], b[j], b[i]], e: P2 = [prof[j][1] - prof[i][1], -(prof[j][0] - prof[i][0])]; poly(stone, q, sub(at(-e[0], -e[1], 0), at(0, 0, 0))) }
    for (const s of [-1, 1]) poly(brick, [at(s * 0.84, 5.3, 1.6), at(s * 0.84, 5.3, 3.4), at(s * 0.84, 6.4, 3.4), at(s * 0.84, 6.4, 1.6)], sub(at(s, 0, 0), at(0, 0, 0)))
  }

  // ---- the porch between the hall and the turret
  {
    const q: P2[] = [[-3.9, -3.75], [-3.2, -2.25], [-2.1, -2.75], [-2.8, -4.35]], m: P2 = [-3, -3.28]
    const sq = (k: number, z: number): V3[] => q.map(([x, y]) => { const l = Math.hypot(x - m[0], y - m[1]); return [m[0] + (x - m[0]) * (1 + k / l), m[1] + (y - m[1]) * (1 + k / l), z] })
    const course = (p: Part, ...r: P2[]) => body(p, r.map(([k, z]) => sq(k, z)), [false, false])
    const deg = Math.atan2(0.7, -1.5) / D, at = wall(deg, 0, [-3.55, -3]), o = out(at), e = Math.hypot(0.7, 1.5) / 2, hw = 0.4, d = 0.28, top = 1.98
    // walls: the front one has the doorway
    for (const i of [1, 2, 3]) { const a = q[i], b = q[(i + 1) % 4]; poly(brick, [[...a, 0], [...b, 0], [...b, 2.75], [...a, 2.75]], [(a[0] + b[0]) / 2 - m[0], (a[1] + b[1]) / 2 - m[1], 0]) }
    for (const s of [-1, 1]) { poly(brick, [at(s * e, 0, 0), at(s * hw, 0, 0), at(s * hw, top, 0), at(s * e, top, 0)], o); poly(brick, [at(s * hw, 0, 0), at(s * hw, 0, -d), at(s * hw, top, -d), at(s * hw, top, 0)], sub(at(-s, 0, 0), at(0, 0, 0))) }
    poly(brick, [at(-e, top, 0), at(e, top, 0), at(e, 2.75, 0), at(-e, 2.75, 0)], o)
    poly(iron, [at(-hw, 0.1, -d), at(hw, 0.1, -d), at(hw, top, -d), at(-hw, top, -d)], o); box(stone, at, -hw - 0.1, hw + 0.1, -UP, 0.12, -d - 0.05, 0.42)
    box(stone, at, -e - 0.08, e + 0.08, top - 0.01, 2.24, -d - 0.05, 0.08)
    if (fine) { for (let i = 0; i < 9; i++) { const y = 0.16 + i * 0.2; for (const s of [-1, 1]) block(iron, at, [[s * 0.02, y], [s * 0.36, y + 0.14], [s * 0.36, y + 0.19], [s * 0.02, y + 0.05]], -d - 0.02, -d + 0.07) } }
    for (const i of [1, 2, 3]) {
      const a = q[i], b = q[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: P2 = [(a[0] + b[0]) / 2 - m[0], (a[1] + b[1]) / 2 - m[1]], t: P2 = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], sg = t[0] * nn[0] + t[1] * nn[1] < 0 ? -1 : 1
      const w = wall(Math.atan2(t[1] * sg, t[0] * sg) / D, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])
      run2(w, l / 2)
    }
    for (const s of [-1, 1]) { const u = (x: number) => s * x; for (const [p, z0, z1, k] of [[stone, -UP, 0.3, 0.16], [stone, 1.16, 1.42, 0.12]] as [Part, number, number, number][]) box(p, at, Math.min(u(hw), u(e + k)), Math.max(u(hw), u(e + k)), z0, z1, 0, k) }
    function run2(w: Place, h: number) { box(stone, w, -h - 0.16, h + 0.16, -UP, 0.3, -0.02, 0.16); box(stone, w, -h - 0.12, h + 0.12, 1.16, 1.42, -0.02, 0.12); box(stone, w, -h - 0.08, h + 0.08, top - 0.01, 2.24, -0.02, 0.08) }
    // four courses of stone, each set back
    const steps: P2[] = [[-0.1, 2.68], [0.2, 2.68], [0.2, 2.92]]; for (let i = 0; i < 4; i++) steps.push([0.06 - i * 0.24, 2.98 + i * 0.25], [-0.02 - i * 0.24, 3.18 + i * 0.25])
    course(stone, ...steps); poly(stone, sq(-0.74, 3.93), [0, 0, 1])
  }

  // ---- the octagonal foot of the tower on the hall's roof, the round shaft, the gallery
  body(brick, [ring([0, 0], 2.06, FLOOR, 8), ring([0, 0], 2.06, 7.36, 8)], [false, false])
  body(stone, [ring([0, 0], 2.02, 7.3, 8), ring([0, 0], 2.18, 7.34, 8), ring([0, 0], 2.18, 7.46, 8), ring([0, 0], 1.86, 7.78, 8)], [false, false])
  { const at = wall(337.5, 2.06 * Math.cos(22.5 * D)); box(iron, at, -0.36, 0.36, FLOOR, 6.75, -0.02, 0.07); box(stone, at, -0.48, 0.48, 6.73, 6.93, -0.02, 0.13); for (const s of [-1, 1]) box(stone, at, Math.min(s * 0.35, s * 0.48), Math.max(s * 0.35, s * 0.48), FLOOR, 6.74, -0.02, 0.13) }
  const r0 = 1.74, r1 = 1.52, rad = (z: number) => r0 + ((r1 - r0) * (z - 7.7)) / (13.7 - 7.7)
  drum(brick, stone, glass, [0, 0], r0, rad(12.35), 7.7, 12.35, n, [[148, 10.2, 10.95], [238, 9.6, 10.35], [320, 8.65, 9.45], [52, 8.3, 9]], 0.15)
  lathe(stone, [0, 0], [[rad(12.3), 12.3], [rad(12.3) + 0.08, 12.3], [rad(12.6) + 0.08, 12.62], [rad(12.6), 12.62]], n)
  drum(brick, stone, glass, [0, 0], rad(12.6), rad(13.65), 12.6, 13.65, n, [[200, 12.95, 13.4], [0, 12.95, 13.4], [105, 12.95, 13.4]], 0.14)
  lathe(stone, [0, 0], [[r1 - 0.02, 13.6], [r1 + 0.07, 13.6], [r1 + 0.07, 14.5]], n)
  lathe(stone, [0, 0], [[r1, 14.46], [1.82, 14.46], [1.91, 14.55], [1.91, 14.82], [1.82, 14.9], [0.9, 14.9]], n)
  for (let i = 0; i < 16; i++) { const at = wall(i * 22.5 + 11.25, r1 + 0.05), w = 0.13; body(stone, [-w, w].map((u) => ([[-0.02, 13.82], [0.12, 13.82], [0.14, 14.08], [0.24, 14.14], [0.26, 14.48], [-0.02, 14.48]] as P2[]).map(([a, z]) => at(u, z, a)))) }
  {
    // the imperial eagle on its slab under the gallery, towards the harbour mouth
    const at = wall(326, rad(13.2) * Math.cos((180 / n) * D)); box(stone, at, -0.52, 0.52, 12.58, 13.72, -0.2, 0.09)
    if (fine) {
      box(copper, at, -0.46, 0.46, 12.68, 13.58, 0.05, 0.15) // the ground of the relief, darker so that the eagle reads
      const b = (q: P2[], w: number) => block(stone, at, q.map(([u, z]) => [u, 13.13 + z * 0.85] as P2), 0.13, w + 0.07)
      b([[-0.1, 0.18], [-0.14, -0.05], [0, -0.26], [0.14, -0.05], [0.1, 0.18]], 0.2); b([[-0.05, 0.16], [0.05, 0.16], [0.08, 0.32], [0, 0.4], [-0.09, 0.35], [-0.18, 0.3], [-0.07, 0.27]], 0.21)
      b([[-0.05, -0.2], [0.05, -0.2], [0.15, -0.46], [0, -0.5], [-0.15, -0.46]], 0.17)
      for (const s of [-1, 1]) { b([[s * 0.09, 0.15], [s * 0.2, 0.34], [s * 0.32, 0.4], [s * 0.3, 0.22], [s * 0.12, 0]], 0.18); for (let i = 0; i < 4; i++) { const x = 0.44 - i * 0.075, y = 0.3 - i * 0.05; b([[s * (x - 0.09), y - 0.06], [s * x, y], [s * (x + 0.02), y - 0.36 - i * 0.05], [s * (x - 0.05), y - 0.44 - i * 0.05]], 0.15 + (i % 2) * 0.03) } b([[s * 0.07, -0.18], [s * 0.12, -0.14], [s * 0.26, -0.34], [s * 0.2, -0.4]], 0.17) }
    }
  }
  // the gallery's railing
  const post = (deg: number, r: number, z0: number, z1: number, w: number) => { const at = wall(deg, r); body(iron, [z0, z1].map((z) => [at(-w, z, -w), at(w, z, -w), at(w, z, w), at(-w, z, w)]), [false, true]) }
  const hoop = (r: number, z: number, w: number, m: number) => { const q = [ring([0, 0], r - w, z - w, m, 0.5), ring([0, 0], r + w, z - w, m, 0.5), ring([0, 0], r + w, z + w, m, 0.5), ring([0, 0], r - w, z + w, m, 0.5)]; for (let i = 0; i < m; i++) { const j = (i + 1) % m, c = mid([q[0][i], q[1][i], q[2][i], q[3][i], q[0][j], q[1][j], q[2][j], q[3][j]]); for (let k = 0; k < 4; k++) { const f = [q[k][i], q[k][j], q[(k + 1) % 4][j], q[(k + 1) % 4][i]]; poly(iron, f, sub(mid(f), c)) } } }
  const RR = 1.79
  for (let i = 0, m = fine ? 16 : 8; i < m; i++) post((i * 360) / m, RR * (fine ? 1 : 0.985), 14.84, 15.95, fine ? 0.022 : 0.035)
  for (const z of fine ? [15.2, 15.58, 15.95] : [15.45, 15.95]) hoop(RR, z, fine ? 0.022 : 0.035, n)

  // ---- the lantern: an iron drum, glass with crossed bars towards the water, a closed back, the ribbed copper dome with its ball
  const ln = fine ? 24 : 12, LR = 1.12
  lathe(iron, [0, 0], [[LR, 14.86], [LR, 15.8], [LR + 0.06, 15.8], [LR + 0.06, 15.9], [LR - 0.06, 15.9]], ln, [false, false], 0)
  const a0 = 105, a1 = 195 // the closed part, towards the land
  for (let i = 0; i < ln; i++) {
    const p = (k: number, z: number, r = LR - 0.05): V3 => [r * Math.cos((2 * Math.PI * k) / ln), r * Math.sin((2 * Math.PI * k) / ln), z], m = ((i + 0.5) * 360) / ln, dark = m > a0 && m < a1
    poly(dark ? iron : light, [p(i, 15.88), p(i + 1, 15.88), p(i + 1, 17.05), p(i, 17.05)], [Math.cos(m * D), Math.sin(m * D), 0])
    if (dark) continue
    const w = fine ? 0.3 : 0.24, k0 = i % 2 ? i : i + 1, k1 = i % 2 ? i + 1 : i, t = w * 0.45 // bars that zigzag from sill to head
    body(iron, [[p(k0 - t / 2, 15.88, LR - 0.07), p(k0 + t / 2, 15.88, LR - 0.07), p(k0 + t / 2, 15.88, LR + 0.04), p(k0 - t / 2, 15.88, LR + 0.04)], [p(k1 - t / 2, 17.05, LR - 0.07), p(k1 + t / 2, 17.05, LR - 0.07), p(k1 + t / 2, 17.05, LR + 0.04), p(k1 - t / 2, 17.05, LR + 0.04)]], [false, false])
  }
  lathe(iron, [0, 0], [[LR - 0.1, 17.02], [LR + 0.1, 17.02], [1.42, 17.2], [1.5, 17.28], [1.5, 17.38], [1.34, 17.46], [1.2, 17.5]], ln, [false, false], 0)
  const dome: P2[] = fine ? [[1.25, 17.44], [1.24, 17.8], [1.16, 18.15], [1, 18.48], [0.76, 18.76], [0.46, 18.95], [0.18, 19.05]] : [[1.25, 17.44], [1.2, 18.0], [0.92, 18.6], [0.46, 18.95], [0.18, 19.05]]
  if (!fine) lathe(copper, [0, 0], dome, 12)
  else { const m = 40; for (let k = 0; k + 1 < dome.length; k++) for (let i = 0; i < m; i++) { const f = (j: number, [r, z]: P2): V3 => { const s = r * (j % 2 ? 0.955 : 1.02), a = (2 * Math.PI * j) / m; return [s * Math.cos(a), s * Math.sin(a), z] }, q = [f(i, dome[k]), f(i + 1, dome[k]), f(i + 1, dome[k + 1]), f(i, dome[k + 1])]; poly(copper, q, sub(mid(q), [0, 0, 17.2])) } }
  lathe(copper, [0, 0], [[0.24, 19.0], [0.24, 19.08], [0.1, 19.2], [0.09, 19.48], [0.2, 19.56], [0.29, 19.72], [0.29, 19.86], [0.2, 20.02], [0, 20.08]], fine ? 14 : 8)

  // ---- the flagpole, held by a bracket on the stone band
  { const at = wall(60, 0), f = at(0, 0, 2.12); box(stone, at, -0.17, 0.17, 12.1, 12.62, 1.5, 2.3); box(iron, at, -0.06, 0.06, 14.6, 14.74, 1.9, 2.2)
    body(stone, [[12.55, 0.09], [18, 0.075], [23.7, 0.045]].map(([z, r]) => ring([f[0], f[1]], r, z, fine ? 8 : 5)), [false, true]) }

  for (const p of [brick, stone, iron, copper, glass, light]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = raise(p.pos[i]) + UP
  return [
    { part: brick, material: finish('holtenau-brick', 0xa05c46) as MaterialSpec },
    { part: stone, material: finish('holtenau-stone', 0xb9b2a0) as MaterialSpec },
    { part: iron, material: finish('holtenau-iron', 0x4b4742, 0.7) as MaterialSpec },
    { part: copper, material: finish('holtenau-copper', 0x7b8070, 0.7) as MaterialSpec },
    { part: glass, material: { name: 'window', color: 0x3b4246, roughness: 0.35 } as MaterialSpec },
    { part: light, material: { name: 'window-lantern', color: 0x3d6f6b, roughness: 0.3 } as MaterialSpec },
  ].filter((e) => e.part.triangles)
}

/** One line of capitals as centre-lines, cap height 1. */
function write(line: string) {
  const pen = new Pen(), c = (x: number, pts: P2[]) => pts.forEach(([a, b], i) => (i ? pen.lineTo([x + a, b]) : pen.moveTo([x + a, b])))
  const O = (x: number, w: number, from = 0, to = 360, y = 0.5, h = 0.5) => { const m = Math.max(4, Math.round(Math.abs(to - from) / 36)); c(x, Array.from({ length: m + 1 }, (_, i) => { const a = (from + ((to - from) * i) / m) * D; return [w / 2 + (w / 2) * Math.cos(a), y + h * Math.sin(a)] as P2 })) }
  let x = 0
  const L: Record<string, [number, (x: number) => void]> = {
    A: [0.7, (x) => { c(x, [[0, 0], [0.35, 1], [0.7, 0]]); c(x, [[0.13, 0.36], [0.57, 0.36]]) }], B: [0.55, (x) => { c(x, [[0, 0], [0, 1], [0.35, 1], [0.5, 0.88], [0.5, 0.66], [0.35, 0.54], [0, 0.54]]); c(x, [[0.35, 0.54], [0.55, 0.4], [0.55, 0.14], [0.38, 0], [0, 0]]) }],
    D: [0.65, (x) => c(x, [[0, 0], [0, 1], [0.3, 1], [0.56, 0.84], [0.65, 0.5], [0.56, 0.16], [0.3, 0], [0, 0]])], E: [0.5, (x) => { c(x, [[0.5, 1], [0, 1], [0, 0], [0.5, 0]]); c(x, [[0, 0.52], [0.42, 0.52]]) }],
    G: [0.72, (x) => { O(x, 0.72, 45, 330); c(x, [[0.4, 0.46], [0.7, 0.46], [0.68, 0.14]]) }], H: [0.65, (x) => { c(x, [[0, 0], [0, 1]]); c(x, [[0.65, 0], [0.65, 1]]); c(x, [[0, 0.52], [0.65, 0.52]]) }], I: [0, (x) => c(x, [[0, 0], [0, 1]])],
    J: [0.35, (x) => c(x, [[0.35, 1], [0.35, 0.2], [0.22, 0], [0, 0.08]])], K: [0.6, (x) => { c(x, [[0, 0], [0, 1]]); c(x, [[0.55, 1], [0.03, 0.44]]); c(x, [[0.2, 0.62], [0.6, 0]]) }], L: [0.48, (x) => c(x, [[0, 1], [0, 0], [0.48, 0]])],
    M: [0.82, (x) => c(x, [[0, 0], [0.08, 1], [0.41, 0.2], [0.74, 1], [0.82, 0]])], N: [0.68, (x) => c(x, [[0, 0], [0, 1], [0.68, 0], [0.68, 1]])], O: [0.8, (x) => O(x, 0.8)], R: [0.58, (x) => { c(x, [[0, 0], [0, 1], [0.36, 1], [0.52, 0.88], [0.52, 0.62], [0.36, 0.5], [0, 0.5]]); c(x, [[0.3, 0.5], [0.58, 0]]) }],
    S: [0.52, (x) => c(x, [[0.5, 0.86], [0.28, 1], [0.04, 0.88], [0.04, 0.66], [0.48, 0.38], [0.48, 0.12], [0.24, 0], [0, 0.14]])], T: [0.62, (x) => { c(x, [[0, 1], [0.62, 1]]); c(x, [[0.31, 1], [0.31, 0]]) }], U: [0.64, (x) => c(x, [[0, 1], [0, 0.26], [0.14, 0], [0.5, 0], [0.64, 0.26], [0.64, 1]])],
    V: [0.68, (x) => c(x, [[0, 1], [0.34, 0], [0.68, 1]])], W: [1, (x) => c(x, [[0, 1], [0.25, 0], [0.5, 0.85], [0.75, 0], [1, 1]])], Z: [0.58, (x) => c(x, [[0, 1], [0.58, 1], [0, 0], [0.58, 0]])],
    '-': [0.3, (x) => c(x, [[0, 0.48], [0.3, 0.48]])], '.': [0.05, (x) => c(x, [[-0.02, 0.06], [0.1, 0.06]])], ' ': [0.18, () => {}], '1': [0.2, (x) => c(x, [[0, 0.8], [0.2, 1], [0.2, 0]])], '2': [0.5, (x) => c(x, [[0, 0.78], [0.14, 1], [0.4, 0.98], [0.48, 0.72], [0, 0], [0.5, 0]])],
    '5': [0.5, (x) => c(x, [[0.45, 1], [0.08, 1], [0.04, 0.56], [0.32, 0.62], [0.5, 0.4], [0.42, 0.08], [0.2, 0], [0, 0.1]])], '8': [0.5, (x) => { O(x + 0.03, 0.44, 0, 360, 0.76, 0.24); O(x, 0.5, 0, 360, 0.27, 0.27) }], '9': [0.5, (x) => { O(x, 0.5, 0, 360, 0.7, 0.3); c(x, [[0.5, 0.7], [0.42, 0.24], [0.16, 0]]) }],
  }
  for (const ch of line) { const g = L[ch]; if (!g) throw new Error(`no letter ${ch}`); g[1](x); x += g[0] + 0.24 }
  return { paths: pen.paths, width: x - 0.24 }
}

for (const fine of [false, true]) {
  const parts = lighthouse(fine), cap = fine ? [40000, 1.5e6] : [5000, 245000]
  const tris = parts.reduce((t, p) => t + p.part.triangles, 0), bytes = writeGlb(ID, parts).length, add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
  const o = writeGlb(ID, parts); writeFileSync(`models/${ID}${fine ? '.detail' : ''}.glb`, o)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', o.length, 'bytes', parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
}
