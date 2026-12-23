/**
 * SAS Royal Hotel, Copenhagen (now Radisson Collection Royal Hotel) —
 * procedural, CC0-1.0, no textures. Writes the low model and the detail model.
 * bun generators/copenhagen-sas-royal-hotel.ts
 *
 * Arne Jacobsen, opened 1960: a slim slab hung with a curtain wall of grey-
 * green glass panels and aluminium profiles, over a long two-storey podium of
 * dark green enamelled plates with one band of windows. An open, set-back
 * storey parts the two.
 *
 * Map frame: x east, y north, z up, metres, turned by the bearing 328.76, so
 * that y runs along Hammerichsgade (north-west) and x across it. "North",
 * "south" and so on below mean this turned frame. Anchor 12.563416, 55.675046,
 * the podium outline's centroid.
 *
 * Evidence
 * - OSM way/229215455 (the podium's outline) and way/25520647 (the slab, 70 m,
 *   22 storeys). The slab's west end is mapped with small kinks no photo
 *   shows; here it is straight.
 * - Published: 69.6 m, 22 storeys, opened 1 July 1960, profiles 60 cm apart
 *   (Wikipedia, English and Danish, citing Emporis).
 * - Photos, all Wikimedia Commons:
 *   - kallerna, "SAS Hotel Royal Copenhagen 2.jpg", CC BY-SA 4.0 — the north and east fronts in 2025: storeys, the slot, podium, sign (camera solved).
 *     https://commons.wikimedia.org/wiki/File:SAS_Hotel_Royal_Copenhagen_2.jpg
 *   - seier+seier, "SAS Royal Hotel, Copenhagen, 1955-1960.jpg", CC BY 2.0 — the south and east fronts: storeys, blank top, podium (camera solved).
 *     https://commons.wikimedia.org/wiki/File:SAS_Royal_Hotel,_Copenhagen,_1955-1960.jpg
 *   - Dornum72, "Kopenhagen Mai 2009 PD 223.JPG", CC BY-SA 3.0 — the podium from Vesterbrogade: plates, panes, cafe front, dark stone slot (camera solved).
 *     https://commons.wikimedia.org/wiki/File:Kopenhagen_Mai_2009_PD_223.JPG
 *   - Leif Jørgensen, "Movia bus line 26 on Vesterbrogade.JPG", CC BY-SA 4.0 — the corner, the underside of the slab, the canopy, colours.
 *     https://commons.wikimedia.org/wiki/File:Movia_bus_line_26_on_Vesterbrogade.JPG
 *   - SAS Scandinavian Airlines, "SAS Royal Hotel, Copenhagen (1961).jpg", Public domain — the yard side: slot, blank box, west windows, open storey.
 *     https://commons.wikimedia.org/wiki/File:SAS_Royal_Hotel,_Copenhagen_(1961).jpg
 *   - Dornum72, "Kopenhagen Mai 2009 PD 526.JPG", CC BY-SA 3.0 — the north front and its slot.
 *     https://commons.wikimedia.org/wiki/File:Kopenhagen_Mai_2009_PD_526.JPG
 *   - Leif Jørgensen, "Radisson Collection Hotel, Royal Copenhagen.jpg", CC BY-SA 4.0 — the whole north side with the podium.
 *     https://commons.wikimedia.org/wiki/File:Radisson_Collection_Hotel,_Royal_Copenhagen.jpg
 *   - Lisa Risager from Denmark, "Curtain Wall SAS Royal Hotel.jpg", CC BY-SA 2.0 — the curtain wall close.
 *     https://commons.wikimedia.org/wiki/File:Curtain_Wall_SAS_Royal_Hotel.jpg
 *   - Jorge Láscar from Melbourne, Australia, "Bernstorffsgade (37189826354).jpg", CC BY 2.0 — at dusk: scattered lit rooms.
 *     https://commons.wikimedia.org/wiki/File:Bernstorffsgade_(37189826354).jpg
 *   - Bjoertvedt, "Copenhagen sas hotel IMG 5658.jpg", CC BY-SA 3.0 — the top of the south front square on: louvres, crane, masts, sign.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_sas_hotel_IMG_5658.jpg
 *
 * Measured: the cameras of the first three were solved against the OSM plan,
 * to 0.7 to 1.4 px. From them: 18 window rows 2.88 m apart, the glass 1.16 m
 * and the panel between 1.72 m tall (the published 168 and 120 cm are the
 * other way round in every photo); 5.8 m of blank panels at the top; the
 * slab's underside at 12.0, the podium's roof at 10.0 and underside at 3.2;
 * its windows from 5.15 to 6.85, one bar every 2.36 m; the slot, the sign,
 * the shop front, the canopy's edge. Heights hang on the published 69.6 m;
 * a free solve gave storeys of 2.90 m, and the published 2.88 (1.20 + 1.68)
 * and twenty storeys of slab were then held fixed for the rest.
 *
 * Estimated: how far the ground floor and the open storey stand back, the
 * columns at the slab's ends, the roof levels inside the parapets (no photo
 * from above; no plant shows over the parapet, so none is drawn), the doors
 * other than the cafe's and the casino's, the crane, which moves.
 * Not in any photo: the podium's west front beyond its first bays, which
 * carries on the band seen there, and the yard's ground floor, left plain.
 *
 * Simplified: every second profile in the detail model; the low model joins
 * the window rows two by two. The airline's sign, a trademark, is three plain
 * blocks of its size; shop and hotel signs, flags and the scaffolding of 2025
 * are left out. Some panes are lighter, as drawn curtains make them; which
 * ones is made up.
 *
 * Ground: the street falls 0.7 m from the north end to the south-east corner
 * (Mapterhorn). Each front's doors stand on its own street level (STREET), the
 * dark plinth runs down to 0 everywhere, and the shop windows start above it.
 *
 * Night: the windows glow; no floodlight shows in the photos.
 */
import { Part } from './mesh'
import { finish } from './palette'
import { prism, rectRing, ship, up, Wall, wallsOf, type XY } from './copenhagen-rosenborg'

const G = 0.85 // the solved cameras' zero (the street at the north end) over the model's lowest point
const TOP = G + 69.6, BOT = G + 12 // the slab
const ROOF = G + 10, UNDER = G + 3.2 // the podium's green box
const ROW = 2.88, PANE = 1.16, HEAD = G + 63.8 // window rows: pitch, height, top of the highest
const SLAB: XY[] = [[-21.2, -32.6], [16, -32.6], [16, -15.5], [-21.2, -15.1]]
const POD: XY[] = [[15.9, -51.2], [15.9, 54.25], [-11.65, 56.65], [-11.7, 4], [-21.2, 4], [-21.2, -36.75], [-11.68, -36.75], [-11.68, -51.2]]
/** The set-back ground floor under it. */
const BASE: XY[] = [[14, -49.7], [14, 53.2], [-10.2, 55.3], [-10.2, 2.6], [-20, 2.6], [-20, -36.4], [-13.05, -36.4], [-13.05, -36.75], [-11.4, -36.75], [-10.1, -38], [-10.1, -49.7]]

function build(detail: boolean) {
  const panel = new Part(), alu = new Part(), green = new Part(), dark = new Part(), win = new Part(), cur = new Part()

  // ------------------------------------------------------------ slab
  // Four curtain walls: rows of glass between taller rows of grey-green panels.
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  wallsOf(SLAB).forEach((w, side) => {
    const n = side % 2 ? 14 : 31, m = w.L / n, north = side === 2
    const g0 = north ? w.ux(-11.45) : -1, g1 = north ? w.ux(-12.1) : -1 // the dark slot up the north front
    const spans: XY[] = north ? [[0, g0], [g1, w.L]] : [[0, w.L]]
    const per = detail ? 1 : 2
    let z = BOT
    for (let k = 18 / per - 1; k >= 0; k--) {
      // In the low model two rows make one.
      const zt = HEAD - ROW * per * k - (detail ? 0 : ROW / 2 - PANE / 2), zb = zt - PANE * per
      for (const [a, b] of spans) {
        w.rect(panel, a, b, z, zb)
        if (!detail) { w.rect(win, a, b, zb, zt); continue }
        for (let u = a; u < b - 0.01;) {
          const v = b - u < 5 * m ? b : Math.min(b, (Math.round(u / m) + 1 + Math.floor(rnd() * 4)) * m)
          w.rect(rnd() < 0.36 ? cur : win, u, v, zb, zt); u = v
        }
      }
      z = zt
    }
    for (const [a, b] of spans) w.rect(panel, a, b, z, north ? G + 63.7 : TOP)
    if (north) { w.rect(dark, g0, g1, BOT, G + 63.7); w.rect(panel, 0, w.L, G + 63.7, TOP) }
    // The aluminium profiles: every second one in the detail model.
    const lines = detail ? n : side % 2 ? 4 : 8
    for (let i = 0; i <= lines; i++) {
      const u = Math.min(w.L - 0.05, Math.max(0.05, (i * w.L) / lines)), h = detail ? 0.045 : 0.13, d = detail ? 0.1 : 0.06
      if (!detail && (i === 0 || i === lines)) continue
      const a = Math.max(0, u - h), b = Math.min(w.L, u + h)
      w.rect(alu, a, b, BOT, TOP, d)
      if (detail) { alu.quad(w.at(a, BOT), w.at(a, BOT, d), w.at(a, TOP, d), w.at(a, TOP)); alu.quad(w.at(b, BOT, d), w.at(b, BOT), w.at(b, TOP), w.at(b, TOP, d)) }
    }
    // Louvres in the blank top on the south front.
    if (detail && side === 0) for (let i = 0; i < 6; i++) w.rect(dark, 4 + i * 0.6 - 0.07, 4 + i * 0.6 + 0.07, HEAD + 0.05, TOP - 0.2, 0.105)
    // The sign at the inner end of both long fronts, as three plain blocks.
    if (side % 2 === 0) for (let i = 0; i < 3; i++) {
      const u = (north ? w.ux(15.45) : w.ux(8.2)) + i * 2.5
      w.solid(alu, [[u, G + 65.15], [u + 1.75, G + 65.15], [u + 2.2, G + 67.2], [u + 0.45, G + 67.2]], 0.02, 0.4)
    }
  })
  dark.cap(up(SLAB, BOT), false)
  // Roof inside a low parapet.
  const RIM: XY[] = [[-20.8, -32.2], [15.6, -32.2], [15.6, -15.9], [-20.8, -15.5]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    alu.quad([...SLAB[i], TOP], [...SLAB[j], TOP], [...RIM[j], TOP], [...RIM[i], TOP])
    panel.quad([...RIM[j], TOP - 0.6], [...RIM[i], TOP - 0.6], [...RIM[i], TOP], [...RIM[j], TOP])
  }
  alu.cap(up(RIM, TOP - 0.6), true)
  if (detail) {
    // The window cleaners' crane and a mast.
    const T0 = TOP - 0.6
    prism(alu, rectRing(2, -18.4, 4.2, -16.6), T0, TOP + 1.2)
    for (const x of [2.1, 3.9]) {
      const a = [x, -17.5], q = (y: number, z: number, s: number): [number, number, number][] => [[a[0] - s, y - s, z], [a[0] + s, y - s, z], [a[0] + s, y + s, z], [a[0] - s, y + s, z]]
      alu.loft([q(-17.5, TOP + 1.1, 0.12), q(-15.4, TOP + 3.3, 0.09)]); alu.cap(q(-15.4, TOP + 3.3, 0.09), true)
    }
    prism(alu, rectRing(-13.1, -24.1, -12.9, -23.9), T0, TOP + 4)
  }

  // ------------------------------------------------------------ the open storey under the slab
  const NECK: XY[] = [[-18.6, -31], [12.6, -31], [12.6, -17.2], [-18.6, -17.2]]
  wallsOf(NECK).forEach((w, i) => {
    w.rect(dark, 0, w.L, ROOF, BOT)
    if (i === 0) { // pale panes, then dark glass
      for (let k = 0; k < 6; k++) w.rect(cur, 0.1 + k * 2.6, 2.6 + k * 2.6, ROOF + 0.1, BOT - 0.15, 0.03)
      w.rect(win, 15.8, w.L - 0.2, ROOF + 0.1, BOT - 0.15, 0.03)
    } else w.rect(win, 0.3, w.L - 0.3, ROOF + 0.1, BOT - 0.15, 0.03)
  })
  if (detail) for (const x of [-20.2, 14.6]) for (const y of [-30.6, -17.4]) prism(dark, rectRing(x - 0.3, y - 0.3, x + 0.3, y + 0.3), ROOF, BOT, null)

  // ------------------------------------------------------------ podium
  const Z0 = G + 5.15, Z1 = G + 6.85, P = 2.363
  const pw = wallsOf(POD)
  /** Each wall's windowed stretch and the u of its first bar; null is a blank wall. */
  const glazed: ([number, number, number] | null)[] = [
    [0.05, pw[0].L - 0.05, 2.0], [0.05, pw[1].L - 0.05, 1.7], [0.05, pw[2].L - 0.05, P], null,
    [0.05, 23, P], null, [0.05, pw[6].L - 0.05, P], [0.05, pw[7].L - 0.05, 2.2]]
  pw.forEach((w, i) => {
    const g = glazed[i]
    if (!g) w.rect(green, 0, w.L, UNDER, ROOF)
    else {
      const [a, b, first] = g
      w.rect(green, 0, w.L, UNDER, Z0); w.rect(green, 0, w.L, Z1, ROOF)
      w.rect(green, 0, a, Z0, Z1); w.rect(green, b, w.L, Z0, Z1)
      w.rect(win, a, b, Z0, Z1)
      if (detail) {
        w.box(alu, a, b, Z1 - 0.06, Z1 + 0.06, 0, 0.1)
        for (let u = first; u < b - 0.3; u += P) {
          w.rect(alu, u - 0.06, u + 0.06, Z0, Z1 - 0.06, 0.05)
          w.rect(dark, u + 0.06, u + 0.14, Z0, Z1 - 0.06, 0.05)
        }
      } else for (let u = first + P * 2; u < b - 1; u += P * 3) w.rect(dark, u - 0.14, u + 0.14, Z0, Z1, 0.04)
    }
    // The dark stone slot between the green wall and the south wing.
    if (i === 5) w.rect(dark, w.L - 1.4, w.L, UNDER, ROOF - 0.02, 0.03)
    // Joints between the enamelled plates.
    if (detail) for (const z of g ? [G + 4.2, G + 7.9, G + 8.95] : [4.2, 5.2, 6.2, 7.2, 8.2, 9.2].map((z) => G + z)) w.rect(dark, 0.02, w.L - 0.02, z - 0.02, z + 0.02, 0.012)
  })
  // Roof with a shallow edge, and the soffit.
  const IN: XY[] = [[15.5, -50.8], [15.5, 53.9], [-11.25, 56.2], [-11.3, 3.6], [-20.8, 3.6], [-20.8, -36.35], [-11.28, -36.35], [-11.28, -50.8]]
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    green.quad([...POD[i], ROOF], [...POD[j], ROOF], [...IN[j], ROOF], [...IN[i], ROOF])
    green.quad([...IN[j], ROOF - 0.3], [...IN[i], ROOF - 0.3], [...IN[i], ROOF], [...IN[j], ROOF])
  }
  // Both are L-shaped: laid as convex pieces.
  const flat = (p: Part, r: XY[], z: number, top: boolean) => {
    for (const q of [[r[0], r[1], r[2], r[3], r[6], r[7]], [r[3], r[4], r[5], r[6]]]) p.cap(up(q, z), top)
  }
  flat(alu, IN, ROOF - 0.3, true)
  flat(dark, POD, UNDER, false)

  // ------------------------------------------------------------ ground floor
  const F0 = G + 2.12, F1 = G + 2.72
  const bw = wallsOf(BASE)
  /** Shop glass from u0 to u1 over a dark plinth that follows the street, with bars. */
  const shop = (w: Wall, u0: number, u1: number, sill: number, white: boolean) => {
    w.rect(win, u0, u1, sill, F0, 0.03)
    if (white) w.box(alu, u0, u1, F0, F1, 0, 0.12)
    if (detail) for (let u = u0 + P; u < u1 - 0.5; u += P) w.rect(dark, u - 0.05, u + 0.05, sill, F0, 0.05)
  }
  /** A pair of glazed doors in a pale frame, standing on the street at `z`. */
  const door = (w: Wall, u: number, z: number) => {
    w.rect(alu, u - 0.95, u + 0.95, z, z + 2.35, 0.05)
    for (const s of [-1, 1]) w.rect(win, u + s * 0.44 - 0.36, u + s * 0.44 + 0.36, z + 0.1, z + 2.22, 0.08)
  }
  bw.forEach((w) => w.rect(dark, 0, w.L, 0, UNDER))
  const S = STREET
  const east = bw[0], u = (y: number) => east.uy(y)
  shop(east, 0.05, u(-24), S.se + 0.3, true); shop(east, u(-21), u(11), S.em + 0.25, false); shop(east, u(16.2), east.L - 0.05, S.ne + 0.3, true)
  door(east, u(-12), S.e); door(east, u(13.2), S.em)
  shop(bw[1], 0.05, bw[1].L - 0.05, S.n + 0.3, true); door(bw[1], 6, S.n)
  shop(bw[5], 0.1, 6.7, S.nook + 0.25, false) // under the green wall beside the neighbour
  shop(bw[9], 4, bw[9].L - 0.05, S.w + 0.3, true)
  shop(bw[10], 0.05, bw[10].L - 0.05, S.s + 0.3, true); door(bw[10], bw[10].ux(0), S.s)
  // The canopy over the hotel's door.
  const C = rectRing(13.9, -22.4, 18.8, 0.6)
  prism(alu, C, G + 2.45, G + 2.68); alu.cap(up(C, G + 2.45), false)

  ship('SAS Royal Hotel', detail ? 'copenhagen-sas-royal-hotel.detail' : 'copenhagen-sas-royal-hotel', [
    { part: panel, material: finish('panel', 0xa9b0a6) },
    { part: alu, material: finish('aluminium', 0xc6c9c1) },
    { part: green, material: finish('podium-green', 0x596f60) },
    { part: dark, material: finish('dark', 0x4b4f4d) },
    { part: win, material: { name: 'window', color: detail ? 0x5a7080 : 0x6c838f, roughness: 0.35 } },
    ...(cur.triangles ? [{ part: cur, material: { name: 'window-2', color: 0x8198a6, roughness: 0.35 } }] : []),
  ], { bearing: 328.76, osm: 'way/229215455', height: 69.6 }, detail ? 40000 : 5000, detail ? 1_500_000 : 250_000)
}
/** The drawn ground at each front, over the model's lowest point. */
const STREET = { se: 0.35, s: 0.5, w: 0.6, nook: 1.05, e: 0.6, em: 0.8, ne: 0.9, n: 1 }

if (import.meta.main) { build(false); build(true) }
