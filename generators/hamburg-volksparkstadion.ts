/**
 * Volksparkstadion, Hamburg-Bahrenfeld (Sylvesterallee 7): the Hamburger SV's
 * stadium, rebuilt 1998-2000 by Manfred O. Steuerwald inside the old 1953
 * earth bowl; the roof by schlaich bergermann partner. Built as it stands
 * now (the 2026 expansion had not changed the shell). Original procedural
 * geometry, CC0-1.0, no textures.  bun generators/hamburg-volksparkstadion.ts
 *
 * Writes models/hamburg-volksparkstadion.glb (Low, <= 6,500 triangles) and
 * models/hamburg-volksparkstadion.detail.glb (High, drawn from zoom 16):
 * stepped rows, the membrane quilted on its underside too, the girders on the
 * roof, the stays from every mast top, facade columns and braces, windows
 * per storey, the stair towers' crests.
 *
 * Model frame: x east, y north, z up, metres, turned to bearing 7.83 (the
 * long edges of the pitch, OSM way/123124326; not the orthophoto grid).
 * Anchor = the pitch centre (centroid of way/123124326), 9.898630 E,
 * 53.587150 N; the outline's own centroid is 5 m west and 3 m north of it,
 * because the east and north stands are deeper. +x is the Osttribüne (the
 * main entrance on the car park), -x the Westtribüne, +y the Nordtribüne.
 *
 * What makes it the Volksparkstadion, and how each is drawn
 * 1. The white membrane roof round a closed bowl: 40 bays between radial
 *    cable girders, each bay a row of puffed cushions between transverse
 *    arches, a quilted white ring seen from the air. Its outer edge is
 *    scalloped between the girder ends; its opening is a rounded rectangle
 *    with bulging long sides (both traced from OSM, below).
 * 2. The 40 steel masts behind the stands, 58 m high, standing clear of the
 *    roof, joined by the outer compression ring at the roof edge, with stays
 *    from every mast top down to the ring on either side (the zig-zag of
 *    cables seen from every side).
 * 3. The open grey steel facade: concourse storeys with glazing bands below,
 *    the upper tier's raked underside showing behind the frame above, a
 *    pale band at the top of the stands, the dark gap under the roof edge.
 * 4. The stair towers standing out of the facade: white boxes with a slot of
 *    windows, the two at the main (east) entrance clad HSV blue since 2018.
 *    The glazed block between them on the east front.
 * 5. Inside: two tiers of blue seats all round, the glazed box ring between
 *    them, the green pitch, the beige underside of the membrane, the inner ring truss with
 *    the lights.
 *
 * Sources
 * - OSM: building=stadium relation/1686446 (height 45, roof:colour white,
 *   building:colour #adadad; the tagged 45 m lies between the roof's
 *   crown, about 42 m over the pitch here, and the 58 m mast tops, and is
 *   not used), outer way/19617443 (leisure=stadium,
 *   "Volksparkstadion") traced on the membrane's scalloped outer edge: its 80
 *   vertices alternate between the 40 girder ends and the sagging mid-bays,
 *   so they are used as the roof edge and the girder positions; inner
 *   way/123124325, the roof opening; pitch way/123124326 (102.7 x 68.1 m).
 * - Orthophoto: Freie und Hansestadt Hamburg, LGV, "DOP Zeitreihe belaubt"
 *   2024, 20 cm (https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt),
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0), resampled into
 *   this frame: confirms the OSM edges, 40 bays, about eight cushions per
 *   bay from the opening to the edge, the masts and ring just outside the
 *   membrane edge.
 * - Ground: LGV Digitales Geländemodell DGM1 (WMS HH_WMS_DGM1,
 *   GetFeatureInfo, dl-de/by-2-0): pitch 20.7 m; the east car park 20.3-21.5
 *   (street level, the main front fully exposed); north, south and west the
 *   remains of the old earth bowl run up to 29.3-29.6 m against the outline
 *   (8.7-8.9 m over the pitch: the concourse entrances there are at the top
 *   of the bank, "Eingang Nord 1" photo). The pitch is at the level of the
 *   street outside (see Ground).
 * - LoD2-DE (LGV, dl-de/by-2-0), numbers only: ground 20.8 m, top 61.8 m,
 *   measured height 41.7 m: the membrane's crown (42.2 m here).
 * - Published: schlaich bergermann partner, project page
 *   https://www.sbp.de/en/project/volkspark-stadium-hamburg/ : 40 radial
 *   cable girders to an inner tension ring, 40 steel masts behind the
 *   stands carrying an outer compression ring, mast height 58 m, roof depth
 *   up to 72 m, membrane PVC/polyester on a double-curved secondary
 *   structure. de.wikipedia "Volksparkstadion" (CC BY-SA 4.0): rebuild
 *   1998-2000, architect, roof of 40 fields of 800 m², 57,000 places.
 * - Photos (Wikimedia Commons), all EVIDENCE, opened and compared:
 *   - Arne Müseler, "Germany hamburg volksparkstadion.jpg" (CC BY-SA 4.0,
 *     2022): the west front from the air, masts, stays, towers.
 *   - Reinhard Kraasch, "RK 1009 9831 Volksparkstadion.jpg" (CC BY-SA 4.0,
 *     2010): the whole roof from the air, the cushions, the opening (its
 *     side is not certain; used for the roof only).
 *   - MerlinSenger, "Volksparkstadion.jpg" (GFDL / CC BY-SA 3.0, 2004):
 *     aerial from the south-south-east, the south and east fronts.
 *   - Daniel from Glasgow, "Outside Volksparkstadion (44495366225)", "(44685384804)",
 *     "(45358767532)", "(45410203191)", "Outside the Volksparkstadion
 *     (31528501138)", "Volksparkstadion, Hamburg (31534061718)" (CC BY 2.0,
 *     2018): the east entrance with the blue towers, the north entrance up
 *     the bank, the steel frame, the south front over the training pitches, the interior.
 *   - Mister No, "Imtech Arena - panoramio.jpg" (CC BY 3.0, 2011): the east front
 *     square on, used to scale heights (below).
 *   - TheBlues, "ImtechArena EastNorth.jpg", "ImtechArena NorthEast3.JPG",
 *     "ImtechArena South2.JPG" (public domain, 2010): the tiers, the box
 *     ring, the membrane underside and the inner ring truss.
 *   - Flora, "Volksparkstadion2016.jpg" (CC BY-SA 4.0); KimHolgerKelting,
 *     "Volksparkstadion 20151117 110307.jpg" (CC BY 4.0): the interior.
 *   https://commons.wikimedia.org/wiki/Category:Volksparkstadion
 *  No commercial imagery.
 *
 * Heights (above the street datum: the east car park and the real pitch)
 * - Mast tops 58 (published, sbp).
 * - Roof edge and compression ring 36: photo-scaled from the panoramio east
 *   front (mast spacing 19 m = 143 px at the masts; ring 285 px over the
 *   plaza = 38 m, mast tops 450 px; ratio ring : mast top 0.63 x 58 = 36.5).
 * - Roof rising to 39 at the opening (estimated from the interior photos,
 *   the opening's edge sits a little above the outer edge); cushions 3.2 m
 *   high over the girders (estimated from the 2010 aerial; six to the
 *   depth in the low model, eight in the detail, about eight in reality).
 * - Lower tier up to 10 m (front row really at 1.6 m, see Ground; its top meets the concourse at the bank's top,
 *   DGM1 8.7-8.9 m), box ring 10-13.2, upper tier 15 -> 31, a pale band to
 *   33.8, a 1.8 m gap under the roof (interior photos show daylight there):
 *   all estimated from the photos and the rows (about 25 and 30 rows).
 * - Stair towers 25 m (panoramio, 190 px), the open wedge of the upper
 *   tier's underside from 20 m (photos). Concourse glazing storeys
 *   estimated.
 *
 * Ground
 * - The map's ground (Mapterhorn) is a coarse slope inside the footprint, not
 *   the real level floor: up to 6.4 m above its lowest point at the foot of
 *   the north-east corner's stand and 8.5 m under its upper rows. So the
 *   street datum stands LIFT = 3.1 m above y = 0, and the facade, towers and
 *   masts run straight down to y = 0, bare below the datum, with steps up to the
 *   glazed east block (the panoramio photo shows stairs there). Inside, the floor is closed: the pitch
 *   with its markings and the walk round it lie 2.7 m over the street datum
 *   (really level with it) and the front row at 4.0 m, so the lower tier
 *   rises 6.0 m instead of 8.4 m over its depth; its top, the box ring, the upper
 *   tier and the roof keep their true heights. No row is under the ground.
 *   At the north-east corner the ground still covers the foot of the boards.
 *   elevation 0; the old bank hides the facade's foot on three sides, as on
 *   site.
 *
 * Doubts
 * - Every height but the masts' and the roof's crown is photo-scaled.
 * - Stand plan: the front of the lower tier is a rounded rectangle 82 x 118
 *   m with 14 m corners round the pitch (estimated from the interior
 *   photos); the facade is drawn 4.5 m inside the roof edge (the roof
 *   overhangs it in the photos).
 * - The towers' positions: west from the 2022 aerial, east from the
 *   panoramio and 2018 photos, north and south from the entrance photos;
 *   their spacing along the curved corners is estimated.
 * - Seats are all HSV blue; the white "HSV" letters, the diamonds and the
 *   few red blocks in the seats are left out, as are the advertising bands
 *   (drawn plain blue) and the signs.
 * - The membrane's underside is one beige; the girders under it and the
 *   inner ring's lights are simplified (no lamp material: six materials).
 * - The stays from the mast tops are drawn in the detail model only, as
 *   0.35 m bars at their real count (two per mast): an exception to "no thin
 *   cables except on bridges", because the zig-zag of stays is how the
 *   stadium reads from every side (identity feature 2).
 * - Facade glazing and the towers' window slots start at about 10 m on the
 *   north, south and west sides and the corners, where the old earth bank
 *   covers the facade's foot; only the east front is glazed from the ground.
 * - Night: the concourse glazing, the box ring and the towers' windows are
 *   `window` (lit); the seats and the roof's underside carry floodlight.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, band, rrect, writeLods, type XY } from './milan-san-siro'
import { face, rayHit, nrm3, vadd, vmul, vlerp } from './seoul-world-cup-stadium'

const BEARING = 7.83
const E = 0.06 // stand-off for every panel on a surface

// ---------------------------------------------------------------- plan (OSM)
// The 40 girder ends on the membrane edge, counter-clockwise from the north-west.
const OUT: XY[] = [[-74.6,101.9],[-87.4,84.8],[-93.0,67.5],[-94.8,48.9],[-95.8,30.5],[-96.4,11.4],[-96.5,-7.2],[-96.2,-26.0],[-95.9,-40.6],[-94.4,-59.5],[-89.5,-76.6],[-77.6,-94.5],[-60.1,-106.7],[-42.6,-111.7],[-24.2,-113.8],[-6.0,-114.6],[12.3,-114.3],[31.0,-113.8],[49.2,-112.2],[66.5,-107.3],[83.6,-95.1],[95.8,-78.1],[102.0,-60.3],[104.1,-45.4],[105.2,-27.3],[106.0,-8.2],[106.2,10.2],[105.8,29.1],[104.4,47.9],[103.0,66.8],[97.7,83.7],[85.7,100.8],[68.9,113.8],[51.3,118.6],[33.0,121.0],[14.8,121.7],[-3.8,121.8],[-22.1,120.9],[-40.2,119.3],[-57.9,114.5]]
// The sagging mid-bay points between them (MID[i] lies between OUT[i] and OUT[i+1]).
const MID: XY[] = [[-79.5,92.9],[-88.5,76.0],[-92.3,57.8],[-94.0,39.4],[-95.0,21.1],[-95.4,2.5],[-95.0,-16.4],[-94.7,-33.3],[-93.7,-49.2],[-90.3,-66.9],[-81.6,-84.1],[-68.0,-98.6],[-50.6,-107.6],[-33.5,-111.3],[-15.2,-112.5],[3.4,-112.8],[21.3,-112.9],[39.8,-111.6],[58.1,-108.5],[74.5,-99.9],[89.2,-84.9],[97.5,-68.3],[102.3,-52.6],[103.4,-36.5],[104.4,-18.1],[104.8,1.1],[104.7,18.6],[103.8,37.5],[102.4,57.5],[99.2,74.1],[90.8,90.8],[76.7,106.1],[59.4,115.0],[41.9,118.4],[24.0,119.6],[5.7,120.1],[-12.3,120.0],[-30.8,118.6],[-47.8,115.8],[-65.3,107.3]]
// The roof opening (OSM inner way).
const IN: XY[] = [[28.3,50.3],[24.3,50.5],[14.5,53.0],[4.8,54.6],[-4.9,54.6],[-15.5,52.9],[-25.0,50.7],[-28.6,50.9],[-28.6,46.7],[-31.9,33.9],[-34.1,20.7],[-35.3,7.1],[-35.5,-6.6],[-34.7,-20.3],[-32.3,-33.4],[-29.2,-46.1],[-28.6,-50.1],[-25.5,-50.5],[-15.9,-53.5],[-5.9,-54.5],[4.1,-54.7],[14.0,-53.2],[23.5,-51.0],[27.6,-51.1],[27.4,-46.5],[31.0,-34.1],[33.3,-20.6],[34.6,-7.0],[34.7,6.6],[33.7,20.2],[31.4,33.5],[28.2,46.4]]

const NG = OUT.length // 40 girders
const NR = 2 * NG // rays: girders (even) and mid-bays (odd)
const EDGE: XY[] = Array.from({ length: NR }, (_, k) => (k % 2 ? MID[(k - 1) / 2] : OUT[k / 2]))
const PHI = EDGE.map(([x, y]) => Math.atan2(y, x))
const DIR: XY[] = PHI.map((f) => [Math.cos(f), Math.sin(f)])
const FRONT = rrect(41, 41, 59, 59, 14, 10) // front of the lower tier
const rFront = PHI.map((f) => rayHit(FRONT, f))
const rFac = PHI.map((f) => rayHit(OUT, f) - 4.5) // the outer facade, 4.5 m inside the roof edge
const rIn = PHI.map((f) => rayHit(IN, f))
const at = (k: number, r: number, z: number): V3 => [DIR[k][0] * r, DIR[k][1] * r, z]

// ---------------------------------------------------------------- heights
const Z_IN = 39, Z_OUT = 36, SKIN = 0.6
const zBase = (s: number) => Z_IN + (Z_OUT - Z_IN) * s // the roof's mid-surface from the opening (0) to the edge (1)
const MAST = 58
const PILLOW = 3.2 // cushion rise over the girders
/** The street datum stands this far above y = 0 (see Ground in the header). */
const LIFT = 3.1
/** y = 0 in street heights: where the facade, towers and masts end. */
const G = -LIFT
/** The drawn pitch over the street datum, and the front row (see Ground). */
const PITCH = 2.7
/** Top of the advertising boards in front of the first row. */
const ADS = PITCH + 0.9
const L0 = 4.0, L1 = 10, BOX = 13.2, U0 = 15, U1 = 31, PAR = 33.8, WEDGE = 20, TOWER = 25

function build(detail: boolean) {
  const white = new Part(), beige = new Part(), steel = new Part(), win = new Part(), blue = new Part(), grass = new Part()
  const grey = steel // the concrete shares the steel's light grey: six materials
  const hintOut = (q: V3): V3 => [q[0], q[1], 0]
  const hintIn = (q: V3): V3 => [-q[0], -q[1], 0]
  const UP = (): V3 => [0, 0, 1], DN = (): V3 => [0, 0, -1]
  const ST = detail ? 1 : 2 // rays used by the stands: all, or the girders' only
  const ring = (r: (k: number) => number, z: (k: number) => number) => Array.from({ length: NR / ST }, (_, i) => at(i * ST, r(i * ST), z(i * ST)))
  const sweep = (p: Part, a: [(k: number) => number, number], b: [(k: number) => number, number], hint: (q: V3) => V3) =>
    band(p, ring(a[0], () => a[1]), ring(b[0], () => b[1]), hint)

  // =================================================================== the stands
  // One closed profile swept round the bowl (the ground is the map's).
  const F = (d: number) => (k: number) => rFront[k] + d
  const B = (d: number) => (k: number) => rFac[k] + d
  const rW = B(-14) // where the upper tier's underside meets the wedge floor
  // pitch wall
  if (detail) {
    sweep(grey, [F(0), ADS], [F(0), L0], hintIn)
    // the advertising boards in front of it
    sweep(blue, [F(-0.5), PITCH], [F(-0.5), ADS], hintIn)
    sweep(blue, [F(-0.5), ADS], [F(0), ADS], UP)
  } else sweep(grey, [F(0), PITCH], [F(0), L0], hintIn)
  // the pitch and the walk round it: the bowl's closed floor
  const rGrass = PHI.map((f) => rayHit(rrect(37, 37, 54.5, 54.5, 3, 4), f))
  sweep(grey, [(k) => rGrass[k], PITCH], [F(detail ? -0.5 : 0), PITCH], UP)
  {
    const e = ring((k) => rGrass[k], () => PITCH)
    e.forEach((a, i) => face(grass, [[0, 0, PITCH], a, e[(i + 1) % e.length]], [0, 0, 1]))
    // the markings (OSM pitch 102.7 x 68.1 m), 6 cm up, drawn a little bold
    const w = detail ? 0.16 : 0.28, z = PITCH + E, X = 34.05, Y = 51.35
    const line = (x0: number, y0: number, x1: number, y1: number) => face(white, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [0, 0, 1])
    for (const s of [-1, 1]) {
      line(s * X - w, -Y - w, s * X + w, Y + w)
      line(-X + w, s * Y - w, X - w, s * Y + w)
      const box = (hx: number, d: number) => {
        const yi = s * (Y - d), ya = Math.min(yi + s * w, s * (Y - w)), yb = Math.max(yi + s * w, s * (Y - w))
        line(-hx - w, yi - w, hx + w, yi + w)
        for (const t of [-1, 1]) line(t * hx - w, ya, t * hx + w, yb)
      }
      box(20.16, 16.5)
      if (detail) box(9.16, 5.5)
      if (detail) {
        // the goals
        for (const t of [-1, 1]) bar(white, [t * 3.75, s * Y, PITCH], [t * 3.75, s * Y, PITCH + 2.5], 0.22, 0.22, [0, 1, 0], false)
        bar(white, [-3.86, s * Y, PITCH + 2.5], [3.86, s * Y, PITCH + 2.5], 0.22, 0.22, [0, 0, 1], true)
      }
    }
    const nc = detail ? 32 : 16, C = (r: number, i: number): V3 => [r * Math.cos((2 * Math.PI * i) / nc), r * Math.sin((2 * Math.PI * i) / nc), z]
    for (let i = 0; i < nc; i++) face(white, [C(9.15 - w, i), C(9.15 + w, i), C(9.15 + w, i + 1), C(9.15 - w, i + 1)], [0, 0, 1])
    // the halfway line, broken where the circle crosses it
    line(-X + w, -w, -9.15 - w, w); line(-9.15 + w * 1.2, -w, 9.15 - w * 1.2, w); line(9.15 + w, -w, X - w, w)
  }
  // lower tier
  if (!detail) sweep(blue, [F(0), L0], [F(25), L1], UP)
  else {
    const n = 14
    for (let j = 0; j < n; j++) {
      const z0 = L0 + ((L1 - L0) * j) / n, z1 = L0 + ((L1 - L0) * (j + 1)) / n
      const d0 = (25 * j) / n, d1 = (25 * (j + 1)) / n
      if (j > 0) sweep(grey, [F(d0), z0], [F(d0), z1], hintIn)
      else sweep(grey, [F(0), L0], [F(0), z1], hintIn)
      sweep(blue, [F(d0), z1], [F(d1), z1], UP)
    }
  }
  // walkway, the box ring's glazing, the upper tier's overhang and its blue front
  sweep(grey, [F(25), L1], [F(27), L1], UP)
  sweep(grey, [F(27), L1], [F(27), BOX], hintIn)
  sweep(grey, [F(24.5), BOX], [F(27), BOX], DN)
  sweep(blue, [F(24.5), BOX], [F(24.5), U0], hintIn)
  // the box ring's windows, one per ray segment, 6 cm proud
  for (let k = 0; k < NR; k += ST) {
    const k2 = (k + ST) % NR
    const a = at(k, rFront[k] + 27 - E, 0), b = at(k2, rFront[k2] + 27 - E, 0)
    const segs = detail ? 3 : 1
    for (let j = 0; j < segs; j++) {
      const A = vlerp(a, b, (j + 0.1) / segs), Bp = vlerp(a, b, (j + 0.9) / segs)
      face(win, [[A[0], A[1], L1 + 0.5], [Bp[0], Bp[1], L1 + 0.5], [Bp[0], Bp[1], BOX - 0.4], [A[0], A[1], BOX - 0.4]], [-A[0] - Bp[0], -A[1] - Bp[1], 0])
    }
  }
  // upper tier
  if (!detail) sweep(blue, [F(24.5), U0], [B(-0.5), U1], UP)
  else {
    const n = 18
    for (let j = 0; j < n; j++) {
      const z0 = U0 + ((U1 - U0) * j) / n, z1 = U0 + ((U1 - U0) * (j + 1)) / n
      const r0 = (k: number) => rFront[k] + 24.5 + ((rFac[k] - 0.5 - rFront[k] - 24.5) * j) / n
      const r1 = (k: number) => rFront[k] + 24.5 + ((rFac[k] - 0.5 - rFront[k] - 24.5) * (j + 1)) / n
      // blue seat backs on the risers, which are all the pitch sees of this steep tier
      sweep(blue, [r0, j > 0 ? z0 : U0], [r0, z1], hintIn)
      sweep(grey, [r0, z1], [r1, z1], UP)
    }
  }
  // the pale band round the top of the stands
  sweep(white, [B(-0.5), U1], [B(-0.5), PAR], hintIn)
  sweep(white, [B(-0.5), PAR], [B(0), PAR], UP)
  sweep(white, [B(0), 29.5], [B(0), PAR], hintOut)
  // the open wedge: the upper tier's raked underside behind the frame, its floor
  sweep(steel, [rW, WEDGE], [B(0), 29.5], (q) => [q[0] * 0.4, q[1] * 0.4, -Math.hypot(q[0], q[1])])
  sweep(grey, [rW, WEDGE], [B(0), WEDGE], UP)
  // the facade below it
  sweep(steel, [B(0), G], [B(0), WEDGE], hintOut)

  // facade glazing per ray segment: storey bands (the east middle is one glazed block)
  const fn = (k: number): V3 => {
    const k2 = (k + ST) % NR
    const a = at(k, rFac[k], 0), b = at(k2, rFac[k2], 0)
    return nrm3([b[1] - a[1], -(b[0] - a[0]), 0])
  }
  for (let k = 0; k < NR; k += ST) {
    const k2 = (k + ST) % NR, n = fn(k)
    const a = vadd(at(k, rFac[k], 0), vmul(n, E)), b = vadd(at(k2, rFac[k2], 0), vmul(n, E))
    const m = vlerp(a, b, 0.5)
    const eastBlock = m[0] > 0 && Math.abs(m[1]) < 20
    // only the east front stands on the street; north, south, west and the corners have the old earth bank up to about 9 m (DGM1)
    const banked = !(m[0] > 0 && Math.abs(m[1]) < 62)
    const bands: [number, number][] = eastBlock ? [[0.6, 19.2]] : banked ? [[10.6, 13.8], [15.4, 18.2]] : detail ? [[1.2, 4.4], [5.6, 8.4], [10.6, 13.8], [15.4, 18.2]] : [[1.2, 4.4], [10.6, 13.8]]
    const segs = detail && !eastBlock ? 2 : 1
    for (const [z0, z1] of bands)
      for (let j = 0; j < segs; j++) {
        const A = vlerp(a, b, (j + 0.08) / segs), Bp = vlerp(a, b, (j + 0.92) / segs)
        face(win, [[A[0], A[1], z0], [Bp[0], Bp[1], z0], [Bp[0], Bp[1], z1], [A[0], A[1], z1]], n)
      }
    if (detail && eastBlock)
      // mullions on the glazed block
      for (let j = 1; j < 4; j++) {
        const P = vlerp(a, b, j / 4)
        bar(steel, [P[0], P[1], 0.6], [P[0], P[1], 19.2], 0.3, 0.12, n, true)
      }
  }

  // the steps up to the glazed east block, between its two towers, filling the
  // LIFT down to the drawn car park (low: four tall ones)
  {
    const n = detail ? 8 : 4, x0 = 95, x1 = 105.2, run = 5.2 / n
    for (let i = 0; i < n; i++) {
      const x = x1 + run * i, z = (G * i) / n, zb = (G * (i + 1)) / n, px = i ? x - run : x0
      face(steel, [[px, -20.2, z], [x, -20.2, z], [x, 20.2, z], [px, 20.2, z]], [0, 0, 1])
      face(steel, [[x, -20.2, zb], [x, 20.2, zb], [x, 20.2, z], [x, -20.2, z]], [1, 0, 0])
      for (const s of [-1, 1]) face(steel, [[px, s * 20.2, G], [x, s * 20.2, G], [x, s * 20.2, z], [px, s * 20.2, z]], [0, s, 0])
    }
  }

  // stair towers: white boxes with a window slot, the east pair blue
  const towerAt = (x: number, y: number, isBlue: boolean) => {
    const phi = Math.atan2(y, x)
    let k = 0, best = 9
    for (let i = 0; i < NR; i += ST) {
      const j = (i + ST) % NR
      const m = Math.atan2(DIR[i][1] + DIR[j][1], DIR[i][0] + DIR[j][0])
      const d = Math.abs(Math.atan2(Math.sin(m - phi), Math.cos(m - phi)))
      if (d < best) { best = d; k = i }
    }
    const k2 = (k + ST) % NR, n = fn(k)
    const a = at(k, rFac[k], 0), b = at(k2, rFac[k2], 0), c = vlerp(a, b, 0.5)
    const t = nrm3([b[0] - a[0], b[1] - a[1], 0])
    const W = 3.6, D = 4.4
    const P = (u: number, v: number, z: number): V3 => [c[0] + t[0] * u + n[0] * v, c[1] + t[1] * u + n[1] * v, z]
    const body = isBlue ? blue : white
    face(body, [P(-W, D, G), P(W, D, G), P(W, D, TOWER), P(-W, D, TOWER)], n)
    face(body, [P(-W, 0, G), P(-W, D, G), P(-W, D, TOWER), P(-W, 0, TOWER)], vmul(t, -1))
    face(body, [P(W, 0, G), P(W, D, G), P(W, D, TOWER), P(W, 0, TOWER)], t)
    face(body, [P(-W, 0, TOWER), P(W, 0, TOWER), P(W, D, TOWER), P(-W, D, TOWER)], [0, 0, 1])
    face(body, [P(-W, 0, WEDGE), P(W, 0, WEDGE), P(W, 0, TOWER), P(-W, 0, TOWER)], vmul(n, -1))
    // the window slot on the front, and one on each side
    const bankedT = !(x > 0 && Math.abs(y) < 62)
    const sl = detail ? (bankedT ? [[10, 13.5], [15, 18.5], [19.5, 20.5]] : [[2, 5.5], [7, 10.5], [12, 15.5], [17, 20.5]]) : [[bankedT ? 10 : 2, 20.5]]
    for (const [z0, z1] of sl) {
      face(win, [P(-1.1, D + E, z0), P(1.1, D + E, z0), P(1.1, D + E, z1), P(-1.1, D + E, z1)], n)
      if (detail) for (const s of [-1, 1]) face(win, [P(s * (W + E), 1.4, z0), P(s * (W + E), 3.0, z0), P(s * (W + E), 3.0, z1), P(s * (W + E), 1.4, z1)], vmul(t, s))
    }
    if (detail) {
      // the crest panel near the top (blue on white, white on blue)
      const cp = isBlue ? white : blue
      face(cp, [P(-2.2, D + E, 21.2), P(2.2, D + E, 21.2), P(2.2, D + E, 24.4), P(-2.2, D + E, 24.4)], n)
    }
  }
  for (const [x, y] of [[-100, -11], [-100, 11], [-100, -48], [-100, 48], [-90, -84], [-90, 84]] as XY[]) towerAt(x, y, false)
  towerAt(110, -24, true)
  towerAt(110, 24, true)
  for (const [x, y] of [[110, -68], [110, 68], [-20, 125], [20, 125], [-62, 125], [62, 125], [-20, -120], [20, -120], [-60, -120], [60, -120]] as XY[]) towerAt(x, y, false)

  // =================================================================== the roof
  // A ray's radial line from the opening (s = 0) to the edge (s = 1).
  const line = (k: number, s: number): XY => {
    const a: XY = [DIR[k][0] * rIn[k], DIR[k][1] * rIn[k]], b = EDGE[k]
    return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]
  }
  const NC = detail ? 8 : 6 // cushions from the opening to the edge
  const nu = detail ? 4 : 3, ns = detail ? 3 * NC : 2 * NC
  const cushion = (s: number) => Math.pow(Math.abs(Math.sin(Math.PI * NC * s)), 0.6)
  // a point of bay g at u (0..1 across, girder to girder) and s
  const bayPt = (g: number, u: number, s: number, dz: number): V3 => {
    const k0 = 2 * g, k1 = 2 * g + 1, k2 = (2 * g + 2) % NR
    const p = u <= 0.5 ? vlerp([...line(k0, s), 0] as V3, [...line(k1, s), 0] as V3, u * 2) : vlerp([...line(k1, s), 0] as V3, [...line(k2, s), 0] as V3, u * 2 - 1)
    return [p[0], p[1], zBase(s) + dz]
  }
  const topZ = (u: number, s: number) => PILLOW * Math.pow(Math.sin(Math.PI * u), 0.6) * cushion(s)
  for (let g = 0; g < NG; g++) {
    // top: the quilted membrane
    const grid: V3[][] = []
    for (let i = 0; i <= nu; i++) grid.push(Array.from({ length: ns + 1 }, (_, j) => bayPt(g, i / nu, j / ns, topZ(i / nu, j / ns))))
    // Normals from the surface itself, one-sided into each cell, so the creases
    // (girders, arches) stay sharp and each cushion shades round.
    const P = (u: number, s: number) => bayPt(g, u, s, topZ(u, s))
    const nrmAt = (u: number, s: number, uc: number, sc: number): V3 => {
      const du = (uc > u ? 1 : -1) * 0.01, ds = (sc > s ? 1 : -1) * 0.002
      const p = P(u, s), a = P(u + du, s), b = P(u, s + ds)
      const tu = vmul([a[0] - p[0], a[1] - p[1], a[2] - p[2]], Math.sign(du)), ts = vmul([b[0] - p[0], b[1] - p[1], b[2] - p[2]], Math.sign(ds))
      let n = nrm3([tu[1] * ts[2] - tu[2] * ts[1], tu[2] * ts[0] - tu[0] * ts[2], tu[0] * ts[1] - tu[1] * ts[0]])
      if (n[2] < 0) n = vmul(n, -1)
      return n
    }
    for (let i = 0; i < nu; i++)
      for (let j = 0; j < ns; j++) {
        const u0 = i / nu, u1 = (i + 1) / nu, s0 = j / ns, s1 = (j + 1) / ns, uc = (u0 + u1) / 2, sc = (s0 + s1) / 2
        const c: [number, number][] = [[u0, s0], [u1, s0], [u1, s1], [u0, s1]]
        const pts = c.map(([u, s]) => grid[Math.round(u * nu)][Math.round(s * ns)]), ns4 = c.map(([u, s]) => nrmAt(u, s, uc, sc))
        white.tri(pts[0], pts[1], pts[2], undefined, undefined, undefined, [ns4[0], ns4[1], ns4[2]])
        white.tri(pts[0], pts[2], pts[3], undefined, undefined, undefined, [ns4[0], ns4[2], ns4[3]])
      }
    // underside: the same quilt one skin lower in detail, flat bays in low
    const nsu = detail ? 2 * NC : 1, nuu = 2
    const under: V3[][] = []
    for (let i = 0; i <= nuu; i++) under.push(Array.from({ length: nsu + 1 }, (_, j) => bayPt(g, i / nuu, j / nsu, (detail ? topZ(i / nuu, j / nsu) : 0) - SKIN)))
    for (let i = 0; i < nuu; i++) band(beige, under[i], under[i + 1], () => [0, 0, -1], false)
    // the edges: fascia outside, a skin edge at the opening
    for (let i = 0; i < nu; i++) {
      const a = bayPt(g, i / nu, 1, 0), b = bayPt(g, (i + 1) / nu, 1, 0)
      face(white, [[a[0], a[1], a[2] - SKIN], [b[0], b[1], b[2] - SKIN], b, a], [a[0] + b[0], a[1] + b[1], 0])
      const c = bayPt(g, i / nu, 0, 0), d = bayPt(g, (i + 1) / nu, 0, 0)
      face(white, [[c[0], c[1], c[2] - SKIN], [d[0], d[1], d[2] - SKIN], d, c], [-c[0] - d[0], -c[1] - d[1], 0])
    }
    if (detail) {
      // the girder on the roof, along the valley
      const pts = Array.from({ length: 5 }, (_, j) => bayPt(g, 0, j / 4, 0.15))
      for (let j = 0; j < 4; j++) bar(steel, pts[j], pts[j + 1], 0.45, 0.3, [0, 0, 1], j === 3)
    }
  }
  // the inner ring truss under the opening's edge (the lights' catwalk)
  {
    const zt = (k: number) => zBase(0) - SKIN
    const r0 = (k: number) => rIn[k] + 0.3, r1 = (k: number) => rIn[k] + 1.6
    band(steel, ring(r0, (k) => zt(k) - 0.05), ring(r0, (k) => zt(k) - 2.6), hintIn)
    if (detail) band(steel, ring(r0, (k) => zt(k) - 2.6), ring(r1, (k) => zt(k) - 2.6), DN)
    if (detail) {
      band(steel, ring(r1, (k) => zt(k) - 2.6), ring(r1, (k) => zt(k) - 0.05), hintOut)
      // the light bar along its inner face
      for (let k = 0; k < NR; k += ST) {
        const k2 = (k + ST) % NR
        const a = at(k, r0(k) - E, 0), b = at(k2, r0(k2) - E, 0)
        const A = vlerp(a, b, 0.15), Bp = vlerp(a, b, 0.85)
        face(win, [[A[0], A[1], zt(k) - 2.2], [Bp[0], Bp[1], zt(k) - 2.2], [Bp[0], Bp[1], zt(k) - 1.6], [A[0], A[1], zt(k) - 1.6]], [-A[0], -A[1], 0])
      }
    }
  }

  // =================================================================== masts, ring, stays
  const mastPt = (g: number, z: number): V3 => {
    const [x, y] = OUT[g], r = Math.hypot(x, y)
    const off = -1.6 + (3.6 * z) / MAST // from 1.6 m inside the edge at the foot to 2 m outside at the top
    return [x * (1 + off / r), y * (1 + off / r), z]
  }
  const RING_Z = Z_OUT - SKIN / 2
  const ringPt = (g: number): V3 => {
    const [x, y] = OUT[g], r = Math.hypot(x, y)
    return [x * (1 + 0.45 / r), y * (1 + 0.45 / r), RING_Z]
  }
  for (let g = 0; g < NG; g++) {
    const m0 = mastPt(g, G), mt = mastPt(g, MAST)
    {
      // a tapering tube (eight sides in detail, four in low), capped on top
      const ns = detail ? 6 : 4, ra = detail ? 0.65 : 0.75, rb = detail ? 0.4 : 0.5
      const ax = nrm3([mt[0] - m0[0], mt[1] - m0[1], mt[2] - m0[2]])
      const u = nrm3([ax[1], -ax[0], 0]), v: V3 = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]]
      const sec = (c: V3, r: number) => Array.from({ length: ns }, (_, i) => { const t = ((i + 0.5) / ns) * Math.PI * 2; return vadd(c, vadd(vmul(u, r * Math.cos(t)), vmul(v, r * Math.sin(t)))) })
      band(steel, sec(m0, ra).map((q) => [q[0], q[1], G] as V3), sec(mt, rb), (q) => { const d = [q[0] - m0[0], q[1] - m0[1], q[2] - m0[2]]; const a = d[0] * ax[0] + d[1] * ax[1] + d[2] * ax[2]; return [d[0] - ax[0] * a, d[1] - ax[1] * a, d[2] - ax[2] * a] as V3 })
      face(steel, sec(mt, rb), ax)
    }
    // the compression ring to the next mast
    const a = ringPt(g), b = ringPt((g + 1) % NG)
    bar(steel, a, b, 1.0, 1.0, [0, 0, 1], false)
    if (detail) {
      // stays from the mast top down to the ring, half-way to each neighbour
      for (const h of [(g + NG - 1) % NG, (g + 1) % NG]) {
        const q = vlerp(ringPt(g), ringPt(h), 0.5)
        bar(steel, vadd(mt, [0, 0, -1.5]), [q[0], q[1], RING_Z + 0.4], 0.35, 0.35, [0, 0, 1], false)
      }
      // a strut from the mast to the top of the stands
      const k = 2 * g
      bar(steel, mastPt(g, 30), at(k, rFac[k] + 0.2, 30.5), 0.5, 0.5, [0, 0, 1], true)
    }
  }
  if (detail) {
    // facade columns and braces in front of the wedge, at every ray
    for (let k = 0; k < NR; k += ST) {
      const k2 = (k + ST) % NR, n = fn(k)
      const a = vadd(at(k, rFac[k], 0), vmul(n, 0.3)), b = vadd(at(k2, rFac[k2], 0), vmul(n, 0.3))
      bar(steel, [a[0], a[1], WEDGE], [a[0], a[1], 29.5], 0.5, 0.5, n, false)
      bar(steel, [a[0], a[1], WEDGE + 0.3], [b[0], b[1], 29.2], 0.25, 0.25, n, true)
      bar(steel, [b[0], b[1], WEDGE + 0.3], [a[0], a[1], 29.2], 0.25, 0.25, n, true)
      // a rail at each concourse slab
      bar(steel, [a[0], a[1], 9.6], [b[0], b[1], 9.6], 0.5, 0.25, [0, 0, 1], false)
      // the raking beam under the upper tier
      const r0 = rFac[k] - 14, r1 = rFac[k]
      bar(steel, at(k, r0 + 0.3, WEDGE - 0.25), at(k, r1 - 0.2, 29.5 - 0.35), 0.4, 0.5, [0, 0, -1], true)
    }
  }

  // Night: the seats and the membrane's underside are lit by the floodlights.
  // (the functions get the finished model's heights, LIFT higher)
  const inside = (p: V3) => Math.hypot(p[0], p[1]) < rayHit(OUT, Math.atan2(p[1], p[0])) - 4.8
  const seats = (p: V3, n: V3) => (n[2] > 0.5 && p[2] < LIFT + U1 + 0.5 && inside(p) ? 0.55 : 0)
  const bowl = (p: V3, n: V3) => (n[2] > 0.5 && p[2] < LIFT + WEDGE - 0.5 ? 0.55 : 0) // the concrete in the bowl, not the steel outside
  const soffit = (p: V3, n: V3) => (n[2] < -0.5 ? 0.5 : 0)
  // from street heights to the model's: y = 0 is the lowest drawn ground
  for (const part of [white, beige, steel, win, blue, grass]) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return [
    { part: white, material: finish('hsv-membrane', 0xedeeec) },
    { part: beige, material: { ...finish('hsv-membrane-under', 0xdccfb3), floodlight: soffit } },
    { part: steel, material: { ...finish('hsv-steel', 0xa3a9af), ...(detail && { floodlight: bowl }) } },
    { part: win, material: { ...PALETTE.window } },
    { part: blue, material: { ...finish('hsv-blue', 0x4a78b8), floodlight: seats } },
    { part: grass, material: { ...finish('hsv-pitch', 0x7fa35c), floodlight: () => 0.6 } },
  ]
}

if (import.meta.main)
  await writeLods('Volksparkstadion', { bearing: BEARING, elevation: 0, height: MAST + LIFT }, [
    { file: 'hamburg-volksparkstadion.glb', parts: build(false), maxTris: 6500, maxBytes: 250_000 },
    { file: 'hamburg-volksparkstadion.detail.glb', parts: build(true), maxTris: 40_000, maxBytes: 1_500_000 },
  ])
