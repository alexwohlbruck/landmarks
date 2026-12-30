/**
 * The signs of 1600 Broadway (M&M's World), between 48th and 49th Streets,
 * Broadway and Seventh Avenue, Times Square. Procedural, CC0-1.0.
 *   bun generators/nyc-1600-broadway-signs.ts   (writes the low and the detail GLB)
 *
 * Signage only: the store and the tower stay the map's OSM extrusions, so
 * this replaces nothing. It draws:
 * - the big screen over the corner of 48th Street and Seventh Avenue, turned
 *   down the square (e2, e6, b7);
 * - the two tall billboards high on the tower, either side of its middle
 *   bay, facing the square (e6, b13; behind Two Times Square in n1);
 * - the two stacks of candies, blue, green, orange, yellow and red from the
 *   top, on grey pipes: at that corner (e2, e6) and up Seventh Avenue (b3);
 * - the wedge on 48th Street by Broadway with the red candy on a painted city
 *   (the same picture in 2010, 2019 and 2021: b7, b2, e2);
 * - on the Broadway front the store's name in double neon outline on the glass,
 *   then a screen and a printed board (g1).
 *
 * Lettering: STYLE.md letters only famous signs. The candies' "m" is the
 * sign's identity, and the store's own name on Broadway is the exception
 * the user asked for in the sign sweep of December 2026. The screens and
 * billboards show changing advertising and stay plain colour blocks.
 *
 * Frame: x east along 48th Street (bearing 118.9), y north up Seventh
 * Avenue, z up; bearing 28.9. The origin is the south-east corner of OSM
 * way/266151930 (the store podium, 15 m), whose 48th Street front runs to
 * x = -31.7 and Seventh Avenue front to y = 32.3; the Broadway front runs
 * from (-31.7, 0.1) to (-36.5, 32.4). The tower's parts (way/289976677 to
 * -682, 66-92.6 m) stand behind.
 *
 * Measured in 2026 with camera fits of e2 and e6 (16 and 22 px rms) and of
 * n1, c8 and c9 (see nyc-two-times-square-signs.ts), and the lidar (USGS NY,
 * flown 2014, read against its own street level); old values in brackets:
 * - the corner screen 15.1 m wide, 13.9-33.0 m up, centred on the corner and
 *   touching it, so that its foot hides the parapet's point (e2, e6); it was
 *   13.0 m wide, 16.5-33.1 m up and stood 3.9 m further west. The lidar has it
 *   1.7 m further back, and n1 and c8 put its east end 2 m further in;
 * - the tower billboards 9.7 m wide, 36.2-65.2 m up, x -35.4 to -25.7 and
 *   -6.1 to 3.5, fronts at y = 6.1 (they were missing);
 * - the candies round, 2.15 m across and 2.3 m apart, the corner stack's top at
 *   14.5 m, level with the parapet (2.3 x 1.96 oval, 1.95 apart, 13.3);
 * - the wedge, 3.9-15.4 m up, standing 4.7 m out over the sidewalk (it was a
 *   flat panel on the front).
 * From g1 alone, by the 15 m parapet's perspective: the neon name, 8 x 6 m,
 * 7.4-13.4 m up, and the two boards north of it, whose place and 20 m top the
 * lidar confirms.
 * Estimated: the cabinets' depth, struts and arms; the second stack's height;
 * which way each of its candies is turned (b3).
 *
 * The "m" is traced by computer from b3's red candy. In e2 and e6 the
 * candies of the corner stack stand turned to different sides, and the model
 * follows them. The neon name's outlines are drawn over g1 squared up; the
 * "'S" is lost in a reflection there and is left out.
 *
 * Colours: lit faces are `neon-mm-*`. The low model draws the orange candy
 * red, to keep to six materials; the detail model has the orange. The pipes
 * and rims are grey paint, not bare metal. The glass behind the neon is the
 * store's real glazing (`glass-store`), drawn as one sheet with bars in
 * front.
 *
 * Photos (Wikimedia Commons; all EVIDENCE):
 * - e2 "M&M World (51495254440).jpg", ajay_suresh, CC BY 2.0, September 2021.
 *   https://commons.wikimedia.org/wiki/File:M%26M_World_(51495254440).jpg
 * - e6 "M&M Watches Times Square (51965672159).jpg", Eden, Janine and Jim,
 *   CC BY 2.0, March 2022.
 *   https://commons.wikimedia.org/wiki/File:M%26M_Watches_Times_Square_(51965672159).jpg
 * - b2 "M&M's World New York July 2019.jpg", TaurusEmerald, CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:M%26M%27s_World_New_York_July_2019.jpg
 * - b3 "M&M's World, New York City, outside (May 2023).JPG", Benoît Prieur, CC0:
 *   the Seventh Avenue stack close up.
 *   https://commons.wikimedia.org/wiki/File:M%26M%27s_World,_New_York_City,_outside_(May_2023).JPG
 * - b5 "M&M's World NYC Neon Sign.jpg", Richieman, public domain, night.
 *   https://commons.wikimedia.org/wiki/File:M%26M%27s_World_NYC_Neon_Sign.jpg
 * - b7 "M&M's World (5367196170).jpg", Jorge Láscar, CC BY 2.0, 2010.
 *   https://commons.wikimedia.org/wiki/File:M%26M%27s_World_(5367196170).jpg
 * - b13 "NYC - 1600 Broadway On the Square [...] panoramio.jpg", giggel, CC BY
 *   3.0: the tower's billboards.
 *   https://commons.wikimedia.org/wiki/File:NYC_-_1600_Broadway_On_the_Square_%E2%80%93_m%5Em%27s_-_West_48th_Street_%E2%80%93_West_49th_Street_-_panoramio.jpg
 * - e7 "M&M Store (36399297051).jpg", William Warby, CC BY 2.0, 2017, night.
 *   https://commons.wikimedia.org/wiki/File:M%26M_Store_(36399297051).jpg
 * - g1 "Broadway looking north from 48th Street Manhattan.jpeg", Dough4872, CC BY-SA 4.0,
 *   September 2019: the Broadway front.
 *   https://commons.wikimedia.org/wiki/File:Broadway_looking_north_from_48th_Street_Manhattan.jpeg
 *
 * Doubts: the neon name's newest open photo is of 2019, and none shows it
 * at night: that it lights up white is assumed. The colours of the screens
 * stand in for changing pictures.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes } from './lettering'
import { outlines, type Pt } from './outline-letters'
import { box, face, flat, on, save, strut, wall, type Wall } from './nyc-two-times-square-signs'

/** The candies' m, a candy's radius being 1 (b3). */
const M: Pt[] = [[0.06,0.34],[0.11,0.34],[0.17,0.31],[0.34,0.34],[0.43,0.29],[0.46,0.2],[0.46,-0.2],[0.48,-0.2],[0.48,-0.27],[0.33,-0.26],[0.33,0.17],[0.32,0.2],[0.28,0.23],[0.21,0.19],[0.2,-0.15],[0.23,-0.19],[0.23,-0.26],[0.05,-0.26],[0.06,0.16],[0.04,0.21],[0.01,0.24],[-0.04,0.23],[-0.07,0.2],[-0.08,-0.14],[-0.04,-0.19],[-0.04,-0.26],[-0.27,-0.26],[-0.27,-0.19],[-0.23,-0.13],[-0.23,0.09],[-0.24,0.18],[-0.29,0.23],[-0.29,0.33],[-0.11,0.34],[-0.08,0.3]]
const RADIUS = 1.075, PITCH = 2.3

export function build(det: boolean) {
  const red = new Part(), yellow = new Part(), green = new Part(), blue = new Part(), white = new Part(), frame = new Part()
  const orange = det ? new Part() : red, steel = det ? new Part() : frame, vinyl = det ? new Part() : white, glass = det ? new Part() : frame

  // ---- the corner screen, on the 45-degree line across the corner
  const DIAG: Wall = { o: [0, 0], u: [Math.SQRT1_2, Math.SQRT1_2] }
  flat(red, frame, DIAG, -7.7, 7.4, 13.9, 33, -1.2, 0.1, 0.5)
  for (const s of det ? [-3.6, -1.2, 1.2, 3.6] : [-3, 3]) strut(frame, on(DIAG, s, 28, -1.2), on(DIAG, s, 15.02, -6.6), 0.16)
  if (det) for (const z of [19.5, 23.7]) box(frame, DIAG, -3.76, 3.76, z, z + 0.24, -1.6, -1.2, 'f')

  // ---- the billboards on the tower
  const TOWER = wall([0, 6.1], [1, 6.1]) // s = x
  for (const [a, b, wallAt] of [[-35.4, -25.7, [-27.8, -26.3]], [-6.1, 3.5, [-5.8, -3.6]]] as [number, number, number[]][]) {
    flat(yellow, frame, TOWER, a, b, 36.2, 65.2, -1.1, 0, 0.35)
    for (const s of wallAt) for (const z of det ? [38, 45, 52, 59, 64] : [40, 62]) box(frame, TOWER, s - 0.15, s + 0.15, z, z + 0.3, a < -20 ? -2.6 : -1.7, -1.1, 'fb')
    if (det) {
      box(frame, TOWER, a, b, 35.5, 35.65, -0.9, 0.9) // the platform under it (e2)
      for (let i = 0; i <= 5; i++) { const s = a + 0.05 + (b - a - 0.2) * i / 5; box(frame, TOWER, s, s + 0.1, 35.65, 36.2, -0.2, 0, 'tu') }
      const out = a < -20 ? a + 1 : b - 1, inn = a < -20 ? -28.4 : -3.2
      for (const z of [40, 47.5, 55, 62.5]) strut(frame, on(TOWER, out, z, -1.1), on(TOWER, inn, z, -2.6), 0.12)
    }
  }

  // ---- the candies
  const seg = det ? 20 : 12
  /** One candy: its two faces look along `turn` degrees (from east, counter-clockwise) and back. */
  const candy = (x: number, y: number, z: number, turn: number, lit: Part) => {
    const t = turn * Math.PI / 180, R = RADIUS, half = 0.3, dome = 0.2, rim = R * 0.93
    for (const k of [1, -1]) {
      const n: Pt = [Math.cos(t) * k, Math.sin(t) * k], w: Wall = { o: [x, y], u: [-n[1], n[0]] }
      const P = (r: number, i: number, d: number) => on(w, r * Math.cos(2 * Math.PI * i / seg), z + r * Math.sin(2 * Math.PI * i / seg), d)
      const N = (i: number, tilt: number): V3 => {
        const a = 2 * Math.PI * i / seg, l = Math.hypot(1, tilt)
        return [(n[0] + w.u[0] * Math.cos(a) * tilt) / l, (n[1] + w.u[1] * Math.cos(a) * tilt) / l, Math.sin(a) * tilt / l]
      }
      const o: Pt = [0, 0], mid = rim * 0.6
      for (let i = 0; i < seg; i++) {
        const j = i + 1
        lit.tri(on(w, 0, z, half + dome), P(mid, i, half + dome * 0.72), P(mid, j, half + dome * 0.72), o, o, o, [N(i, 0), N(i, 0.3), N(j, 0.3)])
        lit.tri(P(mid, i, half + dome * 0.72), P(rim, i, half), P(rim, j, half), o, o, o, [N(i, 0.3), N(i, 0.6), N(j, 0.6)])
        lit.tri(P(mid, i, half + dome * 0.72), P(rim, j, half), P(mid, j, half + dome * 0.72), o, o, o, [N(i, 0.3), N(j, 0.6), N(j, 0.3)])
        if (det) face(steel, [P(rim, i, half), P(R, i, half), P(R, j, half), P(rim, j, half)], [n[0], n[1], 0])
        if (k > 0) {
          const r = det ? R : rim, a = N(i, 1e6), b = N(j, 1e6), p = [P(r, i, half), P(r, i, -half), P(r, j, -half), P(r, j, half)]
          steel.tri(p[0], p[1], p[2], o, o, o, [a, a, b]); steel.tri(p[0], p[2], p[3], o, o, o, [a, b, b])
        }
      }
      outlines(white, [{ ring: M }], { depth: 0.05, flat: !det, place: (u, v, d) => on(w, (u - 0.1) * R, z + (v - 0.02) * R, half + dome - 0.02 + d) })
    }
  }
  const stack = (x: number, y: number, top: number, turns: number[]) => [blue, green, orange, yellow, red].forEach((p, i) => candy(x, y, top - i * PITCH, turns[i], p))
  // The corner stack on its own post; the blue one stands nearly edge-on to the square (e2, e6).
  const cx = 1.5, cy = -1.9, cz = 13.4
  stack(cx, cy, cz, [40, -95, -45, -100, -45])
  const CORNER = wall([cx, cy], [cx + 1, cy + 1])
  box(steel, CORNER, -0.15, 0.15, 0, cz, -0.15, 0.15, 'tu')
  for (const z of [cz - 1.5 * PITCH, cz - 2.5 * PITCH]) strut(steel, [cx, cy, z], [0.2, -0.3, z], 0.12)
  // The Seventh Avenue stack hangs from a bent pipe on the front (b3).
  const ax = 2.7, ay = 30.6, az = 12.6, pipe = 1.0
  stack(ax, ay, az, [105, 90, 55, 100, 85])
  box(steel, wall([ax, ay], [ax + 1, ay]), -0.12, 0.12, az - 4 * PITCH, az, -0.12, 0.12, 'tu')
  strut(steel, [pipe, ay, az - 3.1 * PITCH], [pipe, ay, az - 0.1], 0.17)
  for (const z of [az - 0.25, az - 2.95 * PITCH]) strut(steel, [pipe, ay, z], [0.05, ay, z], 0.15)
  for (const z of [az - 1.5 * PITCH, az - 2.5 * PITCH]) strut(steel, [ax, ay, z], [pipe, ay, z], 0.12)

  // ---- the wedge on 48th Street: a red candy over a painted city
  {
    const P: Pt[] = [[-32.3, -0.35], [-28.7, -4.7], [-27.9, -4.7], [-27.9, -0.35]], z0 = 3.9, z1 = 15.4
    const cap = (z: number) => P.map(([x, y]) => [x, y, z] as V3)
    face(frame, cap(z1), [0, 0, 1]); face(frame, cap(z0), [0, 0, -1])
    for (let i = 0; i < 4; i++) {
      const w = wall(P[i], P[(i + 1) % 4]), l = Math.hypot(P[(i + 1) % 4][0] - P[i][0], P[(i + 1) % 4][1] - P[i][1])
      if (i === 1 || i === 3) { face(frame, [on(w, 0, z0, 0), on(w, l, z0, 0), on(w, l, z1, 0), on(w, 0, z1, 0)], [w.u[1], -w.u[0], 0]); continue }
      flat(blue, frame, w, 0, l, z0, z1, -0.02, 0, 0.2)
      const n: V3 = [w.u[1], -w.u[0], 0], c = l / 2, R = l * 0.33, at = (u: number, v: number, d: number) => on(w, c + u, 10.9 + v, d)
      const disc = Array.from({ length: seg }, (_, k) => [R * Math.cos(2 * Math.PI * k / seg), R * 1.12 * Math.sin(2 * Math.PI * k / seg)] as Pt)
      face(red, disc.map(([u, v]) => at(u, v, 0.08)), n)
      outlines(white, [{ ring: M }], { depth: 0.02, flat: true, place: (u, v, d) => at((u - 0.1) * R, (v - 0.35) * R, 0.1 + d) })
      const blocks = [[0.05, 0.27, 7.2], [0.27, 0.45, 6.3], [0.45, 0.72, 7.7], [0.72, 0.95, 6.6]]
      for (const [a, b, h] of det ? blocks : [[0.05, 0.45, 6.6], [0.45, 0.95, 7.3]]) face(yellow, [on(w, a * l, z0 + 0.2, 0.05), on(w, b * l, z0 + 0.2, 0.05), on(w, b * l, h, 0.05), on(w, a * l, h, 0.05)], n)
    }
  }

  // ---- the Broadway front, read from the north
  {
    const w = wall([-36.52, 32.37], [-31.73, 0.11]), s0 = 20, z0 = 7.3
    box(glass, w, s0 - 0.1, s0 + 8.3, z0 - 0.1, z0 + 6.8, 0.05, 0.3, 'b')
    if (det) {
      for (let i = 0; i <= 5; i++) box(frame, w, s0 - 0.1 + i * 1.66, s0 + i * 1.66, z0 - 0.1, z0 + 6.8, 0.3, 0.36, 'btu')
      for (const z of [-0.1, 2.7, 6.65]) box(frame, w, s0 - 0.1, s0 + 8.3, z0 + z, z0 + z + 0.14, 0.3, 0.38, 'blr')
    }
    const closed = (r: Pt[]): Pt[] => [...r, r[0]], tube = (r: Pt[][], width: number) => strokes(white, r, { width, depth: 0.1, flat: !det, place: (u, v, d) => on(w, s0 + u, z0 + v, 0.38 + d) })
    const lay = (o: Pt, a: Pt, b: Pt) => M.map(([u, v]) => { const p = (u + 0.29) / 0.774, q = (v + 0.267) / 0.611; return [o[0] + a[0] * p + b[0] * q, o[1] + a[1] * p + b[1] * q] as Pt })
    const amp = new Pen()
    amp.moveTo([4.62, 3.02]).lineTo([3.78, 4.12]).cubicTo([3.45, 4.62], [4.42, 4.9], [4.28, 4.32], 6).cubicTo([4.2, 4.05], [3.5, 3.95], [3.52, 3.4], 5).cubicTo([3.55, 2.85], [4.35, 2.9], [4.55, 3.72], 6)
    tube([closed(lay([0.2, 1.85], [3.5, 0.66], [-0.1, 2.75])), closed(lay([4.45, 2.58], [3.4, 0.5], [-0.25, 2.8])), ...amp.paths], det ? 0.1 : 0.17)
    const halo: Pt[] = [[0.05, 4.85], [0.95, 4.95], [1.65, 5.15], [2.15, 5.08], [3, 5.38], [3.5, 5.15], [3.9, 5.05], [3.95, 5.6], [5, 5.75], [5.95, 5.9], [6.4, 5.85], [7.1, 6.12], [7.7, 5.75], [7.95, 5], [8.1, 2.95], [7.4, 2.72], [7.5, 1.9], [7.2, 1.05], [6.8, 0.85], [4.95, 0.75], [4.4, 0.55], [3.65, 0.5], [2.8, 0.25], [2.4, 0.3], [2, 1.85], [0.35, 1.55], [0.05, 1.7]]
    tube([closed(halo)], det ? 0.07 : 0.12)
    if (det) {
      const O = Array.from({ length: 17 }, (_, i) => [4.38 + 0.58 * Math.cos(Math.PI * i / 8), 1.63 + 0.8 * Math.sin(Math.PI * i / 8)] as Pt)
      tube([
        closed([[2.2, 1.95], [2.62, 2.02], [2.85, 1.2], [3, 2.05], [3.28, 2.12], [3.42, 1.35], [3.5, 2.2], [3.72, 2.24], [3.58, 0.78], [3.25, 0.68], [3.1, 1.35], [2.95, 0.55], [2.65, 0.48]]),
        O,
        closed([[5.05, 2.5], [5.5, 2.55], [5.78, 2.3], [5.75, 1.95], [5.6, 1.8], [5.84, 1.08], [5.58, 1.05], [5.4, 1.7], [5.33, 1.02], [5.05, 1]]), closed([[5.3, 2.27], [5.52, 2.24], [5.52, 2.02], [5.3, 2]]),
        closed([[5.95, 2.62], [6.18, 2.66], [6.18, 1.42], [6.42, 1.42], [6.42, 1.15], [5.95, 1.1]]),
        closed([[6.55, 2.72], [6.95, 2.74], [7.25, 2.4], [7.28, 1.6], [7, 1.15], [6.55, 1.12]]), closed([[6.78, 2.45], [6.95, 2.4], [7.02, 1.7], [6.92, 1.4], [6.78, 1.4]]),
      ], 0.08)
      // the small m turned on its side in the O, too small to outline
      outlines(white, [{ ring: M }], { depth: 0.1, flat: true, place: (u, v, d) => { const a = (u - 0.1) * 0.85, c = (v - 0.04) * 0.85; return on(w, s0 + 4.38 + a * 0.7 - c * 0.7, z0 + 1.63 + a * 0.7 + c * 0.7, 0.38 + d) } })
    }
    flat(blue, frame, w, 13, 19.1, 10.7, 19.6, 0.3, 1.2)
    flat(vinyl, frame, w, 5.4, 12.2, 9.5, 19, 0.3, 1, 0.15)
  }
  return { red, yellow, green, blue, white, frame, orange, steel, vinyl, glass }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det), parts = [
    { part: m.red, material: finish('neon-mm-red', 0xd8322b) },
    { part: m.yellow, material: finish('neon-mm-yellow', 0xf2cc2a) },
    { part: m.green, material: finish('neon-mm-green', 0x3fae4a) },
    { part: m.blue, material: finish('neon-mm-blue', 0x2f6fd0) },
    { part: m.white, material: finish('neon-mm-white', 0xf4f1ea) },
    { part: m.frame, material: finish('sign-frame', 0x4a4f57) },
  ]
  if (det) parts.push(
    { part: m.orange, material: finish('neon-mm-orange', 0xec7430) },
    { part: m.steel, material: finish('sign-steel', 0x9a9fa6) },
    { part: m.vinyl, material: Object.assign(finish('billboard-vinyl', 0xcfc6b6), { floodlight: (p: V3, n: V3) => (Math.hypot(n[0], n[1]) > 0.5 ? 1 - 0.05 * (p[2] - 9.5) : 0) }) },
    { part: m.glass, material: finish('glass-store', 0x59656f, 0.24) },
  )
  await save('nyc-1600-broadway-signs', "1600 Broadway Signs (M&M's World)", det, parts, 28.9)
}
