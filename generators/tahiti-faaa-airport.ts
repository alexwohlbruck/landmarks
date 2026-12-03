/**
 * Tahiti-Faa'a International Airport, passenger terminal (Aérogare
 * internationale de Tahiti-Faa'a), Faa'a, Tahiti, French Polynesia —
 * procedural, CC0-1.0, no textures.
 * bun generators/tahiti-faaa-airport.ts
 *   writes models/tahiti-faaa-airport.glb (low, under 6,500 triangles) and
 *   models/tahiti-faaa-airport.detail.glb (high LOD, under 40,000).
 *
 * Map frame: x = model east, y = model north, z up, metres; origin at the
 * anchor on the ground. Placed at bearing 55, so model +y runs north-east
 * along the terminal (parallel to runway 04/22), model -x is the airside
 * (apron, north-west) and model +x the landside (car park and the Route de
 * Ceinture, south-east). In the plan notes below "u" is the model x and
 * "w" is distance south-west along the building (w = -y), the way the
 * outline was read off OSM.
 * Anchor: the area centroid of OSM way/83979562 ("Aérogare international
 * de Tahiti-Faa'a", aeroway=terminal), -149.6097, -17.55934.
 *
 * Identity, each tied to the photo that shows it:
 * 1. the "fare" pavilion on the airside: a steep, dark shingle ridge roof
 *    with a white ridge box, its long face to the apron and steep A-shaped
 *    gable ends with white barge boards (FRED 2006, kajikawa 2012, mjhbower);
 * 2. the long, low cream two-storey terminal around it, flat-roofed with a
 *    white fascia and horizontal window bands (mjhbower, FRED "Aéroport");
 * 3. the landside frontage: the detached curb canopy of white transverse
 *    vaults on posts, the white roof monitors and the raised sign block
 *    "AÉROPORT DE TAHITI FAA'A" at the north-east end (FRED "Aéroport");
 * 4. the airside: the long dark-green fabric covered walkway on white posts
 *    with fingers to the doors (kajikawa 2012 (3), Calleja), the low shingle
 *    lean-to skirt roof south-west of the pavilion (kajikawa 2012, FRED).
 *
 * Evidence
 * - OSM (ODbL), fetched 2026-12 with tools/osm.py, no heights or levels
 *   tagged on any of them; geometry "Aerial photogrammetry", 2013:
 *   - way/83979562 the terminal outline: 89 m deep (u -45..+45), 268 m
 *     long (w -144..+124); the airside notch (u -43..-19, w -27..0), the
 *     north-east wing (u -29..+20, w -144..-123) behind an open landside
 *     court, the narrower south-west end (u -38..+28, w +90..+124);
 *   - way/740092946 (building=transportation, material light): the airside
 *     covered walkway, a strip u -55.7..-49.7 from w -151 to +12, four
 *     fingers to the facade at w -64..-32 and a connector to the pavilion's
 *     door at w +3.8..+12.4;
 *   - way/740450533 (building=yes, amenity=taxi, light): the landside curb
 *     canopy, a strip u +53..+58 from w -45 to +92 with two bridges to the
 *     facade at w +22.7..+29 and +65.5..+72.9;
 *   - way/740450531 (building=yes, unnamed, 9 m²): a 0.6 m sliver along the
 *     curb canopy's inner edge at w +73..+90, wholly under the vaults;
 *   - way/740093839, way/740450574, way/740490877 (building=transportation,
 *     light): three small airside canopies at the south-west end, u -51..-38,
 *     w +92..+111. All six are named or tagged as the terminal and touch it.
 * - Published: one terminal with an international and a domestic zone; a
 *   metal frieze by the Centre des métiers d'art added along the whole
 *   landside facade in 2024 (Les Nouvelles Calédoniennes, 2024,
 *   https://www.lnc.nc/article/pacifique/polynesie-francaise/transports/polynesie-facade-tarmac-et-salle-d-embarquement-l-aeroport-de-tahiti-faa-a-en-transition-en-attendant-la-concession).
 *   No published height, floor area or drawing of the terminal was found.
 * - No lidar (outside USGS 3DEP) and no open orthophoto used; terrain:
 *   Mapterhorn, flat coastal plain (see the report). elevation 0.
 * - Photos (all evidence licences):
 *   - "AirTahiti.Aerogare.Faaa.JPG", FRED (fr.wikipedia), 2006,
 *     CC BY-SA 3.0, the pavilion from the apron with its gable end
 *     https://commons.wikimedia.org/wiki/File:AirTahiti.Aerogare.Faaa.JPG
 *   - "Faaa International Airport - panoramio (2).jpg", kajikawa, 2012-01-05,
 *     CC BY 3.0, the pavilion's north-east gable end and long apron face,
 *     the lean-to skirt roof and the walkway, the newest view of it
 *     https://commons.wikimedia.org/wiki/File:Faaa_International_Airport_-_panoramio_(2).jpg
 *   - "Faaa International Airport - panoramio (3).jpg" and "(4)", kajikawa,
 *     2012, CC BY 3.0, the green fabric walkway on white posts
 *   - "Faaa airport main terminal, French Polynesia", mjhbower (Flickr
 *     7123460645), CC BY-SA 2.0 (scanned print, 1990s), the airside face on:
 *     the pavilion between the two-storey blocks, their heights
 *     https://www.flickr.com/photos/27637794@N05/7123460645
 *   - "Aéroport international Tahiti Faa'a.JPG", FRED, 2006, CC BY-SA 3.0,
 *     the landside from the south-east: curb vaults, monitors, sign block
 *     https://commons.wikimedia.org/wiki/File:A%C3%A9roport_international_Tahiti_Faa%27a.JPG
 *   - "Tahiti Faaa Airport (Tahiti).jpg" and Flickr 3373850863 "Arrival at
 *     Papeete airport", Sergio Calleja / mick62, CC BY-SA 2.0: the
 *     "TAHITI FAAA" door portal under the green canopy
 *   - Flickr 3373941755 "Papeete airport", mick62, CC BY-SA 2.0: the open
 *     patio inside the pavilion, ringed by its shingle roof
 *   - "Faaa International Airport - panoramio" and "(1)", kajikawa, 2012,
 *     CC BY 3.0: the interior atrium under a glazed white-framed roof
 * - Look-only: none used.
 *
 * Numbers
 * - Plan: OSM, as above (measured), to ±1 m.
 * - Terminal block 9.4 m to the parapet: estimated, two storeys, scaled
 *   from the mjhbower photo against the pavilion (block top at 0.64 of the
 *   pavilion's height).
 * - Pavilion: walls u -43..-26.7, w -1.1..+18.2, all from OSM: the step
 *   in the airside face at w +18.2, the notch wall at w -1.1 (where the
 *   2012 photo shows the free north-east gable end) and the jog in that
 *   wall at u -26.7. The roof overhangs them by 2.0 m on the long sides and
 *   at the ends. Eave lip 3.6 m (about the top of the ground floor, as in
 *   mjhbower and FRED 2006), ridge 15.6 m, white ridge box to 16.8 m;
 *   slopes about 51 degrees. Each end is a hip-and-gable: a hip from the
 *   end eave up to 9.6 m, then a vertical cream gable triangle under white
 *   barge boards that lean out from 1.0 m past the gable at the ridge to
 *   2.8 m at their feet (FRED 2006, kajikawa 2012).
 *   Scaling: mjhbower puts the pavilion's top at 1.5 times the block's
 *   height and the eaves at 0.24 of the top (with the block at 9.4 m: top
 *   14.1 m, eaves 3.4 m); FRED 2006, with the doorway at about 3 m, gives a
 *   top near 13.6 m. The model's top (16.8 m) is about 2 m above these, so
 *   the roof reads as the tallest thing on the site, as it does in every
 *   photo. Estimated. The roof rings an open patio (mick62); drawn closed.
 * - Walls under the pavilion and all window bands: dark glass, 0x4f5c68 (the
 *   near-black glazing of the 2012 photo pulled to charcoal), in place of
 *   the palette's window colour.
 * - The 1990s-2006 photos show a smaller gabled porch on the pavilion's
 *   apron face; the 2012 photo shows none and OSM (2013) maps the green
 *   canopy's connector there instead, so the porch is left out and the
 *   door portal (4.2 m) drawn under the canopy. Doubt.
 * - Lean-to skirt: from 7.0 m at the wall to 4.0 m, 3.6 m out: estimated
 *   (kajikawa 2012, FRED 2006). Ten flagpoles (11.5 m) before the pavilion
 *   and lean-to, in both models (FRED 2006).
 * - Walkway canopy 3.6 m, curb vaults springing at 3.8 m with 1.3 m rise,
 *   small canopies 3.4 m: estimated against people and doors.
 * - Roof monitors (three landside sheds 2.6 m, a row of eight white gables
 *   2.4 m, 16 m long, over the south-west hall) and the sign block (3.0 m): estimated;
 *   their positions along the roof are read from one oblique photo and are
 *   good to perhaps ±10 m.
 * - Window bands: two per storey-pair, estimated from photos.
 * - Colours from the daylight photos: cream render, white fascias and
 *   canopies, dark grey-brown shingle (pulled lighter), dark-green canopy
 *   fabric (pulled lighter).
 *
 * Doubts and gaps
 * - The north-east wing, the open landside court and the south-west end
 *   are not photographed in open sources: drawn at the main height with
 *   the same window bands.
 * - The 2024 landside metal frieze is not photographed in open sources:
 *   not drawn.
 * - The large dark pitched roof in the foreground of the landside photo is
 *   Fare Hei (way/263090561, the craft centre across the forecourt, 13 m past
 *   the curb canopy), a separate building: not part of this model.
 * - Lettering of the sign and the "TAHITI FAAA" portal is left out.
 *
 * Night: the window bands and the door glow; shingle, canopies and roofs
 * stay unlit.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { prism, offset, capPoly, ccw, edgePanels, type XY } from './atl-flatiron-building'
import { qf, tf, earclip, faceOf, fpanel, fblock } from './nola-gallier-hall'

/** A plan point from (u, w): model x and the distance south-west along the building. */
const P = (u: number, w: number): XY => [u, -w]
const ring = (pts: [number, number][]): XY[] => ccw(pts.map(([u, w]) => P(u, w)))

// OSM way/83979562 in (u, w), with the pavilion's part (u -43..-19,
// w -1.1..+18.2) cut back to u = -19: the pavilion is built on its own.
const OUTLINE: [number, number][] = [
  [-12.3, 119.5], [-12.4, 122.6], [-15.1, 122.6], [-15.1, 124.3], [-27.7, 124.3], [-27.6, 113.5], [-38.2, 113.4],
  [-38.1, 91.8], [-37.9, 65.9], [-45.1, 65.9], [-44.7, 18.2], [-26.7, 18.2], [-26.8, 0.3], [-18.8, 0.3], [-18.6, -27.4],
  [-40.5, -27.4], [-40.2, -73.3], [-34.7, -73.3], [-34.6, -81.4], [-41.8, -81.4], [-41.6, -100.7], [-33.4, -100.7],
  [-33.3, -118.7], [-29.0, -118.7], [-28.8, -143.6], [19.5, -143.5], [19.3, -122.8], [-19.5, -122.8], [-19.6, -99.8],
  [-3.5, -99.8], [-3.5, -109.1], [8.8, -109.1], [8.6, -90.1], [7.4, -90.1], [7.4, -84.2], [18.6, -84.2], [18.6, -86.4],
  [41.7, -85.6], [42.8, 17.7], [43.3, 34.4], [44.0, 65.5], [44.0, 72.9], [44.6, 89.5], [37.1, 94.3], [28.1, 95.5],
  [27.8, 101.2], [27.6, 119.5],
]

const H = 9.4 // the terminal's parapet top (estimated)
const PU0 = -43.0, PU1 = -26.7, PW0 = -1.1, PW1 = 18.2 // the pavilion's walls
const LIP = 3.6, TOP = 15.6, OVER = 2.0
// the slopes rise from the eave lip to the ridge's edge (RB = 0.6 from the axis)
const PITCH = Math.atan((TOP - LIP) / ((PU1 - PU0) / 2 + OVER - 0.6))

type Parts = Record<'stone' | 'trim' | 'win' | 'shingle' | 'roof' | 'canopy', Part>

/** Extrude a closed section in (u, z) along w from w0 to w1; edge i goes to part(i), the end caps to `cap`. */
function extrude(sec: XY[], w0: number, w1: number, part: (i: number) => Part | null, cap: Part | null) {
  const area = sec.reduce((s, p, i) => { const q = sec[(i + 1) % sec.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  const S = area < 0 ? [...sec].reverse() : sec
  const idx = area < 0 ? (i: number) => sec.length - 2 - i < 0 ? sec.length - 1 : sec.length - 2 - i : (i: number) => i
  const V = (p: XY, w: number): V3 => [p[0], -w, p[1]]
  for (let i = 0; i < S.length; i++) {
    const A = S[i], B = S[(i + 1) % S.length]
    const pp = part(idx(i))
    if (!pp) continue
    const du = B[0] - A[0], dz = B[1] - A[1]
    qf(pp, V(A, w0), V(B, w0), V(B, w1), V(A, w1), [dz, 0, -du])
  }
  if (cap) for (const [a, b, c] of earclip(S)) {
    tf(cap, V(S[a], w0), V(S[b], w0), V(S[c], w0), [0, 1, 0]) // w0 is the north-east end: +y
    tf(cap, V(S[a], w1), V(S[b], w1), V(S[c], w1), [0, -1, 0])
  }
}

/** A post (square in the low model, octagonal in the detail) from z0 to z1. */
function post(p: Part, u: number, w: number, r: number, z0: number, z1: number, detail: boolean) {
  const n = detail ? 8 : 4
  const pts: XY[] = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + Math.PI / n; return [u + r * Math.cos(a), -w + r * Math.sin(a)] as XY })
  p.loft([pts.map(([x, y]) => [x, y, z0] as V3), pts.map(([x, y]) => [x, y, z1] as V3)])
}

/** A flat slab over a (u, w) rectangle. */
function slab(p: Part, top: Part, u0: number, u1: number, w0: number, w1: number, z0: number, z1: number) {
  prism(p, ring([[u0, w0], [u1, w0], [u1, w1], [u0, w1]]), z0, z1, top, 0.08, true)
}

function build(detail: boolean): Parts {
  const M: Parts = { stone: new Part(), trim: new Part(), win: new Part(), shingle: new Part(), roof: new Part(), canopy: new Part() }
  const { stone, trim, win, shingle, roof, canopy } = M

  // ── the terminal block: cream walls, a white fascia, a flat roof ──
  const R = ring(OUTLINE)
  prism(stone, R, 0, H - 0.8, null, 0)
  prism(trim, offset(R, 0.12), H - 0.8, H, roof, 0.25)
  // window bands on every face: the ground floor and the upper storey
  const band = { bay: 6.5, pier: 0.9, margin: 1.4, out: 0.06, min: 4 }
  for (let i = 0; i < R.length; i++) {
    const a = R[i], b = R[(i + 1) % R.length]
    edgePanels(win, a, b, 0.7, 3.7, { ...band, group: 3.0, gap: 0 })
    edgePanels(win, a, b, 4.7, 6.8, { ...band, group: 2.1, gap: 0 })
    if (detail) {
      // a floor band, and slim mullions every 1.6 m across the window bands
      edgePanels(trim, a, b, 3.95, 4.35, { bay: 400, pier: 0, margin: 0.6, out: 0.1, min: 4, group: 0.4, gap: 0 })
      const F = faceOf(a, b)
      if (F.L >= 4) for (let s = 1.4 + 1.6; s < F.L - 1.4 - 0.4; s += 1.6) {
        fblock(trim, F, s - 0.06, s + 0.06, 0.7, 3.7, 0.11, 0.0)
        fblock(trim, F, s - 0.06, s + 0.06, 4.7, 6.8, 0.11, 0.0)
      }
    }
  }

  // ── the pavilion: dark glazed walls under a tall, steep shingle roof. The
  //    ridge runs along the apron; each end is a hip-and-gable: a short hip
  //    from the end eave up to GF, then a vertical cream gable triangle under
  //    white barge boards that lean out toward their feet ──
  {
    const k = Math.tan(PITCH)
    const uA = PU0 - OVER, uD = PU1 + OVER, uM = (uA + uD) / 2, RB = 0.6 // ridge half-width
    const wallTop = LIP + OVER * k
    // the walls: dark glass all round, with a white floor line
    prism(win, ring([[PU0, PW0], [PU1, PW0], [PU1, PW1], [PU0, PW1]]), 0, wallTop, null, 0)
    for (const [a, b] of [[P(PU0, PW1), P(PU0, PW0)], [P(PU0, PW0), P(PU1, PW0)], [P(PU1, PW1), P(PU0, PW1)]] as [XY, XY][]) {
      const F = faceOf(a, b)
      fblock(trim, F, 0, F.L, 3.5, 3.85, 0.12, 0)
      const n = Math.max(2, Math.round(F.L / (detail ? 2.4 : 4.8)))
      for (let i = 1; i < n; i++) fblock(trim, F, (F.L * i) / n - 0.1, (F.L * i) / n + 0.1, 0, wallTop, 0.1, 0)
    }
    // plan of the roof: the end eaves, the gable planes, the barges' lean
    const E = 2.0, GF = 9.6
    const hipRun = (GF - LIP) / k
    const wE = [PW0 - E, PW1 + E], wG = [wE[0] + hipRun, wE[1] - hipRun]
    const F0 = 2.8, F1 = 1.0 // how far the barge stands past the gable, at its foot and at the ridge
    const uL = uA + hipRun, uR = uD - hipRun
    const zAt = (u: number) => (u < uM ? LIP + (u - uA) * k : LIP + (uD - u) * k)
    const th = 0.4
    // the two long slopes: one plane each, an 8-sided outline in (u, w)
    for (const sgn of [-1, 1]) {
      const ue = sgn < 0 ? uA : uD, uf = sgn < 0 ? uL : uR, ur = sgn < 0 ? uM - RB : uM + RB
      const pl: XY[] = [
        [ue, wE[0]], [uf, wG[0]], [uf, wG[0] - F0], [ur, wG[0] - F1],
        [ur, wG[1] + F1], [uf, wG[1] + F0], [uf, wG[1]], [ue, wE[1]],
      ]
      const want: V3 = [sgn * k, 0, 1]
      const V = (p: XY, dz = 0): V3 => [p[0], -p[1], zAt(p[0]) - dz]
      for (const [a, b, c] of earclip(ccw(pl))) {
        const q = ccw(pl)
        tf(shingle, V(q[a]), V(q[b]), V(q[c]), want)
        tf(trim, V(q[a], th), V(q[b], th), V(q[c], th), [-want[0], 0, -1]) // the underside
      }
      // the eave lip along the long side
      qf(trim, V([ue, wE[0]]), V([ue, wE[1]]), V([ue, wE[1]], th), V([ue, wE[0]], th), [sgn, 0, 0])
    }
    for (const e of [0, 1]) {
      const out = e === 0 ? 1 : -1 // +y at the north-east end (w small)
      // the hip: a trapezoid from the end eave up to the gable's foot
      const hp: V3[] = [[uA, -wE[e], LIP], [uD, -wE[e], LIP], [uR, -wG[e], GF], [uL, -wG[e], GF]]
      qf(shingle, hp[0], hp[1], hp[2], hp[3], [0, out * k, 1])
      qf(trim, [uA, -wE[e], LIP - th], [uD, -wE[e], LIP - th], [uR, -wG[e], GF - th], [uL, -wG[e], GF - th], [0, -out, -1])
      qf(trim, hp[0], hp[1], [uD, -wE[e], LIP - th], [uA, -wE[e], LIP - th], [0, out, 0])
      // the gable: a vertical cream triangle (to the ridge) in the gable plane
      const G: XY[] = [[uL, GF], [uR, GF], [uM + RB, TOP], [uM - RB, TOP]]
      const Vg = (p: XY, d = 0): V3 => [p[0], -(wG[e] - out * d), p[1]]
      const gv: V3 = [0, out, 0]
      for (const [a, b, c] of earclip(G)) tf(stone, Vg(G[a]), Vg(G[b]), Vg(G[c]), gv)
      // a dark glazed light in the gable's lower middle
      const gl: XY[] = [[uM - 3.2, GF + 0.4], [uM + 3.2, GF + 0.4], [uM + 1.0, GF + 3.6], [uM - 1.0, GF + 3.6]]
      for (const [a, b, c] of earclip(gl)) tf(win, Vg(gl[a], 0.06), Vg(gl[b], 0.06), Vg(gl[c], 0.06), gv)
      // the white barge boards along the projecting slope edges, flaring out at their feet
      const bw = detail ? 0.7 : 0.9
      for (const sgn of [-1, 1]) {
        const uf = sgn < 0 ? uL : uR, ur = sgn < 0 ? uM - RB : uM + RB
        const a: V3 = [uf, -(wG[e] - out * F0), GF], b: V3 = [ur, -(wG[e] - out * F1), TOP]
        const dn = (p: V3, d: number, o: number): V3 => [p[0], p[1] + out * o, p[2] - d]
        qf(trim, dn(a, -0.1, 0.12), dn(b, -0.1, 0.12), dn(b, bw, 0.12), dn(a, bw, 0.12), [0, out, 0])
        qf(trim, dn(a, bw, -0.1), dn(b, bw, -0.1), dn(b, bw, 0.12), dn(a, bw, 0.12), [0, 0, -1])
        qf(trim, dn(a, -0.1, -0.1), dn(b, -0.1, -0.1), dn(b, -0.1, 0.12), dn(a, -0.1, 0.12), [sgn, 0, 1])
        // close the projecting slope's end between the board and the gable (a soffit strip)
        qf(trim, [uf, -wG[e], GF - th], [uf, -(wG[e] - out * F0), GF - th], [ur, -(wG[e] - out * F1), TOP - th], [ur, -wG[e], TOP - th], [-sgn, 0, -1])
      }
    }
    // the white ridge box, running past both barges
    prism(trim, ring([[uM - RB - 0.25, wG[0] - F1 - 0.6], [uM + RB + 0.25, wG[0] - F1 - 0.6], [uM + RB + 0.25, wG[1] + F1 + 0.6], [uM - RB - 0.25, wG[1] + F1 + 0.6]]), TOP - 0.5, TOP + 1.2, trim, 0.15, true)
    // the "TAHITI FAAA" door portal under the canopy's connector (w 3.8..12.4)
    slab(trim, trim, PU0 - 1.4, PU0, 4.4, 11.8, 3.3, 4.1)
    for (const w of [4.6, 11.6]) slab(trim, trim, PU0 - 1.3, PU0, w - 0.25, w + 0.25, 0, 3.3)
    const door = faceOf(P(PU0 - 0.02, 11.3), P(PU0 - 0.02, 4.9))
    fpanel(win, door, 0, door.L, 0, 3.2, 0.08)
    if (detail) slab(stone, trim, PU0 - 1.55, PU0 - 1.4, 5.6, 10.6, 3.4, 3.95)
  }

  // ── the shingle lean-to skirt along the airside south-west of the pavilion ──
  const leanTo = (uw: number, w0: number, w1: number) => {
    const out = 3.6, zi = 7.0, zo = 4.0
    const sec: XY[] = [[uw, zi], [uw - out, zo], [uw - out, zo - 0.35], [uw, zi - 0.4]]
    extrude(sec, w0, w1, (i) => (i === 0 ? shingle : trim), trim)
    const step = detail ? 4.5 : 9
    for (let w = w0 + 0.6; w <= w1 - 0.3; w += (w1 - w0 - 1.2) / Math.max(1, Math.round((w1 - w0 - 1.2) / step))) post(trim, uw - out + 0.3, w, detail ? 0.14 : 0.18, 0, zo - 0.3, detail)
  }
  leanTo(-44.7, 20.4, 65.5)
  leanTo(-37.9, 66.3, 91.0)

  // ── the airside walkway: dark-green fabric on white posts ──
  {
    const Z0 = 3.3, Z1 = 3.6
    const strips: [number, number, number, number][] = [
      [-55.7, -49.7, -151.3, 12.4], // the long walkway
      [-49.7, -40.2, -64.0, -60.6], [-49.7, -40.3, -56.4, -53.4], [-49.7, -40.3, -49.8, -46.4], [-49.7, -40.4, -35.6, -31.8], // the fingers
      [-49.7, PU0 - 1.4, 3.8, 12.4], // to the pavilion's door
    ]
    for (const [u0, u1, w0, w1] of strips) slab(canopy, canopy, u0, u1, w0, w1, Z0, Z1)
    // a white edge beam along the long walkway's apron side
    slab(trim, canopy, -55.85, -55.55, -151.3, 12.4, 3.1, 3.55)
    const step = detail ? 6 : 12
    for (let w = -150.5; w <= 12; w += step) {
      post(trim, -55.2, w, detail ? 0.13 : 0.2, 0, Z0, detail)
      if (detail) post(trim, -50.2, w, 0.13, 0, Z0, detail)
    }
    for (const w of [-62.3, -54.9, -48.1, -33.7, 8.1]) post(trim, -46, w, detail ? 0.13 : 0.2, 0, Z0, detail)
    // the three small canopies at the south-west end
    for (const [u0, w0, w1] of [[-51.3, 101.6, 104.8], [-50.7, 91.7, 98.5], [-48.2, 107.9, 110.8]] as [number, number, number][]) {
      slab(trim, roof, u0, -38.2, w0, w1, 3.1, 3.4)
      post(trim, u0 + 0.4, (w0 + w1) / 2, detail ? 0.12 : 0.17, 0, 3.1, detail)
    }
  }

  // ── the landside curb canopy: transverse white vaults on posts ──
  {
    const U0 = 53.6, U1 = 58.1, SPR = 3.8, RISE = 1.3, segs = detail ? 8 : 4
    const W0 = -45.0, W1 = 92.3, n = Math.round((W1 - W0) / 6.2), span = (W1 - W0) / n
    for (let k = 0; k < n; k++) {
      const a = W0 + k * span, b = a + span
      // a segmental arch across the span, extruded across the strip (along u)
      const top: XY[] = [], bot: XY[] = []
      for (let i = 0; i <= segs; i++) {
        const t = i / segs, w = a + t * span, z = SPR + RISE * Math.sin(Math.PI * t)
        top.push([w, z + 0.22]); bot.push([w, z])
      }
      const sec: XY[] = [...top, ...[...bot].reverse()]
      // the section lies in (w, z): extrude along u
      const A = sec.reduce((s, p, i) => { const q = sec[(i + 1) % sec.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
      const S = A < 0 ? [...sec].reverse() : sec
      const V = (p: XY, u: number): V3 => [u, -p[0], p[1]]
      for (let i = 0; i < S.length; i++) {
        const p0 = S[i], p1 = S[(i + 1) % S.length], dw = p1[0] - p0[0], dz = p1[1] - p0[1]
        // outward in (w, z) is (dz, -dw); w maps to -y
        qf(trim, V(p0, U0), V(p1, U0), V(p1, U1), V(p0, U1), [0, -dz, -dw])
      }
      for (const [i, j, l] of earclip(S)) {
        tf(trim, V(S[i], U1), V(S[j], U1), V(S[l], U1), [1, 0, 0])
        tf(trim, V(S[i], U0), V(S[j], U0), V(S[l], U0), [-1, 0, 0])
      }
      post(trim, U1 - 0.4, a + (k ? 0 : 0.3), detail ? 0.15 : 0.2, 0, SPR, detail)
      if (detail) post(trim, U0 + 0.4, a + (k ? 0 : 0.3), 0.15, 0, SPR, detail)
    }
    post(trim, U1 - 0.4, W1 - 0.3, detail ? 0.15 : 0.2, 0, SPR, detail)
    // the two bridges to the doors, flat
    slab(trim, roof, 43.1, U0, 22.7, 29.0, 3.7, 4.0)
    slab(trim, roof, 44.0, U0, 65.5, 72.9, 3.7, 4.0)
    slab(trim, roof, 42.6, U0, -26.2, -18.2, 3.7, 4.0)
  }

  // ── the roof monitors and the sign block ──
  {
    // three white sheds at the landside edge, wider at the top (fan-like)
    for (const wc of [-38, 2, 52]) {
      const u0 = 37.0, u1 = 42.0, z0 = H, z1 = H + 2.6
      const sec: XY[] = [[wc - 4, z0], [wc + 4, z0], [wc + 6, z1], [wc - 6, z1]]
      const V = (p: XY, u: number): V3 => [u, -p[0], p[1]]
      const S = sec
      for (let i = 0; i < 4; i++) {
        const p0 = S[i], p1 = S[(i + 1) % 4], dw = p1[0] - p0[0], dz = p1[1] - p0[1]
        qf(trim, V(p0, u0), V(p1, u0), V(p1, u1), V(p0, u1), [0, -dz, -dw])
      }
      for (const [i, j, l] of earclip(S)) { tf(trim, V(S[i], u1), V(S[j], u1), V(S[l], u1), [1, 0, 0]); tf(trim, V(S[i], u0), V(S[j], u0), V(S[l], u0), [-1, 0, 0]) }
      if (detail) for (let k = 1; k < 6; k++) { const w = wc - 6 + k * 2; slab(trim, trim, u1, u1 + 0.12, w - 0.12, w + 0.12, z0 + 0.2, z1 - 0.1) }
    }
    // a row of eight white gabled monitors over the south-west hall (ridges across the building)
    for (let k = 0; k < 8; k++) {
      const a = 34 + k * 7.2, b = a + 6.6, u0 = -32, u1 = -16
      const sec: XY[] = [[a, H], [b, H], [(a + b) / 2, H + 2.4]]
      const V = (p: XY, u: number): V3 => [u, -p[0], p[1]]
      for (let i = 0; i < 3; i++) {
        const p0 = sec[i], p1 = sec[(i + 1) % 3], dw = p1[0] - p0[0], dz = p1[1] - p0[1]
        if (i === 0) continue
        qf(trim, V(p0, u0), V(p1, u0), V(p1, u1), V(p0, u1), [0, -dz, -dw])
      }
      tf(trim, V(sec[0], u0), V(sec[1], u0), V(sec[2], u0), [-1, 0, 0])
      tf(trim, V(sec[0], u1), V(sec[1], u1), V(sec[2], u1), [1, 0, 0])
    }
    // the raised sign block at the north-east end of the landside front
    prism(trim, ring([[36.0, -82.0], [42.2, -82.0], [42.2, -56.0], [36.0, -56.0]]), H - 0.2, H + 3.0, roof, 0.3)
    if (detail) {
      const F = faceOf(P(42.2, -56.6), P(42.2, -81.4))
      fblock(stone, F, 1.0, F.L - 1.0, H + 0.6, H + 2.3, 0.12)
    }
  }

  // ── the flagpoles before the pavilion and lean-to (FRED 2006, kajikawa 2012) ──
  for (let k = 0; k < 10; k++) post(trim, -49.0, 15 + k * 4.4, detail ? 0.09 : 0.13, 0, 11.5, detail)

  return M
}

function materials(M: Parts): Array<{ part: Part; material: MaterialSpec }> {
  return [
    { part: M.stone, material: finish('faaa-render', 0xece0c6) },
    { part: M.trim, material: PALETTE.trim },
    { part: M.win, material: { ...PALETTE.window, color: 0x4f5c68 } }, // the dark glass of the 2012 photos, pulled to charcoal
    { part: M.shingle, material: finish('faaa-shingle', 0x6c6158) },
    { part: M.roof, material: PALETTE.roof },
    { part: M.canopy, material: finish('faaa-canopy', 0x52806a) },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTri: number, maxBytes: number) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const tris = used.reduce((s, p) => s + p.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  if (tris > maxTri) throw new Error(`${file}: ${tris} triangles`)
  const glb = writeGlb("Tahiti-Faa'a International Airport terminal", used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', bearing: 55, osm: 'way/83979562', height: TOP + 1.2 })
  if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(used.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('tahiti-faaa-airport.glb', materials(build(false)), 6500, 250_000)
  await write('tahiti-faaa-airport.detail.glb', materials(build(true)), 40_000, 1536 * 1024)
}
