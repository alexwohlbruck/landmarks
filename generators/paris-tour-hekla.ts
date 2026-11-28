/**
 * Tour Hekla, Puteaux (La Défense) — original procedural geometry, CC0-1.0.
 * bun generators/paris-tour-hekla.ts
 *
 * Ateliers Jean Nouvel, 2022: a crystal-cut glass prism on an irregular
 * nine-sided plan, its faces folded along long diagonal creases, the upper
 * floors chamfered back unevenly (most at the south tip), the glass stopping
 * at a flat roof inside an open bronze crown frame that peaks over the
 * north half.
 *
 * Also exports the helpers the other Paris towers of this builder use
 * (paris-tour-majunga, -total-coupole, -saint-gobain, -d2): merge this
 * generator first.
 *
 * Frame: BEARING 352.8 (OSM minimum rectangle, 45.0 x 75.6 m), +y compass
 * 352.8, +x compass 82.8, z up, metres. Origin = centroid of OSM
 * way/1112248133 (2.2351157, 48.8889952). y = 0 is the lowest ground under
 * the plan; elevation 0.
 *
 * Identity: OSM way/1112248133 is tagged name=Hekla, building=office,
 * height 221, 48 levels, architect Ateliers Jean Nouvel; Wikipedia FR puts
 * the tower at 48.8889, 2.23528 (Rose de Cherbourg, over the RN13), on this
 * way. The brief's 2.2465 48.8870 was wrong. No building:part ways inside.
 *
 * Evidence
 * - OSM way/1112248133: the plan, drawn as given (the photos show the
 *   tower's own walls standing on it, no podium: the plan's 73 m seen from
 *   the ESE against 220 m of height matches arc2023-crop.jpg's 1 : 3).
 * - Published (Wikipedia FR/EN): 220 m, 48 storeys, completed 2022.
 * - Photos (Commons / Flickr), in ~/landmarks-scratch/paris/work/paris-tour-hekla/photos/:
 *   - "La Défense depuis l'Arc de Triomphe Janvier 2023.jpg", Arthur
 *     Weidmann, CC BY-SA 4.0 (arc2023-crop.jpg): from the ESE, complete.
 *   - flickr 52040429035 "Tour Hekla", Arthur Weidmann, CC BY-SA 2.0
 *     (weidmann-flickr.jpg): from the SSE, 2022, whole height.
 *   - "La Défense seen from Saint-Germain-en-Laye - 2024-06-13.jpg", Bretwa,
 *     CC0 (sgl2024-crop.jpg): from the west, far.
 *   - "Photo tour Hekla janvier 2022.jpg", TheElderDog, CC BY-SA 4.0
 *     (elder2022.jpg): the folded glass close up.
 *
 * Estimated (from the photos scaled on the plan width): the roof of the
 * glass 204 m; the crown frame 204 to 220 m (the published height), its top
 * falling from a peak near (-2, 16) to ~210 m at the far edges; each plan
 * corner's inset profile (PROFILE: corners stand 2-4 m in at the foot,
 * reach the outline at a "waist" 70-190 m up and are cut back above it, the
 * south tip 12 m, the north corner 9 m), which folds the faces into the
 * big triangular facets; the face creases (one per long face, running
 * diagonally from 15% to 85% along it, 2.2 m proud at mid-height: the west
 * face reaches 2.4 m past the OSM line there). The two glass tones (sky
 * grey-blue and a darker reflection on one side of each crease) stand for
 * the facets' uneven reflections in the photos.
 * Not photographed: the base (hidden by the RN13 works and neighbours); no
 * doors are drawn.
 *
 * Night: the offices glow (`window-2`, `window-3`); the crown frame is unlit.
 * Still differs: the real facets criss-cross in more, smaller triangles;
 * the crown frame is finer and darker in the photos.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { save } from './dc-white-house'

export type XY = [number, number]

// ---- Polygon helpers.
export const area = (p: XY[]) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
export const ccw = (p: XY[]) => (area(p) > 0 ? p : [...p].reverse())
export function centroid(p: XY[]): XY {
  let cx = 0, cy = 0, a = 0
  for (let i = 0; i < p.length; i++) {
    const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % p.length], c = x0 * y1 - x1 * y0
    a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
  }
  return [cx / (3 * a), cy / (3 * a)]
}
/** Ear clipping: triangles (index triples) of a counter-clockwise simple polygon. */
export function earcut(p: XY[]): [number, number, number][] {
  const idx = p.map((_, i) => i), out: [number, number, number][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k - 1 + idx.length) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const a = p[i0], b = p[i1], c = p[i2]
      if (cr(a, b, c) <= 1e-9) continue
      let ok = true
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue
        const q = p[j]
        if (cr(a, b, q) >= 0 && cr(b, c, q) >= 0 && cr(c, a, q) >= 0) { ok = false; break }
      }
      if (!ok) continue
      out.push([i0, i1, i2]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) idx.splice(0, 1)
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

// ---- Geometry helpers.
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul3 = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]
const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const norm3 = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A flat polygon (3 or 4 corners) wound to face `out`. */
export function face(part: Part, pts: V3[], out: V3) {
  const n = cross3(sub3(pts[1], pts[0]), sub3(pts[2], pts[0]))
  const p = dot3(n, out) < 0 ? [...pts].reverse() : pts
  for (let i = 1; i < p.length - 1; i++) part.tri(p[0], p[i], p[i + 1])
}
/** A box beam from a to b, w wide: for frames, rails and braces. */
export function beam(part: Part, a: V3, b: V3, w: number, h = w) {
  const d = norm3(sub3(b, a))
  const up: V3 = Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const s = mul3(norm3(cross3(d, up)), w / 2), t = mul3(norm3(cross3(s, d)), h / 2)
  const c = [add3(s, t), add3(mul3(s, -1), t), add3(mul3(s, -1), mul3(t, -1)), add3(s, mul3(t, -1))]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, mid = norm3(add3(c[i], c[j]))
    face(part, [add3(a, c[i]), add3(a, c[j]), add3(b, c[j]), add3(b, c[i])], mid)
  }
  face(part, c.map((o) => add3(b, o)), d)
  face(part, c.map((o) => add3(a, o)), mul3(d, -1))
}
/** A flat trim strip along a polyline on a wall, w wide, `off` proud of it, facing `out(i)`. */
export function strip(part: Part, line: V3[], outs: V3[], w = 0.7, off = 0.12) {
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], n = norm3(add3(outs[i], outs[i + 1]))
    const s = mul3(norm3(cross3(sub3(b, a), n)), w / 2), o = mul3(n, off)
    const q = [add3(add3(a, s), o), add3(add3(b, s), o), add3(sub3(b, s), o), add3(sub3(a, s), o)].map((p): V3 => [p[0], p[1], Math.max(0, p[2])])
    face(part, q, n)
  }
}

/**
 * A faceted prism: closed rings (same corner count, counter-clockwise from
 * above) at rising heights; walls between them and a roof cap on the top
 * ring (ear-clipped, flat or sloped).
 */
export function prism(walls: Part, roof: Part | null, rings: V3[][], bottom = false, alt?: (k: number, i: number) => Part | null) {
  const n = rings[0].length
  for (let k = 0; k < rings.length - 1; k++) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = rings[k][i], b = rings[k][j], c = rings[k + 1][j], d = rings[k + 1][i]
      const out: V3 = norm3([b[1] - a[1] + c[1] - d[1], -(b[0] - a[0]) - (c[0] - d[0]), 0])
      const w = alt?.(k, i) ?? walls
      // split along the shorter diagonal so the fold is the real crease
      if (Math.hypot(...sub3(a, c)) <= Math.hypot(...sub3(b, d))) { face(w, [a, b, c], out); face(w, [a, c, d], out) }
      else { face(w, [a, b, d], out); face(w, [b, c, d], out) }
    }
  }
  const top = rings[rings.length - 1]
  if (roof) for (const [i, j, k] of earcut(top.map((p) => [p[0], p[1]] as XY))) face(roof, [top[i], top[j], top[k]], [0, 0, 1])
  if (bottom) { const b0 = rings[0]; for (const [i, j, k] of earcut(b0.map((p) => [p[0], p[1]] as XY))) face(walls, [b0[i], b0[j], b0[k]], [0, 0, -1]) }
}

// ===========================================================================
// Tour Hekla.

const BEARING = 352.8
const ANCHOR = { lng: 2.2351157, lat: 48.8889952 }
const ROOF = 204, TOP = 220

// OSM way/1112248133 in the turned frame.
const PLAN: XY[] = ccw([[-13.2, -35.8], [-13.6, -13.8], [-17.4, -10.3], [-17.3, 36.9], [-6.6, 39.8], [1.5, 25.0], [5.8, 17.1], [27.6, 2.6], [19.1, -21.4]])
const C = centroid(PLAN)

/**
 * Per plan corner, the inset towards the centre (m) at key heights: the
 * corners stand in a little at the foot, reach the OSM outline at their own
 * "waist" height, and are cut back above it (most at the south tip). Waists
 * at different heights are what fold the faces into the big triangular
 * facets of the photos.
 */
const PROFILE: Record<string, [number, number][]> = {
  '-13.2,-35.8': [[0, 3], [70, 0], [130, 0], [ROOF, 12]], // the south tip: the long cut seen from the ESE and SSE
  '-13.6,-13.8': [[0, 0], [150, 0], [ROOF, 6]],
  '-17.4,-10.3': [[0, 3], [100, 0], [160, 0], [ROOF, 6]],
  '-17.3,36.9': [[0, 0], [170, 0], [ROOF, 6]],
  '-6.6,39.8': [[0, 4], [100, 0], [170, 0], [ROOF, 9]], // the north corner, cut at the top from the west and ESE
  '1.5,25': [[0, 0], [160, 0], [ROOF, 5]],
  '5.8,17.1': [[0, 2], [70, 0], [160, 0], [ROOF, 6]],
  '27.6,2.6': [[0, 4], [100, 0], [190, 0], [ROOF, 4]], // the east point, near vertical above its waist
  '19.1,-21.4': [[0, 0], [130, 0], [ROOF, 8]],
}
function inset(v: XY, z: number) {
  const pr = PROFILE[`${v[0]},${v[1]}`] ?? [[0, 0], [ROOF, 5]]
  for (let k = 0; k < pr.length - 1; k++) {
    const [z0, d0] = pr[k], [z1, d1] = pr[k + 1]
    if (z <= z1) return d0 + ((d1 - d0) * (z - z0)) / (z1 - z0)
  }
  return pr[pr.length - 1][1]
}
function corner(v: XY, z: number): XY {
  const d = inset(v, z), dx = C[0] - v[0], dy = C[1] - v[1], L = Math.hypot(dx, dy)
  return [v[0] + (dx / L) * d, v[1] + (dy / L) * d]
}

const LEVELS = [0, 70, 100, 130, 150, 160, 170, 190, ROOF]
const BULGE = 2.2

/** Ring at height z: the corners, plus a crease point on each long face. */
function ring(z: number): { pts: V3[]; crease: (number | null)[] } {
  const pts: V3[] = [], crease: (number | null)[] = []
  const s = z / ROOF
  PLAN.forEach((v, i) => {
    const w = PLAN[(i + 1) % PLAN.length], a = corner(v, z), b = corner(w, z)
    pts.push([a[0], a[1], z]); crease.push(null)
    const L = Math.hypot(w[0] - v[0], w[1] - v[1])
    if (L < 15) return
    // the crease runs diagonally across the face, alternating direction; it
    // stands proud at mid-height and dies out at the foot and the roof
    const t = i % 2 ? 0.15 + 0.7 * s : 0.85 - 0.7 * s
    const nx = (w[1] - v[1]) / L, ny = -(w[0] - v[0]) / L, bulge = BULGE * Math.sin(Math.PI * Math.min(1, s * 1.15))
    pts.push([a[0] + (b[0] - a[0]) * t + nx * bulge, a[1] + (b[1] - a[1]) * t + ny * bulge, z]); crease.push(i)
  })
  return { pts, crease }
}

if (import.meta.main) {
  const glass = new Part(), dark = new Part(), lines = new Part(), roof = new Part(), crown = new Part()
  const rings = LEVELS.map(ring)
  // the faces catch the sky unevenly: the half of each face on one side of its diagonal crease reads darker
  prism(glass, roof, rings.map((r) => r.pts), false, (_k, i) => (rings[0].crease[i] !== null ? dark : null))

  // Trim lines: the corner arrises and the diagonal creases, bottom to roof.
  const n = rings[0].pts.length
  for (let i = 0; i < n; i++) {
    const line = rings.map((r) => r.pts[i])
    const outs = line.map((p) => norm3([p[0] - C[0], p[1] - C[1], 0]))
    strip(lines, line, outs, rings[0].crease[i] === null ? 0.8 : 0.7)
  }

  // The crown frame: posts at the roof corners, top and bottom rails, braces.
  const top = rings[rings.length - 1].pts.map((p): V3 => {
    const dx = C[0] - p[0], dy = C[1] - p[1], L = Math.hypot(dx, dy)
    return [p[0] + (dx / L) * 0.6, p[1] + (dy / L) * 0.6, ROOF]
  })
  const PEAK: XY = [-2, 16]
  const far = Math.max(...top.map((p) => Math.hypot(p[0] - PEAK[0], p[1] - PEAK[1])))
  const hTop = (p: V3) => TOP - 10 * (Math.hypot(p[0] - PEAK[0], p[1] - PEAK[1]) / far)
  const W = 0.9
  for (let i = 0; i < top.length; i++) {
    const a = top[i], b = top[(i + 1) % top.length]
    const at: V3 = [a[0], a[1], hTop(a)], bt: V3 = [b[0], b[1], hTop(b)]
    beam(crown, a, at, W)
    beam(crown, at, bt, W)
    beam(crown, [a[0], a[1], ROOF + 0.5], [b[0], b[1], ROOF + 0.5], W)
    beam(crown, i % 2 ? a : at, i % 2 ? bt : b, 0.7)
  }
  // a ridge beam across to the peak, as the frame's high corner reads in the photos
  const pk: V3 = [PEAK[0], PEAK[1], ROOF]
  beam(crown, pk, [PEAK[0], PEAK[1], TOP], W)

  await save('paris-tour-hekla', 'Tour Hekla', [
    { part: glass, material: windowVariant(2, 0xa3b8ca) },
    { part: dark, material: windowVariant(3, 0x7f93a6) },
    { part: lines, material: finish('hekla-crease', 0xdfe7ee) },
    { part: roof, material: PALETTE.roof },
    { part: crown, material: finish('hekla-crown', 0xb39a72) },
  ], { bearing: BEARING, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: TOP })
}
