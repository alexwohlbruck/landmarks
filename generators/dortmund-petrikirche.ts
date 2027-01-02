/**
 * St. Petri, Dortmund: the Gothic hall church on the Westenhellweg, with rows of side gables and a needle spire.
 *
 * Frame: x east, y north, z up here (written as +X, -Z, +Y). Plan coordinates count from 7.46038, 51.51462 in the
 * church's own turned frame (bearing 0.5, from the long walls of OSM way/23641325); OX, OY move the origin to the
 * outline's centroid, 7.460373, 51.514624. Heights count from 88.0 m above sea level; the street round the church is at
 * 88.2 to 88.5 m and the map's lowest ground under it at 87.6 m, so all but the foot is raised by LIFT = 0.4 m.
 *
 * MEASURED (surface model DOM, 1 m grid, Geobasis NRW, dl-de/zero-2-0): main ridge 29.7; eaves of choir and aisles 17.4;
 *   ridges of the side gables 24.4 to 25.4; the copper valley floors that rise inwards between them (also on the
 *   orthophoto DOP); vestry roof. Plan: OSM (openstreetmap.org, ODbL).
 * PUBLISHED: total height 105 m, spire renewed on 17 November 1981, church begun 1322, side gables restored 1954 to 1966
 *   (German Wikipedia, "Petrikirche (Dortmund)").
 * READ FROM PHOTOS with cameras fitted to those points (eight photos, mostly within 5 px): tower half sides 6.3 and 6.9,
 *   string courses 18.4 and 28.1, eaves 39.7, foot of the octagon 46.7 with 4.65 m apothem; place, width, sill and head
 *   of all windows, doors and slits, clocks at 35 m, buttress stages. CONFLICT: the photo fits put the globe at 99 to 101.6 m and the cross at 103 to 105.7 m, the latest fit at the lower
 *   end, and the 15 + 48 m that Wikipedia gives for the parts of the spire end near 102.7 m; the published total of 105 m
 *   is used, so the needle may be up to 2 m too tall. The 1 m grid stops at 92 m on the slender tip.
 * ESTIMATED: depths of all niches; the sill of the west window (hidden by a kiosk in the photo); the south door's sill and
 *   leaves; pitch of the turret roof.
 * NOT PHOTOGRAPHED: the choir's three east faces (polygon and buttresses from OSM and the 1894 plan, windows as in its
 *   side bays), the vestry's east wall, the foot of the west front. INVENTED: the time on the clocks.
 * LEFT OUT: ashlar joints, wall ties, snow guards, weather streaks (the spire is much darker on its north and east
 *   sides), the steps and shops round the churchyard, the fountain north of the choir.
 *
 * COLOURS as for St. Reinoldi and St. Marien; roof tiles browner, copper greyer, from sunlit photos. NIGHT: windows glow;
 * no night photo shows floodlighting, so none is set.
 *
 * Photos (Wikimedia Commons):
 *   Dortmund 2010-02-12 - St. Petri - Evangelische Stadtkirche - panoramio.jpg (north side, fitted camera: gables, windows, tower stages, clock)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_2010-02-12_-_St._Petri_-_Evangelische_Stadtkirche_-_panoramio.jpg
 *     Edgar El, CC BY 3.0
 *   Dortmund, Petrikirche.jpg (north-east, fitted camera: choir, vestry, north aisle, spire)
 *     https://commons.wikimedia.org/wiki/File:Dortmund,_Petrikirche.jpg
 *     Palickap, CC BY-SA 3.0
 *   St.Petri Dortmund.jpg (south-east, fitted camera: south aisle, choir, tracery, colours)
 *     https://commons.wikimedia.org/wiki/File:St.Petri_Dortmund.jpg
 *     Lucas Kaufmann, CC BY-SA 3.0 de
 *   Dortmund Petrikirche.jpg (north-west, fitted camera: west window, clocks, spire foot)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Petrikirche.jpg
 *     A.Savin, CC BY-SA 3.0
 *   Dortmund Petrikirche tower.jpg (north, fitted camera: north door and window)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Petrikirche_tower.jpg
 *     Arnoldius, CC BY-SA 3.0
 *   IMG 3001-Petrikirche-06.JPG (south-east from above, fitted camera: roofs, belfry, tower top)
 *     https://commons.wikimedia.org/wiki/File:IMG_3001-Petrikirche-06.JPG
 *     Mathias Bigge, CC BY-SA 2.5
 *   NRW, Dortmund, Altstadt - Petrikirche 01.jpg (south-west, fitted camera: stair turret, belfry, clock)
 *     https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Altstadt_-_Petrikirche_01.jpg
 *     Островский Александр, Киев, CC BY-SA 3.0
 *   Petriturm.jpg (south, fitted camera: south door, buttresses, spouts)
 *     https://commons.wikimedia.org/wiki/File:Petriturm.jpg
 *     Abbatissa, CC BY 3.0
 *   Dortmund (14723140129).jpg (spire in sunlight, colour of the copper)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_(14723140129).jpg
 *     photobeppus, CC BY-SA 2.0
 *   St. Petri Dortmund.jpg (spire in sunlight, colour of the copper)
 *     https://commons.wikimedia.org/wiki/File:St._Petri_Dortmund.jpg
 *     Lucas Kaufmann, CC BY-SA 4.0
 *   Petrikirche-Grundriss-IMG 2468.jpg (1894 plan: vestry, choir polygon, buttresses)
 *     https://commons.wikimedia.org/wiki/File:Petrikirche-Grundriss-IMG_2468.jpg
 *     Albert Ludorff, Public domain
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import {
  arch, at, bar, box, buttress, disc, edgeFace, ext, faceAt, facing, grow, ledge, plane, poly, post, prism, rect,
  relief, rim, ring, roofOver, saveModel, strip, traceryWindow, type Cut, type Face, type Kit, type WindowSpec,
  type XY,
} from './dortmund-reinoldikirche'

const ID = 'dortmund-petrikirche'
// Plan coordinates count from 7.46038, 51.51462 in the turned frame (x along the church, east; y north); saveModel moves
// them to the anchor. Heights count from 88.0 m a.s.l.; the map's y = 0 is lower, so all but the foot is raised by LIFT.
const OX = -0.5, OY = 0.49, LIFT = 0.4
const E = 0, N = 90, W = 180, S = -90
const TX = -18.6, TY = 0.08, HX = 6.3, HY = 6.92 // tower axis and half sides at the belfry
const Z1 = 18.45, Z2 = 28.1, ZEV = 39.7 // string courses and eaves
const ZOC = 46.7, OA = 4.65, ZTIP = 99.3, ZBALL = 100.45, ZTOP = 105.0 // spire
const XAW = -13.64, XAE = 11.84, YAN = 11.72, YAS = -11.17 // aisle walls
const YCN = 5.85, YCS = -5.41, YM = 0.22 // choir walls and the axis of the main roof
const RIDGE = 29.7, EAVE = 17.4
const GX = [-9.25, -0.95, 7.45], GZ = [24.95, 24.35, 25.35], VX = [XAW, -4.95, 3.05, XAE], VZ = [17.45, 17.86, 17.86, 17.45] // side gables: peaks, valleys

type Mats = { stone: Part; pale: Part; slate: Part; cu: Part; dark: Part; win: Part }

/** A closed raking strip along a line on a face, standing from depth d0 to d1. */
function rake(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  poly(m, p.map((q: XY) => at(f, q[0], q[1], d1))); poly(m, [...p].reverse().map((q: XY) => at(f, q[0], q[1], d0)))
  rim(m, f, p, d0, d1)
}
/** A ring with four cusps: the quatrefoils of the tracery. */
function foil(m: Part, f: Face, u: number, z: number, r: number, w: number, d0: number, d1: number) {
  strip(m, f, disc(u, z, r, 12, 0), w, d0, d1, true)
  if (r > 0.3) for (let i = 0; i < 4; i++) { const a = (Math.PI * i) / 2, c = Math.cos(a), t = Math.sin(a); bar(m, f, [u + r * c, z + r * t], [u + r * 0.52 * c, z + r * 0.52 * t], w, d0, d1) }
}

export function build(D: boolean): Mats {
  const M: Mats = { stone: new Part(), pale: new Part(), slate: new Part(), cu: new Part(), dark: new Part(), win: new Part() }
  const { stone, pale, slate, cu, dark, win } = M
  const K: Kit = { D, wall: stone, trace: pale, win, dark, roof: slate }

  /** The church's windows: slender bars, three quatrefoils over three lights (one over two), iron saddle bars, a hood step. */
  const window3 = (f: Face, c: number, hw: number, z0: number, zt: number, lights = 3, face = 0): Cut[] => {
    const zs = zt - hw * 1.62, o: WindowSpec = { c, hw, z0, zt, zs, lights, head: D ? 'none' : 'oculus', sill: true }
    if (!D) return traceryWindow(K, f, o, face)
    const back = face - 0.14, cuts = traceryWindow(K, f, { ...o, hw: hw - 0.13, zt: zt - 0.17 }, back)
    const w = hw - 0.37, top = zt - 0.45, rise = top - zs, d0 = back - 0.52, d1 = back - 0.34
    if (lights === 3) { foil(pale, f, c, zs + rise * 0.66, w * 0.4, 0.09, d0, d1); for (const s of [-1, 1]) foil(pale, f, c + s * w * 0.45, zs + rise * 0.24, w * 0.4, 0.09, d0, d1) }
    else foil(pale, f, c, zs + rise * 0.5, w * 0.56, 0.09, d0, d1)
    for (let z = z0 + 1.05; z < zs - 0.3; z += 1.05) bar(dark, f, [c - w, z], [c + w, z], 0.05, d0, d0 + 0.1, false)
    return [{ p: arch(c, hw, z0 - 0.35, zs, zt, 7), d: back, in: cuts }]
  }
  const cornice = (f: Face, u0: number, u1: number, z: number) => {
    if (D) { box(stone, f, u0, u1, z - 0.5, z - 0.26, -0.02, 0.12, 't'); box(stone, f, u0, u1, z - 0.26, z, -0.02, 0.24, 't') } else box(stone, f, u0, u1, z - 0.42, z, -0.02, 0.2, 't')
  }

  // ================================================================ TOWER
  {
    const O = [0.26, 0.12, 0], Z = [0, Z1, Z2, ZEV]
    const q = (o: number, z: number): V3[] => [[TX - HX - o, TY - HY - o, z], [TX + HX + o, TY - HY - o, z], [TX + HX + o, TY + HY + o, z], [TX - HX - o, TY + HY + o, z]]
    for (const i of [1, 2]) stone.loft(D ? [q(O[i - 1], Z[i] - 0.3), q(O[i - 1] + 0.18, Z[i] - 0.12), q(O[i - 1] + 0.18, Z[i]), q(O[i], Z[i] + 0.24)] : [q(O[i - 1], Z[i] - 0.3), q(O[i - 1] + 0.18, Z[i] - 0.05), q(O[i], Z[i] + 0.24)])
    for (const a of [E, N, W, S]) {
      const f = faceAt(TX, TY, a), long = a === N || a === S, half = long ? HX : HY, r = long ? HY : HX, w = long ? 2.53 : a === W ? 2.95 : 2.75, n = D ? 7 : 4
      const cuts: Cut[][] = [[], [], []]
      // the west window: tall and narrow at the back of deep stepped jambs
      if (a === W) {
        const d = r + O[0], z0 = 3.6, zs = 13.1, zt = 16.6, h = 2.05, g = 1.42, steps = D ? 3 : 2
        const spec: WindowSpec = { c: 0, hw: g - 0.02, z0: z0 + 0.3, zt: zt - 1.55, zs, lights: 2, bands: [8.6], head: 'oculus' }
        let hole: Cut = { p: arch(0, g, z0, zs, zt - 1.45, n), d: d - 0.5, in: traceryWindow(K, f, spec, d - 0.5) }
        for (let k = steps - 1; k >= 0; k--) { const t = k / steps; hole = { p: arch(0, h + (g - h) * t, z0, zs, zt - 1.45 * t, n), d: d - (0.5 * (k + 0.6)) / steps, in: [hole] } }
        cuts[0].push(hole)
        if (D) { for (let k = 1; k < 3; k++) { const t = k / 3, p = arch(0, h + (g - h) * t, z0, zs, zt - 1.45 * t, n); strip(stone, f, [...p.slice(1), p[0]], 0.12, d - (0.5 * (k + 0.6)) / 3, d - (0.5 * (k - 0.4)) / 3 - 0.05) } ledge(stone, f, -h - 0.15, h + 0.15, z0 - 0.1, d + 0.16, 0.3) }
      }
      // blind traceried windows of the middle stage, north and south
      if (long) for (const s of [-1, 1]) {
        const c = s * w, d = r + O[1], zs = 24.75, zt = 26.9, z0 = 18.95, b = d - 0.75
        cuts[1].push({ p: arch(c, 1.22, z0 - 0.15, zs, zt, n), d: d - 0.32, in: [{ p: arch(c, 1.0, z0, zs, zt - 0.32, n), d: b }] })
        const m = D ? 0.16 : 0.2
        for (const u of [-0.33, 0.33]) bar(stone, f, [c + u, z0], [c + u, zs - 0.1], m, b, b + 0.16, false)
        if (D) {
          for (const u of [-0.66, 0, 0.66]) strip(stone, f, [[c + u - 0.33, zs - 0.15], [c + u - 0.2, zs + 0.13], [c + u, zs + 0.3], [c + u + 0.2, zs + 0.13], [c + u + 0.33, zs - 0.15]], 0.1, b, b + 0.14)
          foil(stone, f, c, zs + 0.95, 0.52, 0.12, b, b + 0.14)
        } else strip(stone, f, disc(c, zs + 0.8, 0.5, 6, 0), 0.18, b, b + 0.16, true)
      }
      // the belfry: louvred openings with tracery at the back of tall recesses that run down to the string course
      for (const s of [-1, 1]) {
        const c = s * w, d = r, down = a !== E, zo = 31.4, zs = 35.5, zt = 37.35, b = d - 0.3, back = b - 0.45, h = 1.0
        const opening: Cut = { p: arch(c, h, zo, zs, zt, n), d: back - 0.55, m: dark, side: dark }
        const panel: Cut[] = down && D ? [{ p: rect(c - h, c + h, 28.65, zo - 0.22), d: b - 0.22 }] : []
        cuts[2].push({ p: arch(c, 1.34, down ? 28.45 : zo - 0.15, zs + 0.1, 38.05, n), d: b, in: [opening, ...panel] })
        const F0 = b - 0.45, F1 = b - 0.33, hw3 = (2 * h) / 3
        for (const u of [-hw3 / 2, hw3 / 2]) bar(stone, f, [c + u, zo], [c + u, D ? zs : zs + 0.7], D ? 0.08 : 0.12, F0, F1, false)
        if (D) bar(dark, f, [c - h, 33.75], [c + h, 33.75], 0.1, F0, F1 + 0.04, false)
        if (D) {
          for (const z of [33.45, zs - 0.12]) for (const u of [-hw3, 0, hw3]) { const g = hw3 / 2; strip(dark, f, [[c + u - g, z - 0.12], [c + u - g * 0.6, z + 0.1], [c + u, z + 0.24], [c + u + g * 0.6, z + 0.1], [c + u + g, z - 0.12]], 0.07, F0, F1 + 0.04) }
          foil(stone, f, c, zs + 1.05, 0.38, 0.055, F0, F1); for (const t of [-1, 1]) foil(stone, f, c + t * 0.46, zs + 0.48, 0.38, 0.055, F0, F1)
          for (let i = 0; i < 9; i++) { const z = zo + 0.12 + i * 0.44; dark.quad(at(f, c - h, z, F0 - 0.05), at(f, c + h, z, F0 - 0.05), at(f, c + h, z + 0.3, back - 0.4), at(f, c - h, z + 0.3, back - 0.4)); dark.quad(at(f, c - h, z - 0.1, F0 - 0.05), at(f, c + h, z - 0.1, F0 - 0.05), at(f, c + h, z, F0 - 0.05), at(f, c - h, z, F0 - 0.05)); dark.quad(at(f, c - h, z + 0.2, back - 0.4), at(f, c + h, z + 0.2, back - 0.4), at(f, c + h, z - 0.1, F0 - 0.05), at(f, c - h, z - 0.1, F0 - 0.05)) }
          if (down) for (const u of [-hw3 / 2, hw3 / 2]) bar(stone, f, [c + u, 28.65], [c + u, zo - 0.22], 0.15, b - 0.22, b - 0.02, false)
          ledge(stone, f, c - h - 0.1, c + h + 0.1, zo - 0.08, b + 0.1, 0.24)
          strip(stone, f, arch(c, 1.45, zs - 0.2, zs, 38.2, n).slice(1).concat([[c - 1.45, zs - 0.2]]), 0.14, d, d + 0.1, false, true)
        }
      }
      if (D) { // the frieze of blind pointed arches between them
        const p = (c: number, h: number): Cut => ({ p: arch(c, h, 36.3, 36.75, 38.0, 5), d: r - 0.13 })
        cuts[2].push(p(0, w - 1.75))
        for (const s of [-1, 1]) cuts[2].push(p(s * (w + 1.75 + (half - w - 1.75 - 0.25) / 2), (half - w - 1.75 - 0.25) / 2))
      }
      for (let i = 0; i < 3; i++) { const h = half + O[i]; relief(stone, f, rect(-h, h, i ? Z[i] + 0.24 : 0, i < 2 ? Z[i + 1] - 0.3 : ZEV - 0.1), r + O[i], cuts[i]) }
      // the open clock dials: a dark ring with gilded figures, on three sides
      if (a !== E) {
        const z = 35.05, R0 = 0.95, d = r + 0.1
        strip(dark, f, disc(0, z, R0 - 0.16, D ? 24 : 10, 0), 0.32, r - 0.13, d, true)
        for (let i = 0; i < 12; i++) if (D || i % 3 === 0) { const t = (Math.PI * i) / 6; bar(pale, f, [(R0 - 0.29) * Math.cos(t), z + (R0 - 0.29) * Math.sin(t)], [(R0 - 0.04) * Math.cos(t), z + (R0 - 0.04) * Math.sin(t)], i % 3 ? 0.08 : 0.13, d, D ? d + 0.1 : d + 0.07) }
        for (const [t, l] of [[0.2, 0.75], [1.1, 0.5]] as XY[]) bar(pale, f, [-0.12 * Math.cos(t), z - 0.12 * Math.sin(t)], [l * Math.cos(t), z + l * Math.sin(t)], 0.09, r - 0.05, d + 0.14)
      }
    }
    // the spire: a splayed foot from the square eaves to an octagon, then an eight-sided needle
    const ov = 0.45, X = HX + ov, Y = HY + ov, t = OA * Math.tan(Math.PI / 8), c4: V3[] = [[TX - X, TY - Y, ZEV], [TX + X, TY - Y, ZEV], [TX + X, TY + Y, ZEV], [TX - X, TY + Y, ZEV]]
    const oc: V3[] = [[-t, -OA], [t, -OA], [OA, -t], [OA, t], [t, OA], [-t, OA], [-OA, t], [-OA, -t]].map(([x, y]: number[]): V3 => [TX + x, TY + y, ZOC])
    const tip = ring(TX, TY, 0.2, 8, -112.5, ZTIP)
    const seam = (a: V3, b: V3, out: V3, side: V3) => { // a standing seam
      const l = Math.hypot(side[0], side[1], side[2]), s: V3 = [(side[0] / l) * 0.035, (side[1] / l) * 0.035, (side[2] / l) * 0.035], p = (v: V3, k: number): V3 => [v[0] + s[0] * k, v[1] + s[1] * k, v[2] + s[2] * k], u = (v: V3): V3 => [v[0] + out[0] * 0.08, v[1] + out[1] * 0.08, v[2] + out[2] * 0.08]
      for (const k of [-1, 1]) facing(cu, [p(a, k), p(b, k), u(b), u(a)], [a[0] + out[0] * 3 + s[0] * k * 900, a[1] + out[1] * 3 + s[1] * k * 900, a[2] + out[2] * 3 + s[2] * k * 900])
    }
    const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
    const normal = (a: V3, b: V3, c: V3): V3 => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(n[0], n[1], n[2]); return [n[0] / l, n[1] / l, n[2] / l] }
    for (let i = 0; i < 4; i++) {
      const a = c4[i], b = c4[(i + 1) % 4], p = oc[2 * i], q2 = oc[2 * i + 1], r2 = oc[(2 * i + 2) % 8]
      cu.quad(a, b, q2, p); cu.tri(b, r2, q2)
      if (D) {
        const n1 = normal(a, b, q2), n2 = normal(b, r2, q2), ex: V3 = [b[0] - a[0], b[1] - a[1], 0], L = Math.hypot(ex[0], ex[1]), m = 16
        for (let k = 1; k < m; k++) { // seams run square to the eaves and die into the arrises
          const u = k / m, lo = (p[0] - a[0]) * ex[0] / L / L + (p[1] - a[1]) * ex[1] / L / L, hi = (q2[0] - a[0]) * ex[0] / L / L + (q2[1] - a[1]) * ex[1] / L / L
          const g = u < lo ? u / lo : u > hi ? (1 - u) / (1 - hi) : 1, foot = mix(a, b, u), top = mix(p, q2, Math.min(1, Math.max(0, (u - lo) / (hi - lo))))
          if (g > 0.12) seam(foot, g === 1 ? top : u < lo ? mix(a, p, g) : mix(b, q2, g), n1, ex)
        }
        for (const k of [0.3, 0.7]) seam(mix(b, mix(q2, r2, k), 0.12), mix(q2, r2, k), n2, [r2[0] - q2[0], r2[1] - q2[1], 0])
      }
    }
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8
      cu.quad(oc[i], oc[j], tip[j], tip[i])
      if (D) { const n = normal(oc[i], oc[j], tip[i]), e: V3 = [oc[j][0] - oc[i][0], oc[j][1] - oc[i][1], 0]; for (const k of [0.17, 0.34, 0.5, 0.66, 0.83]) { const h = 1 - Math.abs(k - 0.5) * 1.1, a = mix(oc[i], oc[j], k); seam(a, mix(a, mix(tip[i], tip[j], k), h), n, e) } }
    }
    // eaves: a dark board under the copper
    for (let i = 0; i < 4; i++) {
      const a = c4[i], b = c4[(i + 1) % 4], dn = (v: V3, z: number): V3 => [v[0], v[1], z], k = q(0, ZEV - 0.22)
      dark.quad(dn(a, ZEV - 0.22), dn(b, ZEV - 0.22), b, a)
      facing(dark, [dn(a, ZEV - 0.22), dn(b, ZEV - 0.22), k[(i + 1) % 4], k[i]], [TX, TY, -99])
    }
    // neck, globe and cross
    cu.loft([ring(TX, TY, 0.2, 8, 22.5, ZTIP), ring(TX, TY, 0.13, 8, 22.5, ZBALL - 0.4)])
    const m = D ? 14 : 8, lat = D ? 8 : 5, R = 0.68, rows = Array.from({ length: lat - 1 }, (_: unknown, i: number) => { const g = -Math.PI / 2 + (Math.PI * (i + 1)) / lat; return ring(TX, TY, R * Math.cos(g), m, 0, ZBALL + R * Math.sin(g)) })
    pale.loft(rows); for (let i = 0; i < m; i++) { const j = (i + 1) % m; pale.tri(rows[lat - 2][i], rows[lat - 2][j], [TX, TY, ZBALL + R]); pale.tri(rows[0][j], rows[0][i], [TX, TY, ZBALL - R]) }
    const cz = 0.075; post(dark, TX, TY, cz, cz, ZBALL + R - 0.1, ZTOP, 0, 't'); post(dark, TX, TY, cz - 0.01, 1.0, ZTOP - 1.6, ZTOP - 1.42)
  }

  // ================================================================ STAIR TURRET in the corner south of the tower
  {
    const P: XY[] = [[-13.0, -6.6], [-15.45, -6.6], [-15.45, -7.85], [-14.68, -8.6], [-13.64, -8.6], [-13.0, -8.0]]
    prism(stone, P, 0, 17.0)
    const out = grow(P, 0.25), apex: V3 = [-13.75, -6.95, 20.0]
    for (let i = 1; i < 5; i++) { const a = out[i], b = out[i + 1]; facing(slate, [[...a, 16.95], [...b, 16.95], apex], [a[0] * 2 + 14, a[1] * 2 + 7, 99]); dark.quad([...a, 16.7], [...b, 16.7], [...b, 16.95], [...a, 16.95]); facing(dark, [[...P[i], 16.7], [...P[i + 1], 16.7], [...b, 16.7], [...a, 16.7]], [a[0], a[1], -9]) }
  }

  // ================================================================ NAVE AND AISLES
  {
    for (const a of [N, S]) {
      const y = a === N ? YAN : YAS, f = faceAt(0, y, a), s = a === N ? -1 : 1, sy = a === N ? 1 : -1, cuts: Cut[] = []
      cuts.push(...window3(f, s * 6.75, 1.33, 5.2, 15.15), ...window3(f, s * -1.0, 1.33, 5.2, 15.15))
      const xw = -8.35
      if (a === N) {
        cuts.push(...window3(f, s * xw, 1.33, 5.25, 15.15))
        const c = s * xw, pz = 0.75
        cuts.push({ p: rect(c - 1.08, c + 1.08, pz, 4.45), d: -0.3, in: [{ p: rect(c - 0.86, c + 0.86, pz + 0.05, 4.15), d: -0.62, m: dark }] })
        if (D) { bar(pale, f, [c, pz + 0.05], [c, 4.15], 0.07, -0.62, -0.54); for (const t of [-0.43, 0.43]) for (const z of [1.2, 2.3, 3.4]) box(dark, f, c + t - 0.3, c + t + 0.3, z - 0.42, z + 0.42, -0.62, -0.555) }
        box(stone, f, c - 1.3, c + 1.3, 0, pz, -0.3, 0.45)
      } else {
        const c = -8.3, pz = 0.8, p = (h: number, z: number): XY[] => arch(c, h, pz, 4.0, z, D ? 6 : 4)
        cuts.push({ p: p(1.35, 6.2), d: -0.22, in: [{ p: p(1.08, 5.75), d: -0.6, m: dark }] })
        if (D) { bar(pale, f, [c, pz], [c, 5.7], 0.08, -0.6, -0.5); bar(pale, f, [c - 1.05, 3.9], [c + 1.05, 3.9], 0.1, -0.6, -0.5); strip(stone, f, [...p(1.46, 6.36).slice(1), [c - 1.46, pz]], 0.16, 0, 0.12) }
        box(stone, f, c - 1.6, c + 1.6, 0, pz, -0.3, 0.45)
      }
      for (let i = 0; i < 3; i++) if (D) cuts.push({ p: rect(s * GX[i] - 0.17, s * GX[i] + 0.17, 19.9, 21.3), d: -0.4, m: dark, side: dark }); else plane(dark, f, rect(s * GX[i] - 0.18, s * GX[i] + 0.18, 19.9, 21.3), 0.07)
      // the wall runs up into the three gables, just under the roofs
      const top: XY[] = [[XAE, VZ[3]], [GX[2], GZ[2]], [VX[2], VZ[2]], [GX[1], GZ[1]], [VX[1], VZ[1]], [GX[0], GZ[0]], [XAW, VZ[0]]].map(([x, z]: number[]): XY => [s * x, z - 0.05])
      const ground: XY[] = [[s * XAE, 0], [s * XAW, 0]]
      relief(stone, f, a === N ? [ground[0], ground[1], ...[...top].reverse()] : [ground[1], ground[0], ...top], 0, cuts)
      for (let i = 0; i < 3; i++) {
        const y1 = y + sy * 0.14, y0 = sy * 1.6
        for (const [x, z] of [[VX[i], VZ[i]], [VX[i + 1], VZ[i + 1]]] as XY[]) {
          const edge = x === XAW || x === XAE, k = (GZ[i] - z) / (GX[i] - x), xe = edge ? x + Math.sign(x) * 0.35 : x, ze = GZ[i] + k * (xe - GX[i])
          facing(slate, [[GX[i], y1, GZ[i]], [GX[i], y0, GZ[i]], [xe, y0, ze], [xe, y1, ze]], [xe, y, 99])
          rake(cu, f, [s * GX[i], GZ[i] - 0.03], [s * xe, ze - 0.03], D ? 0.13 : 0.18, -0.1, D ? 0.2 : 0.18)
          if (edge) facing(slate, [[x, y + sy * 0.12, ze - 0.1], [xe, y + sy * 0.12, ze - 0.1], [xe, y + sy * 0.12, ze], [x, y + sy * 0.12, z]], [x, y + sy * 99, z])
          if (edge) { // eaves of the outer slopes
            const g = Math.sign(x) * 90 - 90, e = faceAt(x, 0, g < -90 ? W : E), u = (v: number) => (x > 0 ? v : -v), lo = Math.min(u(sy * 5.5), u(y1)), hi = Math.max(u(sy * 5.5), u(y1))
            box(slate, e, lo, hi, ze - 0.24, ze, -0.05, 0.35, 't'); if (D) box(dark, e, Math.min(u(sy * 6.75), u(y1)), Math.max(u(sy * 6.75), u(y1)), ze - 0.2, ze - 0.03, 0.3, 0.47); cornice(e, Math.min(u(sy * 5.5), u(y)), Math.max(u(sy * 5.5), u(y)), ze - 0.24)
          }
        }
      }
      for (const i of [1, 2]) { // copper valley floors rising inwards, and the spouts
        const v = VX[i], z = VZ[i], yi = YM + sy * 4.6, zi = z + 2.35, h = [GZ[i - 1], GZ[i]].map((g: number, j: number) => (zi - z) * Math.abs((GX[i - 1 + j] - v) / (g - z)))
        facing(cu, [[v, y + sy * 0.1, z + 0.02], [v - h[0], yi, zi + 0.04], [v + h[1], yi, zi + 0.04]], [v, y, 99])
        ext(stone, f, [[-0.3, z - 0.42], [0.85, z - 0.3], [0.85, z + 0.02], [-0.3, z + 0.02]], s * v - 0.17, s * v + 0.17, [3])
        if (D) box(stone, f, s * v - 0.12, s * v + 0.12, z - 0.95, z - 0.4, -0.02, 0.35)
        buttress(K, f, s * v, 0.98, [[1.36, a === N ? 10.8 : 8.2], [1.16, 13.85]], 15.2)
      }
      for (const [x, g] of [[XAW + 0.15, a === N ? 135 : -135], [XAE - 0.15, a === N ? 45 : -45]] as XY[]) buttress(K, faceAt(x, y - sy * 0.15, g), 0, 0.98, [[1.32, 9.9], [1.12, 12.9]], 14.25)
      // the aisles' end walls
      const fe = faceAt(XAE, 0, E), fw = faceAt(XAW, 0, W), z = VZ[3] - 0.05, c = sy * 8.35
      relief(stone, fe, a === N ? rect(YCN - 0.3, y, 0, z) : rect(y, YCS + 0.3, 0, z), 0, window3(fe, c, 0.98, a === N ? 10.8 : 5.2, 14.85, 2))
      relief(stone, fw, a === N ? rect(-y, -6.6, 0, z) : rect(6.6, -y, 0, z), 0, [])
      if (D) post(dark, XAW - 0.14, a === N ? YAN - 1.4 : -8.95, 0.06, 0.06, 0, 15.95, 0, '')
    }
  }

  // ================================================================ CHOIR and the main roof
  {
    const P: XY[] = [[XAE - 0.1, YCS], [22.3, YCS], [25.75, -2.25], [25.8, 2.5], [22.35, YCN], [XAE - 0.1, YCN]], mid = (P[0][0] + P[1][0]) / 2
    for (let i = 0; i < 5; i++) {
      const f = edgeFace(P[i], P[i + 1]), long = i === 0 || i === 4, cuts: Cut[] = []
      if (i === 0) cuts.push(...window3(f, 14.7 - mid, 1.35, 5.4, 15.1), ...window3(f, 20.25 - mid, 1.35, 5.4, 15.1))
      else if (i === 4) cuts.push(...window3(f, mid - 14.35, 1.3, 11.0, 15.2), ...window3(f, mid - 20.1, 1.3, 5.4, 15.3))
      else cuts.push(...window3(f, 0, 1.3, 5.4, 15.2))
      relief(stone, f, rect(-f.half, f.half, 0, EAVE), 0, cuts)
      cornice(f, -f.half - (long ? 0 : 0.05), f.half + (long ? 0 : 0.05), EAVE - 0.24)
      if (D) for (const [u0, u1] of i === 0 ? [[-f.half, 18.1 - mid - 0.6], [18.1 - mid + 0.6, f.half]] : i === 4 ? [[-f.half, mid - 18.9]] : [[-f.half, f.half]]) ledge(stone, f, u0, u1, 4.4, 0.16, 0.3)
    }
    const stages: XY[] = [[1.36, 10.15], [1.16, 13.9]]
    buttress(K, faceAt(18.1, YCS, S), 0, 1.1, stages, 15.2); buttress(K, faceAt(18.1, YCN, N), 0, 1.1, stages, 15.4)
    for (const [i, g] of [[1, -68], [2, -22], [3, 22], [4, 68]] as XY[]) { const a = (g * Math.PI) / 180; buttress(K, faceAt(P[i][0] - 0.15 * Math.cos(a), P[i][1] - 0.15 * Math.sin(a), g), 0, 1.1, stages, 15.2) }
    const R0: V3 = [-12.5, YM, RIDGE], R1: V3 = [20.1, YM, RIDGE], plan: XY[] = [[-12.5, YCS], ...P.slice(1, 5), [-12.5, YCN]]
    roofOver(slate, plan, [R0, R1, R1, R1, R1, R0], EAVE, { ov: 0.35, open: [5] })
    if (D) { const G = grow(P.slice(0, 6), 0.35); for (let i = 0; i < 5; i++) { const f = edgeFace(G[i], G[i + 1]); box(dark, f, -f.half - (i ? 0.03 : -0.75), f.half + (i < 4 ? 0.03 : -0.75), EAVE - 0.21, EAVE - 0.03, -0.05, 0.12) } } // gutters
    if (D) for (const s of [-1, 1]) facing(slate, [[-12.5, YM + s * 0.15, RIDGE - 0.15], [20.1, YM + s * 0.15, RIDGE - 0.15], [20.1, YM, RIDGE + 0.1], [-12.5, YM, RIDGE + 0.1]], [0, s * 99, 60])
    if (D) for (const [x, y] of [[XAE + 0.14, YCS - 0.14], [XAE + 0.14, YCN + 0.14]] as XY[]) post(dark, x, y, 0.06, 0.06, 0, 15.95, 0, '')
  }

  // ================================================================ VESTRY north of the choir
  {
    const x1 = 18.8, y1 = 10.31, ze = 6.4, zt = 10.25, f = faceAt(0, y1, N), fe = faceAt(x1, 0, E), dc = -12.9, dz = 0.4
    const door: Cut = D ? { p: arch(dc, 0.68, dz, 5.0, 6.02, 6), d: -0.2, in: [{ p: rect(dc - 0.5, dc + 0.5, dz + 0.03, 4.0), d: -0.5, m: dark }, ...traceryWindow(K, f, { c: dc, hw: 0.52, z0: 4.3, zt: 5.8, zs: 5.0, lights: 2 }, -0.2)] } : { p: rect(dc - 0.5, dc + 0.5, dz, 4.0), d: -0.3, m: dark }
    if (!D) traceryWindow(K, f, { c: dc, hw: 0.55, z0: 4.25, zt: 5.9, lights: 1 })
    relief(stone, f, rect(-x1, -XAE + 0.1, 0, ze + 0.15), 0, [door, ...traceryWindow(K, f, { c: -15.65, hw: 0.68, z0: 2.7, zt: 6.0, lights: 2, sill: true })])
    relief(stone, fe, [[YCN - 0.2, 0], [y1, 0], [y1, ze + 0.15], [YCN - 0.2, zt - 0.05]], 0, [])
    cornice(f, -x1, -XAE, ze - 0.2)
    roofOver(slate, [[x1, YCN], [x1, y1], [XAE, y1], [XAE, YCN]], [[x1, YCN, zt], [x1, YCN, zt], [XAE, YCN, zt], [XAE, YCN, zt]], ze, { ov: 0.3, open: [0, 2, 3], th: 0.2 })
    rake(stone, fe, [YCN - 0.1, zt + 0.12], [y1 + 0.3, ze + 0.02], 0.26, -0.12, 0.14)
    buttress(K, f, -14.25, 0.7, [[0.8, 4.6]], 5.45); buttress(K, faceAt(x1 - 0.12, y1 - 0.12, 45), 0, 0.75, [[0.9, 4.4]], 5.4)
    box(stone, f, dc - 0.8, dc + 0.8, 0, dz, -0.3, 0.5)
  }
  return M
}

if (import.meta.main) for (const D of [false, true]) {
  const M = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'St. Petri, Dortmund', [
    [M.stone, finish('ruhr-sandstone', 0xb8a180)],
    [M.pale, finish('pale-stone', 0xd2c0a2)],
    [M.slate, finish('slate', 0x6c615a)],
    [M.cu, finish('copper-patina', 0x8dae9d)],
    [M.dark, finish('dark-oak', 0x4a443e)],
    [M.win, PALETTE.window],
  ], OX, OY, LIFT)
}
