/**
 * DR Koncerthuset, Copenhagen (Jean Nouvel, 2009): a box of cobalt-blue
 * fabric screens on a steel frame, with the concert hall's scaly brown shell
 * showing through its top storey.
 *
 * Plan: OSM way/27220160, a rectangle of 54.9 x 92.5 m (12 by 20 bays, counted
 * in the photographs). Heights and openings: cameras of five openly licensed
 * photographs solved together against that plan (Fred Romero CC BY 2.0, two;
 * Rob Deutscher CC BY 2.0; Giorgio Galeotti CC BY 4.0; Fab5Freddy CC BY-SA
 * 3.0). They put the top at 42.0 m above the pavement and the screens' joints
 * at 13.4 and 27.2 m, all to about 0.3 m. The hall's shell and the roof decks
 * behind the screen come from the same cameras and from Fab5Freddy's views of
 * the bare frame in June 2008; no photo looks down on the roof, so the shell's
 * crown and the decks are estimates.
 * DR Byen's glass wing stands against the north side and its skyway passes
 * the north-east corner. Both belong to that building and are left out; the
 * stretch of the north side behind the wing is plain.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, face, rectRing, ship, up } from './copenhagen-rosenborg'

const HX = 27.45, HY = 46.25, BX = 54.9 / 12, BY = 92.5 / 20
/** Pavement above the model's lowest edge, which is the canal wall's foot. */
const P = 1.8
const H = P + 42, J0 = P + 4.1, J1 = P + 13.4, J2 = P + 27.2

/** An opening in the screen, in bays: glass from z0 to z1, the raised blind up to `top`. */
type Open = { a: number; b: number; z0: number; z1: number; top: number; back: 'glass' | 'wall'; gate?: boolean }
const o = (a: number, b: number, z0: number, z1: number, top: number, back: Open['back'], gate = false): Open => ({ a, b, z0: z0 + P, z1: z1 + P, top: top + P, back, gate })
// South from the west, east from the south, north from the east, west from the north.
const SOUTH = [o(7, 12, 0, 3.4, 4.1, 'glass'), o(8, 12, 5.8, 9.1, 9.8, 'glass')]
const EAST = [
  o(0, 4, 0, 3.2, 4.1, 'glass'), o(0, 4, 5.8, 9.1, 9.8, 'glass'), o(6, 10, 0, 3.2, 4.1, 'glass'), o(12, 16, 0, 3.2, 4.1, 'glass'), o(18, 20, 0, 3.2, 4.1, 'glass'),
  o(12, 20, 8.7, 12.5, 13.4, 'glass'), o(12, 20, 13.4, 16.9, 17.6, 'wall'), o(10, 20, 17.7, 21.2, 22, 'wall'),
]
const NORTH = [o(8, 11.5, 13.7, 17.3, 18, 'wall'), o(8, 11, 9, 12.5, 13.4, 'wall'), o(8, 10, 18.2, 21.4, 22, 'wall')]
const WEST = [
  o(0.45, 5, 13.7, 17.2, 18, 'wall'), o(0.45, 5, 9, 12.6, 13.4, 'wall'), o(0.45, 3, 4.5, 7.8, 8.6, 'wall'),
  o(1, 2, 0, 2.2, 2.5, 'wall', true), o(4, 5, 0, 2.2, 2.5, 'wall', true), o(8, 9, 0, 2.2, 2.5, 'wall', true), o(14, 15, 0, 2.2, 2.5, 'wall', true),
]

/** The hall's shell: plan outline and the height of each overlapping scale. */
const SHELL: [number, number, number][] = [
  [-6, -39.5, 35.3], [2, -40, 35.8], [9, -39.5, 36.6], [15.5, -37, 37.3], [19.5, -31, 38], [21.5, -23, 39.6], [22, -14, 40.4], [22, -5, 40.7], [21.5, 3, 40.2], [20, 10, 38.6],
  [16, 17, 36], [10, 22, 34], [2, 25, 32.8], [-6, 25, 33.2], [-13, 21.5, 35.2], [-18, 15, 37.4], [-20, 7, 38.6], [-20.5, -2, 39.7], [-20.5, -11, 39.3], [-20.5, -20, 38.7], [-19.5, -28, 37.3], [-16.5, -34.5, 36], [-12, -38, 35.6],
]

function build(detail: boolean) {
  const screen = new Part(), sheer = new Part(), dark = new Part(), pale = new Part(), hall = new Part(), win = new Part()
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) => {
    const r = rectRing(Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1))
    p.loft([up(r, z0), up(r, z1)]); p.cap(up(r, z1), true); if (under) p.cap(up(r, z0), false)
  }
  const flat = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number) => face(p, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [0, 0, 1])

  const [S, E, N, W] = rectRing(-HX, -HY, HX, HY).map((a, i, r) => new Wall(a, r[(i + 1) % 4]))
  const sides: [Wall, number, Open[]][] = [[S, BX, SOUTH], [E, BY, EAST], [N, BX, NORTH], [W, BY, WEST]]
  const jw = detail ? 0.07 : 0.12, jd = 0.065
  /** The rear of something standing in the see-through storey, which shows from across the roof. */
  const rear = (w: Wall, u0: number, u1: number, z0: number, z1: number, d: number) => face(dark, [w.at(u0, z0, d), w.at(u1, z0, d), w.at(u1, z1, d), w.at(u0, z1, d)], [-w.n[0], -w.n[1], 0])
  /** The rear of a pier, seen through the open corner. */
  const back = (w: Wall, u0: number, u1: number, z0: number, z1: number, d: number) => face(pale, [w.at(u0, z0, d), w.at(u1, z0, d), w.at(u1, z1, d), w.at(u0, z1, d)], [-w.n[0], -w.n[1], 0])
  /** A member of the frame, closed on all four long sides. */
  const post = (w: Wall, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) => { w.box(dark, u0, u1, z0, z1, d0, d1); rear(w, u0, u1, z0, z1, d0) }

  for (const [w, bay, opens] of sides) {
    const n = Math.round(w.L / bay)
    // The screen up to the see-through storey, cut round its openings.
    const zs = [...new Set([P, J2, ...opens.flatMap((q) => [q.z0, q.top])])].sort((a, b) => a - b)
    for (let i = 0; i < zs.length - 1; i++) {
      const m = (zs[i] + zs[i + 1]) / 2, cut = opens.filter((q) => q.z0 < m && q.top > m).sort((a, b) => a.a - b.a)
      let u = 0
      for (const q of [...cut.map((q) => [q.a, q.b]), [n, n]]) { if (q[0] * bay > u + 0.01) w.rect(screen, u, q[0] * bay, zs[i], zs[i + 1]); u = q[1] * bay }
    }
    w.rect(sheer, 0, w.L, J2, H)
    // Joints between the screens.
    for (const z of [J1, J2]) {
      const cut = opens.filter((q) => q.z0 < z - 0.2 && q.top > z + 0.2)
      if (!cut.length) w.rect(dark, 0, w.L, z - jw, z + jw, jd)
    }
    rear(w, 0, w.L, J2, J2 + jw, jd)
    if (detail) { let u = 0; for (const q of [...opens.filter((q) => q.z0 === P && !q.gate).sort((a, b) => a.a - b.a).map((q) => [q.a, q.b]), [n, n]]) { if (q[0] * bay > u + 0.1) { const z = w === W ? P + 2.5 : J0; w.rect(dark, u, q[0] * bay, z - jw, z + jw, jd) } u = q[1] * bay } }
    for (let i = 1; i < n; i++) {
      if (!detail && i % 2) continue
      const u = i * bay
      let z = P
      for (const q of [...opens.filter((q) => q.a < i && q.b > i).sort((a, b) => a.z0 - b.z0).map((q) => [q.z0, q.top]), [H, H]]) { if (q[0] > z + 0.1) w.rect(dark, u - jw, u + jw, z, q[0], jd); z = q[1] }
      rear(w, u - jw, u + jw, J2, H, jd)
    }
    w.rect(dark, 0, w.L, H - 0.35, H, 0.07); rear(w, 0, w.L, H - 0.35, H, 0.07)

    // Openings: posts and glass or the offices' concrete wall, set back behind the screen, and the raised blinds.
    for (const q of opens) {
      const u0 = q.a * bay, u1 = q.b * bay, D = q.gate ? 1 : 2, wrap0 = u0 < 0.1, wrap1 = u1 > w.L - 0.1 && w !== E // the north side is closed at that corner
      const a = wrap0 ? D : u0, b = wrap1 ? w.L - D : u1
      w.rect(q.back === 'glass' ? win : pale, a, b, q.z0, q.top, -D)
      for (const [z, d] of [[q.z0, 1], [q.z1, -1]]) face(pale, [w.at(u0, z, 0), w.at(u1, z, 0), w.at(b, z, -D), w.at(a, z, -D)], [0, 0, d])
      if (!wrap0) face(dark, [w.at(u0, q.z0, 0), w.at(u0, q.z1, 0), w.at(u0, q.z1, -D), w.at(u0, q.z0, -D)], [w.t[0], w.t[1], 0])
      if (!wrap1) face(dark, [w.at(u1, q.z0, 0), w.at(u1, q.z1, 0), w.at(u1, q.z1, -D), w.at(u1, q.z0, -D)], [-w.t[0], -w.t[1], 0])
      // the blind, rolled up
      if (detail) { w.rect(screen, u0, u1, q.z1 + 0.35, q.top + 0.08, 0.03); w.solid(dark, [[u0, q.z1 - 0.05], [u1, q.z1 - 0.05], [u1, q.z1 + 0.35], [u0, q.z1 + 0.35]], 0, 0.22) }
      else w.rect(dark, u0, u1, q.z1, q.top + 0.08, 0.06)
      if (q.gate) { w.rect(win, u0 + bay * 0.4, u0 + bay * 0.8, q.z0, q.z1 - 0.1, -D + 0.05); continue }
      const lo = Math.ceil(q.a - 0.01), hi = Math.floor(q.b + 0.01)
      for (let i = lo; i <= hi; i++) {
        if (!detail && (i - lo) % 2) continue
        const r = detail ? 0.17 : 0.25, c = Math.min(Math.max(i * bay, u0 + 0.18), u1 - (u1 > w.L - 0.1 ? r + 0.06 : 0.18))
        if ((i === 0 && wrap0) || (i === n && wrap1)) { if (i === n) { w.box(pale, w.L - 0.5, w.L, q.z0, q.z1, -0.5, -0.02); back(w, w.L - 0.5, w.L, q.z0, q.z1, -0.5) } continue }
        w.box(pale, c - r, c + r, q.z0, q.z1, -0.4, -0.02); back(w, c - r, c + r, q.z0, q.z1, -0.4)
        if (detail && q.back === 'glass' && i > lo && i < hi) w.box(pale, c + bay * 0.42, c + bay * 0.42 + 0.28, q.z0, q.z1, -D, -D + 0.3)
      }
      if (q.back === 'wall') { // the offices' upright windows, irregularly set
        const k = Math.round((q.b - q.a) * (detail ? 2 : 1))
        for (let i = 0; i < k; i++) {
          const c = u0 + ((i + 0.5 + 0.18 * Math.sin(i * 2.3 + q.z0)) * (u1 - u0)) / k, hw = detail ? 0.42 : 0.75
          if (c - hw > a && c + hw < b) w.rect(win, c - hw, c + hw, q.z0 + 0.7, q.z1 - 0.35, -D + 0.05)
        }
      } else if (detail) for (let i = 0; i < Math.round(q.b - q.a); i++) { // the crossed ties of the glass wall
        const c0 = Math.max(u0 + i * bay + 0.2, a), c1 = Math.min(c0 + bay - 0.4, b), t = 0.07
        if (q.z0 === P + 5.8) continue // the first floor has plain glass
        w.poly(pale, [[c0, q.z0], [c0 + t * 2, q.z0], [c1, q.z1], [c1 - t * 2, q.z1]], -D + 0.08)
        w.poly(pale, [[c1 - t * 2, q.z0], [c1, q.z0], [c0 + t * 2, q.z1], [c0, q.z1]], -D + 0.1)
      }
    }

    // The frame seen through the top storey: a ladder of posts 2.3 m deep.
    const IN = -2.3, r = detail ? 0.16 : 0.24, top = H - 0.5
    post(w, 2.3, w.L - 2.3, top - 0.4, top, IN - 0.2, IN + 0.2)
    if (detail) post(w, 2.3, w.L - 2.3, J2 - 0.2, J2 + 0.2, IN - 0.15, IN + 0.15)
    for (let i = 1; i < n; i++) {
      const u = i * bay, pair = i % 2 === 1
      if (detail || pair) post(w, u - r, u + r, J2 - 1, top, -0.45, -0.12)
      if (pair) post(w, u - r, u + r, J2 - 6, top, IN - 0.16, IN + 0.16)
      if (detail) { w.box(dark, u - 0.1, u + 0.1, top - 0.35, top, IN, -0.2); if (pair) for (const z of [J2 + 5, J2 + 10]) w.box(dark, u - 0.1, u + 0.1, z - 0.15, z + 0.15, IN, -0.2) }
    }
  }
  // Corner posts.
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = sx * HX, y = sy * HY, r = detail ? 0.35 : 0.45
    box(dark, x - sx * 0.12, x - sx * (0.12 + r), y - sy * 0.12, y - sy * (0.12 + r), J2 - 1, H - 0.4)
    box(dark, x - sx * 2.1, x - sx * (2.1 + r), y - sy * 2.1, y - sy * (2.1 + r), J2 - 6, H - 0.4)
    if (detail) for (const z of [J2 + 5, J2 + 10]) { box(dark, x - sx * 0.2, x - sx * 2.2, y - sy * 2.15, y - sy * 2.4, z - 0.15, z + 0.15, true); box(dark, x - sx * 2.15, x - sx * 2.4, y - sy * 0.2, y - sy * 2.2, z - 0.15, z + 0.15, true) }
  }

  // Roof decks inside the screen, and the office block's lower one at the north end.
  const D0 = J2 - 0.5, D1 = P + 22, step = 23
  flat(pale, -HX, HX, -HY, step, D0)
  flat(pale, -HX, HX, step, HY, D1)
  face(pale, [[-HX, step, D1], [HX, step, D1], [HX, step, D0], [-HX, step, D0]], [0, 1, 0])
  // The screen's inner face over the decks.
  for (const [w, a, b, z] of [[E, HY + step, 2 * HY, D1], [N, 0, 2 * HX, D1], [W, 0, HY - step, D1], [E, 0, HY + step, D0], [S, 0, 2 * HX, D0], [W, HY - step, 2 * HY, D0]] as [Wall, number, number, number][])
    face(screen, [w.at(a, z), w.at(b, z), w.at(b, J2), w.at(a, J2)], [-w.n[0], -w.n[1], 0])

  // The concert hall: overlapping upright scales round a flat crown.
  const pts = SHELL, m = pts.length, base = D1 - 0.5
  const c: XY = [0.5, -8]
  const push = ([x, y]: XY, d: number): XY => { const l = Math.hypot(x - c[0], y - c[1]); return [x + ((x - c[0]) * d) / l, y + ((y - c[1]) * d) / l] }
  pts.forEach(([x, y, z], i) => {
    const q = pts[(i + 1) % m], a: XY = [x, y], b: XY = [q[0], q[1]], t = z + P
    // Each scale starts proud of its neighbour and leans out a little as it rises.
    const A0 = push(a, -0.9), A1 = push(a, detail ? 0.5 : 0.3), B0 = push(b, -1.5), B1 = push(b, detail ? -0.3 : 0)
    face(hall, [[...A0, base], [...B0, base], [...B1, t], [...A1, t]], [b[1] - a[1], a[0] - b[0], 0])
    const inner = ([u, v]: XY): XY => [c[0] + (u - c[0]) * 0.86, c[1] + (v - c[1]) * 0.86], Ai = inner(a), Bi = inner(b)
    face(hall, [[...A1, t], [...B1, t], [...Bi, t], [...Ai, t]], [0, 0, 1])
    // Inside the rim of scales, a smooth crown.
    const low = (k: number) => Math.min(pts[(k + m) % m][2], pts[(k + m - 1) % m][2]) + P - 0.5, ca = low(i), cb = low(i + 1)
    face(hall, [[...Ai, ca], [...Bi, cb], [...Bi, t], [...Ai, t]], [a[1] - b[1], b[0] - a[0], 0])
    face(hall, [[...Ai, ca], [...Bi, cb], [c[0], c[1], P + 40.2]], [0, 0, 1])
    // The step to the scale before.
    const pz = pts[(i + m - 1) % m][2] + P, s = Math.sign(t - pz), lo = Math.min(t, pz), e1 = detail ? -0.3 : 0
    // where the neighbour's leaning edge stands at the lower of the two tops
    const E: V3 = [...push(a, -1.5 + ((e1 + 1.5) * (lo - base)) / (pz - base)), lo], Et: V3 = s > 0 ? [...A1, t] : [...push(a, e1), pz]
    face(hall, [[...push(a, -1.5), base], [...A0, base], [...A1, t], E], [a[0] - b[0], a[1] - b[1], 0])
    face(hall, [E, Et, [...Ai, Math.max(t, pz)], [...Ai, lo]], [(a[0] - b[0]) * s, (a[1] - b[1]) * s, 0])
  })

  // The fabric awning over the entrance, tilted out from the south side.
  {
    const a = 7 * BX - 0.04, b = 12 * BX - 0.3, zi = J0, zo = P + 3.3, zb = P + 2.2, d = 2.7
    face(screen, [S.at(a, zi, 0.05), S.at(b, zi, 0.05), S.at(b, zo, d), S.at(a, zo, d)], [0, -0.3, 1])
    face(screen, [S.at(a, zb, 0.05), S.at(b, zb, 0.05), S.at(b, zo - 0.12, d), S.at(a, zo - 0.12, d)], [0, -0.5, -1])
    face(screen, [S.at(a, zb, 0.05), S.at(b, zb, 0.05), S.at(b, zi, 0.05), S.at(a, zi, 0.05)], [0, 1, 0])
    S.rect(pale, a, b, zo - 0.14, zo + 0.06, d + 0.02)
    for (const u of [a, b]) face(screen, [S.at(u, zi, 0.05), S.at(u, zb, 0.05), S.at(u, zo - 0.12, d), S.at(u, zo, d)], [u === a ? -1 : 1, 0, 0])
    if (detail) for (let i = 8; i < 12; i++) { const u = i * BX; face(dark, [S.at(u - 0.06, zb - 0.04, 0.05), S.at(u + 0.06, zb - 0.04, 0.05), S.at(u + 0.06, zo - 0.16, d), S.at(u - 0.06, zo - 0.16, d)], [0, -0.5, -1]) }
    // The doors: three glazed pairs with pale frames.
    for (const i of [9.25, 10.25, 11.15]) {
      const u = i * BX
      S.rect(pale, u - 1.35, u + 1.35, P, P + 2.6, -1.9)
      if (detail) for (const s of [-0.62, 0.62]) S.rect(win, u + s - 0.52, u + s + 0.52, P + 0.08, P + 2.45, -1.86)
      else S.rect(win, u - 1.1, u + 1.1, P, P + 2.4, -1.84)
    }
  }

  // Foot: concrete canal wall on the east side, buried elsewhere.
  box(pale, -HX, HX, -HY, HY, 0, P - 0.02)
  if (detail) E.box(pale, 0, E.L, P - 0.42, P, 0, 0.18)

  const lit = () => 1 // the whole skin glows blue in every night photo; the pictures thrown on it are left out
  ship('DR Koncerthuset', detail ? 'copenhagen-dr-koncerthuset.detail' : 'copenhagen-dr-koncerthuset', [
    { part: screen, material: { ...finish('screen-blue', 0x3550a6), floodlight: lit } },
    { part: dark, material: { ...finish('frame-blue', 0x2c3f80), floodlight: () => 0.7 } },
    { part: pale, material: finish('pale-concrete', 0xb3b0a8) },
    { part: hall, material: finish('hall-shell', 0x85594a) },
    { part: win, material: PALETTE.window },
    { part: sheer, material: { name: 'glass', color: 0x3f5fbd, roughness: 0.6, opacity: 0.55, doubleSided: true, floodlight: () => 1 } },
  ], { bearing: 11.6, osm: 'way/27220160', height: 42 }, detail ? 40000 : 5000, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
