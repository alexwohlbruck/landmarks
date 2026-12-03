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
 *  - Dome measured on s4 (from the south-east), s6, r1, r2 and r3: a drum
 *    with an arcaded gallery, each face under a gablet rising through the
 *    balustrade; four octagonal turrets with copper spirelets at the
 *    crossing's corners (r1, r2: bigger than the old model's, about 4.6 m
 *    across); a pointed dome, nearly upright at its foot, with eight main
 *    ribs and a pointed arch drawn on each lobe (r2, r3: a lobe faces the
 *    Praça square on); an octagonal lantern with gablets and pinnacles under
 *    a small ribbed cap (r4); OSM's 70 m to the lantern's cross.
 *    Read as: the drum from the nave roof to 46 m, the dome from 47 m to
 *    63 m, the lantern to 68 m and the cross to 70 m. The aisles' and
 *    ambulatory's balustrade at 17 m (s4).
 *  - The sides (r1 from the south-east, a02 along the north side by drone):
 *    flying buttresses on every bay of the nave as well as the choir (a02
 *    shows five between the towers and the transept; the old model had them
 *    on the choir only), a broad two-light window per bay in the aisle wall,
 *    a lancet per bay in the clerestory, and a balustrade along the
 *    clerestory's top. The transept's ends show a tall window over the door
 *    and an oculus in the gable, with pinnacled turrets at the corners (a02;
 *    the old model had a rose there).
 *  - The front and towers (s2, r5, r6): one tall tracery window per face in
 *    the towers' second stage between blind arches (the old model had a
 *    pair of small lancets), statues in niches either side of the ground
 *    windows, a gallery with its balustrade across the front under the rose
 *    and two small lancets under it, tabernacles with pinnacles round the
 *    belfries' gallery, and gablets set in the belfry lights.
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
 *    - r1 Felipebatista21, "Catedral da Sé - vista lateral.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Catedral_da_S%C3%A9_-_vista_lateral.jpg
 *    - r2, r3, r5, r6, a02 ProtoplasmaKid, "Vista aérea de la Catedral metropolitana de
 *      São Paulo" 12, 10, 01, 06 and 02, CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_la_Catedral_metropolitana_de_S%C3%A3o_Paulo_12.jpg
 *      https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_la_Catedral_metropolitana_de_S%C3%A3o_Paulo_10.jpg
 *      https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_la_Catedral_metropolitana_de_S%C3%A3o_Paulo_01.jpg
 *      https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_la_Catedral_metropolitana_de_S%C3%A3o_Paulo_06.jpg
 *      https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_la_Catedral_metropolitana_de_S%C3%A3o_Paulo_02.jpg
 *    - r4 Wilfredor, "Lantern of the dome of São Paulo Cathedral.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Lantern_of_the_dome_of_S%C3%A3o_Paulo_Cathedral.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Simplified or invented: the plan is made symmetric about the axis (OSM's
 * is within 0.7 m of it); the aisles' lean-to roofs are a flat deck behind
 * their parapet; the openwork parapets are solid in the low model and a
 * rail on posts in the detail one; each flying buttress is a pier with a
 * pinnacle and one flyer (a02 shows two arms on some); the apse's chapels
 * are one polygonal ambulatory as OSM draws it, its corners marked by the
 * buttress piers; the spires carry no crockets (s2 shows plain copper
 * faces); the portal's sculpture and the crockets on the gables are left
 * out; the statues are posed masses, not likenesses. Doubts: the dome's and
 * the drum's heights (no photo square on to them), the back (s4, r1 only),
 * and the absolute heights on the coarse, rising ground.
 *
 * Writes two levels of detail (the detail bar): models/sao-paulo-catedral-da-se.glb
 * (low: bold forms, one grouped window per bay, solid parapets) and
 * models/sao-paulo-catedral-da-se.detail.glb (the parapets as rails on
 * posts, two-light tracery with mullions and a round light in every bay, a
 * pair of arches per face in the drum's gallery, minor ribs on the dome,
 * gablets and lancets on the turrets, tabernacles and the lantern,
 * archivolts and jamb shafts at the portal, the rose's spokes, blind
 * tracery on the gable and the towers, statues in niches, finials and the
 * spires' copper rolls).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, capPoly, ccw, circle, cornice, offset, wall } from './atl-flatiron-building'
import { discOn, face, rectOn } from './phl-independence-hall'
import { lathe } from './chi-aon-center'
import { type Parts, balustrade, balustradeRing, block, domeRibs, extrude, figure, finial, gable, globe, gridGround, lowest, obox, parapet, rect, saveLods } from './sao-paulo-theatro-municipal'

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

/** A point on wall a→b: `s` along it, `out` in front of it (to the right of a→b). */
function onWall(a: XY, b: XY, s: number, out = 0): XY {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return [a[0] + u[0] * s + u[1] * out, a[1] + u[1] * s - u[0] * out]
}
const dirOf = (a: XY, b: XY): XY => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L] }

/** An upright bar standing proud of wall a→b at `s` (a mullion), z0..z1. */
function mullion(p: Part, a: XY, b: XY, s: number, z0: number, z1: number, out = 0.12, w = 0.1) {
  obox(p, onWall(a, b, s, out), dirOf(a, b), w, w, z0, z1)
}

/** A triangular gablet standing proud of wall a→b, centred at `s`: base z0, apex z1, `d` deep. */
function gabletOn(p: Part, a: XY, b: XY, s: number, hw: number, z0: number, z1: number, out: number, d: number) {
  const u = dirOf(a, b)
  extrude(p, onWall(a, b, s - hw, out), u, [[0, z0], [2 * hw, z0], [hw, z1]], 0, d)
}

/**
 * A two-light tracery window on wall a→b (detail): the surround, the glass,
 * a mullion up to the head and a round light in the head.
 */
function traceryOn(trim: Part, win: Part, a: XY, b: XY, s: number, hw: number, z0: number, zs: number, lights = 2) {
  lancetOn(trim, a, b, s, hw + 0.3, z0 - 0.2, zs, 0.04, 4)
  lancetOn(win, a, b, s, hw, z0, zs, 0.07, 4)
  for (let k = 1; k < lights; k++) mullion(trim, a, b, s - hw + (2 * hw * k) / lights, z0, zs + hw * 0.35)
  discOn(trim, a, b, s, zs + hw * 0.75, hw * 0.55, 0.1, 8)
  discOn(win, a, b, s, zs + hw * 0.75, hw * 0.36, 0.12, 8)
}

function build(fine: boolean): Parts {
  const granite = new Part(), copper = new Part(), win = new Part(), trim = new Part(), door = new Part()
  const bal = { pier: 1.2, step: 0, t: 0.35 } // the openwork parapets as a rail on posts (the bar: no balusters)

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
  // A parapet along a→b: solid in the low model, a rail on posts and balusters in the detail one.
  const rail = (a: XY, b: XY, z0: number, z1: number, t = 0.4) => {
    if (fine) return balustrade(trim, a, b, z0, z1, { ...bal, t })
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    obox(trim, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dirOf(a, b), L / 2, t / 2, z0, z1)
  }

  // The flying buttresses' stations along the nave (a02, the drone along the north side, shows
  // five between the towers and the transept; s4 and r1 show four more on the choir), and the
  // window bays between them, in y.
  const FLY_N = [37.5, 31.1, 24.7, 18.3, 11.9], FLY_S = [-11.6, -18.0, -24.4, -30.8]
  const BAYS = [34.3, 27.9, 21.5, 15.1, 8.7, -8.55, -14.8, -21.2, -27.6, -34.8]

  // ── The outer aisles and the ambulatory, under a balustrade (s4, r1). ──
  wall(granite, outer, 0, z(16.2))
  cornice(trim, outer, z(16.2), 0.6, 0.35, null)
  if (fine) balustradeRing(trim, outer, z(16.8), z(17.8), bal)
  else parapet(trim, outer, z(16.8), z(17.8), 0.3)
  capPoly(copper, offset(outer, -0.3), z(17.2), true)
  // The aisle windows: one broad two-light window per bay, between the buttresses (r1).
  const aisleWindow = (a: XY, b: XY, s: number) => {
    const p = onWall(a, b, s), z0 = Math.max(z(3.5), ground(p) + 1)
    if (z0 >= z(8)) return
    if (fine) traceryOn(trim, win, a, b, s, 1.7, z0, z(10.5))
    else lancetOn(win, a, b, s, 1.7, z0, z(10.5), 0.06, 3)
  }
  outer.forEach((a, i) => {
    const b = outer[(i + 1) % outer.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 4) return
    if (Math.abs(a[0] - b[0]) < 0.01) {
      // a long side: windows in the bays between the flyers' piers
      for (const y of BAYS) aisleWindow(a, b, ((y - a[1]) / (b[1] - a[1])) * L)
      return
    }
    const n = Math.max(1, Math.round(L / 6.5)), w = L / n
    for (let k = 0; k < n; k++) aisleWindow(a, b, (k + 0.5) * w)
  })

  // ── The nave's tall central vessel, its apse, and the transept (OSM 40 m). ──
  const NAVE_EAVE = z(30), RIDGE = z(40)
  const apseHalf: XY[] = [[NW, YN], [10.3, -43.7], [4.0, -47.7]]
  const nave: XY[] = ccw([[X(NW), YCF - 0.5], ...apseHalf.map(([x, y]) => [X(x), y] as XY), ...[...apseHalf].reverse().map(([x, y]) => [X(-x), y] as XY), [X(-NW), YCF - 0.5]])
  wall(granite, nave, z(16), NAVE_EAVE)
  cornice(trim, nave, NAVE_EAVE - 0.6, 0.6, 0.35, null)
  gable(copper, null, X(-NW) + 0.2, YN, X(NW) - 0.2, YCF - 0.5, NAVE_EAVE, RIDGE, true)
  // The apse roof: a half cone from the ridge's end down to the apse's eaves.
  {
    const tip: V3 = [X(0), YN, RIDGE]
    const ring: XY[] = [[X(NW) - 0.2, YN], [X(10.1), -43.5], [X(3.9), -47.5], [X(-3.9), -47.5], [X(-10.1), -43.5], [X(-NW) + 0.2, YN]]
    for (let i = 0; i < ring.length - 1; i++) {
      const a = ring[i], b = ring[i + 1]
      const mx = (a[0] + b[0]) / 2 - tip[0], my = (a[1] + b[1]) / 2 - tip[1], l = Math.hypot(mx, my)
      face(copper, [[a[0], a[1], NAVE_EAVE], [b[0], b[1], NAVE_EAVE], tip], [mx / l, my / l, l / (RIDGE - NAVE_EAVE)])
    }
  }
  // The clerestory windows, in the same bays, and the balustrade along its top (a02, r1).
  const clere = (a: XY, b: XY, s: number) => {
    if (fine) traceryOn(trim, win, a, b, s, 1.5, z(19.5), z(25.2))
    else lancetOn(win, a, b, s, 1.5, z(19.5), z(25.2), 0.06, 3)
  }
  nave.forEach((a, i) => {
    const b = nave[(i + 1) % nave.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 4 || Math.abs(a[1] - b[1]) < 0.5 && a[1] > 40) return
    if (Math.abs(a[0] - b[0]) < 0.01) {
      for (const y of BAYS) clere(a, b, ((y - a[1]) / (b[1] - a[1])) * L)
      return
    }
    const n = Math.max(1, Math.round(L / 6.5)), w = L / n
    for (let k = 0; k < n; k++) clere(a, b, (k + 0.5) * w)
  })
  mirror((s) => {
    rail([X(s * NW), YCF - 1.5], [X(s * NW), 5.6], NAVE_EAVE, NAVE_EAVE + 1.1)
    rail([X(s * NW), -5.6], [X(s * NW), YN], NAVE_EAVE, NAVE_EAVE + 1.1)
    for (let i = 0; i < apseHalf.length - 1; i++) rail([X(s * apseHalf[i][0]), apseHalf[i][1]], [X(s * apseHalf[i + 1][0]), apseHalf[i + 1][1]], NAVE_EAVE, NAVE_EAVE + 1.1)
  })
  rail([X(4.0), -47.7], [X(-4.0), -47.7], NAVE_EAVE, NAVE_EAVE + 1.1)
  // The transept: walls to the nave's eaves, a gable along x; in each end a tall window over the
  // door and an oculus in the gable (a02), and turrets with pinnacles at its corners.
  const tr = rect(X(-W), -5.5, X(W), 5.5)
  wall(granite, tr, z(16), NAVE_EAVE)
  gable(copper, granite, X(-W), -5.5, X(W), 5.5, NAVE_EAVE, RIDGE, false, 0.4)
  mirror((s) => {
    const a: XY = s > 0 ? [X(W), -5.5] : [X(-W), 5.5], b: XY = s > 0 ? [X(W), 5.5] : [X(-W), -5.5]
    lancetOn(trim, a, b, 5.5, 3.3, z(17.9), z(25), 0.05)
    lancetOn(win, a, b, 5.5, 2.8, z(18.2), z(25), 0.09)
    discOn(trim, a, b, 5.5, z(34), 1.7, 0.05, 12)
    discOn(win, a, b, 5.5, z(34), 1.25, 0.09, 12)
    if (fine) {
      for (const o of [-1.4, 0, 1.4]) mullion(trim, a, b, 5.5 + o, z(18.2), z(25.6))
      discOn(trim, a, b, 5.5, z(27.0), 1.4, 0.12, 12)
      discOn(win, a, b, 5.5, z(27.0), 0.9, 0.14, 12)
      cross(trim, [X(s * W) + s * 0.3, 0], RIDGE - 0.2, 1.8, 0.25)
    }
    lancetOn(trim, a, b, 5.5, 2.4, Math.max(F, ground(a) + 0.2), z(6.5), 0.05)
    lancetOn(door, a, b, 5.5, 1.8, Math.max(F, ground(a) + 0.2), z(6.0), 0.09)
    for (const ty of [-5.5, 5.5]) {
      const c: XY = [X(s * W), ty]
      const tn = fine ? 8 : 6, tring = circle(c, 1.3, tn, Math.PI / tn)
      wall(granite, tring, 0, z(33))
      if (fine) cornice(trim, tring, z(32.6), 0.4, 0.25, null)
      spire(trim, c, 1.4, z(33), z(39.5), tn, Math.PI / tn)
      if (fine) finial(trim, c, z(39.3), 1.0, 0.18, 6)
    }
  })

  // ── Flying buttresses along the nave and round the choir and the apse (a02, s4, r1): a pier
  // at the aisle wall crowned by a pinnacle, and a flyer from it up to the clerestory. ──
  const flyer = (p0: XY, p1: XY) => {
    const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), u: XY = [(p1[0] - p0[0]) / L, (p1[1] - p0[1]) / L]
    obox(granite, p0, u, 0.9, 0.7, 0, z(21), true)
    spire(trim, p0, 1.0, z(21), z(25.5), 4, Math.atan2(u[1], u[0]) + Math.PI / 4)
    if (fine) {
      finial(trim, p0, z(25.3), 0.9, 0.2, 6)
      // the pier's gablets under the pinnacle, on its outer face and sides
      for (const k of [0, 1, 2, 3]) {
        const t = Math.atan2(u[1], u[0]) + (k * Math.PI) / 2, d: XY = [Math.cos(t), Math.sin(t)]
        const hw = k % 2 ? 0.9 : 0.7, ofs = k % 2 ? 0.7 : 0.9
        const c: XY = [p0[0] - d[0] * ofs, p0[1] - d[1] * ofs], side: XY = [-d[1], -d[0] * -1]
        extrude(trim, [c[0] - side[0] * hw, c[1] - side[1] * hw], side, [[0, z(19.6)], [2 * hw, z(19.6)], [hw, z(21.6)]], -0.15, 0.15)
      }
    }
    extrude(granite, p0, u, [[0.6, z(18.6)], [L, z(25.4)], [L, z(27.0)], [0.6, z(21.0)]], -0.3, 0.3)
  }
  mirror((s) => {
    for (const y of [...FLY_N, ...FLY_S]) flyer([X(s * (W + 0.6)), y], [X(s * NW), y])
    const pairs: [XY, XY][] = [[[W, -38.85], [NW, YN]], [[17.8, -50.1], [10.3, -43.7]], [[12.3, -53.65], [7.15, -45.7]], [[6.8, -57.2], [4.0, -47.7]]]
    for (const [o, n] of pairs) {
      const d = Math.hypot(o[0] - n[0], o[1] - n[1]), ox = o[0] + ((o[0] - n[0]) / d) * 0.6, oy = o[1] + ((o[1] - n[1]) / d) * 0.6
      flyer([X(s * ox), oy], [X(s * n[0]), n[1]])
    }
  })

  // ── The drum, dome and lantern over the crossing (s4, s6, r2, r3; OSM 70 m). ──
  const DC: XY = [X(0.5), 0], DR = 14.0
  const drum = circle(DC, DR, 16, Math.PI / 16)
  wall(granite, drum, z(28), z(43))
  cornice(trim, drum, z(42.4), 0.6, 0.35, null)
  if (fine) cornice(trim, drum, z(33.6), 0.4, 0.25, null) // the sill of the gallery
  if (fine) balustradeRing(trim, offset(drum, 0.35), z(43), z(44), { ...bal, pier: 1.4 })
  else parapet(trim, offset(drum, 0.35), z(43), z(44), 0.4)
  drum.forEach((a, i) => {
    const b = drum[(i + 1) % drum.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    // the gallery: one grouped opening per face in the low model, a pair of arches in the detail (r2)
    if (fine) for (const o of [-0.8, 0.8]) {
      lancetOn(trim, a, b, L / 2 + o, 0.72, z(34.2), z(39.3), 0.04, 3)
      lancetOn(win, a, b, L / 2 + o, 0.55, z(34.4), z(39.3), 0.07, 3)
    }
    else lancetOn(win, a, b, L / 2, 1.35, z(34.5), z(39.3), 0.06, 2)
    // the gablet over each face, rising through the parapet (s4, r2)
    const u = dirOf(a, b)
    extrude(granite, [a[0] + u[1] * 0.45, a[1] - u[0] * 0.45], u, [[L * 0.12, z(41.0)], [L * 0.88, z(41.0)], [L / 2, z(45.6)]], 0, 0.6)
    if (fine) finial(trim, onWall(a, b, L / 2, 0.15), z(45.5), 1.0, 0.18, 6)
  })
  // Four pinnacles round the drum's foot either side of the nave's and the apse's roofs; on the
  // diagonals stand the turrets.
  for (const k of [1, 2, 5, 6]) {
    const t = Math.PI / 8 + (k * Math.PI) / 4, c: XY = [DC[0] + (DR + 0.6) * Math.cos(t), DC[1] + (DR + 0.6) * Math.sin(t)]
    wall(granite, circle(c, 0.9, 6), z(30), z(42))
    spire(trim, c, 0.95, z(42), z(46.5), 6, 0)
  }
  // The four turrets at the crossing's corners (s4, r1, r2): octagonal, a belfry stage of
  // lancets under gablets, and a tall copper spirelet.
  for (const [tx, ty] of [[NW, 5.5], [-NW, 5.5], [NW, -5.5], [-NW, -5.5]] as XY[]) {
    const c: XY = [X(tx), ty], ring = circle(c, 2.3, 8, Math.PI / 8)
    wall(granite, ring, z(16), z(46))
    if (fine) cornice(trim, ring, z(37.6), 0.3, 0.2, null)
    cornice(trim, ring, z(45.5), 0.5, 0.3, null)
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % 8], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (fine) {
        lancetOn(trim, a, b, L / 2, 0.6, z(38.8), z(42.6), 0.04, 3)
        lancetOn(win, a, b, L / 2, 0.45, z(39), z(42.6), 0.07, 3)
        gabletOn(granite, a, b, L / 2, L / 2 - 0.05, z(45.6), z(48.2), 0.05, 0.4)
      } else if (i % 2 === 0) lancetOn(win, a, b, L / 2, 0.5, z(39), z(42.6), 0.06, 2)
    })
    spire(copper, c, 2.5, z(46), z(57.5))
    if (fine) finial(trim, c, z(57.3), 1.4, 0.22, 6)
  }
  // The dome (r2, r3, s4): pointed rather than round, two arcs whose centres stand out from the
  // axis, so it rises nearly upright from the gallery and closes to a blunt point under the lantern.
  const R0 = DR - 0.8, OFF = 0.5 * R0, RR = R0 + OFF, RL = 2.3
  const PH1 = Math.acos((RL + OFF) / RR), KZ = 18.6 / (RR * Math.sin(PH1))
  const domeAt = (ph: number): XY => [RR * Math.cos(ph) - OFF, z(44) + KZ * RR * Math.sin(ph)]
  const prof: XY[] = []
  const NP = fine ? 9 : 6
  for (let k = 0; k <= NP; k++) prof.push(domeAt((k / NP) * PH1))
  lathe(copper, DC[0], DC[1], prof, 16, Math.PI / 8)
  capPoly(copper, circle(DC, RL, 8, Math.PI / 8), prof[NP][1], true)
  // Eight main ribs, the seams between the lobes (r2: a lobe faces the Praça square on).
  domeRibs(copper, DC, fine ? prof : prof.filter((_, i) => i % 2 === 0), 8, fine ? 0.32 : 0.42, fine ? 0.28 : 0.32, Math.PI / 8)
  if (fine) domeRibs(copper, DC, prof.slice(0, 8), 8, 0.12, 0.12, Math.PI / 8 + Math.PI / 8)
  // On each lobe a pointed arch drawn by a raised roll, its feet on the ribs (r2, r3, r1).
  {
    const HF = 0.78, A2 = 1.5, f = (u: number) => Math.sqrt(A2 * A2 - (A2 - u) ** 2) / Math.sqrt(A2 * A2 - (A2 - 1) ** 2)
    const n = fine ? 14 : 6, w = fine ? 0.16 : 0.24, o = fine ? 0.18 : 0.24
    for (let k = 0; k < 8; k++) {
      const ta = Math.PI / 8 + (k * Math.PI) / 4
      const pts: { p: V3; nrm: V3 }[] = []
      for (let j = 0; j <= n; j++) {
        const sv = j / n, th = ta + sv * (Math.PI / 4), uu = 1 - Math.abs(1 - 2 * sv)
        const ph = Math.asin(Math.min(1, HF * f(uu) * Math.sin(PH1)))
        const [r, h] = domeAt(ph)
        const nr = KZ * Math.cos(ph), nz = Math.sin(ph), nl = Math.hypot(nr, nz)
        const nrm: V3 = [(nr / nl) * Math.cos(th), (nr / nl) * Math.sin(th), nz / nl]
        pts.push({ p: [DC[0] + r * Math.cos(th) + nrm[0] * o, DC[1] + r * Math.sin(th) + nrm[1] * o, h + nrm[2] * o], nrm })
      }
      for (let j = 0; j < n; j++) {
        const A = pts[j], B = pts[j + 1], d: V3 = [B.p[0] - A.p[0], B.p[1] - A.p[1], B.p[2] - A.p[2]]
        const sd = (q: { p: V3; nrm: V3 }, sg: number): V3 => {
          const m = q.nrm, cx = d[1] * m[2] - d[2] * m[1], cy = d[2] * m[0] - d[0] * m[2], cz = d[0] * m[1] - d[1] * m[0], l = Math.hypot(cx, cy, cz) || 1
          return [q.p[0] + (sg * w * cx) / l, q.p[1] + (sg * w * cy) / l, q.p[2] + (sg * w * cz) / l]
        }
        face(copper, [sd(A, -1), sd(A, 1), sd(B, 1), sd(B, -1)], A.nrm)
      }
    }
  }
  // The lantern (r4): octagonal, a lancet in each face, gablets and pinnacles round its top.
  const lan = circle(DC, 2.6, 8, Math.PI / 8)
  wall(granite, lan, prof[NP][1] - 0.3, z(66.5))
  lan.forEach((a, i) => {
    const b = lan[(i + 1) % lan.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (fine || i % 2 === 0) lancetOn(win, a, b, L / 2, 0.45, z(63.4), z(65.2), 0.05, 2)
    if (fine) {
      gabletOn(copper, a, b, L / 2, L / 2 - 0.1, z(65.9), z(67.6), 0.05, 0.3)
      spire(copper, onWall(lan[i], lan[(i + 1) % 8], 0, 0.2), 0.22, z(64.5), z(68.4), 4)
    }
  })
  // its little ribbed onion cap and the cross (s4, r4)
  const onion: XY[] = [[3.0, z(66.5)], [3.1, z(66.9)], [2.6, z(67.6)], [1.4, z(68.3)], [0.4, z(68.8)], [0, z(69.0)]]
  lathe(copper, DC[0], DC[1], onion, 8, Math.PI / 8)
  if (fine) domeRibs(copper, DC, onion.slice(1, -1), 8, 0.08, 0.08, Math.PI / 8)
  cross(trim, DC, z(68.8), 1.5, 0.28)

  // ── The front between the towers: portal, gallery, rose window, gable (s2, r5, r6). ──
  const fa: XY = [X(TX - TS), YCF], fb: XY = [X(-TX + TS), YCF], FW = 2 * (TX - TS) // the front faces +y, so it runs east to west
  wall(granite, rect(X(-TX + TS), YCF - 1.5, X(TX - TS), YCF), 0, z(31))
  cornice(trim, rect(X(-TX + TS), YCF - 1.5, X(TX - TS), YCF), z(15.6), 0.5, 0.3, null)
  block(trim, trim, X(-TX + TS), YCF - 1.0, X(TX - TS), YCF + 0.5, z(31), z(32.0), 0.2) // the gable's sill
  extrude(granite, [X(-TX + TS) + 0.3, YCF - 1.5], [1, 0], [[0, z(32.0)], [FW - 0.6, z(32.0)], [FW / 2 - 0.3, z(44.5)]], 0, 1.5) // the gable screens the nave roof (s2)
  // The portal: a deep pointed arch with its archivolts, a tympanum over the doors (r5).
  lancetOn(trim, fa, fb, FW / 2, 4.1, F, z(9.0), 0.05, 5)
  lancetOn(win, fa, fb, FW / 2, 3.2, z(6.2), z(9.0), 0.1, 5) // the tympanum
  rectOn(door, fa, fb, FW / 2, 2.6, F, z(6.2), 0.1)
  if (fine) {
    lancetOn(granite, fa, fb, FW / 2, 4.7, F, z(9.0), 0.02, 5) // the outer archivolt, in shadow
    lancetOn(trim, fa, fb, FW / 2, 3.65, z(6.2), z(9.0), 0.07, 5)
    mullion(trim, fa, fb, FW / 2, F, z(6.4), 0.16, 0.25) // the trumeau
    for (const o of [-3.6, -3.0, 3.0, 3.6]) mullion(trim, fa, fb, FW / 2 + o, F, z(9.0), 0.12, 0.16) // jamb shafts
  }
  // The gallery across the front under the rose: a ledge and its balustrade (s2, r5, r6).
  block(trim, trim, fb[0], YCF, fa[0], YCF + 1.0, z(15.9), z(16.4), 0.1)
  rail([fb[0], YCF + 0.8], [fa[0], YCF + 0.8], z(16.4), z(17.4), 0.3)
  // two little lancets under the rose's flanks (r6)
  for (const o of [-3.0, 3.0]) lancetOn(win, fa, fb, FW / 2 + o, 0.45, z(17.5), z(18.3), 0.06, 3)
  discOn(trim, fa, fb, FW / 2, z(23), 4.7, 0.05, 16)
  discOn(win, fa, fb, FW / 2, z(23), 4.0, 0.1, 16)
  discOn(trim, fa, fb, FW / 2, z(23), 1.0, 0.14, 8)
  if (fine) {
    for (let k = 0; k < 8; k++) {
      // the rose's tracery: eight spokes from the hub
      const t = (k / 8) * Math.PI * 2, L0 = 1.0, L1 = 3.9, w = 0.13
      const P = (s: number, h: number): V3 => [fb[0] + s, YCF + 0.13, h]
      const cx = FW / 2, cz = z(23), dx = Math.cos(t), dz = Math.sin(t)
      face(trim, [P(cx + L0 * dx - w * dz, cz + L0 * dz + w * dx), P(cx + L1 * dx - w * dz, cz + L1 * dz + w * dx), P(cx + L1 * dx + w * dz, cz + L1 * dz - w * dx), P(cx + L0 * dx + w * dz, cz + L0 * dz - w * dx)], [0, 1, 0])
    }
    // blind tracery on the gable (r6) and its finial
    for (const [o, h] of [[-2.7, 37.5], [0, 39.5], [2.7, 37.5]] as XY[]) lancetOn(trim, fa, fb, FW / 2 + o, 0.65, z(33.5), z(h - 1.1), 0.05, 3)
    finial(trim, [X(0), YCF - 0.75], z(44.2), 2.4, 0.3, 6)
  }

  // ── The two towers (s2, r5, r6): shaft, gallery with its tabernacles, belfry, gables, spire. ──
  mirror((s) => {
    const cx = X(s * TX), cy = YT + TS, c: XY = [cx, cy]
    const x0 = cx - TS, x1 = cx + TS, y0 = YT, y1 = YFR
    wall(granite, rect(x0, y0, x1, y1), 0, z(31))
    cornice(trim, rect(x0, y0, x1, y1), z(15.6), 0.5, 0.3, null)
    cornice(trim, rect(x0, y0, x1, y1), z(30.6), 0.7, 0.4, null)
    // Corner buttresses, stepping in at the string course.
    for (const [bx, by] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as XY[]) {
      block(granite, trim, bx - 0.9, by - 0.9, bx + 0.9, by + 0.9, 0, z(16.2), fine ? 0.3 : 0)
      block(granite, trim, bx - 0.6, by - 0.6, bx + 0.6, by + 0.6, z(16.2), z(31.4), fine ? 0.3 : 0)
      // the tabernacle on each buttress, round the belfry's gallery (s2, r6): a shaft and a pinnacle
      const tn = fine ? 8 : 6, tb = circle([bx, by], 1.0, tn, Math.PI / tn)
      wall(granite, tb, z(31.4), z(38))
      spire(trim, [bx, by], 1.1, z(38), z(43.5), tn, Math.PI / tn)
      if (fine) {
        tb.forEach((a, i) => {
          if (i % 2) return
          const b = tb[(i + 1) % 8], L = Math.hypot(b[0] - a[0], b[1] - a[1])
          lancetOn(win, a, b, L / 2, 0.25, z(33), z(36.2), 0.05, 2)
          gabletOn(trim, a, b, L / 2, L / 2, z(37.6), z(39.8), 0.05, 0.3)
        })
        finial(trim, [bx, by], z(43.3), 1.0, 0.18, 6)
      }
    }
    if (fine) balustradeRing(trim, rect(x0 - 0.2, y0 - 0.2, x1 + 0.2, y1 + 0.2), z(31.3), z(32.5), { ...bal, t: 0.4 })
    else parapet(trim, rect(x0 - 0.2, y0 - 0.2, x1 + 0.2, y1 + 0.2), z(31.3), z(32.5), 0.4)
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
        lancetOn(trim, a, b, L / 2 + o, 1.25, z(37), z(48.5), 0.04, fine ? 3 : 2)
        lancetOn(win, a, b, L / 2 + o, 0.95, z(37.3), z(48.5), 0.08, fine ? 3 : 2)
        if (fine) {
          // the gablet set in each light, and its mullion (r6)
          gabletOn(trim, a, b, L / 2 + o, 0.8, z(40.8), z(43.0), 0.1, 0.12)
          mullion(trim, a, b, L / 2 + o, z(43.0), z(48.5 + 0.95 * 0.6), 0.1, 0.08)
        }
      }
      if (fine) discOn(trim, a, b, L / 2, z(52.5), 1.35, 0.06, 12)
      discOn(win, a, b, L / 2, z(52.5), fine ? 1.1 : 1.25, 0.09, fine ? 12 : 8)
      // the gable over each face, standing just proud of it
      const u = dirOf(a, b)
      extrude(granite, [a[0] + u[1] * 0.5, a[1] - u[0] * 0.5], u, [[0, z(56)], [L, z(56)], [L / 2, z(63.5)]], 0, 1.4)
      if (fine) finial(trim, onWall(a, b, L / 2, 0.35), z(63.3), 1.5, 0.22, 6)
    })
    // The shaft's two stages on the front and the outer side (s2, r5): a lancet over the ground,
    // and above the string course one tall tracery window between blind arches.
    const faces: [XY, XY][] = [[[x1, y1], [x0, y1]], s > 0 ? [[x1, y0], [x1, y1]] : [[x0, y1], [x0, y0]]]
    for (const [a, b] of faces) {
      const g = Math.max(F, ground(onWall(a, b, TS)))
      if (g < z(4)) {
        if (fine) traceryOn(trim, win, a, b, TS, 1.25, Math.max(z(4.5), g + 1), z(10.5))
        else lancetOn(win, a, b, TS, 1.25, Math.max(z(4.5), g + 1), z(10.5), 0.06, 3)
      }
      if (fine) traceryOn(trim, win, a, b, TS, 1.8, z(18), z(25.5), 3)
      else {
        lancetOn(trim, a, b, TS, 2.1, z(17.7), z(25.5), 0.04, 4)
        lancetOn(win, a, b, TS, 1.8, z(18), z(25.5), 0.07, 4)
      }
      if (fine) for (const o of [-3.4, 3.4]) {
        lancetOn(trim, a, b, TS + o, 0.7, z(18), z(25.5), 0.06, 3)
        gabletOn(trim, a, b, TS + o, 0.85, z(26.4), z(28.6), 0.06, 0.2)
      }
    }
    // The statues in their niches either side of the ground-floor window (s2, r5), as posed masses.
    if (fine) for (const o of [-3.3, 3.3]) {
      const p = onWall(faces[0][0], faces[0][1], TS + o, 0.55)
      block(trim, trim, p[0] - 0.5, p[1] - 0.5, p[0] + 0.5, p[1] + 0.3, z(5.8), z(6.4), 0.08) // the corbel
      figure(trim, p[0], p[1], z(6.4), 0.38, 2.5)
      spire(trim, p, 0.65, z(9.2), z(11.4), 4, Math.PI / 4) // the canopy
    }
    // The corner pinnacles of the belfry and the spire with its cross.
    for (const [px, py] of [[b0, c0], [b1, c0], [b1, c1], [b0, c1]] as XY[]) {
      wall(granite, circle([px, py], 1.1, 6), z(32.5), z(58.5))
      spire(trim, [px, py], 1.2, z(58.5), z(65.5), 6, 0)
      if (fine) finial(trim, [px, py], z(65.3), 1.2, 0.2, 6)
    }
    wall(granite, circle(c, 3.9, 8, Math.PI / 8), z(56), z(60))
    spire(copper, c, 3.9, z(60), z(89))
    if (fine) {
      // the copper rolls on the spire's arrises (r2)
      const base = circle(c, 3.95, 8, Math.PI / 8)
      for (const q of base) {
        const d: XY = [(q[0] - cx) / 3.95, (q[1] - cy) / 3.95], sd: XY = [-d[1] * 0.16, d[0] * 0.16]
        face(copper, [[q[0] - sd[0], q[1] - sd[1], z(60)], [q[0] + sd[0], q[1] + sd[1], z(60)], [cx + d[0] * 0.05, cy + d[1] * 0.05, z(88.6)]], [d[0], d[1], 3.95 / 29])
      }
      globe(trim, c, z(88.9), 0.5, 6, 3) // the knop under the cross
    }
    cross(trim, c, z(88.6), 3.4, 0.4)
  })

  // ── The steps across the front (s2, r5). ──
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
