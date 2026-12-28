/**
 * Shwedagon Pagoda, Yangon — procedural, CC0-1.0.
 *
 *   bun generators/yangon-shwedagon-pagoda.ts
 *
 * Writes models/yangon-shwedagon-pagoda.glb (low) and
 * models/yangon-shwedagon-pagoda.detail.glb.
 *
 * Scope: the stupa on its square plinth, the octagonal terraces and dais, the
 * ring of 64 small stupas and four larger ones on the plinth, and the ring of
 * shrines on the platform round it. Not the prayer halls (tazaungs) at the
 * stairheads, the stairways or the hill (separate in OSM, left to the map).
 *
 * Frame: origin at the stupa's centre (OSM bell way/539300475 centroid,
 * 96.1495930 E 16.7983373 N); bearing 343.5 (the plinth's edges, OSM
 * way/779515064). y = 0 is the upper platform the plinth stands on (hilltop).
 *
 * Evidence
 *  - OSM (OSM API, 2026-11): outline way/117379705, plinth way/779515064
 *    (0–6.1 m, redented square, cardinal projections), terraces
 *    way/539300472 (66 m, 6.1–19 m), dais way/539300473 (46 m, to 26.9 m),
 *    bands way/539300474 (42.6 m), bell way/539300475 (31.8 m), lotus,
 *    bud and hti parts 539300479–485, 63 small stupas (34.55 ft) and four
 *    larger (47.67 ft) on the plinth, 62 shrines (20 ft) round it.
 *  - Published: 99 m (Wikipedia), used for the orb.
 *  - Photos (Wikimedia Commons):
 *    1 "20160813 Shwedagon Pagoda 9949 DxO.jpg", Jakub Hałun, CC BY-SA 4.0 —
 *      the full profile (about 13 px/m): bell, bands, lotus, bud, hti;
 *    2 "Shwedugan Paya from Kandawgyi lake (8437657900).jpg", Francisco
 *      Anzola, CC BY 2.0 — distance silhouette from the south-east;
 *    3 "2016 Rangun, Pagoda Szwedagon (023)", "(042)", "(071).jpg", Marcin
 *      Konsek, CC BY-SA 4.0 — shrines and small stupas;
 *    4 "Shwedagon Pagoda, Golden stupa 2, Yangon, Myanmar.jpg", Vyacheslav
 *      Argenberg, CC BY 4.0 — bands and lotus close.
 *  - Gold sampled from 1 and 4 (#d4a94a–#d9b357), brightened to #f4c264, as metal shows it darker.
 * Measured (OSM): plinth, terrace and dais plans, ring positions, bell base.
 * Estimated from photo 1: bell 32–54.6 m, bands to 65 m, lotus to 72.4 m,
 *   banana bud to 85.4 m, hti 85.4–92.6 m, vane and orb to 99 m; the small
 *   stupas' spires (about 19 m, OSM tags their bodies only), the shrines'
 *   spires (12.6 m), the terraces' step heights.
 * Simplified: the shrines' carving, figures and the hti's jewels; the low
 *   model draws the shrine ring and the small stupas' bases as continuous
 *   gilded runs with spires.
 * Night: floodlit gold (_FLOODLIGHT on all gilded and white parts).
 * Look-only: none.
 * Doubts: the plinth's height (6.1 m, OSM) is not visible in any photo
 *   behind the shrines; the hti's shape is simplified from one photo.
 * Fix pass (2026-12, flicker / floating / see-through sweep): the shrines'
 *   green niches stand 6 cm proud (they were 2 cm and flickered); in the low
 *   model they sit square to the run they are on, also where it turns; the
 *   four larger ring stupas of the low model get their base block (they
 *   floated 3.1 m over the plinth); the low shrine run's gilded cornice is
 *   closed below; the hti and its spike are capped (slits under the orb).
 *
 * Bare metal (STYLE.md): gilding, clean and shiny in
 * "Shwedagon Pagoda, Golden stupa, Yangon, Myanmar.jpg",
 * Vyacheslav Argenberg, CC BY 4.0, Wikimedia Commons.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { box, fan, latheFlat, latheSmooth, obox, quadN, redent, saveLods, stack, type Mat, type XY } from './bangkok-wat-arun'

const STUPA_TOP = 99

/** The plinth's outline in one octant (east axis to the diagonal), from OSM way/779515064 made symmetric. */
const PLINTH_OCT: XY[] = [[54.5, 0], [54.5, 5.6], [52.0, 5.6], [52.0, 25.3], [49.8, 25.3], [49.8, 31.9], [47.4, 31.9], [47.4, 38.4], [45.0, 38.4], [45.0, 45.0]]
const PLINTH_H = 6.1 // OSM: 20.11 ft

/** Mirror an octant polyline (from the +x axis to the diagonal) into a closed CCW ring. */
function octRing(oct: XY[]): XY[] {
  const q: XY[] = [...oct, ...oct.slice(0, -1).reverse().map(([x, y]) => [y, x] as XY)]
  // q runs from the +x axis to the +y axis; drop its last point (on the +y axis, the next quadrant's first)
  const quad = q.slice(0, -1)
  const out: XY[] = []
  for (let r = 0; r < 4; r++) for (const [x, y] of quad) out.push(r === 0 ? [x, y] : r === 1 ? [-y, x] : r === 2 ? [-x, -y] : [y, -x])
  return out
}

/** Points every `step` metres along an octant polyline, mirrored 8 ways, skipping |coord| < gap on the axes. */
function alongOct(oct: XY[], step: number, gap: number): XY[] {
  const pts: XY[] = []
  let carry = step / 2
  for (let i = 0; i < oct.length - 1; i++) {
    const [a, b] = [oct[i], oct[i + 1]]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    let s = carry
    while (s < L) {
      pts.push([a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L])
      s += step
    }
    carry = s - L
  }
  const kept = pts.filter(([x, y]) => Math.abs(y) >= gap && !(Math.abs(x - y) < step * 0.4))
  const out: XY[] = []
  for (const [x, y] of kept)
    for (const [sx, sy, swap] of [[1, 1, 0], [1, 1, 1], [-1, 1, 0], [-1, 1, 1], [-1, -1, 0], [-1, -1, 1], [1, -1, 0], [1, -1, 1]]) {
      const p: XY = swap ? [y * sx, x * sy] : [x * sx, y * sy]
      out.push(p)
    }
  // the diagonal positions once each
  const diag = pts.filter(([x, y]) => Math.abs(x - y) < step * 0.4)
  for (const [x] of diag) for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) out.push([x * sx, x * sy])
  return out
}

/** A wall strip of half-depth hd along a polyline, from z0 to z1, each segment a box (closed below if `bottom`). */
function run(p: Part, path: XY[], hd: number, z0: number, z1: number, bottom = false) {
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i], b = path[i + 1]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 1e-3) continue
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const c: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    obox(p, c, u, L / 2 + hd * 0.6, hd, z0, z1, bottom)
  }
}

/** The 8 mirror images of an octant polyline as four corner runs (each from one axis gap round a corner to the next). */
function cornerRuns(oct: XY[]): XY[][] {
  const half = [...oct.map(([x, y]) => [x, y] as XY), ...oct.slice(0, -1).reverse().map(([x, y]) => [y, x] as XY)]
  const runs: XY[][] = []
  for (let r = 0; r < 4; r++) runs.push(half.map(([x, y]) => (r === 0 ? [x, y] : r === 1 ? [-y, x] : r === 2 ? [-x, -y] : [y, -x]) as XY))
  return runs
}

/** A smooth lathe segment: profile [r, z] from the bottom, its own normals. */
function smooth(p: Part, prof: XY[], seg: number) {
  latheSmooth(p, 0, 0, prof, seg, Math.PI / seg)
}

function build(detail: boolean): Mat[] {
  const gold = new Part() // gilded stupa, spires
  const goldDeep = new Part() // the deeper gold of rings, terraces' risers, shrine bodies
  const white = new Part() // the plinth's walls and the shrines' white mouldings
  const green = new Part() // shrine doorways (green-glazed niches)
  const hti = new Part() // the jewelled umbrella and vane: brighter gold

  const SEG = detail ? 40 : 16
  let lastT = 0
  const sec = (name: string) => {
    const t = [gold, goldDeep, white, green, hti].reduce((n, q) => n + q.triangles, 0)
    if (process.env.SECTIONS) console.log((detail ? 'D ' : 'L ') + name.padEnd(20), t - lastT)
    lastT = t
  }

  // ------------------------------------------------------------- plinth
  {
    const r = octRing(PLINTH_OCT)
    const lo = r.map(([x, y]) => [x, y, 0] as V3), hi = r.map(([x, y]) => [x, y, PLINTH_H] as V3)
    if (detail) {
      // a moulded base and a cornice band
      const mid = r.map(([x, y]) => [x, y, PLINTH_H - 0.8] as V3)
      white.loft([lo, mid])
      goldDeep.loft([mid, hi])
    } else white.loft([lo, hi])
    fan(white, hi, true, [0, 0, PLINTH_H])
  }
  sec('plinth')

  // ------------------------------------------------------------- terraces and dais
  // Octagonal terraces (OSM way/539300472: 66 m across, redented diagonals,
  // 6.1–19 m) and the dais (way/539300473: 46 m, 19–26.9 m), stepped as the
  // photos show them: three terraces, then the dais's two steps.
  {
    const K = detail ? 8 : 4
    const ring = (w: number, z: number) => redent(0, 0, w, z, K, 0.58)
    const t: [number, number, Part][] = []
    const step = (z0: number, z1: number, w0: number, w1: number, part: Part) => { t.push([z0, w0, goldDeep], [z1, w1, part]) }
    step(PLINTH_H, 9.8, 33.0, 32.4, goldDeep)
    step(9.8, 13.4, 30.4, 29.8, goldDeep)
    step(13.4, 16.6, 27.8, 27.2, goldDeep)
    step(16.6, 19.0, 25.4, 24.9, goldDeep)
    step(19.0, 23.2, 23.2, 22.7, gold)
    step(23.2, 26.9, 22.2, 21.7, gold)
    // build: rings pair-wise with ledges between
    const prof: [number, number, Part][] = []
    for (let i = 0; i < t.length; i++) prof.push(t[i])
    stack(prof, ring)
    // small gilded pinnacles at the redent corners of the terraces (detail only)
    if (detail) {
      for (const [w, z] of [[32.4, 9.8], [29.8, 13.4], [27.2, 16.6], [24.9, 19.0]] as [number, number][]) {
        const r = redent(0, 0, w - 0.6, z, K, 0.58)
        r.forEach(([x, y], i) => { if (i % 2 === 0) latheFlat(gold, x, y, [[0.45, z], [0.4, z + 0.8], [0.2, z + 1.6], [0, z + 2.6]], 5) })
      }
    }
  }
  sec('terraces')

  // ------------------------------------------------------------- the stupa
  // Profile from photo 20160813 Shwedagon 9949 (about 13 px/m at the stupa),
  // radii of the bell base from OSM (way/539300474, 42.6 m; way/539300475,
  // 31.8 m), total 99 m (published).
  {
    // three circular bands (kyi-wun) on the dais
    const bands: [number, number, number][] = [[21.3, 26.9, 28.6], [20.2, 28.6, 30.4], [19.0, 30.4, 32.2]]
    for (const [r, z0, z1] of bands) {
      latheFlat(goldDeep, 0, 0, [[r + 0.01, z0], [r, z1 - 0.4]], SEG, Math.PI / SEG, false)
      latheFlat(gold, 0, 0, [[r, z1 - 0.4], [r - 0.25, z1], [r - 1.2, z1]], SEG, Math.PI / SEG, false)
    }
    // the bell (khaung laung)
    smooth(gold, [[17.8, 32.2], [17.2, 35.2], [16.0, 39.4], [14.4, 43.6], [12.6, 47.6], [10.9, 51.0], [9.6, 53.6], [9.0, 54.6]], SEG)
    // the band (baung-yit) and the inverted bowl
    latheFlat(goldDeep, 0, 0, [[9.0, 54.6], [9.5, 54.8], [9.5, 55.8], [8.6, 56.0]], SEG, Math.PI / SEG, false)
    smooth(gold, [[8.6, 56.0], [8.2, 57.4], [7.4, 59.2], [6.9, 60.4]], SEG)
    // moulded rings (kyar-hlan): stacked tori
    const nR = detail ? 7 : 4
    for (let i = 0; i < nR; i++) {
      const z0 = 60.4 + (i * 4.6) / nR, z1 = 60.4 + ((i + 1) * 4.6) / nR
      const r0 = 6.9 - (i * 1.4) / nR, r1 = 6.9 - ((i + 1) * 1.4) / nR
      latheFlat(i % 2 ? goldDeep : gold, 0, 0, [[r0, z0], [r0 + 0.35, z0 + (z1 - z0) * 0.5], [r1, z1]], SEG, Math.PI / SEG, false)
    }
    // lotus petals (kya-hmauk / kya-lan): a down-turned and an up-turned row
    smooth(goldDeep, [[5.5, 65.0], [5.9, 65.8], [5.3, 67.4], [4.4, 68.2]], SEG)
    smooth(goldDeep, [[4.4, 68.2], [4.9, 69.4], [4.6, 71.4], [3.9, 72.4]], SEG)
    // the banana bud (nga-pyaw-bu)
    smooth(gold, [[3.9, 72.4], [4.0, 73.8], [3.85, 75.6], [3.4, 77.8], [2.8, 80.0], [2.1, 82.4], [1.5, 84.4], [1.15, 85.4]], SEG)
    // the hti: tiered umbrella of openwork, then the vane and the diamond orb
    const hs = detail ? 16 : 10
    latheFlat(hti, 0, 0, [[1.15, 85.4], [2.3, 86.4], [2.6, 87.2], [2.2, 87.6], [2.25, 88.4], [1.8, 88.8], [1.85, 89.6], [1.4, 90.0], [1.4, 90.8], [0.9, 91.2], [0.8, 92.2], [0.4, 92.6]], hs, 0, true)
    // (both capped: the six-sided spike left slits in the umbrella's open top,
    // and its own open top showed under the orb)
    latheFlat(hti, 0, 0, [[0.4, 92.6], [0.25, 95.0], [0.15, 97.6]], 6, 0, true)
    // vane: a flat flag, both sides
    {
      const a: V3 = [0.15, 0, 93.6], b: V3 = [1.8, 0, 94.6], c: V3 = [1.6, 0, 95.6], d: V3 = [0.15, 0, 96.2]
      quadN(hti, a, b, c, d, [0, -1, 0]); quadN(hti, a, b, c, d, [0, 1, 0])
    }
    // the orb
    latheFlat(hti, 0, 0, [[0.0, 97.6], [0.45, 97.9], [0.5, 98.3], [0.3, 98.7], [0.0, STUPA_TOP]], 8)
  }
  sec('stupa')

  // ------------------------------------------------------------- ring of stupas on the plinth
  // 64 small stupas round the base (OSM: 63 mapped, 10.5 m tagged; photos
  // show bell stupas with tall gilded spires, about 19 m), four larger ones
  // at the cardinal points (OSM: 47.67 ft to the bell; spire to 26 m here).
  const smallStupa = (x: number, y: number, z0: number, s: number) => {
    const n = detail ? 8 : 4
    if (detail) {
      stack([[z0, 1.7 * s, goldDeep], [z0 + 2.2 * s, 1.6 * s, goldDeep], [z0 + 2.2 * s, 1.35 * s, goldDeep]], (w, z) => redent(x, y, w, z, 0, 0))
      latheFlat(gold, x, y, [[1.25 * s, z0 + 2.2 * s], [1.3 * s, z0 + 3.4 * s], [1.0 * s, z0 + 4.8 * s], [0.5 * s, z0 + 5.8 * s], [0.42 * s, z0 + 6.8 * s], [0.15 * s, z0 + 10.0 * s], [0, z0 + 12.8 * s]], n, Math.PI / 8)
    } else {
      // the four larger stupas stand outside the low model's base band: their
      // own base block (they used to float 3.1 m over the plinth)
      if (s > 1) box(goldDeep, x - 1.7 * s, x + 1.7 * s, y - 1.7 * s, y + 1.7 * s, z0, z0 + 2.0 * s)
      latheFlat(gold, x, y, [[1.3 * s, z0 + 2.0 * s], [0, z0 + 12.8 * s]], 4, Math.PI / 4, false)
    }
  }
  {
    const path: XY[] = [[46.8, 0], [46.8, 21.0], [44.6, 26.5], [41.6, 33.2], [39.4, 39.4]]
    for (const [x, y] of alongOct(path, 4.4, 6.0)) smallStupa(x, y, PLINTH_H, 1.0)
    // low model: the stupas' square bases as one continuous gilded band
    if (!detail) for (const r of cornerRuns([[46.8, 5.0], ...path.slice(1)])) run(goldDeep, r, 1.6, PLINTH_H, PLINTH_H + 2.0)
    for (const [x, y] of [[49.8, 0], [0, 49.8], [-49.8, 0], [0, -49.8]] as XY[]) smallStupa(x, y, PLINTH_H, 1.55)
  }
  sec('ring stupas')

  // ------------------------------------------------------------- shrines on the platform
  // 62 shrines (OSM, 20 ft to the eaves) in a ring outside the plinth, with
  // gaps at the four stairways: square gilded pavilions with green niches and
  // tiered spires.
  {
    const path: XY[] = [[55.6, 13.0], [55.6, 32.0], [52.8, 45.6], [46.2, 52.4]]
    const pts = alongOct(path, 4.3, 13.0)
    // the outward normal of the low model's run segment nearest a point, and
    // how far the point stands out from that segment's centre line
    const segs = cornerRuns([[55.6, 11.2], ...path.slice(1)]).flatMap((r) => r.slice(0, -1).map((a, i) => [a, r[i + 1]] as [XY, XY]))
    const runNormal = (x: number, y: number): [number, number, number] => {
      let best = Infinity, n: [number, number, number] = [1, 0, 0]
      for (const [a, b] of segs) {
        const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy
        const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L2))
        const d = Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t)
        if (d < best) {
          best = d
          const L = Math.sqrt(L2), m: XY = [dy / L, -dx / L]
          const o: XY = m[0] * (a[0] + b[0]) + m[1] * (a[1] + b[1]) > 0 ? m : [-m[0], -m[1]]
          n = [o[0], o[1], (x - a[0]) * o[0] + (y - a[1]) * o[1]]
        }
      }
      return n
    }
    if (!detail) {
      // the ring as continuous gilded runs with green niches, spires above
      for (const r of cornerRuns([[55.6, 11.2], ...path.slice(1)])) {
        run(goldDeep, r, 1.55, 0, 4.2)
        run(gold, r, 1.85, 4.2, 4.7, true) // its overhang closed below
      }
    }
    for (const [x, y] of pts) {
      // face outward along the nearer axis
      const out: XY = Math.abs(x) > Math.abs(y) ? [Math.sign(x), 0] : [0, Math.sign(y)]
      const hw = 1.55, zb = 4.2
      const sq = (w: number, z: number) => redent(x, y, w, z, 0, 0)
      if (!detail) {
        latheFlat(gold, x, y, [[hw * 0.85, zb + 0.5], [0, zb + 8.4]], 4, Math.PI / 4, false)
        // the niche 6 cm off the run's face, square to the run where it turns
        // (it was 2 cm off and square to the nearer axis, cutting the run's
        // slanted corner runs)
        const [nx, ny, off] = runNormal(x, y), tx = -ny, ty = nx, f = 1.55 + 0.06 - off
        const P = (s: number, z: number): V3 => [x + nx * f + tx * s, y + ny * f + ty * s, z]
        quadN(green, P(-0.65, 0.6), P(0.65, 0.6), P(0.65, 3.3), P(-0.65, 3.3), [nx, ny, 0])
        continue
      }
      if (detail) {
        stack([[0, hw + 0.15, white], [0.5, hw + 0.15, white], [0.5, hw, goldDeep], [zb, hw, goldDeep], [zb, hw + 0.35, gold], [zb + 0.5, hw + 0.35, gold],
          [zb + 0.5, hw * 0.8, gold], [zb + 1.6, hw * 0.62, gold], [zb + 2.0, hw * 0.55, gold], [zb + 2.8, hw * 0.42, gold], [zb + 3.9, hw * 0.27, gold]], sq)
        latheFlat(gold, x, y, [[hw * 0.27, zb + 3.9], [0.32, zb + 5.2], [0.12, zb + 7.2], [0, zb + 8.4]], 6, 0)
      } else {
        stack([[0, hw, goldDeep], [zb, hw, goldDeep], [zb, hw + 0.3, gold], [zb + 0.5, hw + 0.3, gold], [zb + 0.5, hw * 0.8, gold]], sq)
        latheFlat(gold, x, y, [[hw * 0.8, zb + 0.5], [hw * 0.4, zb + 3.0], [0, zb + 8.4]], 4, Math.PI / 4)
      }
      // green niche on the outward face, 6 cm proud (it was 2 cm and flickered)
      const nx = out[0], ny = out[1], tx = -ny, ty = nx
      const f = hw + 0.06
      const P = (s: number, z: number): V3 => [x + nx * f + tx * s, y + ny * f + ty * s, z]
      quadN(green, P(-0.65, 0.6), P(0.65, 0.6), P(0.65, 3.3), P(-0.65, 3.3), [nx, ny, 0])
      if (detail) {
        // the inward face too, and an arched head
        const Q = (s: number, z: number): V3 => [x - nx * f + tx * s, y - ny * f + ty * s, z]
        quadN(green, Q(-0.65, 0.6), Q(0.65, 0.6), Q(0.65, 3.3), Q(-0.65, 3.3), [-nx, -ny, 0])
      }
    }
  }
  sec('shrines')

  const flood = (_p: V3, n: V3) => 0.9 - Math.max(0, n[2]) * 0.3
  return [
    { part: gold, material: { ...finish('shwedagon-gold', 0xf4c264, 0.35, 1), floodlight: flood } },
    { part: goldDeep, material: { ...finish('shwedagon-gold-deep', 0xe4ac52, 0.35, 1), floodlight: flood } },
    { part: hti, material: { ...finish('shwedagon-hti', 0xe8cf86), floodlight: flood } },
    { part: white, material: { ...finish('shwedagon-white', 0xeee6d8), floodlight: flood } },
    { part: green, material: finish('shwedagon-niche', 0x6f9686) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 343.5, osm: 'way/117379705' }
  await saveLods('yangon-shwedagon-pagoda', 'Shwedagon Pagoda', build(false), build(true), extras, 5000)
}
