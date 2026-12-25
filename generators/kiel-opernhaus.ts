/**
 * Opernhaus Kiel, Germany. Heinrich Seeling, 1905-1907; rebuilt after the war 1950-1953 with plain roofs
 * and a taller stage tower; black glass workshop annex by Werner Kallmorgen, from 1972.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-opernhaus.glb and
 * models/kiel-opernhaus.detail.glb. The wall and window helpers come from kiel-rathaus.ts.
 *
 * Frame: bearing 227.2, so the entrance front towards the Kleiner Kiel faces local -y (true north-east),
 * the long side on the Rathausplatz local -x and the annex +x. Authored with the origin at 10.13312, 54.32309
 * (OX, OY move it to the outline's centroid). Heights are above the lowest ground, about 2 m above sea level.
 *
 * Sources
 * - LoD2, DGM1 and DOP20, GeoBasis-DE/LVermGeo SH, CC-BY-4.0, https://www.schleswig-holstein.de/LVERMGEOSH/ :
 *   measured. Outline, eaves (18.0, wings 18.4, stage tower 31.0), ridges, side strips and annex (19.3).
 * - OpenStreetMap way 18921257 and its building parts, ODbL-1.0, https://www.openstreetmap.org/way/18921257
 * - Wikipedia "Opernhaus Kiel", CC-BY-SA-4.0, https://de.wikipedia.org/wiki/Opernhaus_Kiel : history. Published.
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>), for facades, colours and night:
 *   "OpernhausKiel-msu-1057.jpg" and "Town hall of Kiel-2026-09-msu-121211-.jpg" Matthias Suessen, CC BY-SA 4.0;
 *   "Opernhaus Kiel im Streiflicht.jpg" DYVER, CC BY-SA 4.0; "KielOpernhausVomRathausplatz001.jpg" Sipalius,
 *   CC BY-SA 4.0; "Kiel Opera House.JPG" Robert Schediwy, CC BY-SA 4.0; "2020-12-09 - Kieler Opernhaus bei Nacht.jpg"
 *   Fabian Horst, CC BY-SA 4.0; "2019-09-11 Luftbildaufnahmen Kieler Foerde Hiroshima Park Sonnenaufgang-02.jpg"
 *   Ichwarsnur, CC BY-SA 4.0; "Am Opernhaus (21) (53677581865).jpg", "Am Opernhaus (30) (53679954965).jpg",
 *   "Am Opernhaus (34) (53679849084).jpg", "Im Hiroshima-Park (02) (18714304395).jpg" Ruediger Stehn, CC BY-SA 2.0.
 *
 * Measured from the photos against LoD2: storeys and window axes of the square side and the entrance front.
 * Estimated: the yard side (storeys as on the square side, its portal and four dark arched doors from "Am Opernhaus (34)"),
 * the rear front (one oblique photo), window rhythm of the annex, all relief depths. Left out: the posters
 * on the front, handrails, lamps and signs, and the joints of the black glass.
 * The sill of the doors is 0.5 m higher than measured (2.85), because the map's ground swells
 *   under the stairs; for the same reason six risers are drawn instead of about ten.
 * Doubt: the parapet over the entrance is set at 19.0 from the photos; LoD2 has 18.0 for the roof behind it.
 */
import { PALETTE, finish } from './palette'
import type { MaterialSpec, V3 } from './mesh'
import { Face, Kit, write, type Hole, type P2 } from './kiel-rathaus'

const OX = 2.13, OY = -1.8
const EAVE = 18, T = 'stone'

/** The entrance front is lit from the steps, strongest on the portal. */
const floodlight = (p: V3, n: V3) => (n[1] < -0.7 && p[1] + OY < -38.6 && p[2] < 19.2 ? (p[2] < 8 ? 0.95 : 0.95 - (0.45 * (p[2] - 8)) / 11) : 0)
const MATS: Record<string, MaterialSpec> = {
  brick: { ...finish('kiel-opera-brick', 0xb4654d), floodlight },
  stone: { ...finish('kiel-sandstone', 0xdccdb0), floodlight },
  tile: finish('kiel-orange-tile', 0xc2603f),
  dark: finish('kiel-black-glass', 0x4a4f57, 0.6),
  window: PALETTE.window,
  entrance: { ...PALETTE.entrance, color: 0x80502f },
}

type Rows = [number, number][]

function build(detail: boolean) {
  const k = new Kit(OX, OY, detail)
  const win = (us: number[], w: number, rows: Rows, v = 1, merge = 1): Hole[] => rows.flatMap(([z0, z1]) => {
    if (detail || merge < 2) return us.map((u) => ({ u0: u - w / 2, u1: u + w / 2, z0, z1, depth: 0.28, bars: [v === 1 && w > 1 ? 2 : v, z1 - z0 > 1.7 ? [0.6] : z1 - z0 > 1 ? [0.5] : []] as [number, number[]], bar: T }))
    const out: Hole[] = []
    for (let i = 0; i < us.length; i += merge) { const g = us.slice(i, i + merge); out.push({ u0: Math.min(...g) - w / 2, u1: Math.max(...g) + w / 2, z0, z1 }) }
    return out
  })
  const arched = (us: number[], w: number, z0: number, z1: number, back = 'window', depth = 0.35, seg = 6): Hole[] => us.map((u) => ({ u0: u - w / 2, u1: u + w / 2, z0, z1, rise: w / 2, depth, back, seg: detail ? seg : 4, bars: back === 'window' ? [1, [0.5]] as [number, number[]] : undefined, bar: T, cut: back !== 'window' }))
  // courses run past a corner by their own depth, so no end lies in the next wall's plane
  const run = (f: Face, u0: number, u1: number, z0: number, z1: number, d: number, skip: string) => f.block(T, u0 === 0 ? -d : u0, u1 === f.L ? u1 + d : u1, z0, z1, d, 0, skip)
  const band = (f: Face, z: number, h = 0.2, d = 0.12, u0 = 0, u1 = f.L) => run(f, u0, u1, z - h / 2, z + h / 2, detail ? d : Math.max(d, 0.2), 'b')
  /** The cornices all round: the big one over the second floor and the thin one over it. */
  const belts = (f: Face, u0 = 0, u1 = f.L, all = true, foot = 1) => {
    band(f, 7.55, 0.3, 0.22, u0, u1)
    if (detail) { run(f, u0, u1, 14.05, 14.35, 0.25, 'bt'); run(f, u0, u1, 14.35, 14.7, 0.5, 'b'); band(f, 13.5, 0.2, 0.08, u0, u1); band(f, 6.35, 0.2, 0.08, u0, u1); run(f, u0, u1, 0, foot, 0.1, 'bu'); if (all) band(f, 15.2, 0.16, 0.16, u0, u1) } else run(f, u0, u1, 14.15, 14.7, 0.5, 'b')
  }
  const eave = (f: Face, z = EAVE, u0 = -0.4, u1 = f.L + 0.4) => { if (detail) f.block(T, u0 + 0.2, u1 - 0.2, z - 0.75, z - 0.35, 0.2, 0, 'bt'); f.block('dark', u0, u1, z - 0.4, z, 0.4, 0, 'b') }
  const gable = (f: Face, u: number, z: number, half: number, h: number, d = 0.3, d0 = 0) => f.slab(T, [[u - half, z], [u + half, z], [u, z + h]], d, d0)
  /** A window's sandstone frame with its pediment. */
  const aedicule = (f: Face, u: number, w: number, z0: number, z1: number, d0 = 0) => {
    gable(f, u, z1 + 0.2, w / 2 + 0.42, 0.8, d0 + 0.32, d0)
    if (detail) { for (const s of [-1, 1]) f.block(T, u + s * (w / 2 + 0.13) - 0.13, u + s * (w / 2 + 0.13) + 0.13, z0, z1, d0 + 0.14, d0, 'bt'); f.block(T, u - w / 2 - 0.3, u + w / 2 + 0.3, z1, z1 + 0.2, d0 + 0.2, d0, 'bt') }
  }
  const tile = (...p: V3[]) => k.poly('tile', p)

  // ---- the house: both long sides
  const xl = -23.8, xr = 5.2, y0 = -39.2
  const arcY = [-10.6, -14.7, -18.9, -23, -27.2], topY = Array.from({ length: 9 }, (_, i) => -28.8 + i * 2.48)
  for (const left of [true, false]) {
    const f = left ? k.face([xl, 14.2], [xl, y0]) : k.face([xr, y0], [xr, 10]), U = (y: number) => (left ? 14.2 - y : y - y0), s0 = left ? 0 : 0, e = left ? U(-8.3) : 0, g = left ? f.L : U(-8.3)
    const holes: Hole[] = [...win(topY.map(U), 1.1, [[15.45, 16.9]], 1, 3)]
    for (const y of arcY) holes.push({ u0: U(y) - 1.28, u1: U(y) + 1.28, z0: 7.7, z1: 12.8, rise: 1.28, seg: detail ? 10 : 6, depth: 0.55, back: detail ? 'brick' : 'window', bars: undefined })
    holes.push(...win(arcY.slice(0, 4).map(U), 2.05, [[4.65, 6.25]], 2), ...(left ? arched(arcY.slice(1, 4).map(U), 1.35, 1.1, 2.4) : arched(arcY.slice(0, 4).map(U), 1.9, 0.6, 3.1, 'dark', 0.3, 10)))
    if (left && detail) holes.push(...win([12.2, 9.7, 7.3, 4.8, 2.4, -0.1, -2.5, -5].map(U), 1.2, [[16.3, 16.9]], 0))
    f.wall('brick', s0, f.L, 0, EAVE - 0.3, holes); eave(f, EAVE, 0, f.L); belts(f, e, g, true, left ? 1 : 0.55)
    for (const y of arcY) {
      const u = U(y)
      if (detail) {
        // the lunette, the three lights under it and their pediment, all standing in the arch
        const n = 8, a0 = Math.PI * 0.1, arc: P2[] = Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((Math.PI - 2 * a0) * i) / n; return [u + 1.16 * Math.cos(a), 11.52 + 1.16 * Math.sin(a)] })
        f.slab('window', arc, -0.45, -0.55); for (const o of [-0.4, 0.4]) f.block(T, u + o - 0.05, u + o + 0.05, 11.85, 12.5, -0.36, -0.45, 'btu')
        f.block(T, u - 1.28, u + 1.28, 11.35, 11.6, -0.25, -0.55, 'blr'); f.block(T, u - 0.6, u + 0.6, 9.75, 11.35, -0.4, -0.55, 'btu')
        f.block('window', u - 1.15, u + 1.15, 7.72, 9.5, -0.42, -0.55, 'bu'); for (const o of [-1.2, -0.5, 0.5, 1.2]) f.block(T, u + o - 0.09, u + o + 0.09, 7.7, 9.55, -0.3, -0.55, 'bu')
        for (const [a, b] of [[-0.41, 0.41], [-1.11, -0.59], [0.59, 1.11]]) f.block(T, u + a, u + b, 8.75, 8.85, -0.34, -0.42, 'blr')
        f.block(T, u - 1.28, u + 1.28, 9.55, 9.75, -0.25, -0.55, 'blr'); gable(f, u, 9.75, 0.85, 0.6, -0.15, -0.5); f.block(T, u - 0.17, u + 0.17, 12.62, 13.2, 0.2)
      } else { f.block(T, u - 1.28, u + 1.28, 9.6, 11.3, 0.12); gable(f, u, 9.7, 0.95, 0.75, 0.3, 0.1) }
      if (detail && y > -26) { f.block(T, u - 1.2, u + 1.2, 4.4, 4.65, 0.16) }
    }
    if (detail) { const q = [-8.4, ...arcY, -32.4].map(U).sort((a, b) => a - b); for (let i = 0; i + 1 < q.length; i++) band(f, 11.3, 0.18, 0.08, q[i] + (i ? 1.3 : 0), q[i + 1] - (i + 2 < q.length ? 1.3 : 0)); for (const u of arcY.slice(left ? 1 : 0, 4).map(U)) f.block(T, u - 0.17, u + 0.17, left ? 2.3 : 3, left ? 2.85 : 3.55, 0.25) }
    // the stone portal in the last bay
    { const u = U(-27.2); f.block(T, u - 1.35, u - 0.72, 0, 4, 0.3, 0, 'bu'); f.block(T, u + 0.72, u + 1.35, 0, 4, 0.3, 0, 'bu'); f.block(T, u - 1.5, u + 1.5, 3.95, 4.55, 0.5); f.wall(T, u - 0.73, u + 0.73, 0.9, 4, arched([u], 1.4, 0.95, 3.75, 'entrance', 0.2, 8), 0.24); if (detail) { f.block(T, u - 0.72, u + 0.72, 0, 0.95, 0.24, 0, 'bu'); f.block('window', u - 0.42, u + 0.42, 1.9, 2.85, 0.12, 0.04); f.block(T, u - 0.7, u + 0.7, 5.25, 6.1, 0.12) } }
    // the bay at the front corner, with its stone window
    const a = Math.min(U(-32.4), U(-37.6)), b = Math.max(U(-32.4), U(-37.6)), m = (a + b) / 2, d = 0.4
    f.wall('brick', a, b, 0, 14.4, [], d)
    for (const [u, q] of [[a, 0], [b, 1]]) q ? k.quad('brick', f.at(u, 0, d), f.at(u, 0, 0), f.at(u, 14.4, 0), f.at(u, 14.4, d)) : k.quad('brick', f.at(u, 0, 0), f.at(u, 0, d), f.at(u, 14.4, d), f.at(u, 14.4, 0))
    f.block(T, a - 0.35, b + 0.35, 14.1, 14.72, d + 0.45); band(f, 7.55, 0.3, d + 0.1, a - 0.1, b + 0.1)
    f.block(T, m - 1.65, m + 1.65, 6.35, 12.1, d + 0.16, d)
    const lights = (z0: number, z1: number) => { if (detail) for (const o of [-1.2, -0.45, 0.45, 1.2]) f.block('window', m + o - 0.28, m + o + 0.28, z0, z1, d + 0.23, d + 0.16); else f.block('window', m - 1.4, m + 1.4, z0, z1, d + 0.26, d + 0.16) }
    lights(6.6, 8.3); lights(9.6, 11.7); f.block(T, m - 1.8, m + 1.8, 11.95, 12.25, d + 0.32, d)
    if (detail) { for (const o of [-0.85, 0.85]) f.arch(T, m + o, 12.4, 0.55, 0.75, d + 0.1, 8); for (const o of [-1.9, -1.25, 1.25, 1.9]) f.block('window', m + o - 0.25, m + o + 0.25, 15.5, 16.9, 0.1); f.block(T, m - 2.3, m + 2.3, 15.3, 15.5, 0.2) }
    if (detail) f.block(T, a - 0.1, b + 0.1, 0, 1.9, d + 0.1, 0, 'bu')
    if (left) { // the cafe's porch
      const p = d + 0.9; f.wall(T, a + 0.1, b - 0.1, 0, 5.1, arched([m - 1.0, m + 1.0], 1.5, 1.2, 4.3, 'entrance', 0.35, 8), p)
      k.quad(T, f.at(a + 0.1, 0, 0), f.at(a + 0.1, 0, p), f.at(a + 0.1, 5.1, p), f.at(a + 0.1, 5.1, 0)); k.quad(T, f.at(b - 0.1, 0, p), f.at(b - 0.1, 0, 0), f.at(b - 0.1, 5.1, 0), f.at(b - 0.1, 5.1, p))
      f.block(T, a - 0.1, b + 0.1, 5.05, 5.5, p + 0.25); if (detail) for (const o of [-1, 1]) f.block('window', m + o - 0.4, m + o + 0.4, 2.1, 3.4, p - 0.27, p - 0.35)
    }
  }

  // ---- the entrance front
  const ff = k.face([xl, y0], [xr, y0]), X = (x: number) => x - xl, c = -9.3
  const flank: Hole[] = [...win([-21.95, -20.95, -19.75, -18.75].map((x) => X(x)), 0.75, [[15.45, 16.95]], 1, 2), ...win([-0.15, 0.85, 2.05, 3.05].map((x) => X(x)), 0.75, [[15.45, 16.95]], 1, 2)]
  const nicheX = [-20.4, 1.7], blind = (x: number): Hole => ({ u0: X(x) - 1.45, u1: X(x) + 1.45, z0: 7.7, z1: 12.7, rise: 1.45, seg: detail ? 12 : 6, depth: 0.2, back: 'brick' })
  ff.wall('brick', 0, X(-16.8), 0, EAVE - 0.3, [...flank.slice(0, flank.length / 2), blind(nicheX[0])]); ff.wall('brick', X(-1.7), ff.L, 0, EAVE - 0.3, [...flank.slice(flank.length / 2), blind(nicheX[1])])
  for (const [a, b] of [[0, X(-16.8)], [X(-1.7), ff.L]]) { belts(ff, a, b, true, 1.9); eave(ff, EAVE, a ? a : -0.4, a ? b + 0.4 : b) }
  if (detail) {
    for (const g of [-21.95, -19.75, -0.15, 2.05]) for (const o of [-0.5, 0.5, 1.5]) ff.block(T, X(g + o) - 0.1, X(g + o) + 0.1, 15.3, 17, 0.1, 0, 'b'); for (const g of [-20.35, 1.45]) ff.block(T, X(g) - 2.2, X(g) + 2.2, 17, 17.2, 0.16)
  }
  for (const x of nicheX) {
    const u = X(x); ff.block(T, u - 0.8, u + 0.8, 7.7, 10.3, 0.2, -0.2); gable(ff, u, 10.3, 1.0, 0.95, 0.35, -0.2)
    ff.block('dark', u - 0.45, u + 0.45, 8.6, 10.1, 0.27, 0.2)
    if (detail) { const p = ff.at(u, 0, 0.3); k.lathe(T, p[0], p[1], [[0.32, 8.6], [0.36, 9.1], [0.13, 9.25], [0.2, 9.5], [0.06, 9.75]], 7); ff.slab(T, [[u - 0.62, 6.5], [u - 0.4, 6.05], [u, 5.8], [u + 0.4, 6.05], [u + 0.62, 6.5], [u + 0.62, 7.38], [u - 0.62, 7.38]], 0.24); ff.slab(T, [[u, 6.1], [u + 0.36, 6.5], [u + 0.36, 7.15], [u - 0.36, 7.15], [u - 0.36, 6.5]], 0.32, 0.24);
      for (const [a, b] of x < c ? [[0, u - 1.47], [u + 1.47, X(-16.92)]] : [[X(-1.58), u - 1.47], [u + 1.47, ff.L]]) band(ff, 11.5, 0.2, 0.08, a, b)
      const q = x < c ? 0.75 : ff.L - 0.75; ff.block(T, q - 0.75, q + 0.75, 6.45, 7.4, 0.16); const v = x < c ? X(-17.75) : X(-0.75); ff.wall('brick', v - 0.55, v + 0.55, 3, 4.9, arched([v], 0.8, 3.1, 4.7, 'brick', 0.18, 8), 0.08); ff.block(T, v - 0.55, v + 0.55, 2.8, 3, 0.2)
      ff.block(T, u - 0.2, u + 0.2, 12.6, 13.4, 0.18) }
  }
  const px0 = -16.9, px1 = -1.6, py = -40.6, pf = k.face([px0, py], [px1, py]), V = (x: number) => x - px0, big = [c - 3.6, c, c + 3.6]
  const pairs = [-2, -1, 0, 1, 2].flatMap((i) => [c + i * 1.9 - 0.42, c + i * 1.9 + 0.42]).map(V)
  pf.wall('brick', 0, pf.L, 0, 18.7, [...big.map((x): Hole => ({ u0: V(x) - 1.25, u1: V(x) + 1.25, z0: 6.8, z1: 12.8, rise: 1.25, seg: detail ? 12 : 6, depth: 0.7, cut: true, bars: [4, [0.36]], bar: T })), ...win(pairs, 0.72, [[15.4, 16.95]], 1, 2)])
  const ps = [k.face([px0, y0 + 0.3], [px0, py]), k.face([px1, py], [px1, y0 + 0.3])]
  for (const f of [pf, ...ps]) {
    if (f !== pf) f.wall('brick', 0, f.L, 0, 18.7)
    const e = f === pf ? 0.5 : 0
    if (detail) { f.block(T, -e / 2, f.L + e / 2, 14.05, 14.35, 0.25, 0, 'bt'); band(f, 15.2, 0.16, 0.16, 0, f.L); f.block(T, 0, f.L, 17.1, 17.5, 0.25); band(f, 7.55, 0.3, 0.22, 0, f === pf ? 1.4 : f.L); if (f === pf) band(f, 7.55, 0.3, 0.22, f.L - 1.4, f.L) }
    f.block(T, -e, f.L + e, detail ? 14.35 : 14.15, 14.7, 0.5); f.block(T, -e * 0.7, f.L + e * 0.7, 18.6, 19, 0.35)
  }
  k.box('tile', px0, px1, py, y0 + 2, 18.6, 19, 'flru'); k.box('tile', px0 + 0.4, px1 - 0.4, y0, y0 + 2, 17.6, 18.9, 'tfu')
  if (detail) for (let i = -2; i <= 2; i++) for (const o of [-0.87, 0, 0.87]) pf.block(T, V(c + i * 1.9 + o) - (o ? 0.08 : 0.06), V(c + i * 1.9 + o) + (o ? 0.08 : 0.06), 15.28, 17.1, 0.1, 0, 'btu')
  if (detail) for (const x of big) {
    const u = V(x); pf.slab(T, [[u - 0.22, 12.7], [u + 0.22, 12.7], [u + 0.32, 13.2], [u + 0.2, 13.65], [u - 0.2, 13.65], [u - 0.32, 13.2]], 0.42)
    pf.block(T, u - 1.25, u + 1.25, 8.7, 8.98, -0.3, -0.7, 'blr'); for (const o of [-0.62, 0.62]) pf.block(T, u + o - 0.12, u + o + 0.12, 6.8, 8.75, -0.35, -0.7, 'btu'); pf.block('entrance', u - 0.5, u + 0.5, 6.8, 8.72, -0.5, -0.7, 'btu'); pf.block('window', u - 0.32, u + 0.32, 7.85, 8.5, -0.43, -0.5)
  }
  if (detail) for (const [a, b] of [[0, V(big[0]) - 1.27], [V(big[0]) + 1.27, V(big[1]) - 1.27], [V(big[1]) + 1.27, V(big[2]) - 1.27], [V(big[2]) + 1.27, pf.L]]) band(pf, 11.55, 0.2, 0.08, a, b)

  // ---- portal, balcony and the two statues
  const qy = -41.35, SILL = 2.85, bx0 = -15.7, bx1 = -2.9, qf = k.face([bx0, qy], [bx1, qy]), Q = (x: number) => x - bx0
  qf.wall(T, 0, qf.L, 0.6, 6.6, big.flatMap((x): Hole[] => [{ u0: Q(x) - 1.12, u1: Q(x) + 1.12, z0: SILL, z1: 5.2, depth: 0.5, back: 'entrance', cut: true }, { u0: Q(x) - 1.12, u1: Q(x) + 1.12, z0: 5.4, z1: 6.15, depth: 0.3, back: 'window', bars: [3, []], bar: T }]))
  k.box(T, bx0, bx1, qy, py + 0.1, 0.6, 6.6, 'fbtu')
  k.box(T, bx0 - 0.2, bx1 + 0.2, qy - 0.7, py + 0.1, 6.5, 6.85, 'b')
  if (detail) {
    for (const x of big) for (const s of [-1, 1]) { const u = Q(x) + s * 0.56; qf.block('entrance', u - 0.52, u + 0.52, SILL, 5.18, -0.4, -0.5, 'bu'); qf.block('window', u - 0.33, u + 0.33, 3.75, 4.95, -0.33, -0.4); qf.block('entrance', u - 0.04, u + 0.04, 3.75, 4.95, -0.26, -0.33, 'btu'); for (const z of [4.1, 4.5]) for (const t of [-1, 1]) qf.block('entrance', u + (t < 0 ? -0.33 : 0.04), u + (t < 0 ? -0.04 : 0.33), z, z + 0.08, -0.26, -0.33, 'blr') }
    // the globe lamps on their arms, one on each pier
    for (const x of [bx0 + 0.75, c - 1.8, c + 1.8, bx1 - 0.75]) { qf.block('dark', Q(x) - 0.06, Q(x) + 0.06, 4.55, 4.7, 0.75, 0.22); const p = qf.at(Q(x), 0, 0.66); k.lathe('dark', p[0], p[1], [[0.1, 4.68], [0.1, 4.85]], 6); k.lathe('window', p[0], p[1], [[0.09, 4.82], [0.2, 4.95], [0.24, 5.1], [0.2, 5.26], [0.03, 5.36]], 8) }
    for (const x of [bx0 + 0.75, c - 1.8, c + 1.8, bx1 - 0.75]) { qf.block(T, Q(x) - 0.5, Q(x) + 0.5, 0.6, 5.5, 0.22, 0, 'bu'); qf.slab(T, [[Q(x) - 0.28, 5.7], [Q(x) + 0.28, 5.7], [Q(x) + 0.28, 6.5], [Q(x) - 0.28, 6.5]], 0.5) }
    // balustrade: posts with their panels, balusters, rail
    const rf = k.face([bx0 - 0.1, qy - 0.6], [bx1 + 0.1, qy - 0.6]); rf.block(T, 0, rf.L, 7.6, 7.82, 0.04, -0.34, '')
    for (const o of [0.45, 3.35, 5.05, 7.95, 9.65, 12.55]) rf.block(T, o - 0.42, o + 0.42, 6.85, 7.62, 0, -0.3, 'tu')
    for (const [a, b] of [[0.87, 2.93], [3.77, 4.63], [5.47, 7.53], [8.37, 9.23], [10.07, 12.13]]) { const n = Math.round((b - a) / 0.36); for (let i = 0; i < n; i++) { const p = rf.at(a + ((i + 0.5) * (b - a)) / n, 0, -0.15); k.lathe(T, p[0], p[1], [[0.07, 6.85], [0.12, 7.1], [0.06, 7.62]], 5) } }
  } else k.box(T, bx0 - 0.1, bx1 + 0.1, qy - 0.6, qy - 0.25, 6.85, 7.8, 'u')
  for (const x of [bx0 + 0.45, bx1 - 0.45]) {
    k.box(T, x - 0.5, x + 0.5, py - 0.9, py + 0.1, 6.8, 8.3, 'bu')
    detail ? k.lathe(T, x, py - 0.42, [[0.4, 8.3], [0.36, 8.5], [0.3, 9.2], [0.38, 9.95], [0.34, 10.2], [0.12, 10.32], [0.19, 10.5], [0.17, 10.7], [0.04, 10.85]], 8) : k.lathe(T, x, py - 0.42, [[0.4, 8.3], [0.36, 10.1], [0.08, 10.8]], 5)
    if (detail) { gable(pf, V(x), 11.6, 0.62, 0.5, 0.55); for (const s of [-1, 1]) pf.block(T, V(x) + s * 0.4 - 0.1, V(x) + s * 0.4 + 0.1, 11.1, 11.6, 0.4, 0, 'bt') }
  }
  // the steps, spreading to three sides
  const step = (e: number, z: number): V3[] => [[-16.6 - e, py + 0.6, z], [-16.6 - e, -42.6 - e * 0.5, z], [-14.8 - e * 0.5, -43.9 - e, z], [-3.8 + e * 0.5, -43.9 - e, z], [-1.85 + e, -42.6 - e * 0.5, z], [-1.85 + e, py + 0.6, z]]
  // the map's ground swells to about 2.1 under the stairs: only the treads that stand clear of it are drawn,
  // over one plain riser down to the ground beside them
  { const n = detail ? 6 : 4, rings: V3[][] = []; for (let i = n - 1; i >= 0; i--) { const e = (i * 2.2) / (n - 1), z = SILL - (i * 0.72) / (n - 1); rings.push(step(e, i === n - 1 ? 0 : z - 0.72 / (n - 1)), step(e, z)) } k.loft(T, rings) }

  // ---- roof of the house
  const zr = 25.9, yr = -26.8, xm = -9.4, e = 0.4, el = xl - e, er = xr + e, ef = y0 - e
  tile([el, 14, EAVE], [el, ef, EAVE], [xm, yr, zr], [xm, 14, zr]); tile([el, 18.4, EAVE], [el, 13.8, EAVE], [-20.1, 13.8, 20.19], [-20.1, 18.4, 20.19])
  tile([er, ef, EAVE], [er, 14.7, EAVE], [xm, 14.7, zr], [xm, yr, zr]); tile([el, ef, EAVE], [er, ef, EAVE], [xm, yr, zr])
  if (detail) for (const x of [-12, -9.4, -6.8]) k.box('dark', x - 0.35, x + 0.35, -36.3, -34.9, 19.6, 20.9, 'u')

  // ---- side strips, left on the square and right in the yard
  const PAR = 14.9, sl = k.face([-28, 14.2], [-28, -8.3]), rowsY = Array.from({ length: 8 }, (_, i) => -5.7 + i * 2.45), SU = (y: number) => 14.2 - y, sus = rowsY.map(SU)
  sl.wall('brick', 0, sl.L, 0, PAR - 0.1, [...win(sus, 1.1, [[11.4, 12.8]], 1, 2), ...win(sus, 1.1, [[7.75, 9.2]]), ...win(sus, 1.1, [[4.45, 5.85]], 1, 2), ...arched(sus, 1.0, 1.0, 2.35)])
  belts(sl, 0, sl.L, false); for (const u of sus) { aedicule(sl, u, 1.1, 7.7, 9.2); if (detail) { sl.block(T, u - 0.3, u + 0.3, 6.65, 7.15, 0.12); sl.block(T, u - 0.13, u + 0.13, 2.25, 2.7, 0.2); sl.block(T, u - 0.65, u + 0.65, 4.3, 4.45, 0.12) } }
  if (detail) band(sl, 11.25, 0.18, 0.08)
  const sfl = k.face([-28, -8.3], [-23.6, -8.3]); sfl.wall('brick', 0, sfl.L, 0, PAR - 0.1, []); belts(sfl, 0, sfl.L, false)
  k.box(T, -28.2, -23.6, -8.5, 14.1, PAR - 0.25, PAR, 'br'); k.box('dark', -27.8, -23.6, -8.1, 14, PAR - 0.1, PAR + 0.08, 'bru')
  const sr = k.face([5, -8.4], [9.7, -8.4]); sr.wall('brick', 0, sr.L, 0, 15.2, [...win([2.5], 1.7, [[11.4, 13], [7.75, 9.3], [4.4, 5.9]], 2), { u0: 2.05, u1: 2.95, z0: 0.95, z1: 2.95, depth: 0.2, back: 'dark' }]); belts(sr, 0, sr.L, false); aedicule(sr, 2.5, 1.7, 7.7, 9.3)
  k.box(T, 5, 10.05, -8.6, 10, 15.1, 15.4, 'lb'); k.quad('brick', [9.7, -8.4, 0], [9.7, -7.9, 0], [9.7, -7.9, 15.2], [9.7, -8.4, 15.2]); k.box(T, 9.4, 11.9, -8, 22.6, 0, 15.4, 'lru'); k.box('dark', 5.1, 11.4, -8.1, 22.4, 15.2, 15.5, 'lru')

  // ---- the wings at the back and the block between them
  const WE = 18.4, wl = k.face([-29.5, 23.9], [-29.5, 14.1]), wz: Rows = [[15.7, 17.2]]
  const wing = (f: Face, h: Hole[], from = 0) => { f.wall('brick', 0, f.L, 0, WE - 0.3, h); belts(f, from, f.L); eave(f, WE) }
  wing(wl, [...win([1.9, 4.5, 7.1], 1.1, wz), ...win([2.8, 6.65], 1.1, [[11.9, 13.4], [7.8, 9.6], [4.7, 6.2]]), ...arched([2.8], 1.5, 1.1, 2.7), ...arched([6.65], 1.3, 0.95, 3.1, 'entrance', 0.3, 8)])
  for (const u of [2.8, 6.65]) aedicule(wl, u, 1.1, 7.7, 9.6)
  for (const u of [5.85, 7.45]) wl.block(T, u - 0.25, u + 0.25, 0, 3.6, 0.28, 0, 'bu'); wl.block(T, 5.3, 8, 3.55, 3.85, 0.45); gable(wl, 6.65, 3.85, 1.0, 0.75, 0.4)
  if (detail) { wl.block('window', 6.25, 7.05, 1.5, 2.6, -0.22, -0.3); band(wl, 11.6, 0.18, 0.08); wl.slab(T, [[0.2, 6.45], [1.2, 6.45], [1.2, 7.4], [0.2, 7.4]], 0.15); wl.slab(T, [[8.8, 6.45], [9.7, 6.45], [9.7, 7.4], [8.8, 7.4]], 0.15) }
  const wlf = k.face([-29.5, 14.1], [-23.6, 14.1]); wlf.wall('brick', 0, wlf.L, 0, WE - 0.3); eave(wlf, WE, -0.4, wlf.L); if (detail) f0(wlf); function f0(f: Face) { f.block(T, 0, 1.5, 14.35, 14.7, 0.5); f.block(T, 0, 1.5, 7.4, 7.7, 0.22) }
  const rl = k.face([-17.8, 23.9], [-29.5, 23.9]), rm = k.face([-1, 24.6], [-18, 24.6]), rr = k.face([9.9, 23.9], [-1.2, 23.9])
  const stair = (u: number): Hole[] => [...arched([u - 1, u, u + 1], 0.75, 11.2, 13.3), ...arched([u - 1, u, u + 1], 0.75, 8.2, 10.4)]
  wing(rl, [...win([2.2, 6, 9.6], 1.1, wz), ...stair(2.2), ...win([6, 9.6], 1.1, [[11.9, 13.2], [7.8, 9.6], [4.7, 6.2]]), ...arched([2.2], 1.4, 0.95, 3.2, 'entrance', 0.3, 8), ...arched([6, 9.6], 1.3, 1.1, 2.7)])
  wing(rr, [...win([2.2, 7.2], 1.2, wz), ...stair(8.9), ...win([2.8], 1.4, [[11.9, 13.1], [4.7, 6.4]]), ...win([2.8], 2.4, [[7.8, 10.6]], 2), ...arched([2.8], 2.6, 0.95, 2.95), ...arched([8.9], 1.4, 0.95, 3.2, 'entrance', 0.3, 8)], 0.07)
  aedicule(rl, 6, 1.1, 7.7, 9.6); aedicule(rl, 9.6, 1.1, 7.7, 9.6)
  if (detail) for (const [f, u] of [[rl, 2.2], [rr, 8.9]] as [Face, number][]) for (const o of [-1.5, -0.5, 0.5, 1.5]) f.block(T, u + o - 0.1, u + o + 0.1, 8.1, 13.4, 0.12, 0, 'b')
  rm.wall('brick', 0, rm.L, 0, 18.8, [...arched([-3, -2, -1, 0, 1, 2, 3].map((i) => 8.5 + i * 1.65), 1.05, 15.5, 17.6), ...win([4.1, 8.5, 12.9], 1.6, [[7.8, 10], [4.5, 6.2]]), ...arched([1.6, 4.1, 8.5, 12.9], 1.3, 1.1, 2.7)])
  belts(rm); eave(rm, 19.1); for (const u of [4.1, 8.5, 12.9]) { aedicule(rm, u, 1.6, 7.7, 10); if (detail) rm.block(T, u - 0.8, u + 0.8, 6.45, 7.35, 0.12) }
  for (const [a, b] of [[[-18, 24.6], [-18, 14]], [[-1, 14], [-1, 24.6]]] as [P2, P2][]) { const f = k.face(a, b); f.wall('brick', 0, f.L, 0, 18.9); eave(f, 19.1) }
  const wrx = k.face([9.9, 9.8], [9.9, 23.9]); wrx.wall('brick', 0, wrx.L, 15, WE - 0.3, win([3.5, 7, 10.5], 1.1, [[15.9, 17.3]])); eave(wrx, WE); const wrf = k.face([5, 9.8], [9.9, 9.8]); wrf.wall('brick', 0, wrf.L, 15, WE - 0.3); eave(wrf, WE, 0)
  k.face([9.9, 22.4], [9.9, 23.9]).wall('brick', 0, 1.5, 0, 15.2)
  // their roofs
  tile([-29.9, 13.7, WE], [-22, 13.7, WE], [-19, 19.1, 21.4], [-24.4, 19.1, 21.4]); tile([-29.9, 24.3, WE], [-29.9, 13.7, WE], [-24.4, 19.1, 21.4]); tile([-17.4, 24.3, WE], [-29.9, 24.3, WE], [-24.4, 19.1, 21.4], [-13.4, 19.1, 21.4])
  tile([1, 9.4, WE], [10.3, 9.4, WE], [5.4, 19.1, 21.4], [1, 19.1, 21.4]); tile([10.3, 9.4, WE], [10.3, 24.3, WE], [5.4, 19.1, 21.4]); tile([10.3, 24.3, WE], [-1.6, 24.3, WE], [-5.6, 19.1, 21.4], [5.4, 19.1, 21.4])
  k.box('tile', -20.15, 2.4, 14.5, 19.12, 18, 21.4, 'u')
  const ez = 19.1; tile([-18.4, 25, ez], [-18.4, 14.5, ez], [-9.5, 14.5, 24], [-9.5, 17.7, 24]); tile([-0.6, 14.5, ez], [-0.6, 25, ez], [-9.5, 17.7, 24], [-9.5, 14.5, 24]); tile([-0.6, 25, ez], [-18.4, 25, ez], [-9.5, 17.7, 24])

  // ---- the stage tower
  const tx0 = -20.1, tx1 = 1.9, ty0 = -4.4, ty1 = 15, TE = 31
  for (const [a, b, n] of [[[tx0, ty0], [tx1, ty0], 9], [[tx1, ty0], [tx1, ty1], 9], [[tx1, ty1], [tx0, ty1], 11], [[tx0, ty1], [tx0, ty0], 9]] as [P2, P2, number][]) {
    const f = k.face(a, b), m = f.L / 2, us = Array.from({ length: n }, (_, i) => m + (i - (n - 1) / 2) * 1.3), sides = a[0] === b[0]
    f.wall('brick', 0, f.L, 17.5, TE - 0.3, [...win(us, 0.9, [[28.15, 29.7]], 1, n), ...(sides ? [22.2, 25.4].flatMap((z) => [-3.9, 0, 3.9].map((o): Hole => ({ u0: m + o - 0.55, u1: m + o + 0.55, z0: z, z1: z + 0.55, rise: 0.54, seg: detail ? 8 : 4, depth: 0.4, back: 'dark', cut: detail }))) : [])])
    band(f, 27.6, 0.3, 0.25, -0.2, f.L + 0.2); eave(f, TE)
    if (detail) { f.block(T, us[0] - 0.75, us[n - 1] + 0.75, 29.85, 30.1, 0.16); for (let i = 0; i <= n; i++) f.block(T, m + (i - n / 2) * 1.3 - 0.16, m + (i - n / 2) * 1.3 + 0.16, 27.7, 29.85, 0.14, 0, 'btu'); if (sides) for (const z of [22.2, 25.4]) for (const o of [-3.9, 0, 3.9]) f.block(T, m + o - 0.7, m + o + 0.7, z - 0.16, z, 0.12) }
  }
  { const r = (o: number, z: number): V3[] => [[tx0 - 0.4 + o, ty0 - 0.4 + o * 0.9, z], [tx1 + 0.4 - o, ty0 - 0.4 + o * 0.9, z], [tx1 + 0.4 - o, ty1 + 0.4 - o * 0.9, z], [tx0 - 0.4 + o, ty1 + 0.4 - o * 0.9, z]]
    k.loft('tile', [r(0, TE), r(8.6, 36.7)]); const c1 = r(8.2, 36.5), c2 = r(8.2, 37), c3 = r(9.6, 37.6); k.loft('dark', [c1, c2, c3]) }

  // ---- the workshops in black glass, on a set-back base
  const A0 = 11.4, A1 = 41.1, B0 = -9.8, B1 = 24.4, AZ = 19.3, az: Rows = [[3.4, 5.1], [6.9, 8.6], [10.4, 12.1], [13.9, 15.6]]
  for (const [a, b, off] of [[[A0, B0], [A1, B0], 0], [[A1, B0], [A1, B1], 0], [[A1, B1], [A0, B1], 0], [[A0, B1], [A0, B0], 1]] as [P2, P2, number][]) {
    const f = k.face(a, b), n = Math.floor((f.L - 5) / 2.2), us = Array.from({ length: n }, (_, i) => f.L / 2 + (i - (n - 1) / 2) * 2.2 + (b[1] === B0 ? 1.7 : 0))
    f.wall('dark', 0, f.L, 1.3, AZ, off ? [] : detail ? az.flatMap(([z0, z1]) => us.map((u) => ({ u0: u - 0.46, u1: u + 0.46, z0, z1, depth: 0.14 }))) : win(us, 0.95, az, 0, 2))
  }
  k.box(T, A0 + 0.4, A1 - 0.4, B0 + 0.4, B1 - 0.4, 0, 1.4, 'tu'); k.box('dark', A0, A1, B0, B1, 1.3, AZ, 'fblr')
  k.box('dark', 15, 37.4, 8, 20.3, AZ - 0.1, 20.6, 'u')
  if (detail) for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) k.box(T, 13.6 + i * 2.85, 14.6 + i * 2.85, -7.6 + j * 3.9, -6.4 + j * 3.9, AZ - 0.02, AZ + 0.4, 'u')
  return k
}

if (import.meta.main) {
  write('kiel-opernhaus', 'Opernhaus Kiel', build(false), MATS, 6500, 249500)
  write('kiel-opernhaus', 'Opernhaus Kiel', build(true), MATS, 39900, 1490000)
}
