/**
 * Catedral de Mallorca (La Seu), Palma. Low and detail model from one build().
 *
 * Frame: x along the nave towards the apse (compass 122.3), y to the north
 * side, z up; bearing 32.3. Placed at 2.648327, 39.567411, on the nave axis.
 * Heights in the code are over Z 15.7 m, the lowest street round the church.
 * build() lifts them by STREET; the feet of the walls are then run down to the
 * map's own terrain (DEM, onTerrain), so that the map reads the model as built
 * on it and sets the doors on the street, filled or not.
 *
 * SOURCES
 * - Outline: OpenStreetMap way/25883629 (ODbL). It has no building:part ways.
 * - Plan, buttress lines, roofs: PNOA aerial photo, CC BY 4.0 scne.es,
 *   https://www.ign.es/wms-inspire/pnoa-ma
 * - Ground heights and a second outline: SITIBSA 1:5000 map (2010), CC BY 4.0,
 *   https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - Photos (Wikimedia Commons):
 *   - the sea side from the south-south-east; the main measuring photo: Thomas Wolf, www.foto-tw.de, CC-BY-SA-3.0-DE
 *     https://commons.wikimedia.org/wiki/File:Kathedrale_von_Palma_II.jpg
 *   - the sea side from the south-west: Thomas Wolf, www.foto-tw.de, CC-BY-SA-3.0-DE
 *     https://commons.wikimedia.org/wiki/File:Kathedrale_von_Palma_III.jpg
 *   - the west front square on, floodlit: Thomas Wolf, www.foto-tw.de, CC-BY-SA-3.0-DE
 *     https://commons.wikimedia.org/wiki/File:Kathedrale_von_Palma_mit_La_Almudaina_nachts.jpg
 *   - south-west corner: Enric, CC-BY-SA-4.0
 *     https://commons.wikimedia.org/wiki/File:047_Catedral_de_Palma,_angle_sud-oest.jpg
 *   - the bell tower from the north-west: Enric, CC-BY-SA-4.0
 *     https://commons.wikimedia.org/wiki/File:041_Campanar_de_la_Catedral_de_Palma,_des_de_la_pla%C3%A7a_de_la_Seu.jpg
 *   - west front: Derbrauni, CC-BY-SA-4.0
 *     https://commons.wikimedia.org/wiki/File:Exterior_of_Cathedral_of_Palma_de_Mallorca.jpg
 *   - west front: Malopez 21, CC-BY-SA-4.0
 *     https://commons.wikimedia.org/wiki/File:Catedral_de_Palma_de_Mallorca,fachada_principal,_oeste.jpg
 *   - spires, gable and statue: dinamicline, CC-BY-SA-3.0
 *     https://commons.wikimedia.org/wiki/File:Catedral_de_Mallorca_-_panoramio.jpg
 *   - flying buttresses, east rose and side chapel from the south-east: Enric, CC-BY-SA-4.0
 *     https://commons.wikimedia.org/wiki/File:060_Catedral_de_Palma,_capella_del_Sant%C3%ADssim,_des_de_Dalt_Murada.jpg
 *   - the apse and flying buttresses from the east: rene boulay, CC-BY-SA-3.0
 *     https://commons.wikimedia.org/wiki/File:Majorque_Palma_Cathedrale_La_Seu_Chevet_-_panoramio.jpg
 *   - the apse and bell tower from the north-east: Half Horse Design, CC-BY-SA-4.0
 *     https://commons.wikimedia.org/wiki/File:Catedral_de_Santa_Mar%C3%ADa,_parte_trasera_(Nuria_G%C3%B3mez_Delgado).jpg
 *   - south-west turret and buttresses: Clockman, CC-BY-SA-3.0-ES
 *     https://commons.wikimedia.org/wiki/File:Catedral_de_Santa_Mar%C3%ADa,_Palma_de_Mallorca_-_Vista_lateral.JPG
 * - Look-only (no author named, so not evidence): "Absis catedral mallorca",
 *   https://commons.wikimedia.org/wiki/File:Absis_catedral_mallorca.jpg
 * - Terrain: Mapterhorn z15, read with tools/terrain.ts grid (table DEM below)
 *
 * MEASURED
 * - From the aerial and the outline: walls, the eight buttress lines (PIERS),
 *   nave, aisle and chapel widths, turrets, apse, Trinity chapel, bell tower
 *   (about 12 m square, turned 8.7 degrees).
 * - From cameras fitted to the photos, about +-0.5 m on the sea side and the
 *   west front: plinth 4.9, chapels 18.2, small pinnacles 27.4, aisles 30.8,
 *   piers 37.6, nave parapet 44.6, wall pinnacles 48.2, west towers 44.9 with
 *   spires to 65 and crosses to 69, gable 55 and statue 59.5, east turrets 52.
 * ESTIMATED
 * - The bell tower's heights (gallery levels, parapet 47, octagon 51), from
 *   one street photo and the apse photo; the north ranges (chapter house,
 *   cloister, museum: 9.4 to 12.6 m), judged by eye from the aerial and the photos.
 * - The rose windows' tracery is simplified: the east rose keeps its
 *   six-pointed star, with fewer triangles and roundels than the real one.
 * INVENTED
 * - The windows of the north ranges and the leaves of the doors.
 *
 * DOUBTS
 * - The survey gives Z 64.08 (48.4 m) for the church. That matches the wall
 *   pinnacles, not the nave parapet, which the photos put at 44.6.
 * - The north side is hardly photographed: its windows repeat the south's.
 *   The Portal de l'Almoina is a plain pointed doorway in a square frame.
 * - The OSM outline takes in the cloister block, so that is modelled too.
 *   The Almudaina and the sea walls stand apart and are not.
 * - Terrain: the sea wall's drop is smeared under the south-east corner, where
 *   the feet reach about 2 m lower than the street really does.
 */
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  archPts, at, bar, box, circlePts, fanPlane, hipRoof, lathe, obox, pf, prism, qf, stoneLight, sweep4, tf, tubePath,
  type P2, type PF, type XY,
} from './prague-st-vitus-cathedral'

// ===========================================================================
// Plan (metres; x along the nave to the apse, y to the north side, z up from the lowest ground, Z 15.7 m)

const XW = -55.8, XE = 25.4 // west wall and the nave's east gable wall
const PIERS = [-44, -34.5, -25, -12.5, -3, 6.5, 15.5, 25] // the eight pier lines
const NAVE = 10.3, AISLE = 20.8, CHAPEL = 26.7, FRONT = 28.3 // half widths
const ZC = 18.2, ZA = 30.8, ZN = 44.6 // chapel, aisle and nave parapets
const PLINTH = 4.9

type Bag = { stone: Part; trim: Part; roof: Part; win: Part; door: Part; dark: Part; D: boolean }

// ===========================================================================
// Shapes

/** The plane of a wall square to the axes; `u(t)` turns a plan x (or y) into the plane's own coordinate. */
function wall(side: 'N' | 'S' | 'E' | 'W', c: number): PF & { u: PF['u']; a: (t: number) => number } {
  switch (side) {
    case 'S': return { ...pf([0, c], [1, 0], [0, -1]), a: (x) => x }
    case 'N': return { ...pf([0, c], [-1, 0], [0, 1]), a: (x) => -x }
    case 'W': return { ...pf([c, 0], [0, -1], [-1, 0]), a: (y) => -y }
    case 'E': return { ...pf([c, 0], [0, 1], [1, 0]), a: (y) => y }
  }
}
const face = (a: XY, b: XY): PF & { L: number } => { // the plane from a to b, looking to the right of the way
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return { ...pf(a, u, [u[1], -u[0]]), L }
}

/** A pointed window: glass set back in a raised frame with closed sides, and in detail its lights and roundel. */
function lancet(B: Bag, F: PF, a: number, w: number, z0: number, z1: number, lights = 2, k = 0.8, fd = 0.4, head = true) {
  const r = Math.max(0.5, k) * w, rise = Math.sqrt(r * r - (r - w / 2) ** 2), zs = z1 - rise, D = B.D
  const path: P2[] = [[a - w / 2, z0], ...archPts(a - w / 2, a + w / 2, zs, k, w > 3.2 && D ? 3 : w < 1.2 ? 1 : 2), [a + w / 2, z0]]
  fanPlane(B.win, F, path, 0.08)
  if (!D) return
  tubePath(B.trim, F, path, 0.17, 0, fd, true)
  const s = w / lights
  for (let i = 1; i < lights; i++) tubePath(B.trim, F, [[a - w / 2 + s * i, z0], [a - w / 2 + s * i, zs]], 0.08, 0.05, fd * 0.7, false, false, !head || w < 2)
  if (!head || w < 2) return
  for (let i = 0; i < lights; i++) tubePath(B.trim, F, archPts(a - w / 2 + s * i, a - w / 2 + s * (i + 1), zs, 0.8, 1), 0.07, 0.05, fd * 0.7, false, false, false)
  if (w > 3.9) tubePath(B.trim, F, circlePts(a, zs + rise * 0.45, w * 0.18, 6), 0.07, 0.05, fd * 0.7, true)
}

/** Crockets: small leaf-shaped wedges up the corner edges of a spire. */
function crockets(p: Part, c: XY, r0: number, r1: number, z0: number, z1: number, n: number, rows: number, s: number, rot: number) {
  for (let i = 0; i < n; i++) {
    const t = rot + (2 * Math.PI * i) / n, d: XY = [Math.cos(t), Math.sin(t)], v: XY = [-d[1], d[0]]
    for (let k = 0; k < rows; k++) {
      const f = ((k + 0.4) / rows) * 0.92, r = r0 + (r1 - r0) * f - 0.12, z = z0 + (z1 - z0) * f
      const P = (o: number, a: number, h: number): V3 => [c[0] + d[0] * (r + o) + v[0] * a, c[1] + d[1] * (r + o) + v[1] * a, z + h]
      const T = P(s * 1.7, 0, s * 0.9), q = [P(0, -s, 0), P(0, 0, -s * 1.3), P(0, s, 0), P(0, 0, s * 1.5)]
      const O = P(-s, 0, 0), out = (a: V3): V3 => { const e = [a[0] - O[0], a[1] - O[1], a[2] - O[2]], l = Math.hypot(...e); return [e[0] / l, e[1] / l, e[2] / l] }
      for (let j = 0; j < 4; j++) { const A = q[j], C = q[(j + 1) % 4]; p.tri(A, C, T, undefined, undefined, undefined, [out(A), out(C), [d[0], d[1], 0.3]]) }
    }
  }
}

/** A square shaft with a gable on each side and a spire growing out of them, as every buttress here ends. */
function gabled(B: Bag, c: XY, h: number, z0: number, zg: number, tip: number, kind: 'ball' | 'crocket', big = false) {
  const D = B.D, mat = B.stone
  const cs = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([s, t]) => [c[0] + h * s, c[1] + h * t] as XY)
  prism(mat, cs, z0, zg, false)
  if (!D) { lathe(B.trim, c[0], c[1], big ? [[h * Math.SQRT2, zg], [h * 0.62, zg + (tip - zg) * 0.42], [0, tip]] : [[h * Math.SQRT2, zg], [0, tip]], 4, Math.PI / 4, true); return }
  const gh = h * (big ? 1.6 : 2.4)
  for (let i = 0; i < 4; i++) { // four gables, their ridges meeting over the middle
    const a = cs[i], b = cs[(i + 1) % 4], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n: XY = [(m[0] - c[0]) / h, (m[1] - c[1]) / h]
    const u: XY = [(b[0] - a[0]) / (2 * h), (b[1] - a[1]) / (2 * h)]
    const P = (s: number, d: number, z: number): V3 => [m[0] + u[0] * s + n[0] * d, m[1] + u[1] * s + n[1] * d, z]
    tf(mat, P(-h, 0, zg), P(h, 0, zg), P(0, 0, zg + gh), [n[0], n[1], 0])
    for (const s of [-1, 1]) tf(mat, P(s * h, 0, zg), P(0, 0, zg + gh), [c[0], c[1], zg + gh], [u[0] * s, u[1] * s, 0.6])
  }
  const zs = zg + gh * 0.3, r = h * (big ? 1 : 1.1), L = tip - 0.45 - zs
  if (kind === 'ball') {
    lathe(B.trim, c[0], c[1], [[r, zs], [0.14, tip - 0.75], [0.34, tip - 0.64], [0.1, tip - 0.52]], 4, Math.PI / 4)
    lathe(B.trim, c[0], c[1], [[0.1, tip - 0.55], [0.3, tip - 0.28], [0, tip]], 4, 0, true)
  } else if (big) {
    lathe(B.trim, c[0], c[1], [[r, zs], [0.16, tip - 0.45]], 8, Math.PI / 8)
    crockets(B.trim, c, r, 0.16, zs, tip - 0.45, 8, 4, 0.24, Math.PI / 8)
    lathe(B.trim, c[0], c[1], [[0.12, tip - 0.9], [0.5, tip - 0.65], [0.12, tip - 0.4], [0, tip]], 4)
  } else { // the bushy, stepped finials: rings of crockets one above the other
    const pr: [number, number][] = [[r, zs]]
    for (const f of [0.45, 0.8]) { const q = r * (1 - f) + 0.1; pr.push([q * 0.78, zs + L * (f - 0.06)], [q * 0.78 + 0.24, zs + L * f]) }
    pr.push([0, tip])
    lathe(B.trim, c[0], c[1], pr, 4, Math.PI / 4, true)
  }
}

/** A string course round a box: a closed band, d proud. */
function band(p: Part, x0: number, x1: number, y0: number, y1: number, z: number, h = 0.28, d = 0.16) {
  box(p, x0 - d, x1 + d, y0 - d, y1 + d, z - h / 2, z + h / 2, true, true)
}
/** A pierced balustrade between two plan points (rail, foot and posts), or a solid parapet in the low model. */
function balustrade(B: Bag, a: XY, b: XY, z: number, h = 1.1, t = 0.35, gap = 2.5) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  if (!B.D) { obox(B.trim, m, u, L / 2, t / 2, z, z + h); return }
  obox(B.trim, m, u, L / 2, t / 2, z, z + 0.2)
  obox(B.trim, m, u, L / 2, t / 2, z + h - 0.25, z + h, true, true)
  const n = Math.max(2, Math.round(L / gap)), F = pf(a, u, [u[1], -u[0]])
  for (let i = 0; i <= n; i++) { // saltires between posts, as the pierced quatrefoils read from the ground
    const s = (L * i) / n
    if (i < n) for (const f of [0, 1]) {
      const p0 = at(F, s, z + (f ? h - 0.25 : 0.2)), p1 = at(F, s + L / n, z + (f ? 0.2 : h - 0.25))
      rod(B.trim, p0, p1, 0.16)
    }
  }
}

/** A square rod whose ends run into other work, so it has no end faces. */
function rod(p: Part, a: V3, b: V3, t: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1]) || 1, n: V3 = [-d[1] / l, d[0] / l, 0]
  const s = (q: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, k]) => [q[0] + n[0] * i * t / 2, q[1] + n[1] * i * t / 2, q[2] + k * t * 0.7] as V3)
  sweep4(p, [s(a), s(b)], false)
}

/**
 * A flying buttress: a straight coping falling from the wall to the pier over
 * a round arch that springs low on the pier and crowns just before the wall.
 * In detail the arch is a ring of voussoirs, a little wider than the wall it carries.
 */
function flyer(B: Bag, x: number, s: number, yW: number, yP: number, topW: number, topP: number, crown: number, spring: number, w = 1.2) {
  const n = B.D ? 6 : 3, C = 0.88, ring = 0.55
  const y = (f: number) => s * (yP + (yW - yP) * f), top = (f: number) => topP + (topW - topP) * f
  const soffit = (f: number) => spring + (crown - spring) * Math.sqrt(Math.max(0, 1 - ((C - f) / C) ** 2))
  const fs = Array.from({ length: n + 1 }, (_, i) => (i === n ? 1 : C * (1 - Math.cos((Math.PI / 2) * (i / (n - 1))))))
  const sec = (f: number, z0: number, z1: number, h: number): V3[] => [[x - h, y(f), z1], [x + h, y(f), z1], [x + h, y(f), z0], [x - h, y(f), z0]]
  if (!B.D) { sweep4(B.stone, fs.map((f) => sec(f, soffit(f), top(f), w / 2)), false); return }
  for (let i = 0; i < n; i++) for (const e of [-1, 1]) { // the wall over the ring
    const f = fs[i], g = fs[i + 1], P = (q: number, z: number): V3 => [x + (e * w) / 2, y(q), z]
    qf(B.stone, P(f, soffit(f) + 0.1), P(g, soffit(g) + 0.1), P(g, top(g)), P(f, top(f)), [e, 0, 0])
  }
  // the ring follows the curve square to it, so that it keeps its thickness where the arch is steep
  sweep4(B.trim, fs.map((f, i) => {
    const p = fs[Math.max(0, i - 1)], q = fs[Math.min(n, i + 1)], dy = (yP - yW) * (q - p), dz = soffit(q) - soffit(p), l = Math.hypot(dy, dz)
    const oy = i ? (s * dz) / l * ring : s * ring, oz = i ? (dy / l) * ring : 0, h = w / 2 + 0.1
    const lo = soffit(f), hi = Math.min(lo + oz, top(f) - 0.05)
    return [[x - h, y(f) + oy, hi], [x + h, y(f) + oy, hi], [x + h, y(f), lo], [x - h, y(f), lo]] as V3[]
  }), false)
  const c = (f: number) => sec(f, top(f) - 0.1, top(f) + 0.25, w / 2 + 0.14)
  sweep4(B.trim, [c(0), c(1)], false)
}

/** A round window: glass, a deep moulded ring, and its tracery. */
function rose(B: Bag, F: PF, a: number, z: number, R: number, kind: 'star' | 'petals' | 'west') {
  const D = B.D && R > 2, n = D ? (R > 4 ? 24 : 16) : 12
  fanPlane(B.win, F, circlePts(a, z, R, n), 0.08)
  if (B.D || kind !== 'petals') tubePath(B.trim, F, circlePts(a, z, R + 0.3, n), 0.4, 0, 0.55, true)
  const T = (p: P2[], hw: number, closed = false) => tubePath(B.trim, F, p, hw, 0.05, 0.3, closed, false, false)
  const pt = (r: number, t: number): P2 => [a + r * Math.cos(t), z + r * Math.sin(t)]
  if (kind === 'star') {
    const tri = (r: number, off: number): P2[] => [0, 1, 2].map((i) => pt(r, off + (i * 2 * Math.PI) / 3))
    for (const off of [Math.PI / 2, -Math.PI / 2]) { // the six-pointed star
      const q = tri(R, off)
      for (let i = 0; i < 3; i++) T([q[i], q[(i + 1) % 3]], D ? 0.26 : 0.4)
    }
    const q = [0, 1, 2, 3, 4, 5].map((i) => pt(R, Math.PI / 2 + (i * Math.PI) / 3))
    for (let i = 0; i < 3; i++) T([q[i], q[i + 3]], D ? 0.21 : 0.3)
    if (D) {
      for (let i = 0; i < 6; i++) { // the second, finer net of triangles and a roundel in each
        T([q[i], q[(i + 1) % 6]], 0.18)
        const t = Math.PI / 2 + (i * Math.PI) / 3
        T([pt(R * 0.5, t - Math.PI / 6 - Math.PI / 6), pt(R * 0.5, t)], 0.16)
        T(circlePts(...pt(R * 0.36, t + Math.PI / 6), R * 0.13, 6), 0.16, true)
        T(circlePts(...pt(R * 0.7, t), R * 0.13, 6), 0.16, true)
      }
    }
  } else if (!D && kind === 'petals') { // three bars across it, so that it does not read as a blue disc
    for (const t of [0, Math.PI / 3, (2 * Math.PI) / 3]) T([pt(R, t + Math.PI / 6), pt(-R, t + Math.PI / 6)], 0.34)
  } else {
    const k = kind === 'west' ? (D ? 12 : 6) : (D ? 10 : 5)
    T(circlePts(a, z, R * 0.2, D ? 12 : 8), 0.17, true)
    for (let i = 0; i < k; i++) {
      const t = (2 * Math.PI * i) / k
      T([pt(R * 0.2, t), pt(R, t)], D ? 0.19 : 0.42)
      if (D && kind === 'west') T(circlePts(...pt(R * 0.78, t + Math.PI / k), R * 0.78 * Math.sin(Math.PI / k) * 0.72, 6), 0.15, true)
    }
    if (D && kind === 'west') T(circlePts(a, z, R * 0.55, 12), 0.18, true)
  }
}

/** A ring of little gables round an octagon, the blind arcading that belts the west towers. */
function gablets(B: Bag, c: XY, r: number, z: number, h: number, per = 2) {
  for (let i = 0; i < 8; i++) {
    const t0 = Math.PI / 8 + (i * Math.PI) / 4, t1 = t0 + Math.PI / 4
    const F = face([c[0] + r * Math.cos(t0), c[1] + r * Math.sin(t0)], [c[0] + r * Math.cos(t1), c[1] + r * Math.sin(t1)])
    const w = F.L / per
    for (let k = 0; k < per; k++) {
      const a = w * (k + 0.5), g = w * 0.42, d = 0.28
      const A = at(F, a - g, z, d), C = at(F, a + g, z, d), T = at(F, a, z + h, d), A0 = at(F, a - g, z, -0.05), C0 = at(F, a + g, z, -0.05), T0 = at(F, a, z + h, -0.05)
      tf(B.trim, A, C, T, F.n)
      qf(B.trim, A, T, T0, A0, [-F.u[0], -F.u[1], 0.5]); qf(B.trim, C, T, T0, C0, [F.u[0], F.u[1], 0.5]); qf(B.trim, A, C, C0, A0, [0, 0, -1])
      // the rib below each gable
      const m = at(F, a, 0, 0.02)
      obox(B.trim, [m[0], m[1]], [F.u[0], F.u[1]], 0.13, 0.16, z - h * 2.6, z + 0.02, false, true)
    }
  }
}
const ring8 = (c: XY, r: number): XY[] => Array.from({ length: 8 }, (_, i) => { const t = Math.PI / 8 + (i * Math.PI) / 4; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] as XY })
const oct = (p: Part, c: XY, r: number, z0: number, z1: number, top = true, bot = false) => prism(p, ring8(c, r), z0, z1, top, bot)

// ===========================================================================
// The long sides

const bays = () => { const e = [XW + 2.4, ...PIERS]; return e.slice(1).map((b, i) => ({ a: e[i], b, m: (e[i] + b) / 2, i })) }
const PORTAL = 3 // the bay of the Portal del Mirador

function sides(B: Bag) {
  const { stone, trim, roof, D } = B
  // the nave, with its parapet and a very low roof hipped to the east
  box(stone, XW, XE, -NAVE, NAVE, ZA - 1, ZN - 0.35, false)
  const cop = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => box(trim, x0, x1, y0, y1, z0, z1, true, true)
  for (const s of [-1, 1]) cop(XW, XE + 0.1, Math.min(s * (NAVE + 0.15), s * (NAVE - 0.5)), Math.max(s * (NAVE + 0.15), s * (NAVE - 0.5)), ZN - 0.4, ZN)
  hipRoof(roof, [[XW + 0.5, -NAVE + 0.4], [XE - 0.4, -NAVE + 0.4], [XE - 0.4, NAVE - 0.4], [XW + 0.5, NAVE - 0.4]], ZN - 0.36, [[XW + 0.5, 0], [XE - 5, 0]], ZN + 0.75)
  // the aisles and the chapels between the buttresses
  for (const s of [-1, 1]) {
    const y = (a: number, b: number): [number, number] => [Math.min(s * a, s * b), Math.max(s * a, s * b)]
    const F = wall(s < 0 ? 'S' : 'N', s * AISLE), C = wall(s < 0 ? 'S' : 'N', s * CHAPEL), N = wall(s < 0 ? 'S' : 'N', s * NAVE)
    box(stone, XW + 1, XE, ...y(NAVE - 0.3, AISLE), 0, ZA - 0.5, false)
    box(roof, XW + 0.9, XE - 0.3, ...y(NAVE - 0.3, AISLE - 0.3), ZA - 1, ZA - 0.42)
    box(trim, XW + 0.8, XE, ...y(AISLE - 0.45, AISLE + 0.15), ZA - 0.55, ZA, true, true)
    // (cut open behind the deep porch of the south portal)
    for (const [x0, x1] of s < 0 ? [[XW + 1.2, PIERS[2] + 0.95], [PIERS[3] - 0.95, 25]] : [[XW + 1.2, 25]]) box(stone, x0, x1, ...y(AISLE - 0.2, CHAPEL), 0, ZC - 0.45, false)
    box(roof, XW + 1.2, 25, ...y(AISLE - 0.2, CHAPEL - 0.3), ZC - 1, ZC - 0.38)
    box(trim, XW + 1.2, 25, ...y(CHAPEL - 0.4, CHAPEL + 0.18), ZC - 0.5, ZC, true, true)

    for (const [i, x] of PIERS.entries()) pier(B, x, s, i)

    for (const { a, b, m, i } of bays()) {
      // clerestory, aisle and chapel windows, one of each to a bay
      lancet(B, N, N.a(m), i === PORTAL ? 2.6 : 2.2, 32.6, 42.6, 2, 0.8, 0.4, false)
      lancet(B, F, F.a(m), i === PORTAL ? 3.8 : 3.0, 19.6, 29, 3, 0.8, 0.4, s < 0)
      if (i === PORTAL && s < 0) { mirador(B, m); continue }
      const tower = s > 0 && i === PORTAL + 1
      if (tower) continue
      const w = (b - a) * 0.19
      if (s > 0 && i > PORTAL + 1) continue // hidden by the sacristies
      lancet(B, C, C.a(m), Math.min(1.9, w * 1.1), 6.4, 16.8, 2)
      for (const k of [-1, 1]) small(B, m + k * w, s, 0.78)
      if (i === 0) small(B, a - 0.3, s, 0.78)
    }
    // the plinth all along, open at the south portal
    if (s < 0) {
      const p0 = PIERS[2] + 0.9, p1 = PIERS[3] - 0.9
      for (const [x0, x1] of [[XW + 2, p0], [p1, 25.9]]) {
        box(stone, x0, x1, -FRONT - 0.35, -CHAPEL + 0.2, 0, PLINTH - 0.3, false)
        slope(trim, x0, x1, -FRONT - 0.5, -FRONT + 0.1, PLINTH - 0.3, PLINTH + 0.05)
      }
      // the solid buttress wall west of the portal
      box(stone, PIERS[2] - 3.7, PIERS[2] + 0.95, -FRONT + 0.05, -CHAPEL, PLINTH - 0.3, 14.6)
      box(stone, PIERS[3] - 0.95, PIERS[3] + 2.6, -FRONT + 0.05, -CHAPEL, PLINTH - 0.3, 9.7)
      if (D) {
        band(trim, PIERS[2] - 3.7, PIERS[2] + 0.95, -FRONT + 0.05, -CHAPEL, 14.6)
        band(trim, PIERS[2] - 3.7, PIERS[2] + 0.95, -FRONT + 0.05, -CHAPEL, 9.7)
        band(trim, PIERS[3] - 0.95, PIERS[3] + 2.6, -FRONT + 0.05, -CHAPEL, 9.7)
      }
    } else {
      box(stone, XW + 2, -21.05, CHAPEL - 0.2, FRONT + 0.35, 0, PLINTH - 0.3, false)
      slope(trim, XW + 2, -21.05, FRONT + 0.5, FRONT - 0.1, PLINTH - 0.3, PLINTH + 0.05)
    }
  }
}

/** A weathered ledge: a closed wedge falling outwards from yIn to yOut. */
function slope(p: Part, x0: number, x1: number, yOut: number, yIn: number, z0: number, z1: number) {
  const s = (x: number): V3[] => [[x, yOut, z0], [x, yIn, z0], [x, yIn, z1], [x, yOut, z0 + 0.12]]
  sweep4(p, [s(x0), s(x1)])
}

/** One of the close-set small buttresses of the chapel wall, with its pinnacle standing free above the chapels. */
function small(B: Bag, x: number, s: number, h: number, z0 = 0) {
  const y0 = Math.min(s * (CHAPEL - 0.3), s * FRONT), y1 = Math.max(s * (CHAPEL - 0.3), s * FRONT)
  if (!B.D) { prism(B.stone, [[x - h, y0], [x + h, y0], [x + h, y1], [x - h, y1]], z0, 21.8, false, false, (a, b) => a[1] === b[1] && Math.abs(a[1]) < CHAPEL); lathe(B.trim, x, s * (FRONT - h), [[h * Math.SQRT2, 21.8], [0, 27.4]], 4, Math.PI / 4, true); return }
  box(B.stone, x - h, x + h, y0, y1, z0, ZC + 0.05)
  gabled(B, [x, s * (FRONT - h - 0.02)], h, ZC, 21.8, 27.4, 'crocket')
  for (const z of s < 0 ? [9.7, 14.6, ZC] : [ZC]) band(B.trim, x - h, x + h, y0, y1, z, 0.26, 0.13)
}

/** A main buttress pier: from the chapel front to the aisle wall, a flat-topped stub outside, a pinnacle or stub inside, two flyers. */
function pier(B: Bag, x: number, s: number, i: number) {
  const { stone, trim, D } = B
  const last = i === 7, h = last ? 1.15 : 1.0, top = last ? 38 : 37.6, yO = 27.1, yI = 20.5
  const Y = (a: number, b: number): [number, number] => [Math.min(s * a, s * b), Math.max(s * a, s * b)]
  box(stone, x - h, x + h, ...Y(yI, yO), last ? 0 : ZC - 1, top)
  // the lower front, with the small pinnacle on it
  small(B, x, s, 0.95)
  if (last) box(stone, x - h, x + h, ...Y(yO - 0.5, FRONT - 0.05), 0, ZC)
  if (D) for (const z of s < 0 ? [27.6, 32.6, top - 0.1] : [top - 0.1]) band(trim, x - h, x + h, ...Y(yI + 0.2, yO), z)
  if (last) {
    gabled(B, [x, s * (yO - 0.95)], 0.95, top, 41.6, 47.2, 'crocket')
    gabled(B, [x, s * (yI + 1.15)], 0.95, top, 41.6, 47.2, 'crocket')
    balustrade(B, [x, s * (yI + 2.1)], [x, s * (yO - 1.9)], top, 1.3, 0.4)
  } else {
    const stub = (y: number) => {
      box(stone, x - 0.85, x + 0.85, ...Y(y - 0.8, y + 0.8), top, D ? 40.7 : 41, !D)
      if (D) hipRoof(stone, [[x - 0.85, s * y - 0.8], [x + 0.85, s * y - 0.8], [x + 0.85, s * y + 0.8], [x - 0.85, s * y + 0.8]], 40.7, [[x, s * y]], 41.1)
    }
    stub(yO - 0.85)
    if (i < 4) gabled(B, [x, s * (yI + 1.0)], 0.9, top, 42.4, 47.4, 'ball')
    else if (D) stub(yI + 0.95)
  }
  // the pilaster on the nave wall with its pinnacle over the parapet
  if (!last) {
    gabled(B, [x, s * (NAVE + 0.55)], 0.88, ZA - 0.6, 44.2, 48.2, 'ball')
  }
  const yw = last ? NAVE + 1.2 : NAVE + 1.2
  flyer(B, x, s, yw, yI + 0.2, 40.3, 37.7, 38.9, 33.0)
  if (D) flyer(B, x, s, yw, yI + 0.2, 35.6, 32.6, 34.0, 27.2)
}

/** The Portal del Mirador on the sea side: a deep pointed porch under a pierced balustrade. */
function mirador(B: Bag, m: number) {
  const { stone, trim, door, D } = B
  const a0 = PIERS[2] + 0.9, a1 = PIERS[3] - 0.9, c = (a0 + a1) / 2, w = 9.0, zs = 6.6, seg = D ? 10 : 3
  void m
  const F = wall('S', -FRONT - 0.2), k = 0.78
  const r = k * w, rise = Math.sqrt(r * r - (r - w / 2) ** 2), z1 = zs + rise
  const arch: P2[] = [[c - w / 2, 0], ...archPts(c - w / 2, c + w / 2, zs, k, seg), [c + w / 2, 0]]
  const top = 17.9
  // the front wall with the arch cut out of it
  const up = (q: P2): V3 => at(F, q[0], top)
  for (let i = 0; i < arch.length - 1; i++) { const p = arch[i], q = arch[i + 1]; if (Math.abs(p[0] - q[0]) > 1e-6) qf(stone, at(F, ...p), at(F, ...q), up(q), up(p), F.n) }
  qf(stone, at(F, a0, 0), at(F, c - w / 2, 0), at(F, c - w / 2, top), at(F, a0, top), F.n)
  qf(stone, at(F, c + w / 2, 0), at(F, a1, 0), at(F, a1, top), at(F, c + w / 2, top), F.n)
  // splayed jambs stepping back to the doors
  const inner = (f: number): P2[] => arch.map(([a, z]) => [c + (a - c) * f, z >= zs ? zs + (z - zs) * f : z])
  const steps = D ? 4 : 1, depth = 5.2, end = 0.62
  let ring = arch, d = 0
  for (let j = 1; j <= steps; j++) {
    const nd = -(depth * j) / steps, nr = inner(1 - ((1 - end) * j) / steps)
    for (let i = 0; i < ring.length - 1; i++) {
      const p = ring[i], q = ring[i + 1], p1 = nr[i], q1 = nr[i + 1], h: V3 = at({ o: [0, 0, 0], u: F.u, n: F.n }, c - (p[0] + q[0]) / 2, z1 * 0.3 - (p[1] + q[1]) / 2, 0)
      qf(B.roof, at(F, ...p, d), at(F, ...q, d), at(F, ...q, nd), at(F, ...p, nd), h) // the reveal
      qf(j % 2 ? trim : B.roof, at(F, ...p, nd), at(F, ...q, nd), at(F, ...q1, nd), at(F, ...p1, nd), F.n) // the step
    }
    ring = nr; d = nd
  }
  // tympanum and the two doors with their middle post
  fanPlane(B.roof, F, ring, d)
  const g = (a: number, b: number) => { fanPlane(door, F, [[a, 1.5], [b, 1.5], [b, 5.4], [a, 5.4]], d + 0.1) }
  const hw = (w / 2) * end
  g(c - hw + 0.35, c - 0.25); g(c + 0.25, c + hw - 0.35)
  const yB = -FRONT - 0.2 - d
  box(trim, c - 0.24, c + 0.24, yB - 0.35, yB + 0.1, 0, 5.8); box(trim, c - hw, c + hw, yB - 0.35, yB + 0.1, 5.4, 5.8, true, true)
  // the floor and roof of the porch, the hood round the arch
  box(stone, a0, a1, -FRONT - 0.1, -CHAPEL + 6, 0, 1.5)
  box(B.roof, a0, a1, -FRONT, -CHAPEL + 0.2, top - 0.3, top - 0.02)
  tubePath(trim, F, arch, 0.28, 0, 0.35)
  if (D) { // crockets on the hood and the finial that ties it to the balustrade
    for (const [i, q] of arch.entries()) if (i > 1 && i < arch.length - 2 && i % 2) { const v = at(F, c + (q[0] - c) * 1.09, zs + (q[1] - zs) * 1.09); box(trim, v[0] - 0.22, v[0] + 0.22, v[1] - 0.45, v[1] + 0.05, v[2] - 0.22, v[2] + 0.22, true, true) }
    for (const x of [a0 + 0.3, a1 - 0.3]) box(trim, x - 0.3, x + 0.3, -FRONT - 0.55, -FRONT, 0, top)
  }
  box(trim, c - 0.35, c + 0.35, -FRONT - 0.75, -FRONT, z1 + 0.2, top + 1.6, true, true)
  hipRoof(trim, [[c - 0.35, -FRONT - 0.75], [c + 0.35, -FRONT - 0.75], [c + 0.35, -FRONT], [c - 0.35, -FRONT]], top + 1.6, [[c, -FRONT - 0.375]], top + 3)
  box(trim, a0, a1, -FRONT - 0.5, -FRONT + 0.3, top - 0.25, top + 0.1, true, true)
  balustrade(B, [a0, -FRONT - 0.15], [a1, -FRONT - 0.15], top + 0.1, 1.2, 0.3)
}

// ===========================================================================
// The east end

function east(B: Bag) {
  const { stone, trim, roof, D } = B
  // the nave's east wall with the great rose, between its two turrets
  const E = wall('E', XE + 0.3)
  box(stone, XE - 0.5, XE + 0.3, -NAVE, NAVE, 0, ZN - 0.7)
  box(trim, XE - 0.6, XE + 0.55, -NAVE + 1.5, NAVE - 1.5, ZN - 0.95, ZN - 0.65, true, true)
  balustrade(B, [XE + 0.2, -NAVE + 2], [XE + 0.2, NAVE - 2], ZN - 0.65, 1.3, 0.4)
  rose(B, E, 0, 36.4, 5.9, 'star')
  for (const s of [-1, 1]) {
    const c: XY = [XE + 0.9, s * 10.1], h = 2.15
    gabled(B, c, h, 0, 44.4, 52.3, 'crocket', true)
    if (D) for (const z of [27.4, 32.4, 37.4, 42.6]) band(trim, c[0] - h, c[0] + h, c[1] - h, c[1] + h, z)
    // the aisles' east windows, round too
    rose(B, wall('E', XE), s * 16.4, 24.6, 3.1, 'petals')
    balustrade(B, [XE - 0.25, s * 12.3], [XE - 0.25, s * 20.4], ZA - 0.4, 1.2, 0.35)
  }
  presbytery(B)
  trinity(B)
  for (const s of [-1, 1]) sideChapel(B, s)
  // the undercroft below the apse, round to the street
  const tall: XY[] = [[XE, -13], [34, -15.6], [54.9, -12.3], [59.5, -4.4], [59.6, 2.9], [55.8, 10.2], [37.4, 11.1], [XE, 12]]
  prism(stone, tall, 0, 11 - 0.3, false)
  lid(B, tall, 11 - 0.3)
  const low: XY[] = [[XE, -FRONT - 0.3], [34, -22.6], [53.6, -13.4], [52.6, -11.5], [XE, -11.5]]
  prism(stone, low, 0, 5.2, false)
  lid(B, low, 5.2)
  // its small lancets and round windows
  const S1 = face([34, -22.6], [53.6, -13.4]), S2 = face([54.9, -12.3], [59.5, -4.4]), S3 = face([59.6, 2.9], [55.8, 10.2])
  for (const a of [7, 14.5]) lancet(B, S1, a, 0.7, 2, 4.6, 1, 0.8, 0.22)
  for (const F of [S2, S3]) { lancet(B, F, F.L * 0.45, 0.7, 2.6, 5.2, 1, 0.8, 0.22); oculus(B, F, F.L * 0.45, 9, 0.45) }
  oculus(B, face([34, -15.6], [54.9, -12.3]), 17.5, 9, 0.45)
}
function oculus(B: Bag, F: PF, a: number, z: number, r: number) {
  const n = B.D ? 10 : 6
  fanPlane(B.win, F, circlePts(a, z, r, n), 0.07); if (B.D) tubePath(B.trim, F, circlePts(a, z, r + 0.08, n), 0.12, 0, 0.2, true)
}
/** A coping and a flat terrace over a ring. */
function lid(B: Bag, ring: XY[], z: number) {
  const c: XY = [ring.reduce((s, q) => s + q[0], 0) / ring.length, ring.reduce((s, q) => s + q[1], 0) / ring.length]
  const out = ring.map((q) => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [q[0] + ((q[0] - c[0]) / l) * 0.18, q[1] + ((q[1] - c[1]) / l) * 0.18] as XY })
  prism(B.trim, out, z, z + 0.3, false, true)
  prism(B.roof, out, z + 0.29, z + 0.3, true, false, () => true)
}

/** A tiled hood over a ring, its eave overhanging and closed below. */
function tiles(B: Bag, ring: XY[], z: number, ridge: XY[], zr: number, o = 0.35) {
  const c: XY = [ring.reduce((s, q) => s + q[0], 0) / ring.length, ring.reduce((s, q) => s + q[1], 0) / ring.length]
  const out = ring.map((q) => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [q[0] + ((q[0] - c[0]) / l) * o * 1.3, q[1] + ((q[1] - c[1]) / l) * o * 1.3] as XY })
  if (!B.D) { hipRoof(B.roof, ring, z, ridge, zr); return }
  prism(B.roof, out, z, z + 0.22, false, true)
  hipRoof(B.roof, out, z + 0.22, ridge, zr)
}

function presbytery(B: Bag) {
  const { stone, trim, D } = B, H = 29.7
  const ring: XY[] = [[XE, -9.6], [42.5, -9.6], [48.4, -4.3], [48.4, 4.3], [42.5, 9.6], [XE, 9.6]]
  prism(stone, ring, 0, H, false)
  tiles(B, ring, H, [[XE + 0.2, 0], [42.5, 0]], H + 2.0)
  // buttresses with their own tiled caps, up to the eaves
  const butt = (c: XY, d: XY, l: number, h: number) => {
    const m: XY = [c[0] + d[0] * (l / 2 - 0.4), c[1] + d[1] * (l / 2 - 0.4)]
    obox(stone, m, d, l / 2 + 0.4, h, 0, H - 0.1, true)
    const v: XY = [-d[1], d[0]], e = (a: number, b: number): XY => [m[0] + d[0] * a + v[0] * b, m[1] + d[1] * a + v[1] * b]
    const L = l / 2 + 0.4, r: XY[] = [e(-L, -h), e(L, -h), e(L, h), e(-L, h)]
    tiles(B, r, H - 0.12, [e(-L, 0), e(L - h, 0)], H + 0.9, 0.3)
    if (D) for (const z of [18.6, 26.5]) obox(trim, m, d, L + 0.14, h + 0.14, z - 0.14, z + 0.14, true, true)
  }
  for (const s of [-1, 1]) {
    butt([31.5, s * 9.6], [0, s], 3.4, 1.25)
    butt([37.2, s * 9.6], [0, s], 3.6, 1.45)
    butt([42.9, s * 9.4], [0.55, s * 0.835], 3.6, 1.6)
    butt([48.4, s * 4.4], [0.92, s * 0.39], 2.4, 1.5)
    const F = wall(s < 0 ? 'S' : 'N', s * 9.6)
    for (const [a, b] of [[28.4, 30.2], [32.8, 35.7], [38.7, 41.3]]) lancet(B, F, F.a((a + b) / 2), Math.min(2.3, b - a), 12.6, 26.6, b - a > 2.2 ? 3 : 2)
    const G = s < 0 ? face([42.5, -9.6], [48.4, -4.3]) : face([48.4, 4.3], [42.5, 9.6])
    lancet(B, G, G.L / 2, 3.4, 12.6, 26.8, 3)
  }
  rose(B, wall('E', 48.4), 0, 25.7, 2.3, 'petals')
}

/** The Trinity chapel, the small tiled octagon at the very end. */
function trinity(B: Bag) {
  const { stone, trim, D } = B, w = 5.1, H = 21.4
  const ring: XY[] = [[47.5, -w], [55.4, -w], [58.6, -2.1], [58.6, 2.1], [55.4, w], [47.5, w]]
  prism(stone, ring, 0, D ? H : H + 0.9, false)
  lid(B, ring, D ? H : H + 0.9)
  const E = ring.slice(0, 6)
  if (D) for (let i = 0; i < 5; i++) {
    const a = E[i], b = E[i + 1], c: XY = [52, 0], q = (p: XY): XY => [p[0] + (c[0] - p[0]) * 0.02, p[1] + (c[1] - p[1]) * 0.02]
    balustrade(B, q(a), q(b), H + 0.3, 1.05, 0.32)
  }
  const rr: XY[] = [[49, -w + 1.2], [55, -w + 1.2], [57.2, -1.6], [57.2, 1.6], [55, w - 1.2], [49, w - 1.2]]
  tiles(B, rr, H + 0.5, [[50.5, 0], [54.6, 0]], H + 3.1, 0.2)
  for (let i = 1; i < 4; i++) { const F = face(ring[i], ring[i + 1]); lancet(B, F, F.L / 2, 1.8, 12.2, 20, 2) }
  for (const s of [-1, 1]) if (D) { const F = wall(s < 0 ? 'S' : 'N', s * w); lancet(B, F, F.a(53.6), 0.45, 13, 19.6, 1, 0.8, 0.2) }
  for (const q of ring.slice(1, 5)) { const l = Math.hypot(q[0] - 52, q[1]), d: XY = [(q[0] - 52) / l, q[1] / l]; if (D) obox(trim, [q[0] + d[0] * 0.05, q[1] + d[1] * 0.05], d, 0.35, 0.5, 11, H + 0.1) }
}

/** The polygonal chapels that end the aisles, with pinnacled buttresses on the sea side. */
function sideChapel(B: Bag, s: number) {
  const { stone, trim, D } = B, H = 18.2
  const half: XY[] = [[XE, 23.6], [30.2, 23.4], [34.6, 20.6], [36.2, 16.2], [36.2, 9]]
  const r2: XY[] = s < 0 ? [...half.map(([x, y]) => [x, -y] as XY), [XE, -9]] : [[XE, 9], ...[...half].reverse()]
  prism(stone, r2, 0, H, false)
  lid(B, r2, H)
  const pts = half.map(([x, y]) => [x, s * y] as XY)
  for (let i = 0; i < 4; i++) {
    const F = s < 0 ? face(pts[i], pts[i + 1]) : face(pts[i + 1], pts[i])
    if (i < 3) lancet(B, F, F.L / 2 + (i === 0 ? 0.3 * -s : 0), 1.5, s < 0 ? 5.8 : 8, 16.2, 2)
  }
  for (const [i, q] of [pts[1], pts[2], pts[3]].entries()) {
    const d: XY = [[0.36, 0.93 * s], [0.8, 0.6 * s], [0.97, 0.22 * s]][i] as XY, l = 1.0
    const m: XY = [q[0] + d[0] * (l / 2), q[1] + d[1] * (l / 2)]
    obox(stone, m, d, 1.1, 0.85, 0, H + 0.42)
    if (D) for (const z of [9.7, 14.6, H]) obox(trim, m, d, 1.24, 0.99, z - 0.13, z + 0.13, true, true)
    if (s < 0) gabled(B, [m[0] + d[0] * 0.2, m[1] + d[1] * 0.2], 0.72, H, 21.8, 27, 'crocket')
    else tiles(B, [[m[0] - 0.8, m[1] - 0.8], [m[0] + 0.8, m[1] - 0.8], [m[0] + 0.8, m[1] + 0.8], [m[0] - 0.8, m[1] + 0.8]], H + 0.42, [m], H + 1.3, 0.2)
  }
}

// ===========================================================================
// The west front

/** A square tower stage dressed with ribs: corner shafts, inner ribs and rows of little gables on every face. */
function dressed(B: Bag, c: XY, h: number, z0: number, z1: number, rows: number[], ribs: number) {
  const { stone, trim, D } = B
  box(stone, c[0] - h, c[0] + h, c[1] - h, c[1] + h, z0, z1)
  if (!D) { for (const z of rows) band(trim, c[0] - h, c[0] + h, c[1] - h, c[1] + h, z, 0.7, 0.28); return }
  for (const sd of ['N', 'S', 'E', 'W'] as const) {
    const o = sd === 'N' ? c[1] + h : sd === 'S' ? c[1] - h : sd === 'E' ? c[0] + h : c[0] - h
    if (sd === 'E') continue // against the building
    const F = wall(sd, o), m = F.a(sd === 'N' || sd === 'S' ? c[0] : c[1]), n = ribs + 1, w = (2 * h) / n
    for (let i = 0; i <= n; i++) {
      const edge = i === 0 || i === n, a = m - h + w * i + (i === 0 ? 0.5 : i === n ? -0.5 : 0), rw = edge ? 0.5 : 0.17, d = edge ? 0.3 : 0.22
      const q = at(F, a, 0, d / 2 - 0.03)
      obox(stone, [q[0], q[1]], [F.u[0], F.u[1]], rw, d / 2 + 0.03, z0, z1 - 0.05, true)
      for (const z of rows) { // each rib ends in a small gabled head at every stage
        const g = rw + 0.16, e = d + 0.16, H = edge ? 1.5 : 1.0
        const A = at(F, a - g, z, e), C = at(F, a + g, z, e), T = at(F, a, z + H, e), A0 = at(F, a - g, z, 0), C0 = at(F, a + g, z, 0), T0 = at(F, a, z + H, 0)
        tf(trim, A, C, T, F.n); qf(trim, A, T, T0, A0, [-F.u[0], -F.u[1], 0.5]); qf(trim, C, T, T0, C0, [F.u[0], F.u[1], 0.5]); qf(trim, A, C, C0, A0, [0, 0, -1])
        if (edge && (sd === 'N' || sd === 'S')) tf(trim, A0, C0, T0, [-F.n[0], -F.n[1], 0]) // its tip stands past the corner
      }
    }
  }
}

function west(B: Bag) {
  const { stone, trim, door, D } = B
  for (const s of [-1, 1]) {
    // the tower beside the nave: ribbed square shaft, open octagon, crocketed spire and iron cross
    const c: XY = [-56.4, s * 10.3], h = 3.45
    box(stone, c[0] - h - 0.45, c[0] + h + 0.45, c[1] - h - 0.45, c[1] + h + 0.45, 0, 8)
    band(trim, c[0] - h - 0.45, c[0] + h + 0.45, c[1] - h - 0.45, c[1] + h + 0.45, 8.1, 0.6, 0.3)
    dressed(B, c, h, 8, 44.3, D ? [22.6, 28.4, 34.4, 41.4] : [34.4], 2)
    if (D) for (const z of [13.4, 31.2, 37.4]) band(trim, c[0] - h - 0.2, c[0] + h + 0.2, c[1] - h - 0.2, c[1] + h + 0.2, z, 0.3, 0.2)
    band(trim, c[0] - h, c[0] + h, c[1] - h, c[1] + h, 44.5, 0.8, 0.5)
    belfry(B, c, 3.42, 44.9)
    // the turret at the corner of the front
    const t: XY = [-54.4, s * 26.9], g = 2.75
    box(stone, t[0] - g - 0.7, t[0] + g + 0.5, t[1] - g - 0.6, t[1] + g + 0.6, 0, 8)
    band(trim, t[0] - g - 0.7, t[0] + g + 0.5, t[1] - g - 0.6, t[1] + g + 0.6, 8.1, 0.6, 0.3)
    dressed(B, t, g, 8, 33.2, D ? [23.2, 31.6] : [], 2)
    if (D) for (const z of [13.8, 18.6, 28.0]) band(trim, t[0] - g - 0.2, t[0] + g + 0.2, t[1] - g - 0.2, t[1] + g + 0.2, z, 0.3, 0.2)
    oct(stone, t, 2.5, 33, 38.4)
    if (D) gablets(B, t, 2.5, 36.9, 1.7, 1)
    lathe(stone, t[0], t[1], D ? [[2.45, 38.3], [0.3, 49.8], [0, 49.95]] : [[2.45, 38.3], [0, 51]], 8, Math.PI / 8)
    if (D) crockets(trim, t, 2.45, 0.3, 38.4, 49.8, 8, 6, 0.27, Math.PI / 8)
    if (D) cross(trim, t, 49.6, 51.8, 0.62, 0.3)
    // the front of the aisle: plinth, double window, blind arcade, balustrade
    const y0 = Math.min(s * 12.5, s * 25), y1 = Math.max(s * 12.5, s * 25), W = wall('W', -55.6), m = s * 19.1
    box(stone, -55.6, -54.2, y0, y1, 0, 29.6)
    box(stone, -56.2, -55, y0, y1, 0, 8); box(trim, -56.5, -55, y0, y1, 7.8, 8.4, true, true)
    lancet(B, W, W.a(m), 4.0, 10.6, 17.6, 2, 0.72, 0.45)
    box(trim, -55.95, -55, y0, y1, 21.4, 22.4, true, true)
    box(trim, -56.05, -54.1, y0, y1, 29.2, 29.9, true, true)
    balustrade(B, [-55.5, y0], [-55.5, y1], 29.9, 1.4, 0.4)
    if (D) for (let i = 0; i < 7; i++) {
      const a = W.a(s * (14.95 + i * 1.4)), w = 1.2
      tubePath(trim, W, [[a - w / 2, 22.4], ...archPts(a - w / 2, a + w / 2, 25.6, 0.9, 1), [a + w / 2, 22.4]], 0.09, 0, 0.2, false, false, false)
    }
    // the crested half arch climbing over it from the turret to the tower
    const n = D ? 6 : 3, ya = 13.4, yb = 24.8, X = [-55.4, -54.0]
    const sec = (f: number): V3[] => { const y = s * (ya + (yb - ya) * f), zb = 32 + 6.3 * Math.sqrt(Math.max(0, 1 - f * f)), zt = 40.6 - 4.5 * f; return [[X[0], y, zt], [X[1], y, zt], [X[1], y, zb], [X[0], y, zb]] }
    sweep4(stone, Array.from({ length: n + 1 }, (_, i) => sec(Math.sin((Math.PI * i) / (2 * n)))), false)
    if (D) { const cp = (f: number): V3[] => { const q = sec(f), z = q[0][2], y = q[0][1]; return [[X[0] - 0.2, y, z + 0.3], [X[1] + 0.2, y, z + 0.3], [X[1] + 0.2, y, z - 0.15], [X[0] - 0.2, y, z - 0.15]] }
    sweep4(trim, [cp(0), cp(1)], false) }
    if (D) for (let i = 0; i < 7; i++) { const f = (i + 0.7) / 7.4, y = s * (ya + (yb - ya) * f), z = 40.9 - 4.5 * f; box(trim, -55.1, -54.3, y - 0.24, y + 0.24, z - 0.05, z + 0.5) }
  }
  // the centre: projecting portal, gallery, rose, gable
  const xp = -58.8, xw = -56.9, w = 6.95
  box(stone, xw, -54, -w, w, 19, 44.2)
  portal(B, xp, w)
  box(trim, xp - 0.35, xw + 0.2, -w, w, 20.6, 21.2, true, true)
  balustrade(B, [xp, -w], [xp, w], 21.2, 1.3, 0.4)
  const W = wall('W', xw)
  if (D) for (let i = 0; i < 9; i++) {
    const a = -6 + i * 1.5, k = 1.3
    tubePath(trim, W, [[a - k / 2, 21.2], ...archPts(a - k / 2, a + k / 2, 25.4, 0.9, 1), [a + k / 2, 21.2]], 0.09, 0, 0.22, false, false, false)
  }
  if (D) box(trim, xw - 0.25, xw + 0.3, -w, w, 26.8, 27.2, true, true)
  // the rose sits deep in a splayed round frame
  const R = 4.6, z = 34.8, n = 24
  rose(B, W, 0, z, R, 'west')
  if (D) {
    tubePath(stone, W, circlePts(0, z, R + 0.95, n), 0.28, 0, 0.4, true)
    tubePath(trim, W, circlePts(0, z, R + 1.5, n), 0.32, 0, 0.75, true)
  }
  box(trim, xw - 0.5, -54, -w, w, 43.7, 44.5, true, true)
  // the gable: thick, coped, with a relief under a round arch and the Assumption on top
  const gz = 44.4, ga = 54.6, gw = 9.2, f0 = xw - 0.05, f1 = -55.2
  prismX(stone, [[-gw, gz], [gw, gz], [0.5, ga], [-0.5, ga]], f0, f1)
  for (const s of [-1, 1]) {
    const q = (y: number, zz: number, x: number): V3 => [x, s * y, zz], e = 0.55
    sweep4(trim, [[q(gw + 0.2, gz - 0.1, f0 - 0.35), q(gw + 0.2, gz - 0.1, f1 + 0.35), q(gw + 0.2, gz + e, f1 + 0.35), q(gw + 0.2, gz + e, f0 - 0.35)],
      [q(0.35, ga - 0.05, f0 - 0.35), q(0.35, ga - 0.05, f1 + 0.35), q(0.35, ga + e, f1 + 0.35), q(0.35, ga + e, f0 - 0.35)]])
    if (D) for (let i = 1; i < 12; i++) { const f = i / 12.3, y = s * (gw * (1 - f) + 0.35 * f), zz = gz + e + (ga - gz) * f; box(trim, f0 + 0.1, f1 - 0.1, y - 0.24, y + 0.24, zz - 0.4, zz + 0.45, true, true) }
  }
  const G = wall('W', f0)
  if (D) { // the round relief of the Assumption's angels, three figures in a moulded ring
    tubePath(trim, G, circlePts(0, 49.4, 2.6, 16), 0.24, 0, 0.35, true)
    for (const [a, zz, hh] of [[0, 47.6, 3.2], [-1.3, 48.2, 1.9], [1.3, 48.2, 1.9]] as const) figure(B, [f0 - 0.05, a], zz, hh)
  }
  box(trim, -56.6, -55.4, -0.6, 0.6, ga - 0.4, 55.9)
  figure(B, [-56, 0], 55.8, 3.7)
}

/** A standing robed figure as one posed mass, turned to the west. */
function figure(B: Bag, c: XY, z: number, h: number) {
  const r = h * 0.17, n = B.D ? 6 : 4
  if (!B.D) { lathe(B.trim, c[0], c[1], [[r * 1.15, z], [r * 0.9, z + h * 0.76], [0, z + h]], n, 0, true); return }
  lathe(B.trim, c[0], c[1], [[r * 1.15, z], [r * 0.95, z + h * 0.35], [r * 0.75, z + h * 0.55], [r * 1.05, z + h * 0.76], [r * 0.45, z + h * 0.84], [r * 0.58, z + h * 0.92], [0, z + h]], n, 0, true)
  if (B.D && h > 3) for (const s of [-1, 1]) bar(B.trim, [c[0], c[1] + s * r * 0.8, z + h * 0.72], [c[0] - 0.3, c[1] + s * r * 2.4, z + h * 0.93], 0.26, 0.26) // the Virgin's raised arms
}
function cross(p: Part, c: XY, z0: number, z1: number, arm: number, t: number) {
  box(p, c[0] - t / 2, c[0] + t / 2, c[1] - t / 2, c[1] + t / 2, z0, z1)
  const m = z0 + (z1 - z0) * 0.62
  box(p, c[0] - t / 2, c[0] + t / 2, c[1] - arm, c[1] + arm, m - t / 2, m + t / 2, true, true)
}
/** A prism of a (y, z) outline between two x planes. */
function prismX(p: Part, r: P2[], x0: number, x1: number) {
  const c: P2 = [r.reduce((s, q) => s + q[0], 0) / r.length, r.reduce((s, q) => s + q[1], 0) / r.length]
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; qf(p, [x0, ...a], [x0, ...b], [x1, ...b], [x1, ...a], [0, (a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1]]) }
  for (let i = 1; i < r.length - 1; i++) { tf(p, [x0, ...r[0]], [x0, ...r[i]], [x0, ...r[i + 1]], [-1, 0, 0]); tf(p, [x1, ...r[0]], [x1, ...r[i]], [x1, ...r[i + 1]], [1, 0, 0]) }
}

/** The open octagon and spire of a west tower. */
function belfry(B: Bag, c: XY, r: number, z: number) {
  const { stone, trim, dark, D } = B, zt = z + 5.4
  oct(stone, c, r, z - 0.4, zt)
  const ring = ring8(c, r)
  for (let i = 0; i < 8; i++) {
    const F = face(ring[i], ring[(i + 1) % 8]), m = F.L / 2, w = 1.25
    // alternate faces are open; the dark panel reads as the opening
    const path: P2[] = [[m - w / 2, z + 0.5], ...archPts(m - w / 2, m + w / 2, z + 3.4, 0.8, 2), [m + w / 2, z + 0.5]]
    if (i % 2 === 1) fanPlane(dark, F, path, 0.07)
    if (D) tubePath(trim, F, path, 0.16, 0, 0.3, true)
    // the gable over each face, with its roundel
    const g = m + 0.05, G = zt + 3.1, bk = -1.0
    tf(trim, at(F, m - g, zt - 0.2, 0.18), at(F, m + g, zt - 0.2, 0.18), at(F, m, G, 0.0), F.n)
    qf(trim, at(F, m - g, zt - 0.2, 0.18), at(F, m, G, 0), at(F, m, G, bk), at(F, m - g, zt - 0.2, bk), [-F.u[0], -F.u[1], 0.6])
    qf(trim, at(F, m + g, zt - 0.2, 0.18), at(F, m, G, 0), at(F, m, G, bk), at(F, m + g, zt - 0.2, bk), [F.u[0], F.u[1], 0.6])
    if (D) qf(trim, at(F, m - g, zt - 0.2, 0.18), at(F, m + g, zt - 0.2, 0.18), at(F, m + g, zt - 0.2, -0.1), at(F, m - g, zt - 0.2, -0.1), [0, 0, -1])
    if (D) {
      const I: PF = F
      fanPlane(dark, I, circlePts(m, zt + 0.75, 0.42, 6), 0.27)
      // corner shaft and its finial
      const q = ring[i], l = Math.hypot(q[0] - c[0], q[1] - c[1]), d: XY = [(q[0] - c[0]) / l, (q[1] - c[1]) / l], p: XY = [q[0] + d[0] * 0.1, q[1] + d[1] * 0.1]
      obox(stone, p, d, 0.26, 0.26, z - 0.2, zt + 1.4)
      lathe(trim, p[0], p[1], [[0.36, zt + 1.4], [0, zt + 3.4]], 4)
      if (i % 2) obox(trim, [p[0] + d[0] * 0.5, p[1] + d[1] * 0.5], d, 0.6, 0.14, zt - 0.5, zt - 0.15, true, true)
    }
  }
  const zs = zt + 0.6, tip = 65.2, rs = r * 0.86
  lathe(stone, c[0], c[1], [[rs, zs], [0.42, tip - 0.7]], 8, Math.PI / 8)
  lathe(trim, c[0], c[1], [[0, tip - 0.9], [0.62, tip - 0.75], [0.62, tip - 0.45], [0, tip]], 8, Math.PI / 8)
  if (D) {
    crockets(trim, c, rs, 0.42, zs, tip - 0.7, 8, 7, 0.22, Math.PI / 8)
    // the pierced spire: dark slits up every face
    for (let i = 0; i < 8; i++) {
      const t = Math.PI / 4 * i + Math.PI / 4, cs = Math.cos(Math.PI / 8)
      for (let k = 0; k < 6; k++) {
        const f = 0.24 + k * 0.105, R = (f2: number) => (rs + (0.42 - rs) * f2) * cs + 0.04, z0 = zs + (tip - 0.7 - zs) * f, z1 = z0 + 0.85, f1 = f + 0.85 / (tip - 0.7 - zs)
        const hw = 0.19 * (1 - f) + 0.05, d: XY = [Math.cos(t), Math.sin(t)], v: XY = [-d[1], d[0]]
        const P = (rr: number, a: number, zz: number): V3 => [c[0] + d[0] * rr + v[0] * a, c[1] + d[1] * rr + v[1] * a, zz]
        qf(dark, P(R(f), -hw, z0), P(R(f), hw, z0), P(R(f1), hw, z1), P(R(f1), -hw, z1), [d[0], d[1], 0.2])
      }
    }
  }
  cross(trim, c, tip - 0.1, tip + (D ? 3.8 : 3.2), D ? 0.55 : 0.6, D ? 0.2 : 0.3)
}

/** The Portal Major: a round arch, deep, over a Renaissance doorway. */
function portal(B: Bag, x: number, w: number) {
  const { stone, trim, door, D } = B, F = wall('W', x), r = 4.1, zs = 11.6, top = 20.7, dp = -2.6, n = D ? 12 : 6
  const arch: P2[] = [[-r, 0], ...Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI - (Math.PI * i) / n; return [r * Math.cos(t), zs + r * Math.sin(t)] as P2 }), [r, 0]]
  for (let i = 0; i < arch.length - 1; i++) { const p = arch[i], q = arch[i + 1]; if (Math.abs(p[0] - q[0]) > 1e-6) qf(stone, at(F, ...p), at(F, ...q), at(F, q[0], top), at(F, p[0], top), F.n) }
  qf(stone, at(F, -w, 0), at(F, -r, 0), at(F, -r, top), at(F, -w, top), F.n); qf(stone, at(F, r, 0), at(F, w, 0), at(F, w, top), at(F, r, top), F.n)
  for (const s of [-1, 1]) qf(stone, [x, s * w, 0], [x + 5, s * w, 0], [x + 5, s * w, top], [x, s * w, top], [0, s, 0])
  for (let i = 0; i < arch.length - 1; i++) { const p = arch[i], q = arch[i + 1]; qf(B.roof, at(F, ...p), at(F, ...q), at(F, ...q, dp), at(F, ...p, dp), sub2(F, -(p[0] + q[0]) / 2, 8 - (p[1] + q[1]) / 2)) }
  fanPlane(B.roof, F, arch, dp)
  tubePath(trim, F, arch, 0.32, 0, 0.4)
  const f = (hw: number, z0: number, z1: number, d: number, m: Part) => box(m, x - dp - d, x - dp + 0.05, -hw, hw, z0, z1, true, true)
  // the doorway: columns, entablature, attic with the Immaculate, pediment, two leaves
  if (D) for (const s of [-1, 1]) { const q = (a: number, b: number): [number, number] => [Math.min(s * a, s * b), Math.max(s * a, s * b)]; box(trim, x - dp - 0.8, x - dp + 0.05, ...q(2.0, 3.0), 0, 8.2); if (D) box(trim, x - dp - 0.7, x - dp + 0.05, ...q(1.3, 1.6), 8.8, 12.0) }
  f(3.2, 8.2, 8.9, 1.0, trim)
  if (D) f(1.7, 12.0, 12.4, 0.8, trim)
  if (D) prismX(trim, [[-1.8, 12.35], [1.8, 12.35], [0, 13.5]], x - dp - 0.8, x - dp + 0.05)
  if (D) figure(B, [x - dp - 0.35, 0], 8.9, 2.7)
  for (const s of [-1, 1]) fanPlane(door, wall('W', x - dp), [[Math.min(s * 0.08, s * 1.95), 1.42], [Math.max(s * 0.08, s * 1.95), 1.42], [Math.max(s * 0.08, s * 1.95), 7.6], [Math.min(s * 0.08, s * 1.95), 7.6]], 0.1)
  if (D) box(trim, x - dp - 0.4, x - dp + 0.02, -2.05, 2.05, 7.6, 8.25, true, true)
  if (D) box(trim, x - dp - 0.22, x - dp + 0.02, -0.09, 0.09, 1.42, 7.7)
  box(stone, x + 0.02, x - dp + 0.02, -r, r, 0, 1.42)
}
const sub2 = (F: PF, a: number, z: number): V3 => [F.u[0] * a, F.u[1] * a, z]

// ===========================================================================
// The bell tower and the buildings on the north side

function bellTower(B: Bag) {
  const { stone, trim, D } = B, c: XY = [-8.7, 31.6], a = 0.152, u: XY = [Math.cos(a), Math.sin(a)], v: XY = [-u[1], u[0]]
  const sq = (p: Part, h: number, z0: number, z1: number, top = true, bot = false) => obox(p, c, u, h, h, z0, z1, top, bot)
  sq(stone, 6.25, 0, 15.6); sq(stone, 6.0, 15.6, 30.8); sq(stone, 5.75, 30.8, 46.8)
  // the two galleries on corbels
  for (const [z, h] of [[15.6, 6.25], [30.8, 6.0]]) {
    sq(trim, h + 0.65, z - 0.1, z + 0.35, true, true)
    if (D) for (let k = 0; k < 4; k++) {
      const d: XY = [Math.cos(a + (k * Math.PI) / 2), Math.sin(a + (k * Math.PI) / 2)], t: XY = [-d[1], d[0]]
      for (let i = 0; i < 6; i++) { const o = -h + ((i + 0.5) * 2 * h) / 6; obox(trim, [c[0] + d[0] * (h + 0.22) + t[0] * o, c[1] + d[1] * (h + 0.22) + t[1] * o], d, 0.27, 0.19, z - 0.75, z - 0.08, false, true) }
    }
  }
  if (D) for (const [z, h] of [[6.5, 6.25], [20.0, 6], [27.1, 6], [35.6, 5.75], [40.7, 5.75]]) sq(trim, h + 0.13, z - 0.13, z + 0.13, true, true)
  sq(trim, 6.05, 46.1, 46.6, true, true); sq(trim, 6.35, 46.6, 47.2, true, true)
  for (let k = 0; k < 4; k++) {
    const t = a + (k * Math.PI) / 2, d: XY = [Math.cos(t), Math.sin(t)], w: XY = [-d[1], d[0]]
    const G = pf([c[0] + d[0] * 5.75, c[1] + d[1] * 5.75], w, d)
    for (const [z0, z1] of [[31.4, 35.1], [36.1, 40.3], [41.2, 45.2]]) for (const o of [-1.95, 0, 1.95]) {
      if (D) lancet({ ...B, win: B.dark }, G, o, 1.15, z0, z1, 1, 0.7, 0.28)
      else { const p: P2[] = [[o - 0.65, z0], ...archPts(o - 0.65, o + 0.65, z1 - 1, 0.75, 1), [o + 0.65, z0]]; fanPlane(B.dark, G, p, 0.06) }
    }
    lancet({ ...B, win: B.dark }, pf([c[0] + d[0] * 6, c[1] + d[1] * 6], w, d), 0, 1.1, 20.3, 26.5, 2, 0.75, 0.25)
    const e = (s: number): XY => [c[0] + d[0] * 6.1 + w[0] * s, c[1] + d[1] * 6.1 + w[1] * s]
    if (!D) continue
    balustrade(B, e(-5.4), e(5.4), 47.2, 1.1, 0.35)
    obox(trim, e(5.85), d, 0.55, 0.55, 47.1, 48.8) // the corner blocks
  }
  if (!D) sq(trim, 6.3, 47, 48.2)
  // the unfinished octagon on top: an open ring of arches, its stubs of wall between
  const R = 4.1, r0 = ring8(c, R)
  if (!D) { prism(stone, r0, 47.1, 50.6, false); for (let i = 0; i < 8; i++) { const i0 = ring8(c, R - 0.6), j = (i + 1) % 8; qf(stone, [...r0[i], 50.6], [...r0[j], 50.6], [...i0[j], 50.6], [...i0[i], 50.6], [0, 0, 1]); qf(stone, [...i0[i], 47.1], [...i0[j], 47.1], [...i0[j], 50.6], [...i0[i], 50.6], [c[0] - i0[i][0] - i0[j][0] + c[0], c[1] * 2 - i0[i][1] - i0[j][1], 0]) } return }
  for (let i = 0; i < 8; i++) {
    const p = r0[i], q = r0[(i + 1) % 8], F = face(p, q), L = F.L
    const n: XY = [F.n[0], F.n[1]], mid = (s: number, d: number): XY => [p[0] + F.u[0] * s - n[0] * d, p[1] + F.u[1] * s - n[1] * d]
    obox(stone, mid(0.0, 0.1), [F.u[0], F.u[1]], 0.62, 0.62, 47.1, i % 3 ? 50.7 : 51.2)
    if (i === 6) continue
    obox(stone, mid(L / 2, 0.3), [F.u[0], F.u[1]], L / 2 - 0.3, 0.3, 49.7, 50.6, true, true) // lintel over the opening
    if (D) for (const s of [0.8, L - 0.8]) obox(stone, mid(s, 0.3), [F.u[0], F.u[1]], 0.35, 0.3, 49.0, 49.8, true, true)
  }
}

/** Chapter house, sacristies, cloister and museum: plain tiled ranges round the cloister garden. */
function annex(B: Bag) {
  const { stone, D } = B
  const wing = (r: XY[], h: number, ridge: XY[], rise = 1.5) => { prism(stone, r, 0, h, false); tiles(B, r, B.D ? h - 0.1 : h, ridge, h + rise, 0.3) }
  // The north-west edges stand 0.5 m inside the party wall with Carrer de l'Almoina 4 (way/733809581), so that the eaves stay off that house.
  wing([[-14.6, 35], [2, 37], [2, 47], [-3.9, 45.3], [-16.8, 43.1]], 11, [[-9, 41], [-2, 43]])
  wing([[1.9, 26.9], [8, 27], [8, 50.5], [1.9, 49.6]], 12.6, [[5, 31], [5, 46]])
  wing([[7.8, 27], [21.9, 27], [21.9, 33], [23.6, 33.4], [23.3, 37.4], [7.8, 37.4]], 10, [[12, 32], [19, 32]])
  wing([[19, 37.2], [23.4, 37.4], [21.3, 57.2], [18.8, 57]], 9.4, [[21.3, 40], [20.2, 55]], 1.1)
  wing([[2.7, 50.3], [18.9, 51.8], [18.9, 57], [2.6, 55.2]], 9.4, [[5, 52.8], [16, 54.2]], 1.2)
  if (!D) return
  const row = (a: XY, b: XY, n: number, z0: number, z1: number, w: number) => { const F = face(a, b); for (let i = 0; i < n; i++) { const m = (F.L * (i + 0.5)) / n, p: P2[] = [[m - w / 2, z0], [m - w / 2, z1], [m + w / 2, z1], [m + w / 2, z0]]; fanPlane(B.win, F, p, 0.08); tubePath(B.trim, F, [...p, p[0]], 0.16, 0, 0.2, true) } }
  row([-16.8, 43.1], [-14.6, 35], 1, 7.2, 9.2, 1.1)
  row([18.9, 57], [2.6, 55.2], 5, 6, 7.8, 1)
  row([23.4, 37.4], [21.3, 57.2], 5, 6, 7.8, 1)
}

/** The Portal de l'Almoina beside the bell tower: a pointed doorway in a square panelled frame. */
function almoina(B: Bag) {
  const F = wall('N', FRONT + 0.05), c = F.a(-17.9), D = B.D
  box(B.stone, -21.1, -14.6, CHAPEL - 0.2, FRONT + 0.05, 0, 13.0, false)
  box(B.trim, -21.3, -14.4, CHAPEL, FRONT + 0.3, 12.7, 13.2, true, true)
  const w = 3.2, p: P2[] = [[c - w / 2, 1.9], ...archPts(c - w / 2, c + w / 2, 5.2, 0.8, D ? 5 : 3), [c + w / 2, 1.9]]
  fanPlane(B.stone, F, p, 0.08)
  fanPlane(B.door, F, [[c - w / 2 + 0.1, 1.9], [c + w / 2 - 0.1, 1.9], [c + w / 2 - 0.1, 5.1], [c - w / 2 + 0.1, 5.1]], 0.16)
  if (D) tubePath(B.trim, F, p, 0.28, 0, 0.45, true)
  if (D) balustrade(B, [-21, FRONT + 0.1], [-14.7, FRONT + 0.1], 13.2, 1.1, 0.3, 1)
}

// ===========================================================================

const STONE = { ...finish('mallorca-mares', 0xe6c4a1), floodlight: stoneLight }
const TRIM = { ...finish('mallorca-mares-light', 0xf1dabf), floodlight: stoneLight }
const ROOF = finish('mallorca-tile', 0xd0ac8c)
const DARK = finish('mallorca-dark', 0x574f4c) // the open bell stages and slits: no glass, so no sky in them
const OAK = finish('mallorca-oak', 0x8f6f52)

export function build(detail: boolean) {
  const B: Bag = { stone: new Part(), trim: new Part(), roof: new Part(), win: new Part(), door: new Part(), dark: new Part(), D: detail }
  let last = 0
  for (const f of [sides, east, west, bellTower, annex, almoina]) {
    f(B)
    const t = B.stone.triangles + B.trim.triangles + B.roof.triangles + B.win.triangles + B.door.triangles + B.dark.triangles
    if (process.env.TRIS) console.log(detail ? 'D' : 'L', f.name, t - last)
    last = t
  }
  // the street round the church, STREET over the lowest ground: everything but the feet of the walls moves up (those go down to the terrain at the end)
  for (const p of [B.stone, B.trim, B.roof, B.win, B.door, B.dark]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.01) p.pos[i] += STREET
  return [
    { part: B.stone, material: STONE }, { part: B.trim, material: TRIM }, { part: B.roof, material: ROOF },
    { part: B.win, material: WIN }, { part: B.door, material: OAK }, { part: B.dark, material: DARK },
  ] as { part: Part; material: MaterialSpec }[]
}

// ===========================================================================
// The ground: the feet of the walls stand on the map's own terrain, so the map sets the model on it whole

/** Mapterhorn z15 on a 2.5 m grid in the model's frame, decimetres; rows z -60 to 35 (south), columns x -65 to 65 (east). */
const DEM = `
166 170 173 168 160 158 159 161 162 161 161 160 160 160 160 161 164 165 165 164 161 160 160 159 162 165 163 159 158 158 157 157 156 156 157 158 158 159 158 158 157 156 156 156 156 156 157 157 158 157 158 158 158
163 165 170 167 161 159 161 161 161 160 160 160 159 159 159 161 164 164 164 162 160 160 160 159 159 160 158 158 158 158 157 156 156 156 156 157 157 157 156 156 156 156 156 156 156 156 156 157 157 156 157 157 157
160 161 164 162 161 160 160 160 160 160 160 160 159 159 159 159 162 162 162 161 160 160 161 160 159 158 158 158 157 156 155 155 155 155 156 157 156 155 155 155 155 156 156 156 156 156 156 156 156 156 156 157 156
159 159 159 159 160 159 159 159 159 160 160 159 159 160 160 160 160 161 161 161 161 161 161 161 160 158 158 157 156 154 154 154 155 155 155 156 156 155 155 155 155 156 156 156 156 156 156 156 156 156 156 156 156
158 158 158 158 159 158 158 158 158 159 159 159 159 159 159 159 160 160 160 160 161 161 160 160 159 158 157 157 156 154 154 155 155 155 155 155 156 155 154 154 154 155 155 155 155 155 156 156 156 156 156 156 156
157 157 158 157 157 157 157 158 158 158 158 159 159 159 159 159 159 159 159 160 160 160 160 159 157 157 156 156 156 155 154 155 155 155 154 155 155 155 154 154 154 155 155 155 155 155 156 156 156 156 156 156 156
156 156 156 157 156 157 157 157 157 158 158 158 158 159 159 159 159 158 159 159 159 159 158 157 156 156 156 156 156 154 154 155 156 155 154 155 155 155 155 155 155 154 154 154 154 155 155 156 156 156 156 156 156
155 156 156 156 156 156 156 156 157 158 158 158 159 159 159 159 159 158 158 159 159 156 156 156 156 155 155 155 155 154 154 154 155 155 154 154 155 155 155 155 155 154 154 154 154 155 155 156 156 156 156 156 156
155 155 155 155 156 157 157 156 157 157 157 158 158 158 158 159 158 158 158 159 159 157 155 154 155 155 155 155 155 154 154 154 155 154 154 154 155 155 154 155 155 154 154 153 154 154 155 155 156 156 156 156 156
155 155 155 156 156 156 156 156 156 157 157 157 157 158 158 157 158 157 157 158 159 158 154 154 154 154 154 154 154 154 154 154 154 154 154 154 154 154 154 154 154 154 153 153 153 154 155 155 155 156 156 156 156
155 155 154 154 155 155 155 155 155 155 155 156 156 156 156 156 156 156 157 157 158 157 153 153 153 154 154 154 154 154 154 154 153 153 154 154 154 154 154 154 154 154 153 153 153 153 154 155 155 155 156 156 156
154 154 154 154 154 154 154 154 154 155 155 155 155 156 155 156 156 157 157 158 158 157 154 153 153 154 154 154 153 152 152 152 151 150 152 154 154 154 154 154 154 152 152 153 153 153 154 155 155 155 156 156 156
154 153 154 155 155 155 155 155 155 156 156 156 156 157 157 157 158 157 158 158 158 157 154 154 153 153 154 154 152 150 149 149 147 146 149 154 154 154 154 153 153 152 152 152 153 153 153 154 155 155 155 156 156
153 153 153 154 154 155 155 156 156 158 157 158 158 160 160 160 159 157 157 157 156 155 154 154 154 154 154 153 152 148 146 144 144 144 146 152 154 153 153 153 152 152 152 152 153 153 152 153 153 153 154 155 156
152 152 153 153 154 154 155 156 157 157 157 157 157 157 158 158 157 154 154 154 153 153 153 154 154 154 154 154 153 149 145 143 143 143 143 147 152 152 152 151 151 151 151 152 152 152 152 152 151 151 151 153 156
152 152 152 153 154 154 154 155 156 156 156 156 155 154 153 152 152 152 151 151 152 152 152 153 154 154 154 154 153 151 147 144 143 143 144 144 146 147 149 152 151 151 151 152 152 152 152 151 151 150 149 150 154
151 151 152 153 154 154 154 155 155 156 156 156 155 154 153 151 151 151 151 151 151 151 151 152 154 154 154 153 152 152 149 145 144 144 144 143 143 144 145 148 150 150 150 150 151 151 151 150 150 149 148 148 149
151 151 152 153 154 154 154 154 155 156 156 156 155 155 153 152 151 151 151 151 151 151 151 151 153 154 153 151 150 149 149 146 144 144 144 143 142 141 142 143 145 149 149 149 149 150 149 148 147 148 147 147 147
151 151 151 153 154 154 153 154 154 155 156 156 156 155 154 153 152 151 151 151 151 151 151 151 152 153 153 151 147 146 146 145 144 143 142 141 140 138 139 139 142 148 149 148 148 148 147 147 146 146 145 145 145
150 151 151 152 153 153 153 153 154 155 156 156 155 154 154 153 152 151 151 151 151 151 151 151 151 152 153 152 149 145 144 144 143 143 142 140 137 136 136 137 139 147 149 149 148 148 147 147 146 145 145 145 145
150 150 151 151 152 152 152 153 153 154 155 155 154 152 152 152 152 151 151 151 151 151 151 151 151 152 153 153 150 146 144 143 143 142 142 140 137 136 136 137 138 144 149 149 149 148 148 147 146 145 144 144 144
150 150 150 151 151 152 152 152 153 153 153 154 154 153 151 151 151 151 151 151 151 151 151 151 151 152 153 153 153 149 145 143 141 140 140 140 138 136 137 138 140 141 145 146 147 147 147 147 146 144 144 143 143
149 150 150 150 151 151 151 151 152 152 153 153 154 153 152 151 151 151 151 151 151 151 151 150 151 152 153 153 153 151 147 143 140 138 138 138 137 136 137 139 143 143 144 145 146 146 146 145 146 144 143 142 142
149 149 150 150 150 151 151 151 152 152 152 152 154 154 152 151 151 151 151 151 151 150 150 150 150 151 153 153 153 151 149 144 141 139 137 137 137 136 137 138 142 145 146 145 145 144 141 141 143 144 142 142 142
149 149 149 150 150 150 151 151 151 151 152 152 153 154 153 151 151 151 151 151 151 150 149 149 149 150 151 152 152 151 150 146 143 140 138 136 136 136 136 137 140 144 146 145 142 137 131 131 138 143 142 141 141
149 149 149 150 150 150 151 151 151 151 151 152 152 153 153 152 151 151 151 151 151 150 149 149 148 149 150 151 151 151 149 147 144 141 139 137 136 136 136 136 137 141 144 141 134 127 122 124 133 140 141 141 141
148 148 149 149 150 150 150 150 151 151 151 151 152 152 153 152 152 151 151 151 151 150 150 149 148 148 149 150 151 150 149 148 146 143 140 139 137 135 133 132 135 137 137 132 126 121 121 126 133 139 140 140 140
148 148 149 149 150 150 150 150 150 151 151 151 151 152 152 153 152 152 151 151 151 151 150 149 149 148 148 149 150 150 149 147 147 145 143 141 138 135 130 126 128 129 127 125 124 123 124 130 137 140 140 139 139
148 148 148 149 149 150 150 150 150 150 150 150 151 152 152 153 152 152 151 151 151 151 151 150 149 148 148 149 149 149 149 148 147 147 145 141 139 138 131 124 122 123 123 125 126 128 133 136 140 140 139 139 138
148 148 148 148 149 149 149 149 150 150 150 150 151 152 153 152 152 152 151 151 151 151 151 150 149 148 148 149 149 149 149 148 148 147 145 139 136 136 132 125 123 124 126 130 133 138 140 141 140 140 139 138 138
147 147 147 148 148 148 149 149 149 149 150 151 151 152 153 152 152 152 151 151 151 151 151 150 149 148 148 149 149 149 148 148 147 147 144 139 136 135 133 128 128 132 134 137 140 141 141 140 140 139 139 137 137
147 147 147 148 148 148 149 149 149 149 149 150 151 152 152 152 152 151 151 151 151 151 151 150 148 147 148 149 149 149 148 148 147 146 144 141 138 136 135 135 138 141 141 141 141 141 141 138 133 133 132 118 116
147 146 147 147 148 148 149 149 149 149 150 151 151 152 152 152 152 151 151 151 151 151 151 150 148 147 148 149 149 148 147 147 146 145 143 141 139 139 140 142 142 143 142 142 139 134 130 112 83 73 70 57 46
146 146 147 147 147 148 149 149 149 149 150 150 151 152 152 152 152 151 151 151 151 151 150 150 149 148 148 149 148 147 147 146 145 143 142 142 141 142 144 144 143 143 141 136 113 99 86 53 22 13 12 12 8
146 146 146 147 147 148 148 148 149 149 149 150 150 150 150 151 151 151 151 151 150 150 150 150 150 149 149 148 148 148 147 147 145 144 144 144 144 144 144 142 139 134 125 96 45 36 25 10 4 3 6 6 6
146 146 146 146 146 147 147 147 148 148 149 149 149 149 150 150 150 150 150 150 150 150 150 150 150 149 148 148 148 148 148 147 146 145 145 145 144 144 140 123 99 74 67 35 8 6 4 2 1 1 4 6 6
146 145 146 146 146 146 147 147 148 148 148 148 149 149 149 149 150 150 150 150 150 150 149 149 149 149 148 148 147 147 147 146 145 145 145 140 127 123 111 66 31 10 14 7 5 4 3 2 1 0 1 4 5
146 145 145 146 146 146 146 146 147 148 148 148 149 149 149 149 149 150 150 150 150 149 149 149 149 148 148 148 147 146 146 146 138 133 129 107 73 54 40 18 8 8 7 6 5 6 5 3 1 0 0 2 3
146 145 146 146 146 146 146 147 147 147 148 148 149 149 149 150 150 150 150 150 150 150 149 149 149 149 148 147 147 146 144 132 94 68 55 33 18 11 7 7 7 7 7 7 7 6 5 3 1 1 2 3 4
`.trim().split('\n').map((l) => l.split(' ').map((v) => Number(v) / 10))
/** Terrain at a point of the map frame (x east, z south), bilinear. */
export function dem(x: number, z: number): number {
  const u = Math.min(51.999, Math.max(0, (x + 65) / 2.5)), v = Math.min(37.999, Math.max(0, (z + 60) / 2.5)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j
  return (DEM[j][i] * (1 - a) + DEM[j][i + 1] * a) * (1 - b) + (DEM[j + 1][i] * (1 - a) + DEM[j + 1][i + 1] * a) * b
}
/** The terrain under the lowest foot, in the table's metres: y = 0. Set so that low and detail share it. */
export const LOWEST = 12.2
/** The survey's street level (Z 15.7, the plan's z = 0) over y = 0. */
const STREET = 1.55

/** Runs the walls down to the terrain; long feet are cut where the ground bends away from a straight line. */
function onTerrain(parts: { part: Part }[]) {
  const foot = (x: number, z: number) => Math.max(0, dem(x, z) - LOWEST)
  for (const { part: p } of parts) {
    const pos: number[] = [], nrm: number[] = [], uv: number[] = []
    const put = (q: number[], m: number[], t: number[]) => { pos.push(q[0], q[1] < 0.01 ? foot(q[0], q[2]) : q[1], q[2]); nrm.push(...m); uv.push(...t) }
    for (let i = 0; i < p.pos.length / 9; i++) {
      const v = [0, 1, 2].map((k) => p.pos.slice(i * 9 + k * 3, i * 9 + k * 3 + 3)), m = [0, 1, 2].map((k) => p.nrm.slice(i * 9 + k * 3, i * 9 + k * 3 + 3)), t = [0, 1, 2].map((k) => p.uv.slice(i * 6 + k * 2, i * 6 + k * 2 + 2))
      const k = [0, 1, 2].find((k) => v[k][1] < 0.01 && v[(k + 1) % 3][1] < 0.01 && v[(k + 2) % 3][1] >= 0.01)
      if (k === undefined) { for (const q of [0, 1, 2]) put(v[q], m[q], t[q]); continue }
      const a = v[k], b = v[(k + 1) % 3], c = v[(k + 2) % 3], at = (f: number) => a.map((x, q) => x + (b[q] - x) * f)
      const cuts = [0], bend = (f: number, g: number) => { // the largest gap between the ground and a straight foot from f to g
        let w = 0
        const F = at(f), G = at(g), y0 = foot(F[0], F[2]), y1 = foot(G[0], G[2])
        for (let e = 1; e < 8; e++) { const h = e / 8, M = at(f + (g - f) * h); w = Math.max(w, Math.abs(foot(M[0], M[2]) - (y0 + (y1 - y0) * h))) }
        return w
      }
      const L = Math.hypot(b[0] - a[0], b[2] - a[2]), cut = (f: number, g: number) => { if ((g - f) * L > 2 && bend(f, g) > 0.15) { cut(f, (f + g) / 2); cut((f + g) / 2, g) } else cuts.push(g) }
      cut(0, 1)
      for (let e = 1; e < cuts.length; e++) for (const q of [at(cuts[e - 1]), at(cuts[e]), c]) put(q, m[k], t[k])
    }
    p.pos = pos; p.nrm = nrm; p.uv = uv
  }
}

/** Drops faces that no one can see from outside (inside other masses, or against them): rays from points all over each must find a way out. */
function prune(parts: { part: Part }[]): number {
  const own: [number, number][] = [], T: number[] = []
  parts.forEach(({ part }, m) => { for (let i = 0; i < part.pos.length; i += 9) { own.push([m, i]); for (let k = 0; k < 9; k++) T.push(part.pos[i + k]) } })
  const P = Float64Array.from(T), n = own.length, ord = Int32Array.from({ length: n }, (_, i) => i), box: number[] = [], kid: number[] = []
  const make = (a: number, b: number): number => {
    const id = kid.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
    kid.push(-1, a, b)
    for (let i = a; i < b; i++) for (let k = 0; k < 9; k++) { const x = P[ord[i] * 9 + k]; lo[k % 3] = Math.min(lo[k % 3], x); hi[k % 3] = Math.max(hi[k % 3], x) }
    box.push(...lo.map((x) => x - 1e-6), ...hi.map((x) => x + 1e-6))
    if (b - a <= 4) return id
    const w = hi.map((x, k) => x - lo[k]), ax = w.indexOf(Math.max(...w)), c = (t: number) => P[t * 9 + ax] + P[t * 9 + 3 + ax] + P[t * 9 + 6 + ax]
    ord.subarray(a, b).sort((x, y) => c(x) - c(y))
    const m = (a + b) >> 1, l = make(a, m), r = make(m, b)
    kid[id * 3] = l; kid[id * 3 + 1] = r
    return id
  }
  make(0, n)
  const Bx = Float64Array.from(box), K = Int32Array.from(kid), st = new Int32Array(128)
  const blocked = (o: number[], d: number[], max: number): boolean => {
    let sp = 0; st[sp++] = 0
    const inv = d.map((x) => 1 / (x || 1e-12))
    while (sp) {
      const q = st[--sp], b = q * 6
      let t0 = 1e-4, t1 = max
      for (let k = 0; k < 3; k++) { const a = (Bx[b + k] - o[k]) * inv[k], c = (Bx[b + 3 + k] - o[k]) * inv[k]; t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c)) }
      if (t0 > t1) continue
      if (K[q * 3] >= 0) { st[sp++] = K[q * 3]; st[sp++] = K[q * 3 + 1]; continue }
      for (let i = K[q * 3 + 1]; i < K[q * 3 + 2]; i++) {
        const c = ord[i] * 9, ax = P[c + 3] - P[c], ay = P[c + 4] - P[c + 1], az = P[c + 5] - P[c + 2], bx = P[c + 6] - P[c], by = P[c + 7] - P[c + 1], bz = P[c + 8] - P[c + 2]
        const px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz
        if (Math.abs(det) < 1e-12) continue
        const tx = o[0] - P[c], ty = o[1] - P[c + 1], tz = o[2] - P[c + 2], u = (tx * px + ty * py + tz * pz) / det
        if (u < 0 || u > 1) continue
        const qx = ty * az - tz * ay, qy = tz * ax - tx * az, qz = tx * ay - ty * ax, v = (d[0] * qx + d[1] * qy + d[2] * qz) / det, r = (bx * qx + by * qy + bz * qz) / det
        if (v >= 0 && u + v <= 1 && r > 1e-4 && r < max) return true
      }
    }
    return false
  }
  let seed = 11
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, keep = new Uint8Array(n)
  for (let t = 0; t < n; t++) {
    const v = [0, 3, 6].map((k) => [P[t * 9 + k], P[t * 9 + k + 1], P[t * 9 + k + 2]]), e = v[1].map((x, k) => x - v[0][k]), f = v[2].map((x, k) => x - v[0][k])
    const c = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...c)
    if (l < 1e-6) continue // no area
    const S = Math.min(500, 120 + Math.ceil(l * 4))
    for (let i = 0; i < S && !keep[t]; i++) {
      let u = rnd(), w = rnd()
      if (u + w > 1) { u = 1 - u; w = 1 - w }
      const o = v[0].map((x, k) => x + e[k] * u + f[k] * w + (c[k] / l) * 0.002)
      for (let j = 0; j < 40 && !keep[t]; j++) {
        const z = 2 * rnd() - 1, a = 2 * Math.PI * rnd(), h = Math.sqrt(1 - z * z), d = [h * Math.cos(a), z, h * Math.sin(a)], s = (d[0] * c[0] + d[1] * c[1] + d[2] * c[2]) / l
        if (s < 0) for (let k = 0; k < 3; k++) d[k] = -d[k]
        const max = d[1] < -1e-3 ? -o[1] / d[1] : 1e6 // down to the ground
        if (max > 2 && !blocked(o, d, max)) keep[t] = 1
      }
    }
  }
  let gone = 0
  const drop = parts.map(() => new Set<number>())
  own.forEach(([m, i], t) => { if (!keep[t]) { drop[m].add(i); gone++ } })
  parts.forEach(({ part: p }, m) => {
    const cut = (a: number[], w: number) => a.filter((_, k) => !drop[m].has(Math.floor(k / w) * 9))
    p.pos = cut(p.pos, 9); p.nrm = cut(p.nrm, 9); p.uv = cut(p.uv, 6)
  })
  return gone
}

const WIN = { ...PALETTE.window, name: 'glass' } // dark at night: only the stone is floodlit

if (import.meta.main) {
  const id = 'mallorca-la-seu'
  for (const [detail, maxT, maxB] of [[false, 7900, 255_000], [true, 39_500, 1_569_000]] as [boolean, number, number][]) {
    const parts = build(detail)
    console.log('hidden', prune(parts))
    const write = () => writeGlb('Catedral de Mallorca (La Seu)', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor' })
    const n = () => parts.reduce((t, p) => t + p.part.triangles, 0)
    if (!process.env.FAST) console.log('closed', closeUp(parts, process.env.ROOM ? undefined : roomFor(n(), maxT, write().length, maxB - (detail ? 14_000 : 4_500))))
    if (process.env.FLAT) await Bun.write(`${process.env.FLAT}/${id}${detail ? '.detail' : ''}.glb`, write()) // for the visibility check, whose ground is flat
    onTerrain(parts)
    const glb = write()
    if (n() > maxT || glb.length > maxB) console.log(`OVER BUDGET ${n()} ${glb.length}`)
    await Bun.write(new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
    console.log(id, detail ? 'detail' : 'low', n(), 'triangles', glb.length, 'bytes')
  }
}
