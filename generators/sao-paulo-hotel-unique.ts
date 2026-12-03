/**
 * Hotel Unique (São Paulo; Ruy Ohtake, opened 2002) — procedural, CC0-1.0.
 * bun generators/sao-paulo-hotel-unique.ts
 *
 * Writes a low model (bold portholes, the black lobby, the shell, the pier-top beds) and a detail
 * model for zoom 16 up (framed portholes, the copper lip along the curve, soffit battens, the
 * lobby glass's joints, the glass rail's posts and cap, the pavilion's mullions, loungers).
 *
 * The "watermelon slice": a long slab whose side elevation is a segment of
 * a circle, its flat roof the chord and its curved underside sagging to
 * 5.5 m over a glazed lobby in the middle, the curve's tips meeting the
 * roof at the ends, over two bare concrete end piers that carry them. Grey-green patinated copper long
 * faces pierced by rows of round porthole windows, laid out to follow the
 * curve; a wood-clad soffit under it; a glass rail round the roof, with a
 * glazed restaurant and the pool behind it; dark stone "rocks" at the
 * entrances under the curve: a bullet-shaped ribbed shell on the garden side, a black swooping
 * wall beside it, a drum by the north-east pier on the street side.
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
 *       glass rail on steel posts);
 *    h15 "Hotel Unique, Ruy Ohtake (5878612890).jpg", Arte Fora do Museu,
 *       CC BY 2.0 (a pier: board-marked concrete, shrubs on its top);
 *    h16 "Hotel Unique, Ruy Ohtake (5878610112).jpg", Arte Fora do Museu,
 *       CC BY 2.0 (the black mirror-glass lobby and its joints, framed
 *       portholes, the copper's lip along the curve).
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
 *    (h7); the stone shell on the garden side, 16 m wide, 6.5 m deep and
 *    14 m high to a blunt point (h1, h3, h5: about three and a half porthole
 *    columns wide, its tip at the lowest porthole row; rework 3 widened it
 *    from a 13 m half-ellipsoid, which read too small and round beside h3);
 *    the black swooping wall north-east of it rising from the annex to
 *    10 m (h1, h3, h5); the lobby glass's joints every 2.25 m (h16); the drum 8 m across (h12); the restaurant pavilion and pool
 *    on the roof from h7 and h14.
 *  - Not the hotel's: the big dome seen behind the roof in h2, h3, h7 and
 *    h12 stands on the neighbouring building way/418350425, 30-50 m to the
 *    north-west, which the map draws.
 *
 * Night: the portholes and the restaurant glow (window); the soffit is
 * floodlit (h4). The lobby's black mirror glass reads as black as the stone
 * by day and is drawn in it.
 *
 * Still differs: the copper's patchwork of lighter and darker panels and the
 * shell's ribbing are surface texture and left out; the shrubs on the pier
 * tops are drawn in the copper's grey-green; the planting along the roof
 * edge is left out; the drum's curved line motif is left out.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face } from './bridge-kit'
import { prism } from './chi-wrigley-field'
import { writeBoth } from './dal-margaret-hunt-hill-bridge'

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

/** An axis-aligned box: walls and top (and bottom if asked). */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) {
  face(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
  face(p, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0])
  face(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
  face(p, [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [-1, 0, 0])
  face(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
  if (under) face(p, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1])
}

/** A disc on a face whose outward normal is ±x (s), centred at (x, y, z). */
function disc(p: Part, s: number, x: number, y: number, z: number, r: number, seg: number) {
  const ring: V3[] = []
  for (let j = 0; j < seg; j++) { const t = (j * 2 * Math.PI) / seg; ring.push([x, y + r * Math.cos(t), z + r * Math.sin(t)]) }
  const n: V3 = [s, 0, 0]
  for (let j = 1; j < seg - 1; j++) {
    if (s > 0) p.tri(ring[0], ring[j], ring[j + 1], undefined, undefined, undefined, [n, n, n])
    else p.tri(ring[0], ring[j + 1], ring[j], undefined, undefined, undefined, [n, n, n])
  }
}
/** A flat ring r0..r1 on a ±x face (the detail model's porthole frames). */
function annulus(p: Part, s: number, x: number, y: number, z: number, r0: number, r1: number, seg: number) {
  const n: V3 = [s, 0, 0]
  for (let j = 0; j < seg; j++) {
    const a = (j * 2 * Math.PI) / seg, b = ((j + 1) * 2 * Math.PI) / seg
    face(p, [x, y + r0 * Math.cos(a), z + r0 * Math.sin(a)], [x, y + r0 * Math.cos(b), z + r0 * Math.sin(b)],
      [x, y + r1 * Math.cos(b), z + r1 * Math.sin(b)], [x, y + r1 * Math.cos(a), z + r1 * Math.sin(a)], n)
  }
}
/**
 * The shell (h1, h3, h5): half of a bullet-shaped dome, cut by the plane x = x0 and bulging
 * toward -x, its plan an ellipse ax by ay, its sides near upright low down and rounding over to a
 * blunt point at az (width factor (1 - (z/az)^1.8)^0.55).
 */
function shell(p: Part, x0: number, cy: number, ax: number, ay: number, az: number, seg: number, rings: number) {
  const pt = (i: number, h: number): V3 => {
    const a = Math.PI / 2 + (Math.PI * i) / seg, k = Math.max(0, 1 - (h / az) ** 1.8) ** 0.55
    return [x0 + ax * k * Math.cos(a), cy + ay * k * Math.sin(a), h]
  }
  // Normals across the surface's two tangents, taken numerically.
  const nrm = (i: number, j: number): V3 => {
    const h = Math.min(az * (j / rings), az * 0.98), e = 0.01
    const p0 = pt(i, h), ta = sub(pt(i + e, h), p0), tb = sub(pt(i, h + az * e), p0)
    const n = cross(ta, tb), l = Math.hypot(...n)
    return [n[0] / l, n[1] / l, n[2] / l]
  }
  for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) {
    const a = pt(i, (az * j) / rings), b = pt(i + 1, (az * j) / rings), c = pt(i + 1, (az * (j + 1)) / rings), d = pt(i, (az * (j + 1)) / rings)
    p.tri(a, b, c, undefined, undefined, undefined, [nrm(i, j), nrm(i + 1, j), nrm(i + 1, j + 1)])
    if (j < rings - 1) p.tri(a, c, d, undefined, undefined, undefined, [nrm(i, j), nrm(i + 1, j + 1), nrm(i, j + 1)])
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

const COLS = 4.7, ROW0 = H - 3.3, ROW = 3.0, PR = 0.9
/** Columns kept in each row, by index 0-18 (9 is the middle, always blank). */
const ROWS: [number, number][] = [[0, 18], [1, 17], [2, 16], [3, 15], [4, 14], [7, 11]]
/** Every porthole on the long faces: side, along, height. */
const PORTHOLES: [number, number, number][] = []
for (const s of [1, -1]) ROWS.forEach(([a, b], r) => {
  for (let i = a; i <= b; i++) if (i !== 9) PORTHOLES.push([s, (i - 9) * COLS, ROW0 - r * ROW])
})
/** The lift tower's column of portholes on its garden face (h9). */
const TOWER_HOLES = [28.4, ROW0, ROW0 - ROW, ROW0 - 2 * ROW, ROW0 - 3 * ROW]

function build(detail: boolean) {
  const copper = new Part(), wood = new Part(), concrete = new Part(), win = new Part(), glass = new Part(), stone = new Part()

  // ---- The slab ---------------------------------------------------------------
  const nY = detail ? 72 : 48
  const ys: number[] = []
  for (let i = 0; i <= nY; i++) ys.push(-TIP + (2 * TIP * i) / nY)
  for (let i = 0; i < ys.length - 1; i++) {
    const y0 = ys[i], y1 = ys[i + 1], b0 = bottom(y0), b1 = bottom(y1)
    for (const s of [1, -1]) face(copper, [s * W, y0, b0], [s * W, y1, b1], [s * W, y1, H], [s * W, y0, H], [s, 0, 0])
    // The wood soffit.
    const dy = y1 - y0, dz = b1 - b0, l = Math.hypot(dy, dz)
    face(wood, [-W, y0, b0], [W, y0, b0], [W, y1, b1], [-W, y1, b1], [0, dz / l, -dy / l])
    if (detail) {
      // The copper's lip along the curve, a fold 0.35 m deep standing proud of the soffit (h9, h16).
      for (const s of [1, -1]) {
        const xi = s * (W - 0.35)
        face(copper, [xi, y0, b0 - 0.3], [xi, y1, b1 - 0.3], [s * W, y1, b1 - 0.3], [s * W, y0, b0 - 0.3], [0, dz / l, -dy / l])
        face(copper, [s * W, y0, b0 - 0.3], [s * W, y1, b1 - 0.3], [s * W, y1, b1], [s * W, y0, b0], [s, 0, 0])
        face(copper, [xi, y0, b0 - 0.3], [xi, y1, b1 - 0.3], [xi, y1, b1], [xi, y0, b0], [-s, 0, 0])
      }
      // Soffit battens across the slab every 3.3 m of chord, the wood's joints (h2, h15).
      if (i % 2 === 0 && Math.abs(y0) < TIP - PIER) {
        const nb: V3 = [0, dz / l, -dy / l]
        face(wood, [-W + 0.35, y0, b0 - 0.12], [W - 0.35, y0, b0 - 0.12], [W - 0.35, y0 + 0.25, bottom(y0 + 0.25) - 0.12], [-W + 0.35, y0 + 0.25, bottom(y0 + 0.25) - 0.12], nb)
        face(wood, [-W + 0.35, y0, b0], [W - 0.35, y0, b0], [W - 0.35, y0, b0 - 0.12], [-W + 0.35, y0, b0 - 0.12], [0, -Math.sign(y0 || 1), 0])
      }
    }
  }
  // The roof over the slab and the piers, a copper coping and the glass rail set just inside it (h2, h11, h14).
  face(concrete, [-W, -L, H], [W, -L, H], [W, L, H], [-W, L, H], [0, 0, 1])
  {
    const c = 0.35, rz0 = H + c, rz1 = H + 1.5, ri = W - 0.5, rl = L - 0.5
    for (const s of [1, -1]) {
      face(copper, [s * W, -L, H], [s * W, L, H], [s * W, L, H + c], [s * W, -L, H + c], [s, 0, 0])
      face(copper, [-W, s * L, H], [W, s * L, H], [W, s * L, H + c], [-W, s * L, H + c], [0, s, 0])
      face(copper, [s * W, -L, H + c], [s * W, L, H + c], [s * (W - 0.3), L, H + c], [s * (W - 0.3), -L, H + c], [0, 0, 1])
      face(glass, [s * ri, -rl, rz0], [s * ri, rl, rz0], [s * ri, rl, rz1], [s * ri, -rl, rz1], [s, 0, 0])
      face(glass, [-ri, s * rl, rz0], [ri, s * rl, rz0], [ri, s * rl, rz1], [-ri, s * rl, rz1], [0, s, 0])
    }
    if (detail) {
      // Steel posts behind the glass every 2.4 m, and a cap rail (h14).
      const post = (x: number, y: number) => box(concrete, x - 0.06, x + 0.06, y - 0.06, y + 0.06, rz0, rz1 + 0.05)
      for (let y = -rl; y <= rl + 0.01; y += (2 * rl) / Math.round((2 * rl) / 2.4)) { post(ri - 0.12, y); post(-ri + 0.12, y) }
      for (let x = -ri; x <= ri + 0.01; x += (2 * ri) / Math.round((2 * ri) / 2.4)) { post(x, rl - 0.12); post(x, -rl + 0.12) }
      for (const s of [1, -1]) {
        box(concrete, s * ri - 0.07, s * ri + 0.07, -rl, rl, rz1, rz1 + 0.08)
        box(concrete, -ri, ri, s * rl - 0.07, s * rl + 0.07, rz1, rz1 + 0.08)
      }
    }
  }

  // ---- The end piers ------------------------------------------------------------
  for (const s of [1, -1]) {
    const y0 = s > 0 ? L - PIER : -L, y1 = s > 0 ? L : -L + PIER
    // Bare board-marked concrete from the ground to the roof; the copper's tips run over their tops (h3, h15).
    const yIn = s > 0 ? y0 : y1, yOut = s > 0 ? y1 : y0
    face(concrete, [-W, yOut, 0], [W, yOut, 0], [W, yOut, H], [-W, yOut, H], [0, s, 0])
    face(concrete, [-W, yIn, 0], [W, yIn, 0], [W, yIn, bottom(yIn)], [-W, yIn, bottom(yIn)], [0, -s, 0])
    // Its long sides, up to the copper (the curve) or the roof past the tips.
    const steps = detail ? 10 : 6
    for (let k = 0; k < steps; k++) {
      const ya = y0 + ((y1 - y0) * k) / steps, yb = y0 + ((y1 - y0) * (k + 1)) / steps
      for (const x of [W, -W]) face(concrete, [x, ya, 0], [x, yb, 0], [x, yb, bottom(yb)], [x, ya, bottom(ya)], [Math.sign(x), 0, 0])
    }
    // The planted roof over each pier: a bed of shrubs inside the coping, drawn in the copper's
    // grey-green, the nearest colour the model has (h3, h15). The detail model gives it a concrete kerb.
    const ya = y0 + 0.4, yb = y1 - 0.4
    box(copper, -W + 0.6, W - 0.6, ya, yb, H, H + (detail ? 1.1 : 1.2))
    if (detail) for (const x of [-W + 0.45, W - 0.75]) box(concrete, x, x + 0.3, ya - 0.15, yb + 0.15, H, H + 0.6)
  }

  // ---- Portholes, read off h7 ------------------------------------------------------
  // Low: bold discs. Detail: rounder, each in a dark frame, as h9 and h16 show.
  for (const [s, y, z] of PORTHOLES) {
    if (!detail) disc(win, s, s * (W + 0.04), y, z, PR, 14)
    else { disc(win, s, s * (W + 0.03), y, z, PR - 0.12, 20); annulus(stone, s, s * (W + 0.06), y, z, PR - 0.12, PR + 0.05, 20) }
  }

  // ---- Under the curve: the black lobby glass, the stone shell and drum ------------------------
  {
    // Black mirror glass (h7, h12, h16): it reads as black as the stone, so it is drawn in it.
    // A wall 0.6 m in from the faces, 54 m long.
    const yl = 27, xs = W - 0.6
    const lys: number[] = []
    for (let i = 0; i <= 18; i++) lys.push(-yl + (2 * yl * i) / 18)
    for (let i = 0; i < lys.length - 1; i++)
      for (const s of [1, -1]) face(stone, [s * xs, lys[i], 0], [s * xs, lys[i + 1], 0], [s * xs, lys[i + 1], bottom(lys[i + 1])], [s * xs, lys[i], bottom(lys[i])], [s, 0, 0])
    for (const s of [1, -1]) face(stone, [-xs, s * yl, 0], [xs, s * yl, 0], [xs, s * yl, bottom(yl)], [-xs, s * yl, bottom(yl)], [0, s, 0])
    if (detail) {
      // The glass's joints every 2.25 m and a transom at 4.5 m, catching the sky (h12, h16).
      for (let y = -yl + 2.25; y < yl - 0.1; y += 2.25)
        for (const s of [1, -1]) box(win, s > 0 ? xs : -xs - 0.06, s > 0 ? xs + 0.06 : -xs, y - 0.06, y + 0.06, 0, bottom(y) - 0.05)
      for (const s of [1, -1]) box(win, s > 0 ? xs : -xs - 0.06, s > 0 ? xs + 0.06 : -xs, -yl, yl, 4.45, 4.6)
    }
  }
  prism(stone, ANNEX, 0, 4.74)
  shell(stone, -W, 12, 6.5, 8, 14, detail ? 20 : 12, detail ? 9 : 6)
  // The black swooping wall rising out of the annex north-east of the shell, its top a concave
  // curve from the annex up to 10 m (h1, h3, h5).
  {
    const x0 = -17.8, x1 = -10.5, ya = 17.5, yb = 25.2, n = detail ? 12 : 6
    const top = (y: number) => 4.74 + (10 - 4.74) * ((y - ya) / (yb - ya)) ** 2
    for (let k = 0; k < n; k++) {
      const y0 = ya + ((yb - ya) * k) / n, y1 = ya + ((yb - ya) * (k + 1)) / n, t0 = top(y0), t1 = top(y1)
      face(stone, [x0, y0, 4.74], [x0, y1, 4.74], [x0, y1, t1], [x0, y0, t0], [-1, 0, 0])
      face(stone, [x1, y0, 4.74], [x1, y1, 4.74], [x1, y1, t1], [x1, y0, t0], [1, 0, 0])
      const dz = t1 - t0, dy = y1 - y0, l = Math.hypot(dz, dy)
      face(stone, [x0, y0, t0], [x1, y0, t0], [x1, y1, t1], [x0, y1, t1], [0, -dz / l, dy / l])
    }
    face(stone, [x0, yb, 4.74], [x1, yb, 4.74], [x1, yb, 10], [x0, yb, 10], [0, 1, 0])
  }
  // The drum by the north-east pier on the street side (h12).
  {
    const cx = W - 1, cy = 30, r = 4, h = 13.5, n = detail ? 24 : 14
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
  for (const z of TOWER_HOLES) {
    if (!detail) disc(win, -1, -10.34, -26.25, z, PR, 14)
    else { disc(win, -1, -10.33, -26.25, z, PR - 0.12, 20); annulus(stone, -1, -10.36, -26.25, z, PR - 0.12, PR + 0.05, 20) }
  }

  // ---- The roof: restaurant pavilion, pool and deck (h7, h14) ------------------------------
  {
    const z0 = H, z1 = H + 3
    // The glazed pavilion, its roof slab overhanging a little.
    const [x0, x1, y0, y1] = [-5.2, 4.2, -28, 10]
    face(win, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
    face(win, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0])
    face(win, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
    face(win, [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [-1, 0, 0])
    box(concrete, x0 - 0.6, x1 + 0.6, y0 - 0.6, y1 + 0.6, z1, z1 + 0.5, true)
    if (detail) {
      // Its mullions every 2.4 m.
      for (let y = y0; y <= y1 + 0.01; y += (y1 - y0) / Math.round((y1 - y0) / 2.4)) {
        box(concrete, x1, x1 + 0.1, y - 0.06, y + 0.06, z0, z1)
        box(concrete, x0 - 0.1, x0, y - 0.06, y + 0.06, z0, z1)
      }
      for (let x = x0; x <= x1 + 0.01; x += (x1 - x0) / Math.round((x1 - x0) / 2.4)) {
        box(concrete, x - 0.06, x + 0.06, y1, y1 + 0.1, z0, z1)
        box(concrete, x - 0.06, x + 0.06, y0 - 0.1, y0, z0, z1)
      }
    }
  }
  // The pool in its wood deck, toward the north-east end: dark tank under translucent water.
  box(wood, -5.6, 5.6, 15, 36, H, H + 0.25)
  face(stone, [-3.4, 18, H + 0.26], [3.4, 18, H + 0.26], [3.4, 33, H + 0.26], [-3.4, 33, H + 0.26], [0, 0, 1])
  face(glass, [-3.4, 18, H + 0.32], [3.4, 18, H + 0.32], [3.4, 33, H + 0.32], [-3.4, 33, H + 0.32], [0, 0, 1])
  if (detail) for (let y = 16; y < 35; y += 2.4) box(wood, 3.8, 5.0, y, y + 1.8, H + 0.25, H + 0.6)   // loungers (h7)

  return { copper, wood, concrete, win, glass, stone }
}

const COPPER = finish('copper-patina', 0x6f9993)
const WOOD = { ...finish('wood-soffit', 0x9a6c4c), floodlight: (_p: V3, n: V3) => (n[2] < -0.2 ? 0.8 : 0) }
const CONCRETE = finish('concrete', 0xcdc6ba)
const GLASS = { ...finish('glass', 0xa4c4d9, 0.24), opacity: 0.3, doubleSided: true }
const STONE = finish('dark-granite', 0x55585c)

const mats = (b: ReturnType<typeof build>) => [
  { part: b.copper, material: COPPER },
  { part: b.wood, material: WOOD },
  { part: b.concrete, material: CONCRETE },
  { part: b.win, material: PALETTE.window },
  { part: b.glass, material: GLASS },
  { part: b.stone, material: STONE },
]
await writeBoth('sao-paulo-hotel-unique', 'Hotel Unique', mats(build(false)), mats(build(true)), {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin mid-axis on the ground', bearing: 58,
})
