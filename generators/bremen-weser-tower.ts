/**
 * Weser Tower, Am Weser-Terminal 1, Bremen: the office tower by Helmut Jahn at
 * the edge of the Überseestadt, begun in 2007 and finished in 2010, 82 m high
 * with 22 storeys (German Wikipedia, "Weser Tower"; OSM building:levels).
 *
 * Identity: a slab of dark glass with banded wings and a smooth glass bay in
 * the middle of its west face; an open glass crown over all of it; and the
 * plane of the east face carried on past both ends as a braced steel and glass
 * screen, wide at the foot in the south and at the head in the north, so that
 * the east side reads as a sheared parallelogram.
 *
 * Frame: x right (east), y forward (north), z up, metres, turned by the
 * placement's bearing of 4.5 degrees. The origin is the centre of the slab in
 * the LoD2 model and the aerial; the OSM outline lies about 2.5 m further
 * north. z 0 is the lowest map terrain under the plan (foot of the south
 * screen), the street G = 0.45 m above it.
 *
 * Sources
 *  - OSM way/67446691. (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model (2026) and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0.
 *    https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *    https://geodienste.bremen.de/wms_dop20_2023
 *  - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *    2012-08-08-fotoflug-bremen zweiter flug 0847.JPG and ... 1323.JPG
 *    (Bin im Garten, CC BY 4.0, 8 Aug 2012: bays, roof, both screens);
 *    Weser Tower 0831.jpg (Romwriter, CC BY-SA 3.0, 21 March 2010: storeys);
 *    WesertowerBremen2.JPG (Florean Fortescue, public domain, 4 March 2010);
 *    Bremen weser tower 2265, 3923, 3930.JPG and, for the night, Bremen weser
 *    tower led 5331.jpg (m.shepherd, CC BY-SA 3.0, 2010); Weser Tower
 *    (8668982371).jpg (Andreas Dantz, CC BY 2.0, 21 April 2013, night);
 *    Bremen DLRG PD 2010 04.JPG (Sterilgutassistentin, CC BY-SA 3.0, 22 Aug
 *    2010); Weser Tower.jpg (GerryNaughton, CC BY-SA 4.0, 11 July 2026: east
 *    face); Weser-towerP6050077.JPG (Tobias Stadtlander, CC BY-SA 3.0, 5 June
 *    2009: north screen).
 *
 * Published: 82 m, 22 storeys. Measured: slab 18.8 x 43.2 m, upper and lower
 * roof, canopy 4.6 x 7.6 m at 4.6 m (LoD2); solar roof, gantry and vents
 * (aerials). Counted: ground floor + 21 storeys of 3.47 m; west face 10 + 12 +
 * 10 bays, ends 7 bays. Scaled from photos: crown 5.4 m; screens 6 m wide at
 * the broad end and 1 m at the narrow one, bracing over three storeys each.
 * Estimated: 30 bays on the east face, depth of frames, plant rooms.
 * Invented: the doors under the canopy, since no open photo shows them, and
 * which sun blinds are down: a few on each side. In one photo of 2010 the whole
 * south end is closed, in another it is open; it is shown open.
 *
 * Night: light strips on the crown's east fins and on the bars of the screens,
 * bluish white in December 2010 and blue in April 2013; the red corner lights
 * are left out (a seventh material).
 *
 * Copyright: Helmut Jahn died in 2021, so the building is protected until the
 * end of 2091. This is a simplified rendering of its outside, which stands
 * permanently on a public place (section 59 UrhG). CC0 covers only our
 * modelling.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { face, makeKit, poly, save, triangulate, type Face, type XY } from './bremen-baumwollboerse'
import { dropHidden } from './bremen-hidden'

const G = 0.45 // street level above the lowest map terrain (at the foot of the south screen)
const X = 9.1, Y = 21.3 // glass planes; frames stand 0.3 to 0.55 proud
const GF = 3.7, ST = 3.47, N = 21 // ground floor, storey, storeys above it
const fl = (k: number) => G + GF + ST * k // floor lines, k = 0..21
const DECK = G + 77.4, TOP = G + 82
const CX = 9.55, CY = 8.6 // smooth middle bay of the west face
const PV = 0.8 // east edge of the upper roof

function build(detail: boolean) {
  const win = new Part(), frame = new Part(), trim = new Part(), roof = new Part(), glass = new Part(), led = new Part()
  const { flat, fbox, box, limb } = makeKit(detail, trim, win, roof)
  const W = face([-X, Y], [-X, -Y]), S = face([-X, -Y], [X, -Y]), E = face([X, -Y], [X, Y]), Nf = face([X, Y], [-X, Y])
  /** A solid over a plan outline. */
  function prism(part: Part, pts: XY[], z0: number, z1: number, caps = 'tb') {
    pts.forEach((p: XY, i: number) => { const q = pts[(i + 1) % pts.length]; poly(part, [[p[0], p[1], z0], [q[0], q[1], z0], [q[0], q[1], z1], [p[0], p[1], z1]], [q[1] - p[1], p[0] - q[0], 0]) })
    for (const t of triangulate(pts)) {
      if (caps.includes('t')) poly(part, t.map(([x, y]: XY): V3 => [x, y, z1]), [0, 0, 1])
      if (caps.includes('b')) poly(part, t.map(([x, y]: XY): V3 => [x, y, z0]), [0, 0, -1])
    }
  }

  // ===== glass body =====================================================================
  const top = fl(N)
  for (const F of [S, E, Nf]) flat(win, F, [[0, 0], [F.L, 0], [F.L, top], [0, top]], 0)
  const c0 = Y - CY, c1 = Y + CY // the middle bay along W
  for (const [a, b] of [[0, c0], [c1, 2 * Y]] as XY[]) flat(win, W, [[a, 0], [b, 0], [b, top], [a, top]], 0)
  // the middle bay stands 0.45 m proud and runs up to the crown
  const CB = 5.4 // its depth
  fbox(win, W, c0, c1, 0, TOP - 0.45, -CB, CX - X, 'tbk'); fbox(win, W, c0, c1, TOP - 0.45, TOP - 0.2, -CB, CX - X, 'tbklr'); fbox(trim, W, c0, c1, TOP - 0.45, TOP - 0.2, -CB, CX - X, 'tbkf')

  // ===== corner columns, chamfered ======================================================
  const o = 0.38, w = 0.85, ch = 0.22
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]) {
    const p: XY[] = ([[X + o - w, Y + o - w], [X + o, Y + o - w], [X + o, Y + o - ch], [X + o - ch, Y + o], [X + o - w, Y + o]] as XY[]).map(([x, y]: XY): XY => [x * sx, y * sy])
    prism(frame, sx * sy > 0 ? p : p.reverse(), 0, top + 1.3, 't')
    box(trim, sx > 0 ? X - 0.05 : -X - 0.25, sx > 0 ? X + 0.25 : -X + 0.05, sy > 0 ? Y - 0.05 : -Y - 0.25, sy > 0 ? Y + 0.25 : -Y + 0.05, top + 1.3, TOP, 'b')
  }

  // ===== banded facades ==================================================================
  const cw = w - o // column width on the glass plane
  type Run = { F: Face; a: number; b: number; n: number }
  const RUNS: Run[] = [
    { F: W, a: cw, b: c0, n: 10 }, { F: W, a: c1, b: 2 * Y - cw, n: 10 },
    { F: E, a: cw, b: 2 * Y - cw, n: 30 }, { F: S, a: cw, b: 2 * X - cw, n: 7 }, { F: Nf, a: cw, b: 2 * X - cw, n: 7 },
  ]
  // lowered blinds, [storey, first bay, bays]: a few, as in every photo
  const BLINDS: [number, number, number][][] = [
    [[4, 2, 3], [15, 6, 2]],
    [[12, 5, 5], [8, 5, 5], [17, 0, 2]],
    [[19, 1, 1], [19, 6, 1], [15, 3, 2], [13, 2, 1], [12, 10, 1], [10, 15, 2], [7, 5, 1], [7, 20, 1], [5, 1, 2], [16, 24, 1], [3, 12, 2]],
    [[17, 3, 2], [12, 0, 2], [8, 4, 3], [4, 1, 1]],
    [[14, 2, 2], [6, 4, 3]],
  ]
  const step = detail ? 1 : 2, k0 = detail ? 0 : 1 // the low model joins storeys in pairs
  const H0 = detail ? 0.4 : 0.5, H1 = detail ? 0.3 : 0.4 // floor bands, below and above the floor line
  RUNS.forEach((r: Run, ri: number) => {
    const { F, a, b, n } = r, pw = (b - a) / n
    const every = detail || n === 7 ? 1 : 2, mw = detail ? 0.05 : 0.1
    for (let i = 0; i <= n; i += every) { if (i === 0 || i === n) continue; fbox(detail ? frame : trim, F, a + pw * i - mw, a + pw * i + mw, G, top, 0, 0.2, 'ktb') }
    for (let k = k0; k <= N; k += step) {
      const z = fl(k), h0 = H0, h1 = k === N ? 0.45 : H1
      fbox(frame, F, a, b, z - h0, z + h1, 0, 0.32, 'klr')
      // the pale housing of the sun blinds under each floor band
      // and the guide rods they run on, from the housing to the band below
      if (detail && k > 0) for (let i = 0; i <= n; i++) { const s = Math.min(b - 0.12, Math.max(a + 0.12, a + pw * i)); fbox(trim, F, s - 0.035, s + 0.035, fl(k - 1) + H1 - 0.1, z - h0 - 0.16, 0.27, 0.4, 'tb') }
      if (k > 0) fbox(trim, F, a + 0.08, b - 0.08, z - h0 - (detail ? 0.16 : 0.24), z - h0, 0, 0.52, 'k')
    }
    for (const [k, i0, m] of BLINDS[ri]) {
      const z0 = fl(k) + 0.42, z1 = fl(k + 1) - H0 - 0.1
      if (detail) fbox(trim, F, a + pw * i0, a + pw * (i0 + m), z0, z1, 0, 0.1, 'kt')
      else if (m > 4 && k % 2 === 0) fbox(trim, F, a + pw * i0 + 0.15, a + pw * (i0 + m) - 0.15, z0, z1, 0, 0.3, 'kt')
    }
    // plinth
    fbox(frame, F, a, b, 0, G + 0.3, 0, 0.27, 'kblr')
    // ----- the open crown: upstand, fins, handrail, one sheet of clear glass
    const cn = detail ? n : Math.ceil(n / 2), cp = (b - a) / cn, fin = F === E ? led : trim
    fbox(trim, F, a, b, top + 0.45, top + 1.25, -0.25, 0.1, 'b')
    for (let i = 0; i <= cn; i++) { const s = a + cp * i, t = detail ? 0.055 : 0.1; fbox(fin, F, s - t, s + t, top + 1.25, TOP, -0.2, 0.22, 'b') }
    fbox(frame, F, a, b, TOP - 0.55, TOP - 0.35, -0.45, -0.2, '')
    flat(glass, F, [[a, top + 1.25], [b, top + 1.25], [b, TOP - 0.1], [a, TOP - 0.1]], 0.1)
  })

  // ===== the smooth middle bay ===========================================================
  const M = face([-CX, CY], [-CX, -CY]), mp = (2 * CY) / 12, mt = detail ? 0.045 : 0.08
  for (let i = 0; i <= 12; i += detail ? 1 : 2) { const s = Math.min(2 * CY - mt, Math.max(mt, mp * i)); fbox(trim, M, s - mt, s + mt, G + 0.3, TOP - 0.1, 0, 0.09, 'ktb') }
  for (let k = k0; k <= N + 1; k += step) {
    const z = k > N ? TOP - 0.36 : fl(k)
    fbox(trim, M, 0, 2 * CY, z - mt, z + mt, 0, 0.16, 'k')
    if (detail && k > 0 && k <= N) fbox(trim, M, mp * 5, mp * 7, z - 0.72, z - 0.62, 0, 0.16, 'k')
  }
  fbox(frame, M, 0, 2 * CY, 0, G + 0.3, 0, 0.2, 'kb')
  for (const i of [1, 8]) { // door pairs under the middle bay
    const s = mp * i
    fbox(frame, M, s - 0.12, s + 0.12, G + 0.3, G + 2.6, 0, 0.3, 'kb'); fbox(frame, M, s + 2 * mp - 0.12, s + 2 * mp + 0.12, G + 0.3, G + 2.6, 0, 0.3, 'kb')
    fbox(frame, M, s - 0.12, s + 2 * mp + 0.12, G + 2.6, G + 2.85, 0, 0.3, 'k')
  }
  // its roof: a low rim and the vent hoods
  const rim = 0.3
  box(roof, -CX, -X + CB, -CY, CY, TOP - 0.7, TOP - 0.6, 'bnsew')
  const ex = -X + CB
  box(trim, -CX - 0.06, -CX + rim, -CY - 0.06, CY + 0.06, TOP - 0.2, TOP); box(trim, ex - rim, ex + 0.06, -CY - 0.06, CY + 0.06, TOP - 0.2, TOP)
  for (const y of [-CY, CY]) box(trim, -CX + rim, ex - rim, y < 0 ? y - 0.06 : y - rim, y < 0 ? y + rim : y + 0.06, TOP - 0.2, TOP, 'we')
  box(trim, -CX + rim, ex - rim, -CY + rim, -CY + rim + 0.05, TOP - 0.7, TOP - 0.2, 'tbwes'); box(trim, -CX + rim, ex - rim, CY - rim - 0.05, CY - rim, TOP - 0.7, TOP - 0.2, 'tbwen')
  box(trim, -CX + rim, -CX + rim + 0.05, -CY + rim, CY - rim, TOP - 0.7, TOP - 0.2, 'tbnsw'); box(trim, ex - rim - 0.05, ex, -CY, CY, TOP - 0.7, TOP - 0.2, 'tbns')
  for (const [x, y] of (detail ? [[-7.6, 6], [-6.9, 2.6], [-7.8, 2.2], [-7.4, -1.8], [-6.6, -2.0], [-7.7, -6]] : [[-7.4, 4], [-7.4, -4]]) as XY[]) { box(trim, x - 0.65, x + 0.65, y - 0.6, y + 0.6, TOP - 0.6, TOP + 0.15, 'b'); if (detail) box(frame, x - 0.35, x + 0.35, y - 0.35, y + 0.35, TOP + 0.15, TOP + 0.4, 'b') }

  // ===== roofs ===========================================================================
  box(roof, -X, X, -Y, Y, DECK - 0.1, DECK, 'bnsew')
  // plant rooms under the upper roof, seen through the glass of the crown
  for (const s of [-1, 1]) box(trim, -X + 1.5, PV - 0.7, s > 0 ? CY : -Y + 1.6, s > 0 ? Y - 1.6 : -CY, DECK, TOP - 0.75, 'bt')
  box(trim, -X + CB, PV - 0.7, -CY, CY, DECK, TOP - 0.75, 'btns')
  // the upper roof, a U round the middle bay, of solar panels
  const u: XY[] = [[PV, -Y + 0.45], [PV, Y - 0.45], [-X + 0.45, Y - 0.45], [-X + 0.45, CY], [-X + CB, CY], [-X + CB, -CY], [-X + 0.45, -CY], [-X + 0.45, -Y + 0.45]]
  prism(frame, u, TOP - 0.75, TOP - 0.45)
  const ZP = TOP - 0.45
  if (detail) {
    for (const s of [-1, 1]) {
      const y0 = s > 0 ? CY : -Y + 0.5, y1 = s > 0 ? Y - 0.5 : -CY
      for (let i = 0; i <= 5; i++) { const x = -X + 0.6 + 1.32 * i; box(trim, x - 0.03, x + 0.03, y0, y1, ZP, ZP + 0.07, 'b') }
      for (let i = 1; i < 7; i++) { const y = y0 + ((y1 - y0) * i) / 7; box(trim, -X + 0.6, -X + 7.2, y - 0.03, y + 0.03, ZP, ZP + 0.13, 'b') }
    }
    for (const x of [-2.2, 0.1]) box(trim, x - 0.09, x + 0.09, -16, 16, ZP, ZP + 0.3, 'b') // rails of the cleaning gantry
  }
  // the gantry at rest: trolley, boom and counterweight
  box(trim, -2.4, 0.3, -2.2, 0.8, ZP, ZP + 0.9, 'b'); box(trim, -1.3, -0.8, -9.2, 7.6, ZP + 0.9, ZP + 1.4)
  box(frame, -1.8, -0.3, -9.4, -7.8, ZP + 0.5, ZP + 1.75); box(trim, -1.6, -0.5, 6.2, 8.2, ZP + 0.6, ZP + 1.65)
  // four posts and rails of the parapet walk on the low east roof
  if (detail) for (const y of [-12, 0, 12]) box(frame, 5.4, 6.4, y - 0.6, y + 0.6, DECK, DECK + 0.45, 'b')

  // ===== the braced screens past the ends of the east face ===============================
  // One sheared plane: 6.1 m wide at the south foot and 1.1 at its head, the
  // other way round in the north.
  const px = X + 0.13
  for (const sgn of [-1, 1]) {
    const y0 = Y + o - 0.05 // where the wing leaves the corner column
    const f0 = sgn < 0 ? 6.0 : 0.9, f1 = sgn < 0 ? 1.0 : 6.1 // width past the column, at z 0 and at the top
    const wd = (z: number) => f0 + ((f1 - f0) * z) / TOP
    const at = (e: number, z: number): V3 => [px, sgn * (y0 + e), z]
    const F = sgn < 0 ? face([px, -y0], [px, -y0 - 10]) : face([px, y0], [px, y0 + 10]) // s = distance past the column
    limb(trim, at(f0, 0), at(f1, TOP), detail ? 0.2 : 0.28, detail ? 0.2 : 0.28, detail ? 8 : 4)
    const t = detail ? 0.1 : 0.16
    fbox(frame, F, 0, 0.16, top + 0.4, TOP, -0.1, 0.1, 'b')
    for (let k = k0; k <= N + 1; k += step) { const z = k > N ? TOP - 0.25 : fl(k); fbox(frame, F, 0, wd(z), z - t, z + t, -t, t, 'r') }
    for (let i = 1; i < 5; i++) { // glazing bars, which carry the light strips
      const e = 1.4 * i, zc = ((e - f0) / (f1 - f0)) * TOP
      const [a, b] = sgn < 0 ? [0, Math.min(TOP, zc)] : [Math.max(0, zc), TOP]
      if (b - a > 1 && (detail || i % 2 === 1)) fbox(led, F, e - t * 0.6, e + t * 0.6, a, b, 0.05, 0.05 + 2.2 * t, sgn < 0 ? 'b' : '')
    }
    for (let j = 0; j < 4; j++) { // bracing, one diagonal in three storeys
      const lo = sgn < 0 ? 3 * j : N - 3 - 3 * j
      limb(frame, at(wd(fl(lo)) - 0.1, fl(lo)), at(0.1, fl(lo + 3)), detail ? 0.11 : 0.17, detail ? 0.11 : 0.17, detail ? 6 : 4)
    }
    poly(glass, [at(0, G), at(wd(G), G), at(wd(TOP - 0.1), TOP - 0.1), at(0, TOP - 0.1)], [1, 0, 0])
  }

  // ===== the entrance canopy on the east side ============================================
  const ca = Y - 7.5, cb = Y + 0.1, cz = G + 4.6
  fbox(trim, E, ca, cb, cz - 0.3, cz, 0.3, 4.95, 'k')
  if (detail) {
    for (let i = 0; i <= 5; i++) { const s = ca + 0.1 + ((cb - ca - 0.2) * i) / 5; fbox(trim, E, s - 0.1, s + 0.1, cz, cz + 0.16, 0.3, 4.95, 'kb') }
    const s = (ca + cb) / 2
    for (const e of [-1.6, 0, 1.6]) fbox(frame, E, s + e - 0.1, s + e + 0.1, G + 0.3, G + 2.6, 0, 0.3, 'kb')
    fbox(frame, E, s - 1.7, s + 1.7, G + 2.6, G + 2.85, 0, 0.3, 'k')
  }

  const Sx = (part: Part, material: MaterialSpec) => ({ part, material })
  return [Sx(win, { name: 'window', color: 0x3e5a69, roughness: 0.35 }), Sx(frame, finish('steel-grey', 0x767a82)), Sx(trim, finish('aluminium', 0xa6a8a8)), Sx(roof, finish('gravel', 0xaca496)), Sx(glass, { name: 'glass', color: 0x9cc6d2, roughness: 0.2, opacity: 0.28, doubleSided: true }), Sx(led, finish('neon-light-strips', 0xc9d3e6))]
}
if (import.meta.main) await save('bremen-weser-tower', (detail: boolean) => dropHidden(build(detail)))
