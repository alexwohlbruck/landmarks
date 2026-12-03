/**
 * Hotel Unique (São Paulo; Ruy Ohtake, opened 2002) — procedural, CC0-1.0.
 * bun generators/sao-paulo-hotel-unique.ts
 *
 * The "watermelon slice": a long slab whose side elevation is a segment of
 * a circle, its flat roof the chord and its curved underside sagging to
 * 5.5 m over a glazed lobby in the middle, the curve's tips meeting the
 * roof at the ends, over two bare concrete end piers that carry them. Grey-green patinated copper long
 * faces pierced by rows of round porthole windows, laid out to follow the
 * curve; a wood-clad soffit under it; a glass rail round the roof, with a
 * glazed restaurant and the pool behind it; dark stone "rocks" at the
 * entrances under the curve.
 *
 * Frame: x across the slab toward the street (south-east), y along it
 * toward the north-east, z up, metres; placed at bearing 58, the outline's
 * long axis. Anchor -46.666903, -23.5816864, the middle of the outline's
 * axis.
 *
 * Sources:
 *  - OSM way/183853701 (building=hotel, height 26.25, Q18275823): 94.7 m
 *    end to end along 58 deg, 15.3 m wide. way/418350885 (height 30.8), a
 *    7 x 2.7 m block against the north-west face 23-30 m south-west of the
 *    middle: the lift and stair tower, copper-clad with portholes and a
 *    dark shaft beside it (h9 "Hotel Unique, Ruy Ohtake (5878044129).jpg",
 *    Arte Fora do Museu, CC BY 2.0).
 *    way/418350738 (height 4.74), the low annex along the garden side:
 *    drawn in the dark stone of the walls and shell that photos show there.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    h1 "Hotel Unique, Sao Paulo.jpg", Slyronit, CC BY-SA 4.0 (the garden
 *       side: the arc, soffit, the stone shell);
 *    h2 "Hotel Unique, Ruy Ohtake (5878056631).jpg", Arte Fora do Museu,
 *       CC BY 2.0 (an end pier, the wood soffit, the glass rail);
 *    h3 "Hotel Unique, São Paulo - SP.jpg", Marcus, CC BY-SA 2.0;
 *    h4 "Hotel Unique - São Paulo.jpg", Mauro Cateb, CC BY-SA 4.0 (dusk:
 *       lit portholes, the soffit lit violet);
 *    h5 "Hotel Unique in São Paulo.jpg", Mauro Cateb, CC BY-SA 4.0 (the
 *       stone shell, the lobby glass under the arc);
 *    h6 "Ruy ohtake, hotel unique, sao paulo brazil april 2006
 *       (698675849).jpg", seier+seier, CC BY 2.0;
 *    h7 "Hotel Unique.jpg", Mavinho Acoroni, CC BY 4.0 (drone, square on to
 *       the street face: the whole elevation, read off it below);
 *    h11 "Hotel Unique, Ruy Ohtake (5878042237).jpg", Arte Fora do Museu,
 *       CC BY 2.0 (the glass rail, the lobby glazing);
 *    h12 "HOTEL UNIQUE.jpg", FlaviaC, CC BY-SA 3.0 (the street face: the
 *       stone drum by the north-east pier);
 *    h14 "RoofHUnique.jpg", seier+seier, CC BY 2.0 (the roof: pool, deck,
 *       glass rail).
 *  - Measured on h7 (13.9 px/m along the face): the curve's tips meet the
 *    roof at the slab's ends and it sags to 5.5 m, a circle of radius
 *    64.4 m, 6.5 m under the roof at the piers' inner faces; the end piers
 *    7.3 m along; six rows of portholes 3 m
 *    apart, the top one 3.3 m under the roof, on 19 columns 4.7 m apart
 *    with the middle column blank; each row keeps the columns that fit
 *    inside the curve (18, 16, 14, 12, 10 and 4 portholes, 74 a face);
 *    portholes 1.8 m across (h13 "Unique window.jpg" agrees). The garden
 *    face is drawn with the same layout: its photos (h1, h5) are oblique
 *    but show the same stepped columns.
 *  - ESTIMATED: the lobby glass set 0.6 m back under the curve, 54 m long
 *    (h7); the stone shell on the garden side, 13 m wide and 13 m high
 *    (h1, h5: up to the curve's edge); the drum 8 m across (h12); the restaurant pavilion and pool
 *    on the roof from h7 and h14.
 *  - Not the hotel's: the big dome seen behind the roof in h2, h3, h7 and
 *    h12 stands on the neighbouring building way/418350425, 30-50 m to the
 *    north-west, which the map draws.
 *
 * Night: the portholes and the restaurant glow (window); the soffit is
 * floodlit (h4).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face } from './bridge-kit'
import { prism } from './chi-wrigley-field'

const L = 94.7 / 2          // half-length
const W = 15.3 / 2          // half-width
const H = 26.25             // roof (OSM)
const TIP = L               // the curve meets the roof at the very ends, over the piers (h7)
const LOW = 5.5             // the curve's lowest point (h7)
const R = (TIP * TIP + (H - LOW) ** 2) / (2 * (H - LOW))
const ZC = LOW + R
const PIER = 7.3            // the end piers' length along the slab (h7)
/** The underside at y: the circle, clamped to the roof past the tips. */
const bottom = (y: number) => (Math.abs(y) >= TIP ? H : ZC - Math.sqrt(R * R - y * y))

const copper = new Part(), wood = new Part(), concrete = new Part(), win = new Part(), glass = new Part(), stone = new Part()

/** An axis-aligned box: walls and top (and bottom if asked). */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) {
  face(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
  face(p, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0])
  face(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
  face(p, [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [-1, 0, 0])
  face(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
  if (under) face(p, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1])
}

// ---- The slab ---------------------------------------------------------------
const ys: number[] = []
for (let i = 0; i <= 48; i++) ys.push(-TIP + (2 * TIP * i) / 48)
for (let i = 0; i < ys.length - 1; i++) {
  const y0 = ys[i], y1 = ys[i + 1], b0 = bottom(y0), b1 = bottom(y1)
  for (const s of [1, -1]) face(copper, [s * W, y0, b0], [s * W, y1, b1], [s * W, y1, H], [s * W, y0, H], [s, 0, 0])
  // The wood soffit.
  const dy = y1 - y0, dz = b1 - b0, l = Math.hypot(dy, dz)
  face(wood, [-W, y0, b0], [W, y0, b0], [W, y1, b1], [-W, y1, b1], [0, dz / l, -dy / l])
}
// The roof over the slab and the piers, a low coping and the glass rail set just inside it (h2, h11, h14).
face(concrete, [-W, -L, H], [W, -L, H], [W, L, H], [-W, L, H], [0, 0, 1])
{
  const c = 0.35, rz0 = H + c, rz1 = H + 1.5, ri = W - 0.3, rl = L - 0.3
  for (const s of [1, -1]) {
    face(copper, [s * W, -L, H], [s * W, L, H], [s * W, L, H + c], [s * W, -L, H + c], [s, 0, 0])
    face(copper, [-W, s * L, H], [W, s * L, H], [W, s * L, H + c], [-W, s * L, H + c], [0, s, 0])
    face(copper, [s * W, -L, H + c], [s * W, L, H + c], [s * (W - 0.3), L, H + c], [s * (W - 0.3), -L, H + c], [0, 0, 1])
    face(glass, [s * ri, -rl, rz0], [s * ri, rl, rz0], [s * ri, rl, rz1], [s * ri, -rl, rz1], [s, 0, 0])
    face(glass, [-ri, s * rl, rz0], [ri, s * rl, rz0], [ri, s * rl, rz1], [-ri, s * rl, rz1], [0, s, 0])
  }
}

// ---- The end piers ------------------------------------------------------------
for (const s of [1, -1]) {
  const y0 = s > 0 ? L - PIER : -L, y1 = s > 0 ? L : -L + PIER
  // Bare concrete from the ground to the roof; the copper's tips run over their tops.
  const yIn = s > 0 ? y0 : y1, yOut = s > 0 ? y1 : y0
  face(concrete, [-W, yOut, 0], [W, yOut, 0], [W, yOut, H], [-W, yOut, H], [0, s, 0])
  face(concrete, [-W, yIn, 0], [W, yIn, 0], [W, yIn, bottom(yIn)], [-W, yIn, bottom(yIn)], [0, -s, 0])
  // Its long sides, up to the copper (the curve) or the roof past the tips.
  const steps = 6
  for (let k = 0; k < steps; k++) {
    const ya = y0 + ((y1 - y0) * k) / steps, yb = y0 + ((y1 - y0) * (k + 1)) / steps
    for (const x of [W, -W]) face(concrete, [x, ya, 0], [x, yb, 0], [x, yb, bottom(yb)], [x, ya, bottom(ya)], [Math.sign(x), 0, 0])
  }
}

// ---- Portholes, read off h7 ------------------------------------------------------
const COLS = 4.7, ROW0 = H - 3.3, ROW = 3.0, PR = 0.9
/** Columns kept in each row, by index 0-18 (9 is the middle, always blank). */
const ROWS: [number, number][] = [[0, 18], [1, 17], [2, 16], [3, 15], [4, 14], [7, 11]]
for (const s of [1, -1]) {
  ROWS.forEach(([a, b], r) => {
    const z = ROW0 - r * ROW
    for (let i = a; i <= b; i++) {
      if (i === 9) continue
      const y = (i - 9) * COLS
      const ring: V3[] = []
      for (let j = 0; j < 14; j++) {
        const t = (j * 2 * Math.PI) / 14
        ring.push([s * (W + 0.04), y + PR * Math.cos(t), z + PR * Math.sin(t)])
      }
      for (let j = 1; j < 13; j++) win.tri(ring[0], ring[j], ring[j + 1], undefined, undefined, undefined, [[s, 0, 0], [s, 0, 0], [s, 0, 0]])
    }
  })
}

// ---- Under the curve: the lobby glass, the stone shell and drum ------------------------
{
  const yl = 27, xs = W - 0.6
  const lys: number[] = []
  for (let i = 0; i <= 18; i++) lys.push(-yl + (2 * yl * i) / 18)
  for (let i = 0; i < lys.length - 1; i++)
    for (const s of [1, -1]) face(glass, [s * xs, lys[i], 0], [s * xs, lys[i + 1], 0], [s * xs, lys[i + 1], bottom(lys[i + 1])], [s * xs, lys[i], bottom(lys[i])], [s, 0, 0])
  for (const s of [1, -1]) face(glass, [-xs, s * yl, 0], [xs, s * yl, 0], [xs, s * yl, bottom(yl)], [-xs, s * yl, bottom(yl)], [0, s, 0])
}
/** A half-ellipsoid, cut by the plane x = x0 and standing on the ground, bulging toward -x: the shell (h1, h5). */
function shell(p: Part, x0: number, cy: number, ax: number, ay: number, az: number) {
  const seg = 12, rings = 5
  const pt = (i: number, j: number): V3 => {
    const a = Math.PI / 2 + (Math.PI * i) / seg, t = (Math.PI / 2) * (j / rings)
    return [x0 + ax * Math.cos(t) * Math.cos(a), cy + ay * Math.cos(t) * Math.sin(a), az * Math.sin(t)]
  }
  const nrm = (q: V3): V3 => { const v: V3 = [(q[0] - x0) / (ax * ax), (q[1] - cy) / (ay * ay), q[2] / (az * az)]; const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
  for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) {
    const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1)
    p.tri(a, b, c, undefined, undefined, undefined, [nrm(a), nrm(b), nrm(c)])
    if (j < rings - 1) p.tri(a, c, d, undefined, undefined, undefined, [nrm(a), nrm(c), nrm(d)])
  }
}
/** The dark stone annex on the garden side (OSM way/418350738, 4.74 m), out of which the shell rises (h1, h5). */
const ANNEX: [number, number][] = [
  [-17.9, -18.7], [-17.8, 25.2], [-10.5, 25.2], [-10.6, -5.9], [-9.8, -5.9], [-9.8, 8.2], [-7.6, 8.2], [-7.6, -22.8],
  [-10.3, -22.8], [-10.3, -13.9], [-14.7, -13.9], [-14.7, -20.8], [-17.2, -20.8], [-14.9, -38.0], [-15.8, -38.1],
  [-15.5, -40.1], [-14.8, -40.0], [-14.0, -46.3], [-14.8, -46.4], [-14.0, -52.0], [-22.3, -53.2], [-24.4, -37.6],
  [-24.0, -37.6], [-24.9, -31.0], [-24.2, -30.9], [-24.4, -29.2], [-21.4, -28.8], [-21.9, -24.6], [-24.5, -25.0],
  [-24.2, -27.6], [-28.2, -28.1], [-28.7, -24.5], [-29.3, -19.7], [-26.2, -19.4],
]
prism(stone, ANNEX, 0, 4.74)
shell(stone, -W, 12, 6, 6.5, 13)
// The drum by the north-east pier on the street side (h12).
{
  const cx = W - 1, cy = 30, r = 4, h = 13.5, n = 14
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n, am = (a0 + a1) / 2
    face(stone, [cx + r * Math.cos(a0), cy + r * Math.sin(a0), 0], [cx + r * Math.cos(a1), cy + r * Math.sin(a1), 0],
      [cx + r * Math.cos(a1), cy + r * Math.sin(a1), h], [cx + r * Math.cos(a0), cy + r * Math.sin(a0), h], [Math.cos(am), Math.sin(am), 0])
    stone.tri([cx, cy, h], [cx + r * Math.cos(a0), cy + r * Math.sin(a0), h], [cx + r * Math.cos(a1), cy + r * Math.sin(a1), h])
  }
}
// The lift and stair tower against the garden face (OSM way/418350885, 30.8 m): copper-clad with a
// column of portholes, rising 4.5 m over the roof, a dark shaft beside it (h9).
box(copper, -10.3, -W, -29.7, -22.8, 0, 30.8)
box(stone, -9.1, -W, -22.8, -21.3, 0, 32)
for (const z of [28.4, ROW0, ROW0 - ROW, ROW0 - 2 * ROW, ROW0 - 3 * ROW]) {
  const ring: V3[] = []
  for (let j = 0; j < 14; j++) { const t = (j * 2 * Math.PI) / 14; ring.push([-10.34, -26.25 + PR * Math.cos(t), z + PR * Math.sin(t)]) }
  for (let j = 1; j < 13; j++) win.tri(ring[0], ring[j], ring[j + 1], undefined, undefined, undefined, [[-1, 0, 0], [-1, 0, 0], [-1, 0, 0]])
}

// ---- The roof: restaurant pavilion, pool and deck (h7, h14) ------------------------------
{
  const z0 = H, z1 = H + 3
  // The glazed pavilion, its roof slab overhanging a little.
  for (const [x0, x1, y0, y1] of [[-5.2, 4.2, -28, 10]]) {
    face(win, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
    face(win, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0])
    face(win, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
    face(win, [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [-1, 0, 0])
    box(concrete, x0 - 0.6, x1 + 0.6, y0 - 0.6, y1 + 0.6, z1, z1 + 0.5, true)
  }
  // The pool in its wood deck, toward the north-east end.
  box(wood, -5.6, 5.6, 15, 36, H, H + 0.25)
  face(glass, [-3.4, 18, H + 0.3], [3.4, 18, H + 0.3], [3.4, 33, H + 0.3], [-3.4, 33, H + 0.3], [0, 0, 1])
}

const COPPER = finish('copper-patina', 0x6f9993)
const WOOD = { ...finish('wood-soffit', 0xa47c5e), floodlight: (_p: V3, n: V3) => (n[2] < -0.2 ? 0.8 : 0) }
const CONCRETE = finish('concrete', 0xd4cfc6)
const GLASS = finish('glass', 0x6f8190, 0.24)
const STONE = finish('dark-granite', 0x7b7d7f)

const glb = writeGlb('Hotel Unique', [
  { part: copper, material: COPPER },
  { part: wood, material: WOOD },
  { part: concrete, material: CONCRETE },
  { part: win, material: PALETTE.window },
  { part: glass, material: GLASS },
  { part: stone, material: STONE },
], { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin mid-axis on the ground', bearing: 58 })
await Bun.write(new URL('../models/sao-paulo-hotel-unique.glb', import.meta.url), glb)
console.log('sao-paulo-hotel-unique.glb', glb.length, 'bytes')
