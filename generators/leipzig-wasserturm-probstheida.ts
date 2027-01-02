/**
 * Wasserturm Probstheida, Leipzig: water tower of 1906-1907 near the Völkerschlachtdenkmal. A round, concave brick shaft on a
 * rusticated sandstone plinth carries a twelve-sided tank storey with blind niches on a bracketed stone crown, under a slate roof.
 *
 * Frame: x east, y north, z up; origin at the middle of the OSM outline, bearing 0. y = 0 of the GLB is 143.0 m a.s.l., the
 * lowest ground at the plinth; no lift, the door's sill lies at 0.3.
 *
 * Sources
 * - Place: OpenStreetMap way/191972435 (ODbL), https://www.openstreetmap.org/way/191972435
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - Figures: http://www.wasserturm-leipzig.de/html/probstheida.htm (53 m high, tank 1500 m3, 14.5 m across)
 * No source found names an architect, so none is credited.
 * Photos:
 * - Historický vodojem v Lipsku.jpg, Ladislav Boháč, CC BY-SA 4.0 (plinth, portal, side windows, from below)
 *   https://commons.wikimedia.org/wiki/File:Historick%C3%BD_vodojem_v_Lipsku.jpg
 * - Wasserturm Leipzig-Probstheida, 5.jpeg, Aisano, CC BY-SA 3.0 (telephoto from the Völkerschlachtdenkmal: radii, heights, roof)
 *   https://commons.wikimedia.org/wiki/File:Wasserturm_Leipzig-Probstheida,_5.jpeg
 * - Wasserturm Leipzig-Probstheida, 7.jpeg, Aisano, CC BY-SA 3.0 (the same from a little further round)
 *   https://commons.wikimedia.org/wiki/File:Wasserturm_Leipzig-Probstheida,_7.jpeg
 * - Probstheida Wasserturm.jpg, Radler59, CC BY-SA 3.0 (tank storey and crown)
 *   https://commons.wikimedia.org/wiki/File:Probstheida_Wasserturm.jpg
 * - LE-Stoetteritz Wasserturm Probstheida.jpg, Radler59, CC BY-SA 4.0 (tank storey, slit windows, roof)
 *   https://commons.wikimedia.org/wiki/File:LE-Stoetteritz_Wasserturm_Probstheida.jpg
 * - Leipzig - Wasserturm Leipzig-Probstheida - 2019-05-15 14-07-02.jpg, Radosław Drożdżewski, CC BY-SA 4.0 (whole tower, roof's colour)
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Wasserturm_Leipzig-Probstheida_-_2019-05-15_14-07-02.jpg
 *
 * Measured on the surface model: shaft radius 8.33 m under the crown to 9.5 over the plinth, eaves 38.5, kink 40.9, roof point
 * 47.9, all over y = 0; the twelve corners at bearings 0, 30, 60... The vane ends at 50. The published 53 m (36 to the eaves) is
 * about 3 m more; model and photos agree with the survey, so the model keeps it.
 * The surveyed centre lies 0.9 m north-east of the OSM outline's; the model follows OSM.
 * Read on photos: crown, niches, slit windows and their bearings, portal, arms and fishes, side windows.
 * Estimated: depths of recesses and relief, the plinth's batter, the portal's bearing 165 (from the slit windows' axes).
 * Invented: the run of the plinth's blocks. Its north side is on no photo; it is drawn without openings.
 * Simplified: portal, side windows sit in flat pieces of the round plinth; arms, fishes and shells are bold masses.
 * Left out: the slim panel aerials, downpipes, snow guards, the paler bricks in rows, the mottling of the brick and
 * stone, the tank storey's slightly darker brick; the low white
 * buildings beside the tower are their own. No bare metal. No night photo was found: only the windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { arch, cullHidden, fill, moulding, plate, quad, rect, reveal, ribbon, tri, walls, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const DOOR = 165 // compass bearing of the portal; the slit windows stand on the same cross axes
const rad = (d: number) => (d * Math.PI) / 180
const pol = (r: number, deg: number): XY => [r * Math.sin(rad(deg)), r * Math.cos(rad(deg))]
const RB = (z: number) => 10.82 - 0.085 * z // the battered plinth behind its blocks
const ZB = 4.45 // top of the plinth's wall
/** A flat, battered piece of the plinth on a bearing, its edges on the round wall; s runs from -hw to hw, to the right seen from outside. */
const panel = (b: number, hw: number): Facet => {
  const n = pol(1, b), t: XY = [-Math.cos(rad(b)), Math.sin(rad(b))]
  return { w: 2 * hw, at: (s: number, z: number, d: number): V3 => { const D = Math.sqrt(RB(z) ** 2 - hw * hw) + d; return [n[0] * D + t[0] * s, n[1] * D + t[1] * s, z] } } as unknown as Facet
}

let base = new Part() // the plinth's wall behind the blocks: added after the culling, which would lose what only shows in the joints

export function build(hi: boolean) {
  base = new Part()
  const br = new Part(), ta = br, gb = new Part(), pi = new Part(), sa = new Part(), sl = new Part(), gl = new Part()
  const wd = gb, ir = sl // six materials: the door shares the niches' dark brown, the ironwork the slate's grey
  const box = (p: Part, f: Facet, c: Contour, d0: number, d1: number) => { plate(p, f, c, [], d1); reveal(p, f, c, d0, c, d1) }
  /** A surface of revolution through [radius, height] points, smooth round; `skip` leaves cells out, a segment is centred on the portal's bearing. */
  const turn = (p: Part, prof: XY[], n: number, along = false, skip: (i: number, z0: number, z1: number) => boolean = () => false) => {
    const nor = prof.slice(1).map((b, k): XY => { const a = prof[k], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
    const ang = (i: number) => DOOR + 180 / n - (i * 360) / n, at = (i: number, k: number): V3 => [...pol(prof[k][0], ang(i)), prof[k][1]]
    const m = (i: number, k: number, seg: number): V3 => { const q = along && seg > 0 && k === seg ? [nor[seg - 1], nor[seg]] : along && k === seg + 1 && seg + 1 < nor.length ? [nor[seg], nor[seg + 1]] : [nor[seg]], x = q.reduce((a, v) => a + v[0], 0), z = q.reduce((a, v) => a + v[1], 0), l = Math.hypot(x, z) || 1; const [sx, sy] = pol(x / l, ang(i)); return [sx, sy, z / l] }
    for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) {
      if (skip(i, prof[k][1], prof[k + 1][1])) continue
      const a = at(i, k), b = at(i + 1, k), c = at(i + 1, k + 1), d = at(i, k + 1)
      tri(p, a, b, c, [m(i, k, k), m(i + 1, k, k), m(i + 1, k + 1, k)]); tri(p, a, c, d, [m(i, k, k), m(i + 1, k + 1, k), m(i, k + 1, k)])
    }
  }
  const N = hi ? 48 : 32

  // ======================================================== the rusticated plinth
  const PH = 2.95, SH = 1.55, SIDE = [DOOR - 45, DOOR + 45], phi = (hw: number, z: number) => (Math.asin(hw / RB(z)) * 180) / Math.PI
  // the round wall between the three flat pieces, bearings falling (counter-clockwise)
  const spans: [number, number, number, number][] = [[SIDE[0], SH, SIDE[1] - 360, SH], [SIDE[1], SH, DOOR, PH], [DOOR, PH, SIDE[0], SH]] // from bearing b0 (half-width h0) down to b1
  const COURSE = [0.45, 0.35, 0.45, 0.3, 0.5, 0.35, 0.45, 0.3, 0.4, 0.45]
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  /** One bossed block on the round wall between two bearings. */
  const stone = (p: Part, b0: number, b1: number, z0: number, z1: number) => {
    const q = (b: number, z: number, d: number): V3 => [...pol(RB(z) + d, b), z], I = [q(b0, z0, -0.02), q(b1, z0, -0.02), q(b1, z1, -0.02), q(b0, z1, -0.02)], e = 0.16, O = [q(b0 - e, z0 + 0.02, 0.1), q(b1 + e, z0 + 0.02, 0.1), q(b1 + e, z1 - 0.02, 0.1), q(b0 - e, z1 - 0.02, 0.1)]
    quad(p, O[0], O[1], O[2], O[3]); for (let i = 0; i < 4; i++) quad(p, I[i], I[(i + 1) % 4], O[(i + 1) % 4], O[i])
  }
  for (const [b0, h0, b1, h1] of spans) {
    const a = (z: number) => b0 - phi(h0, z), e = (z: number) => b1 + phi(h1, z), n = Math.max(1, Math.round((a(0) - e(0)) / (360 / N)))
    const P = (i: number, z: number, d = 0): V3 => { const t = i / n, b = a(z) + (e(z) - a(z)) * t; return [...pol(RB(z) + d, b), z] }, nn = (i: number): V3 => { const [x, y] = pol(1, a(0) + ((e(0) - a(0)) * i) / n); return [x, y, 0.08] }
    const band = (p: Part, z0: number, d0: number, z1: number, d1: number) => { for (let i = 0; i < n; i++) { const q = [P(i, z0, d0), P(i + 1, z0, d0), P(i + 1, z1, d1), P(i, z1, d1)], flat = Math.abs(z1 - z0) < 0.03; if (flat) quad(p, q[0], q[1], q[2], q[3]); else { tri(p, q[0], q[1], q[2], [nn(i), nn(i + 1), nn(i + 1)]); tri(p, q[0], q[2], q[3], [nn(i), nn(i + 1), nn(i)]) } } }
    const cap = (z0: number, z1: number) => { quad(pi, P(0, z0), P(0, z0, 0.1), P(0, z1, 0.1), P(0, z1)); quad(pi, P(n, z0, 0.1), P(n, z0), P(n, z1), P(n, z1, 0.1)) }
    if (hi) {
      band(base, 0, 0, ZB, 0)
      let z = 0.45
      for (const h of COURSE) { let b = a(z); const end = e(z + h); while (b > end + 0.3) { const len = Math.min(5.5 + rnd() * 5, b - end), L = b - len < end + 3 ? b - end : len; stone(pi, b - 0.15, b - L + 0.15, z + 0.02, z + h - 0.02); b -= L } z += h }
    } else for (let k = 0; k < 5; k++) { const z = 0.55 + k * 0.78, y = z + 0.78; if (!k) band(pi, 0, 0, z, 0); cap(z + 0.01, y - 0.09); band(pi, z, 0, z + 0.02, 0.1); band(pi, z + 0.02, 0.1, y - 0.1, 0.1); band(pi, y - 0.1, 0.1, y - 0.08, 0); band(pi, y - 0.08, 0, y, 0) }
  }
  // ---- pairs of barred windows under a shell, either side of the portal
  for (const b of SIDE) {
    const f = panel(b, SH), H = [-0.5, 0.5].map((c) => rect(c - 0.26, c + 0.26, 1.15, 2.4))
    plate(pi, f, rect(-SH, SH, 0, ZB), H)
    for (const h of H) { reveal(pi, f, h, 0, h, -0.5); plate(ir, f, h, [], -0.5) }
    box(pi, f, rect(-1.15, 1.15, 0.9, 1.13), 0, 0.14); box(pi, f, rect(-1.15, 1.15, 2.42, 2.72), 0, 0.16)
    if (hi) for (const h of H) { const c = (h[0][0] + h[1][0]) / 2; for (const s of [-0.12, 0, 0.12]) box(ir, f, rect(c + s - 0.02, c + s + 0.02, 1.15, 2.4), -0.3, -0.25); for (const z of [1.5, 2.05]) box(ir, f, rect(c - 0.26, c + 0.26, z - 0.02, z + 0.02), -0.25, -0.2) }
    const fan = (r: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i) => [r * Math.cos((Math.PI * i) / n), 2.74 + 0.72 * r * Math.sin((Math.PI * i) / n)])
    if (hi) {
      for (let i = 0; i < 7; i++) { const t = (Math.PI * (i + 0.5)) / 7; ribbon(pi, f, [[0.1 * Math.cos(t), 2.78], [0.7 * Math.cos(t), 2.76 + 0.46 * Math.sin(t)]], 0.13, 0, 0.13) }
      const I = fan(0.82, 5), O = fan(1.36, 5); for (let i = 0; i < 5; i++) { const g = 0.03, L = (p: XY, q: XY, t: number): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; box(pi, f, [L(I[i], I[i + 1], g), L(O[i], O[i + 1], g), L(O[i + 1], O[i], g), L(I[i + 1], I[i], g)], 0, 0.14) }
      let z = 0.45; for (const h of COURSE) { const m = z + h / 2, z1 = z + h; if (m > 0.85 && z < 2.75) { const s0 = m > 1.13 && m < 2.4 ? 0.79 : 1.18; for (const k of [-1, 1]) box(pi, f, rect(k > 0 ? s0 : -SH + 0.03, k > 0 ? SH - 0.03 : -s0, z + 0.03, z1 - 0.03), 0, 0.1); if (z > 1.1 && z1 < 2.45) box(pi, f, rect(-0.22, 0.22, z + 0.03, z1 - 0.03), 0, 0.1) } else if (m < 0.85 || z > 3.5) for (const s of [-1, 0, 1]) box(pi, f, rect(s * 1.02 - 0.48, s * 1.02 + 0.48, z + 0.03, z1 - 0.03 - (m < 0.85 ? 0.04 : 0)), 0, 0.1); z = z1 }
    } else box(sa, f, fan(0.75, 4), 0, 0.1)
  }
  // ---- the portal: splayed round arch of plain ashlar, panelled door, fanlight, hood with two fishes, the city's arms
  {
    const f = panel(DOOR, PH), zs = 2.44, z0 = 0.3, seg = hi ? 16 : 8, A = arch(0, 2.86, z0, zs, seg), B = arch(0, 1.76, z0, zs, seg), D = -0.85
    plate(pi, f, rect(-PH, PH, 0, ZB), [A]); reveal(sa, f, A, 0, B, D)
    const G: Contour = [[-0.88, zs + 0.08], [0.88, zs + 0.08], ...arch(0, 1.76, z0, zs, seg).slice(2).filter(([, z]) => z > zs + 0.1)]
    const wood: Contour = rect(-0.88, 0.88, z0, zs + 0.08); plate(wd, f, wood, [], D); plate(gl, f, G, [], D)
    box(wd, f, rect(-0.88, 0.88, zs - 0.04, zs + 0.1), D, D + 0.1)
    if (hi) {
      for (const s of [-0.66, -0.44, -0.22, 0, 0.22, 0.44, 0.66]) { const t = zs + Math.sqrt(0.88 ** 2 - s * s); box(ir, f, rect(s - 0.018, s + 0.018, zs + 0.1, t - 0.01), D, D + 0.05) }
      for (const z of [0.33, 0.58]) { const w = Math.sqrt(0.88 ** 2 - z * z); box(ir, f, rect(-w, w, zs + z - 0.018, zs + z + 0.018), D, D + 0.05) }
      box(wd, f, rect(-0.04, 0.04, z0, zs - 0.04), D, D + 0.1)
      for (const k of [-1, 1]) for (const z of [0.42, 1.08, 1.74]) { const r = rect(k * 0.45 - 0.29, k * 0.45 + 0.29, z, z + 0.54); ribbon(br, f, [...r, r[0]], 0.05, D, D + 0.07) }
    }
    // hood moulding
    const ring = (r0: number, r1: number, d: number, p = pi) => { const n = hi ? 16 : 8, a0 = rad(17), R = (r: number) => Array.from({ length: n + 1 }, (_, i): XY => { const t = a0 + ((Math.PI - 2 * a0) * i) / n; return [r * Math.cos(t), zs + r * Math.sin(t)] }); ribbon(p, f, R((r0 + r1) / 2), r1 - r0, 0, d) }
    ring(1.45, 1.88, 0.14); if (hi) { ring(1.5, 1.58, 0.22); ring(1.68, 1.78, 0.26) }
    for (const k of [-1, 1]) {
      const m = (c: XY[]): Contour => { const r = c.map(([s, z]): XY => [k * s, z]); return k > 0 ? r : r.reverse() }
      box(pi, f, rect(k > 0 ? 1.45 : -1.63, k > 0 ? 1.63 : -1.45, 0, 1.84), 0, 0.14)
      // a fish: head to the door, tail standing up
      box(pi, f, m([[1.36, 2.1], [1.44, 1.9], [1.7, 1.84], [2.5, 1.84], [2.62, 2.05], [2.55, 2.38], [2.2, 2.52], [1.72, 2.5], [1.42, 2.3]]), 0, 0.34)
      box(pi, f, m([[1.72, 2.5], [2.05, 2.5], [2.0, 2.68], [2.3, 2.95], [1.9, 2.9], [1.5, 2.97], [1.76, 2.72]]), 0, 0.32)
      if (hi) {
        box(pi, f, m([[1.5, 2.02], [1.7, 1.92], [2.05, 1.98], [2.12, 2.3], [1.85, 2.44], [1.55, 2.3]]), 0.34, 0.5) // head
        for (const t of [0, 1, 2]) ribbon(pi, f, [[k * (2.16 + t * 0.14), 1.9], [k * (2.24 + t * 0.14), 2.14], [k * (2.14 + t * 0.12), 2.42]], 0.06, 0.34, 0.42)
        ribbon(pi, f, [[k * 1.42, 2.06], [k * 1.62, 2.1], [k * 1.72, 2.02]], 0.05, 0.5, 0.56); box(pi, f, m([[1.66, 2.22], [1.78, 2.22], [1.78, 2.33], [1.66, 2.33]]), 0.5, 0.57)
      }
      if (hi) { let z = 0.45; for (const h of COURSE) { const m0 = z + h / 2, top = z + h, c = m0 < 1.84 ? 1.68 : m0 < 2.6 ? 2.68 : Math.max(Math.sqrt(Math.max(0, 1.96 ** 2 - (z - zs) ** 2)), z < 2.95 ? 2.34 : 0) + 0.03; if (PH - 0.04 - c > 0.15) box(pi, f, rect(k > 0 ? c : -PH + 0.04, k > 0 ? PH - 0.04 : -c, z + 0.03, Math.min(top, ZB) - 0.03), 0, 0.1); z = top } }
    }
    // the cartouche breaks up into the two rings
    const oval = (r: number, h: number, n = hi ? 16 : 8): Contour => Array.from({ length: n }, (_, i) => [r * Math.cos((2 * Math.PI * i) / n), 4.15 + h * Math.sin((2 * Math.PI * i) / n)])
    const O: Contour = [[-0.3, 3.36], [0.3, 3.36], [0.5, 3.75], [0.5, 4.3], [0.56, 4.9], [0.3, 4.95], [0, 5.2], [-0.3, 4.95], [-0.56, 4.9], [-0.5, 4.3], [-0.5, 3.75]]
    box(pi, f, O, -0.1, 0.78)
    box(sa, f, oval(0.36, 0.52), 0.78, 0.86)
    if (hi) {
      const e = oval(0.4, 0.58); ribbon(pi, f, [...e, e[0]], 0.1, 0.78, 0.94)
      for (const s of [0.07, 0.17, 0.27]) box(pi, f, rect(s - 0.022, s + 0.022, 4.15 - 0.36 + s * 0.5, 4.15 + 0.36 - s * 0.5), 0.86, 0.91) // pales
      ribbon(pi, f, [[-0.1, 3.85], [-0.2, 4.0], [-0.12, 4.15], [-0.22, 4.3], [-0.14, 4.48]], 0.09, 0.86, 0.92); ribbon(pi, f, [[-0.29, 4.06], [-0.18, 4.14], [-0.27, 4.26]], 0.05, 0.86, 0.91) // the lion
      for (let i = 0; i < 5; i++) { const t = (Math.PI * (i + 0.5)) / 5; ribbon(pi, f, [[0, 4.82], [0.26 * Math.cos(t), 4.84 + 0.28 * Math.sin(t)]], 0.1, 0.78, 0.92) }
      for (const k of [-1, 1]) for (const [x, z] of [[0.46, 4.78], [0.2, 3.46]] as XY[]) ribbon(pi, f, Array.from({ length: 9 }, (_, i): XY => { const a = (i / 8) * 7, r = 0.13 - i * 0.012; return [k * (x + r * Math.cos(a)), z + r * Math.sin(a)] }), 0.06, 0.78, 0.93)
    }
  }
  // ---- two great rolls and a weathered step under the brick
  const roll = (r: number, z0: number, z1: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const t = -Math.PI / 2 + (Math.PI * i) / n; return [r + ((z1 - z0) / 2) * Math.cos(t), (z0 + z1) / 2 + ((z1 - z0) / 2) * Math.sin(t)] })
  const q = hi ? 6 : 3
  turn(base, [[10.47, ZB - 0.01], [9.7, ZB - 0.01]], N); // the wall's top under the overhang
  turn(pi, [[9.7, ZB], [10.32, ZB]], N); turn(pi, roll(10.32, ZB, 5.0, q), N, true); turn(pi, [[10.32, 5.0], [10.05, 5.0]], N); turn(pi, roll(10.05, 5.0, 5.52, q), N, true); turn(pi, [[10.05, 5.52], [9.6, 5.62], [9.6, 5.72], [9.3, 5.74]], N)

  // ======================================================== the shaft, radii from the surface model
  const SLIT = [DOOR, DOOR + 90, DOOR + 180, DOOR - 90], ROW: [number, number, number, number][] = [[9.3, 11.9, 9.9, 11.1], [21.4, 23.97, 22.1, 23.1]]
  const SH_P: XY[] = [[9.5, 5.7], [9.28, 6.6], [9.1, 7.8], [8.98, 9.5], [8.8, 11.6], [8.62, 14.5], [8.48, 18], [8.4, 21.65], [8.37, 23.6], [8.33, 26.9]]
  const radius = (z: number) => { let i = 1; while (i < SH_P.length - 1 && SH_P[i][1] < z) i++; const [a, b] = [SH_P[i - 1], SH_P[i]]; return a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) }
  turn(br, SH_P, N, true, (i, z0) => hi && i % 12 === 0 && (z0 === 9.5 || z0 === 21.65))
  for (const b of SLIT) for (const [z0, z1, a, e] of ROW) {
    const r = radius((z0 + z1) / 2), n = pol(1, b), t: XY = [-Math.cos(rad(b)), Math.sin(rad(b))], f = { w: 2, at: (s: number, z: number, d: number): V3 => [n[0] * (r + d) + t[0] * s, n[1] * (r + d) + t[1] * s, z] } as unknown as Facet
    const H = rect(-0.24, 0.24, a, e), W = 0.72, T = z0 < 15 ? 0.13 : 0.08
    if (hi) { // quoins left and right, stepped voussoirs on top
      const O: Contour = [[-W, z0], [W, z0], [W, z0 + 0.5], [0.6, z0 + 0.5], [0.6, z0 + 1], [W, z0 + 1], [W, e - 0.05], [0.6, e - 0.05], [0.66, e + 0.45], [0.92, z1 - 0.1], [0.62, z1], [0.36, e + 0.55], [0.22, e + 0.55], [0.22, z1], [-0.22, z1], [-0.22, e + 0.55], [-0.36, e + 0.55], [-0.62, z1], [-0.92, z1 - 0.1], [-0.66, e + 0.45], [-0.6, e - 0.05], [-W, e - 0.05], [-W, z0 + 1], [-0.6, z0 + 1], [-0.6, z0 + 0.5], [-W, z0 + 0.5]]
      plate(pi, f, O, [H], T); reveal(pi, f, O, -0.25, O, T); reveal(pi, f, H, T, H, -0.4); plate(gl, f, H, [], -0.4); ribbon(ir, f, [[0, a], [0, e]], 0.05, -0.4, -0.33); ribbon(ir, f, [[-0.24, (a + e) / 2], [0.24, (a + e) / 2]], 0.05, -0.4, -0.33)
    } else { box(pi, f, rect(-0.7, 0.7, z0, z1 - 0.15), -0.2, 0.1); fill(gl, f, H, 0.17) }
  }

  // ======================================================== the stone crown that carries the tank
  const ring12 = (r: number): XY[] => Array.from({ length: 12 }, (_, i) => pol(r, -i * 30))
  const CP = ring12(9.44), LED = ring12(8.9)
  turn(sa, [[8.2, 26.87], [8.46, 26.87], [8.46, 27.02]], N); turn(sa, roll(8.44, 27.02, 27.62, q), N, true); turn(sa, [[8.44, 27.62], [8.44, 28.55]], N); turn(sa, [[8.44, 28.55], [8.62, 28.62], [8.82, 28.8], [8.88, 29.0], [8.88, 29.15]], N, true)
  moulding(sa, LED, true, [[-0.15, 29.1], [0.72, 29.1], [0.78, 29.16], [0.78, 29.55], [0.5, 29.7]])
  for (let i = 0; i < 12; i++) { // curled brackets under the corners
    const b = i * 30, n = pol(1, b), t: XY = [-Math.cos(rad(b)), Math.sin(rad(b))], w = 0.24
    const S: XY[] = hi ? [[8.35, 28.08], [8.72, 28.05], [8.86, 28.16], [8.86, 28.36], [8.76, 28.5], [9.1, 28.56], [9.38, 28.66], [9.5, 28.82], [9.48, 29.02], [9.4, 29.12], [8.35, 29.12]] : [[8.35, 28.08], [8.84, 28.1], [8.84, 28.52], [9.46, 28.66], [9.46, 29.12], [8.35, 29.12]]
    const P = (s: number, [r, z]: XY): V3 => [n[0] * r + t[0] * s, n[1] * r + t[1] * s, z]
    for (let j = 0; j < S.length - 2; j++) quad(sa, P(-w, S[j]), P(w, S[j]), P(w, S[j + 1]), P(-w, S[j + 1]))
    // both cheeks: the lower curl and the upper block apart, each convex
    const parts = hi ? [[0, 1, 2, 3, 4], [0, 4, 5, 6, 7, 8, 9, 10]] : [[0, 1, 2], [0, 2, 3, 4, 5]]
    for (const c of parts) for (let j = 1; j < c.length - 1; j++) { tri(sa, P(w, S[c[0]]), P(w, S[c[j + 1]]), P(w, S[c[j]])); tri(sa, P(-w, S[c[0]]), P(-w, S[c[j]]), P(-w, S[c[j + 1]])) }
  }

  // ======================================================== the twelve-sided tank storey
  walls(CP, true).forEach((f, i) => {
    const bearing = (((-i * 30 - 15) % 360) + 360) % 360, c = f.w / 2, z0 = 29.6, z1 = 38.1, open = Math.round((bearing - 15) / 30) % 2 === 0 // a window at the foot of each niche on every other side
    const P = rect(0.86, f.w - 0.86, 29.98, 37.85), V = [-0.98, 0.98].map((s) => arch(c + s, 0.78, 30.55, 36.31, hi ? 8 : 4))
    plate(ta, f, rect(0, f.w, z0, z1), hi ? [P] : V)
    if (hi) { reveal(ta, f, P, 0, P, -0.1); plate(ta, f, P, V, -0.1) }
    const d = hi ? -0.1 : 0, D = d - 0.22
    V.forEach((h, j) => {
      const s = c + (j ? 0.98 : -0.98), W = rect(s - 0.2, s + 0.2, 30.68, 31.42)
      reveal(ta, f, h, d, h, D); plate(gb, f, h, hi && open ? [W] : [], D)
      if (open) { if (hi) { reveal(ta, f, W, D, W, D - 0.16); plate(gl, f, W, [], D - 0.16) } else fill(gl, f, W, D + 0.07) }
      box(sa, f, rect(s - 0.45, s + 0.45, 30.4, 30.58), d, d + (hi ? 0.16 : 0.1))
      if (hi) { const R = (r: number): XY[] => Array.from({ length: 9 }, (_, k) => [s + r * Math.cos((Math.PI * k) / 8), 36.31 + r * Math.sin((Math.PI * k) / 8)]); ribbon(ta, f, R(0.5), 0.2, d, d + 0.06) }
    })
  })
  moulding(sa, CP, true, hi ? [[0, 37.98], [0.07, 38.0], [0.1, 38.1], [0.3, 38.32], [0.42, 38.5]] : [[0, 37.98], [0.1, 38.05], [0.42, 38.5]])
  moulding(sl, CP, true, [[0.3, 38.5], [0.54, 38.5], [0.54, 38.62], [0.3, 38.66]])

  // ======================================================== the slate roof with its kink, ball and weather vane
  const roof = (r0: number, z0: number, r1: number, z1: number) => { const a = ring12(r0), b = ring12(r1); for (let i = 0; i < 12; i++) { const j = (i + 1) % 12; quad(sl, [...a[i], z0], [...a[j], z0], [...b[j], z1], [...b[i], z1]) } }
  roof(9.94, 38.6, 5.79, 40.9); roof(5.79, 40.9, 0.1, 47.95)
  { const a = ring12(5.95), b = ring12(5.95), c = ring12(5.66), e = ring12(6.0); for (let i = 0; i < 12; i++) { const j = (i + 1) % 12; quad(sa, [...e[i], 40.84], [...e[j], 40.84], [...b[j], 40.95], [...b[i], 40.95]); quad(sa, [...a[i], 40.95], [...a[j], 40.95], [...c[j], 41.05], [...c[i], 41.05]) } }
  const m = hi ? 10 : 6, spin = (p: Part, c: XY[]) => turn(p, c, m, true)
  spin(sl, [[0.16, 47.75], [0.1, 48.1], [0.22, 48.2], [0.27, 48.38], [0.2, 48.56], [0.05, 48.66], [0.045, 50.0], [0.01, 50.05]])
  { // the vane: a pierced disc, seen on the telephoto pictures
    const f = walls([pol(1, 250), pol(1, 70)])[0], R = Array.from({ length: m + 1 }, (_, i): XY => [1 + 0.3 * Math.cos((2 * Math.PI * i) / m), 49.45 + 0.3 * Math.sin((2 * Math.PI * i) / m)]), B = walls([pol(1, 70), pol(1, 250)])[0]
    ribbon(sl, f, R, 0.1, -0.03, 0.03, true); void B
    if (hi) for (const a of [0, Math.PI / 4, (3 * Math.PI) / 4]) ribbon(sl, f, [[1 + 0.27 * Math.cos(a), 49.45 + 0.27 * Math.sin(a)], [1 - 0.27 * Math.cos(a), 49.45 - 0.27 * Math.sin(a)]], 0.04, -0.02, 0.02, true)
  }

  const mat = (name: string, color: number, rough = 0.9) => finish(name, color, rough)
  return [
    { part: br, material: mat('red-brown-brick', 0x795145) }, { part: gb, material: mat('grey-brown-brick', 0x54433f) }, { part: pi, material: mat('weathered-sandstone', 0x8c806c) },
    { part: sa, material: mat('yellow-sandstone', 0xccba96) }, { part: sl, material: mat('slate', 0x4b5160, 0.75) }, { part: gl, material: mat('window', 0x46525a, 0.35) },
  ]
}

if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-wasserturm-probstheida.glb', 5450, 236e3], [true, 'leipzig-wasserturm-probstheida.detail.glb', 20000, 900e3]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Wasserturm Probstheida', parts), t = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.15 : 0.25)
    const wall = parts.find((p) => p.material.name === 'weathered-sandstone')!.part; wall.pos.push(...base.pos); wall.nrm.push(...base.nrm); wall.uv.push(...base.uv)
    const t0 = n(), b0 = size().length
    if (!draft) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB of', (b0 / 1000).toFixed(0), parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
