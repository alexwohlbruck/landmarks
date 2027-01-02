/**
 * Siegessäule, Schwerin: the victory column on the Alter Garten, between
 * the Altes Palais and the Schloss. Designed by Hermann Willebrand,
 * figure modelled by Gustav Willgohs, cast in Lauchhammer; foundation
 * stone 2 December 1873, dedicated 2 December 1874, for the Mecklenburg
 * dead of the war of 1870-71. Proportions after the Phocas column in Rome.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-siegessaeule.ts
 * Writes models/schwerin-siegessaeule.glb (Low) and
 * models/schwerin-siegessaeule.detail.glb (High).
 *
 * Frame: x, y along the pedestal's faces (they face true 47/137/227/317
 * deg), z up, metres; bearing 317, so model north is the front, true
 * north-west, the way Megalopolis faces (towards the Alter Garten and the
 * theatre). Origin = centre of the pedestal, OSM way/209982520, 11.4161303 E,
 * 53.6256499 N; the platform (way/128491886) is centred on it.
 *
 * What makes it the Siegessäule, and how each is drawn
 * 1. The tall plain shaft of red Swedish granite (three drums; the joints
 *    don't show) on an Attic base and a square plinth: a lathe with a
 *    gentle entasis (Low: 10 sides, High: 20).
 * 2. The gilded Corinthian capital: a flared bell with an abacus (Low);
 *    High adds two rows of eight acanthus leaves, the corner volutes and
 *    the abacus's cut corners.
 * 3. Megalopolis, gilded, 2.6 m: skirts, belted waist, armoured chest,
 *    cloak, head with the Wendish crown, the right arm raising the sword
 *    and laurel wreath, the left holding the pointed shield with the
 *    bull's head (High: crown points, wreath ring, shield outline and
 *    boss, the bronze base's mouldings).
 * 4. The pedestal: three steps, plinth, die and cornice in the darker
 *    granite; the four gilded plaques with the 796 names (6 cm proud), in
 *    High with frames, the die's base and cap mouldings, the cyma under
 *    the cornice and a small gilded cross on each cornice face.
 * 5. The stepped terrace: six steps on each side up to the forecourt,
 *    chamfered corner podiums (where cast-iron candelabra once stood)
 *    with their cheeks running out diagonally, a landing on the
 *    south-west side, and four steps on all sides up to the walk round the
 *    pedestal. Light granite.
 *
 * Sources
 * - de.wikipedia "Siegessäule (Schwerin)": total height about 23 m from
 *   the ground to the sword tip, figure about 2.60 m, red Swedish granite
 *   shaft in three parts, Corinthian capital, square plinth with four
 *   bronze inscription plaques on three steps, six steps to the forecourt
 *   and four to the walk round the column, corner podiums.
 * - OSM way/128491886 (the platform, building=yes, height 1.5), parts
 *   way/209982520 (pedestal, 2.85 m square, height 4.5) and way/209982521
 *   (column, height 23).
 * - © GeoBasis-DE/M-V: DOM1/DGM1 (1 m) and the orthophoto (DOP, 5 cm):
 *   the platform's outline, the step bands and corner cheeks, the
 *   forecourt at about 1.1 m and the walk at about 1.9 m over the lowest
 *   ground, the pedestal top at about 7 m. UTM grid north is 2.88 deg west
 *   of true north; read in the turned frame.
 * - Photos (Wikimedia Commons): Schwerin Siegessaeule Schloss 11.jpg and
 *   12.jpg (Jan-Herm Janßen, CC BY-SA 4.0; the north-west front, the
 *   steps and podiums, colours), Schwerin Siegessäule 1870-71
 *   Megalopolis.jpg (Ruchhöft-Plau, CC BY-SA 3.0; the figure, 2008, before
 *   the gilding), Schwerin, die Siegessäule.jpg (Dguendel, CC BY 4.0),
 *   Schwerin am 25.2.2018 68.jpg (Christian Alexander Tietgen, CC BY 4.0),
 *   Schwerin Siegessaeule 1870-71.jpg (Radler59, CC BY-SA 4.0), Schwerin
 *   Castle garden 09 05 51 111000.jpeg (JakobHosp, CC BY-SA 4.0),
 *   Siegessaeule Schwerin.jpg (Niteshift, CC BY 3.0), 2012.02.26.152025
 *   Schloß Schwerin.jpg (Hermann Luyken, CC0), Schloss-schwerin-park-
 *   saeule.jpg (Myriam Thyes, CC BY-SA 4.0).
 *
 * Measured, published, estimated
 * - Published: 23 m to the sword tip (here 23.35 over the lowest map
 *   ground, about 23.0 over the walk's foot), figure 2.6 m.
 * - Measured (DOM/DGM/DOP, OSM): platform 16 m square, terrace heights,
 *   pedestal plan, pedestal top.
 * - Estimated from the photos, scaled to the 23 m: the split between
 *   pedestal (to 7.3 m), base, shaft (7.8-17.0 m, 1.2 m across at the foot)
 *   and capital (17.1-18.95 m); the step count and treads of the pedestal;
 *   every detail of the figure.
 * - Estimated: the south-west landing (OSM and the DGM show it; trees hide
 *   it in the orthophoto and no photo shows it), the south corner podium
 *   (assumed like the other three), the crosses on the cornice's other
 *   three faces (one seen).
 * - Colours from sunlit photos pulled to the palette's lightness: the
 *   shaft red granite, the pedestal a darker brown granite (the article
 *   calls the base blue-grey Saxon granite, but every recent photo shows
 *   it red-brown; the photos win), the gilding as restored in 2021.
 * - Elevation 0. The DGM counts the terrace as ground (a smoothed hump of
 *   up to 1.9 m), and the website draws the terrain unfilled. So the steps'
 *   heights follow the drawn hump (HGRID below, from tools/terrain.ts grid):
 *   the lower flights rise 0.275 m a step to a forecourt at 1.65 m, the
 *   upper steps 0.115 m to the walk at 2.11 m (0.21 m above the DGM's walk;
 *   everything above is raised with it), and on the south-west side, where
 *   the DGM stays at walk height out to the landing, the walk runs out level
 *   and the flight climbs straight to it. Step heights are thus fitted to the
 *   map, not measured riser by riser.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { makeKit, writeModel, face, rect, poly, type XY, type Face } from './schwerin-staatstheater'

// ===== Dimensions (model z, metres over the lowest map ground under the platform)
const STEP_L = { n: 6, rise: 0.275, tread: 0.3, out: 8.0, inner: 6.2 } // the six steps up to the forecourt
const FORE = STEP_L.n * STEP_L.rise // 1.65, forecourt and corner podiums
const STEP_U = { n: 4, rise: 0.115, tread: 0.35, out: 5.0 } // the four steps up to the walk round the column

// The map's terrain (Mapterhorn, unfilled, metres over the lowest point, model frame, 1 m grid,
// rows from y = 13 (north) to -13, columns x = -13..13). The DGM counts the terrace as ground,
// so the map draws a smoothed hump under it; each step's top is kept at least level with that hump
// (less 0.1 m), so the steps never sink into the drawn ground. Read with tools/terrain.ts grid.
const HGRID = `0.0 0.0 0.0 0.0 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.2 0.2 0.2 0.3
0.0 0.0 0.0 0.0 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.2 0.3 0.3
0.0 0.0 0.0 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.2 0.2 0.2 0.2 0.2 0.3
0.0 0.0 0.1 0.1 0.1 0.1 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.1 0.2 0.2 0.2 0.2 0.2 0.1 0.2 0.2 0.2
0.0 0.1 0.1 0.1 0.2 0.3 0.4 0.4 0.4 0.4 0.3 0.3 0.3 0.3 0.3 0.3 0.3 0.3 0.2 0.2 0.2 0.2 0.2 0.1 0.1 0.2 0.3
0.1 0.1 0.1 0.2 0.3 0.5 0.6 0.7 0.6 0.6 0.6 0.6 0.6 0.6 0.6 0.6 0.6 0.5 0.4 0.3 0.2 0.2 0.2 0.1 0.1 0.2 0.2
0.1 0.1 0.1 0.3 0.5 0.8 0.9 0.9 0.9 0.9 0.9 0.9 0.9 0.9 0.9 0.9 0.9 0.8 0.7 0.4 0.2 0.2 0.1 0.1 0.1 0.2 0.2
0.1 0.1 0.2 0.3 0.6 0.9 1.1 1.1 1.2 1.2 1.2 1.2 1.2 1.2 1.2 1.1 1.1 1.0 0.8 0.6 0.3 0.1 0.1 0.1 0.1 0.1 0.2
0.1 0.2 0.3 0.4 0.8 1.1 1.2 1.3 1.4 1.5 1.5 1.5 1.5 1.5 1.4 1.3 1.2 1.1 1.0 0.7 0.3 0.2 0.1 0.1 0.1 0.1 0.2
0.1 0.3 0.4 0.7 0.9 1.1 1.3 1.5 1.6 1.7 1.7 1.7 1.7 1.7 1.6 1.5 1.4 1.2 1.0 0.7 0.4 0.1 0.1 0.1 0.1 0.1 0.2
0.2 0.4 0.7 0.9 1.0 1.2 1.4 1.6 1.7 1.8 1.8 1.8 1.8 1.8 1.8 1.6 1.5 1.2 1.0 0.7 0.3 0.2 0.1 0.1 0.1 0.1 0.1
0.3 0.6 0.9 1.0 1.1 1.2 1.5 1.7 1.8 1.9 1.9 1.9 1.9 1.9 1.8 1.7 1.5 1.3 1.0 0.7 0.4 0.1 0.1 0.1 0.1 0.1 0.1
0.4 0.8 1.0 1.1 1.1 1.2 1.5 1.7 1.8 1.9 1.9 1.9 1.9 1.9 1.9 1.8 1.5 1.3 1.0 0.7 0.3 0.2 0.1 0.1 0.1 0.1 0.1
0.4 0.8 1.0 1.1 1.1 1.3 1.5 1.7 1.8 1.9 1.9 1.9 1.9 1.9 1.9 1.8 1.5 1.2 1.0 0.7 0.4 0.2 0.1 0.1 0.1 0.1 0.1
0.4 0.7 1.0 1.1 1.1 1.3 1.5 1.7 1.8 1.9 1.9 1.9 1.9 1.9 1.8 1.7 1.6 1.3 1.0 0.7 0.3 0.2 0.1 0.1 0.1 0.1 0.1
0.3 0.5 0.8 1.0 1.1 1.3 1.5 1.7 1.8 1.9 1.9 1.9 1.9 1.9 1.8 1.7 1.5 1.3 1.0 0.7 0.4 0.2 0.1 0.1 0.1 0.1 0.1
0.2 0.4 0.6 0.8 1.1 1.2 1.4 1.6 1.8 1.8 1.8 1.8 1.8 1.8 1.8 1.7 1.5 1.2 1.0 0.6 0.3 0.2 0.1 0.1 0.1 0.1 0.1
0.1 0.2 0.4 0.6 0.9 1.2 1.4 1.5 1.6 1.7 1.7 1.7 1.7 1.7 1.7 1.6 1.4 1.2 1.0 0.6 0.3 0.2 0.1 0.1 0.1 0.1 0.1
0.1 0.1 0.2 0.5 0.8 1.1 1.2 1.4 1.4 1.5 1.5 1.5 1.5 1.5 1.5 1.4 1.3 1.1 1.0 0.6 0.3 0.2 0.1 0.1 0.1 0.1 0.1
0.1 0.1 0.2 0.4 0.7 1.0 1.1 1.2 1.2 1.2 1.3 1.3 1.3 1.3 1.3 1.2 1.1 1.1 0.9 0.6 0.3 0.2 0.1 0.1 0.1 0.1 0.1
0.1 0.1 0.1 0.3 0.6 0.8 0.9 1.0 1.0 1.0 1.0 1.0 1.0 1.0 1.0 1.0 1.0 0.9 0.7 0.5 0.3 0.2 0.1 0.1 0.1 0.1 0.2
0.1 0.1 0.1 0.2 0.4 0.6 0.6 0.7 0.7 0.7 0.7 0.7 0.7 0.7 0.7 0.7 0.7 0.7 0.5 0.3 0.2 0.2 0.1 0.1 0.1 0.1 0.1
0.1 0.1 0.1 0.1 0.2 0.3 0.4 0.4 0.4 0.4 0.4 0.4 0.4 0.4 0.4 0.4 0.4 0.4 0.3 0.2 0.2 0.2 0.1 0.1 0.1 0.1 0.1
0.1 0.1 0.1 0.1 0.1 0.1 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.2 0.1 0.1 0.1 0.1 0.1 0.1
0.0 0.0 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.2 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1
0.0 0.0 0.0 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1
0.0 0.0 0.0 0.0 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1 0.1`.split('\n').map((l) => l.trim().split(/\s+/).map(Number))
function H(x: number, y: number) {
  const c = Math.min(25.999, Math.max(0, x + 13)), r = Math.min(25.999, Math.max(0, 13 - y))
  const c0 = Math.floor(c), r0 = Math.floor(r), fc = c - c0, fr = r - r0
  // + 0.3: the grid's zero lies 0.3 m above the model's y = 0 (read off tools/terrain.ts check)
  return 0.3 + HGRID[r0][c0] * (1 - fc) * (1 - fr) + HGRID[r0][c0 + 1] * fc * (1 - fr) + HGRID[r0 + 1][c0] * (1 - fc) * fr + HGRID[r0 + 1][c0 + 1] * fc * fr
}
/** the highest map ground over a band of a face (s0..s1 along, d0..d1 out) */
function hMax(F: Face, s0: number, s1: number, d0: number, d1: number) {
  let m = 0
  for (let s = s0; s <= s1 + 1e-6; s += 0.5) for (const d of [d0, (d0 + d1) / 2, d1]) { const p = F.P(s, 0, d); m = Math.max(m, H(p[0], p[1])) }
  return m
}
const TERR = FORE + STEP_U.n * STEP_U.rise // 2.11, the walk round the column
const LIFT = TERR - 1.9 // what the terrace was raised over the DGM's walk level (see the header)
const NOTCH = 5.5 // the lower flights run between the corner podiums, |s| < NOTCH
const CH = 1.5 // the podiums' chamfered outer corners
const PED = { s: [2.3, 2.03, 1.76], rise: 0.34, plinth: 1.5, die: 1.3 }
const Z = {
  plinth0: TERR + 3 * 0.34,
  die0: 3.58 + LIFT, die1: 6.55 + LIFT, cor1: 7.05 + LIFT, attic: 7.3 + LIFT,
  base1: 7.82 + LIFT, shaft1: 17.0 + LIFT, cap0: 17.1 + LIFT, cap1: 18.75 + LIFT, abacus: 18.95 + LIFT,
  statue0: 19.25 + LIFT, tip: 23.14 + LIFT,
}
const R = { shaft0: 0.6, shaft1: 0.51 }

// rotate a plan point by k quarter turns (the monument is the same on its four sides)
const rot = (p: XY, k: number): XY => {
  const c = [1, 0, -1, 0][k & 3], s = [0, 1, 0, -1][k & 3]
  return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]
}

export function buildSiegessaeule(detail: boolean) {
  const K = makeKit(detail)
  const stone = new Part(), red = new Part(), ped = new Part(), gold = new Part()
  const N = detail ? 20 : 10 // shaft sides

  /** a square ring cap between half-sides a (outer) and b (inner) at height z */
  function ringCap(part: Part, a: number, b: number, z: number, up = true, skip = -1) {
    for (let k = 0; k < 4; k++) {
      if (k === skip) continue
      const p = [rot([a, -a], k), rot([a, a], k), rot([b, b], k), rot([b, -b], k)]
      poly(part, p.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
    }
  }
  /** a square block of half-side h from z0 to z1, its top drawn as a ring down to `inner` (0 = full) */
  function block(part: Part, h: number, z0: number, z1: number, inner = 0, skip = -1) {
    K.walls(part, rect(-h, h, -h, h), z0, z1)
    if (inner > 0) ringCap(part, h, inner, z1, true, skip)
    else K.cap(part, rect(-h, h, -h, h), [], z1)
  }

  // ----- the platform ----------------------------------------------------------
  // forecourt core between the flights and the corner podiums (three rects, no overlap)
  // the forecourt's visible ring between the upper steps and the lower flights (pinwheel pieces, no overlaps)
  for (let k = 0; k < 4; k++) for (const [j, r] of ([[[-STEP_U.out, STEP_U.out], [NOTCH, STEP_L.inner]], [[NOTCH, STEP_U.out], [STEP_L.inner, NOTCH]]] as XY[][]).entries()) if (!(k === 1 && j === 0))
    K.cap(stone, [rot([r[0][0], r[0][1]], k), rot([r[1][0], r[0][1]], k), rot([r[1][0], r[1][1]], k), rot([r[0][0], r[1][1]], k)], [], FORE)
  for (let k = 0; k < 4; k++) {
    // the six steps on this side, between the podiums
    const F = face(rot([NOTCH, STEP_L.out], k), rot([-NOTCH, STEP_L.out], k))
    // (on the south-west side, k = 1, they climb straight to the walk's level: see SW below)
    const lvl = k === 1 ? TERR : FORE
    let prev = 0
    for (let i = 0; i < STEP_L.n; i++) {
      const top = Math.min(lvl, Math.max(((i + 1) * lvl) / STEP_L.n, hMax(F, 0, F.L, -(i + 1) * STEP_L.tread, -i * STEP_L.tread) - 0.1, prev + 0.04))
      prev = top
      K.fbox(stone, F, 0, F.L, 0, top, -(STEP_L.out - STEP_L.inner), -i * STEP_L.tread, k === 1 ? 'kbt' : 'klrbt')
      K.fbox(stone, F, 0, F.L, top, top, -(i + 1) * STEP_L.tread, -i * STEP_L.tread, 'fklrb') // its tread
    }
    // the corner podium: a chamfered block at forecourt height, and its cheek running out diagonally
    const pod: XY[] = [[NOTCH, NOTCH], [STEP_L.out, NOTCH], [STEP_L.out, STEP_L.out - CH], [STEP_L.out - CH, STEP_L.out], [NOTCH, STEP_L.out]].map((p) => rot(p as XY, k))
    K.prism(stone, pod, 0, FORE)
    const m = STEP_L.out - CH / 2, d = Math.SQRT1_2, w = 1.0
    const along = (t: number, o: number): XY => rot([m + d * t + d * o, m + d * t - d * o], k)
    const L0 = 2.2, L1 = 4.6, zEnd = Math.max(0.3, ...[-w, 0, w].map((o) => H(...along(L1, o)) + 0.05), ...[-w, 0, w].map((o) => H(...along((L0 + L1) / 2, o)) * 2 - FORE))
    // flat part, then the slope down to the path (the cheek's sides, top and end)
    const tops: Array<[number, number]> = [[0, FORE], [L0, FORE], [L1, zEnd]]
    for (let j = 0; j < 2; j++) {
      const [t0, z0] = tops[j], [t1, z1] = tops[j + 1]
      poly(stone, [[...along(t0, -w), z0], [...along(t1, -w), z1], [...along(t1, w), z1], [...along(t0, w), z0]] as V3[], [0, 0, 1])
      for (const o of [-w, w])
        poly(stone, [[...along(t0, o), 0], [...along(t1, o), 0], [...along(t1, o), z1], [...along(t0, o), z0]] as V3[], [...rot([d * Math.sign(o), -d * Math.sign(o)], k), 0] as V3)
    }
    poly(stone, [[...along(L1, -w), 0], [...along(L1, w), 0], [...along(L1, w), zEnd], [...along(L1, -w), zEnd]] as V3[], [...rot([d, d], k), 0] as V3)
  }
  // On the south-west side (model -x) the forecourt runs out into a landing, 3.5 m deep and
  // 5.8 m wide (OSM way/128491886 and the DGM, which shows ground at 1.0-1.1 m there; the trees
  // hide it from the orthophoto), with its own steps down at the far end.
  {
    const ly0 = -3.3, ly1 = 2.5, lx = -11.5
    K.prism(stone, rect(lx + 1.2, -STEP_L.out, ly0, ly1), 0, TERR)
    const F = face([lx + 1.2, ly1], [lx + 1.2, ly0])
    const tops: number[] = []
    for (let i = 0; i < STEP_L.n; i++) {
      tops.push(Math.min(TERR, Math.max(((i + 1) * TERR) / STEP_L.n, hMax(F, 0, F.L, 1.2 - (i + 1) * 0.2, 1.2 - i * 0.2) - 0.1, (tops[i - 1] ?? 0) + 0.04)))
      K.fbox(stone, F, 0, F.L, 0, tops[i], 0, 1.2 - i * 0.2, 'klrbt')
      K.fbox(stone, F, 0, F.L, tops[i], tops[i], 1.0 - i * 0.2, 1.2 - i * 0.2, 'fklrb')
    }
    // the steps' ends
    for (const [y, sgn] of [[ly0, -1], [ly1, 1]] as [number, number][]) {
      const pts: XY[] = [[lx, 0], [lx + 1.2, 0], [lx + 1.2, TERR]]
      for (let i = STEP_L.n - 1; i >= 0; i--) pts.push([lx + 1.2 - (STEP_L.n - 1 - i) * 0.2 - 0.2, tops[i]], [lx + 1.2 - (STEP_L.n - 1 - i) * 0.2 - 0.2, i > 0 ? tops[i - 1] : 0])
      pts.pop()
      pts.push([lx, tops[0]])
      const Fe = sgn < 0 ? face([lx, y], [lx + 1.2, y]) : face([lx + 1.2, y], [lx, y])
      K.fpoly(stone, Fe, sgn < 0 ? pts.map(([x, z]): XY => [x - lx, z]) : pts.map(([x, z]): XY => [lx + 1.2 - x, z]), 0)
    }
  }
  // the four steps up to the walk round the column, on all sides
  for (let i = 0; i < STEP_U.n; i++) {
    const h = STEP_U.out - i * STEP_U.tread
    block(stone, h, FORE - 0.3, FORE + (i + 1) * STEP_U.rise, i < STEP_U.n - 1 ? h - STEP_U.tread : PED.s[0], i < STEP_U.n - 1 ? 2 : -1)
  }
  // On the south-west side there are no upper steps (none show in the orthophoto, and the DGM is
  // as high there as at the walk): the walk runs out level to the lower flight and the landing.
  K.prism(stone, rect(-STEP_L.inner, -(STEP_U.out - 3 * STEP_U.tread), -NOTCH, NOTCH), FORE - 0.3, TERR)

  // ----- the pedestal --------------------------------------------------------------
  PED.s.forEach((h, i) => block(ped, h, TERR - 0.2, TERR + (i + 1) * PED.rise, i < PED.s.length - 1 ? PED.s[i + 1] : PED.plinth))
  block(ped, PED.plinth, Z.plinth0 - 0.2, Z.die0, PED.die)
  block(ped, PED.die, Z.die0 - 0.1, Z.die1)
  const faces: Face[] = [0, 1, 2, 3].map((k) => face(rot([PED.die, -PED.die], k), rot([PED.die, PED.die], k)))
  for (const F of faces) {
    // the bronze plaques with the 796 names, gilded since the restoration
    K.fbox(gold, F, 0.26, F.L - 0.26, 3.85 + LIFT, 6.2 + LIFT, 0, 0.06, 'k')
    if (detail) {
      // their frames, and the die's base and cap mouldings
      K.fbox(ped, F, 0.14, 0.26, 3.73 + LIFT, 6.32 + LIFT, 0, 0.1, 'k')
      K.fbox(ped, F, F.L - 0.26, F.L - 0.14, 3.73 + LIFT, 6.32 + LIFT, 0, 0.1, 'k')
      K.fbox(ped, F, 0.26, F.L - 0.26, 3.73 + LIFT, 3.85 + LIFT, 0, 0.1, 'k')
      K.fbox(ped, F, 0.26, F.L - 0.26, 6.2 + LIFT, 6.32 + LIFT, 0, 0.1, 'k')
    }
  }
  if (detail) {
    K.band(ped, rect(-PED.die, PED.die, -PED.die, PED.die), 0, 0.1, Z.die0, Z.die0 + 0.16)
    K.band(ped, rect(-PED.die, PED.die, -PED.die, PED.die), 0, 0.06, Z.die1 - 0.14, Z.die1)
  }
  // the cornice: a cyma, the corona, the attic block under the column
  if (detail) {
    K.lathe(ped, 0, 0, [[PED.die * Math.SQRT2, Z.die1], [1.42 * Math.SQRT2, Z.die1 + 0.15], [1.52 * Math.SQRT2, Z.die1 + 0.2]], 4, { ph: Math.PI / 4 })
    block(ped, 1.52, Z.die1 + 0.2, Z.cor1, 1.2)
  } else {
    block(ped, 1.52, Z.die1, Z.cor1, 1.2)
    ringCap(ped, 1.52, PED.die, Z.die1, false)
  }
  block(ped, 1.2, Z.cor1 - 0.05, Z.attic, 0.78)
  // a small gilded cross on each face of the cornice
  for (let k = 0; k < 4; k++) {
    const F = face(rot([1.52, -1.52], k), rot([1.52, 1.52], k)), c = F.L / 2, zc = (Z.die1 + 0.2 + Z.cor1) / 2
    if (detail) {
      K.fbox(gold, F, c - 0.05, c + 0.05, zc - 0.2, zc + 0.2, 0, 0.06, 'k')
      K.fbox(gold, F, c - 0.2, c - 0.05, zc - 0.05, zc + 0.05, 0, 0.06, 'k')
      K.fbox(gold, F, c + 0.05, c + 0.2, zc - 0.05, zc + 0.05, 0, 0.06, 'k')
    }
  }

  // ----- the column ---------------------------------------------------------------------
  block(ped, 0.78, Z.attic - 0.05, Z.attic + 0.18, 0) // the base's square plinth
  if (detail) {
    // Attic base: torus, scotia, torus
    K.lathe(red, 0, 0, [[0.74, Z.attic + 0.18], [0.77, Z.attic + 0.25], [0.74, Z.attic + 0.32], [0.65, Z.attic + 0.34], [0.62, Z.attic + 0.42], [0.67, Z.attic + 0.44], [0.69, Z.attic + 0.48], [0.66, Z.attic + 0.52], [R.shaft0, Z.base1]], N)
    // the shaft with a gentle entasis, and its astragal
    const prof: [number, number][] = []
    for (let i = 0; i <= 6; i++) {
      const t = i / 6, z = Z.base1 + (Z.shaft1 - Z.base1) * t
      prof.push([R.shaft0 - (R.shaft0 - R.shaft1) * (t < 0.33 ? 0 : (t - 0.33) / 0.67) ** 1.3, z])
    }
    K.lathe(red, 0, 0, prof, N)
    K.lathe(red, 0, 0, [[R.shaft1, Z.shaft1], [0.56, Z.shaft1 + 0.04], [0.56, Z.cap0 - 0.03], [0.5, Z.cap0]], N)
  } else {
    K.lathe(red, 0, 0, [[0.74, Z.attic + 0.18], [0.66, Z.base1], [R.shaft0, Z.base1 + 0.05], [R.shaft1, Z.shaft1], [0.56, Z.shaft1 + 0.02], [0.5, Z.cap0]], N)
  }

  // ----- the gilded Corinthian capital -------------------------------------------------
  const bell = (z: number) => 0.5 + 0.3 * ((z - Z.cap0) / (Z.cap1 - Z.cap0)) ** 1.5
  K.lathe(gold, 0, 0, [[0.5, Z.cap0], [bell(Z.cap1 - 0.2), Z.cap1 - 0.2], [detail ? 0.86 : 0.92, Z.cap1 - 0.08], [0.72, Z.cap1]], N)
  if (detail) {
    // two rows of eight acanthus leaves, each a wedge standing out from the bell
    const leaf = (ang: number, z0: number, z1: number, w: number, out: number) => {
      const r0 = bell(z0) - 0.01, rt = bell(z1) - 0.01
      const P = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
      const B1 = P(r0, ang - w, z0), B2 = P(r0, ang + w, z0), T = P(rt + out, ang, z1 + 0.04), Tb = P(rt, ang, z1 - 0.06)
      const Mo = P(bell((z0 + z1) / 2) + out * 0.7, ang, (z0 + z1) / 2)
      const n = (a: number): V3 => [Math.cos(a), Math.sin(a), 0]
      poly(gold, [B1, B2, Mo], n(ang))
      poly(gold, [B2, T, Mo], n(ang + 0.6))
      poly(gold, [Mo, T, B1], n(ang - 0.6))
      poly(gold, [B2, Tb, T], n(ang + 1.2))
      poly(gold, [B1, T, Tb], n(ang - 1.2))
    }
    for (let i = 0; i < 8; i++) {
      leaf((Math.PI * 2 * i) / 8, Z.cap0 + 0.02, Z.cap0 + 0.7, 0.36, 0.2)
      leaf((Math.PI * 2 * (i + 0.5)) / 8, Z.cap0 + 0.4, Z.cap0 + 1.2, 0.36, 0.25)
    }
    // the corner volutes under the abacus
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + (k * Math.PI) / 2
      K.lump(gold, 0.9 * Math.cos(a), 0.9 * Math.sin(a), Z.cap1 - 0.15, 0.19, 0.19, 0.15, 6)
    }
    // the abacus with its corners cut
    const A = 1.04, c = 0.17
    const ab: XY[] = [[A - c, -A], [A, -A + c], [A, A - c], [A - c, A], [-A + c, A], [-A, A - c], [-A, -A + c], [-A + c, -A]]
    K.prism(gold, ab, Z.cap1, Z.abacus, { bottom: true })
  } else {
    K.prism(gold, rect(-1.02, 1.02, -1.02, 1.02), Z.cap1, Z.abacus, { bottom: true })
  }

  // ----- Megalopolis -----------------------------------------------------------------------
  // Facing model north (true north-west, towards the Alter Garten and the theatre); her right
  // arm (+x) raises the sword with the laurel wreath, her left holds the pointed shield with the
  // bull's head. 2.6 m tall (de.wikipedia), proportions from the close photo (Ruchhoeft-Plau).
  const s0 = Z.statue0
  // the bronze base on the abacus: a moulded square block
  if (detail) {
    K.prism(gold, rect(-0.62, 0.62, -0.62, 0.62), Z.abacus, Z.abacus + 0.08)
    K.prism(gold, rect(-0.52, 0.52, -0.52, 0.52), Z.abacus + 0.08, s0 - 0.08)
    K.prism(gold, rect(-0.58, 0.58, -0.58, 0.58), s0 - 0.08, s0, { bottom: true })
  } else K.prism(gold, rect(-0.58, 0.58, -0.58, 0.58), Z.abacus, s0)
  const n = detail ? 12 : 6
  // skirts (two lengths), the belted waist, the armoured chest, the cloak behind
  K.lathe(gold, 0, 0.0, [[0.46, s0], [0.43, s0 + 0.35], [0.4, s0 + 0.62], [0.36, s0 + 1.05], [0.3, s0 + 1.38], [0.28, s0 + 1.5], [0.31, s0 + 1.72], [0.33, s0 + 1.88], [0.3, s0 + 2.02], [0.12, s0 + 2.12]], n)
  if (detail) K.lathe(gold, 0, 0, [[0.38, s0 + 0.62], [0.41, s0 + 0.66], [0.33, s0 + 1.12]], n) // the hem of the over-skirt
  K.lump(gold, 0, -0.16, s0 + 1.1, 0.4, 0.2, 1.0, detail ? 8 : 5)
  K.limb(gold, [-0.28, 0, s0 + 2.0], [0.28, 0, s0 + 2.0], 0.11, 0.11, detail ? 6 : 4) // the shoulders
  // neck, head and the Wendish crown
  K.limb(gold, [0, 0.0, s0 + 2.05], [0, 0.01, s0 + 2.22], 0.08, 0.07, detail ? 6 : 4)
  K.lump(gold, 0, 0.02, s0 + 2.34, 0.13, 0.14, 0.15, detail ? 8 : 5)
  K.lathe(gold, 0, 0.02, [[0.12, s0 + 2.43], [0.14, s0 + 2.52]], detail ? 8 : 5)
  if (detail) for (let i = 0; i < 6; i++) {
    const a = (Math.PI * 2 * i) / 6
    K.limb(gold, [0.13 * Math.cos(a), 0.02 + 0.13 * Math.sin(a), s0 + 2.51], [0.14 * Math.cos(a), 0.02 + 0.14 * Math.sin(a), s0 + 2.6], 0.03, 0.008, 4)
  }
  // right arm raised, the sword up to its tip, the wreath round the wrist
  const shR: V3 = [0.3, 0, s0 + 2.0], elR: V3 = [0.46, 0.03, s0 + 2.32], hand: V3 = [0.34, 0.05, s0 + 2.74]
  K.limb(gold, shR, elR, 0.1, 0.08)
  K.limb(gold, elR, hand, 0.08, 0.065)
  const tip: V3 = [0.3, 0.06, Z.tip]
  K.limb(gold, [hand[0], hand[1], hand[2] - 0.04], tip, detail ? 0.04 : 0.06, 0.012, detail ? 4 : 3)
  K.limb(gold, [hand[0] - 0.13, hand[1], hand[2] + 0.1], [hand[0] + 0.13, hand[1], hand[2] + 0.1], 0.03, 0.03, 4) // cross-guard
  if (detail) {
    const wc: V3 = [hand[0], hand[1] + 0.02, hand[2] + 0.14], wr = 0.16, m = 10
    for (let i = 0; i < m; i++) {
      const a0 = (Math.PI * 2 * i) / m, a1 = (Math.PI * 2 * (i + 1)) / m
      K.limb(gold, [wc[0] + wr * Math.cos(a0), wc[1], wc[2] + wr * Math.sin(a0)], [wc[0] + wr * Math.cos(a1), wc[1], wc[2] + wr * Math.sin(a1)], 0.045, 0.045, 4)
    }
  }
  // left arm down and forward, holding the pointed shield at her side
  const shL: V3 = [-0.3, 0, s0 + 2.0], elL: V3 = [-0.42, 0.08, s0 + 1.68], handL: V3 = [-0.36, 0.24, s0 + 1.55]
  K.limb(gold, shL, elL, 0.1, 0.08)
  K.limb(gold, elL, handL, 0.08, 0.065)
  const SF = face([-0.14, 0.36], [-0.72, 0.36]) // the shield's front, facing +y
  const shield: XY[] = detail
    ? [[0.29, s0 + 0.95], [0.5, s0 + 1.12], [0.58, s0 + 1.45], [0.58, s0 + 2.0], [0, s0 + 2.0], [0, s0 + 1.45], [0.08, s0 + 1.12]]
    : [[0.29, s0 + 0.95], [0.58, s0 + 1.45], [0.58, s0 + 2.0], [0, s0 + 2.0], [0, s0 + 1.45]]
  const SB = face([-0.72, 0.36 - 0.07], [-0.14, 0.36 - 0.07])
  K.fpoly(gold, SF, shield, 0)
  K.fpoly(gold, SB, shield.map(([s, z]): XY => [0.58 - s, z]), 0)
  shield.forEach((p, i) => {
    const q = shield[(i + 1) % shield.length]
    const a = SF.P(p[0], p[1], 0), b = SF.P(q[0], q[1], 0), a2 = SF.P(p[0], p[1], -0.07), b2 = SF.P(q[0], q[1], -0.07)
    const ex = q[0] - p[0], ez = q[1] - p[1]
    poly(gold, [a, b, b2, a2], [ez * SF.t[0], ez * SF.t[1], -ex])
  })
  if (detail) K.lump(gold, -0.43, 0.37, s0 + 1.62, 0.13, 0.04, 0.14, 6) // the bull's head
  return { stone, red, ped, gold }
}

if (import.meta.main) {
  const STONE = finish('granite-light', 0xc2b9ab)
  const RED = finish('granite-red', 0xa27d6e)
  const PEDM = finish('granite-brown', 0x8c705f)
  const GOLD = finish('gold', 0xf0b944, 0.25, 1)
  for (const detail of [false, true]) {
    const m = buildSiegessaeule(detail)
    writeModel(`models/schwerin-siegessaeule${detail ? '.detail' : ''}.glb`, 'schwerin-siegessaeule', [
      { part: m.stone, material: STONE },
      { part: m.ped, material: PEDM },
      { part: m.red, material: RED },
      { part: m.gold, material: GOLD },
    ])
  }
}
