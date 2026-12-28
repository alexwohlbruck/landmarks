/**
 * Accor Stadium (Stadium Australia; Bligh Lobb Sports Architects with HOK
 * Sport, opened 1999 for the Sydney 2000 Olympics, ends re-roofed in the
 * 2001-2003 reconfiguration), Sydney Olympic Park, Sydney: original
 * procedural geometry, CC0-1.0. Writes the low model and the detail model.
 * bun generators/sydney-accor-stadium.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * field. Anchor = area centroid of OSM way/4385777 (the outer way of
 * building relation/1641135 and roof relation/1641134), lng 151.0633843,
 * lat -33.8471191. Bearing 10: the two OSM arch-truss ways (way/119389038,
 * way/119389039) and the long sides of the pitch hole (way/119388917) run at
 * 9.4-10.1 deg, so model +y runs along the arches (north-north-east).
 *
 * Plan (OSM, measured): outer way a circle, r 139-141 m; roof opening = inner
 * way/119388911 (an octagon), drawn symmetric, its end edges at y +-105; foot
 * of the stands = way/119388917; arches on x -65.0 and +62.4, feet at y about
 * +-157; spiral towers r 18 (way/119388912 to 119388915).
 *
 * Heights. No lidar and no published section; MEASURED by camera solves on
 * these photos, metres over the field (plaza = field + 5):
 *  - Edge truss, the outer lattice over each long side: top chord crest 61 m
 *    (56 m over the plaza), falling to 28 m at |y| = 125 and running on low
 *    round both ends; three cameras together (p10, drone, in23), most points
 *    within 5 px in 1000, worst 6.3; +-3 m. OSM's height=58 is read here as
 *    THIS truss, not the arches: that is my inference, OSM does not say.
 *  - The two arches: top chord crest 50.5 m, inner bottom chord 38.7 m, from
 *    wac26 (solved on the pitch lines, rms 14 px of 3840), checked down to
 *    y = -119 (the drawn curve passes within 0.8 m of the points); +-2 m. From there to the feet the curve is estimated after a03.
 *    The earlier low model had them at 58 m over the plaza: about 12 m too high.
 *  - End roofs: inner edge 24 m in the middle, rising to the arches; truss
 *    under it about 5.6 m deep (wac26).
 *  - Louvre screens 13.5-27 m over the plaza, half angle 18 deg (in23, p10).
 *  - Stands: ribbon board 12-14 m, middle tier from 15.5 m, upper tier from
 *    24 m (wac26, for an assumed distance of each front; +-1.5 m). The upper
 *    tier's back (45 m) and its number of rows are estimated.
 *  - Towers: as in the earlier low model; the solve reads 1-3 m more.
 *  - Plaza 5 m over the field: map terrain (z14 grid) shows 4.8-5 m.
 *
 * Signs, each from a photo:
 *  - "ACCOR STADIUM" with the Accor mark on a dark net over the east
 *    louvres: in23, 6 May 2023 (also ac1, ac2). Drawn one flat colour.
 *  - "CATHY FREEMAN STAND" on the front of the east upper tier: gf25,
 *    5 October 2025; its place solved on the goal posts, +-6 m.
 *  - "ACCOR STADIUM" over the north-east corner screen: apr23, 7 April 2023,
 *    and gfc25, October 2025; twice, small, over the long south screen: gf23,
 *    1 October 2023, and gf25.
 *  No lettering was seen in the seats. The "B" on the upper tier in apr23
 *  lies on a dark cover, taken as temporary, and is left out.
 * Screens: one long screen across the south end, about 110 x 9 m (gf23, gf25,
 * wac26; its distance is assumed); one at the north-east corner (apr23,
 * gfc25). The 2005 screens (pan05) are gone. South and north follow from the
 * wac26 and gf25 solves. The north end has a small middle tier, the south none.
 *
 * Seats: turquoise and periwinkle in irregular waves in the lower tier, the
 * middle tier all turquoise, the upper tier periwinkle below and turquoise
 * above (pan05, p04, apr23). The WAVES' exact outlines are free, only their
 * character and the colours are from the photos.
 *
 * Estimated or simplified: the west front (no photo of it; drawn like the
 * east, without a sign); vomitory places; the four tunnels' width; the
 * columns; ramps as level rings, not a helix; fewer, bolder truss members;
 * lamp racks fewer than the real ones; louvres as 32 blades (10 in the low).
 * The real roof panels vary from white to yellow and let light through; here
 * one pale colour with the panel joints. Left out: the plaza's light masts,
 * the blue canopies at the outer gates, ticket signs, adverts, the pitch, dugouts.
 * Night: trusses floodlit, the roof lit from below (p12, wac26).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - a03 Simon_sees, "Sydney Olympic Park (7188330805).jpg", CC BY 2.0 (aerial)
 *  - ac1, ac2 Roadrunnerz45, "Accor Stadium 1.jpg", "Accor Stadium 2.jpg", CC BY-SA 4.0
 *  - in23 "Accor Stadium - IMG 6191.jpg", CC BY 2.0, 2023-05-06
 *  - p03 Phamthuathienvan, "ANZ Stadium Sydney July 2015.jpg", CC BY-SA 3.0
 *  - p10 Maksym Kozlenko, "ANZ Stadium - panoramio (1).jpg", CC BY-SA 3.0
 *  - p04 vijay chennupati, "Clouds hovering over ANZ Stadium (6801238345).jpg", CC BY 2.0
 *  - p12 Simon_sees, "ANZ Stadium Sydney Olympic Park (7549839028).jpg", CC BY 2.0
 *  - tow Simon_sees, "ANZ Stadium (5714943245).jpg", CC BY 2.0 (tower at night: ramp levels)
 *  - drone dronepicr, "Olympic Stadion Sydney - Olympiasation (23187126325).jpg", CC BY 2.0
 *  - pan05 Chuq, "Panorama-TelstraStadium-Oct2005.jpg", CC BY-SA 3.0
 *  - apr23 Jason L, "Stadium Australia 07-04-23.jpg", CC BY-SA 4.0
 *  - gf23, gf25, wac26 Storm machine, "2023 NRLGF Accor Stadium.jpg",
 *    "2025 NRL Grand Final (Stadium).jpg", "WAC2026 Final.jpg", CC BY-SA 4.0
 *  - gfc25 DLow23Wiki, "2025 NRL Grand Final Accor Stadium Crowd.jpg", CC BY-SA 4.0
 * Published: en.wikipedia.org "Stadium Australia" (dates). No commercial imagery.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { strokes, type Pt } from './lettering'
import { crs, dot, face, nrm3, strip, tube, vadd, vlerp, vmul, vsub, DOWN, OUT, UP } from './seoul-world-cup-stadium'

type XY = [number, number]
type Parts = { roof: Part; white: Part; grey: Part; dark: Part; turq: Part; peri: Part; lamp: Part }
const BEARING = 10, PLAZA = 5
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const IN = (q: V3): V3 => [-q[0], -q[1], 0]

// ---------------------------------------------------------------------------
// Helpers: a quad that need not be flat, thin members, boxes, smooth sheets.

function quad(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  if (Math.hypot(...vsub(a, b)) > 1e-3) face(p, [a, b, c], hint)
  if (Math.hypot(...vsub(c, d)) > 1e-3) face(p, [a, c, d], hint)
}
/** A round member. Its ends close on the corners the sides already have, so they add no vertices. */
function rod(p: Part, a: V3, b: V3, r: number, sides = 3, ends = true) {
  const from = p.pos.length, d = nrm3(vsub(b, a))
  tube(p, a, b, r, r, sides, false, false, Math.PI / 6, true)
  if (!ends) return
  const lids: [V3[], V3[]][] = [[[], []], [[], []]]
  for (let i = from; i < p.pos.length; i += 3) {
    const q: V3 = [p.pos[i], -p.pos[i + 2], p.pos[i + 1]], k = dot(vsub(q, a), d) < dot(vsub(b, q), d) ? 0 : 1, e = lids[k]
    const m = nrm3(vadd([p.nrm[i], -p.nrm[i + 2], p.nrm[i + 1]], vmul(d, k ? 0.3 : -0.3)))
    p.nrm[i] = m[0]; p.nrm[i + 1] = m[2]; p.nrm[i + 2] = -m[1]
    if (!e[0].some((o) => Math.hypot(...vsub(o, q)) < 1e-4)) { e[0].push(q); e[1].push(m) }
  }
  lids.forEach(([c, n], e) => {
    // in order round the member
    const u = nrm3(vsub(c[0], e ? b : a)), v = crs(d, u), ang = (q: V3) => Math.atan2(dot(vsub(q, e ? b : a), v), dot(vsub(q, e ? b : a), u))
    const o = c.map((_, i) => i).sort((i, j) => ang(c[i]) - ang(c[j]))
    for (let k = 1; k + 1 < o.length; k++) { const [i, j, l] = e ? [o[0], o[k], o[k + 1]] : [o[0], o[k + 1], o[k]]; p.tri(c[i], c[j], c[l], undefined, undefined, undefined, [n[i], n[j], n[l]]) }
  })
}
/** A box on a plan quad (four points in order) between two heights. */
function box(p: Part, q: XY[], z0: number, z1: number, bottom = true) {
  const c: V3 = [q.reduce((s, v) => s + v[0], 0) / 4, q.reduce((s, v) => s + v[1], 0) / 4, 0]
  for (let i = 0; i < 4; i++) {
    const a = q[i], b = q[(i + 1) % 4], n: V3 = [b[1] - a[1], a[0] - b[0], 0], m: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0]
    face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]] as V3[], dot(n, m) < 0 ? vmul(n, -1) : n)
  }
  face(p, q.map(([x, y]): V3 => [x, y, z1]), [0, 0, 1])
  if (bottom) face(p, q.map(([x, y]): V3 => [x, y, z0]), [0, 0, -1])
}
/** A smooth sheet over a grid of points; up = 1 or -1 is the side it shows. */
function sheet(p: Part, g: V3[][], up: number) {
  const I = g.length, J = g[0].length
  const N = g.map((row, i) => row.map((_, j) => {
    const u = vsub(g[Math.min(I - 1, i + 1)][j], g[Math.max(0, i - 1)][j]), v = vsub(row[Math.min(J - 1, j + 1)], row[Math.max(0, j - 1)])
    const c = crs(u, v), l = Math.hypot(...c)
    return l < 1e-6 ? ([0, 0, up] as V3) : c[2] * up < 0 ? vmul(c, -1 / l) : vmul(c, 1 / l)
  }))
  const t = (a: number[], b: number[], c: number[]) => {
    const A = g[a[0]][a[1]], B = g[b[0]][b[1]], C = g[c[0]][c[1]]
    if (Math.hypot(...crs(vsub(B, A), vsub(C, A))) < 1e-4) return
    p.tri(A, B, C, undefined, undefined, undefined, [N[a[0]][a[1]], N[b[0]][b[1]], N[c[0]][c[1]]])
  }
  for (let i = 0; i + 1 < I; i++) for (let j = 0; j + 1 < J; j++) { t([i, j], [i + 1, j], [i + 1, j + 1]); t([i, j], [i + 1, j + 1], [i, j + 1]) }
}

// ---------------------------------------------------------------------------
// Measured curves (see header). Heights over the field, y = 0.

const R = 140, RE = 141 // the bowl's wall (OSM circle) and the edge truss
const ARCH_X = [-65.0, 62.4], AY = -1, FOOT = 157, NODE = 136
const edgeTop = (y: number) => 61.2 - 32.7 * (Math.min(Math.abs(y), 141) / 125) ** 1.85
const edgeDepth = (y: number) => 7.5 - 4.3 * (Math.min(Math.abs(y), 141) / 141) ** 2
const edgeBot = (y: number) => edgeTop(y) - edgeDepth(y)
const wallTop = (y: number) => Math.min(PLAZA + 28.5, edgeBot(y))
const archTop = (y: number) => { const s = Math.abs(y - AY); return 50.5 - 0.0014 * s * s }
const archBot = (y: number) => { const s = Math.abs(y - AY), b = 38.7 - 0.00114 * s * s; return s < 108 ? b : mix(b, archTop(y) - 1, Math.min(1, (s - 108) / (NODE - 108))) }
const smooth = (t: number) => { const c = Math.max(0, Math.min(1, t)); return c * c * (3 - 2 * c) }
const roofEdge = (y: number) => edgeTop(y) - 0.28 * edgeDepth(y)
const SPRING = Math.sqrt(R * R - 64 * 64) // where the arches cross the bowl's wall
/** The roof along the arches: hung from their bottom chords, up to the rim where the two meet. */
const roofArch = (y: number) => mix(archBot(y) + 0.5, roofEdge(SPRING), smooth((Math.abs(y) - 82) / (SPRING - 82)))
/** The end roofs' inner edge, OSM way/119388911 made symmetric: straight across the middle, cut at the corners. */
const openY = (x: number) => { const a = Math.abs(x); return a <= 35 ? 105 : mix(105, 73, (a - 35) / 29) }
function roofZ(x: number, y: number): number {
  const a = Math.abs(x)
  if (a >= 64) { const o = Math.sqrt(Math.max(0, R * R - y * y)); return o - 64 < 0.01 ? roofArch(y) : mix(roofArch(y), roofEdge(y), Math.min(1, (a - 64) / (o - 64))) }
  const yi = openY(x), yo = Math.sqrt(R * R - x * x), t = Math.min(1, Math.max(0, (Math.abs(y) - yi) / (yo - yi))), w = (a / 64) ** 4
  const zi = 24 + (roofArch(yi) - 24) * (a / 64) ** 2
  return mix(mix(zi, roofEdge(yo), t), roofArch(Math.abs(y)), w)
}
const TH = 0.5
const circle = (r: number, n: number, z: (y: number) => number, off = 0): V3[] => Array.from({ length: n }, (_, k) => { const f = ((k + off) / n) * 2 * Math.PI, x = r * Math.cos(f), y = r * Math.sin(f); return [x, y, z(y * (R / r))] })
const polar = (r: number, f: number, z: number): V3 => [r * Math.cos(f), r * Math.sin(f), z]

// ---------------------------------------------------------------------------
// The roof, its edge truss and the two arches.

let sheets: V3[][][] = []
/** Height of the roof AS DRAWN (its flat facets) over a point, so that walls meet it. */
function drawn(x: number, y: number): number {
  let best = Infinity, z = roofZ(x, y)
  for (const g of sheets) for (let i = 0; i + 1 < g.length; i++) for (let j = 0; j + 1 < g[0].length; j++) for (const [a, b, c] of [[g[i][j], g[i + 1][j], g[i + 1][j + 1]], [g[i][j], g[i + 1][j + 1], g[i][j + 1]]]) {
    const d = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(d) < 1e-6) continue
    const u = ((x - a[0]) * (c[1] - a[1]) - (y - a[1]) * (c[0] - a[0])) / d, v = ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / d
    const out = Math.max(-u, -v, u + v - 1)
    if (out < best) { best = out; z = a[2] + u * (b[2] - a[2]) + v * (c[2] - a[2]) }
  }
  return z
}
function roof(P: Parts, detail: boolean) {
  const { roof: top, white, grey, dark } = P
  // The flat facets run on a little past the round rim, so that no slit opens between them.
  const RO = detail ? 140.45 : 141.25, SPR = Math.sqrt(RO * RO - 64 * 64)
  const NY = detail ? 24 : 12, NX = detail ? 5 : 2, grids: V3[][][] = []
  for (const s of [-1, 1]) grids.push(Array.from({ length: NY + 1 }, (_, i) => {
    const y = SPR * Math.sin((mix(-1, 1, i / NY) * Math.PI) / 2 * 0.86) / Math.sin((Math.PI / 2) * 0.86), o = Math.sqrt(RO * RO - y * y)
    return Array.from({ length: NX + 1 }, (_, j): V3 => { const x = mix(64, o, j / NX) * s; return [x, y, roofZ(x, y)] })
  }))
  const xs = detail ? [-64, -54, -44, -35, -23, -11.5, 0, 11.5, 23, 35, 44, 54, 64] : [-64, -50, -35, 0, 35, 50, 64], NE = detail ? 3 : 2
  for (const s of [-1, 1]) grids.push(xs.map((x) => { const a = openY(x), b = Math.sqrt(RO * RO - x * x); return Array.from({ length: NE + 1 }, (_, j): V3 => { const y = mix(a, b, j / NE) * s; return [x, y, roofZ(x, y)] }) }))
  sheets = grids
  const low = (v: V3): V3 => [v[0], v[1], v[2] - TH]
  grids.forEach((g, k) => {
    sheet(top, g, 1); sheet(k < 4 && detail ? top : grey, g.map((r) => r.map(low)), -1)
    const J = g[0].length - 1, I = g.length - 1, side = (p: V3, q: V3, h: V3) => quad(white, p, q, low(q), low(p), h)
    for (let i = 0; i < I; i++) { side(g[i][0], g[i + 1][0], k > 1 ? [0, k === 2 ? 1 : -1, 0] : [k ? -1 : 1, 0, 0]); side(g[i][J], g[i + 1][J], OUT(g[i][J])) }
    if (k > 1) for (let q = 0; q < J; q++) { side(g[0][q], g[0][q + 1], [-1, 0, 0]); side(g[I][q], g[I][q + 1], [1, 0, 0]) }
    if (!detail) return
    // the joints of the diamond panels, above; dark purlins below
    const rim = (v: V3) => g.some((row, i) => row.some((q, j) => q === v && (i === 0 || j === 0 || i === I || j === J)))
    const on = (v: V3) => { const x = Math.abs(v[0]); return Math.hypot(v[0], v[1]) < 139.2 && (k < 2 ? x > 65 : x < 63 && Math.abs(v[1]) > openY(v[0]) + 0.8) }
    const lay = (p: Part, a0: V3, b0: V3, w: number, up: number) => { // stops short of the roof's edges
      const c = nrm3(crs(vsub(b0, a0), [0, 0, 1])), h = up > 0 ? 0.11 : -TH - 0.11, q = (v: V3, m: number): V3 => [v[0] + c[0] * w * m, v[1] + c[1] * w * m, v[2] + h]
      const end = (v: V3, o: V3) => { let t = rim(v) ? 0.02 : 0, u = v; while (t < 0.5) { u = vlerp(v, o, t); if (on(q(u, 1)) && on(q(u, -1))) return u; t += 0.02 } return null }
      const a = end(a0, b0), b = end(b0, a0)
      if (a && b) face(p, [q(a, 1), q(b, 1), q(b, -1), q(a, -1)], [0, 0, up])
    }
    for (let i = 0; i + 1 < g.length; i++) for (let j = 0; j + 1 < g[0].length; j++) {
      const a = g[i][j], b = g[i + 1][j], c = g[i + 1][j + 1], d = g[i][j + 1]
      if (Math.hypot(...vsub(a, d)) < 3 || Math.hypot(...vsub(b, c)) < 3) continue
      lay(grey, a, c, 0.2, 1)
      const m = vlerp(a, c, 0.5) // the panel folds along a - c: a joint across a warped one follows the fold
      if (Math.abs(m[2] - (b[2] + d[2]) / 2) < 0.045) lay(grey, b, d, 0.2, 1); else { lay(grey, b, m, 0.2, 1); lay(grey, m, d, 0.2, 1) }
      if (i) lay(dark, a, d, 0.35, -1); if (j) lay(dark, a, b, 0.25, -1)
    }
  })
  // The edge truss round the whole bowl, high over the long sides.
  const n = detail ? 60 : 36, T = circle(RE, n, edgeTop), B = circle(RE, n, edgeBot)
  const C = circle(R + 0.1, n, (y) => roofEdge(y) - 0.2), CB = circle(R + 0.1, n, (y) => edgeBot(y) - (detail ? 0.6 : 0.1))
  strip(grey, CB, C, OUT); strip(grey, CB.map((v) => vmul(v, 0.998)).map((v, i): V3 => [v[0], v[1], CB[i][2]]), C, IN)
  strip(grey, CB, CB.map((v): V3 => [v[0] * 0.998, v[1] * 0.998, v[2]]), DOWN)
  for (let k = 0; k < n; k++) {
    const m = (k + 1) % n, r = detail ? 0.42 : 0.75
    const lap = (a: V3, b: V3): [V3, V3] => { const e = vmul(nrm3(vsub(b, a)), detail ? 0.05 : 0.14); return [vsub(a, e), vadd(b, e)] } // into its neighbours
    rod(white, ...lap(T[k], T[m]), r * 1.15, detail ? 5 : 4, false); rod(white, ...lap(B[k], B[m]), r, 4, false)
    if (detail) { rod(white, B[k], T[k], 0.26, 3, false); rod(white, B[k], T[m], 0.2, 3, false); if (Math.abs(T[k][1]) < 118) rod(white, T[k], B[m], 0.2, 3, false) } else rod(white, k % 2 ? T[k] : B[k], k % 2 ? B[m] : T[m], 0.45, 3, false)
  }
  // The arches: a top chord over two bottom chords, then two splayed legs down to the plaza.
  const NS = detail ? 26 : 14
  for (const ax of ARCH_X) {
    const ys = Array.from({ length: NS + 1 }, (_, k) => AY + mix(-NODE, NODE, k / NS))
    const tp = ys.map((y): V3 => [ax, y, archTop(y)]), half = (y: number) => 6.2 * Math.min(1, (NODE - Math.abs(y - AY)) / 26)
    const bt = [-1, 1].map((s) => ys.map((y): V3 => [ax + s * half(y), y, archBot(y)]))
    const r = detail ? 0.75 : 1.2
    for (let k = 0; k < NS; k++) {
      const lap = (a: V3, b: V3): [V3, V3] => { const e = vmul(nrm3(vsub(b, a)), 0.06); return [vsub(a, e), vadd(b, e)] }
      rod(white, ...lap(tp[k], tp[k + 1]), r, detail ? 7 : 4, k === 0 || k === NS - 1)
      for (const b of bt) {
        rod(white, ...lap(b[k], b[k + 1]), r * 0.72, detail ? 5 : 4, k === 0 || k === NS - 1)
        if (detail) { const m = vlerp(b[k], b[k + 1], 0.5); if (k > 0 && k < NS - 1) { rod(white, tp[k], m, 0.32, 4); rod(white, tp[k + 1], m, 0.32, 4) } }
        else if (k > 0 && k < NS - 1) rod(white, k % 2 ? b[k] : tp[k], k % 2 ? tp[k + 1] : b[k + 1], 0.6, 3)
      }
      if (detail && k > 0) { rod(white, bt[0][k], bt[1][k], 0.26, 3); if (k < NS - 1) rod(white, bt[k % 2][k], bt[1 - (k % 2)][k + 1], 0.22, 3) }
    }
    for (const s of [-1, 1]) {
      const a: V3 = [ax, AY + s * NODE, archTop(AY + s * NODE)], node: V3 = [ax, AY + s * (NODE - 0.6), a[2] - 0.6]
      for (const e of [-1, 1]) {
        const mid: V3 = [ax + e * 1.9, AY + s * 146.5, 16.4], foot: V3 = [ax + e * 4.6, AY + s * FOOT, PLAZA + 1.2]
        rod(white, node, mid, detail ? 0.95 : 1.2, detail ? 7 : 4); rod(white, mid, foot, detail ? 0.95 : 1.2, detail ? 7 : 4)
        box(grey, [[foot[0] - 1.9, foot[1] - 2.4], [foot[0] + 1.9, foot[1] - 2.4], [foot[0] + 1.9, foot[1] + 2.4], [foot[0] - 1.9, foot[1] + 2.4]], 0, PLAZA + 1.6, false)
      }
      if (detail) rod(white, [ax - 1.9, AY + s * 146.5, 16.4], [ax + 1.9, AY + s * 146.5, 16.4], 0.5, 5)
    }
    if (!detail) continue
    // floodlights along the inner bottom chord and on two masts of the top chord
    const si = ax < 0 ? 1 : -1, ib = bt[ax < 0 ? 1 : 0]
    for (let k = 3; k < NS - 3; k += 2) {
      const c = vlerp(ib[k], ib[k + 1], 0.5), x = c[0] + si * 0.9, y0 = c[1] - 2.4, y1 = c[1] + 2.4, z = c[2] - 1.5
      box(dark, [[x - 0.2, y0], [x + 0.2, y0], [x + 0.2, y1], [x - 0.2, y1]], z, z + 1.5)
      for (let q = 0; q < 4; q++) { const a = mix(y0, y1, (q + 0.15) / 4), b = mix(y0, y1, (q + 0.85) / 4), X = x + si * 0.3; face(P.lamp, [[X, a, z + 0.2], [X, b, z + 0.2], [X, b, z + 1.3], [X, a, z + 1.3]], [si, 0, -0.2]) }
    }
  }
  if (detail) for (const ax of ARCH_X) for (const s of [-1, 1]) {
    const si = ax < 0 ? 1 : -1, y = s * 80, z = archTop(y) + 0.3, x = ax + si * 0.6
    box(dark, [[x - 0.25, y - 4], [x + 0.25, y - 4], [x + 0.25, y + 4], [x - 0.25, y + 4]], z, z + 2.6)
    for (let q = 0; q < 6; q++) { const X = x + si * 0.36, a = y - 3.7 + q * 1.27, b = a + 1; face(P.lamp, [[X, a, z + 0.3], [X, b, z + 0.3], [X, b, z + 2.3], [X, a, z + 2.3]], [si, 0, 0]) }
    for (const e of [-2.5, 2.5]) rod(grey, [ax, y + e, archTop(y + e)], [x, y + e, z + 1.6], 0.24)
  }
  if (!detail) return
  // Under the side roofs: cross trusses from arch to edge. Under the end roofs: the deep truss behind the inner edge.
  for (const s of [-1, 1]) for (let i = -5; i <= 5; i++) {
    const y = i * 19.6, o = Math.sqrt(R * R - y * y) - 1, m = Math.max(2, Math.round((o - 66) / 12)), u = (t: number, d: number): V3 => { const x = mix(66, o, t); return [x * s, y, roofZ(x, y) - TH - d] }
    const d = (t: number) => 0.4 + 3.4 * Math.sin(Math.PI * mix(0.12, 0.88, t))
    for (let k = 0; k < m; k++) { rod(white, u(k / m, d(k / m)), u((k + 1) / m, d((k + 1) / m)), 0.3, 3); const t = (k + 0.5) / m; rod(white, u(k / m, d(k / m)), u(t, 0), 0.18); rod(white, u(t, 0), u((k + 1) / m, d((k + 1) / m)), 0.18) }
  }
  for (const s of [-1, 1]) {
    const q = [-62, -48, -35, -23, -11.5, 0, 11.5, 23, 35, 48, 62], up = (x: number): V3 => [x, s * (openY(x) + 0.6), roofZ(x, openY(x)) - TH + 0.05], dn = (x: number): V3 => { const h = 5.6 * Math.sqrt(Math.max(0, 1 - (Math.abs(x) / 66) ** 4)); return [x * 0.97, s * (openY(x) + 5.5), roofZ(x, openY(x)) - TH - h] }
    for (let k = 0; k + 1 < q.length; k++) {
      rod(white, dn(q[k]), dn(q[k + 1]), 0.38, 5); const c = vlerp(up(q[k]), up(q[k + 1]), 0.5)
      rod(white, dn(q[k]), c, 0.22); rod(white, c, dn(q[k + 1]), 0.22)
      const b = dn(q[k]), yb = Math.min(124, Math.abs(b[1]) + 13); if (k) rod(white, b, [b[0], s * yb, roofZ(b[0], yb) - TH - 0.1], 0.24)
    }
  }
}

// ---------------------------------------------------------------------------
// The outside of the bowl.

const D = Math.PI / 180, LV = 18 * D // the louvre screens' half angle, measured
function outside(P: Parts, detail: boolean) {
  const { roof: cream, white, grey, dark } = P
  // Ring angles: the edges of the recesses under the louvres, the roof's crease along the arches, closer beside it.
  const CR = Math.acos(64 / 127.6), stops: [number, number][] = [[LV, detail ? 4 : 2], [50 * D, detail ? 6 : 3], [CR, detail ? 3 : 2], [Math.PI / 2, detail ? 5 : 4]]
  const quarter = [0]
  for (const [to, k] of stops) { const from = quarter[quarter.length - 1]; for (let i = 1; i <= k; i++) quarter.push(mix(from, to, i / k)) }
  const half = [...quarter, ...quarter.slice(0, -1).reverse().map((a) => Math.PI - a)], ang = [...half.slice(0, -1), ...half.slice(0, -1).map((a) => a + Math.PI)]
  const M = ang.length, inLouvre = (f: number) => Math.abs(Math.cos(f)) > Math.cos(LV)
  const y = (f: number) => R * Math.sin(f), RB = R - (detail ? 0.3 : 0.8), LZ0 = PLAZA + 13.5, BZ = LZ0, LZ1 = PLAZA + 27
  for (let k = 0; k < M; k++) {
    const a = ang[k], b = k + 1 < M ? ang[k + 1] : ang[0] + 2 * Math.PI, f = (a + b) / 2, o = OUT(polar(1, f, 0)), lv = inLouvre(f), z0 = lv ? LZ0 - 0.3 : 0
    const na = OUT(polar(1, a, 0)), nb = OUT(polar(1, b, 0))
    const wall = (p: Part, r: number, za: number, zb: number, ta: number, tb: number, sg = 1) => { const q = [polar(r, a, za), polar(r, b, zb), polar(r, b, tb), polar(r, a, ta)]; const A = vmul(na, sg), B = vmul(nb, sg); p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [A, B, B]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [A, B, A]) }
    wall(grey, R, z0, z0, wallTop(y(a)), wallTop(y(b)))
    if (lv) { wall(dark, 136.5, 0, 0, z0, z0); quad(grey, polar(136.5, a, z0), polar(136.5, b, z0), polar(R, b, z0), polar(R, a, z0), [0, 0, -1]) }
    quad(grey, polar(R, a, wallTop(y(a))), polar(R, b, wallTop(y(b))), polar(137.4, b, wallTop(y(b))), polar(137.4, a, wallTop(y(a))), [0, 0, 1])
    // the dark raking back of the upper stand, from the wall's head up to the roof
    const up = (g: number): V3 => { const q = polar(128.4, g, 0); return [q[0], q[1], drawn(q[0], q[1]) - TH / 2] }, lo = (g: number) => polar(137.4, g, wallTop(y(g)))
    const rich = (g: number) => detail && Math.abs(y(g)) < 108, NB = rich(a) || rich(b) ? 5 : 1, lin = (g: number, t: number, off = 0): V3 => { const v = vlerp(lo(g), up(g), t); return [v[0] - Math.cos(g) * off, v[1] - Math.sin(g) * off, v[2]] }
    for (let j = 0; j < NB; j++) {
      const s = j / NB, e = (j + 1) / NB, lap = NB > 1, out = (g: number) => (rich(g) ? 0.35 : 0) // the bands' lap runs out where the plain back begins
      const at = (g: number, t: number): V3 => lin(g, mix(s, e, t), -out(g) * t)
      if (lap) { quad(dark, at(a, 0), at(b, 0), at(b, 0.7), at(a, 0.7), o); quad(grey, at(a, 0.7), at(b, 0.7), at(b, 1), at(a, 1), o) } else quad(dark, at(a, 0), at(b, 0), at(b, 1), at(a, 1), o)
      if (lap && j + 1 < NB) {
        const A = lin(a, e, -out(a)), B = lin(b, e, -out(b)), a0 = lin(a, e), b0 = lin(b, e), h: V3 = [o[0], o[1], 2]
        if (out(b)) face(grey, [A, B, b0], h)
        if (out(a)) face(grey, [A, b0, a0], h)
      }
    }
    // the inside face of the same wall, seen round the bowl over the stands
    const iz = (g: number) => { const q = polar(127, g, 0); return drawn(q[0], q[1]) - TH / 2 }
    wall(grey, 127, 0, 0, iz(a), iz(b), -1)
    // gallery glazing beside the louvres, under a white band
    if (!lv && Math.abs(Math.cos(f)) > Math.cos(46 * D)) {
      wall(dark, R + 0.12, PLAZA + 24.8, PLAZA + 24.8, PLAZA + 26.6, PLAZA + 26.6)
      quad(white, polar(R, a, PLAZA + 24.6), polar(R, b, PLAZA + 24.6), polar(R + 0.9, b, PLAZA + 24.6), polar(R + 0.9, a, PLAZA + 24.6), [0, 0, 1])
      quad(white, polar(R, a, PLAZA + 23.9), polar(R, b, PLAZA + 23.9), polar(R + 0.9, b, PLAZA + 23.9), polar(R + 0.9, a, PLAZA + 23.9), [0, 0, -1])
      wall(white, R + 0.9, PLAZA + 23.9, PLAZA + 23.9, PLAZA + 24.6, PLAZA + 24.6)
      const open = (g: number) => inLouvre(g) || Math.abs(Math.cos(g)) <= Math.cos(46 * D), prev = ang[(k + M - 1) % M], next = b + ang[(k + 2) % M] - ang[(k + 1) % M]
      for (const [g, h, sg] of [[a, (prev + a) / 2 + (k ? 0 : Math.PI), -1], [b, (b + next) / 2, 1]]) if (open(h)) face(white, [polar(R - 0.3, g, PLAZA + 23.9), polar(R + 0.9, g, PLAZA + 23.9), polar(R + 0.9, g, PLAZA + 24.6), polar(R - 0.3, g, PLAZA + 24.6)], [-Math.sin(g) * sg, Math.cos(g) * sg, 0])
      if (detail) { rod(white, polar(R + 0.5, a, 0), polar(R + 0.7, a, PLAZA + 23.95), 0.35, 5); for (let m = 0; m < 3; m++) { const g = mix(a, b, m / 3); face(white, [polar(R + 0.2, g - 0.0012, PLAZA + 24.8), polar(R + 0.2, g + 0.0012, PLAZA + 24.8), polar(R + 0.2, g + 0.0012, PLAZA + 26.6), polar(R + 0.2, g - 0.0012, PLAZA + 26.6)], o) } }
    }
  }
  for (const c of [0, Math.PI]) {
    for (const s of [-1, 1]) { const f = c + s * LV; face(grey, [polar(136.5, f, 0), polar(R, f, 0), polar(R, f, LZ0 - 0.3), polar(136.5, f, LZ0 - 0.3)], [Math.sin(f) * s, -Math.cos(f) * s, 0]) }
    // the silver louvre screen: tall blades lapped like shingles
    const NL = detail ? 32 : 10
    for (let k = 0; k < NL; k++) {
      const a = c + mix(-LV, LV, k / NL), b = c + mix(-LV, LV, (k + (detail ? 0.94 : 0.9)) / NL), ra = R + 0.35, rb = R + 1.9, notch = detail && Math.abs(k - (NL - 1) / 2) < 3, LZ0 = notch ? BZ + 2.4 : BZ, zm = mix(BZ, LZ1, 0.36), q = (r: number, f: number, z: number) => polar(r, f, z), o = OUT(polar(1, a, 0)), t: V3 = [-Math.sin(b), Math.cos(b), 0]
      if (detail) { face(grey, [q(ra, a, LZ0), q(rb, b, LZ0), q(rb, b, zm), q(ra, a, zm)], o); face(white, [q(ra, a, zm), q(rb, b, zm), q(rb, b, LZ1), q(ra, a, LZ1)], o) } else face(white, [q(ra, a, LZ0), q(rb, b, LZ0), q(rb, b, LZ1), q(ra, a, LZ1)], o)
      face(white, [q(rb, b, LZ0), q(RB, b, LZ0), q(RB, b, LZ1), q(rb, b, LZ1)], t)
      face(white, [q(RB, a, LZ0), q(ra, a, LZ0), q(ra, a, LZ1), q(RB, a, LZ1)], vmul(t, -1))
      face(white, [q(RB, a, LZ1), q(ra, a, LZ1), q(rb, b, LZ1), q(RB, b, LZ1)], [0, 0, 1]); face(grey, [q(RB, a, LZ0), q(ra, a, LZ0), q(rb, b, LZ0), q(RB, b, LZ0)], [0, 0, -1])
    }
    if (detail) { const g = (3 / NL) * 2 * LV; face(dark, [polar(R + 0.45, c - g, LZ0 - 0.1), polar(R + 0.45, c + g, LZ0 - 0.1), polar(R + 0.45, c + g, LZ0 + 2.45), polar(R + 0.45, c - g, LZ0 + 2.45)], OUT(polar(1, c, 0))); face(dark, [polar(R - 0.5, c - g, LZ0 - 0.1), polar(R - 0.5, c + g, LZ0 - 0.1), polar(R + 0.45, c + g, LZ0 - 0.1), polar(R + 0.45, c - g, LZ0 - 0.1)], [0, 0, -1]) }
    // the entrance canopy: a pale crescent on posts
    const NC = detail ? 14 : 6, W = 19 * D, CZ = PLAZA + 6, arc = (r: number, z: number) => Array.from({ length: NC + 1 }, (_, k) => polar(r + (r > 150 ? 3.5 * Math.cos(((k / NC) * 2 - 1) * 1.5) : 0), c + mix(-W, W, k / NC), z))
    const i0 = arc(141.5, CZ + 0.35), o0 = arc(152, CZ), i1 = arc(141.5, CZ), o1 = arc(152, CZ - 0.35)
    for (let k = 0; k < NC; k++) { quad(cream, i0[k], i0[k + 1], o0[k + 1], o0[k], [0, 0, 1]); quad(cream, i1[k], i1[k + 1], o1[k + 1], o1[k], [0, 0, -1]); quad(white, o1[k], o1[k + 1], o0[k + 1], o0[k], OUT(o0[k])); quad(white, i1[k], i1[k + 1], i0[k + 1], i0[k], IN(o0[k])) }
    for (const k of [0, NC]) quad(white, i1[k], o1[k], o0[k], i0[k], [Math.sin(c) * (k ? -1 : 1), Math.cos(c) * (k ? 1 : -1), 0])
    for (let k = 1; k < NC; k += detail ? 2 : 5) { const p = vlerp(i1[k], o1[k], 0.55); rod(white, [p[0], p[1], 0], [p[0], p[1], CZ + 0.1], detail ? 0.22 : 0.4, 4, false); if (detail) for (const e of [i1[k - 1], i1[k + 1], o1[k - 1], o1[k + 1]]) rod(white, [p[0], p[1], CZ - 2.4], vlerp(p, e, 0.55), 0.12) }
    if (detail) for (let k = 0; k <= 6; k++) { const f = c + mix(-LV * 0.94, LV * 0.94, k / 6), p = polar(138.7, f, 0); tube(grey, p, [p[0], p[1], LZ0 - 0.25], 0.85, 0.85, 8, false, false, 0, true) } // columns under the louvres
    if (detail) strip(grey, Array.from({ length: 9 }, (_, k) => polar(136.58, c + mix(-LV, LV, k / 8), PLAZA + 7.4)), Array.from({ length: 9 }, (_, k) => polar(136.58, c + mix(-LV, LV, k / 8), PLAZA + 8.8)), OUT, false)
  }
  // V struts from the wall's head up to the edge truss.
  const m = detail ? 36 : 20
  for (let k = 0; k < m; k++) {
    const f = ((k + 0.5) / m) * 2 * Math.PI, yy = RE * Math.sin(f), g = edgeBot(yy) - wallTop(yy)
    if (g < 3) continue
    const base = polar(139, f, wallTop(yy) - 0.1)
    for (const s of [-1, 1]) { const h = f + (s * Math.PI) / m, t = polar(RE, h, edgeBot(RE * Math.sin(h))); if (t[2] - base[2] > 1.5) rod(white, base, t, detail ? 0.42 : 0.7, detail ? 5 : 3) }
    if (detail) { const q = polar(133.5, f, 0); rod(white, base, [q[0], q[1], roofZ(q[0], q[1]) - TH], 0.3, 4) }
  }
  // The spiral ramp towers (heights as in the low model of 2025; the solve gives them 1 to 3 m more).
  for (const [cx, cy] of [[-131.7, 85.5], [-131.9, -88.7], [133.0, -87.1], [132.8, 90.9]] as XY[]) {
    const nt = detail ? 18 : 12, c = (r: number, z: number, h = 0) => Array.from({ length: nt }, (_, k): V3 => { const f = (k / nt) * 2 * Math.PI; return [cx + r * Math.cos(f), cy + r * Math.sin(f), z + h * (k / nt)] })
    const o = (q: V3): V3 => [q[0] - cx, q[1] - cy, 0], i = (q: V3): V3 => [cx - q[0], cy - q[1], 0]
    strip(grey, c(9, 0), c(9, PLAZA + 27), o)
    for (let k = 0; k < 6; k++) {
      const z0 = PLAZA + 2.6 + 4.2 * k, z1 = z0 + 1.4
      strip(white, c(17.8, z0), c(17.8, z1), o); strip(grey, c(17.8, z0), c(9, z0), DOWN)
      strip(detail ? grey : white, c(17.8, z1), c(9, z1), UP)
    }
    if (detail) for (let k = 0; k < 9; k++) { const f = ((k + 0.5) / 9) * 2 * Math.PI, x = cx + 15.6 * Math.cos(f), y = cy + 15.6 * Math.sin(f); rod(grey, [x, y, 0], [x, y, PLAZA + 23.7], 0.4, 5, false) }
    const Z = PLAZA
    strip(cream, c(9, Z + 24.6), c(21, Z + 26.8), DOWN); strip(white, c(21, Z + 26.8), c(21, Z + 27.3), o); strip(cream, c(21, Z + 27.3), c(7, Z + 27.9), UP)
    strip(grey, c(7, Z + 27.5), c(7, Z + 33), o); grey.cap(c(7, Z + 33), true)
    if (detail) for (let k = 0; k < 14; k++) { const f = (k / 14) * 2 * Math.PI, q = (r: number, z: number): V3 => [cx + r * Math.cos(f), cy + r * Math.sin(f), z]; rod(white, q(8.8, Z + 24.4), q(20.8, Z + 26.6), 0.16) }
  }
}

// ---------------------------------------------------------------------------
// The stands.

/** Foot of the stands: OSM inner way/119388917. */
const FIELD: XY[] = [[-16.9, 80.2], [-5.6, 81.0], [7.4, 80.3], [18.2, 79.2], [31.1, 74.5], [44.4, 57.3], [45.5, -63.5], [35.2, -79.3], [25.0, -85.1], [14.4, -87.0], [4.2, -88.8], [-7.1, -87.8], [-17.4, -86.6], [-26.9, -84.3], [-37.3, -79.6], [-48.9, -63.1], [-50.4, 52.1], [-38.3, 72.2], [-26.7, 77.8]]
const MX = -2, MY = -3.5, BACK: XY = [80, 110], ZB = 10.2, ZF = 1.5
function onField(f: number): XY {
  const d: XY = [Math.cos(f), Math.sin(f)]; let best = Infinity
  for (let i = 0; i < FIELD.length; i++) {
    const a = FIELD[i], b = FIELD[(i + 1) % FIELD.length], e: XY = [b[0] - a[0], b[1] - a[1]], w: XY = [a[0] - MX, a[1] - MY], den = d[0] * e[1] - d[1] * e[0]
    if (Math.abs(den) < 1e-9) continue
    const t = (w[0] * e[1] - w[1] * e[0]) / den, u = (w[0] * d[1] - w[1] * d[0]) / den
    if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6) best = Math.min(best, t)
  }
  return [MX + best * d[0], MY + best * d[1]]
}
const onBack = (f: number): XY => { const c = Math.cos(f), s = Math.sin(f), r = (Math.abs(c / BACK[0]) ** 5 + Math.abs(s / BACK[1]) ** 5) ** -0.2; return [MX + r * c, MY + r * s] }
/** The waves of turquoise over periwinkle, after pan05 and p04: their character, not seat by seat. */
const wave = (u: number, t: number) => t > 0.8 + 0.13 * Math.sin(u * 5 + 0.6) || Math.sin(u * 4 + 1.1) * 0.55 + Math.sin(u * 9 + t * 4) * 0.35 - Math.abs(t - 0.38 - 0.2 * Math.sin(u * 3)) * 2.6 > -0.3

function stands(P: Parts, detail: boolean) {
  const { white, grey, dark, turq, peri } = P
  // Lower tier: a ring of blocks round the field.
  const NB = detail ? 46 : 20, fine = 720, arc = [0]
  for (let k = 1; k <= fine; k++) { const a = onBack(((k - 1) / fine) * 2 * Math.PI), b = onBack((k / fine) * 2 * Math.PI); arc.push(arc[k - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
  const angAt = (s: number) => { const L = arc[fine] * s; let k = 1; while (k < fine && arc[k] < L) k++; return ((k - 1 + (L - arc[k - 1]) / (arc[k] - arc[k - 1])) / fine) * 2 * Math.PI }
  const A = Array.from({ length: NB }, (_, k) => angAt(k / NB)), F = A.map(onField), G = A.map(onBack), rows = detail ? 7 : 1
  const pt = (k: number, t: number, z: number): V3 => { const a = F[k % NB], b = G[k % NB]; return [mix(a[0], b[0], t), mix(a[1], b[1], t), z] }
  const zr = (r: number) => mix(ZF, ZB, (r / rows) ** 1.12)
  for (let k = 0; k < NB; k++) {
    const n: V3 = [MX - F[k][0], MY - F[k][1], 0]
    quad(grey, pt(k, 0, 0), pt(k + 1, 0, 0), pt(k + 1, 0, ZF), pt(k, 0, ZF), n)
    if (!detail) {
      quad(peri, pt(k, 0, ZF), pt(k + 1, 0, ZF), pt(k + 1, 0.6, mix(ZF, ZB, 0.6)), pt(k, 0.6, mix(ZF, ZB, 0.6)), [0, 0, 1])
      quad(turq, pt(k, 0.6, mix(ZF, ZB, 0.6)), pt(k + 1, 0.6, mix(ZF, ZB, 0.6)), pt(k + 1, 1, ZB), pt(k, 1, ZB), [0, 0, 1])
      continue
    }
    const vom = k % 2 === 0, VR = 4
    for (let r = 0; r < rows; r++) {
      const t0 = r / rows, t1 = (r + 1) / rows, z = zr(r + 1), z0 = zr(r)
      quad(grey, pt(k, t0, z0), pt(k + 1, t0, z0), pt(k + 1, t0, z), pt(k, t0, z), n); quad(grey, pt(k, t0, z), pt(k + 1, t0, z), pt(k + 1, t1, z), pt(k, t1, z), [0, 0, 1])
      const wide = Math.hypot(...vsub(pt(k + 1, t0, 0), pt(k, t0, 0))), e = Math.min(0.2, 0.65 / wide), h = (z - z0) * 0.8, last = r === rows - 1
      const at = (u: number, t: number, dz: number): V3 => { const v = vlerp(pt(k, t, z), pt(k + 1, t, z), u); return [v[0], v[1], z + dz] }
      const hue = (m: number) => wave(A[k] + (m * 2 * Math.PI) / NB, (r + 0.5) / rows)
      const spans: [number, number][] = vom && r >= VR && r < VR + 2 ? [[e, 0.5 - 1.75 / wide], [0.5 + 1.75 / wide, 1 - e]] : hue(0.25) === hue(0.75) ? [[e, 1 - e]] : [[e, 0.5], [0.5, 1 - e]]
      for (const [a, b] of spans) {
        const u = A[k] + ((a + b) / 2) * (2 * Math.PI) / NB, col = wave(u, (r + 0.5) / rows) ? turq : peri, f = t0 + (t1 - t0) * 0.14, hb = last ? 0 : h
        const split = a === 0.5 || b === 0.5
        face(col, [at(a, f, 0), at(b, f, 0), at(b, f, h), at(a, f, h)], n); quad(col, at(a, f, h), at(b, f, h), at(b, t1, hb), at(a, t1, hb), [0, 0, 1])
        const al = vsub(at(1, f, 0), at(0, f, 0)), end = (x: number, s: number) => face(col, last ? [at(x, f, 0), at(x, t1, 0), at(x, f, h)] : [at(x, f, 0), at(x, t1, 0), at(x, t1, h), at(x, f, h)], vmul(al, s))
        if (!split || a !== 0.5) end(a, -1); if (!split || b !== 0.5) end(b, 1)
      }
    }
    if (vom) { // a stair mouth: concrete cheeks round a dark opening
      const w = Math.hypot(...vsub(pt(k + 1, 0.6, 0), pt(k, 0.6, 0))), h = 1.6 / w, z0 = zr(VR), c = (u: number, t: number): XY => { const v = vlerp(pt(k, t, 0), pt(k + 1, t, 0), u); return [v[0], v[1]] }, t0 = VR / rows - 0.012, t1 = (VR + 2) / rows
      box(grey, [c(0.5 - h, t0), c(0.5 + h, t0), c(0.5 + h, t1), c(0.5 - h, t1)], z0 - 0.1, z0 + 2.6, false)
      const q = (u: number, z: number): V3 => { const v = c(u, t0 - 0.004); return [v[0], v[1], z] }
      { const e = (u: number): V3 => { const v = c(u, t0 + 0.002); return [v[0], v[1], z0 + 2.2] }; face(dark, [q(0.5 - h * 0.67, z0 + 2.2), q(0.5 + h * 0.67, z0 + 2.2), e(0.5 + h * 0.67), e(0.5 - h * 0.67)], UP()); for (const d of [-1, 1]) { const w = 0.5 + d * h * 0.67, a = q(w, z0 + 0.05), b = e(w); face(dark, [a, [b[0], b[1], a[2]], b, q(w, z0 + 2.2)], vsub(q(0.5 + d, z0), q(0.5, z0))) } }
      face(dark, [q(0.5 - h * 0.67, z0 + 0.05), q(0.5 + h * 0.67, z0 + 0.05), q(0.5 + h * 0.67, z0 + 2.2), q(0.5 - h * 0.67, z0 + 2.2)], n)
    }
  }
  // the walk behind it, to the wall
  const ring = (r: number) => A.map((f): V3 => { const c = Math.cos(f), s = Math.sin(f), b = MX * c + MY * s, t = -b + Math.sqrt(b * b - (MX * MX + MY * MY - r * r)); return [MX + t * c, MY + t * s, ZB] })
  strip(grey, G.map(([x, y]): V3 => [x, y, ZB]), ring(detail ? 128.6 : 131.5), UP) // runs on behind the round wall
  // The four vehicle tunnels at the ends of the sidelines' stands.
  if (detail) for (const f of [47, 133, 227, 313].map((d) => d * D)) {
    const a = onField(f), dir: XY = [Math.cos(f), Math.sin(f)], s: XY = [-dir[1] * 3.6, dir[0] * 3.6], q = (o: number, m: number): XY => [a[0] + dir[0] * o + s[0] * m, a[1] + dir[1] * o + s[1] * m]
    box(grey, [q(-0.4, -1.12), q(-0.4, 1.12), q(13, 1.12), q(13, -1.12)], 0, 5.2, false)
    face(dark, [q(-0.55, -0.95), q(-0.55, 0.95)].flatMap(([x, y], i): V3[] => i ? [[x, y, 0.05], [x, y, 4.4]] : [[x, y, 4.4], [x, y, 0.05]]), [-dir[0], -dir[1], 0])
  }
  // Straight tiers along the two sides, their rows running into the round wall.
  const yAt = (x: number) => Math.sqrt(127.8 ** 2 - x * x)
  for (const s of [-1, 1]) {
    const p = (x: number, y: number, z: number): V3 => [x * s, y, z], In: V3 = [-s, 0, 0], long = (q: Part, x: number, z0: number, z1: number, n: V3 = In) => { const y = yAt(x); face(q, [p(x, -y, z0), p(x, y, z0), p(x, y, z1), p(x, -y, z1)], n) }
    const flat = (q: Part, x0: number, x1: number, z: number, up: number) => { const a = yAt(x0), b = yAt(x1); quad(q, p(x0, -a, z), p(x0, a, z), p(x1, b, z), p(x1, -b, z), [0, 0, up]) }
    const tier = (x0: number, x1: number, z0: number, z1: number, n: number, blocks: number, colour: (u: number, t: number) => Part, vr: number) => {
      const X = (r: number) => mix(x0, x1, r / n), Z = (r: number) => mix(z0, z1, (r / n) ** 1.08), Y0 = yAt(x0), w = (2 * Y0) / blocks
      for (let r = 0; r < n; r++) {
        const a = X(r), b = X(r + 1), z = Z(r + 1), h = (z - Z(r)) * 0.8, f = mix(a, b, 0.14), last = r === n - 1, lim = yAt(b) - 0.6
        long(grey, a, Z(r), z); flat(grey, a, b, z, 1)
        for (let k = 0; k < blocks; k++) {
          const c = -Y0 + (k + 0.5) * w, vom = k % 2 === 1 && r >= vr && r < vr + 2 && Math.abs(c) + 2.4 < yAt(X(vr + 2))
          for (const [q0, q1] of vom ? [[c - w / 2 + 0.6, c - 1.8], [c + 1.8, c + w / 2 - 0.6]] : [[c - w / 2 + 0.6, c + w / 2 - 0.6]]) {
            const y0 = Math.max(q0, -lim), y1 = Math.min(q1, lim), hb = last ? 0 : h
            if (y1 - y0 < 1) continue
            const m = colour((y0 + y1) / 2, (r + 0.5) / n)
            face(m, [p(f, y0, z), p(f, y1, z), p(f, y1, z + h), p(f, y0, z + h)], In); quad(m, p(f, y0, z + h), p(f, y1, z + h), p(b, y1, z + hb), p(b, y0, z + hb), [0, 0, 1])
            for (const [yy, d] of [[y0, -1], [y1, 1]]) face(m, last ? [p(f, yy, z), p(b, yy, z), p(f, yy, z + h)] : [p(f, yy, z), p(b, yy, z), p(b, yy, z + h), p(f, yy, z + h)], [0, d, 0])
          }
          if (vom && r === vr) {
            const xb = X(vr + 2), xa = a - 0.1; box(grey, [[xa * s, c - 1.65], [xb * s, c - 1.65], [xb * s, c + 1.65], [xa * s, c + 1.65]], Z(r) - 0.1, Z(r) + 2.7, false)
            face(dark, [p(xa - 0.08, c - 1.2, Z(r) + 2.2), p(xa - 0.08, c + 1.2, Z(r) + 2.2), p(xa + 0.05, c + 1.2, Z(r) + 2.2), p(xa + 0.05, c - 1.2, Z(r) + 2.2)], UP()); for (const d of [-1.2, 1.2]) face(dark, [p(xa - 0.08, c + d, Z(r) + 0.05), p(xa + 0.05, c + d, Z(r) + 0.05), p(xa + 0.05, c + d, Z(r) + 2.2), p(xa - 0.08, c + d, Z(r) + 2.2)], [0, d, 0])
            face(dark, [p(xa - 0.08, c - 1.2, Z(r) + 0.05), p(xa - 0.08, c + 1.2, Z(r) + 0.05), p(xa - 0.08, c + 1.2, Z(r) + 2.2), p(xa - 0.08, c - 1.2, Z(r) + 2.2)], In)
          }
        }
      }
    }
    const teal = () => turq, up = (y: number, t: number) => (t > 0.5 + 0.16 * Math.sin(y * 0.055 + 0.7) + 0.07 * Math.sin(y * 0.16) ? turq : peri)
    // concourse, ribbon board, club boxes
    long(dark, 86, ZB, 11.4); flat(grey, 81, 86, 11.4, -1); long(dark, 81, 11.4, 12.7); flat(grey, 81, 85.5, 12.7, 1); long(dark, 85.5, 12.7, 14.2); flat(grey, 84, 85.5, 14.2, -1); long(grey, 84, 14.2, detail ? 15.5 : 15.3)
    if (detail) { tier(84, 97.5, 15.3, 20, 4, 18, teal, 1); tier(93, 125.5, 23.7, 45, 9, 18, up, 1) } else {
      const slope = (m: Part, x0: number, x1: number, z0: number, z1: number) => quad(m, p(x0, -yAt(x0), z0), p(x0, yAt(x0), z0), p(x1, yAt(x1), z1), p(x1, -yAt(x1), z1), [-s, 0, 2])
      slope(turq, 84, 97.5, 15.3, 20); slope(peri, 93, 108, 23.7, 33.5); slope(turq, 108, 118.5, 33.5, 40.4); slope(turq, 118.5, 125.5, 40.4, 45)
    }
    { // the ledge behind the top row, out to the round wall
      const y = yAt(125.5), n = detail ? 6 : 3, a = Array.from({ length: n + 1 }, (_, k) => { const f = Math.asin(y / 127.8) * mix(-1, 1, k / n); return p(128.3 * Math.cos(f), 128.3 * Math.sin(f), 45) })
      for (let k = 0; k < n; k++) quad(grey, p(125.5, mix(-y, y, k / n), 45), p(125.5, mix(-y, y, (k + 1) / n), 45), a[k + 1], a[k], [0, 0, 1])
    }
    long(dark, 98, 20, 22.4); flat(grey, 97.5, 98, 20, 1); flat(grey, 93, 98, 22.4, -1); long(grey, 93, 22.4, detail ? 24 : 23.7)
    if (detail) {
      for (const [x, z] of [[84, 15.5], [93, 24]]) { const y = yAt(x) - 0.5, m = 14; rod(white, p(x + 0.1, -y, z + 0.8), p(x + 0.1, y, z + 0.8), 0.06); for (let k = 0; k <= m; k++) { const yy = mix(-y, y, k / m); rod(white, p(x + 0.1, yy, z - 0.05), p(x + 0.1, yy, z + 0.8), 0.05) } }
      for (let k = -8; k <= 8; k++) { rod(white, p(83, k * 10, ZB - 0.05), p(83, k * 10, 11.45), 0.45, 6, false); if (k % 2) face(white, [p(85.42, k * 10 - 3, 12.75), p(85.42, k * 10 + 3, 12.75), p(85.42, k * 10 + 3, 13.9), p(85.42, k * 10 - 3, 13.9)], In) }
    }
  }
  // The small tier over the north end (the south end has none).
  {
    const y0 = 108.5, y1 = 122, X = 52, q = (x: number, y: number, z: number): V3 => [x, y, z], S: V3 = [0, -1, 0]
    box(dark, [[-X, y0], [X, y0], [X, y0 + 0.5], [-X, y0 + 0.5]], 11.3, 12.6); face(grey, [q(-X, y0 + 0.5, 11.3), q(X, y0 + 0.5, 11.3), q(X, 127.7, 11.3), q(-X, 127.7, 11.3)], [0, 0, -1])
    const n = detail ? 4 : 1, Y = (r: number) => mix(y0 + 0.5, y1, r / n), Z = (r: number) => mix(12.6, 17.4, r / n)
    for (let r = 0; r < n; r++) {
      if (!detail) { quad(turq, q(-X, Y(r), Z(r)), q(X, Y(r), Z(r)), q(X, Y(r + 1), Z(r + 1)), q(-X, Y(r + 1), Z(r + 1)), [0, -1, 2]); continue }
      const z = Z(r + 1), a = Y(r), b = Y(r + 1), f = mix(a, b, 0.14), h = (z - Z(r)) * 0.8, last = r === n - 1
      face(grey, [q(-X, a, Z(r)), q(X, a, Z(r)), q(X, a, z), q(-X, a, z)], S); face(grey, [q(-X, a, z), q(X, a, z), q(X, b, z), q(-X, b, z)], [0, 0, 1])
      for (let k = 0; k < 6; k++) {
        const x0 = -X + (k * 2 * X) / 6 + 0.7, x1 = -X + ((k + 1) * 2 * X) / 6 - 0.7
        face(turq, [q(x0, f, z), q(x1, f, z), q(x1, f, z + h), q(x0, f, z + h)], S); face(turq, [q(x0, f, z + h), q(x1, f, z + h), q(x1, b, last ? z : z + h), q(x0, b, last ? z : z + h)], [0, 0, 1])
        for (const [x, d] of [[x0, -1], [x1, 1]]) face(turq, last ? [q(x, f, z), q(x, b, z), q(x, f, z + h)] : [q(x, f, z), q(x, b, z), q(x, b, z + h), q(x, f, z + h)], [d, 0, 0])
      }
    }
    face(grey, [q(-X, y1, 17.4), q(X, y1, 17.4), q(X, 127.7, 17.4), q(-X, 127.7, 17.4)], [0, 0, 1])
    for (const s of [-1, 1]) face(grey, [q(X * s, y0 + 0.5, 11.3), q(X * s, 127.7, 11.3), q(X * s, 127.7, 18.4), q(X * s, y1, 18.4), q(X * s, y0 + 0.5, 14.1)], [s, 0, 0]), face(grey, [q((X - 0.25) * s, y0 + 0.5, 12.6), q((X - 0.25) * s, 127.7, 12.6), q((X - 0.25) * s, 127.7, 18.4), q((X - 0.25) * s, y1, 18.4), q((X - 0.25) * s, y0 + 0.5, 14.1)], [-s, 0, 0])
    for (const s of [-1, 1]) { quad(grey, q(X * s, y0 + 0.5, 14.1), q((X - 0.25) * s, y0 + 0.5, 14.1), q((X - 0.25) * s, y1, 18.4), q(X * s, y1, 18.4), [0, -1, 2]); quad(grey, q(X * s, y1, 18.4), q((X - 0.25) * s, y1, 18.4), q((X - 0.25) * s, 127.7, 18.4), q(X * s, 127.7, 18.4), [0, 0, 1]); face(grey, [q(X * s, y0 + 0.5, 12.5), q((X - 0.25) * s, y0 + 0.5, 12.5), q((X - 0.25) * s, y0 + 0.5, 14.1), q(X * s, y0 + 0.5, 14.1)], S) }
    if (detail) for (let k = -4; k <= 4; k++) rod(grey, [k * 11, 110.5, ZB - 0.05], [k * 11, 110.5, 11.35], 0.4, 6, false)
  }
  // The long screen across the south end (2023 to 2026 photos), and the one at the north-east corner (apr23, gfc25).
  const S0 = -109
  box(grey, [[-57, S0 - 1.6], [55, S0 - 1.6], [55, S0], [-57, S0]], 9.9, 19.4); box(dark, [[-56.4, S0 - 0.2], [54.4, S0 - 0.2], [54.4, S0 + 0.35], [-56.4, S0 + 0.35]], 10.2, 19.1)
  if (detail) for (const x of [-41, 39]) letters(white, (u, v, w) => [x - u, S0 + 0.35 + w, v], 'ACCOR STADIUM', 0, 18.55, 0.75, 0.14, 0.1, 0.25) // gf23, gf25
  for (let k = 0; k < (detail ? 9 : 2); k++) { const x = mix(-54, 52, k / (detail ? 8 : 1)); rod(grey, [x, S0 - 1.2, ZB - 1.5], [x, S0 - 1.2, 10], 0.5, 4, false); rod(grey, [x, S0 - 1.4, 14], [x, -Math.sqrt(127.4 ** 2 - x * x), 14], 0.25, 4) }
  {
    const s = 1, c: XY = [s * 66, 96.5], n = nrm3([-c[0], -c[1], 0]), t: XY = [-n[1], n[0]], q = (u: number, o: number): XY => [c[0] + t[0] * u + n[0] * o, c[1] + t[1] * u + n[1] * o]
    box(grey, [q(-10.4, -1.2), q(10.4, -1.2), q(10.4, 0), q(-10.4, 0)], 12.4, 25); box(dark, [q(-10, -0.2), q(10, -0.2), q(10, 0.35), q(-10, 0.35)], 12.9, 24.8)
    for (const u of [-7, 7]) { const v = q(u, -0.7); rod(grey, [...v, ZB - 0.1], [...v, 12.5], 0.45, 4, false) }
    if (detail) { const pl: Plane = (u, v, w) => { const e = q(u, 0.35 + w); return [e[0], e[1], v] }; letters(white, pl, 'ACCOR', -2.2, 23.65, 1.4, 0.15, 0.1, 0.3); letters(white, pl, 'STADIUM', 6.2, 23.4, 0.75, 0.15, 0.1, 0.25); const f = (u: number, z: number): V3 => { const e = q(u, 0.45); return [e[0], e[1], z] }; face(grey, [f(-9.8, 22.4), f(9.8, 22.4), f(9.8, 22.6), f(-9.8, 22.6)], n) }
  }
}

// ---------------------------------------------------------------------------
// Signs.

const bow = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] => Array.from({ length: n + 1 }, (_, k) => { const a = (a0 + ((a1 - a0) * k) / n) * D; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
/** Sans capitals as centre lines, 1 high: width and strokes. */
const CAPS: Record<string, [number, Pt[][]]> = {
  A: [0.86, [[[0, 0], [0.43, 1], [0.86, 0]], [[0.17, 0.3], [0.69, 0.3]]]],
  C: [0.84, [bow(0.48, 0.5, 0.48, 0.5, 48, 312, 10)]],
  D: [0.76, [[[0, 0], [0, 1], [0.28, 1], ...bow(0.28, 0.5, 0.48, 0.5, 70, -70, 6), [0.28, 0], [0, 0]]]],
  E: [0.54, [[[0.54, 1], [0, 1], [0, 0], [0.54, 0]], [[0, 0.51], [0.48, 0.51]]]],
  F: [0.52, [[[0.52, 1], [0, 1], [0, 0]], [[0, 0.5], [0.46, 0.5]]]],
  H: [0.72, [[[0, 0], [0, 1]], [[0.72, 0], [0.72, 1]], [[0, 0.51], [0.72, 0.51]]]],
  I: [0.02, [[[0.01, 0], [0.01, 1]]]],
  M: [0.88, [[[0, 0], [0, 1], [0.44, 0.3], [0.88, 1], [0.88, 0]]]],
  N: [0.74, [[[0, 0], [0, 1], [0.74, 0], [0.74, 1]]]],
  O: [1, [bow(0.5, 0.5, 0.5, 0.5, 0, 360, 14)]],
  R: [0.62, [[[0, 0], [0, 1], [0.34, 1], ...bow(0.34, 0.73, 0.27, 0.27, 60, -90, 4), [0, 0.46]], [[0.32, 0.46], [0.64, 0]]]],
  S: [0.58, [[...bow(0.29, 0.75, 0.27, 0.25, 35, 270, 5), ...bow(0.29, 0.25, 0.29, 0.25, 80, -145, 5)]]],
  T: [0.66, [[[0, 1], [0.66, 1]], [[0.33, 1], [0.33, 0]]]],
  U: [0.7, [[[0, 1], [0, 0.35], ...bow(0.35, 0.35, 0.35, 0.35, 180, 360, 6), [0.7, 1]]]],
  Y: [0.76, [[[0, 1], [0.38, 0.47], [0.76, 1]], [[0.38, 0.47], [0.38, 0]]]],
  ' ': [0.24, []],
}
type Plane = (u: number, v: number, w: number) => V3
/** A centred line of capitals, `h` high; only the faces are kept (their thin edges are never seen). */
function letters(p: Part, plane: Plane, text: string, u0: number, v0: number, h: number, weight: number, w: number, space = 0.2) {
  const gap = space + weight, W = [...text].reduce((a, c) => a + CAPS[c][0] + gap, -gap), tmp = new Part(), f = vsub(plane(0, 0, 1), plane(0, 0, 0))
  let u = u0 - (W * h) / 2
  for (const c of text) {
    const [gw, paths] = CAPS[c]
    if (paths.length) strokes(tmp, paths.map((q) => q.map(([x, y]): Pt => [u + x * h, v0 + (y - 0.5) * h])), { width: weight * h, depth: 0.1, place: (a, b, d) => plane(a, b, w + d) })
    u += (gw + gap) * h
  }
  keepFaces(p, tmp, f)
}
function keepFaces(p: Part, tmp: Part, f: V3) {
  for (let i = 0; i < tmp.pos.length; i += 9) {
    if (tmp.nrm[i] * f[0] - tmp.nrm[i + 2] * f[1] < 0.9) continue
    const v = [0, 3, 6].map((o): V3 => [tmp.pos[i + o], -tmp.pos[i + o + 2], tmp.pos[i + o + 1]])
    p.tri(v[0], v[1], v[2])
  }
}
function signs(P: Parts, detail: boolean) {
  const { white, dark, grey } = P
  // The name over the east entrance: a dark net 41 x 10 m, white letters and mark (in23, May 2023; ac1, ac2).
  const X = 142.6, z0 = PLAZA + 29, z1 = PLAZA + 39.2, pl: Plane = (u, v, w) => [X + w, u, v]
  box(dark, [[X - 0.3, -20.5], [X, -20.5], [X, 20.5], [X - 0.3, 20.5]], z0, z1)
  for (const y of [-19, -9.5, 0, 9.5, 19]) { rod(grey, [139.2, y, PLAZA + 28.3], [X - 0.2, y, z0 + 1], 0.25, 4); if (detail) rod(grey, [135.4, y, z1 - 1], [X - 0.2, y, z1 - 0.6], 0.2, 4) }
  if (!detail) { face(white, [pl(-7, z0 + 5, 0.12), pl(18.4, z0 + 5, 0.12), pl(18.4, z0 + 8.6, 0.12), pl(-7, z0 + 8.6, 0.12)], [1, 0, 0]); face(white, [pl(4, z0 + 1.6, 0.12), pl(18.4, z0 + 1.6, 0.12), pl(18.4, z0 + 3.4, 0.12), pl(4, z0 + 3.4, 0.12)], [1, 0, 0]); return }
  letters(white, pl, 'ACCOR', 3.4, z0 + 6.6, 4.5, 0.18, 0.02, 0.38)
  letters(white, pl, 'STADIUM', 9.6, z0 + 2.6, 2.1, 0.18, 0.02, 0.4)
  // The mark: a bird-like A of two sweeping strokes, traced from in23.
  const m = (l: XY[]) => { const q = l.map(([a, b]) => pl(-19.1 + a * 5.6, z0 + 1 + b * 6.8, 0.12)); for (let k = 1; k + 1 < q.length; k++) face(white, [q[0], q[k], q[k + 1]], [1, 0, 0]) }
  m([[0.5, 1], [0.4, 0.76], [0.74, 0.04], [1, 0.03]]); m([[0.4, 0.76], [0.52, 0.5], [0.74, 0.04]]) // the slanting stroke
  m([[0.4, 0.33], [0.56, 0.46], [0.73, 0.47], [0.6, 0.42]]); m([[0.27, 0.58], [0.38, 0.42], [0.4, 0.33], [0.12, 0.18], [0.15, 0.36]]); m([[0.12, 0.18], [0.4, 0.33], [0.2, 0.05], [0, 0]]) // the bird
  // East stand, on the front of the upper tier (gf25, October 2025), placed by a solve on the goal posts, within 6 m.
  letters(white, (u, v, w) => [92.9 - w, -8 - u, v], 'CATHY FREEMAN STAND', 0, 23.35, 0.7, 0.16, 0.02, 0.22)
}

type Slot = { part: Part; material: MaterialSpec }
function build(detail: boolean): Slot[] {
  const P: Parts = { roof: new Part(), white: new Part(), grey: new Part(), dark: new Part(), turq: new Part(), peri: new Part(), lamp: new Part() }
  roof(P, detail); outside(P, detail); stands(P, detail); signs(P, detail)
  const flood = (_p: V3, n: V3) => (n[2] > 0.9 ? 0.25 : 0.85) // the trusses are lit warm white (p09, p12)
  const sheetLit = (_p: V3, n: V3) => (n[2] < -0.2 ? 0.7 : 0.3) // the roof glows from the floodlights below
  return ([
    { part: P.roof, material: { ...finish('accor-roof', 0xe6dfc6), floodlight: sheetLit } },
    { part: P.white, material: { ...finish('accor-truss', 0xf2f1ec), floodlight: flood } },
    { part: P.grey, material: finish('accor-cladding', 0xaeb0ae) },
    { part: P.dark, material: finish('accor-dark', 0x474b50) },
    { part: P.turq, material: finish('accor-seats', 0x4fb3bf) },
    { part: P.peri, material: finish('accor-seats-blue', 0x93a5cc) },
    { part: P.lamp, material: FLOODLIGHT },
  ] as Slot[]).filter((s) => s.part.triangles)
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail), n = parts.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb('Accor Stadium', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [-33.8471191, 151.0633843], bearing: BEARING })
  console.log(`${detail ? 'detail' : 'low'}: ${n} triangles, ${glb.length} bytes; ${parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
  if (!process.env.LOOSE && (n >= (detail ? 40_001 : 6500) || glb.length > (detail ? 1_500_000 : 250_000))) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/sydney-accor-stadium${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
