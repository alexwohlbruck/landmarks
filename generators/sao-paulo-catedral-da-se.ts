/**
 * Catedral Metropolitana de São Paulo, the Catedral da Sé (Maximilian Emil
 * Hehl, 1913–1954, towers finished 1967), Praça da Sé, São Paulo: original
 * procedural geometry, CC0-1.0, no textures.
 *   bun generators/sao-paulo-catedral-da-se.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 23.9° (the
 * nave's axis; the west front with its two towers looks down the axis to
 * 23.9°, over the Praça da Sé). Origin on the lowest ground under the
 * footprint. Anchor = OSM way/8093737's Nominatim centre, lng -46.6343705,
 * lat -23.5512688.
 *
 * Identity, in order: the two tall towers over the front, each a square
 * shaft with corner buttresses, a belfry of paired lancets under four
 * gables, and a tall pale green octagonal spire with its cross (92 m);
 * the great ribbed green dome on its drum of lancet windows over the
 * crossing, with its lantern; the gabled front between the towers with
 * the rose window over the deep pointed portal; the five-aisled nave and
 * transept under pale green copper roofs, the apse wrapped in an
 * ambulatory.
 *
 * Evidence
 *  - Plan: OSM way/8093737 (building=cathedral, roof:colour #AFCDC3) and
 *    its parts, every node, turned into the frame: the towers way/394932554
 *    and way/394932555 (height 92, pyramidal, roof:height 40), the nave
 *    way/394932557 and the transept way/394932556 (height 40, gabled), the
 *    dome way/394932558 (height 70, a 14.4 m circle over the crossing).
 *    The outline is 46 m wide and 111 m long, as published.
 *  - Published (pt/en.wikipedia "Catedral Metropolitana de São Paulo"):
 *    111 m long, 46 m wide, two towers of 92 m, a five-aisled Latin cross
 *    with a dome over the crossing.
 *  - Tower and front stages measured on s2 (square on from the Praça, the
 *    towers' outer faces 38 m apart, 12.2 px/m at mid height, corrected
 *    for the upward view by the published 92 m): the first string course
 *    16 m, the gallery over the rose window 31 m, the belfry's cornice
 *    56 m, the belfry gables 61 m, the spire from 56 m to 89 m and the
 *    cross to 92 m (OSM's roof:height 40 puts the spire's foot at 52 m;
 *    the photo shows the gables standing in front of it, so 56 m). The
 *    rose window's centre 23 m, the portal's apex 15 m, the nave's gable
 *    apex 40 m (OSM); the front's gable stands above it as a screen, its
 *    apex at 44.5 m, level with the belfries' lower lancets (s2).
 *  - Dome measured on s4 (from the south-east) and s6: a drum of lancet
 *    windows, each under a gablet rising through the balustrade, a dome about as tall as its radius,
 *    ribbed, and an open lantern under a small ribbed onion cap; OSM's 70 m to the
 *    lantern's cross.
 *    Read as: the drum from the nave roof to 46 m, the dome from 47 m to
 *    63 m, the lantern to 68 m and the cross to 70 m. The aisles' and
 *    ambulatory's balustrade at 17 m (s4).
 *  - Colour: the pinkish grey granite of s2, s4, pulled to the palette's
 *    lightness (#d8cec6); the pale green copper of the spires, dome and
 *    roofs (s2, s4; OSM roof:colour #AFCDC3), pulled darker (#9fbfae).
 *  - The map's terrain is Mapterhorn z12 only here (z13–z15 404) and rises
 *    about 7 m from the front to the apse. The front is the measured face,
 *    so every height is taken over the front's floor (`F`: the Praça in
 *    front plus its three steps); the apse sinks into the rising ground.
 *  - Photos (EVIDENCE, Wikimedia Commons):
 *    - s2 Wilfredor, "Catedral da Sé em São Paulo.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Catedral_da_S%C3%A9_em_S%C3%A3o_Paulo.jpg
 *    - s4 Wilfredor, "Dome of the Catedral da Se over the street, Sao Paulo.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Dome_of_the_Catedral_da_Se_over_the_street,_Sao_Paulo.jpg
 *    - s6 Werner Haberkorn / Museu Paulista da USP, "Vista pontual da Catedral da Sé. São Paulo-SP.jpg", public domain.
 *      https://commons.wikimedia.org/wiki/File:Werner_Haberkorn_-_Vista_pontual_da_Catedral_da_S%C3%A9._S%C3%A3o_Paulo-SP.jpg
 *    - s7 Wilfredor, "Catedral da Sé, São Paulo, Brazil.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Catedral_da_S%C3%A9,_S%C3%A3o_Paulo,_Brazil.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Simplified or invented: the plan is made symmetric about the axis (OSM's
 * is within 0.7 m of it); the aisles' lean-to roofs are a flat deck behind
 * their parapet, which is solid in the low model and piers and balusters
 * in the detail one; the flying buttresses are drawn round the choir and
 * the apse only (s4 shows them there; no photo shows the nave's sides at
 * that angle), each a pier with a pinnacle and one flyer; the apse's
 * chapels are one polygonal ambulatory as OSM draws it, its corners marked
 * by the buttress piers; the spires carry no crockets (s2 shows plain
 * copper faces); the statues, the portal's gable and its sculpture, and
 * the tower shafts' tracery are left out; the side windows follow a
 * regular bay. Doubts: the dome's and the drum's heights (no photo square
 * on to them), the back (s4 only), and the absolute heights on the coarse,
 * rising ground.
 *
 * Writes two levels of detail: models/sao-paulo-catedral-da-se.glb (low)
 * and models/sao-paulo-catedral-da-se.detail.glb (the parapets as
 * balusters, twice the dome's ribs, mullions and surrounds in the drum's
 * lancets, finials on the pinnacles and gablets, the lantern cap's ribs).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, capPoly, ccw, circle, cornice, offset, wall } from './atl-flatiron-building'
import { discOn, face, rectOn } from './phl-independence-hall'
import { lathe } from './chi-aon-center'
import { type Parts, balustradeRing, block, domeRibs, extrude, finial, gable, gridGround, lowest, obox, parapet, rect, saveLods } from './sao-paulo-theatro-municipal'

const ID = 'sao-paulo-catedral-da-se'
const NAME = 'Catedral da Sé'
const ANCHOR = { lng: -46.6343705, lat: -23.5512688 }
const BEARING = 23.9

/** A flat pointed (equilateral) arch on wall a→b: a rectangle to the springline, then two arcs. */
export function lancetOn(p: Part, a: XY, b: XY, c: number, hw: number, z0: number, zs: number, out = 0.05, seg = 4) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const P = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * out, a[1] + u[1] * s + n[1] * out, z]
  if (zs > z0) p.quad(P(c - hw, z0), P(c + hw, z0), P(c + hw, zs), P(c - hw, zs))
  const R = 2 * hw, top = zs + hw * Math.sqrt(3)
  const arc: [number, number][] = []
  for (let k = 0; k <= seg; k++) {
    const t = (k / seg) * (Math.PI / 3)
    arc.push([c + hw - R * Math.cos(t), zs + R * Math.sin(t)]) // left side, centred on the right springer
  }
  arc[seg] = [c, top]
  const C0 = P(c, zs)
  for (let k = 0; k < seg; k++) {
    const [s0, z0_] = arc[k], [s1, z1_] = arc[k + 1]
    p.tri(C0, P(s1, z1_), P(s0, z0_))
    p.tri(C0, P(2 * c - s0, z0_), P(2 * c - s1, z1_))
  }
}

/** A regular pyramid (a spire or a pinnacle) over an n-gon, with a little flare at its foot. */
export function spire(p: Part, c: XY, r: number, z0: number, z1: number, n = 8, a0 = Math.PI / 8) {
  const base = circle(c, r, n, a0)
  const tip: V3 = [c[0], c[1], z1]
  for (let i = 0; i < n; i++) {
    const a = base[i], b = base[(i + 1) % n]
    p.tri([a[0], a[1], z0], [b[0], b[1], z0], tip)
  }
}

/** A cross of two bars on top of a spire. */
export function cross(p: Part, c: XY, z0: number, h: number, w = 0.35) {
  block(p, p, c[0] - w / 2, c[1] - w / 2, c[0] + w / 2, c[1] + w / 2, z0, z0 + h, 0.05)
  block(p, p, c[0] - h * 0.3, c[1] - w / 2, c[0] + h * 0.3, c[1] + w / 2, z0 + h * 0.6, z0 + h * 0.6 + w, 0.05)
}

/** Mapterhorn z12 (`terrain.ts grid -46.6343705 -23.5512688 60 10 --bearing 23.9`), rows y = +60 … -60. */
const TERRAIN = [
  [5.9, 5.1, 4.3, 3.7, 3.3, 2.6, 1.9, 1.5, 1.0, 0.4, 0.0, 0.1, 0.4],
  [6.7, 5.8, 5.3, 4.8, 4.4, 3.8, 3.1, 2.4, 1.7, 1.1, 0.7, 1.1, 1.7],
  [7.5, 7.0, 6.6, 6.0, 5.6, 5.1, 4.2, 3.3, 2.5, 1.9, 1.9, 2.1, 2.8],
  [8.6, 8.3, 8.0, 7.4, 6.9, 6.3, 5.5, 4.5, 3.8, 3.1, 3.0, 3.7, 4.6],
  [9.6, 9.6, 9.5, 8.9, 8.4, 7.7, 6.9, 5.9, 5.1, 5.0, 5.2, 5.9, 6.6],
  [10.8, 10.8, 10.8, 10.5, 9.9, 9.2, 8.4, 7.7, 7.2, 7.2, 7.5, 8.2, 9.1],
  [11.8, 11.9, 11.9, 12.0, 11.3, 10.8, 10.1, 9.6, 9.2, 9.3, 9.7, 10.4, 11.3],
  [12.7, 12.7, 12.6, 12.6, 12.4, 12.2, 11.6, 11.1, 11.0, 11.3, 11.6, 12.2, 13.0],
  [13.2, 13.1, 13.0, 13.1, 12.9, 12.5, 12.3, 12.2, 12.0, 12.2, 12.7, 13.5, 14.2],
  [13.5, 13.4, 13.0, 12.8, 12.7, 12.6, 12.3, 12.1, 12.1, 12.5, 13.0, 13.5, 14.1],
  [13.4, 13.2, 12.9, 12.5, 12.1, 11.8, 11.7, 11.7, 11.6, 11.7, 12.3, 13.0, 13.4],
  [13.1, 12.9, 12.4, 11.7, 11.3, 11.0, 10.7, 10.5, 10.5, 10.6, 11.1, 11.5, 11.7],
  [12.4, 12.1, 11.7, 11.0, 10.4, 9.9, 9.5, 9.3, 9.3, 9.3, 9.6, 9.8, 10.0],
]

const C = 0.2 // the axis, between the towers
const W = 23 // half the outline's width
const NW = 13.6 // half the nave's width (the tall central vessel)
const YT = 41.7, YFR = 53.7, YCF = 50.7 // the towers' back and front, the front between them
const YN = -36.8 // where the nave's straight walls end and the apse begins
const TS = 6 // half a tower's side
const TX = 15 // the towers' centres, |x - C|

function build(fine: boolean): Parts {
  const granite = new Part(), copper = new Part(), win = new Part(), trim = new Part(), door = new Part()
  const bal = { pier: 2.4, step: 0.4, t: 0.35 }

  const RAW = gridGround(TERRAIN, 60, 10)
  const X = (x: number) => C + x
  // The outline (OSM way/8093737), symmetric about the axis, cut at the towers' back.
  const half: XY[] = [[W, YT], [W, -38.85], [17.8, -50.1], [12.3, -53.65], [6.8, -57.2]]
  const outer: XY[] = ccw([...half.map(([x, y]) => [X(x), y] as XY), ...[...half].reverse().map(([x, y]) => [X(-x), y] as XY)])
  const LOW = lowest([...outer, [X(-TS - TX), YFR], [X(TS + TX), YFR]], RAW)
  const ground = (p: XY) => RAW(p) - LOW
  const F = ground([C, YFR + 3]) + 1.2 // the floor: the Praça in front plus the steps (s2)
  const z = (h: number) => F + h
  const mirror = (f: (s: 1 | -1) => void) => { f(1); f(-1) }

  // ── The outer aisles and the ambulatory, under a balustrade (s4). ──
  wall(granite, outer, 0, z(16.2))
  cornice(trim, outer, z(16.2), 0.6, 0.35, null)
  // The aisles' openwork parapet: drawn solid in the low model, as piers and balusters in the detail one.
  if (fine) balustradeRing(trim, outer, z(16.8), z(17.8), bal)
  else parapet(trim, outer, z(16.8), z(17.8), 0.3)
  capPoly(copper, offset(outer, -0.3), z(17.2), true)
  // Lancets in the aisle walls, a bay every 6.5 m (s4).
  outer.forEach((a, i) => {
    const b = outer[(i + 1) % outer.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 4) return
    const n = Math.max(1, Math.round(L / 6.5)), w = L / n
    for (let k = 0; k < n; k++) {
      const s = (k + 0.5) * w, p: XY = [a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L]
      const z0 = Math.max(z(3.5), ground(p) + 1)
      if (z0 < z(8)) lancetOn(win, a, b, s, 1.1, z0, z(11.5), 0.06)
    }
  })

  // ── The nave's tall central vessel, its apse, and the transept (OSM 40 m). ──
  const NAVE_EAVE = z(30), RIDGE = z(40)
  const apseHalf: XY[] = [[NW, YN], [10.3, -43.7], [4.0, -47.7]]
  const nave: XY[] = ccw([[X(NW), YCF - 0.5], ...apseHalf.map(([x, y]) => [X(x), y] as XY), ...[...apseHalf].reverse().map(([x, y]) => [X(-x), y] as XY), [X(-NW), YCF - 0.5]])
  wall(granite, nave, z(16), NAVE_EAVE)
  cornice(trim, nave, NAVE_EAVE - 0.6, 0.6, 0.35, null)
  gable(copper, null, X(-NW) - 0.4, YN, X(NW) + 0.4, YCF - 0.5, NAVE_EAVE, RIDGE, true)
  // The apse roof: a half cone from the ridge's end down to the apse's eaves.
  {
    const tip: V3 = [X(0), YN, RIDGE]
    const ring: XY[] = [[X(NW) + 0.4, YN], [X(10.6), -44.0], [X(4.2), -48.1], [X(-4.2), -48.1], [X(-10.6), -44.0], [X(-NW) - 0.4, YN]]
    for (let i = 0; i < ring.length - 1; i++) {
      const a = ring[i], b = ring[i + 1]
      const mx = (a[0] + b[0]) / 2 - tip[0], my = (a[1] + b[1]) / 2 - tip[1], l = Math.hypot(mx, my)
      face(copper, [[a[0], a[1], NAVE_EAVE], [b[0], b[1], NAVE_EAVE], tip], [mx / l, my / l, l / (RIDGE - NAVE_EAVE)])
    }
  }
  // Clerestory lancets in the nave, a bay every 6.5 m.
  nave.forEach((a, i) => {
    const b = nave[(i + 1) % nave.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 4 || Math.abs(a[1] - b[1]) < 0.5 && a[1] > 40) return
    const n = Math.max(1, Math.round(L / 6.5)), w = L / n
    for (let k = 0; k < n; k++) lancetOn(win, a, b, (k + 0.5) * w, 1.2, z(20), z(25.5), 0.06)
  })
  // The transept: walls to the nave's eaves, a gable along x, a rose in each end.
  const tr = rect(X(-W), -5.5, X(W), 5.5)
  wall(granite, tr, z(16), NAVE_EAVE)
  gable(copper, granite, X(-W), -5.5, X(W), 5.5, NAVE_EAVE, RIDGE, false, 0.4)
  mirror((s) => {
    const a: XY = s > 0 ? [X(W), -5.5] : [X(-W), 5.5], b: XY = s > 0 ? [X(W), 5.5] : [X(-W), -5.5]
    discOn(trim, a, b, 5.5, z(24), 4.3, 0.05, 16)
    discOn(win, a, b, 5.5, z(24), 3.6, 0.1, 16)
    lancetOn(trim, a, b, 5.5, 2.4, Math.max(F, ground(a) + 0.2), z(6.5), 0.05)
    lancetOn(door, a, b, 5.5, 1.8, Math.max(F, ground(a) + 0.2), z(6.0), 0.09)
  })

  // ── Flying buttresses round the choir and the apse (s4): a pier at the aisle wall crowned by a
  // pinnacle, and a flyer from it up to the clerestory. Only where s4 shows them; the nave's sides
  // have no photo at that angle. ──
  const flyer = (p0: XY, p1: XY) => {
    const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), u: XY = [(p1[0] - p0[0]) / L, (p1[1] - p0[1]) / L]
    obox(granite, p0, u, 0.9, 0.7, 0, z(21), true)
    spire(trim, p0, 1.0, z(21), z(25.5), 4, Math.atan2(u[1], u[0]) + Math.PI / 4)
    if (fine) finial(trim, p0, z(25.3), 0.9, 0.2, 6)
    extrude(granite, p0, u, [[0.6, z(18.6)], [L, z(25.4)], [L, z(27.0)], [0.6, z(21.0)]], -0.3, 0.3)
  }
  mirror((s) => {
    for (const y of [-11.6, -18.0, -24.4, -30.8]) flyer([X(s * (W + 0.6)), y], [X(s * NW), y])
    const pairs: [XY, XY][] = [[[W, -38.85], [NW, YN]], [[17.8, -50.1], [10.3, -43.7]], [[12.3, -53.65], [7.15, -45.7]], [[6.8, -57.2], [4.0, -47.7]]]
    for (const [o, n] of pairs) {
      const d = Math.hypot(o[0] - n[0], o[1] - n[1]), ox = o[0] + ((o[0] - n[0]) / d) * 0.6, oy = o[1] + ((o[1] - n[1]) / d) * 0.6
      flyer([X(s * ox), oy], [X(s * n[0]), n[1]])
    }
  })

  // ── The drum, dome and lantern over the crossing (s4, s6; OSM 70 m). ──
  const DC: XY = [X(0.5), 0], DR = 14.0
  const drum = circle(DC, DR, 16, Math.PI / 16)
  wall(granite, drum, z(28), z(43))
  cornice(trim, drum, z(42.4), 0.6, 0.35, null)
  if (fine) balustradeRing(trim, offset(drum, 0.35), z(43), z(44), { ...bal, pier: 2.75 })
  else parapet(trim, offset(drum, 0.35), z(43), z(44), 0.4)
  drum.forEach((a, i) => {
    const b = drum[(i + 1) % drum.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (fine) lancetOn(trim, a, b, L / 2, 1.5, z(34.2), z(39.5), 0.04)
    lancetOn(win, a, b, L / 2, 1.25, z(34.5), z(39.5), 0.06)
    if (fine) obox(trim, [(a[0] + b[0]) / 2 + ((b[1] - a[1]) / L) * 0.1, (a[1] + b[1]) / 2 - ((b[0] - a[0]) / L) * 0.1], [(b[0] - a[0]) / L, (b[1] - a[1]) / L], 0.08, 0.08, z(34.5), z(41.2)) // the mullion
    // the gablet over each window, rising through the parapet (s4)
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    extrude(granite, [a[0] + u[1] * 0.45, a[1] - u[0] * 0.45], u, [[L * 0.12, z(41.0)], [L * 0.88, z(41.0)], [L / 2, z(45.6)]], 0, 0.6)
    if (fine) finial(trim, [a[0] + u[0] * L / 2 + u[1] * 0.15, a[1] + u[1] * L / 2 - u[0] * 0.15], z(45.5), 1.0, 0.18, 6)
  })
  // Eight pinnacles round the drum's foot, at its buttresses.
  for (let k = 0; k < 8; k++) {
    const t = (k / 8) * Math.PI * 2 + Math.PI / 8, c: XY = [DC[0] + (DR + 0.6) * Math.cos(t), DC[1] + (DR + 0.6) * Math.sin(t)]
    wall(granite, circle(c, 0.9, 6), z(30), z(42))
    spire(trim, c, 0.95, z(42), z(46.5), 6, 0)
  }
  // The four turrets at the crossing's corners, with their spirelets (s4).
  for (const [tx, ty] of [[NW, 5.5], [-NW, 5.5], [NW, -5.5], [-NW, -5.5]] as XY[]) {
    const c: XY = [X(tx), ty]
    wall(granite, circle(c, 1.7, 8, Math.PI / 8), z(16), z(44))
    cornice(trim, circle(c, 1.7, 8, Math.PI / 8), z(43.5), 0.5, 0.3, null)
    spire(copper, c, 1.9, z(44), z(52))
  }
  const prof: XY[] = []
  for (let k = 0; k <= 7; k++) {
    const t = (k / 7) * (Math.PI / 2) * 0.92
    prof.push([(DR - 0.8) * Math.cos(t), z(44) + 19 * Math.sin(t)])
  }
  prof.push([2.3, z(62.9)])
  lathe(copper, DC[0], DC[1], prof, 16)
  // The dome's ribs (s4): raised copper ribs over every face of the drum.
  domeRibs(copper, DC, fine ? prof.slice(0, -1) : prof.filter((_, i) => i % 2 === 1 || i === 0), fine ? 32 : 16, fine ? 0.25 : 0.32, fine ? 0.2 : 0.25, Math.PI / 16)
  const lan = circle(DC, 2.6, 8, Math.PI / 8)
  wall(granite, lan, z(62.6), z(66.5))
  lan.forEach((a, i) => {
    const b = lan[(i + 1) % lan.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    lancetOn(win, a, b, L / 2, 0.45, z(63.4), z(65.2), 0.05, 2)
  })
  // its little ribbed onion cap and the cross (s4)
  const onion: XY[] = [[3.0, z(66.5)], [3.1, z(66.9)], [2.6, z(67.6)], [1.4, z(68.3)], [0.4, z(68.8)], [0, z(69.0)]]
  lathe(copper, DC[0], DC[1], onion, 8, Math.PI / 8)
  if (fine) domeRibs(copper, DC, onion.slice(1, -1), 8, 0.08, 0.08, Math.PI / 8)
  cross(trim, DC, z(68.8), 1.5, 0.28)

  // ── The front between the towers: portal, rose window, gallery, gable (s2). ──
  const fa: XY = [X(TX - TS), YCF], fb: XY = [X(-TX + TS), YCF], FW = 2 * (TX - TS) // the front faces +y, so it runs east to west
  wall(granite, rect(X(-TX + TS), YCF - 1.5, X(TX - TS), YCF), 0, z(31))
  cornice(trim, rect(X(-TX + TS), YCF - 1.5, X(TX - TS), YCF), z(15.6), 0.5, 0.3, null)
  block(trim, trim, X(-TX + TS), YCF - 1.0, X(TX - TS), YCF + 0.9, z(31), z(32.4), 0.2) // the gallery
  extrude(granite, [X(-TX + TS) + 0.3, YCF - 1.5], [1, 0], [[0, z(32.4)], [FW - 0.6, z(32.4)], [FW / 2 - 0.3, z(44.5)]], 0, 1.5) // the gable screens the nave roof (s2)
  lancetOn(trim, fa, fb, FW / 2, 4.1, F, z(9.0), 0.05, 5)
  lancetOn(win, fa, fb, FW / 2, 3.2, z(6.2), z(9.0), 0.1, 5) // the tympanum
  rectOn(door, fa, fb, FW / 2, 2.6, F, z(6.2), 0.1)
  discOn(trim, fa, fb, FW / 2, z(23), 4.7, 0.05, 16)
  discOn(win, fa, fb, FW / 2, z(23), 4.0, 0.1, 16)
  discOn(trim, fa, fb, FW / 2, z(23), 1.0, 0.14, 8)
  for (let k = 0; k < 4; k++) {
    // the rose's tracery: four bold bars through the centre
    const t = (k / 4) * Math.PI, L = 3.9, w = 0.17
    const P = (s: number, h: number): V3 => [fb[0] + s, YCF + 0.13, h]
    const cx = FW / 2, cz = z(23), dx = Math.cos(t), dz = Math.sin(t)
    face(trim, [P(cx - L * dx - w * dz, cz - L * dz + w * dx), P(cx + L * dx - w * dz, cz + L * dz + w * dx), P(cx + L * dx + w * dz, cz + L * dz - w * dx), P(cx - L * dx + w * dz, cz - L * dz - w * dx)], [0, 1, 0])
  }
  // Paired lancets on either side of the portal and under the gallery (s2).
  for (const c of [1.7, FW - 1.7]) lancetOn(win, fa, fb, c, 0.7, z(19), z(27.5), 0.06, 3)

  // ── The two towers (s2): shaft, belfry, gables, pinnacles, spire, cross. ──
  mirror((s) => {
    const cx = X(s * TX), cy = YT + TS, c: XY = [cx, cy]
    const x0 = cx - TS, x1 = cx + TS, y0 = YT, y1 = YFR
    wall(granite, rect(x0, y0, x1, y1), 0, z(31))
    cornice(trim, rect(x0, y0, x1, y1), z(15.6), 0.5, 0.3, null)
    cornice(trim, rect(x0, y0, x1, y1), z(30.6), 0.7, 0.4, null)
    // Corner buttresses, stepping in at the string course.
    for (const [bx, by] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as XY[]) {
      block(granite, trim, bx - 0.9, by - 0.9, bx + 0.9, by + 0.9, 0, z(16.2), 0.3)
      block(granite, trim, bx - 0.6, by - 0.6, bx + 0.6, by + 0.6, z(16.2), z(31.4), 0.3)
      // the pinnacle on each buttress, round the belfry's gallery (s2)
      spire(trim, [bx, by], 0.75, z(31.4), z(37.0), 4, Math.PI / 4)
      if (fine) finial(trim, [bx, by], z(36.9), 0.8, 0.16, 6)
    }
    parapet(trim, rect(x0 - 0.2, y0 - 0.2, x1 + 0.2, y1 + 0.2), z(31.3), z(32.5), 0.4)
    capPoly(granite, rect(x0, y0, x1, y1), z(31.3), true) // the gallery's floor round the belfry
    // The belfry: a square stage set in, paired lancets and an oculus on every face.
    const bs = TS - 0.9, b0 = cx - bs, b1 = cx + bs, c0 = cy - bs, c1 = cy + bs
    const belfry = rect(b0, c0, b1, c1)
    wall(granite, belfry, z(32.5), z(56))
    cornice(trim, belfry, z(55.4), 0.6, 0.35, null)
    capPoly(granite, belfry, z(56), true)
    belfry.forEach((a, i) => {
      const b = belfry[(i + 1) % 4], L = 2 * bs
      for (const o of [-1.45, 1.45]) {
        lancetOn(trim, a, b, L / 2 + o, 1.25, z(37), z(48.5), 0.04, 3)
        lancetOn(win, a, b, L / 2 + o, 0.95, z(37.3), z(48.5), 0.08, 3)
      }
      discOn(win, a, b, L / 2, z(52.5), 1.1, 0.07, 8)
      // the gable over each face, standing just proud of it
      const L2 = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L2, (b[1] - a[1]) / L2]
      extrude(granite, [a[0] + u[1] * 0.5, a[1] - u[0] * 0.5], u, [[0, z(56)], [L, z(56)], [L / 2, z(62.5)]], 0, 1.4)
    })
    // Lancets in the shaft (s2): one at the portal's level, a tall pair above.
    const faces: [XY, XY][] = [[[x0, y1], [x0, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]]]
    for (const [a, b] of faces) {
      const g = Math.max(F, ground([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]))
      if (g < z(4)) lancetOn(win, a, b, TS, 1.1, Math.max(z(5), g + 1), z(11), 0.06, 3)
      for (const o of [-1.4, 1.4]) lancetOn(win, a, b, TS + o, 0.8, z(18.5), z(26.5), 0.06, 3)
    }
    // The corner pinnacles of the belfry and the spire with its cross.
    for (const [px, py] of [[b0, c0], [b1, c0], [b1, c1], [b0, c1]] as XY[]) {
      wall(granite, circle([px, py], 1.1, 6), z(32.5), z(58))
      spire(trim, [px, py], 1.2, z(58), z(64.5), 6, 0)
    }
    wall(granite, circle(c, 3.9, 8, Math.PI / 8), z(56), z(60))
    spire(copper, c, 3.9, z(60), z(89))
    cross(trim, c, z(88.6), 3.4, 0.4)
  })

  // ── The steps across the front (s2). ──
  for (let k = 0; k < 3; k++) block(granite, granite, X(-TX - TS), YFR + 3 - k, X(TX + TS), YFR + 0.05, 0, z(-1.2 + (k + 1) * 0.4), 0.05)

  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.85)
  return [
    { part: granite, material: { ...finish('se-granite', 0xd9cbbf), floodlight: flood } },
    { part: copper, material: finish('se-copper', 0x9fbfae) },
    { part: win, material: PALETTE.window },
    { part: trim, material: { ...PALETTE.trim, floodlight: flood } },
    { part: door, material: finish('se-door', 0x6e5a4a) },
  ]
}

if (import.meta.main) await saveLods(ID, NAME, build(false), build(true), { anchor: ANCHOR, bearing: BEARING }, 6500)
