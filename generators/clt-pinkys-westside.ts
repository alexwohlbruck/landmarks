/**
 * Pinky's Westside Grill, 1600 W. Morehead St, Wesley Heights (Gold
 * District), Charlotte — procedural, CC0-1.0.
 * bun generators/clt-pinkys-westside.ts   (writes the low and the detail GLB)
 *
 * A one-storey former service station turned burger joint. What makes it
 * itself: the turquoise band over dark grey walls, the metal canopy wrapping
 * the cut corner by the door, the red neon PINKY'S over the parking lot, the
 * Volkswagen Beetle painted as an American flag parked on the roof above it,
 * and the pink and turquoise patio on slanted posts to the north.
 *
 * Lettering is the exception to "no lettering" in STYLE.md that the owner
 * asked for in the sign rework of 2026-12: the grill's own neon is lettered.
 *
 * Rework (2026-12, signs). The model of 2026-10 rested on a 2012 photo; the
 * photo of April 2024 shows the building as it is now.
 * - The neon name sign is drawn for the first time: PINKY'S in red tube
 *   outlines on a black contour panel, a star for its apostrophe, over WESTSIDE
 *   GRILL in white (detail model only: 0.13 m letters). The letterforms are
 *   traced from the same logo, flat on, on the roadside sign (photo 2); size
 *   and place are from photo 3: 2.07 m wide, 0.74 m tall, over the middle bay.
 * - Colours: turquoise over grey (was all grey), after photo 1; the car's red
 *   stripes have faded to pink and its hood to sky blue.
 * - The Beetle faces south (was north) with its hood, windscreen pillars and
 *   scuttle in blue and stars, the rest in wavy stripes. It is smaller in
 *   triangles than before.
 * - The block runs to y = 4.2 (was 2.4), as OSM, the lidar and the orthophoto
 *   agree, and its south-east corner is cut, with the canopy round it.
 * - The patio is a low gable (ridge 4.8 m, was a single pitch from 5.0 down to
 *   2.9 m) with a flat-looking extension to the east, which the orthophotos
 *   show since 2016-19 and OSM's outline does not include.
 * - The parapet stands 0.2 m over the roof (lidar; was 0.5).
 *
 * Evidence:
 *  - OSM: way/324418138, one outline covering the block and the gabled patio.
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016, 0.5 m, above the lot by the
 *    front: roof 4.5 m, parapet 4.7, the car's top 6.2, rooftop units 5.7, the
 *    patio's ridge 4.8, its west eave 4.0, falling to 3.4 at its east side,
 *    the canopy 3.5 round the south-east corner.
 *  - NC OneMap orthophotos, 2016-19 and latest: the plan of the canopy, the
 *    cut corner, the patio's ridge and extension, white roofs. They sit 1.0 m
 *    west and 1.4 m north of OSM and the lidar; read with that taken off.
 *  - Photos:
 *    1 City Dweller 2, "Pinky's Mid-April 2024", CC BY-SA 4.0 (front and
 *      corner from the south-east)
 *      https://commons.wikimedia.org/wiki/File:Pinky%27s_Mid-April_2024.jpg
 *    2 City Dweller 2, "Pinky's sign along West Morehead Mid-April 2024",
 *      CC BY-SA 4.0 (the logo)
 *      https://commons.wikimedia.org/wiki/File:Pinky%27s_sign_along_West_Morehead_Mid-April_2024.jpg
 *    3 Mike Kalasnik, "Pinkys Westside Grill Charlotte, NC", 2012, CC BY-SA
 *      2.0 (the front square on: bays, sign and car measured on it at 140 px/m,
 *      from the car's 4.07 m)
 *      https://www.flickr.com/photos/10542402@N06/8081989530/
 *    4 aftcpics471, Mapillary 2449118402203368, March 2026, CC BY-SA 4.0 (from
 *      Morehead Street at a distance: the turquoise block, the patio's closed
 *      west wall)
 *      https://www.mapillary.com/app/?pKey=2449118402203368
 *  - Look-only: rightatthelight.com, 2026 (the roadside sign still stands).
 *
 * The camera of photo 1 was fitted to 15 points of the block and patio (mean
 * miss 11 px of 3840): it gave the canopy's 0.85 m overhang, the door, the
 * car's place 1.6 m behind the parapet, and the taller plant at the south end.
 *
 * Left out: the roadside sign with the masked wrestler. It stands on its own
 * about 12 m south of the building, on ground a metre lower, at a spot no open
 * source fixes, and needs colours the six materials have no room for. Also the
 * flag, benches, lamps over the sign, and window decals.
 * Doubts: no photo shows the north and west sides close up; the patio's half
 * wall there is kept from the earlier model, and the low white-roofed sheds on
 * the west side, outside the OSM outline, are not drawn. No open night photo:
 * the tubes glow in their own red; WESTSIDE GRILL, white tubes in reality, has
 * no lit material of its own and stays dark.
 *
 * Model frame: bearing 10 (+y runs along the block, 10° east of north), origin
 * at the centroid of the OSM outline; heights below are above the parking lot,
 * which lies G above the lowest ground, y = 0.
 */
import { strokes, Pen, type Pt } from './lettering'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, facing, flat, oval, rect, shape, type Face } from './venue-kit'

const G = 0.25
const TOP = 4.7, ROOF = 4.5, BAND = 3.2
const XW = -5.24, XE = 4.04, YS = -12.9, YN = 4.22, CUT = 1.14
/** The block, anticlockwise from its south-west corner. */
const BLOCK: Pt[] = [[XW, YS], [XE - CUT, YS], [XE, YS + CUT], [XE, YN], [XW, YN]]

// The logo, traced on photo 2 (px of a 1100 px crop); 737 px span 2.07 m.
const LOGO: Record<string, Pt[]> = {
  P: [[175, 1208], [250, 1205], [282, 1222], [294, 1262], [280, 1302], [228, 1328], [236, 1386], [194, 1390]],
  i: [[320, 1243], [362, 1245], [358, 1435], [320, 1435]],
  N: [[385, 1243], [428, 1245], [480, 1345], [487, 1250], [522, 1252], [512, 1430], [465, 1430], [416, 1325], [414, 1425], [377, 1425]],
  K: [[530, 1228], [571, 1225], [582, 1290], [614, 1216], [656, 1210], [616, 1300], [664, 1385], [620, 1392], [586, 1330], [592, 1395], [551, 1400]],
  y: [[664, 1275], [705, 1275], [725, 1342], [750, 1270], [791, 1262], [735, 1445], [690, 1448], [705, 1385]],
  S: [[910, 1300], [870, 1300], [848, 1290], [842, 1310], [880, 1338], [900, 1385], [884, 1430], [840, 1446], [778, 1420], [786, 1382], [830, 1402], [852, 1396], [848, 1370], [806, 1338], [798, 1290], [826, 1252], [872, 1246], [906, 1264]],
}
const star = (u: number, v: number, r: number): Pt[] =>
  Array.from({ length: 10 }, (_, i) => { const a = Math.PI * (0.5 + i / 5), k = i % 2 ? r * 0.42 : r; return [u + k * Math.cos(a), v + k * Math.sin(a)] })
/** The black panel that follows the letters. */
const PANEL: Pt[] = [
  [158, 1190], [262, 1188], [318, 1178], [366, 1180], [384, 1222], [440, 1226], [474, 1276], [476, 1234], [512, 1232], [514, 1210], [588, 1206], [672, 1192],
  [668, 1252], [738, 1252], [764, 1180], [826, 1180], [842, 1228], [906, 1230], [932, 1300], [920, 1430], [860, 1466], [676, 1468], [664, 1410], [540, 1420],
  [530, 1450], [308, 1456], [302, 1396], [178, 1410],
]
const logo = ([x, y]: Pt): Pt => [(x - 543) / 356, (1320 - y) / 356]

/** WESTSIDE GRILL in plain capitals, cap height 1. */
const CAPS: Record<string, [number, Pt[][]]> = {
  W: [1, [[[0, 1], [0.25, 0], [0.5, 0.8], [0.75, 0], [1, 1]]]],
  E: [0.55, [[[0.55, 1], [0, 1], [0, 0], [0.55, 0]], [[0, 0.5], [0.45, 0.5]]]],
  S: [0.6, [[[0.6, 0.85], [0.4, 1], [0.15, 1], [0, 0.75], [0.55, 0.35], [0.45, 0.02], [0.15, 0], [0, 0.15]]]],
  T: [0.6, [[[0, 1], [0.6, 1]], [[0.3, 1], [0.3, 0]]]],
  I: [0.08, [[[0.04, 1], [0.04, 0]]]],
  D: [0.65, [[[0, 0], [0, 1], [0.4, 1], [0.65, 0.7], [0.65, 0.3], [0.4, 0], [0, 0]]]],
  G: [0.7, [[[0.7, 0.85], [0.4, 1], [0.1, 0.85], [0, 0.5], [0.1, 0.15], [0.4, 0], [0.7, 0.15], [0.7, 0.48], [0.4, 0.48]]]],
  R: [0.6, [[[0, 0], [0, 1], [0.45, 1], [0.58, 0.75], [0.45, 0.48], [0, 0.48]], [[0.3, 0.48], [0.6, 0]]]],
  L: [0.5, [[[0, 1], [0, 0], [0.5, 0]]]],
}

async function build(detail: boolean) {
  const teal = new Part(), grey = new Part(), win = new Part(), white = new Part(), pink = new Part(), neon = new Part()

  /** A wall over a ground line from a to b (outside on its right), z0 to z1. */
  const wall = (p: Part, a: Pt, b: Pt, z0: number | [number, number], z1: number | [number, number]) => {
    const [p0, p1] = [z0, z1].map((z) => (typeof z === 'number' ? [z, z] : z))
    flat(p, [a[0], a[1], p0[0]], [b[0], b[1], p0[1]], [b[0], b[1], p1[1]], [a[0], a[1], p1[0]], [b[1] - a[1], a[0] - b[0], 0])
  }
  /** A flat or sloping face over a convex ring. */
  const lid = (p: Part, ring: Pt[], z: (q: Pt) => number, up = 1) => {
    const at = (q: Pt): V3 => [q[0], q[1], z(q)]
    for (let i = 1; i < ring.length - 1; i++) facing(p, at(ring[0]), at(ring[i]), at(ring[i + 1]), [0, 0, up])
  }

  // -------------------------------------------------------------------------
  // The block: grey below, turquoise above, a dark metal coping round the roof.
  const inner: Pt[] = [[XW + 0.25, YS + 0.25], [XE - CUT - 0.1, YS + 0.25], [XE - 0.25, YS + CUT + 0.1], [XE - 0.25, YN - 0.25], [XW + 0.25, YN - 0.25]]
  BLOCK.forEach((a, i) => {
    const j = (i + 1) % BLOCK.length, b = BLOCK[j], c = inner[i], d = inner[j]
    wall(grey, a, b, -G, BAND)
    wall(teal, a, b, BAND, TOP - 0.2)
    wall(grey, a, b, TOP - 0.2, TOP)
    flat(grey, [...a, TOP], [...b, TOP], [...d, TOP], [...c, TOP], [0, 0, 1])
    wall(grey, d, c, ROOF, TOP)
  })
  lid(white, inner, () => ROOF)
  // Rooftop plant.
  box(grey, -2.5, -1.5, -3.5, 3.5, ROOF, 5.7)
  box(grey, -0.5, 0.6, -10.4, -5.8, ROOF, 5.7)
  box(grey, -2, 0.6, -11.8, -10.4, ROOF, 6.1)

  // -------------------------------------------------------------------------
  // Glazing in pale metal frames: panes side by side over lower lights.
  const east: Face = (u, v, w) => [XE + w, u, v]
  const south: Face = (u, v, w) => [u, YS - w, v]
  const cut: Face = (u, v, w) => [XE - CUT + (u + w) / Math.SQRT2, YS + (u - w) / Math.SQRT2, v]
  const glaze = (f: Face, u0: number, u1: number, z0: number, z1: number, cols: number, rail?: number) => {
    shape(white, f, rect(u0, u1, z0, z1), 0.03)
    const t = detail ? 0.07 : 0.1
    if (!detail) return shape(win, f, rect(u0 + t, u1 - t, z0 + t, z1 - t), 0.05)
    const w = (u1 - u0 - t) / cols, rows = rail ? [[z0, rail], [rail - t, z1]] : [[z0, z1]]
    for (let c = 0; c < cols; c++) for (const [a, b] of rows) shape(win, f, rect(u0 + c * w + t, u0 + (c + 1) * w, a + t, b - t), 0.05)
  }
  for (const [a, b] of [[-0.05, 3.1], [-3.75, -0.75], [-6.95, -4.4]]) glaze(east, a, b, 0.12, 3.1, 3, 1.2)
  glaze(east, -8.82, -7.85, 0.05, 2.75, 1, 2.35)
  glaze(east, -11.7, -8.82, 0.3, 2.75, 2, 1.2)
  glaze(cut, 0.06, 1.55, 0.3, 2.75, 1, 1.2)
  glaze(south, 1.75, 2.85, 0.3, 2.75, 1, 1.2)
  if (detail) glaze(south, 0.75, 1.15, 1.35, 2.7, 1)

  // The canopy round the cut corner.
  {
    const d = 0.85, k = d * Math.tan(Math.PI / 8)
    const o: Pt[] = [[0.3, YS - d], [XE - CUT + k, YS - d], [XE + d, YS + CUT - k], [XE + d, -7.1]]
    const i: Pt[] = [[0.3, YS], [XE - CUT, YS], [XE, YS + CUT], [XE, -7.1]]
    const rim: Pt[] = [i[0], ...o, i[3]]
    for (let n = 0; n < rim.length - 1; n++) wall(white, rim[n], rim[n + 1], 3.13, 3.42)
    for (let n = 0; n < 3; n++) {
      const q = [i[n], o[n], o[n + 1], i[n + 1]]
      lid(white, q, () => 3.42)
      lid(grey, q, () => 3.13, -1)
    }
  }

  // -------------------------------------------------------------------------
  // The neon sign over the middle bay.
  {
    const f: Face = (u, v, w) => east(-2.25 + u, 3.98 + v, w)
    shape(grey, f, (detail ? PANEL : [[158, 1190], [366, 1178], [440, 1226], [672, 1192], [826, 1180], [932, 1300], [920, 1430], [860, 1466], [676, 1468], [308, 1456], [178, 1410]] as Pt[]).map(logo), 0.25, 0)
    const dot = oval(340, 1210, 22, 22, detail ? 8 : 4), tick = star(795, 1222, detail ? 28 : 34)
    if (detail) {
      // Tubes: each letter's outline, drawn in from its edge.
      for (const q of [...Object.values(LOGO), dot, tick]) {
        const r = q.map(logo)
        strokes(neon, [[...r, r[0]]], { width: 0.04, depth: 0.29, place: f, flat: true })
      }
      strokes(neon, [[logo([226, 1242]), logo([246, 1242]), logo([256, 1262]), logo([246, 1284]), logo([228, 1290]), logo([226, 1242])]], { width: 0.034, depth: 0.29, place: f, flat: true })
    } else {
      for (const q of [...Object.values(LOGO), dot]) shape(neon, f, q.map(logo), 0.28)
      shape(neon, f, star(795, 1222, 34).filter((_, i) => i % 2 === 0).map(logo), 0.28)
      shape(grey, f, ([[224, 1240], [252, 1250], [250, 1280], [228, 1290]] as Pt[]).map(logo), 0.3)
    }
    shape(grey, f, rect(-0.92, 0.92, -0.72, -0.48), 0.2, 0)
    if (detail) {
      const pen = new Pen(), text = 'WESTSIDE GRILL'
      let u = 0
      for (const c of text) {
        if (c === ' ') { u += 0.55; continue }
        const [w, paths] = CAPS[c]
        for (const p of paths) pen.paths.push(p.map(([a, b]) => [a + u, b] as Pt))
        u += w + 0.28
      }
      const k = 1.68 / (u - 0.28)
      strokes(white, pen.paths, { width: 0.17, depth: 0.22, place: (a, b, w) => f(-0.84 + a * k, -0.665 + b * 0.13, w), flat: true })
    }
  }

  // -------------------------------------------------------------------------
  // The Beetle, front to the south, on dark runners behind the parapet. Each
  // station: [t from the nose, half-width, shoulder, top, half-width at top].
  {
    const L = 4.07, Y0 = -4.4, CX = 1.65, Z = TOP - 0.02
    const all: [number, number, number, number, number][] = [
      [0, 0.42, 0.45, 0.52, 0.28], [0.07, 0.58, 0.6, 0.74, 0.36], [0.17, 0.66, 0.74, 0.9, 0.42], [0.3, 0.72, 0.84, 0.98, 0.5], [0.4, 0.74, 0.86, 1.38, 0.52],
      [0.53, 0.74, 0.87, 1.5, 0.54], [0.66, 0.74, 0.86, 1.43, 0.52], [0.8, 0.71, 0.82, 1.16, 0.45], [0.92, 0.62, 0.68, 0.82, 0.36], [1, 0.46, 0.45, 0.52, 0.28],
    ]
    const st = detail ? all : all.filter((_, i) => ![1, 6].includes(i))
    const at = (t: number) => {
      const i = Math.max(1, st.findIndex((s) => s[0] >= t)), [a, b] = [st[i - 1], st[i]], k = (t - a[0]) / (b[0] - a[0])
      return a.map((v, n) => v + (b[n] - v) * k)
    }
    /** The section at t: sill, shoulder and top on the east side, then back down. */
    const ring = (t: number): V3[] => {
      const [, w, s, z, h] = at(t), y = Y0 + t * L
      return [[CX + w, y, Z + 0.26], [CX + w, y, Z + s], [CX + h, y, Z + z], [CX - h, y, Z + z], [CX - w, y, Z + s], [CX - w, y, Z + 0.26]]
    }
    for (let i = 0; i < st.length - 1; i++) {
      const a = ring(st[i][0]), b = ring(st[i + 1][0]), blue = st[i + 1][0] <= 0.3
      const n: V3[] = [[1, 0, 0], [1, 0, 0.5], [0, 0, 1], [-1, 0, 0.5], [-1, 0, 0]]
      for (let k = 0; k < 5; k++) flat(blue ? teal : white, a[k], b[k], b[k + 1], a[k + 1], n[k])
    }
    for (const [t, ny] of [[0, -1], [1, 1]]) { const r = ring(t); for (let k = 1; k < 5; k++) facing(t ? white : teal, r[0], r[k], r[k + 1], [0, ny, 0]) }
    // On each flank: v 0 to 1 from sill to shoulder, 1 to 2 up to the top.
    for (const s of [1, -1]) {
      const side: Face = (t, v, w) => {
        const [, hw, sh, z, h] = at(t), x = v <= 1 ? hw : hw + (h - hw) * (v - 1), up = v <= 1 ? 0.26 + (sh - 0.26) * v : sh + (z - sh) * (v - 1)
        return [CX + s * (x + w), Y0 + t * L, Z + up + (v > 1 ? w * 0.4 : 0)]
      }
      const strip = (p: Part, low: Pt[], high: Pt[], w: number) => {
        for (let i = 0; i < low.length - 1; i++) flat(p, side(...low[i], w), side(...low[i + 1], w), side(...high[i + 1], w), side(...high[i], w), [s, 0, 0.2])
      }
      // Side windows, then the two wavy stripes along the doors.
      strip(grey, [[0.36, 1.12], [0.4, 1.1], [0.53, 1.1]], [[0.37, 1.2], [0.42, 1.85], [0.53, 1.85]], 0.015)
      strip(grey, [[0.56, 1.1], [0.66, 1.1], [0.77, 1.15]], [[0.56, 1.85], [0.66, 1.8], [0.75, 1.45]], 0.015)
      strip(pink, [[0.31, 0.25], [0.42, 0.15], [0.5, 0]], [[0.31, 0.62], [0.42, 0.52], [0.54, 0.08]], 0.015)
      strip(pink, [[0.4, 0.88], [0.5, 0.5], [0.6, 0.42], [0.68, 0.1]], [[0.46, 1], [0.54, 0.86], [0.62, 0.8], [0.72, 0.5]], 0.015)
      // Mudguards over dark wheels with pale hubs.
      const plan: Face = (u, v, w) => [CX + s * w, Y0 + u, Z + v]
      for (const [t, colour] of [[0.19, white], [0.8, pink]] as [number, Part][]) {
        const c = t * L, n = detail ? 7 : 4
        const arch = (r: number): Pt[] => Array.from({ length: n }, (_, i) => { const a = Math.PI * i / (n - 1); return [c + r * Math.cos(a), 0.3 + r * Math.sin(a)] })
        shape(colour, plan, arch(0.47), 0.8, 0.55)
        shape(grey, plan, oval(c, 0.32, 0.32, 0.32, detail ? 10 : 6), 0.82)
        if (detail) shape(white, plan, oval(c, 0.32, 0.15, 0.15, 6), 0.83)
      }
    }
    // Windscreen and rear window.
    for (const [t0, t1] of [[0.315, 0.385], [0.72, 0.79]]) {
      const c = (t: number, s: number): V3 => { const [, , , z, h] = at(t); return [CX + s * (h - 0.06), Y0 + t * L, Z + z + 0.02] }
      flat(grey, c(t0, -1), c(t0, 1), c(t1, 1), c(t1, -1), [0, 0, 1])
    }
    // Two stars on the hood, and the stripe over the roof.
    if (detail) for (const [t, x] of [[0.2, 0.18], [0.12, -0.12], [0.25, -0.25]]) {
      const top: Face = (u, v, w) => [CX + x + u, Y0 + t * L + v, Z + at(t + v / L)[3] + 0.02 + w]
      shape(white, top, star(0, 0, 0.13), 0)
    }
    for (const x of [-0.26, 0.26]) for (const [a, b] of [[0.42, 0.53], [0.53, 0.66], [0.66, 0.7]]) {
      const c = (t: number, d: number): V3 => [CX + x + d, Y0 + t * L, Z + at(t)[3] + 0.02]
      flat(pink, c(a, -0.08), c(a, 0.08), c(b, 0.08), c(b, -0.08), [0, 0, 1])
    }
    for (const t of [0.19, 0.8]) box(grey, CX - 0.8, CX + 0.8, Y0 + t * L - 0.15, Y0 + t * L + 0.15, ROOF, Z)
  }

  // -------------------------------------------------------------------------
  // The patio: a gable over OSM's outline and the extension to its east.
  {
    const A: Pt = [XW, YN], B: Pt = [-0.15, 14.42], C: Pt = [7.07, 11.56], D: Pt = [XE, YN], S: Pt = [9.6, 2.2], F: Pt = [12.6, 8.8]
    const R0: Pt = [-0.5, YN], R1: Pt = [3.3, 13.05]
    const zW = 4.0, zR = 4.8, zJ = 4.15, zE = 3.4, T = 0.2
    const roof = (ring: [Pt, number][]) => {
      const z = (q: Pt) => ring.find((r) => r[0] === q)![1], pts = ring.map((r) => r[0])
      lid(white, pts, z)
      lid(white, pts, (q) => z(q) - T, -1)
    }
    roof([[A, zW], [R0, zR], [R1, zR], [B, zW]])
    roof([[R0, zR], [D, zJ], [C, zJ], [R1, zR]])
    roof([[D, zJ], [S, zE], [F, zE], [C, zJ]])
    // Turquoise edges all round, a pink beam under the extension's.
    const edges: [Pt, number, Pt, number][] = [[D, zJ, S, zE], [S, zE, F, zE], [F, zE, C, zJ], [C, zJ, R1, zR], [R1, zR, B, zW], [B, zW, A, zW]]
    edges.forEach(([a, za, b, zb], i) => {
      wall(teal, a, b, [za - T, zb - T], [za, zb])
      if (i > 2) return
      wall(pink, a, b, [za - T - 0.32, zb - T - 0.32], [za - T, zb - T])
      wall(pink, b, a, [zb - T - 0.32, za - T - 0.32], [zb - T, za - T])
    })
    // The closed west wall, and the gable's end over the half wall.
    wall(grey, B, A, -G, zW - T)
    wall(grey, A, B, 0, zW - T)
    const half = (a: Pt, b: Pt) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: Pt = [-(b[1] - a[1]) / l * 0.15, (b[0] - a[0]) / l * 0.15]
      const a2: Pt = [a[0] + n[0], a[1] + n[1]], b2: Pt = [b[0] + n[0], b[1] + n[1]]
      wall(grey, a, b, -G, 1); wall(grey, b2, a2, 0, 1)
      lid(grey, [a, b, b2, a2], () => 1)
    }
    half(S, F); half(F, C); half(C, B)
    // Posts, standing on the half wall: a leaning one is [foot, head] along it.
    const post = (p: Part, foot: Pt, head: Pt, z: number, r = 0.11) => {
      const c = (q: Pt, h: number): V3[] => [[-r, -r], [r, -r], [r, r], [-r, r]].map(([x, y]) => [q[0] + x, q[1] + y, h])
      const lo = c(foot, 0.98), hi = c(head, z), n: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
      n.forEach((d, i) => flat(p, lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i], d))
    }
    const along = (t: number): Pt => [S[0] + (F[0] - S[0]) * t - 0.13, S[1] + (F[1] - S[1]) * t + 0.06]
    for (const q of [along(0.02), along(0.98)]) post(teal, q, q, zE - T)
    for (const [foot, head, d] of [[0.36, 0.26, 0.035], [0.62, 0.72, -0.035]]) {
      post(pink, along(foot), along(head), zE - T)
      post(teal, along(foot + d), along(head + d), zE - T)
    }
    for (const [q, z] of [[[C[0] - 0.05, C[1] - 0.2], zJ - T], [[R1[0], R1[1] - 0.2], zR - T], [[B[0] + 0.1, B[1] - 0.2], zW - T]] as [Pt, number][]) post(teal, q, q, z)
  }

  const parts = [
    { part: teal, material: finish('pinkys-turquoise', 0x55b7bd) },
    { part: grey, material: finish('pinkys-grey', 0x5e6066) },
    { part: win, material: PALETTE.window },
    { part: white, material: finish('pinkys-white', 0xedebe7) },
    { part: pink, material: finish('pinkys-pink', 0xc65c89) },
    { part: neon, material: finish('neon-pinkys-red', 0xf0484f) },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += G
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > (detail ? 5000 : 1500)) throw new Error(`Triangle guide exceeded: ${triangles}`)
  const glb = writeGlb("Pinky's Westside Grill", parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 10, osm: 'way/324418138', height: TOP + 1.5 + G,
  })
  if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/clt-pinkys-westside${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
}

await build(false)
await build(true)
