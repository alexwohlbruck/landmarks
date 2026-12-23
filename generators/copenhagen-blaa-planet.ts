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
 * Simplified: the shingles are drawn several times life size with fine open
 * joints, and only close up; from afar the shells are smooth, as in the photos. The water is left to the map; the pool's
 * concrete wall is drawn. No snow rails, cameras, fences or signs.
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
type Surface = (s: number, t: number) => V3
/** The ruled surface between two curves. */
const ruled = (a: Line, b: Line): Surface => (s, t) => { const p = a(s), q = b(s); return add([p[0] * (1 - t), p[1] * (1 - t), p[2] * (1 - t)], q, t) }
/** A surface through three curves, smooth across the middle one. */
const arched3 = (a: Line, m: Line, b: Line): Surface => (s, t) => curve([a(s), m(s), b(s)])(t)

/** Clip a convex polygon to the unit square. */
function clip(pts: XY[]): XY[] {
  for (const f of [(q: XY) => q[0], (q: XY) => 1 - q[0], (q: XY) => q[1], (q: XY) => 1 - q[1]]) {
    const out: XY[] = []
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length], fa = f(a), fb = f(b)
      if (fa >= -1e-9) out.push(a)
      if (fa * fb < -1e-14) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
    })
    pts = out
  }
  return pts
}

function build(detail: boolean) {
  const alu = new Part(), skirt = new Part(), seam = new Part(), white = new Part(), win = new Part(), conc = new Part()

  /**
   * A shell clad in diamond shingles: a dark backing, and the shingles laid
   * on it with their joints left open. w and h are a shingle's diagonals.
   */
  function shell(p: Part, S: Surface, hint: V3, w: number, h: number, tiles = detail, way = 0) {
    const e = 1e-3
    const raw = (s: number, t: number) => {
      const a = Math.min(1 - e, Math.max(e, s)), b = Math.min(1 - e, Math.max(e, t))
      return unit(cross(sub(S(a + e, b), S(a - e, b)), sub(S(a, b + e), S(a, b - e))))
    }
    const c = raw(0.5, 0.5), sign = way || (c[0] * hint[0] + c[1] * hint[1] + c[2] * hint[2] < 0 ? -1 : 1)
    // Where a shell narrows, split it, so its shingles keep their size.
    const along = (t: number) => { let l = 0; for (let i = 0; i < 12; i++) l += dist(S(i / 12, t), S((i + 1) / 12, t)); return l }
    const l0 = along(0.02), l1 = along(0.98), w0 = dist(S(0.02, 0), S(0.02, 1)), w1 = dist(S(0.98, 0), S(0.98, 1))
    if (tiles && Math.max(w0, w1) > 1.7 * Math.min(w0, w1) && Math.max(l0, l1) > w && Math.max(w0, w1) > h * 1.2) {
      shell(p, (a, b) => S(a / 2, b), hint, w, h, tiles, sign); shell(p, (a, b) => S(0.5 + a / 2, b), hint, w, h, tiles, sign); return
    }
    if (tiles && Math.max(l0, l1) > 1.7 * Math.min(l0, l1) && Math.max(w0, w1) > h && Math.max(l0, l1) > w * 1.2) {
      shell(p, (a, b) => S(a, b / 2), hint, w, h, tiles, sign); shell(p, (a, b) => S(a, 0.5 + b / 2), hint, w, h, tiles, sign); return
    }
    const N = (s: number, t: number) => raw(s, t).map((x) => x * sign) as V3
    let Ls = 0, Lt = 0
    for (let i = 0; i < 20; i++) { Ls += dist(S(i / 20, 0.5), S((i + 1) / 20, 0.5)); Lt = Math.max(Lt, dist(S(i / 20, 0), S(i / 20, 1))) }
    // Smooth shells all divide alike, so neighbours meet without cracks.
    const nu = tiles ? Math.max(2, Math.round(Ls / (w / 2))) : 24, nv = tiles ? Math.max(1, Math.round(Lt / (h / 2))) : 2
    // backing
    const gs = nu, gt = nv, bp = !tiles ? p : p === skirt ? seam : skirt
    for (let i = 0; i < gs; i++) for (let j = 0; j < gt; j++) {
      const q = ([[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]] as XY[]).map(([a, b]) => [a / gs, b / gt] as XY)
      const P = q.map((x) => S(...x)), M = q.map((x) => N(...x))
      for (const [a, b, d] of [[0, 1, 2], [0, 2, 3]]) if (Math.hypot(...cross(sub(P[b], P[a]), sub(P[d], P[a]))) > 1e-3) bp.tri(P[a], P[b], P[d], undefined, undefined, undefined, [M[a], M[b], M[d]])
    }
    if (!tiles) return
    const gap = 0.035, lift = 0.09
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      if ((i + j) % 2) continue
      const q = clip([[(i - 1) / nu, j / nv], [i / nu, (j - 1) / nv], [(i + 1) / nu, j / nv], [i / nu, (j + 1) / nv]])
      if (q.length < 3) continue
      const m: XY = [q.reduce((a, b) => a + b[0], 0) / q.length, q.reduce((a, b) => a + b[1], 0) / q.length], C = S(...m)
      const r = Math.min(...q.map((x, k) => { // the inscribed circle, to cut an even joint
        const a = S(...x), b = S(...q[(k + 1) % q.length]), g = Math.hypot(...cross(sub(b, a), sub(C, a))), l = dist(a, b)
        return l < 0.05 ? 9 : g / l
      }))
      if (r < gap * 1.6) continue
      const f = 1 - gap / r, v = q.map((x) => [m[0] + (x[0] - m[0]) * f, m[1] + (x[1] - m[1]) * f] as XY)
      const V = v.map((x) => add(S(...x), N(...x), lift)), M = v.map((x) => N(...x))
      {
        const O = add(C, N(...m), lift), n = N(...m)
        v.forEach((_, k) => { const l = (k + 1) % v.length; p.tri(O, V[k], V[l], undefined, undefined, undefined, [n, M[k], M[l]]) })
      }
    }
  }
  /** A strip between two chains of points, facing o (or up). */
  const strip = (p: Part, a: V3[], b: V3[], o: V3 | ((i: number) => V3)) => {
    for (let i = 0; i < a.length - 1; i++) face(p, [a[i], a[i + 1], b[i + 1], b[i]], typeof o === 'function' ? o(i) : o)
  }
  const sample = (l: Line, n: number) => Array.from({ length: n + 1 }, (_, i) => l(i / n))
  const W = detail ? 4.4 : 8.8, H = detail ? 2.5 : 5 // shingles, drawn larger than life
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
  const aRidge = curve([[-29, 36, 11.6], [-33, 21, 13.1], [-34, 9, 13.7], [-32, 2, 13.4], [-27, -5, 12], [-20, -8.5, 10.4], [-11, -11, 8], [-4, -14, 4.8]])
  const valley = curve([[-12, 22.4, 8], [-14.5, 15, 7.6], [-14, 8, 7.2], [-10.5, 1, 6.6], [-6, -6, 5.8], [-3, -14, 4.2]])
  shell(skirt, ruled(aFoot, aFold), [-1, -0.3, 0], W * 0.62, H * 1.3)
  shell(alu, ruled(aFold, aRim), [-1, -0.3, 0], W, H)
  shell(alu, ruled(aRim, aRidge), [0, 0, 1], W, H)
  shell(alu, ruled(aRidge, valley), [0, 0, 1], W, H)
  const foot = sample(aFoot, 40)
  strip(conc, down(foot), foot, (i) => [foot[i][1] - foot[i + 1][1] > 0 ? -1 : 0.0001, foot[i][1] - foot[i + 1][1] > 0 ? -0.2 : -1, 0])
  // Its north-east gable: no photo, left plain.
  const g0 = aRim(0), g1 = aRidge(0), g2 = valley(0)
  face(white, [[-37.2, 42.3, -FOOT], [-11.6, 22.7, -FOOT], g2, g1, g0, aFold(0)], [0.6, 0.8, 0])

  // ---------------------------------------------------------------- the north arm
  const bFoot = curve([[-11.6, 22.7, 0], [-5.4, 29.3, 0], [0.7, 36.6, 0], [9.8, 45.4, 0], [19.1, 53.2, 0]])
  const bRim = curve([[-12.3, 23.6, 10.9], [-6.3, 30.1, 11.3], [-0.3, 37.4, 11], [9, 46.4, 10.3], [20.1, 54.8, 9.6]])
  const bIn = curve([[-12.3, 23.6, 10.9], [-14.5, 15, 10.5], [-14, 8, 9.6], [-10.5, 1, 8.7], [-6, -6, 7.6], [-3, -14, 5.2]])
  const bEast = curve([[20.1, 54.8, 9.6], [24.6, 39, 8.7], [28.4, 28, 8.1], [30.9, 21, 7.8]])
  const bFold = curve([0, 0.25, 0.5, 0.75, 1].map((q) => { const a = bFoot(q), b = bRim(q); return add([a[0] * 0.55, a[1] * 0.55, 0], b, 0.45) }))
  shell(alu, ruled(bFoot, bFold), [-0.7, 0.7, 0], W * 0.62, H * 1.3)
  shell(alu, ruled(bFold, bRim), [-0.7, 0.7, 0], W, H)
  { // the tall three-pane window near the tip
    const S = ruled(bFold, bRim), at = (q: number, t: number, d: number) => add(S(q, t), unit([-0.65, 0.76, -0.1]), d)
    const pane = (p: Part, a: number, b: number, t0: number, t1: number, d: number) => face(p, [at(a, t0, d), at(b, t0, d), at(b, t1, d), at(a, t1, d)], [-0.65, 0.76, 0])
    pane(white, 0.68, 0.87, 0.02, 0.985, 0.22)
    for (let k = 0; k < 3; k++) pane(win, 0.688, 0.862, 0.05 + k * 0.313, 0.33 + k * 0.313, 0.27)
  }
  strip(conc, down(sample(bFoot, 6)), sample(bFoot, 6), [-0.7, 0.7, 0])
  shell(alu, ruled(valley, bIn), [-1, 0, 0.2], W, H)
  // Roof: from the west rim over to the east eave, and on round to the hub.
  const cValley = curve([[30.9, 21, 7.8], [22, 16.5, 7.9], [14, 9, 8], [7, 0, 7.6], [0, -9, 6.4]])
  shell(alu, ruled((s) => bRim(1 - s), bEast), [0, 0, 1], W, H)
  shell(alu, ruled(bIn, cValley), [0, 0, 1], W, H)
  const bE = sample(bEast, 4), bEf = sample(curve([[19.1, 53.2, 0], [30.9, 21, 0]]), 4)
  for (const o of [1, -1]) face(alu, [[-12.3, 23.6, -FOOT], [-11.6, 22.7, -FOOT], [-12, 22.4, 8], [-12.3, 23.6, 10.9]], [-o, -o * 0.3, 0])
  strip(conc, down(bEf), bEf, [1, 0.3, 0])
  strip(white, bEf, bE, [1, 0.3, 0])

  // ---------------------------------------------------------------- the east arm
  const cFoot = curve([[30.9, 21, 0], [34.7, 20.5, 0], [38.9, 19.2, 0], [42.4, 16.9, 0], [45.9, 14.4, 0], [52.5, 8.7, 0], [56.6, 4, 0]])
  const cHead = curve([[30.9, 21, 6.9], [34.7, 20.5, 6.7], [38.9, 19.2, 6.4], [42.4, 16.9, 5.9], [45.9, 14.4, 5.3], [52.5, 8.7, 3.7], [56.6, 4, 2.6]])
  const cRim = curve([[30.9, 21.2, 10.2], [34.8, 21, 10.4], [39.2, 19.7, 10.6], [42.8, 17.4, 10.6], [46.3, 14.9, 10.2], [52.9, 9.1, 7.2], [56.9, 4, 4.7]])
  const cIn = curve([[30.9, 21.2, 10.2], [22, 16.5, 10], [14, 9, 9.6], [7, 0, 8.9], [0, -9, 6.8]])
  const cEnd = curve([[56.9, 4, 4.7], [48.6, -3.8, 6.8], [40.7, -11.6, 8.6]])
  const dValley = curve([[40.7, -11.6, 8.6], [34, -12, 8.8], [24, -8, 8.8], [14, -4, 8.6], [6, -12, 9.4]])
  const n = 14 // the same foot in both models, so both meet the terrain alike
  const cf = sample(cFoot, n), ch = sample(cHead, n), no = (i: number): V3 => [cf[i][1] - cf[i + 1][1], cf[i + 1][0] - cf[i][0], 0]
  strip(conc, down(cf), cf, no)
  strip(win, cf, ch, no)
  shell(alu, ruled(cHead, cRim), [0.3, 1, 0], W, H)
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
  shell(alu, ruled((s) => cRim(1 - s), (s) => cEnd(s)), [0, 0, 1], W, H)
  shell(alu, ruled(cValley, cIn), [0, 1, 0.3], W, H)
  shell(alu, ruled(cIn, dValley), [0, 0, 1], W, H)
  face(white, [[56.6, 4, -FOOT], [40.7, -11.6, -FOOT], [40.7, -11.6, 8.6], [48.6, -3.8, 6.8], [56.9, 4, 4.7]], [0.7, -0.7, 0])

  // ---------------------------------------------------------------- the south-east wedge
  const dFoot = curve([[40.7, -11.6, 0], [44, -17.4, 0], [45.2, -21.4, 0], [45.2, -27.1, 0], [44.2, -32.1, 0], [43.9, -34, 0]])
  const dRim = curve([[40.9, -11.6, 11.4], [44.2, -17.2, 9.2], [45.5, -21.4, 7.9], [45.6, -27.1, 6.4], [44.8, -32.1, 5.3], [44.5, -35.2, 4.9]])
  const eaveS: V3[] = [[18.4, -33.2, 7.1], [44.5, -35.2, 4.9]]
  shell(alu, ruled(dFoot, dRim), [1, 0, 0], W, H)
  strip(conc, down(sample(dFoot, 5)), sample(dFoot, 5), [1, 0, 0])
  // The roof rises from the south eave to the ridge, with the dark panel under the peak.
  const dSouth = curve([[44.5, -35.2, 4.9], [31.5, -34.2, 6], [18.4, -33.2, 7.1]])
  // The entrance arm's outer edge runs on inside as the seam between the two roofs.
  const roofOut = curve([[-27.1, -51.9, 0.3], [-17, -52.3, 1.6], [-7.8, -50.6, 3.2], [1.3, -48.2, 4.7], [8.3, -45.1, 5.8], [14.6, -39.9, 6.6], [18.4, -32, 7.3], [18.2, -22, 8.6], [14, -12, 9.4]])
  let q0 = 0
  for (let q = 0; q < 1; q += 0.002) if (Math.hypot(roofOut(q)[0] - 18.4, roofOut(q)[1] + 32) < Math.hypot(roofOut(q0)[0] - 18.4, roofOut(q0)[1] + 32)) q0 = q
  const west0: V3 = [18.4, -33.2, 7.1]
  const dWest: Line = (q) => (q < 0.05 ? curve([west0, roofOut(q0)])(q / 0.05) : q < 0.7 ? roofOut(q0 + ((1 - q0) * (q - 0.05)) / 0.65) : curve([[14, -12, 9.4], [6, -12, 9.4]])((q - 0.7) / 0.3))
  const pk: V3 = [35, -17, 12.1], pw: V3 = [28.5, -15.5, 10.6]
  const ridgeW = curve([pw, [18, -10, 9.8], [6, -12, 9.4]])
  shell(alu, ruled((s) => dRim(1 - s), () => pk), [0, -0.3, 1], W, H)
  shell(alu, ruled(dSouth, curve([pk, pw])), [0, -0.3, 1], W, H)
  shell(alu, ruled(dWest, ridgeW), [0, 0, 1], W, H)
  const joint: V3 = [40.7, -11.6, 11.4]
  const ridge: Line = (q) => (q < 0.2 ? curve([joint, pk])(q / 0.2) : q < 0.4 ? curve([pk, pw])((q - 0.2) / 0.2) : ridgeW((q - 0.4) / 0.6))
  shell(alu, ruled(dValley, ridge), [0, 1, 0.5], W, H)
  { // dark strip of roof below the ridge
    const S = ruled(dSouth, curve([pk, pw])), k = 0.3, a = (s: number, t: number) => add(S(s, t), [0, -0.1, 1], k)
    face(seam, [a(0.05, 0.99), a(0.98, 0.99), a(1, 0.74), a(0.4, 0.84)], [0, -0.3, 1])
  }
  // South wall: flat pale panels under a dark eave.
  const s0: V3 = [18.4, -32, 0], s1: V3 = [43.9, -34, 0]
  face(white, [[s0[0], s0[1], -FOOT], [s1[0], s1[1], -FOOT], [s1[0], s1[1], 4.5], [s0[0], s0[1], 6.7]], [0, -1, 0])
  face(seam, [eaveS[0], eaveS[1], [44.5, -35.2, 4.4], [18.4, -33.2, 6.4]], [0, -1, 0])
  face(seam, [[18.4, -33.2, 6.4], [44.5, -35.2, 4.4], [43.9, -34, 4.5], [18.4, -32, 6.7]], [0, 0, -1])
  face(white, [[s1[0], s1[1], 0], [44.5, -35.2, 4.4], [s1[0], s1[1], 4.5]], [0.5, -1, 0])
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
  const eFoot = curve([[-27.1, -51.9, 0], [-17, -52.3, 0], [-7.8, -50.6, 0], [1.3, -48.2, 0], [8.3, -45.1, 0], [12, -42.3, 0], [14.6, -39.9, 0], [16.5, -37.7, 0], [18.4, -32, 0]])
  const eEave = curve([[-27.1, -51.9, 0.3], [-17, -52.3, 1.6], [-7.8, -50.6, 3.2], [1.3, -48.2, 4.7], [8.3, -45.1, 5.8], [12, -42.3, 6.3], [14.6, -39.9, 6.6], [16.5, -37.7, 6.8], [18.4, -32, 7.3]])
  const crest = curve([[-26.5, -48, 0.8], [-18, -46.8, 3.4], [-11, -43.6, 5.9], [-5, -39, 8.1], [0, -33.5, 9.8], [3.4, -27, 10.5], [5.4, -20, 10.3], [6, -12, 9.4]])
  const lip = curve([[-25.8, -43.5, 0.3], [-19.4, -43.1, 1.9], [-15, -41.2, 3.1], [-10.4, -37.9, 4.6], [-7.4, -35, 5.7], [-4.9, -28.8, 6.7], [-3.4, -23, 5.8], [-2.9, -17.8, 4]])
  const sill = curve([[-25.8, -43.5, 0.05], [-19.2, -43.6, 0.3], [-14, -42.2, 1], [-9.2, -39, 1.8], [-6, -36, 2.4], [-3.2, -29.5, 3], [-1.8, -23, 3], [-1.6, -17.8, 2.9]])
  shell(alu, arched3(roofOut, crest, lip), [0, 0, 1], W, H)
  shell(alu, ruled(lip, sill), [-0.7, 0.7, 0], W, H)
  shell(alu, ruled(eFoot, eEave), [0.4, -1, 0], W, H)
  strip(conc, down(sample(eFoot, 36)), sample(eFoot, 36), (i) => (i > 27 ? [1, -0.3, 0] : [0.2, -1, 0]))
  face(alu, [[-27.1, -51.9, -FOOT], [-25.8, -43.5, -FOOT], [-25.8, -43.5, 0.3], [-26.5, -48, 0.8], [-27.1, -51.9, 0.3]], [-1, 0.15, 0])
  { // the hub: the arms' roofs meet over the foyer
    const ring: V3[] = [[-3, -14, 5.2], [0, -9, 6.8], [4, -9, 8.2], [6, -12, 9.4], [5.4, -16, 10], [-2.9, -17.8, 4]]
    face(alu, ring, [0, 0, 1])
    face(alu, [[-5, -16.5, 3.4], [-3, -8, 5], [6, -7, 7.4], [9, -12, 8.4], [4, -20, 8.4]], [0, 0, 1]) // closes the seams from above
    face(alu, [[4, -18, 8.2], [6, -10, 8.0], [14, -4.8, 8.0], [24, -9.5, 8.2], [18, -20, 8.1]], [0, 0, 1]) // and those round the south-east roof
  }
  // The long window under the clad band, on its south-east side.
  const band = Array.from({ length: detail ? 15 : 7 }, (_, i, a = detail ? 14 : 6) => 0.53 + (0.42 * i) / a)
  const eo = (s: number): V3 => { const a = eFoot(s - 0.01), b = eFoot(s + 0.01); return unit([b[1] - a[1], a[0] - b[0], 0]) }
  const bandAt = (s: number, z: number, d: number) => { const e = eEave(s), f = eFoot(s); return add([f[0] + (e[0] - f[0]) * (z / 7), f[1] + (e[1] - f[1]) * (z / 7), z], eo(s), d) }
  const bTop = (s: number) => 0.9 + 2.2 * Math.min(1, (s - 0.53) / 0.16 + 0.05)
  strip(win, band.map((s) => bandAt(s, 0.8, 0.24)), band.map((s) => bandAt(s, bTop(s), 0.24)), (i) => eo(band[i]))
  for (const z of detail ? [1.3, 1.85, 2.4] : [1.55, 2.3]) for (let i = 0; i < band.length - 1; i++) if (bTop(band[i]) > z + 0.1)
    face(white, [bandAt(band[i], z - 0.06, 0.32), bandAt(band[i + 1], z - 0.06, 0.32), bandAt(band[i + 1], z + 0.06, 0.32), bandAt(band[i], z + 0.06, 0.32)], eo(band[i]))

  // The entrance: a glazed front set back under the lip, a clad wall at each end.
  const inner = curve([[-19, -44.6, 0], [-14.5, -44.4, 0], [-9, -42.5, 0], [-3.8, -38.8, 0], [0, -33, 0], [1.6, -27, 0], [1.6, -22, 0], [0.2, -17.6, 0], [-2.4, -16.2, 0]])
  const m = 28, inn = sample(inner, m)
  const io = (i: number): V3 => [inn[i][1] - inn[i + 1][1], inn[i + 1][0] - inn[i][0], 0]
  const sl = sample(sill, m), head = inn.map((q, i) => [q[0], q[1], Math.max(0.25, sl[i][2] + 0.15)] as V3)
  strip(seam, sl, head, [0, 0, -1])
  face(conc, [[-25.8, -43.5, -FOOT], [-19, -44.6, -FOOT], [-19, -44.6, 0.3], [-25.8, -43.5, 0.3]], [0, 1, 0])
  for (const o of [1, -1]) face(alu, [[-2.8, -17.8, -FOOT], [-3, -14, -FOOT], [-3, -14, 5.2], [-3.1, -16.2, 4.2], [-2.9, -17.8, 4]], [o, 0, 0])
  const glassy = (i: number) => i / m > 0.27 && i / m < 0.73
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
