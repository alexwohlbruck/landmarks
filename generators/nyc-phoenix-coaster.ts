/**
 * The Phoenix, Deno's Wonder Wheel Amusement Park, Coney Island, New York:
 * procedural, CC0-1.0.
 * bun generators/nyc-phoenix-coaster.ts
 * Writes models/nyc-phoenix-coaster.glb and models/nyc-phoenix-coaster.detail.glb.
 *
 * Vekoma's Suspended Family Coaster of 2021: the train hangs under the track.
 * In ride order: station, booster-wheel lift along West 12th Street, a left
 * turn round the square tower, a rising right turn, down under the lift, the
 * low turn at the south, the east side with its dip, the north-east turn, a
 * last right-hand loop inside the upper one, brakes.
 *
 * Frame: x east, y north, z up, metres; bearing 0; origin at the anchor
 * (40.5743308 N, 73.9793493 W). z = 0 here is the street; the written model
 * stands LOW higher, its bases run down to y = 0.
 *
 * How the track was measured. The only lidar (2014) is older than the ride. So
 * one closed curve of 102 points was fitted at once to the spine and its
 * shadow in two aerials (New York State ITS orthoimagery, 2022 and 2024,
 * public), with each year's sun and lean as unknowns, and to the spine in
 * seven photos (* below) with focal lengths from their EXIF data. It lies
 * within 0.1 to 0.3 m of the aerials and 2 to 5 pixels of 1920 in the photos.
 * Nothing published went into it. It gives 373 m of track (published 1,220.5
 * ft, 372 m) and a crest of 19.8 m at the spine, 20.6 m at the portal over it
 * (68 ft, 20.7 m); 61 km/h at most (published 53 to 55).
 *
 * Against the old model: the crest stands 8 m further north, just past the
 * highest portal; the way down runs to 11 m, not 17; the last loop is
 * at 5 to 6 m, not climbing to 9; the lowest track (2.5 m) is at the south;
 * the station roof is ridged.
 *
 * Measured from the aerials and seen in the photos: the lift's portals, the
 * supports in the helix, on the east side and round the south turns, the
 * square tower, the roof's outline. Their feet are moved by up to 1.6 m where
 * a train would touch them. Estimated: the lean of the track in the bends, the
 * raked legs' feet, the station's platform (behind a fence) and its track
 * (hidden by the roof: drawn straight and level), the roof's height (photo 009).
 *
 * No sign: the ride's name is only on vinyl banners tied to the fence, which
 * come and go. No night photo was found and no lighting shows by day: unlit.
 *
 * Photos (Wikimedia Commons), all evidence
 * - "The Phoenix Roller Coaster 003" *, "006" *, "007" *, "009" *, "010" *,
 *   "011" * and the plain title, "001", "002", "004", "005", "008", Kidfly182,
 *   CC BY-SA 4.0
 * - "PHOENIX Roller Coaster 2021.jpg" * (from the Wonder Wheel), Wil540 art,
 *   CC BY-SA 4.0
 * - "Phoenix Rollercoaster.jpg" (2024), Kidfly182, CC BY 4.0
 * - "Phoenix (Deno's Wonder Wheel Amusement Park) 1.jpg" (2024), Eden, Janine
 *   and Jim, CC BY 2.0
 *
 * The close-up model moves (STYLE.md, "Animation"): the ride's one train, ten
 * cars of two (rcdb.com/18886), hangs under the measured track and runs it in a
 * loop, empty. The energy check gives its speed; station, lift and brakes are
 * paced by estimate. Frame 0 stands in the station. No open photo shows this
 * train: its form is the maker's usual one, after "Orkanen at Fårup
 * Sommerland.jpg" and "Dragonflier (Dollywood) 1.jpg" (Commons); its colours
 * (red seats, black frames) are a guess.
 *
 * Left out: fences, banners, the net between the stairs, the white
 * booth inside the north-east turn (no photo shows it).
 */
import { train, type CarParts } from './coaster-train'
import { add, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { broadRails, check, clearance, fineRails, hang, off, railsOf, raise, save, type Hang, type Section } from './nyc-soarin-eagle'
import { Part, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** The street over the lowest map ground under the ride (tools/terrain.ts check). */
const LOW = 0.4
/** The spine's centre about every 3 m in ride order: x, y and height over the street, from the fit described above. */
const KEYS: number[][] = [
  [-5.8, 18.5, 4.89], [-5.46, 21.49, 4.92], [-5.13, 24.47, 4.91], [-4.81, 27.45, 4.9], [-4.43, 30.42, 4.9], [-4.02, 33.44, 4.89], [-4.3, 36.42, 4.89],
  [-6.17, 38.55, 4.92], [-9.12, 39.1, 4.96], [-11.82, 37.89, 4.8], [-13.33, 35.45, 4.33], [-13.6, 32.52, 3.91], [-13.5, 29.55, 4.13], [-13.41, 26.74, 5.1],
  [-13.34, 24.08, 6.53], [-13.35, 21.51, 8.12], [-13.42, 18.97, 9.72], [-13.52, 16.43, 11.31], [-13.52, 13.87, 12.88], [-13.35, 11.3, 14.42], [-13.22, 8.72, 15.97],
  [-13.34, 6.14, 17.52], [-13.49, 3.46, 18.89], [-13.34, 0.6, 19.7], [-13.08, -2.32, 19.56], [-13.17, -5.11, 18.52], [-13.34, -7.69, 16.93], [-13.08, -10.1, 15.16],
  [-12.3, -12.47, 13.49], [-11.06, -14.84, 12.15], [-9.19, -17.01, 11.29], [-6.68, -18.61, 10.94], [-3.77, -19.16, 11.09], [-0.88, -18.56, 11.67], [1.39, -16.83, 12.36],
  [2.55, -14.19, 12.72], [2.31, -11.3, 12.82], [0.92, -8.69, 12.89], [-0.82, -6.32, 12.55], [-2.46, -4.08, 11.55], [-4.13, -2.01, 10.13], [-5.82, 0, 8.62],
  [-7.38, 2.14, 7.16], [-8.71, 4.52, 5.96], [-9.74, 7.26, 5.33], [-10.21, 10.21, 5.45], [-9.61, 12.95, 6.25], [-7.99, 15.19, 7.44], [-5.75, 16.76, 8.77],
  [-3.15, 17.41, 9.98], [-0.33, 17.06, 10.8], [2.5, 16.02, 11.03], [5.01, 14.43, 10.67], [6.94, 12.37, 9.84], [8.16, 9.83, 8.9], [8.41, 6.96, 8.11],
  [7.58, 4.15, 7.34], [5.95, 1.83, 6.55], [3.7, 0.15, 5.89], [1.09, -1.19, 5.54], [-1.68, -2.35, 5.35], [-4.51, -3.3, 5.26], [-7.38, -4.08, 5.5],
  [-10.11, -5.08, 6.27], [-12.45, -6.53, 7.47], [-13.85, -8.77, 8.75], [-14.14, -11.61, 9.64], [-13.64, -14.56, 9.78], [-12.66, -17.32, 9.13], [-11.51, -19.77, 7.81],
  [-10.35, -21.93, 6.07], [-9.1, -23.98, 4.27], [-7.63, -26.2, 2.91], [-6.14, -28.73, 2.43], [-5.27, -31.5, 2.91], [-5.26, -34.29, 4.07], [-6, -36.84, 5.6],
  [-7.7, -38.47, 7.29], [-10.19, -38.46, 8.86], [-12.5, -36.93, 9.96], [-13.94, -34.39, 10.24], [-13.98, -31.49, 9.79], [-12.68, -28.86, 9.07], [-10.59, -26.76, 8.59],
  [-8.02, -25.27, 8.62], [-5.24, -24.24, 9.09], [-2.44, -23.26, 9.6], [0.38, -22.27, 9.76], [3.17, -21.25, 9.48], [5.67, -19.68, 9.1], [7.65, -17.48, 9.13],
  [8.81, -14.81, 9.5], [9.34, -11.88, 9.6], [9.79, -9.01, 9.09], [10.06, -6.17, 8.21], [10.1, -3.3, 7.2], [10.2, -0.51, 6.08], [10.36, 2.26, 5.03],
  [10.54, 5.17, 4.43], [10.93, 8.13, 4.44], [11.53, 11.05, 4.91], [12.15, 13.93, 5.6], [12.66, 16.81, 6.26], [13.04, 19.73, 6.5], [13.32, 22.66, 6.11],
  [13.27, 25.59, 5.4], [12.34, 28.38, 4.93], [10.18, 30.39, 4.86], [7.27, 30.79, 4.93], [4.61, 29.45, 4.82], [2.98, 26.97, 4.58], [2.55, 24.03, 4.5],
  [2.9, 21.05, 4.77], [3.69, 18.21, 5.28], [4.68, 15.41, 5.72], [5.37, 12.5, 5.86], [5.3, 9.52, 5.8], [4.22, 6.71, 5.8], [2.04, 4.66, 5.84],
  [-0.8, 4.27, 5.69], [-3.35, 5.71, 5.34], [-5.09, 8.18, 4.99], [-5.98, 11.03, 4.77], [-6.16, 14.01, 4.76], [-5.95, 17.01, 4.85],]
const SEC: Section = { r: 0.24, gauge: 1, drop: 0.62, half: 0.8, deep: 2.2 }
/** From the brakes through the station and up the lift to its crest, the train is held or pushed. */
const BRAKE = 357, CREST = 84, LOST = 0.02

interface Parts { red: Part; yellow: Part; wood: Part; roof: Part; pale: Part; dark: Part }
const rod = (p: Part, a: V3, b: V3, r: number, n: number, cap: boolean | 'both' = false) => tube(p, [a, b], [r, r], n, cap)
const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => slab(p, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, (z1 - z0) / 2], skip)

/** The lift's portals: y, west column, east column. */
const PORTALS: [number, number, number][] = [[33.1, -16.4, -10.7], [28.8, -16.4, -10.7], [19.7, -16.5, -10.7], [10.8, -16.4, -8.6], [1.6, -16.5, -10.5], [-7.4, -16.8, -10.5]]
/** A support: where on the track it holds (x, y, about how high), its upright, and whether a raked second leg stands behind it. */
const PROPS: { t: V3; a: P2; leg?: boolean }[] = [
  { t: [-8.4, 39.1, 5], a: [-8.7, 36.9] },
  // Inside the helix.
  { t: [-2.9, 17.4, 9.4], a: [-3.1, 12.9], leg: true }, { t: [-7.2, 15.6, 7.4], a: [-4.4, 14.4] }, { t: [2, 16.2, 10.6], a: [-0.3, 11.9], leg: true }, { t: [5.7, 13.3, 10], a: [0.4, 10.3], leg: true },
  { t: [0, 4.6, 5.8], a: [0, 7.9] }, { t: [-4.8, 7.6, 5], a: [-1.6, 8.7] }, { t: [-9.6, 6, 5.6], a: [-7, 6.2], leg: true }, { t: [-9.4, -4.8, 6], a: [-8.8, -6.6], leg: true },
  // The east side and its turn.
  { t: [12.7, 16.4, 6.2], a: [8.4, 17.9], leg: true }, { t: [13.2, 25.3, 5.4], a: [9.9, 25.2], leg: true }, { t: [8.4, 30.8, 5], a: [7.8, 27.4], leg: true }, { t: [3, 27.3, 4.6], a: [6, 26.2], leg: true },
  // The south-east bend, the way under the lift and the south turn.
  { t: [7.6, -17.4, 9], a: [5, -17.2], leg: true }, { t: [3.4, -21.1, 9.5], a: [2.5, -19.5], leg: true }, { t: [-3.5, -23.7, 9.4], a: [-2.7, -28.2], leg: true },
  { t: [-12.1, -18.6, 8.4], a: [-9.9, -19.7], leg: true }, { t: [-10.1, -22.6, 5.4], a: [-7.3, -20.4], leg: true }, { t: [-9.7, -26, 8.4], a: [-7.3, -30], leg: true },
]
/** Portals astride one track: two columns and the place held between them. */
const ASTRIDE: { t: V3; a: P2; b: P2 }[] = [
  { t: [10.2, -1.3, 6.4], a: [7.4, -1.3], b: [12.9, -1.3] }, { t: [10, -7, 8.3], a: [7, -7.1], b: [12.7, -6.8] }, { t: [3.2, 19.7, 5], a: [0.8, 18.2], b: [6, 20.6] },
  { t: [-6.9, 1.2, 7.8], a: [-9, -0.7], b: [-5, 2.2] }, { t: [3.9, 0.2, 5.8], a: [2.9, 2.1], b: [4.9, -1.7] }, { t: [8.4, 7.2, 8], a: [2, 9.6], b: [14, 4.5] }, { t: [-3, -2.8, 5.3], a: [-3.7, 1.2], b: [-2.4, -4.9] },
]
/** Frames whose beam slopes between a high and a low place on the south turn. */
const SLOPED: { t: V3; a: P2 }[][] = [[{ t: [-13.3, -29.6, 9.3], a: [-11.8, -30.3] }, { t: [-5.2, -32.4, 3.6], a: [-6.8, -31.9] }], [{ t: [-14, -34, 10], a: [-12.4, -34.4] }, { t: [-8.4, -38.4, 8], a: [-8.2, -36.6] }]]

function structure(P: Parts, F: Hang[], fine: boolean) {
  const p = P.yellow, n = fine ? 8 : 4, R = 0.28, free = clearance(F, SEC), bad: string[] = [], held: number[] = []
  const pad = (x: number, y: number) => { if (fine) box(P.pale, x - 0.6, x + 0.6, y - 0.6, y + 0.6, 0, 0.35, 'd') }
  const near = (t: V3) => F.reduce((m, f) => (Math.hypot(...sub(f.p, t)) < Math.hypot(...sub(m.p, t)) ? f : m))
  /** The nearest plan point to (x, y) where an upright of height z misses the trains. */
  const spot = (x: number, y: number, z: number, own?: Hang): P2 | undefined => { for (const d of [0, 0.25, 0.5, 0.75, 1, 1.3, 1.6]) for (let k = 0; k < (d ? 12 : 1); k++) { const u = x + d * Math.cos(k * 0.5236), v = y + d * Math.sin(k * 0.5236); if (free([u, v, 0], [u, v, z], R, own)) return [u, v] } return undefined }
  const post = (q: P2, z: number) => { rod(p, [...q, 0], [...q, z + R], R, n, true); pad(...q) }
  /** The red shoe between the spine and the arm: straight up, or along the lean where the track is well over. */
  const shoe = (f: Hang): V3 => { const up = f.up[2] > 0.75 ? [0, 0, 1] as V3 : f.up, q = add(f.p, mul(up, 0.75)); rod(P.red, f.p, q, 0.2, fine ? 6 : 4); held.push(f.s); return q }
  /** An upright and its arm to the track; the arm may dip or climb to the shoe. */
  const prop = (t: V3, a: P2, leg?: boolean): V3 | undefined => {
    const f = near(t), q = add(f.p, mul(f.up[2] > 0.75 ? [0, 0, 1] as V3 : f.up, 0.75)), s = spot(a[0], a[1], q[2], f)
    if (!s || !free(q, [...s, q[2]], R * 0.9, f)) { bad.push(`${t}`); return undefined }
    shoe(f); post(s, q[2]); rod(p, [...s, q[2]], add(q, mul(unit(sub(q, [...s, q[2]])), 0.2)), R * 0.92, n, 'both')
    if (leg) {
      // The beam runs on past the upright and bends down into a raked leg.
      const d = unit([s[0] - q[0], s[1] - q[1], 0])
      for (const turn of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2]) {
        const e: V3 = [d[0] * Math.cos(turn) - d[1] * Math.sin(turn), d[0] * Math.sin(turn) + d[1] * Math.cos(turn), 0], h = add([...s, q[2]], mul(e, 1.1)), g = add([h[0], h[1], 0], mul(e, q[2] * 0.2))
        if (free(h, g, R, f) && free([...s, q[2]], h, R, f)) { rod(p, [...s, q[2]], h, R * 0.92, n); rod(p, g, add(h, [0, 0, R * 0.6]), R, n, true); pad(g[0], g[1]); break }
      }
    }
    return [...s, q[2]]
  }
  for (const s of PROPS) prop(s.t, s.a, s.leg)
  for (const s of ASTRIDE) {
    const f = near(s.t), z = f.p[2] + 0.75, a = spot(...s.a, z, f), b = spot(...s.b, z, f)
    if (!a || !b || !free([...a, z], [...b, z], R * 0.9, f)) { bad.push(`astride ${s.t}`); continue }
    post(a, z); post(b, z); rod(p, [...a, z], [...b, z], R * 0.92, n, 'both')
    held.push(f.s); rod(P.red, f.p, [f.p[0], f.p[1], z], 0.2, fine ? 6 : 4)
  }
  for (const [u, v] of SLOPED) { const a = prop(u.t, u.a), b = prop(v.t, v.a); if (a && b && free(a, b, 0.2)) rod(p, a, b, R * 0.92, n) }
  // The square tower inside the first turn: four stout columns, level beams at
  // two heights, crossed braces, and arms out to the track all round it.
  {
    const c: P2[] = [[-7.4, -9.3], [-1.6, -9], [-1.4, -16.9], [-7.2, -16.7]], H = 11.7, at = c.map((q) => { const s = spot(...q, H); if (!s) throw new Error(`no clear place for the tower's column at ${q}`); return s })
    at.forEach((q) => post(q, H))
    at.forEach((a, k) => {
      const b = at[(k + 1) % 4]
      for (const z of [6.2, H - 0.2]) if (free([...a, z], [...b, z], 0.2)) rod(p, [...a, z], [...b, z], 0.2, 4)
      for (const [u, v, z0, z1] of [[a, b, 0.6, 6], [b, a, 6.4, H - 0.4]] as [P2, P2, number, number][]) if (free([...u, z0], [...v, z1], 0.13)) rod(p, [...u, z0], [...v, z1], 0.13, fine ? 5 : 4)
    })
    for (const [k, t] of [[1, [1.2, -9.1, 13]], [1, [-2.6, -4, 11.4]], [2, [2.4, -14.8, 13]], [2, [-1, -18.6, 11.4]], [3, [-9.6, -16.5, 11.4]], [3, [-6.4, -18.6, 10.9]]] as [number, V3][]) {
      const f = near(t), q = add(f.p, mul(f.up[2] > 0.75 ? [0, 0, 1] as V3 : f.up, 0.75)), h: V3 = [...at[k], H]
      if (free(h, q, 0.24, f)) { shoe(f); rod(p, h, add(q, mul(unit(sub(q, h)), 0.2)), 0.25, n, true) } else bad.push(`tower ${t}`)
    }
  }
  lift(P, F, fine, held)
  // Track nobody holds yet.
  let bare = 0
  F.forEach((f) => {
    if (held.some((s) => Math.min(Math.abs(s - f.s), F.length * 0.5 - Math.abs(s - f.s)) < 5.5) || f.up[2] < 0.6 || inside(f)) { bare = 0; return }
    if ((bare += 0.5) < 1) return
    const l = unit([f.left[0], f.left[1], 0]), z = f.p[2] + 0.75
    for (const d of [1.9, -1.9, 2.5, -2.5, 3.2, -3.2, 4, -4]) { const g = add(f.p, mul(l, d)), G: P2 = [g[0], g[1]]; if (!free([...G, 0], [...G, z], R, f) || !free([...G, z], [f.p[0], f.p[1], z], R, f)) continue; post(G, z); rod(p, [...G, z], [f.p[0], f.p[1], z], R * 0.92, n, 'both'); rod(P.red, f.p, [f.p[0], f.p[1], z], 0.2, fine ? 6 : 4); held.push(f.s); bare = 0; return }
  })
  if (bad.length) console.log('in the way:', bad.join(' | '))
  const S = [...held].sort((a, b) => a - b); console.log(`${held.length} places held, widest gap ${Math.max(...S.map((s, i) => (i ? s - S[i - 1] : 0))).toFixed(1)} m`)
}

/** The booster lift: its box girder, portals, and a stair with a railing on each side, up over the crest and down to a landing. */
function lift(P: Parts, F: Hang[], fine: boolean, held: number[]) {
  const p = P.yellow, n = fine ? 8 : 4, L = F.filter((f) => f.p[0] < -12.6 && f.p[1] < 31.5 && f.p[1] > -7.6 && f.s < 100), at = (y: number) => L.reduce((m, f) => (Math.abs(f.p[1] - y) < Math.abs(m.p[1] - y) ? f : m))
  const flat = L.filter((f) => f.p[1] > 0.5 && f.p[1] < 28), g = [flat[0], ...flat.filter((_, i) => i % 12 === 6), flat[flat.length - 1]]
  for (let i = 0; i + 1 < g.length; i++) { const a = g[i], b = g[i + 1]; for (const [l0, u0, l1, u1, o] of [[-0.26, 0.32, 0.26, 0.32, a.up], [0.26, 0.32, 0.26, -0.24, a.left], [-0.26, 0.32, -0.26, -0.24, mul(a.left, -1)], [-0.26, -0.24, 0.26, -0.24, mul(a.up, -1)]] as [number, number, number, number, V3][]) poly(P.red, [off(a, l0, u0), off(b, l0, u0), off(b, l1, u1), off(a, l1, u1)], o) }
  for (const [y, w, e] of PORTALS) {
    const f = y > 31.5 ? F.filter((q) => q.p[0] < -12.6 && q.s < 60).reduce((m, q) => (Math.abs(q.p[1] - y) < Math.abs(m.p[1] - y) ? q : m)) : at(y), z = f.p[2] + 0.85
    for (const x of [w, e]) { rod(p, [x, y, 0], [x, y, z + 0.25], 0.28, n, true); if (fine) box(P.pale, x - 0.6, x + 0.6, y - 0.6, y + 0.6, 0, 0.35, 'd') }
    rod(p, [w, y, z], [e, y, z], 0.25, n, 'both'); rod(P.red, f.p, [f.p[0], f.p[1], z], 0.2, fine ? 6 : 4); held.push(f.s)
    if (y < 25) rod(p, [w, y, z - 3.9], [e, y, z - 3.9], 0.2, n)
  }
  // The stairs hang 2.6 m under the spine, at the train's feet.
  const run = L.filter((f) => f.p[2] > 3.3), keep = run.filter((_, i) => i % (fine ? 5 : 14) === 0)
  if (keep[keep.length - 1] !== run[run.length - 1]) keep.push(run[run.length - 1])
  for (const s of [1, -1]) {
    const q = (f: Hang, o: number, z: number): V3 => [-13.4 + s * o, f.p[1], Math.max(0.05, f.p[2] - 2.6 - Math.max(0, (-4.8 - f.p[1]) / 2.6)) + z]
    for (let i = 0; i + 1 < keep.length; i++) {
      const a = keep[i], b = keep[i + 1]
      poly(P.dark, [q(a, 1.35, 0), q(b, 1.35, 0), q(b, 2.15, 0), q(a, 2.15, 0)], [0, 0, 1]); poly(P.dark, [q(a, 1.35, -0.12), q(b, 1.35, -0.12), q(b, 2.15, -0.12), q(a, 2.15, -0.12)], [0, 0, -1])
      for (const o of [1.35, 2.15]) for (const m of [1, -1]) poly(p, [q(a, o, -0.2), q(b, o, -0.2), q(b, o, 0.08), q(a, o, 0.08)], [m, 0, 0])
      if (!fine) continue
      for (const h of [0.6, 1.1]) rod(p, q(a, 2.15, h), q(b, 2.15, h), 0.05, 3)
      rod(p, q(a, 2.15, 0), q(a, 2.15, 1.1), 0.05, 3)
    }
  }
  const e = run[run.length - 1], z = e.p[2] - 2.6 - (-4.8 - e.p[1]) / 2.6
  box(P.yellow, -15.55, -11.25, e.p[1] - 1.1, e.p[1], z - 0.25, z)
  // Its railing leaves the middle open, where the train's feet pass over.
  if (fine) for (const h of [0.6, 1.1]) for (const [a, b] of [[-15.55, -14.5], [-12.3, -11.25]]) rod(p, [a, e.p[1] - 1.1, z + h], [b, e.p[1] - 1.1, z + h], 0.05, 3)
  if (fine) for (const x of [-15.55, -14.5, -12.3, -11.25]) rod(p, [x, e.p[1] - 1.1, z], [x, e.p[1] - 1.1, z + 1.1], 0.05, 3)
}

// The timber station: roof corners south to north on each side, from the aerials.
const WEST: P2[] = [[-9.9, 20.2], [-7.9, 36.3]], EAST: P2[] = [[-1.4, 20.6], [0.3, 35.3]], RIDGE: P2[] = [[-5.7, 19.6], [-4.2, 35.8]], EAVE = 6, TOP = 7.4, FLOOR = 1.6
const inside = (f: Hang) => f.p[1] > 19 && f.p[1] < 36.5 && f.p[0] > -9 && f.p[0] < 0
function station(P: Parts, F: Hang[], fine: boolean) {
  const v3 = (q: P2, z: number): V3 => [q[0], q[1], z], mix = (a: P2, b: P2, k: number): P2 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
  for (const [E, o] of [[WEST, -1], [EAST, 1]] as [P2[], number][]) {
    const q = [v3(E[0], EAVE), v3(E[1], EAVE), v3(RIDGE[1], TOP), v3(RIDGE[0], TOP)], down = (v: V3): V3 => [v[0], v[1], v[2] - 0.2]
    poly(P.roof, q, [o, 0, 3]); poly(P.wood, q.map(down), [-o, 0, -3]); poly(P.wood, [q[0], q[1], down(q[1]), down(q[0])], [o, 0, 0]); poly(P.wood, [q[1], q[2], down(q[2]), down(q[1])], [0, 1, 0]); poly(P.wood, [q[0], q[3], down(q[3]), down(q[0])], [0, -1, 0])
    const m = fine ? 5 : 3
    for (let k = 0; k < m; k++) {
      const u = 0.04 + (0.92 * k) / (m - 1), a = mix(mix(E[0], E[1], u), mix(RIDGE[0], RIDGE[1], u), 0.12), c = mix(RIDGE[0], RIDGE[1], u), w = fine ? 0.14 : 0.2
      box(P.wood, a[0] - w, a[0] + w, a[1] - w, a[1] + w, 0, EAVE - 0.05, 'Dd')
      if (fine) { rod(P.wood, v3(a, 5.75), v3(c, 5.75), 0.1, 4); rod(P.wood, v3(a, 4.6), v3(mix(a, c, 0.35), 5.75), 0.08, 4); if (k === 0 || k === m - 1) { rod(P.wood, v3(mix(a, c, 0.5), 5.75), v3(mix(a, c, 0.5), 6.55), 0.08, 4); rod(P.wood, v3(c, 5.75), v3(mix(a, c, 0.5), 6.55), 0.08, 4) } }
    }
    // The boarded platform on this side of the train, with its railing.
    const g = (y: number): P2 => { const f = F.filter(inside).reduce((m, f) => (Math.abs(f.p[1] - y) < Math.abs(m.p[1] - y) ? f : m)); return [f.p[0] + o * 0.95, y] }
    const R: P2[] = [mix(E[0], RIDGE[0], 0.08), g(20.4), g(35.2), mix(E[1], RIDGE[1], 0.08)]
    walls(P.wood, R, 0, FLOOR); poly(P.wood, R.map((q) => v3(q, FLOOR)), [0, 0, 1])
    if (fine) { for (const h of [0.4, 0.75, 1.1]) rod(P.wood, v3(R[0], FLOOR + h), v3(R[3], FLOOR + h), 0.06, 4); for (let k = 0; k <= 8; k++) { const q = mix(R[0], R[3], k / 8); rod(P.wood, v3(q, FLOOR), v3(q, FLOOR + 1.1), 0.07, 4) } }
  }
  // The track hangs from cross beams under the roof.
  for (const y of fine ? [21.5, 25, 28.5, 32, 35] : [21.5, 28.5, 35]) { const f = F.filter(inside).reduce((m, f) => (Math.abs(f.p[1] - y) < Math.abs(m.p[1] - y) ? f : m)), k = (y - 20) / 16, a = mix(WEST[0], WEST[1], k), b = mix(EAST[0], EAST[1], k); rod(P.yellow, [a[0] + 0.6, y, 5.6], [b[0] - 0.6, y, 5.6], 0.2, fine ? 6 : 4); rod(P.red, f.p, [f.p[0], y, 5.6], 0.15, 4) }
}

/** One car, hanging: wheels round both rails, an arm down to two seats side by side. x forward, y left, z up to the rails. */
function car(): CarParts {
  const red = new Part(), black = new Part()
  for (const s of [1, -1]) {
    slab(black, [0, s * 0.56, 0], [0.24, 0, 0], [0, 0.07, 0], [0, 0, 0.19])
    slab(red, [-0.24, s * 0.35, -0.98], [0.07, 0, 0], [0, 0.23, 0], [0.09, 0, 0.42])
    slab(red, [0.03, s * 0.35, -1.45], [0.27, 0, 0.04], [0, 0.23, 0], [0, 0, 0.09])
    // The restraint, from over the shoulders to the lap.
    for (const e of [0.14, -0.14]) tube(black, [[-0.16, s * 0.35 + e, -0.6], [0.1, s * 0.35 + e, -0.66], [0.2, s * 0.35 + e, -1.24]], [0.045, 0.045, 0.045], 3)
    slab(black, [0.2, s * 0.35, -1.2], [0.05, 0, 0], [0, 0.19, 0], [0, 0, 0.05])
  }
  slab(black, [0, 0, -0.26], [0.3, 0, 0], [0, 0.6, 0], [0, 0, 0.07])
  slab(black, [-0.22, 0, -0.62], [0.08, 0, 0.02], [0, 0.09, 0], [-0.06, 0, 0.32], 'dD')
  slab(black, [-0.3, 0, -0.92], [0.05, 0, 0], [0, 0.5, 0], [0, 0, 0.07])
  slab(black, [-0.75, 0, -0.26], [0.45, 0, 0], [0, 0.06, 0], [0, 0, 0.04], 'aA')
  return [{ part: red, material: COLOURS.red }, { part: black, material: finish('phoenix-black', 0x33363b) }]
}

const COLOURS = { red: finish('phoenix-red', 0xcf3b34), yellow: finish('phoenix-yellow', 0xefc83a), wood: finish('phoenix-timber', 0xa98058), roof: finish('phoenix-roof', 0xd9a877), pale: PALETTE.trim, dark: finish('phoenix-treads', 0x8b9097) }
async function build(file: string, fine: boolean, tris: number, bytes: number, F: Hang[]) {
  const P = Object.fromEntries(Object.keys(COLOURS).map((k) => [k, new Part()])) as unknown as Parts
  if (fine) fineRails(P.red, F, SEC, 1.4, 8)
  else broadRails(P.red, F, SEC, 14)
  structure(P, F, fine); station(P, F, fine)
  const parts = (Object.keys(COLOURS) as (keyof Parts)[]).filter((k) => P[k].triangles).map((k) => ({ part: P[k], material: COLOURS[k] }))
  raise(parts.map((q) => q.part), LOW)
  const one = car(), run = fine ? train(railsOf(F, SEC.drop), Array.from({ length: 10 }, () => one), { start: 9, lift: 36, crest: 70, brake: BRAKE, creep: 2.5, chain: 2, losses: [LOST, 0], dwell: 10 }, { pitch: 1.5, base: 0.8, off: 0.05, twist: 1.5, raise: LOW }) : undefined
  await save('The Phoenix', file, parts, tris, bytes, { height: 20.7 + LOW, trackLength: 372 }, run)
}
const F = hang(KEYS, { slow: [[BRAKE, CREST]], ease: 0.8, most: 62, lost: LOST })
if (process.env.DUMP) await Bun.write(process.env.DUMP, JSON.stringify(F))
check(F, SEC, LOST, BRAKE)
await build('nyc-phoenix-coaster.glb', false, 5000, 250_000, F)
await build('nyc-phoenix-coaster.detail.glb', true, 40_000, 1_500_000, F)
