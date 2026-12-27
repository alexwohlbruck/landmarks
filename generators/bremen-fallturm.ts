/**
 * Fallturm Bremen (drop tower) with the ZARM institute at its foot, Am Fallturm 2,
 * university campus: built 1988 to 1990 to a design by Horst Rosengart. A slender white
 * concrete shaft with a glass cone rises out of a glass pyramid on a square block of
 * dark clinker; two glazed bridges lead to the north hall with its vaulted roof.
 *
 * Frame: origin on the axis of the shaft, -y towards the entrance front, z up, metres,
 * turned by the placement's bearing of 26.4 degrees. z 0 is the lowest map terrain under
 * the plan; the street lies about 0.45 m higher. Heights are counted from LoD2's ground
 * and lifted by 0.25 m (LIFT), a compromise between LoD2 and the map's terrain: the tip
 * is 146.35 m over z 0, 145.9 m over the street.
 *
 * One building above ground: tower, square block, yard with tanks and pump house, the
 * bridges and the north hall (OSM relation/3342534 and its parts), and the white membrane
 * roof before the east entrance (way/248143942), which is guyed to it. The round building
 * to the west (way/180344328) and the other campus houses stand apart and stay on the map.
 * The ZARM dish on its post at the south-east corner is loose furniture and left out.
 *
 * Sources
 *  - OSM relation/3342534 and ways 4986345, 180344326, 180344331, 248045238, 248045246,
 *    248045247, 248045272, 248143942. (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model (2026) and DOP20 orthophoto 2023, Landesamt GeoInformation
 *    Bremen, CC BY 4.0.
 *    https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *    https://geodienste.bremen.de/wms_dop20_2023
 *  - Height of 146 m, dates, architect: https://de.wikipedia.org/wiki/Fallturm_Bremen
 *    (CC BY-SA 4.0).
 *  - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...).
 *    Camera solved: 2012-08-08-fotoflug-bremen erster flug 0563 retuschiert.jpg (Bin im
 *    Garten, derivative work Lämpel, CC BY 4.0, 8 Aug 2012); Fallturm Bremen (2016) - ZARM-Institutsgebäude Ecke
 *    Am Fallturm (01).jpg (Jürgen Howaldt, CC BY-SA 4.0, May 2016).
 *    Details, colour, night: 2012-08-08-fotoflug-bremen erster flug 0486 retusche.jpg
 *    (Bin im Garten, derivative work Lämpel, CC BY 4.0); Upper part of Fallturm Bremen.jpg
 *    (DFK2021, CC BY-SA 4.0, 15 June 2021, the newest); Fallturm Bremen (2016) -
 *    Haupteingang.jpg and - ZARM-Institutsgebäude Ecke Am Fallturm (02).jpg (Jürgen
 *    Howaldt, CC BY-SA 4.0, May 2016); Fallturm Bremen, Haupteingang (2016)-01.JPG
 *    (Jocian, CC BY-SA 4.0, 11 May 2016); Fallturm Bremen (2013)-01.jpg (Dirk Duckhorn,
 *    CC BY-SA 2.0, 12 Jan 2013); Fallturm Bremen (2011)-02.jpg (HtcDerClown, CC BY 2.0,
 *    26 Oct 2011).
 *
 * Published: 146 m to the tip. Measured: rim of the shaft 129.9 m, tip of the cone
 * 144.9 m, collar, pyramid, roofs, vault, tanks (LoD2); plan (OSM, LoD2, aerial); radius
 * of the shaft 4.25 m, the tiers of slots, their 60 degree spacing and the vents (photos,
 * about 1 m); front windows, doors, stair tower (photos). OSM's 136 m for the shaft is
 * too high: LoD2 and the proportions of the cone in two photos agree on 130 m.
 * Estimated: the west front (seen only at a flat angle from the air: the bays of the east
 * front are repeated), windows of the yard side of the north hall and of its court, the
 * duct on the west slope, the underside and the posts of the membrane roof.
 * State: the vault was grey in 2012 and is white in the 2023 aerial, which is followed;
 * the scaffold on the stair tower (2016) is left out.
 *
 * Simplified: bands of ochre brick are 0.25 m high; the low model gives the stair tower
 * their mixed colour. The sign panel over the door stays blank. The turquoise doors share
 * the pale glass colour (six materials). Night: the shaft floodlit from the collar, the
 * collar, stair tower and cone lit, pyramid dark, windows lit. The red aviation lights
 * are drawn as unlit fittings only: a neon material for them would be the seventh.
 *
 * Horst Rosengart's building is protected by copyright; it stands on a public place and is
 * shown from outside, simplified (section 59 UrhG, freedom of panorama). The CC0 licence
 * covers only our own modelling, not the architect's design.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, makeKit, poly, rect, save, triangulate, type Face, type Open, type XY } from './bremen-baumwollboerse'

// ===== Heights (m over the lowest map terrain under the plan) ================
const EAVE = 8.75, FLAT = 8.35 // parapet and roof of the brick blocks
const PTOP = 16.5 // flat top of the glass pyramid
const COLLAR = 19.45, SHAFT = 129.9, CONE = 141, SPIKE = 145.1, TIP = 146.1
const FLOOR = 0.8 // entrance hall
// ===== Plan: the tower's axis is the origin, the entrance looks to -y ========
const W = 23.75, S = -23.6, N = 23.6, B = 15.2, NW = 15.1 // square block, its north arms, the yard wall
const HS = 35.57, HN = 86.77, HR = 39.3, HL = -23.35, HE = 23.65 // north hall
const R = 4.25, LIFT = 0.25

function build(detail: boolean): { part: Part; material: MaterialSpec }[] {
  const brick = new Part(), ochre = new Part(), white = new Part(), grey = new Part(), glass = new Part(), win = new Part()
  const K = makeKit(detail, white, win, grey)

  // ----- helpers --------------------------------------------------------------
  const inset = (r: XY[], d: number): XY[] => r.map((p: XY, i: number) => {
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length]
    const u = (q: XY, w: XY): XY => { const l = Math.hypot(w[0] - q[0], w[1] - q[1]); return [(w[0] - q[0]) / l, (w[1] - q[1]) / l] }
    const s = u(a, p), t = u(p, b)
    return [p[0] - (s[1] + t[1]) * d, p[1] + (s[0] + t[0]) * d]
  })
  /** Parapet, coping and flat roof over a right-angled plan (counter-clockwise); holes run clockwise. */
  function roof(out: XY[], holes: XY[][] = []) {
    const rings = [out, ...holes], inner = rings.map((r: XY[]) => inset(r, 0.38))
    rings.forEach((r: XY[], k: number) => r.forEach((p: XY, i: number) => {
      const j = (i + 1) % r.length, q = r[j], a = inner[k][i], b = inner[k][j], z = (c: XY, h: number): V3 => [c[0], c[1], h]
      poly(grey, [z(p, EAVE), z(q, EAVE), z(b, EAVE), z(a, EAVE)], [0, 0, 1])
      poly(grey, [z(a, FLAT), z(b, FLAT), z(b, EAVE), z(a, EAVE)], [a[0] - p[0] + b[0] - q[0], a[1] - p[1] + b[1] - q[1], 0])
    }))
    for (const t of triangulate(inner[0], inner.slice(1))) poly(grey, t.map((p: XY): V3 => [p[0], p[1], FLAT]), [0, 0, 1])
  }
  /** A brick wall with windows; white sills and frames in the detail model. */
  function brickWall(a: XY, b: XY, opens: Open[], z1 = EAVE) {
    const F = face(a, b)
    K.wall(brick, F, rect(0, F.L, 0, z1), opens.map((o: Open) => ({ ...o, fr: 0, dep: 0.2 })), brick)
    if (detail) for (const o of opens) {
      K.fbox(white, F, o.s - o.w / 2 - 0.05, o.s + o.w / 2 + 0.05, o.h0 - 0.12, o.h0, 0, 0.1)
      const l = o.s - o.w / 2, e = o.s + o.w / 2
      for (const q of [rect(l, l + 0.07, o.h0, o.h1), rect(e - 0.07, e, o.h0, o.h1), rect(l + 0.07, e - 0.07, o.h1 - 0.07, o.h1), rect(l + 0.07, e - 0.07, o.h0, o.h0 + 0.07)]) K.flat(white, F, q, -0.13)
    }
    return F
  }
  const UP = { h0: 5.75, h1: 7.35 }, LOW = { h0: 1.55, h1: 3.4 }
  /** Two storeys of office windows: a wide one below, a pair of narrow ones above. */
  const bays = (s0: number, n: number, dir = 1): Open[] => Array.from({ length: n }, (_: unknown, k: number) => s0 + dir * 2.25 * k).flatMap((s: number): Open[] =>
    [{ s, w: 1.6, ...LOW }, { s: s - 0.56, w: 0.82, ...UP }, { s: s + 0.56, w: 0.82, ...UP }])
  /** Bands of ochre brick between two heights on a face. */
  const bands = (F: Face, s0: number, s1: number, z0: number, z1: number) => { for (let z = z0; z < z1 - 0.2; z += 0.5) K.flat(ochre, F, rect(s0, s1, z, z + 0.25), 0.06) }

  // ----- the square block round the tower -------------------------------------
  const G = 1.75 // half the entrance gap
  const plan: XY[] = [[-W, S], [-G, S], [-G, -15.6], [G, -15.6], [G, S], [W, S], [W, N], [B, N], [B, NW], [-B, NW], [-B, N], [-W, N]]
  roof(plan)
  const small = (s: number): Open[] => [{ s, w: 0.86, h0: 6.0, h1: 7.2 }, { s, w: 0.86, h0: 2.0, h1: 3.1 }]
  const mid = W - G // length of a front
  const FL = brickWall([-W, S], [-G, S], [...bays(mid - 4.65, 8, -1), ...small(mid - 1.0), ...small(mid - 2.55)])
  const FR = brickWall([G, S], [W, S], [...bays(4.65, 8), ...small(1.0), ...small(2.55)])
  if (detail) { bands(FL, mid - 0.45, mid - 0.02, 0.65, 8.5); bands(FR, 0.02, 0.45, 0.65, 8.5) }
  if (detail) for (const x of [3.45, 12.55]) for (const e of [-1, 1]) K.limb(grey, [e * (G + x), S - 0.12, 0], [e * (G + x), S - 0.12, EAVE - 0.1], 0.07, 0.07, 6) // downpipes
  // east front, with its own glazed entrance under the membrane roof
  const EF = brickWall([W, S], [W, N], [...bays(2.2, 9), { s: 23.6, w: 2.6, h0: 0.55, h1: 7.7 }, ...bays(27.0, 9)])
  if (detail) {
    for (const z of [2.6, 5.2]) K.fbox(grey, EF, 22.3, 24.9, z, z + 0.12, -0.2, -0.065)
    for (const s of [23.17, 24.03]) K.fbox(grey, EF, s - 0.04, s + 0.04, 0.55, 7.7, -0.2, -0.065)
    bands(EF, 21.7, 22.25, 0.65, 8.5); bands(EF, 24.95, 25.5, 0.65, 8.5)
  }
  brickWall([-W, N], [-W, S], bays(2.2, 20))
  brickWall([W, N], [B, N], []); brickWall([-B, N], [-W, N], [])
  brickWall([B, N], [B, NW], []); brickWall([-B, NW], [-B, N], [])
  // the wall to the yard: cross windows, and a wide gate with pale posts
  const cross = (x: number): Open[] => [[5.2, 7.5], [1.2, 3.5]].map(([h0, h1]: number[]) => ({ s: B - x, w: 2.2, h0, h1 }))
  const YF = brickWall([B, NW], [-B, NW], [...[-12.3, -8.7, -5.05, -1.4, 2.25, 5.9].flatMap(cross), { s: B - 11.1, w: 5.4, h0: 0.55, h1: 5.6 }])
  if (detail) {
    for (const x of [-12.3, -8.7, -5.05, -1.4, 2.25, 5.9]) for (const z of [5.2, 1.2]) { K.flat(white, YF, rect(B - x - 0.06, B - x + 0.06, z, z + 2.3), -0.13); K.flat(white, YF, rect(B - x - 1.1, B - x + 1.1, z + 1.35, z + 1.47), -0.13) }
    for (let i = 0; i <= 6; i++) K.fbox(white, YF, 1.45 + i * 0.88, 1.65 + i * 0.88, 0.55, 5.6, -0.2, -0.06)
  }

  // ----- entrance: glazed hall with a gabled glass roof between striped piers ---
  const EN = face([-G, -23.1], [G, -23.1])
  K.box(grey, -G, G, -23.6, -15.6, 0, FLOOR, 'nweb')
  for (const s of [1, -1]) { // returns of the piers
    const F = s > 0 ? face([G, -15.6], [G, S]) : face([-G, S], [-G, -15.6])
    K.flat(brick, F, rect(0, F.L, 0, EAVE), 0)
    if (detail) { const f = s > 0 ? 7.55 : 0.02; bands(F, f, f + 0.43, 0.65, 8.5) }
  }
  K.flat(win, EN, rect(0, 2 * G, FLOOR, 7.95), 0)
  K.flat(white, EN, [[0, 7.95], [2 * G, 7.95], [G, 9.75]], 0)
  for (const s of [-1, 1]) {
    const e: V3 = [s * G, -23.6, 7.95], r: V3 = [0, -23.6, 9.75], q = (p: V3, y: number, dz: number): V3 => [p[0], y, p[2] + dz]
    poly(glass, [q(e, -23.6, 0.12), q(r, -23.6, 0.12), q(r, -15.6, 0.12), q(e, -15.6, 0.12)], [s * 1.8, 0, G])
    poly(grey, [e, r, q(r, -23.1, 0), q(e, -23.1, 0)], [-s * 1.8, 0, -G])
    poly(grey, [e, r, q(r, -23.6, 0.12), q(e, -23.6, 0.12)], [0, -1, 0])
    if (detail) for (const y of [-22.2, -20.6, -19, -17.4]) K.limb(grey, [s * (G - 0.05), y, 8.12], [0, y, 9.92], 0.06, 0.06, 4)
  }
  K.fbox(white, EN, 0.4, 3.1, 6.0, 7.45, 0, 0.35) // the sign panel, left blank
  K.fbox(glass, EN, 0.98, 2.52, FLOOR, 3.05, 0, 0.06)
  if (detail) {
    for (const z of [3.05, 4.6, 7.9]) K.fbox(grey, EN, 0, 2 * G, z, z + 0.12, 0, 0.14)
    for (const s of [0, 0.9, G - 0.05, 2.52, 2 * G - 0.1]) K.fbox(grey, EN, s, s + 0.1, FLOOR, s === G - 0.05 ? 6 : 7.9, 0, 0.12)
    K.fbox(glass, EN, 0.05, 2 * G - 0.05, 3.55, 3.65, 0, 1.1, '') // canopy
  }
  for (const [i, y] of [[0, -24.6], [1, -24.2]]) K.box(grey, -1.95, 1.95, y, -23.6, 0, 0.52 + i * 0.14, 'nb')
  for (const s of [-1, 1]) K.box(brick, s > 0 ? 2.05 : -4.8, s > 0 ? 4.8 : -2.05, -27.2, -24.7, 0, 1.25, 'b')

  // ----- glass pyramid ----------------------------------------------------------
  const lo: XY[] = [[-B, -15.95], [B, -15.95], [B, 14.68], [-B, 14.68]], hi: XY[] = [[-9.15, -9.3], [9.15, -9.3], [9.15, 9.05], [-9.15, 9.05]]
  const Z0 = FLAT
  K.box(grey, -9.15, 9.15, -9.3, 9.05, PTOP, PTOP + 0.02, 'nsewb')
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, a = lo[i], b = lo[j], c = hi[j], d = hi[i], V = (p: XY, z: number): V3 => [p[0], p[1], z]
    const nx = b[1] - a[1], ny = a[0] - b[0], l = Math.hypot(nx, ny), run = Math.abs((d[0] - a[0]) * nx + (d[1] - a[1]) * ny) / l, H = PTOP - Z0, k = Math.hypot(run, H), n: V3 = [(nx / l) * (H / k), (ny / l) * (H / k), run / k]
    poly(glass, [V(a, Z0), V(b, Z0), V(c, PTOP), V(d, PTOP)], n)
    // a point on the face: u 0..1 along, v 0..1 up, lifted by h
    const at = (u: number, v: number, h: number): V3 => { const p: XY = [a[0] + (d[0] - a[0]) * v, a[1] + (d[1] - a[1]) * v], q: XY = [b[0] + (c[0] - b[0]) * v, b[1] + (c[1] - b[1]) * v]; return [p[0] + (q[0] - p[0]) * u + n[0] * h, p[1] + (q[1] - p[1]) * u + n[1] * h, Z0 + H * v + n[2] * h] }
    const len = (v: number) => Math.hypot(b[0] - a[0], b[1] - a[1]) * (1 - v) + Math.hypot(c[0] - d[0], c[1] - d[1]) * v
    const strip = (u0: number, u1: number, v0: number, v1: number, h: number, part = grey) => {
      const q = [at(u0, v0, h), at(u1, v0, h), at(u1, v1, h), at(u0, v1, h)]; poly(part, q, n)
    }
    const rows = 5
    for (let r = 0; r <= rows; r++) { const v = Math.min(1 - 0.012, Math.max(0, r / rows - 0.008)); if (detail || (r > 0 && r < rows)) strip(0.004, 0.996, v, v + (detail ? 0.014 : 0.02), detail ? 0.1 : 0.08) }
    if (detail) {
      // glazing bars run straight up the slope and end on the hips
      const L0 = len(0), side = (L0 - len(1)) / 2, m = Math.round(L0 / 1.27)
      for (let g = 1; g < m; g++) {
        const x = (L0 * g) / m, off = Math.min(x, L0 - x), v1 = Math.min(1, off / side) - 0.01
        if ((i === 0 && Math.abs(x - L0 / 2) < 2.0) || v1 < 0.05) continue
        const u = (v: number, dx: number) => { const s = side * v; return (x + dx - s) / (L0 - 2 * s) }
        poly(grey, [at(u(0, -0.035), 0, 0.06), at(u(0, 0.035), 0, 0.06), at(u(v1, 0.035), v1, 0.06), at(u(v1, -0.035), v1, 0.06)], n)
      }
    }
    // the darker strip of clear panes in the middle of the north and east sides
    if (i === 1 || i === 2) { const w = (v: number) => 1.7 / len(v); poly(grey, [at(0.5 - w(0), 0.002, 0.16), at(0.5 + w(0), 0.002, 0.16), at(0.5 + w(1), 0.995, 0.16), at(0.5 - w(1), 0.995, 0.16)], n) }
    K.limb(grey, V(a, Z0 + 0.03), V(d, PTOP + 0.03), 0.1, 0.1, 4)
  }

  // ----- stair tower and its glazed link to the shaft ---------------------------
  {
    const x = 1.75, y0 = -15.65, y1 = -11.5, top = 18.4
    const sides: [XY, XY][] = [[[-x, y0], [x, y0]], [[x, y0], [x, y1]], [[x, y1], [-x, y1]], [[-x, y1], [-x, y0]]]
    for (const [a, b] of sides) {
      const F = face(a, b)
      K.flat(detail ? brick : ochre, F, rect(0, F.L, 8, top), 0)
      if (detail) bands(F, 0, F.L, 8.9, top)
    }
    K.box(grey, -x - 0.07, x + 0.07, y0 - 0.07, y1 + 0.07, top, top + 0.18, '')
    const g0 = -11.56, g1 = -7.2, h = 1.5
    for (const s of [-1, 1]) {
      poly(win, [[s * h, g0, 13.6], [s * h, g1, 13.6], [s * h, g1, 17], [s * h, g0, 17]], [s, 0, 0])
      poly(glass, [[s * (h + 0.1), g0, 16.95], [s * (h + 0.1), g1, 16.95], [0, g1, 18.3], [0, g0, 18.3]], [s * 1.35, 0, h])
      if (detail) for (const y of [-10.4, -9.4, -8.4]) K.limb(grey, [s * h, y, 15], [s * h, y, 17], 0.06, 0.06, 4)
    }
  }

  // ----- the tower ----------------------------------------------------------------
  const n = detail ? 56 : 24
  K.lathe(white, 0, 0, [[7.4, PTOP], [7.4, 18.75], [7.62, 18.8], [7.76, 19.0], [7.78, 19.2], [7.66, COLLAR - 0.05], [7.5, COLLAR], [7.2, COLLAR], [7.2, 17.5]].filter((p: number[], i: number) => detail || ![2, 3, 5].includes(i)) as [number, number][], n, { top: false })
  K.lathe(grey, 0, 0, [[7.21, 17.5], [4.7, 17.5]], n, { top: false })
  K.lathe(white, 0, 0, [[4.78, 17.5], [4.78, 19.95], [R, 19.95]], n, { top: false })
  const zs = detail ? [19.95, 28, 40, 60, 80, 105, SHAFT - 0.55] : [19.95, 32, 60, 95, SHAFT - 0.55]
  K.lathe(white, 0, 0, zs.map((z: number): [number, number] => [R, z]), n, { top: false })
  K.lathe(white, 0, 0, (detail ? [[R, SHAFT - 0.55], [4.46, SHAFT - 0.5], [4.6, SHAFT - 0.3], [4.6, SHAFT - 0.1], [4.46, SHAFT + 0.1], [4.1, SHAFT + 0.1], [4.1, SHAFT - 0.25]] : [[R, SHAFT - 0.55], [4.6, SHAFT - 0.45], [4.6, SHAFT + 0.1], [4.1, SHAFT + 0.1], [4.1, SHAFT - 0.25]]) as [number, number][], n, { top: false })
  K.lathe(grey, 0, 0, [[4.11, SHAFT - 0.25], [2.6, SHAFT - 0.25]], n, { top: false })
  if (detail) for (let i = 0; i < 24; i++) { // rail on the collar
    const p = (k: number, z: number): V3 => [7.3 * Math.cos((Math.PI * k) / 12), 7.3 * Math.sin((Math.PI * k) / 12), z]
    K.limb(grey, p(i, COLLAR - 0.02), p(i, COLLAR + 0.85), 0.03, 0.03, 4); K.limb(grey, p(i, COLLAR + 0.83), p(i + 1, COLLAR + 0.83), 0.03, 0.03, 4)
  }
  // six slots a tier, the lowest three tiers tall, the top one shorter
  const slot = (az: number, z: number, w: number, h: number, part: Part, d = 0.1) => {
    const a = (az * Math.PI) / 180, c: XY = [Math.cos(a) * (R - 0.02), Math.sin(a) * (R - 0.02)], t: XY = [-Math.sin(a), Math.cos(a)]
    const F = face([c[0] - t[0] * w * 0.5, c[1] - t[1] * w * 0.5], [c[0] + t[0] * w * 0.5, c[1] + t[1] * w * 0.5])
    K.fbox(part, F, 0, w, z - h / 2, z + h / 2, -0.1, d)
    return F
  }
  for (const [z, h] of [[48.9, 2.0], [82.3, 2.0], [117.6, 2.0], [127.3, 1.6]]) for (let i = 0; i < 6; i++) {
    const F = slot(30 + 60 * i, z, detail ? 0.7 : 0.8, h, grey) // louvres, dark by night
    if (detail) { K.fbox(grey, F, -0.09, 0, z - h / 2 - 0.09, z + h / 2 + 0.09, -0.1, 0.17); K.fbox(grey, F, 0.7, 0.79, z - h / 2 - 0.09, z + h / 2 + 0.09, -0.1, 0.17); for (const e of [-1, 1]) K.fbox(grey, F, 0, 0.7, z + (e * h) / 2 - (e < 0 ? 0.09 : 0), z + (e * h) / 2 + (e < 0 ? 0 : 0.09), -0.1, 0.17) }
  }
  slot(-30, 121.3, 0.95, 0.95, grey, 0.35); slot(0, 109.8, 0.8, 1.1, grey, 0.25)
  if (detail) for (let i = 0; i < 6; i++) { slot(30 + 60 * i, 129.0, 0.24, 0.24, grey, 0.32); slot(30 + 60 * i, 85.1, 0.22, 0.22, grey, 0.28) } // aviation lights
  // the glass cone: sixteen flat sides, ring bars, a metal tip
  const m = detail ? 16 : 12, cz = SHAFT - 0.25, cr = (z: number) => 2.78 + ((0.95 - 2.78) * (z - cz)) / (CONE - cz)
  K.lathe(glass, 0, 0, [[cr(cz), cz], [cr(CONE), CONE]], m, { flat: true, top: false })
  if (detail) for (let i = 0; i < m; i++) { const a = Math.PI / m + (2 * Math.PI * i) / m, p = (z: number): V3 => [Math.cos(a) * cr(z), Math.sin(a) * cr(z), z]; K.limb(grey, p(cz), p(CONE), 0.05, 0.04, 4) }
  for (const f of detail ? [0.1, 0.29, 0.46, 0.64, 0.83] : [0.29, 0.64]) { const z = cz + f * (CONE - cz), h = detail ? 0.05 : 0.09; K.lathe(grey, 0, 0, [[cr(z) - 0.08, z - h], [cr(z) + 0.07, z - h], [cr(z) + 0.05, z + h], [cr(z) - 0.08, z + h]], m, { flat: true, top: false }) }
  K.lathe(grey, 0, 0, [[0.9, CONE - 0.05], [1.08, CONE - 0.05], [1.08, CONE + 0.12], [0.9, CONE + 0.14], [0.86, CONE + 0.75], [0.07, SPIKE]], m, { flat: true })
  K.limb(grey, [0, 0, SPIKE - 0.1], [0, 0, TIP], 0.06, 0.04, 4)
  if (detail) { K.limb(grey, [0, 0, SPIKE + 0.12], [0.55, 0, SPIKE + 0.12], 0.04, 0.04, 4); K.limb(grey, [0.52, 0, SPIKE + 0.05], [0.52, 0, SPIKE + 0.85], 0.035, 0.03, 4) }
  if (detail) for (let i = 0; i < 7; i++) { const z = CONE + 1 + i * 0.42, r = 0.86 - (0.79 * (z - CONE - 0.75)) / (SPIKE - CONE - 0.75); K.limb(grey, [r - 0.05, 0, z], [r + 0.28, 0, z], 0.035, 0.035, 4) }

  // the duct from the west roof up to the collar
  {
    const a: V3 = [-17.6, 0.3, 8.9], b: V3 = [-7.6, 0.3, 18.2]
    for (const y of detail ? [-0.35, 0.35] : [0]) K.limb(grey, [a[0], a[1] + y, a[2]], [b[0], b[1] + y, b[2]], detail ? 0.28 : 0.5, detail ? 0.28 : 0.5, detail ? 8 : 4)
    K.box(grey, -18.6, -17.2, -0.7, 1.3, FLAT, 9.7, 'b')
    if (detail) for (const x of [-15.9, -12.6, -9.9]) for (const y of [-0.5, 1.1]) K.limb(grey, [x, y, x < -B ? FLAT : FLAT + ((x + B) / 6.05) * 8.15], [x, y, 8.9 + ((x + 17.6) / 10) * 9.3], 0.06, 0.06, 4)
  }

  // ----- glazed bridges to the north hall --------------------------------------------
  for (const s of [-1, 1]) {
    const x0 = s > 0 ? B : -17.8, x1 = s > 0 ? 17.8 : -B, y0 = N, y1 = HS
    K.box(grey, x0, x1, y0, y1, 4.5, 4.85, 'ns'); K.box(grey, x0, x1, y0, y1, 7.85, 8.2, 'ns')
    for (const e of [0, 1]) {
      const F = e ? face([x1, y0], [x1, y1]) : face([x0, y1], [x0, y0])
      K.flat(win, F, rect(0, F.L, 4.85, 7.85), -0.12)
      if (!detail) continue
      for (let i = 0; i < 6; i++) { const w = F.L / 6; K.bar(grey, F, [i * w + 0.05, i % 2 ? 7.8 : 4.9], [(i + 1) * w - 0.05, i % 2 ? 4.9 : 7.8], 0.14, -0.12, 0); K.fbox(grey, F, Math.max(0, i * w - 0.06), i * w + 0.06, 4.85, 7.85, -0.12, -0.02) }
    }
  }

  // ----- north hall: a brick ring with a court, and the high vaulted hall ----------------
  const cx: [number, number] = [-11.2, 11.0], cy: [number, number] = [49.0, 57.1], hx = 15.4, arc = (x: number) => 12.9 - 1.9 * (x / hx) ** 2
  // the ring roof stops at the hall; the hall's own walls stand on it
  const hall: XY[] = [[HL, HS], [-B, HS], [-B, HR], [B, HR], [B, HS], [HE, HS], [HE, HN], [hx, HN], [hx, cy[1]], [cx[1], cy[1]], [cx[1], cy[0]], [cx[0], cy[0]], [cx[0], cy[1]], [-hx, cy[1]], [-hx, HN], [HL, HN]]
  roof(hall)
  brickWall([HL, HS], [-B, HS], []); brickWall([-B, HS], [-B, HR], []); brickWall([B, HR], [B, HS], []); brickWall([B, HS], [HE, HS], [])
  brickWall([-B, HR], [B, HR], [2.6, 6.2, 9.8, 13.4, 17, 20.6, 24.2, 27.8].flatMap((s: number): Open[] => [{ s, w: 2.2, h0: 5.4, h1: 7.2 }, { s, w: 2.2, h0: 1.6, h1: 3.4 }]))
  const rows = (skip: number): Open[] => Array.from({ length: 14 }, (_: unknown, i: number) => i).flatMap((i: number): Open[] => i === skip ? [{ s: 2.8 + i * 3.5, w: 1.9, h0: 0.6, h1: 7.4 }] : [{ s: 2.8 + i * 3.5, w: 2.4, h0: 5.6, h1: 7.2 }, { s: 2.8 + i * 3.5, w: 2.4, h0: 1.7, h1: 3.4 }])
  brickWall([HE, HS], [HE, HN], rows(3)); brickWall([HL, HN], [HL, HS], rows(-1))
  brickWall([HE, HN], [hx, HN], []); brickWall([-hx, HN], [HL, HN], [])
  // court walls
  const band = (L: number): Open[] => Array.from({ length: Math.floor((L - 1) / 2.6) }, (_: unknown, i: number) => 1.8 + i * 2.6).flatMap((s: number): Open[] => [{ s, w: 1.9, h0: 5.4, h1: 7.2, low: false }, { s, w: 1.9, h0: 1.2, h1: 3.4, low: false }])
  brickWall([cx[1], cy[0]], [cx[0], cy[0]], band(22.2)); brickWall([cx[1], cy[1]], [cx[1], cy[0]], band(8.1)); brickWall([cx[0], cy[0]], [cx[0], cy[1]], band(8.1))
  // vault, eight or fourteen flat strips, 0.45 m thick with a white edge
  const q = detail ? 14 : 8, X = Array.from({ length: q + 1 }, (_: unknown, i: number) => -hx - 0.35 + ((2 * hx + 0.7) * i) / q), y0 = cy[1] - 0.35, y1 = HN + 0.35
  for (let i = 0; i < q; i++) {
    const [a, b] = [X[i], X[i + 1]], za = arc(a), zb = arc(b), nn = (x: number): V3 => { const s = (3.8 * x) / hx ** 2, l = Math.hypot(s, 1); return [s / l, 0, 1 / l] }, o: number[] = [0, 0]
    white.tri([a, y0, za], [b, y0, zb], [b, y1, zb], o, o, o, [nn(a), nn(b), nn(b)]); white.tri([a, y0, za], [b, y1, zb], [a, y1, za], o, o, o, [nn(a), nn(b), nn(a)])
    poly(white, [[a, y0, za - 0.4], [b, y0, zb - 0.4], [b, y1, zb - 0.4], [a, y1, za - 0.4]], [0, 0, -1])
    for (const [y, k] of [[y0, -1], [y1, 1]]) poly(white, [[a, y, za - 0.4], [b, y, zb - 0.4], [b, y, zb], [a, y, za]], [0, k, 0])
  }
  for (const s of [-1, 1]) poly(white, [[s * X[q], y0, arc(X[q]) - 0.4], [s * X[q], y1, arc(X[q]) - 0.4], [s * X[q], y1, arc(X[q])], [s * X[q], y0, arc(X[q])]], [s, 0, 0])
  // its glass walls: north front to the ground, court side, clerestories over the ring roof
  const gable = (F: Face, sgn: number, z0: number, a: number, b: number): XY[] => {
    const k = q, top = Array.from({ length: k + 1 }, (_: unknown, i: number): XY => { const s = b + ((a - b) * i) / k; return [s, arc(sgn * (s - F.L / 2)) - 0.36] })
    return [[a, z0], [b, z0], ...top]
  }
  const NF = face([hx, HN], [-hx, HN]), SF = face([-hx, cy[1]], [hx, cy[1]])
  K.flat(win, NF, gable(NF, -1, 0, 0, NF.L), 0)
  K.flat(win, SF, gable(SF, 1, FLAT, 0, SF.L), 0)
  K.flat(win, SF, rect(hx + cx[0], hx + cx[1], 0, FLAT), 0)
  for (const F of [face([hx, cy[1]], [hx, HN]), face([-hx, HN], [-hx, cy[1]])]) {
    K.flat(win, F, rect(0, F.L, FLAT, arc(hx) - 0.36), 0)
    if (detail) for (let i = 0; i <= 24; i++) { const s = 0.13 + ((F.L - 0.26) * i) / 24; K.fbox(grey, F, s - 0.05, s + 0.05, FLAT, arc(hx) - 0.38, 0, 0.12) }
  }
  {
    const zt = (s: number) => arc(s - hx) - 0.38, m2 = detail ? 24 : 8
    for (let i = 0; i <= m2; i++) { const s = 0.08 + ((NF.L - 0.16) * i) / m2; K.fbox(grey, NF, s - 0.05, s + 0.05, 0, zt(s), 0, 0.14); if (detail && i % 2 === 0) K.fbox(grey, SF, s - 0.05, s + 0.05, s > hx + cx[0] && s < hx + cx[1] ? 0 : FLAT, zt(s), 0, 0.12) }
    if (detail) for (let z = 1.35; z < 12.4; z += 1.22) { const h = z + 0.38 <= arc(hx) ? hx : Math.min(hx, hx * Math.sqrt((12.9 - 0.42 - z) / 1.9)); K.fbox(grey, NF, hx - h, hx + h, z - 0.04, z + 0.04, 0, 0.08); if (z > 8.5) K.fbox(grey, SF, hx - h, hx + h, z - 0.04, z + 0.04, 0, 0.07) }
    if (detail) { for (let i = 0; i <= 4; i++) K.fbox(white, NF, hx - 2.1 + i * 1.0, hx - 1.9 + i * 1.0, 0, 4.2, 0, 0.22); K.fbox(white, NF, hx - 2.1, hx + 2.1, 4.2, 4.4, 0, 0.22) }
  }
  // plant on the ring roof, the white strip on the parapet to the yard
  K.box(white, -5.9, 6.6, HR - 0.02, HR + 0.5, EAVE + 0.06, EAVE + 0.3, '')
  K.box(grey, -11.2, -9.2, 42.6, 47.2, FLAT, 9.9, 'b')
  if (detail) { K.box(white, -18.2, -17.2, 66.8, 69, FLAT, 9.6, 'b'); K.box(grey, 19, 22.6, -21.8, -19.4, FLAT, 9.6, 'b'); K.box(white, 16.6, 17.2, -8.4, -7.8, FLAT, 9.2, 'b') }

  // ----- the yard: pump house with a metal roof, two white tanks -------------------------
  {
    const c: XY = [-3.45, 25.2], r = 4.75, xr = -0.3, a0 = Math.acos((xr - c[0]) / r), k = detail ? 28 : 12
    const D = Array.from({ length: k + 1 }, (_: unknown, i: number): XY => { const a = a0 + ((2 * Math.PI - 2 * a0) * i) / k; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] })
    for (let i = 0; i < D.length; i++) { const p = D[i], o = D[(i + 1) % D.length]; const F = face(p, o); K.flat(grey, F, rect(0, F.L, 0, 2.9), 0); poly(grey, [[p[0], p[1], 2.9], [o[0], o[1], 2.9], [c[0], c[1], 3.5]], [(p[0] + o[0]) / 2 - c[0], (p[1] + o[1]) / 2 - c[1], 8]) }
    for (const y of [23.55, 27.45]) {
      const t = detail ? 24 : 12
      K.lathe(white, 1.67, y, [[1.72, 0], [1.72, 11.2], [0.9, 11.65]], t)
      if (!detail) continue
      for (let i = 0; i < 8; i++) { const a = (Math.PI * i) / 4, b = a + Math.PI / 4, p = (g: number, z: number): V3 => [1.67 + 1.6 * Math.cos(g), y + 1.6 * Math.sin(g), z]; K.limb(grey, p(a, 11.15), p(a, 12.3), 0.04, 0.04, 4); K.limb(grey, p(a, 12.3), p(b, 12.3), 0.04, 0.04, 4) }
      K.limb(grey, [1.67, y, 11.5], [1.67, y, 12.2], 0.35, 0.35, 8)
    }
  }
  if (detail) for (const [x, y] of [[-13.6, 16.0], [-12.7, 16.6]]) K.limb(grey, [x, y, 0], [x, y, 9.6], 0.3, 0.3, 8) // vent pipes in the corner

  // ----- the membrane roof before the east entrance ----------------------------------------
  {
    const c: XY = [29.3, 2.75], A = 6.6, Q = 4.25, th = (57 * Math.PI) / 180, k = detail ? 36 : 18, V = detail ? [0.04, 0.14, 0.3, 0.52, 0.76, 1] : [0.05, 0.25, 0.6, 1]
    const at = (v: number, i: number, dz: number): V3 => {
      const a = (2 * Math.PI * i) / k, sc = 1 - 0.05 * v * (1 - Math.cos(6 * a)) / 2, x = A * v * sc * Math.cos(a), y = Q * v * sc * Math.sin(a)
      return [c[0] + x * Math.cos(th) - y * Math.sin(th), c[1] + x * Math.sin(th) + y * Math.cos(th), 3.35 + 4.0 * Math.max(0, 1 - v) ** 2.3 + 0.25 * v ** 3 * (1 - Math.cos(6 * a)) / 2 + dz]
    }
    const nrm = (v: number, i: number): V3 => { const e = 0.01, p = at(v, i, 0), a = at(v + e, i, 0), b = at(v, i + 0.05, 0), u = [a[0] - p[0], a[1] - p[1], a[2] - p[2]], w = [b[0] - p[0], b[1] - p[1], b[2] - p[2]], o: V3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...o); return [o[0] / l, o[1] / l, o[2] / l] }
    const o: number[] = [0, 0], neg = (p: V3): V3 => [-p[0], -p[1], -p[2]]
    for (let j = 0; j < V.length - 1; j++) for (let i = 0; i < k; i++) {
      const v = V[j], w = V[j + 1], n4 = [nrm(v, i), nrm(w, i), nrm(w, i + 1), nrm(v, i + 1)], p = [at(v, i, 0), at(w, i, 0), at(w, i + 1, 0), at(v, i + 1, 0)], u = [at(v, i, -0.1), at(w, i, -0.1), at(w, i + 1, -0.1), at(v, i + 1, -0.1)]
      white.tri(p[0], p[1], p[2], o, o, o, [n4[0], n4[1], n4[2]]); white.tri(p[0], p[2], p[3], o, o, o, [n4[0], n4[2], n4[3]])
      white.tri(u[0], u[2], u[1], o, o, o, [neg(n4[0]), neg(n4[2]), neg(n4[1])]); white.tri(u[0], u[3], u[2], o, o, o, [neg(n4[0]), neg(n4[3]), neg(n4[2])])
      if (j === V.length - 2) poly(white, [u[1], u[2], p[2], p[1]], [p[1][0] - c[0], p[1][1] - c[1], 0])
    }
    K.limb(grey, [c[0], c[1], 0], [c[0], c[1], 7.45], 0.3, 0.27, detail ? 10 : 6)
    for (let i = 0; i < 6; i++) { const p = at(0.985, (k * i) / 6, -0.05); K.limb(grey, [c[0] + (p[0] - c[0]) * 1.0, c[1] + (p[1] - c[1]) * 1.0, 0], p, 0.07, 0.07, 4) }
  }

  // ----- materials ---------------------------------------------------------------------------
  const M = (part: Part, material: MaterialSpec) => ({ part, material })
  // by night the shaft is floodlit from the collar, weaker with height; collar, stair tower and cone are lit too
  const core = (p: V3) => Math.hypot(p[0], p[1]) < 8 && p[2] > PTOP
  const lit = (p: V3, nn: V3) => (!core(p) || nn[2] > 0.9 ? 0 : p[2] < 21 ? 0.75 : 0.95 - 0.55 * Math.min(1, (p[2] - 20) / 110))
  const stair = (p: V3) => (Math.abs(p[0]) < 1.9 && p[1] < -11.4 && p[1] > -15.8 && p[2] > 8.8 ? 0.55 : 0)
  // The street lies about 0.45 m over z 0: heights above are counted from LoD2's ground, so lift them.
  for (const part of [brick, ochre, white, grey, glass, win]) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT * Math.min(1, Math.max(0, (part.pos[i] - 0.2) / 0.6))
  return [
    M(brick, { ...finish('clinker', 0x7d6a63), floodlight: stair }), M(ochre, { ...finish('ochre-brick', detail ? 0xb0824f : 0x9a7a5e), floodlight: stair }),
    M(white, { ...finish('concrete-white', 0xe6e9e7), floodlight: lit }), M(grey, { ...finish('steel-grey', 0x7b8082), floodlight: (p: V3) => (p[2] > SHAFT ? 0.8 : 0) }),
    M(glass, { ...finish('glass', 0xb4c9d2, 0.3), floodlight: (p: V3) => (p[2] > SHAFT - 1 ? 0.75 : 0) }), M(win, PALETTE.window),
  ]
}
await save('bremen-fallturm', build)
