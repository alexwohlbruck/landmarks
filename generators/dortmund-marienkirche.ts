/**
 * St. Marien, Dortmund: the Romanesque basilica with a Gothic choir south of St. Reinoldi.
 *
 * Frame: x east, y north, z up here (written as +X, -Z, +Y). Plan coordinates count from 7.467592, 51.514193 in the
 * church's own turned frame (bearing 353, from the long walls of OSM way/53870398); OX, OY move the origin to the
 * outline's centroid, 7.467578, 51.514194. Heights count from 85.0 m above sea level; the map's lowest ground under the
 * church is about 85.5 m, so all but the foot drops by 0.5 m.
 *
 * MEASURED (surface model DOM, 1 m grid, Geobasis NRW, dl-de/zero-2-0): ridges nave 25.3, choir 28.2; roof pitches;
 *   eaves nave 16.8, choir 18.4, aisles 8.2; tower roof apex about 44.5 (DOM and photos agree within 0.5 m); the low link 8.4.
 *   Plan: OSM (openstreetmap.org, ODbL), checked on the orthophoto DOP.
 * READ FROM PHOTOS with cameras fitted to those points (four photos, 1 to 10 px residual): string courses of the tower at
 *   13.0, 17.2, 22.1 and 26.8, its eaves at 35.5 and gable peaks at 40; place, width, sill and head of every window, doorway,
 *   blind arch and dormer on the north, south and west sides; the raised roof strip over the west gable.
 * PUBLISHED: dates (German Wikipedia, "Marienkirche (Dortmund)"; photo captions: built 1170 to 1200, destroyed 1943,
 *   rebuilt 1948 to 1959).
 * ESTIMATED: the west window (hw 2.2 m, head at 14.8 m: two photos differ by 1 m); depths of all niches and jambs; sills
 *   of the long choir windows (from the 1894 section); widths of the buttress stages.
 * NOT PHOTOGRAPHED: the east end of the choir (polygon from OSM and DOM, windows as in the choir's side bays), the north
 *   aisle's east wall, and the walls of the flat-roofed link in the south-east, which are left plain.
 * RAISED for the map's terrain, which stands higher than the street: the door sills, by 0.3 to 0.5 m.
 * LEFT OUT: ashlar joints, straight wall ties, gutters and snow guards, the flowing tracery (drawn as an oculus with
 *   sub-arches), the arcaded garden wall north-east of the choir, the terrace and ramps, the parish building that
 *   continues the link southwards (way/53865515, a building of its own in OSM).
 *
 * COLOURS as for St. Reinoldi next door, checked on sunlit photos: sandstone, paler dressed stone, dark brown-grey slate,
 *   patina. NIGHT: windows glow; no night photo shows floodlighting, so none is set.
 *
 * Photos (Wikimedia Commons):
 *   Marienkirche (Dortmund) (1).JPG (north side, fitted camera: north aisle, clerestory, roofs)
 *     https://commons.wikimedia.org/wiki/File:Marienkirche_(Dortmund)_(1).JPG
 *     Chris06, CC BY-SA 3.0
 *   Marienkirche (Dortmund) (2).JPG (north-west, fitted camera: west front and gable)
 *     https://commons.wikimedia.org/wiki/File:Marienkirche_(Dortmund)_(2).JPG
 *     Chris06, CC BY-SA 3.0
 *   Marienkirche 191010.jpg (south-west, fitted camera: tower stages, south side)
 *     https://commons.wikimedia.org/wiki/File:Marienkirche_191010.jpg
 *     Abbatissa, CC BY 3.0
 *   NRW, Dortmund, Altstadt - Evangelische Marienkirche 01.jpg (south-east, fitted camera: south aisle, clerestory, choir, tower)
 *     https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Altstadt_-_Evangelische_Marienkirche_01.jpg
 *     Островский Александр, Киев, CC BY-SA 3.0
 *   Marienkirche-DSCN6357.jpg (tower and west gable from roof height, west-north-west)
 *     https://commons.wikimedia.org/wiki/File:Marienkirche-DSCN6357.jpg
 *     Mathias Bigge, CC BY-SA 2.5
 *   Dortmund Marienkirchturm von Reinoldi 8030 201709.jpg (tower top from St. Reinoldi: twin openings, copper roof)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Marienkirchturm_von_Reinoldi_8030_201709.jpg
 *     Matthias Nonnenmacher, CC BY-SA 4.0
 *   Marienkirche-Nordseite-IMG 1957.jpg (south aisle and choir windows close up; the title says north)
 *     https://commons.wikimedia.org/wiki/File:Marienkirche-Nordseite-IMG_1957.jpg
 *     Mathias Bigge, CC BY-SA 2.5
 *   Marienchoransatz.jpg (south side of the choir, second doorway)
 *     https://commons.wikimedia.org/wiki/File:Marienchoransatz.jpg
 *     Abbatissa, CC BY 3.0
 *   Marienpforte.jpg (Romanesque doorway)
 *     https://commons.wikimedia.org/wiki/File:Marienpforte.jpg
 *     Abbatissa, CC BY 3.0
 *   Tor-IMG 1951.JPG (Romanesque doorway)
 *     https://commons.wikimedia.org/wiki/File:Tor-IMG_1951.JPG
 *     Mathias Bigge, CC BY-SA 2.5
 *   Marienkirche-Turm.jpg (tower from the south-east)
 *     https://commons.wikimedia.org/wiki/File:Marienkirche-Turm.jpg
 *     Mathias Bigge, CC BY-SA 2.5
 *   Marienturm.jpg (tower from the south-east)
 *     https://commons.wikimedia.org/wiki/File:Marienturm.jpg
 *     Abbatissa, CC BY 3.0
 *   Kirchtuerme St Marien St Reinoldi entzerrt.jpg (tower from the south-west)
 *     https://commons.wikimedia.org/wiki/File:Kirchtuerme_St_Marien_St_Reinoldi_entzerrt.jpg
 *     Tbachner, berab. M. Bigge, CC BY-SA 2.5
 *   Dortmund 2010-02-12 - Evangelische St. Marien-Kirche – 1170 – 1200 erbaut. 1943 zerstört. Wiederaufbau 1948 - 1959 - panoramio.jpg (tower and south aisle)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_2010-02-12_-_Evangelische_St._Marien-Kirche_%E2%80%93_1170_%E2%80%93_1200_erbaut._1943_zerst%C3%B6rt._Wiederaufbau_1948_-_1959_-_panoramio.jpg
 *     Edgar El, CC BY 3.0
 *   DO-Reinoldi 8671IMG 9184.JPG (tower from the south)
 *     https://commons.wikimedia.org/wiki/File:DO-Reinoldi_8671IMG_9184.JPG
 *     Mbdortmund, CC BY-SA 1.0
 *   NRW, Dortmund, Altstadt - Reinoldikirche and Marienkirche.jpg (tower, slits)
 *     https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Altstadt_-_Reinoldikirche_and_Marienkirche.jpg
 *     Островский Александр, Киев, CC BY-SA 3.0
 *   Marienkirche Chor Ludorf.jpg (1894 section, for the sills of the long choir windows)
 *     https://commons.wikimedia.org/wiki/File:Marienkirche_Chor_Ludorf.jpg
 *     Albert Ludorff, Public domain
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import {
  arch, at, bar, belfry, box, buttress, disc, dormer, edgeFace, ext, faceAt, facing, gableCoping, ledge, lid, plane,
  poly, post, prism, rect, relief, rim, ring, roofOver, roundArch, saveModel, shift, strip, surround, traceryWindow,
  type Cut, type Face, type Kit, type WindowSpec, type XY,
} from './dortmund-reinoldikirche'

const ID = 'dortmund-marienkirche'
// Plan coordinates count from 7.467592, 51.514193 in the turned frame (x along the church, east; y north); saveModel moves
// them to the anchor. Heights count from 85.0 m a.s.l.; the map's y = 0 is 85.5 m, so everything but the foot drops by LIFT.
const OX = -0.94, OY = 0.22, LIFT = -0.5
const E = 0, N = 90, W = 180, S = -90
const YC = 0.8, H = 5.4 // nave and choir axis and half width
const XW = -20.2, XC = 5.9 // west front, choir gable
const YN = 12.5, YS = -11.1, XNE = 8.8, XSE = 9.0 // outer walls of the aisles and their east ends
const NR = 25.3, NEV = 16.75 // nave ridge and eave edge
const CR = 28.2, CEV = 18.35 // choir
const TOPA = 12.9 // aisle roofs at the nave wall
const TX = -16.85, TY = -7.82 // tower axis

type Mats = { stone: Part; pale: Part; slate: Part; cu: Part; dark: Part; win: Part }

/** A Romanesque twin opening: a round arch over two small round lights that share a column. */
function biforium(K: Kit, f: Face, c: number, hw: number, z0: number, zt: number, d: number): Cut {
  const { D, wall, trace, dark } = K, r = 0.2, lw = hw * 0.43, lt = zt - hw * 0.45
  const lights = [-1, 1].map((s: number): Cut => D ? ({ ...belfry(K, f, c + s * hw * 0.52, lw, z0 + 0.12, lt, 6, d - r), side: dark }) : { p: roundArch(c + s * hw * 0.52, lw, z0 + 0.12, lt, 2), d: d - r - 0.25, m: dark })
  if (D) { // the column with its base, capital and impost, and a surround of dressed voussoirs
    const p = at(f, c, 0, d - r + 0.1), a = (Math.atan2(f.ny, f.nx) * 180) / Math.PI, zc = lt - lw - 0.12
    trace.loft([ring(p[0], p[1], 0.075, 8, a, z0 + 0.24), ring(p[0], p[1], 0.07, 8, a, zc - 0.18)])
    post(trace, p[0], p[1], 0.1, 0.1, z0 + 0.1, z0 + 0.26, a, 't')
    trace.loft([ring(p[0], p[1], 0.09, 4, a + 45, zc - 0.2), ring(p[0], p[1], 0.16, 4, a + 45, zc), ring(p[0], p[1], 0.16, 4, a + 45, zc + 0.12)]); trace.cap(ring(p[0], p[1], 0.16, 4, a + 45, zc + 0.12), true)
    surround(K, f, roundArch(c, hw, z0, zt, 6), 0.22, d, wall)
    ledge(wall, f, c - hw - 0.12, c + hw + 0.12, z0 - 0.02, d + 0.12, 0.2)
  }
  return { p: roundArch(c, hw, z0, zt, D ? 6 : 4), d: d - r, in: lights }
}

/** A closed raking coping stone along a line on a face, standing from depth d0 to d1. */
function rake(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  poly(m, p.map((q: XY) => at(f, q[0], q[1], d1))); poly(m, [...p].reverse().map((q: XY) => at(f, q[0], q[1], d0)))
  rim(m, f, p, d0, d1)
}
/** Orders of an arch stepping back to an inner wall that holds a door under a traceried window. */
function deepPortal(K: Kit, f: Face, o: { c: number; hw: number; z0: number; zs: number; zt: number; orders: number; step: number; round?: boolean; door: number; zd: number; win: Omit<WindowSpec, 'c'> }): Cut {
  const { D, trace, dark } = K, n = D ? 7 : 4, m = D ? o.orders : 1, s = (o.step * o.orders) / m, dp = s * 1.15
  const a = (k: number): XY[] => arch(o.c, o.hw - s * k, o.z0, o.zs, o.round ? o.zs + o.hw - s * k : o.zt - s * k * 1.25, n)
  const back = -dp * m
  const doorCut: Cut = { p: rect(o.c - o.door, o.c + o.door, o.z0, o.zd), d: back - 0.2, m: dark }
  let c: Cut = { p: a(m), d: back, in: [doorCut, ...traceryWindow(K, f, { ...o.win, c: o.c }, back)] }
  for (let k = m - 1; k >= 1; k--) c = { p: a(k), d: -dp * k, in: [c] }
  if (D) {
    for (let k = 1; k <= m; k++) { const q = a(k); strip(K.wall, f, [...q.slice(1), q[0]], 0.12, -dp * k + 0.0, -dp * (k - 1) - 0.06) } // roll mouldings in the angles
    bar(trace, f, [o.c - o.door - 0.05, o.zd + 0.12], [o.c + o.door + 0.05, o.zd + 0.12], 0.22, back, back + 0.12)
    if (o.door > 0.7) bar(trace, f, [o.c, o.z0], [o.c, o.zd], 0.08, back - 0.2, back - 0.1)
  }
  // the outermost order is cut at the wall face itself
  return { ...c, p: a(m > 1 ? 1 : m), d: c.d }
}

export function build(D: boolean): Mats {
  const M: Mats = { stone: new Part(), pale: new Part(), slate: new Part(), cu: new Part(), dark: new Part(), win: new Part() }
  const { stone, pale, slate, cu, dark, win } = M
  const K: Kit = { D, wall: stone, trace: pale, win, dark, roof: slate }
  const anchor = (f: Face, u: number, z: number, h: number, d: number, scroll = false) => { // wrought-iron wall ties
    if (!D) return
    bar(dark, f, [u, z - h / 2], [u, z + h / 2], scroll ? 0.08 : 0.055, d, d + 0.1)
    if (scroll) for (const s of [-1, 1]) bar(dark, f, [u - 0.24, z + s * h * 0.36], [u + 0.24, z + s * h * 0.36], 0.09, d, d + 0.1)
  }
  /** A slate dormer with a pale lead-clad front round its opening. */
  const lucarne = (f: Face, z: number, w: number, h: number, deep: number) => { // slate fronts on the north side
    dormer(K, f, 0, z, w, h, deep)
    const o = w * 0.4, zt = z + h, q: XY[] = [[-o, z + 0.05], [o, z + 0.05], [o, zt], [0, zt + w * 0.42], [-o, zt]]
    strip(f.ny > 0.5 ? slate : pale, f, q, D ? 0.12 : 0.14, 0, D ? 0.25 : 0.14, true)
  }
  /** Moulded cornice under an eave. */
  const cornice = (f: Face, u0: number, u1: number, z: number) => {
    if (D) { box(stone, f, u0, u1, z - 0.5, z - 0.25, -0.02, 0.12, 't'); box(stone, f, u0, u1, z - 0.25, z, -0.02, 0.24, 't') } else box(stone, f, u0, u1, z - 0.42, z, -0.02, 0.2, 't')
  }
  const plinth = (f: Face, u0: number, u1: number, z = 1.7) => { if (D) ext(stone, f, [[-0.05, 0], [0.14, 0], [0.14, z], [-0.05, z + 0.25]], u0, u1, [0, 3]) }

  // ================================================================ TOWER
  {
    const R = [3.3, 3.17, 3.05, 2.98, 2.9], Z = [0, 12.95, 17.15, 22.1, 26.8, 35.25]
    const sq = (r: number, z: number): V3[] => [[TX - r, TY - r, z], [TX + r, TY - r, z], [TX + r, TY + r, z], [TX - r, TY + r, z]]
    for (let i = 1; i < 5; i++) { // two weathered offsets, then two projecting strings
      const z = Z[i], a = R[i - 1], b = R[i]
      if (i < 3) stone.loft([sq(a, z - 0.1), sq(a + (D ? 0.05 : 0), z - 0.05), sq(b, z + 0.2)])
      else stone.loft([sq(a, z - 0.2), sq(a + 0.15, z - 0.06), sq(a + 0.15, z + 0.05), sq(b, z + 0.22)])
    }
    const open: Record<number, Cut[][]> = { [S]: [[], [], [], [], []], [E]: [[], [], [], [], []], [N]: [[], [], [], [], []], [W]: [[], [], [], [], []] }
    const slit = (a: number, i: number, u: number, z: number, w: number, h: number) => {
      const f = faceAt(TX, TY, a), p = rect(u - w, u + w, z - h, z + h)
      if (D) open[a][i].push({ p, d: R[i] - 0.4, m: dark, side: dark }); else plane(dark, f, p, R[i] + 0.07)
    }
    slit(S, 0, -0.3, 11.7, 0.24, 0.3); slit(S, 1, -0.28, 16.4, 0.2, 0.3); slit(S, 2, -0.1, 21.2, 0.15, 0.38)
    slit(E, 0, 0.1, 11.5, 0.22, 0.32); slit(E, 1, -0.35, 16.1, 0.16, 0.3); slit(W, 0, 0.1, 11.6, 0.2, 0.3)
    // round-headed windows at the foot, south and west
    open[S][0].push(...traceryWindow(K, faceAt(TX, TY, S), { c: 0.65, hw: 0.72, z0: 5.0, zt: 7.15, round: true, lights: 1, sill: true }, R[0]))
    open[W][0].push(...traceryWindow(K, faceAt(TX, TY, W), { c: 0.2, hw: 0.68, z0: 5.0, zt: 7.4, round: true, lights: 1, sill: true }, R[0]))
    open[E][3].push(biforium(K, faceAt(TX, TY, E), 0, 0.55, 23.65, 25.9, R[3]))
    open[W][3].push(biforium(K, faceAt(TX, TY, W), 0, 0.55, 23.65, 25.9, R[3]))
    open[S][4].push({ ...belfry(K, faceAt(TX, TY, S), 0, 0.64, 28.1, 30.5, 7, R[4]), side: dark })
    open[E][4].push({ ...belfry(K, faceAt(TX, TY, E), 0, 0.6, 28.0, 30.2, 7, R[4]), side: dark })
    open[N][4].push(biforium(K, faceAt(TX, TY, N), 0, 0.58, 28.0, 30.4, R[4]))
    // the rhombic roof: apex, two gable peaks and an eaves corner span each flat face
    const zc = 35.55, zg = 40.05, za = 44.55, r = 3.18, k = zg - zc, th = 0.24
    const roofAt = (u: number, d: number) => zc + (k * (r - Math.abs(u) + r - d)) / r
    for (const a of [S, E, N, W]) {
      const f = faceAt(TX, TY, a), h = R[4]
      for (let i = 0; i < 4; i++) relief(stone, f, rect(-R[i], R[i], i ? Z[i] + 0.2 : 0, Z[i + 1] - (i < 2 ? 0.1 : 0.2)), R[i], open[a][i])
      for (const u of [-1.2, 1.2]) open[a][4].push(biforium(K, f, u, 0.6, 32.55, 34.85, h))
      const gc = [biforium(K, f, 0, 0.58, 35.85, 37.95, h)]
      relief(stone, f, rect(-h, h, Z[4] + 0.2, 35.2), h, open[a][4])
      const zw = roofAt(h, h) - th, zp = roofAt(0, h) - th
      relief(stone, f, [[-h, 35.2], [h, 35.2], [h, zw], [0, zp], [-h, zw]], h, gc)
      // cornice under the gable
      if (D) { box(stone, f, -h - 0.14, h + 0.14, 35.08, 35.26, h - 0.02, h + 0.14); box(stone, f, -h - 0.24, h + 0.24, 35.26, 35.42, h - 0.02, h + 0.24) } else box(stone, f, -h - 0.2, h + 0.2, 35.1, 35.42, h - 0.02, h + 0.2)
      if (D) strip(stone, f, [[-h + 0.05, zw - 0.02], [0, zp - 0.2], [h - 0.05, zw - 0.02]], 0.24, h, h + 0.14)
      for (const s of [-1, 1]) { // verge: a copper edge and its underside
        const c: V3 = at(f, s * r, zc, r), p: V3 = at(f, 0, zg, r), dn = (q: V3): V3 => [q[0], q[1], q[2] - th]
        facing(cu, [c, p, dn(p), dn(c)], at(f, 0, 38, 99))
        facing(cu, [dn(c), dn(p), at(f, 0, zg - th, h - 0.03), at(f, s * h, zc + (k * (r - h)) / r - th, h - 0.03)], at(f, 0, 0, r + 1))
      }
    }
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]) {
      const A: V3 = [TX, TY, za], c: V3 = [TX + sx * r, TY + sy * r, zc], p: V3 = [TX + sx * r, TY, zg], q: V3 = [TX, TY + sy * r, zg]
      facing(cu, [A, p, c, q], [TX + sx * 40, TY + sy * 40, 99])
      if (D) { // standing seams running down from the ridges
        const n: V3 = (() => { const l = Math.hypot(k, k, r); return [(sx * k) / l, (sy * k) / l, r / l] })(), up = (v: V3, o: number): V3 => [v[0] + n[0] * o, v[1] + n[1] * o, v[2] + n[2] * o]
        const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
        for (const t of [0.17, 0.34, 0.5, 0.66, 0.83]) { // lines parallel to apex-corner across the rhombus
          const [a, b] = t < 0.5 ? [mix(A, p, 1 - 2 * t), mix(c, p, 1 - 2 * t)] : [mix(A, q, 2 * t - 1), mix(c, q, 2 * t - 1)]
          const l = Math.hypot(p[0] - q[0], p[1] - q[1]), w: V3 = [((q[0] - p[0]) / l) * 0.045, ((q[1] - p[1]) / l) * 0.045, 0], M2 = (v: V3, s: number): V3 => [v[0] + s * w[0], v[1] + s * w[1], v[2]]
          facing(cu, [M2(a, -1), M2(b, -1), up(b, 0.08), up(a, 0.08)], up(M2(a, -9), 5)); facing(cu, [M2(a, 1), M2(b, 1), up(b, 0.08), up(a, 0.08)], up(M2(a, 9), 5))
        }
      }
    }
    // the cross, its arms north to south
    post(cu, TX, TY, 0.09, 0.09, za - 0.2, za + 1.85, 0, 't'); post(cu, TX, TY, 0.08, 0.55, za + 1.12, za + 1.3)
    if (D) { post(cu, TX, TY, 0.2, 0.2, za - 0.35, za + 0.12, 45, 't') }
  }

  // ================================================================ NAVE
  {
    const wallTop = 17.3
    for (const a of [S, N]) {
      const f = faceAt(0, YC + (a === N ? H : -H), a), s = a === N ? -1 : 1, cuts: Cut[] = [], x0 = a === N ? XW : -14.3
      const w = (x: number, hw: number, z0: number, zt: number) => cuts.push(...traceryWindow(K, f, { c: s * x, hw, z0, zt, round: true, lights: 1, sill: true }))
      if (a === S) { w(-12.95, 0.5, 13.0, 16.0); w(-7.6, 0.75, 13.0, 16.05); w(-4.95, 0.75, 13.0, 16.05); w(1.7, 0.72, 13.0, 16.05) }
      else {
        w(2.1, 0.58, 12.95, 15.75); w(-12.2, 0.72, 12.95, 15.75)
        for (const x of [-4.05, -6.6]) cuts.push({ p: roundArch(s * x, 0.62, 12.75, 15.7, D ? 6 : 4), d: -0.3 }) // walled up
        // a pilaster with a sloped cap beside the west window, and the thicker end of the wall under the raised roof
        ext(stone, f, [[-0.05, 11], [0.45, 11], [0.45, 15.6], [-0.05, 16.0]], 13.0, 14.05, [0, 3])
        if (D) ext(stone, f, [[-0.05, 15.62], [0.55, 15.56], [0.55, 15.7], [-0.05, 16.18]], 12.92, 14.13, [3])
        ext(stone, f, [[-0.05, 9.5], [0.3, 9.5], [0.3, wallTop], [-0.05, wallTop]], 18.54, -XW, [0, 3])
        if (D) box(stone, f, 18.5, -XW, 16.2, 16.42, 0.28, 0.44)
      }
      const u0 = Math.min(s * x0, s * XC), u1 = Math.max(s * x0, s * XC)
      relief(stone, f, rect(u0, u1, 8, wallTop), 0, cuts)
      cornice(f, a === N ? u0 : u0, a === N ? 18.6 : u1, NEV - 0.24)
      if (a === N) cornice(shift(f, 0, 0.3), 18.54, -XW, NEV + 0.06)
      for (const [x, z, w0, h0] of (a === N ? [[0.8, 0, 1.1, 0.95], [-6.87, 0, 1.1, 0.95], [-15.2, 0, 1.25, 1.05], [-3.12, 1, 0.75, 0.65], [-10.99, 1, 0.75, 0.65]] : [[-9.9, 0, 1.0, 0.85], [0.7, 0, 1.15, 1.0], [-4.7, 1, 0.75, 0.65]]) as [number, number, number, number][])
        lucarne(faceAt(x, YC + (a === N ? 1 : -1) * (z ? 3.05 : 4.95), a), z ? 20.85 : 18.0, w0, h0, 1.7)
      if (D) for (const x of a === N ? [-18.4] : [-3.4]) { const p = at(f, s * x, 0, 0.13); post(dark, p[0], p[1], 0.05, 0.05, 12, NEV - 0.2, 0, '') }
    }
    const XR = -18.6
    roofOver(slate, [[XR, YC - H], [XC + 0.1, YC - H], [XC + 0.1, YC + H], [XR, YC + H]], [[XR, YC, NR], [XC + 0.1, YC, NR], [XC + 0.1, YC, NR], [XR, YC, NR]], NEV, { ov: 0.4, open: [1, 3] })
    // the raised strip over the west gable
    const up = 0.3, X0 = XW - 0.12
    roofOver(slate, [[X0, YC - H], [XR, YC - H], [XR, YC + H + 0.3], [X0, YC + H + 0.3]], [[X0, YC, NR + up], [XR, YC, NR + up], [XR, YC, NR + up], [X0, YC, NR + up]], NEV + up - 0.1, { ov: 0.4, open: [1, 3], th: 0.3 })
    for (const s of [-1, 1]) {
      const e = H + 0.4 + (s > 0 ? 0.3 : 0)
      facing(slate, [[XR, YC + s * e, NEV + up - 0.4], [XR, YC + s * e, NEV + up - 0.1], [XR, YC, NR + up], [XR, YC, NR - 0.2], [XR, YC + s * (H + 0.4), NEV - 0.1]], [99, YC, 20])
    }
    if (D) for (const [a, b, z] of [[XR, XC, NR], [X0, XR, NR + up]] as V3[]) { slate.quad([a, YC - 0.14, z - 0.12], [b, YC - 0.14, z - 0.12], [b, YC, z + 0.1], [a, YC, z + 0.1]); slate.quad([b, YC + 0.14, z - 0.12], [a, YC + 0.14, z - 0.12], [a, YC, z + 0.1], [b, YC, z + 0.1]) }

    // the west front: the gable over a tall window whose stepped jambs run down round the door
    const f = faceAt(XW, 0, W), c = 0, z0 = 1.4, orders = D ? 4 : 2, zt = 14.8, zs = 11.1, hw = 2.25, inn = 1.72
    let hole: Cut = { p: arch(c, inn, z0, zs, zt - 0.75, D ? 8 : 5), d: D ? -0.6 : -0.55, in: [{ p: rect(c - 1.1, c + 1.1, z0, 3.45), d: D ? -0.8 : -0.75, m: dark }, ...traceryWindow(K, f, { c, hw: inn - 0.06, z0: 3.95, zt: zt - 0.85, zs, lights: 3, head: 'oculus' }, D ? -0.6 : -0.55)] }
    for (let k = orders - 1; k >= 1; k--) { const t = k / orders; hole = { p: arch(c, hw + (inn - hw) * t, z0, zs, zt - 0.75 * t, D ? 8 : 5), d: (D ? -0.6 : -0.55) * t, in: [hole] } }
    // u = -y
    relief(stone, f, [[-YN, 0], [4.95, 0], [4.95, 16.99], [-YC, NR + 0.28], [-YC - H, 17.88], [-YC - H, TOPA], [-YN, 8.45]], 0, [hole, ...(D ? [{ p: disc(-YC, 22.4, 0.34, 10), d: -0.35, m: dark } as Cut] : [])])
    if (D) { bar(pale, f, [c, z0], [c, 3.45], 0.1, -0.8, -0.68); bar(pale, f, [c - 1.2, 3.6], [c + 1.2, 3.6], 0.26, -0.6, -0.45); strip(pale, f, disc(-YC, 22.4, 0.42, 10), 0.14, 0, 0.07, true); for (const z of [6.2, 8.6]) bar(pale, f, [c - inn + 0.3, z], [c + inn - 0.3, z], 0.12, -1.12, -0.94, false) }
    else plane(dark, f, disc(-YC, 22.4, 0.36, 6), 0.07)
    gableCoping(stone, f, -YC, H + 0.32, 17.35, NR + 0.36, -0.12, 0.2, 0.32)
    for (const [u, z] of [[0, 23.5], [0, 21.0], [-1.95, 21.2], [1.95, 21.2], [-3.1, 18.9], [-1.05, 18.9], [1.05, 18.9], [3.1, 18.9]] as XY[]) anchor(f, u - YC, z, 0.95, 0, true)
    // the aisle's half gable: its own coping, and the kneeler at the corner
    { const a: XY = [-YN - 0.3, 8.42], b: XY = [-YC - H, TOPA + 0.22]; rake(stone, f, a, b, 0.3, -0.1, 0.16) }
    if (D) { box(stone, f, -YN - 0.3, -YN + 0.9, 7.6, 7.85, -0.02, 0.14); box(stone, f, -YN - 0.4, -YN + 0.7, 7.85, 8.1, -0.02, 0.24) }
    box(stone, f, c - 1.9, c + 1.9, 0, z0, -0.2, 0.75); box(stone, f, c - 2.2, c + 2.2, 0, 1.2, -0.2, 1.1)
    facing(stone, [[XW, -4.95, 0], [XW + 0.3, -4.95, 0], [XW + 0.3, -4.95, 16.99], [XW, -4.95, 16.99]], [XW, -99, 5]) // its hidden end, behind the tower's face
  }

  // ================================================================ NORTH AISLE
  {
    const f = faceAt(0, YN, N), W2 = (o: WindowSpec): Cut[] => {
      if (!D || o.hw < 0.75) return traceryWindow(K, f, { ...o, c: -o.c, sill: true })
      const zs = o.zs ?? o.zt - o.hw * 1.65
      return [{ p: arch(-o.c, o.hw + 0.12, o.z0 - 0.3, zs, o.zt + 0.14, 7), d: -0.14, in: traceryWindow(K, f, { ...o, c: -o.c, zs }, -0.14) }]
    }
    const cuts: Cut[] = [
      ...W2({ c: 7.0, hw: 0.7, z0: 3.3, zt: 6.95 }), ...W2({ c: 4.35, hw: 0.84, z0: 3.1, zt: 7.3 }), ...W2({ c: 0.65, hw: 0.95, z0: 3.1, zt: 7.2, zs: 5.8 }), ...W2({ c: -2.65, hw: 0.92, z0: 3.1, zt: 7.25 }),
      deepPortal(K, f, { c: 7.05, hw: 1.68, z0: 1.35, zs: 4.55, zt: 7.3, orders: 5, step: 0.13, door: 0.86, zd: 3.45, win: { hw: 0.95, z0: 3.95, zt: 6.35, zs: 4.75, lights: 3, head: 'none' } }),
      ...W2({ c: -11.1, hw: 0.9, z0: 2.75, zt: 6.95 }), ...traceryWindow(K, f, { c: 15.75, hw: 0.68, z0: 2.8, zt: 6.75, round: true, lights: 1, sill: true }),
    ]
    relief(stone, f, rect(-XNE, -XW, 0, 8.38), 0, cuts)
    cornice(f, -XNE, -XW, 8.02)
    roofOver(slate, [[XNE, YC + H], [XNE, YN], [XW, YN], [XW, YC + H]], [[XNE, YC + H, TOPA], [XNE, YC + H, TOPA], [XW, YC + H, TOPA], [XW, YC + H, TOPA]], 8.25, { ov: 0.35, open: [0, 2, 3] })
    const fe = faceAt(XNE, 0, E)
    relief(stone, fe, [[YC + H, 0], [YN, 0], [YN, 8.45], [YC + H, TOPA]], 0, [])
    rake(stone, fe, [YC + H - 0.1, TOPA + 0.25], [YN + 0.25, 8.42], 0.26, -0.15, 0.12)
    for (const x of [2.04, -5.2, -14.2]) buttress(K, f, -x, 0.92, [[1.35, 3.9], [1.0, 5.75]], 6.85)
    buttress(K, f, -8.38, 0.82, [[1.35, 3.9], [1.0, 6.3]], 7.5); buttress(K, f, -XW - 0.4, 0.8, [[1.35, 4.7], [0.95, 6.9]], 7.7)
    box(stone, f, 5.6, 8.5, 0, 1.35, -0.35, 0.75)
    for (const [x, y, z] of [[2.62, 11.5, 9.15], [-13.6, 11.5, 9.15]] as V3[]) lucarne(faceAt(x, y, N), z, 0.95, 0.75, 1.9)
    if (D) for (const x of [-4.35, -18.9]) { const p = at(f, -x, 0, 0.14); post(dark, p[0], p[1], 0.05, 0.05, 0, 8.1, 0, '') }
  }

  // ================================================================ SOUTH AISLE
  {
    const f = faceAt(0, YS, S), x0 = -13.75, ap: XY = [12.3, -7.9]
    const wide = (o: WindowSpec): Cut[] => !D ? traceryWindow(K, f, { ...o, sill: true }) : [{ p: arch(o.c, o.hw + 0.18, o.z0 - 0.3, o.zs ?? o.zt - o.hw * 1.65, o.zt + 0.2, 7), d: -0.16, in: traceryWindow(K, f, o, -0.16) }]
    // the Romanesque doorway: two round arches on columns over a plain tympanum
    const pc = -6.9, ps = 5.3, pz = 1.9, rp = (hw: number): XY[] => arch(pc, hw, pz, ps, ps + hw, D ? 8 : 5)
    const door: Cut = { p: rect(pc - 0.74, pc + 0.74, pz, 4.72), d: D ? -0.9 : -0.6, m: dark }
    const romanesque: Cut = D
      ? { p: rp(1.47), d: -0.2, in: [{ p: rp(1.3), d: -0.45, in: [{ p: rp(0.97), d: -0.75, in: [door] }] }] }
      : { p: rp(1.4), d: -0.2, in: [{ p: rp(0.97), d: -0.45, in: [door] }] }
    if (D) {
      for (const s of [-1, 1]) {
        const p = at(f, pc + s * 1.14, 0, -0.33), o = (r: number, z: number) => ring(p[0], p[1], r, 10, 0, z)
        pale.loft([o(0.19, pz), o(0.19, pz + 0.12), o(0.12, pz + 0.26), o(0.11, ps - 0.55), o(0.13, ps - 0.45), o(0.2, ps - 0.14)])
        box(pale, f, pc + s * 1.14 - 0.24, pc + s * 1.14 + 0.24, ps - 0.14, ps, -0.44, -0.1)
      }
      box(pale, f, pc - 0.96, pc + 0.96, ps - 0.2, ps - 0.02, -0.75, -0.6)
      strip(pale, f, arch(pc, 1.36, ps, ps, ps + 1.36, 8), 0.13, -0.2, -0.08)
      for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) bar(dark, f, [pc + u, pz], [pc + u, 4.7], 0.03, -0.9, -0.8)
    }
    const cuts: Cut[] = [
      ...traceryWindow(K, f, { c: -11.75, hw: 0.7, z0: 5.0, zt: 7.35, round: true, lights: 1, sill: true }), romanesque,
      ...traceryWindow(K, f, { c: -3.25, hw: 0.68, z0: 5.0, zt: 7.35, round: true, lights: 1, sill: true }),
      ...wide({ c: 0.42, hw: 1.1, z0: 4.0, zt: 7.6, zs: 6.3, lights: 4, head: 'none' }),
      deepPortal(K, f, { c: 3.62, hw: 1.31, z0: 1.95, zs: 6.2, zt: 7.5, orders: 4, step: 0.13, round: true, door: 0.6, zd: 4.7, win: { hw: 0.72, z0: 5.2, zt: 6.85, zs: 6.0, lights: 2 } }),
      ...wide({ c: 6.75, hw: 0.72, z0: 4.05, zt: 7.7, lights: 2 }),
    ]
    relief(stone, f, rect(x0, XSE, 0, 8.33), 0, cuts)
    cornice(f, x0, XSE, 7.97)
    roofOver(slate, [[x0, YS], [XSE, YS], [XSE, YC - H], [x0, YC - H]], [[x0, YC - H, TOPA], [XSE, YC - H, TOPA], [XSE, YC - H, TOPA], [x0, YC - H, TOPA]], 8.2, { ov: 0.35, open: [1, 2, 3] })
    facing(slate, [[XSE, YS - 0.35, 7.95], [XSE, YC - H, 7.95], [XSE, YC - H, TOPA], [XSE, YS - 0.35, 8.2]], [99, 0, 8])
    for (const [x, y, z] of [[-7.2, -10.05, 9.1], [3.75, -10.05, 9.1]] as V3[]) lucarne(faceAt(x, y, S), z, 0.95, 0.75, 1.9)
    // the gabled pier between the second doorway and the last window
    ext(stone, f, [[-0.3, 0], [0.85, 0], [0.85, 4.6], [0.62, 4.85], [0.62, 8.45], [-0.3, 8.45]], 5.18, 6.0, [0, 5])
    poly(stone, [at(f, 5.18, 8.45, 0.62), at(f, 6.0, 8.45, 0.62), at(f, 5.59, 9.1, 0.62)])
    for (const s of [-1, 1]) { const u = 5.59 + s * 0.5; facing(slate, [at(f, u, 8.34, 0.72), at(f, u, 8.34, -0.6), at(f, 5.59, 9.18, -0.6), at(f, 5.59, 9.18, 0.72)], at(f, 5.59 + s * 9, 30, 0)); facing(slate, [at(f, u, 8.34, 0.72), at(f, 5.59, 9.18, 0.72), at(f, 5.59, 9.0, 0.72), at(f, u - s * 0.02, 8.18, 0.72)], at(f, 5.59, 8, 9)); facing(slate, [at(f, u - s * 0.02, 8.18, 0.72), at(f, 5.59, 9.0, 0.72), at(f, 5.59, 9.0, 0.6), at(f, u - s * 0.02, 8.18, 0.6)], at(f, 5.59, 0, 0.6)) }
    if (D) box(stone, f, 5.1, 6.08, 4.5, 4.7, 0.5, 0.95)
    // the polygonal end
    const g = edgeFace([XSE, YS], ap), ge = edgeFace(ap, [ap[0], YC - H])
    relief(stone, g, rect(-g.half, g.half, 0, 8.4), 0, traceryWindow(K, g, { c: -0.75, hw: 0.62, z0: 4.05, zt: 7.5, lights: 2, sill: true }))
    relief(stone, ge, rect(-ge.half, ge.half, 0, 8.4), 0, [])
    cornice(g, -g.half, g.half, 7.75); cornice(ge, -ge.half, ge.half, 7.75)
    { const t: V3 = [XSE, YC - H, TOPA - 0.55]; roofOver(slate, [[XSE, YS], ap, [ap[0], YC - H], [XSE, YC - H]], [t, t, t, t], 7.98, { ov: 0.35, open: [2, 3] }) }
    buttress(K, faceAt(XSE, YS, -66), 0, 0.72, [[1.05, 4.0], [0.8, 6.6]], 7.5)
    buttress(K, shift(g, 0.55), 0, 0.72, [[0.95, 4.0], [0.75, 6.6]], 7.5)
    box(stone, f, pc - 1.55, pc + 1.55, 0, 1.9, -0.3, 0.35); box(stone, f, pc - 1.75, pc + 1.75, 0, 1.77, -0.3, 0.7); box(stone, f, 2.5, 4.75, 0, 1.95, -0.3, 0.4)
    if (D) for (const x of [-13.3, -2.05]) { const p = at(f, x, 0, 0.14); post(dark, p[0], p[1], 0.05, 0.05, 0, 8.0, 0, '') }
  }

  // ================================================================ CHOIR
  {
    const P: XY[] = [[XC, YC - H], [18.9, YC - H], [22.1, YC - 2.2], [22.1, YC + 2.2], [18.9, YC + H], [XC, YC + H]], CW = 18.75, mid = (XC + 18.9) / 2
    for (let i = 0; i < 5; i++) {
      const f = edgeFace(P[i], P[i + 1]), long = i === 0 || i === 4, s = i === 0 ? 1 : -1, cuts: Cut[] = []
      const w = (c: number, z0: number, lights: number) => { const o: WindowSpec = { c, hw: 1.08, z0, zt: 17.2, zs: 15.1, lights, head: 'oculus' }; return !D ? traceryWindow(K, f, { ...o, sill: true }) : [{ p: arch(c, 1.24, z0 - 0.3, 15.1, 17.38, 7), d: -0.14, in: traceryWindow(K, f, o, -0.14) } as Cut] }
      if (long) for (const [x, z, n] of [[8.1, 13.3, 3], [12.6, i ? 4.4 : 9.3, 4], [16.9, i ? 4.4 : 9.3, 4]] as V3[]) cuts.push(...w(s * (x - mid), z, n))
      else cuts.push(...w(0, 4.4, 4))
      relief(stone, f, rect(-f.half, f.half, 0, CW), 0, cuts)
      cornice(f, -f.half - 0.05, f.half + 0.05, CEV - 0.24)
      if (i) { plinth(f, -f.half, long ? f.half - (XNE - XC) : f.half, 2.4); if (D && !long) ledge(stone, f, -f.half, f.half, 3.6, 0.16, 0.28) }
    }
    // the gable over the nave roof
    plane(slate, faceAt(XC, YC, W), [[-H, 15], [H, 15], [H, CEV + 0.6], [0, CR - 0.02], [-H, CEV + 0.6]], 0)
    roofOver(slate, P, [[XC, YC, CR], [15.8, YC, CR], [15.8, YC, CR], [15.8, YC, CR], [15.8, YC, CR], [XC, YC, CR]], CEV, { ov: 0.4, open: [5] })
    { // the roof's white-edged verge, a raised strip standing just before the gable
      const f = faceAt(XC, YC, W)
      gableCoping(slate, f, 0, H + 0.34, CEV + 0.1, CR + 0.12, -0.12, 0.14, 0.3)
    }
    if (D) { slate.quad([XC, YC - 0.14, CR - 0.12], [15.8, YC - 0.14, CR - 0.12], [15.8, YC, CR + 0.1], [XC, YC, CR + 0.1]); slate.quad([15.8, YC + 0.14, CR - 0.12], [XC, YC + 0.14, CR - 0.12], [XC, YC, CR + 0.1], [15.8, YC, CR + 0.1]) }
    for (const a of [S, N]) for (const x of [9.0, 14.2]) lucarne(faceAt(x, YC + (a === N ? 4.95 : -4.95), a), 19.8, 1.15, 0.95, 1.7)
    // buttresses: a deep lower half, a slim upper one with a sloped cap under the eave
    const st: XY[] = [[1.3, 12.1], [0.62, 16.9]]
    const b = (f: Face, foot = 0, w = 0.95) => { buttress(K, f, 0, w, st, 17.75, foot); if (D && foot === 0) box(stone, f, -w / 2 - 0.1, w / 2 + 0.1, 5.6, 5.8, 0, 1.42) }
    b(faceAt(10.35, YC - H, S), 7); b(faceAt(14.85, YC - H, S), 7); b(faceAt(10.35, YC + H, N)); b(faceAt(14.85, YC + H, N))
    for (const [x, y, a] of [[18.9, YC - H, -67.5], [22.1, YC - 2.2, -22.5], [22.1, YC + 2.2, 22.5], [18.9, YC + H, 67.5]] as V3[]) b(shift(faceAt(x, y, a), 0, -0.08), a === -67.5 ? 0 : 0)
    // the tall pier that ends the nave wall on the south side
    const f = faceAt(5.75, YC - H, S)
    ext(stone, f, [[-0.3, 9], [0.95, 9], [0.95, 20.4], [-0.3, 20.4]], -0.72, 0.72, [0, 3])
    { const q: XY[] = [[5.03, YC - H + 0.5], [5.03, YC - H - 0.95], [6.47, YC - H - 0.95], [6.47, YC - H + 0.5]]; facing(stone, q.map((p: XY): V3 => [p[0], p[1], 20.4]), [5.7, YC, 99]) }
    facing(stone, [at(f, -0.72, 15, -0.3), at(f, 0.72, 15, -0.3), at(f, 0.72, 20.4, -0.3), at(f, -0.72, 20.4, -0.3)], at(f, 0, 18, -9))
    if (D) { const y = YC - H - 0.32; post(stone, 5.75, y, 0.8, 0.71, 20.3, 20.5) }
  }

  // ================================================================ the low flat-roofed link of the parish building, as far as the church's outline reaches
  {
    const q: XY[] = [[12.45, YS], [19.7, YS], [19.7, YC - H + 0.25], [12.45, YC - H + 0.25]], z = 8.35
    prism(stone, q, 0, z - 0.7)
    if (D) { const o = (e: number): XY[] => [[12.45 - e, YS], [19.7 + e, YS], [19.7 + e, YC - H + 0.25], [12.45 - e, YC - H + 0.25]]; prism(dark, o(0.15), z - 0.7, z + 0.1); lid(dark, o(0.15), z - 0.7, false); lid(slate, o(0.15), z + 0.1) }
    else { prism(dark, q, z - 0.7, z + 0.1); lid(slate, q, z + 0.1) }
  }
  
  return M
}

if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'St. Marien, Dortmund', [
    [m.stone, finish('ruhr-sandstone', 0xb8a180)],
    [m.pale, finish('pale-stone', 0xd2c0a2)],
    [m.slate, finish('slate', 0x625e5b)],
    [m.cu, finish('copper-patina', 0x98c4b0)],
    [m.dark, finish('dark-oak', 0x524840)],
    [m.win, PALETTE.window],
  ], OX, OY, LIFT)
}
