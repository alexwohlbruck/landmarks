/**
 * Hansahochhaus, Köln: procedural, CC0-1.0.
 * bun generators/cologne-hansahochhaus.ts
 *
 * Jacob Koerfer's clinker tower of 1924-25 on the Hansaring, 17 storeys and 65 m,
 * for a short while the tallest house in Europe. A square shaft with slanting
 * corner piers, a set-back top with triangular-headed windows and four SATURN
 * signs, and round its foot the office block of the same building: four storeys of
 * broad white-framed windows, two attic storeys stepped back above them, and two
 * taller corner blocks on the north side.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -29.6 (the Hansaring
 * front in OSM; model -y looks at the street). Origin 6.95125 50.94905. y = 0 is
 * 49.3 m a.s.l., the pavement on the Hansaring.
 *
 * Tower and block are ONE model: the block (way/26352126) wraps the tower
 * (way/90655214) on three sides and shares its walls. The multi-storey car park
 * north of it (way/90655213, on the site of the lost cinema) is a building of its own.
 *
 * Measured:
 * - plan: OSM outlines, checked on the NRW orthophoto (tower top 15.5 x 17 m);
 * - heights: NRW surface model: shaft 55.2, tower roof 62.4, parapet 65.2, roof
 *   house 66; block 21.1 / 23.6 / 26.3, corner blocks 29.5, the low part by the
 *   railway 6.4, courts at 7;
 * - window columns, storeys and widths: photos a, h and e rectified with cameras
 *   fitted to 10 to 12 known corners each (mostly within 5 px; e within 13 px).
 * Estimated: depth of the window reveals; the windows in the courts; one attic
 * group on the railway side that a signal mast hides (it repeats its neighbours);
 * the bays behind the loading arcade; sizes of roof plant, dishes and aerials.
 * Invented: which windows are lit.
 * Left out: hotel and shop signs (tenants change), the light tubes' cables, rails,
 * the carved heads' features (plain blocks), the five lost figures of the continents.
 *
 * Night: photo m of the KölnTurm set (2016) shows the four roof signs lit, red then,
 * while by day they are white. A `neon` sign keeps its day colour, so they glow white.
 * Photo b (2023) is the latest that shows them in place.
 *
 * Sources: OpenStreetMap (ODbL); Geobasis NRW surface model, bare earth and
 * orthophoto, dl-de/zero-2-0 (https://www.wcs.nrw.de/geobasis/wcs_nw_dom,
 * https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, https://www.wms.nrw.de/geobasis/wms_nw_dop);
 * https://de.wikipedia.org/wiki/Hansahochhaus (storeys, height, dates, sign since 1993).
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * a Hansahochhaus_Köln_Hansaring_97.jpg, HOWI - Horsch, Willy, CC BY 3.0 (south-west)
 * b Hansahochhaus,_Köln-7259.jpg, Raimond Spekking, CC BY-SA 4.0 (2023)
 * c Köln_-_Hansahochhaus.jpg, Hermann.Kl2019, CC BY-SA 4.0 (south-east, from below)
 * e Hansahochhaus_aus_der_Vogelperspektive.JPG, Coldrerio, CC BY-SA 3.0 de (north-west, from the air)
 * g 14-02-16_Saturn_building_Cologne_01.jpg, Achim Raschka, CC BY-SA 4.0 (south-west, details)
 * h Haltepunkt_Köln_Hansaring_und_Hansahochhaus-3938.jpg, Raimond Spekking, CC BY-SA 4.0 (north-east)
 * i Hansahochhaus_Köln,_DB-Werk_Köln_Betriebsbahnhof,_Haltepunkt_Köln_Hansaring-7747.jpg, Raimond Spekking, CC BY-SA 4.0 (south, straight on)
 * j Saturn_Gebäude_Hansaring.jpg, Geolina163, CC BY-SA 4.0 (north-west, the top)
 * m Colonius_und_KölnTurm_in_der_Abenddämmerung-2036.jpg, Raimond Spekking, CC BY-SA 4.0 (dusk)
 * Look-only: none.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { lettering } from './block-letters'
import { closeUp, roomFor } from './close-backs'

const ID = 'cologne-hansahochhaus'
type P2 = [number, number]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** A flat convex polygon turned to face `n`. */
function face(p: Part, q: V3[], n: V3) {
  for (let k = 1; k + 1 < q.length; k++) {
    const c = cross(sub(q[k], q[0]), sub(q[k + 1], q[0]))
    if (Math.hypot(...c) < 1e-5) continue
    if (dot(c, n) < 0) p.tri(q[0], q[k + 1], q[k]); else p.tri(q[0], q[k], q[k + 1])
  }
}
/** An upright prism over a convex plan. */
function prism(p: Part, q: P2[], z0: number, z1: number, top = true, bottom = true) {
  const c = q.reduce((s, v) => [s[0] + v[0] / q.length, s[1] + v[1] / q.length] as P2, [0, 0] as P2)
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length], m: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0], n: V3 = [b[1] - a[1], a[0] - b[0], 0]
    face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], dot(n, m) < 0 ? [-n[0], -n[1], 0] : n)
  })
  if (top) face(p, q.map((v) => [...v, z1] as V3), UP)
  if (bottom) face(p, q.map((v) => [...v, z0] as V3), DOWN)
}
const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

// ── Heights ──
const LIFT = 0.4, O = 21.1, A1 = 23.6, A2 = 26.3, BLOCK = 29.5, YARD = 6.4, COURT = 7
const SHAFT = 55.2, LEDGE = 63.2, TOP = 65.2, DECK = 62.4
/** Window heads of the four full storeys, and the tower's fourteen rows. */
const ROWS = [19.35, 15.85, 12.35, 8.85], HIGH = 2.3
const TROW = (k: number) => 52.3 - 3.27 * k

type Kind = 'rect' | 'point' | 'arch' | 'dark'
/** An opening: middle and width along the wall, sill and head, lights. */
type Hole = { s: number; w: number; z0: number; z1: number; n: number; kind: Kind }

function build(hi: boolean): { part: Part; material: MaterialSpec }[] {
  const clinker = new Part(), stone = new Part(), roof = new Part(), glass = new Part(), lit = new Part(), neon = new Part()
  let seed = 4711
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  const brick = clinker
  /** A wall from a to b (outside on the right) with real holes; holes that share a sill form a row. */
  function wall(a: P2, b: P2, z0: number, z1: number, holes: Hole[] = [], brick = clinker) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: V3 = [d[1], -d[0], 0]
    const at = (s: number, z: number, i = 0): V3 => [a[0] + d[0] * s - n[0] * i, a[1] + d[1] * s - n[1] * i, z]
    const flat = (p: Part, q: P2[], i = 0) => face(p, q.map(([s, z]) => at(s, z, i)), n)
    const box = (p: Part, s0: number, s1: number, y0: number, y1: number) => flat(p, [[s0, y0], [s1, y0], [s1, y1], [s0, y1]])
    const R: V3 = [d[0], d[1], 0], Lf: V3 = [-d[0], -d[1], 0]
    /** A strip from edge (s0,y0) to (s1,y1) running from depth i0 to i1. */
    const run = (p: Part, s0: number, y0: number, s1: number, y1: number, i0: number, i1: number, m: V3) => face(p, [at(s0, y0, i0), at(s1, y1, i0), at(s1, y1, i1), at(s0, y0, i1)], m)
    const sills = [...new Set(holes.map((h) => h.z0))].sort((x, y) => x - y)
    let z = z0
    if (!hi) { // the low model lays its windows on the wall: a white field and the dark lights before it
      for (const h of holes) if (h.kind === 'rect' || h.kind === 'point') plain(h)
      holes = holes.filter((h) => h.kind === 'arch' || h.kind === 'dark')
    }
    for (const sill of sills) {
      const row = holes.filter((h) => h.z0 === sill).sort((x, y) => x.s - y.s)
      if (!row.length) continue
      const head = Math.max(...row.map((h) => h.z1))
      if (sill > z + 0.01) box(brick, 0, L, z, sill)
      let s = 0
      for (const h of row) {
        box(brick, s, h.s - h.w / 2, sill, head)
        if (h.z1 < head - 0.01) box(brick, h.s - h.w / 2, h.s + h.w / 2, h.z1, head)
        s = h.s + h.w / 2
      }
      box(brick, s, L, sill, head)
      z = head
      for (const h of row) opening(h)
    }
    if (z1 > z + 0.01) box(brick, 0, L, z, z1)

    function plain(h: Hole) {
      const N = Math.min(3, h.n), p = h.w / N, s0 = h.s - h.w / 2, pane = rnd() < 0.26 ? lit : glass, F = 0.17, W = -0.07, G = -0.14
      if (h.kind === 'rect') {
        flat(stone, [[s0, h.z0], [s0 + h.w, h.z0], [s0 + h.w, h.z1], [s0, h.z1]], W)
        for (let i = 0; i < N; i++) flat(pane, [[s0 + i * p + F, h.z0 + F], [s0 + (i + 1) * p - F, h.z0 + F], [s0 + (i + 1) * p - F, h.z1 - F], [s0 + i * p + F, h.z1 - F]], G)
      } else for (let i = 0; i < N; i++) {
        const l = s0 + i * p, e = h.z1 - 0.6
        flat(stone, [[l, h.z0], [l + p, h.z0], [l + p, e], [l + p / 2, h.z1], [l, e]], W)
        flat(pane, [[l + F, h.z0], [l + p - F, h.z0], [l + p - F, e], [l + p / 2, h.z1 - 0.3], [l + F, e]], G)
      }
    }
    function opening(h: Hole) {
      const s0 = h.s - h.w / 2, s1 = h.s + h.w / 2, pane = h.kind === 'dark' ? glass : rnd() < 0.26 ? lit : glass
      if (h.kind === 'dark') { // a plain deep recess: arcade bays and doors
        const D = 0.9
        flat(glass, [[s0, h.z0], [s1, h.z0], [s1, h.z1], [s0, h.z1]], D)
        run(stone, s0, h.z0, s0, h.z1, 0, D, R); run(stone, s1, h.z0, s1, h.z1, 0, D, Lf); run(stone, s0, h.z1, s1, h.z1, 0, D, DOWN); run(stone, s0, h.z0, s1, h.z0, 0, D, UP)
        return
      }
      if (h.kind === 'rect') {
        const D = hi ? 0.26 : 0.3, F = hi ? 0.13 : 0, out = hi ? -0.07 : 0
        flat(pane, [[s0, h.z0], [s1, h.z0], [s1, h.z1], [s0, h.z1]], D)
        run(stone, s0 + F, h.z0, s0 + F, h.z1, out, D, R); run(stone, s1 - F, h.z0, s1 - F, h.z1, out, D, Lf)
        run(stone, s0, h.z1 - F, s1, h.z1 - F, out, D, DOWN); run(stone, s0, h.z0 + F, s1, h.z0 + F, out, D, UP)
        if (hi) { // the frame stands 7 cm out of the brick, with closed outer edges
          const y0 = h.z0, y1 = h.z1
          flat(stone, [[s0, y0], [s1, y0], [s1 - F, y0 + F], [s0 + F, y0 + F]], out); flat(stone, [[s0, y1], [s1, y1], [s1 - F, y1 - F], [s0 + F, y1 - F]], out)
          flat(stone, [[s0, y0], [s0 + F, y0 + F], [s0 + F, y1 - F], [s0, y1]], out); flat(stone, [[s1, y0], [s1 - F, y0 + F], [s1 - F, y1 - F], [s1, y1]], out)
          run(stone, s0, y0, s0, y1, out, 0, Lf); run(stone, s1, y0, s1, y1, out, 0, R); run(stone, s0, y1, s1, y1, out, 0, UP); run(stone, s0, y0, s1, y0, out, 0, DOWN)
        }
        const m = hi ? 0.08 : 0.13, f = hi ? 0.02 : 0.06, N = hi ? h.n : Math.min(3, h.n)
        for (let i = 1; i < N; i++) {
          const c = s0 + F + ((h.w - 2 * F) * i) / N
          flat(stone, [[c - m, h.z0 + F], [c + m, h.z0 + F], [c + m, h.z1 - F], [c - m, h.z1 - F]], f)
          if (hi) { run(stone, c - m, h.z0 + F, c - m, h.z1 - F, f, D, Lf); run(stone, c + m, h.z0 + F, c + m, h.z1 - F, f, D, R) }
        }
        return
      }
      if (h.kind === 'point') { // a row of triangular-headed lights in a zigzag white frame
        const N = hi ? h.n : Math.min(3, h.n), p = h.w / N, rise = hi ? p * 0.78 : 0.55, e = h.z1 - rise, D = hi ? 0.22 : 0.25, F = hi ? 0.1 : 0.14, out = hi ? -0.07 : 0
        flat(pane, [[s0, h.z0], [s1, h.z0], [s1, h.z1], [s0, h.z1]], D)
        for (let i = 0; i < N; i++) {
          const l = s0 + i * p, r = l + p, c = l + p / 2, k = F * 1.5
          flat(brick, [[l, e], [c, h.z1], [l, h.z1]]); flat(brick, [[r, e], [r, h.z1], [c, h.z1]])
          const o: P2[] = [[l, h.z0], [l, e], [c, h.z1], [r, e], [r, h.z0]], q: P2[] = [[l + F, h.z0], [l + F, e - F * 0.3], [c, h.z1 - k], [r - F, e - F * 0.3], [r - F, h.z0]]
          for (let j = 0; j < 4; j++) {
            flat(stone, [o[j], o[j + 1], q[j + 1], q[j]], out)
            const slope = j === 1 || j === 2, m: V3 = j === 0 ? R : j === 3 ? Lf : DOWN
            if (hi || slope) run(stone, ...q[j], ...q[j + 1], out, D, m)
            if (hi && slope) run(stone, ...o[j], ...o[j + 1], out, 0, UP)
          }
        }
        if (hi) { run(stone, s0, h.z0, s0, e, out, 0, Lf); run(stone, s1, h.z0, s1, e, out, 0, R); run(stone, s0, h.z0, s1, h.z0, out, D, UP); run(stone, s0, h.z0, s1, h.z0, out, 0, DOWN) }
        else { run(stone, s0, h.z0, s1, h.z0, 0, D, UP); run(stone, s0, h.z0, s0, e, 0, D, R); run(stone, s1, h.z0, s1, e, 0, D, Lf) }
        return
      }
      // a shop front under a flat pointed arch
      const e = h.z1 - 1, D = hi ? 0.45 : 0.35, c = h.s, m = hi ? 0.07 : 0.1
      flat(brick, [[s0, e], [c, h.z1], [s0, h.z1]]); flat(brick, [[s1, e], [s1, h.z1], [c, h.z1]])
      flat(lit, [[s0, h.z0], [s1, h.z0], [s1, 3]], D); flat(lit, [[s0, h.z0], [s1, 3], [s0, 3]], D)
      flat(glass, [[s0, 3], [s1, 3], [s1, e], [c, h.z1], [s0, e]], D)
      run(brick, s0, h.z0, s0, e, 0, D, R); run(brick, s1, h.z0, s1, e, 0, D, Lf); run(brick, s0, e, c, h.z1, 0, D, DOWN); run(brick, c, h.z1, s1, e, 0, D, DOWN)
      run(roof, s0, h.z0, s1, h.z0, 0, D, UP)
      if (!hi) return
      const bar = (x0: number, x1: number, y0: number, y1: number) => { const f = D - 0.12
        flat(roof, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], f); run(roof, x0, y0, x0, y1, f, D, Lf); run(roof, x1, y0, x1, y1, f, D, R); run(roof, x0, y1, x1, y1, f, D, UP); run(roof, x0, y0, x1, y0, f, D, DOWN) }
      bar(s0, s1, 2.88, 3.12); for (const t of [1 / 3, 2 / 3]) { bar(s0 + h.w * t - m, s0 + h.w * t + m, h.z0, 2.88); bar(s0 + h.w * t - m, s0 + h.w * t + m, 3.12, e + 0.3) }
      // the carved head at the arch's point
      const K = 0.18, y0 = h.z1 + 0.12, y1 = y0 + 0.5
      flat(brick, [[c - K, y0], [c + K, y0], [c + K, y1], [c - K, y1]], -0.3)
      run(brick, c - K, y0, c - K, y1, -0.3, 0, Lf); run(brick, c + K, y0, c + K, y1, -0.3, 0, R); run(brick, c - K, y1, c + K, y1, -0.3, 0, UP); run(brick, c - K, y0, c + K, y0, -0.3, 0, DOWN)
    }
  }
  /** Move an open chain of right-angled corners inwards (to the left) by m. */
  function inset(c: P2[], m: number): P2[] {
    return c.map((v, i) => {
      const p = c[i - 1] ?? [2 * v[0] - c[i + 1][0], 2 * v[1] - c[i + 1][1]], q = c[i + 1] ?? [2 * v[0] - p[0], 2 * v[1] - p[1]]
      const n = (a: P2, b: P2) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
      const u = n(p, v), w = n(v, q), g = 1 + u[0] * w[0] + u[1] * w[1]
      return [v[0] + (m * (u[0] + w[0])) / g, v[1] + (m * (u[1] + w[1])) / g] as P2
    })
  }
  /** A flat band between two chains. */
  const band = (p: Part, a: P2[], b: P2[], z: number, n = UP) => a.slice(1).forEach((_, i) => face(p, [[...a[i], z], [...a[i + 1], z], [...b[i + 1], z], [...b[i], z]], n))
  /** The upright face of a chain; `inner` turns it to the inside. */
  const skin = (p: Part, a: P2[], z0: number, z1: number, inner = false) => a.slice(1).forEach((b, i) => { const s = inner ? -1 : 1; face(p, [[...a[i], z0], [...b, z0], [...b, z1], [...a[i], z1]], [s * (b[1] - a[i][1]), s * (a[i][0] - b[0]), 0]) })
  /** A coping: it stands out by 0.12 over the wall line `c`, `t` thick, `w` wide, with an inner side down to `floor`. */
  function coping(c: P2[], top: number, w: number, floor: number) {
    const t = hi ? 0.18 : 0.25, o = inset(c, -0.12), i = inset(c, w)
    skin(roof, o, top - t, top); band(roof, o, i, top); band(roof, o, c, top - t, DOWN)
    if (floor < top) skin(roof, i, floor, top, true)
  }
  /** The slanting pier on an outer corner; (dx, dy) points outwards along the diagonal. */
  function pier(c: P2, dx: number, dy: number, top: number, z0 = 0, k = 1) {
    const h = Math.SQRT1_2, u: P2 = [dx * h, dy * h], v: P2 = [-u[1], u[0]], q = (o: number, w: number, i = -0.7) => [[i, -w], [o, -w], [o, w], [i, w]].map(([a, b]) => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b] as P2)
    prism(brick, q(0.5 * k, 0.62 * k), z0, top, false, false)
    prism(roof, q(0.5 * k + 0.12, 0.62 * k + 0.12, -0.95), top - 0.12, top + 0.14)
  }
  const row = (list: [number, number, number][], z0: number, z1: number, kind: Kind): Hole[] => list.map(([s, w, n]) => ({ s, w, n, z0, z1, kind }))
  const rows = (list: [number, number, number][], heads = ROWS, high = HIGH) => heads.flatMap((z) => row(list, z - high, z, 'rect'))
  const groups = (list: [number, number][], z: number) => row(list.map(([s, n]) => [s, n * 0.71, n]), z, z + 1.4, 'point')
  const arches = (at: number[], w: number) => row(at.map((s) => [s, w, 1]), 0.3, 5, 'arch')

  // ── The block's stepped walls: west of the tower, and east of it round to the north ──
  const PLINTH = 0
  const C1: P2[] = [[-26.3, 18.7], [-37, 18.7], [-37, -18.2], [7.6, -18.2]], C2: P2[] = [[25.4, -18.2], [31.7, -18.2], [31.7, 6.8], [25.2, 6.8], [25.2, 19], [13.4, 19]]
  const S1 = Array.from({ length: 8 }, (_, k) => 3.1 + 5.43 * k), WE = [3.2, 9.15, 15.1, 21.1, 27.2, 33.1]
  const w5 = (l: number[], w = 3.8): [number, number, number][] => l.map((s) => [s, w, 5])
  const outer: [P2, P2, Hole[]][] = [
    [C1[0], C1[1], rows([[3.3, 3, 4], [7.9, 3, 4]])],
    [C1[1], C1[2], [...rows([[3.2, 3.2, 5], ...w5(WE.slice(1))]), ...arches(WE, 3.9)]],
    [C1[2], C1[3], [...rows(w5(S1)), ...arches(S1.slice(0, 7), 3.9), ...row([[S1[7], 2.6, 1]], 0.3, 3.4, 'dark')]],
    [C2[0], C2[1], [...rows([[3.4, 3.9, 5]]), ...arches([3.4], 3)]],
    [C2[1], C2[2], rows([[3.55, 2.7, 4], ...w5([10.05, 16.05, 22.1], 3.7)])],
    [C2[2], C2[3], rows([[4, 2.25, 4]])],
    [C2[3], C2[4], rows(w5([2.75, 8.85]))],
    [C2[4], C2[5], rows(w5([4, 9.6], 3.4))],
  ]
  for (const [a, b, h] of outer) wall(a, b, PLINTH, O, h)
  const inA = (l: [number, number][], m: number) => l.map(([s, n]) => [s - m, n] as [number, number])
  const attic1: [number, number][][] = [
    [[3.2, 5], [8.3, 3]], [[3.5, 3], [8.9, 5], [14.9, 5], [20.9, 5], [26.9, 5], [32.2, 3]], S1.map((s, k) => [s + (k ? 0 : 0.5), k ? 5 : 3]),
    [[3.4, 3]], [[4.6, 3], [10.8, 5], [16.6, 5], [22.2, 3]], [[2.9, 3]], [[3.2, 5], [8.7, 3]], [[2.7, 3], [7.7, 5]],
  ]
  const attic2: Hole[][] = [
    rows([[4.8, 1.1, 1], [8.4, 1.1, 1]], [25.4], 1.5),
    [...rows([3.6, 6.8, 9.7, 12.7, 15.6, 18.9, 21.7].map((s) => [s - 2.9, 1.1, 1]), [25.4], 1.5).map((h) => ({ ...h, z0: 23.9 })), ...groups([[21.7, 3], [24.5, 3], [28.1, 3]], 23.9)],
    groups(S1.map((s, k) => [s - 2.9 + (k ? 0 : 1.2), k ? 5 : 2] as [number, number]), 23.9),
    groups([[2.2, 2]], 23.9), groups([[2.4, 2], [7.2, 5], [13, 5], [18, 2]], 23.9), groups([[1.8, 2], [4.6, 2]], 23.9),
    [...row([[4.6, 4, 6]], 23.9, 25.3, 'rect'), ...groups([[9.5, 2]], 23.9)], [...row([[5.6, 3, 5]], 23.9, 25.3, 'rect'), ...groups([[1.6, 2]], 23.9)],
  ]
  // the last chain point sits on a tower or block wall, so the insets keep their ends there
  const ends = (c: P2[], m: number) => inset(c, m).map((v, i, l) => (i === 0 ? (Math.abs(c[0][0] - c[1][0]) > 1 ? [c[0][0], v[1]] : v) : i === l.length - 1 ? [c[i][0], v[1]] : v) as P2)
  ;[C1, C2].forEach((c, ci) => {
    const a1 = ends(c, 0.7), a2 = ends(c, 2.6), o = ci * 3
    coping(c, O + 0.05, 0.75, O + 0.05)
    a1.slice(1).forEach((b, i) => wall(a1[i], b, O, A1 - 0.1, groups(inA(attic1[o + i], i ? 0.7 : 0), 21.35).filter((h) => h.s < Math.hypot(b[0] - a1[i][0], b[1] - a1[i][1]) - h.w / 2)))
    coping(a1, A1, 0.4, A1 - 0.55)
    band(roof, ends(c, 1.05), a2, A1 - 0.55)
    a2.slice(1).forEach((b, i) => { const L = Math.hypot(b[0] - a2[i][0], b[1] - a2[i][1]); wall(a2[i], b, A1 - 0.55, A2 - 0.2, !hi ? [] : attic2[o + i].filter((h) => h.s > h.w / 2 + 0.1 && h.s < L - h.w / 2 - 0.1)) })
    // the eave
    const e = ends(c, 2.25)
    skin(roof, e, A2 - 0.28, A2); band(roof, e, a2, A2 - 0.28, DOWN)
  })
  pier([-37, -18.2], -1, -1, O + 0.1); pier([-37, 18.7], -1, 1, O + 0.1); pier([31.7, -18.2], 1, -1, O + 0.1, 0, 0.85); pier([31.7, 6.8], 1, 1, O + 0.1, 0, 0.6); pier([25.2, 19], 1, 1, O + 0.1, 0, 0.6)
  if (hi) {
    // the light tube along the street fronts, broken where the shop sign was
    const bar = (q: P2[]) => prism(stone, q, 9.42, 9.62)
    bar(rect(-36.4, -19.2, -18.36, -18.19)); bar(rect(-11, 6.4, -18.36, -18.19)); bar(rect(-37.16, -36.99, 4.5, 17.6)); bar(rect(-37.16, -36.99, -17.4, -3.2))
    // glass canopies over the shop fronts, ridged like the arches
    const canopy = (x: number, y: number, dx: number, dy: number) => { // (dx, dy) out of the wall
      const at = (s: number, o: number, z: number): V3 => [x + dx * o - dy * s, y + dy * o + dx * s, z]
      for (const s of [-1, 1]) {
        const q = [at(0, 0.05, 4.95), at(0, 1.7, 4.45), at(s * 2.25, 1.7, 3.45), at(s * 2.25, 0.05, 3.95)], n: V3 = [-dy * s * 0.4 + dx * 0.3, dx * s * 0.4 + dy * 0.3, 1]
        face(glass, q, n); face(glass, q.map((v) => [v[0], v[1], v[2] - 0.08] as V3), [-n[0], -n[1], -1])
        for (const t of [0, 0.5, 1]) { // steel ribs
          const a = at(s * 2.25 * t, 0.05, 5.05 - t), b = at(s * 2.25 * t, 1.78, 4.55 - t), w = 0.05
          const r = (v: V3, k: number, h: number): V3 => [v[0] - dy * k * w, v[1] + dx * k * w, v[2] + h]
          face(roof, [r(a, -1, 0), r(a, 1, 0), r(b, 1, 0), r(b, -1, 0)], UP); face(roof, [r(a, -1, -0.24), r(a, 1, -0.24), r(b, 1, -0.24), r(b, -1, -0.24)], DOWN)
          for (const k of [-1, 1]) face(roof, [r(a, k, 0), r(b, k, 0), r(b, k, -0.24), r(a, k, -0.24)], [-dy * k, dx * k, 0])
          face(roof, [r(b, -1, 0), r(b, 1, 0), r(b, 1, -0.24), r(b, -1, -0.24)], [dx, dy, 0])
        }
      }
    }
    for (const s of S1.slice(0, 7)) canopy(-37 + s, -18.2, 0, -1)
    for (const s of WE) canopy(-37, 18.7 - s, -1, 0)
    // the hotel door's small gabled hood
    const x = -37 + S1[7]
    for (const s of [-1, 1]) { const q: V3[] = [[x, -18.19, 4.5], [x, -19.3, 4.5], [x + s * 1.75, -19.3, 3.8], [x + s * 1.75, -18.19, 3.8]]; face(roof, q, [s * 0.4, 0, 1]); face(roof, q.map((v) => [v[0], v[1], v[2] - 0.2] as V3), [-s * 0.4, 0, -1]); face(roof, [q[1], q[2], [q[2][0], q[2][1], q[2][2] - 0.2], [x, -19.3, 4.3]], [0, -1, 0]); face(roof, [q[2], q[3], [q[3][0], q[3][1], 3.6], [q[2][0], q[2][1], 3.6]], [s, 0, 0]) }
  }

  // ── The north side with its two taller blocks and the loading arcade over the car park's deck ──
  const NX = [8.4, 14.2, 20, 25.7, 31.5], heads = [25.3, 22.3, 19.35, 15.85]
  const slim = (at: number) => rows([[at, 1.8, 2]], [...heads, 12.35], 2.2)
  wall([13.4, 21.7], [8.4, 21.7], 0, A2 + 0.5, slim(2.5)); wall([-21.4, 21.7], [-26.3, 21.7], 0, A2 + 0.5, slim(1.8))
  wall([8.4, 21.7], [-21.4, 21.7], 0, A2 + 0.5, [...rows(NX.map((s) => [s - 5, 4, 5] as [number, number, number]), heads, 2.2), ...row(NX.map((s) => [s - 5, 4.9, 1]), 8, 11.7, 'dark')])
  for (const [x0, x1, far] of [[5.9, 13.4, 1], [-26.3, -19.2, -1]]) {
    const y0 = 11.8, y1 = 21.7, z0 = A2 + 0.5
    wall([x1, y1], [x0, y1], z0, BLOCK - 0.1, groups([[far > 0 ? 2.5 : 4, 2]], 27.1))
    const E: Hole[] = groups([[far > 0 ? 5.7 : 4.3, 2]], 27)
    if (far > 0) {
      wall([x1, 19], [x1, y1], 0, z0); wall([x1, y0], [x1, 19], O, z0)
      wall([x1, y0], [x1, y1], z0, BLOCK - 0.1, E); wall([x0, y1], [x0, y0], A2, BLOCK - 0.1)
    } else {
      wall([x0, y1], [x0, 18.7], 0, z0); wall([x0, 18.7], [x0, y0], O, z0)
      wall([x0, y1], [x0, y0], z0, BLOCK - 0.1, E); wall([x1, y0], [x1, y1], A2, BLOCK - 0.1)
    }
    wall([x0, y0], [x1, y0], A2, BLOCK - 0.1)
    const q = rect(x0, x1, y0, y1), ring = [...q, q[0]] as P2[], o = rect(x0 - 0.12, x1 + 0.12, y0 - 0.12, y1 + 0.12), i = rect(x0 + 0.35, x1 - 0.35, y0 + 0.35, y1 - 0.35)
    const loop = (l: P2[]) => [...l, l[0]] as P2[]
    skin(roof, loop(o), BLOCK - 0.25, BLOCK); band(roof, loop(o), loop(i), BLOCK); band(roof, loop(o), ring, BLOCK - 0.25, DOWN); skin(roof, loop(i), BLOCK - 0.4, BLOCK, true)
    face(roof, i.map((v) => [...v, BLOCK - 0.4] as V3), UP)
  }
  { // the parapet between the blocks, and the slatted screen that hides the plant behind it
    const c: P2[] = [[5.9, 21.7], [-19.2, 21.7]]
    const o = c.map((v) => [v[0], v[1] + 0.12] as P2), i = c.map((v) => [v[0], v[1] - 0.45] as P2)
    skin(roof, o, A2 + 0.32, A2 + 0.55); band(roof, o, i, A2 + 0.55); band(roof, o, c, A2 + 0.32, DOWN); skin(roof, i, A2, A2 + 0.55, true)
    prism(roof, rect(-18.4, 2.6, 17.3, 19), A2, 28.9, true, false)
    if (hi) for (let k = 0; k <= 14; k++) { const x = -18.4 + 1.5 * k; prism(roof, rect(x - 0.07, x + 0.07, 18.9, 19.2), A2, 29.05); prism(roof, rect(x - 0.07, x + 0.07, 17.1, 17.4), A2, 29.05) }
  }

  // ── Roofs round the two courts ──
  const W0 = -22.2, W1 = -15, V0 = -5, V1 = 4.7, K0 = -4, K1 = 10.2, J0 = 0.9, J1 = 5.4
  for (const [x0, x1, y0, y1] of [
    [-34.75, W0, -15.95, 16.45], [W0, W1, -15.95, V0], [W0, W1, V1, 16.45], [W1, K0, -15.95, 16.45], [K0, 7.7, -15.95, J0], [K0, K1, J1, 16.45], [7.7, K1, 0, J0], [K1, 22.95, 0, 16.45], [13.4, 22.95, 16.45, 16.75], [22.95, 29.45, 0, 4.55], [25.3, 29.45, -15.95, 0],
    [-26.3, 13.4, 16.45, 21.4],
  ] as number[][]) face(roof, rect(x0, x1, y0, y1).map((v) => [...v, A2] as V3), UP)
  for (const [x0, x1, y0, y1] of [[W0, W1, V0, V1], [K0, K1, J0, J1]]) {
    const q = rect(x0, x1, y0, y1)
    q.forEach((a, i) => { // white rendered court walls, seen from inside
      const b = q[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      const N = Math.max(1, Math.floor(l / 3.6))
      wall(b, a, COURT, A2, hi ? row(Array.from({ length: N }, (_, k) => [(l * (k + 0.5)) / N, 2.6, 4]), 22.8, 24.9, 'rect') : [], stone)
    })
    face(roof, q.map((v) => [...v, COURT] as V3), UP)
  }
  // plant on the roof by the tower (photos a, e)
  prism(roof, rect(1.2, 6, -14.6, -12.4), A2, A2 + 1.1, true, false); prism(roof, rect(3.4, 6.4, -5.4, -2.6), A2, A2 + 0.9, true, false)

  // ── The low part by the railway, its roof level with the tracks ──
  wall([31.7, -18.2], [37.6, -18.2], 0, YARD - 0.1, arches([3], 3)); wall([37.6, -18.2], [37.6, 6.8], 0, YARD - 0.1); wall([37.6, 6.8], [30.5, 6.8], 0, YARD - 0.1); wall([30.5, 6.8], [30.5, 19.1], 0, YARD - 0.1); wall([30.5, 19.1], [25.2, 19.1], 0, YARD - 0.1)
  { const c: P2[] = [[31.7, -18.2], [37.6, -18.2], [37.6, 6.8], [30.5, 6.8], [30.5, 19.1], [25.2, 19.1]]
    coping(c, YARD + 0.1, 0.35, YARD - 0.3); face(roof, rect(31.7, 37.25, -17.85, 6.45).map((v) => [...v, YARD - 0.3] as V3), UP); face(roof, rect(25.2, 30.15, 6.45, 18.75).map((v) => [...v, YARD - 0.3] as V3), UP) }

  // ── The tower ──
  const X0 = 7.6, X1 = 25.4, Y0 = -19.5, Y1 = 0.1
  const col = (l: [number, number, number][], k: number) => rows(l, Array.from({ length: k }, (_, i) => TROW(i)), 2.1)
  const wide: [number, number, number][] = [[4.0, 2.3, 3], [9.05, 3, 4], [14.15, 2.3, 3]]
  wall([X0, Y0], [X1, Y0], 0, SHAFT - 0.1, [...col(wide, 14), ...arches([4, 9.05, 14.15], 3.3)])
  wall([X1, Y0], [X1, Y1], 0, SHAFT - 0.1, col([[4.8, 2.3, 3], [9.9, 3, 4], [15, 2.3, 3]], 8))
  wall([X1, Y1], [X0, Y1], COURT, SHAFT - 0.1, col([[4.6, 1.55, 2], [9.05, 3, 4], [13.35, 1.55, 2]], 8))
  wall([X0, Y1], [X0, Y0], 0, SHAFT - 0.1, col([[5, 2.3, 3], [10, 3, 4], [15, 2.3, 3]], 8))
  if (hi) for (let k = 0; k < 8; k++) prism(glass, rect(23.25, 23.55, Y1 - 0.2, Y1 + 0.08), TROW(k) - 2.6, TROW(k) - 1.6) // the stair's slits
  for (const [x, y, dx, dy] of [[X0, Y0, -1, -1], [X1, Y0, 1, -1], [X1, Y1, 1, 1], [X0, Y1, -1, 1]]) pier([x, y], dx, dy, SHAFT + 0.05, x === X0 && y === Y1 ? O : 0)
  const loop = (l: P2[]) => [...l, l[0]] as P2[], ring = (x0: number, x1: number, y0: number, y1: number) => loop(rect(x0, x1, y0, y1)), RO = (m: number) => ring(X0 + m, X1 - m, Y0 + m, Y1 - m)
  skin(roof, RO(-0.12), SHAFT - 0.12, SHAFT + 0.06); band(roof, RO(-0.12), RO(0.45), SHAFT + 0.06); band(roof, RO(-0.12), RO(0), SHAFT - 0.12, DOWN); skin(roof, RO(0.45), 54.4, SHAFT + 0.06, true)
  const T0 = 8.75, T1 = 24.25, U0 = -18.2, U1 = -1.2, RT = (m: number) => ring(T0 + m, T1 - m, U0 + m, U1 - m)
  band(roof, RO(0.45), RT(0), 54.4)
  const stage = RT(0), attic = RT(0.3)
  for (let i = 0; i < 4; i++) {
    const [a, b] = [stage[i], stage[i + 1]], [c, d] = [attic[i], attic[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = L / 2, g = 4.2
    wall(a, b, 54.4, LEDGE - 0.1, [...row([[m - g, 1.6, 2], [m, 2.3, 3], [m + g, 1.6, 2]], 55.05, 56.85, 'rect'), ...row([[m - g, 1.5, 2], [m, 2.25, 3], [m + g, 1.5, 2]], 57.95, 60, 'point')])
    const l = Math.hypot(d[0] - c[0], d[1] - c[1]) / 2
    wall(c, d, LEDGE, TOP - 0.1, groups([[l - 4.8, 3], [l, 5], [l + 4.8, 3]], LEDGE + 0.2))
    // the sign: letters 2.4 m high on a dark frame, 0.8 m off the wall
    const e: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: P2 = [e[1], -e[0]], P = (s: number, o: number, z: number): V3 => [a[0] + e[0] * s + n[0] * o, a[1] + e[1] * s + n[1] * o, z]
    const H = 2.4, W = 10.3, word = new Part()
    lettering(word, 'SATURN', 0, 1, (u, v, q) => [u, v, q])
    let far = 0; for (let k = 0; k < word.pos.length; k += 3) far = Math.max(far, word.pos[k])
    const put = (u: number, v: number, q: number) => P(m - W / 2 + (u / far) * W, 0.85 + q, 60.35 + v * H)
    if (hi) lettering(neon, 'SATURN', 2, 0.22, put)
    { // the closed backs, and in the low model flat letters
      const flatWord = new Part(); lettering(flatWord, 'SATURN', hi ? 2 : 1, 0.35, (u, v, q) => [u, v, q])
      const w = flatWord.pos, v = (k: number): V3 => [w[k], -w[k + 2], w[k + 1]]
      for (let k = 0; k < w.length; k += 9) { const t = [v(k), v(k + 3), v(k + 6)]; if (!t.every((x) => x[2] > 0.34)) continue
        face(neon, t.map((x) => put(x[0], x[1], 0)), [-n[0], -n[1], 0]); if (!hi) face(neon, t.map((x) => put(x[0], x[1], 0)), [n[0], n[1], 0]) }
    }
    const bar = (s0: number, s1: number, o0: number, o1: number, z0: number, z1: number) => prism(glass, [[s0, o0], [s1, o0], [s1, o1], [s0, o1]].map(([s, o]) => { const v = P(s, o, 0); return [v[0], v[1]] as P2 }), z0, z1)
    bar(m - W / 2 - 0.2, m + W / 2 + 0.2, -0.1, 1.25, 60.1, 60.27)
    if (hi) { for (const z of [61, 62.2]) bar(m - W / 2, m + W / 2, 0.6, 0.77, z, z + 0.16); for (let k = 0; k <= 6; k++) { const s = m - W / 2 + (W * k) / 6; for (const z of [61, 62.2]) bar(s - 0.06, s + 0.06, -0.1, 0.6, z, z + 0.14) } }
  }
  skin(roof, RT(-0.18), LEDGE - 0.12, LEDGE + 0.08); band(roof, RT(-0.18), RT(0.3), LEDGE + 0.08); band(roof, RT(-0.18), RT(0), LEDGE - 0.12, DOWN)
  skin(roof, RT(0.18), TOP - 0.12, TOP + 0.05); band(roof, RT(0.18), RT(0.72), TOP + 0.05); band(roof, RT(0.18), RT(0.3), TOP - 0.12, DOWN); skin(brick, RT(0.72), DECK, TOP + 0.05, true)
  face(roof, rect(T0 + 0.72, T1 - 0.72, U0 + 0.72, U1 - 0.72).map((v) => [...v, DECK] as V3), UP)
  // on the roof: the lift house on its kerb, a brick flue, dishes, rails and aerials
  prism(roof, rect(13.1, 19.7, -13.2, -5.6), DECK, 64, true, false); prism(brick, rect(13.8, 19, -12.5, -6.4), 64, 65.95, false, false); prism(roof, rect(13.65, 19.15, -12.65, -6.25), 65.95, 66.15)
  prism(brick, rect(11.2, 12.8, -10.9, -9.3), DECK, 66.7, false, false); prism(roof, rect(11.1, 12.9, -11, -9.2), 66.7, 66.85)
  prism(roof, rect(9.5, 13, -5.2, -1.95), DECK, 64.3, true, false)
  if (hi) {
    for (const x of [15, 16.7]) { prism(roof, rect(x - 0.08, x + 0.08, -12.3, -12.14), 66.1, 67); const q = Array.from({ length: 10 }, (_, k) => [0.6 * Math.cos((k * Math.PI) / 5), 0.6 * Math.sin((k * Math.PI) / 5)]); const f = (y: number) => q.map(([u, v]) => [x + u, y, 67 + v] as V3); face(stone, f(-12.5), [0, -1, 0]); face(stone, f(-12.38), [0, 1, 0]); q.forEach((v, k) => { const w = q[(k + 1) % 10]; face(stone, [[x + v[0], -12.5, 67 + v[1]], [x + w[0], -12.5, 67 + w[1]], [x + w[0], -12.38, 67 + w[1]], [x + v[0], -12.38, 67 + v[1]]], [v[0] + w[0], 0, v[1] + w[1]]) }) }
    const y0 = -12.5, y1 = -6.4
    for (const z of [66.6, 67.05]) for (const [a, b, c, d] of [[17.4, 18.98, y0, y0 + 0.07], [13.9, 18.98, y1 - 0.07, y1], [18.91, 18.98, y0, y1]]) prism(roof, rect(a, b, c, d), z, z + 0.07)
    for (const [x, y] of [[17.4, y0], [18.9, y0], [18.9, -9.5], [18.9, y1 - 0.08], [16.5, y1 - 0.08], [13.9, y1 - 0.08]]) prism(roof, rect(x, x + 0.08, y, y + 0.08), 66.1, 67.1)
  }
  prism(roof, rect(19.6, 19.76, -4.2, -4.04), DECK, 70.2)
  // flagpole on the street corner
  prism(stone, rect(-35.75, -35.6, -16.95, -16.8), A1 - 0.55, 31.4)

  // the drawn terrain lies up to 0.36 m above y = 0 along the street: all but the wall feet stands LIFT higher
  for (const p of [clinker, stone, roof, glass, lit, neon]) for (let k = 1; k < p.pos.length; k += 3) if (p.pos[k] > 0.01) p.pos[k] += LIFT

  return [
    { part: clinker, material: finish('hansahochhaus-clinker', 0x6b4d45, 0.9) },
    { part: stone, material: finish('hansahochhaus-stone', 0xd3cec4) },
    { part: roof, material: finish('hansahochhaus-zinc', 0x8d908f) },
    { part: glass, material: { name: 'glass', color: 0x343b42, roughness: 0.3 } },
    { part: lit, material: { name: 'window', color: 0x4a5259, roughness: 0.3 } },
    { part: neon, material: finish('neon-saturn', 0xf4f3ee) },
  ]
}

// DRAFT=1 skips the slow closing pass while the shape is being worked on
if (import.meta.main) for (const hi of process.env.LOW ? [false] : [false, true]) {
  const parts = build(hi), maxT = hi ? 38000 : 6200, maxB = hi ? 1420000 : 243000
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' }
  const count = () => parts.reduce((s, p) => s + p.part.triangles, 0)
  const before = count()
  if (!process.env.DRAFT) closeUp(parts, roomFor(before, maxT, writeGlb('Hansahochhaus', parts, extras).length, maxB))
  const glb = writeGlb('Hansahochhaus', parts, extras)
  await Bun.write(new URL(`../models/${ID}${hi ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(hi ? 'detail' : 'low', before, '->', count(), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
