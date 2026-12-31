/**
 * Köln Hauptbahnhof, Cologne: the train shed of 1894, the entrance hall of
 * 1957 with its curved roof and glass front, the wing with the hotel on the
 * station square, the old waiting room under platform 1, and the glass roofs
 * of 1990 round the shed and towards the cathedral.
 *
 * Frame: +y runs along the shed to the north-west (bearing 326.4), +x is
 * Breslauer Platz, -x the station square, -y the cathedral and the Rhine.
 * Origin: the middle of the shed, 6.958257 / 50.943407.
 *
 * SOURCES
 *  - OSM (ODbL) for the outlines and the platform edges. Taken in: way/461757215
 *    (shed), 461757217 (side roofs and south roof), 176438283 (hall), 176438284
 *    (low wing, "Alter Wartesaal"), 176438290 (hotel wing and what lies north of
 *    it), 189862543 / 189862549 (glass wings to Breslauer Platz), 189869467 /
 *    189870934 / 189870933 (S-Bahn platform roofs), 191250682 (track viaduct).
 *  - Geobasis NRW, dl-de/zero-2-0: every height and roof section is measured
 *    in the 0.5 m surface model, the plan in the 0.2 m orthophoto
 *    (https://www.wcs.nrw.de/geobasis/wcs_nw_dom, .../wcs_nw_dgm,
 *    https://www.wms.nrw.de/geobasis/wms_nw_dop,
 *    https://www.opengeodata.nrw.de/produkte/geobasis/3dg/lod2_gml/).
 *  - Published size of the shed: 255 x 64 m, 24 m high.
 *  - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *    Raimond Spekking, CC BY-SA 4.0 (the 0234 view CC BY-SA 3.0): "Hauptbahnhof
 *    Köln und Kölner Dom-4292", "Hauptbahnhof Köln mit nördlichem
 *    Gleisvorfeld-4395" (north end), "Köln während der UEFA EURO 2024-4508",
 *    "Bahnhofvorplatz Köln Hauptbahnhof 2010 (9330-41)", "Hauptbahnhof Köln -
 *    Hotel und Geschäftsgebäude nördlich der Empfangshalle-8764", "Hauptbahnhof
 *    Köln Empfangshalle mit Fahrradtaxis-0564", "Hauptbahnhof Köln -
 *    Bahnhofsüberdachung-0234", "Köln Hauptbahnhof - Empfangsgebäude bei Nacht
 *    (8132-34)", "Kölner Dom - Nordseite und Bahnhofsvorplatz bei Nacht
 *    (8117-19)", "Köln Hauptbahnhof - Bahnsteighalle-8264", "Breslauer Platz
 *    nach Neugestaltung-6764-66", "Breslauer Platz mit Springbrunnen-9491",
 *    "Breslauer Platz, Köln, Blick Richtung Nordwesten-5959", "Alter Wartesaal
 *    im Kölner Hauptbahnhof, darüber Gleis 1-7746", "Alter Wartesaal Köln
 *    Hauptbahnhof - Wartesaal am Dom-9694".
 *    Neuwieser, CC BY-SA 2.0: "Koeln Hauptbahnhof Luftaufnahme" (from the Rhine).
 *    dronepicr, CC BY 2.0: "Kölner Hauptbahnhof Luftbild (25057025500)".
 *    Elke Wetzig, CC BY-SA: "Bahnhofsvorplatz Köln - 8449" (4.0),
 *    "Hauptbahnhof Köln, Bahnsteighalle und Bahnsteigüberdachung" (3.0).
 *    Mkill, CC BY 2.5: "Koeln Hauptbahnhof vom Domdach". Lowcarb23, CC BY-SA
 *    4.0: "Koeln Hauptbahnhof". JoachimKohler-HB, CC BY-SA 4.0: "4711 Echt
 *    Kölnisch Wasser- Bahnsteighalle Köln Hbf (2019)". Sdkb, CC BY-SA 4.0: "ICE
 *    trains on platform in Cologne" (May 2026: the 4711 sign still hangs).
 *    Chabe01, CC BY-SA 4.0: "Gare Centrale Cologne - Cologne (DEA2) -
 *    2026-09-28 - 5". Superbass, CC BY-SA 4.0: "2024-04-15-Köln-Hauptbahnhof-
 *    3956167A3956". Palickap, CC BY 4.0: "Köln, Hauptbahnhof und Kirche St.
 *    Mariä Himmelfahrt".
 *
 * LEVELS. y = 0 is 47.7 m a.s.l., Trankgasse under the south roof, the lowest
 * street. The station square lies 2.9 m higher and Breslauer Platz 1.6 m, so
 * doors and shop windows start at WEST and EAST; all walls run down to 0. The
 * tracks lie at 7.8 m (55.5 a.s.l.; measured 55.2 to 55.8), about 1 m above those on the
 * Hohenzollernbrücke (54.2 to 54.35), which is the real slope to the bridge.
 *
 * WHERE IT STOPS. way/191250682 is the whole viaduct, 260 m on to the bridge.
 * The map would draw it as a box through the glass roof, so it is in
 * `replaces`; the model draws it only as far as the south roof reaches. Beyond
 * that the terrain already carries the tracks at the same height. Going on to
 * the Rhine would put y = 0 some 4 m lower and the hall's doors in the air.
 * Not in the model, because they stand apart: the U-Bahn pavilion on
 * Breslauer Platz (way/141206229), the buildings north-west of the hotel wing
 * (1359653827, 1359653828), the bus station. The lifts and kiosks on the
 * platforms are left out and listed in `replaces`, or they would stand up
 * through the roof as boxes. No trains, masts or wires.
 *
 * ESTIMATED from photos: bar and lattice pitch (about half the real number in
 * the end screens, a quarter in the glass roofs), the window heights, the
 * figures on the balustrade (plain rounded masses), the letters' shape, the
 * depth of the ribs, one rib in two inside. INVENTED: the plain north and east
 * walls of the annexes north of the hotel, the shop fronts' divisions, the
 * passage under platform 1 beside the waiting room, drawn as dark recesses.
 * COLOURS: six materials, so the hall's red brick and the hotel's yellow tile
 * share one in between, and the glass roofs are pale as they look from afar,
 * not clear. The shed's sheet metal is olive grey as in the orthophoto; in
 * older photos it is greener.
 */
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { closeUp, roomFor } from './close-backs'

const ID = 'cologne-hauptbahnhof'
type P2 = [number, number]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

// ── Levels: metres above y = 0, which is 47.7 m a.s.l. (Trankgasse under the south roof, the lowest street).
const Z0 = 47.7
const WEST = 50.6 - Z0 // LIFT of the station square
const EAST = 49.3 - Z0 // LIFT of Breslauer Platz
const BED = 55.5 - Z0, PLAT = 56.15 - Z0
const LOW = 61.35 - Z0, CREST = 63.85 - Z0 // valley and crest of the glass vaults
const YN = 128, YS = -128

// ── small solids ─────────────────────────────────────────────────────────────
/** A convex polygon turned to face `n`. */
function face(p: Part, q: V3[], n: V3) {
  let m: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) { const c = cross(sub(q[i], q[0]), sub(q[i + 1], q[0])); m = [m[0] + c[0], m[1] + c[1], m[2] + c[2]] }
  const pts = dot(m, n) < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < pts.length; i++) if (Math.hypot(...cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))) > 1e-5) p.tri(pts[0], pts[i], pts[i + 1])
}
/** A box; `skip` leaves out sides that are never seen: w e s n t b. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
  const c = (x: number, y: number, z: number): V3 => [x, y, z]
  if (!skip.includes('w')) face(p, [c(x0, y0, z0), c(x0, y1, z0), c(x0, y1, z1), c(x0, y0, z1)], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [c(x1, y0, z0), c(x1, y1, z0), c(x1, y1, z1), c(x1, y0, z1)], [1, 0, 0])
  if (!skip.includes('s')) face(p, [c(x0, y0, z0), c(x1, y0, z0), c(x1, y0, z1), c(x0, y0, z1)], [0, -1, 0])
  if (!skip.includes('n')) face(p, [c(x0, y1, z0), c(x1, y1, z0), c(x1, y1, z1), c(x0, y1, z1)], [0, 1, 0])
  if (!skip.includes('t')) face(p, [c(x0, y0, z1), c(x1, y0, z1), c(x1, y1, z1), c(x0, y1, z1)], UP)
  if (!skip.includes('b')) face(p, [c(x0, y0, z0), c(x1, y0, z0), c(x1, y1, z0), c(x0, y1, z0)], DOWN)
}
/** Ear clipping for a simple polygon, counter-clockwise or not. */
function triangles(poly: P2[]): [P2, P2, P2][] {
  const area = poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  const q = area < 0 ? [...poly].reverse() : [...poly], out: [P2, P2, P2][] = []
  const turn = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (q.length > 3) {
    let cut = -1
    for (let i = 0; i < q.length && cut < 0; i++) {
      const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length]
      if (turn(a, b, c) <= 1e-9) continue
      if (q.every((v) => v === a || v === b || v === c || turn(a, b, v) < 0 || turn(b, c, v) < 0 || turn(c, a, v) < 0)) cut = i
    }
    if (cut < 0) { cut = q.findIndex((b, i) => Math.abs(turn(q[(i + q.length - 1) % q.length], b, q[(i + 1) % q.length])) < 1e-6); if (cut < 0) throw new Error('polygon'); q.splice(cut, 1); continue }
    out.push([q[(cut + q.length - 1) % q.length], q[cut], q[(cut + 1) % q.length]]); q.splice(cut, 1)
  }
  out.push([q[0], q[1], q[2]])
  return out
}
/** An upright prism over any simple polygon. Sides, top and (with `bottom`) underside may each have their own part. */
function prism(side: Part | null, poly: P2[], z0: number, z1: number, top: Part | null = side, bottom: Part | null = null) {
  const area = poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  const q = area < 0 ? [...poly].reverse() : poly
  if (side) q.forEach((a, i) => { const b = q[(i + 1) % q.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-3) face(side, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0]) })
  if (top || bottom) for (const t of triangles(q)) {
    if (top) face(top, t.map(([x, y]) => [x, y, z1] as V3), UP)
    if (bottom) face(bottom, t.map(([x, y]) => [x, y, z0] as V3), DOWN)
  }
}
/** A straight member, `w` across and `h` along `up`; ends closed with `caps`. `sides` 3 leaves the face against `up` out. */
function bar(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = UP, caps = false, sides = 4) {
  const t = unit(sub(b, a)), s = unit(cross(t, up)), u = cross(s, t)
  const at = (c: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => c[k] + (s[k] * i * w) / 2 + (u[k] * j * h) / 2) as V3
  const ring = (c: V3) => [at(c, -1, 1), at(c, 1, 1), at(c, 1, -1), at(c, -1, -1)], A = ring(a), B = ring(b)
  const n: V3[] = [u, s, [-u[0], -u[1], -u[2]], [-s[0], -s[1], -s[2]]]
  for (const i of sides === 3 ? [0, 1, 3] : [0, 1, 2, 3]) { const j = (i + 1) % 4; face(p, [A[i], A[j], B[j], B[i]], n[i]) }
  if (caps) { face(p, A, [-t[0], -t[1], -t[2]]); face(p, B, t) }
}
/** A quad with its own normals, so curved surfaces shade smoothly (and share their corners). */
function soft(p: Part, q: V3[], n: V3[]) {
  p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]])
  if (q[3]) p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]])
}
/** A slender rod: three faces, shaded round. */
function rod(p: Part, a: V3, b: V3, r: number, up: V3, caps = 0) { // caps: 1 closes the start, 2 the end
  const t = unit(sub(b, a)), s = unit(cross(t, up)), u = cross(s, t), n = [90, 210, 330].map((d) => { const c = Math.cos((d * Math.PI) / 180) * r, e = Math.sin((d * Math.PI) / 180) * r; return [s[0] * c + u[0] * e, s[1] * c + u[1] * e, s[2] * c + u[2] * e] as V3 })
  const at = (c: V3, v: V3): V3 => [c[0] + v[0], c[1] + v[1], c[2] + v[2]]
  for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; soft(p, [at(a, n[i]), at(a, n[j]), at(b, n[j]), at(b, n[i])], [unit(n[i]), unit(n[j]), unit(n[j]), unit(n[i])]) }
  if (caps & 1) face(p, n.map((v) => at(a, v)), [-t[0], -t[1], -t[2]])
  if (caps & 2) face(p, n.map((v) => at(b, v)), t)
}
/** A glazing bar: a ridge of two faces lying on a surface that faces `up`, its feet just inside it. */
/** `caps` closes the two ends, for a bar whose end shows. */
function ridge(p: Part, a: V3, b: V3, w: number, h: number, up: V3, caps = false) {
  const t = unit(sub(b, a)), s = unit(cross(t, up)), n = unit(up)
  const at = (c: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => c[k] + (s[k] * i * w) / 2 + n[k] * j) as V3
  for (const i of [-1, 1]) { const m = unit([s[0] * i + n[0], s[1] * i + n[1], s[2] * i + n[2]]); soft(p, [at(a, i, -0.03), at(b, i, -0.03), at(b, 0, h), at(a, 0, h)], [m, m, n, n]) }
  if (caps) for (const [c, q] of [[a, -1], [b, 1]] as [V3, number][]) face(p, [at(c, -1, -0.03), at(c, 1, -0.03), at(c, 0, h)], [t[0] * q, t[1] * q, t[2] * q])
}
const line = (pts: P2[]) => (x: number) => {
  const up = pts[0][0] < pts[pts.length - 1][0], q = up ? pts : [...pts].reverse()
  let i = 1
  while (i < q.length - 1 && x > q[i][0]) i++
  return q[i - 1][1] + ((q[i][1] - q[i - 1][1]) * (x - q[i - 1][0])) / (q[i][0] - q[i - 1][0])
}
const steps = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

// ── The train shed of 1894 ───────────────────────────────────────────────────
/** Half of the roof line, measured: distance from the ridge, height a.s.l. */
const ROOF: P2[] = [[0, 80.95], [2.4, 80.5], [5, 80], [8, 79.25], [11, 78.3], [14, 77], [17.5, 75.1], [20, 73.4], [22.5, 71.9], [25, 70.7], [28, 69.6], [32.3, 69]].map(([x, z]) => [x, z - Z0])
const roofLine = line(ROOF), roofZ = (x: number) => roofLine(Math.min(32.3, Math.abs(x)))
/** The end arch and the ribs: a circle through the feet at the platforms and the crown. */
const RA = 32.1, ZA = 46.4 - Z0
const archZ = (x: number, out = 0) => ZA + Math.sqrt(Math.max(0, (RA + out) ** 2 - x * x))

// ── The glass roof of 1990 by the Rhine: column heads row by row, west to east (orthophoto) ──
const NODES: (P2 | null)[][] = [
  [[-38.6, -136.8], [-20.2, -136.4], [-0.6, -135.8], [19.4, -135.4], [39.2, -135]],
  [[-34.8, -157.8], [-17.4, -156.2], [1.2, -154.4], [19.7, -153], [39, -151.8]],
  [[-29, -178.3], [-13.2, -175.6], [4.1, -173.2], [21.3, -170.9], [39.4, -168.5]],
  [[-22.3, -198.9], [-7.8, -195], [8.2, -191.4], [23.7, -188.2], [40.5, -185.1]],
  [[-15.6, -219.3], [-1.9, -214], [12.6, -209.6], [26.6, -205], [42.8, -201.7]],
  [null, [4.6, -233], [17.6, -227.7], [31.1, -222.8], [46.5, -217.8]],
]
/** The crest lines between the rows, west and east end. */
const CRESTS: [P2, P2][] = [[[-42, -128.1], [47.8, -128.1]], [[-36.5, -148.7], [47.5, -143.9]], [[-30.5, -169.3], [47.7, -160.3]], [[-24.5, -189.8], [48.6, -176.6]], [[-18, -210.5], [50, -193]], [[-4.5, -227.7], [53, -209]]]
/** Where crest line k crosses the crests between the columns: six points, west to east. */
const CORNERS: P2[][] = CRESTS.map(([a, b], k) => {
  const at = (x: number): P2 => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])]
  const mid = (r: number, i: number) => { const p = NODES[r]?.[i], q = NODES[r]?.[i + 1]; return p && q ? (p[0] + q[0]) / 2 : null }
  return [a, ...[0, 1, 2, 3].map((i) => { if (k === 5 && i === 0) return a; const v = [mid(k - 1, i), mid(k, i)].filter((x): x is number => x !== null); return at(v.reduce((s, x) => s + x, 0) / v.length) }), b]
})
/** The vault's rise from the valley (0) to the crest (1), measured. */
const RISE: P2[] = [[0, 0], [0.1, 0.03], [0.25, 0.4], [0.5, 0.71], [0.75, 0.9], [1, 1]]
const rise = line(RISE)

// ── Platforms (OSM): the edges as [y, x] ─────────────────────────────────────
const EDGE: Record<string, P2[]> = {
  e1: [[128.6, -36.7], [78, -38.5], [14, -38.8], [-72, -38.7], [-113.5, -38.6], [-127, -37.4], [-146, -34.8], [-169, -29.3], [-190, -23], [-218, -13.8], [-231, -8.8], [-238, -6.1]],
  w2: [[128.6, -25.2], [15, -24.6], [-70, -24.2], [-132, -24.1], [-145, -22.6], [-163, -19.2], [-193, -11.6], [-223, -1.2], [-239, 5.2]],
  e3: [[128.6, -16.9], [15, -16.4], [-79, -15.4], [-133, -15.5], [-144, -14.7], [-161, -11.9], [-191, -5], [-221, 2.8], [-237, 8.6]],
  w4: [[128.6, -4.8], [-13, -4.2], [-114, -3.7], [-148, -2.5], [-166, -1.2], [-180, 2.2], [-201, 7.8], [-215, 11.6], [-232, 17.3]],
  e5: [[128.6, 4], [-13, 4.9], [-134, 4.8], [-147, 5.3], [-165, 6.8], [-179, 9.5], [-199, 13.1], [-213, 16.3], [-230, 21.2]],
  w6: [[128.6, 15.3], [102, 14.8], [-13, 15], [-115, 14.5], [-147, 15.4], [-174, 18.9], [-194, 22.2], [-214, 26.5], [-225, 29.9]],
  e7: [[128.6, 23.9], [39, 24.7], [-115, 24.1], [-156, 24.5], [-174, 25.3], [-192, 26.9], [-204, 28.6], [-214, 31.1], [-224, 33.7]],
  w8: [[128.6, 35.2], [81, 35.7], [-60, 35.7], [-131, 35.5], [-144, 35], [-171, 35.7], [-188, 37.4], [-202, 39.7], [-220, 44]],
  e9: [[128.6, 42.9], [58, 44], [-110, 43.8], [-152, 43.1], [-167, 43.1], [-183, 44.3], [-207, 48], [-218, 50.5]],
  w10: [[128.6, 51.2], [80, 51.9], [-116, 51.8], [-160, 52], [-181, 53.5], [-196, 55.4], [-216, 59], [-239.5, 65.8]],
  e11: [[128.6, 56.3], [99.5, 58.9], [40, 60.7], [-34, 61.3], [-156, 61.2], [-170, 61.8], [-184, 62.9], [-215, 66.6], [-239.5, 71]],
}
const edge = (k: string, y: number) => line(EDGE[k])(y)

function build(hi: boolean) {
  const green = new Part(), steel = new Part(), pale = new Part(), brick = new Part(), win = new Part(), red = new Part()

  // ── 1. The shed's roof ─────────────────────────────────────────────────────
  {
    const pts = hi ? ROOF : ROOF.filter((_, i) => [0, 1, 3, 5, 6, 8, 10, 11].includes(i)), T = 0.55, GLASS = 114
    const nrm = (i: number, s: number): V3 => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; return unit([s * (a[1] - b[1]), 0, b[0] - a[0]]) }
    for (const s of [-1, 1]) for (let i = 0; i + 1 < pts.length; i++) {
      const [a, za] = pts[i], [b, zb] = pts[i + 1], na = i ? nrm(i, s) : unit([s * 0.18, 0, 1]), nb = nrm(i + 1, s)
      const strip = (p: Part, y0: number, y1: number) => {
        const q: V3[] = [[s * a, y0, za], [s * b, y0, zb], [s * b, y1, zb], [s * a, y1, za]], n = [na, nb, nb, na]
        const o = s > 0 ? [0, 1, 2, 3] : [0, 3, 2, 1]
        p.tri(q[o[0]], q[o[1]], q[o[2]], undefined, undefined, undefined, [n[o[0]], n[o[1]], n[o[2]]]); p.tri(q[o[0]], q[o[2]], q[o[3]], undefined, undefined, undefined, [n[o[0]], n[o[2]], n[o[3]]])
      }
      if (b > 22.6) strip(green, YS, YN)
      else {
        strip(green, YS, -GLASS); strip(green, GLASS, YN)
        if (hi || a < 2 || b > 17.6) strip(steel, -GLASS, GLASS)
        else for (let k = 0, m = 12, c = (2 * GLASS) / m; k < m; k++) { strip(steel, -GLASS + k * c, -GLASS + (k + 0.5) * c); strip(pale, -GLASS + (k + 0.5) * c, -GLASS + (k + 1) * c) } // from afar the ribs show as light bands
      }
      face(steel, [[s * a, YS + 1.4, za - T], [s * b, YS + 1.4, zb - T], [s * b, YN - 1.4, zb - T], [s * a, YN - 1.4, za - T]], DOWN)
    }
    const eave = roofZ(32.3)
    for (const s of [-1, 1]) box(pale, Math.min(s * 32.2, s * 32.75), Math.max(s * 32.2, s * 32.75), YS + 0.3, YN - 0.3, eave - 0.75, eave + 0.18)
    // the glass ribs across the roof, one every 3 m
    const n = hi ? 76 : 0, gap = (2 * GLASS) / n, w = 1.7, h = 0.62
    const xs = [2.5, 10.5, 17.4]
    for (const s of [-1, 1]) for (let k = 0; k < n; k++) {
      const y = -GLASS + gap * (k + 0.5)
      for (let i = 0; i + 1 < xs.length; i++) {
        const a = xs[i], b = xs[i + 1], za = roofZ(a) - 0.03, zb = roofZ(b) - 0.03
        for (const t of [-1, 1]) face(pale, [[s * a, y + (t * w) / 2, za], [s * b, y + (t * w) / 2, zb], [s * b, y, zb + h], [s * a, y, za + h]], [0, t, 0.5])
      }
      const b = xs[xs.length - 1], zb = roofZ(b) - 0.03
      face(pale, [[s * b, y - w / 2, zb], [s * b, y + w / 2, zb], [s * b, y, zb + h]], [s, 0, 0])
    }
    // the walkways beside the glass, with the rails that show as a dark line
    if (hi) for (const s of [-1, 1]) for (const x of [17.9, 22.4]) for (const [y0, y1] of [[-GLASS, 0], [0, GLASS]]) bar(pale, [s * x, y0, roofZ(x) + 0.1], [s * x, y1, roofZ(x) + 0.1], 0.3, 0.34, UP, true, 3)
    // the lantern on the ridge
    const L0 = -122.6, L1 = 122.8, eaveL = 81.35 - Z0, top = 82.25 - Z0
    for (const s of [-1, 1]) {
      face(steel, [[s * 2.35, L0, 32.6], [s * 2.35, L1, 32.6], [s * 2.35, L1, eaveL], [s * 2.35, L0, eaveL]], [s, 0, 0])
      face(steel, [[s * 2.6, L0 - 0.3, eaveL], [s * 2.6, L1 + 0.3, eaveL], [0, L1 + 0.3, top], [0, L0 - 0.3, top]], [s, 0, 2])
      face(steel, [[s * 2.6, L0 - 0.3, eaveL], [s * 2.6, L1 + 0.3, eaveL], [0, L1 + 0.3, eaveL], [0, L0 - 0.3, eaveL]], DOWN)
      if (hi) for (const y of steps(L0, L1, 21)) ridge(pale, [s * 2.55, y, eaveL], [0, y, top], 0.3, 0.12, [s * 0.33, 0, 1])
    }
    for (const [y, s] of [[L0, -1], [L1, 1]]) {
      face(steel, [[-2.35, y, 32.6], [2.35, y, 32.6], [2.35, y, eaveL], [-2.35, y, eaveL]], [0, s, 0])
      face(steel, [[-2.6, y + 0.3 * s, eaveL], [2.6, y + 0.3 * s, eaveL], [0, y + 0.3 * s, top]], [0, s, 0])
    }
    if (hi) box(pale, -0.25, 0.25, L0 - 0.42, L1 + 0.42, top - 0.05, top + 0.16)
  }
  // ── 2. The ribs inside: segments of the same circle as the end arches ──────
  for (const y of hi ? steps(YS, YN, 15).slice(1, -1) : steps(YS, YN, 2).slice(1, -1)) {
    const n = hi ? 10 : 6, a0 = Math.acos((BED - ZA) / RA) , T = 0.5
    const P = (i: number, r: number): V3 => { const a = -a0 + (2 * a0 * i) / n; return [Math.max(-31.6, Math.min(31.6, r * Math.sin(a))), 0, ZA + r * Math.cos(a)] }
    for (let i = 0; i < n; i++) {
      const D = (k: number) => { const p = P(k, RA + 1.5), z = roofZ(p[0]) - 0.6; return [p[0], 0, Math.min(p[2], z)] as V3 }
      const q = [P(i, RA), P(i + 1, RA), D(i + 1), D(i)], at = (v: V3, t: number): V3 => [v[0], y + t * T, v[2]]
      for (const t of [-0.5, 0.5]) face(steel, q.map((v) => at(v, t)), [0, t, 0])
      const m = mix(q[0], q[1], 0.5)
      face(steel, [at(q[0], -0.5), at(q[1], -0.5), at(q[1], 0.5), at(q[0], 0.5)], [-m[0], 0, ZA - m[2]])
      if (Math.abs(m[0]) > 15) face(steel, [at(q[3], -0.5), at(q[2], -0.5), at(q[2], 0.5), at(q[3], 0.5)], [m[0], 0, m[2] - ZA])
    }
  }
  // ── 3. Its two ends: pylons, the great arch and the glazed screen ──────────
  const TRANSOM = 62.3 - Z0
  for (const s of [-1, 1]) {
    const F = s * YN, at = (x: number, d: number, z: number): V3 => [x, F - s * d, z], out: V3 = [0, s, 0], back: V3 = [0, -s, 0]
    const yy = (a: number, b: number): [number, number] => [Math.min(F - s * a, F - s * b), Math.max(F - s * a, F - s * b)]
    for (const e of [-1, 1]) {
      const x0 = Math.min(e * 29.9, e * 32.6), x1 = Math.max(e * 29.9, e * 32.6), [y0, y1] = yy(-0.1, 2.6)
      box(green, x0, x1, y0, y1, 0, 21.4, 'tb')
      const [c0, c1] = yy(-0.45, 2.95)
      box(pale, x0 - 0.35, x1 + 0.35, c0, c1, 21.4, 22.1)
      if (hi) { box(pale, x0 + 0.3, x1 - 0.3, y0 + 0.3, y1 - 0.3, 22.1, 22.6, 'b')
        // the lattice of the pylon
        for (let k = 0; k < 6; k++) { const z = 9.4 + k * 1.95; for (const t of [0, 1]) bar(steel, at(x0 + 0.35, -0.12, z + t * 1.6), at(x1 - 0.35, -0.12, z + (1 - t) * 1.6), 0.2, 0.2, out, false, 3) }
        for (const x of [x0 + 0.3, x1 - 0.3]) bar(steel, at(x, -0.13, 8.4), at(x, -0.13, 21.4), 0.36, 0.26, out, false, 3) }
    }
    // the plate between the arch and the roof line
    const xs = hi ? [0, 2.4, 5, 8, 11, 14, 17.5, 20, 22.5, 25, 28, 29.95] : [0, 8, 14, 17.5, 22.5, 28, 29.95], X = [...xs.slice(1).reverse().map((x) => -x), ...xs]
    for (let i = 0; i + 1 < X.length; i++) {
      const a = X[i], b = X[i + 1], ta = roofZ(a), tb = roofZ(b), ia = archZ(a), ib = archZ(b)
      face(green, [at(a, 0, ia), at(b, 0, ib), at(b, 0, tb), at(a, 0, ta)], out)
      face(steel, [at(a, 1.4, ia), at(b, 1.4, ib), at(b, 1.4, tb - 0.5), at(a, 1.4, ta - 0.5)], back)
      face(steel, [at(a, 0, ia), at(b, 0, ib), at(b, 1.4, ib), at(a, 1.4, ia)], [-(a + b) / 2, 0, ZA - (ia + ib) / 2])
      // the cornice along the roof edge
      const c = (x: number, d: number, z: number) => at(x, d, z), H = 0.95, O = -0.5
      face(pale, [c(a, O, ta - H), c(b, O, tb - H), c(b, O, tb + 0.16), c(a, O, ta + 0.16)], out)
      face(pale, [c(a, O, ta + 0.16), c(b, O, tb + 0.16), c(b, 0.5, tb + 0.16), c(a, 0.5, ta + 0.16)], [-(tb - ta), 0, b - a])
      if (hi) face(pale, [c(a, 0.5, ta - 0.1), c(b, 0.5, tb - 0.1), c(b, 0.5, tb + 0.16), c(a, 0.5, ta + 0.16)], back)
      if (hi) face(pale, [c(a, O, ta - H), c(b, O, tb - H), c(b, 0, tb - H), c(a, 0, ta - H)], [tb - ta, 0, a - b])
    }
    for (const e of [-1, 1]) { const x = e * 29.95, z = roofZ(x); face(pale, [at(x, -0.5, z - 0.95), at(x, 0, z - 0.95), at(x, 0.5, z + 0.16), at(x, -0.5, z + 0.16)], [e, 0, 0]) }
    // the lattice girder on the plate: two chords and crosses between them
    {
      const n = hi ? 22 : 8, a0 = Math.acos((BED + 0.9 - ZA) / RA), D = hi ? 1.9 : 1.9
      const P = (i: number, r: number): V3 => { const a = -a0 + (2 * a0 * i) / n, x = r * Math.sin(a), z = ZA + r * Math.cos(a); return at(Math.max(-29.9, Math.min(29.9, x)), -0.11, Math.min(z, roofZ(x) - 1.35)) }
      for (let i = 0; i < n; i++) {
        bar(steel, P(i, RA + 0.24), P(i + 1, RA + 0.24), 0.5, 0.26, out, true)
        if (hi || Math.abs(P(i, 1)[0]) < 0) bar(steel, P(i, RA + 0.3 + D), P(i + 1, RA + 0.3 + D), 0.32, 0.26, out, false, 3)
        if (hi && Math.abs(P(i, RA)[0]) < 29.4 && Math.abs(P(i + 1, RA)[0]) < 29.4) for (const t of [0, 1]) bar(steel, P(i + t, RA + 0.4), P(i + 1 - t, RA + 0.2 + D), 0.17, 0.2, out, false, 3)
      }
    }
    // the screen: dark glass, the iron ring under the arch, posts and light glazing bars
    const S = 0.75, half = Math.sqrt(RA * RA - (TRANSOM - ZA) ** 2), topG = (x: number) => archZ(x, 0.35)
    const g = hi ? [0, 3, 6, 9, 12, 15, 18, 21, 24, 26.5, half + 0.2] : [0, 8, 16, 23, half + 0.2], G = [...g.slice(1).reverse().map((x) => -x), ...g]
    for (let i = 0; i + 1 < G.length; i++) {
      const a = G[i], b = G[i + 1]
      for (const [d, n] of [[S, out], [S + 0.25, back]] as [number, V3][]) face(win, [at(a, d, TRANSOM), at(b, d, TRANSOM), at(b, d, Math.max(TRANSOM + 0.01, topG(b))), at(a, d, Math.max(TRANSOM + 0.01, topG(a)))], n)
      if (hi) { // the ring stands 12 cm proud of the glass
        const R = -1.75, za = Math.max(TRANSOM, archZ(a, R)), zb = Math.max(TRANSOM, archZ(b, R))
        face(steel, [at(a, S - 0.12, za), at(b, S - 0.12, zb), at(b, S - 0.12, Math.max(zb, topG(b))), at(a, S - 0.12, Math.max(za, topG(a)))], out)
        face(steel, [at(a, S - 0.12, za), at(b, S - 0.12, zb), at(b, S, zb), at(a, S, za)], DOWN)
      }
    }
    const lim = (x: number) => archZ(x, hi ? -1.75 : 0) , span = (z: number) => Math.sqrt(Math.max(0, (RA - (hi ? 1.75 : 0)) ** 2 - (z - ZA) ** 2))
    for (const x of hi ? steps(-23.6, 23.6, 8) : steps(-11.8, 11.8, 2)) bar(steel, at(x, S - 0.14, TRANSOM), at(x, S - 0.14, archZ(x)), hi ? 0.34 : 0.45, 0.5, out, false, 3)
    if (hi) {
      // pairs of light bars, as the real pattern of narrow and wide panes
      for (let k = 0; k < 9; k++) for (const f of [0.14, 0.38, 0.62, 0.86]) for (const e of [-1, 1]) {
        const x = e * (k * 5.9 + f * 5.9); if (Math.abs(x) > 26.6 || lim(x) - TRANSOM < 0.8) continue
        ridge(pale, at(x, S, TRANSOM), at(x, S, lim(x)), 0.17, 0.12, out)
      }
      for (let z = TRANSOM + 1.7, k = 0; z < lim(0) - 0.4; k++, z += k % 2 ? 0.75 : 1.6) ridge(pale, at(-span(z), S, z), at(span(z), S, z), 0.17, 0.12, out)
    } else for (const z of [18.5, 23]) ridge(pale, at(-span(z) + 0.6, S, z), at(span(z) - 0.6, S, z), 0.34, 0.14, out)
    { const [a, b] = yy(0.2, 1.7), h = half + 0.35; box(steel, -h, h, a, b, TRANSOM - 1.5, TRANSOM + 0.1)
      if (hi) for (const x of steps(-23.6, 23.6, 8)) { const [c, d] = yy(-0.02, 0.21); box(steel, x - 0.2, x + 0.2, c, d, TRANSOM - 1.35, TRANSOM - 0.05) } }
    // the two pairs of posts that carry the beam between the platforms
    for (const x of hi ? [-20.4, 0.4, 19.4] : [-20.4, 19.4]) box(steel, x - 0.45, x + 0.45, ...yy(0.5, 1.4), PLAT, TRANSOM - 1.5, 'tb')
  }
  // The perfume sign on the inside of the south screen (seen through the open north end)
  if (hi) {
    const y = YS + 1.0, place = (x0: number, z0: number, k: number) => (u: number, v: number, w: number): V3 => [x0 - u * k, y + w, z0 + v * k]
    const letters = word('ECHT KÖLNISCH WASSER', 0.32, 2)
    strokes(green, letters.pen.paths, { width: 0.17, depth: 0.22, place: place((letters.w * 1.25) / 2, 18.2, 1.25), back: false })
    const n = word('4711', 0.22, 2)
    strokes(green, n.pen.paths, { width: 0.2, depth: 0.22, place: place((n.w * 1.9) / 2, 22, 1.9) })
    strokes(green, new Pen().circle([0, 0], 3.5, 2.1, 18).paths, { width: 0.26, depth: 0.22, place: place(0, 22.95, 1) })
  }

  // ── 4. The side walls: posts and high windows over the side roofs ──────────
  const wall = (s: number, y0: number, y1: number, z0: number) => {
    const x = s * 31.75, n = Math.max(1, Math.round((y1 - y0) / 8.53)), z1 = 20.6
    box(win, x - 0.12, x + 0.12, y0, y1, z0, z1, 't')
    if (z0 > 15.8 && z1 - z0 < 2) return
    if (hi) for (const y of steps(y0, y1, n * 3)) { if (y === y0 || y === y1) continue; const o = x + s * 0.12; face(pale, [[o, y - 0.09, z0], [o + s * 0.14, y, z0], [o + s * 0.14, y, z1], [o, y - 0.09, z1]], [s, -1, 0]); face(pale, [[o, y + 0.09, z0], [o + s * 0.14, y, z0], [o + s * 0.14, y, z1], [o, y + 0.09, z1]], [s, 1, 0]) }
    box(steel, x - 0.3, x + 0.3, y0, y1, z0 - 0.5, z0)
  }
  wall(1, YS + 2.6, YN - 2.6, 15.7); wall(-1, 65, YN - 2.6, 13.2); wall(-1, -3, 65, 15.4); wall(-1, YS + 2.6, -73, 15.4)
  for (const s of [-1, 1]) for (const y of steps(YS, YN, hi ? 30 : 4).slice(1, -1)) box(steel, Math.min(s * 31.1, s * 32.1), Math.max(s * 31.1, s * 32.1), y - 0.4, y + 0.4, BED, 20.7, 'tb')

  // ── 5. Glass vaults ────────────────────────────────────────────────────────
  const T = 0.24
  /** A vaulted sheet along y with the section `sec` of [x, z]; light bars across it every `pitch` metres. */
  const sheet = (sec: P2[], y0: number, y1: number, pitch = 12.8) => {
    for (let i = 0; i + 1 < sec.length; i++) {
      const [a, za] = sec[i], [b, zb] = sec[i + 1], up: V3 = [-(zb - za) * Math.sign(b - a), 0, Math.abs(b - a)]
      { const m = (k: number): V3 => { const p = sec[Math.max(0, k - 1)], q = sec[Math.min(sec.length - 1, k + 1)], d = Math.sign(q[0] - p[0]); return unit([-(q[1] - p[1]) * d, 0, Math.abs(q[0] - p[0])]) }, g = m(i), h = m(i + 1); soft(pale, [[a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za]], [g, h, h, g]) }
      face(pale, [[a, y0, za - T], [b, y0, zb - T], [b, y1, zb - T], [a, y1, za - T]], [-up[0], 0, -up[2]])
      for (const [y, n] of [[y0, -1], [y1, 1]]) face(pale, [[a, y, za - T], [b, y, zb - T], [b, y, zb], [a, y, za]], [0, n, 0])
      if (hi) for (const y of steps(y0, y1, Math.max(2, Math.round((y1 - y0) / pitch)))) { const yy = Math.max(y0 + 0.12, Math.min(y1 - 0.12, y)); ridge(steel, [a, yy, za], [b, yy, zb], 0.3, 0.12, up) }
      if (hi && i > 0) ridge(steel, [a, y0, za], [a, y1, za], 0.24, 0.12, UP)
    }
    if (!hi) sec.forEach(([x, z], i) => { if (i === 0 || i === sec.length - 1) face(pale, [[x, y0, z - T], [x, y1, z - T], [x, y1, z], [x, y0, z]], [x - sec[i ? i - 1 : 1][0], 0, 0]) })
    else for (const e of [sec[0], sec[sec.length - 1]]) box(pale, e[0] - 0.13, e[0] + 0.13, y0, y1, e[1] - 0.32, e[1] + 0.1)
  }
  const T5 = hi ? [0, 0.12, 0.32, 0.55, 0.78, 1] : [0, 0.4, 1]
  const vault = (low: number, high: number, zl = LOW, zh = CREST): P2[] => T5.map((t) => [low + (high - low) * t, zl + (zh - zl) * rise(t)])
  /** Half an arched girder at a free edge, from the column head `n` up to the crest `c`. */
  const arch = (n: V3, c: V3) => {
    const N = hi ? 4 : 2, h: V3 = [c[0] - n[0], c[1] - n[1], 0], side = unit([h[1], -h[0], 0])
    const top = (t: number): V3 => [n[0] + h[0] * t, n[1] + h[1] * t, n[2] + (c[2] - n[2]) * rise(t) - 0.08], low = (t: number): V3 => { const p = top(t); return [p[0], p[1], p[2] - 0.55 - 2.7 * (1 - t) ** 2.4] }
    const t = steps(0, 1, N).map((x) => x ** 1.25)
    if (hi && n[1] < -130) { // the glass edge between the roof's top and its underside
      const o = (n[0] - 8) * side[0] + (n[1] + 170) * side[1] > 0 ? 1 : -1, under = line([[0, 0], [0.12, rise(0.12)], [0.5, rise(0.5)], [1, 1]])
      const P = (u: number, r: number, d: number): V3 => [n[0] + h[0] * u, n[1] + h[1] * u, n[2] + (c[2] - n[2]) * r - d]
      for (let i = 0; i + 1 < T5.length; i++) { const u = T5[i], v = T5[i + 1]; face(pale, [P(u, rise(u), 0), P(v, rise(v), 0), P(v, under(v), T), P(u, under(u), T)], [side[0] * o, side[1] * o, 0]) }
    }
    if (!hi && (n[1] < -130 || n[0] < -40)) { const a = top(0), d = low(0); face(steel, [-0.13, 0.13].flatMap((s) => (s < 0 ? [a, d] : [d, a]).map((v) => [v[0] + side[0] * s, v[1] + side[1] * s, v[2]] as V3)), [-h[0], -h[1], 0]) }
    for (let i = 0; i < N; i++) {
      const a = top(t[i]), b = top(t[i + 1]), d = low(t[i]), e = low(t[i + 1])
      if (hi) {
        const caps = (i === 0 ? 1 : 0) + (i === N - 1 ? 2 : 0); rod(pale, a, b, 0.3, UP, caps); rod(steel, d, e, 0.2, UP, caps)
        rod(steel, i % 2 ? a : d, i % 2 ? e : b, 0.15, side); if (i > 1) rod(steel, d, a, 0.14, side)
      } else { for (const s of [-0.13, 0.13]) face(steel, [a, b, e, d].map((v) => [v[0] + side[0] * s, v[1] + side[1] * s, v[2]] as V3), [side[0] * s, side[1] * s, 0])
        face(steel, [d, e].flatMap((v, k) => (k ? [0.13, -0.13] : [-0.13, 0.13]).map((s) => [v[0] + side[0] * s, v[1] + side[1] * s, v[2]] as V3)), DOWN)
        face(steel, [a, b].flatMap((v, k) => (k ? [0.13, -0.13] : [-0.13, 0.13]).map((s) => [v[0] + side[0] * s, v[1] + side[1] * s, v[2]] as V3)), UP)
      }
    }
  }
  /** A column with four curved arms under a valley at (x, y). */
  const column = (x: number, y: number, z0: number, r = 0.38, arms: P2[] = [], top = LOW) => {
    const n = hi ? 6 : 3, R = (k: number, q: number): P2 => [x + q * Math.cos((2 * Math.PI * (k + 0.5)) / n), y + q * Math.sin((2 * Math.PI * (k + 0.5)) / n)]
    for (let k = 0; k < n; k++) { const a = R(k, r), b = R((k + 1) % n, r), u: V3 = [(a[0] - x) / r, (a[1] - y) / r, 0], v: V3 = [(b[0] - x) / r, (b[1] - y) / r, 0]; soft(steel, [[...a, z0], [...b, z0], [...b, top], [...a, top]] as V3[], [u, v, v, u]) }
    if (hi) for (const [dx, dy] of arms) {
      const P = (t: number, d: number): V3 => [x + dx * t, y + dy * t, top + (CREST - LOW) * rise(Math.min(1, t)) - d]
      const q = [P(0.02, 3.6), P(0.2, 1.75), P(0.68, 0.14)]
      for (let i = 0; i < 2; i++) rod(steel, q[i], q[i + 1], 0.17, UP)
    }
  }
  // the side roof over platform 1: a barrel, five metres higher beside the tall block
  const WEST_V: P2[] = ([[-45.35, 63], [-43.4, 63.75], [-41, 64.25], [-38.8, 64.5], [-36, 64], [-32.1, 63.2]] as P2[]).map(([x, z]) => [x, z - Z0])
  const wv = hi ? WEST_V : WEST_V.filter((_, i) => i !== 1 && i !== 4), up5 = wv.map(([x, z]) => [x, z + 4.95] as P2)
  sheet(wv, YS + 0.2, -72.3); sheet(wv, -3.7, 65.15); sheet(up5, -73, -3)
  for (const [y, s] of [[-72.85, -1], [-3.15, 1]]) { // the glazed steps between the two heights
    for (let i = 0; i + 1 < wv.length; i++) for (const [d, n] of [[0, s], [-0.3 * s, -s]]) face(win, [[wv[i][0], y + d, wv[i][1] - 0.2], [wv[i + 1][0], y + d, wv[i + 1][1] - 0.2], [up5[i + 1][0], y + d, up5[i + 1][1] - 0.1], [up5[i][0], y + d, up5[i][1] - 0.1]], [0, n, 0])
    for (const [x0, x1] of [[-45.5, -45.2], [-32.35, -31.9]]) box(pale, x0, x1, Math.min(y + 0.06 * s, y - 0.36 * s), Math.max(y + 0.06 * s, y - 0.36 * s), line(wv)(x0) - 0.3, line(up5)(x0) - 0.05)
    if (hi) for (const x of [-42.6, -39.8, -37, -34.2]) box(pale, x - 0.1, x + 0.1, s < 0 ? y - 0.14 : y - 0.02, s < 0 ? y + 0.02 : y + 0.14, line(wv)(x), line(up5)(x), 'tb')
  }
  arch([-45.2, 64.8, 63 - Z0], [-38.8, 64.8, 64.5 - Z0]); arch([-32.1, 64.8, 63.2 - Z0], [-38.8, 64.8, 64.5 - Z0])
  for (const y of hi ? [36, 45.6, 55.2, 64.6] : [36, 64.6]) column(-44.9, y, PLAT, 0.24, [], 63 - Z0)
  // the side roof over platforms 8 and 9, open at the north end
  sheet(vault(40.4, 32.1, LOW, 63.7 - Z0), YS + 0.2, YN); sheet(vault(40.4, 48, LOW, CREST), YS + 0.2, YN)
  arch([40.4, YN - 0.2, LOW], [32.1, YN - 0.2, 63.7 - Z0]); arch([40.4, YN - 0.2, LOW], [48, YN - 0.2, CREST])
  for (const y of steps(-119, 119, hi ? 14 : 4)) column(40.4, y, PLAT, 0.32, [[7.4, 0], [-7.8, 0], ...(hi ? [] : [])])
  // the two glass wings over platform 11 to Breslauer Platz
  for (const [y0, y1] of [[-105.8, -73.1], [-21.1, 12.9]]) {
    const n0 = y0 + 7.6, n1 = y1 - 7.6
    sheet(vault(55.7, 48.05), y0, y1); sheet(vault(55.7, 64), y0, y1)
    if (hi) for (const y of [y0 + 0.2, y1 - 0.2]) { arch([55.7, y, LOW], [48, y, CREST]); arch([55.7, y, LOW], [64, y, CREST]) }
    for (const y of [n0, n1]) column(55.7, y, PLAT, 0.32, [[7.4, 0], [-7.2, 0], [0, 5], [0, -5]].slice(0, 2) as P2[])
    // the last bay turns its edges up all round
    sheet(vault(72.5, 64.02), n0, n1); sheet(vault(72.5, 81), n0, n1)
    for (const [n, e] of [[n0, y0], [n1, y1]]) {
      const N: P2 = [72.5, n], A: P2 = [64.02, e], B: P2 = [81, e]
      sector(N, [64.02, n], A, true); sector(N, A, B, true); sector(N, B, [81, n], true)
      bar(pale, [64.02, e, CREST - 0.1], [81, e, CREST - 0.1], 0.3, 0.45, UP, true)
      if (hi) bar(pale, [81, e, CREST - 0.1], [81, n, CREST - 0.1], 0.3, 0.45, UP, true); else if (n === n0) bar(pale, [81, y0, CREST - 0.1], [81, y1, CREST - 0.1], 0.3, 0.45, UP, true)
      column(72.5, n, 0, 0.34, [[-7.6, 0], [7.8, 0], [-6.6, (e - n) * 0.85], [6.6, (e - n) * 0.85]])
    }
    for (const x of hi ? [55.7, 72.5] : []) box(pale, x - 0.35, x + 0.35, n0, n1, LOW - 0.02, LOW + 0.14)
  }
  /** A sector of an upturned umbrella: from the column head N up to the crest A to B. */
  function sector(N: P2, A: P2, B: P2, fine = false) {
    const at = (t: number, q: P2, d = 0): V3 => [N[0] + (q[0] - N[0]) * t, N[1] + (q[1] - N[1]) * t, LOW + (CREST - LOW) * rise(t) - d]
    const n = (a: V3, b: V3, c: V3): V3 => { const m = unit(cross(sub(b, a), sub(c, a))); return m[2] < 0 ? [-m[0], -m[1], -m[2]] : m }
    for (let i = 0; i + 1 < T5.length; i++) {
      const s = T5[i], t = T5[i + 1], q = [at(s, A), at(s, B), at(t, B), at(t, A)]
      const c = [at(0, A), at(1, A), at(1, B)], flatN = n(c[0], c[1], c[2])
      const m = (t: number): V3 => { const i = T5.indexOf(t), a = T5[Math.max(0, i - 1)], b = T5[Math.min(T5.length - 1, i + 1)], k = (rise(b) - rise(a)) / (b - a); return unit([(flatN[0] / flatN[2]) * k, (flatN[1] / flatN[2]) * k, 1]) }
      soft(pale, s ? q : [q[0], q[2], q[3]], s ? [m(s), m(s), m(t), m(t)] : [m(0), m(t), m(t)])
      if (hi) {
        const u = n(q[0], q[2], q[3])
        if (i && t < 1) ridge(steel, q[3], q[2], 0.24, 0.12, u)
      }
    }
    const L = (t: number, q: P2) => at(t, q, T)
    if (fine) for (let i = 0; i + 1 < T5.length; i++) { const s = T5[i], t = T5[i + 1]; face(pale, s ? [L(s, A), L(s, B), L(t, B), L(t, A)] : [L(0, A), L(t, B), L(t, A)], DOWN) }
    else if (hi) { face(pale, [L(0, A), L(0.12, B), L(0.12, A)], DOWN); for (const [t0, t1] of [[0.12, 0.5], [0.5, 1]]) face(pale, [L(t0, A), L(t0, B), L(t1, B), L(t1, A)], DOWN) } else face(pale, [at(0, A, 0.3), at(1, A, 0.3), at(1, B, 0.3)], DOWN)
  }
  // the great glass roof at the south end
  NODES.forEach((row, r) => row.forEach((N, i) => {
    if (!N) return
    const a = CORNERS[r], b = CORNERS[r + 1], arms: P2[] = [], arm = (p: P2) => arms.push([p[0] - N[0], p[1] - N[1]])
    const half = (p: P2, q: P2): P2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    sector(N, a[i], a[i + 1]); arm(a[i]); arm(a[i + 1])
    if (b) {
      if (Math.hypot(b[i + 1][0] - b[i][0], b[i + 1][1] - b[i][1]) > 0.1) sector(N, b[i], b[i + 1])
      arm(b[i]); arm(b[i + 1])
      if (i > 0) sector(N, a[i], b[i])
      sector(N, a[i + 1], b[i + 1])
    } else {
      const L = row[i - 1], R = row[i + 1]
      if (L) sector(N, a[i], half(L, N))
      if (R) sector(N, a[i + 1], half(N, R))
    }
    // the four folds that run down to the column
    if (hi) for (const c of [a[i], a[i + 1], ...(b ? [b[i], b[i + 1]] : [])]) for (const [t0, t1] of [[0.12, 0.32], [0.32, 0.8]]) {
      const p = (t: number): V3 => [N[0] + (c[0] - N[0]) * t, N[1] + (c[1] - N[1]) * t, LOW + (CREST - LOW) * rise(t)]
      ridge(steel, p(t0), p(t1), 0.45, 0.27, UP)
    }
    if (hi || r === 5 || i === 0) column(N[0], N[1], BED, 0.42, arms.filter(([x, y]) => Math.hypot(x, y) > 1))
    if (hi) box(pale, N[0] - 0.5, N[0] + 0.5, N[1] - 0.5, N[1] + 0.5, LOW - 0.02, LOW + 0.24)
  }))
  {
    const L = (p: P2): V3 => [p[0], p[1], LOW], C = (p: P2): V3 => [p[0], p[1], CREST]
    for (let r = 0; r < 5; r++) { arch(L(NODES[r][0]!), C(CRESTS[r][0])); arch(L(NODES[r][0]!), C(CRESTS[r + 1][0])) } // along Trankgasse
    const s = NODES[5]; arch(L(s[1]!), C(CRESTS[5][0])); arch(L(s[4]!), C(CRESTS[5][1]))
    for (let i = 1; i < 4; i++) { const a = s[i]!, b = s[i + 1]!, m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; arch(L(a), C(m)); arch(L(b), C(m)) }
    CRESTS.forEach(([a, b], k) => { if (hi ? k : k === 5) bar(pale, [a[0], a[1], CREST + 0.05], [b[0], b[1], CREST + 0.05], hi ? 0.4 : 0.55, 0.3, UP, hi, hi ? 4 : 3); if (k < 5) bar(pale, [b[0], b[1], CREST - 0.08], [CRESTS[k + 1][1][0], CRESTS[k + 1][1][1], CREST - 0.08], 0.3, 0.45, UP, hi) })
    box(pale, -42, 48, YS - 0.35, YS - 0.05, CREST - 0.35, CREST + 0.2)
  }
  // the flat roofs of the S-Bahn platform
  for (const [y0, y1, d] of [[116, 13.1, 0], [-21.5, -72.7, 0], [-106.2, -239, 0]] as [number, number, number][]) {
    const ys = y0 > 0 ? [y0, 66, 40, y1] : y0 > -50 ? [y0, y1] : [y0, -156, -170, -184, -200, -216, y1], W = (y: number) => edge('w10', y) - 0.1 + (y0 > 100 ? 0.4 : 0), E = (y: number) => edge('e11', y) - 0.15 - (y < -200 ? 1.2 : 0)
    prism(pale, [...ys.map((y) => [E(y), y] as P2), ...[...ys].reverse().map((y) => [W(y), y] as P2)], 12.75, 13.25, pale, pale)
    if (hi) for (let i = 0; i + 1 < ys.length; i++) { const m = (y: number) => (W(y) + E(y)) / 2; bar(steel, [m(ys[i]), ys[i] - (i ? 0 : 0.3), 13.27], [m(ys[i + 1]), ys[i + 1] + (i + 2 < ys.length ? 0 : 0.3), 13.27], 0.5, 0.2, UP, true, 3)
      bar(steel, [m(ys[i]), ys[i] - (i ? 0 : 0.3), 12.55], [m(ys[i + 1]), ys[i + 1] + (i + 2 < ys.length ? 0 : 0.3), 12.55], 0.5, 0.42, UP, true) }
    const n = Math.round((y0 - y1) / (hi ? 9 : 60))
    for (const y of steps(y0 - 3, y1 + 3, n)) { const x = (W(y) + E(y)) / 2; box(steel, x - 0.25, x + 0.25, y - 0.25, y + 0.25, PLAT, 12.76, 'tb') }
  }

  // ── 6. The raised tracks: deck, platforms, walls down to the ground ────────
  const SOUTH: P2[] = [[-8.6, -238], [-6.1, -238], [1.4, -235.2], [17.6, -229], [31, -224], [46.5, -219.3], [53.9, -210]], southY = line(SOUTH.map(([x, y]) => [x, y]))
  const WW: P2[] = [[-43.2, 128.6], [-43.4, 102], [-41.4, 90], [-41.6, 70], [-45.3, 65], [-45.3, -118], [-42.4, -131], [-41.2, -138], [-38.4, -152], [-35, -164.5], [-32.4, -172.1], [-28.4, -186], [-23.1, -201.4], [-16.6, -221.2]]
  const y11 = [-165, -170, -184, -200, -209.5], deck: P2[] = [[64.4, 128.6], ...WW, ...SOUTH.slice(0, -1), [54.4, -211], ...[...y11].reverse().map((y) => [edge('e11', y), y] as P2), [64.4, -165]]
  prism(null, deck, 0, BED, steel)
  const walls = (q: P2[], z1: number, p: Part) => q.slice(1).forEach((b, i) => { const a = q[i]; face(p, [[...a, 0], [...b, 0], [...b, z1], [...a, z1]] as V3[], [b[1] - a[1], a[0] - b[0], 0]) })
  { const closed = [...deck, deck[0]]; walls(closed.slice(1), BED, pale); face(pale, [[64.4, 128.6, 0], [-43.2, 128.6, 0], [-43.2, 128.6, BED + 0.02], [64.4, 128.6, BED + 0.02]], [0, 1, 0]) }
  // the S-Bahn platform runs on past the end of the deck
  { const ys = [-209.4, -216, -228, -239.5]; prism(pale, [...ys.map((y) => [edge('w10', y), y] as P2), ...[...ys].reverse().map((y) => [edge('e11', y), y] as P2)], 0, PLAT, pale) }
  const clip = (w: string, e: string, y1?: number) => {
    const all = hi ? [128.4, 60, 12, -40, -100, -132, -146, -158, -170, -182, -193, -204, -215, -224, -232] : [128.4, -132, -170, -204]
    const end = (k: string) => { if (y1 !== undefined) return y1; let y = -200; for (let i = 0; i < 30; i++) y = southY(edge(k, y)) + 0.05; return y }
    const side = (k: string) => { const s = end(k); return [...all.filter((y) => y > s + 2), s].map((y) => [edge(k, y), y] as P2) }
    return [...side(e), ...side(w).reverse()]
  }
  for (const [w, e] of [['w2', 'e3'], ['w4', 'e5'], ['w6', 'e7'], ['w8', 'e9']]) prism(pale, clip(w, e), BED, PLAT, pale)
  { const q = clip('w10', 'e11', -209.4); prism(pale, q, BED, PLAT, pale) }
  { // platform 1, with the balustrade over the old waiting room
    const e1 = clip('e1', 'e1').slice(0, clip('e1', 'e1').length / 2), W = [...WW].map(([x, y]) => [x, y] as P2)
    prism(pale, [...e1, [-8.4, -237.8], ...W.reverse()], BED - 0.01, PLAT, pale)
  }
  if (hi) for (const [k, o] of [['e1', 1.75], ['w2', -1.75], ['e3', 1.75], ['w4', -1.75], ['e5', 1.75], ['w6', -1.75], ['e7', 1.75], ['w8', -1.75], ['e9', 1.75], ['w10', -1.75], ['e11', 1.75]] as [string, number][]) for (const g of [-0.72, 0.72]) {
    let end = k === 'e11' ? -165 : -200; if (k !== 'e11') for (let i = 0; i < 30; i++) end = southY(edge(k, end) + o + g) + 0.1
    const ys = [128.5, ...EDGE[k].map(([y]) => y).filter((y) => y < 128 && y > end + 1), end] // every bend of the platform edge, or the rail cuts into it
    for (let i = 0; i + 1 < ys.length; i++) ridge(pale, [edge(k, ys[i]) + o + g, ys[i], BED], [edge(k, ys[i + 1]) + o + g, ys[i + 1], BED], 0.3, 0.2, UP)
    { const x = edge(k, end) + o + g; face(pale, [[x - 0.15, end, BED - 0.03], [x + 0.15, end, BED - 0.03], [x, end, BED + 0.2]], [0, -1, 0]) }
    { const x = edge(k, 128.5) + o + g; face(pale, [[x - 0.15, 128.5, BED - 0.03], [x + 0.15, 128.5, BED - 0.03], [x, 128.5, BED + 0.2]], [0, 1, 0]) }
  }

  // ── 7. Breslauer Platz: shops under the tracks ─────────────────────────────
  {
    const X = 64.4, y0 = -105.6, y1 = 34.4, n = 28, z = [EAST + 0.15, EAST + 3.6, EAST + 4.5]
    // parapet and the concrete edge of the deck
    box(pale, X - 0.15, X + 0.5, -165, 128.6, 6.35, 7.25); box(steel, X + 0.1, X + 0.3, -164.8, 128.4, 7.25, 8.75, 'b')
    if (hi) box(steel, X - 0.05, X + 0.16, y0, y1, 0, z[0]) // plinth, in front of the shops' glass
    box(win, X - 0.05, X + 0.1, y0, y1, hi ? z[0] : 0, z[1], 'tb'); box(pale, X - 0.05, X + 0.36, y0 - 0.2, y1 + 0.2, z[1], z[2])
    steps(y0, y1, hi ? n : 7).forEach((y) => box(pale, X, X + 0.34, y - 0.16, y + 0.16, 0, z[1], 'wtb'))
    if (hi) {
      box(pale, X, X + 0.24, y0, y1, EAST + 2.5, EAST + 2.66, 'w')
      for (let k = 0; k < n; k++) for (const f of [0.33, 0.67]) { const y = y0 + ((y1 - y0) * (k + f)) / n; ridge(pale, [X + 0.1, y, z[0]], [X + 0.1, y, z[1]], 0.16, 0.13, [1, 0, 0]) }
      for (const z1 of [z[1] + 0.25, z[1] + 0.55]) box(steel, X + 0.3, X + 0.43, y0, y1, z1, z1 + 0.1, 'w')
      // the ways in under the two wings: deeper, dark glass doors in a steel frame
      for (const c of [-89.4, -4.1]) { for (const e of [-6.4, -3.2, 0, 3.2, 6.4]) box(steel, X + 0.05, X + 0.5, c + e - 0.14, c + e + 0.14, 0, z[1], 'wtb'); box(steel, X + 0.05, X + 0.9, c - 6.6, c + 6.6, EAST + 2.75, EAST + 3.15) }
      // the viaduct wall on both sides of the shops, in bays
      for (const [a, b, k] of [[34.4, 128.6, 11], [-165, -105.6, 7]]) for (const y of steps(a, b, k)) box(pale, X, X + 0.4, Math.max(a + 0.02, y - 0.4), Math.min(b - 0.02, y + 0.4), 0, 6.36, 'wtb')
      for (const y of steps(-163, 127, 19)) box(steel, X + 0.02, X + 0.4, y - 0.06, y + 0.06, 7.25, 8.85, 'b')
    }
  }

  // ── 8. The entrance hall of 1957 ───────────────────────────────────────────
  {
    const N = -73.2, S = -115.2, F = -75.3, NB = -74.4
    const SH: P2[] = ([[-77.8, 66.05], [-72, 65.55], [-68, 65.05], [-64, 64.2], [-60, 62.7], [-57, 61.1], [-53.8, 59.9]] as P2[]).map(([x, z]) => [x, z - Z0])
    if (!hi) SH.splice(5, 1), SH.splice(3, 1), SH.splice(1, 1)
    const sh = line(SH), T0 = 0.75, soff = (x: number) => sh(x) - T0, y0 = S - 0.75, y1 = N + 0.35
    for (let i = 0; i + 1 < SH.length; i++) {
      const [a, za] = SH[i], [b, zb] = SH[i + 1]
      face(green, [[a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za]], [za - zb, 0, b - a])
      face(pale, [[a, y0, za - T0], [b, y0, zb - T0], [b, y1, zb - T0], [a, y1, za - T0]], [zb - za, 0, a - b])
      for (const [y, s] of [[y0, -1], [y1, 1]]) face(pale, [[a, y, za - T0], [b, y, zb - T0], [b, y, zb], [a, y, za]], [0, s, 0])
      for (const y of hi ? [-74.6, -80.9, -87.3, -93.7, -100.1, -106.4, -112.8] : []) if (i || !hi) { // the roof's outside ribs
        const w = hi ? 0.2 : 0.3, q = (t: number, h: number): V3[] => [[a, y + t * w, za + h], [b, y + t * w, zb + h]]
        for (const t of [-1, 1]) face(green, [...q(t, -0.02), ...q(t, 0.5).reverse()], [0, t, 0])
        face(green, [...q(-1, 0.5), ...q(1, 0.5).reverse()], [za - zb, 0, b - a])
        if (i === (hi ? 1 : 0)) face(green, [[a, y - w, za], [a, y + w, za], [a, y + w, za + 0.5], [a, y - w, za + 0.5]], [-1, 0, 0])
      }
    }
    face(pale, [[-77.8, y0, SH[0][1] - T0], [-77.8, y1, SH[0][1] - T0], [-77.8, y1, SH[0][1]], [-77.8, y0, SH[0][1]]], [-1, 0, 0])
    // walls: brick on the sides under the curve, glass to the square and round the south corner
    const BX = -69.4
    const side = (y: number, s: number, x0: number, p: Part) => { const xs = [x0, ...SH.map((q) => q[0]).filter((x) => x > x0 && x < -53.9), -53.9]; for (let i = 0; i + 1 < xs.length; i++) face(p, [[xs[i], y, 0], [xs[i + 1], y, 0], [xs[i + 1], y, soff(xs[i + 1]) + 0.02], [xs[i], y, soff(xs[i]) + 0.02]], [0, s, 0]) }
    side(N, 1, F - 0.3, brick); side(S, -1, BX, brick)
    box(brick, F - 0.3, F + 0.6, NB, N, 0, soff(F) + 0.05, 'n') // the pier at the north end
    const g0 = WEST + 4.1, g1 = soff(F) + 0.1
    box(win, F, F + 0.5, S, NB, 0, g1, 'ebn'); face(win, [[F, S, 0], [BX, S, 0], [BX, S, soff(BX)], [F, S, g1]], [0, -1, 0])
    // mullions and transoms, standing 22 cm out of the glass
    const len = NB - S, bays = 6.5, bw = len / bays, O = F - 0.22
    const V = (y: number, w: number, z0 = g0) => box(pale, O - (w > 0.2 ? 0.12 : 0), F + 0.02, y - w / 2, y + w / 2, z0, g1, 'etb')
    for (let k = 0; k <= 6; k++) { const y = NB - (k + 0.27) * bw; if (k < 7) V(y, hi ? 0.3 : 0.42, 0); if (hi) for (const f of [0.17, 0.5, 0.83]) if (y - f * bw > S + 0.3) V(y - f * bw, 0.13) }
    if (hi) V(NB - 0.1 * bw, 0.13)
    box(pale, O - 0.1, F + 0.25, S - 0.1, S + 0.25, 0, g1, 'tb')
    const rows = (hi ? steps(g0, g1, 4) : steps(g0, g1, 2)).slice(1, -1)
    for (const z of rows) { box(pale, F - 0.16, F + 0.02, S, NB, z - 0.07, z + 0.07, 'e'); box(pale, F, BX, S - 0.16, S + 0.02, z - 0.07, z + 0.07, 'n') }
    for (const x of hi ? [-73.35, -71.4, -69.45] : [-72.3]) box(pale, x - 0.08, x + 0.08, S - 0.2, S + 0.02, 0, soff(x), 'ntb')
    // the dark shop front below, with the doors in the middle
    box(steel, F - 0.55, F + 0.02, S - 0.3, NB, WEST + 3, g0, ''); box(steel, F, BX + 0.1, S - 0.3, S + 0.02, WEST + 3, g0, 'nw')
    if (hi) box(steel, F - 0.27, F + 0.02, S + 0.26, NB, 0, WEST + 0.12, 'eb')
    if (hi) for (let y = NB - 1.6; y > S + 1; y -= 1.62) { if (y < -100 && y > -107.5) continue; const door = y < -83 && y > -99; box(pale, F - 0.2, F + 0.02, y - 0.06, y + 0.06, WEST + 0.1, WEST + 3, 'etb'); if (door) box(pale, F - 0.18, F + 0.02, y - 1.5, y - 0.06, WEST + 2.35, WEST + 2.47, 'e') }
    // the café in front of the glass
    box(win, -79.5, F - 0.02, -107, -100.5, 0, WEST + 2.7, 'etb'); box(steel, -79.8, F - 0.02, -107.3, -100.2, WEST + 2.7, WEST + 3.55, 'e'); if (hi) box(steel, -79.62, F - 0.02, -107.12, -100.38, 0, WEST + 0.3, 'eb')
    if (hi) { for (const y of [-106.85, -104.9, -102.7, -100.65]) box(pale, -79.66, -79.49, y - 0.07, y + 0.07, WEST + 0.3, WEST + 2.7, 'etb'); for (const x of [-77.6]) for (const [a, b] of [[-107.16, -106.98], [-100.52, -100.34]]) box(pale, x - 0.07, x + 0.07, a, b, WEST + 0.3, WEST + 2.7, 'tb') }
    // the clock: twelve marks in a ring on the glass
    if (hi) {
      const c: P2 = [-104.6, WEST + 9.5], K = F - 0.3, at = (r: number, a: number, d = 0): V3 => [K - d, c[0] - r * Math.sin(a), c[1] + r * Math.cos(a)], w: V3 = [-1, 0, 0]
      box(pale, F - 0.3, F + 0.02, c[0] - 0.07, c[0] + 0.07, g0, g1, 'etb')
      for (let k = 0; k < 12; k++) bar(pale, at(1.02, (k * Math.PI) / 6), at(1.45, (k * Math.PI) / 6), 0.16, 0.14, w, true)
      bar(pale, at(-0.25, 5.1, 0.02), at(0.72, 5.1, 0.02), 0.15, 0.14, w, true); bar(pale, at(-0.25, 3.7, 0.06), at(1.02, 3.7, 0.06), 0.11, 0.14, w, true)
    }
    // the sign on the edge of the roof
    const W = -77.35, base = SH[0][1] + 0.35, H = 1.95, a = word('HAUPTBAHNHOF', 0.62, hi ? 5 : 2), k = 26.4 / a.w
    const sign = (y: number, z: number) => (u: number, v: number, d: number): V3 => [W - d, y - u, z + v]
    strokes(pale, a.pen.paths.map((p) => p.map(([u, v]) => [u * k, v * H] as Pt)), { width: hi ? 0.27 : 0.32, depth: 0.32, place: sign(-81.7, base), back: true })
    box(steel, W - 0.06, W + 0.06, -108.2, -81.6, base - 0.5, base - 0.02); if (hi) for (let y = -82.6; y > -108.1; y -= 2.1) { box(steel, W + 0.1, W + 0.22, y - 0.06, y + 0.06, base - 0.5, base + 1.3, 'b'); bar(steel, [W, y, base + 1.2], [W + 1.6, y, sh(W + 1.6)], 0.08, 0.08) }
    // DB: red frame and letters on a white plate
    const db = (y: number) => { const pl = sign(y, base - 0.1), u1 = 2.55, v1 = 1.85, plate = (p: Part, x0: number, x1: number, z0: number, z1: number, d0: number, d1: number) => box(p, W - d1, W - d0, y - x1, y - x0, base - 0.1 + z0, base - 0.1 + z1)
      plate(pale, 0.08, u1 - 0.08, 0.08, v1 - 0.08, -0.12, 0.12)
      for (const q of [[0, u1, 0, 0.17], [0, u1, v1 - 0.17, v1], [0, 0.17, 0.17, v1 - 0.17], [u1 - 0.17, u1, 0.17, v1 - 0.17]]) plate(red, q[0], q[1], q[2], q[3], -0.2, 0.22)
      const L = new Pen(); L.moveTo([0.52, 0.42]).lineTo([0.52, 1.43]).lineTo([0.78, 1.43]).cubicTo([1.32, 1.43], [1.32, 0.42], [0.78, 0.42], hi ? 6 : 2).lineTo([0.52, 0.42])
      L.moveTo([1.5, 0.92]).lineTo([1.5, 1.43]).lineTo([1.78, 1.43]).cubicTo([2.12, 1.43], [2.12, 0.95], [1.78, 0.95], hi ? 5 : 2).lineTo([1.5, 0.95]); L.moveTo([1.5, 0.95]).lineTo([1.5, 0.42]).lineTo([1.82, 0.42]).cubicTo([2.2, 0.42], [2.2, 0.95], [1.82, 0.95], hi ? 5 : 2)
      strokes(red, L.paths, { width: 0.2, depth: 0.22, place: (u, v, d) => pl(u, v, d) })
      for (const u of [0.5, 2]) box(steel, W - 0.05, W + 0.05, y - u - 0.06, y - u + 0.06, base - 0.6, base - 0.05, 'tb') }
    db(-111.1)
    // the S of the S-Bahn, a green disc
    { const y = -77.3, z = base + 0.75, n = hi ? 18 : 8, R = 0.98, p = (i: number, d: number): V3 => [W - d, y - R * Math.sin((2 * Math.PI * i) / n), z + R * Math.cos((2 * Math.PI * i) / n)]
      for (const [d, s] of [[0.14, -1], [-0.14, 1]]) face(green, Array.from({ length: n }, (_, i) => p(i, d)), [s, 0, 0])
      for (let i = 0; i < n; i++) face(green, [p(i, 0.14), p(i + 1, 0.14), p(i + 1, -0.14), p(i, -0.14)], [0, -Math.sin((2 * Math.PI * (i + 0.5)) / n), Math.cos((2 * Math.PI * (i + 0.5)) / n)])
      if (hi) { const s = new Pen().moveTo([0.42, 0.42]).cubicTo([0.1, 0.75], [-0.5, 0.6], [-0.42, 0.25], hi ? 5 : 3).cubicTo([-0.35, -0.05], [0.45, 0.05], [0.42, -0.28], hi ? 5 : 3).cubicTo([0.35, -0.68], [-0.25, -0.65], [-0.46, -0.38], hi ? 5 : 3)
      strokes(pale, s.paths, { width: 0.26, depth: 0.12, place: (u, v, d) => [W - 0.12 - d, y - u, z + v] }) }
      box(steel, W - 0.05, W + 0.05, y - 0.06, y + 0.06, base - 0.6, z - 0.9, 'tb') }
  }

  // ── 9. The flat block behind the hall, the hotel wing and the parts north of it ──
  const flat = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, rim = 0.45, skip = '') => { // walls, a coping, the roof inside it
    if (!hi) { box(p, x0, x1, y0, y1, 0, z, 'tb' + skip); return face(steel, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], UP) }
    box(p, x0, x1, y0, y1, 0, z - rim, 'tb' + skip); box(pale, x0 - 0.12, x1 + 0.12, y0 - 0.12, y1 + 0.12, z - rim, z)
    face(steel, [[x0 + 0.35, y0 + 0.35, z + 0.07], [x1 - 0.35, y0 + 0.35, z + 0.07], [x1 - 0.35, y1 - 0.35, z + 0.07], [x0 + 0.35, y1 - 0.35, z + 0.07]], UP)
    for (const [a, b] of [[[x0 + 0.35, y0 + 0.35], [x1 - 0.35, y0 + 0.35]], [[x1 - 0.35, y0 + 0.35], [x1 - 0.35, y1 - 0.35]], [[x1 - 0.35, y1 - 0.35], [x0 + 0.35, y1 - 0.35]], [[x0 + 0.35, y1 - 0.35], [x0 + 0.35, y0 + 0.35]]] as [P2, P2][]) face(steel, [[...a, z], [...b, z], [...b, z + 0.07], [...a, z + 0.07]] as V3[], [b[1] - a[1], a[0] - b[0], 0])
  }
  flat(pale, -53.9, -45.6, -130.4, -73, 66 - Z0, 0.45, 's'); face(brick, [[-53.9, -130.4, 0], [-45.6, -130.4, 0], [-45.6, -130.4, hi ? 17.85 : 18.3], [-53.9, -130.4, hi ? 17.85 : 18.3]], [0, -1, 0])
  box(win, -54.02, -53.88, -127.6, -75.2, 14.5, 16.4, 'e')
  if (hi) for (const z of [14.2, 16.4]) box(pale, -54.12, -53.88, -127.9, -74.9, z, z + 0.3, 'e')
  if (hi) for (const y of steps(-127.75, -75.05, 26)) box(pale, -54.12, -53.9, y - 0.13, y + 0.13, 14.5, 16.4, 'etb')
  if (hi) { box(pale, -51.5, -49, -78.6, -76.4, 18.3, 19.2, 'b'); for (let y = -88; y > -98; y -= 1.7) box(pale, -50, -48.8, y - 0.6, y + 0.6, 18.3, 18.75, 'b'); box(steel, -53, -48.2, -110.6, -108, 18.3, 18.9, 'b') }
  { // the hotel wing on the square: four storeys, tile panels in a concrete frame
    const F = -74.8, y0 = -73.0, y1 = -9.6, EV = 64.1 - Z0, z = [WEST + 3.55, WEST + 4.85, WEST + 6.85, WEST + 7.85, WEST + 9.85, WEST + 10.85, WEST + 12.85]
    box(win, F + 0.25, -57, y0, y1, 0, EV, 'nsebt')
    face(pale, [[F + 0.02, y1, 0], [-65.4, y1, 0], [-65.4, y1, 66 - Z0 - 0.1], [F + 0.02, y1, EV - 0.12]], [0, 1, 0]); face(pale, [[F + 0.02, y0, 0], [-65.4, y0, 0], [-65.4, y0, 66 - Z0 - 0.1], [F + 0.02, y0, EV - 0.12]], [0, -1, 0])
    const STEP = (y1 - y0 - 2) / 40 // a window bay; bays 6 to 8 from the south are the stairs, glazed from floor to floor
    box(steel, F - 0.06, F + 0.27, y0 + 0.1, y1 - 0.1, WEST + 2.75, z[0], 'e') // the dark band over the shops
    box(steel, F, F + 0.27, y0 + 0.1, y1 - 0.1, 0, WEST + 0.4, 'eb')
    for (const [a, b] of [[z[0], z[1]], [z[2], z[3]], [z[4], z[5]]]) for (const [s0, s1] of hi ? [[y0 + 0.1, y0 + 1.1 + STEP * 5], [y0 + 1.1 + STEP * 8, y1 - 0.1]] : [[y0 + 0.1, y1 - 0.1]]) box(brick, F, F + 0.27, s0, s1, a, b, 'e')
    box(pale, F, F + 0.27, y0, y1, z[6], EV, 'et')
    const n = hi ? 40 : 10, a = y0 + 1.1, b = y1 - 0.9
    for (const y of steps(a, b, n)) box(pale, F - 0.12, F + 0.27, y - (hi ? 0.15 : 0.42), y + (hi ? 0.15 : 0.42), z[0], EV, 'etb')
    box(pale, F - 0.14, F + 0.27, y0, a, 0, EV, 'etb'); box(pale, F - 0.14, F + 0.27, b, y1, 0, EV, 'etb')
    if (hi) {
      for (const k of [1, 3, 5]) for (const w of [z[k], z[k + 1] - 0.14]) box(pale, F + 0.08, F + 0.27, a, b, w, w + 0.14, 'e') // the white window frames
      for (const y of steps(a, b, 14).slice(1, -1)) box(steel, F - 0.02, F + 0.27, y - 0.2, y + 0.2, 0, WEST + 2.8, 'etb')
      box(steel, F - 1.9, F, -65.6, -59.6, WEST + 3.0, WEST + 3.55); for (const y of [-64.4, -60.9]) box(steel, F - 0.12, F + 0.27, y - 0.12, y + 0.12, 0, WEST + 3, 'etb') // the hotel door
      for (const y of [-52.8, -31.4]) box(steel, F - 0.28, F - 0.1, y - 0.09, y + 0.09, WEST, EV, 'tb') // downpipes
    }
    // the eave and the metal roof rising to the back
    const e0 = F - 0.95, R: [number, number][] = [[e0, EV - 0.12], [-65.4, 66 - Z0]]
    face(steel, [[R[0][0], y0 - 0.15, R[0][1] + 0.3], [R[1][0], y0 - 0.15, R[1][1] + 0.3], [R[1][0], y1 + 0.3, R[1][1] + 0.3], [R[0][0], y1 + 0.3, R[0][1] + 0.3]], [-0.2, 0, 1])
    face(steel, [[e0, y0 - 0.15, EV - 0.12], [F + 0.3, y0 - 0.15, EV - 0.12], [F + 0.3, y1 + 0.3, EV - 0.12], [e0, y1 + 0.3, EV - 0.12]], DOWN)
    face(steel, [[e0, y0 - 0.15, EV - 0.12], [e0, y1 + 0.3, EV - 0.12], [e0, y1 + 0.3, EV + 0.18], [e0, y0 - 0.15, EV + 0.18]], [-1, 0, 0])
    for (const [y, s] of [[y0 - 0.15, -1], [y1 + 0.3, 1]]) face(steel, [[e0, y, EV - 0.12], [F + 0.3, y, EV - 0.12], [-65.4, y, 66 - Z0 - 0.1], [-65.4, y, 66 - Z0 + 0.3], [e0, y, EV + 0.18]], [0, s, 0])
    face(steel, [[F + 0.3, y1 - 0.1, EV - 0.12], [-65.4, y1 - 0.1, 66 - Z0 - 0.1], [-65.4, y1 + 0.3, 66 - Z0 - 0.1], [F + 0.3, y1 + 0.3, EV - 0.12]], DOWN)
    face(steel, [[-65.4, y1 - 0.1, 66 - Z0 - 0.1], [-65.4, y1 + 0.3, 66 - Z0 - 0.1], [-65.4, y1 + 0.3, 66 - Z0 + 0.3], [-65.4, y1 - 0.1, 66 - Z0 + 0.3]], [1, 0, 0])
    // the glazed yard behind it, falling to the tall block
    const g = [[-65.2, 16.7], [-56, 13.1]]
    box(pale, -65.6, -65, y0, y1, 12, 18.8, 'b')
    face(steel, [[g[0][0], y0, g[0][1]], [g[1][0], y0, g[1][1]], [g[1][0], y1, g[1][1]], [g[0][0], y1, g[0][1]]], [0.36, 0, 1])
    if (hi) for (const y of steps(y0 + 3, y1 - 3, 14)) ridge(pale, [g[0][0], y, g[0][1]], [g[1][0], y, g[1][1]], 0.3, 0.12, [0.36, 0, 1])
    box(pale, -65.3, -55.6, -73, -64.8, 12, 17, 'b'); box(pale, -65.3, -55.6, -13, -9.6, 12, 17, 'b')
  }
  // the tall block between the hotel and the shed
  flat(pale, -55.9, -45.6, -73, -5.7, 68.75 - Z0, 0.5)
  box(win, -56.02, -55.88, -64, -13.6, 17.6, 19.4, 'e'); box(win, -55, -46.6, -73.12, -72.98, 18.75, 20.2, 'n')
  if (hi) {
    for (const y of steps(-64, -13.6, 24)) box(pale, -56.16, -55.88, y - 0.2, y + 0.2, 17.5, 19.5, 'e')
    for (const x of steps(-55, -46.6, 6)) box(pale, x - 0.14, x + 0.14, -73.26, -72.98, 18.6, 20.35, 'n')
    for (const [a, b] of [[-26.2, -20.4], [-33.6, -27.8]]) box(pale, -53.6, -51.2, a, b, 21, 21.7, 'b')
    box(steel, -51.6, -49.8, -19, -15, 21, 22.6, 'b'); box(steel, -51.4, -49, -41.4, -36.6, 21, 22.3, 'b'); box(steel, -54.4, -52, -39.2, -36.4, 21, 21.9, 'b')
  }
  // north of it: low annexes and the barrel-roofed block
  prism(pale, [[-45.6, 32.2], [-53.3, 32.2], [-53.3, 30.3], [-66.4, 30.3], [-66.4, 5], [-45.6, 5]], 0, 63.5 - Z0, steel)
  prism(pale, [[-66.4, 23.6], [-71.1, 23.6], [-71.1, 5], [-66.4, 5]], 0, 62.5 - Z0, steel)
  prism(pale, [[-45.6, 5], [-71.1, 5], [-71.1, -9.6], [-55.9, -9.6], [-55.9, -5.7], [-45.6, -5.7]], 0, 65.1 - Z0, steel)
  {
    const B: P2[] = ([[-60.2, 66], [-58.4, 68.2], [-56, 69.7], [-52.8, 70.6], [-49.8, 69.9], [-47.5, 68.6], [-45.7, 66.6]] as P2[]).map(([x, z]) => [x, z - Z0]), y0 = 4.6, y1 = 25.8
    const b = hi ? B : B.filter((_, i) => i % 2 === 0)
    for (let i = 0; i + 1 < b.length; i++) {
      const [x, z] = b[i], [u, w] = b[i + 1]
      face(steel, [[x, y0, z], [u, y0, w], [u, y1, w], [x, y1, z]], [z - w, 0, u - x])
      for (const [y, s] of [[y0, -1], [y1, 1]]) face(pale, [[x, y, 14], [u, y, 14], [u, y, w], [x, y, z]], [0, s, 0])
      if (hi && i) ridge(pale, [x, y0, z], [x, y1, z], 0.2, 0.1, UP, true)
    }
    for (const [x, z, s] of [[b[0][0], b[0][1], -1], [b[b.length - 1][0], b[b.length - 1][1], 1]]) face(pale, [[x, y0, 14], [x, y1, 14], [x, y1, z], [x, y0, z]], [s, 0, 0])
    if (hi) for (const y of [14, 20]) box(pale, -54.4, -52.2, y, y + 1.6, 22.4, 23.05, 'b')
  }

  // ── 10. The low wing towards the cathedral, its upper floor standing out ───
  {
    const Q: P2[] = [[-68.8, -115.3], [-68.6, -131.9], [-54, -137.8], [-49.5, -140.4], [-48.1, -138.4], [-43.6, -138.4], [-43.6, -130.8], [-45.6, -130.8], [-45.6, -115.3]]
    const inner: P2[] = [[-66.8, -115.3], [-66.8, -130.6], [-53.4, -136.1], [-49.6, -138.3], [-48.4, -137], [-43.7, -137], [-43.7, -130.8], [-45.6, -130.8], [-45.6, -115.3]]
    const z0 = 6.9, z1 = 60.5 - Z0
    prism(pale, inner, 0, z0, null); prism(pale, Q, z0, z1, null, pale)
    if (!hi) prism(null, Q, 0, z1, steel)
    else { prism(null, Q, 0, z1, pale); prism(steel, [[-68.4, -115.6], [-68.25, -131.6], [-53.9, -137.35], [-49.4, -139.95], [-48.3, -138.05], [-43.95, -138.05], [-43.95, -131.1], [-45.95, -131.1], [-45.95, -115.6]], z1 - 0.01, z1 + 0.09, steel) }
    // the band of shop windows, bay by bay
    for (const [a, b, n] of [[Q[0], Q[1], 5], [Q[1], Q[2], 5], [Q[2], Q[3], 2]] as [P2, P2, number][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: V3 = [d[1], -d[0], 0]
      const sgn = o[0] * (a[0] + 50) + o[1] * (a[1] + 120) > 0 ? 1 : -1, O: V3 = [o[0] * sgn, o[1] * sgn, 0]
      const P = (t: number, z: number, e: number): V3 => [a[0] + d[0] * t + O[0] * e, a[1] + d[1] * t + O[1] * e, z], y0 = 8.0, y1 = 11.4
      face(win, [P(0.3, y0, 0.06), P(L - 0.3, y0, 0.06), P(L - 0.3, y1, 0.06), P(0.3, y1, 0.06)], O)
      for (const t of hi ? steps(0.3, L - 0.3, n) : []) bar(pale, P(t, y0 - 0.1, 0.05), P(t, y1 + 0.1, 0.05), 0.3, 0.34, O, true, 3)
      for (const z of hi ? [y0, 8.9, y1] : [y0, y1]) bar(pale, P(0.12, z, 0.04), P(L - 0.12, z, 0.04), z === 8.9 ? 0.12 : 0.3, 0.32, O, true, 3)
    }
    if (hi) { for (const [y, w] of [[-118.4, 2.2], [-122.6, 3.4], [-127.6, 2.6]]) { box(steel, -66.94, -66.78, y - w / 2, y + w / 2, WEST, WEST + 3.1, 'e') } }
  }

  // ── 11. The old waiting room: a stone front of round arches under platform 1 ──
  {
    const A: P2[] = [[-42.4, -131], [-41.2, -138], [-38.4, -152], [-35, -164.5]], at = line(A.map(([x, y]) => [y, x])), a = -138.6, b = -164.4, n = 8, w = (a - b) / n
    const dir = (y: number): V3 => { const m = (at(y + 0.5) - at(y - 0.5)); return unit([-1, m, 0]) }
    const P = (y: number, z: number, e: number): V3 => { const o = dir(y); return [at(y) + o[0] * e, y + o[1] * e, z] }
    const sill = WEST + 0.35, spring = WEST + 3.1, r = 1.12, N = hi ? 10 : 3
    for (let k = 0; k < n; k++) {
      const c = a - (k + 0.5) * w, F = hi ? 0.55 : 0.42, GL = 0.2, door = k === 3 || k === 4
      const arc = (R: number, i: number): [number, number] => [c + R * Math.cos((Math.PI * i) / N), spring + R * Math.sin((Math.PI * i) / N)]
      // the pierced wall slab standing 55 cm before the deck's own wall: glass on the wall, stone around it
      face(win, [P(c - r, 0, GL), P(c + r, 0, GL), P(c + r, spring, GL), P(c - r, spring, GL)], dir(c))
      for (let i = 0; i < N; i++) { const p = arc(r, i), q = arc(r, i + 1); face(win, [P(c, spring, GL), P(p[0], p[1], GL), P(q[0], q[1], GL)], dir(c)) }
      const lo = c - w / 2, up = c + w / 2, top = 7.45, o = dir(c)
      face(pale, [P(lo, 0, F), P(c - r, 0, F), P(c - r, spring, F), P(lo, spring, F)], o); face(pale, [P(up, 0, F), P(c + r, 0, F), P(c + r, spring, F), P(up, spring, F)], o)
      for (let i = 0; i < N; i++) {
        const p = arc(r, i), q = arc(r, i + 1), X = (v: [number, number]): [number, number] => { const m = i < N / 2 ? up : lo; return [m, v[1]] }
        void X
        const hx = (j: number): V3 => { const t = (Math.PI * j) / N, cx = Math.cos(t), sx = Math.sin(t), H = top - spring, W2 = w / 2, s = Math.min(W2 / Math.max(1e-6, Math.abs(cx)), H / Math.max(1e-6, sx)); return P(c + cx * s, spring + sx * s, F) }
        const cor = Math.atan2(top - spring, w / 2), t0 = (Math.PI * i) / N, t1 = (Math.PI * (i + 1)) / N, extra: V3[] = []
        for (const t of [cor, Math.PI - cor]) if (t > t0 + 1e-6 && t < t1 - 1e-6) extra.push(P(c + (t < 1.5 ? 1 : -1) * (w / 2), top, F))
        face(pale, [P(p[0], p[1], F), hx(i), ...extra, hx(i + 1), P(q[0], q[1], F)], o)
        const m = (Math.PI * (i + 0.5)) / N
        if (hi) face(pale, [P(p[0], p[1], 0.1), P(q[0], q[1], 0.1), P(q[0], q[1], F), P(p[0], p[1], F)], [0, -Math.cos(m), -Math.sin(m)])
      }
      for (const s of [-1, 1]) face(pale, [P(c + s * r, 0, 0.1), P(c + s * r, 0, F), P(c + s * r, spring, F), P(c + s * r, spring, 0.1)], [0, -s, 0])
      box2(pale, c - r, c + r, 0, sill, 0.1, 0.44) // the stone under the window
      if (hi) {
        for (const e of [-0.38, 0.38]) bar(pale, P(c + e, sill, 0.22), P(c + e, spring + Math.sqrt(r * r - e * e), 0.22), 0.09, 0.2, o, false, 3)
        for (const z of [sill + 1.15, sill + 1.95, spring]) bar(pale, P(c - r, z, 0.22), P(c + r, z, 0.22), z === sill + 1.15 ? 0.34 : 0.09, 0.26, o, false, 3)
        box2(pale, c - w / 2 - 0.27, c - w / 2 + 0.27, 0, top, F - 0.05, F + 0.16) // pilasters
        box2(pale, c - 0.2, c + 0.2, spring + r - 0.02, spring + r + 0.62, F - 0.05, F + 0.2) // keystone
        if (door) { box2(steel, c - 1.5, c + 1.5, WEST + 2.65, WEST + 2.85, F - 0.05, F + 1.7); for (const e of [-1.4, 1.4]) box2(steel, c + e - 0.06, c + e + 0.06, 0, WEST + 2.66, F + 1.5, F + 1.62) }
      }
    }
    /** A block along the curved front, from `d0` to `d1` before it. */
    function box2(p: Part, y0: number, y1: number, z0: number, z1: number, d0: number, d1: number) {
      const q = (y: number, z: number, e: number) => P(y, z, e), o = dir((y0 + y1) / 2)
      face(p, [q(y0, z0, d1), q(y1, z0, d1), q(y1, z1, d1), q(y0, z1, d1)], o); face(p, [q(y0, z1, d0), q(y1, z1, d0), q(y1, z1, d1), q(y0, z1, d1)], UP)
      if (z1 > 8 || d0 > 1) face(p, [q(y0, z0, d0), q(y1, z0, d0), q(y1, z1, d0), q(y0, z1, d0)], [-o[0], -o[1], 0])
      if (z0 > 0.01) face(p, [q(y0, z0, d0), q(y1, z0, d0), q(y1, z0, d1), q(y0, z0, d1)], DOWN)
      for (const [y, s] of [[y0, -1], [y1, 1]]) face(p, [q(y, z0, d0), q(y, z0, d1), q(y, z1, d1), q(y, z1, d0)], [0, s, 0])
    }
    for (const [y, t] of [[a, 1], [b, -1]]) face(pale, [P(y, 0, -0.1), P(y, 0, hi ? 0.55 : 0.42), P(y, 7.5, hi ? 0.55 : 0.42), P(y, 7.5, -0.1)], [0, t, 0])
    const run = (p: Part, y0: number, y1: number, z0: number, z1: number, d0: number, d1: number) => { const m = Math.max(1, Math.round((y0 - y1) / (hi ? 6.5 : 30))), ys = steps(y1, y0, m); for (let i = 0; i < m; i++) box2(p, ys[i], ys[i + 1], z0, z1, d0, d1) }
    run(pale, a, b, 7.45, 7.95, -0.2, 0.85); run(pale, a, b, 7.95, 8.45, -0.2, 0.6)
    run(steel, a, b, 9.25, 9.4, 0.15, 0.35)
    for (let k = 0; k <= n; k += hi ? 1 : 3) { const y = a - k * w + (k === 0 ? -0.35 : k === n ? 0.35 : 0), big = k % 3 === 1 || !hi
      box2(pale, y - (big ? 0.7 : 0.26), y + (big ? 0.7 : 0.26), 8.45, big ? 9.34 : 9.55, -0.1, 0.5)
      if (big) { const c = P(y, 10.0, 0.2); blob(pale, c, 0.62, 0.5, 0.95) } }
    if (hi) for (let y = a - 0.5; y > b + 0.3; y -= 1.1) { const k = Math.round((a - y) / w); if (Math.abs(a - k * w + (k === 0 ? -0.35 : k === n ? 0.35 : 0) - y) > (k % 3 === 1 ? 0.84 : 0.4)) box2(steel, y - 0.06, y + 0.06, 8.45, 9.26, 0.18, 0.32) }
    function blob(p: Part, c: V3, rx: number, ry: number, rz: number) { // the weathered figure groups, as rounded masses
      const m = hi ? 7 : 4, L = hi ? [-0.95, -0.3, 0.5, 0.95] : [-0.9, 0.9], f = (l: number, k: number): V3 => { const q = Math.sqrt(1 - l * l) + 0.12, g = (2 * Math.PI * k) / m; return [c[0] + rx * q * Math.cos(g), c[1] + ry * q * Math.sin(g) * 1.2, c[2] + rz * l] }
      for (let i = 0; i + 1 < L.length; i++) for (let k = 0; k < m; k++) { const g = (2 * Math.PI * (k + 0.5)) / m; face(p, [f(L[i], k), f(L[i], k + 1), f(L[i + 1], k + 1), f(L[i + 1], k)], [Math.cos(g), Math.sin(g), 0]) }
      face(p, Array.from({ length: m }, (_, k) => f(L[L.length - 1], k)), UP)
    }
  }
  // further south: the concrete edge and parapet of platform 1 along Trankgasse
  { const q = WW.slice(9).concat([[-8.6, -238]]) as P2[]
    for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], o = unit([-(a[1] - b[1]), a[0] - b[0], 0]), s = o[0] < 0 ? 1 : -1, sh = (p: P2, e: number, z: number): V3 => [p[0] + o[0] * s * e, p[1] + o[1] * s * e, z]
      bar(steel, sh(a, 0.05, 7.95), sh(b, 0.05, 7.95), 0.7, 1.2, UP, true); if (hi) bar(steel, sh(a, 0.2, 9.55), sh(b, 0.2, 9.55), 0.12, 0.12, UP, true); else bar(steel, sh(a, 0.2, 9), sh(b, 0.2, 9), 0.12, 1.1, UP, true)
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (hi) for (const t of steps(0.02, 0.98, Math.round(L / 2.4))) { const p: P2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; bar(steel, sh(p, 0.2, 8.5), sh(p, 0.2, 9.5), 0.09, 0.09, [1, 0, 0]) }
      
      if (i < 2) { const k = Math.max(1, Math.round(L / 5)), m = (u: number): P2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u] // the passage under the platform, as dark recesses between the piers
        for (let j = 0; j < k; j++) face(steel, [sh(m((j + 0.12) / k), 0.08, 0), sh(m((j + 0.88) / k), 0.08, 0), sh(m((j + 0.88) / k), 0.08, 6), sh(m((j + 0.12) / k), 0.08, 6)], [o[0] * s, o[1] * s, 0]) }
      if (hi) for (const t of steps(0, 1, Math.max(2, Math.round(L / 5))).slice(0, -1)) { const p: P2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; bar(pale, sh(p, 0.1, 0), sh(p, 0.1, 7.4), 0.7, 0.3, [o[0] * s, o[1] * s, 0], false, 3) } }
  }

  const lit = (p: V3) => (p[2] > 18.75 && p[0] < -77 && p[0] > -78.5 && p[1] < -76 && p[1] > -114.5 ? 1 : 0)
  return [
    { part: green, material: finish('shed-green', 0x8a8c7a) as MaterialSpec },
    { part: steel, material: finish('station-steel', 0x717775) as MaterialSpec },
    { part: pale, material: { ...finish('station-grey', 0xbfbbb0), ...(hi ? { floodlight: lit } : {}) } as MaterialSpec },
    { part: brick, material: finish('station-brick', 0x9f7f55) as MaterialSpec },
    { part: win, material: { name: 'window', color: 0x55646b, roughness: 0.35 } as MaterialSpec },
    { part: red, material: finish('neon-red', 0xd9332c) as MaterialSpec },
  ]
}

/** Thin sans capitals on their centre lines, cap height 1, as on the roof of the hall; `gap` between letters. */
function word(text: string, gap: number, n = 5): { pen: Pen; w: number } {
  const all = new Pen()
  let u = 0
  const G: Record<string, [number, (p: Pen) => void]> = {
    H: [0.62, (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.62, 0]).lineTo([0.62, 1]).moveTo([0, 0.5]).lineTo([0.62, 0.5])],
    A: [0.74, (p) => p.moveTo([0, 0]).lineTo([0.37, 1]).lineTo([0.74, 0]).moveTo([0.13, 0.32]).lineTo([0.61, 0.32])],
    U: [0.6, (p) => p.moveTo([0, 1]).lineTo([0, 0.3]).cubicTo([0, -0.1], [0.6, -0.1], [0.6, 0.3], n).lineTo([0.6, 1])],
    P: [0.48, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.22, 1]).cubicTo([0.57, 1], [0.57, 0.46], [0.22, 0.46], n).lineTo([0, 0.46])],
    T: [0.6, (p) => p.moveTo([0, 1]).lineTo([0.6, 1]).moveTo([0.3, 1]).lineTo([0.3, 0])],
    B: [0.5, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.22, 1]).cubicTo([0.5, 1], [0.5, 0.53], [0.22, 0.53], n).lineTo([0, 0.53]).moveTo([0.22, 0.53]).cubicTo([0.6, 0.53], [0.6, 0], [0.22, 0], n).lineTo([0, 0])],
    N: [0.64, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.64, 0]).lineTo([0.64, 1])],
    O: [0.9, (p) => p.circle([0.45, 0.5], 0.45, 0.5, n * 2 + 4)],
    Ö: [0.9, (p) => { p.circle([0.45, 0.5], 0.45, 0.5, n * 2 + 4); p.moveTo([0.28, 1.16]).lineTo([0.28, 1.3]).moveTo([0.62, 1.16]).lineTo([0.62, 1.3]) }],
    F: [0.46, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.46, 1]).moveTo([0, 0.52]).lineTo([0.38, 0.52])],
    E: [0.46, (p) => p.moveTo([0.46, 0]).lineTo([0, 0]).lineTo([0, 1]).lineTo([0.46, 1]).moveTo([0, 0.52]).lineTo([0.38, 0.52])],
    C: [0.72, (p) => p.moveTo([0.72, 0.85]).cubicTo([0.45, 1.12], [0, 1], [0, 0.5], n).cubicTo([0, 0], [0.45, -0.12], [0.72, 0.15], n)],
    K: [0.56, (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.54, 1]).lineTo([0.04, 0.45]).lineTo([0.58, 0])],
    L: [0.42, (p) => p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.42, 0])],
    I: [0, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
    S: [0.46, (p) => p.moveTo([0.44, 0.86]).cubicTo([0.3, 1.06], [0, 1.02], [0, 0.76], Math.min(4, n)).cubicTo([0, 0.45], [0.47, 0.6], [0.47, 0.26], Math.min(4, n)).cubicTo([0.47, -0.05], [0.12, -0.06], [0, 0.15], Math.min(4, n))],
    W: [1, (p) => p.moveTo([0, 1]).lineTo([0.25, 0]).lineTo([0.5, 1]).lineTo([0.75, 0]).lineTo([1, 1])],
    R: [0.5, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.22, 1]).cubicTo([0.55, 1], [0.55, 0.48], [0.22, 0.48], n).lineTo([0, 0.48]).moveTo([0.24, 0.48]).lineTo([0.5, 0])],
    '4': [0.6, (p) => p.moveTo([0.6, 0.3]).lineTo([0, 0.3]).lineTo([0.5, 1]).lineTo([0.42, 0])],
    '7': [0.5, (p) => p.moveTo([0, 1]).lineTo([0.55, 1]).lineTo([0.2, 0])],
    '1': [0.25, (p) => p.moveTo([0, 0.8]).lineTo([0.25, 1]).lineTo([0.15, 0])],
  }
  for (const ch of text) {
    if (ch === ' ') { u += 0.5; continue }
    const p = new Pen(); G[ch][1](p); all.add(p, u); u += G[ch][0] + gap
  }
  return { pen: all, w: u - gap }
}

// DRAFT=1 skips the slow closing pass while the shape is being worked on
if (import.meta.main) for (const hi of process.env.LOW ? [false] : process.env.HIGH ? [true] : [false, true]) {
  const parts = build(hi), maxT = hi ? 38000 : 6400, maxB = hi ? 1490000 : 252500
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' }
  const count = () => parts.reduce((s, p) => s + p.part.triangles, 0), before = count(), size = writeGlb('Köln Hauptbahnhof', parts, extras).length
  if (!process.env.DRAFT) closeUp(parts, roomFor(before, maxT, size, maxB))
  const glb = writeGlb('Köln Hauptbahnhof', parts, extras)
  await Bun.write(new URL(`../models/${ID}${hi ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(hi ? 'detail' : 'low', before, size, '->', count(), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
