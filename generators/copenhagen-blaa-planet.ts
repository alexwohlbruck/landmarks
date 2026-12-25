/**
 * Den Blå Planet, the national aquarium of Denmark, Kastrup — procedural,
 * CC0-1.0, no textures. Writes the low model and the detail model.
 * bun generators/copenhagen-blaa-planet.ts
 *
 * 3XN's aquarium of 2013: five curved arms turn like a whirlpool round a
 * central foyer, clad in diamond-shaped aluminium shingles. The great west
 * arm is a drum with a leaning wall over a dark undercut foot; the entrance
 * arm rises out of a reflecting pool as one hump, with the glazed foyer set
 * back under its lip.
 *
 * Map frame: x = east, y = north, z up, metres; bearing 0. Anchor 12.656089,
 * 55.638125, the outline's centroid. Heights in the code are above the mound
 * the building stands on.
 *
 * Evidence
 * - OSM way/211672803 (outline) and way/1476966912 (the pool's wall). There
 *   are no building parts and no building relations.
 * - Published: 3XN, opened 22 March 2013, 10,000 m2 indoors, rhombus-shaped
 *   aluminium plates (Danish Wikipedia, "Den Blå Planet"). No height found.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Doyle of London, "Den Blå Planet, Kastrup (East Face - 01)", CC BY-SA 4.0 — from the west: rim and fold of the great arm, heights.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet,_Kastrup_(East_Face_-_01).jpg
 *   - Susanne Nilsson, "The Blue Planet (16701120141)", CC BY-SA 2.0 — from the south-west: rims, crest, peak, heights.
 *     https://commons.wikimedia.org/wiki/File:The_Blue_Planet_(16701120141).jpg
 *   - Orf3us, "Den Blå Planet", Public domain — from the south: long window, pale wall, eave, dark roof strip, heights.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet.JPG
 *   - Thue, "Den Blå Planet - view from south", CC0 — panorama from the south.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet_-_view_from_south.jpg
 *   - Orf3us, "Den Blå Planet (Danmarks Akvarium)", Public domain — the north arm's tip and window, the east arm's glazing, from the north.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet_(Danmarks_Akvarium).JPG
 *   - Miguel Mendez from Malahide, Ireland, "Blue Planet Aquarium Copenhagen)", CC BY 2.0 — panorama from the west: great arm, pool, entrance.
 *     https://commons.wikimedia.org/wiki/File:Blue_Planet_Aquarium_Copenhagen).jpg
 *   - Doyle of London, "Den Blå Planet, Kastrup (East Face - 02)", CC BY-SA 4.0 — the entrance from the west.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet,_Kastrup_(East_Face_-_02).jpg
 *   - Susanne Nilsson, "The Blue Planet (16701018491)", CC BY-SA 2.0 — the entrance, pool wall and foyer front.
 *     https://commons.wikimedia.org/wiki/File:The_Blue_Planet_(16701018491).jpg
 *   - Orf3us, "Den Blå Planet (Kastrup)", Public domain — the entrance arm.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet_(Kastrup).JPG
 *   - Sandro Katalina sandrokatalina, "National Aquarium Denmark, Kastrup, Denmark (Unsplash)", CC0 — the entrance arm over the pool, at sunset.
 *     https://commons.wikimedia.org/wiki/File:National_Aquarium_Denmark,_Kastrup,_Denmark_(Unsplash).jpg
 *   - Susanne Nilsson, "The Blue Planet (16080025644)", CC BY-SA 2.0 — under the soffit: glazing bars and concrete wall.
 *     https://commons.wikimedia.org/wiki/File:The_Blue_Planet_(16080025644).jpg
 *   - Daniel from Melrose, United Kingdom, "Blue Planet (Copenhagen)", CC BY 2.0 — the foot of the great arm.
 *     https://commons.wikimedia.org/wiki/File:Blue_Planet_(Copenhagen).jpg
 *   - Doyle of London, "Den Blå Planet, Kastrup (East Face - 03)", CC BY-SA 4.0 — the great arm's leaning wall.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet,_Kastrup_(East_Face_-_03).jpg
 *   - Rune Myreng, "Den Blå Planet (106275691)", CC BY 3.0 — a soffit and wall from below.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet_(106275691).jpeg
 *   - Orf3us, "Den Blå Planet (oversigt)", Public domain — a relief of the plan.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet_(oversigt).JPG
 *   - Orf3us, "Den Blå Planet (Amager)", CC BY-SA 3.0 — the entrance at night.
 *     https://commons.wikimedia.org/wiki/File:Den_Bl%C3%A5_Planet_(Amager).JPG
 *
 * Measured, by fitting cameras together to the OSM corners in photos 1, 2
 * and 3 (about 3 px error; the scale comes from OSM's plan): the rim and fold
 * of the great arm (9.7-11.4 m and 3 m), its ridge (13.7), the entrance arm's
 * eave, crest (10.5) and lip, the south wall's eave (7.3 to 5), the peak
 * (12.1). The north arm's tip and the east arm's rim come from the fifth
 * photo, whose lens is assumed. Good to about 1 m.
 *
 * Estimated: the roofs between the rims and round the hub, which no open
 * photo shows from above (their seams follow the walls in the relief of the
 * plan); the north arm's east eave; the width of its tall window; the
 * foyer front's depth under the lip; the pool wall's height.
 *
 * Plain on purpose: the great arm's north-east gable, the north arm's east
 * wall and the east arm's end wall, which no photo shows.
 *
 * Simplified: the shingles are drawn several times life size, and only close
 * up; from afar the shells are smooth, as in the photos. Their joints run as
 * in the photos, along the arm and slanting across it, and both end on the
 * ridge or valley where two arms meet. The roofs meet in one point over the
 * foyer. The dark well below the south-east peak is real, but its depth is a
 * guess and its floor is drawn lighter than its shade in the photos, so that
 * it reads as a floor. The water is left to the map; the pool's concrete wall
 * is drawn. No snow rails, cameras, fences or signs.
 *
 * One building: the seal and otter enclosure to the east (way/1066404933,
 * its own basin and glass) and the service building to the south
 * (way/262746551) stand apart and are not included.
 *
 * Doubts: the south wall seen in the panorama behind the concrete yard may
 * have more doors; only the one that shows is drawn. The visitors' doors are
 * hidden behind the pool's wall in every photo, so the foyer front has none.
 *
 * Ground: the building stands on a mound, and a delivery yard on its
 * south-east side lies about 4 m lower, down to the basement. The walls go
 * 4 m down (FOOT) to that yard, elevation 0, so the mound's surface is at
 * y = 4.0.
 *
 * Night: a photo shows the west side and the entrance arm floodlit and the
 * foyer glowing.
 */
import { Part, type V3, cross, sub } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, face, ship } from './copenhagen-rosenborg'

/** Depth of the foot below the mound (see "Ground" above). */
const FOOT = 4

// ---------------------------------------------------------------- curved shells
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
const add = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
type Line = (s: number) => V3
/** A smooth curve through points, by share of its length. */
function curve(p: V3[]): Line {
  const u = [0]
  for (let i = 1; i < p.length; i++) u.push(u[i - 1] + dist(p[i - 1], p[i]))
  const L = u[u.length - 1]
  const tan = p.map((_, i) => { const a = Math.max(0, i - 1), b = Math.min(p.length - 1, i + 1); return sub(p[b], p[a]).map((c) => c / (u[b] - u[a])) as V3 })
  return (s) => {
    const x = Math.min(1, Math.max(0, s)) * L
    let i = 0
    while (i < p.length - 2 && u[i + 1] < x) i++
    const h = u[i + 1] - u[i], t = (x - u[i]) / h, t2 = t * t, t3 = t2 * t
    return [0, 1, 2].map((k) => (2 * t3 - 3 * t2 + 1) * p[i][k] + (t3 - 2 * t2 + t) * h * tan[i][k] + (3 * t2 - 2 * t3) * p[i + 1][k] + (t3 - t2) * h * tan[i + 1][k]) as V3
  }
}
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
/** Nodes: n + 1 points along a curve, from share a to share b. */
const nodes = (l: Line, n: number, a = 0, b = 1) => Array.from({ length: n + 1 }, (_, i) => l(a + ((b - a) * i) / n))
const straight = (a: V3, b: V3, n: number) => nodes((t) => mix(a, b, t), n)
/** The ruled surface between two chains of nodes, as columns of nv + 1 nodes. */
const between = (a: V3[], b: V3[], nv: number): V3[][] => a.map((q, i) => straight(q, b[i], nv))

function build(detail: boolean) {
  const alu = new Part(), skirt = new Part(), seam = new Part(), white = new Part(), win = new Part(), conc = new Part()

  /**
   * A shell over a grid of nodes, clad in the slanted shingles of the photos:
   * joints along the rows and along one diagonal of the cells. The joints are
   * part of the surface, cut out of the shingles, so they cannot float or
   * cross; and neighbouring shells share their boundary nodes, so both
   * patterns end on the common ridge or valley. Where a shell narrows, every
   * other joint ends on one that goes on. `way` 1 or -1 is the diagonal.
   */
  function shell(p: Part, grid: V3[][], hint: V3, way = 1, clad = detail) {
    const g = way > 0 ? grid : grid.map((c) => [...c].reverse()), nu = g.length - 1, nv = g[0].length - 1
    const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], area = (a: V3, b: V3, c: V3) => cross(sub(b, a), sub(c, a))
    const N = g.map((c) => c.map((): V3 => [0, 0, 0]))
    let sum: V3 = [0, 0, 0]
    const cells: [number, number][] = []
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) cells.push([i, j])
    const corners = (i: number, j: number): XY[][] => [[[i, j], [i + 1, j], [i + 1, j + 1]], [[i, j], [i + 1, j + 1], [i, j + 1]]]
    for (const [i, j] of cells) for (const t of corners(i, j)) {
      const n = area(...(t.map(([a, b]) => g[a][b]) as [V3, V3, V3]))
      sum = add(sum, n, 1)
      for (const [a, b] of t) N[a][b] = add(N[a][b], n, 1)
    }
    const sign = dot(sum, hint) < 0 ? -1 : 1
    // At a point where a whole side meets, each node keeps its neighbour's normal.
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) N[i][j] = unit(add([0, 0, 0], N[i][j], sign))
    const put = (q: Part, v: V3[], n: V3[]) => { for (let k = 1; k < v.length - 1; k++) if (Math.hypot(...area(v[0], v[k], v[k + 1])) > 2e-5) q.tri(v[0], v[k], v[k + 1], undefined, undefined, undefined, [n[0], n[k], n[k + 1]]) }
    // Which joints are drawn: on (i, j) the row joint to (i + 1, j) and the slanted one to (i + 1, j + 1).
    const row = g.map(() => Array(nv + 1).fill(false) as boolean[]), dia = g.map(() => Array(nv + 1).fill(false) as boolean[])
    if (clad) {
      const step = (d: number) => { let k = 1; while (d * k < 1.45 && k < 16) k *= 2; return k }
      for (let i = 0; i < nu; i++) {
        let A = 0, r = 0, d = 0
        for (let j = 0; j < nv; j++) { A += (Math.hypot(...area(g[i][j], g[i + 1][j], g[i + 1][j + 1])) + Math.hypot(...area(g[i][j], g[i + 1][j + 1], g[i][j + 1]))) / 2; r += dist(g[i][j], g[i + 1][j]); d += dist(g[i][j], g[i + 1][j + 1]) }
        const sr = step(A / r), sd = step(A / d)
        for (let j = 0; j <= nv; j++) { row[i][j] = j % sr === 0 || j === nv; if (j < nv) dia[i][j] = (i - j + 64) % sd === 0 }
      }
      for (const [m, k] of [[row, 0], [dia, 1]] as [boolean[][], number][]) for (let c = -nv; c <= nu; c++) { // no joint breaks off and starts again
        const line: XY[] = []
        if (k) { for (let i = 0; i < nu; i++) if (i - c >= 0 && i - c < nv) line.push([i, i - c]) } else if (c >= 0 && c <= nv) for (let i = 0; i < nu; i++) line.push([i, c])
        const on = line.map(([i, j]) => m[i][j]), a = on.indexOf(true), b = on.lastIndexOf(true)
        if (a >= 0) for (let q = a; q <= b; q++) m[line[q][0]][line[q][1]] = true
      }
      for (let more = true; more;) { // a joint runs on until it ends on one that goes on
        more = false
        for (let i = 1; i < nu; i++) for (let j = 1; j < nv; j++) {
          const r0 = row[i - 1][j], r1 = row[i][j], d0 = dia[i - 1][j - 1], d1 = dia[i][j]
          if (r0 !== r1 && !(d0 && d1)) { row[i - 1][j] = row[i][j] = true; more = true }
          if (d0 !== d1 && !(r0 && r1)) { dia[i - 1][j - 1] = dia[i][j] = true; more = true }
        }
      }
    }
    type Tri = { v: V3[]; n: V3[]; on: boolean[]; key: string[]; w: number }
    const tris: Tri[] = []
    for (const [i, j] of cells) {
      const [A, B, C, D] = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]], same = (a: V3, b: V3) => dist(a, b) < 1e-3
      const on = dia[i][j] || (same(B, C) && row[i][j]) || (same(A, D) && row[i][j + 1])
      corners(i, j).forEach((t, k) => {
        const v = t.map(([a, b]) => g[a][b]), S = Math.hypot(...area(v[0], v[1], v[2]))
        if (S < 2e-3) return
        const n = t.map(([a, b]) => N[a][b]), alt = S / Math.max(dist(v[0], v[1]), dist(v[1], v[2]), dist(v[2], v[0]))
        tris.push({ v, n, on: !clad ? [false, false, false] : k ? [on, row[i][j + 1], i === 0] : [row[i][j], i === nu - 1, on], key: t.map((a, q) => [a.join(), t[(q + 1) % 3].join()].sort().join('|')), w: Math.min(0.045, alt * 0.12) })
      })
    }
    // A joint of half width w beside an edge; where it runs into an edge without one, both sides agree on the spot.
    const spots = new Map<string, number[]>(), sin = (t: Tri, k: number) => { const a = unit(sub(t.v[(k + 1) % 3], t.v[k])), b = unit(sub(t.v[(k + 2) % 3], t.v[k])); return Math.max(0.05, Math.hypot(...cross(a, b))) }
    const spot = (t: Tri, k: number, edge: number) => `${t.key[edge]}@${t.v[k].map((x) => x.toFixed(3)).join()}`
    for (const t of tris) for (let k = 0; k < 3; k++) {
      const next = k, prev = (k + 2) % 3
      if (t.on[next] && !t.on[prev]) { const s = spot(t, k, prev); spots.set(s, [...(spots.get(s) ?? []), t.w / sin(t, k)]) }
      if (t.on[prev] && !t.on[next]) { const s = spot(t, k, next); spots.set(s, [...(spots.get(s) ?? []), t.w / sin(t, k)]) }
    }
    const joint = p === skirt ? seam : skirt
    for (const t of tris) {
      if (!clad) { put(p, t.v, t.n); continue }
      const V: V3[] = [], M: V3[] = [], first: V3[] = [], last: V3[] = []
      t.v.forEach((x, k) => {
        const next = k, prev = (k + 2) % 3, far = (edge: number) => { const l = spots.get(spot(t, k, edge)); return l ? l.reduce((a, b) => a + b, 0) / l.length : 0 }
        const toNext = unit(sub(t.v[(k + 1) % 3], x)), toPrev = unit(sub(t.v[prev], x)), q = t.w / sin(t, k)
        if (!t.on[next] && !t.on[prev]) { // a joint passes by outside this corner: cut the tip off
          first[k] = add(x, toPrev, far(prev)); last[k] = add(x, toNext, far(next))
          put(joint, [x, last[k], first[k]], [t.n[k], t.n[k], t.n[k]]); V.push(first[k], last[k]); M.push(t.n[k], t.n[k])
          return
        }
        first[k] = last[k] = add(add(x, toPrev, t.on[next] ? (t.on[prev] ? q : far(prev)) : 0), toNext, t.on[prev] ? (t.on[next] ? q : far(next)) : 0)
        V.push(first[k]); M.push(t.n[k])
      })
      put(p, V, M)
      for (let k = 0; k < 3; k++) if (t.on[k]) { const l = (k + 1) % 3; put(joint, [t.v[k], t.v[l], first[l], last[k]], [t.n[k], t.n[l], t.n[l], t.n[k]]) }
    }
  }
  /** Round the bend in the rows where an arm's outer part meets its inner part; the edges stay. */
  const smooth = (g: V3[][]) => {
    for (let k = 0; k < 14; k++) g = g.map((c, i) => (i && i < g.length - 1 ? c.map((q, j) => mix(q, mix(g[i - 1][j], g[i + 1][j], 0.5), 0.5 * Math.sin((Math.PI * j) / (c.length - 1)))) : c))
    return g
  }
  /** A strip between two chains of points, facing o (or up). */
  const strip = (p: Part, a: V3[], b: V3[], o: V3 | ((i: number) => V3)) => {
    for (let i = 0; i < a.length - 1; i++) face(p, [a[i], a[i + 1], b[i + 1], b[i]], typeof o === 'function' ? o(i) : o)
  }
  const sample = nodes
  /** A polygon with an inward corner, as triangles from its first point, which sees all of it. */
  const fan = (p: Part, v: V3[], o: V3) => { for (let i = 1; i < v.length - 1; i++) face(p, [v[0], v[i], v[i + 1]], o) }
  const down = (v: V3[], z = -FOOT) => v.map((q) => [q[0], q[1], z] as V3)

  // ---------------------------------------------------------------- the great west arm
  const A: XY[] = [[-37.6, 43], [-46.3, 26.6], [-50.7, 15], [-53.1, 6.9], [-53.3, 0], [-51.8, -5.6], [-48.7, -11.2], [-41.8, -16.8], [-34.4, -20.3], [-26.2, -21.6], [-17.6, -21.4], [-10.3, -20.2], [-2.7, -17.8]]
  const inset = (d: number, z: number[]): V3[] => A.map(([x, y], i) => {
    const a = A[Math.max(0, i - 1)], b = A[Math.min(A.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [x - ((b[1] - a[1]) / l) * d, y + ((b[0] - a[0]) / l) * d, z[i]]
  })
  const aFoot = curve(inset(0.9, A.map(() => 0)))
  const aFold = curve(inset(0, [2.7, 2.8, 2.9, 3, 3.1, 3.1, 3.1, 2.9, 2.7, 2.3, 1.9, 1.6, 1.3]))
  const aRim = curve(inset(1.8, [9.7, 10.3, 10.9, 11.2, 11.4, 11.4, 11.1, 10.3, 9.4, 8.2, 6.7, 5.3, 3.9]))
  // All roofs turn round the hub, where they meet in one point. The seams
  // between them are shared: 28 steps from the outer wall in to the hub.
  const HUB: V3 = [6, -12, 9.4], NC = 28
  const E0 = aRim(1), end = (a: V3, b: V3, z: number) => mix(a, b, (z - a[2]) / (b[2] - a[2]))
  const K0: V3 = [-11.6, 22.7, 0], K1: V3 = [-12.3, 23.6, 10.9], V0 = end(K0, K1, 8) // the corner between the great arm's gable and the north arm
  const aRidge = curve([[-29, 36, 11.6], [-33, 21, 13.1], [-34, 9, 13.7], [-32, 2, 13.4], [-27, -5, 12], [-20, -8.5, 10.4], [-11, -11.6, 7.8], E0])
  const valley = sample(curve([V0, [-14.5, 15, 7.6], [-14, 8, 7.2], [-10.5, 1, 6.6], [-6.4, -6, 5.8], [-4.4, -11.5, 4.9], E0]), NC)
  const valley2 = valley.flatMap((q, i) => (i ? [mix(valley[i - 1], q, 0.5), q] : [q])) // twice as many, on the same line
  const NA = 2 * NC, foot = sample(aFoot, NA), fold = sample(aFold, NA), rim = sample(aRim, NA), top = sample(aRidge, NA)
  const R = (d: number, l: number) => (detail ? d : l)
  shell(skirt, between(foot, fold, 1), [-1, -0.3, 0], -1)
  shell(alu, between(fold, rim, R(4, 1)), [-1, -0.3, 0], -1)
  shell(alu, between(rim, top, R(8, 2)), [0, 0, 1], -1)
  shell(alu, between(top, valley2, R(8, 2)), [0, 0, 1], 1)
  strip(conc, down(foot), foot, (i) => [foot[i][1] - foot[i + 1][1] > 0 ? -1 : 0.0001, foot[i][1] - foot[i + 1][1] > 0 ? -0.2 : -1, 0])
  // Its north-east gable: no photo, left plain.
  fan(white, [[K0[0], K0[1], -FOOT], K0, V0, top[0], rim[0], fold[0], foot[0], [foot[0][0], foot[0][1], -FOOT]], [0.6, 0.8, 0])

  // ---------------------------------------------------------------- the north arm
  const bFoot = curve([[-11.6, 22.7, 0], [-5.4, 29.3, 0], [0.7, 36.6, 0], [9.8, 45.4, 0], [19.1, 53.2, 0]])
  const bRim = curve([[-12.3, 23.6, 10.9], [-6.3, 30.1, 11.3], [-0.3, 37.4, 11], [9, 46.4, 10.3], [20.1, 54.8, 9.6]])
  const bIn = sample(curve([K1, [-14.5, 15, 10.5], [-14, 8, 9.6], [-10.5, 1, 8.7], [-6.4, -6, 7.6], [-4.4, -11.5, 5.9], E0]), NC)
  const bEast = curve([[20.1, 54.8, 9.6], [24.6, 39, 8.7], [28.4, 28, 8.1], [30.9, 21, 7.8]])
  const NB = 16, bf = sample(bFoot, NB), br = sample(bRim, NB), bm = bf.map((q, i) => mix(q, br[i], 0.45))
  shell(alu, between(bf, bm, R(2, 1)), [-0.7, 0.7, 0], -1)
  shell(alu, between(bm, br, R(3, 1)), [-0.7, 0.7, 0], 1)
  { // the tall three-pane window near the tip
    const out = unit([-0.65, 0.76, -0.1])
    const at = (q: number, t: number, d: number) => { const k = Math.min(NB - 1, Math.floor(q * NB)), f = q * NB - k; return add(mix(mix(bm[k], bm[k + 1], f), mix(br[k], br[k + 1], f), t), out, d) }
    const U = [0.68, 0.688, 0.75, 0.8125, 0.862, 0.87] // broken where the wall is
    const pane = (p: Part, u: number[], t0: number, t1: number, d: number) => strip(p, u.map((q) => at(q, t0, d)), u.map((q) => at(q, t1, d)), [-0.65, 0.76, 0])
    pane(white, U, 0.02, 0.985, 0.14)
    for (const [t, o] of [[0.02, -1], [0.985, 1]]) strip(white, U.map((q) => at(q, t, 0)), U.map((q) => at(q, t, 0.14)), [0, 0, o])
    for (const [q, o] of [[0.68, -1], [0.87, 1]]) face(white, [at(q, 0.02, 0), at(q, 0.02, 0.14), at(q, 0.985, 0.14), at(q, 0.985, 0)], [0.76 * o, 0.65 * o, 0])
    for (let k = 0; k < 3; k++) pane(win, U.slice(1, -1), 0.05 + k * 0.313, 0.33 + k * 0.313, 0.2)
  }
  strip(conc, down(bf), bf, [-0.7, 0.7, 0])
  shell(alu, between(valley, bIn, 1), [-1, 0, 0.2], 1)
  // Roof: from the west rim over to the east eave, and on round to the hub.
  const cValley = sample(curve([[30.9, 21, 7.8], [22, 16.5, 7.9], [14, 9, 8], [8, 0, 8.3], HUB]), NC)
  const bE = sample(bEast, NB)
  shell(alu, smooth(between([...[...br].reverse(), ...bIn.slice(1)], [...bE, ...cValley.slice(1)], R(16, 4))), [0, 0, 1], 1)
  const bEf = straight(bf[NB], [30.9, 21, 0], NB)
  strip(conc, down(bEf), bEf, [1, 0.3, 0])
  strip(white, bEf, bE, [1, 0.3, 0])

  // ---------------------------------------------------------------- the east arm
  const cFoot = curve([[30.9, 21, 0], [34.7, 20.5, 0], [38.9, 19.2, 0], [42.4, 16.9, 0], [45.9, 14.4, 0], [52.5, 8.7, 0], [56.6, 4, 0]])
  const cHead = curve([[30.9, 21, 6.9], [34.7, 20.5, 6.7], [38.9, 19.2, 6.4], [42.4, 16.9, 5.9], [45.9, 14.4, 5.3], [52.5, 8.7, 3.7], [56.766, 4, 2.6]])
  const cRim = curve([[30.9, 21, 10.2], [34.8, 21, 10.4], [39.2, 19.7, 10.6], [42.8, 17.4, 10.6], [46.3, 14.9, 10.2], [52.9, 9.1, 7.2], [56.9, 4, 4.7]])
  const cIn = sample(curve([[30.9, 21, 10.2], [22, 16.5, 10], [14, 9, 9.6], [8, 0, 9.3], HUB]), NC)
  const cEnd = curve([[56.9, 4, 4.7], [48.6, -3.8, 6.8], [40.7, -11.6, 8.6]])
  const dValley = sample(curve([[40.7, -11.6, 8.6], [34, -12, 8.8], [24, -8.5, 8.8], [15, -8, 8.9], HUB]), NC)
  const n = 14 // the same foot in both models, so both meet the terrain alike
  const cf = sample(cFoot, n), ch = sample(cHead, n), no = (i: number): V3 => [cf[i][1] - cf[i + 1][1], cf[i + 1][0] - cf[i][0], 0]
  strip(conc, down(cf), cf, no)
  strip(win, cf, ch, no)
  const cr = sample(cRim, n), ce = sample(cEnd, n)
  shell(alu, between(ch, cr, R(2, 1)), [0.3, 1, 0], -1)
  /** Glazing bars along a curved front, between its foot and head. */
  const bars = (f: V3[], h: V3[], o: (i: number) => V3, z: number[], t = 0.09) => {
    for (const z0 of z) for (let i = 0; i < f.length - 1; i++) {
      const a = f[i], b = f[i + 1], u = unit(o(i)), ta = h[i][2], tb = h[i + 1][2]
      if (z0 + t > Math.min(ta, tb)) continue
      const P = (q: V3, z: number): V3 => [q[0] + u[0] * 0.12, q[1] + u[1] * 0.12, z]
      face(white, [P(a, z0 - t), P(b, z0 - t), P(b, z0 + t), P(a, z0 + t)], o(i))
      if (detail) face(white, [P(a, z0 + t), P(b, z0 + t), [b[0], b[1], z0 + t], [a[0], a[1], z0 + t]], [0, 0, 1])
    }
  }
  bars(cf, ch, no, detail ? [0.15, 1, 1.9, 2.8, 3.7, 4.6, 5.5] : [1.4, 2.9, 4.4], detail ? 0.08 : 0.14)
  shell(alu, smooth(between([...[...cr].reverse(), ...cIn.slice(1)], [...ce, ...dValley.slice(1)], R(12, 3))), [0, 0, 1], 1)
  shell(alu, between(cValley, cIn, 1), [0, 1, 0.3], -1)
  strip(white, down(straight([56.6, 4, 0], [40.7, -11.6, 0], n)), straight([56.6, 4, 0], [40.7, -11.6, 0], n), [0.7, -0.7, 0])
  strip(white, straight([56.6, 4, 0], [40.7, -11.6, 0], n), ce, [0.7, -0.7, 0])

  // ---------------------------------------------------------------- the south-east wedge
  const dFoot = curve([[40.7, -11.6, 0], [44, -17.4, 0], [45.2, -21.4, 0], [45.2, -27.1, 0], [44.2, -32.1, 0], [43.9, -34, 0]])
  const dRim = curve([[40.7, -11.6, 11.4], [44.2, -17.2, 9.2], [45.5, -21.4, 7.9], [45.6, -27.1, 6.4], [44.8, -32.1, 5.3], [44.5, -35.2, 4.9]])
  const C0: V3 = [44.5, -35.2, 4.9], W0: V3 = [18.4, -33.2, 7.1]
  const ND = 10, df = sample(dFoot, ND), dr = sample(dRim, ND)
  shell(alu, between(df, dr, R(3, 1)), [1, 0, 0], 1)
  strip(conc, down(df), df, [1, 0, 0])
  // The entrance arm's outer edge: its eave, then on inside as the seam between the two roofs.
  const OUT: V3[] = [[-27.1, -51.9, 0.5], [-17, -52.3, 1.7], [-7.8, -50.6, 3.2], [1.3, -48.2, 4.7], [8.3, -45.1, 5.8], [12, -42.3, 6.3], [14.6, -39.9, 6.6], [16.5, -37.7, 6.8], [18.4, -32, 7.3], [18.3, -22, 8.5], [14.5, -15, 9.2], HUB]
  const outer = curve(OUT), lens = OUT.map((q, i) => (i ? dist(OUT[i - 1], q) : 0)), sQ = lens.slice(0, 9).reduce((a, b) => a + b) / lens.reduce((a, b) => a + b)
  const N1 = 22, N2 = 17, share = [...Array.from({ length: N1 }, (_, i) => (sQ * i) / N1), ...Array.from({ length: N2 + 1 }, (_, i) => sQ + ((1 - sQ) * i) / N2)]
  const ro = share.map(outer)
  // The roof rises from the south eave to a ridge. Below the peak a long dark
  // well is cut into it (photos 2 and 3 look into it): its upper edge is the
  // ridge from the peak pk down to pw, its lower edge q2-q1. q2 is where the
  // sight lines of the two photos cross; q1 and pw are seen in one only.
  const pk: V3 = [35, -17, 12.1], pw: V3 = [28.5, -15.5, 10.1], q1: V3 = [29.7, -20.2, 8.9], q2: V3 = [38, -20, 11.4], J0: V3 = [40.7, -11.6, 11.4]
  const NV = 6, ridgeW = sample(curve([pw, [18, -10.5, 9.6], HUB]), N2 - 1), wellE = straight(q1, pw, 2)
  const cq = straight(C0, q2, NV)
  shell(alu, cq.map((_, i) => dr.map((q) => mix(q, q2, i / NV)).reverse()), [1, 0, 1], 1) // from the east rim up to q2
  shell(alu, [0, 1, 2, 3, 4, 5, 6].map((i) => straight(mix(pk, J0, i / NV), mix(q2, J0, i / NV), 2)), [0, 0, 1], 1) // and from q2 to the ridge
  shell(alu, between(straight(C0, W0, ND), straight(q2, q1, ND), NV), [0, -0.3, 1], 1)
  shell(alu, smooth(between([W0, ...ro.slice(N1)], [...wellE, ...ridgeW.slice(1)], NV)), [0, 0, 1], 1)
  shell(alu, between(dValley, [...straight(J0, pk, NV), ...straight(pk, pw, NC - NV - N2 + 1).slice(1), ...ridgeW.slice(1)], 1), [0, 1, 0.5], 1)
  { // the well: a floor sunk below the roof, and its four sides
    const w = [q2, pk, pw, q1], b = w.map((q): V3 => [q[0], q[1], q[2] - 1.1])
    shell(skirt, between(straight(b[1], b[2], 4), straight(b[0], b[3], 4), 2), [0, 0, 1])
    w.forEach((q, i) => { const l = (i + 1) % 4; face(seam, [b[i], b[l], w[l], q], [q[1] - w[l][1], w[l][0] - q[0], 0]) }) // the corners run anticlockwise
  }
  // South wall: flat pale panels under a dark eave.
  const s0: V3 = [18.4, -32, 0], s1: V3 = [43.9, -34, 0], CB = mix(s1, C0, 4.4 / 4.9)
  face(white, [[s0[0], s0[1], -FOOT], [s1[0], s1[1], -FOOT], [s1[0], s1[1], 4.5], [s0[0], s0[1], 6.7]], [0, -1, 0])
  face(seam, [W0, C0, CB, [18.4, -33.2, 6.4]], [0, -1, 0])
  face(seam, [W0, [18.4, -33.2, 6.4], [18.4, -32, 6.7], [18.4, -32, 7.3]], [-1, 0, 0])
  face(seam, [[18.4, -33.2, 6.4], CB, [43.9, -34, 4.5], [18.4, -32, 6.7]], [0, 0, -1])
  face(white, [[s1[0], s1[1], 0], CB, [s1[0], s1[1], 4.5]], [-1, -0.5, 0])
  // A hidden floor over the delivery yard, the lowest ground, 2 cm deeper than
  // the rest: the map samples a model's feet, and this way it grounds the low
  // and the detail model on the same spot.
  for (const [y, x0] of [[-29.2, 12], [-31.7, 12], [-34.2, 9.2], [-36.6, 7.6]]) for (let k = 0; k < 3; k++)
    face(conc, [[x0 + k * 2.6, y, -FOOT - 0.02], [x0 + (k + 1) * 2.6, y, -FOOT - 0.02], [x0 + (k + 0.5) * 2.6, y + 0.8, -FOOT - 0.02]], [0, 0, 1])
  const onS = (p: Part, u0: number, u1: number, z0: number, z1: (u: number) => number, d: number) => {
    const q = (u: number, z: number): V3 => [s0[0] + (u * (s1[0] - s0[0])) / 25.6, s0[1] + (u * (s1[1] - s0[1])) / 25.6 - d, z]
    face(p, [q(u0, z0), q(u1, z0), q(u1, z1(u1)), q(u0, z1(u0))], [0, -1, 0])
  }
  onS(seam, 1.2, 2.3, 0.05, () => 2.2, 0.06)
  if (detail) {
    onS(skirt, 1.3, 2.2, 0.05, () => 2.1, 0.1)
    for (const z of [2.3, 4.4]) onS(skirt, 0.2, Math.min(25.4, (6.5 - z) * 11.6), z, () => z + 0.06, 0.05)
    for (let u = 4.27; u < 25; u += 4.27) onS(skirt, u, u + 0.06, 0.1, (x) => 6.6 - 0.086 * x, 0.05)
  }

  // ---------------------------------------------------------------- the entrance arm
  const eEave: Line = (s) => outer(s * sQ), eFoot: Line = (s) => { const q = eEave(s); return [q[0], q[1], 0] }
  const crest = curve([[-26.5, -48, 1], [-18, -46.8, 3.4], [-11, -43.6, 5.9], [-5, -39, 8.1], [0, -33.5, 9.8], [3.4, -27, 10.5], [5.4, -20, 10.3], HUB])
  const lip = curve([[-25.8, -43.5, 0.55], [-19.4, -43.1, 2], [-15, -41.2, 3.1], [-10.4, -37.9, 4.6], [-7.4, -35, 5.7], [-4.9, -28.8, 6.7], [-3.4, -23, 5.8], E0])
  const sill = curve([[-25.8, -43.5, 0.25], [-19.2, -43.6, 0.3], [-14, -42.2, 1], [-9.2, -39, 1.8], [-6, -36, 2.4], [-3.2, -29.5, 3], [-1.8, -23, 3], end(fold[NA], E0, 2.9)])
  const NE = R(16, 4), le = share.map(lip), sl = share.map(sill)
  // One smooth hump from the outer edge over the crest to the lip; at the hub it closes on the north arm's roof.
  const hump = share.map((s, i) => { const a = curve([ro[i], crest(s), le[i]].filter((q, k, l) => !k || dist(q, l[k - 1]) > 0.01)), m = i === share.length - 1 ? 0 : dist(ro[i], crest(s)) / (dist(ro[i], crest(s)) + dist(crest(s), le[i])); return Array.from({ length: NE + 1 }, (_, j) => a(j < NE / 2 ? (m * j * 2) / NE : m + (1 - m) * ((j * 2) / NE - 1))) })
  shell(alu, hump, [0, 0, 1], 1)
  shell(alu, between(le, sl, R(2, 1)), [-0.7, 0.7, 0], -1)
  const eo2 = ro.slice(0, N1 + 1), ef = eo2.map((q): V3 => [q[0], q[1], 0])
  shell(alu, between(ef, eo2, R(3, 1)), [0.4, -1, 0], 1)
  strip(conc, down(ef), ef, (i) => [ef[i + 1][1] - ef[i][1], ef[i][0] - ef[i + 1][0], 0])
  strip(alu, down(hump[0]), hump[0], [-1, 0.15, 0])
  // The long window under the clad band, on its south-east side.
  const band = Array.from({ length: detail ? 15 : 7 }, (_, i, a = detail ? 14 : 6) => 0.53 + (0.42 * i) / a)
  const eo = (s: number): V3 => { const a = eFoot(s - 0.01), b = eFoot(s + 0.01); return unit([b[1] - a[1], a[0] - b[0], 0]) }
  const bandAt = (s: number, z: number, d: number) => { const e = eEave(s), f = eFoot(s); return add([f[0] + (e[0] - f[0]) * (z / 7), f[1] + (e[1] - f[1]) * (z / 7), z], eo(s), d) }
  const bTop = (s: number) => 0.9 + 2.2 * Math.min(1, (s - 0.53) / 0.16 + 0.05)
  strip(win, band.map((s) => bandAt(s, 0.8, 0.12)), band.map((s) => bandAt(s, bTop(s), 0.12)), (i) => eo(band[i]))
  strip(win, band.map((s) => bandAt(s, bTop(s), 0)), band.map((s) => bandAt(s, bTop(s), 0.12)), [0, 0, 1])
  for (const [s, o] of [[band[0], -1], [band[band.length - 1], 1]]) { const e = eo(s); face(win, [bandAt(s, 0.8, 0), bandAt(s, 0.8, 0.12), bandAt(s, bTop(s), 0.12), bandAt(s, bTop(s), 0)], [-e[1] * o, e[0] * o, 0]) }
  for (const z of detail ? [1.3, 1.85, 2.4] : [1.55, 2.3]) for (let i = 0; i < band.length - 1; i++) if (bTop(band[i]) > z + 0.1)
    face(white, [bandAt(band[i], z - 0.06, 0.18), bandAt(band[i + 1], z - 0.06, 0.18), bandAt(band[i + 1], z + 0.06, 0.18), bandAt(band[i], z + 0.06, 0.18)], eo(band[i]))

  // The entrance: a glazed front set back under the lip, a clad wall at each end.
  const inner = curve([[-19, -44.6, 0], [-14.5, -44.4, 0], [-9, -42.5, 0], [-3.8, -38.8, 0], [0, -33, 0], [1.6, -27, 0], [1.6, -22, 0], [0.2, -18.2, 0], [sl[N1 + N2][0], sl[N1 + N2][1], 0]])
  const m = share.length - 1, inn = share.map(inner)
  const io = (i: number): V3 => [inn[i][1] - inn[i + 1][1], inn[i + 1][0] - inn[i][0], 0]
  const head = inn.map((q, i) => [q[0], q[1], i === m ? sl[i][2] : Math.max(0.25, sl[i][2] + 0.15)] as V3)
  strip(seam, sl, head, [0, 0, -1])
  face(conc, [[-25.8, -43.5, -FOOT], [-19, -44.6, -FOOT], [-19, -44.6, 0.45], [-25.8, -43.5, 0.25]], [0, 1, 0])
  for (const o of [1, -1]) fan(alu, [sl[m], [inn[m][0], inn[m][1], -FOOT], [foot[NA][0], foot[NA][1], -FOOT], foot[NA], fold[NA]], [o, 0, 0]) // the end of the great arm's wall
  const glassy = (i: number) => share[i] > 0.27 && share[i] < 0.73
  for (let i = 0; i < m; i++) {
    face(glassy(i) ? win : skirt, [inn[i], inn[i + 1], head[i + 1], head[i]], io(i))
    face(conc, [[inn[i][0], inn[i][1], -FOOT], [inn[i + 1][0], inn[i + 1][1], -FOOT], inn[i + 1], inn[i]], io(i))
  }
  const gl = inn.map((_, i) => i).filter(glassy), gf = [...gl, gl[gl.length - 1] + 1].map((i) => inn[i]), gh = [...gl, gl[gl.length - 1] + 1].map((i) => head[i])
  bars(gf, gh, (i) => io(gl[i]), detail ? [0.1, 0.7, 1.3, 1.9, 2.5] : [0.9, 1.8], detail ? 0.06 : 0.1)

  if (detail) for (let i = 2; i < gf.length - 1; i += 2) { // posts
    const o = unit(io(gl[i])), t = unit(sub(gf[i + 1], gf[i])), p = (k: number, z: number) => add([gf[i][0], gf[i][1], z], add([t[0] * k, t[1] * k, 0], o, 0.14), 1)
    face(white, [p(-0.05, 0), p(0.05, 0), p(0.05, gh[i][2]), p(-0.05, gh[i][2])], o)
  }

  // ---------------------------------------------------------------- the pool's concrete rim
  const RIM: XY[] = [[-1.6, -20.4], [-3.4, -24.5], [-6.1, -28.2], [-8.5, -30.4], [-11.2, -31.9], [-16.4, -33.2], [-24.2, -33.2], [-30.9, -31.8], [-38.9, -29.3], [-45, -26.3], [-50.2, -23.3], [-58.2, -16.8], [-63.1, -11], [-64.9, -3.2], [-64.9, 2.4], [-64.5, 9.1], [-62.1, 19.5], [-58.1, 29.3], [-52.5, 37.5], [-44.7, 45.3], [-38.3, 49.5]]
  const wall = (p: XY[], top: (i: number) => number, thick: number) => {
    const off = (d: number, z: (i: number) => number) => p.map(([x, y], i) => {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [x + ((b[1] - a[1]) / l) * d, y - ((b[0] - a[0]) / l) * d, z(i)] as V3
    })
    const o = off(0, top), q = off(-thick, top), bo = down(o), bi = down(q)
    for (let i = 0; i < p.length - 1; i++) {
      const v = sub(q[i], o[i])
      face(conc, [bo[i], bo[i + 1], o[i + 1], o[i]], [-v[0], -v[1], 0])
      face(conc, [bi[i], bi[i + 1], q[i + 1], q[i]], [v[0], v[1], 0])
      face(conc, [o[i], o[i + 1], q[i + 1], q[i]], [0, 0, 1])
    }
    for (const i of [0, p.length - 1]) { const j = i ? i - 1 : 1; face(conc, [bo[i], bi[i], q[i], o[i]], [p[i][0] - p[j][0], p[i][1] - p[j][1], 0]) }
  }
  wall(RIM, (i) => [2.9, 2.9, 2.5, 1.7, 1.2][i] ?? 0.95, 0.45)

  for (const p of [alu, skirt, seam, white, win, conc]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT + 0.02
  // Floodlit from the plaza: the great arm's and the entrance arm's walls, fading over the roofs.
  const ramp = (v: number) => Math.min(1, Math.max(0, v))
  const flood = (k: number) => ([x, y]: V3, n: V3) => k * Math.max(ramp((-8 - x) / 24), ramp((-26 - y) / 12)) * (1 - 0.75 * ramp(n[2]))
  return [
    { part: alu, material: { ...finish('aluminium', 0xc9cdcf, 0.6), floodlight: flood(0.55) } },
    { part: skirt, material: { ...finish('aluminium-shade', 0xa3a9ac, 0.6), floodlight: flood(0.4) } },
    { part: seam, material: finish('steel-grey', 0x747c82) },
    { part: white, material: finish('white-panel', 0xdfe2e2) },
    { part: win, material: PALETTE.window },
    { part: conc, material: finish('concrete', 0xc3c0b7) },
  ]
}

const extras = { title: 'Den Blå Planet, Kastrup', generator: 'generators/copenhagen-blaa-planet.ts' }
if (import.meta.main) {
  ship('copenhagen-blaa-planet', 'copenhagen-blaa-planet', build(false), extras, 6500, 250_000)
  ship('copenhagen-blaa-planet', 'copenhagen-blaa-planet.detail', build(true), extras, 40_000, 1_500_000)
}
