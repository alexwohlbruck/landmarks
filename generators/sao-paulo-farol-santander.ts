/**
 * Farol Santander (Edifício Altino Arantes, the "Banespão"; Plínio
 * Botelho do Amaral for Camargo & Mesquita, 1939–1947), Rua João Brícola
 * 24, Centro, São Paulo: original procedural geometry, CC0-1.0, no
 * textures.
 *   bun generators/sao-paulo-farol-santander.ts
 *
 * Map frame, turned to the building: x across it (bearing 132°), y along
 * it (bearing 42°), z up, metres; origin on the lowest ground under the
 * footprint. Anchor = OSM way/191607149's Nominatim centre, lng
 * -46.6340991, lat -23.5457763. Bearing 42.
 *
 * Identity, in order: the pale, Empire State-like stepped tower; the
 * colonnaded loggia band two-thirds of the way up; the setbacks above it
 * — wings, a chamfered upper stage, the finned crown block; the glazed
 * lantern (the "farol") on the crown; the tall flag mast over it; the
 * granite base with its giant columns at the entrance.
 *
 * Evidence
 *  - Plan: OSM way/191607149 (building=yes, height 161, levels 40), the
 *    lot the tower stands on, 17 × 46 m; its parts: way/425691323 (130.37 m,
 *    10 × 22 m with chamfered corners: the crown), way/425691380 (107.14 m)
 *    and way/425691363 (111.39 m) at the wings' tops, way/425691378
 *    (47.47 m) the low wing at the south-west end.
 *  - Heights: 161.22 m to the top of the mast (pt.wikipedia "Edifício
 *    Altino Arantes"), 35 storeys. The crown block's top at 130.4 m is
 *    the OSM part's height. The rest was measured on f24, the close-up of
 *    the whole tower from the north-west, scaled between those two
 *    (18.7 px/m vertically at the top, 23 px/m across the main shaft,
 *    which is drawn 38 m long): the lantern 131.5–145 m and 5.8 m across;
 *    the crown block 15.6 m long and its fins from 115.6 m; the chamfered
 *    upper stage 24.4 m long, to 123.7 m; the wings to 105.4 m (OSM's
 *    107.1 and 111.4 agree); the loggia band 80.5–92 m; the mast 0.65 m
 *    thick. Widths across (x) are scaled from the OSM crown part's
 *    proportions (estimated).
 *  - The map's terrain here is Mapterhorn z12 only (z13–z15 404) and
 *    falls about 8 m across the lot to the north-east; y = 0 is the lowest
 *    ground; every height is over the ground at the tower's middle, which
 *    the terrain puts 5 m higher (estimated).
 *  - The base: f29, f31 and f32, four storeys of pink-beige granite with
 *    giant columns on a plinth along Rua João Brícola (the lot's -x side,
 *    OSM) and round the curved corner on the Praça Antônio Prado, and the
 *    main door in the middle of the street front: an arched doorway under
 *    a balcony, with "FAROL" plaques beside it (f31). Drawn as a granite
 *    base 14 m tall with its cornice, tall windows a storey, columns
 *    1.6 m across every 3.6 m on 3 m plinths, and the door (entrance
 *    leaves, a glazed fanlight, a pale surround, the balcony).
 *  - The windows: f24 shows a punched window a bay and a storey (3.3 m)
 *    over the whole tower, and between the crown's fins. Drawn so.
 *  - The loggia (f24): a dark recess over the middle of each long face
 *    between a sill band and a heavy cornice, nine columns standing in
 *    front of it between end piers. The crown's fins end in small gabled
 *    heads (f24).
 *  - Colour: the tower's white render (f24, f2, f61), the palette's
 *    stone; the base granite #d9c6b8 (f31).
 *  - Night: f60 shows the upper stages floodlit (red, in Santander's
 *    colour) and the windows lit. The upper stages, the crown and the
 *    lantern carry the floodlight attribute; the lantern glazing is
 *    `window`.
 *  - Photos (EVIDENCE):
 *    - f24 Dornicke, "Altino Arantes Building (cropped).jpg", public domain.
 *      https://commons.wikimedia.org/wiki/File:Altino_Arantes_Building_(cropped).jpg
 *    - f2 Donatas Dabravolskas, "Altino Arantes and Others 2.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Altino_Arantes_and_Others_2.jpg
 *    - f29 Hedestad, "Farol Santander (2021) 4.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Farol_Santander_(2021)_4.jpg
 *    - f31 Hedestad, "Farol Santander (2021) 1.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Farol_Santander_(2021)_1.jpg
 *    - f32 Hedestad, "Farol Santander (2021) 2.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Farol_Santander_(2021)_2.jpg
 *    - f60 Donatas Dabravolskas, "Edifício Altino Arantes - São Paulo -
 *      20220725211300.jpg", CC BY-SA 4.0 (night).
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Altino_Arantes_-_S%C3%A3o_Paulo_-_20220725211300.jpg
 *    - f61 Webysther Nunes, "Webysther 20190306131041 - Edifício Altino
 *      Arantes.jpg", CC BY-SA 4.0 (aerial).
 *      https://commons.wikimedia.org/wiki/File:Webysther_20190306131041_-_Edif%C3%ADcio_Altino_Arantes.jpg
 *    - f-dornicke Dornicke, "Altino Arantes Building.jpg", public domain
 *      (the uncropped f24: the loggia, the crown's fins, the lantern's piers).
 *      https://commons.wikimedia.org/wiki/File:Altino_Arantes_Building.jpg
 *    - f-h5 Hedestad, "Farol Santander (2021) 5.jpg", CC BY-SA 4.0 (the
 *      round corner's columns). https://commons.wikimedia.org/wiki/File:Farol_Santander_(2021)_5.jpg
 *  No look-only sources.
 *
 * Levels of detail (rework 3, the detail bar): the low model groups each
 * bay's windows three storeys to a panel (the windows between the crown's
 * fins and the lantern's three tiers each one panel); the detail model
 * (models/sao-paulo-farol-santander.detail.glb, from zoom 16) draws a
 * window a bay and a storey, the loggia columns with bases, abacus
 * capitals and a bracket over each under the cornice (f24), the giant
 * granite columns' bells and feet (f31), the balcony over the door as a
 * rail on posts, a coping at each setback, the lantern's twelve piers and
 * its gallery's rail on posts. The door's fanlight now faces the street
 * (it faced inward before and was never drawn). No commercial imagery. No lidar here.
 *
 * Invented or simplified: the columns' count along the street and round
 * the corner, and the door's place in the middle of the front, are read
 * from f29–f32 without a square-on photo; the columns' capitals and the
 * base's carving, the flag, the antennas and the dishes are left out; the
 * lantern is drawn with three tiers of windows (f24); the window
 * surrounds and sills are left out (too fine). Doubts: the widths across
 * the tower (x), which no licensed photo shows square-on; the length of
 * the main shaft's long face, which f-dornicke (seen from below and a
 * little to one side) suggests is a proud middle about 27 m wide with
 * set-back ends rather than one flat 38 m face — kept as it was, since
 * no photo shows it square-on; the back (south-east) faces' window
 * rhythm, assumed the same as the front.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { gridGround, writeLod } from './sao-paulo-copan'
import { type XY, capPoly, ccw, circle, cornice, prism, smoothWall, wall } from './atl-flatiron-building'

const ID = 'sao-paulo-farol-santander'
const NAME = 'Farol Santander'
const ANCHOR = { lng: -46.6340991, lat: -23.5457763 }
const BEARING = 42

/** OSM way/191607149, the lot, in the turned frame. */
const LOT: XY[] = [
  [-3.83, -27.43], [-7.82, -23.61], [-7.78, -21.22], [-7.48, -0.00], [-7.21, 19.11], [9.20, 13.30], [9.22, 11.44],
  [8.74, 10.67], [7.68, 10.23], [7.61, 8.11], [7.54, 5.54], [7.49, 3.71], [7.43, -6.04], [7.42, -8.40],
  [7.52, -14.92], [4.53, -17.57], [2.71, -17.51], [2.55, -20.15], [-1.59, -20.15], [-1.70, -21.31], [0.20, -23.56],
]

/** Mapterhorn z12 under the site in the turned frame (`terrain.ts grid --bearing 42`, 10 m steps, -30 to 30, rows +y to -y). */
const TERRAIN = [
  [6.4, 5.3, 4.2, 3.1, 2.0, 1.0, 0.0],
  [7.7, 7.1, 6.2, 5.3, 4.2, 3.3, 2.4],
  [9.3, 8.9, 8.2, 7.2, 6.4, 5.4, 4.3],
  [11.1, 10.7, 9.8, 8.9, 8.0, 6.9, 5.8],
  [12.7, 12.2, 11.4, 10.3, 9.1, 8.1, 6.9],
  [13.5, 13.1, 12.5, 11.1, 10.0, 8.4, 7.2],
  [13.7, 13.1, 12.3, 11.5, 9.7, 8.2, 7.0],
]
const RAW = gridGround(TERRAIN, 30, 10, 0)
const LOW = Math.min(...LOT.map(RAW))
const ground = (p: XY) => Math.max(0, RAW(p) - LOW)

const LIFT = 5
const Z = (h: number) => h + LIFT
const CY = -2 // the tower's middle, along y

/** A rectangle centred on the tower's axis with its corners cut by `c`, counter-clockwise. */
function cham(hx: number, hy: number, c: number, cy = CY): XY[] {
  return [[-hx + c, cy - hy], [hx - c, cy - hy], [hx, cy - hy + c], [hx, cy + hy - c], [hx - c, cy + hy], [-hx + c, cy + hy], [-hx, cy + hy - c], [-hx, cy - hy + c]]
}

/**
 * The two levels of detail: the low model groups each bay's windows three
 * storeys to a panel; the detail model draws a window a bay and a storey,
 * and the columns, piers, rails and brackets the low model leaves out.
 */
type Sizes = { detail: boolean; group: number }
const LOW_LOD: Sizes = { detail: false, group: 3 }
const DETAIL: Sizes = { detail: true, group: 1 }

/**
 * Punched windows on the wall a→b (outside on the right): one a bay, a
 * storey each (or `group` storeys to a panel), on the floor grid from z0
 * in steps of `pitch` (f24, p123).
 */
function punched(p: Part, a: XY, b: XY, z0: number, z1: number, o: { bay?: number; w?: number; h?: number; pitch?: number; margin?: number; group?: number } = {}) {
  const bay = o.bay ?? 3.0, w = o.w ?? 1.3, h = o.h ?? 1.9, pitch = o.pitch ?? 3.3, margin = o.margin ?? 1.0, group = o.group ?? 1
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 2.6) return
  const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const P = (s: number, z: number): V3 => [a[0] + t[0] * s + n[0] * 0.05, a[1] + t[1] * s + n[1] * 0.05, z]
  const k = Math.max(1, Math.round((L - 2 * margin) / bay)), bw = (L - 2 * margin) / k, ww = Math.min(w, bw - 0.7)
  for (let q = 0; q < k; q++) {
    const c = margin + (q + 0.5) * bw
    const g = Math.max(ground([a[0] + t[0] * (c - ww / 2), a[1] + t[1] * (c - ww / 2)]), ground([a[0] + t[0] * (c + ww / 2), a[1] + t[1] * (c + ww / 2)]))
    // the storeys above the street at this bay, then their panels, `group` storeys each (the last may be shorter)
    const floors: number[] = []
    for (let z = z0; z + 0.9 + h <= z1 + 0.01; z += pitch) if (z + 0.9 >= g + 1.5) floors.push(z)
    for (let f = 0; f < floors.length; f += group) {
      const za = floors[f] + 0.9, zb = floors[Math.min(floors.length, f + group) - 1] + 0.9 + h
      p.quad(P(c - ww / 2, za), P(c + ww / 2, za), P(c + ww / 2, zb), P(c - ww / 2, zb))
    }
  }
}

function punchedOn(p: Part, ring: XY[], z0: number, z1: number, o: Parameters<typeof punched>[5] = {}) {
  for (let i = 0; i < ring.length; i++) punched(p, ring[i], ring[(i + 1) % ring.length], z0, z1, o)
}

/** A proud vertical fin on the face at x = ±hx (side ±1), centred at y, from z0 to z1, with a pointed head (p123). */
function rib(p: Part, side: number, hx: number, y: number, w: number, d: number, z0: number, z1: number) {
  const x0 = side * hx, x1 = side * (hx + d)
  const r: XY[] = ccw([[x0, y - w / 2], [x1, y - w / 2], [x1, y + w / 2], [x0, y + w / 2]])
  wall(p, r, z0, z1)
  // the head: a little gable rising 0.8 m, its ridge running out from the wall
  const A: V3 = [x1, y - w / 2, z1], B: V3 = [x1, y + w / 2, z1], C: V3 = [x0, y + w / 2, z1], D: V3 = [x0, y - w / 2, z1]
  const R0: V3 = [x1, y, z1 + 0.8], R1: V3 = [x0, y, z1 + 0.8]
  p.tri(A, B, R0)
  p.quad(...((side > 0 ? [D, A, R0, R1] : [A, D, R1, R0]) as [V3, V3, V3, V3]))
  p.quad(...((side > 0 ? [B, C, R1, R0] : [C, B, R0, R1]) as [V3, V3, V3, V3]))
}

function build(s: Sizes) {
  const G = { group: s.group }
  const stone = new Part(), granite = new Part(), win = new Part(), roof = new Part(), door = new Part()

  // --- The lot: the granite base, then the low wings round the tower to 47 m.
  const lot = ccw(LOT)
  wall(granite, lot, 0, Z(14))
  cornice(granite, lot, Z(14), 0.8, 0.45, granite)
  for (let i = 0; i < lot.length; i++) {
    // the base's tall windows, from the street on each side (the lot falls to the north-east)
    punched(win, lot[i], lot[(i + 1) % lot.length], Z(1.2), Z(13), { ...G, bay: 3.6, w: 1.6, h: 2.6, pitch: 3.4, margin: 1.2 })
  }
  // The front on Rua João Brícola (the lot's -x side) and the round
  // corner on the Praça: giant granite columns on a plinth, four storeys
  // tall, in front of the windows (p128, p129, p131), and the arched
  // main door in the middle (p129).
  {
    const colAt: XY[] = []
    for (let y = -18.6; y <= 17.2; y += 3.6) if (Math.abs(y - CY) > 2.6) colAt.push([-7.55 - 0.05 * (y / 19), y])
    colAt.push([-6.6, -25.2], [-5.2, -26.5], [-1.8, -26.2], [-0.4, -24.9]) // round the corner
    for (const c of colAt) {
      const g = ground(c)
      const top = Z(12.4)
      if (top - g < 6) continue
      prism(granite, ccw([[c[0] - 1.0, c[1] - 1.0], [c[0] + 1.0, c[1] - 1.0], [c[0] + 1.0, c[1] + 1.0], [c[0] - 1.0, c[1] + 1.0]]), 0, g + 3.0, granite, 0.15)
      smoothWall(granite, circle(c, 0.82, s.detail ? 14 : 10), g + 3.0, top)
      prism(granite, ccw([[c[0] - 0.95, c[1] - 0.95], [c[0] + 0.95, c[1] - 0.95], [c[0] + 0.95, c[1] + 0.95], [c[0] - 0.95, c[1] + 0.95]]), top, top + 0.6, granite, 0.15)
      if (s.detail) {
        // the capital's bell under the abacus and the torus at the foot (f31)
        granite.loft([circle(c, 0.82, 14).map(([x, y]) => [x, y, top - 0.9] as V3), circle(c, 0.98, 14).map(([x, y]) => [x, y, top] as V3)])
        smoothWall(granite, circle(c, 0.98, 14), g + 3.0, g + 3.45)
        capPoly(granite, circle(c, 0.98, 14), g + 3.45, true)
      }
    }
    // the main door: an arch 3.6 m wide on the street, its leaves under a glazed fanlight, in a pale surround
    const x = -7.52 - 0.12, g = ground([-7.5, CY]), r = 1.8, spring = g + 5.0
    const P = (y: number, z: number, d = 0): V3 => [x - d, CY + y, z]
    stone.quad(P(2.5, g), P(-2.5, g), P(-2.5, spring + r + 0.7), P(2.5, spring + r + 0.7))
    door.quad(P(r, g, 0.03), P(-r, g, 0.03), P(-r, spring - 0.3, 0.03), P(r, spring - 0.3, 0.03))
    win.quad(P(r, spring - 0.3, 0.03), P(-r, spring - 0.3, 0.03), P(-r, spring, 0.03), P(r, spring, 0.03))
    for (let k = 0; k < 8; k++) {
      const a0 = (k / 8) * Math.PI, a1 = ((k + 1) / 8) * Math.PI
      win.tri(P(0, spring, 0.03), P(r * Math.cos(a1), spring + r * Math.sin(a1), 0.03), P(r * Math.cos(a0), spring + r * Math.sin(a0), 0.03)) // facing the street
    }
    // the balcony over the door (p129)
    const zb = spring + r + 1.1
    prism(stone, ccw([[x - 1.0, CY - 2.6], [x, CY - 2.6], [x, CY + 2.6], [x - 1.0, CY + 2.6]]), spring + r + 0.7, zb, stone, 0.1, true)
    if (s.detail) {
      for (let k = 0; k <= 8; k++) { const y = CY - 2.45 + k * 0.6125; prism(stone, ccw([[x - 0.95, y - 0.07], [x - 0.81, y - 0.07], [x - 0.81, y + 0.07], [x - 0.95, y + 0.07]]), zb, zb + 0.85, null, 0) }
      for (const y of [CY - 2.6, CY + 2.45]) prism(stone, ccw([[x - 1.0, y], [x - 0.1, y], [x - 0.1, y + 0.15], [x - 1.0, y + 0.15]]), zb, zb + 0.85, stone, 0)
      prism(stone, ccw([[x - 1.0, CY - 2.6], [x - 0.76, CY - 2.6], [x - 0.76, CY + 2.6], [x - 1.0, CY + 2.6]]), zb + 0.85, zb + 1.0, stone, 0, true)
    }
  }
  prism(stone, lot, Z(14.8), Z(47.5), roof, 0.3)
  punchedOn(win, lot, Z(15), Z(46.5), G)

  // --- Tier A: the main shaft, to the loggia's cornice.
  const A = cham(7.4, 19, 1.2)
  prism(stone, A, Z(47), Z(92), roof, 0.4)
  punchedOn(win, A, Z(47.5), Z(80.5), G)
  // The loggia (p123, f24): over the middle of each long face, a dark
  // recess between a sill band and a heavy cornice, with nine columns
  // standing in front of it.
  for (const sd of [-1, 1]) {
    const band = (z0: number, z1: number, d: number) => prism(stone, ccw([[sd * 7.4, CY - 11.8], [sd * (7.4 + d), CY - 11.8], [sd * (7.4 + d), CY + 11.8], [sd * 7.4, CY + 11.8]]), z0, z1, stone, 0.2, true)
    band(Z(80.5), Z(81.6), 1.3)
    band(Z(90.6), Z(92.4), 1.5)
    const x = sd * 7.46, y0 = CY - 11.2, y1 = CY + 11.2
    win.quad(...(sd > 0
      ? [[x, y0, Z(81.6)], [x, y1, Z(81.6)], [x, y1, Z(90.6)], [x, y0, Z(90.6)]]
      : [[x, y1, Z(81.6)], [x, y0, Z(81.6)], [x, y0, Z(90.6)], [x, y1, Z(90.6)]]) as [V3, V3, V3, V3])
    for (let k = 0; k < 9; k++) {
      const c: XY = [sd * (7.4 + 0.65), CY - 10.4 + k * 2.6]
      if (!s.detail) { smoothWall(stone, circle(c, 0.4, 8), Z(81.6), Z(90.6)); continue }
      const sq = (r: number): XY[] => ccw([[c[0] - r, c[1] - r], [c[0] + r, c[1] - r], [c[0] + r, c[1] + r], [c[0] - r, c[1] + r]])
      prism(stone, sq(0.55), Z(81.6), Z(82.1), stone, 0.08) // the base
      smoothWall(stone, circle(c, 0.4, 12), Z(82.1), Z(89.9))
      prism(stone, sq(0.55), Z(89.9), Z(90.6), null, 0.0) // the capital's abacus
      // the bracket over each column, under the cornice's soffit (f24)
      prism(stone, ccw([[sd * 7.4, c[1] - 0.3], [sd * 8.85, c[1] - 0.3], [sd * 8.85, c[1] + 0.3], [sd * 7.4, c[1] + 0.3]]), Z(89.7), Z(90.6), null, 0)
    }
    // the end piers
    for (const y of [CY - 11.8, CY + 11.2]) prism(stone, ccw([[sd * 7.4, y], [sd * 8.5, y], [sd * 8.5, y + 0.6], [sd * 7.4, y + 0.6]]), Z(81.6), Z(90.6), null, 0)
  }
  // the short faces keep their windows up through the loggia's height
  punched(win, A[2], A[3], Z(80.8), Z(91.5), G)
  punched(win, A[6], A[7], Z(80.8), Z(91.5), G)

  // --- Tier B: the wings, to 105.4 m.
  const B = cham(6.8, 17, 1.0)
  prism(stone, B, Z(92), Z(105.4), roof, 0.4)
  if (s.detail) for (const [ring, z] of [[lot, Z(47.5)], [A, Z(92)], [B, Z(105.4)]] as [XY[], number][]) cornice(stone, ring, z - 0.5, 0.5, 0.25, null)
  punchedOn(win, B, Z(92.6), Z(105), G)

  // --- Tier C: the chamfered upper stage, to 123.7 m.
  const C = cham(5.6, 12.2, 1.8)
  prism(stone, C, Z(105.4), Z(123.7), roof, 0.4)
  punchedOn(win, C, Z(105.6), Z(115.2), G)
  // the windows between the crown's fins on the long faces, a storey each
  for (const sd of [-1, 1]) for (let k = 0; k < 5; k++) {
    const y = CY - 5.0 + k * 2.5, x = sd * 5.65, w = 0.55
    const spans: [number, number][] = []
    for (let z = Z(116.2); z + 2.2 <= Z(129.5); z += 3.3) spans.push([z, z + 2.0])
    const drawn = s.detail ? spans : [[spans[0][0], spans[spans.length - 1][1]] as [number, number]]
    for (const [za, zb] of drawn) {
      const q: V3[] = [[x, y - w, za], [x, y + w, za], [x, y + w, zb], [x, y - w, zb]]
      win.quad(...((sd > 0 ? q : [q[1], q[0], q[3], q[2]]) as [V3, V3, V3, V3]))
    }
  }

  // --- The crown block, flush with tier C's long faces, to 130.4 m, with its fins.
  const D = cham(5.6, 7.8, 0.6)
  prism(stone, D, Z(123.7), Z(130.4), roof, 0.5)
  for (const sd of [-1, 1]) for (let k = 0; k < 6; k++) rib(stone, sd, 5.6, CY - 6.25 + k * 2.5, 0.7, 0.55, Z(115.6), Z(128.6))
  for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) {
    // on the short ends, two fins each
    const y0 = sd > 0 ? CY + 7.8 : CY - 7.8 - 0.55, x = -1.4 + k * 2.8
    prism(stone, ccw([[x - 0.35, y0], [x + 0.35, y0], [x + 0.35, y0 + 0.55], [x - 0.35, y0 + 0.55]]), Z(123.7), Z(128.6), stone, 0)
  }

  // --- The lantern: plinth, glazed drum between piers, gallery, dome; the mast.
  const P = cham(3.4, 5.4, 0.5)
  prism(stone, P, Z(130.4), Z(131.6), roof, 0.2)
  const c: XY = [0, CY], R = 2.9
  smoothWall(stone, circle(c, R, 12), Z(131.6), Z(143.4))
  for (let k = 0; k < 12; k++) {
    const a0 = (k / 12) * 2 * Math.PI + 0.09, a1 = ((k + 1) / 12) * 2 * Math.PI - 0.09, r = R + 0.05
    const tiers = s.detail ? [[Z(132.2), Z(135.6)], [Z(136.1), Z(139.3)], [Z(139.8), Z(142.9)]] : [[Z(132.2), Z(142.9)]]
    for (const [z0, z1] of tiers) {
      win.quad([c[0] + r * Math.cos(a0), c[1] + r * Math.sin(a0), z0], [c[0] + r * Math.cos(a1), c[1] + r * Math.sin(a1), z0], [c[0] + r * Math.cos(a1), c[1] + r * Math.sin(a1), z1], [c[0] + r * Math.cos(a0), c[1] + r * Math.sin(a0), z1])
    }
  }
  const gal = circle(c, R + 0.4, 12)
  wall(stone, gal, Z(143.4), Z(144.0))
  capPoly(stone, gal, Z(143.4), false)
  if (s.detail) {
    // the drum's piers between the glazed bays (f24, the Dornicke photo), and the gallery's rail on posts
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * 2 * Math.PI, u: XY = [Math.cos(a), Math.sin(a)], t: XY = [-u[1], u[0]]
      const q = (rr: number, w: number): XY => [c[0] + u[0] * rr + t[0] * w, c[1] + u[1] * rr + t[1] * w]
      prism(stone, ccw([q(R - 0.05, -0.22), q(R + 0.25, -0.22), q(R + 0.25, 0.22), q(R - 0.05, 0.22)]), Z(131.6), Z(143.4), null, 0)
      prism(stone, ccw([q(R + 0.2, -0.06), q(R + 0.34, -0.06), q(R + 0.34, 0.06), q(R + 0.2, 0.06)]), Z(144.0), Z(144.8), null, 0)
    }
    const rail = circle(c, R + 0.4, 12), railIn = circle(c, R + 0.15, 12)
    wall(stone, rail, Z(144.8), Z(144.95))
    stone.loft([railIn.map(([x, y]) => [x, y, Z(144.95)] as V3), railIn.map(([x, y]) => [x, y, Z(144.8)] as V3)])
    for (let k = 0; k < 12; k++) {
      const j = (k + 1) % 12
      stone.quad([railIn[k][0], railIn[k][1], Z(144.95)], [rail[k][0], rail[k][1], Z(144.95)], [rail[j][0], rail[j][1], Z(144.95)], [railIn[j][0], railIn[j][1], Z(144.95)])
    }
  }
  // the dome: a low cap from the gallery to the mast
  const rings = [0, 0.45, 0.8, 1].map((t) => circle(c, (R + 0.1) * Math.cos((t * Math.PI) / 2) + 0.35 * t, 12).map(([x, y]) => [x, y, Z(144.0) + 1.3 * Math.sin((t * Math.PI) / 2)] as V3))
  roof.loft(rings)
  roof.cap(rings[rings.length - 1], true)
  smoothWall(roof, circle(c, 0.33, 8), Z(145), Z(160.7))
  smoothWall(roof, circle(c, 0.5, 8), Z(160.7), Z(161.2))
  capPoly(roof, circle(c, 0.5, 8), Z(161.2), true)

  // Floodlit at night from the wings up (f60).
  const lit = (p: V3, n: V3) => (p[2] > Z(92) ? (n[2] > 0.7 ? 0.2 : 0.9) : 0)
  return [
    { part: stone, material: { ...PALETTE.stone, floodlight: lit } },
    { part: granite, material: finish('farol-granite', 0xd9c6b8) },
    { part: win, material: PALETTE.window },
    { part: roof, material: { ...PALETTE.roof, floodlight: lit } },
    { part: door, material: PALETTE.entrance },
  ]
}

if (import.meta.main) {
  const extras = { anchor: ANCHOR, bearing: BEARING }
  await writeLod(`${ID}.glb`, NAME, build(LOW_LOD), extras, 5000, 250_000)
  await writeLod(`${ID}.detail.glb`, NAME, build(DETAIL), extras, 40_000, 1536 * 1024)
}
