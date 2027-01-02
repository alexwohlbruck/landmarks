/**
 * Red University Building, Kyiv (Червоний корпус; main building of the Taras
 * Shevchenko National University, Volodymyrska 60, built 1837-42 to a design
 * by Vikentiy Beretti): a late neoclassical block round a closed court, all
 * painted oxblood red with black cast-iron capitals and bases.
 *
 * FRAME: seen from above, +y to the botanical garden (west-north-west), -y to
 * Volodymyrska street, +x north, z up. Bearing 284.78. z 0 is the lawn on the
 * garden side; the pavement before the portico lies about 0.95 m lower.
 * Everything is raised by LIFT at the end.
 *
 * SOURCES
 * - OSM relation 31531 (outer way 23695022, inner way 100352616; ODbL): the plan
 *   with its recesses, both portico steps, both rotundas and the court. Its
 *   height (17) is that of the eaves, not of the whole.
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...),
 *   CC BY-SA 4.0 unless noted:
 *   [A] "Червоний корпус на заході сонця.jpg", Ryzhkov Oleksandr, 2022: from the
 *       air over the garden; its camera was fitted to the OSM corners (most
 *       within 15 px of 3,840). Roofs, court, garden front.
 *   [B] "Червоний корпус КНУ DSC 7984 Володимирська вул., 60.jpg", Posterrr, 2013: portico
 *   [C] "Університет св. Володимира, вигляд зі сторони ботанічного саду.JPG",
 *       Kiyanka, CC BY-SA 3.0, 2012: garden portico
 *   [D] "KNU panorama.jpg", Аимаина хикари, CC0, 2013: south rotunda, south side
 *   [E] "Западный и северный фасады Красного корпуса университета.jpg",
 *       Artemka, 2013: from above, garden front, court, roofs, the date 1834
 *   Looked at for details: [F] "Київ Володимирська вул. 60.jpg", Сарапулов,
 *   2016; [G] "Київ Червоний корпус КНУ 6.jpg" and "... 3.jpg", SnizhokAM, 2017;
 *   [H] "Red University Building-2026.jpg", Maxim Gavrilyuk, 2026 (today's
 *   state); [I] "Червоний корпус центр панорама.jpg", "Чкрвоний корпус
 *   детально.jpg", Ольжич Мушинський, 2020.
 *   Night: [N1] "Червоний корпус ввечері 2021.jpg", Сергій Венцеславський;
 *   [N2] "Kyiv university illuminated in the evening.jpg", Alexey laa, 2015;
 *   [N3] "Західний фасад Червоного корпусу вночі.jpg", Олексій Якубін,
 *   CC BY-SA 2.5.
 *
 * MEASURED from the photos, to about 0.3 m: storeys, strings and cornice, the
 * axes of the garden front, court and portico, column spacing (4.65) and
 * thickness, attic and pediment, letters, clock, lantern pedestals.
 * ESTIMATED: depths of mouldings, roof ridges (to about 0.7 m), dormers and
 * rainwater pipes (number and place), window axes of the front wings (13 a
 * side, half hidden by trees), steps behind cars and trees.
 * INVENTED by likeness: the long sides. Only the south one is seen, and only
 * at a slant [D, G]; its 13 middle axes are spread evenly. No photo shows the
 * north side's wall; it copies the south. The court's walls facing the
 * hall are not seen; they repeat its other walls. The outer bays of the hall,
 * slightly set back in [A], stand flush.
 * COLOURS: red between the sunlit wall of [B], [C], [I] and the shaded one of
 * [D]. The court was orange-yellow in [E] and reads pink in [A], a graded winter
 * picture, so its tone is a guess.
 * LEFT OUT: air conditioners, the metal stair and the small entrance canopies
 * of the south side, aerials, flags, plaques' reliefs, the Shevchenko monument.
 *
 * NIGHT: front floodlit evenly, portico strongest, windows light [N1, N2];
 * on the garden side uplights at the rotundas and the portico [N3].
 *
 * LIFT: the site is level, but the map's terrain is lowest in the middle of
 * the front and swells by up to 10 m under the long sides, more in the south.
 * LIFT sets the front pavement about half a metre over the drawn ground; the
 * grey base runs down to y 0. The drawn ground hides the basement and part of
 * the next storey along the sides, so basement windows are left out there, and
 * panes and joints that would be buried have no sills.
 */
import earcut from 'earcut'
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { block, lathe, mould, on, plane, raise, save, type Plane } from './kyiv-saint-sophia-cathedral'
import { arc, shift, type P2 } from './kyiv-st-volodymyrs-cathedral'

/** Real level 0 is the lawn on the park side; the pavement before the portico lies at FRONT. LIFT raises it over the map's ground. */
const LIFT = 2.2, FRONT = -0.95, FOOT = -LIFT
const RED = finish('stucco-red', 0xbb343b), IRON = finish('cast-iron', 0x3a3a3f, 0.6), ROOF = finish('roof-zinc', 0xa3adb5, 0.7), PINK = finish('stucco-peach', 0xe2ad8c), STONE = finish('plinth-grey', 0xa5a39d), WHITE = finish('trim-white', 0xeeebe2)
const LINE = finish('stucco-red-shade', 0xa02b32), GOLD = finish('gold-leaf', 0xe0b64a, 0.35, 0.6), OAK = finish('door-oak', 0x9a6a34, 0.8), STEP = finish('steps-granite', 0x8f8d89)
const GLASS = { name: 'glass', color: 0x71828d, roughness: 0.35 }

// plan from OpenStreetMap, counter-clockwise, x to the north, y to the park
const OUT: P2[] = [[-72.8, -57.1], [72.8, -57.1], [72.8, -33], [69.5, -33], [69.5, 26], [72, 26], [72, 49.6], [68, 49.6], [68, 54.2], [45.6, 54.2], [45.6, 50.1], [10.1, 50.1], [10.1, 53.6], [-14.5, 53.6], [-14.5, 50.1], [-50.9, 50.1], [-50.9, 54.2], [-70.5, 54.2], [-70.5, 49.6], [-74.2, 49.6], [-74.2, 25], [-70.9, 25], [-70.9, -33], [-72.8, -33]]
const INN: P2[] = [[-45.5, 30], [-18.3, 30], [-18.3, 25], [16.1, 25], [16.1, 30], [46, 30], [46, -34], [17.7, -34], [17.7, -28.2], [-17.6, -28.2], [-17.6, -34], [-45.5, -34]]
const EAVE = 18.9, RIDGE = 22, RX = 57.7, RY0 = -45.5, RY1 = 40, PC = -2.2, ROT: P2[] = [[56.7, 54], [-60.4, 54]]

type Row = { a: number; b: number; w: number; round?: boolean }
const ATTIC: Row = { a: 16.9, b: 17.8, w: 1.5 }, UP: Row = { a: 11.1, b: 14.55, w: 1.6, round: true }, MID: Row = { a: 4.75, b: 7.85, w: 1.6 }, BASE: Row = { a: 1.15, b: 2.55, w: 1.45 }, SIDE: Row = { ...MID }, FLAT = [ATTIC, BASE, SIDE]
const spread = (L: number, n: number, pitch: number) => Array.from({ length: n }, (_, i) => L / 2 + (i - (n - 1) / 2) * pitch)

export function model(fine: boolean) {
  const R = new Part(), K = new Part(), Z = new Part(), Y = new Part(), S = fine ? new Part() : Z, G = new Part(), N = new Part()
  const W = fine ? new Part() : S, L = new Part(), A = new Part(), O = new Part(), ST = fine ? new Part() : S
  const back = (P: Plane, d = 0): Plane => ({ o: on(P, 0, 0, d), u: [-P.u[0], -P.u[1], 0], n: [-P.n[0], -P.n[1], 0] })

  // ===== kit
  const face = (p: Part, P: Plane, l: P2[], holes: P2[][] = [], d = 0) => {
    const all = [l, ...holes].flat(), at: number[] = []; let k = l.length; for (const h of holes) { at.push(k); k += h.length }
    const t = earcut(all.flat(), at)
    for (let i = 0; i < t.length; i += 3) { const [a, b, c] = [all[t[i]], all[t[i + 1]], all[t[i + 2]]], w = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (Math.abs(w) < 1e-7) continue; const [e, f] = w > 0 ? [b, c] : [c, b]; p.tri(on(P, ...a, d), on(P, ...e, d), on(P, ...f, d)) }
  }
  const rect = (a: number, b: number, z0: number, z1: number): P2[] => [[a, z0], [b, z0], [b, z1], [a, z1]]
  /** The outline of an opening, clockwise from the left foot. */
  const open = (u: number, r: Row, grow = 0, flat = false): P2[] => { const h = r.w / 2 + grow; return r.round ? [[u - h, r.a], ...arc(u, r.b - r.w / 2, h, fine ? (flat ? 4 : 5) : 3), [u + h, r.a]] : [[u - h, r.a], [u - h, r.b + grow], [u + h, r.b + grow], [u + h, r.a]] }
  /** A ribbon between two lines [u, z], da and db in front of a plane. */
  const ring = (p: Part, P: Plane, a: P2[], b: P2[], da: number, db: number) => { for (let i = 0; i < a.length - 1; i++) p.quad(on(P, ...a[i], da), on(P, ...a[i + 1], da), on(P, ...b[i + 1], db), on(P, ...b[i], db)) }
  /** Glass, its white frame and the reveal of one opening; `shape` is its outline. */
  const window = (P: Plane, p: Part, u: number, r: Row, o: { arch?: boolean; lit?: boolean } = {}) => {
    const flat = p === Y || FLAT.includes(r), l = open(u, r, 0, flat), D = flat ? -0.07 : 0.28, G0 = o.lit ? N : G // the panes of the court and the attic lie on the wall: nobody comes close
    if (!fine) { face(G0, P, l, [], 0.07); return }
    if (!flat) { ring(p, P, l, l, -D, 0); p.quad(on(P, l[0][0], r.a, 0), on(P, l[l.length - 1][0], r.a, 0), on(P, l[l.length - 1][0], r.a, -D), on(P, l[0][0], r.a, -D)) }
    face(G0, P, l, [], -D)
    const e = 0.055, h = r.w / 2, s = r.round ? r.b - h : r.b, q = (a: number, b: number, z0: number, z1: number, d: number) => W.quad(on(P, a, z0, d), on(P, b, z0, d), on(P, b, z1, d), on(P, a, z1, d))
    q(u - e, u + e, r.a, r.round ? r.b : s, -D + 0.07); if (r.b - r.a > 1.5) { q(u - h, u + h, s - (r.round ? 0.02 : 1), s - (r.round ? 0.02 : 1) + 0.1, -D + 0.08); if (r.round) q(u - h, u + h, (r.a + s) / 2 - 0.04, (r.a + s) / 2 + 0.05, -D + 0.08) }
    if (o.arch) { // a raised arch over the window
      const a = arc(u, s, h + 0.1, 5), m = arc(u, s, h + 0.17, 5), b = arc(u, s, h + 0.36, 5); ring(p, P, a, m, 0, 0.11); ring(p, P, m, b, 0.11, 0)
    }
  }
  /** The blind balustrade under an upper window; `d` is how far it stands out. */
  const rail = (P: Plane, u: number, d = 0.16, w = 2.3, z0 = 10.02, z1 = 11.0) => {
    if (!fine) { if (d > 0.3) block(R, P, u - w / 2, u + w / 2, z0, z1, 0, d); return }
    block(R, P, u - w / 2, u + w / 2, z0, z1, 0, d); if (d > 0.3) for (const m of [-1, 1]) block(R, P, u + m * w * 0.36 - 0.13, u + m * w * 0.36 + 0.13, z0 - 0.2, z0, 0, d * 0.7)
    for (let i = 0; i < 4; i++) { const c = u + (i - 1.5) * w * 0.17; L.quad(on(P, c - 0.06, z0 + 0.2, d + 0.065), on(P, c + 0.06, z0 + 0.2, d + 0.065), on(P, c + 0.06, z1 - 0.16, d + 0.065), on(P, c - 0.06, z1 - 0.16, d + 0.065)) }
  }
  /** One flat stretch of wall between two plan corners, its openings in rows. */
  const wall = (p: Part, a: P2, b: P2, z0: number, z1: number, rows: [Row, number[], boolean?][], lit = false) => {
    const P = plane([...a, 0], [...b, 0]), l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (!fine) p.quad(on(P, 0, z0), on(P, l, z0), on(P, l, z1), on(P, 0, z1))
    else { // each row in its own strip keeps the triangles few and well shaped
      const cut = [z0, ...rows.slice(1).map(([r], i) => (rows[i][0].b + r.a) / 2), z1]
      if (!rows.length) p.quad(on(P, 0, z0), on(P, l, z0), on(P, l, z1), on(P, 0, z1))
      rows.forEach(([r, us], i) => face(p, P, rect(0, l, cut[i], cut[i + 1]), p === Y || FLAT.includes(r) ? [] : us.map((u) => open(u, r))))
    }
    for (const [r, us, ar] of rows) for (const u of us) window(P, p, u, r, { arch: ar, lit: lit && r !== BASE })
    return { P, l }
  }
  const loop = (l: P2[], i: number): [P2, P2] => [l[i], l[(i + 1) % l.length]]
  /** A moulding round a closed plan line. */
  const course = (p: Part, l: P2[], st: P2[]) => mould(p, l, st)

  // ===== the red outer walls
  const plan: Record<number, number[]> = {
    0: [...Array.from({ length: 13 }, (_, i) => 72.8 - 69.05 + i * 4.05), ...Array.from({ length: 13 }, (_, i) => 72.8 + 20.45 + i * 4.05)],
    1: spread(24.1, 5, 4.6), 3: spread(59, 13, 4.5), 5: spread(23.6, 5, 4.5), 6: [2], 7: [2.3], 9: [2.05], 10: Array.from({ length: 9 }, (_, i) => 45.6 - 44.1 + i * 4.01), 11: [1.75], 13: [1.75], 14: Array.from({ length: 9 }, (_, i) => 2 + i * 4.05), 15: [2.05], 17: [2.3], 18: [1.85], 19: spread(24.6, 5, 4.5), 21: spread(58, 13, 4.45), 23: spread(24.1, 5, 4.6),
  }
  OUT.forEach((_, i) => {
    const [a, b] = loop(OUT, i), us = plan[i] ?? []
    if (i === 12) return // the park portico has its own face
    const rows: [Row, number[], boolean?][] = us.length ? [...(i === 3 || i === 19 || i === 21 ? [[SIDE, us]] : [[BASE, us], [MID, us]]) as [Row, number[]][], [UP, us, true], ...(i ? [[ATTIC, us] as [Row, number[]]] : [])] : []
    if (i === 0) { const more = [-3, -2, -1, 0, 1, 2, 3].map((k) => 72.8 + k * 4.65), put = (r: number, x: number[]) => { rows[r] = [rows[r][0], [...rows[r][1], ...x].sort((p, q) => p - q), rows[r][2]] }; put(1, more.filter((u) => u !== 72.8)); put(2, more) } // and the wall under the portico
    const { P, l } = wall(R, a, b, 0.3, EAVE - 0.3, rows, i === 0)
    for (const u of us) if (l > 5 || fine) rail(P, u)
    if (fine && l > 5 && (i === 0 || i > 5) && i < 19) { // joints of the ashlar base, where the map's ground leaves it free
      for (const z of i && i < 11 ? [2.82] : [1.85, 2.75]) { const gaps = z > BASE.a && z < BASE.b ? us.map((u) => [u - 0.85, u + 0.85]) : []; if (!i) { gaps.push([71, 74.6]); gaps.sort((p, q) => p[0] - q[0]) } let s = 0.05; for (const [g0, g1] of [...gaps, [l - 0.05, l]]) { if (g0 - s > 0.1) L.quad(on(P, s, z, 0.065), on(P, g0, z, 0.065), on(P, g0, z + 0.05, 0.065), on(P, s, z + 0.05, 0.065)); s = g1 } }
      const k = us.length && l > 20 ? Math.round(l / 14) : 0; for (let j = 0; j < k; j++) { const u = us[Math.floor(((j + 0.5) * us.length) / k)] + 2.05; if (i === 0 && Math.abs(u - 72.8) < 18.5) continue; block(R, P, u - 0.09, u + 0.09, 0.4, 18.1, 0.02, 0.2, false) } // rainwater pipes
    }
  })
  // bands right round: plinth, two strings, the frieze line, the cornice
  course(S, OUT, fine ? [[0.14, FOOT], [0.14, 0.28], [0, 0.46]] : [[0.14, FOOT], [0.14, 0.28], [0, 0.46]])
  if (fine) { course(R, OUT, [[0, 3.3], [0.16, 3.48], [0.16, 3.6], [0, 3.79]]); course(R, OUT, [[0, 9.72], [0.12, 9.78], [0.12, 9.95], [0, 10.02]]); course(R, OUT, [[0, 15.55], [0.16, 15.7], [0.16, 15.95], [0, 16.08]]) }
  else { course(R, OUT, [[0, 3.4], [0.16, 3.58], [0, 3.79]]); course(R, OUT, [[0, 15.5], [0.2, 15.9], [0, 16.08]]) }
  const CORNICE: P2[] = fine ? [[0, 18.0], [0.1, 18.08], [0.1, 18.34], [0.72, 18.34], [0.76, 18.55], [0.9, 18.74], [0.9, EAVE]] : [[0, 18.1], [0.82, 18.45], [0.9, EAVE]]
  course(R, OUT, CORNICE)
  /** One black bracket: a wedge that leans out to the cornice. */
  const modillion = (P: Plane, u: number, z: number, d: number) => { const a = on(P, u - 0.19, z, 0), b = on(P, u + 0.19, z, 0), f = on(P, u + 0.19, z + 0.24, d), g = on(P, u - 0.19, z + 0.24, d); K.quad(a, b, f, g); K.tri(b, on(P, u + 0.19, z + 0.24, 0), f); K.tri(a, g, on(P, u - 0.19, z + 0.24, 0)) }
  /** Black cast-iron brackets under a cornice. */
  const brackets = (P: Plane, a: number, b: number, z = 18.12, d = 0.6) => { const n = Math.round((b - a) / 1.8); if (!fine) return; for (let i = 0; i < n; i++) { const u = a + ((b - a) * (i + 0.5)) / n; modillion(P, u, z, d) } }
  OUT.forEach((_, i) => { const [a, b] = loop(OUT, i), P = plane([...a, 0], [...b, 0]), l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (i === 0) { brackets(P, 0, 72.8 - 17.8); brackets(P, 72.8 + 17.8, l) } else brackets(P, i === 2 ? 0.9 : 0, l) })
  if (!fine) OUT.forEach((_, i) => { const [a, b] = loop(OUT, i), P = plane([...a, 0], [...b, 0]), l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 10) K.quad(on(P, 0, 17.88, 0.07), on(P, l, 17.88, 0.07), on(P, l, 18.08, 0.07), on(P, 0, 18.08, 0.07)) })

  // ===== the court, peach between the two photos
  {
    const C0: Row = { a: 1.3, b: 2.9, w: 1.5 }, C1: Row = { a: 5.7, b: 9.4, w: 1.7, round: true }, C2: Row = { a: 11.5, b: 14.8, w: 1.65, round: true }, C3: Row = { a: 16.8, b: 17.8, w: 1.4 }, CM: Row = { a: 5.6, b: 8.7, w: 1.7 }
    const pl: Record<number, number[]> = { 0: spread(27.2, 7, 3.75), 2: spread(34.4, 8, 4.1), 4: spread(29.9, 7, 3.95), 5: spread(64, 16, 3.95), 6: Array.from({ length: 8 }, (_, i) => 1.15 + i * 3.72), 8: [4.5, 9.0, 13.25, 17.65, 22.05, 26.4, 30.8], 10: Array.from({ length: 8 }, (_, i) => 0.75 + i * 3.8), 11: spread(64, 16, 3.95) }
    INN.forEach((_, i) => {
      const [a, b] = loop(INN, i), hall = i === 8, us = pl[i] ?? [], top = i >= 7 && i <= 9 ? 20.1 : EAVE - 0.3
      const rows: [Row, number[], boolean?][] = !us.length ? [] : hall ? [[C0, us], [CM, us], [C2, us]] : [[C0, us], [C1, us], [C2, us], [C3, us]]
      const { P, l } = wall(Y, a, b, FOOT, top, rows)
      if (hall) for (const u of us) { const q = [[u - 1.05, 17.1], ...arc(u, 17.1, 1.05, fine ? 6 : 3).slice(1, -1), [u + 1.05, 17.1]] as P2[]; face(G, P, q, [], 0.07) } // half-round lights of the hall
      if (fine) for (const u of us) W.quad(on(P, u - 1.05, 11.05, 0.07), on(P, u + 1.05, 11.05, 0.07), on(P, u + 1.05, 11.4, 0.07), on(P, u - 1.05, 11.4, 0.07))
    })
    for (const [z, h] of fine ? [[4.45, 0.2], [10.1, 0.2], [16, 0.18]] : []) course(W, INN, [[0, z], [0.14, z + 0.04], [0.14, z + h - 0.04], [0, z + h + 0.12]])
    const side = (i: number, j: number, st: P2[], p: Part) => { for (let k = i; k < j; k++) { const [a, b] = loop(INN, k % 12), P = plane([...a, 0], [...b, 0]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), pr = loop(INN, (k + 11) % 12)[0], nx = loop(INN, (k + 1) % 12)[1], t = (q: P2, r: P2, s: P2) => Math.sign((r[0] - q[0]) * (s[1] - r[1]) - (r[1] - q[1]) * (s[0] - r[0])), c0 = k === i ? 0 : t(pr, a, b), c1 = k === j - 1 ? 0 : t(a, b, nx); for (let m = 0; m < st.length - 1; m++) { const [d0, z0] = st[m], [d1, z1] = st[m + 1]; p.quad(on(P, -c0 * d0, z0, d0), on(P, l + c1 * d0, z0, d0), on(P, l + c1 * d1, z1, d1), on(P, -c0 * d1, z1, d1)) } } }
    side(10, 19, fine ? [[0, 18.1], [0.15, 18.2], [0.15, 18.45], [0.6, 18.6], [0.6, EAVE]] : [[0, 18.2], [0.6, 18.6], [0.6, EAVE]], W)
  }

  // ===== roofs: seamed sheet over the four wings, a hipped roof over the hall
  {
    const off = (l: P2[], o: number): P2[] => l.map((c, i) => { const n = l.length, a = l[(i + n - 1) % n], b = l[(i + 1) % n], e = (s: P2, t: P2) => { const q = Math.hypot(t[0] - s[0], t[1] - s[1]); return [(t[1] - s[1]) / q, -(t[0] - s[0]) / q] }, m = e(a, c), k = e(c, b), d = 1 + m[0] * k[0] + m[1] * k[1]; return [c[0] + ((m[0] + k[0]) * o) / d, c[1] + ((m[1] + k[1]) * o) / d] })
    const clampX = (x: number) => Math.max(-RX, Math.min(RX, x)), clampY = (y: number) => Math.max(RY0, Math.min(RY1, y))
    const top = (c: P2): V3 => { const inY = c[1] > RY0 && c[1] < RY1, inX = Math.abs(c[0]) < RX; if (!inX && !inY) return [clampX(c[0]), clampY(c[1]), RIDGE]; const d = [Math.abs(c[1] - RY0), Math.abs(c[0] - RX), Math.abs(c[1] - RY1), Math.abs(c[0] + RX)], k = d.indexOf(Math.min(...(inX && inY ? d : inX ? [d[0], d[2]] : [d[1], d[3]]))); return k === 0 ? [clampX(c[0]), RY0, RIDGE] : k === 2 ? [clampX(c[0]), RY1, RIDGE] : k === 1 ? [RX, clampY(c[1]), RIDGE] : [-RX, clampY(c[1]), RIDGE] }
    const cover = (l: P2[], tp: (c: P2, i: number) => V3, skip: number[] = []) => l.forEach((a, i) => { if (skip.includes(i)) return; const j = (i + 1) % l.length, b = l[j], A: V3 = [...a, EAVE], B: V3 = [...b, EAVE], ta = tp(a, i), tb = tp(b, j); if (Math.hypot(ta[0] - tb[0], ta[1] - tb[1]) < 0.01) Z.tri(A, B, ta); else Z.quad(A, B, tb, ta) })
    cover(off(OUT, 0.9), top)
    const corner: Record<number, V3> = { 0: [-RX, RY1, RIDGE], 5: [RX, RY1, RIDGE], 6: [RX, RY0, RIDGE], 11: [-RX, RY0, RIDGE] }
    const inn = off(INN, 0.6); inn[7][0] = 14.4; inn[10][0] = -14.4 // the wing roof runs in under the hall's
    cover(inn, (c, i) => corner[i] ?? [c[0], i < 6 ? RY1 : RY0, RIDGE], [7, 8, 9])
    // dormers
    if (fine) {
      const ds: [number, number, number, number][] = [[41, 45.5, 0, 1], [20.6, 45.5, 0, 1], [-26, 45.5, 0, 1], [-44, 45.5, 0, 1], [63.5, -20, 1, 0], [63.5, 2, 1, 0], [63.5, 20, 1, 0], [-64, -20, -1, 0], [-64, 2, -1, 0], [-64, 20, -1, 0], [-52, -12, 1, 0], [-52, 10, 1, 0], [52, -12, -1, 0], [52, 10, -1, 0], [30, -40, 0, 1], [-30, -40, 0, 1]]
      for (const [x, y, nx, ny] of ds) { const P: Plane = { o: [x, y, 0], n: [nx, ny, 0], u: [-ny, nx, 0] }, z = 20.2, l: P2[] = [[-0.55, z - 0.6], ...arc(0, z + 0.15, 0.55, 4), [0.55, z - 0.6]]; face(Z, P, [...l].reverse()); ring(Z, P, l, l, 0, -2.2); face(K, P, [[-0.34, z], [0.34, z], [0.34, z + 0.25], [0, z + 0.5], [-0.34, z + 0.25]], [], 0.065) }
    }
    // the hall: walls rise over the wings, hips to a long ridge
    const h: P2[] = [[-17.6, -56.6], [17.7, -56.6], [17.7, -28.2], [-17.6, -28.2]]
    const st: P2[] = fine ? [[0, 19.2], [0.15, 19.3], [0.15, 19.5], [0.6, 19.7], [0.6, 20.1]] : [[0, 19.3], [0.6, 19.7], [0.6, 20.1]] // one cornice round its three free sides
    for (const i of [1, 2, 3]) { const P = plane([...h[i], 0], [...h[(i + 1) % 4], 0]), l = i === 2 ? 35.3 : 28.4, a = (d: number) => (i === 1 ? 0 : -d), b = (d: number) => (i === 3 ? l : l + d); if (i !== 2) Y.quad(on(P, 0, 18.5), on(P, l, 18.5), on(P, l, 20.1), on(P, 0, 20.1)); for (let m = 0; m < st.length - 1; m++) { const [d0, z0] = st[m], [d1, z1] = st[m + 1]; W.quad(on(P, a(d0), z0, d0), on(P, b(d0), z0, d0), on(P, b(d1), z1, d1), on(P, a(d1), z1, d1)) } }
    const e = off(h, 0.6).map(([x, y], i) => [x, i < 2 ? -56.6 : y, 20.1] as V3), r0: V3 = [-10.8, -42.5, 24.6], r1: V3 = [11.2, -42.5, 24.6]
    const a0: V3 = [-16.9, -61.95, 23.05], a1: V3 = [16.9, -61.95, 23.05]; Z.quad(a0, a1, r1, r0); Z.tri(e[1], r1, a1); Z.tri(e[0], a0, r0); Z.tri(e[1], e[2], r1); Z.quad(e[2], e[3], r0, r1); Z.tri(e[3], e[0], r0) // it runs on to the top of the attic
    for (const m of [-1, 1]) { const E = m > 0 ? e[1] : e[0], A = m > 0 ? a1 : a0, g: V3 = [m * 17, -56.6, 18.8], f: V3 = [E[0], -56.6, 18.8], k = (q: V3): V3 => [q[0], -56.53, q[2]]; if (m > 0) { Z.tri(E, A, g); Y.tri(g, f, E); Y.tri(k(f), k(g), k(E)) } else { Z.tri(A, E, g); Y.tri(f, g, E); Y.tri(k(g), k(f), k(E)) } }
  }

  // ===== orders
  /** An Ionic capital and base of black cast iron on a red shaft. */
  const column = (c: P2, face2: number, z0: number, z1: number, r: number) => {
    const n = fine ? 12 : 6
    lathe(K, c, fine ? [[r * 1.42, z0], [r * 1.4, z0 + 0.26], [r * 1.16, z0 + 0.38], [r * 1.22, z0 + 0.56], [r, z0 + 0.68]] : [[r * 1.4, z0], [r * 1.05, z0 + 0.68]], n, true)
    lathe(R, c, fine ? [[r, z0 + 0.68], [r * 0.86, z1 - 0.85]] : [[r, z0 + 0.6], [r * 0.86, z1 - 0.8]], n, true)
    if (fine) lathe(K, c, [[r * 0.88, z1 - 0.9], [r * 1.02, z1 - 0.4]], n, true)
    const P: Plane = { o: [...c, 0], n: [Math.cos(face2), Math.sin(face2), 0], u: [-Math.sin(face2), Math.cos(face2), 0] }, s = r * 1.3, top = z1 - 0.12
    const bx = (a: number, b: number, za: number, zb: number, d: number, p = K) => { block(p, P, a, b, za, zb, -d, d); p.quad(on(P, b, za, -d), on(P, a, za, -d), on(P, a, zb, -d), on(P, b, zb, -d)) }
    if (!fine) { bx(-s * 1.15, s * 1.15, z1 - 0.8, z1, s); return }
    bx(-s, s, top, z1, s); bx(-s * 0.96, s * 0.96, top - 0.24, top, s * 0.86)
    for (const m of [-1, 1]) { // volute rolls with an eye
      const cx = m * s * 0.76, cz = top - 0.3, q = Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return [cx + 0.44 * r * Math.cos(a), cz + 0.44 * r * Math.sin(a)] as P2 }), D = s * 0.95
      for (const Q of [P, back(P)]) { const k = Q === P ? q : q.map(([x, z]) => [-x, z] as P2); face(K, Q, k, [], D); if (Q !== P) continue; const ex = cx; face(K, Q, Array.from({ length: 6 }, (_, i) => [ex + 0.12 * Math.cos((i * Math.PI) / 3), cz + 0.12 * Math.sin((i * Math.PI) / 3)] as P2), [], D + 0.05) }
      ring(K, P, [...q, q[0]].reverse(), [...q, q[0]].reverse(), D, -D)
    }
  }
  /** A flat pilaster with black base and capital. */
  const pilaster = (P: Plane, u: number, z0: number, z1: number, w: number, d: number) => {
    block(R, P, u - w / 2, u + w / 2, z0 + 0.5, z1 - 0.7, 0, d, false)
    if (fine) { block(K, P, u - w / 2 - 0.2, u + w / 2 + 0.2, z0, z0 + 0.26, 0, d + 0.2); block(K, P, u - w / 2 - 0.1, u + w / 2 + 0.1, z0 + 0.26, z0 + 0.55, 0, d + 0.1); block(K, P, u - w / 2 - 0.05, u + w / 2 + 0.05, z1 - 0.8, z1 - 0.35, 0, d + 0.06); block(K, P, u - w / 2 - 0.26, u + w / 2 + 0.26, z1 - 0.35, z1, 0, d + 0.18) }
    else { block(K, P, u - w / 2 - 0.15, u + w / 2 + 0.15, z0, z0 + 0.55, 0, d + 0.16); block(K, P, u - w / 2 - 0.13, u + w / 2 + 0.13, z1 - 0.8, z1, 0, d + 0.14) }
  }

  // ===== the park portico: five bays between six pilasters under a pediment
  {
    const P = plane([10.1, 53.6, 0], [-14.5, 53.6, 0]), c = 12.3, H = 12.3, us = [-2, -1, 0, 1, 2].map((k) => c + k * 4.62)
    wall(R, [10.1, 53.6], [-14.5, 53.6], 0.3, EAVE - 0.3, [[BASE, us.filter((_, i) => i !== 2)], [{ a: 4.95, b: 8.7, w: 1.85, round: true }, us, true], [{ a: 11.15, b: 14.7, w: 1.75, round: true }, us, true]], true)
    for (const u of us) rail(P, u, 0.42, 2.7)
    for (let k = 0; k < 6; k++) pilaster(P, c - 11.55 + k * 4.62, 3.62, 16.15, 1.45, 0.3)
    if (fine) for (const z of [1.85, 2.75]) for (let k = 0; k < 6; k++) { const a = k ? us[k - 1] + 1 : 0.05, b = k < 5 ? us[k] - 1 : 24.55; L.quad(on(P, a, z, 0.065), on(P, b, z, 0.065), on(P, b, z + 0.05, 0.065), on(P, a, z + 0.05, 0.065)) }
    block(R, P, 0, 24.6, 16.15, 18.05, 0, 0.34); if (fine) block(R, P, 0, 24.6, 16.95, 17.1, 0.34, 0.44)
    // pediment
    const top = 22.7, V = shift(P, c, 0.3), x = H + 0.98, rk: P2[] = [[-x, EAVE], [0, top], [x, EAVE]], m = (top - EAVE) / x
    block(R, V, -x, x, EAVE - 0.14, EAVE, -3, 0.72)
    face(R, V, [[-x + 0.4, EAVE - 0.02], [x - 0.4, EAVE - 0.02], [0, top - 0.3]])
    const rl = rk.slice(0), ll: P2[] = [[-x, EAVE - 0.05], [0, top - 0.5], [x, EAVE - 0.05]]; ring(R, V, [[-x + 1.5, EAVE], [0, top - 0.5], [x - 1.5, EAVE]], rl, 0.72, 0.72); ring(R, V, ll, [[-x + 1.5, EAVE], [0, top - 0.5], [x - 1.5, EAVE]], 0, 0.72)
    if (fine) for (const s of [-1, 1]) for (let i = 1; i < 11; i++) { const u = s * (1 + i * 1.02), z = top - 0.62 - (Math.abs(u)) * m; if (z < EAVE + 0.2) continue; block(K, V, u - 0.17, u + 0.17, z - 0.22, z + 0.2, 0, 0.5, false); K.quad(on(V, u - 0.17, z - 0.22, 0), on(V, u + 0.17, z - 0.22, 0), on(V, u + 0.17, z - 0.22, 0.5), on(V, u - 0.17, z - 0.22, 0.5)) }
    const f = (u: number, z: number, d: number) => on(V, u, z, d); // its roof runs back into the wing
    Z.quad(f(-x, EAVE, 0.72), f(0, top, 0.72), f(0, top, -11), f(-x, EAVE, -14)); Z.quad(f(0, top, 0.72), f(x, EAVE, 0.72), f(x, EAVE, -14), f(0, top, -11)); Z.tri(f(x, EAVE, -14), f(-x, EAVE, -14), f(0, top, -11))
    // the small door with its hood
    const D = us[2]; (fine ? O : G).quad(on(P, D - 0.6, 0.35, 0.07), on(P, D + 0.6, 0.35, 0.07), on(P, D + 0.6, 2.5, 0.07), on(P, D - 0.6, 2.5, 0.07))
    if (fine) { for (const s of [-1, 1]) { const a = on(P, D + s * 1.1, 2.75, 0), b = on(P, D + s * 1.1, 2.75, 1.1), t0 = on(P, D, 3.35, 0), t1 = on(P, D, 3.35, 1.1); s > 0 ? R.quad(b, a, t0, t1) : R.quad(a, b, t1, t0); s > 0 ? L.quad(a, b, on(P, D, 2.75, 1.1), on(P, D, 2.75, 0)) : L.quad(b, a, on(P, D, 2.75, 0), on(P, D, 2.75, 1.1)) } R.tri(on(P, D - 1.1, 2.75, 1.1), on(P, D + 1.1, 2.75, 1.1), on(P, D, 3.35, 1.1)); text(A, V, '1834', 0, 20.35, 0.95, 0.07) }
  }

  // ===== the two rotundas
  for (const c of ROT) {
    const D = Math.PI / 180, r = 6.95, at = (a: number, q: number): V3 => [c[0] + q * Math.cos(a * D), c[1] + q * Math.sin(a * D), 0]
    const arcw = (p: Part, st: P2[], n: number, a0 = -6, a1 = 186) => { for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n; for (let k = 0; k < st.length - 1; k++) { const q = (w: number, [s, z]: P2): V3 => { const t = at(w, s); return [t[0], t[1], z] }; if (st[k][0] > 1e-3) p.tri(q(b, st[k]), q(a, st[k]), q(a, st[k + 1])); if (st[k + 1][0] > 1e-3) p.tri(q(b, st[k]), q(a, st[k + 1]), q(b, st[k + 1])) } } }
    const flip = (p: Part, st: P2[], n: number) => arcw(p, [...st].reverse(), n) // rising profiles face outward
    const N = fine ? 20 : 10
    flip(S, [[8.45, FOOT], [8.45, 0.28], [8, 0.78]], N)
    // the base with one window under each bay
    for (let i = 0; i < 5; i++) { const m = 18 + i * 36, seg = [m - 18, m - 9, m + 9, m + 18]; for (let k = 0; k < 3; k++) { const a = at(seg[k], 8.3), b = at(seg[k + 1], 8.3), w = k === 1 ? Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 : 0; wall(R, [a[0], a[1]], [b[0], b[1]], 0.3, 3.5, k === 1 ? [[BASE, [w]]] : []) } }
    if (fine) for (const z of c[0] > 0 ? [2.82] : [1.85, 2.75]) for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const m = 18 + i * 36, a = at(m + (s < 0 ? -18 : 9), 8.37), b = at(m + (s < 0 ? -9 : 18), 8.37); L.quad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + 0.05], [a[0], a[1], z + 0.05]) }
    flip(R, fine ? [[8.2, 3.4], [8.46, 3.48], [8.46, 3.62], [6.8, 3.66]] : [[8.2, 3.42], [8.44, 3.6], [6.8, 3.66]], N)
    for (let i = 0; i < 5; i++) { const m = 18 + i * 36, seg = [m - 18, m - 9, m + 9, m + 18]
      for (let k = 0; k < 3; k++) { const a = at(seg[k], r), b = at(seg[k + 1], r), w = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
        const { P } = wall(R, [a[0], a[1]], [b[0], b[1]], 3.5, 16.4, k === 1 ? [[{ a: 4.95, b: 8.7, w: 1.8, round: true }, [w], true], [{ a: 11.15, b: 14.6, w: 1.7, round: true }, [w], true]] : [], true); if (k === 1 && fine) { block(R, P, 0.0, 2 * w, 10.1, 10.95, 0, 0.14) } } }
    if (fine) flip(R, [[r - 0.05, 9.75], [r + 0.14, 9.82], [r + 0.14, 9.98], [r - 0.05, 10.05]], N)
    for (const a of [36, 72, 108, 144]) { const q = at(a, 7.42); column([q[0], q[1]], a * D, 3.66, 16.2, 0.66) }
    for (const a of [3, 177]) { const q = at(a, r), P: Plane = { o: q, n: [Math.cos(a * D), Math.sin(a * D), 0], u: [-Math.sin(a * D), Math.cos(a * D), 0] }; pilaster(P, 0, 3.66, 16.2, 1.2, 0.5) }
    flip(R, fine ? [[6.6, 16.2], [8.1, 16.2], [8.1, 16.9], [8.22, 16.95], [8.22, 17.08], [8.1, 17.14], [8.1, 18.05], [8.2, 18.1], [8.2, 18.34], [8.82, 18.34], [8.88, 18.55], [9.02, 18.74], [9.02, EAVE]] : [[6.6, 16.2], [8.1, 16.2], [8.1, 18.1], [8.94, 18.45], [9.02, EAVE]], N)
    if (!fine) flip(K, [[8.17, 17.88], [8.17, 18.08]], N)
    flip(Z, [[9.02, EAVE], [7.75, 19.15]], N); flip(R, [[7.75, 19.1], [7.75, 20.72]], N)
    flip(Z, [[7.75, 20.72], [0, 22.9]], N)
    { const e0 = at(-6, 7.75), e1 = at(186, 7.75), q = (t: V3, z: number): V3 => [t[0], t[1], z], m: V3 = [c[0], c[1], 0]; const B: V3 = [Math.sign(c[0]) * RX, 40.5, RIDGE - 0.08], top = q(m, 22.9), h0 = q(e0, 20.72), h1 = q(e1, 20.72), l0 = q(e0, 18), l1 = q(e1, 18); Z.tri(top, B, h0); Z.tri(top, h1, B); Z.tri(B, l0, h0); Z.tri(l1, B, h1) } // the cone runs back into the corner hip
    if (fine) { // the higher middle of the attic
      arcw(R, [[7.9, 21.25], [7.9, 19.9]], 20, 32, 148); arcw(R, [[7.5, 21.25], [7.9, 21.25]], 20, 32, 148); arcw(R, [[7.5, 20.6], [7.5, 21.25]], 20, 32, 148); for (const a of [32, 148]) { const q = at(a, 7.5), w = at(a, 7.9), f = (t: V3, z: number): V3 => [t[0], t[1], z]; a < 90 ? R.quad(f(q, 20.4), f(w, 20.4), f(w, 21.25), f(q, 21.25)) : R.quad(f(w, 20.4), f(q, 20.4), f(q, 21.25), f(w, 21.25)) }
      for (let a = 5; a < 180; a += 11.3) { const q = at(a, 8.15), P: Plane = { o: q, n: [Math.cos(a * D), Math.sin(a * D), 0], u: [-Math.sin(a * D), Math.cos(a * D), 0] }; modillion(P, 0, 18.1, 0.55) }
    }
  }

  // ===== the front portico: eight Ionic columns before the entrance
  {
    const P = plane([-72.8, -57.1, 0], [72.8, -57.1, 0]), F = shift(P, 72.8, 0), Q = shift(F, 0, 5.8), H = 17.1, cols = [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((k) => k * 4.65)
    // the wall behind: blind balustrades and pilasters
    for (const k of [-3, -2, -1, 0, 1, 2, 3]) rail(F, k * 4.65)
    for (const u of [-16.28, -11.62, 11.62, 16.28]) pilaster(F, u, 3.5, 16.2, 1.3, 0.3)
    // door, its frame, the clock
    const door = fine ? O : K; door.quad(on(F, -1.1, 0.35, 0.22), on(F, 1.1, 0.35, 0.22), on(F, 1.1, 5.4, 0.22), on(F, -1.1, 5.4, 0.22))
    if (fine) { for (const s of [-1, 1]) block(R, F, s * 1.35 - 0.25, s * 1.35 + 0.25, 0.25, 5.9, 0, 0.36); block(R, F, -1.6, 1.6, 5.4, 6.0, 0, 0.38); block(R, F, -2, 2, 6.4, 6.62, 0, 0.6); for (const s of [-1, 1]) for (const z of [0.7, 1.9, 3.1]) block(O, F, s * 0.52 - 0.36, s * 0.52 + 0.36, z, z + 0.95, 0.22, 0.3); G.quad(on(F, -0.9, 4.5, 0.3), on(F, 0.9, 4.5, 0.3), on(F, 0.9, 5.2, 0.3), on(F, -0.9, 5.2, 0.3)); for (const s of [-1, 1]) block(K, F, s * 4.65 - 0.5, s * 4.65 + 0.5, 1.6, 2.5, 0, 0.2) }
    { const q = Array.from({ length: fine ? 14 : 6 }, (_, i) => { const a = (i * 2 * Math.PI) / (fine ? 14 : 6); return [0.42 * Math.cos(a), 8.5 + 0.42 * Math.sin(a)] as P2 }); face(W, F, q, [], 0.08) }
    // the floor, the steps, the walls that carry the outer columns beside the ramps
    const hi = 0.35; ST.quad(on(F, -18, hi, 0), on(F, 18, hi, 0), on(F, 18, hi, 5.9), on(F, -18, hi, 5.9)); S.quad(on(F, -18, FOOT, 0), on(F, -18, FOOT, 5.9), on(F, -18, hi, 5.9), on(F, -18, hi, 0)); S.quad(on(F, 18, FOOT, 5.9), on(F, 18, FOOT, 0), on(F, 18, hi, 0), on(F, 18, hi, 5.9))
    for (const s of [-1, 1]) { const a = Math.min(s * 17.3, s * 18), b = Math.max(s * 17.3, s * 18); S.quad(on(F, a, FOOT, 5.9), on(F, b, FOOT, 5.9), on(F, b, hi, 5.9), on(F, a, hi, 5.9)) }
    const n = fine ? 7 : 2; for (let i = 0; i < n; i++) { const z1 = hi - ((hi - FRONT) * i) / n, d0 = 5.85 + i * (2.4 / n); block(ST, F, -6.1, 6.1, i === n - 1 ? FOOT : z1 - (hi - FRONT) / n - 0.05, z1, d0, d0 + 2.4 / n + 0.02); }
    const box = (p: Part, a: number, b: number, z0: number, z1: number, d0: number, d1: number) => { block(p, F, a, b, z0, z1, d0, d1); p.quad(on(F, b, z0, d0), on(F, a, z0, d0), on(F, a, z1, d0), on(F, b, z1, d0)) }
    for (const s of [-1, 1]) {
      const a = s > 0 ? 6.02 : -17.35, b = s > 0 ? 17.35 : -6.02; box(R, a, b, 0.15, 3.4, 3.9, 5.85); box(R, a - 0.08, b + 0.08, 3.4, 3.58, 3.82, 5.93); box(S, a - 0.07, b + 0.07, FOOT, 0.15, 3.83, 5.92)
      box(R, s * 2.325 - 0.95, s * 2.325 + 0.95, hi - 0.1, 3.4, 3.9, 5.85); box(R, s * 2.325 - 1.03, s * 2.325 + 1.03, 3.4, 3.58, 3.82, 5.93)
      if (fine) block(K, F, s * 2.325 - 0.55, s * 2.325 + 0.55, 0.9, 2.9, 5.85, 5.93)
      // dark pedestals with the lamps
      const u = s * 7.5; box(S, u - 1.15, u + 1.15, FOOT, 0.1, 5.8, 8.1); box(K, u - 1, u + 1, 0.1, 3.1, 5.86, 7.9); box(K, u - 1.15, u + 1.15, 3.1, 3.4, 5.86, 8.05)
      const c = on(F, u, 0, 6.95), C: P2 = [c[0], c[1]]; lathe(K, C, fine ? [[0.5, 3.4], [0.45, 3.9], [0.2, 4.2], [0.26, 5], [0.12, 5.3], [0.09, 7.6], [0.24, 7.7]] : [[0.4, 3.4], [0.12, 4.6], [0.1, 7.7]], fine ? 8 : 4, true)
      lathe(G, C, [[0.2, 7.7], [0.34, 8.35]], 6); lathe(K, C, [[0.42, 8.35], [0.1, 8.7], [0, 8.95]], 6)
      if (fine) { lathe(K, C, [[0, 7.66], [0.24, 7.7], [0.18, 7.72]], 6); lathe(K, C, [[0, 8.33], [0.42, 8.35]], 6); box(K, u - 0.75, u + 0.75, 6.4, 6.5, 6.9, 7.0); for (const m of [-1, 1]) { const e = on(F, u + m * 0.7, 0, 6.95); lathe(G, [e[0], e[1]], [[0, 6.5], [0.13, 6.55], [0.17, 6.9]], 6); lathe(K, [e[0], e[1]], [[0, 6.89], [0.22, 6.9], [0, 7.2]], 6) } }
    }
    for (const u of cols) { const c = on(F, u, 0, 4.88); column([c[0], c[1]], -Math.PI / 2, 3.58, 16.2, 0.7) }
    // entablature, ceiling
    const e: P2[] = [[-H, -57.1], [-H, -62.9], [H, -62.9], [H, -57.1]], L2 = (st: P2[], p: Part) => { for (let i = 0; i < 3; i++) for (let k = 0; k < st.length - 1; k++) { const q = (j: number, [d, z]: P2): V3 => [e[j][0] + Math.sign(e[j][0]) * d, j === 0 || j === 3 ? e[j][1] : e[j][1] - d, z]; p.quad(q(i, st[k]), q(i + 1, st[k]), q(i + 1, st[k + 1]), q(i, st[k + 1])) } }
    L2(fine ? [[0, 16.2], [0, 16.5], [0.07, 16.52], [0.07, 16.9], [0.2, 16.97], [0.2, 17.1], [0, 17.16], [0, 18.0], [0.1, 18.08], [0.1, 18.34], [0.72, 18.34], [0.76, 18.55], [0.95, 18.74], [0.95, 18.95], [0, 19.1]] : [[0, 16.2], [0, 18.1], [0.85, 18.45], [0.95, 18.95], [0, 19.1]], R)
    R.quad(on(F, -H, 16.2, 0), on(F, H, 16.2, 0), on(F, H, 16.2, 5.8), on(F, -H, 16.2, 5.8))
    if (fine) { brackets(Q, -H, H, 18.12, 0.62); for (const s of [-1, 1]) { const E: Plane = { o: on(F, s * H, 0, 0), n: [s, 0, 0], u: [0, s, 0] }; brackets(E, s > 0 ? -5.8 : 0, s > 0 ? 0 : 5.8, 18.12, 0.62) } } else K.quad(on(Q, -H, 17.88, 0.07), on(Q, H, 17.88, 0.07), on(Q, H, 18.08, 0.07), on(Q, -H, 18.08, 0.07))
    // the attic with the name, low wings, a raking middle and a block on top
    const at: P2[] = [[-H, 19], [H, 19], [H, 23.15], [11.8, 23.15], [4.35, 24], [4.35, 24.4], [-4.35, 24.4], [-4.35, 24], [-11.8, 23.15], [-H, 23.15]], T = -0.05, B = -1.1
    face(R, Q, at, fine ? [rect(-10.7, 10.7, 20.6, 22.6)] : [], T); face(Z, back(Q), at.map(([x, z]) => [-x, z] as P2).reverse(), [], -B)
    for (let i = 1; i < at.length; i++) { const a = at[i], b = at[(i + 1) % at.length]; R.quad(on(Q, ...a, T), on(Q, ...a, B), on(Q, ...b, B), on(Q, ...b, T)) }
    for (const s of [-1, 1]) { const x = s * H, y0 = -62.8, y1 = -56.4, q = (y: number, z: number, d = 0): V3 => [x - s * d, y, z]; s > 0 ? R.quad(q(y0, 19), q(y1, 19), q(y1, 20.6), q(y0, 23.15)) : R.quad(q(y1, 19), q(y0, 19), q(y0, 23.15), q(y1, 20.6)); s > 0 ? R.quad(q(y1, 19, 0.5), q(y0, 19, 0.5), q(y0, 23.15, 0.5), q(y1, 20.6, 0.5)) : R.quad(q(y0, 19, 0.5), q(y1, 19, 0.5), q(y1, 20.6, 0.5), q(y0, 23.15, 0.5)); s > 0 ? R.quad(q(y0, 23.15), q(y1, 20.6), q(y1, 20.6, 0.5), q(y0, 23.15, 0.5)) : R.quad(q(y1, 20.6), q(y0, 23.15), q(y0, 23.15, 0.5), q(y1, 20.6, 0.5)) }
    if (fine) {
      const l = rect(-10.7, 10.7, 20.6, 22.6), c = [l[0], l[3], l[2], l[1], l[0]]; ring(R, Q, c, c, T - 0.12, T); face(R, Q, l, [], T - 0.12)
      for (const [a, b, z] of [[-H - 0.1, -11.8, 23.15], [11.8, H + 0.1, 23.15], [-4.45, 4.45, 24.4]]) { block(R, Q, a, b, z - 0.02, z + 0.14, B - 0.1, T + 0.14); R.quad(on(Q, b, z - 0.02, B - 0.1), on(Q, a, z - 0.02, B - 0.1), on(Q, a, z + 0.14, B - 0.1), on(Q, b, z + 0.14, B - 0.1)) }
      block(R, Q, -H, H, 19.45, 19.6, T, T + 0.12)
      text(A, Q, 'КИЇВСЬКИЙ НАЦІОНАЛЬНИЙ УНІВЕРСИТЕТ ІМЕНІ ТАРАСА ШЕВЧЕНКА', 0, 21.3, 0.66, T - 0.05, 20.2)
    } else A.quad(on(Q, -10, 21.35, T + 0.07), on(Q, 10, 21.35, T + 0.07), on(Q, 10, 21.85, T + 0.07), on(Q, -10, 21.85, T + 0.07))
  }

  raise([...new Set([R, K, Z, Y, S, G, N, W, L, A, O, ST])], LIFT)
  const lit = (k: number) => (p: V3, m: V3) => { const y = p[1], x = p[0], f = Math.max(0, 1 - Math.max(0, m[2])); if (y < -56.9 && y > -66) return (Math.abs(x) < 19 ? 0.95 : 0.75) * k * f; if (y > 49.9) { const r = Math.min(...ROT.map((c) => Math.hypot(x - c[0], y - c[1]))); return (r < 9.5 || Math.abs(x - PC) < 13 ? 0.75 : 0.3) * k * f * (m[1] > -0.2 ? 1 : 0.3) } return 0 }
  const l: { part: Part; material: MaterialSpec }[] = [{ part: R, material: { ...RED, floodlight: lit(1) } }, { part: K, material: { ...IRON, floodlight: lit(0.5) } }, { part: Z, material: ROOF }, { part: Y, material: PINK }, ...(fine ? [{ part: S, material: STONE }] : []), { part: G, material: GLASS }, { part: N, material: { ...GLASS, name: 'window' } }]
  if (!fine) return l
  return [...l, { part: W, material: WHITE }, { part: L, material: { ...LINE, floodlight: lit(1) } }, { part: A, material: { ...GOLD, floodlight: lit(0.8) } }, { part: O, material: OAK }, { part: ST, material: STEP }]
}
/** Strokes of the letters in a cell 0.7 wide and 1 high. */
const GLYPH: Record<string, number[][]> = {
  К: [[0, 0, 0, 1], [0, 0.45, 0.55, 1], [0.1, 0.55, 0.6, 0]], И: [[0, 0, 0, 1], [0.6, 0, 0.6, 1], [0, 0.05, 0.6, 0.95]], І: [[0.1, 0, 0.1, 1]], Ї: [[0.15, 0, 0.15, 0.82], [0, 0.95, 0.08, 0.95], [0.22, 0.95, 0.3, 0.95]], В: [[0, 0, 0, 1], [0, 0.95, 0.4, 0.95], [0.45, 0.95, 0.45, 0.55], [0, 0.52, 0.5, 0.52], [0.55, 0.5, 0.55, 0.05], [0, 0.05, 0.55, 0.05]],
  С: [[0.55, 0.9, 0.15, 0.95], [0.05, 0.85, 0.05, 0.15], [0.15, 0.05, 0.55, 0.1]], Ь: [[0, 0, 0, 1], [0, 0.52, 0.45, 0.52], [0.5, 0.5, 0.5, 0.05], [0, 0.05, 0.5, 0.05]], Й: [[0, 0, 0, 0.85], [0.6, 0, 0.6, 0.85], [0, 0.05, 0.6, 0.8], [0.18, 0.97, 0.42, 0.97]], Н: [[0, 0, 0, 1], [0.6, 0, 0.6, 1], [0, 0.5, 0.6, 0.5]], А: [[0, 0, 0.32, 1], [0.32, 1, 0.64, 0], [0.12, 0.3, 0.52, 0.3]], Ц: [[0, 0.05, 0, 1], [0.55, 0.05, 0.55, 1], [0, 0.05, 0.68, 0.05], [0.68, 0.1, 0.68, -0.15]],
  О: [[0.1, 0.05, 0.5, 0.05], [0.6, 0.15, 0.6, 0.85], [0.5, 0.95, 0.1, 0.95], [0, 0.85, 0, 0.15]], Л: [[0, 0.03, 0.2, 0.95], [0.15, 0.95, 0.6, 0.95], [0.6, 0, 0.6, 1]], У: [[0, 1, 0.32, 0.4], [0.64, 1, 0.2, 0]], Е: [[0, 0, 0, 1], [0, 0.95, 0.5, 0.95], [0, 0.52, 0.42, 0.52], [0, 0.05, 0.5, 0.05]], Р: [[0, 0, 0, 1], [0, 0.95, 0.5, 0.95], [0.5, 0.95, 0.5, 0.5], [0, 0.48, 0.5, 0.48]], Т: [[0.3, 0, 0.3, 1], [0, 0.95, 0.6, 0.95]], М: [[0, 0, 0.05, 1], [0.05, 1, 0.35, 0.2], [0.35, 0.2, 0.65, 1], [0.65, 1, 0.7, 0]], Ш: [[0, 0, 0, 1], [0.4, 0, 0.4, 1], [0.8, 0, 0.8, 1], [0, 0.05, 0.8, 0.05]], Ч: [[0, 1, 0, 0.5], [0, 0.48, 0.5, 0.48], [0.5, 0, 0.5, 1]],
  1: [[0.15, 0, 0.3, 1], [0.05, 0.75, 0.3, 1]], 8: [[0.05, 0.05, 0.5, 0.05], [0.5, 0.05, 0.5, 0.5], [0.05, 0.5, 0.05, 0.05], [0.05, 0.5, 0.5, 0.5], [0.1, 0.5, 0.1, 0.95], [0.5, 0.5, 0.5, 0.95], [0.1, 0.95, 0.5, 0.95]], 3: [[0.05, 0.95, 0.5, 0.95], [0.5, 0.95, 0.25, 0.55], [0.25, 0.55, 0.5, 0.45], [0.5, 0.45, 0.45, 0.05], [0.45, 0.05, 0.05, 0.05]], 4: [[0.4, 0, 0.4, 1], [0.4, 1, 0, 0.35], [0, 0.35, 0.6, 0.35]],
}
/** Gilt letters on a plane, centred on u; `width` stretches the line to its measured length. */
function text(p: Part, P: Plane, s: string, u: number, z: number, h: number, d: number, width?: number) {
  const adv = (c: string) => (c === ' ' ? 0.5 : Math.max(...GLYPH[c].flatMap((q) => [q[0], q[2]])) + 0.3), W = [...s].reduce((t, c) => t + adv(c), -0.3), k = width ? width / (W * h) : 1, e = 0.075
  let x = -W / 2
  for (const c of s) { if (c !== ' ') for (const [a, b, q, r] of GLYPH[c]) { const l = Math.hypot(q - a, r - b), nx = (-(r - b) / l) * e, nz = ((q - a) / l) * e, f = (i: number, j: number) => on(P, u + (x + i) * h * k, z + j * h, d + 0.07); p.quad(f(a - nx, b - nz), f(q - nx, r - nz), f(q + nx, r + nz), f(a + nx, b + nz)) } x += adv(c) }
}

if (import.meta.main) for (const fine of [false, true]) {
  const l = model(fine)
  if (process.env.RAW) { const { writeGlb } = await import('./mesh'), u = l.filter((p) => p.part.triangles), g = writeGlb('raw', u); await Bun.write(`${process.env.RAW}${fine ? '.detail' : ''}.glb`, g); console.log(fine, u.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '), u.reduce((s, p) => s + p.part.triangles, 0), g.length) }
  else save('kyiv-red-university-building', 'Red University Building', l, fine)
}
