/**
 * St George's Cathedral of the Vydubychi Monastery, Kyiv (1696-1701, Ukrainian Baroque): a white church on a cross plan, nine parts, five
 * green domes, one over each arm and the highest over the crossing. Coarse and detail model from one set of measures, built with
 * the helpers of kyiv-saint-sophia-cathedral.ts. The bell tower, the refectory and St Michael's church are not part of it.
 *
 * Frame: origin at the centroid of the OSM outline, 30.567561 E 50.416742 N. The apse looks to compass 105, so bearing is 15; in the
 * code +x runs to the apse, +y to the north arm. Heights in the code are over the yard; LIFT is added at the end.
 *
 * LIFT 6.6: the map's ground (Mapterhorn) falls about 7 m across the church, from the south-west to the north-east; photos show a yard that is
 * nearly level. Doors and plinth start at LIFT, on a plain light grey base that shows most at the north arm and the north-east corner.
 *
 * Measured from photos: cameras fitted to eight of them (mostly under 5 px left over), with shared places and heights of the five
 * crosses. Scale: no published size was found. People beside the wall give 1.13 m to the unit used, the bearings to the
 * bell tower, the refectory and St Michael's church 1.19, the width of the OSM outline 1.03 (east-west) to 1.17; 1.13 is used, so every
 * size may be off by about 5 %. Tip of the main cross 49.0 m, other crosses 39.9, eave 18.8, plan 30.8 x 25.8 m.
 * The OSM outline (way/220770815, ODbL) is a rough hexagon, 28 x 27 m; the plan here comes from the photos. Direction: 106.6 degrees
 * from the fit, 98 to 105 from the outline.
 *
 * Seen: east, north-east, south-east, north-west, west front and, from the hill, all roofs. Copied or guessed: the south arm repeats the north one,
 * the south-west corner part the north-west one. The fronts of the north and south arms are only seen at a sharp slant; they get the west
 * front's portal (a photo of a second portal with another picture exists, its side is not known). Estimated: reveals and reliefs.
 * Left out: the diamond pattern of the roof sheets, window lattices, rays of the crosses finer than the helper draws, cameras and cables.
 *
 * State: Commons photo of 20 June 2026 shows the church whole, domes green, lanterns and small bulbs gilt. Green with gold stars is the
 * neighbouring bell tower (blue there), not this church.
 * Night: floodlights in the garden light the white walls and, weaker, the domes (photo of 2017); windows dark.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  - Георгіївський собор (Видубицький монастир) 20.06.26.jpg, Liliia2022, CC BY-SA 4.0 (east, newest)
 *  - Собор Георгіївський 2021-1.jpg (north-east), 2021-2.jpg (north-west), Сергій Венцеславський, CC BY-SA 4.0
 *  - Vydubychi Monastery (Kyiv, Ukraine) ... (50916236272).jpg, Sasha India, CC BY 2.0 (east, 2020)
 *  - Георгіївський собор DSC 0318.jpg, Сарапулов, CC BY-SA 4.0 (2018, from the north, above)
 *  - Георгіївський собор (Видубицький монастир) 04.jpg, Сарапулов, CC BY-SA 4.0 (2016, west portal)
 *  - Комплекс споруд Видубицького монастиря, дзвіниця та Георгіївський собор - вид з ботанічного саду.jpg; ..., Георгіївський собор.jpg;
 *    ..., Георгіївський собор, вечірня підсвітка.jpg, R naumov, CC BY-SA 4.0 (2017: west, south-east, night)
 *  - Выдубицкий монастырь вид с ботсада.JPG, Igor Chudo, CC BY-SA 4.0 (2009, roofs from the hill)
 *  - Saint georg cathedral detail.jpg, Laila nav, CC BY-SA 4.0 (2015, shield and capitals)
 * Dates: https://uk.wikipedia.org/wiki/Георгіївський_собор_(Видубицький_монастир)
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { baroqueDome, block, box, lathe, ngon, on, plane, plate, raise, save, wall, type DomePaint, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 6.6 // the yard over y = 0, for the slope in the map's ground (see the header)
const WHITE = finish('plaster-white', 0xf3f1ec), GREEN = finish('roof-green', 0x69925e, 0.7), GOLD = finish('gold-leaf', 0xe3b04a, 0.26, 1)
const BASE = finish('base-grey', 0xc9c8c4), GRANITE = finish('granite-dark', 0x6f7276), SASH = finish('sash-red', 0x7d4743)
const PIPE = finish('pipe-green', 0x3f5f4b), ICON = finish('icon-ground', 0xb3bdb0), ROBE = finish('icon-robe', 0xb9584a), ORNAMENT = finish('gilt-ornament', 0xcf9d3f, 0.6)

type P2 = [number, number]
const unit = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l] }
const OX = 1.1 // the crossing stands this far behind the middle of the plan, which is the origin
const XE = 15.4, XW = -15.4, YN = 12.9, H = 5.7, F = 2.3 // fronts of the arms, half width of an arm, half width of a front
const XA = 10.35, XB = -8.3, YA = 8.6, CUT = 9.55 // outer corners of the low corner parts; where the slanted faces of the north and south arms begin
const EAVE = 18.75, DRUM = 21.9

/** Offsets a polyline to its right (outward for a counter-clockwise plan), mitred; the ends square, lengthened by `grow`. */
function shift(line: P2[], o: number, grow = 0): P2[] {
  const n = line.length, dir = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  return line.map((p, i) => {
    const a = i ? dir(line[i - 1], p) : dir(p, line[1]), b = i < n - 1 ? dir(p, line[i + 1]) : a
    const m: P2 = [a[1] + b[1], -a[0] - b[0]], k = o / (1 + a[0] * b[0] + a[1] * b[1]), g = i === 0 ? -grow : i === n - 1 ? grow : 0
    return [p[0] + m[0] * k + a[0] * g, p[1] + m[1] * k + a[1] * g]
  })
}
/** A moulding along a polyline of wall faces: steps [out, z] from the foot up, closed at its ends, foot and top. */
function run(p: Part, line: P2[], steps: P2[], grow = false) {
  const o0 = Math.min(...steps.map((s) => s[0])), at = (q: P2, z: number): V3 => [q[0], q[1], z]
  const R = steps.map(([o]) => shift(line, o, grow ? o - o0 : 0)), B = steps.map(([o]) => shift(line, -0.03, grow ? o - o0 : 0)), n = line.length
  for (let k = 0; k < steps.length - 1; k++) {
    const [z0, z1] = [steps[k][1], steps[k + 1][1]]
    for (let i = 0; i < n - 1; i++) p.quad(at(R[k][i], z0), at(R[k][i + 1], z0), at(R[k + 1][i + 1], z1), at(R[k + 1][i], z1))
    if (z1 - z0 < 1e-4) continue
    p.quad(at(B[k][0], z0), at(R[k][0], z0), at(R[k + 1][0], z1), at(B[k + 1][0], z1))
    p.quad(at(R[k][n - 1], z0), at(B[k][n - 1], z0), at(B[k + 1][n - 1], z1), at(R[k + 1][n - 1], z1))
  }
  for (const [k, up] of [[0, false], [steps.length - 1, true]] as const) for (let i = 0; i < n - 1; i++) {
    const q = [at(R[k][i], steps[k][1]), at(R[k][i + 1], steps[k][1]), at(B[k][i + 1], steps[k][1]), at(B[k][i], steps[k][1])] as [V3, V3, V3, V3]
    up ? p.quad(...q) : p.quad(q[3], q[2], q[1], q[0])
  }
}
/** A raised line on a wall: a path [u, z] drawn `w` wide and standing `d` out. */
function band(p: Part, P: Plane, path: P2[], w: number, d: number, d0 = 0) {
  const a = shift(path, w / 2), b = shift(path, -w / 2)
  for (let i = 0; i < path.length - 1; i++) {
    const [q, r, s, t] = [a[i], a[i + 1], b[i + 1], b[i]]
    p.quad(on(P, ...q, d), on(P, ...r, d), on(P, ...s, d), on(P, ...t, d))
    p.quad(on(P, ...q, d0), on(P, ...r, d0), on(P, ...r, d), on(P, ...q, d)); p.quad(on(P, ...s, d0), on(P, ...t, d0), on(P, ...t, d), on(P, ...s, d))
  }
  const e = path.length - 1
  p.quad(on(P, ...b[0], d0), on(P, ...a[0], d0), on(P, ...a[0], d), on(P, ...b[0], d)); p.quad(on(P, ...a[e], d0), on(P, ...b[e], d0), on(P, ...b[e], d), on(P, ...a[e], d))
}
const mir = (half: P2[], u: number): P2[] => [...half.map(([a, z]) => [u + a, z] as P2), ...half.filter(([a]) => a > 1e-6).reverse().map(([a, z]) => [u - a, z] as P2)]

function cathedral(fine: boolean) {
  const W = new Part(), G = new Part(), AU = new Part(), GL = new Part(), BS = new Part(), GR = new Part()
  const DR = GR, SB = new Part(), PI = new Part(), IC = new Part(), RB = new Part(), LG = fine ? new Part() : GL, OR = fine ? new Part() : AU
  const M: DomePaint = { wall: W, trim: W, roof: G, gold: AU, window: fine ? SB : GR, dark: LG, bar: fine ? GR : undefined }

  /** A low boss with soft normals, so that its faces share their corners. */
  const fan = (P: Plane, ring: P2[], c: P2, d0: number, d1: number) => {
    const N = (q: P2): V3 => { const x = q[0] - c[0], z = q[1] - c[1], l = Math.hypot(x, z) || 1, k = 0.75; return unit([P.n[0] + (P.u[0] * x * k) / l, P.n[1] + (P.u[1] * x * k) / l, (z * k) / l]) }
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; OR.tri(on(P, ...a, d0), on(P, ...b, d0), on(P, ...c, d1), undefined, undefined, undefined, [N(a), N(b), P.n]) })
  }
  const star = (P: Plane, u: number, z: number, r: number, n = 4, d = 0.09) => {
    const pt = (i: number): P2 => { const a = Math.PI / 2 + (i * Math.PI) / n, k = i % 2 ? r * 0.5 : r; return [u + k * Math.cos(a), z + k * Math.sin(a)] }
    fan(P, Array.from({ length: 2 * n }, (_, i) => pt(i)), [u, z], 0.015, d)
  }
  const shell = (P: Plane, u: number, z: number, r: number, d: number) => { // a gilt shell: a small fan on a lip
    fan(P, Array.from({ length: 6 }, (_, i) => [u + r * Math.cos((i * Math.PI) / 3), z + r * Math.sin((i * Math.PI) / 3)] as P2), [u, z], d - 0.01, d + 0.12)
  }
  const cherub = (P: Plane, u: number, z: number, w: number, d0: number, d1: number) => {
    plate(OR, P, mir([[0, z - 0.3 * w], [0.15 * w, z - 0.14 * w], [0.34 * w, z - 0.2 * w], [0.6 * w, z + 0.28 * w], [0.2 * w, z + 0.06 * w], [0, z + 0.02 * w]], u), d0, d1)
    plate(OR, P, Array.from({ length: 6 }, (_, i) => [u + 0.2 * w * Math.cos(i * 1.047), z + 0.13 * w + 0.13 * w * Math.sin(i * 1.047)] as P2), d0 + 0.02, d1 + 0.1)
  }

  // ---- the plan: each arm's wall line, counter-clockwise, from the corner with the arm before it to the next
  const arms = {
    E: [[OX + H, -H], [12.1, -H], [XE, -F], [XE, F], [12.1, H], [OX + H, H]], N: [[OX + H, H], [OX + H, CUT], [OX + F, YN], [OX - F, YN], [OX - H, CUT], [OX - H, H]],
    W: [[OX - H, H], [-12.1, H], [XW, F], [XW, -F], [-12.1, -H], [OX - H, -H]], S: [[OX - H, -H], [OX - H, -CUT], [OX - F, -YN], [OX + F, -YN], [OX + H, -CUT], [OX + H, -H]],
  } as Record<string, P2[]>
  const dome: Record<string, P2> = { E: [OX + 9.1, 0], N: [OX, 8.3], W: [OX - 10.1, 0], S: [OX, -8.3] }

  const crossShape = (u: number, z: number, b: number): P2[] => { // right half, from the foot up: a cross with trefoil ends
    const lobe = (c: P2, r: number, a0: number, a1: number, k = fine ? 3 : 1): P2[] => Array.from({ length: k + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / k) * Math.PI) / 180; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] })
    return [[0, z - 1.69], ...lobe([0, z - 1.47], 0.22, -60, -15, fine ? 2 : 1), ...lobe([0.27, z - 1.22], 0.17, -80, 90), [b, z - 1.05], [b, z - b], [0.5, z - b], ...lobe([0.63, z - 0.27], 0.17, 200, 360), ...lobe([0.72, z], 0.22, -45, 45), ...lobe([0.63, z + 0.27], 0.17, 0, 160), [0.5, z + b], [b, z + b], [b, z + 0.5], ...lobe([0.27, z + 0.67], 0.17, -90, 80), ...lobe([0, z + 0.92], 0.22, 15, 60, fine ? 2 : 1), [0, z + 1.14]].map(([a, q]) => [u + a, q] as P2)
  }

  /** The tall window in its columned frame with a pediment. */
  const aedicule = (P: Plane, u: number, hw: number) => {
    if (!fine) {
      block(W, P, u - hw - 0.2, u + hw + 0.2, 6.35, 6.75, 0, 0.3)
      for (const s of [-1, 1]) block(W, P, u + s * (hw - 0.05) - 0.14, u + s * (hw - 0.05) + 0.14, 6.75, 12.5, 0, 0.2, false)
      plate(W, P, [[u - hw - 0.3, 12.5], [u + hw + 0.3, 12.5], [u + hw + 0.3, 13.05], [u, 14.35], [u - hw - 0.3, 13.05]], 0, 0.3)
      return
    }
    const c = hw - 0.05
    block(W, P, u - hw - 0.28, u + hw + 0.28, 6.5, 6.65, 0, 0.36); block(W, P, u - hw - 0.16, u + hw + 0.16, 6.3, 6.5, 0, 0.24)
    for (const s of [-1, 1]) {
      block(W, P, u + s * c - 0.2, u + s * c + 0.2, 6.65, 12.5, 0, 0.06, false)
      const q = on(P, u + s * c, 0, 0.17)
      lathe(W, [q[0], q[1]], [[0.19, 6.65], [0.11, 7.05], [0.21, 7.95], [0.12, 8.1], [0.21, 8.35], [0.1, 8.55], [0.105, 11.95], [0.19, 12.15], [0.19, 12.5]], 5, true)
      shell(P, u + s * c, 12.78, 0.16, 0.36)
      block(W, P, u + s * c - 0.27, u + s * c + 0.27, 12.5, 13.05, 0, 0.36)
    }
    block(W, P, u - c + 0.27, u + c - 0.27, 12.6, 13.05, 0, 0.2)
    block(W, P, u - hw - 0.34, u + hw + 0.34, 13.05, 13.17, 0, 0.44)
    plate(W, P, [[u - hw - 0.2, 13.17], [u + hw + 0.2, 13.17], [u, 14.22]], 0, 0.1)
    band(W, P, [[u - hw - 0.34, 13.21], [u, 14.36], [u + hw + 0.34, 13.21]].reverse() as P2[], 0.24, 0.38)
    shell(P, u, 14.42, 0.18, 0.36); shell(P, u, 12.3, 0.17, 0.12)
  }
  const tall = (u: number) => ({ u, w: 0.95, sill: 6.75, top: 12.02, fill: GL, depth: 0.42, frame: { w: 0.26, out: 0.1, part: W }, sillPart: fine ? G : undefined, bars: fine ? { v: 1, h: 5, part: GR } : undefined })

  /** The portal: lobed doorway, a picture between columns over it, a pediment. */
  const portal = (P: Plane, u: number, red: boolean) => {
    if (!fine) {
      plate(DR, P, [[u - 0.58, 0], [u + 0.58, 0], [u + 0.52, 1.7], [u, 2.25], [u - 0.52, 1.7]], 0, 0.1)
      block(W, P, u - 1.2, u + 1.2, 2.75, 3.6, 0, 0.3); for (const s of [-1, 1]) block(W, P, u + s * 1 - 0.16, u + s * 1 + 0.16, 0, 7, 0, 0.18, false)
      block(DR, P, u - 0.48, u + 0.48, 4.05, 6, 0, 0.1)
      plate(W, P, [[u - 1.2, 6.9], [u + 1.2, 6.9], [u + 1.2, 7.9], [u, 8.55], [u - 1.2, 7.9]], 0, 0.3)
      return
    }
    const arch: P2[] = [[0.58, 0], [0.58, 1.55], [0.34, 1.8], [0.3, 1.97], [0.16, 2.06], [0, 2.3]], out: P2[] = [[0.86, 0], [0.86, 1.75], [0.62, 2.18], [0.5, 2.42], [0.28, 2.55], [0, 2.72]]
    for (const [a, d] of [[arch, 0.16], [out, 0.26]] as const) band(W, P, mir(a.map(([x, z]) => [x + 0.07, z + (x < 0.01 ? 0.08 : 0)] as P2), u).slice(0), 0.16, d)
    for (const s of [-1, 1]) {
      const q = on(P, u + s * 1.08, 0, 0.16), q2 = on(P, u + s * 0.94, 0, 0.17)
      block(W, P, u + s * 1.08 - 0.17, u + s * 1.08 + 0.17, 0, 0.55, 0, 0.34)
      lathe(W, [q[0], q[1]], [[0.13, 0.55], [0.09, 0.7], [0.09, 2.4], [0.17, 2.6], [0.17, 2.75]], 5, true)
      block(W, P, u + s * 1.02 - 0.24, u + s * 1.02 + 0.24, 2.75, 3.62, 0, 0.36); block(W, P, u + s * 1.02 - 0.3, u + s * 1.02 + 0.3, 3.3, 3.5, 0, 0.44)
      block(W, P, u + s * 0.94 - 0.18, u + s * 0.94 + 0.18, 3.62, 4.1, 0, 0.34)
      lathe(W, [q2[0], q2[1]], [[0.15, 4.1], [0.09, 4.3], [0.09, 6.3], [0.16, 6.55], [0.16, 6.75]], 5, true)
      block(W, P, u + s * 0.98 - 0.22, u + s * 0.98 + 0.22, 6.75, 7.9, 0, 0.34); block(W, P, u + s * 0.98 - 0.3, u + s * 0.98 + 0.3, 7.1, 7.25, 0, 0.42)
    }
    block(W, P, u - 0.78, u + 0.78, 2.85, 3.3, 0, 0.16); block(W, P, u - 0.78, u + 0.78, 3.3, 3.62, 0, 0.3)
    block(W, P, u - 0.78, u + 0.78, 6.95, 7.9, 0, 0.18)
    block(W, P, u - 1.32, u + 1.32, 7.9, 8.02, 0, 0.44); plate(W, P, [[u - 1.2, 8.02], [u + 1.2, 8.02], [u, 8.52]], 0, 0.14); band(W, P, [[u + 1.32, 8.04], [u, 8.6], [u - 1.32, 8.04]], 0.18, 0.4)
    // the picture, set back in a raised frame with an ogee head
    const fr: P2[] = [[0.53, 3.95], [0.53, 6.02], [0.3, 6.02], [0.26, 6.28], [0, 6.52]]
    band(W, P, mir(fr, u), 0.16, 0.2); block(W, P, u - 0.62, u + 0.62, 3.84, 4, 0, 0.26)
    plate(IC, P, mir([[0.46, 4], [0.46, 5.95], [0.24, 5.95], [0.2, 6.2], [0, 6.42]], u), 0, 0.06)
    plate(red ? RB : SB, P, mir([[0.12, 4.25], [0.34, 4.5], [0.3, 5.1], [0.2, 5.45], [0, 5.5]], u), 0.06, 0.12)
    plate(OR, P, Array.from({ length: 8 }, (_, i) => [u + 0.13 * Math.cos(i * 0.785), 5.63 + 0.13 * Math.sin(i * 0.785)] as P2), 0.06, 0.12)
  }

  // ---- arms
  for (const [nm, L] of Object.entries(arms)) {
    const east = nm === 'E', west = nm === 'W', low = (q: P2) => Math.abs(q[1]) === H && Math.abs(q[0] - OX) === H
    L.slice(0, -1).forEach((a, i) => {
      const b = L[i + 1], P = plane([...a, 0], [...b, 0]), len = Math.hypot(b[0] - a[0], b[1] - a[1]), front = i === 2, slant = i === 1 || i === 3
      // where a low corner part stands against it the wall starts lower than its roof
      const near = low(a) || low(b), z0 = 0.8
      const solid = () => wall(W, P, 0, len, z0, 17, [], fine)
      if (front) {
        const c = F, doorway = !east, zc = 10.68
        if (!fine) { wall(W, P, 0, len, doorway ? 0 : z0, 17, [], false); plate(GL, P, crossShape(c, zc, 0.19).concat(crossShape(c, zc, 0.19).map(([x, z]) => [2 * c - x, z] as P2).reverse().slice(1, -1)), 0, 0.07) }
        else {
          const z1 = 8.9, z2 = 12
          wall(W, P, 0, len, z2, 17, [], true)
          if (doorway) { // the lobed doorway cut out of the wall, its two halves as solid cheeks
            const half: P2[] = [[0, z1], [0, 2.3], [0.16, 2.06], [0.3, 1.97], [0.34, 1.8], [0.58, 1.55], [0.58, 0], [0.95, 0], [0.95, z1]]
            for (const s of [-1, 1]) plate(W, P, half.map(([x, z]) => [c + s * x, z] as P2), -0.5, 0)
            wall(W, P, 0, c - 0.95, 0, z1, [], true); wall(W, P, c + 0.95, len, 0, z1, [], true)
            DR.quad(on(P, c - 0.6, 0, -0.42), on(P, c + 0.6, 0, -0.42), on(P, c + 0.6, 2.35, -0.42), on(P, c - 0.6, 2.35, -0.42)); block(DR, P, c - 0.03, c + 0.03, 0, 1.6, -0.42, -0.36); GR.quad(on(P, c - 0.95, 0, 0), on(P, c + 0.95, 0, 0), on(P, c + 0.95, 0, -0.5), on(P, c - 0.95, 0, -0.5))
          } else wall(W, P, 0, len, z0, z1, [], true)
          const X = crossShape(c, zc, 0.19)
          plate(W, P, [[c, z1], [c + 1.2, z1], [c + 1.2, z2], [c, z2], ...[...X].reverse()], -0.4, 0); plate(W, P, [[c, z1], [c - 1.2, z1], [c - 1.2, z2], [c, z2], ...[...X].reverse().map(([x, z]) => [2 * c - x, z] as P2)], -0.4, 0)
          wall(W, P, 0, c - 1.2, z1, z2, [], true); wall(W, P, c + 1.2, len, z1, z2, [], true)
          GL.quad(on(P, c - 1, 8.95, -0.36), on(P, c + 1, 8.95, -0.36), on(P, c + 1, 11.95, -0.36), on(P, c - 1, 11.95, -0.36))
          // the stucco shield with its star and cherubs
          const sh: P2[] = [[0, 12.36], [0.16, 12.62], [0.6, 12.86], [0.66, 13.05], [1.06, 13.35], [1.2, 13.7], [1.2, 14.15], [1.02, 14.25], [0.9, 14.5], [0.96, 14.85], [1.2, 15], [1.2, 15.85], [0.34, 15.85], [0.28, 15.6], [0, 15.48]]
          band(W, P, [...sh.map(([x, z]) => [c + x, z] as P2), ...sh.slice(1, -1).reverse().map(([x, z]) => [c - x, z] as P2), [c, 12.36]], 0.11, 0.09)
          band(W, P, [[c + 1.25, 16.7], [c + 0.8, 16.15], [c + 0.45, 16.4], [c - 0.45, 16.4], [c - 0.8, 16.15], [c - 1.25, 16.7]], 0.08, 0.08)
          star(P, c, 14.53, 0.23, 8); cherub(P, c, 16.15, 0.8, 0, 0.12)
        }
        if (doorway) portal(P, c, west)
        return
      }
      const side = !slant && west, u = slant ? len / 2 : i === 0 ? len - 2.1 - 0.15 : 2.1 + 0.15
      if (slant || side) { wall(W, P, 0, len, z0, 17, [tall(u)], fine, 6); aedicule(P, u, slant ? 1.28 : 1.2); return }
      void near; solid()
    })
    // pilasters folded round the corners, with their capitals; the entablature breaks forward over them
    for (let i = 1; i < 5; i++) {
      const c = L[i], a = L[i - 1], b = L[i + 1], w = i === 1 || i === 4 ? 0.68 : 0.78
      const to = (q: P2): P2 => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [c[0] + ((q[0] - c[0]) * w) / l, c[1] + ((q[1] - c[1]) * w) / l] }
      const bend = [to(a), c, to(b)]
      if (!fine) { run(W, bend, [[0.15, 0.8], [0.15, 15.8], [0.6, 16.45], [0.6, 16.55]]); continue }
      run(W, bend, [[0.5, 0.85], [0.5, 1.08], [0.22, 1.5], [0.34, 1.6], [0.34, 1.82], [0.14, 1.94], [0.14, 12.4], [0.24, 12.54], [0.12, 12.62], [0.12, 13.55], [0.22, 13.68], [0.12, 13.76], [0.3, 14.34], [0.14, 14.46], [0.14, 15.75], [0.34, 15.95], [0.34, 16.1], [0.6, 16.5], [0.16, 16.56], [0.16, 16.86]], true)
      // scrolls at the sides of the capital's neck, and the gilt cherubs on the fold
      const m = shift(bend, 0.14)[1], t: P2 = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...t), T: P2 = [t[0] / l, t[1] / l], Q = plane([m[0] - T[0], m[1] - T[1], 0], [m[0] + T[0], m[1] + T[1], 0])
      if (!east) plate(W, Q, [[0.84, 15], [1.16, 15], [1.24, 15.75], [0.76, 15.75]], -0.25, 0.12)
      for (const z of east ? [15.6, 14.92] : [14.82]) cherub(Q, 1, z, 0.82, -0.22, 0.12)
      for (const [e, s] of [[bend[0], -1], [bend[2], 1]] as const) {
        const f = s < 0 ? plane([...bend[0], 0], [...c, 0]) : plane([...c, 0], [...bend[2], 0]), u0 = s < 0 ? 0 : w; void e
        plate(W, f, [[u0, 14.5], [u0 + s * 0.06, 14.7], [u0 + s * 0.3, 15.2], [u0 + s * 0.3, 15.38], [u0 + s * 0.12, 15.45], [u0, 15.4]], 0, 0.16)
      }
    }
    // entablature: frieze with gilt stars, then the wide cornice under the eave
    if (fine) {
      const foot: P2[] = [[0.02, 0.85], [0.3, 0.86], [0.3, 1.08], [0.15, 1.28], [0.02, 1.46]], m = (k: number): P2 => [L[2][0] + (L[3][0] - L[2][0]) * k, L[2][1] + (L[3][1] - L[2][1]) * k], g = 1.3 / (2 * F)
      if (east) run(W, L, foot); else { run(W, [...L.slice(0, 3), m(0.5 - g)], foot); run(W, [m(0.5 + g), ...L.slice(3)], foot) }
      run(W, L, [[0.02, 16.8], [0.14, 16.86], [0.14, 16.95], [0.06, 17], [0.06, 17.55], [0.26, 17.75], [0.26, 17.95], [0.54, 18.2], [0.54, 18.4], [0.84, EAVE]])
      for (let i = 1; i < 5; i++) {
        const c = L[i], w = i === 1 || i === 4 ? 0.68 : 0.78, to = (q: P2): P2 => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [c[0] + ((q[0] - c[0]) * w) / l, c[1] + ((q[1] - c[1]) * w) / l] }
        run(W, [to(L[i - 1]), c, to(L[i + 1])], [[0.16, 16.8], [0.26, 16.86], [0.26, 16.95], [0.18, 17], [0.18, 17.55], [0.38, 17.75], [0.38, 17.95], [0.66, 18.2], [0.66, 18.4], [0.96, EAVE]], true)
      }
      L.slice(0, -1).forEach((a, i) => {
        const b = L[i + 1], P = plane([...a, 0], [...b, 0]), len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(len / 0.58)
        for (let j = 0; j < n; j++) { const u = ((j + 0.5) * len) / n, near = (i > 0 && u < 0.78) || (i < 4 && len - u < 0.78); const p2: Plane = { ...P, o: on(P, 0, 0, near ? 0.18 : 0.06) }; star(p2, u, 17.27, 0.18) }
      })
    } else { run(W, L, [[0.02, 16.9], [0.12, 17.1], [0.12, 17.55], [0.9, EAVE]]) }
  }

  // ---- the two-storey corner parts between the arms
  for (const ex of [1, -1]) for (const ny of [1, -1]) {
    const x1 = ex > 0 ? XA : XB, x0 = OX + ex * H, y0 = ny * H, y1 = ny * YA
    // its two faces, counter-clockwise
    const line: P2[] = ex * ny > 0 ? [[x1, y0], [x1, y1], [x0, y1]] : [[x0, y1], [x1, y1], [x1, y0]]
    const gable = ex * ny > 0 ? 1 : 0 // the index of the north or south face
    for (const i of [0, 1]) {
      const a = line[i], b = line[i + 1], P = plane([...a, 0], [...b, 0]), len = Math.hypot(b[0] - a[0], b[1] - a[1]), out = i === gable
      // the corner pilaster sits at the outer end: the openings are centred on what is left
      const free = len - 0.85, u = i === 0 ? free / 2 : len - free / 2
      if (out) { // north or south: a small square window over a framed niche
        wall(W, P, 0, len, 0.8, 5.2, [{ u, w: 0.62, sill: 2.6, top: 4.1, fill: GL, depth: 0.25, frame: { w: 0.16, out: 0.1, part: W } }], fine)
        wall(W, P, 0, len, 5.2, 8.5, [{ u, w: 0.55, sill: 6.3, top: 6.95, head: 'low', fill: GL, depth: 0.25, frame: { w: 0.14, out: 0.08, part: W } }], fine)
        if (fine) { block(W, P, u - 0.6, u + 0.6, 4.3, 4.45, 0, 0.26); plate(W, P, [[u - 0.55, 4.45], [u + 0.55, 4.45], [u, 4.95]], 0, 0.2); block(W, P, u - 0.55, u + 0.55, 2.4, 2.56, 0, 0.22) }
      } else if (ex > 0) { // towards the apse: a round window below a small square one
        wall(W, P, 0, len, 0.8, 5.2, [{ u, w: 0.94, sill: 3.71, top: 4.65, head: 'oval', fill: GL, depth: 0.25, frame: { w: 0.15, out: 0.08, part: W } }], fine, 8)
        wall(W, P, 0, len, 5.2, 8.5, [{ u, w: 0.65, sill: 6.55, top: 7.3, head: 'low', fill: GL, depth: 0.25, frame: { w: 0.12, out: 0.07, part: W } }], fine)
        if (fine) { block(G, P, u - 0.55, u + 0.55, 6.38, 6.5, 0, 0.22); band(W, P, [[u + 0.85, 7.05], [u + 0.85, 7.5], [u + 0.5, 7.5], [u + 0.5, 7.68], [u - 0.5, 7.68], [u - 0.5, 7.5], [u - 0.85, 7.5], [u - 0.85, 7.05]], 0.1, 0.08); if (ny > 0) { block(DR, P, u - 0.48, u + 0.48, 0, 1.7, 0, 0.36); band(GR, P, [[u + 0.54, 0], [u + 0.54, 1.76], [u - 0.54, 1.76], [u - 0.54, 0]], 0.12, 0.42) } }
      } else wall(W, P, 0, len, 0.8, 8.5, [], fine)
    }
    if (fine) {
      run(W, line, [[0.02, 0.85], [0.3, 0.86], [0.3, 1.08], [0.18, 1.18], [0.12, 1.36], [0.02, 1.46]])
      run(W, line, [[0.02, 7.72], [0.1, 7.78], [0.1, 7.92], [0.05, 7.96], [0.05, 8.1], [0.2, 8.25], [0.34, 8.62]])
      const c = line[1], to = (q: P2): P2 => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [c[0] + ((q[0] - c[0]) * 0.8) / l, c[1] + ((q[1] - c[1]) * 0.8) / l] }
      run(W, [to(line[0]), c, to(line[2])], [[0.48, 0.85], [0.48, 1.08], [0.14, 1.5], [0.14, 6.85], [0.25, 7], [0.12, 7.14], [0.12, 7.4], [0.3, 7.6], [0.14, 7.72], [0.14, 8.1], [0.44, 8.62]], true)
    } else run(W, line, [[0.02, 7.5], [0.35, 8.62]])
    // the roof leans up to the corner of the arms
    const e = shift([line[0], line[1], line[2]], 0.5), top: V3 = [x0 - ex * 0.05, y0 - ny * 0.05, 11.15], z = 8.62, q = e.map((p) => [...p, z + 0.1] as V3), f = e.map((p) => [...p, z] as V3), in0: V3 = [x0, y0, z]
    G.tri(q[0], q[1], top); G.tri(q[1], q[2], top)
    G.quad(f[0], f[1], q[1], q[0]); G.quad(f[1], f[2], q[2], q[1]); G.tri(in0, f[1], f[0]); G.tri(in0, f[2], f[1])
    if (fine) { // the rain pipe: down the fold, along the edge of the roof, down the corner part's side wall
      const s = ex > 0 ? 1 : 1, r = 0.075, arm = plane([x0, y1, 0], [x0, y0, 0]); void s; void arm
      const Py = ny * (YA + 0.5), X = x0 + ex * 0.2, Y = ny * (H + 0.2), X2 = x0 + ex * 0.36
      const tube = (a: V3, b: V3) => { // a square pipe between two points
        const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], up = Math.abs(d[2]) > Math.hypot(d[0], d[1]) * 4, s1: V3 = up ? [r, 0, 0] : [d[1], -d[0], 0], l1 = Math.hypot(...s1), A: V3 = [(s1[0] / l1) * r, (s1[1] / l1) * r, 0], l = Math.hypot(...d)
        const B: V3 = [((d[1] * A[2] - d[2] * A[1]) / l), ((d[2] * A[0] - d[0] * A[2]) / l), ((d[0] * A[1] - d[1] * A[0]) / l)]
        const ring = (p: V3): V3[] => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [p[0] + A[0] * i + B[0] * j, p[1] + A[1] * i + B[1] * j, p[2] + A[2] * i + B[2] * j] as V3)
        const R = [ring(a), ring(b)], m = (p: V3[]): V3 => [p.reduce((t, v) => t + v[0], 0) / 4, p.reduce((t, v) => t + v[1], 0) / 4, p.reduce((t, v) => t + v[2], 0) / 4], c = m([...R[0]])
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, v = [R[0][i], R[0][j], R[1][j], R[1][i]], g = m(v), o: V3 = [g[0] - (c[0] + d[0] / 2), g[1] - (c[1] + d[1] / 2), g[2] - (c[2] + d[2] / 2)]; for (const [p, q2, w] of [[0, 1, 2], [0, 2, 3]]) PI.tri(v[p], v[q2], v[w], undefined, undefined, undefined, [o, o, o]) }
        for (const [k, sg] of [[0, -1], [1, 1]]) { const o: V3 = [d[0] * sg, d[1] * sg, d[2] * sg], v = R[k]; PI.tri(v[0], v[1], v[2], undefined, undefined, undefined, [o, o, o]); PI.tri(v[0], v[2], v[3], undefined, undefined, undefined, [o, o, o]) }
      }
      const w0: V3 = [X, Y, 17.1], w1: V3 = [X, Y, 11.45], w2: V3 = [X2, Py + ny * 0.1, 8.95], w3: V3 = [X2, Py + ny * 0.1, 8.2], w4: V3 = [X2, ny * (YA + 0.16), 7.4], w5: V3 = [X2, ny * (YA + 0.16), 0.9]
      tube([X, Y, 17.7], w0); tube(w0, w1); tube(w1, w2); tube(w2, w3); tube(w3, w4); tube(w4, w5)
    }
  }

  // ---- granite plinth and, under it, the bare base down to the map's ground
  const plan: P2[] = [[XE, F], [12.1, H], [XA, H], [XA, YA], [OX + H, YA], [OX + H, CUT], [OX + F, YN], [OX - F, YN], [OX - H, CUT], [OX - H, YA], [XB, YA], [XB, H], [-12.1, H], [XW, F]]
  const ring: P2[] = [...plan, ...plan.slice().reverse().map(([x, y]) => [x, -y] as P2)]
  {
    const n = ring.length, off = (o: number, z: number): V3[] => ring.map((_, i) => { const t = shift([ring[(i + n - 1) % n], ring[i], ring[(i + 1) % n]], o)[1]; return [t[0], t[1], z] })
    const o = 0.34
    const f0 = off(o, 0), f1 = off(o, 0.86), f2 = off(0, 0.87), at = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2]]
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, [a, b] = [ring[i], ring[j]], door = Math.hypot(b[0] - a[0], b[1] - a[1]) < 2 * F + 0.01 && (Math.abs(a[1]) === YN || a[0] === XW) && (Math.abs(b[1]) === YN || b[0] === XW)
      const l = Math.hypot(f0[j][0] - f0[i][0], f0[j][1] - f0[i][1]), g = 1.3 / l
      for (const [s, e] of door ? [[0, 0.5 - g], [0.5 + g, 1]] : [[0, 1]]) { GR.quad(at(f0[i], f0[j], s), at(f0[i], f0[j], e), at(f1[i], f1[j], e), at(f1[i], f1[j], s)); W.quad(at(f1[i], f1[j], s), at(f1[i], f1[j], e), at(f2[i], f2[j], e), at(f2[i], f2[j], s)) }
      if (door) { // the ends of the plinth beside the doorway, and a threshold level with the yard
        for (const [t, k] of [[0.5 - g, 0], [0.5 + g, 1]]) { const q = [at(f0[i], f0[j], t), at(f2[i], f2[j], t), at(f1[i], f1[j], t)], w: V3 = [q[1][0], q[1][1], 0]; k ? GR.quad(w, q[0], q[2], q[1]) : GR.quad(q[0], w, q[1], q[2]) }
        GR.quad(at(f0[i], f0[j], 0.5 - g), at(f0[i], f0[j], 0.5 + g), [...at(f2[i], f2[j], 0.5 + g).slice(0, 2), 0] as V3, [...at(f2[i], f2[j], 0.5 - g).slice(0, 2), 0] as V3)
      }
    }
    BS.loft([off(o, -LIFT), off(o, 0)])
  }

  // ---- roofs of the arms: a bell-shaped hip from the arm's outline to the foot of its drum
  const bell: P2[] = fine ? [[0, 0], [0.11, 0.1], [0.14, 0.24], [0.19, 0.4], [0.3, 0.54], [0.46, 0.65], [0.7, 0.8], [1, 1]] : [[0, 0], [0.11, 0.1], [0.18, 0.4], [0.4, 0.62], [1, 1]]
  const octo = (L: P2[], back: P2[]) => [...L.slice(1, 5), ...back]
  const hip = (out: P2[], at: P2, r: number, z0: number, z1: number, over: number) => {
    const n = out.length, e = out.map((_, i) => shift([out[(i + n - 1) % n], out[i], out[(i + 1) % n]], over)[1]), A = e.map((p) => Math.atan2(p[1] - at[1], p[0] - at[0])), d = ngon(at, r, 8, z1, 0)
    // each corner of the outline goes to the drum corner nearest in bearing, in order
    let k0 = 0, best = 9; d.forEach((q, k) => { const s = Math.abs(Math.atan2(Math.sin(Math.atan2(q[1] - at[1], q[0] - at[0]) - A[0]), Math.cos(Math.atan2(q[1] - at[1], q[0] - at[0]) - A[0]))); if (s < best) { best = s; k0 = k } })
    const rows = bell.map(([t, h]) => e.map((p, i) => { const q = d[(k0 + i) % 8]; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z0 + (z1 - z0) * h] as V3 }))
    G.loft([e.map((p) => [...p, z0 - (fine ? 0.1 : 0)] as V3), ...rows]); G.cap(e.map((p) => [...p, z0 - (fine ? 0.1 : 0)] as V3), false)
  }
  const back = { E: [[OX + 4.6, H], [OX + 1.5, F], [OX + 1.5, -F], [OX + 4.6, -H]], W: [[OX - 4.6, -H], [OX - 1.5, -F], [OX - 1.5, F], [OX - 4.6, H]], N: [[OX - H, 4.6], [OX - F, 1.5], [OX + F, 1.5], [OX + H, 4.6]], S: [[OX + H, -4.6], [OX + F, -1.5], [OX - F, -1.5], [OX - H, -4.6]] } as Record<string, P2[]>
  for (const nm of 'ENWS') hip(octo(arms[nm], back[nm]), dome[nm], 2.72, EAVE + 0.1, DRUM + 0.15, 1)
  for (const [x0, x1, y0, y1] of [[OX + 4.4, OX + 6.9, -1.6, 1.6], [OX - 7.9, OX - 4.4, -1.6, 1.6], [OX - 1.6, OX + 1.6, 4.4, 6.1], [OX - 1.6, OX + 1.6, -6.1, -4.4]]) box(G, x0, x1, y0, y1, 20.5, 22.32) // the saddles between the great drum and the small ones
  { // the middle: a square roof rising to the great drum, showing in the valleys between the arms
    const s = H + 1.1, sq: P2[] = [[OX + s, -2.4], [OX + s, 2.4], [OX + s, s], [OX + 2.4, s], [OX - 2.4, s], [OX - s, s], [OX - s, 2.4], [OX - s, -2.4], [OX - s, -s], [OX - 2.4, -s], [OX + 2.4, -s], [OX + s, -s]]
    const d = ngon([OX, 0], 5.2, 8, 22.45, 0), top = [d[0], d[1], [OX + 3.7, 3.7, 22.45], d[2], d[3], [OX - 3.7, 3.7, 22.45], d[4], d[5], [OX - 3.7, -3.7, 22.45], d[6], d[7], [OX + 3.7, -3.7, 22.45]] as V3[]
    const row = (t: number, z: number): V3[] => sq.map((p, i) => [p[0] + (top[i][0] - p[0]) * t, p[1] + (top[i][1] - p[1]) * t, z])
    G.loft([row(0, EAVE), row(0, EAVE + 0.1), row(0.45, 20.6), row(1, 22.45)]); G.cap(row(0, EAVE), false); G.cap(row(1, 22.45), true)
  }

  // ---- five domes
  const small: P2[] = [[3.14, 25.2], [2.78, 25.65], [2.66, 26.15], [2.86, 26.8], [2.96, 27.4], [2.8, 28.1], [2.35, 28.7], [1.65, 29.25], [1.3, 29.6], [1.14, 30]]
  for (const nm of 'ENWS') {
    const at = dome[nm]
    baroqueDome(M, { at, sides: 8, drum: { r: 2.66, z0: 20.8, z1: 25.2, window: { w: 0.62, sill: 22.4, top: 23.9, bars: [1, 3], frame: 0.18 }, cornice: [0.34, 0.62] }, dome: small.map((q) => [...q] as P2),
      lantern: { r: 0.94, z0: 30, z1: 32.1, eave: 1.4, n: 8 }, cap: [[1.25, 32.12], [0.86, 32.45], [0.7, 32.8], [0.96, 33.35], [0.98, 33.75], [0.74, 34.25], [0.36, 34.7], [0.14, 35.3], [0.09, 36.3]], cross: { ball: 0.22, z: 36.4, top: 39.9 } }, fine)
    if (fine) {
      const c = ngon(at, 2.66, 8, 0, 0), sd = 2 * 2.66 * Math.sin(Math.PI / 8)
      for (let i = 0; i < 8; i++) { const P = plane(c[i], c[(i + 1) % 8]); for (let j = 0; j < 4; j++) star(P, ((j + 0.5) * sd) / 4, 24.42, 0.16); block(W, P, sd / 2 - 0.5, sd / 2 + 0.5, 22.27, 22.38, 0, 0.16); shell(P, sd / 2, 24.02, 0.11, 0.06) }
      lathe(W, at, [[2.86, 21.6], [2.86, 22.16], [2.66, 22.26]], 8)
    }
  }
  baroqueDome(M, { at: [OX, 0], sides: 8, drum: { r: 5.15, z0: fine ? 27.4 : 28.3, z1: 28.5, cornice: [0.4, 0.9] },
    dome: [[5.72, 28.5], [4.95, 29.25], [4.72, 30], [5.08, 31.3], [4.75, 32.5], [3.3, 33.75], [2.1, 35], [1.55, 36.5]],
    lantern: { r: 1.36, z0: 36.5, z1: 38.9, eave: 1.9, n: 12 }, cap: [[1.7, 38.92], [1.3, 39.4], [1.14, 39.9], [1.46, 40.55], [1.48, 41.1], [1.15, 41.75], [0.55, 42.35], [0.2, 43.1], [0.12, 44.35]], cross: { ball: 0.32, z: 44.5, top: 49 } }, fine)
  { // the great drum: one window to each side, two on the slanted faces, in stepped frames
    const c = ngon([OX, 0], 5.15, 8, 0, 0), sd = 2 * 5.15 * Math.sin(Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const P = plane(c[i], c[(i + 1) % 8]), at = i % 2 ? [sd / 2 - 1.03, sd / 2 + 1.03] : [sd / 2], w = 0.86
      wall(W, P, 0, sd, 19.8, fine ? 27.4 : 28.3, at.map((u) => ({ u, w, sill: 22.95, top: 26.3, fill: M.window, depth: 0.28, frame: fine ? { w: 0.14, out: 0.1, part: W } : undefined, bars: fine ? { v: 1, h: 5, part: GR } : undefined })), fine, 4)
      if (!fine) continue
      for (const u of at) { band(W, P, [[u + 0.86, 25.6], [u + 0.86, 26.95], [u + 0.5, 26.95], [u + 0.5, 26.68], [u - 0.5, 26.68], [u - 0.5, 26.95], [u - 0.86, 26.95], [u - 0.86, 25.6]], 0.11, 0.09); block(W, P, u - 0.7, u + 0.7, 22.72, 22.88, 0, 0.2) }
      if (!(i % 2)) for (const s of [-1, 1]) block(W, P, (sd / 2 + s * 1.5) - 0.3, (sd / 2 + s * 1.5) + 0.3, 22.72, 27.3, 0, 0.09)
    }
    if (fine) lathe(W, [OX, 0], [[5.32, 22.2], [5.32, 22.6], [5.15, 22.7]], 8)
  }

  if (process.env.COUNT) console.log(Object.entries({ W, G, AU, GL, BS, GR, SB, LG, PI, IC, RB, OR }).map(([k, p]) => `${k} ${p.triangles}`).join(', '))
  raise([...new Set([W, G, AU, GL, BS, GR, SB, LG, PI, IC, RB, OR])], LIFT)
  // floodlights in the garden to the south-east: walls bright, the domes and roofs less, the tops of ledges hardly
  const wash = (k: number) => (p: V3, n: V3) => { const up = Math.max(0, n[2]), side = 0.8 + 0.2 * Math.max(-1, Math.min(1, n[0] * 0.8 - n[1] * 0.6)), high = 1 - 0.35 * Math.max(0, Math.min(1, (p[2] - LIFT - 19) / 12)); return k * side * high * (1 - 0.45 * up) }
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: W, material: { ...WHITE, floodlight: wash(0.85) } }, { part: G, material: { ...GREEN, floodlight: wash(0.5) } }, { part: AU, material: { ...GOLD, floodlight: wash(0.6) } },
    { part: GL, material: { ...PALETTE.glass, name: 'glass', color: 0x46535c } }, { part: BS, material: BASE }, { part: GR, material: GRANITE },
  ]
  if (fine) list.push({ part: OR, material: { ...ORNAMENT, floodlight: wash(0.7) } }, { part: LG, material: { ...PALETTE.glass, name: 'glass-lantern', color: 0xc3cdd0 } }, { part: SB, material: SASH }, { part: PI, material: PIPE }, { part: IC, material: { ...ICON, floodlight: wash(0.7) } }, { part: RB, material: { ...ROBE, floodlight: wash(0.7) } })
  return list
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-vydubychi-st-george-cathedral', "St George's Cathedral, Vydubychi Monastery", cathedral(fine), fine)
