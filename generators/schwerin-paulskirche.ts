/**
 * Paulskirche, Schwerin: the neo-Gothic brick hall church of the Paulsstadt (1863-1869, Theodor Krüger, the tower after
 * Friedrich August Stüler), on its rise over the Pfaffenteich. Model frame: x along the nave towards the apse (compass
 * 80 degrees), y across it (350 degrees), metres, origin on the ground at the anchor (the outline's area centroid).
 *
 * Sources
 *   OSM way/27066780 (building=church, the outline with every buttress) and its 62 building:parts way/1591344420 to
 *   1591344481 (buttress steps, the tower's base and its octagon, the two east towers' octagons, the crossing turret):
 *   the plan, made symmetric about the nave's axis (OSM is within 0.2 m of it). OSM's heights (height=67 and the
 *   parts' 7/10/20/25/37 m) carry no source and are not used.
 *   © GeoBasis-DE/M-V: DOM1 1 m surface model and DGM1 bare earth (WCS dom_wcs / dgm_wcs), 20 cm orthophoto (WMS
 *   adv_dop), https://www.geodaten-mv.de, read in this frame with the grid turned 2.88 degrees (UTM grid north is west
 *   of true north here): church floor = bare earth at the west end; nave, transept and chancel ridges all 27.7 above it;
 *   nave eaves about 15.9; transept and apse walls higher (about 20.5 and 21), as one roof pitch over narrower arms
 *   gives; the ground falls about 2.5 m under the chancel. The tower (its DSM image sits about 0.8 m east of OSM's):
 *   the gallery's parapet about 31.5 along its south and east edges; the spire read cell by cell along the axis
 *   rises 8 m for every metre its half width narrows, from a foot near 36.7 to a slate tip near 63 (taking each 1 m
 *   cell's height at its inner edge); east towers' spires about 33.5, the crossing turret about 38.8 (thin, read low).
 *   No published height was found (de.wikipedia, the parish's pages and tourism pages give none), so the height is
 *   an estimate: the slate tip at 62.6 above the floor from the DSM's spire slope above; the stages over the gallery
 *   keep p12's proportions (near level, far: gallery to gable apexes 0.57 of gable apexes to the cross's top); the
 *   cross to 64.6. With the floor 2.8 m over the lowest ground the model is 67.4 m high; OSM's unsourced
 *   height=67 agrees but was not used to set it.
 *
 * Photos, Wikimedia Commons (all evidence licences):
 *   p1  Paulskirche (Schwerin).jpg, Thomas Dahlstrøm Nielsen, CC BY 4.0 (2026, the tower from the south-west)
 *   p2  Paulskirche SN.jpg, Klebenow, CC BY-SA 4.0 (2025, silhouette over the Pfaffenteich)
 *   p3  Paulskirche Schwerin 2021.jpg, Don-kun, CC BY-SA 4.0 (2021, the apse and east towers from the east)
 *   p4  Schwerin St Paul retouched.jpg, Doris Antony, CC BY-SA 3.0 (tower, nave and south transept from the south)
 *   p5  Nordseite Paulskirche (SN).jpg, Rosentod, CC BY-SA 3.0 (north transept)
 *   p6  Nordseite2 Paulskirche (SN).jpg, Rosentod, CC BY-SA 3.0 (north side)
 *   p7  Ostseite Paulskirche (SN).jpg, Rosentod, CC BY-SA 3.0 (apse, dwarf gallery, east towers)
 *   p8  Turm Paulskirche (SN).jpg, Rosentod, CC BY-SA 3.0 (the tower from the north-west)
 *   p9  Paulskirche (SN).jpg, Rosentod, CC BY-SA 3.0 (from the Dom: the whole roofscape)
 *   p10 Schwerin Paulskirche 2014-05-10 39.jpg, Niteshift, CC BY-SA 3.0 (from the Dom)
 *   p11 Schwerin Paulskirche.JPG, Anaconda74, CC0 (from above, south-east)
 *   p12 20200802 Paulskirche und Schweriner Dom.jpg, Matthias Bethke, CC BY-SA 4.0 (the tower, far, near level)
 *   p13 Schwerin - Türme der Paulskirche - panoramio.jpg, giggel, CC BY 3.0 (towers and crossing turret)
 *   p14 Schwerin, Moritz-Wiggers-Straße und Paulskirche.jpg, Dguendel, CC BY 4.0 (2023, from the east)
 *   p15 Paulskirche. Schwerin, Germany.jpg, Ввласенко, CC BY-SA 3.0 (apse from the east)
 *   p16 Schwerin - Paulskirche - panoramio.jpg, Edgar El, CC BY 3.0 (the south side)
 *   p17 DE Schwerin Paulkirche.JPG, Digr, CC BY 3.0 (from the east, the steps)
 *   p18 13-12-07-schwerin-by-RalfR-17.jpg, Ralf Roletschek, CC BY 3.0 (tower, far, from the north-east)
 *
 * Estimated from the photos (scaled by the surveyed widths and heights above): the tower's stages (portal to 6.3,
 * wimperg to 10.2, pale frieze at 10.6-11.4, the great west window 12.6-21.0, paired lancets 23.2-26.6, gallery floor
 * 30.4, balustrade 31.4, the octagon's clocks at 32.3, its lancets, gables from 37.3 to 42.7); window sills and heads;
 * the east towers (shaft to 26.0, spires to 36.3), the crossing turret (lantern 28.6-31.4, spire to 40.5); the annexes'
 * heights; pinnacle heights; the dwarf gallery under the apse eaves (de.wikipedia names it).
 * Invented: tracery patterns (two and four lights with a circle), the pierced balustrade's openings, crockets.
 *
 * Colours: brick 0x925644 (p16 sunlit; darker and browner than the Schelfkirche, matching the Dom's); pale sandstone
 * and the gables' yellow plaster panels 0xdcc99a (p4, p1); slate roofs and spire 0x55575c (p9, p12); copper patina on
 * the east towers' spires and the crossing turret 0x7fa391 (p3, p7, p13); gold cross.
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type XY, type Face, type Cut, at, faceAt, rect, disc, rwin, arch, plane, rim, relief, ext, box, bar, ring, cone, post, lathe, edgeFace, facing, sweepRing } from './schwerin-schelfkirche'

const ID = 'schwerin-paulskirche'

// ------------------------------------------------------------------ levels and plan
const FL = 2.8 // church floor and the west doors' sills over y = 0 (the lowest ground, east of the apse)
const EV = FL + 15.9, RG = FL + 27.7 // nave and chancel eaves (wall line), all ridges
const NHW = 10 // half width of nave and chancel
const K = (RG - EV) / NHW // the one roof pitch
const TX0 = 1.07, TX1 = 12.1, TXC = (TX0 + TX1) / 2, THW = (TX1 - TX0) / 2, TY = 14.2 // transept
const ET = RG - K * THW // transept eaves
const AX = 23.4, AHW = 5.85, AS = AHW * Math.tan(Math.PI / 8) // apse: apex x, half width, half a polygon face
const EA = RG - K * AHW // apse eaves
const CX = 19.0 // chancel's full-width wall ends; the east towers stand from here to the apse
const WX = -21.3 // nave west wall
const TC = -25.6, TQ = 4.25, BX0 = TC - TQ, BX1 = TC + TQ // the west tower: centre, half its base
const ZG = FL + 30.4 // gallery floor
const A8 = 3.35, R8 = A8 / Math.cos(Math.PI / 8) // the octagon: apothem, circumradius
const ZO = FL + 37.3, ZGA = FL + 42.7, ZST = FL + 62.6 // octagon's gable feet, gable apexes, spire top (slate)
const ZX = FL + 64.6 // the cross's top
const ET0 = 19.0, ET1 = 21.8, EY0 = 5.9, EY1 = 9.1, ZTT = FL + 26.0, ZTS = FL + 36.3 // east towers
const OV = 0.4, TH = 0.25 // eaves overhang, fascia depth

type Mats = { brick: Part; stone: Part; slate: Part; cu: Part; win: Part; gold: Part }

/** A horizontal polygon (with holes) at z, facing up or down. */
function flat(m: Part, outer: XY[], holes: XY[][], z: number, up = true) {
  const v = (q: XY[]) => q.map(([x, y]: XY) => new Vector2(x, y)), all = [outer, ...holes].flat()
  for (const t of ShapeUtils.triangulateShape(v(outer), holes.map(v))) {
    const [a, b, c] = t.map((i: number) => all[i]) as [XY, XY, XY]
    const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(s) < 1e-7) continue
    const q: XY[] = s > 0 === up ? [a, b, c] : [a, c, b]
    m.tri([q[0][0], q[0][1], z], [q[1][0], q[1][1], z], [q[2][0], q[2][1], z])
  }
}
/** A roof slope: a plan polygon lifted onto z = zf(x, y), facing up. */
function slope(m: Part, pts: XY[], zf: (p: XY) => number) {
  const v = pts.map(([x, y]: XY) => new Vector2(x, y))
  for (const t of ShapeUtils.triangulateShape(v, [])) {
    const [a, b, c] = t.map((i: number) => pts[i]) as [XY, XY, XY]
    const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(s) < 1e-7) continue
    const q = s > 0 ? [a, b, c] : [a, c, b]
    m.tri([q[0][0], q[0][1], zf(q[0])], [q[1][0], q[1][1], zf(q[1])], [q[2][0], q[2][1], zf(q[2])])
  }
}
/** Fascia and soffit of an eave from wall line a-b (z zw) out to oa-ob (z zo); end caps on request. */
function eave(m: Part, a: XY, b: XY, oa: XY, ob: XY, zw: number, zo: number, caps = 'ab') {
  const mx = (oa[0] + ob[0]) / 2, my = (oa[1] + ob[1]) / 2, nx = mx - (a[0] + b[0]) / 2, ny = my - (a[1] + b[1]) / 2
  facing(m, [[oa[0], oa[1], zo], [ob[0], ob[1], zo], [ob[0], ob[1], zo - TH], [oa[0], oa[1], zo - TH]], [mx + nx * 10, my + ny * 10, zo - TH / 2])
  facing(m, [[a[0], a[1], zo - TH], [b[0], b[1], zo - TH], [ob[0], ob[1], zo - TH], [oa[0], oa[1], zo - TH]], [mx, my, zo - 10])
  for (const [p, o, q, on] of [[a, oa, b, caps.includes('a')], [b, ob, a, caps.includes('b')]] as [XY, XY, XY, boolean][]) {
    if (!on) continue
    facing(m, [[p[0], p[1], zw], [o[0], o[1], zo], [o[0], o[1], zo - TH], [p[0], p[1], zo - TH]], [p[0] + (p[0] - q[0]) * 10, p[1] + (p[1] - q[1]) * 10, zo])
  }
}
/** u of a plan point on face f. */
const uOf = (f: Face, x: number, y: number) => (x - f.x) * -f.ny + (y - f.y) * f.nx
/** The face of edge a -> b on the north side, or its mirror (still counter-clockwise) on the south. */
const side = (a: XY, b: XY, sy: number) => (sy > 0 ? edgeFace(a, b) : edgeFace([b[0], -b[1]], [a[0], -a[1]]))
/** A point well outside the rake a-b of a gable whose base centre is (c, z0), on face f at depth d. */
const outOf = (f: Face, a: XY, b: XY, c: number, z0: number, d: number): V3 => {
  let nu = -(b[1] - a[1]), nz = b[0] - a[0]
  const mu = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2
  if (nu * (mu - c) + nz * (mz - z0) < 0) { nu = -nu; nz = -nz }
  return at(f, mu + nu * 10, mz + nz * 10, d)
}
const lancetP = (c: number, hw: number, z0: number, zt: number, n: number) => arch(c, hw, z0, zt - hw * 1.6, zt, n)

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), stone: new Part(), slate: new Part(), cu: new Part(), win: new Part(), gold: new Part() }
  const { brick, stone, slate, cu, win, gold } = M
  const N = D ? 5 : 3

  // ---------------------------------------------------------------- openings
  /** A pointed window of `lights` lights: recessed glass and brick mullions (low); two orders, tracery (detail). */
  function gwin(f: Face, c: number, hw: number, z0: number, zt: number, lights: number, fr = 0): Cut[] {
    const zs = zt - hw * 1.6
    if (fr > 0 && D) {
      // a pale stone frame round the opening (p4, p15, p16)
      const inner = lancetP(c, hw, z0 - 0.25, zt, N), outer = lancetP(c, hw + fr, z0 - 0.25 - fr, zt + fr * 1.4, N)
      plane(stone, f, outer, 0.07, [inner])
      rim(stone, f, outer, 0, 0.07); rim(stone, f, inner, 0, 0.07, true)
    }
    if (!D) {
      if (fr === 0) for (let k = 1; k < lights; k++) { const u = c - hw + (2 * hw * k) / lights; box(brick, f, u - 0.1, u + 0.1, z0, zs, -0.4, -0.18) }
      // low: the pale frame is a shallow stone recess holding the glass
      if (fr > 0) return [{ p: lancetP(c, hw + fr, z0 - fr, zt + fr * 1.4, 2), d: -0.06, m: stone, side: stone, in: [{ p: lancetP(c, hw, z0, zt, 2), d: -0.4, m: win, side: stone }] }]
      return [{ p: lancetP(c, hw, z0, zt, hw < 0.7 ? 2 : N), d: -0.4, m: win, side: brick }]
    }
    const w = hw - 0.22, zi = zt - 0.22, zsi = zi - w * 1.6
    for (let k = 1; k < lights; k++) { const u = c - w + (2 * w * k) / lights; bar(brick, f, [u, z0], [u, zsi + (k * 2 === lights ? w * 0.9 : 0.1)], k * 2 === lights ? 0.2 : 0.14, -0.62, -0.42, true) }
    if (lights >= 2) {
      // a circle in the head over two sub-arches
      const cz = zsi + w * 0.78, r = w * 0.42
      const cr = disc(c, cz, r, 10)
      for (let i = 0; i < 10; i++) bar(brick, f, cr[i], cr[(i + 1) % 10], 0.12, -0.62, -0.44, true)
      for (const s of [-1, 1]) bar(brick, f, [c + (s * w) / 1.0 - s * 0.05, zsi + 0.1], [c + s * 0.05, zsi + w * 0.95], 0.12, -0.62, -0.44, true)
    }
    return [{ p: lancetP(c, hw, z0 - 0.25, zt, N), d: -0.22, side: brick, in: [{ p: lancetP(c, w, z0, zi, N), d: -0.62, m: win, side: brick }] }]
  }
  /** A blind panel with a pale plaster ground (the gables' yellow panels). */
  const blind = (c: number, hw: number, z0: number, zt: number): Cut => ({ p: lancetP(c, hw, z0, zt, D ? 4 : 2), d: D ? -0.22 : -0.15, m: stone, side: brick })
  /** A louvred or open opening (dark slate within). */
  const dark = (p: XY[], d = -0.5): Cut => ({ p, d, m: slate, side: brick })
  /** A pointed portal: dark doors (low); in the detail a moulded order, the doors, a pale tympanum over a lintel. */
  function portal(f: Face, c: number, hw: number, z0: number, zt: number): Cut[] {
    const zs = zt - hw * 1.45
    if (!D) return [{ p: arch(c, hw, z0, zs, zt, N), d: -0.6, m: slate, side: brick }]
    const w = hw - 0.3, zd = zs - 0.35
    const head: XY[] = arch(c, w, zd + 0.25, zs, zt - 0.3, N).slice(1) // the tympanum: the head above the lintel
    head.unshift([c - w, zd + 0.25])
    return [{
      p: arch(c, hw, z0, zs, zt, N), d: -0.3, side: brick,
      in: [{ p: rect(c - w, c + w, z0, zd), d: -0.75, m: slate, side: stone }, { p: head, d: -0.65, m: stone, side: stone }],
    }]
  }
  /** A wimperg: a brick gable slab standing proud of the wall over an opening, with a stone coping. */
  function wimperg(f: Face, c: number, hw: number, z0: number, zt: number, dp = 0.45) {
    const g: XY[] = [[c - hw, z0], [c + hw, z0], [c, zt]]
    plane(brick, f, g, dp); rim(brick, f, g, 0, dp, false, (a: XY, b: XY) => a[1] > z0 + 0.01 || b[1] > z0 + 0.01)
    for (const s of [-1, 1]) {
      // the coping: a stone strip on the rake, from the wall to a little proud of the slab
      const lift = 0.2, a: V3 = at(f, c + s * hw, z0, 0), b: V3 = at(f, c, zt, 0), a2: V3 = at(f, c + s * hw, z0, dp + 0.06), b2: V3 = at(f, c, zt, dp + 0.06)
      const up = (q: V3): V3 => [q[0], q[1], q[2] + lift]
      facing(stone, [up(a), up(b), up(b2), up(a2)], outOf(f, [c + s * hw, z0], [c, zt], c, z0, dp))
      facing(stone, [a2, b2, up(b2), up(a2)], at(f, c + s * hw, z0, dp + 5))
      facing(stone, [at(f, c + s * hw, z0, dp), at(f, c, zt, dp), b2, a2], at(f, c + s * hw, z0 - 5, dp + 0.03))
    }
    // the copings' lower ends
    for (const s of [-1, 1]) { const u = c + s * hw; facing(stone, [at(f, u, z0, 0), at(f, u, z0, dp + 0.06), at(f, u, z0 + 0.2, dp + 0.06), at(f, u, z0 + 0.2, 0)], at(f, u + s * 5, z0, dp / 2)) }
    if (D) for (let t = 0.2; t < 0.95; t += 0.25) for (const s of [-1, 1]) { const u = c + s * hw * (1 - t), z = z0 + (zt - z0) * t; box(stone, f, u - 0.1, u + 0.1, z + 0.15, z + 0.45, dp - 0.1, dp + 0.12) }
    box(stone, f, c - 0.16, c + 0.16, zt + 0.1, zt + 0.75, 0.05, dp + 0.05) // the finial
  }
  /** A pinnacle: a shaft (n sides) and a steep cap. */
  function pin(ms: Part, mc: Part, cx: number, cy: number, r: number, z0: number, z1: number, zt: number, a0 = Math.PI / 4) {
    const n = D ? 8 : 4, a = D ? Math.PI / 8 : a0
    lathe(ms, cx, cy, [[r, z0], [r, z1]], n, a, 'b')
    cone(mc, ring(cx, cy, r, n, a, z1), [cx, cy, zt])
    if (D) {
      // a collar and crockets on the cap
      lathe(mc, cx, cy, [[r - 0.02, z1 - 0.25], [r + 0.08, z1 - 0.25], [r + 0.08, z1], [r - 0.02, z1]], n, a, '')
      for (const t of [0.3, 0.6]) for (let i = 0; i < 4; i++) {
        const an = a + (i * Math.PI) / 2, rr = r * (1 - t), z = z1 + (zt - z1) * t
        post(mc, cx + Math.cos(an) * (rr + 0.04), cy + Math.sin(an) * (rr + 0.04), 0.07, 0.07, z - 0.12, z + 0.12, an)
      }
    }
  }
  /** A buttress on face f at u: width w, depth dp to a set-off at zm, then dp2 to a sloped top at zt. */
  function butt(f: Face, u: number, w: number, dp: number, zm: number, dp2: number, zt: number, m: Part = brick) {
    const s: XY[] = [[-0.3, 0], [dp, 0], [dp, zm], [dp2, zm + (dp - dp2) * 0.9], [dp2, zt], [-0.3, zt + (dp2 + 0.3) * 1.1]]
    ext(m, f, s, u - w / 2, u + w / 2, [5])
  }
  /** A gable wall with a parapet coping rising `par` over the roof (rakes of pitch k from zE at the ends to zR). */
  function gable(f: Face & { len: number }, zE: number, zR: number, cuts: Cut[], par = 0.5, th = 0.45, z0 = 0) {
    const L = f.len, c = L / 2
    relief(brick, f, [[0, z0], [L, z0], [L, zE + par], [c, zR + par], [0, zE + par]], 0, cuts)
    const band: XY[] = [[0, zE], [c, zR], [L, zE], [L, zE + par], [c, zR + par], [0, zE + par]]
    plane(brick, f, band, -th, [], true)
    // the coping (stone) on the rakes and the parapet's ends
    for (const [a, b] of [[[L, zE + par], [c, zR + par]], [[c, zR + par], [0, zE + par]]] as [XY, XY][]) {
      const q: V3[] = [at(f, a[0], a[1], 0.08), at(f, b[0], b[1], 0.08), at(f, b[0], b[1], -th - 0.05), at(f, a[0], a[1], -th - 0.05)]
      facing(stone, q, outOf(f, a, b, c, zE, 0))
      const lo = 0.18
      facing(stone, [at(f, a[0], a[1] - lo, 0.08), at(f, b[0], b[1] - lo, 0.08), at(f, b[0], b[1], 0.08), at(f, a[0], a[1], 0.08)], at(f, c, zE, 10))
      facing(stone, [at(f, a[0], a[1] - lo, -th - 0.05), at(f, b[0], b[1] - lo, -th - 0.05), at(f, b[0], b[1], -th - 0.05), at(f, a[0], a[1], -th - 0.05)], at(f, c, zE, -10))
      facing(stone, [at(f, a[0], a[1] - lo, 0.08), at(f, b[0], b[1] - lo, 0.08), at(f, b[0], b[1] - lo, 0), at(f, a[0], a[1] - lo, 0)], at(f, c, zE - 20, 0.04))
      facing(stone, [at(f, a[0], a[1] - lo, -th), at(f, b[0], b[1] - lo, -th), at(f, b[0], b[1] - lo, -th - 0.05), at(f, a[0], a[1] - lo, -th - 0.05)], at(f, c, zE - 20, -th - 0.02))
    }
    for (const u of [0, L]) facing(brick, [at(f, u, zE, 0), at(f, u, zE, -th), at(f, u, zE + par - 0.18, -th), at(f, u, zE + par - 0.18, 0)], at(f, u === 0 ? -10 : L + 10, zE, -th / 2))
    // the coping's ends
    for (const [u, k] of [[0, -1], [L, 1]] as [number, number][]) {
      const zz = zE + par
      facing(stone, [at(f, u, zz - 0.18, 0.08), at(f, u, zz - 0.18, -th - 0.05), at(f, u, zz, -th - 0.05), at(f, u, zz, 0.08)], at(f, u + k * 10, zz, 0))
    }
  }

  // ================================================================ NAVE, TRANSEPT, CHANCEL, APSE: walls
  const navePier = [-20.65, -14.78, -9.35, -3.95], naveWin = [-17.7, -12.08, -6.65, -1.17]
  for (const sy of [-1, 1]) {
    // nave side
    {
      const f = side([TX0, NHW], [WX, NHW], sy), cuts: Cut[] = []
      for (const x of naveWin) cuts.push(...gwin(f, uOf(f, x, sy * NHW), 1.5, FL + 3.6, FL + 14.0, 3, 0.2))
      relief(brick, f, rect(0, f.len, 0, EV), 0, cuts)
      for (const x of navePier) {
        const u = uOf(f, x, sy * NHW)
        butt(f, u, 1.05, 1.1, FL + 7.0, 0.65, FL + 13.2)
        const p = at(f, u, 0, 0.38)
        pin(brick, stone, p[0], p[1], 0.26, FL + 13.0, EV + 0.7, EV + 2.4)
      }
    }
    // chancel side, the step to the east tower
    {
      const f = side([CX, NHW], [TX1, NHW], sy)
      relief(brick, f, rect(0, f.len, 0, EV), 0, gwin(f, uOf(f, 14.48, sy * NHW), 1.5, FL + 3.6, FL + 14.0, 3, 0.2))
      const u = uOf(f, 17.38, sy * NHW)
      butt(f, u, 1.05, 1.1, FL + 7.0, 0.65, FL + 13.2)
      const p = at(f, u, 0, 0.38)
      pin(brick, stone, p[0], p[1], 0.26, FL + 13.0, EV + 0.7, EV + 2.4)
      const g = side([CX, EY1], [CX, NHW], sy), zA = RG - K * EY1
      const q: XY[] = sy > 0 ? [[0, 0], [g.len, 0], [g.len, EV], [0, zA]] : [[0, 0], [g.len, 0], [g.len, zA], [0, EV]]
      relief(brick, g, q, 0, [])
    }
    // transept end: the gable, its great window (and the south portal), the pale panels, corner buttresses
    {
      const f = side([TX1, TY], [TX0, TY], sy), L = f.len, c = L / 2, cuts: Cut[] = []
      if (sy < 0) {
        cuts.push(...portal(f, c, 1.3, FL, FL + 5.6))
        cuts.push(...gwin(f, c, 2.0, FL + 9.2, FL + 19.6, 4, 0.22))
      } else {
        cuts.push(...portal(f, c, 0.75, FL, FL + 3.4))
        cuts.push(...gwin(f, c, 2.0, FL + 6.0, FL + 19.6, 4, 0.22))
      }
      for (let k = -2; k <= 2; k++) cuts.push(blind(c + k * 0.95, 0.33, FL + 20.4, FL + 26.0 - Math.abs(k) * 1.05))
      gable(f, ET, RG, cuts)
      if (sy < 0) wimperg(f, c, 2.0, FL + 5.9, FL + 8.7)
      for (const u of [0.58, L - 0.58]) butt(f, u, 1.15, 0.95, FL + 9.0, 0.55, FL + 18.5)
      for (const x of [TX0, TX1]) {
        const g = x === TX0 ? side([TX0, TY], [TX0, NHW], sy) : side([TX1, NHW], [TX1, TY], sy)
        butt(g, uOf(g, x, sy * 13.6), 1.15, 1.05, FL + 9.0, 0.6, FL + 18.5)
        pin(brick, stone, x, sy * TY, 0.48, ET - 1.6, ET + 2.0, ET + 4.6, 0)
      }
      if (D) { const p = at(f, c, 0, -0.1); post(stone, p[0], p[1], 0.2, 0.2, RG + 0.3, RG + 1.7, 0, 'tb') }
      else { const p = at(f, c, 0, -0.18); pin(stone, stone, p[0], p[1], 0.2, RG + 0.4, RG + 0.6, RG + 1.8) }
    }
    // transept sides (full height; the parts inside the nave and chancel are hidden): a window outside the nave
    for (const x of [TX0, TX1]) {
      const f = x === TX0 ? side([TX0, TY], [TX0, -TY], 1) : side([TX1, -TY], [TX1, TY], 1)
      if (sy < 0) continue
      const cuts: Cut[] = []
      for (const s of [-1, 1]) cuts.push(...gwin(f, uOf(f, x, s * 11.6), 1.0, FL + 5.5, FL + 17.0, 2, 0.18))
      relief(brick, f, rect(0, f.len, 0, ET), 0, cuts)
    }
  }
  // apse: five faces, windows, the dwarf gallery under the eaves, buttresses at the corners
  const APSE: XY[] = [[ET1, -AHW], [AX + AS, -AHW], [AX + AHW, -AS], [AX + AHW, AS], [AX + AS, AHW], [ET1, AHW]]
  for (let i = 0; i + 1 < APSE.length; i++) {
    const f = edgeFace(APSE[i], APSE[i + 1]), L = f.len, c = L / 2, cuts: Cut[] = []
    const wide = i > 0 && i < APSE.length - 2
    cuts.push(...gwin(f, c, wide ? 1.3 : 1.15, FL + 4.2, FL + 16.0, 2, 0.2))
    // the dwarf gallery: a pale stone arcade band, dark openings (p7, p15)
    const n = D ? 5 : 3, pw = 0.3, hw = (L - pw * (n + 1)) / (2 * n), zb0 = FL + 16.95, zb1 = FL + 20.0
    const holes: XY[][] = []
    for (let k = 0; k < n; k++) {
      const u = pw + hw + k * (2 * hw + pw), op = rwin(u, hw, FL + 17.3, FL + 19.7, D ? 5 : 2)
      holes.push(op)
      cuts.push({ p: op, d: -0.75, m: slate, side: stone })
      if (D) post(stone, ...((): [number, number] => { const q = at(f, u + hw + pw / 2, 0, -0.35); return [q[0], q[1]] })(), 0.08, 0.08, FL + 17.3, FL + 19.3, 0, '')
    }
    if (D) {
      plane(stone, f, rect(0.05, L - 0.05, zb0, zb1), 0.08, holes)
      rim(stone, f, rect(0.05, L - 0.05, zb0, zb1), 0, 0.08)
      for (const h of holes) rim(stone, f, h, 0, 0.08, true)
    }
    if (i === 2) {
      // the east face at street level: a door, a pale panel over it (p7, p15)
      cuts.push({ p: arch(c, 0.65, 0, 1.9, 2.5, D ? 4 : 2), d: -0.35, m: slate, side: stone })
      cuts.push({ p: rect(c - 1.2, c + 1.2, 2.9, FL + 3.0), d: -0.15, m: stone, side: brick })
    }
    if (D) relief(brick, f, rect(0, L, 0, EA), 0, cuts)
    else {
      // low: the band is a flush stone strip of wall between brick below and above
      const arc = cuts.splice(cuts.length - (i === 2 ? 2 : 0) - n, n)
      relief(brick, f, rect(0, L, 0, zb0), 0, cuts)
      relief(stone, f, rect(0, L, zb0, zb1), 0, arc)
      relief(brick, f, rect(0, L, zb1, EA), 0, [])
    }
    if (i === 2 && D) for (const k of [-0.6, 0, 0.6]) box(brick, f, c + k - 0.07, c + k + 0.07, 2.9, FL + 3.0, -0.15, -0.02, 'tb')
  }
  for (let i = 1; i <= 4; i++) {
    const p = APSE[i], a = Math.atan2(p[1], p[0] - AX)
    const f = faceAt(p[0], p[1], a)
    butt(f, 0, 0.62, 1.0, FL + 8.0, 0.6, FL + 16.4)
  }

  // ================================================================ ROOFS
  const zN = (p: XY) => RG - K * Math.abs(p[1])
  for (const sy of [-1, 1]) {
    // nave and chancel slope, ending in the apse's hips
    const pts: XY[] = ([[WX, NHW + OV], [CX, NHW + OV], [CX, AHW + OV], [AX + AS + OV * Math.tan(Math.PI / 8), AHW + OV], [AX, 0], [WX, 0]] as XY[]).map(([x, y]: XY): XY => [x, sy * y])
    slope(slate, pts, zN)
    eave(slate, [WX, sy * NHW], [CX, sy * NHW], [WX, sy * (NHW + OV)], [CX, sy * (NHW + OV)], EV, EV - OV * K)
    // transept slope (west or east)
    const xs = sy < 0 ? [TX0 - OV, TXC] : [TXC, TX1 + OV]
    slope(slate, [[xs[0], -TY], [xs[1], -TY], [xs[1], TY], [xs[0], TY]], (p: XY) => RG - K * Math.abs(p[0] - TXC))
    const xw = sy < 0 ? TX0 : TX1, xo = sy < 0 ? TX0 - OV : TX1 + OV
    eave(slate, [xw, -TY], [xw, TY], [xo, -TY], [xo, TY], ET, ET - OV * K)
  }
  {
    // the apse's three hip faces
    const t = Math.tan(Math.PI / 8), oa = (AHW + OV) * t
    const D1: XY = [AX + AS + OV * t, AHW + OV], G1: XY = [AX + AHW + OV, oa]
    const zA = (p: XY, nx: number, ny: number) => RG - K * ((p[0] - AX) * nx + p[1] * ny)
    const r2 = Math.SQRT1_2
    slope(slate, [[AX, 0], D1, G1], (p: XY) => zA(p, r2, r2))
    slope(slate, [[AX, 0], [G1[0], -G1[1]], [D1[0], -D1[1]]], (p: XY) => zA(p, r2, -r2))
    slope(slate, [[AX, 0], [G1[0], -G1[1]], G1], (p: XY) => zA(p, 1, 0))
    const out: XY[] = [[ET1, -(AHW + OV)], [D1[0], -D1[1]], [G1[0], -G1[1]], G1, D1, [ET1, AHW + OV]]
    for (let i = 0; i + 1 < APSE.length; i++) eave(slate, APSE[i], APSE[i + 1], out[i], out[i + 1], EA, EA - OV * K, '')
  }
  // gables against the tower (nave west) with their parapets; corner buttresses and pinnacles
  {
    const f = edgeFace([WX, NHW], [WX, -NHW])
    gable(f, EV, RG, [])
    for (const sy of [-1, 1]) {
      butt(f, uOf(f, WX, sy * 9.35), 1.05, 1.1, FL + 7.0, 0.65, FL + 13.2)
      pin(brick, stone, WX, sy * NHW, 0.48, EV - 1.2, EV + 2.2, EV + 4.6, 0)
    }
  }

  // ================================================================ EAST TOWERS
  for (const sy of [-1, 1]) {
    const cx = (ET0 + ET1) / 2, cy = (sy * (EY0 + EY1)) / 2, hx = (ET1 - ET0) / 2, hy = (EY1 - EY0) / 2
    const pl: XY[] = [[ET0, cy - hy], [ET1, cy - hy], [ET1, cy + hy], [ET0, cy + hy]]
    for (let i = 0; i < 4; i++) {
      const f = edgeFace(pl[i], pl[(i + 1) % 4]), L = f.len, cuts: Cut[] = []
      for (const s of [-1, 1]) cuts.push(dark(rwin(L / 2 + s * 0.62, 0.36, FL + 22.0, FL + 24.9, D ? 6 : 2)))
      if (D) for (const s of [-1, 1]) box(stone, f, L / 2 + s * 0.62 - 0.45, L / 2 + s * 0.62 + 0.45, FL + 21.8, FL + 22.0, 0, 0.1)
      relief(brick, f, rect(0, L, 0, ZTT - 0.6), 0, cuts)
    }
    // corner lesenes and the cornice
    for (let i = 0; i < 4; i++) {
      const p = pl[i], a = Math.atan2(p[1] - cy, p[0] - cx)
      if (D) post(brick, p[0] + Math.cos(a) * 0.08, p[1] + Math.sin(a) * 0.08, 0.32, 0.32, FL + 17.0, ZTT - 0.6, 0, 't')
    }
    sweepRing(brick, pl, [[-0.05, ZTT - 0.9], [0.32, ZTT - 0.9], [0.32, ZTT - 0.5], [0.42, ZTT - 0.4], [0.42, ZTT]])
    flat(brick, pl.map(([x, y]: XY): XY => [x + Math.sign(x - cx) * 0.42, y + Math.sign(y - cy) * 0.42]), [], ZTT)
    // the octagonal copper spire, a finial
    const r = 1.55
    lathe(cu, cx, cy, [[r, ZTT - 0.01], [r * 0.93, ZTT + 0.9], [0.05, ZTS]], 8, Math.PI / 8, '')
    if (D) for (let i = 0; i < 4; i++) {
      // small gablets at the spire's foot
      const an = (i * Math.PI) / 2, f = faceAt(cx + Math.cos(an) * 1.35, cy + Math.sin(an) * 1.35, an)
      const g: XY[] = [[-0.45, ZTT], [0.45, ZTT], [0, ZTT + 1.6]]
      plane(cu, f, g, 0.05); rim(cu, f, g, -0.4, 0.05, false, (a: XY, b: XY) => a[1] < ZTT + 0.01 && b[1] < ZTT + 0.01)
    }
    lathe(gold, cx, cy, [[0.02, ZTS - 0.15], [0.16, ZTS + 0.05], [0.02, ZTS + 0.3]], D ? 8 : 4, 0, '')
    post(gold, cx, cy, 0.035, 0.035, ZTS + 0.25, ZTS + 1.0, 0, 't')
  }

  // ================================================================ CROSSING TURRET (copper)
  {
    const cx = TXC, cy = 0, r = 1.5, z0 = RG - 1.2, zl = FL + 28.6, zt = FL + 31.4, zs = FL + 40.5
    lathe(cu, cx, cy, [[r, z0], [r, zl], [r + 0.15, zl + 0.1]], 8, Math.PI / 8, '')
    // the lantern: open arches between eight posts round a dark core
    lathe(slate, cx, cy, [[r - 0.35, zl], [r - 0.35, zt]], 8, Math.PI / 8, '')
    flat(cu, ring(cx, cy, r + 0.15, 8, Math.PI / 8, 0).map((p: V3): XY => [p[0], p[1]]), [ring(cx, cy, r - 0.35, 8, Math.PI / 8, 0).map((p: V3): XY => [p[0], p[1]])], zl + 0.1)
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4
      post(cu, cx + Math.cos(a) * (r - 0.12), cy + Math.sin(a) * (r - 0.12), 0.13, 0.13, zl + 0.1, zt - 0.3, a, '')
    }
    lathe(cu, cx, cy, [[r - 0.35, zt - 0.3], [r + 0.2, zt - 0.3], [r + 0.2, zt], [r * 0.85, zt + 0.6], [0.05, zs]], 8, Math.PI / 8, 'b')
    lathe(gold, cx, cy, [[0.02, zs - 0.2], [0.18, zs + 0.05], [0.02, zs + 0.3]], D ? 8 : 4, 0, '')
    post(gold, cx, cy, 0.035, 0.035, zs + 0.25, zs + 1.0, 0, 't')
  }

  // ================================================================ ANNEXES beside the tower
  for (const sy of [-1, 1]) {
    const R0: XY[] = [[WX, 7.3], [-23.7, 7.3], [-25.1, 5.8], [-25.1, TQ]]
    const ring0 = R0.map(([x, y]: XY): XY => [x, sy * y]), za = FL + 9.5, zr = FL + 13.0
    const edges = sy > 0 ? ring0 : [...ring0].reverse()
    for (let i = 0; i + 1 < edges.length; i++) {
      const f = edgeFace(edges[i], edges[i + 1]), L = f.len, cuts: Cut[] = []
      if (L > 2.5) cuts.push(...gwin(f, L / 2, 0.55, FL + 3.5, FL + 7.8, 1))
      else if (L > 1.8) cuts.push(...portal(f, L / 2, 0.6, FL, FL + 2.8))
      relief(brick, f, rect(0, L, 0, za), 0, cuts)
    }
    const apex: V3 = [WX, sy * TQ, zr]
    for (let i = 0; i + 1 < ring0.length; i++) facing(slate, [[ring0[i][0], ring0[i][1], za], [ring0[i + 1][0], ring0[i + 1][1], za], apex], [apex[0] - 3, apex[1] + sy * 3, zr + 10])
    // the eave course
    if (D) sweepRing(brick, sy > 0 ? ring0 : [...ring0].reverse(), [[-0.05, za - 0.35], [0.15, za - 0.35], [0.15, za], [-0.05, za]], (i: number) => i === ring0.length - 1)
  }

  // ================================================================ WEST TOWER
  const SQ: XY[] = [[BX0, -TQ], [BX1, -TQ], [BX1, TQ], [BX0, TQ]]
  {
    const fs = edgeFace(SQ[0], SQ[1]), fe = edgeFace(SQ[1], SQ[2]), fn = edgeFace(SQ[2], SQ[3]), fw = edgeFace(SQ[3], SQ[0])
    const zw = ZG - 0.6
    // west face: portal and wimperg, the pale frieze, the great window, paired lancets
    {
      const c = fw.len / 2, cuts: Cut[] = []
      cuts.push(...portal(fw, c, 1.55, FL, FL + 6.3))
      cuts.push(...gwin(fw, c, 1.3, FL + 12.6, FL + 21.0, 2, 0.22))
      for (const s of [-1, 1]) cuts.push(...gwin(fw, c + s * 1.0, 0.45, FL + 23.2, FL + 26.6, 1))
      relief(brick, fw, rect(0, fw.len, 0, zw), 0, cuts)
      wimperg(fw, c, 2.25, FL + 6.55, FL + 10.2)
      box(stone, fw, c - 2.6, c + 2.6, FL + 10.6, FL + 11.4, 0, 0.3)
      if (D) for (let u = c - 2.4; u < c + 2.45; u += 0.6) box(stone, fw, u - 0.08, u + 0.08, FL + 11.4, FL + 12.0, 0.05, 0.22)
    }
    // north and south: a lancet over the annex, paired lancets; east: paired lancets above the nave roof
    for (const f of [fn, fs]) {
      const c = f.len / 2, cuts: Cut[] = [...gwin(f, c, 0.6, FL + 13.5, FL + 21.0, 1)]
      for (const s of [-1, 1]) cuts.push(...gwin(f, c + s * 1.0, 0.45, FL + 23.2, FL + 26.6, 1))
      relief(brick, f, rect(0, f.len, 0, zw), 0, cuts)
    }
    relief(brick, fe, rect(0, fe.len, 0, zw), 0, [])
    for (const f of [fn, fs, fw]) for (const s of [-1, 1]) { const u = f.len / 2 + s * 1.0; box(stone, f, u - 0.66, u + 0.66, FL + 26.6, FL + 26.75, 0, 0.31); wimperg(f, u, 0.62, FL + 26.75, FL + 28.6, 0.25) }
    sweepRing(brick, SQ, [[-0.05, FL + 22.3], [0.18, FL + 22.3], [0.18, FL + 22.6], [-0.05, FL + 22.85]])
    // buttresses at the west corners: on the west face and on each side, stepping back, topped by pinnacles
    for (const sy of [-1, 1]) {
      const uw = uOf(fw, BX0, sy * 3.03)
      butt(fw, uw, 1.65, 1.35, FL + 10.5, 0.85, FL + 26.5)
      const fsd = sy > 0 ? fn : fs, us = uOf(fsd, -28.1, sy * TQ)
      butt(fsd, us, 1.6, 1.9, FL + 10.5, 1.1, FL + 26.5)
      for (const [f, u, dp] of [[fw, uw, 0.85], [fsd, us, 1.1]] as [Face, number, number][]) {
        const p = at(f, u, 0, dp - 0.45)
        pin(stone, stone, p[0], p[1], 0.38, FL + 25.7, FL + 29.4, FL + 32.6)
      }
    }
    // the gallery: stone cornice, floor, pierced balustrade, pale pinnacles at the corners
    sweepRing(stone, SQ, [[-0.05, ZG - 1.25], [0.12, ZG - 1.25], [0.12, ZG - 0.65], [0.38, ZG - 0.45], [0.38, ZG], [0, ZG]])
    const oct = ring(TC, 0, R8, 8, Math.PI / 8, 0).map((p: V3): XY => [p[0], p[1]])
    const inner = SQ.map(([x, y]: XY): XY => [x - Math.sign(x - TC) * 0.3, y - Math.sign(y) * 0.3])
    flat(stone, inner, [oct], ZG)
    if (!D) sweepRing(brick, SQ, [[0, ZG], [0, ZG + 1.0], [-0.3, ZG + 1.0], [-0.3, ZG]])
    else {
      for (const f of [fs, fe, fn, fw]) {
        const L = f.len, n = 7, cuts: Cut[] = []
        for (let k = 0; k < n; k++) { const u = 0.6 + ((L - 1.2) * (k + 0.5)) / n; cuts.push({ p: rwin(u, 0.28, ZG + 0.25, ZG + 0.8, 4), d: -0.3, open: true, side: brick }) }
        relief(brick, f, rect(0, L, ZG, ZG + 1.0), 0, cuts)
        // its back, with the same openings
        plane(brick, f, rect(0, L, ZG, ZG + 1.0), -0.3, cuts.map((q: Cut) => q.p), true)
      }
      sweepRing(stone, SQ, [[0.05, ZG + 1.0], [0.05, ZG + 1.15], [-0.35, ZG + 1.15], [-0.35, ZG + 1.0], [0.05, ZG + 1.0]])
    }
    if (!D) sweepRing(stone, SQ, [[0.05, ZG + 1.0], [0.05, ZG + 1.15], [-0.35, ZG + 1.15], [-0.35, ZG + 1.0], [0.05, ZG + 1.0]])
    for (const p of SQ) pin(stone, stone, p[0], p[1], 0.42, ZG - 0.3, ZG + 4.2, ZG + 7.0)
    // smaller pinnacles flanking each corner on the balustrade (p1, p4, p8)
    if (D) for (const p of SQ) for (const [dx, dy] of [[-Math.sign(p[0] - TC) * 1.3, 0], [0, -Math.sign(p[1]) * 1.3]] as XY[]) pin(stone, stone, p[0] + dx, p[1] + dy, 0.24, ZG + 0.6, ZG + 2.6, ZG + 4.6)
  }
  // the octagon: lancets, clocks on the four main faces, a gable over every face, pinnacles between them
  {
    const OC: XY[] = ring(TC, 0, R8, 8, Math.PI / 8, 0).map((p: V3): XY => [p[0], p[1]])
    for (let i = 0; i < 8; i++) {
      const f = edgeFace(OC[i], OC[(i + 1) % 8]), L = f.len, c = L / 2, cuts: Cut[] = []
      if (D) {
        cuts.push(dark(lancetP(c, 0.72, FL + 33.4, FL + 39.2, N), -0.34))
        const inner = lancetP(c, 0.72, FL + 33.4, FL + 39.2, N), outer = lancetP(c, 0.9, FL + 33.2, FL + 39.45, N)
        plane(stone, f, outer, 0.07, [inner]); rim(stone, f, outer, 0, 0.07); rim(stone, f, inner, 0, 0.07, true)
      } else cuts.push({ p: lancetP(c, 0.8, FL + 33.3, FL + 39.3, 2), d: -0.34, m: slate, side: stone })
      if (D) for (let z = FL + 33.8; z < FL + 38.0; z += 0.45) bar(slate, f, [c - 0.72, z], [c + 0.72, z], 0.12, -0.33, -0.16, true)
      relief(brick, f, [[0, ZG], [L, ZG], [L, ZO], [c, ZGA], [0, ZO]], 0, cuts)
      // the gable's coping and back
      const g: XY[] = [[0, ZO], [c, ZGA], [L, ZO]]
      plane(brick, f, [[0, ZO], [L, ZO], [c, ZGA]], -0.4, [], true)
      for (const [a, b] of [[g[0], g[1]], [g[1], g[2]]] as [XY, XY][]) facing(stone, [at(f, a[0], a[1], D ? 0.06 : 0), at(f, b[0], b[1], D ? 0.06 : 0), at(f, b[0], b[1], -0.45), at(f, a[0], a[1], -0.45)], outOf(f, a, b, c, ZO, 0))
      if (D) {
        for (const [a, b] of [[g[0], g[1]], [g[1], g[2]]] as [XY, XY][]) {
          facing(stone, [at(f, a[0], a[1] - 0.15, 0.06), at(f, b[0], b[1] - 0.15, 0.06), at(f, b[0], b[1], 0.06), at(f, a[0], a[1], 0.06)], at(f, c, ZO, 10))
          facing(stone, [at(f, a[0], a[1] - 0.15, 0), at(f, b[0], b[1] - 0.15, 0), at(f, b[0], b[1] - 0.15, 0.06), at(f, a[0], a[1] - 0.15, 0.06)], at(f, c, ZO - 20, 0.03))
        }
        box(stone, f, c - 0.14, c + 0.14, ZGA - 0.05, ZGA + 0.75, -0.3, 0.06)
        for (const t of [0.35, 0.65]) for (const s of [-1, 1]) { const u = c + s * c * (1 - t), z = ZO + (ZGA - ZO) * t; box(stone, f, u - 0.08, u + 0.08, z + 0.1, z + 0.35, -0.2, 0.14) }
      }
      if (Math.abs(f.nx) > 0.99 || Math.abs(f.ny) > 0.99) {
        const cz = FL + 32.3, dial = disc(c, cz, 0.72, D ? 20 : 10)
        plane(stone, f, dial, 0.1); rim(stone, f, dial, 0, 0.1)
        if (D) {
          for (let h = 0; h < 12; h++) { const a = (h * Math.PI) / 6, u = c + 0.58 * Math.cos(a), z = cz + 0.58 * Math.sin(a); box(gold, f, u - 0.05, u + 0.05, z - 0.07, z + 0.07, 0.1, 0.15) }
          bar(gold, f, [c, cz], [c + 0.32, cz + 0.2], 0.08, 0.1, 0.16, true); bar(gold, f, [c, cz], [c - 0.06, cz + 0.52], 0.06, 0.1, 0.15, true)
        } else { plane(gold, f, disc(c, cz, 0.16, 6), 0.15); rim(gold, f, disc(c, cz, 0.16, 6), 0.1, 0.15) }
      }
    }
    for (const p of OC) pin(stone, stone, p[0], p[1], 0.3, ZO - 2.2, ZO + 1.8, ZO + 4.8)
    // the spire: octagonal slate, a ring of small dormers (detail), the gold cross
    lathe(slate, TC, 0, [[R8, ZO], [0.02, ZST]], 8, Math.PI / 8, '')
    const rAt = (z: number) => (R8 * (ZST - z)) / (ZST - ZO)
    if (D) {
      for (let i = 0; i < 8; i += 2) {
        const a = (i * Math.PI) / 4, z0 = FL + 48.5, ap = rAt(z0 + 0.6) * Math.cos(Math.PI / 8)
        const f = faceAt(TC + Math.cos(a) * ap, Math.sin(a) * ap, a)
        box(slate, f, -0.32, 0.32, z0, z0 + 0.9, -0.6, 0.25, 'b')
        const g: XY[] = [[-0.42, z0 + 0.9], [0.42, z0 + 0.9], [0, z0 + 1.6]]
        plane(slate, f, g, 0.3); rim(slate, f, g, -0.6, 0.3, false, (p: XY, q: XY) => p[1] < z0 + 0.91 && q[1] < z0 + 0.91)
        plane(slate, f, [[-0.42, z0 + 0.9], [0.42, z0 + 0.9], [0.42, z0 + 0.88], [-0.42, z0 + 0.88]], 0.3)
        box(win, f, -0.18, 0.18, z0 + 0.1, z0 + 0.7, 0.2, 0.32, 'b')
      }
      lathe(stone, TC, 0, [[rAt(FL + 55.5) - 0.02, FL + 55.5], [rAt(FL + 55.5) + 0.1, FL + 55.5], [rAt(FL + 55.8) + 0.1, FL + 55.8], [rAt(FL + 55.8) - 0.02, FL + 55.8]], 8, Math.PI / 8, '')
    }
    lathe(gold, TC, 0, [[0.03, ZST - 0.3], [0.26, ZST - 0.05], [0.28, ZST + 0.15], [0.12, ZST + 0.45], [0.04, ZST + 0.5]], D ? 10 : 6, 0, '')
    post(gold, TC, 0, 0.06, 0.06, ZST + 0.45, ZX, 0, 't')
    const fx = faceAt(TC, -0.065, -Math.PI / 2)
    const arm: XY[] = rect(-0.5, 0.5, ZX - 0.75, ZX - 0.6)
    plane(gold, fx, arm, 0.13); plane(gold, fx, arm, 0, [], true); rim(gold, fx, arm, 0, 0.13)
  }

  // ================================================================ EAVES FRIEZE (detail): a corbel table under every eave
  if (D) {
    const runs: [XY, XY, number][] = []
    for (const sy of [-1, 1]) {
      const add = (a: XY, b: XY, z: number) => runs.push(sy > 0 ? [a, b, z] : [[b[0], -b[1]], [a[0], -a[1]], z])
      add([TX0, NHW], [WX, NHW], EV); add([CX, NHW], [TX1, NHW], EV)
      add([TX0, TY], [TX0, NHW], ET); add([TX1, NHW], [TX1, TY], ET)
    }
    // (the apse has its dwarf gallery under the eaves instead)
    for (const [a, b, z] of runs) {
      const f = edgeFace(a, b), L = f.len
      box(brick, f, 0.15, L - 0.15, z - 0.98, z - 0.8, 0, 0.2)
      for (let u = 0.45; u < L - 0.3; u += 0.6) box(brick, f, u - 0.11, u + 0.11, z - 1.3, z - 0.98, 0, 0.14, 't')
    }
  }

  // ================================================================ PLINTH (detail): a brick base course with a sloped top
  if (D) {
    const runs: [XY, XY][] = []
    for (const sy of [-1, 1]) {
      const add = (a: XY, b: XY) => runs.push(sy > 0 ? [a, b] : [[b[0], -b[1]], [a[0], -a[1]]])
      add([TX0, NHW], [WX, NHW]); add([CX, NHW], [TX1, NHW]); add([TX1, TY], [TX0, TY])
    }
    for (let i = 0; i + 1 < APSE.length; i++) runs.push([APSE[i], APSE[i + 1]])
    for (const [a, b] of runs) {
      const f = edgeFace(a, b)
      box(brick, f, 0, f.len, 0, FL + 0.7, 0, 0.12, 'b')
      ext(brick, f, [[0, FL + 0.7], [0.12, FL + 0.7], [0, FL + 0.82]], 0, f.len, [2])
    }
  }
  return M
}

function save(file: string, m: Mats) {
  const spec: [Part, MaterialSpec][] = [
    [m.brick, finish('brick', 0x925644)],
    [m.stone, finish('sandstone', 0xdcc99a)],
    [m.slate, finish('slate', 0x55575c)],
    [m.cu, finish('copper-patina', 0x7fa391)],
    [m.win, PALETTE.window],
    [m.gold, finish('gold', 0xc9a54c, 0.5)],
  ]
  const bytes = writeGlb('Paulskirche', spec.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })))
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, spec.map(([p, sp]: [Part, MaterialSpec]) => `${sp.name} ${p.triangles}`).join(', '), 'total', spec.reduce((a: number, [p]: [Part, MaterialSpec]) => a + p.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}
if (import.meta.main) { save(ID, build(false)); save(`${ID}.detail`, build(true)) }
