/**
 * Guilford County Courthouse, 201 South Eugene Street, Greensboro, North Carolina:
 * the county's half of the Governmental Plaza. Eduardo Catalano, 1968-1972.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-courthouse-annex.ts
 *
 * Writes the low and the detail model. Frame: x east toward the plaza, y north
 * (bearing 3.72), metres about the middle of OSM way/326037855; y = 0 of the model
 * is the lowest ground, on Eugene Street. The plaza lies about 7.75 m higher.
 *
 * HEIGHTS (no lidar covers Greensboro; none published) come from cameras solved on
 *   the OSM outline, with eye heights taken from the terrain grid. Two photos from
 *   Eugene Street solved together, residuals mostly under 3 px: parapet 28.6 +/- 0.6,
 *   foot of the top band 24.7, lower band 21.9 to 23.8. Windows, portal and sign are
 *   read off rectified photos, +/- 0.15 relative to those. A repeated storey of
 *   4.65 m agrees between the west and the plaza side.
 * PLAN: OSM, which agrees with NC OneMap orthophotos; they also give the round-ended
 *   stair towers, the plant room with its open well, and the chillers. The bay is
 *   15.85 m, five bays, mirrored north to south.
 * PLAZA AND NORTH SIDES are from two photos with a weaker fit (+/- 0.5 m); the middle
 *   and south boxes of the plaza front repeat the northern one, which is seen best.
 * ESTIMATED: depths of the loggia (3.5) and portal (6), the plant room's height, the
 *   north side west of the stair tower (hidden by trees; it repeats the east part).
 * LOWEST SLIT of the northernmost west bay is left out: the map's coarse terrain rises
 *   over it.
 * The ribs under the overhangs are precast tees running outward, not a waffle.
 * SEPARATE: the city's half, Melvin Municipal Office Building (way/326037856), stands
 *   apart across the plaza. LEFT OUT: the plaza terrace, garage entrance and planters
 *   south of the building, street planters, joints of the panels, banners, trees.
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: GUILFORD COUNTY
 *   COURTHOUSE over the portal, 0.37 m capitals after the photo.
 * METAL: none; window frames and canopy are dark bronze-coloured, not shining.
 * NIGHT: no night photo was found; only windows glow.
 *
 * PHOTOS (evidence)
 *   Warren LeMay, CC0 (2 Sept 2019), commons.wikimedia.org/wiki/File:
 *     Guilford_County_Courthouse_Annex,_Greensboro,_NC_(...).jpg: 48992711633,
 *     48992711868, 48992722878, 48992723588, 48992723878, 48993264411
 *   "Greensboro, NC", CC BY-SA 3.0 (3 Jan 2012): Guilford_County_Courthouse_County_of_
 *     Guilford_Greensboro,_NC_-_panoramio.jpg (its geotag is wrong: taken from the NE)
 * Architect and dates: Circa Inc., Historic Resources Survey 1940-ca. 1970, City of
 *   Greensboro, 2009. Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Hole, type Wall, type XY } from './dur-hill-building'
import { plate } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'

/** Half sizes of the roof (the OSM outline), and of the walls under it. */
const U = 24.8, V = 44.87, WU = 23.46, WV = 42.4
/** Parapet, foot of the top band, head and foot of the lower band, slab over its ribs. */
const T = 28.62, F = 24.68, LT = 23.8, LB = 21.9, SLAB = 22.75, DECK = 27.5
/** Middle of each pair of fins, and of each bay, on the 15.85 m grid. */
const PAIRS = [-39.55, -23.78, -7.88, 7.88, 23.78, 39.55], BAY = 15.85
const PLAZA = 7.75
const box = (u0: number, u1: number, v0: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]

/** The sign's round, even-stroked capitals, cap height 1. */
function sign(text: string): { pen: Pen; width: number } {
  const pen = new Pen(), g: Record<string, (q: Pen) => number> = {
    G: (q) => { q.moveTo([0.86, 0.8]).arc([0.5, 0.5], 1.65 * Math.PI, 10).lineTo([0.95, 0.5]).lineTo([0.6, 0.5]); return 0.95 },
    C: (q) => { q.moveTo([0.86, 0.8]).arc([0.5, 0.5], 1.56 * Math.PI, 10); return 0.88 },
    O: (q) => { q.circle([0.5, 0.5], 0.47, 0.47, 12); return 1 },
    U: (q) => { q.moveTo([0, 1]).lineTo([0, 0.3]).arc([0.28, 0.3], Math.PI, 5).lineTo([0.56, 1]); return 0.56 },
    I: (q) => { q.moveTo([0, 0]).lineTo([0, 1]); return 0 },
    L: (q) => { q.moveTo([0, 1]).lineTo([0, 0.05]).lineTo([0.36, 0.05]); return 0.36 },
    F: (q) => { q.moveTo([0.4, 0.95]).lineTo([0, 0.95]).lineTo([0, 0]); q.moveTo([0, 0.52]).lineTo([0.36, 0.52]); return 0.4 },
    E: (q) => { q.moveTo([0.4, 0.95]).lineTo([0, 0.95]).lineTo([0, 0.05]).lineTo([0.4, 0.05]); q.moveTo([0, 0.5]).lineTo([0.38, 0.5]); return 0.4 },
    R: (q) => { q.moveTo([0, 0]).lineTo([0, 0.95]).lineTo([0.25, 0.95]).arc([0.25, 0.7], -Math.PI, 4).lineTo([0, 0.45]); q.moveTo([0.22, 0.45]).lineTo([0.5, 0]); return 0.5 },
    D: (q) => { q.moveTo([0, 0.05]).lineTo([0, 0.95]).lineTo([0.2, 0.95]).arc([0.2, 0.5], -Math.PI, 6).lineTo([0, 0.05]); return 0.65 },
    N: (q) => { q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.58, 0]).lineTo([0.58, 1]); return 0.58 },
    T: (q) => { q.moveTo([-0.02, 0.95]).lineTo([0.48, 0.95]); q.moveTo([0.23, 0.95]).lineTo([0.23, 0]); return 0.46 },
    Y: (q) => { q.moveTo([0, 1]).lineTo([0.29, 0.45]).lineTo([0.58, 1]); q.moveTo([0.29, 0.45]).lineTo([0.29, 0]); return 0.58 },
    H: (q) => { q.moveTo([0, 0]).lineTo([0, 1]); q.moveTo([0.54, 0]).lineTo([0.54, 1]); q.moveTo([0, 0.5]).lineTo([0.54, 0.5]); return 0.54 },
    S: (q) => { q.moveTo([0.48, 0.82]).quadTo([0.42, 0.96], [0.26, 0.96], 2).quadTo([0.03, 0.96], [0.03, 0.75], 3).quadTo([0.03, 0.57], [0.26, 0.51], 2).quadTo([0.51, 0.45], [0.51, 0.25], 2).quadTo([0.51, 0.04], [0.26, 0.04], 3).quadTo([0.08, 0.04], [0.02, 0.2], 2); return 0.52 },
  }
  let at = 0
  for (const c of text) { const q = new Pen(), w = g[c](q); pen.add(q, at); at += w + 0.24 }
  return { pen, width: at - 0.24 }
}

function build(D: boolean) {
  const k = new Kit({
    concrete: finish('aggregate-concrete', 0xe6dac4), soffit: finish('concrete-soffit', 0xb9ac97), window: { name: 'window', color: 0x54585c, roughness: 0.35 },
    roof: finish('pale-roof', 0xe4e4de), bronze: finish('dark-bronze', 0x4f4b47, 0.6), brick: finish('portal-brick', 0x80584f),
  }, 'concrete', D)
  const W = k.wall([-WU, WV], [-WU, -WV]), E = k.wall([18.5, -42], [18.5, 42])
  const hole = (s0: number, s1: number, z0: number, z1: number, depth: number, sheet = 'window', openTop = false): Hole => ({ s: (s0 + s1) / 2, w: s1 - s0, z0, z1, depth, sheet, openTop })
  /** Mullions in front of a sheet of glass. */
  const bars = (w: Wall, s0: number, s1: number, z0: number, z1: number, d: number, pitch: number, t = 0.05) => {
    if (!D) return
    const n = Math.max(1, Math.round((s1 - s0) / pitch))
    for (let i = 1; i < n; i++) { const s = s0 + ((s1 - s0) * i) / n; w.rect('bronze', s - t, s + t, z0, z1, d + 0.05) }
  }
  /** Tee ribs under a slab, standing out from a wall between depths d0 and d1. */
  const ribs = (w: Wall, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, pitch: number, t = 0.1) => {
    if (!D) return
    const n = Math.round((s1 - s0) / pitch)
    for (let i = 0; i <= n; i++) {
      const s = Math.min(s1 - t, Math.max(s0 + t, s0 + ((s1 - s0) * i) / n))
      w.level('concrete', s - t, s + t, z0, d0, d1, false); w.cross('soffit', s - t, z0, z1, d0, d1, false); w.cross('soffit', s + t, z0, z1, d0, d1, true)
    }
  }

  // ---- Roof bands: a tall one over a low one, with a line of glass set back between them
  const R = box(-U, U, -V, V), ring = (z: number, i = 0) => k.inset(R, i).map(([x, y]): V3 => [x, y, z]), IN = 1.05
  k.parts.concrete.loft([ring(F), ring(T - 0.15)]); k.roof(R, T, DECK, 0.45, 'roof', 0.15)
  k.parts.concrete.loft([ring(LB), ring(LT)])
  k.parts.window.loft([ring(LT, IN), ring(F, IN)])
  k.parts.soffit.loft([ring(F, IN), ring(F)]); k.parts.concrete.loft([ring(LT), ring(LT, IN)])
  // The back of the lower band and the slab over the ribs.
  k.parts.soffit.loft([ring(LB, 0.25), ring(LB)]); k.parts.soffit.loft([ring(SLAB, 0.25), ring(LB, 0.25)])
  k.parts.soffit.cap(ring(SLAB, 0.25), false)

  // ---- Eugene Street: five bays between pairs of fins, cut by long slits
  {
    const s = (v: number) => WV - v, slots = PAIRS.map((p): [number, number] => [s(p + 1.4), s(p - 1.4)]).sort((a, b) => a[0] - b[0])
    let at = 0
    const runs: [number, number][] = []
    for (const [a, b] of slots) { runs.push([at, a]); at = b }
    runs.push([at, W.L])
    runs.forEach(([a, b], i) => {
      if (i === 0 || i === 6) { W.rect('concrete', a, b, 0, SLAB); return }
      const p = a + 0.4, q = b - 0.4, holes = [hole(p, q, 20.6, SLAB, 0.75, 'window', true), hole(p, q, 9.35, 10.45, 0.75)]
      if (i % 2 === 0) holes.push(hole(p, q, 13.9, 15.07, 0.75), hole(p, q, 4.7, 5.87, 0.75))
      if (i !== 3 && i !== 1) holes.push(hole(p, q, 1.9, 3.25, 0.75)) // the north bay's is below the drawn ground
      for (const h of holes) bars(W, p, q, h.z0, h.z1, -0.75, 1.5)
      if (i !== 3) { W.face(a, b, 0, SLAB, holes); return }
      // The entrance bay: a deep brick-lined portal at the head of the steps.
      W.face(a, b, 7.05, SLAB, holes); W.rect('concrete', a, p, 0, 7.05); W.rect('concrete', q, b, 0, 7.05); W.rect('concrete', p, q, 0, 3.1)
      W.level('concrete', p, q, 3.1, -6, 0); W.level('soffit', p, q, 7.05, -6, 0, false); W.rect('window', p, q, 3.1, 7.05, -6)
      W.cross('brick', p, 3.1, 7.05, -6, 0, true); W.cross('brick', q, 3.1, 7.05, -6, 0, false); bars(W, p, q, 3.1, 7.05, -6, 1.7, 0.08)
    })
    // The recesses between the fins, with splayed sides and a window to a storey.
    const back = W.out(-0.55)
    slots.forEach(([a, b], i) => {
      const inner = i === 2 || i === 3, m = 0.25
      const zs = inner ? [[18.05, SLAB], [4.7, 7.85]] : [[18.05, SLAB], [13.6, 16.8], [9.2, 12.2], [4.75, 7.9]]
      back.face(a + m, b - m, 0, SLAB, zs.map(([z0, z1]) => hole(a + m, b - m, z0, z1, 0.3, 'window', z1 === SLAB)))
      k.parts.concrete.quad(W.p(a, 0), W.p(a + m, 0, -0.55), W.p(a + m, SLAB, -0.55), W.p(a, SLAB)); k.parts.concrete.quad(W.p(b - m, 0, -0.55), W.p(b, 0), W.p(b, SLAB), W.p(b - m, SLAB, -0.55))
    })
    ribs(W, 0, W.L, LB + 0.1, SLAB, -0.75, U - WU - 0.25, BAY / 10)
    // Beams from the fins out to the band.
    for (const p of PAIRS) for (const e of [-1.6, 1.6]) { const c = s(p + e); W.level('concrete', c - 0.2, c + 0.2, LB, 0, U - WU - 0.25, false); W.cross('concrete', c - 0.2, LB, SLAB, 0, U - WU - 0.25, false); W.cross('concrete', c + 0.2, LB, SLAB, 0, U - WU - 0.25, true) }
    // GUILFORD COUNTY COURTHOUSE over the portal.
    for (const [word, v0, v1] of [['GUILFORD', 3.3, 1.35], ['COUNTY', 1.0, -0.6], ['COURTHOUSE', -0.95, -3.55]] as [string, number, number][]) {
      const { pen, width } = sign(word), x = (v0 - v1) / width
      strokes(k.parts.bronze, pen.paths, { width: D ? 0.2 : 0.24, depth: D ? 0.08 : 0, flat: !D, place: (a, b, c) => W.p(s(v0) + a * x, 7.98 + b * 0.37, 0.06 + c) })
    }
    // Steps up from the pavement between sloping walls.
    const n = D ? 14 : 5, run = 4.4, h = 3.1
    for (let i = 0; i < n; i++) { const rise = (h - 0.6) / n, z = h - i * rise, d = 0.2 + (run * i) / n, e = 0.2 + (run * (i + 1)) / n; W.level('concrete', s(4.2), s(-4.2), z, i ? d : 0, e); W.rect('soffit', s(4.2), s(-4.2), i < n - 1 ? z - rise : 0, z, e) }
    for (const v of [4.2, -4.6]) {
      const t = 0.4, prof: Pt[] = [[0, 0], [5.2, 0], [5.2, 0.95], [1.0, 3.55], [0, 3.55]]
      const south = k.wall([-WU - 5.2, v], [-WU, v]), north = k.wall([-WU, v + t], [-WU - 5.2, v + t])
      plate(k.parts.concrete, south, prof.map(([a, b]): Pt => [5.2 - a, b]), 0); plate(k.parts.concrete, north, prof, 0)
      for (let i = 1; i < 4; i++) { const [a, z0] = prof[i], [b, z1] = prof[i + 1]; k.parts.concrete.quad(north.p(a, z0, 0), north.p(b, z1, 0), north.p(b, z1, -t), north.p(a, z0, -t)) }
    }
    // The covered ramp beside them.
    k.box(box(-27.2, -25.3, -21.8, -4.9), 2.25, 2.4, 'soffit', 'soffit', true)
    if (D) for (let i = 0; i < 6; i++) for (const u of [-27.1, -25.5]) k.box(box(u, u + 0.1, -21.6 + i * 3.3, -21.5 + i * 3.3), 0, 2.25, 'soffit')
  }

  // ---- South: a great blank block hung over a lower wall
  {
    const S = k.wall([-WU, -WV], [18.5, -WV]), s = (u: number) => u + WU, holes = [hole(s(-23.1), s(-2.4), 9.35, 10.45, 0.4), hole(s(3.4), s(5.6), 9.8, 12.4, 0.8), hole(s(6.5), s(13.1), 9.8, 12.4, 0.8)]
    S.face(0, S.L, 0, SLAB, holes)
    bars(S, s(-23.1), s(-2.4), 9.35, 10.45, -0.4, 1.7); bars(S, s(6.5), s(13.1), 9.8, 12.4, -0.8, 2.2)
    k.box(box(-22.5, 13, -43.9, -WV), 12.6, SLAB, 'concrete', 'concrete'); S.level('soffit', s(-22.5), s(13), 12.6, 0, 1.5, false)
    ribs(S, s(-22.4), s(12.9), 12.45, 12.6, 0, 1.45, 1.2, 0.06); ribs(S, 0, S.L, LB + 0.1, SLAB, 0, V - WV - 0.25, 1.2)
    // A planter with sloping ends under the two tall windows.
    const q = (z: number, i: number): V3[] => [[3.9 + i, -43.9 + i, z], [11.8 - i, -43.9 + i, z], [11.8, -WV, z], [3.9, -WV, z]]
    k.parts.concrete.loft([q(7.9, 0.7), q(8.3, 0), q(9.7, 0)]); k.parts.concrete.cap(q(9.7, 0), true); k.parts.soffit.cap(q(7.9, 0.7), false)
  }

  // ---- North: a block, a line of glass and a parapet, over a dark loggia
  {
    const N = k.wall([18.5, 42], [-WU, 42]), s = (u: number) => 18.5 - u, a = s(18), b = s(-22.5)
    N.rect('concrete', 0, N.L, 0, PLAZA, 0.4); N.level('concrete', 0, N.L, PLAZA, -1.2, 0.4)
    N.rect('window', 0, N.L, PLAZA, 12.5, -1.2); N.level('soffit', 0, N.L, 12.5, -1.2, 0, false); N.rect('window', 0, N.L, 14.05, SLAB); N.level('concrete', 0, a, 14.05, -0.2, 0.4)
    N.block('concrete', a, b, 12.5, 14.05, 0, 1.9, true); N.block('concrete', a, b, 17.2, SLAB, 0, 1.9, true); N.cross('window', a - 0.03, 19.1, SLAB, 0, 1.6, false)
    N.rect('concrete', b, N.L, 0, 17.2, 0.4); N.cross('concrete', b, 7.75, 17.2, 0, 0.4, false)
    bars(N, a, b, PLAZA, 12.5, -1.2, BAY / 4, 0.12); bars(N, a, b, 14.05, 17.2, 0, BAY / 4, 0.1); ribs(N, a, b, LB + 0.1, SLAB, 1.9, V - 42 - 0.25, 1.2)
    N.cross('concrete', b, PLAZA, 12.5, -1.2, 0, false)
    // The west wall's end, thicker than the glass behind.
    k.wall([-22.4, WV], [-WU, WV]).rect('concrete', 0, WU - 22.4, 0, SLAB)
  }

  // ---- Stair towers with round ends, one at each end of the building
  for (const e of [-1, 1]) {
    const n = D ? 10 : 6, r = 1.8, c = e * 47.9, end = (u: number, a0: number) => Array.from({ length: n + 1 }, (_, i): [V3, V3] => { const a = a0 + (Math.PI * i) / n; return [[u + r * Math.cos(a), c + r * Math.sin(a), 0], [Math.cos(a), Math.sin(a), 0]] })
    const p = [...end(12, -Math.PI / 2), ...end(8.5, Math.PI / 2)], up = ([x, y]: V3, z: number): V3 => [x, y, z], C = k.parts.concrete
    p.forEach(([a, na], i) => { const [b, nb] = p[(i + 1) % p.length]; C.tri(up(a, 0), up(b, 0), up(b, T), undefined, undefined, undefined, [na, nb, nb]); C.tri(up(a, 0), up(b, T), up(a, T), undefined, undefined, undefined, [na, nb, na]) })
    const at = (f: number, z: number) => p.map(([a, m]): V3 => [a[0] - m[0] * f, a[1] - m[1] * f, z])
    C.loft([at(0, T), at(0.35, T), at(0.35, T - 0.5)]); k.parts.roof.cap(at(0.35, T - 0.5), true)
    k.box(e > 0 ? box(10.4, 12, 42, 46.3) : box(10.4, 12, -46.3, -42.4), 0, DECK, 'concrete', 'roof')
    // The joint seen in the north tower, near its west end.
    if (D && e > 0) { const q = (a: number): XY => [8.5 + (r + 0.02) * Math.cos(a), c + (r + 0.02) * Math.sin(a)]; k.wall(q(1.99), q(2.11)).rect('soffit', 0, 0.21, 0, T) }
  }

  // ---- The plaza front: five boxes of offices on paired fins, over a loggia
  {
    const s = (v: number) => v + 42
    E.rect('concrete', -0.4, E.L + 0.4, 0, PLAZA, 1.35); E.level('concrete', -0.4, E.L + 0.4, PLAZA, -3.5, 1.35)
    for (const [y, f] of [[-42.4, false], [42.4, true]] as [number, boolean][]) { E.cross('concrete', s(y), 0, PLAZA, 0, 1.35, f) }
    E.rect('window', 0, E.L, 16.55, SLAB)
    const cs = [-2, -1, 0, 1, 2].map((i) => i * BAY)
    // Glass and parapet of the second storey, the loggia below, the entrance bay glazed through both.
    for (const [a, b] of [[0, s(-6.1)], [s(6.1), E.L]] as [number, number][]) {
      E.rect('window', a, b, 13.65, 16.55); E.block('concrete', a, b, 12.2, 13.65, 0, 0.25); E.level('soffit', a, b, 12.2, -3.5, 0.25, false); E.rect('window', a, b, PLAZA, 12.2, -3.5)
      bars(E, a, b, 13.65, 16.55, 0, 1.6); bars(E, a, b, PLAZA, 12.2, -3.5, 2.6, 0.08)
    }
    E.rect('window', s(-6.1), s(6.1), PLAZA, 16.55); bars(E, s(-6.1), s(6.1), PLAZA, 16.55, 0, 1.5, 0.07)
    E.cross('soffit', s(-6.1), PLAZA, 12.2, -3.5, 0, false); E.cross('soffit', s(6.1), PLAZA, 12.2, -3.5, 0, true)
    if (D) for (const z of [10.1, 14.5]) E.rect('bronze', s(-6.1), s(6.1), z, z + 0.1, 0.06)
    E.block('bronze', s(-6), s(6), 12, 12.4, 0, 5.3, true)
    for (const c of cs) {
      const a = s(c - 6.7), b = s(c + 6.7), z = 21.4
      E.block('concrete', a, b, 16.55, z, 0, 4.5); E.level('soffit', a, b, 16.55, 0, 4.5, false)
      // Three panels in front of each box, over its sill.
      for (let i = 0; i < 3; i++) { const p = a + (i * 13.4) / 3 + (i ? 0.13 : 0.05), q = a + ((i + 1) * 13.4) / 3 - (i < 2 ? 0.13 : 0.05); E.block('concrete', p, q, 18.1, z, 4.5, 5.05); E.level('soffit', p, q, 18.1, 4.5, 5.05, false) }
      if (D) E.rect('soffit', a, b, 18.1, z, 4.51)
      ribs(E, a + 0.05, b - 0.05, 16.35, 16.55, 0, 4.4, 1.2, 0.07)
    }
    for (const p of PAIRS) for (const e of [-1.6, 1.6]) { const c = s(p + e); E.block('concrete', c - 0.22, c + 0.22, PLAZA, SLAB, -0.2, 1.35) }
    ribs(E, 0, E.L, LB + 0.1, SLAB, 0, U - 18.5 - 0.25, BAY / 10)
    if (D) for (const d of [2.6, 5.4]) { E.level('concrete', 0, E.L, LB + 0.05, d - 0.12, d + 0.12, false); E.rect('concrete', 0, E.L, LB + 0.05, SLAB, d + 0.12); E.behind('concrete', 0, E.L, LB + 0.05, SLAB, d - 0.12) }
    E.cross('concrete', 0, PLAZA, 12.2, -3.5, 0, true); E.cross('soffit', E.L - 1.2, PLAZA, 12.2, -3.5, 0, false)
    // Corner between the plaza front and the south wall.
    k.wall([18.5, -42.4], [18.5, -42]).rect('concrete', 0, 0.4, 0, SLAB)
  }

  // ---- On the roof: plant room with an open well, chillers and vents
  {
    const z = DECK, top = z + 4.5, wl: XY[] = [[-16.3, -10.4], [-5.2, -10.4], [-5.2, -3.4], [6.3, -3.4], [6.3, 11.5], [-16.3, 11.5]], at = (r: XY[], h: number) => r.map(([x, y]): V3 => [x, y, h])
    k.parts.concrete.loft([at(wl, z), at(wl, top)]); k.lid(wl, top, 'roof')
    k.box(box(-5.2, 6.3, -10.4, -10.1), z, top, 'concrete'); k.box(box(6, 6.3, -10.1, -3.4), z, top, 'concrete')
    k.box(box(-15, -4.5, 23, 25.3), z, z + 2.3, 'soffit'); k.box(box(-1, 10, 23, 25.3), z, z + 2.3, 'soffit')
    if (D) for (const [u, v, a, b] of [[-15, 19.5, 1.5, 3], [-15.3, -18, 1.5, 3.2], [-17, 24.6, 0.9, 1.8], [12.2, 24.6, 0.9, 1.8], [-17.4, -22.9, 0.9, 1.8], [10.7, -22.9, 0.9, 1.8]]) k.box(box(u - a / 2, u + a / 2, v - b / 2, v + b / 2), z, z + 0.9, 'soffit')
  }
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-courthouse-annex', `gso-courthouse-annex${d ? '.detail' : ''}.glb`, 0, 0)
