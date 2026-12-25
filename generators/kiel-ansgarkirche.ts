/**
 * Ansgarkirche, Holtenauer Strasse 89, Kiel (Juergen Kroeger, 1901-1903; rebuilt
 * after the war). Low and detail GLB.
 *
 *   bun generators/kiel-ansgarkirche.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM
 * way/19052873 and its parts (ODbL); Wikimedia Commons:
 *   "Ansgarkirche 2023.jpg", Michael Brandtner, CC BY 4.0 (south-east; the newest)
 *   "Ansgarkirche msu-2018-1987.jpg", Matthias Suessen, CC BY-SA 4.0 (south-east)
 *   Ruediger Stehn, CC BY-SA 2.0: "St. Ansgarkirche Kiel 13 (19665518521)" (front),
 *   "Kiel 26", "21", "20" (south side), "25", "18" (turret), "09" (portal), "02"
 *   (north aisle), "15", "Ansgarkirche Kiel (27)" (north, 2019), "Nebeneingang".
 *
 * Measured from LoD2/OSM: plan, nave eaves 16.2 and ridge 28.1, choir 16.8/25.6,
 * aisle roofs, tower plan and eaves 33.3. Measured in the two solved south-east
 * photos: every window, string, step of the gable, clock, belfry, ball 57.9 and
 * cock 61. No published height of the tower was found. Heights below are above
 * 25.8 m (LoD2's zero); B is taken off at the end. The portal's steps are laid 0.7 m
 * longer than they look so that they stay above the map's smoothed terrain.
 * Estimated: depths of recesses, the tower's hidden north and west sides (like the
 * others), the north aisle's east bay, the size of the steps.
 * Not seen in any licensed photo and left plain: the choir's west wall.
 * Colours: Suessen 2018 and Brandtner 2023 agree: orange-red pantiles, dark slate on
 * spire and turret, black-green glazed sills and strings, light green copper on caps.
 *
 * Features: corner tower with four clocks, white blind lancets and flared octagonal
 * slate spire; stepped east gable with seven white slits between piers; great blind
 * rose; row of six keyhole windows; three white arcades; deep gabled portal over wide
 * steps; round stair turret with slate cone; steep nave with raking buttresses, triple
 * windows in white reveals and white arch frieze; low aisles; stepped-back choir.
 * Tones short: one dark grey-green slate also serves for the glazed sills and strings
 * (near black-green in the photos), the oak doors, the louvres and the granite steps;
 * the gilt cock has the roof tiles' colour. The painted portal is a white field with a
 * green bishop under a green archivolt.
 * Left out: the link to the parish hall (OSM way/937830304, stays as it is), terrace
 * wall, railings, notice boards, lightning rods.
 *
 * Frame: x along the nave, bearing 16.4, anchor 10.13287 E 54.33557 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type P2, type Face, type Hole, face, faceAB, pt, wall, rect, circle, arch, plate, box, bar, profile, slab, solid, ngon, ball, finishModel } from './kiel-nikolaikirche'

const B = 0.7 // the model's y = 0 in LoD2 heights
const YR = 0.3, RIDGE = 28.1, SL = 1.451, YS = -7.9, YN = 8.5 // nave: ridge line, slope, walls
const XW = -13.2, XE = 14.7
const TX = 11.95, TY = -8.2, TH = 3.05, UH = 2.87 // tower: middle, half widths below and above
const T = 0.35
const roofZ = (y: number) => RIDGE - SL * Math.abs(y - YR)

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), slate = new Part(), white = new Part(), green = new Part(), win = new Part()
  const K = detail ? 7 : 3, k = detail ? 4 : 2
  const blind = (ring: P2[], back = white, depth = 0.14): Hole => (detail ? { ring, depth, side: back === white ? brick : back, back } : { ring, depth: 0, back })
  /** A window: white splayed reveal, sloping green sill, glass. */
  const splay = (c: number, h: number, z0: number, zs: number, R: number, g: number, rise0: number, d: number, kk = K, bars?: Hole[]): Hole => ({
    ring: arch(c, h, z0, zs, R, kk), to: arch(c, g, z0 + rise0, zs, R - (h - g), kk), depth: d, side: (i) => (i === 0 ? slate : white), back: win, holes: bars })
  const string = (p: Part, f: Face, s0: number, s1: number, z: number, d = 0.16, h = 0.26) =>
    profile(p, f, s0, s1, [[-0.05, z - h], [d, z - h], [d, z - h * 0.3], [-0.05, z + d]], (i) => (i === 3 ? null : p))
  const ring = (o: P2[], i: P2[]) => ({ o, i })

  const mark = (t: string) => { if (process.env.COUNT) console.log(t, [brick, tile, slate, white, green, win].map((q) => q.triangles).join(' ')) }
  // ---- nave
  const S = face(0, YS, 0, -1), N = face(0, YN, 0, 1), E = face(XE, 0, 1, 0)
  const under = (y: number) => roofZ(y) - T / 2
  /** The triple window of a bay: a tall light between two shorter ones, and two keyholes above. */
  const triple = (c: number, all = true): Hole[] => [
    splay(c, 0.93, 9.6, 13.35, 1.3, 0.72, 0.5, 0.34, detail ? 7 : 2),
    ...(all ? [-1.85, 1.85] : [-1.85]).flatMap((q): Hole[] => [splay(c + q, 0.64, 9.6, 12.2, 0.85, 0.46, 0.45, 0.34, detail ? 4 : 1),
      ...(detail ? [blind([[c + q - 0.09, 14.2], [c + q + 0.09, 14.2], [c + q + 0.12, 14.42], ...Array.from({ length: 9 }, (_, i): P2 => { const a = -0.9 + (i * (Math.PI + 1.8)) / 8; return [c + q + 0.27 * Math.cos(a), 14.68 + 0.27 * Math.sin(a)] }), [c + q - 0.12, 14.42]])] : [blind(circle(c + q, 14.65, 0.3, 4))])]),
  ]
  const frieze = (a: number, b: number): Hole[] => { const n = Math.round((b - a) / (detail ? 0.655 : 1.35)), w = (b - a) / n; return Array.from({ length: n }, (_, i) => blind(arch(a + (i + 0.5) * w, Math.min(w * 0.33, 0.3), 15.02, 15.12, Math.min(w * 0.37, 0.36), detail ? 3 : 1), white, 0.12)) }
  const bay = [-7.5, -0.87, 5.78]
  wall(brick, S, rect(XW, 9, B, under(YS)), [...triple(bay[0]), ...triple(bay[1]), ...triple(bay[2], false), ...frieze(XW + 0.6, 8.6)])
  wall(brick, N, rect(-14.69, -XW, B, under(YN)), [...bay.flatMap((c) => triple(-c)), ...frieze(-14.0, -XW - 0.6)])
  if (detail) for (const [f, g] of [[S, 1], [N, -1]] as [Face, number][]) {
    for (const c of bay) for (const q of [-1, 1]) if (g < 0 || c < 5 || q < 0) { // the brick shafts between the lights
      const p = pt(f, g * c + q * 1.07, 0, 0.02); solid(brick, [ngon(p[0], p[1], 9.6, 0.15, 6), ngon(p[0], p[1], 12.35, 0.13, 6), ngon(p[0], p[1], 12.5, 0.2, 6), ngon(p[0], p[1], 12.65, 0.2, 6)]) }
  }
  for (const f of [S, N]) box(brick, f, f === S ? XW : -14.4, f === S ? 8.9 : -XW, 15.5, 15.7, 0.1)
  { const e = 0.32
    for (const q of [-1, 1]) { const y = q < 0 ? YS - e : YN + e; slab(tile, q < 0 ? [[XW, y, roofZ(y)], [XE - 0.3, y, roofZ(y)], [XE - 0.3, YR, RIDGE], [XW, YR, RIDGE]] : [[XE - 0.3, y, roofZ(y)], [XW, y, roofZ(y)], [XW, YR, RIDGE], [XE - 0.3, YR, RIDGE]], T, [0]) }
    if (detail) bar3(slate, [XW + 0.2, YR, RIDGE + 0.02], [XE - 0.3, YR, RIDGE + 0.02], 0.16) }
  if (detail) for (const [y, xs] of [[-1, [-9.5, -2.5, 4]], [1, [-9.5, -2.5, 4.5]]] as [number, number[]][]) for (const x of xs) { // little three-cornered vents
    const yo = YR + y * 5.75, z = roofZ(yo), yi = YR + y * 4.9, zi = roofZ(yi), a: V3 = [x - y * -0.4, yo, z - 0.02], b: V3 = [x + y * -0.4, yo, z - 0.02], t: V3 = [x, yo, z + 0.75], r: V3 = [x, YR + y * (5.75 - 0.75 / SL), z + 0.75]
    void yi; void zi; slate.tri(a, b, t); slate.tri(b, r, t); slate.tri(a, t, r) }

  mark('before west gable and choir'); // ---- west gable and choir
  {
    const W = face(XW, 0, -1, 0), g = (d: number, y0: number, y1: number): P2[] => [[-y1, B], [-y0, B], [-y0, roofZ(y0) + d], [-YR, RIDGE + d * 1.1], [-y1, roofZ(y1) + d]]
    plate(brick, W, g(0.45, YS - 0.25, YN + 0.25), 0.1, -0.35)
    wall(brick, face(XW + 0.35, 0, 1, 0), [[YS - 0.25, 15.4], [YN + 0.25, 15.4], [YN + 0.25, roofZ(YN + 0.25) + 0.45], [YR, RIDGE + 0.5], [YS - 0.25, roofZ(YS - 0.25) + 0.45]])
    for (const q of [-1, 1]) { const y = q < 0 ? YS - 0.35 : YN + 0.35; bar3(slate, [XW + 0.12, y, roofZ(y) + 0.52], [XW + 0.12, YR, RIDGE + 0.58], 0.4, 0.09)
      for (const f of [face(XW + 0.12, q < 0 ? YS - 0.2 : YN + 0.2, 0, q)]) box(brick, f, -0.32, 0.32, 15.2, 17.3, 0.3, -0.72) }
    const h = 5.85, e = 16.8, r = 25.6, X = -17.45, z = (d: number) => r - (Math.abs(d) * (r - e)) / h
    const F = face(X, YR, -1, 0)
    wall(brick, face(0, YR - h, 0, -1), rect(X, XW, B, e - 0.1)); wall(brick, face(0, YR + h, 0, 1), rect(-XW, -X, B, e - 0.1))
    plate(brick, F, [[-h, B], [h, B], [h, e + 0.35], [0, r + 0.45], [-h, e + 0.35]], 0, -0.4)
    wall(brick, face(X + 0.4, YR, 1, 0), [[-h, e - 0.5], [h, e - 0.5], [h, e + 0.35], [0, r + 0.45], [-h, e + 0.35]])
    for (const q of [-1, 1]) {
      const y = YR + q * (h + 0.35), zo = z(h + 0.35), a: V3[] = [[X + 0.3, y, zo], [XW, y, zo], [XW, YR, r], [X + 0.3, YR, r]]
      slab(tile, q < 0 ? a : [a[1], a[0], a[3], a[2]], T, detail ? [0, 1, 3] : [0])
      bar3(slate, [X + 0.18, YR + q * (h + 0.12), e + 0.3], [X + 0.18, YR, r + 0.52], 0.32, 0.09)
      // diagonal buttress
      const c = Math.SQRT1_2, D = face(X + 0.2, YR + q * (h - 0.2), -c, q * c), P: P2[] = [[-0.7, B], [1.35, B], [1.35, 9.2], [0.85, 10], [0.85, 13.6], [-0.05, 15], [-0.7, 15]]
      profile(brick, D, -0.5, 0.5, P, (i) => (i === 0 || i === 6 ? null : i === 2 || i === 4 ? slate : brick))
    }
  }

  mark('before raking buttresses'); // ---- raking buttresses over the aisles
  const rake: P2[] = [[-0.05, B], [2.2, B], [2.2, 6.95], [0.78, 11.2], [0.78, 13.75], [-0.05, 14.85]]
  for (const f of [S, N]) for (const x of f === S ? [-10.8, -4.2, 2.45] : [-10.8, -4.3, 2.4, 9.1]) {
    const s = f === S ? x : -x
    profile(brick, f, s - 0.48, s + 0.48, rake, (i) => (i === 0 || i === 5 ? null : i === 4 ? slate : brick))
    if (detail) box(slate, f, s - 0.55, s + 0.55, 6.75, 6.98, 2.29, 2.0)
  }

  mark('before aisles'); // ---- aisles
  const AS = -9.6, AN = 10.1, AH = 7.35, AT = 9.4
  /** Pointed lights side by side with white spandrels between their heads. */
  const lights = (c: number, n: number): Hole[] => Array.from({ length: n }, (_, i) => c + (i - (n - 1) / 2) * 0.94).flatMap((x, i): Hole[] => [
    splay(x, 0.37, 3.4, 5.15, 0.62, 0.25, 0.5, 0.35, detail ? 4 : 1), ...(detail && i < n - 1 ? [blind([[x + 0.47, 5.12], [x + 0.71, 5.68], [x + 0.23, 5.68]], white, 0.08)] : [])])
  {
    const fS = face(0, AS, 0, -1), fN = face(0, AN, 0, 1)
    wall(brick, fS, rect(-10.7, 9, B, AH - 0.1), [...lights(bay[0], 4), ...lights(bay[1], 4), ...lights(5.6, 3)])
    wall(brick, fN, rect(-9.7, 10.7, B, AH - 0.1), bay.flatMap((c) => lights(-c, 4)))
    // the west bays, a little forward, the south one with the side door
    const wS = face(0, AS - 0.5, 0, -1), wN = face(0, AN + 0.5, 0, 1), wx = -15.2
    const dr = (R: number, h: number, z0: number) => arch(-13.05, h, z0, 4.7, R, K)
    wall(brick, wS, rect(wx, -10.6, B, AH - 0.35), [{ ring: dr(1.3, 1.1, 2.45), depth: 0.3, side: brick, back: brick, holes: [{ ring: dr(1.1, 0.9, 2.53), depth: 0.35, side: brick, back: slate, holes: detail ? [{ ring: rect(-13.08, -13.02, 2.6, 5.2), depth: 0.05, back: slate }] : [] }] }])
    wall(brick, wN, rect(10.5, -wx, B, AH - 0.35)); wall(brick, face(-10.6, AS - 0.2, 1, 0), rect(-0.3, 0.3, B, AH - 0.35)); wall(brick, face(-10.5, AN + 0.2, 1, 0), rect(-0.3, 0.3, B, AH - 0.35))
    const fW = face(wx, 0, -1, 0)
    wall(brick, fW, rect(5.4, -AS + 0.5, B, AH - 0.35)); wall(brick, fW, rect(-AN - 0.5, -6.0, B, AH - 0.35))
    if (detail) for (const [f, a, b] of [[wS, wx, -10.6], [wN, 10.5, -wx]] as [Face, number, number][]) box(brick, f, a, b, 6.45, 6.62, 0.1)
    if (detail) box(brick, fS, -10.6, 8.8, 6.45, 6.62, 0.1); if (detail) box(brick, fN, -9.6, 10.5, 6.45, 6.62, 0.1)
    for (const [f, a, b] of [[fS, -10.6, 8.8], [fN, -9.3, 10.5], [wS, wx - 0.13, -14.3], [wS, -11.8, -11.2], [wN, 11.2, -wx + 0.13], [fW, 5.8, -AS + 0.63], [fW, -AN - 0.63, -6.1]] as [Face, number, number][]) string(slate, f, a, b, 3.25, 0.13, 0.2)
    // roofs
    const m = (AT - AH) / (AS - YS) * -1, eav = 0.35 // rise per metre
    const zz = (d: number) => AH - d * m * 1 // d metres out from the aisle wall
    void eav
    const o = 0.9, zo = zz(o) + 0.25
    slab(tile, [[-10.7, AS - 0.35, zz(0.35)], [8.9, AS - 0.35, zz(0.35)], [8.9, YS, AT], [-10.7, YS, AT]], 0.25, [0])
    slab(tile, [[9.7, AN + 0.35, zz(0.35)], [-10.7, AN + 0.35, zz(0.35)], [-10.7, YN, AT], [9.7, YN, AT]], 0.25, [0])
    // hipped ends round the west corners
    const xo = wx - 0.35
    slab(tile, [[xo, AS - o, zo - 0.3], [-10.15, AS - o, zo - 0.3], [-10.15, YS, AT + 0.08], [XW, YS, AT + 0.08]], 0.25, [0, 1])
    slab(tile, [[-10.15, AN + o, zo - 0.3], [xo, AN + o, zo - 0.3], [XW, YN, AT + 0.08], [-10.15, YN, AT + 0.08]], 0.25, [0, 3])
    slab(tile, [[xo, -5.4, zo - 0.3], [xo, AS - o, zo - 0.3], [XW, YS, AT + 0.08], [XW, -5.4, AT + 0.08]], 0.25, [0])
    slab(tile, [[xo, AN + o, zo - 0.3], [xo, 6.0, zo - 0.3], [XW, 6.0, AT + 0.08], [XW, YN, AT + 0.08]], 0.25, [0])
    // the north-east block beside the turret, under a lean-to
    const xe = 15.2, y1 = 11.9, zr = (y: number) => AT - (y - YN) * 1.05
    wall(brick, face(xe, 0, 1, 0), [[8.3, B], [y1, B], [y1, zr(y1) - 0.1], [8.3, zr(8.3) - 0.1]], [splay(10.55, 0.85, 3.3, 4.6, 1.05, 0.42, 0.6, 0.5)])
    wall(brick, face(0, y1, 0, 1), rect(-xe, -9.6, B, zr(y1) - 0.1)); wall(brick, face(9.6, 0, -1, 0), [[-y1, B], [-YN, B], [-YN, zr(YN) - 0.1], [-y1, zr(y1) - 0.1]])
    slab(tile, [[xe + 0.25, y1 + 0.35, zr(y1 + 0.35)], [9.4, y1 + 0.35, zr(y1 + 0.35)], [9.4, YN, AT + 0.06], [xe + 0.25, YN, AT + 0.06]], 0.25, [0, 1, 3])
    string(slate, face(xe, 0, 1, 0), 9.0, y1 + 0.13, 3.2, 0.13, 0.2); string(slate, face(0, y1, 0, 1), -xe - 0.13, -9.5, 3.2, 0.13, 0.2)
  }

  mark('before east front: the stepped'); // ---- east front: the stepped gable
  {
    const u = 1.63, c = (i: number) => YR + i * u, top = [30.45, 28.0, 25.55, 23.1], pier = [30.75, 28.35, 25.85, 23.45], hp = 0.24
    const o: P2[] = [[-5.2, B], [8.75, B], [8.75, roofZ(8.75) + 0.35], [c(3.5), roofZ(c(3.5)) + 0.35]]
    for (let i = 3; i >= 0; i--) o.push([c(i + 0.5), top[i]], [c(i - 0.5) + (i ? 0 : 0), top[i]])
    // (the middle bay is written once from the right; go on down the left side)
    for (let i = 1; i <= 3; i++) o.push([c(-i + 0.5), top[i]], [i === 3 ? -5.2 : c(-i - 0.5), top[i]])
    const slits: Hole[] = []
    for (let i = -3; i <= 3; i++) {
      const a = Math.abs(i), z1 = top[a] - 1.4, z0 = a === 3 ? 16.95 : 18.95, x = c(i), w = 0.37
      slits.push(blind(circle(x, top[a] - 0.62, 0.27, detail ? 12 : 6), white, 0.12))
      const deep = 0.16, slit: Hole = { ring: rect(x - 0.09, x + 0.09, z1 - 3.1, z1 - 2.2), depth: detail ? 0.12 : 0, side: slate, back: slate }
      slits.push(detail ? { ring: rect(x - w, x + w, z0, z1), depth: deep, side: brick, back: white, holes: [slit,
        ...(i === 0 ? [{ ring: arch(x, 0.26, z0 + 0.95, z0 + 1.75, 0.3, 4), depth: 0.12, side: brick, back: win } as Hole] : [])] } : { ring: rect(x - w, x + w, z0, z1), depth: 0, back: white, holes: [] })
    }
    // rose
    const rz = 14.45, big = detail ? 32 : 12, rose: Hole = { ring: circle(YR, rz, 2.28, big), to: circle(YR, rz, 1.85, big), depth: 0.4, side: white, back: white }
    // the row of six, their heads pierced by keyholes; the middle two are glazed
    const row = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((i): Hole => {
      const x = YR + i * 1.264, eye = circle(x, 9.62, 0.2, detail ? 10 : 6), mid = Math.abs(i) < 1
      return { ring: arch(x, 0.34, 7.8, 9.8, detail ? 0.36 : 0.42, detail ? 5 : 2), depth: detail ? 0.25 : 0, side: brick, back: white, holes: detail ? [{ ring: rect(x - 0.33, x + 0.33, 9.08, 9.2), depth: 0, back: brick }, { ring: circle(x, 9.62, 0.27, 10), depth: 0, back: brick, holes: [{ ring: eye, depth: 0.08, side: brick, back: mid ? win : white }] }] : mid ? [{ ring: eye, depth: 0, back: win }] : [] }
    })
    // three arcades: a white field with a scalloped top over a window in a deep white reveal
    const arcade = [-1, 0, 1].flatMap((i): Hole[] => {
      const x = YR + i * 2.53, h = 1.1, H = 0.93, R = 1.12, zs = 4.72, m = detail ? 5 : 2, ringO = arch(x, H + 0.24, 4, zs, R + 0.24, K).filter(([, z]) => z >= 5.02)
      // outer arc of the brick ring from right to left, cut at the field's foot
      const foot = 5.02, arc = ringO.sort((a, b) => a[0] - b[0]).filter(([q]) => Math.abs(q - x) < h - 0.03)
      const field: P2[] = [[x - h, foot + 0.1], ...arc, [x + h, foot + 0.1]]
      const n = 4, w = (2 * h) / n
      field.push([x + h, 6.72])
      for (let q = n - 1; q >= 0; q--) { const cx = x - h + (q + 0.5) * w; if (detail) for (let t = 0; t <= m; t++) { const a = (t * Math.PI) / m; field.push([cx + w * 0.36 * Math.cos(a), 6.78 + w * 0.42 * Math.sin(a)]) } else field.push([cx + w * 0.3, 6.95], [cx - w * 0.3, 6.95]); if (q) field.push([cx - w * 0.5, 6.7]) }
      field.push([x - h, 6.72])
      const bars: Hole[] = detail ? [-0.24, 0, 0.24].map((q) => ({ ring: rect(x + q - 0.025, x + q + 0.025, 3.95, 4.95), depth: 0, back: slate })) : []
      return [blind(field, white, 0.1), splay(x, H, 3.25, zs, R, 0.5, 0.65, 0.6, K, bars)]
    })
    const fr: Hole[] = detail ? [7.05, 7.6, 8.15].map((x) => blind(arch(x, 0.18, 15.35, 15.5, 0.25, 3), white, 0.12)) : []
    wall(brick, E, dedupe(o), [...slits, rose, ...row, ...arcade, ...fr])
    // the gable's back over the roof, and its stepped edge
    const back = dedupe(o).slice(2), bk = face(XE - 0.45, 0, -1, 0)
    const low: P2[] = [[-5.2, 19.5], [8.2, 15.2], [8.2, 9], [8.75, 9]]
    wall(brick, bk, [...low, ...back].map(([s, z]) => [-s, z] as P2).reverse())
    const e2 = [low[3], ...back]
    e2.forEach((a, i) => { const b = e2[i + 1]; if (!b) return; const flat = Math.abs(a[1] - b[1]) < 0.01; (flat || (a[0] > 5.9 && b[0] > 5.9 && i > 0) ? green : brick).quad(pt(E, ...a, -0.45), pt(E, ...b, -0.45), pt(E, ...b, 0), pt(E, ...a, 0)) })
    // piers with copper caps
    for (const i of [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5]) {
      if (i === -3.5) continue
      const x = c(i), a = Math.abs(i), zt = pier[Math.round(a - 0.5)], z0 = a === 3.5 || i === 3.5 ? 16.6 : a > 2 ? 16.6 : 18.7
      plate(brick, E, rect(x - hp, x + hp, z0, zt), 0.17, -0.62); wall(brick, face(XE - 0.62, 0, -1, 0), rect(-x - hp, -x + hp, z0, zt))
      const d = pt(E, x, zt, 0); solid(green, (detail ? [zt - 0.06, zt + 0.14, zt + 0.24] : [zt - 0.06, zt + 0.18]).map((z, n) => { const g = n === 2 ? 0 : 0.09; return [[d[0] - 0.62 - g, x - hp - g, z], [d[0] + 0.17 + g, x - hp - g, z], [d[0] + 0.17 + g, x + hp + g, z], [d[0] - 0.62 - g, x + hp + g, z]] as V3[] }))
    }
    // strings: under the gable, dropping at both ends; and round the arcades
    const st = (y0: number, y1: number, z: number, h = 0.34) => string(slate, E, y0, y1, z, 0.24, h)
    st(c(-2.5) - 0.36, c(2.5) + 0.36, 18.6); st(-5.0, c(-2.5) - 0.3, 16.55); st(c(2.5) + 0.3, 8.9, 16.4)
    box(slate, E, c(-2.5) - 0.33, c(-2.5) + 0.33, 16.3, 18.3, 0.27); box(slate, E, c(2.5) - 0.33, c(2.5) + 0.33, 16.15, 18.3, 0.27)
    const q = 4.05; st(YR - q, YR + q, 7.6, 0.3); st(-5.0, YR - q + 0.1, 6.45, 0.3); st(YR + q - 0.1, 6.2, 6.4, 0.3)
    for (const g of [-1, 1]) box(slate, E, YR + g * q - 0.16, YR + g * q + 0.16, 6.2, 7.4, 0.18)
    st(-5.15, 6.2, 3.1, 0.22)
    // the rose's tracery, brick on white: two rings and six petals
    const ann = (r0: number, r1: number, n: number, d1: number, d0: number) => { const O = circle(YR, rz, r1, n), I = circle(YR, rz, r0, n)
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; plate(brick, E, [O[i], O[j], I[j], I[i]], d1, d0) } }
    if (detail) {
      annulus(brick, E, YR, rz, 0.92, 1.07, 28, -0.24, -0.42); annulus(brick, E, YR, rz, 1.72, 1.87, 32, -0.24, -0.42)
      for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + (i * Math.PI) / 3; annulus(brick, E, YR + 1.3 * Math.cos(a), rz + 1.3 * Math.sin(a), 0.48, 0.61, 18, -0.27, -0.42, false, (y, z) => Math.hypot(y - YR, z - rz) > 1.02) }
    } else { void ann; annulus(brick, E, YR, rz, 0.95, 1.2, 10, -0.3, -0.4, true); annulus(brick, E, YR, rz, 1.66, 1.88, 12, -0.3, -0.4, true); for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + ((i + 0.5) * Math.PI) / 3, p: P2 = [YR + 1.1 * Math.cos(a), rz + 1.1 * Math.sin(a)], r: P2 = [YR + 1.75 * Math.cos(a), rz + 1.75 * Math.sin(a)]; bar1(brick, E, p, r, 0.24, -0.28, -0.4, true) } }
  }

  mark('before stair turret'); // ---- stair turret
  {
    const x = 15.25, y = 7.25, r = 1.68, n = detail ? 24 : 10, m = detail ? 16 : 10
    brick.loft([ngon(x, y, B, r + 0.06, n), ngon(x, y, 6.35, r + 0.06, n)]); brick.loft([ngon(x, y, 6.35, r, n), ngon(x, y, 9.35, r, n)])
    for (const [z, d] of [[6.3, 0.17], [9.3, 0.12], [3.1, 0.18]]) solid(slate, detail ? [ngon(x, y, z - 0.2, r + d, n), ngon(x, y, z, r + d, n), ngon(x, y, z + 0.14, r - 0.02, n)] : [ngon(x, y, z - 0.2, r + d + 0.05, n), ngon(x, y, z + 0.14, r - 0.02, n)], false)
    const R = ngon(x, y, 0, r, m, Math.PI / m)
    for (let i = 0; i < m; i++) { const a = R[i], b = R[(i + 1) % m], mx = (a[0] + b[0]) / 2, f = faceAB([a[0], a[1]], [b[0], b[1]]), l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
      const hole = mx < 14.4 ? [] : i % 2 ? [{ ring: arch(0, 0.21, 9.65, 10.7, 0.26, detail ? 4 : 1), depth: detail ? 0.18 : 0, side: brick, back: win }] : [blind(arch(0, 0.23, 10.5, 10.68, 0.28, detail ? 4 : 1), white, 0.12)]
      wall(brick, f, rect(-l, l, 9.3, 11.45), hole) }
    if (detail) solid(brick, [ngon(x, y, 11.15, r + 0.1, n), ngon(x, y, 11.45, r + 0.1, n)])
    solid(slate, [ngon(x, y, 11.4, r + 0.24, n), ngon(x, y, 12.4, 1.08, n), ngon(x, y, 13.35, 0.34, n), ngon(x, y, 13.75, 0.16, n)])
    solid(green, detail ? [ngon(x, y, 13.68, 0.26, 8), ngon(x, y, 13.8, 0.24, 8), ngon(x, y, 14.3, 0.1, 8), ngon(x, y, 14.42, 0.25, 8), ngon(x, y, 14.62, 0.1, 8)] : [ngon(x, y, 13.6, 0.3, 6), ngon(x, y, 14.3, 0.12, 6), ngon(x, y, 14.6, 0.24, 6)])
    if (detail) for (const [a, z] of [[-0.55, 7.0], [0.35, 4.6], [-0.7, 3.4]]) { const f = face(x + (r - 0.02) * Math.cos(a), y + (r - 0.02) * Math.sin(a), Math.cos(a), Math.sin(a)); plate(slate, f, rect(-0.15, 0.15, z, z + 0.75), 0.13) }
  }

  mark('before tower'); // ---- tower
  const four = (h: number) => [face(TX + h, TY, 1, 0), face(TX, TY - h, 0, -1), face(TX, TY + h, 0, 1), face(TX - h, TY, -1, 0)]
  const sq = (h: number, z: number): V3[] => [[TX - h, TY - h, z], [TX + h, TY - h, z], [TX + h, TY + h, z], [TX - h, TY + h, z]]
  {
    const [e, s, n, w] = four(TH), cross = (c: number): Hole => ({ ring: [[c - 0.15, 17.35], [c + 0.15, 17.35], [c + 0.15, 19.4], [c + 0.88, 19.4], [c + 0.88, 19.7], [c + 0.15, 19.7], [c + 0.15, 20.55], [c - 0.15, 20.55], [c - 0.15, 19.7], [c - 0.88, 19.7], [c - 0.88, 19.4], [c - 0.15, 19.4]], depth: detail ? 0.08 : 0, side: white, back: white })
    const peep = (c: number): Hole[] => (detail ? [-1.0, 1.0].map((q) => ({ ring: rect(c + q - 0.09, c + q + 0.09, 18.0, 18.5), depth: 0.15, side: slate, back: slate })) : [])
    wall(brick, e, rect(-TH, TH, B, 21.45), [cross(-0.05), ...peep(-0.05)])
    // south: three lights over a stepped green sill, a great round window in the thicker base
    const three = [-1.08, 0, 1.08].flatMap((q, i): Hole[] => [splay(q - 0.1, 0.47, 8.05, 9.35, 0.68, 0.3, 0.45, 0.4, k), ...(i < 2 ? [blind([[q + 0.44, 9.5], [q + 0.6, 9.92], [q + 0.28, 9.92]], white, 0.08)] : [])])
    wall(brick, s, rect(-TH, TH, B, 21.45), [cross(0.35), ...peep(0.35), ...three, { ring: circle(-0.2, 5.5, 1.4, 12), depth: 0 }])
    const nO = detail ? 28 : 12
    plate(brick, s, [[-TH - 0.1, B], [TH, B], [TH, 6.75], [1.45, 6.75], [1.45, 7.75], [-2.05, 7.75], [-2.05, 7.0], [-TH - 0.1, 7.0]], 0.28, -0.05, [{ ring: circle(-0.2, 5.5, 1.28, nO), to: circle(-0.08, 5.5, 0.8, nO), depth: 0.62, side: white, back: win, holes: detail ? [{ ring: circle(-0.08, 5.5, 0.42, 14), depth: 0, back: white, holes: [{ ring: circle(-0.08, 5.5, 0.35, 14), depth: 0, back: win }] }] : [] }])
    for (const [a, b, z] of [[1.4, TH + 0.09, 6.78], [-2.15, 1.55, 7.78], [-TH - 0.19, -2.0, 7.03]]) profile(slate, s, a, b, [[-0.05, z - 0.18], [0.38, z - 0.18], [0.38, z], [-0.05, z + 0.42]], (i) => (i === 3 ? null : slate))
    box(slate, s, 1.38, 1.62, 6.7, 7.8, 0.36)
    string(slate, s, -TH - 0.16, TH + 0.2, 3.3, 0.4, 0.2)
    wall(brick, n, rect(-TH, TH, B, 21.45)); wall(brick, w, rect(-TH, TH, B, 21.45))
    slate.loft([sq(TH, 16.25), sq(TH + 0.13, 16.3), sq(TH + 0.13, 16.52), sq(TH - 0.02, 16.8)])
    slate.loft([sq(TH, 21.2), sq(TH + 0.1, 21.25), sq(TH + 0.1, 21.45), sq(UH + 0.15, 21.85)]); slate.cap(sq(UH + 0.15, 21.85), true)
  }
  for (const [i, f] of four(UH).entries()) {
    const wh: P2[] = arch(0, 1.45, 28.05, 29.5, 1.75, K), inner: Hole[] = []
    const zc = 29.42, hz = (s: number) => 29.58 + Math.sqrt(4 - (s + 0.28) ** 2)
    const holes: Hole[] = [
      { ring: wh, depth: 0.2, side: brick, back: white, holes: inner },
      ...[-0.72, 0.72].map((q): Hole => ({ ring: arch(q, 0.44, 22.85, 26.75, 0.52, detail ? 4 : 1), depth: detail ? 0.5 : 0.25, side: brick, back: slate })),
      // white lancets whose feet stand on the hood over the clock
      ...[-1, 1].flatMap((g) => [[0.24, 0.86], [1.31, 1.93]].map(([a, b], j) => { const top = arch((a + b) / 2, 0.31, 31.9, 32.4, 0.36, detail ? 4 : 1).slice(1)
        const foot: P2[] = j ? [[a, hz(a)], [1.55, hz(1.55)], [1.77, 29.8], [b, 29.8]] : [[a, hz(a)], [b, hz(b)]]
        const r = dedupe([...foot, ...top]); return blind(g > 0 ? r : r.map(([x, z]) => [-x, z] as P2).reverse()) })),
    ]
    wall(brick, f, rect(-UH, UH, 21.6, 33.35), holes)
    if (detail) for (const q of [-0.72, 0.72]) for (let j = 0; j < 9; j++) { const z = 23.0 + j * 0.45; profile(slate, f, q - 0.42, q + 0.42, [[-0.42, z + 0.24], [-0.1, z], [-0.1, z + 0.07], [-0.42, z + 0.31]]) }
    // corner piers up to the clocks
    for (const g of [-1, 1]) profile(brick, f, g > 0 ? 1.62 : -UH - (i < 2 ? 0.17 : 0), g > 0 ? UH + (i === 0 || i === 3 ? 0 : 0) : -1.62, [[-0.05, 21.6], [0.18, 21.6], [0.18, 29.2], [-0.05, 29.65]], (j) => (j === 3 ? null : j === 2 ? green : brick))
    profile(slate, f, -1.62, 1.62, [[-0.05, 21.75], [0.26, 21.75], [0.26, 21.95], [-0.05, 22.75]], (j) => (j === 3 ? null : slate))
    // hood over the clock
    const ho = arch(0, 1.72, 29.5, 29.5, 2.0, K).slice(1), hi = arch(0, 1.49, 29.5, 29.5, 1.78, K).slice(1)
    const oA = ho.filter((_, j) => j < ho.length).sort((a, b) => b[0] - a[0]), iA = hi.sort((a, b) => a[0] - b[0])
    if (detail) plate(green, f, dedupe([...oA, ...iA]), 0.14, -0.05)
    else { const O = [...oA].reverse(); O.slice(1).forEach((b, i) => { const a = O[i], c = iA[i + 1], e = iA[i]; green.quad(pt(f, ...e, 0.14), pt(f, ...c, 0.14), pt(f, ...b, 0.14), pt(f, ...a, 0.14)); green.quad(pt(f, ...a, 0.14), pt(f, ...b, 0.14), pt(f, ...b, -0.05), pt(f, ...a, -0.05)) }) }
    // the clock
    annulus(brick, f, 0, zc, 1.12, 1.27, detail ? 24 : 8, -0.1, -0.22, !detail)
    if (detail) { annulus(slate, f, 0, zc, 0.5, 0.6, 16, -0.13, -0.22)
      for (let j = 0; j < 12; j++) { const a = (j * Math.PI) / 6, d: P2 = [Math.sin(a), Math.cos(a)]; bar(slate, f, [d[0] * 0.72, zc + d[1] * 0.72], [d[0] * 0.98, zc + d[1] * 0.98], j % 3 ? 0.07 : 0.12, -0.13, -0.22) } }
    bar1(slate, f, [0.05, zc - 0.25], [-0.2, zc + 0.95], detail ? 0.1 : 0.16, -0.08, -0.22, !detail); bar1(slate, f, [-0.15, zc - 0.12], [0.6, zc + 0.35], detail ? 0.13 : 0.18, -0.05, -0.22, !detail)
  }
  solid(brick, [sq(UH + 0.02, 32.95), sq(UH + 0.14, 33.05), sq(UH + 0.14, 33.32)], false)
  // spire: a flared broach, octagonal above
  {
    const e = 3.3, z0 = 33.28, oct = (z: number, a: number) => ngon(TX, TY, z, a / Math.cos(Math.PI / 8), 8, Math.PI / 8)
    const q = 1.2, eave = (z: number, d = 0): V3[] => { const E = e - d; return ([[E, q], [q, E], [-q, E], [-E, q], [-E, -q], [-q, -E], [q, -E], [E, -q]] as P2[]).map(([x, y]) => [TX + x, TY + y, z] as V3) }
    const R = [eave(z0 + 0.18), oct(34.9, 2.72), oct(36.4, 2.3), oct(38.4, 1.95), ...(detail ? [oct(41.2, 1.6), oct(47, 0.98)] : [oct(42.5, 1.44)]), oct(56.4, 0.17)]
    slate.loft(R)
    for (const [i, sx, sy] of [[0, 1, 1], [2, -1, 1], [4, -1, -1], [6, 1, -1]]) { const c: V3 = [TX + sx * e, TY + sy * e, z0 + 0.18], a = R[0][i], b = R[0][i + 1], A = R[1][i], D = R[1][i + 1]
      void D; void A; // the corner lies in the skirt: two more triangles up to the octagon's diagonal face
      slate.tri(a, c, R[1][i]); slate.tri(c, b, R[1][i + 1]); slate.tri(c, R[1][i + 1], R[1][i]) }
    const bot: V3[] = [[TX - e, TY - e, z0], [TX + e, TY - e, z0], [TX + e, TY + e, z0], [TX - e, TY + e, z0]]; slate.cap(bot, false)
    slate.loft([bot, bot.map(([x, y, z]) => [x, y, z + 0.18] as V3)])
    solid(green, [ngon(TX, TY, 56.2, 0.27, 8), ngon(TX, TY, 57.5, 0.13, 8)]); ball(green, TX, TY, 57.85, detail ? 0.42 : 0.48, detail ? 12 : 6)
    solid(slate, [ngon(TX, TY, 58.1, 0.06, 4), ngon(TX, TY, 61.2, 0.03, 4)])
    const f = face(TX, TY, -0.5, -0.87)
    plate(tile, f, detail ? [[-0.6, 60.05], [0, 59.75], [0.35, 59.95], [0.45, 60.5], [0.68, 60.55], [0.46, 60.75], [0.25, 60.68], [0.1, 60.3], [-0.25, 60.25], [-0.45, 60.75], [-0.78, 60.7]] : [[-0.65, 60.6], [0, 59.75], [0.6, 60.65], [0, 60.25]], 0.05, -0.05)
  }

  mark('before portal'); // ---- portal
  {
    const f = face(15.98, TY, 1, 0), D = 0.75, h = 2.05, zs = 5.8, mid = (i: number) => arch(0, h, i, zs, 2.45, K + 1)
    const out: P2[] = [[-3.1, B], [3.1, B], [3.1, 8.55], [1.9, 8.55], [0.8, 10.35], [0.8, 11.35], [0.58, 11.35], [0.58, 11.95], [-0.58, 11.95], [-0.58, 11.35], [-0.8, 11.35], [-0.8, 10.35], [-1.9, 8.55], [-3.1, 8.55]]
    const G = 2.75, tw = 1.22
    const door: Hole = { ring: arch(0, tw, G + 0.06, 5.0, 4.2 / 2.2, K), depth: 0.3, side: brick, back: slate, holes: detail ? [{ ring: rect(-0.04, 0.04, G + 0.15, 5.6), depth: 0.05, side: brick, back: brick }] : [] }
    void door
    const tymp = arch(0, 1.35, G + 0.05, 5.85, 1.6, K)
    // deep arch: brick jambs, painted soffit; behind it the tympanum over the door
    const tym: P2[] = [[-1.12, 6.02], [-0.76, 6.28], [0, 6.48], [0.76, 6.28], [1.12, 6.02], ...tymp.filter(([, z]) => z > 6.1).map(([x, z]) => [x * 0.86, 5.85 + (z - 5.85) * 0.86] as P2)]
    plate(brick, f, out, 0, -D - 0.3, [{ ring: mid(G), depth: 0.22, side: (i) => (i ? brick : slate), back: brick, holes: [{ ring: arch(0, 1.72, G + 0.04, zs, 2.08, K), to: tymp, depth: D - 0.22, side: (i, n) => (i > 1 && i < n - 1 ? green : i === 0 ? slate : brick), back: brick, holes: [
      { ring: [[-1.1, G + 0.12], [1.1, G + 0.12], [1.1, 5.45], [0.75, 5.8], [0, 6.0], [-0.75, 5.8], [-1.1, 5.45]], depth: 0.1, side: brick, back: slate, holes: detail ? [{ ring: rect(-0.03, 0.03, G + 0.25, 5.8), depth: 0, back: brick }] : [] },
      { ring: tym, depth: 0, back: white, holes: detail ? [{ ring: [[-0.55, 6.46], [0, 6.58], [0.55, 6.46], [0.42, 6.7], [0.15, 6.78], [0.17, 6.98], [0, 7.12], [-0.17, 6.98], [-0.15, 6.78], [-0.42, 6.7]] as P2[], depth: 0, back: green }] : [] }] }] }])
    for (const g of [-1, 1]) {
      box(slate, f, g * 2.5 - 0.68, g * 2.5 + 0.68, 8.5, 8.85, 0.1, -D - 0.3); bar(slate, f, [g * 1.95, 8.6], [g * 0.82, 10.45], 0.2, 0.1, -D - 0.3)
      box(slate, f, g * 0.72 - 0.16, g * 0.72 + 0.16, 11.3, 11.5, 0.08, -D - 0.3)
      if (detail) for (const s of [2.0, 2.45, 2.9]) box(slate, f, g * s - 0.1, g * s + 0.1, 8.85, 9.0, 0.1, -D - 0.3)
      box(brick, f, g * 2.52 - 0.62, g * 2.52 + 0.62, B, 8.5, 0.12, -0.05); string(slate, f, g * 2.52 - 0.7, g * 2.52 + 0.7, 3.2, 0.26, 0.2)
    }
    box(slate, f, -0.7, 0.7, 11.9, 12.15, 0.1, -D - 0.3)
    // granite steps, spreading towards the pavement
    const n = detail ? 9 : 4
    for (let i = n; i >= 0; i--) {
      const g = i / n, z = G - 0.02 - g * 1.45, x0 = 15.85, x1 = 17.0 + g * 3.3, a = -2.35 - g * 0.6, b = 2.6 + g * 1.7
      const r: V3[] = [[x0, TY + a, z], [x1, TY + a, z], [x1, TY + b, z], [x0, TY + b, z]], lo = i === n ? 0 : z - 1.45 / n - 0.02
      slate.cap(r, true); for (let j = 0; j < 3; j++) { const p = r[j], q = r[j + 1]; slate.quad([p[0], p[1], Math.max(B, lo)], [q[0], q[1], Math.max(B, lo)], q, p) }
    }
  }

  const all = [brick, tile, slate, white, green, win]
  for (const p of all) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= B
  if (process.env.COUNT) console.log(all.map((q) => q.triangles).join(' '))
  finishModel('kiel-ansgarkirche', detail, [
    { part: brick, material: finish('ansgar-brick', 0xb4614c) },
    { part: tile, material: finish('ansgar-roof-tile', 0xc27355) },
    { part: slate, material: finish('ansgar-slate', 0x5f6866) },
    { part: white, material: finish('ansgar-plaster', 0xebe6dc) },
    { part: green, material: finish('ansgar-green', 0x6b9f8b) },
    { part: win, material: PALETTE.window },
  ], detail ? 40000 : 6500, detail ? 1_500_000 : 245_000)
}

/** Drops repeated corners of an outline. */
function dedupe(r: P2[]): P2[] {
  return r.filter((p, i) => { const q = r[(i + r.length - 1) % r.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.004 })
}
/** A flat ring standing out from a wall, with its edges unless `flat`. */
function annulus(p: Part, f: Face, s: number, z: number, r0: number, r1: number, n: number, d1: number, d0: number, flat = false, keep = (_s: number, _z: number) => true) {
  const O = circle(s, z, r1, n), I = circle(s, z, r0, n)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    if (!keep((O[i][0] + I[j][0]) / 2, (O[i][1] + I[j][1]) / 2)) continue
    p.quad(pt(f, ...O[i], d1), pt(f, ...O[j], d1), pt(f, ...I[j], d1), pt(f, ...I[i], d1))
    if (!flat) { p.quad(pt(f, ...O[i], d0), pt(f, ...O[j], d0), pt(f, ...O[j], d1), pt(f, ...O[i], d1)); p.quad(pt(f, ...I[j], d0), pt(f, ...I[i], d0), pt(f, ...I[i], d1), pt(f, ...I[j], d1)) }
  }
}
/** `bar`, or in a low model its front only. */
function bar1(p: Part, f: Face, a: P2, b: P2, w: number, d1: number, d0: number, flat = false) {
  if (!flat) return bar(p, f, a, b, w, d1, d0)
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [((a[1] - b[1]) / l) * w * 0.5, ((b[0] - a[0]) / l) * w * 0.5]
  p.quad(pt(f, a[0] - n[0], a[1] - n[1], d1), pt(f, b[0] - n[0], b[1] - n[1], d1), pt(f, b[0] + n[0], b[1] + n[1], d1), pt(f, a[0] + n[0], a[1] + n[1], d1))
}
/** A square bar in space: half width `w` level across, `h` up and down. */
function bar3(p: Part, a: V3, b: V3, w: number, h = w) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, n: V3 = [-dy / l, dx / l, 0]
  const c = (q: V3): V3[] => [[q[0] + n[0] * w, q[1] + n[1] * w, q[2] - h], [q[0] - n[0] * w, q[1] - n[1] * w, q[2] - h], [q[0] - n[0] * w, q[1] - n[1] * w, q[2] + h], [q[0] + n[0] * w, q[1] + n[1] * w, q[2] + h]]
  const A = c(a), D = c(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(A[i], D[i], D[j], A[j]) }
  p.quad(A[0], A[1], A[2], A[3]); p.quad(D[3], D[2], D[1], D[0])
}

if (import.meta.main) { build(false); build(true) }
