/**
 * Det Gyldne Taarn (The Golden Tower), Tivoli, Copenhagen (S&S Worldwide, 1999):
 * a drop tower, a square lattice shaft painted gold with an open onion of gilt strips
 * on top and a carriage of seats round it.
 * bun generators/copenhagen-gyldne-taarn.ts
 *
 * Frame: anchor 55.6733074 N, 12.5707277 E, OSM node 2922024387; bearing 8;
 * elevation 0.
 *
 * PUBLISHED: 63 m high, a 55 m drop, 12 riders, opened 1999, S&S Worldwide (Wikipedia da,
 * citing Tivoli; en gives 63 m too, CC BY-SA 4.0). OSM has height 70.
 *
 * MEASURED: Copenhagen_2017-04-23 shows the skyline from Frederiksberg. Its scale,
 * from the bearings of Himmelskibet and Vor Frelsers Kirke and their 80 and 90 m, puts
 * this tip at 61 to 63 m, so 63 m is the height to the tip and OSM's 70 is too much.
 * The same photo gives a shaft about 2.6 m wide. The proportions come from the long-lens view
 * from the Glyptotek (panels of 2.7 m, onion 6 m tall and 5.1 m wide, bronze plates,
 * carriage), checked in Tivoli_-_Det_Gyldne_Taarn_01 and Vertigo_&_Det_Gyldne_Taarn_2015.
 * Bearing 8 (+-4) comes from the widths of the two faces in the former.
 *
 * ESTIMATED: the four pressure tubes' size and place, the thickness of bars, the ladder's side,
 * four seats on every side (one face with four is seen; 12 riders are published, so
 * a side may have fewer), the plated foot: only a corner of it is seen, at dusk, in
 * Forlystelse_i_Tivoli, and its height of 2.2 m is a guess.
 *
 * STATE: the carriage is drawn near the top, as in three of the photographs. It is without riders.
 *
 * POSITION: OSM has only the node, and no building outline at the foot. Wikidata's point is
 * 0.8 m away but may be a copy. No photograph fixes it better; take it as good to
 * about 3 m. The nearest buildings (way 517843165, the red kiosk; way 42123621)
 * are 10 and 12 m off and stand apart: nothing is replaced.
 * LEFT OUT: fence, queue, loudspeakers, street lamp, guy wires, cables, the small
 * platform halfway up, numbers on the seats.
 *
 * TERRAIN: Mapterhorn is flat within 0.12 m under the foot; FOOT sets it on the drawn ground.
 *
 * NIGHT: after Forlystelse_i_Tivoli (dusk, 2016): warm light on the foot, fading
 * upwards, and rows of rose lamps on every second crossbar. Only the lower part is in
 * that picture; the rows above it repeat it, and the faint light on the onion is a guess.
 *
 * Photographs, all Wikimedia Commons (https://commons.wikimedia.org/wiki/...):
 *   File:Tivoli_-_Det_Gyldne_T%C3%A5rn_01.jpg (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Danemark,_Copenhague,_un_man%C3%A8ge_du_parc_d%27attractions_Tivoli,_vu_du_toit_du_Ny_Carlsberg_Glyptotek_(32385009944).jpg (Marie Thérèse Hébert & Jean Robert Thibault from Québec, Canada, CC BY-SA 2.0)
 *   File:Copenhagen_2017-04-23_(34808715382).jpg (Guillaume Baviere from Uppsala, Sweden, CC BY-SA 2.0)
 *   File:Forlystelse_i_Tivoli.jpg (Orf3us, CC BY 3.0)
 *   File:Vertigo_%26_Det_Gyldne_T%C3%A5rn_2015.jpg (bynyalcin, CC BY 3.0)
 *   File:Tivoli_Amusement_Park,_Copenhagen,_Denmark_(pingnews)_(6610854505).jpg (pingnews.com, CC BY-SA 2.0)
 *   File:Copenhagen_2015-04-04_(17110654661).jpg (Guillaume Baviere from Copenhagen, Denmark, CC BY-SA 2.0)
 *   File:Tivoli_-_Det_Gyldne_T%C3%A5rn.jpg (Leif Jørgensen, CC BY-SA 4.0)
 *   File:Copenhagen_2014-04-09_(13793208745).jpg (Guillaume Baviere from Copenhagen, Denmark, CC BY-SA 2.0)
 *   File:Copenhagen_2015-04-04_(16923752200).jpg (Guillaume Baviere from Copenhagen, Denmark, CC BY-SA 2.0)
 *   File:Cph_Rollercoaster_1024.jpg (Mare44, CC BY-SA 4.0)
 *   File:Det_Gyldne_T%C3%A5rn_i_Tivoli.jpg (Orf3us, CC BY 3.0)
 *   File:K%C3%B8benhavn_231.jpg (FrDr, CC BY-SA 4.0)
 *   File:Vertigo_%26_Det_Gyldne_T%C3%A5rn.jpg (Guillaume Baviere from Copenhagen, Denmark, CC BY-SA 2.0)
 *   File:Copenhagen_2014-04-09_(13827989483).jpg (Guillaume Baviere from Copenhagen, Denmark, CC BY-SA 2.0)
 *   File:Copenhagen_2015-04-04_(16488881964).jpg (Guillaume Baviere from Copenhagen, Denmark, CC BY-SA 2.0)
 *   File:Copenhagen_2015-04-04_(16898616947).jpg (Guillaume Baviere from Copenhagen, Denmark, CC BY-SA 2.0)
 *   File:Tivoli_Amusement_Park,_Copenhagen,_Denmark_(pingnews)_(6610847651).jpg (pingnews.com, CC BY-SA 2.0)
 *   File:Tivoli_Amusement_Park,_Copenhagen,_Denmark_(pingnews)_(6610850017).jpg (pingnews.com, CC BY-SA 2.0)
 *   File:Tivoli_Amusement_Park,_Copenhagen,_Denmark_(pingnews)_(6610853335).jpg (pingnews.com, CC BY-SA 2.0)
 *   File:Tivoli_Amusement_Park,_Copenhagen,_Denmark_(pingnews)_(6610855185).jpg (pingnews.com, CC BY-SA 2.0)
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { type XY, face, ship } from './copenhagen-rosenborg'

const BEARING = 8
/** The foot stands this far over y = 0; see TERRAIN in the header. */
const FOOT = 0.35
const TOP = 57, TIP = 63, H = 1.325 // lattice top, tip, half the shaft's width
const N = 21, STEP = TOP / N // the lattice's panels
const CAR = 48.8 // underside of the carriage
const CUTS = [-FOOT, 2.2, 8, 14, 20, TOP + 0.15]

const SIDES: [XY, XY][] = [[[1, 0], [0, -1]], [[0, 1], [1, 0]], [[-1, 0], [0, 1]], [[0, -1], [-1, 0]]] // along, out
const at = (s: number, u: number, d: number, z: number): V3 => { const [t, n] = SIDES[s]; return [t[0] * u + n[0] * d, t[1] * u + n[1] * d, z] }

/** A square bar between two points: four sides, ends open unless capped. */
function bar(p: Part, a: V3, b: V3, w: number, caps = false) {
  const t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...t), h = Math.hypot(t[0], t[1])
  const s: V3 = h < 1e-3 ? [w / 2, 0, 0] : [(-t[1] / h) * (w / 2), (t[0] / h) * (w / 2), 0]
  const r: V3 = [(t[1] * s[2] - t[2] * s[1]) / l, (t[2] * s[0] - t[0] * s[2]) / l, (t[0] * s[1] - t[1] * s[0]) / l]
  const c = (q: V3): V3[] => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [q[0] + s[0] * i + r[0] * j, q[1] + s[1] * i + r[1] * j, q[2] + s[2] * i + r[2] * j] as V3)
  const A = c(a), B = c(b)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    face(p, [A[i], A[j], B[j], B[i]], [0, 1, 2].map((k) => (A[i][k] + A[j][k]) / 2 - a[k]) as V3)
  }
  if (caps) { face(p, A, [-t[0], -t[1], -t[2]]); face(p, B, t as V3) }
}
/** A closed box in a side's frame: u0..u1 along, d0..d1 out. */
function box(p: Part, s: number, u0: number, u1: number, d0: number, d1: number, z0: number, z1: number) {
  const [t, n] = SIDES[s], q = (u: number, d: number, z: number) => at(s, u, d, z)
  face(p, [q(u0, d1, z0), q(u1, d1, z0), q(u1, d1, z1), q(u0, d1, z1)], [n[0], n[1], 0])
  face(p, [q(u0, d0, z0), q(u1, d0, z0), q(u1, d0, z1), q(u0, d0, z1)], [-n[0], -n[1], 0])
  face(p, [q(u0, d0, z0), q(u0, d1, z0), q(u0, d1, z1), q(u0, d0, z1)], [-t[0], -t[1], 0])
  face(p, [q(u1, d0, z0), q(u1, d1, z0), q(u1, d1, z1), q(u1, d0, z1)], [t[0], t[1], 0])
  face(p, [q(u0, d0, z1), q(u1, d0, z1), q(u1, d1, z1), q(u0, d1, z1)], [0, 0, 1])
  face(p, [q(u0, d0, z0), q(u1, d0, z0), q(u1, d1, z0), q(u0, d1, z0)], [0, 0, -1])
}
/** An upright tube without ends. */
function tube(p: Part, x: number, y: number, r: number, z0: number, z1: number, n: number, sg = 1) {
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * (i + 0.5)) / n, b = (2 * Math.PI * (i + 1.5)) / n, m = (a + b) / 2
    face(p, [[x + r * Math.cos(a), y + r * Math.sin(a), z0], [x + r * Math.cos(b), y + r * Math.sin(b), z0], [x + r * Math.cos(b), y + r * Math.sin(b), z1], [x + r * Math.cos(a), y + r * Math.sin(a), z1]], [sg * Math.cos(m), sg * Math.sin(m), 0])
  }
}

function build(detail: boolean) {
  const steel = new Part(), gilt = new Part(), bronze = new Part(), dark = new Part(), neon = new Part()

  // -------------------------------------------------- the lattice shaft
  const P = detail ? 0.3 : 0.4, W = detail ? 0.15 : 0.24, e = H - P / 2
  for (const i of [-1, 1]) for (const j of [-1, 1]) {
    // in lengths, so that the night light can fade up them
    for (let k = 0; k < CUTS.length - 1; k++) bar(steel, [i * e, j * e, CUTS[k]], [i * e, j * e, CUTS[k + 1]], P)
    face(steel, [[i * e - P / 2, j * e - P / 2, TOP + 0.15], [i * e + P / 2, j * e - P / 2, TOP + 0.15], [i * e + P / 2, j * e + P / 2, TOP + 0.15], [i * e - P / 2, j * e + P / 2, TOP + 0.15]], [0, 0, 1])
    // the four pressure tubes in its core
    for (let k = 0; k < CUTS.length - 1; k++) tube(steel, i * 0.42, j * 0.42, 0.25, CUTS[k], Math.min(CUTS[k + 1], 52.4), detail ? 8 : 4)
  }
  for (let s = 0; s < 4; s++) for (let k = 0; k < N; k++) {
    const z = (k + 1) * STEP, d = H - W / 2 - 0.02, r = e - P / 2
    bar(steel, at(s, -r, d, z - W / 2), at(s, r, d, z - W / 2), W)
    // one diagonal to a panel, turning at each crossbar; mirrored on neighbouring sides
    const g = (k + s) % 2 ? 1 : -1
    if (k > 0 || !detail) bar(steel, at(s, -g * r, d, z - STEP), at(s, g * r, d, z - W), W * 0.95)
    // the rose lamps on every second crossbar
    if (k % 2 === 1 && k < N - 1) {
      if (detail) for (let q = -4; q <= 4; q++) box(neon, s, q * 0.23 - 0.03, q * 0.23 + 0.03, H - 0.03, H + 0.03, z - 0.1, z - 0.04)
      else face(neon, [at(s, -0.92, H + 0.02, z - 0.14), at(s, 0.92, H + 0.02, z - 0.14), at(s, 0.92, H + 0.02, z - 0.07), at(s, -0.92, H + 0.02, z - 0.07)], at(s, 0, 1, 0))
    }
  }
  if (detail) {
    // the ladder up one side
    for (const u of [-0.95, -0.55]) bar(steel, at(1, u, 0.95, 2.3), at(1, u, 0.95, 52.2), 0.05)
    for (let z = 2.6; z < 52; z += 0.6) bar(steel, at(1, -0.95, 0.95, z), at(1, -0.55, 0.95, z), 0.04)
  }

  // -------------------------------------------------- bronze plates in the head
  for (let s = 0; s < 4; s++) { const h = H - 0.27; face(bronze, [at(s, -h, h, 52.3), at(s, h, h, 52.3), at(s, h, h, 56.7), at(s, -h, h, 56.7)], at(s, 0, 1, 0)) }
  { const h = H - 0.27; for (const [z, g] of [[52.3, -1], [56.7, 1]]) face(bronze, [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]], [0, 0, g]) }

  // -------------------------------------------------- the open onion of gilt strips
  const prof: XY[] = detail
    ? [[57.35, 1.3], [57.7, 1.96], [58.15, 2.36], [58.7, 2.54], [59.3, 2.5], [59.85, 2.24], [60.35, 1.82], [60.8, 1.34], [61.2, 0.9], [61.7, 0.48], [62.3, 0.19], [TIP, 0.04]]
    : [[57.35, 1.3], [58.15, 2.36], [59, 2.55], [59.85, 2.24], [60.8, 1.34], [61.6, 0.5], [TIP, 0.05]]
  const ribs = 8, wide = detail ? 0.3 : 0.4, thick = detail ? 0.07 : 0.16
  for (let i = 0; i < ribs; i++) {
    const a = (Math.PI / 4) * i + Math.PI / 8, c = Math.cos(a), q = Math.sin(a)
    const pt = (r: number, z: number, t: number): V3 => [c * r - q * t, q * r + c * t, z]
    { const [z0, r0] = prof[0], t = thick / 2; face(gilt, [pt(r0, z0, -t), pt(r0, z0, t), pt(r0 - wide, z0, t), pt(r0 - wide, z0, -t)], [0, 0, -1]) }
    for (let k = 0; k < prof.length - 1; k++) {
      const [z0, r0] = prof[k], [z1, r1] = prof[k + 1], w0 = Math.min(wide, r0), w1 = Math.min(wide, r1), t = thick / 2
      face(gilt, [pt(r0, z0, -t), pt(r0, z0, t), pt(r1, z1, t), pt(r1, z1, -t)], [c * (z1 - z0), q * (z1 - z0), r0 - r1])
      face(gilt, [pt(r0 - w0, z0, -t), pt(r0 - w0, z0, t), pt(r1 - w1, z1, t), pt(r1 - w1, z1, -t)], [-c * (z1 - z0), -q * (z1 - z0), r1 - r0])
      for (const g of [-1, 1]) face(gilt, [pt(r0, z0, g * t), pt(r0 - w0, z0, g * t), pt(r1 - w1, z1, g * t), pt(r1, z1, g * t)], [-q * g, c * g, 0])
    }
  }
  // the hoops inside it, and the drum it stands on
  for (const [z, r] of detail ? [[58.6, 2.27], [59.75, 2.02], [60.6, 1.3], [61.35, 0.62]] : [[59, 2.2], [60.5, 1.4]]) {
    const n = detail ? 24 : 12, w = detail ? 0.08 : 0.16
    for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n; bar(gilt, [r * Math.cos(a), r * Math.sin(a), z], [r * Math.cos(b), r * Math.sin(b), z], w, true) }
  }
  { const n = detail ? 20 : 10, r = 1.22; tube(gilt, 0, 0, r, TOP - 0.05, 57.5, n); tube(gilt, 0, 0, r - 0.1, TOP - 0.05, 57.5, n, -1)
    for (let i = 0; i < n; i++) { const a = (2 * Math.PI * (i + 0.5)) / n, b = (2 * Math.PI * (i + 1.5)) / n, c = (k: number, m: number): V3 => [k * Math.cos(m), k * Math.sin(m), 57.5]; for (const g of [-1, 1]) face(gilt, [c(r, a), c(r, b), c(r - 0.1, b), c(r - 0.1, a)].map(([x, y]) => [x, y, g > 0 ? 57.5 : TOP - 0.05] as V3), [0, 0, g]) } }
  if (detail) {
    // stays from the tip to the drum, and the cameras on the four posts
    for (let i = 0; i < 4; i++) { const a = (Math.PI / 2) * i; bar(gilt, [1.15 * Math.cos(a), 1.15 * Math.sin(a), 57.5], [0.02 * Math.cos(a), 0.02 * Math.sin(a), 62.4], 0.03) }
    for (const i of [-1, 1]) for (const j of [-1, 1]) { const c: V3 = [i * e, j * e, 0]; bar(dark, [c[0], c[1], TOP + 0.15], [c[0], c[1], TOP + 0.32], 0.3, true) }
  }

  // -------------------------------------------------- the carriage: an eight-cornered frame with four seats a side
  const S = 1.78, U = 1.2, w = detail ? 0.1 : 0.2
  const ring = (z: number, p: Part, t: number) => { for (let s = 0; s < 4; s++) { bar(p, at(s, -U, S, z), at(s, U, S, z), t, true); bar(p, at(s, U, S, z), at((s + 1) % 4, -U, S, z), t, true) } }
  for (const z of detail ? [CAR + 0.05, CAR + 0.95, CAR + 2.2, CAR + 3.3, CAR + 4.2] : [CAR + 0.05, CAR + 2.2, CAR + 4.2]) ring(z, steel, w)
  for (let s = 0; s < 4; s++) {
    for (const u of [-U, U]) bar(steel, at(s, u, S, CAR), at(s, u, S, CAR + 4.2), w, true)
    if (detail) {
      bar(steel, at(s, -U, S, CAR + 3.3), at(s, -0.15, S, CAR + 2.2), 0.08); bar(steel, at(s, U, S, CAR + 3.3), at(s, 0.15, S, CAR + 2.2), 0.08)
      for (const u of [-0.45, 0.45]) bar(steel, at(s, u, S, CAR + 3.3), at(s, u * 1.7, S, CAR + 1), 0.07)
      // arms that run on the posts
      for (const u of [-1, 1]) for (const z of [CAR + 0.2, CAR + 4]) bar(steel, at(s, u, H, z), at(s, u, S, z), 0.09, true)
    }
    // plate behind the seats, then the seats
    box(steel, s, -U, U, S, S + 0.08, CAR - 0.05, CAR + 0.5)
    if (detail) for (let k = 0; k < 4; k++) {
      const u = -0.9 + k * 0.6
      box(dark, s, u - 0.22, u + 0.22, S + 0.08, S + 0.32, CAR - 0.1, CAR + 1); box(dark, s, u - 0.22, u + 0.22, S + 0.32, S + 0.78, CAR - 0.05, CAR + 0.4)
      for (const g of [-0.17, 0.17]) bar(dark, at(s, u + g, S + 0.3, CAR + 1.1), at(s, u + g, S + 0.6, CAR + 0.5), 0.09, true)
    }
    else { box(dark, s, -U, U, S + 0.08, S + 0.32, CAR - 0.1, CAR + 1); box(dark, s, -U, U, S + 0.32, S + 0.75, CAR - 0.05, CAR + 0.4) }
  }

  // -------------------------------------------------- the plated foot
  for (let s = 0; s < 4; s++) {
    const h = 1.62, z = 2.2
    face(steel, [at(s, -h, h, -FOOT), at(s, h, h, -FOOT), at(s, h, h, z), at(s, -h, h, z)], at(s, 0, 1, 0))
    face(steel, [at(s, -h, h, z), at(s, h, h, z), at(s, 0, 0, z)], [0, 0, 1])
    if (detail) {
      for (const u of [-0.54, 0.54]) box(bronze, s, u - 0.02, u + 0.02, h, h + 0.015, 0, z - 0.1)
      box(steel, s, -h - 0.05, h + 0.05, h - 0.02, h + 0.06, z - 0.1, z + 0.04)
    }
  }

  for (const p of [steel, gilt, bronze, dark, neon]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT
  // Night: warm light from the foot, gone a third of the way up, with a trace above.
  const wash = ([, , z]: V3) => Math.max(0.1, Math.min(0.9, 1 - (z - FOOT - 2) / 18))
  ship('Det Gyldne Taarn', detail ? 'copenhagen-gyldne-taarn.detail' : 'copenhagen-gyldne-taarn', [
    { part: steel, material: { ...finish('taarn-gold-paint', 0xbfa455), floodlight: wash } },
    { part: gilt, material: { ...finish('taarn-gilt', 0xe3bf58), floodlight: () => 0.1 } },
    { part: bronze, material: finish('taarn-bronze', 0x654a3e) },
    { part: dark, material: finish('taarn-seats', 0x34373c) },
    { part: neon, material: finish('neon-taarn-rose', 0xe0759c) },
  ], { bearing: BEARING, osm: 'node/2922024387', height: TIP }, detail ? 40000 : 5000, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
