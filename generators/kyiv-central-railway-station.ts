/**
 * Kyiv-Pasazhyrskyi, the Central Station building on Vokzalna Square (Oleksandr Verbytskyi with Pavlo Alyoshyn, 1927-32): a tall hall
 * with a parabolic window in each gable, two long wings under mansard roofs, a low pavilion at each end, a round-ended entrance canopy.
 * Coarse and detail model from one set of measures.
 *
 * FRAME. Origin: centroid of OSM way 182584465, 30.489395 E 50.440425 N. In the code +x runs along the front to the right as seen from
 * the square, +y into the building (compass 228.9, the bearing). Heights in the code are over the square; LIFT is added at the end.
 *
 * LIFT 9.7: the map's ground (Mapterhorn) has a hump under this building that is not there: 16 to 17 m over the lowest ground at the
 * middle of the front and behind the left wing, 8 m at the right end. Photos show a level square. The building therefore stands on a
 * plain light grey base, so that no door is buried; most of it shows at the right-hand (north-west) end.
 *
 * SCOPE. OSM way 182584465 with its parts 691716422 (hall) and 1415646363 (canopy). Left out as separate structures: the concourse over the
 * tracks (way 37559779) and the platform roof behind (way 1415646365), the South Station (way 165774319), the suburban station, kiosks.
 *
 * SOURCES. Plan: OpenStreetMap (ODbL). Photos, Wikimedia Commons:
 *  - "Вокзал залізничний. Вид з готелю "Експрес"", Педагог Світлана, 2016, CC BY-SA 4.0 (front from afar: nearly all measures)
 *  - "Вокзал залізничний 5" and "6", Волтарс, CC BY-SA 4.0 2015 (front, close); "Київ-Пасажирський DSC 5417",
 *    Posterrr, 2013, CC BY-SA 4.0 (left wing)
 *  - "Київський вокзал 07", Kon v ant, 2024, CC BY-SA 4.0 (right end); "Kyiv - Railway Stations",
 *    Віктор Полянко, 2013, CC BY-SA 3.0 (left end and roofs, from above)
 *  - "2018-07-10 Aerial photograph of Solomianka Raion 2", Maksym Kozlenko, CC BY-SA 4.0 (rear, small)
 *  - "Центральний вокзал", Wlados1991, 2025, CC0 (newest state: no video screen before the window)
 *  - "Вокзал у м. Київ 02", Skype87, 2019, CC BY-SA 4.0, and "Вокзал залізничний 15", Antonina Vyshnevska, 2017, CC BY-SA 4.0 (night)
 *
 * MEASURED in the first photo, scaled by the OSM length of 178.9 m, good to about 0.4 m: gable 36.2 m, window 20.6 m wide and 20.8 m
 * high, wing eaves 17.7 m, pavilion eaves 15.2 m, all bays and openings of the front. OSM gives 37 m for the hall, which fits. OSM draws
 * the hall 39.4 m wide; the photos give 36.8 m, used here. ESTIMATED: ridges, depth of mouldings, place of the end walls' windows,
 * the porch under the canopy. The REAR is seen only from about 800 m: the gable window, two rows of windows and the small vents are
 * there, their number and sizes are estimated, the ground floor behind platform roofs is left plain.
 * LEFT OUT: the video screen (gone), lamps, railings and ladders on the roofs, air conditioners, kiosks.
 *
 * Architects: https://uk.wikipedia.org/wiki/Київ-Пасажирський
 *
 * NIGHT: front floodlit, letters lit, spots under the canopy. The light was golden in 2017 and blue-violet in the 2019 photo; the model
 * uses the map's one warm floodlight colour.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { FLOODLIGHT, PALETTE, finish } from './palette'
import { block, lathe, on, plate, save, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

type P2 = [number, number]
const LIFT = 9.7
const HALL = 18.4, GF = -28.1, GB = 24.7 // the hall: half width, front and rear gable
const WF = -16.8, WB = 23, WX = 72.3, EAVE = 17.7, BRK = 21.5, RIDGE = 24.4, MID = 3.1 // the wings
const SX = 77.5, SF = -17.4, STOP = 18 // the slit-window strips
const PX = 89.4, PF = -15, PB = 12.2, PE = 15.2 // the end pavilions
const CZ = 5, CU = 3.75, CX = 20.3 // the entrance canopy
const BAYS = [29.5, 37.5, 45.5, 53.5, 61.5], PILA = [25.5, 33.5, 41.5, 49.5, 57.5, 65.5]
const GABLE: P2[] = [[0, 36.2], [12.1, 27.7], [12.7, 27.4], [13.6, 24.6], [14.8, 21.5], [15.6, 19.9], [16.4, 18.95], [17.4, 18.5], [HALL, 18.45]]
const CROWN: P2[] = [[0, 32], [12.1, 26.9], [13.1, 24.4], [14.3, 21.3], [15.1, 19.7], [16, 18.7], [17.8, 18.4]]

const STONE = finish('station-stone', 0xbcb4a5, 0.9), JOINT = finish('station-joint', 0xccc5b6, 0.9), ROOF = finish('station-roof', 0x4f4e50, 0.75)
const WHITE = finish('station-white', 0xe4e1d8, 0.8), GREEN = finish('station-letters', 0x2c8a63, 0.6), BASE = finish('station-base', 0xb4b4b1, 0.95)
const FRAME = finish('station-bronze', 0x6e543b, 0.6), DARK = finish('station-dark', 0x3c3a3a, 0.7)
const BLUE = finish('station-flag-blue', 0x2c66b8, 0.8), GOLD = finish('station-flag-gold', 0xf0cb3c, 0.8)

const FR = (y: number): Plane => ({ o: [0, y, 0], u: [1, 0, 0], n: [0, -1, 0] }), BK = (y: number): Plane => ({ o: [0, y, 0], u: [-1, 0, 0], n: [0, 1, 0] })
const SIDE = (s: number, x: number): Plane => ({ o: [s * x, 0, 0], u: [0, s, 0], n: [s, 0, 0] }) // u = s * y
const iv = (a: number, b: number, s: number): P2 => (s > 0 ? [a, b] : [-b, -a])

/** Letters as strokes in a box one high. */
const FONT: Record<string, P2[][]> = {
  В: [[[0, 0], [0, 1], [0.6, 1], [0.72, 0.87], [0.72, 0.65], [0.6, 0.52], [0, 0.52]], [[0.6, 0.52], [0.8, 0.38], [0.8, 0.14], [0.66, 0], [0, 0]]],
  О: [[[0.18, 0], [0, 0.18], [0, 0.82], [0.18, 1], [0.62, 1], [0.8, 0.82], [0.8, 0.18], [0.62, 0], [0.18, 0]]],
  К: [[[0, 0], [0, 1]], [[0.75, 1], [0, 0.42]], [[0.25, 0.6], [0.8, 0]]], З: [[[0, 0.84], [0.16, 1], [0.6, 1], [0.74, 0.86], [0.74, 0.66], [0.6, 0.52], [0.3, 0.52]], [[0.6, 0.52], [0.78, 0.38], [0.78, 0.15], [0.62, 0], [0.16, 0], [0, 0.16]]],
  А: [[[0, 0], [0.42, 1], [0.84, 0]], [[0.16, 0.33], [0.68, 0.33]]], Л: [[[0, 0], [0.12, 0.1], [0.3, 1], [0.8, 1], [0.8, 0]]],
  Ц: [[[0, 1], [0, 0], [0.82, 0], [0.82, -0.2]], [[0.66, 1], [0.66, 0]]], Е: [[[0.66, 1], [0, 1], [0, 0], [0.66, 0]], [[0, 0.5], [0.56, 0.5]]],
  Н: [[[0, 0], [0, 1]], [[0.7, 0], [0.7, 1]], [[0, 0.5], [0.7, 0.5]]], Т: [[[0, 1], [0.76, 1]], [[0.38, 1], [0.38, 0]]], Р: [[[0, 0], [0, 1], [0.68, 1], [0.68, 0.46], [0, 0.46]]],
  Ь: [[[0, 1], [0, 0], [0.68, 0], [0.68, 0.54], [0, 0.54]]], И: [[[0, 1], [0, 0], [0.7, 1], [0.7, 0]]], Й: [[[0, 1], [0, 0], [0.7, 1], [0.7, 0]], [[0.18, 1.22], [0.52, 1.22]]],
}

function station(fine: boolean) {
  const S = new Part(), J = new Part(), R = new Part(), W = new Part(), G = new Part(), L = new Part(), B = new Part(), F = new Part(), K = new Part(), FB = new Part(), FG = new Part(), N = new Part()
  /** A quad or triangle turned so that it looks towards `h`. */
  const poly = (p: Part, h: V3, ...v: V3[]) => {
    const a = v[0], b = v[1], c = v[2], e: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f: V3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const d = (e[1] * f[2] - e[2] * f[1]) * h[0] + (e[2] * f[0] - e[0] * f[2]) * h[1] + (e[0] * f[1] - e[1] * f[0]) * h[2], q = d < 0 ? [...v].reverse() : v
    if (q.length === 3) p.tri(q[0], q[1], q[2]); else p.quad(q[0], q[1], q[2], q[3])
  }
  const rect = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d: number) => p.quad(on(P, u0, z0, d), on(P, u1, z0, d), on(P, u1, z1, d), on(P, u0, z1, d))
  /** A moulding along a plane: steps [out, z] from below. */
  const mould = (p: Part, P: Plane, u0: number, u1: number, st: P2[], ends = true) => {
    for (let i = 0; i < st.length - 1; i++) p.quad(on(P, u0, st[i][1], st[i][0]), on(P, u1, st[i][1], st[i][0]), on(P, u1, st[i + 1][1], st[i + 1][0]), on(P, u0, st[i + 1][1], st[i + 1][0]))
    if (ends) for (let i = 1; i < st.length - 1; i++) { p.tri(on(P, u1, st[0][1]), on(P, u1, st[i + 1][1], st[i + 1][0]), on(P, u1, st[i][1], st[i][0])); p.tri(on(P, u0, st[0][1]), on(P, u0, st[i][1], st[i][0]), on(P, u0, st[i + 1][1], st[i + 1][0])) }
  }
  /** Joints of the stone facing, in broken bond. */
  const joints = (P: Plane, u0: number, u1: number, z0: number, z1: number, avoid: [number, number, number, number][] = [], d = 0.065) => {
    if (!fine) return
    const n = Math.round((z1 - z0) / 1.05), h = (z1 - z0) / n, m = Math.max(2, Math.round((u1 - u0) / 1.9)), w = (u1 - u0) / m, e = 0.035
    for (let i = 0; i <= n; i++) {
      const z = z0 + i * h; let at = u0
      for (const [a, b] of [...avoid.filter((q) => z > q[2] - 0.1 && z < q[3] + 0.1).map((q) => [q[0], q[1]]).sort((p, q) => p[0] - q[0]), [u1, u1]]) { if (a - at > 0.1) rect(J, P, at, a, z - e, z + e, d); at = b }
      if (i < n) for (let k = i % 2 ? 0.5 : 0; k <= m; k++) { const u = u0 + k * w; if (!avoid.some((q) => u > q[0] - 0.1 && u < q[1] + 0.1 && z + h > q[2] - 0.1 && z < q[3] + 0.1)) rect(J, P, u - e, u + e, z + e, z + h - e, d) }
    }
  }
  /** One stroke of a letter or sign on a plane. */
  const stroke = (p: Part, P: Plane, pts: P2[], w: number, d0: number, d1: number, solid = false) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = ((b[0] - a[0]) / l) * w / 2, z = ((b[1] - a[1]) / l) * w / 2
      const q: P2[] = [[a[0] - x + z, a[1] - z - x], [b[0] + x + z, b[1] + z - x], [b[0] + x - z, b[1] + z + x], [a[0] - x - z, a[1] - z + x]]
      if (fine) plate(p, P, q, d0, d1); else p.quad(...(q.map((c) => on(P, ...c, d1)) as [V3, V3, V3, V3]))
      if (solid) p.quad(...([...q].reverse().map((c) => on(P, ...c, d0)) as [V3, V3, V3, V3]))
    }
  }

  // ===== the hall's two gables with their parabolic windows
  const gable = (P: Plane, a: number, H: number, sill: number, front: boolean) => {
    const n = fine ? 32 : 12, arc = (o: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * (1 - i / n), e = 2 / 2.2, c = Math.cos(t); return [Math.sign(c) * (a + o) * Math.abs(c) ** e, sill + (H + o) * Math.max(0, Math.sin(t)) ** e] as P2 })
    const at = (u: number) => sill + H * Math.max(0, 1 - Math.abs(u / a) ** 2.2) ** (1 / 2.2), outline: P2[] = [...[...GABLE].reverse(), ...GABLE.slice(1).map(([x, z]) => [-x, z] as P2)]
    const steps = fine ? [1.8, 1.35, 0.9, 0.45, 0] : [1.8, 0.9, 0], dd = 1.2 / (steps.length - 1), rings = steps.map(arc)
    const r0 = rings[0], face: P2[] = [[-HALL, sill], ...r0, [HALL, sill], ...outline]
    for (let i = 0, q = face; i < 1; i++) plate(S, P, q.filter((c, k) => k === 0 || Math.hypot(c[0] - q[k - 1][0], c[1] - q[k - 1][1]) > 1e-6), 0, 0)
    rings.forEach((r, k) => { const d = -k * dd; for (let i = 0; i < n; i++) { // each step of the arch: its reveal, then its flat band
      if (k < rings.length - 1) S.quad(on(P, ...r[i], d - dd), on(P, ...r[i + 1], d - dd), on(P, ...r[i + 1], d), on(P, ...r[i], d))
      if (k) { const q = rings[k - 1]; S.quad(on(P, ...r[i], d), on(P, ...r[i + 1], d), on(P, ...q[i + 1], d), on(P, ...q[i], d)) }
    } })
    const g = rings[rings.length - 1]; for (let i = 0; i < n; i++) { const [p, q] = [g[i], g[i + 1]]; if (i === 0) G.tri(on(P, p[0], sill, -1.2), on(P, q[0], sill, -1.2), on(P, ...q, -1.2)); else if (i === n - 1) G.tri(on(P, p[0], sill, -1.2), on(P, q[0], sill, -1.2), on(P, ...p, -1.2)); else G.quad(on(P, p[0], sill, -1.2), on(P, q[0], sill, -1.2), on(P, ...q, -1.2), on(P, ...p, -1.2)) }
    S.quad(on(P, -a - 1.8, sill, 0), on(P, a + 1.8, sill, 0), on(P, a + 1.8, sill, -1.2), on(P, -a - 1.8, sill, -1.2))
    for (const u of [-0.617, -0.214, 0.214, 0.617].map((k) => k * a)) { const w = 0.36; if (fine) { S.quad(on(P, u - w, sill, -0.5), on(P, u + w, sill, -0.5), on(P, u + w, at(u + w), -0.5), on(P, u - w, at(u - w), -0.5)); S.quad(on(P, u - w, sill, -1.2), on(P, u - w, sill, -0.5), on(P, u - w, at(u - w), -0.5), on(P, u - w, at(u - w), -1.2)); S.quad(on(P, u + w, sill, -0.5), on(P, u + w, sill, -1.2), on(P, u + w, at(u + w), -1.2), on(P, u + w, at(u + w), -0.5)); S.quad(on(P, u - w, at(u - w), -0.5), on(P, u + w, at(u + w), -0.5), on(P, u + w, at(u + w), -1.2), on(P, u - w, at(u - w), -1.2)) } else rect(S, P, u - w, u + w, sill, at(u) - 0.1, -1.1) }
    if (fine) { // glazing bars
      for (let z = sill + 0.72; z < sill + H - 0.5; z += 0.74) { const h = a * (1 - ((z - sill) / H) ** 2.2) ** (1 / 2.2) - 0.05; rect(F, P, -h, h, z - 0.035, z + 0.035, -1.13) }
      for (let k = -8; k <= 8; k++) { const u = (k * a) / 9; if ([0.214, 0.617].some((m) => Math.abs(Math.abs(u) - m * a) < 0.45)) continue; rect(F, P, u - 0.03, u + 0.03, sill, at(u) - 0.05, -1.13) }
    }
    // the parapet: its edge, its back over the roof
    outline.forEach((p, i) => { if (i === outline.length - 1) return; const q = outline[i + 1]; S.quad(on(P, ...p, 0), on(P, ...q, 0), on(P, ...q, -1.2), on(P, ...p, -1.2)) })
    const Q = front ? BK(GF + 1.2) : FR(GB - 1.2); for (const s of [-1, 1]) for (let i = 0; i < GABLE.length - 2; i++) { const p = GABLE[i], q = GABLE[i + 1], c = (u: number) => { for (let k = 1; k < CROWN.length; k++) if (u <= CROWN[k][0]) { const [m, l] = [CROWN[k - 1], CROWN[k]]; return m[1] + ((l[1] - m[1]) * (u - m[0])) / (l[0] - m[0]) } return 18.4 }; poly(S, Q.n, on(Q, s * p[0], c(p[0]) - 0.4), on(Q, s * q[0], c(q[0]) - 0.4), on(Q, s * q[0], q[1]), on(Q, s * p[0], p[1])) }
    if (fine) outline.forEach((p, i) => { if (i === outline.length - 1) return; const q = outline[i + 1], k = 0.16; W.quad(on(P, p[0], p[1] - k, 0.08), on(P, p[0], p[1], 0.08), on(P, q[0], q[1], 0.08), on(P, q[0], q[1] - k, 0.08)); W.quad(on(P, p[0], p[1], 0.08), on(P, p[0], p[1], 0), on(P, q[0], q[1], 0), on(P, q[0], q[1], 0.08)); W.quad(on(P, q[0], q[1] - k, 0.08), on(P, q[0], q[1] - k, 0), on(P, p[0], p[1] - k, 0), on(P, p[0], p[1] - k, 0.08)) })
  }
  const P = FR(GF), SILL = 5.9
  gable(P, 10.3, 20.8, SILL, true); gable(BK(GB), 8.6, 17.4, 9, false)
  // below the windows
  wall(S, P, -HALL, HALL, 0, SILL, [-9, -5.4, -1.8, 1.8, 5.4, 9].map((u) => ({ u, w: 2.5, sill: 0, top: 3, head: 'flat', fill: fine ? F : G, depth: 0.3, frame: { w: 0.2, out: 0.08, part: S } }) as Hole), fine)
  rect(S, BK(GB), -HALL, HALL, 0, 9, 0)
  for (const s of [-1, 1]) { // stepped shoulders, vents, slot windows
    const [a, b] = iv(12.6, HALL, s), [a1, b1] = iv(12.9, HALL, s), c = s * 15.4
    block(S, P, a, b, SILL, 17.6, 0, 0.35); block(S, P, a1, b1, SILL, 15.3, 0.35, 0.75)
    if (fine) { block(S, P, a - 0.1, b + 0.1, 17.45, 17.65, 0.3, 0.5); block(S, P, a1 - 0.1, b1 + 0.1, 15.15, 15.35, 0.7, 0.9) }
    joints(P, a1 + 0.1, b1 - 0.1, SILL + 0.1, 15, [[c - 1.3, c + 1.3, SILL, 15.3]], 0.815)
    block(W, P, c - 1.15, c + 1.15, 6, 12.3, 0.75, 0.95); for (let i = 0; i < 5; i++) rect(G, P, c - 0.72, c + 0.72, 6.5 + i * 1.16, 7.16 + i * 1.16, 1.02)
    const v: P2 = [c, GF - 0.75]; lathe(K, v, [[0.72, 12.9], [0.72, 15.1]], fine ? 12 : 6, true); lathe(S, v, [[0.95, 15.1], [0.95, 15.4], [0, 15.4]], fine ? 12 : 6, true); lathe(S, v, [[0, 12.6], [0.85, 12.6], [0.85, 12.9], [0, 12.9]], fine ? 12 : 6, true)
    if (fine) for (let i = 0; i < 7; i++) lathe(S, v, [[0.72, 13 + i * 0.3], [0.86, 13.06 + i * 0.3], [0.86, 13.14 + i * 0.3], [0.72, 13.2 + i * 0.3]], 12, true)
    // the hall's flank walls
    for (const [y0, y1] of [[GF, WF], [WB, GB]]) { const Q = SIDE(s, HALL), [u0, u1] = iv(y0, y1, s); rect(S, Q, u0, u1, 0, 18.45, 0); if (y0 === GF) { mould(S, Q, u0, u1, [[0, 16.5], [0.16, 16.6], [0.16, 16.85], [0, 16.95]]); joints(Q, u0 + 0.1, u1 - 0.1, 5.6, 16.3) } mould(S, Q, u0, u1, [[0, 17.9], [0.3, 18.1], [0.3, 18.45], [-0.8, 18.45]]) }
  }
  // the clock, letters, trident and flag
  {
    const c = 16.7, d = -0.35, n = fine ? 24 : 10, pt = (r: number, i: number): P2 => [r * Math.sin((i * 2 * Math.PI) / n), c + r * Math.cos((i * 2 * Math.PI) / n)]
    for (let i = 0; i < n; i++) { const a = pt(1.15, i), b = pt(1.15, i + 1), e = pt(1.4, i), f = pt(1.4, i + 1); W.quad(on(P, ...b, d), on(P, ...a, d), on(P, ...e, d), on(P, ...f, d)); if (fine) { W.quad(on(P, ...e, d), on(P, ...e, d - 0.15), on(P, ...f, d - 0.15), on(P, ...f, d)); W.quad(on(P, ...a, d - 0.15), on(P, ...a, d), on(P, ...b, d), on(P, ...b, d - 0.15)) } }
    if (fine) {
      for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, k = (r: number): P2 => [r * Math.sin(a), c + r * Math.cos(a)]; stroke(W, P, [k(1.1), k(1.55)], i % 3 ? 0.16 : 0.24, d - 0.1, d + 0.06) }
      stroke(W, P, [[0, c], [0.62, c + 0.3]], 0.16, d - 0.05, d + 0.12); stroke(W, P, [[0, c], [-0.15, c - 1]], 0.12, d - 0.05, d + 0.19)
      for (const s of [-1, 1]) block(K, P, ...iv(1.2, 1.9, s), c - 0.06, c + 0.06, d - 0.2, d - 0.08)
      block(K, P, -1.2, 1.2, c - 0.04, c + 0.04, d - 0.2, d - 0.08)
    }
    const word = 'ВОКЗАЛ', e = 2 / 2.2, h = 1.65
    Array.from(word).forEach((ch, i) => { // it follows the arch
      const x = -5.75 + i * 2.3, A = 12.35, H = 22.9, z = SILL + H * (1 - (Math.abs(x) / A) ** 2.2) ** (1 / 2.2), z2 = SILL + H * (1 - (Math.abs(x + 0.05) / A) ** 2.2) ** (1 / 2.2), t = Math.atan2(z2 - z, 0.05)
      for (const l of FONT[ch]) stroke(L, P, l.map(([u, v]) => [x + (u - 0.4) * h * Math.cos(t) - v * h * Math.sin(t), z + (u - 0.4) * h * Math.sin(t) + v * h * Math.cos(t)] as P2), 0.36, 0, 0.2)
    }); void e
    const z = 31.9; for (const l of [[[-0.85, 2.5], [-0.85, 0.75], [0, 0.55], [0.85, 0.75], [0.85, 2.5]], [[0, 2.6], [0, 0]], ...(fine ? [[[-0.85, 2.4], [-0.35, 1.5], [-0.3, 0.1], [0, 0], [0.3, 0.1], [0.35, 1.5], [0.85, 2.4]]] : [])] as P2[][]) stroke(K, P, l.map(([u, v]) => [u, v + z] as P2), fine ? 0.2 : 0.3, 0, 0.14)
    const f: P2 = [0, GF + 0.6]; lathe(K, f, [[fine ? 0.08 : 0.12, 36], [0.05, 41.4], [0, 41.4]], fine ? 6 : 4)
    if (fine) for (const [p, a, b] of [[FB, 40.3, 41], [FG, 39.6, 40.3]] as [Part, number, number][]) { const Q = FR(GF + 0.6); block(p, Q, 0.05, 2.2, a, b, -0.04, 0.04); rect(p, BK(GF + 0.64), -2.2, -0.05, a, b, 0) }
  }
  // the hall roof
  {
    const y0 = GF + 1, y1 = GB - 1
    for (const s of [-1, 1]) {
      for (let i = 0; i < CROWN.length - 1; i++) { if (!fine && i === 4) continue; const a = CROWN[i], b = !fine && i === 3 ? CROWN[5] : CROWN[i + 1]; poly(R, [s * 0.5, 0, 1], [s * a[0], y0, a[1]], [s * a[0], y1, a[1]], [s * b[0], y1, b[1]], [s * b[0], y0, b[1]]) }
      if (fine) {
        const e = (c: P2): V3[] => [-2.4, -1.9].map((y) => [s * (c[0] + (c[0] ? 0.18 : 0)), y, c[1] + 0.14] as V3); for (let i = 0; i < CROWN.length - 1; i++) { const [a, b] = [CROWN[i], CROWN[i + 1]], [A, B] = [e(a), e(b)]; poly(R, [s * 0.5, 0, 1], A[0], A[1], B[1], B[0]); poly(R, [0, -1, 0], A[0], B[0], [s * b[0], -2.4, b[1]], [s * a[0], -2.4, a[1]]); poly(R, [0, 1, 0], A[1], B[1], [s * b[0], -1.9, b[1]], [s * a[0], -1.9, a[1]]) } // the raised joint halfway
        for (const y of [-21.5, -12.5, 8.5, 18]) { const Q = SIDE(s, 14.3), u = s * y; block(R, Q, u - 0.5, u + 0.5, 22.4, 23.7, -1.2, 0.15); rect(K, Q, u - 0.36, u + 0.36, 22.55, 23.5, 0.22) }
      }
    }
  }

  // ===== wings, strips and end pavilions
  for (const s of [-1, 1]) {
    const Q = FR(WF), [w0, w1] = iv(HALL, WX, s), A = (x: number[]) => x.map((v) => s * v)
    const portal = (u: number, w: number): Hole => ({ u, w, sill: 0, top: 3.9, head: 'flat', fill: G, depth: 0.35, frame: { w: 0.4, out: 0.16, part: W }, bars: { v: w > 4 ? 3 : 1, h: 2, part: W } })
    wall(S, Q, w0, w1, 0, 5.5, [portal(s * 22.5, 2.3), portal(s * 69.1, 4.6), ...A(BAYS).map((u) => ({ u, w: 5.3, sill: 0, top: 3.95, fill: G, depth: 0.5, frame: { w: 0.45, out: 0.14, part: W }, bars: { v: 3, h: 1, part: F } }) as Hole)], fine, 5)
    if (!fine) for (const u of A(BAYS)) for (let i = 0; i < 6; i++) { const e = (r: number, k: number): V3 => on(Q, u + r * Math.cos((k * Math.PI) / 6), 1.3 + r * Math.sin((k * Math.PI) / 6), 0.14); W.quad(e(2.65, i), e(3.1, i), e(3.1, i + 1), e(2.65, i + 1)) }
    wall(S, Q, w0, w1, 5.5, EAVE - 0.6, A(BAYS).map((u) => ({ u, w: 5.8, sill: 5.85, top: 14.7, head: 'flat', fill: G, depth: 0.55, bars: { v: 0, h: 9, part: F } }) as Hole), fine)
    for (const u of A(BAYS)) { for (const k of [-0.98, 0.98]) if (fine) block(S, Q, u + k - 0.26, u + k + 0.26, 5.85, 14.7, -0.55, -0.15, false); else rect(S, Q, u + k - 0.26, u + k + 0.26, 5.85, 14.7, 0.15); if (fine) block(S, Q, u - 3.2, u + 3.2, 5.55, 5.85, 0, 0.22) }
    for (const u of A(PILA)) { block(S, Q, u - 0.65, u + 0.65, 0, EAVE - 0.6, 0, 0.35, false); if (fine && Math.abs(Math.abs(u) - 45.5) > 15) block(K, Q, u - s * 0.95 - 0.09, u - s * 0.95 + 0.09, 0.3, EAVE - 0.5, -0.05, 0.29, false) }
    for (const [a, b] of [[HALL + 0.1, 24.2], [66.3, WX - 0.1]]) joints(Q, ...iv(a, b, s), 5.8, 16.6)
    mould(S, Q, w0, w1, [[0, EAVE - 0.6], [0.45, EAVE - 0.5], [0.45, EAVE], [0.35, EAVE + 0.02]])
    // rear of the wing
    const Z = BK(WB), [r0, r1] = iv(HALL, WX, -s), two = (sill: number, top: number) => A(BAYS).map((u) => -u).flatMap((u) => [-1.5, 1.5].map((k) => ({ u: u + k, w: 2.2, sill, top, head: 'flat', fill: G, depth: 0.25, bars: { v: 1, h: 2, part: F } }) as Hole))
    wall(S, Z, r0, r1, 0, 9.6, two(5.6, 8.4), fine); wall(S, Z, r0, r1, 9.6, EAVE - 0.6, two(11.2, 14.4), fine); mould(S, Z, r0, r1, [[0, EAVE - 0.6], [0.45, EAVE - 0.5], [0.45, EAVE], [0.35, EAVE + 0.02]])
    // the mansard, a stone wall closing its end, three half-round dormers
    const pr: P2[] = [[WF - 0.35, EAVE], [WF + 2.2, BRK], [MID, RIDGE], [WB - 2.2, BRK], [WB + 0.35, EAVE]], sl = (RIDGE - BRK) / (MID - WF - 2.2)
    for (let i = 0; i < 4; i++) { const [a, b] = [pr[i], pr[i + 1]]; poly(R, [0, i < 2 ? -1 : 1, 1], [s * 13, a[0], a[1]], [s * WX, a[0], a[1]], [s * WX, b[0], b[1]], [s * 13, b[0], b[1]]) }
    const E = SIDE(s, WX + 0.5), end: P2[] = [[WF, 12], [WB, 12], [WB + 0.35, EAVE], [WB - 2.1, BRK + 0.35], [MID, RIDGE + 0.35], [WF + 2.1, BRK + 0.35], [WF - 0.35, EAVE]].map(([y, z]) => [s * y, z] as P2)
    plate(S, E, end, -0.5, 0, S); if (s > 0) plate(R, E, [[WF - 0.3, EAVE], [WB + 0.3, EAVE], [WB - 2.1, BRK + 0.33], [MID, RIDGE + 0.33], [WF + 2.1, BRK + 0.33]], 0, 0.07) /* the right-hand end is clad in the roof's dark sheet */; const I: Plane = { o: E.o, u: [-E.u[0], -E.u[1], 0], n: [-E.n[0], 0, 0] }; for (let i = 2; i < 6; i++) { const [a, b] = [end[i], end[i + 1]]; poly(S, I.n, on(E, a[0], a[1] - 0.6, -0.5), on(E, b[0], b[1] - 0.6, -0.5), on(E, ...b, -0.5), on(E, ...a, -0.5)) }
    poly(S, I.n, on(E, s * WB, 12, -0.5), on(E, s * WB, EAVE - 0.5, -0.5), on(E, s * (WB + 0.32), EAVE - 0.5, -0.5)) // its back where it runs past the rear wall
    rect(S, E, ...iv(PB, WB, s), 0, 12, 0); poly(S, [0, 1, 0], [s * WX, WB, 0], [s * (WX + 0.5), WB, 0], [s * (WX + 0.5), WB, 12], [s * WX, WB, 12])
    for (const x of A([29.4, 45.3, 61.2])) { const k = fine ? 10 : 4, y = WF + 2, pt = (i: number): P2 => [x - 2.4 * Math.cos((i * Math.PI) / k), BRK - 0.1 + 1.75 * Math.sin((i * Math.PI) / k)]
      for (let i = 0; i < k; i++) { const [a, b] = [pt(i), pt(i + 1)], bk = (z: number) => WF + 2.2 + Math.max(0, z - BRK) / sl + 0.3; poly(K, [0, -1, 0], [x, y, BRK - 0.1], [a[0], y, a[1]], [b[0], y, b[1]]); poly(R, [(a[0] + b[0]) / 2 - x, 0, 1], [a[0], y, a[1]], [b[0], y, b[1]], [b[0], bk(b[1]), b[1]], [a[0], bk(a[1]), a[1]]) }
      if (fine) for (let i = 1; i < 6; i++) { const u = x - 2.4 + i * 0.8, h = 1.75 * Math.sqrt(1 - ((u - x) / 2.4) ** 2); rect(R, FR(y), u - 0.05, u + 0.05, BRK - 0.1, BRK - 0.15 + h, 0.07) } }
    if (fine) for (const [z, n] of [[18.9, 5], [22.3, 4]] as P2[]) for (let i = 0; i < n; i++) { // small vents on the rear slopes
      const u = -s * (HALL + 4 + ((i + 0.5) * 47) / n), y = z < BRK ? WB + 0.35 - ((z - EAVE) / (BRK - EAVE)) * 2.55 : WB - 2.2 - (z - BRK) / sl, H = BK(y + 0.25); block(K, H, u - 0.6, u + 0.6, z - 0.1, z + (z < BRK ? 0.75 : 0.5), z < BRK ? -1 : -3.5, 0)
    }
    // the strip with the slit window
    const T = FR(SF), [t0, t1] = iv(WX, SX, s), tu = s * 75.6
    if (fine) { wall(S, T, t0, t1, 0, 3.3, [{ u: tu, w: 1.3, sill: 0, top: 2.5, head: 'flat', fill: F, depth: 0.3, frame: { w: 0.25, out: 0.1, part: W } }], true); wall(S, T, t0, t1, 3.3, STOP, [{ u: tu, w: 1, sill: 3.8, top: 14.8, head: 'flat', fill: G, depth: 0.35, bars: { v: 0, h: 9, part: F } }], true); block(K, T, tu - 1.4, tu + 1.4, 3, 3.3, 0, 0.9); joints(T, t0 + 0.1, t1 - 0.1, 3.6, 15.7, [[tu - 0.6, tu + 0.6, 3.6, 15]]) } else wall(S, T, t0, t1, 0, STOP, [{ u: tu, w: 1, sill: 3.8, top: 14.8, head: 'flat', fill: G }], false)
    for (const k of [1, -1]) poly(S, [k * s, 0, 0], [s * (k > 0 ? SX : WX), SF, k > 0 ? 0 : 0], [s * (k > 0 ? SX : WX), -11, k > 0 ? 0 : 0], [s * (k > 0 ? SX : WX), -11, STOP], [s * (k > 0 ? SX : WX), SF, STOP])
    S.quad([t0, SF, STOP], [t1, SF, STOP], [t1, -11, STOP], [t0, -11, STOP]); poly(S, [0, 1, 0], [s * WX, -11, 15], [s * SX, -11, 15], [s * SX, -11, STOP], [s * WX, -11, STOP])
    // the end pavilion
    const cols = A([79.3, 82.6, 86]), rows: [number, number, number][] = [[0, 0.9, 3.3], [4.6, 5.7, 8.4], [9.4, 10.3, 12.9]], tops = [4.6, 9.4, PE - 0.5]
    const win = (u: number, w: number, sill: number, top: number): Hole => ({ u, w, sill, top, head: 'flat', fill: G, depth: 0.25, bars: { v: 1, h: top - sill > 2.3 ? 2 : 1, part: F } })
    for (const [V, m, x0] of [[FR(PF), 1, SX], [BK(PB), -1, WX]] as [Plane, number, number][]) { const [a, b] = iv(x0, PX, s * m); rows.forEach(([z0, sill, top], i) => wall(S, V, a, b, z0, tops[i], cols.map((u) => win(u * m, 1.75, sill, top)), fine)); mould(S, V, a, b, [[0, PE - 0.5], [0.35, PE - 0.4], [0.35, PE]]); if (fine && m > 0) for (const u of [80.95, 84.3]) block(S, V, s * u - 0.45, s * u + 0.45, 4.5, PE - 0.5, 0, 0.16, false) }
    const V = SIDE(s, PX), [a, b] = iv(PF, PB, s), up = A([-5.3, -1.5, 0.7, 4.3]), mid = A([-7.4, -5.2, -1.5, 0.7, 4.3, 6.4])
    rect(S, V, a, b, 0, 4.6, 0); wall(S, V, a, b, 4.6, 9.4, mid.map((u) => win(u, 1.6, 5.7, 8.4)), fine); wall(S, V, a, b, 9.4, PE - 0.5, up.map((u) => win(u, 1.5, 10.5, 12.8)), fine); mould(S, V, a - 0.35, b + 0.35, [[0, PE - 0.5], [0.35, PE - 0.4], [0.35, PE]])
    joints(V, a + 0.1, b - 0.1, 1, 14.4, [...mid.map((u) => [u - 0.9, u + 0.9, 5.6, 8.5] as [number, number, number, number]), ...up.map((u) => [u - 0.85, u + 0.85, 10.4, 12.9] as [number, number, number, number])])
    const o = 0.35, i = 1.1, zt = 17.9, c: V3[] = [[s * WX, PF - o, PE], [s * (PX + o), PF - o, PE], [s * (PX + o), PB + o, PE], [s * WX, PB + o, PE]], t: V3[] = [[s * WX, PF + i, zt], [s * (PX - i), PF + i, zt], [s * (PX - i), PB - i, zt], [s * WX, PB - i, zt]], ap: V3 = [s * WX, -1.4, 21.4]
    for (let k = 0; k < 3; k++) { const h: V3 = k === 0 ? [0, -1, 1] : k === 1 ? [s, 0, 1] : [0, 1, 1]; poly(R, h, c[k], c[k + 1], t[k + 1], t[k]); poly(R, h, t[k], t[k + 1], ap) }
    const dorm = (Y: Plane, u: number, w: number) => { block(W, Y, u - w / 2, u + w / 2, 15.9, 17.35, -1.2, 0.05); rect(G, Y, u - w / 2 + 0.22, u + w / 2 - 0.22, 16.15, 17.1, 0.12); if (fine) block(R, Y, u - w / 2 - 0.12, u + w / 2 + 0.12, 17.35, 17.5, -1.3, 0.25) }
    for (const u of cols) dorm(FR(PF), u, 2); for (const u of A([-6.3, -2.2, 1.9, 5.9])) dorm(V, u, 2.2)
  }

  // ===== the entrance canopy with its two round-ended rooms
  {
    const half: P2[] = [[13.3, -36], [16, -35], [18.3, -33], [19.8, -30.5], [CX, -28], [CX, WF]], ins = (k: number): P2[] => half.map(([x, y], i) => i === 5 ? [x - k, y] : [x - k * Math.min(1, i / 3), y + k * Math.max(0, 1 - i / 4)])
    const rim: P2[] = [...[...half].reverse().map(([x, y]) => [-x, y] as P2), ...half]
    const band = (p: Part, l: P2[], z0: number, z1: number) => { for (let i = 0; i < l.length - 1; i++) { const [a, b] = [l[i], l[i + 1]]; p.quad([...a, z0], [...b, z0], [...b, z1], [...a, z1]) } }
    const flat = (p: Part, l: P2[], z: number, up: boolean) => { for (let i = 0; i < l.length / 2 - 1; i++) { const m = l.length - 1 - i, q: V3[] = [[...l[i], z], [...l[i + 1], z], [...l[m - 1], z], [...l[m], z]]; poly(p, [0, 0, up ? 1 : -1], ...q) } }
    band(W, rim, CU, 4.75); flat(W, rim, CU, false)
    const lip = rim.map(([x, y], i) => { const k = i < 6 ? -1 : 1, [u, v] = ins(-0.2)[i < 6 ? 5 - i : i - 6]; void x; void y; return [k * u, v] as P2 }); band(K, lip, 4.75, CZ); flat(K, lip, CZ, true); for (let i = 0; i < rim.length - 1; i++) poly(K, [0, 0, -1], [...rim[i], 4.75], [...rim[i + 1], 4.75], [...lip[i + 1], 4.75], [...lip[i], 4.75])
    for (const s of [-1, 1]) {
      const w = ins(0.7).map(([x, y]) => [s * x, y] as P2), l = s > 0 ? w : [...w].reverse()
      for (let i = 0; i < l.length - 1; i++) { const [a, b] = [l[i], l[i + 1]], n = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / n, (b[1] - a[1]) / n, 0], Q: Plane = { o: [...a, 0], u, n: [u[1], -u[0], 0] }, long = n > 6, hs: Hole[] = (long ? [n * 0.17, n * 0.5, n * 0.83] : [n / 2]).map((c) => ({ u: c, w: long ? 2.6 : n - 0.7, sill: 0.9, top: 3.1, head: 'flat', fill: G, depth: 0.2, bars: { v: 1, h: 0, part: F } })); wall(S, Q, 0, n, 0, CU, hs, fine) }
      poly(S, [-s, 0, 0], [s * 13.3, GF, 0], [s * 13.3, -35.3, 0], [s * 13.3, -35.3, CU], [s * 13.3, GF, CU])
    }
    flat(B, rim.slice(1, -1), 0.07, true); band(B, rim, 0, 0.07); for (const s of [-1, 1]) poly(B, [0, 0, 1], [s * 19.4, -28, 0.07], [s * CX, -28, 0.07], [s * CX, WF, 0.07], [s * 19.4, WF, 0.07]) // the floor
    if (fine) for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { const x = (i - 4) * 2.9, y = -34.6 + j * 2.4, r = 0.2; N.quad([x - r, y + r, CU - 0.065], [x + r, y + r, CU - 0.065], [x + r, y - r, CU - 0.065], [x - r, y - r, CU - 0.065]) }
    const Y = FR(-35.7), h = 1.05; Array.from('ЦЕНТРАЛЬНИЙ').forEach((ch, i) => { const x = -6.9 + i * 1.24; if (!fine) return; for (const l of FONT[ch]) stroke(L, Y, l.map(([u, v]) => [x + u * h, CZ + 0.42 + v * h] as P2), 0.2, -0.1, 0.1, true) })
    if (fine) { const r = CZ + 0.16; block(K, Y, -7.1, 6.6, r - 0.17, r + 0.03, -0.03, 0.03); BKrail(K, r) } else plate(L, Y, [[-6.9, CZ], [6.4, CZ], [6.4, CZ + 1.1], [-6.9, CZ + 1.1]], -0.1, 0.1)
    function BKrail(p: Part, r: number) { rect(p, BK(-35.67), -6.6, 7.1, r - 0.17, r + 0.03, 0) }
    if (!fine) rect(L, BK(-35.6), -6.4, 6.9, CZ, CZ + 1.1, 0)
  }

  // ===== the bare base down to the map's lowest ground
  {
    const h: P2[] = [[0, -36], [13.3, -36], [16, -35], [18.3, -33], [19.8, -30.5], [CX, -28], [CX, WF], [WX, WF], [WX, SF], [SX, SF], [SX, PF], [PX, PF], [PX, PB], [WX + 0.5, PB], [WX + 0.5, WB], [HALL, WB], [HALL, GB], [0, GB]]
    const l = [...h, ...h.slice(1, -1).reverse().map(([x, y]) => [-x, y] as P2)]
    l.forEach((a, i) => { const b = l[(i + 1) % l.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 14)); for (let k = 0; k < n; k++) { const e = (t: number): P2 => [a[0] + ((b[0] - a[0]) * t) / n, a[1] + ((b[1] - a[1]) * t) / n]; B.quad([...e(k), -LIFT], [...e(k + 1), -LIFT], [...e(k + 1), 0], [...e(k), 0]) } })
  }

  // night: floodlights before the front; the rear and the ends stay dark
  const wash = (k: number): MaterialSpec['floodlight'] => (p, n) => { const z = p[2] - LIFT; return z < 4 ? 0 : n[1] < -0.5 ? k * (p[1] < GF + 1 ? 1 : 0.75) : Math.abs(n[0]) > 0.5 && p[1] < WF && Math.abs(p[0]) < 20 ? k * 0.5 : n[1] < -0.1 ? k * 0.5 : 0 }
  const parts: { part: Part; material: MaterialSpec }[] = [{ part: S, material: { ...STONE, floodlight: wash(1) } }, { part: R, material: ROOF }, { part: G, material: { ...PALETTE.window, name: 'glass', color: 0x454749 } }, { part: W, material: WHITE }, { part: B, material: BASE }, { part: L, material: { ...GREEN, floodlight: () => 1 } }]
  if (fine) parts.push({ part: J, material: { ...JOINT, floodlight: wash(1) } }, { part: F, material: FRAME }, { part: K, material: DARK }, { part: N, material: FLOODLIGHT }, { part: FB, material: BLUE }, { part: FG, material: GOLD })
  else for (const k of ['pos', 'nrm', 'uv'] as const) R[k].push(...K[k]) // few dark parts: in the roof's colour
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return parts
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-central-railway-station', 'Kyiv-Pasazhyrskyi Central Station', station(fine), fine)
