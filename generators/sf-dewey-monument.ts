/**
 * Dewey Monument, Union Square, San Francisco (column and base by Newton
 * Tharp, statue "Victory" by Robert Ingersoll Aitken; 1901-1903):
 * procedural, CC0-1.0, no textures. bun generators/sf-dewey-monument.ts
 *
 * Writes models/sf-dewey-monument.glb (low) and
 * models/sf-dewey-monument.detail.glb (detail: the die's two-step corner
 * notches and star band, three rows of acanthus with spiral volutes and the
 * wreath cartouches of the capital, the scrolled urn, the figure's helmet,
 * drapery and trident prongs).
 *
 * Map frame: x east, y north, z up, metres, turned to BEARING 351.5 (the
 * Union Square street grid, and the edges of the monument's outline
 * way/616479962): model +y is compass 351.5. Anchor: the outline's
 * centroid, lng -122.407524, lat 37.787937. z = 0 is the plaza at the foot
 * of the steps (flat: lidar ground 4.9 m above the crop minimum all round).
 * Victory faces model -y (compass 171.5, towards Geary Street and Macy's).
 *
 * What makes it the Dewey Monument, and how each is drawn
 * - A very tall, plain, unfluted grey granite column (about 1.8 m across,
 *   17 m of shaft) on a short square base: drawn as a lathe with a slight
 *   entasis.
 * - The big white Corinthian capital, much wider than the shaft: a flaring
 *   bell with two rows of acanthus, four corner volutes and a concave
 *   abacus about 2.9 m across. Drawn bolder than real at phone size: the
 *   leaves are fat lobes, the volutes big knobs under the abacus corners.
 * - The scrolled urn and the bronze ball over the capital.
 * - The green bronze Victory poised on one toe on the ball: left arm raised
 *   with the trident slanting forward, right arm raised to the side with
 *   the wreath, left leg kicked back, robe blowing back.
 * - The base: two broad granite steps and a battered (tapering) die with
 *   stepped corners, the inscription faces, a band of three stars, a cap
 *   slab and a smaller block, then the round torus base of the column.
 *
 * Evidence
 * - OSM (ODbL): way/616479962 (historic=monument, "Dewey Monument",
 *   height 25.9, start_date 1903, architect Newton Tharp, wikidata
 *   Q5268201), a 3.3 m square outline; node/11699339397 ("Goddess of
 *   Victory", tourism=artwork, height 2.7).
 * - Published: en.wikipedia "Dewey Monument": statue 9 ft (2.7 m) with
 *   trident and wreath, by Aitken; base and column by Tharp; column over
 *   5 ft (1.5 m) in diameter and over 85 ft (25.9 m) high; square base
 *   with inscriptions on each side; dedicated 14 May 1903.
 * - Lidar: USGS 3DEP CA_SanFrancisco_1_B23 (2023 flight), 0.5 m grid.
 *   Plaza 4.9 m above the crop minimum, flat; the steps 0.3-1.0 m above
 *   it, about 4.5 m square; the abacus a flat 3 x 3 m top at 24.1 m; the
 *   statue's top (trident) 30.1 m. The lidar puts the column about 0.7 m
 *   east of the OSM centroid (NAIP agrees with lidar to about 0.5 m); the
 *   model keeps the OSM anchor.
 * - USGS NAIP orthophoto: the capital and the round paving ring about the
 *   base, about 5 m across.
 * - Photos (Wikimedia Commons), each as evidence:
 *   "2017 Union Square San Francisco Dewey Monument Goddess of Victory.jpg",
 *     Beyond My Ken, CC BY-SA 4.0 (the statue in profile from the west:
 *     the pose, the wreath and trident, the urn, the capital)
 *     https://commons.wikimedia.org/wiki/File:2017_Union_Square_San_Francisco_Dewey_Monument_Goddess_of_Victory.jpg
 *   "Dewey Monument, Union Square.jpg", Supercarwaar, CC BY-SA 4.0 (the
 *     whole monument from the south: base, steps, the statue frontal)
 *     https://commons.wikimedia.org/wiki/File:Dewey_Monument,_Union_Square.jpg
 *   "Union Square, San Francisco, with Dewey Monument 2016.jpg", Pierre
 *     André Leclercq, CC BY-SA 4.0 (the whole monument square-on: every
 *     height and width below is scaled from it)
 *     https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco,_with_Dewey_Monument_2016.jpg
 *   "San Francisco (CA, USA), Union Square, Dewey Monument -- 2022 --
 *     2915.jpg" and "-- 2916.jpg", Dietmar Rabich, CC BY-SA 4.0 (the
 *     capital, the urn, the shaft's drum joints, the colours)
 *     https://commons.wikimedia.org/wiki/File:San_Francisco_(CA,_USA),_Union_Square,_Dewey_Monument_--_2022_--_2916.jpg
 *   "Dewey Monument, San Francisco.jpg", advencap, CC BY-SA 2.0 (the
 *     capital and statue from the south-east)
 *     https://commons.wikimedia.org/wiki/File:Dewey_Monument,_San_Francisco.jpg
 *   "Dewey Monument.jpg", Yair Haklai, CC BY-SA 4.0 (the statue from the
 *     east, the urn's scrolls)
 *     https://commons.wikimedia.org/wiki/File:Dewey_Monument.jpg
 *   "Dewey Monument, Union Square SF base 1.JPG", BrokenSphere, CC BY-SA
 *     4.0 (the die: stepped corners, the stars, the cap steps)
 *     https://commons.wikimedia.org/wiki/File:Dewey_Monument,_Union_Square_SF_base_1.JPG
 *   "Union Square, San Francisco 2023-07-14.jpg", The wub, CC BY-SA 4.0
 *     (from the east: the statue faces south)
 *     https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco_2023-07-14.jpg
 * - Measured from the Leclercq photo, scaled to the lidar's 30.1 m
 *   (45.7 px/m; the steps then come out 4.4 m wide, the lidar says 4.5):
 *   steps 0-0.95 (two, 4.5 and 3.7 m square); die 0.95-4.35, 3.1 m wide at
 *   the foot and 2.85 m at the top; cap slab and block to 4.95; torus base
 *   to 5.35; shaft 1.8 m across at the foot; capital from 22.1, abacus top
 *   24.1 (lidar) and 2.9 m wide (photo; lidar about 3 m).
 * - Estimated from the Beyond My Ken photo (the 0.5 m ball as scale): urn
 *   1.0 m; ball 0.5 m; figure 2.85 m from toe to head, the trident's tip
 *   4.4 m above her toe (lidar top 30.1 m), the wreath 0.55 m across.
 * - Invented/simplified: the acanthus as lobes, the volutes as knobs (low)
 *   or spirals (detail), the face masks and cartouches as bosses, the
 *   drapery folds. Inscriptions and the drum joints are left out (too fine).
 * - Look-only references: none.
 * - Doubts: the urn's exact profile (only seen from below); the die's
 *   corner steps are 0.15 m each, from one photo; the round paving ring
 *   about the base is ground and not modelled.
 *
 * Night: the column, capital and statue are floodlit from the plaza
 * (`_FLOODLIGHT`, strongest low down and on the capital).
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { capPoly, type XY } from './dc-national-cathedral'
import { ellipsoid, tube, solid, slab, TAU } from './nyc-columbus-monument'
import { ell, place, LOW, HIGH, type Q } from './london-albert-memorial'
import { lathe as rev } from './berlin-fernsehturm'
import { welded } from './berlin-kit'
import { mat } from './berlin-konzerthaus'

export const ID = 'sf-dewey-monument'
export const BEARING = 351.5

// Heights (see header).
const Z_STEP1 = 0.55, Z_STEP2 = 0.95, Z_DIE = 4.35, Z_CAP = 4.6, Z_BLOCK = 4.95, Z_TORUS = 5.35
const Z_SHAFT = 21.9, Z_ASTR = 22.1, Z_BELL = 23.68, Z_ABACUS = 24.1
const Z_URN = 25.1, Z_BALL = 25.6
const R_FOOT = 0.9, R_TOP = 0.8
const FIG_H = 2.85

/** A square of half-side h with each corner notched in `steps` steps of size s. */
function notched(h: number, s: number, steps: number): XY[] {
  const q: XY[] = []
  // The north-east corner's run, from the east face (x = h) round to the
  // north face (y = h), counter-clockwise; the other corners are it turned.
  const run: XY[] = [[h, h - steps * s]]
  for (let k = 1; k <= steps; k++) run.push([h - k * s, h - (steps - k + 1) * s], [h - k * s, h - (steps - k) * s])
  for (let quad = 0; quad < 4; quad++) {
    const c = Math.cos((quad * TAU) / 4), sn = Math.sin((quad * TAU) / 4)
    for (const [x, y] of run) q.push([x * c - y * sn, x * sn + y * c])
  }
  return q
}

/** Walls between two rings of the same corner count (CCW from above), with an optional top cap. */
function battered(p: Part, r0: XY[], z0: number, r1: XY[], z1: number, top: Part | null) {
  const n = r0.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    p.quad([r0[i][0], r0[i][1], z0], [r0[j][0], r0[j][1], z0], [r1[j][0], r1[j][1], z1], [r1[i][0], r1[i][1], z1])
  }
  if (top) capPoly(top, r1, z1, true)
}
const scaleRing = (r: XY[], k: number): XY[] => r.map(([x, y]) => [x * k, y * k])

/** A five-point star, flat, on a vertical face: centre c, outward normal n (horizontal), radius r. */
function star(p: Part, c: V3, n: [number, number], r: number, d: number) {
  const t: [number, number] = [-n[1], n[0]]
  const pt = (k: number, rr: number, off: number): V3 => {
    const a = Math.PI / 2 + (k * TAU) / 10
    const u = rr * Math.cos(a), v = rr * Math.sin(a)
    return [c[0] + t[0] * u + n[0] * off, c[1] + t[1] * u + n[1] * off, c[2] + v]
  }
  const ctr: V3 = [c[0] + n[0] * d, c[1] + n[1] * d, c[2]]
  for (let k = 0; k < 10; k++) {
    const a = pt(k, k % 2 ? r * 0.42 : r, d), b = pt(k + 1, (k + 1) % 2 ? r * 0.42 : r, d)
    p.tri(ctr, a, b)
  }
}

/**
 * Victory, facing local +y, toe at the origin, h her height to the top of
 * the head. Her right (local +x) raises the wreath, her left the trident.
 */
function victory(q: Part, Q: Q, h: number) {
  const D = Q.detail, n = D ? 14 : 7
  const H = (x: number, y: number, z: number): V3 => [x * h, y * h, z * h]
  const r = (z: number, rx: number, ry: number, dx = 0, dy = 0) => ell(dx * h, dy * h, z * h, rx * h, ry * h, n)
  // Standing (right) leg from the toe on the ball up into the robe.
  tube(q, [H(0.02, 0.02, 0.0), H(0.03, 0.0, 0.06), H(0.035, -0.02, 0.2), H(0.04, -0.02, 0.32)], [0.018 * h, 0.022 * h, 0.03 * h, 0.04 * h], D ? 7 : 4)
  // Kicked-back (left) leg: knee bent, the foot out behind.
  tube(q, [H(-0.05, -0.03, 0.4), H(-0.06, -0.12, 0.26), H(-0.07, -0.28, 0.14), H(-0.075, -0.38, 0.1)], [0.05 * h, 0.04 * h, 0.03 * h, 0.022 * h], D ? 7 : 4)
  // The skirt, swept back by the wind, from the hem to the waist; the
  // bodice to the shoulders and neck. The figure leans a little forward.
  solid(q, [r(0.14, 0.11, 0.17, 0.0, -0.15), r(0.24, 0.13, 0.16, 0, -0.1), r(0.36, 0.125, 0.11, 0, -0.04), r(0.5, 0.11, 0.08, 0, -0.01), r(0.56, 0.105, 0.075, 0, 0.0)])
  solid(q, [r(0.56, 0.105, 0.075), r(0.66, 0.11, 0.078, 0, 0.012), r(0.75, 0.13, 0.08, 0, 0.02), r(0.8, 0.125, 0.07, 0, 0.022), r(0.84, 0.045, 0.045, 0, 0.03)])
  // The robe's loose end blowing out behind the knees.
  slab(q, H(0, -0.12, 0.3), [0, -0.55, -0.83], [1, 0, 0], [[0, -0.09 * h], [0.2 * h, -0.11 * h], [0.26 * h, 0.0], [0.2 * h, 0.1 * h], [0, 0.08 * h]], (D ? 0.03 : 0.045) * h)
  if (D) {
    // Folds down the skirt, and the hem's rolled edge.
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8 + 0.3
      tube(q, [H(0.095 * Math.cos(a), 0.07 * Math.sin(a), 0.55), H(0.11 * Math.cos(a), 0.1 * Math.sin(a) - 0.04, 0.36), H(0.09 * Math.cos(a), 0.14 * Math.sin(a) - 0.13, 0.17)], [0.01 * h, 0.014 * h, 0.016 * h], 5)
    }
    solid(q, [r(0.6, 0.1, 0.073), r(0.62, 0.1, 0.073)]) // girdle
    ellipsoid(q, H(0, 0.065, 0.72), [0.1 * h, 0.03 * h, 0.04 * h], 8, 3) // bust
  }
  // Head with its helmet, tilted up a little.
  ellipsoid(q, H(0, 0.04, 0.9), [0.05 * h, 0.06 * h, 0.07 * h], D ? 12 : 6, D ? 6 : 3)
  ellipsoid(q, H(0, 0.025, 0.935), [0.054 * h, 0.064 * h, 0.05 * h], D ? 12 : 6, D ? 4 : 3)
  if (D) {
    tube(q, [H(0, 0.09, 0.95), H(0, 0.04, 0.99), H(0, -0.04, 0.97), H(0, -0.07, 0.92)], [0.012 * h, 0.02 * h, 0.02 * h, 0.012 * h], 5) // crest
    tube(q, [H(0, -0.02, 0.9), H(0, -0.06, 0.86), H(0, -0.07, 0.82)], [0.04 * h, 0.035 * h, 0.02 * h], 5) // hair
  }
  // Right arm raised out to her side and a little back, the wreath upright in it.
  tube(q, [H(0.11, 0.0, 0.79), H(0.2, -0.02, 0.86), H(0.27, -0.05, 0.94)], [0.035 * h, 0.03 * h, 0.025 * h], D ? 7 : 4)
  const wc = H(0.28, -0.09, 1.02), wr = 0.095 * h, wm = D ? 18 : 10
  const wring: V3[] = Array.from({ length: wm + 1 }, (_, k): V3 => [wc[0], wc[1] + wr * Math.cos((k * TAU) / wm), wc[2] + wr * Math.sin((k * TAU) / wm)])
  tube(q, wring, wring.map(() => (D ? 0.016 : 0.022) * h), D ? 5 : 3)
  if (D) for (let k = 0; k < 14; k++) {
    // Laurel leaves round the ring.
    const a = (k * TAU) / 14, c: V3 = [wc[0], wc[1] + (wr + 0.012 * h) * Math.cos(a), wc[2] + (wr + 0.012 * h) * Math.sin(a)]
    ellipsoid(q, c, [0.012 * h, 0.022 * h, 0.01 * h], 5, 2, Math.PI / 2 + a)
  }
  // Left arm raised high, the trident slanting forward and down through her hand.
  tube(q, [H(-0.11, 0.0, 0.79), H(-0.13, 0.03, 0.98), H(-0.12, 0.07, 1.17)], [0.035 * h, 0.03 * h, 0.025 * h], D ? 7 : 4)
  const top = H(-0.12, 0.0, 1.38), bot = H(-0.12, 0.43, 0.45)
  tube(q, [bot, top], [(D ? 0.012 : 0.02) * h, (D ? 0.012 : 0.02) * h], D ? 6 : 4)
  // Prongs: a crossbar and three tines past the shaft's top.
  const ax: V3 = [(top[0] - bot[0]) / h, (top[1] - bot[1]) / h, (top[2] - bot[2]) / h]
  const al = Math.hypot(ax[0], ax[1], ax[2]), u: V3 = [ax[0] / al, ax[1] / al, ax[2] / al]
  const side: V3 = [1, 0, 0]
  const at = (s: number, along: number): V3 => [top[0] + side[0] * s * h + u[0] * along * h, top[1] + u[1] * along * h, top[2] + u[2] * along * h]
  tube(q, [at(-0.045, 0), at(0.045, 0)], [0.012 * h, 0.012 * h], 4)
  for (const s of D ? [-0.045, 0, 0.045] : [-0.04, 0.04]) tube(q, [at(s, 0), at(s, 0.1), at(s, 0.13)], [0.011 * h, 0.01 * h, 0.002 * h], 4)
  if (!D) tube(q, [at(0, 0), at(0, 0.14)], [0.014 * h, 0.003 * h], 4)
}

function build(hi: boolean) {
  const Q: Q = hi ? HIGH : LOW
  const granite = new Part(), steps = new Part(), carved = new Part(), bronze = new Part()
  const k = hi ? 32 : 14
  // ===== Steps ==============================================================
  const sq = (h: number, c: number): XY[] => [[h - c, -h], [h, -h + c], [h, h - c], [h - c, h], [-h + c, h], [-h, h - c], [-h, -h + c], [-h + c, -h]]
  battered(steps, sq(2.25, 0.08), 0, sq(2.25, 0.08), Z_STEP1, steps)
  battered(steps, sq(1.85, 0.08), Z_STEP1, sq(1.85, 0.08), Z_STEP2, steps)
  // ===== The die ============================================================
  const NS = hi ? 2 : 1, NSZ = hi ? 0.15 : 0.26
  const dieTop = notched(1.42, NSZ * 0.95, NS), dieFoot = scaleRing(dieTop, 1.55 / 1.42)
  battered(granite, dieFoot, Z_STEP2, dieTop, Z_DIE, null)
  // Cap slab, overhanging the die a little, then the smaller block.
  const capR = notched(1.5, NSZ, NS)
  battered(granite, dieTop, Z_DIE, capR, Z_DIE + 0.02, null) // the overhang's soffit edge
  battered(granite, capR, Z_DIE + 0.02, capR, Z_CAP, granite)
  battered(granite, sq(1.24, 0.06), Z_CAP, sq(1.24, 0.06), Z_BLOCK, granite)
  if (hi) {
    // Three incised stars on each face under the cap, and the double band
    // line below them (raised a hair so they read as carving shadows).
    for (let s = 0; s < 4; s++) {
      const a = (s * TAU) / 4, n: [number, number] = [Math.cos(a), Math.sin(a)], t = [-n[1], n[0]]
      const zf = (z: number) => 1.42 + ((1.55 - 1.42) * (Z_DIE - z)) / (Z_DIE - Z_STEP2)
      for (const u of [-0.75, 0, 0.75]) star(carved, [n[0] * zf(4.12) + t[0] * u, n[1] * zf(4.12) + t[1] * u, 4.12], n, 0.11, 0.02)
      for (const z of [3.86, 3.94]) {
        const w = 1.42 - 0.3, d = zf(z) + 0.012
        carved.quad([n[0] * d - t[0] * w, n[1] * d - t[1] * w, z - 0.02], [n[0] * d + t[0] * w, n[1] * d + t[1] * w, z - 0.02], [n[0] * d + t[0] * w, n[1] * d + t[1] * w, z + 0.02], [n[0] * d - t[0] * w, n[1] * d - t[1] * w, z + 0.02])
      }
    }
  }
  // ===== Column base and shaft ==============================================
  rev([[1.12, Z_BLOCK], [1.12, Z_BLOCK + 0.16], [1.02, Z_BLOCK + 0.2], [1.02, Z_TORUS - 0.12], [0.95, Z_TORUS - 0.06], [R_FOOT, Z_TORUS], [R_FOOT, Z_TORUS + 0.01]], () => granite, k, 30)
  const shaft: [number, number][] = [[R_FOOT, Z_TORUS + 0.01]]
  const NE = hi ? 8 : 3
  for (let i = 1; i <= NE; i++) {
    const t = i / NE, z = Z_TORUS + (Z_SHAFT - Z_TORUS) * t
    // Entasis: straight for the lower third, then tapering.
    const f = t < 0.33 ? 0 : ((t - 0.33) / 0.67) ** 1.3
    shaft.push([R_FOOT + (R_TOP - R_FOOT) * f, z])
  }
  rev(shaft, () => granite, k, 30)
  // Astragal.
  rev([[R_TOP, Z_SHAFT], [R_TOP + 0.07, Z_SHAFT + 0.04], [R_TOP + 0.07, Z_ASTR - 0.04], [R_TOP + 0.02, Z_ASTR]], () => carved, k, 60)
  // ===== The Corinthian capital =============================================
  // The bell, flaring to the abacus.
  rev([[R_TOP + 0.02, Z_ASTR], [0.9, 22.6], [0.98, 23.1], [1.08, Z_BELL - 0.1], [1.14, Z_BELL]], () => carved, k, 40)
  // Acanthus: two rows of eight leaves, curling out at the tips.
  const rows: Array<[number, number, number, number]> = hi
    ? [[22.12, 22.78, 0, 0.27], [22.5, 23.2, TAU / 16, 0.27], [22.9, 23.5, 0, 0.2]]
    : [[22.12, 22.85, 0, 0.3], [22.55, 23.3, TAU / 16, 0.3]]
  for (const [z0, z1, ph, w] of rows) {
    const nl = 8
    for (let i = 0; i < nl; i++) {
      const a = ph + (i * TAU) / nl, c = Math.cos(a), s = Math.sin(a)
      const rb = 0.85 + (z0 - 22.1) * 0.12
      if (hi) {
        // A leaf: a broad blade up the bell, its tip turned out and down.
        const P = (rr: number, z: number): V3 => [rr * c, rr * s, z]
        ellipsoid(carved, P(rb + 0.1, (z0 + z1) / 2), [0.17, w * 0.72, (z1 - z0) * 0.58], 10, 5, a, -0.3)
        // The tip turned out and down, and the midrib.
        ellipsoid(carved, P(rb + 0.27, z1 - 0.04), [0.12, w * 0.45, 0.08], 8, 4, a, 0.5)
        tube(carved, [P(rb + 0.2, z0 + 0.08), P(rb + 0.23, (z0 + z1) / 2), P(rb + 0.28, z1 - 0.08)], [0.03, 0.035, 0.025], 5)
      } else {
        ellipsoid(carved, [(rb + 0.12) * c, (rb + 0.12) * s, (z0 + z1) / 2 + 0.05], [0.2, w * 0.75, (z1 - z0) * 0.6], 8, 4, a, -0.3)
      }
    }
  }
  // Corner volutes under the abacus corners, and the face rosettes.
  for (let i = 0; i < 4; i++) {
    const a = TAU / 8 + (i * TAU) / 4, c = Math.cos(a), s = Math.sin(a)
    if (hi) {
      // A spiral scroll rolled up under the corner, on its stalk (caulicolus).
      const sp: V3[] = []
      for (let j = 0; j <= 16; j++) {
        const t = j / 16, ang = -Math.PI / 2 + t * TAU * 1.15, rr = 0.24 * (1 - 0.7 * t)
        const rad = 1.42 + rr * Math.cos(ang), z = 23.36 + rr * Math.sin(ang)
        sp.push([rad * c, rad * s, z])
      }
      tube(carved, [[0.95 * c, 0.95 * s, 22.9], [1.1 * c, 1.1 * s, 23.05], ...sp], [0.07, 0.08, ...sp.map((_, j) => 0.08 - 0.003 * j)], 6)
      for (const e of [-1, 1]) {
        // The two scrolls of each corner pair splay along the faces.
        const b = a + e * 0.33, cb = Math.cos(b), sb = Math.sin(b)
        ellipsoid(carved, [1.3 * cb, 1.3 * sb, 23.38], [0.16, 0.08, 0.16], 8, 4, b + Math.PI / 2)
      }
      // The inner helices meeting under the rosette, and the rosette itself.
      const f = a + TAU / 8, cf = Math.cos(f), sf = Math.sin(f)
      ellipsoid(carved, [1.08 * cf, 1.08 * sf, 23.42], [0.18, 0.12, 0.16], 8, 4, f)
      tube(carved, [[1.22 * cf - 0.18 * sf, 1.22 * sf + 0.18 * cf, 23.86], [1.3 * cf, 1.3 * sf, 23.92], [1.22 * cf + 0.18 * sf, 1.22 * sf - 0.18 * cf, 23.86]], [0.05, 0.06, 0.05], 5)
    } else {
      ellipsoid(carved, [1.3 * c, 1.3 * s, 23.38], [0.32, 0.2, 0.24], 8, 4, a + Math.PI / 2)
      const f = a + TAU / 8
      ellipsoid(carved, [1.08 * Math.cos(f), 1.08 * Math.sin(f), 23.45], [0.2, 0.13, 0.2], 8, 4, f)
    }
  }
  // The abacus: a square with concave sides and cut corners.
  const ab: XY[] = []
  const NA = hi ? 6 : 3
  for (let i = 0; i < 4; i++) {
    const a0 = (i * TAU) / 4
    const C = (x: number, y: number): XY => [x * Math.cos(a0) - y * Math.sin(a0), x * Math.sin(a0) + y * Math.cos(a0)]
    // From the cut corner at the south-east of this quadrant's face to the next.
    const H0 = 1.47, cut = 0.16
    ab.push(C(H0, -H0 + cut))
    for (let j = 1; j < NA; j++) {
      const t = j / NA, y = -H0 + cut + (2 * (H0 - cut)) * t
      ab.push(C(H0 - 0.17 * Math.sin(Math.PI * t), y))
    }
    ab.push(C(H0, H0 - cut))
  }
  const abFoot = scaleRing(ab, 0.94)
  battered(carved, abFoot, Z_BELL, ab, Z_BELL + 0.12, null)
  battered(carved, ab, Z_BELL + 0.12, ab, Z_ABACUS, carved)
  if (hi) {
    // The wreath-and-ribbon cartouche at the middle of each abacus face.
    for (let s = 0; s < 4; s++) {
      const a = (s * TAU) / 4, c = Math.cos(a), sn = Math.sin(a)
      const ctr: V3 = [1.36 * c, 1.36 * sn, 23.9]
      const ring: V3[] = Array.from({ length: 13 }, (_, j): V3 => [ctr[0] - 0.2 * sn * Math.cos((j * TAU) / 12), ctr[1] + 0.2 * c * Math.cos((j * TAU) / 12), ctr[2] + 0.17 * Math.sin((j * TAU) / 12)])
      tube(carved, ring, ring.map(() => 0.055), 5)
    }
  }
  // ===== The urn and the ball ===============================================
  rev([[0.72, Z_ABACUS], [0.72, Z_ABACUS + 0.14], [0.58, Z_ABACUS + 0.18], [0.5, Z_ABACUS + 0.3], [0.43, Z_ABACUS + 0.55], [0.47, Z_URN - 0.22], [0.55, Z_URN - 0.12], [0.55, Z_URN - 0.04], [0.4, Z_URN], [0.0, Z_URN]], () => carved, hi ? 24 : 10, 40, [0, 0], TAU / 8)
  for (let i = 0; i < 4; i++) {
    // The four scrolled handles of the urn, rising from the corners.
    const a = TAU / 8 + (i * TAU) / 4, c = Math.cos(a), s = Math.sin(a)
    const P = (rr: number, z: number): V3 => [rr * c, rr * s, z]
    if (hi) tube(carved, [P(0.66, Z_ABACUS + 0.12), P(0.66, Z_ABACUS + 0.35), P(0.5, Z_ABACUS + 0.5), P(0.5, Z_URN - 0.2), P(0.6, Z_URN - 0.1), P(0.66, Z_URN - 0.2)], [0.1, 0.1, 0.08, 0.08, 0.07, 0.04], 6)
    else tube(carved, [P(0.66, Z_ABACUS + 0.12), P(0.52, Z_ABACUS + 0.5), P(0.6, Z_URN - 0.1)], [0.12, 0.1, 0.08], 4)
  }
  rev([[0.06, Z_URN], [0.06, Z_URN + 0.03], [0.17, Z_URN + 0.05], [0.24, Z_URN + 0.15], [0.25, Z_URN + 0.25], [0.21, Z_URN + 0.4], [0.12, Z_BALL - 0.03], [0, Z_BALL]], () => bronze, hi ? 18 : 8, 60)
  // ===== Victory ============================================================
  place(bronze, [0, 0, Z_BALL], Math.PI, 1, (q) => victory(q, Q, FIG_H), hi ? 60 : 179)

  // Floodlit from the plaza: bright low down and on the capital, faces
  // looking up barely lit.
  const lit = (p: V3, n: V3) => (n[2] > 0.85 ? 0.2 : p[2] < 6 ? 0.9 : p[2] > 21.5 ? 0.85 : 0.6)
  return [
    { part: welded(granite), material: { ...mat('granite', 0xc4c2bc), floodlight: lit } },
    { part: welded(carved, 40), material: { ...mat('granite-carved', 0xdedbd3), floodlight: lit } },
    { part: welded(steps), material: mat('granite-steps', 0xb3b0aa) },
    { part: welded(bronze, hi ? 60 : 179), material: { ...mat('patina', 0x5f8e7e, 0.6), floodlight: () => 0.7 } },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

if (import.meta.main) {
  const extras = { landmark: 'Dewey Monument', wikidata: 'Q5268201', bearing: BEARING, osm: 'way/616479962' }
  writeModel('Dewey Monument', ID, build(false), extras, 5000)
  writeModel('Dewey Monument', ID, build(true), extras, 40000, `${ID}.detail`)
}
