/**
 * Cameron Indoor Stadium, Duke University, Durham, North Carolina (Julian
 * Abele of Horace Trumbauer's office, 1940; the Rubenstein Pavilion at the
 * south end, 2016): procedural, CC0-1.0, no textures.
 * bun generators/dur-cameron-indoor.ts writes both levels.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 29.8, the
 * hall's long axis; +y is the plaza front (north-north-east), +x the
 * Krzyzewskiville side. Origin: the centroid of the nodes of OSM
 * way/625303119 (-78.94234, 35.99734). z = 0 is the lowest ground the
 * building touches, at the south end; the north plaza is GN = 3.4 (terrain,
 * z13, the finest there is here). `elevation` is 0.
 *
 * What makes it read as itself: a long low hall of dark Duke stone with
 * cut-off corners, whose ends step up twice to a battlemented middle; tall
 * paired windows in pale limestone frames under flattened points; four
 * pointed doors in a low porch; a broad white roof with the big grey air
 * plants on its aisles.
 *
 * Evidence
 * - OpenStreetMap (ODbL): way/625303119, the plan. It lacks the north porch,
 *   which the aerial shows (x -10.9 to 5.6, 3.4 deep).
 * - NC OneMap orthophotos, latest, 2016-19 and 2012-15 ("NC OneMap terms:
 *   free and unrestricted use"),
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *   roofs, air plants, the north porch, the pavilion's plan, shadow lengths.
 * - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/) and Flickr:
 *   C1 File:Cameron_indoor.jpg, Gregw824, CC BY-SA 3.0 (north front, 2002)
 *   C2 File:CameronIndoor.jpg, self, public domain (north-east corner, 2006)
 *   C3 File:Mascot_by_K-ville_sign.jpg, Bluedog423, public domain (east side and wing, 2006)
 *   C4 File:Cameron_Indoor_Stadium_north_entrance_(7792868).jpg, monsieuricon, CC BY-SA 2.0 (the porch, 2005)
 *   C5 "Lonely Cameron Crazy", psinderbrand, CC BY 2.0, https://www.flickr.com/photos/26491899@N04/32568568133/ (the four doors)
 *   C6 "Cameron Indoor Stadium 2017-07-14 (9)", kiskadee_3, CC BY 2.0,
 *      https://www.flickr.com/photos/kiskadee_3/24061940108/ (the name sign, the pavilion's stone and window)
 *   C7 File:Duke_sports_venues,_Chanticleer_1952_page_214.jpg, public domain (both roofs and the old south front from the air)
 * - Look-only: the Beck Group's project page (two views of the pavilion). They
 *   agree with what is drawn; its tall glazed bay on the east is seen only
 *   there, so it is left out.
 *
 * Heights: two cameras solved on the hall's corners, C1 (rms 2 px) and C2
 * (5 px), over the north plaza: aisle parapet 13.0, raised ends 15.1, middle
 * 16.5, porch 6.0, window heads and sills within 0.3 m of each other. The
 * raised end's shadow in the aerial gives 15.2. The air plants are 3.6 over
 * the parapet (C2). The pavilion's top, 14.2 over its own ground, is from its
 * shadow alone (about 1 m).
 * Estimated: the roof levels behind the parapets, the east wing's height
 * (C3), the pavilion's windows and doors, which repeat the hall's own south
 * front as C7 shows it before the pavilion covered it. The south half of the
 * east side mirrors the north half. No photo shows the west side: plain.
 *
 * Lettering goes beyond STYLE.md "Famous signs", as the user asked: the
 * name sign on the south lawn, in the detail model, without its street address.
 * Left out: the two shields
 * between the doors (letters 8 cm high), lanterns, event banners.
 * Night: windows glow. Nothing here is bare metal.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { prism, quad, type XY } from './dc-nationals-park'
import { block, panel, writeLod } from './clt-stadium-kit'
import { word, type Face } from './dur-wallace-wade'

const GN = 3.4, LOW = GN + 13, MID = GN + 15.1, TOP = GN + 16.5, PAV = 14.2

async function build(D: boolean) {
  const stone = new Part(), lime = new Part(), roof = new Part(), win = new Part(), oak = new Part(), navy = new Part()
  const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]
  type Side = { a: XY; b: XY } // a wall walked with its outside on the right
  const at = (w: Side, s: number, z: number, o: number): V3 => { const L = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]), u: XY = [(w.b[0] - w.a[0]) / L, (w.b[1] - w.a[1]) / L]; return [w.a[0] + u[0] * s + u[1] * o, w.a[1] + u[1] * s - u[0] * o, z] }
  /** A convex flat shape on a wall. */
  const shape = (p: Part, w: Side, pts: XY[], o: number) => { const n = at(w, 0, 0, 1), m = at(w, 0, 0, 0), h: V3 = [n[0] - m[0], n[1] - m[1], 0]; for (let i = 1; i + 1 < pts.length; i++) quad(p, [pts[0], pts[i], pts[i + 1], pts[i + 1]].map(([s, z]) => at(w, s, z, o)), h) }
  /** The hall's window: a limestone frame under a flattened point, one light or two with a panel between. */
  const gothic = (w: Side, s: number, wd: number, foot: number, apex: number, lights: [number, number][]) => {
    const h = wd / 2, sh = apex - wd * 0.36
    shape(lime, w, [[s - h, foot], [s + h, foot], [s + h, sh], [s + h * 0.5, apex - wd * 0.14], [s, apex], [s - h * 0.5, apex - wd * 0.14], [s - h, sh]], 0.05)
    for (const [z0, z1] of lights) {
      shape(win, w, [[s - h + 0.22, z0], [s + h - 0.22, z0], [s + h - 0.22, z1], [s - h + 0.22, z1]], 0.09)
      if (D) { shape(lime, w, [[s - 0.05, z0], [s + 0.05, z0], [s + 0.05, z1], [s - 0.05, z1]], 0.12); const k = Math.max(1, Math.round((z1 - z0) / 1.1)); for (let i = 1; i < k; i++) { const z = z0 + ((z1 - z0) * i) / k; shape(lime, w, [[s - h + 0.22, z - 0.05], [s + h - 0.22, z - 0.05], [s + h - 0.22, z + 0.05], [s - h + 0.22, z + 0.05]], 0.12) } }
    }
  }
  const square = (w: Side, s: number, wd: number, z0: number, z1: number) => {
    shape(lime, w, [[s - wd / 2 - 0.22, z0 - 0.22], [s + wd / 2 + 0.22, z0 - 0.22], [s + wd / 2 + 0.22, z1 + 0.22], [s - wd / 2 - 0.22, z1 + 0.22]], 0.05)
    shape(win, w, [[s - wd / 2, z0], [s + wd / 2, z0], [s + wd / 2, z1], [s - wd / 2, z1]], 0.09)
  }
  /** The parapet's pale coping, cut by the battlements' narrow gaps in the detail model. */
  const coping = (l: XY[], z: number, t = 0.7) => {
    for (let i = 0; i + 1 < l.length; i++) {
      const [a, b] = [l[i], l[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
      const P = (s: number, o: number): XY => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o]
      quad(lime, [v3(P(0, 0), z), v3(P(L, 0), z), v3(P(L, 0.1), z), v3(P(0, 0.1), z)], [0, 0, -1])
      const bit = (s0: number, s1: number) => prism([[s0, 0.1], [s0, -t], [s1, -t], [s1, 0.1]].map(([s, o]) => P(s, o)).reverse(), z, z + 0.32, lime, lime)
      const k = D ? Math.max(1, Math.round(L / 3.2)) : 1
      for (let j = 0; j < k; j++) bit((L * j) / k + (j ? 0.24 : 0), (L * (j + 1)) / k - (j < k - 1 ? 0.24 : 0))
    }
  }
  /** Parapet walls seen from the roof side. */
  const back = (l: XY[], z0: number, z1: number, t = 0.7) => { for (let i = 0; i + 1 < l.length; i++) { const w = { a: l[i], b: l[i + 1] }, L = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]), n = at(w, 0, 0, -1), m = at(w, 0, 0, 0); quad(stone, [at(w, 0, z0, -t), at(w, L, z0, -t), at(w, L, z1, -t), at(w, 0, z1, -t)], [n[0] - m[0], n[1] - m[1], 0]) } }

  // ---- the hall: one stone body, the roofs stepping up to the middle
  const W = -30.5, E = 24.2, N = 61.2, S = -18.5
  const PLAN: XY[] = [[-25.3, S], [20.3, S], [E, -14.6], [E, 57.3], [20.3, N], [-25.3, N], [-29.2, 57.2], [W, 57], [W, -10], [-29.2, -10], [-29.2, -14.6]]
  prism(PLAN, 0, LOW, stone, null)
  for (const l of [[[-25.3, S], [20.3, S], [E, -14.6], [E, 57.3], [20.3, N], [-25.3, N], [-29.2, 57.2], [-29.2, -14.6]], [[W, -10], [-29.2, -10], [-29.2, 57], [W, 57]]] as XY[][]) for (let i = 1; i + 1 < l.length; i++) quad(roof, [l[0], l[i], l[i + 1], l[i + 1]].map((p) => v3(p, LOW - 1)), [0, 0, 1])
  coping([[13.9, S], [20.3, S], [E, -14.6], [E, 57.3], [20.3, N], [13.9, N]], LOW)
  coping([[-18.5, N], [-25.3, N], [-29.2, 57.2], [W, 57], [W, -10], [-29.2, -10], [-29.2, -14.6], [-25.3, S], [-18.5, S]], LOW)
  back([[13.9, S], [20.3, S], [E, -14.6], [E, 57.3], [20.3, N], [13.9, N]], LOW - 1, LOW); back([[-18.5, N], [-25.3, N], [-29.2, 57.2], [W, 57], [W, -10], [-29.2, -10], [-29.2, -14.6], [-25.3, S], [-18.5, S]], LOW - 1, LOW)
  // The main span: a very low gable over the middle, a step down either side, louvres in the steps.
  const span = (x0: number, x1: number, z: number) => prism([[x0, S + 1.2], [x1, S + 1.2], [x1, N - 1], [x0, N - 1]], LOW - 1, z, roof, roof)
  span(-19.2, 13.5, MID - 1)
  { const y0 = S + 1.2, y1 = N - 1, z0 = MID - 0.5, z1 = TOP - 0.7, m = -2.9, x0 = -11.3, x1 = 5.5
    prism([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], MID - 1, z0, roof, null)
    quad(roof, [[x0, y0, z0], [m, y0, z1], [m, y1, z1], [x0, y1, z0]], [0, 0, 1]); quad(roof, [[m, y0, z1], [x1, y0, z0], [x1, y1, z0], [m, y1, z1]], [0, 0, 1])
    for (const [y, d] of [[y0, -1], [y1, 1]]) quad(roof, [[x0, y, z0], [x1, y, z0], [m, y, z1], [m, y, z1]], [0, d, 0]) }
  // The stepped ends stand as thick walls above the roofs.
  for (const d of [1, -1]) {
    const y = d > 0 ? N : S, z0 = d > 0 ? 0 : 8
    const slab = (x0: number, x1: number, o: number, z: number) => {
      const y0 = y + d * o, y1 = y - d * 1.4
      block(stone, x0, Math.min(y0, y1), x1, Math.max(y0, y1), z0, z, lime)
      const l: XY[] = d > 0 ? [[x1, y0], [x0, y0]] : [[x0, y0], [x1, y0]]
      if (D) coping(l, z, 1.4)
    }
    const lift = D ? 0 : 0.32
    slab(-18.5, 13.9, 0.45, MID + lift); slab(-10.9, 5.8, 0.8, TOP + lift)
  }
  // Air plants on the aisles, a small hatch near each corner.
  for (const [x0, x1] of [[-27.3, -23.2], [17.6, 21.6]]) for (const y of [-9.8, 37.2]) {
    block(roof, x0, y, x1, y + 14.8, LOW - 1, LOW + 3.6)
    if (D) { const e: Side = x0 > 0 ? { a: [x1, y], b: [x1, y + 14.8] } : { a: [x0, y + 14.8], b: [x0, y] }; panel(navy, e.a, e.b, x0 > 0 ? 11.6 : 0.4, x0 > 0 ? 14.4 : 3.2, LOW + 0.6, LOW + 3.2, 0.05) }
  }
  if (D) for (const [x, y] of [[20, 57], [-26, 57], [20, -14], [-26, -14]]) block(roof, x - 0.9, y - 0.9, x + 0.9, y + 0.9, LOW - 1, LOW + 0.6)

  // ---- windows. Wall positions from C1 and C2; `front` walks a north or south wall by x.
  const front = (y: number, north: boolean) => { const w: Side = north ? { a: [30, y], b: [-40, y] } : { a: [-40, y], b: [30, y] }; return { w, s: (x: number) => (north ? 30 - x : x + 40) } }
  /** One stepped front: pairs outside, single, pair and single in the middle; z is the front's ground. */
  const facade = (north: boolean, yRaised: number, yMid: number, g: number, k: number) => {
    const r = front(yRaised, north), m = front(yMid, north), up: [number, number] = [g + 9.8 * k, g + 11.8 * k], dn: [number, number] = [g + 5.2 * k, g + 7.9 * k]
    for (const x of [10.5, 8.2, -13.2, -15.5]) gothic(r.w, r.s(x), 1.5, dn[0] - 0.3, up[1] + 0.8, [dn, up])
    for (const x of [3.4, -8.5]) gothic(m.w, m.s(x), 1.4, g + 6.2, up[1] + 0.7, [[g + 6.3, dn[1]], up])
    for (const x of [-1.45, -3.7]) gothic(m.w, m.s(x), 1.5, g + 6.2, up[1] + 1.3, [[g + 6.3, dn[1]], [up[0] - 0.2, up[1] + 0.5]])
  }
  facade(true, N + 0.45, N + 0.8, GN, 1)
  const nf = front(N, true), sf = front(S, false)
  for (const x of [17.3, -21.9]) { gothic(nf.w, nf.s(x), 1.9, GN + 2.8, GN + 8.9, [[GN + 5.3, GN + 8.2]]); gothic(sf.w, sf.s(x), 1.9, GN + 2.8, GN + 8.9, [[GN + 5.3, GN + 8.2]]) }
  for (const [a, b] of [[[E, 57.3], [20.3, N]], [[20.3, S], [E, -14.6]], [[-25.3, N], [-29.2, 57.2]], [[-29.2, -14.6], [-25.3, S]]] as [XY, XY][]) {
    const w = { a, b }, c = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
    gothic(w, c, 2.2, GN + 2.8, GN + 8.9, [[GN + 5.3, GN + 8.2]]); square(w, c, 1.4, GN + 10.2, GN + 11.6)
  }
  const es: Side = { a: [E, -14.6], b: [E, 57.3] }
  for (const y of [54.3, 50.4, 46.6, 42.8, 39, 35.1, 32.8]) for (const q of [y, 42.8 - y]) gothic(es, q + 14.6, 1.7, GN + 2.8, GN + 9.1, [[GN + 5.4, GN + 8.3]])
  for (const y of [50.4, 46.6, 42.8, 35.1, 32.8]) for (const q of [y, 42.8 - y]) square(es, q + 14.6, 1, GN + 10.6, GN + 12)
  if (D) for (const y of [54.3, 50.4]) for (const q of [y, 42.8 - y]) square(es, q + 14.6, 1.1, GN + 0.6, GN + 2.2)

  /** A porch of four pointed doors with a battlemented parapet, raised in the middle. */
  const porch = (north: boolean, y0: number, y1: number, g: number, h: number) => {
    const b = Math.min(y0, y1), t = Math.max(y0, y1), X0 = -10.9, X1 = 5.6, m = -2.65
    block(stone, X0, b, X1, t, 0, g + h - 0.32, roof)
    const l: XY[] = north ? [[X1, b], [X1, t], [X0, t], [X0, b]] : [[X0, t], [X0, b], [X1, b], [X1, t]]
    coping(l, g + h - 0.32, 0.5)
    const f = front(y1, north)
    block(lime, m - 2.6, north ? t - 0.5 : b - 0.12, m + 2.6, north ? t + 0.12 : b + 0.5, g + h, g + h + 0.4)
    for (const x of [-6.05, -1.65, 1.65, 6.05]) {
      const s = f.s(m + x), arch = (w: number, spring: number, apex: number, foot: number): XY[] => { const h2 = w / 2, r = apex - spring, R = (h2 * h2 + r * r) / (2 * h2), e = Math.asin(r / R), k = D ? 5 : 2, side = (d: number): XY[] => Array.from({ length: k + 1 }, (_, i): XY => { const t = (e * i) / k; return [s + d * (h2 - R + R * Math.cos(t)), spring + R * Math.sin(t)] }); return [[s - h2, foot], [s + h2, foot], ...side(1), ...side(-1).reverse().slice(1)] }
      shape(lime, f.w, arch(3.1, 2.5 + g, 4.55 + g, g), 0.05)
      shape(win, f.w, arch(2.1, 2.5 + g, 3.85 + g, g + 2.55), 0.09)
      shape(oak, f.w, [[s - 1.05, g], [s + 1.05, g], [s + 1.05, g + 2.5], [s - 1.05, g + 2.5]], 0.09)
      if (D) { shape(lime, f.w, [[s - 0.03, g], [s + 0.03, g], [s + 0.03, g + 2.5], [s - 0.03, g + 2.5]], 0.12); for (const o of [-0.7, -0.35, 0, 0.35, 0.7]) shape(oak, f.w, [[s + o - 0.04, g + 2.5], [s + o + 0.04, g + 2.5], [s + o + 0.04, g + 3.55 - Math.abs(o) * 0.7], [s + o - 0.04, g + 3.55 - Math.abs(o) * 0.7]], 0.12) }
    }
  }
  porch(true, N, 65.1, GN, 6)

  // ---- the pale east wing, with the hall's windows
  { const X0 = E, X1 = 30.7, Y0 = 11.5, Y1 = 31.1, z = LOW - 0.6, g = GN - 0.6
    block(lime, X0, Y0, X1, Y1, 0, z, roof)
    const e: Side = { a: [X1, Y0], b: [X1, Y1] }
    for (const s of [3.4, 7.7, 12, 16.3]) { shape(win, e, [[s - 0.6, g + 3.6], [s + 0.6, g + 3.6], [s + 0.6, g + 8], [s, g + 8.7], [s - 0.6, g + 8]], 0.05); shape(win, e, [[s - 0.5, g + 10.4], [s + 0.5, g + 10.4], [s + 0.5, g + 12], [s - 0.5, g + 12]], 0.05) }
    for (const w of [{ a: [X1, Y1], b: [X0, Y1] }, { a: [X0, Y0], b: [X1, Y0] }] as Side[]) { shape(win, w, [[2.1, g + 3.6], [4.4, g + 3.6], [4.4, g + 8], [3.25, g + 8.9], [2.1, g + 8]], 0.05); shape(win, w, [[2.5, g + 10.4], [4, g + 10.4], [4, g + 12], [2.5, g + 12]], 0.05) }
  }

  // ---- the Rubenstein Pavilion over the old south front
  { const X0 = -18.8, X1 = 13.9, Y0 = -40.2, Y1 = S, B: XY[] = [[X0, Y1], [X0, Y0], [X1, Y0], [X1, Y1]]
    prism([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], 0, PAV - 0.32, stone, null)
    prism([[X0 + 0.7, Y0 + 0.7], [X1 - 0.7, Y0 + 0.7], [X1 - 0.7, Y1], [X0 + 0.7, Y1]], PAV - 1.4, PAV - 1.3, roof, roof)
    coping(B, PAV - 0.32); back(B, PAV - 1.3, PAV - 0.32)
    block(stone, -10.9, Y0 - 0.35, 5.8, Y0 + 1.4, 0, PAV + (D ? 0.9 : 1.2), lime)
    if (D) coping([[-10.9, Y0 - 0.35], [5.8, Y0 - 0.35]], PAV + 0.9, 1.7)
    facade(false, Y0, Y0 - 0.35, 0.3, 0.92)
    const f = front(Y0, false); for (const x of [10.5, 8.2, -13.2, -15.5]) square(f.w, f.s(x), 1.3, 1.4, 3.7)
    porch(false, Y0, -42.9, 0.3, 6)
    for (const [x0, x1] of [[-10.4, -3.2], [0, 7.2]]) block(roof, x0, -24, x1, -20.4, PAV - 1.3, PAV + 0.4)
    // The name sign in the bed beside the doors.
    if (D) {
      const y = -43.6, x0 = -16.6, x1 = -14.4, z = 0.3, w: Side = { a: [x0, y - 0.05], b: [x1, y - 0.05] }
      for (const x of [x0 - 0.07, x1 + 0.07]) block(navy, x - 0.09, y - 0.1, x + 0.09, y + 0.1, 0, z + 2.2)
      block(navy, x0, y - 0.05, x1, y + 0.05, z + 0.6, z + 2.15, navy, true); block(navy, x0 + 0.33, y - 0.05, x1 - 0.33, y + 0.05, z + 2.15, z + 2.45)
      const face: Face = { stem: 0.16, thin: 0.08, serif: 0.06, over: 0.07 }, put = (u: number, v: number, o: number): V3 => [x0 + u, y - 0.05 - o, v]
      word(lime, 'CAMERON', face, 0.6, 1.62, z + 1.57, 0.15, put, 0.012, 4); word(lime, 'INDOOR STADIUM', face, 0.17, 2.03, z + 1.32, 0.15, put, 0.012, 4)
      word(lime, 'Duke', face, 0.86, 1.34, z + 2.13, 0.16, put, 0.012, 4); shape(lime, w, [[0.58, z + 1.99], [1.62, z + 1.99], [1.62, z + 2.01], [0.58, z + 2.01]], 0.012)
      const rim: XY[] = [[0.06, z + 0.66], [2.14, z + 0.66], [2.14, z + 2.09], [1.81, z + 2.09], [1.81, z + 2.39], [0.39, z + 2.39], [0.39, z + 2.09], [0.06, z + 2.09]]
      rim.forEach((p, i) => { const q = rim[(i + 1) % rim.length], h = 0.008, a = Math.min(p[0], q[0]) - h, b = Math.max(p[0], q[0]) + h, c = Math.min(p[1], q[1]) - h, d = Math.max(p[1], q[1]) + h; shape(lime, w, [[a, c], [b, c], [b, d], [a, d]], 0.012) })
    }
  }
  await writeLod('dur-cameron-indoor', 'Cameron Indoor Stadium', [
    { part: stone, material: finish('duke-stone', 0xac9f89) },
    { part: lime, material: finish('limestone', 0xe9dfc9) },
    { part: roof, material: finish('cis-roof', 0xc9ced1) },
    { part: win, material: PALETTE.window },
    { part: oak, material: finish('oak', 0xb98a56) },
    { part: navy, material: finish('cis-navy', 0x4a5570) },
  ], {}, D)
}

if (import.meta.main) { await build(false); await build(true) }
