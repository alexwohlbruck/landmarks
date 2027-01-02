/**
 * Independence Monument, Maidan Nezalezhnosti, Kyiv, Ukraine (2001): a marble
 * column with a gilt Corinthian capital on a four-gabled baroque base, and on
 * a gilt globe the bronze figure of a woman holding a branch of guelder rose
 * over her head. bun generators/kyiv-independence-monument.ts writes
 * models/kyiv-independence-monument.glb and .detail.glb (one frame, one
 * silhouette; the detail model adds shaft panels, ashlar, voussoirs, column
 * bases, acanthus, the trident, folds, the gold lattice and glazing bars).
 *
 * PLACE. OSM way/171599273 (ODbL, https://www.openstreetmap.org/way/171599273)
 * and its building parts: centre 50.4495513 N 30.5253858 E, bearing 309.2; the
 * front (+y, the way she faces) looks north-west. wikidata Q3917633.
 *
 * HEIGHTS are written above the paving under the base; y = 0 lies PF below it.
 * LIFT: PF is 2.45 m. The real plaza is level and the platform stands on 11 or
 * 12 steps, about 1.6 m; the map's ground (Mapterhorn) falls about 2 m across
 * it, from the south-east down to the north-west. The platform is set so its
 * paving is about level with the drawn ground on the south-east and about
 * 1.6 m above it on the north-west; steps stop where the drawn ground meets
 * them, and all walls run down to y = 0.
 *
 * PUBLISHED (uk.wikipedia, https://uk.wikipedia.org/wiki/Монумент_Незалежності):
 * 61 m, unveiled 2001, white Italian marble, a bronze figure of about 20 t,
 * gilt branch and ornament. What the 61 m counts from is not said; here it is
 * from the platform's paving to the top of the cloth in her raised hand, which
 * agrees with OSM's width of the abacus and the spacing of the columns. If it
 * counts from the plaza, everything above the base is about 1.6 m too high.
 * MEASURED from the frontal telephoto (Haidamac, 13.1 px per metre): arch crown
 * 6.2, entablature 7.4, lower gable 9.4, upper gable 12.45, top blocks 14.3,
 * gilt suns 16.4, foot of the shaft 14.8, capital 45.3 to 49.75, globe centre
 * 51.18, feet 52, waist 56.9, crown of the head 59.3; shaft 3.0 m wide at the
 * foot, 2.72 at the top. Checked against five more photos from other sides.
 * ESTIMATED: the depth of the gables and top pieces, the core behind them, how
 * far her arms sweep back (from one aerial photo), folds and leaves, the
 * skylights' slope, the ceiling of the crossing. Leaves are placed by a seeded
 * random number. The shaft has 16 panels and 9 courses, fewer than the real
 * ones; the four sides of the base are drawn alike.
 *
 * STATE. As in 2023 and 2025. The four passages are open and cross under the
 * core. Left out: the exhibition frames, posters on the columns, street lamps,
 * flags and wreaths, all temporary or apart; the plaza's paving.
 *
 * GOLD. gold-leaf is bare metal (metal 1) only where the photos show gilding:
 * capitals, the shaft's foot, suns, masks, cartouches with the trident, globe,
 * the branch, hems, sash ends, stripes of the cloths and the lattice on the
 * back of the skirt (MORTI8FERUM 2023, Haidamac, Wavemeart). The figure itself
 * is patinated bronze and is painted, not metal.
 *
 * NIGHT. White floodlights on the base light the foot of the shaft and fade up
 * it; the base is dimmer and the figure stands nearly dark against the sky
 * (Segal in mist, Майстренко 2013). How strong each part glows is judged by eye.
 *
 * PHOTOS that shaped it (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>):
 *   Kyiv Independence Monument.JPG - Haidamac, CC BY-SA 4.0, 2013
 *   Монумент Незалежності (Київ) Нижня частина монументу.jpg; Монумент Незалежності (Київ) Нижня частина.jpg - MORTI8FERUM, CC BY-SA 4.0, 2023
 *   Монумент Незалежності (Тріумфальна колона) 01.jpg; ... 02.jpg - Valchuk Taisiia, CC BY-SA 4.0, 2023
 *   Монумент Незалежності на Майдані Незалежності. Київ, Україна.jpg - AngellPhotos, CC BY-SA 4.0
 *   Statue in Maidan - Kiev - Ukraine (26898026612).jpg - Adam Jones, CC BY-SA 2.0, 2016
 *   Монумент Незалежності під час заходу сонця вид зверху.jpg - Wavemeart, CC BY-SA 4.0, 2021
 *   Prime Minister Keir Starmer visits Ukraine (54509410398).jpg - Number 10, CC BY 2.0, 2025
 *   Київ Монумент Незалежності 6.jpg - SnizhokAM, CC BY-SA 4.0, 2014
 *   Монумент Незалежності 001.jpg - Kon v ant, CC BY-SA 4.0, 2022
 *   Монумент Незалежності Київ 1.jpg; ... 2.jpg - ViktoriaLi, CC BY-SA 4.0, 2021
 *   Maidan Square with mist at night, Kiev. Ukraine (46071941381).jpg - Juan Antonio Segal, CC BY 2.0 (night)
 *   Майдан ввечері.JPG - Ольга Майстренко, CC BY-SA 3.0, 2013 (night)
 * LOOK-ONLY: none.
 *
 * CREDITS. Sculptor Anatolii Kushch; architects Serhii Babushkin, Oleksandr
 * Komarovskyi, Ruslan Kukharenko and Oleh Stukalov, as named on Kushch's page
 * (https://uk.wikipedia.org/wiki/Анатолій_Кущ). Kukharenko's own page does not
 * mention the monument, and Babushkin's only the square's rebuilding.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { Face, TAU, arch, fill, flat, turn, turned, type Rect, type Turn, type XY } from './closer-kit'
import { ellipsoid, slab, solid, tube } from './nyc-columbus-monument'
import { welded } from './berlin-kit'
import { closeUp, roomFor } from './close-backs'

export const ID = 'kyiv-independence-monument'
export const BEARING = 309.2
/** Heights below are metres above the paving under the base; the model's y = 0 lies PF below it. */
const PF = 2.45

const HB = 4.25, AW = 1.55, SPR = 4.65 // the base's half width, an arch's half width and springing
const COLS: [number, number][] = [2.32, 3.48].flatMap((x): [number, number][] => [[x, 4.72], [-x, 4.72]])
const ZE = 7.4, CORE = 3.45, ZC = 12.4 // over the entablature blocks; the core behind the gables and its top
const ZS = 14.7, ZK = 45.3, RS = 1.5, RT = 1.36 // the shaft
const ZA = 49.75, FOOT = 52 // top of the abacus; the figure's feet
const R1 = 7.4, R2 = 10.2 // the platform, and the foot of its steps and glass

/** The map's ground (Mapterhorn) in the model's frame above y = 0, 3 m apart from -15. */
const DEM = `0.7 0.8 0.8 0.7 0.7 0.7 0.6 0.5 0.4 0.2 0.0|1.0 1.0 1.0 1.0 0.9 0.9 0.8 0.7 0.6 0.4 0.2|1.3 1.3 1.3 1.2 1.1 1.1 1.0 0.9 0.8 0.6 0.4|1.6 1.6 1.5 1.4 1.4 1.3 1.2 1.1 0.9 0.8 0.7|1.9 1.8 1.8 1.7 1.6 1.5 1.4 1.3 1.2 1.0 0.9|2.1 2.1 2.0 2.0 1.8 1.7 1.6 1.5 1.4 1.3 1.1|2.3 2.3 2.3 2.2 2.1 2.0 1.9 1.8 1.6 1.5 1.4|2.5 2.5 2.5 2.4 2.3 2.2 2.1 2.0 1.9 1.8 1.7|2.7 2.7 2.7 2.6 2.6 2.5 2.4 2.3 2.2 2.1 2.0|2.9 2.9 2.9 2.9 2.8 2.7 2.6 2.5 2.5 2.4 2.3|3.2 3.1 3.1 3.1 3.0 3.0 2.9 2.9 2.8 2.8 2.7`
  .split('|').map((r) => r.split(' ').map(Number))
const SINK = 0.35
const ground = (x: number, y: number) => {
  const c = Math.min(9.99, Math.max(0, (x + 15) / 3)), r = Math.min(9.99, Math.max(0, (15 - y) / 3)), i = Math.floor(c), j = Math.floor(r), f = c - i, g = r - j
  return (DEM[j][i] * (1 - f) + DEM[j][i + 1] * f) * (1 - g) + (DEM[j + 1][i] * (1 - f) + DEM[j + 1][i + 1] * f) * g - SINK - PF
}

function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o: { top?: boolean; bottom?: boolean; back?: boolean } = {}) {
  const f = new Face([x1, y1], [x0, y1]), b = new Face([x0, y0], [x1, y0]), w = x1 - x0, r = { s0: 0, s1: w, z0, z1 }
  f.panel(p, r); if (o.back !== false) b.panel(p, r)
  for (const [x, n] of [[x0, -1], [x1, 1]]) flat(p, [x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1], [n, 0, 0])
  if (o.top !== false) flat(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
  if (o.bottom !== false) flat(p, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1])
}
/** An outline in the (x, z) plane, counter-clockwise, drawn out from y0 to y1. */
function plate(p: Part, o: XY[], y0: number, y1: number, back = false) {
  let a = 0
  o.forEach((q, i) => { const r = o[(i + 1) % o.length]; a += q[0] * r[1] - r[0] * q[1] })
  if (a < 0) o = [...o].reverse()
  o.forEach((q, i) => {
    const r = o[(i + 1) % o.length], l = Math.hypot(r[0] - q[0], r[1] - q[1])
    if (l > 1e-6) flat(p, [q[0], y0, q[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [q[0], y1, q[1]], [(r[1] - q[1]) / l, 0, -(r[0] - q[0]) / l])
  })
  const cap = new Part(); fill(cap, o, 0)
  for (let i = 0; i < cap.pos.length; i += 9) {
    const v = [0, 3, 6].map((k): XY => [cap.pos[i + k], -cap.pos[i + k + 2]])
    for (const [y, n] of back ? [[y0, -1], [y1, 1]] : [[y1, 1]]) p.tri([v[0][0], y, v[0][1]], [v[1][0], y, v[1][1]], [v[2][0], y, v[2][1]], undefined, undefined, undefined, [[0, n, 0], [0, n, 0], [0, n, 0]])
  }
}
const mirror = (half: XY[]): XY[] => [...half, ...[...half].reverse().filter(([x]) => Math.abs(x) > 1e-6).map(([x, z]): XY => [-x, z])]
/** Copy a part turned by quarter turns about the axis. */
function quarters(from: Part, to: Part) {
  for (let q = 0; q < 4; q++) {
    const c = [1, 0, -1, 0][q], s = [0, 1, 0, -1][q]
    for (const [a, b] of [[from.pos, to.pos], [from.nrm, to.nrm]]) for (let i = 0; i < a.length; i += 3) { const x = a[i], y = -a[i + 2]; b.push(x * c - y * s, a[i + 1], -(x * s + y * c)) }
    to.uv.push(...from.uv)
  }
}

export function build(hi: boolean) {
  const granite = new Part(), marble = hi ? new Part() : granite, red = new Part(), gold = new Part(), bronze = new Part(), glass = new Part(), pave = new Part(), leaf = new Part() // leaf: gilding shaded facet by facet
  const S = { g: new Part(), r: new Part(), a: new Part() } // one side, facing +y
  const at = (p: Part, c: XY, z0: number, pts: [number, number, number, number][], n: number) => turned(p, c, pts.map(([r, z, a, b]): Turn => turn(r, z0 + z, a, b)), n)

  // ===== One side of the base ================================================
  {
    const g = S.g, r = S.r, a = S.a
    const wall = (y: number, z0: number, z1: number) => new Face([HB, y], [-HB, y]) && { f: new Face([HB, y], [-HB, y]), r: { s0: 0, s1: 2 * HB, z0, z1 } as Rect }
    const w = wall(HB, 1, ZE), hole: Rect = { s0: HB - AW, s1: HB + AW, z0: 1, z1: SPR + AW }
    w.f.wall(g, w.r, [hole]); archway(w.f, g, hole, HB - AW, hi ? 12 : 6)
    // the red plinth of the two piers, through the passage
    for (const e of [-1, 1]) {
      box(r, Math.min(e * (AW - 0.06), e * (HB + 0.1)), Math.max(e * (AW - 0.06), e * (HB + 0.1)), AW, HB + 0.1, 0, 1, { bottom: false })
      box(r, Math.min(e * 1.8, e * 3.94), Math.max(e * 1.8, e * 3.94), HB, 5.25, 0, hi ? 0.86 : 1, { bottom: false, top: !hi }) // the columns' pedestal
      if (hi) box(r, Math.min(e * 1.75, e * 3.99), Math.max(e * 1.75, e * 3.99), HB, 5.3, 0.86, 1)
      // the entablature block over the pair
      const x0 = e > 0 ? 1.9 : -3.9, x1 = x0 + 2
      box(g, x0, x1, HB, 5.14, 6.83, hi ? 7.12 : 7.24, { top: false }); if (hi) box(g, x0 - 0.1, x1 + 0.1, HB, 5.22, 7.12, 7.24, { top: false }); box(g, x0 - 0.18, x1 + 0.18, HB, 5.34, 7.24, ZE)
    }
    if (hi) {
      // the courses of the ashlar, and the voussoirs round the arch
      for (const e of [-1, 1]) for (let k = 0; k < 5; k++) { const z = 1.75 + k * 0.8; w.f.block(g, { s0: HB + Math.min(e * AW, e * HB) + 0.001, s1: HB + Math.max(e * AW, e * HB) - 0.001, z0: z, z1: z + 0.66 }, 0, 0.05) }
      for (let k = 0; k < 9; k++) {
        const t0 = (Math.PI * (k + 0.06)) / 9, t1 = (Math.PI * (k + 0.94)) / 9, R = AW + 0.02, Q = k === 4 ? 2.62 : 2.3, P = (t: number, q: number): XY => [q * Math.cos(t), SPR + q * Math.sin(t)]
        plate(g, [P(t0, R), P(t0, Q), P((t0 + t1) / 2, Q * 1.01), P(t1, Q), P(t1, R)], HB, HB + (k === 4 ? 0.16 : 0.09))
      }
      // the dark band inside the reveal
      for (const e of [-1, 1]) { const f = e > 0 ? new Face([AW, 2.45], [AW, 2.85]) : new Face([-AW, 2.85], [-AW, 2.45]); void f; flat(r, [e * (AW - 0.07), 2.45, 1], [e * (AW - 0.07), 2.85, 1], [e * (AW - 0.07), 2.85, SPR], [e * (AW - 0.07), 2.45, SPR], [-e, 0, 0]); for (const [y, n] of [[2.45, -1], [2.85, 1]]) flat(r, [e * AW, y, 1], [e * (AW - 0.07), y, 1], [e * (AW - 0.07), y, SPR], [e * AW, y, SPR], [0, n, 0]) }
    }
    // the free-standing columns
    for (const [x, y] of COLS) {
      const n = hi ? 10 : 5
      if (hi) box(g, x - 0.44, x + 0.44, y - 0.44, y + 0.44, 1, 1.12, { bottom: false })
      if (hi) at(g, [x, y], 1.12, [[0.42, 0, 1, -0.1], [0.42, 0.13, 0.9, 0.4], [0.34, 0.18, 0.8, 0.6], [0.36, 0.26, 0.8, 0.6], [0.3, 0.32, 1, 0.1]], n)
      at(g, [x, y], 0, hi ? [[0.3, 1.44, 1, 0], [0.3, 2.6, 1, 0.02], [0.26, 5.82, 1, 0.02]] : [[0.33, 1, 1, 0.01], [0.27, 5.82, 1, 0.01]], n)
      // its gilt capital
      const z = 5.82
      at(a, [x, y], z, hi ? [[0.27, 0, 0, -1], [0.32, 0.02, 1, 0], [0.32, 0.09, 1, 0], [0.27, 0.11, 0.8, 0.6], [0.28, 0.5, 1, -0.1], [0.4, 0.84, 0.7, -0.7]] : [[0.27, 0, 1, -0.2], [0.4, 0.86, 1, -0.4]], hi ? 8 : 4)
      if (hi) for (const [m, z0, h, ph] of [[4, 0.1, 0.36, 0], [4, 0.12, 0.62, 0.5]]) for (let k = 0; k < m; k++) acanthus(a, [x, y], 0.28, z + z0, h, ((k + ph) * TAU) / m, 0.3, 0.14, 2)
      const c = hi ? 0.5 : 0.48
      if (hi) for (const u of [-1, 1]) for (const v of [-1, 1]) scroll(a, [x + u * 0.36, y + v * 0.36, z + 0.76], [u, v], 0.13)
      box(a, x - c, x + c, HB - 0.1, y + c, z + 0.86, 6.84)
    }
    // the lower gable: broken at the crown round a gilt mask
    const arc = (r0: number, top: number, half: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i): XY => { const x = half * (1 - i / n); return [x, top - (r0 - Math.sqrt(r0 * r0 - x * x))] })
    const nA = hi ? 6 : 2, cur = arc(6.2, 9.3, 2.75, nA).filter(([x]) => x > 0.5) // from the block in towards the crown
    const low: XY[] = [[3.8, ZE], [3.8, 8.5], [2.75, 8.5], ...cur, [0.5, 9.25], [0, 9.42]]
    plate(g, mirror(low), CORE - 0.1, 4.6)
    for (const e of [-1, 1]) {
      const c: XY[] = [[3.98, 8.5], [3.98, 8.72], [2.75, 8.72], ...cur.map(([x, z]): XY => [x, z + 0.24]), ...[...cur].reverse(), [2.75, 8.5]]
      plate(g, c.map(([x, z]): XY => [e * x, z]), CORE - 0.1, 4.88)
      if (hi) plate(g, c.map(([x, z]): XY => [e * (x > 3.9 ? 3.89 : x), z - 0.12 - (z > 8.7 ? 0.12 : 0)]).slice(0, 3).concat([[e * 2.75, 8.4]]), CORE - 0.1, 4.74)
    }
    disc(g, [0, 4.58, 8.82], 0.58, 0.14, hi ? 18 : 6)
    ;(hi ? mask : (p: Part, c: V3) => disc(p, c, 0.42, 0.14, 6))(a, [0, 4.72, 8.82])
    // the upper gable with its volutes
    const up: XY[] = !hi ? [[3.0, 8.4], [3.0, 9.6], [2.75, 10.2], [2.1, 11.0], [2.0, 11.7], ...arc(4.0, 12.25, 1.6, 2).slice(0, -1), [0, 12.25]] : [[3.0, 8.4], [3.05, 9.0], [2.95, 9.62], [2.78, 9.72], [2.76, 10.15], ...(hi ? [[2.52, 10.25], [2.36, 10.5], [2.28, 10.8]] as XY[] : [[2.4, 10.4]] as XY[]), [2.25, 11.1], [2.0, 11.14], [2.0, 11.72], ...arc(4.0, 12.25, 1.6, nA).slice(0, -1), [0, 12.25]]
    plate(g, mirror(up), 3.3, 4.02)
    const crown = arc(4.0, 12.25, 1.6, nA)
    if (!hi) plate(g, mirror([[2.14, 11.6], [2.14, 11.9], [1.6, 11.9], [0.8, 12.35], [0, 12.45]]), 3.3, 4.2)
    else plate(g, mirror([[2.0, 11.55], [2.14, 11.72], [2.14, 11.9], [1.6, 11.9], ...crown.slice(0, -1).map(([x, z]): XY => [x, z + 0.2]), [0, 12.45]]).filter(([, z], i, l) => i < l.length && z > 0).concat(mirrorDown(crown)), 3.3, 4.26)
    for (const e of [-1, 1]) volute(g, [e * 3.0, 9.12], 0.47, e, 3.3, 4.18)
    // the top piece, its neck, cap and gilt sun
    const top: XY[] = [[1.75, 11.9], [hi ? 1.72 : 1.9, 12.6], [1.42, 12.72], ...(hi ? [[1.02, 12.86], [0.82, 13.1], [0.66, 13.45]] as XY[] : [[0.85, 13.0]] as XY[]), [0.56, 13.9], [0.56, 14.02]]
    plate(g, mirror(top), 3.0, 3.72, true)
    if (hi) for (const e of [-1, 1]) volute(g, [e * 1.66, 12.42], 0.34, e, 2.95, 3.86)
    box(g, -0.76, 0.76, 2.9, 3.84, 13.98, hi ? 14.1 : 14.2); if (hi) box(g, -0.48, 0.48, 3.0, 3.72, 14.1, 14.34, { bottom: false, top: false })
    const sc: V3 = [0, 3.36, 15.95]
    for (const [x0, y0, z0, x1, y1, z1] of [[0.56, hi ? 0.46 : 0.38, 14.32, 0.2, 0.16, 14.52]]) {
      box(a, -x0, x0, 3.36 - y0, 3.36 + y0, hi ? z0 - 0.05 : 14.1, z0, { top: false })
      for (const [u, v, n] of [[1, 0, [1, 0]], [-1, 0, [-1, 0]], [0, 1, [0, 1]], [0, -1, [0, -1]]] as [number, number, XY][]) {
        const P = (x: number, y: number, z: number, e: number): V3 => (u ? [u * x, 3.36 + e * y, z] : [e * x, 3.36 + v * y, z])
        flat(a, P(x0, y0, z0, -1), P(x0, y0, z0, 1), P(x1, y1, z1, 1), P(x1, y1, z1, -1), [n[0] * 0.4, n[1] * 0.4, 0.9])
      }
    }
    at(a, [0, 3.36], 14.5, hi ? [[0.2, 0, 1, 0.3], [0.08, 0.18, 1, 0.5], [0.09, 0.26, 0.8, -0.5], [0.19, 0.38, 1, 0], [0.09, 0.51, 0.7, 0.7], [0.05, 0.6, 1, 0.2], [0.045, 1.22, 1, 0]] : [[0.18, 0, 1, 0.4], [0.06, 1.25, 1, 0.1]], hi ? 8 : 4)
    disc(a, [sc[0], sc[1] - 0.05, sc[2]], hi ? 0.25 : 0.38, 0.1, hi ? 12 : 6, true)
    if (hi) for (let k = 0, n = 12; k < n; k++) { const t = (k * TAU) / n, l = k % 2 ? 0.4 : 0.5, w = hi ? 0.055 : 0.13, c = Math.cos(t), s = Math.sin(t); plate(a, [[c * 0.22 + s * w, sc[2] + s * 0.22 - c * w], [c * l, sc[2] + s * l], [c * 0.22 - s * w, sc[2] + s * 0.22 + c * w]], sc[1] - 0.03, sc[1] + 0.03, true) }
    cartouche(a)
  }
  /** The upper cornice's lower edge, run back under it. */
  function mirrorDown(c: XY[]): XY[] { return [...c.slice(0, -1).reverse().map(([x, z]): XY => [-x, z - 0.02]).reverse(), [0, 12.23] as XY, ...c.slice(0, -1).reverse().map(([x, z]): XY => [x, z - 0.02])].filter((q, i, l) => i === 0 || Math.hypot(q[0] - l[i - 1][0], q[1] - l[i - 1][1]) > 0.01) }
  /** The head and sides of an open passage; its floor is the paving. */
  function archway(f: Face, p: Part, h: Rect, d: number, n: number) {
    const m = (h.s0 + h.s1) / 2, w = (h.s1 - h.s0) / 2, z = h.z1 - w, t = f.along, P = (i: number): XY => [m + w * Math.cos((Math.PI * i) / n), z + w * Math.sin((Math.PI * i) / n)]
    for (let i = 0; i < n; i++) {
      const a = P(i), b = P(i + 1), q = (Math.PI * (i + 0.5)) / n
      flat(p, f.at(...a), f.at(...b), f.at(b[0], h.z1), f.at(a[0], h.z1), f.n)
      flat(p, f.at(a[0], a[1], -d), f.at(b[0], b[1], -d), f.at(b[0], h.z1, -d), f.at(a[0], h.z1, -d), [-f.n[0], -f.n[1], 0]) // over the vault's inner end, below the flat ceiling
      flat(p, f.at(...a), f.at(...b), f.at(b[0], b[1], -d), f.at(a[0], a[1], -d), [-t[0] * Math.cos(q), -t[1] * Math.cos(q), -Math.sin(q)])
    }
    for (const e of [-1, 1]) flat(p, f.at(m + e * w, h.z0), f.at(m + e * w, z), f.at(m + e * w, z, -d), f.at(m + e * w, h.z0, -d), [-t[0] * e, -t[1] * e, 0])
  }
  /** A round plate facing +y. */
  function disc(p: Part, [x, y, z]: V3, r: number, t: number, n: number, back = false) {
    plate(p, Array.from({ length: n }, (_, i): XY => [x + r * Math.cos((i * TAU) / n), z + r * Math.sin((i * TAU) / n)]), y, y + t, back)
  }
  /** A rolled volute lying along y, with its spiral. */
  function volute(p: Part, [x, z]: XY, r: number, e: number, y0: number, y1: number) {
    const n = hi ? 12 : 5
    for (let i = 0; i < n; i++) {
      const P = (j: number, y: number): V3 => [x + r * Math.cos((j * TAU) / n), y, z + r * Math.sin((j * TAU) / n)], m = ((i + 0.5) * TAU) / n
      flat(p, P(i, y0), P(i + 1, y0), P(i + 1, y1), P(i, y1), [Math.cos(m), 0, Math.sin(m)])
      p.tri([x, y1, z], P(i, y1), P(i + 1, y1), undefined, undefined, undefined, [[0, 1, 0], [0, 1, 0], [0, 1, 0]])
    }
    if (!hi) return
    const pts = Array.from({ length: 10 }, (_, i): V3 => { const t = i / 9, a = Math.PI / 2 - e * t * TAU * 1.35, q = r * (0.86 - 0.66 * t); return [x + q * Math.cos(a) * 1, y1 + 0.01, z + q * Math.sin(a)] })
    tube(p, pts, pts.map((_, i) => r * (0.13 - 0.005 * i)), 3)
  }
  /** One acanthus leaf rising from a bell and curling over. */
  function acanthus(p: Part, [cx, cy]: XY, r: number, z: number, h: number, a: number, w: number, out: number, ribs: number) {
    const c = Math.cos(a), s = Math.sin(a), rows = hi && h > 0.8 ? [[0, 0.6, 0.02], [0.45, 1, 0.22], [0.82, 0.9, 0.72], [1, 0.5, 1]] : [[0, 0.6, 0.02], [0.6, 1, 0.35], [1, 0.6, 1]], l = rows.length - 1, P = (i: number, u: number, d: number): V3 => { const [t, ww, o] = rows[i], R = r + d + out * o, q = u * w * 0.5 * ww; return [cx + R * c - q * s, cy + R * s + q * c, z + h * t] }
    for (let i = 0; i < l; i++) for (const e of [-1, 1]) {
      const v = [P(i, 0, 0.05 * ribs * 0.6), P(i, e, 0), P(i + 1, e, 0), P(i + 1, 0, 0.05 * ribs * 0.6)]
      if (e > 0) p.quad(v[0], v[1], v[2], v[3]); else p.quad(v[1], v[0], v[3], v[2])
    }
    for (let i = 0; i < l; i++) p.quad(P(i, 1, 0), P(i, -1, 0), P(i + 1, -1, 0), P(i + 1, 1, 0)) // its back
    // the curled tip
    const tip: V3 = [cx + (r + out * 1.25) * c, cy + (r + out * 1.25) * s, z + h * 0.86]
    p.tri(P(l, 1, 0), P(l, -1, 0), tip); p.tri(P(l - 1, 0, 0), P(l, 1, 0), tip); p.tri(P(l, -1, 0), P(l - 1, 0, 0), tip)
  }
  /** A corner scroll of a capital. */
  function scroll(p: Part, c: V3, [u, v]: XY, r: number) {
    const l = Math.hypot(u, v), a = Math.atan2(v, u)
    ellipsoid(p, [c[0] + (u / l) * r * 0.4, c[1] + (v / l) * r * 0.4, c[2]], [r, r * 0.6, r], 5, 2, a)
  }
  function mask(p: Part, c: V3) {
    disc(p, c, 0.34, 0.08, 12)
    ellipsoid(p, [c[0], c[1] + 0.1, c[2] - 0.02], [0.17, 0.12, 0.22], 8, 5)
    for (let k = 0; k < 7; k++) { const t = -0.5 + (k * (Math.PI + 1)) / 6; ellipsoid(p, [c[0] + 0.33 * Math.cos(t), c[1] + 0.06, c[2] + 0.33 * Math.sin(t)], [0.13, 0.07, 0.08], 5, 2, 0, t) }
  }
  /** The gilt U of acanthus round the trident. */
  function cartouche(p: Part) {
    const y = 4.02, T = (o: XY[], w: number[]) => { for (const e of [-1, 1]) tube(p, o.map(([x, z]): V3 => [e * x, y + 0.03, z]), w, 3) }
    if (!hi) { T([[0, 9.62], [0.66, 10.0], [0.72, 10.7], [0.45, 11.3]], [0.15, 0.17, 0.16, 0.08]); T([[0.66, 10.05], [1.1, 10.3], [1.5, 10.0]], [0.12, 0.16, 0.07]); }
    else { T([[0, 9.62], [0.42, 9.75], [0.66, 10.15], [0.72, 10.6], [0.6, 11.0], [0.42, 11.25]], [0.13, 0.15, 0.13, 0.15, 0.14, 0.07])
    T([[0.62, 10.1], [0.95, 10.25], [1.3, 10.3], [1.5, 10.1], [1.35, 9.88], [1.18, 10.0]], [0.1, 0.13, 0.13, 0.11, 0.09, 0.05])
    T([[0.7, 10.55], [1.0, 10.85], [1.3, 10.95], [1.36, 11.15], [1.2, 11.2]], [0.09, 0.13, 0.12, 0.09, 0.04]) }
    if (!hi) return void plate(p, [[-0.2, 10.15], [0, 9.98], [0.2, 10.15], [0.22, 10.85], [0, 10.75], [-0.22, 10.85]], y, y + 0.07)
    T([[0.95, 10.25], [1.1, 10.5], [1.28, 10.55]], [0.09, 0.08, 0.03]); T([[0.72, 10.95], [0.9, 11.2], [0.8, 11.42]], [0.09, 0.08, 0.03]); T([[0.3, 11.35], [0.18, 11.5], [0.22, 11.68]], [0.05, 0.06, 0.02]); T([[1.3, 10.3], [1.55, 10.42], [1.62, 10.6]], [0.08, 0.06, 0.02])
    for (const e of [-1, 1]) for (const [x, z, r] of [[0.68, 10.18, 0.17], [0.73, 10.72, 0.15], [0.5, 9.8, 0.16]]) ellipsoid(p, [e * x, y + 0.06, z], [r, 0.12, r * 0.8], 5, 2)
    ellipsoid(p, [0, y + 0.06, 9.66], [0.24, 0.13, 0.17], 8, 4)
    // the trident
    const b = (o: XY[]) => plate(p, o, y, y + 0.08)
    b([[-0.05, 10.1], [0.05, 10.1], [0.045, 10.8], [0, 10.9], [-0.045, 10.8]])
    for (const e of [-1, 1]) { b([[e * 0.15, 10.25], [e * 0.21, 10.25], [e * 0.21, 10.88], [e * 0.15, 10.72]]); b([[e * 0.05, 10.18], [e * 0.21, 10.25], [e * 0.15, 10.32], [e * 0.05, 10.27]]) }
    b([[-0.09, 10.12], [0, 9.98], [0.09, 10.12]])
  }
  quarters(S.g, granite); quarters(S.r, red); quarters(S.a, leaf)

  // the pier's corner standing up between two gables
  for (const u of [-1, 1]) for (const v of [-1, 1]) { box(granite, Math.min(u * 3.6, u * 4.25), Math.max(u * 3.6, u * 4.25), Math.min(v * 3.6, v * 4.25), Math.max(v * 3.6, v * 4.25), ZE, 7.85, { bottom: false }) }
  // ===== The core: a square behind the gables, its corners cut above ========
  {
    const c = 1.15, sq: XY[] = [[-CORE, -CORE], [CORE, -CORE], [CORE, CORE], [-CORE, CORE]], oct: XY[] = [[-CORE + c, -CORE], [CORE - c, -CORE], [CORE, -CORE + c], [CORE, CORE - c], [CORE - c, CORE], [-CORE + c, CORE], [-CORE, CORE - c], [-CORE, -CORE + c]]
    for (let i = 0; i < 4; i++) new Face(sq[i], sq[(i + 1) % 4]).panel(granite, { s0: 0, s1: 2 * CORE, z0: ZE, z1: 10.4 })
    for (let i = 0; i < 8; i++) { const f = new Face(oct[i], oct[(i + 1) % 8]); f.panel(granite, { s0: 0, s1: f.length, z0: 10.4, z1: ZC }) }
    for (let i = 0; i < 4; i++) { // the facet that carries the cut corner back out
      const p = sq[i], a = oct[(i * 2 + 7) % 8], b = oct[i * 2], lo = 10.4, u: V3 = [p[0] / 5, p[1] / 5, 0.6]
      granite.tri([p[0], p[1], lo], [b[0], b[1], lo], [a[0], a[1], lo], undefined, undefined, undefined, [u, u, u].map((): V3 => [0, 0, 1]))
      if (hi) box(granite, Math.min(p[0], p[0] * 0.8), Math.max(p[0], p[0] * 0.8), Math.min(p[1], p[1] * 0.8), Math.max(p[1], p[1] * 0.8), 10.4, 10.62, { bottom: false })
    }
    fill(granite, oct, ZC); fill(granite, rectOf(HB), ZE)
    // the ceiling of the crossing
    flat(granite, [-AW, -AW, SPR + AW], [AW, -AW, SPR + AW], [AW, AW, SPR + AW], [-AW, AW, SPR + AW], [0, 0, -1])
    // the stone drum under the gilt foot
    const n = hi ? 40 : 10
    at(granite, [0, 0], 0, [[2.85, ZC - 0.05, 1, 0], [2.85, 12.95, 1, 0]], n); at(granite, [0, 0], 0, [[2.85, 12.95, 0, 1], [2.5, 13.02, 0, 1]], n); at(granite, [0, 0], 0, [[2.5, 13.02, 1, 0], [2.5, 13.52, 1, 0]], n); at(granite, [0, 0], 0, [[2.5, 13.52, 0, 1], [1.4, 13.52, 0, 1]], n)
  }
  function rectOf(h: number): XY[] { return [[-h, -h], [h, -h], [h, h], [-h, h]] }

  // ===== The column's foot, shaft and capital ================================
  {
    const n = hi ? 48 : 16
    if (!hi) at(gold, [0, 0], 13.52, [[2.27, 0, 1, 0], [2.0, 0.5, 1, 0.1], [2.05, 1.2, 0.9, 0.4], [1.62, 1.3, 1, 0]], 12)
    else at(gold, [0, 0], 13.52, [[2.24, 0, 0, -1], [2.27, 0.04, 1, 0], [2.24, 0.12, 1, 0.2], [2.02, 0.42, 0.95, 0.3], [2.0, 0.58, 1, 0], [1.92, 0.68, 1, 0], [1.97, 0.8, 1, 0], [1.9, 0.94, 1, 0], [2.02, 1.0, 0.8, -0.6], [2.08, 1.12, 1, 0], [2.0, 1.24, 0.7, 0.7], [1.66, 1.3, 0, 1], [1.62, 2.0, 1, 0], [1.45, 2.02, 0, 1]], 26)
    const m = hi ? 12 : 6
    for (let k = 0; k < m; k++) acanthus(leaf, [0, 0], 1.62, 14.78, 0.98, (k * TAU) / m, hi ? 0.88 : 1.2, 0.26, hi ? 4.5 : 1.5)
    if (hi) {
      for (let k = 0; k < 12; k++) { const a = ((k + 0.5) * TAU) / 12; ellipsoid(leaf, [1.88 * Math.cos(a - 0.26), 1.88 * Math.sin(a - 0.26), 15.68], [0.16, 0.3, 0.11], 6, 3, a - 0.26) }
      for (let k = 0; k < 20; k++) { const a = (k * TAU) / 20; tube(leaf, [[2.2 * Math.cos(a), 2.2 * Math.sin(a), 13.62], [2.09 * Math.cos(a), 2.09 * Math.sin(a), 13.82], [2.03 * Math.cos(a), 2.03 * Math.sin(a), 13.98]], [0.2, 0.24, 0.12], 3) }
      for (let k = 0; k < 24; k++) { const a = (k * TAU) / 24; ellipsoid(leaf, [2.03 * Math.cos(a), 2.03 * Math.sin(a), 14.64 + (k % 2 ? 0.05 : -0.05)], [0.08, 0.3, 0.1], 5, 2, a) }
    }
    // the shaft: twenty-four panels with narrow sunk flutes between them, in courses
    const R = (z: number) => RS + ((RT - RS) * (z - ZS)) / (ZK - ZS), courses = hi ? 9 : 1, z0 = ZS + 0.9
    if (!hi) at(marble, [0, 0], 0, [[RS, ZS, 1, 0], [RT, ZK, 1, 0]], 14)
    else {
      const F = 16, ring: [number, number][] = []
      for (let i = 0; i < F; i++) { const a = (i * TAU) / F, h = TAU / F; ring.push([a - h * 0.34, 0], [a + h * 0.34, 0], [a + h * 0.42, 0.09], [a + h * 0.58, 0.09]) }
      const joint = 0.05
      for (let c = 0; c < courses; c++) {
        const a = z0 + ((ZK - z0) * c) / courses, b = z0 + ((ZK - z0) * (c + 1)) / courses - joint, plain = c < 1 || c === courses - 1
        const pts = plain ? Array.from({ length: 32 }, (_, i): [number, number] => [(i * TAU) / 32, 0]) : ring
        for (let i = 0; i < pts.length; i++) {
          const [u, du] = pts[i], [v0, dv] = pts[(i + 1) % pts.length], v = i + 1 === pts.length ? v0 + TAU : v0, P = (t: number, d: number, z: number): V3 => [(R(z) - d) * Math.cos(t), (R(z) - d) * Math.sin(t), z], N = (t: number): V3 => [Math.cos(t), Math.sin(t), 0]
          marble.tri(P(u, du, a), P(v, dv, a), P(v, dv, b), undefined, undefined, undefined, [N(u), N(v), N(v)]); marble.tri(P(u, du, a), P(v, dv, b), P(u, du, b), undefined, undefined, undefined, [N(u), N(v), N(u)])
        }
        // the open joint: a groove, its lips and its dark bed
        const q = b + joint
        at(granite, [0, 0], 0, [[R(b) - 0.1, b - 0.12, 1, 0], [R(q) - 0.1, q + 0.12, 1, 0]], 16)
      }
    }
    // the capital
    at(gold, [0, 0], ZK, !hi ? [[1.36, -0.02, 0.6, -0.8], [1.56, 0.2, 1, 0], [1.42, 1.8, 1, -0.1], [1.95, 3.82, 0.8, -0.6], [1.4, 3.83, 0, 1]] : [[1.36, -0.02, 0, -1], [1.5, 0, 0.6, -0.8], [1.56, 0.14, 1, 0], [1.5, 0.28, 0.7, 0.7], [1.38, 0.3, 0.5, 0.8], [1.42, 1.8, 1, -0.05], [1.6, 3.0, 1, -0.4], [1.95, 3.82, 0.8, -0.6], [1.4, 3.83, 0, 1]], hi ? 32 : 10)
    const L = hi ? 8 : 4
    for (let k = 0; k < L; k++) { acanthus(leaf, [0, 0], 1.42, ZK + 0.28, 1.5, ((k + 0.5) * TAU) / L, hi ? 1.05 : 1.6, 0.5, 5); acanthus(leaf, [0, 0], 1.46, ZK + 0.5, 2.55, (k * TAU) / L, hi ? 1.0 : 1.5, 0.62, 5) }
    for (let k = 0; k < 4; k++) {
      const a = TAU / 8 + (k * TAU) / 4, c = Math.cos(a), s = Math.sin(a), at3 = (r: number, z: number, o = 0): V3 => [r * c - o * s, r * s + o * c, ZK + z]
      // corner volutes on their stalks
      hi ? tube(leaf, [at3(1.55, 1.9), at3(1.9, 2.8), at3(2.5, 3.5), at3(2.95, 3.6), at3(3.05, 3.25), at3(2.8, 3.05), at3(2.68, 3.28)], [0.2, 0.26, 0.28, 0.28, 0.25, 0.2, 0.13], 6) : tube(leaf, [at3(1.55, 1.9), at3(2.2, 3.2), at3(2.95, 3.6), at3(2.85, 3.0)], [0.22, 0.32, 0.36, 0.25], 3)
      if (hi) { for (const e of [-1, 1]) tube(leaf, [at3(1.55, 2.2, e * 0.45), at3(1.95, 2.9, e * 0.8), at3(2.1, 3.45, e * 1.1), at3(1.95, 3.5, e * 1.42), at3(1.85, 3.2, e * 1.4), at3(1.95, 3.2, e * 1.2)], [0.1, 0.14, 0.15, 0.13, 0.1, 0.05], 5); ellipsoid(leaf, at3(2.55, 2.75), [0.3, 0.2, 0.32], 7, 4, a) }
      const b = (k * TAU) / 4, F = (r: number, z: number): V3 => [r * Math.cos(b), r * Math.sin(b), ZK + z]
      ellipsoid(leaf, F(1.98, 4.0), [0.2, 0.34, 0.36], hi ? 8 : 5, hi ? 5 : 3, b)
      if (hi) for (let j = 0; j < 5; j++) { const t = (j * TAU) / 5 + 0.3; ellipsoid(leaf, [1.98 * Math.cos(b) - 0.36 * Math.sin(b) * Math.cos(t), 1.98 * Math.sin(b) + 0.36 * Math.cos(b) * Math.cos(t), ZK + 4.0 + 0.36 * Math.sin(t)], [0.14, 0.18, 0.18], 5, 2, b) }
    }
    // the abacus: four hollowed sides, three mouldings
    const ab = (k: number): XY[] => { const o: XY[] = [], n = hi ? 8 : 2; for (let q = 0; q < 4; q++) { const c = [1, 0, -1, 0][q], s = [0, 1, 0, -1][q]; for (let i = 0; i <= n; i++) { const t = -1 + (2 * i) / n, u = 2.2 * t * k, v = -(1.78 + 0.62 * t * t) * k; o.push([u * c - v * s, u * s + v * c]) } } return o }
    const step = (k: number, a: number, b: number) => { const o = ab(k); o.forEach((p, i) => { const f = new Face(p, o[(i + 1) % o.length]); f.panel(gold, { s0: 0, s1: f.length, z0: a, z1: b }) }); fill(gold, o, a, false); fill(gold, o, b) }
    if (hi) { step(0.93, 49.1, 49.32); step(0.98, 49.32, 49.55); step(1.04, 49.55, ZA) } else step(1.02, 49.15, ZA)
    // the bronze cushion and the gilt globe with its seam
    at(bronze, [0, 0], ZA, [[1.32, -0.02, 1, 0], [1.34, 0.1, 1, 0], [1.2, 0.2, 0.6, 0.8], [1.14, 0.5, 1, 0], [1.0, 0.62, 0.5, 0.85], [0.3, 0.66, 0, 1]], hi ? 28 : 12)
    const zg = 51.18, rg = 1.06, k = hi ? 11 : 4, g: [number, number, number, number][] = Array.from({ length: k + 1 }, (_, i) => { const t = -Math.PI / 2 + (Math.PI * i) / k; return [Math.max(0, rg * Math.cos(t)), rg * Math.sin(t), Math.cos(t), Math.sin(t)] })
    at(gold, [0, 0], zg, g, hi ? 24 : 10)
    if (hi) { at(bronze, [0, 0], zg, [[1.0, -0.05, 0, -1], [1.13, -0.04, 0.8, -0.6]], 24); at(bronze, [0, 0], zg, [[1.13, -0.04, 1, 0], [1.13, 0.04, 1, 0]], 24); at(bronze, [0, 0], zg, [[1.13, 0.04, 0.6, 0.8], [1.0, 0.05, 0, 1]], 24) }
  }

  // ===== Berehynia ===========================================================
  {
    const n = hi ? 24 : 8, Z = FOOT, el = (z: number, rx: number, ry: number, y = 0, x = 0): V3[] => Array.from({ length: n }, (_, i): V3 => { const a = (i * TAU) / n; return [x + rx * Math.cos(a), y + ry * Math.sin(a), Z + z] })
    const M = (vx: number, z: number, y = 0): V3 => [-vx, y, Z + z] // from the photo's left-right to the model's
    // skirt, tunic, bodice with its gathered overhang, neck
    solid(bronze, [el(-0.1, 0.62, 0.5), el(0.1, 0.68, 0.54), el(1.15, 0.66, 0.52)])
    solid(bronze, [el(1.08, 0.88, 0.68), ...(hi ? [el(2.2, 0.87, 0.68)] : []), el(3.6, 0.82, 0.64), el(4.6, 0.72, 0.56), el(4.95, 0.68, 0.52)])
    solid(bronze, [el(4.82, 0.84, 0.64), el(4.95, 0.9, 0.68, 0.02), el(5.5, 0.88, 0.62, 0.03), el(6.0, 0.8, 0.5), el(6.25, 0.5, 0.36), el(6.36, 0.2, 0.2, 0.03)])
    tube(bronze, [[0, 0.03, Z + 6.3], [0, 0.06, Z + 6.62]], [0.17, 0.16], hi ? 10 : 5)
    if (hi) ellipsoid(bronze, [0, 0.08, Z + 6.82], [0.3, 0.34, 0.4], hi ? 14 : 7, hi ? 9 : 4)
    ellipsoid(bronze, [0, -0.04, Z + 6.88], [0.345, 0.36, 0.4], hi ? 14 : 6, hi ? 8 : 3)
    const band = (z0: number, z1: number, rx: number, ry: number) => { const a = el(z0, rx, ry), b = el(z1, rx, ry), i0 = el(z0, rx - 0.09, ry - 0.09), i1 = el(z1, rx - 0.09, ry - 0.09); for (let i = 0; i < n; i++) { const j = (i + 1) % n; gold.quad(a[i], a[j], b[j], b[i]); gold.quad(i0[i], i0[j], a[j], a[i]); gold.quad(b[i], b[j], i1[j], i1[i]) } }
    band(1.14, 1.5, 0.945, 0.745); band(0.06, 0.34, 0.75, 0.61)
    if (hi) {
      band(4.72, 4.9, 0.78, 0.62)
      // brow, nose and the shadowed folds of the hair; the circlet and its loops of ribbon
      ellipsoid(bronze, [0, 0.42, Z + 6.8], [0.045, 0.06, 0.12], 6, 4); ellipsoid(bronze, [0, 0.37, Z + 6.6], [0.1, 0.05, 0.035], 6, 3)
      for (const e of [-1, 1]) ellipsoid(bronze, [e * 0.12, 0.375, Z + 6.94], [0.085, 0.05, 0.03], 6, 3)
      const ci = Array.from({ length: 17 }, (_, i): V3 => { const a = (i * TAU) / 16; return [0.355 * Math.cos(a), -0.03 + 0.385 * Math.sin(a), Z + 7.07] }); tube(gold, ci, ci.map(() => 0.045), 5)
      for (const [x, z, r] of [[0.52, 7.02, 0.24], [0.62, 6.82, 0.2], [-0.52, 6.98, 0.26], [-0.66, 6.78, 0.22], [-0.7, 7.08, 0.18]]) { const o = Array.from({ length: 9 }, (_, i): V3 => { const a = (i * TAU) / 8; return [x + r * Math.cos(a), -0.05, Z + z + r * 0.75 * Math.sin(a)] }); tube(bronze, o, o.map(() => 0.035), 3) }
      // the gathers of the bodice and the pleats of skirt and underskirt
      for (let i = 0; i < 13; i++) { const a = ((i + 0.5) * TAU) / 13, c = Math.cos(a), s = Math.sin(a); tube(bronze, [[0.86 * c, 0.65 * s, Z + 4.88], [0.88 * c, 0.63 * s, Z + 5.4], [0.74 * c, 0.46 * s, Z + 6.02]], [0.075, 0.065, 0.02], 3) }
      for (let i = 0; i < 9; i++) { const a = 0.35 + (i * (Math.PI - 0.7)) / 8, c = Math.cos(a), s = Math.sin(a); tube(bronze, [[0.68 * c, 0.54 * s, Z + 0.3], [0.67 * c, 0.53 * s, Z + 1.12]], [0.06, 0.05], 4) }
      for (const e of [-1, 1]) for (const a of [0.15, 0.55, 0.95]) tube(bronze, [[e * 0.86 * Math.cos(a), 0.67 * Math.sin(a), Z + 1.6], [e * 0.83 * Math.cos(a), 0.65 * Math.sin(a), Z + 3.2], [e * 0.7 * Math.cos(a), 0.54 * Math.sin(a), Z + 4.7]], [0.05, 0.055, 0.03], 4)
      // her toes, and the gold lattice woven over the back of the skirt
      for (const e of [-1, 1]) ellipsoid(bronze, [e * 0.22, 0.55, Z + 0.02], [0.13, 0.22, 0.09], 8, 4)
      for (let r = 0; r < 11; r++) for (let i = 0; i < 9; i++) {
        const z = 1.72 + r * 0.265, t = (z - 1.1) / 3.6, rx = 0.88 - 0.17 * t * t + 0.03, ry = 0.68 - 0.13 * t * t + 0.03, a = Math.PI * 1.06 + ((i + (r % 2) / 2) * Math.PI * 0.88) / 9, h = 0.088, dz = 0.135
        const Q = (da: number, zz: number, o: number): V3 => [(rx + o) * Math.cos(a + da), (ry + o) * Math.sin(a + da), Z + zz], o4 = [Q(-h * 1.5, z, -0.05), Q(0, z - dz, -0.05), Q(h * 1.5, z, -0.05), Q(0, z + dz, -0.05)], c = Q(0, z, 0.045)
        for (let k = 0; k < 4; k++) leaf.tri(o4[k], o4[(k + 1) % 4], c)
      }
    }
    // the ends of the sash, gilt towards the fringe
    for (const [x0, z0, x1, z1, y0, y1, w] of [[-0.3, 4.8, -0.52, 3.35, 0.62, 0.72, 0.3], [0.34, 4.8, 0.44, 3.5, 0.6, 0.7, 0.34]]) {
      const L = Math.hypot(x1 - x0, z1 - z0), U: V3 = [-(x1 - x0) / L, (y1 - y0) / L, (z1 - z0) / L], V: V3 = [1, 0, 0]
      slab(bronze, [-x0, y0, Z + z0], U, V, [[0, -w * 0.35], [L, -w / 2], [L, w / 2], [0, w * 0.35]], 0.1)
      slab(gold, [-x1, y1 + 0.01, Z + z1], [U[0] * 0.8, 0.02, -1], V, [[-0.75, -w * 0.18], [0.42, -w * 0.3], [0.42, w * 0.3], [-0.75, w * 0.18]], 0.13)
    }
    const back = (vx: number) => -Math.max(0, Math.abs(vx) - 0.55) * 0.42 // the arms sweep back from the shoulders
    // the sleeves: wide bags of cloth hanging from the raised arms
    type St = [number, number, number, number, number, number] // top x z, bottom x z, half depth, y
    const arms: { st: St[]; wrist: V3; hand: V3 }[] = [
      { st: [[0.4, 6.1, 0.5, 4.9, 0.48, 0], [0.85, 6.28, 0.95, 4.12, 0.52, -0.04], [1.08, 6.72, 1.72, 4.6, 0.6, -0.08], [1.28, 7.18, 2.16, 5.45, 0.52, -0.08], [1.42, 7.6, 2.3, 6.45, 0.42, -0.05], [1.54, 7.86, 2.12, 7.2, 0.26, 0], [1.62, 7.9, 1.95, 7.58, 0.16, 0]], wrist: M(1.76, 7.7, back(1.76)), hand: M(1.7, 8.14, back(1.7) + 0.05) },
      { st: [[-0.4, 6.1, -0.5, 4.9, 0.48, 0], [-0.82, 6.45, -0.98, 4.15, 0.52, -0.02], [-1.0, 6.92, -1.7, 5.0, 0.58, -0.02], [-1.22, 7.32, -2.14, 5.95, 0.48, 0], [-1.5, 7.46, -2.14, 6.68, 0.36, 0.04], [-1.74, 7.42, -2.14, 7.0, 0.22, 0.06], [-1.84, 7.36, -2.06, 7.16, 0.14, 0.06]], wrist: M(-1.96, 7.24, back(1.96) + 0.06), hand: M(-1.9, 7.76, back(1.9) + 0.1) },
    ]
    for (const { st: all, wrist, hand } of arms) {
      const st = hi ? all : all.filter((_, i) => i !== 5)
      const m = hi ? 12 : 6, P = ([tx, tz, bx, bz, d, y]: St, a: number, k = 1): V3 => { const cx = (tx + bx) / 2, cz = (tz + bz) / 2; return M(cx + ((tx - bx) / 2) * Math.sin(a) * k, cz + ((tz - bz) / 2) * Math.sin(a) * k, y + back(cx) + d * Math.cos(a) * k) }
      const fine: St[] = !hi ? st : st.flatMap((q, i): St[] => { if (i + 1 === st.length) return [q]; const A = st[Math.max(0, i - 1)], C = st[i + 1], D = st[Math.min(st.length - 1, i + 2)]; return [q, q.map((v, k) => (9 * (v + C[k]) - A[k] - D[k]) / 16) as St] })
      const rings = fine.map((s) => Array.from({ length: m }, (_, i) => P(s, (i * TAU) / m)))
      const raw = new Part(); solid(raw, rings)
      // wind it outwards whichever arm it is
      const cx = -(st[3][0] + st[3][2]) / 2, cz = Z + (st[3][1] + st[3][3]) / 2; let vote = 0
      for (let i = 0; i < raw.pos.length; i += 9) { const c = [0, 1, 2].map((k) => (raw.pos[i + k] + raw.pos[i + 3 + k] + raw.pos[i + 6 + k]) / 3); vote += (c[0] - cx) * raw.nrm[i] + (c[1] - cz) * raw.nrm[i + 1] + c[2] * raw.nrm[i + 2] }
      for (let i = 0; i < raw.pos.length; i += 9) { const v = [0, 3, 6].map((k): V3 => [raw.pos[i + k], -raw.pos[i + k + 2], raw.pos[i + k + 1]]); vote > 0 ? bronze.tri(v[0], v[1], v[2]) : bronze.tri(v[0], v[2], v[1]) }
      if (hi) for (const a of [-1.1, -0.55, 0.05, 0.6, Math.PI + 1.1, Math.PI + 0.5, Math.PI - 0.1, Math.PI - 0.65]) tube(bronze, st.slice(1, 6).map((s) => P(s, a, 1.0)), [0.03, 0.08, 0.085, 0.07, 0.03], 3)
      tube(bronze, [wrist, hand], [0.11, 0.085], hi ? 8 : 4); ellipsoid(bronze, [hand[0], hand[1], hand[2] + 0.1], [0.12, 0.1, 0.17], hi ? 8 : 4, hi ? 5 : 2)
    }
    // the embroidered cloths flying out from her hands, a gilt stripe between bronze ones
    const cloth = (b0: XY, b1: XY, all: XY[], tips = hi ? all : all.filter((_, i) => !(i % 2))) => tips.forEach(([tx, tz], k) => {
      const f = k / (tips.length - 1), bx = b0[0] + (b1[0] - b0[0]) * f, bz = b0[1] + (b1[1] - b0[1]) * f, L = Math.hypot(tx - bx, tz - bz), dx = (tx - bx) / L, dz = (tz - bz) / L, w = hi ? 0.33 : 0.42
      const U: V3 = [-dx, -0.42 * Math.abs(dx), dz], V: V3 = [dz, 0, dx]
      const o = M(bx, bz, back(bx) - 0.06 - 0.075 * (k % 2)), t = hi ? 0.1 : 0.12
      slab((hi ? k % 2 : k === 1) ? gold : bronze, o, U, V, [[0, -w * 0.6], [L * 0.9, -w], [L * 1.07, w * 0.75], [L * 0.98, w], [0, w * 0.6]], t)
      if (hi && !(k % 2)) for (const e of [1, -1]) for (const v of [-0.42, 0.36]) slab(gold, [o[0], o[1] + e * 0.07, o[2]], U, V, [[L * 0.2, w * (v - 0.12)], [L * 0.88, w * (v - 0.14)], [L * 0.9, w * (v + 0.14)], [L * 0.2, w * (v + 0.12)]], 0.09)
    })
    cloth([1.75, 7.95], [2.1, 7.0], [[2.82, 8.98], [3.12, 8.5], [3.26, 7.98], [3.02, 7.45], [2.66, 6.98]])
    cloth([-2.0, 7.55], [-2.15, 6.85], [[-3.16, 8.02], [-3.42, 7.68], [-3.48, 7.25], [-3.12, 6.8], [-2.72, 6.45]])
    // the branch of guelder rose arched over her head
    const br: [number, number, number][] = [[-2.15, 7.5, -0.55], [-1.9, 7.98, -0.44], [-1.4, 8.22, -0.2], [-0.9, 8.55, 0.05], [-0.2, 8.72, 0.2], [0.5, 8.62, 0.16], [1.1, 8.42, -0.05], [1.7, 8.12, -0.36], [2.25, 7.92, -0.58], [2.7, 7.78, -0.75]]
    tube(gold, br.map(([x, z, y]) => M(x, z, y)), br.map((_, i) => (hi ? 0.06 : 0.16) - (i === 0 || i === br.length - 1 ? 0.03 : 0)), hi ? 5 : 4)
    let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    for (let k = 0, N = hi ? 72 : 7; k < N; k++) {
      const t = ((k + 0.5) / N) * (br.length - 1), i = Math.min(br.length - 2, Math.floor(t)), f = t - i, q = [0, 1, 2].map((j) => br[i][j] * (1 - f) + br[i + 1][j] * f), s = hi ? 0.19 : 0.03, a = rnd() * TAU
      const c = M(q[0] + s * (rnd() - 0.5) * 1.6, q[1] + s * Math.sin(a) * 1.1, q[2] + s * Math.cos(a) * 1.1)
      if (hi && k % 4) slab(leaf, c, [Math.cos(a), 0.4 * Math.sin(a * 2), Math.sin(a)], [-Math.sin(a), 0.5, Math.cos(a)], [[-0.16, 0], [0, -0.12], [0.22, 0], [0, 0.12]], 0.05)
      else ellipsoid(leaf, c, hi ? [0.15, 0.14, 0.14] : [0.24, 0.2, 0.2], 5, hi ? 3 : 2)
    }
  }

  // ===== The round platform, its steps and its skylights =====================
  {
    const n = hi ? 64 : 24, P = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z], ro = 0.17
    // paving (red-brown and grey granite)
    for (let i = 0; i < n; i++) { const a = (i * TAU) / n, b = ((i + 1) * TAU) / n; pave.tri([0, 0, 0], P(R1, a, 0), P(R1, b, 0), undefined, undefined, undefined, [[0, 0, 1], [0, 0, 1], [0, 0, 1]]) }
    const half = TAU / 8 - 0.36 // half the angle of a stair; a skylight fills the rest, at the corners
    for (let q = 0; q < 4; q++) {
      const m = (q * TAU) / 4, c = m + TAU / 8, gh = TAU / 8 - half
      const top = (a: number, r: number) => ground(r * Math.cos(a), r * Math.sin(a))
      // a stair: treads from the platform down to the ground drawn there
      const lowest = Math.max(...[-1, 0, 1].map((e) => top(m + e * half, R2))), RI = hi ? 0.155 : 0.31, N = Math.min(11, Math.max(0, Math.ceil(-lowest / RI) - 1)), w = hi ? 0.27 : 0.54, k = hi ? 5 : 2
      const A = (i: number) => m - half + (2 * half * i) / k
      for (let s = 0; s <= N; s++) {
        const r = R1 + s * w, z = -s * RI, zn = s === N ? -PF : z - RI
        for (let i = 0; i < k; i++) {
          const v = (A(i) + A(i + 1)) / 2
          flat(pave, P(r, A(i), zn), P(r, A(i + 1), zn), P(r, A(i + 1), z), P(r, A(i), z), [Math.cos(v), Math.sin(v), 0])
          if (s < N) flat(pave, P(r, A(i), z - RI), P(r, A(i + 1), z - RI), P(r + w, A(i + 1), z - RI), P(r + w, A(i), z - RI), [0, 0, 1])
        }
      }
      // a skylight: a kerb round the platform, sloping glass, a bench-high kerb at its foot
      const zo = Math.min(0.02, Math.max(...[-1, 0, 1].map((e) => top(c + e * gh, R2))) + 0.55), g = hi ? 6 : 2, B = (i: number) => c - gh + (2 * gh * i) / g, K = ro + 0.05
      const ringWall = (r0: number, r1: number, z0: number, z1: number, b: Part = red) => {
        for (let i = 0; i < g; i++) {
          const v = (B(i) + B(i + 1)) / 2, o: V3 = [Math.cos(v), Math.sin(v), 0], u: V3 = [-o[0], -o[1], 0]
          flat(b, P(r1, B(i), z0), P(r1, B(i + 1), z0), P(r1, B(i + 1), z1), P(r1, B(i), z1), o); flat(b, P(r0, B(i), z0), P(r0, B(i + 1), z0), P(r0, B(i + 1), z1), P(r0, B(i), z1), u); flat(b, P(r0, B(i), z1), P(r0, B(i + 1), z1), P(r1, B(i + 1), z1), P(r1, B(i), z1), [0, 0, 1])
        }
      }
      ringWall(R1 - 0.32, R1, -0.3, 0.34); ringWall(R2 - 0.38, R2, -PF, zo + 0.18)
      const r0 = R1 - 0.02, r1 = R2 - 0.36, za = 0.12, zb = Math.min(za - 0.02, zo + 0.02), sl = (za - zb) / (r1 - r0)
      for (let i = 0; i < g; i++) {
        const v = (B(i) + B(i + 1)) / 2, N3: V3 = [Math.cos(v) * sl, Math.sin(v) * sl, 1]
        flat(glass, P(r0, B(i), za), P(r0, B(i + 1), za), P(r1, B(i + 1), zb), P(r1, B(i), zb), N3)
        if (hi && i) bar(granite, P(r0, B(i), za), P(r1, B(i), zb), 0.09, 0.07)
      }
      if (hi) for (const f of [0.5]) for (let i = 0; i < g; i++) { const r = r0 + (r1 - r0) * f, z = za + (zb - za) * f; bar(granite, P(r, B(i), z), P(r, B(i + 1), z), 0.08, 0.07) }
      // the cheeks beside the stairs and the granite balls at their feet
      for (const e of [-1, 1]) {
        const a = c + e * gh, t: XY = [-Math.sin(a) * e, Math.cos(a) * e], th = 0.42, pt = (r: number, o: number, z: number): V3 => [r * Math.cos(a) - t[0] * o, r * Math.sin(a) - t[1] * o, z]
        const prof: [number, number][] = [[R1 - 0.32, 0.36], ...(hi ? [[R1 + 0.05, 0.36]] as XY[] : []), [R2 - 0.45, zo + 0.3], [R2 + 0.12, zo + 0.3]]
        for (const [o, sg] of [[0, 1], [th, -1]]) for (let i = 0; i + 1 < prof.length; i++) flat(red, pt(prof[i][0], o, -PF), pt(prof[i + 1][0], o, -PF), pt(...([prof[i + 1][0], o, prof[i + 1][1]] as V3)), pt(...([prof[i][0], o, prof[i][1]] as V3)), [t[0] * sg, t[1] * sg, 0])
        for (let i = 0; i + 1 < prof.length; i++) flat(red, pt(prof[i][0], 0, prof[i][1]), pt(prof[i][0], th, prof[i][1]), pt(prof[i + 1][0], th, prof[i + 1][1]), pt(prof[i + 1][0], 0, prof[i + 1][1]), [0, 0, 1])
        const o3: V3 = [Math.cos(a), Math.sin(a), 0]
        flat(red, pt(R2 + 0.12, 0, -PF), pt(R2 + 0.12, th, -PF), pt(R2 + 0.12, th, zo + 0.3), pt(R2 + 0.12, 0, zo + 0.3), o3); flat(red, pt(R1 - 0.32, 0, 0), pt(R1 - 0.32, th, 0), pt(R1 - 0.32, th, 0.36), pt(R1 - 0.32, 0, 0.36), [-o3[0], -o3[1], 0])
        const s = pt(R2 - 0.18, th / 2, zo + 0.3)
        at(red, [s[0], s[1]], s[2], hi ? [[0.2, 0, 1, 0], [0.17, 0.09, 0.9, 0.5], ...Array.from({ length: 5 }, (_, i): [number, number, number, number] => { const q = -1.1 + (i * (Math.PI / 2 + 1.1)) / 4; return [0.3 * Math.cos(q), 0.38 + 0.3 * Math.sin(q), Math.cos(q), Math.sin(q)] })] : [[0.2, 0, 1, -0.2], [0.3, 0.36, 1, 0.1], [0, 0.66, 0, 1]], hi ? 7 : 4)
      }
    }
    function bar(p: Part, a: V3, b: V3, w: number, h: number) {
      const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]), s: V3 = [(-d[1] / l) * w / 2, (d[0] / l) * w / 2, 0], q = (v: V3, e: number, u: number): V3 => [v[0] + s[0] * e, v[1] + s[1] * e, v[2] + u]
      flat(p, q(a, -1, h), q(b, -1, h), q(b, 1, h), q(a, 1, h), [0, 0, 1]); for (const e of [-1, 1]) flat(p, q(a, e, -0.02), q(b, e, -0.02), q(b, e, h), q(a, e, h), [s[0] * e, s[1] * e, 0])
    }
  }

  for (const p of new Set([granite, marble, red, gold, bronze, glass, pave, leaf])) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += PF
  // Night: lamps on the base wash the shaft's foot and fade upwards; the base is dimmer, the figure nearly dark.
  const wash = (p: V3, n: V3) => (p[2] > 54 ? 0.06 : p[2] > 16.4 && Math.hypot(p[0], p[1]) < 3.3 ? 0.85 - 0.65 * Math.min(1, (p[2] - 16.4) / 31) : n[2] > 0.8 ? 0.1 : 0.4)
  const m = (name: string, color: number, rough: number, metal = 0): MaterialSpec => { const f = finish(name, color, rough, metal); return { name: f.name, color: f.color, roughness: rough, ...(metal ? { metal } : {}), floodlight: wash } }
  const gilt = m('gold-leaf', 0xe3b04a, 0.28, 1), G = welded(gold, 50), Lf = welded(leaf, hi ? 40 : 30)
  G.pos.push(...Lf.pos); G.nrm.push(...Lf.nrm); G.uv.push(...Lf.uv)
  return [
    { part: granite, material: m('grey-granite', hi ? 0xc3c0b8 : 0xcac7c0, 0.8) },
    ...(hi ? [{ part: marble, material: m('white-marble', 0xdedcd6, 0.6) }] : []),
    { part: red, material: { ...m('red-granite', 0x7b6860, 0.65), floodlight: undefined } },
    { part: pave, material: { ...m('paving-granite', 0xa39a91, 0.8), floodlight: undefined } },
    { part: G, material: gilt },
    { part: welded(bronze, hi ? 60 : 75), material: m('bronze-patina', 0x607a72, 0.6) },
    { part: glass, material: { ...m('glass', 0x7fa3ad, 0.24), floodlight: undefined } },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

if (import.meta.main) {
  const extras = { landmark: 'Independence Monument', wikidata: 'Q3917633', bearing: BEARING, osm: 'way/171599273' }
  for (const hi of [false, true]) {
    const parts = build(hi), max = hi ? 1520000 : 250000, cap = hi ? 38500 : 6300, size = () => writeGlb('Independence Monument', parts, extras).length, tris = () => parts.reduce((n, p) => n + p.part.triangles, 0)
    const t0 = tris(), b0 = size(), added = process.env.OPEN ? 0 : closeUp(parts, roomFor(t0, cap, b0, max))
    const glb = writeGlb('Independence Monument', parts, extras), file = `${ID}${hi ? '.detail' : ''}.glb`
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, tris(), 'triangles', (glb.length / 1000).toFixed(0), 'KB; before closing', t0, 'added', added)
    if (process.env.PARTS) for (const p of parts) console.log('  ', p.material.name, p.part.triangles)
  }
}
