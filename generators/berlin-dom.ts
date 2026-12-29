/**
 * Berliner Dom (Berlin Cathedral), Lustgarten: procedural, CC0-1.0.
 * bun generators/berlin-dom.ts   (writes models/berlin-dom.glb and the
 * detail model models/berlin-dom.detail.glb)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 58.0: the
 * model's north is the building's rear on the Spree (east-north-east), its
 * south the main front on the Lustgarten, its +x the south side on the
 * Schlossplatz (the Tauf- und Traukirche wing), its -x the north side. OSM's
 * long walls run at 58.1 and 148.0 degrees on average, and the front's
 * features (towers, columns, attic blocks) sit 0.6 m east of the rear's
 * about the dome's axis, so the bearing is 58.0 rather than the 58.5 used
 * before. Origin: on the main dome's axis across, and the middle of the
 * outline's box along, 13.401070 52.519120.
 *
 * Ground. y = 0 is the lowest ground under the model: the Spree quay at the
 * rear bay. Mapterhorn (tools/terrain.ts grid) has the Lustgarten in front
 * 3.3-3.6 m higher than that, and the strip right in front of the west wall
 * (the terrace and its flight of steps, which the Humboldtbox photo shows)
 * about 5.5 m. So the whole building stands on a LIFT of Z0 = 5.6 m: its
 * main floor, doors and porticoes start there, on a front terrace with eight
 * steps down to the Lustgarten; below Z0 the walls run plain, with a row of
 * basement windows, down to y = 0. That is what the photos show at the rear
 * ("Berliner Dom, Ostseite"): a basement storey under the rusticated ground
 * floor on the Spree side. All heights below are above the main floor, i.e.
 * Z0 is added to them; the cross stands 98 m over the terrace, about 100 m
 * over the Lustgarten.
 *
 * Identity (from the photos below):
 *  1. The great green copper dome on its tall columned drum, with ribs,
 *     oculi, a ring of angels at its foot, and the gilded lantern cap, ball
 *     and cross (98 m).
 *  2. Four corner towers with copper domes and gilt balls: the two on the
 *     front pavilions broad and tall, the two at the rear smaller.
 *  3. The west front: a great round-arched portal, deep and shadowed, its
 *     sandy mosaic lunette on the back wall, between paired giant columns on tall pedestals, side bays with
 *     single giant columns, pedimented porticoes on the corner pavilions, a
 *     central attic aedicule with angels and a gilt cross, tabernacles over
 *     the column pairs and two small copper domes behind the attic.
 *  4. Grey-brown Silesian sandstone throughout, in a giant order over a
 *     rusticated ground floor, with a balustraded attic, and green copper
 *     roofs over everything.
 *  5. Pediments on the transept fronts either side of the drum; a shallow
 *     curved bay in the middle of the Spree front.
 *
 * Plan: OSM way/313670734 (outline) and its parts: the main body
 * way/438382390 (to 28 m), whose outline gives the front's steps (the arch
 * bay set back to -31.9, the column bays out to -33.4, the side bays at
 * -32.2, the pavilions at -35.0 and 15.5 m wide), the rear wall (31.3, and
 * 32.4 either side of the bay) and the curved rear bay (a segment of radius
 * 10.75 m, 18 m across, 5 m deep); the drum way/438396411 (28-50) and dome
 * way/24044997 (50-75); the lantern way/438418249 (74-82); the front towers
 * way/230017202/203 (28-45, 14.2 m square) with domes way/42349274/275
 * (45-52, 11.5 m across); the rear towers way/438455948/949 (28-33, 9.1 m
 * square) with domes way/438455947/950 (33-37, 7.3 m across); the transept
 * gables way/438396412/413 (28-32); the attic: gable way/230017199
 * (28-33.5), blocks way/230017198/201 (28-32) with stone caps
 * way/438417818/819 (32-33), blocks way/438417815/816 (28-30.5); the giant
 * columns way/438517032-035 (9-25.5) on pedestals way/438517038/039 (to 9)
 * under entablatures way/438517040/041, with small gabled porches in front
 * way/438780226/227 (8.75); the pavilion porticoes way/438780222-225 (front
 * and sides); the north porch way/438517037 (17.5); the south wing
 * way/230353888-895 (15-17 m), its pedimented porch way/230353888.
 *
 * Published (German Wikipedia, "Berliner Dom"): 1894-1905, Julius Carl
 * Raschdorff; today 90 m long and 98 m high (to the cross); the dome and the
 * four tower tops were rebuilt simplified after the war (the lantern
 * restored 2006-08); a ring of 20 copper angels round the dome's foot; a
 * gallery round the dome at 50 m. The Denkmalskirche on the north side was
 * demolished in 1975; the north front is closed by a plain wall with a
 * porch (way/438517037).
 *
 * Heights: OSM's part heights, corrected from photos where they disagree.
 * "Berlin Cathedral from Muehlendammbruecke.jpg" (telephoto, scaled from the
 * dome's OSM width, 38.4 m): the drum from about 29 m, the dome springing
 * at 55 m and rising about 23.5 m (a stilted dome) to the lantern at 79 m;
 * the lantern 8.5 m; ball and cross to 98 m; the front towers' domes 12 m
 * across, reaching about 58 m with their balls at about 60 m; the rear
 * towers' domes about 8.5 m across, topping out near 44 m (the east photo,
 * scaled from the same dome, gives balls at 46-48 m), so the rear towers
 * are drawn 2.5 m taller than OSM's 37 m. Main cornice 24.5-26 m, attic to
 * 28.8 m. "2023 Berliner Dom - Westfassade -- 04" (square on): the great
 * arch 11.6 m wide springing at about 13 m (crown at about 0.77 of the
 * height from terrace to main cornice in both this and the Humboldtbox view), the column pairs at 13.1 m
 * either side of the axis and 4.8 m apart, single giant columns at 18.3 and
 * 24.4 m, the small copper domes at about 20 m out, the cross over the
 * attic aedicule at about 39 m, the pavilion porticoes about 15 m high.
 *
 * Earlier rounds (kept): the portico of free-standing paired columns round
 * the great arch with bronze figures between the pairs; pediments over the
 * windows; aedicules round the drum windows; the bronze statues on the
 * attic, the pavilions, the towers' corners and the 20 angels round the dome
 * as bold robed silhouettes; columns, entablatures and pediments in a
 * lighter carved stone; a bronze cartouche over the arch.
 *
 * This rework (2026-12): the stone lighter (the photos' sunlit sandstone,
 * #9d8e7b-#8b775f, pulled toward the palette), the flat roofs green copper
 * as the view from the Fernsehturm shows (they were dark grey and read as
 * holes from above), the rear curved bay drawn full height with its
 * cornices and copper roof (it was a low dark half-drum), the front towers
 * widened to OSM's 14.2 m with 11.8 m domes (they were 11.6 m and 8.6 m),
 * pediments on every belfry face, the rear towers 9 m square and taller,
 * the front's real setbacks, the arch lowered to the photo's proportions
 * with its muted sandy mosaic lunette, a bronze door in a pale stone surround, the
 * side bays' columned vestibules, the attic tabernacles and small domes,
 * porches on the pedestals and the pavilions' sides, the south wing's
 * pedimented porch, the lift and basement described above.
 *
 * Estimated: the drum's 16 columns as 8 pairs, its 8 big arched windows;
 * the dome's ribs and two rows of oculi (photos show more, finer ribs); the
 * facade bays and window sizes on the sides; the tower belfries' arches; the
 * statues, drawn as simple figures; the depth of the front terrace and its
 * steps. Left out: the mosaics' pictures, reliefs, inscriptions, the side
 * colonnade on the Lustgarten, railings, the skylights on the roofs.
 *
 * Night: the stone is floodlit (`_FLOODLIGHT`), the copper dome lit from
 * below more faintly; windows glow.
 *
 * Photos (evidence, Wikimedia Commons):
 * - "Berliner Dom November 2013.jpg", Arild Vågen, CC BY-SA 3.0 (north side and Spree front)
 *   https://commons.wikimedia.org/wiki/File:Berliner_Dom_November_2013.jpg
 * - "Berliner Dom, Ostseite, 160402, ako.jpg", Ansgar Koreng, CC BY-SA 3.0 de (from the east, camera 52.518993 13.402496)
 *   https://commons.wikimedia.org/wiki/File:Berliner_Dom,_Ostseite,_160402,_ako.jpg
 * - "View from Humboldtbox - Berlin Cathedral.jpg", A.Savin, CC BY-SA 3.0 (front and south side, high)
 *   https://commons.wikimedia.org/wiki/File:View_from_Humboldtbox_-_Berlin_Cathedral.jpg
 * - "2023 Berliner Dom - Westfassade -- 04.jpg", Chainwit., CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:2023_Berliner_Dom_-_Westfassade_--_04.jpg
 * - "Berlin Cathedral from Muehlendammbruecke.jpg", Mathias Krumbholz, CC BY-SA 3.0 (telephoto from the south-east, night)
 *   https://commons.wikimedia.org/wiki/File:Berlin_Cathedral_from_Muehlendammbruecke.jpg
 * - "Berliner Dom (Berlin-Mitte).Laterne.09030066.ajb.jpg", Ajepbah, CC BY-SA 3.0 de (lantern)
 *   https://commons.wikimedia.org/wiki/File:Berliner_Dom_(Berlin-Mitte).Laterne.09030066.ajb.jpg
 * - "Berliner Dom (Berlin-Mitte).Blick vom Fernsehturm.09030066.ajb.jpg", Ajepbah, CC BY-SA 3.0 de
 *   (from above, east: the copper roofs, the rear curved bay, the rear towers)
 *   https://commons.wikimedia.org/wiki/File:Berliner_Dom_(Berlin-Mitte).Blick_vom_Fernsehturm.09030066.ajb.jpg
 * - "Berliner Dom, Westfassade, Nacht, 160309, ako.jpg", Ansgar Koreng, CC BY-SA 3.0 de (night)
 *   https://commons.wikimedia.org/wiki/File:Berliner_Dom,_Westfassade,_Nacht,_160309,_ako.jpg
 * - "Berliner Dom 2015.jpg", Tuxyso, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Berliner_Dom_2015.jpg
 * - "2019 - Berliner Dom an der Spree.jpg", Moahim, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2019_-_Berliner_Dom_an_der_Spree.jpg
 * Look-only: none.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, capPoly, ccw, cornice, prism, save, type XY } from './atl-flatiron-building'
import { archShape, gableRoof, onWall, rectShape } from './atl-tech-tower'
import { lathe, ribbedDome, flat, flatTri } from './berlin-fernsehturm'

const TAU = Math.PI * 2
const BEARING = 58.0
/** The lift: the main floor above the lowest ground (the Spree quay). */
const Z0 = 5.6

type Shape = [number, number][]
/**
 * A carved frame round an opening `w` wide from z0, arched from zs (or flat
 * topped at zs): sill, jambs and the arch band or lintel, as separate pieces
 * so none of it lies under the opening's own panel (no z-fighting).
 */
function frameShapes(s: number, w: number, z0: number, zs: number, bd: number, arch = true, seg = 8): Shape[] {
  const r = w / 2
  const out: Shape[] = [
    rectShape(s - r - bd, s + r + bd, z0 - bd, z0),
    rectShape(s - r - bd, s - r, z0, zs),
    rectShape(s + r, s + r + bd, z0, zs),
  ]
  if (!arch) out.push(rectShape(s - r - bd, s + r + bd, zs, zs + bd))
  else for (let i = 0; i < seg; i++) {
    const a0 = (i / seg) * Math.PI, a1 = ((i + 1) / seg) * Math.PI
    out.push([[s + r * Math.cos(a0), zs + r * Math.sin(a0)], [s + (r + bd) * Math.cos(a0), zs + (r + bd) * Math.sin(a0)], [s + (r + bd) * Math.cos(a1), zs + (r + bd) * Math.sin(a1)], [s + r * Math.cos(a1), zs + r * Math.sin(a1)]])
  }
  return out
}
/** A ring round a round window of radius `rr`. */
function ringShapes(s: number, zc: number, rr: number, bd: number, seg = 12): Shape[] {
  return Array.from({ length: seg }, (_, i) => {
    const a0 = (i / seg) * TAU, a1 = ((i + 1) / seg) * TAU
    return [[s + rr * Math.cos(a0), zc + rr * Math.sin(a0)], [s + (rr + bd) * Math.cos(a0), zc + (rr + bd) * Math.sin(a0)], [s + (rr + bd) * Math.cos(a1), zc + (rr + bd) * Math.sin(a1)], [s + rr * Math.cos(a1), zc + rr * Math.sin(a1)]] as Shape
  })
}
const onWallAll = (p: Part, a: XY, b: XY, shapes: Shape[], out: number) => { for (const sh of shapes) onWall(p, a, b, sh, out) }

async function build(low: boolean) {
  const stone = new Part(), copper = new Part(), gold = new Part(), win = new Part()
  const light = new Part() // columns, entablatures, pediments: the cleaner, lighter carved stone
  const dark = new Part() // bronze doors and deep shadowed recesses
  const roof = copper // the flat roofs are copper too (view from the Fernsehturm)
  const K = low ? 16 : 40 // segments round the main dome

  // ── Plan ──
  const BX = 30.3, REAR = 31.3, REARC = 32.4
  const FA = -31.9, FP = -33.4, FS = -32.2, FPAV = -35.0 // the front's steps
  const PAV0 = 24.9, PAV1 = 41.75, PAVB = -19.0 // pavilions, |x| and their back
  const ROOF = 28, CORN = 24.5
  const FT: XY[] = [[-33.2, -26.7], [33.2, -26.7]] // front towers' centres
  const RT: XY[] = [[-28.3, 27.6], [28.3, 27.6]]   // rear towers'
  const RB = { x0: 23.8, x1: 34.2, y0: 22.7, y1: 33.1 } // rear towers' bases (+x side)
  const DC: XY = [0, 3.7]                          // the dome's axis
  const PC = 33.3                                  // pavilion fronts' centres, |x|
  const rings: XY[][] = [] // footprints, for the base course

  /** A block with the body's cornice and attic. */
  function block(ring: XY[], h = ROOF) {
    ring = ccw(ring)
    rings.push(ring)
    prism(stone, ring, 0, h, roof, 0)
    cornice(light, ring, CORN, 1.5, 0.7, null)
    cornice(stone, ring, h - 0.2, 1.0, 0.35, roof)
    // ground-floor rustication line (detail model)
    if (!low) cornice(stone, ring, 8.6, 0.6, 0.3, null)
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const mirror = (r: XY[]): XY[] => r.map(([x, y]) => [-x, y] as XY).reverse()

  // Main body with the front's setbacks and the rear wall.
  block([
    [-PAV0, FS], [-17.5, FS], [-17.5, FP], [-7.8, FP], [-7.8, FA], [7.8, FA], [7.8, FP], [17.5, FP], [17.5, FS], [PAV0, FS],
    [PAV0, PAVB - 0.5], [BX, PAVB - 0.5], [BX, REAR], [13, REAR], [13, REARC], [-13, REARC], [-13, REAR], [-BX, REAR], [-BX, PAVB - 0.5], [-PAV0, PAVB - 0.5],
  ])
  // Front pavilions (under the front towers) and the rear towers' bases.
  const pav = (s: number) => (s > 0 ? rect(PAV0, PAV1, FPAV, PAVB) : mirror(rect(PAV0, PAV1, FPAV, PAVB)))
  for (const s of [-1, 1]) block(pav(s))
  for (const s of [-1, 1]) block(s > 0 ? rect(RB.x0, RB.x1, RB.y0, RB.y1) : mirror(rect(RB.x0, RB.x1, RB.y0, RB.y1)))
  // The curved bay in the middle of the Spree front: a segment of radius
  // 10.75 m about (0, 26.6), 18 m across and 5 m deep, full height.
  const BAY_R = 10.75, BAY_C: XY = [0, 26.6], BAY_A = Math.asin(9.05 / BAY_R)
  const bayN = low ? 6 : 12
  const bayPt = (k: number): XY => {
    const a = Math.PI / 2 - BAY_A + (k / bayN) * 2 * BAY_A
    return [BAY_C[0] + BAY_R * Math.cos(a), BAY_C[1] + BAY_R * Math.sin(a)]
  }
  {
    const ring: XY[] = [[-9.05, REAR], [9.05, REAR]]
    for (let k = 0; k <= bayN; k++) ring.push(bayPt(k))
    // the first and last arc points lie on the chord at y 32.4
    block(ring)
  }
  // The south wing (15-17 m) and the north porch (17.5 m).
  for (const [x0, x1, y0, y1, h] of [[BX, 44.0, -6.9, 15.2, 17], [BX, 38.9, -17.7, -6.9, 15], [BX, 38.7, 15.2, 23.3, 15]] as number[][]) {
    const r = ccw(rect(x0, x1, y0, y1))
    rings.push(r)
    prism(stone, r, 0, h, roof, 0.3)
    cornice(stone, r, h - 1.2, 1.0, 0.4, null)
  }
  // the wing's pedimented porch to the south (way/230353888)
  {
    const r = ccw(rect(43.6, 45.8, -3.9, 12.2))
    rings.push(r)
    prism(stone, r, 0, 12.6, null, 0)
    gableRoof(roof, light, 43.6, 45.8 + 0.3, -3.9, 12.2, 12.6, 15, 'x', 0.3, 0.3)
    // its door, the windows either side, and pilasters (photo from the Muehlendammbruecke)
    const A: XY = [45.8, -3.9], B: XY = [45.8, 12.2]
    onWall(light, A, B, rectShape(6.0, 10.1, 0, 8.4), 0.05)
    onWall(dark, A, B, rectShape(6.9, 9.2, 0, 5.4), 0.1)
    onWall(win, A, B, archShape(8.05, 2.3, 5.8, 5.8, 6), 0.1)
    for (const s0 of [2.6, 13.5]) onWall(win, A, B, archShape(s0, 1.8, 3.2, 8.6, low ? 4 : 8), 0.05)
    for (const s0 of [0.6, 5.2, 10.9, 15.5]) onWall(light, A, B, rectShape(s0 - 0.45, s0 + 0.45, 0, 12.4), 0.2)
  }
  {
    const r = ccw(rect(-33.6, -BX, -2.6, 8.5))
    rings.push(r)
    prism(stone, r, 0, 15, null, 0)
    gableRoof(roof, stone, -33.6, -BX + 0.5, -2.6, 8.5, 15, 17.5, 'y', 0.3, 0.3)
  }

  // ── Facade windows: ground floor and main floor, bays of about 5.6 m ──
  function facade(a: XY, b: XY, opts: { skip?: (s: number) => boolean; basement?: boolean; wing?: boolean; rich?: boolean } = {}) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const bays = Math.max(1, Math.round((L - 2) / 5.6)), w = (L - 2) / bays
    const rich = opts.rich && !low
    // the Spree front (detail): a light string course over the ground floor
    if (rich) onWall(light, a, b, rectShape(0, L, 9.3, 10.0), 0.08)
    for (let k = 0; k < bays; k++) {
      const s = 1 + (k + 0.5) * w
      if (opts.skip?.(s)) continue
      if (opts.wing) {
        // the low south wing: two storeys under its 14-16 m cornice
        onWall(win, a, b, rectShape(s - 0.8, s + 0.8, 2.6, 5.8), 0.05)
        onWall(win, a, b, archShape(s, 1.8, 7.8, 11.2, 8), 0.05)
        onWallAll(light, a, b, frameShapes(s, 1.8, 7.8, 11.2, 0.35), 0.04)
        continue
      }
      onWall(win, a, b, rectShape(s - 0.9, s + 0.9, 3.0, 6.6), 0.05)
      onWall(win, a, b, archShape(s, 2.0, 11.0, 17.6, low ? 4 : 8), 0.05)
      if (opts.basement === true) onWall(win, a, b, rectShape(s - 0.7, s + 0.7, 1.0 - Z0, 2.6 - Z0), 0.05)
      if (!low) {
        // carved surrounds: an arched frame with a keystone, a framed ground window
        onWallAll(light, a, b, frameShapes(s, 2.0, 11.0, 17.6, 0.4), 0.04)
        onWall(light, a, b, rectShape(s - 0.25, s + 0.25, 18.4, 19.3), 0.09)
        onWallAll(light, a, b, frameShapes(s, 1.8, 3.0, 6.6, 0.3, false), 0.04)
        onWall(light, a, b, rectShape(s - 1.35, s + 1.35, 10.2, 10.6), 0.07)
        // a pale stone pediment band over the main-floor window (a hood on the Spree front)
        onWall(rich ? light : stone, a, b, rectShape(s - 1.5, s + 1.5, 19.4, 20.1), 0.25)
        if (rich) onWall(light, a, b, [[s - 1.6, 20.1], [s + 1.6, 20.1], [s, 21.0]], 0.25)
        onWall(win, a, b, rectShape(s - 0.6, s + 0.6, 21.3, 23.3), 0.05)
      }
      // pilasters between bays (the giant order)
      if (k < bays - 1) onWall(rich ? light : stone, a, b, rectShape(s + w / 2 - 0.55, s + w / 2 + 0.55, 9.2, CORN), 0.3)
    }
  }
  // Each wall runs with the outside on its right.
  facade([-BX, RB.y0], [-BX, 8.5])
  facade([-BX, -2.6], [-BX, PAVB - 0.5])
  facade([BX, PAVB - 0.5], [BX, -17.7], { basement: false })
  // the Spree front, either side of the curved bay
  facade([RB.x0, REAR], [13, REAR], { basement: true, rich: true })
  facade([-13, REAR], [-RB.x0, REAR], { basement: true, rich: true })
  if (!low) { facade([13, REARC], [9.05, REARC], { basement: true, rich: true }); facade([-9.05, REARC], [-13, REARC], { basement: true, rich: true }) }
  for (const s of [-1, 1]) {
    // the pavilions' outer sides, either side of their porticoes
    const x = s * PAV1
    if (s > 0) { facade([x, FPAV], [x, -31.2], { basement: false }); facade([x, -20.8], [x, PAVB], { basement: false }) }
    else { facade([x, PAVB], [x, -20.8], { basement: false }); facade([x, -31.2], [x, FPAV], { basement: false }) }
    // the rear towers' bases: the Spree face and the outer side
    const x0 = s * RB.x0, x1 = s * RB.x1
    if (low) continue
    if (s > 0) { facade([x1, RB.y1], [x0, RB.y1], { basement: true, rich: true }); facade([x1, RB.y0], [x1, RB.y1]) }
    else { facade([x0, RB.y1], [x1, RB.y1], { basement: true, rich: true }); facade([x1, RB.y1], [x1, RB.y0]) }
  }
  // South wing windows
  if (!low) for (const [a, b] of [[[44.0, -6.9], [44.0, -3.9]], [[38.9, -17.7], [38.9, -6.9]], [[38.7, 15.2], [38.7, 23.3]], [[44.0, 12.2], [44.0, 15.2]]] as [XY, XY][]) facade(a, b, { wing: true })

  // The curved bay's windows: two tall windows over doors, two oculi, and
  // pilasters between (photos from the east and from the Fernsehturm).
  {
    const onBay = (k: number, pts: [number, number][], p: Part, out: number) => {
      const A = bayPt(k), B = bayPt(k + 1)
      // the arc runs anticlockwise (right to left seen from outside), so the outside is on the right going A → B
      const L = Math.hypot(A[0] - B[0], A[1] - B[1])
      onWall(p, A, B, pts.map(([s, z]) => [s + L / 2, z] as [number, number]), out)
    }
    const kw = low ? [1, 4] : [3, 8]
    for (const k of kw) {
      onBay(k, rectShape(-1.1, 1.1, 2.0, 9.2), win, 0.05)
      onBay(k, rectShape(-0.6, 0.6, 1.0 - Z0, 2.6 - Z0), win, 0.05)
      const oc: [number, number][] = Array.from({ length: low ? 6 : 10 }, (_, i) => [1.1 * Math.cos((i / (low ? 6 : 10)) * TAU), 14.6 + 1.1 * Math.sin((i / (low ? 6 : 10)) * TAU)])
      onBay(k, oc, win, 0.05)
      if (!low) {
        for (const sh of frameShapes(0, 2.2, 2.0, 9.2, 0.5, false)) onBay(k, sh, light, 0.04)
        for (const sh of ringShapes(0, 14.6, 1.1, 0.55, 10)) onBay(k, sh, light, 0.04)
        onBay(k, rectShape(-0.9, 0.9, 18.2, 22.0), win, 0.05)
      }
    }
    for (const k of low ? [0, 3, 5] : [1, 6, 11]) onBay(k, rectShape(-0.6, 0.6, 9.2, CORN), low ? stone : light, 0.3)
    if (!low) for (let k = 0; k < bayN; k++) onBay(k, rectShape(-1.5, 1.5, 9.3, 10.0), light, 0.08)
  }

  // ── The west front ──
  {
    // The arch bay: the great portal, deep, with the mosaic lunette in sandy stone.
    const a: XY = [-7.8, FA], b: XY = [7.8, FA], m = 7.8
    const SPR = 13.0 // the arch's springing: crown at 18.8, about 0.77 of the main cornice (photos)
    onWall(light, a, b, archShape(m, 13.6, 0.0, SPR, low ? 10 : 14), 0.12)
    onWall(dark, a, b, archShape(m, 11.6, 0.0, SPR, low ? 10 : 14), 0.2)
    // the mosaic on the back wall of the shadowed arch: muted sandy stone
    onWall(stone, a, b, archShape(m, 10.6, SPR, SPR, low ? 8 : 12), 0.26)
    // the inner portal: a pale surround, bronze doors and a glazed fanlight
    onWall(light, a, b, rectShape(m - 3.3, m + 3.3, 0.0, 9.6), 0.26)
    onWall(dark, a, b, rectShape(m - 2.3, m + 2.3, 0.0, 6.2), 0.32)
    onWall(win, a, b, archShape(m, 4.6, 6.6, 6.6, low ? 6 : 8), 0.32)
    if (!low) {
      // small columns flanking the inner portal, and its cornice
      for (const dx of [-4.2, 4.2]) lathe([[0.42, 0], [0.42, 9.2], [0.55, 9.6], [0, 9.6]], () => light, 10, 40, [dx, FA - 0.7])
      box(light, -5.0, 5.0, FA - 1.3, FA, 9.6, 10.3, light, 0.1)
    }
    // The cartouche over the great arch: a bronze shield in a pale frame.
    const oval = (rx: number, rz: number, zc: number, n: number): [number, number][] =>
      Array.from({ length: n }, (_, k) => [m + rx * Math.cos((k / n) * TAU), zc + rz * Math.sin((k / n) * TAU)] as [number, number])
    onWall(light, a, b, oval(3.4, 1.85, 22.25, low ? 8 : 16), 0.12)
    onWall(copper, a, b, oval(2.8, 1.45, 22.25, low ? 8 : 16), 0.3)
  }
  // The column bays: the paired giant columns on their pedestals, standing
  // free in front of the wall, with projecting entablature blocks.
  const column = (c: XY, z0: number, z1: number, r: number, seg = low ? (r < 0.7 ? 4 : 5) : 12) => {
    if (low) lathe([[r, z0], [r, z1 - 0.7], [r * 1.3, z1], [0, z1]], () => light, seg, 40, c, Math.PI / 6)
    else {
      // base, shaft, flared Corinthian capital and a square abacus
      lathe([[r * 1.3, z0], [r * 1.3, z0 + 0.6], [r, z0 + 0.9], [r, z1 - 1.4], [r * 1.12, z1 - 1.0], [r * 1.4, z1 - 0.35], [r * 1.4, z1 - 0.3], [0, z1 - 0.3]], () => light, seg, 40, c)
      box(light, c[0] - r * 1.5, c[0] + r * 1.5, c[1] - r * 1.5, c[1] + r * 1.5, z1 - 0.3, z1, null, 0)
    }
  }
  for (const side of [-1, 1]) {
    const cx = side * 13.1
    const a: XY = [side < 0 ? -17.5 : 7.8, FP], b: XY = [side < 0 ? -7.8 : 17.5, FP], m = cx - a[0]
    box(light, cx - 4.05, cx + 4.05, FP - 2.9, FP, 0, 9, light, low ? 0 : 0.3)
    box(light, cx - 4.4, cx + 4.4, FP - 3.2, FP, 25.0, 27.9, light, low ? 0 : 0.3)
    for (const dx of [-2.4, 2.4]) column([cx + dx, FP - 1.6], 9, 25, 0.9)
    // a window between the pair and the pilasters behind them on the wall
    onWall(win, a, b, archShape(m, 1.8, 13.2, 16.8, low ? 4 : 8), 0.05)
    if (!low) {
      for (const dx of [-2.4, 2.4]) onWall(stone, a, b, rectShape(m + dx - 0.7, m + dx + 0.7, 9, 25), 0.3)
      onWallAll(light, a, b, frameShapes(m, 1.8, 13.2, 16.8, 0.35), 0.04)
    }
    // the small gabled porch on the pedestal's front (way/438780226/227)
    box(light, cx - 2.25, cx + 2.25, FP - 3.7, FP - 2.9, 0, 7.5, null, 0)
    gableRoof(roof, light, cx - 2.25, cx + 2.25, FP - 3.7, FP - 2.9, 7.5, 8.75, 'y', 0.2, 0.1)
    onWall(dark, [cx - 2.25, FP - 3.7], [cx + 2.25, FP - 3.7], archShape(2.25, 2.0, 0, 5.2, low ? 4 : 8), 0.05)
  }
  // The side bays: single giant columns either side, a columned vestibule
  // on the ground floor and an arched window with a pediment above.
  for (const side of [-1, 1]) {
    const a: XY = [side < 0 ? -PAV0 : 17.5, FS], b: XY = [side < 0 ? -17.5 : PAV0, FS]
    const s0 = (x: number) => (x - a[0]) // wall coordinate of an x
    for (const x of [side * 18.3, side * 24.3]) {
      box(light, x - 1.0, x + 1.0, FS - 1.5, FS, 0, 9, low ? null : light, low ? 0 : 0.1)
      box(light, x - 1.2, x + 1.2, FS - 1.7, FS, 25.0, 27.4, light, low ? 0 : 0.15)
      column([x, FS - 0.75], 9, 25, 0.65)
    }
    const xm = side * 21.3, m = s0(xm)
    // the vestibule: a deep opening behind two small columns
    onWall(dark, a, b, rectShape(m - 1.8, m + 1.8, 0.0, 7.8), 0.05)
    onWall(light, a, b, rectShape(m - 2.0, m + 2.0, 7.8, 8.6), 0.08)
    if (low) for (const dx of [-0.6, 0.6]) onWall(light, a, b, rectShape(m + dx - 0.25, m + dx + 0.25, 0.0, 7.8), 0.1)
    else for (const dx of [-0.65, 0.65]) lathe([[0.3, 0], [0.3, 7.5], [0.42, 7.8], [0, 7.8]], () => light, 8, 40, [xm + dx, FS - 0.45])
    // main-floor window, its frame and pediment
    onWall(win, a, b, archShape(m, 2.8, 12.6, 16.4, low ? 4 : 8), 0.05)
    onWallAll(light, a, b, frameShapes(m, 2.8, 12.6, 16.4, 0.4, true, low ? 4 : 8), 0.04)
    const x = a[0] + m
    box(light, x - 2.0, x + 2.0, FS - 0.8, FS, 18.3, 18.8, null, 0)
    gableRoof(light, light, x - 2.0, x + 2.0, FS - 0.8, FS, 18.8, 20.0, 'y', 0.15, 0.05)
    if (!low) onWall(win, a, b, rectShape(m - 0.8, m + 0.8, 21.0, 22.8), 0.05)
  }
  // The corner pavilions: column pairs at their corners on pedestals, a
  // pedimented portico in the middle at the tower's axis, an arched window
  // over it, and porticoes on their outer sides (way/438780222-225).
  /** A portico of two columns on a wall, `axis` 'y' facing -y, 'x' facing ±x. */
  const portico = (cx: number, cy: number, w: number, d: number, face: 'front' | 'east' | 'west') => {
    const zE = 12.0, zP = 15.0
    if (face === 'front') {
      const y0 = cy - d, y1 = cy
      if (low) box(light, cx - w, cx + w, y0, y1, 0, zE, null, 0)
      else {
        box(light, cx - w, cx + w, y1 - 0.4, y1, 0, zE, null, 0)
        for (const dx of [-w + 0.55, w - 0.55]) column([cx + dx, y0 + 0.55], 0, zE, 0.45, 10)
      }
      box(light, cx - w - 0.2, cx + w + 0.2, y0 - 0.2, y1, zE, zE + 0.8, null, 0)
      gableRoof(roof, light, cx - w - 0.2, cx + w + 0.2, y0 - 0.2, y1, zE + 0.8, zP, 'y', 0.15, 0.05)
      onWall(dark, [cx - w, low ? y0 : y1 - 0.4], [cx + w, low ? y0 : y1 - 0.4], rectShape(w - 1.3, w + 1.3, 0, 6.0), 0.05)
      onWall(win, [cx - w, low ? y0 : y1 - 0.4], [cx + w, low ? y0 : y1 - 0.4], archShape(w, 2.6, 6.4, 6.4, 6), 0.05)
    } else {
      const sgn = face === 'east' ? 1 : -1
      const x0 = cx, x1 = cx + sgn * d
      const xa = Math.min(x0, x1), xb = Math.max(x0, x1)
      if (low) box(light, xa, xb, cy - w, cy + w, 0, zE, null, 0)
      else {
        box(light, sgn > 0 ? x0 : x0 - 0.4, sgn > 0 ? x0 + 0.4 : x0, cy - w, cy + w, 0, zE, null, 0)
        for (const dy of [-w + 0.55, w - 0.55]) column([x1 - sgn * 0.55, cy + dy], 0, zE, 0.45, 10)
      }
      box(light, xa - (sgn < 0 ? 0.2 : 0), xb + (sgn > 0 ? 0.2 : 0), cy - w - 0.2, cy + w + 0.2, zE, zE + 0.8, null, 0)
      gableRoof(roof, light, xa - (sgn < 0 ? 0.2 : 0), xb + (sgn > 0 ? 0.2 : 0), cy - w - 0.2, cy + w + 0.2, zE + 0.8, zP, 'x', 0.15, 0.05)
      const wx = low ? x1 : x0 + sgn * 0.4
      const A: XY = sgn > 0 ? [wx, cy - w] : [wx, cy + w], B: XY = sgn > 0 ? [wx, cy + w] : [wx, cy - w]
      onWall(dark, A, B, rectShape(w - 1.3, w + 1.3, 0, 6.0), 0.05)
      onWall(win, A, B, archShape(w, 2.6, 6.4, 6.4, 6), 0.05)
    }
  }
  for (const side of [-1, 1]) {
    const pc = side * PC, fy = FPAV
    const a: XY = [side < 0 ? -PAV1 : PAV0, fy], b: XY = [side < 0 ? -PAV0 : PAV1, fy]
    for (const pr of [-1, 1]) {
      const px = pc + pr * 6.0
      box(light, px - 2.0, px + 2.0, fy - 1.6, fy, 0, 9, light, low ? 0 : 0.2)
      box(light, px - 2.2, px + 2.2, fy - 1.8, fy, 25.0, 27.6, light, low ? 0 : 0.2)
      for (const dx of [-1.15, 1.15]) column([px + dx, fy - 0.8], 9, 25, 0.55)
      if (!low) onWall(win, a, b, archShape(px - a[0], 1.6, 12.6, 16.2, 8), 0.05)
    }
    const tx = FT[side < 0 ? 0 : 1][0]
    portico(tx, fy, 3.8, 1.2, 'front')
    // the window over the portico, its frame and pediment
    const m = tx - a[0]
    onWall(win, a, b, archShape(m, 2.6, 16.6, 19.6, low ? 4 : 8), 0.05)
    if (!low) {
      onWallAll(light, a, b, frameShapes(m, 2.6, 16.6, 19.6, 0.4), 0.04)
      onWall(win, a, b, rectShape(m - 0.8, m + 0.8, 21.6, 23.2), 0.05)
    }
    // the portico on the pavilion's outer side
    portico(side * PAV1, -26.0, 3.8, 1.2, side > 0 ? 'east' : 'west')
  }
  // The attic over the front: the central aedicule with its segmental
  // pediment (way/230017199), an angel group and the gilt cross; the
  // inscription blocks either side (way/438417815/816); the tabernacles over
  // the column pairs (way/230017198/201) with their stone caps
  // (way/438417818/819); the two small copper domes behind the attic.
  box(stone, -4.2, 4.2, -32.7, -29.3, ROOF, 32.0, stone, 0.25)
  gableRoof(roof, light, -4.5, 4.5, -32.9, -29.3, 32.0, 33.5, 'y', 0.3, 0.2)
  onWall(dark, [-4.2, -32.7], [4.2, -32.7], archShape(4.2, 2.6, 28.6, 30.4, low ? 4 : 8), 0.05)
  for (const s of [-1, 1]) {
    box(stone, s < 0 ? -10.4 : 4.2, s < 0 ? -4.2 : 10.4, -32.0, -30.4, ROOF, 30.5, stone, 0.2)
    if (!low) onWall(dark, [s < 0 ? -10.4 : 4.2, -32.0], [s < 0 ? -4.2 : 10.4, -32.0], rectShape(0.9, 5.3, 28.9, 30.1), 0.04)
    const cx = s * 13.0
    box(stone, cx - 2.3, cx + 2.3, -33.3, -29.4, ROOF, 32.0, stone, 0.2)
    box(light, cx - 2.6, cx + 2.6, -33.6, -29.1, 32.0, 32.6, light, 0.15)
    lathe(low ? [[1.6, 32.6], [1.1, 33.9], [0.2, 34.6], [0, 35.4]] : [[1.6, 32.6], [1.55, 33.2], [1.1, 33.9], [0.5, 34.3], [0.12, 34.6], [0.12, 35.6], [0, 35.6]], () => light, low ? 6 : 10, 50, [cx, -31.35])
    if (!low) onWall(dark, [cx - 2.3, -33.3], [cx + 2.3, -33.3], archShape(2.3, 1.6, 28.6, 30.6, 8), 0.04)
    // the small copper dome behind the attic
    const dc: XY = [s * 20.0, -29.0]
    lathe(low ? [[2.4, ROOF], [2.4, 30.3]] : [[2.4, ROOF], [2.4, 30.0], [2.7, 30.3], [2.5, 30.3]], () => stone, low ? 8 : 16, 30, dc)
    lathe(low ? [[2.5, 30.3], [2.0, 31.9], [0.5, 33.0], [0, 33.4]] : [[2.5, 30.3], [2.4, 31.0], [2.0, 31.8], [1.2, 32.5], [0.4, 32.8], [0.4, 33.4], [0, 33.4]], () => copper, low ? 8 : 16, 50, dc)
    const S: [number, number][] = []
    for (let i = 0; i <= 4; i++) { const an = -Math.PI / 2 + (i / 4) * Math.PI; S.push([Math.max(0.001, 0.35 * Math.cos(an)), 33.75 + 0.35 * Math.sin(an)]) }
    lathe(S, () => gold, low ? 4 : 6, 50, dc)
  }
  // the cross over the aedicule
  lathe([[0.22, 33.4], [0.22, 39.0], [0, 39.0]], () => gold, low ? 4 : 6, 40, [0, -31.1])
  box(gold, -1.0, 1.0, -31.3, -30.9, 37.4, 37.9, null, 0)
  // Transept pediments either side of the drum (way/438396412/413).
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -BX - 0.5 : 18.5, x1 = side < 0 ? -18.5 : BX + 0.5
    box(stone, Math.min(x0, x1), Math.max(x0, x1), -6.8, 14.8, ROOF, 29.6, null, 0)
    gableRoof(roof, stone, Math.min(x0, x1), Math.max(x0, x1), -6.8, 14.8, 29.6, 33, 'x', 0.3, 0.4)
  }

  // ── The drum ──
  const DR = 17.6, D0 = ROOF, D1 = 48.5, ATT1 = 54.2
  lathe([[22.2, D0], [22.2, D0 + 2.6], [DR - 0.15, D0 + 2.6]], (b) => (b === 1 ? roof : stone), K, 20, DC)
  lathe([[DR, D0 + 2.6], [DR, D1]], () => stone, K, 50, DC, Math.PI / K)
  // entablature, attic with the gallery, and the ring the angels sit on
  if (low) lathe([[DR, D1], [20.6, D1 + 0.6], [20.6, D1 + 2.4], [18.6, D1 + 2.4], [18.6, ATT1], [17.9, ATT1]], (b) => (b === 2 ? roof : stone), K, 20, DC)
  else lathe([[DR, D1], [20.6, D1 + 0.6], [20.6, D1 + 2.2], [19.8, D1 + 2.4], [18.6, D1 + 2.4], [18.6, ATT1 - 0.6], [19.2, ATT1 - 0.3], [19.2, ATT1], [17.9, ATT1]], (b) => (b === 3 ? roof : stone), K, 20, DC)
  // 8 pairs of columns round the drum, with the big arched windows between.
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * TAU
    if (low) {
      // the pair as one block, turned to the drum
      const d: XY = [Math.cos(a), Math.sin(a)], t: XY = [-Math.sin(a), Math.cos(a)]
      const q = (u: number, v: number): XY => [DC[0] + d[0] * (19.6 + v) + t[0] * u, DC[1] + d[1] * (19.6 + v) + t[1] * u]
      prism(light, ccw([q(-2.2, -0.7), q(2.2, -0.7), q(2.2, 0.7), q(-2.2, 0.7)]), D0 + 2.6, D1 + 0.4, null, 0)
    }
    if (!low) for (const da of [-0.075, 0.075]) {
      const c: XY = [DC[0] + 19.6 * Math.cos(a + da), DC[1] + 19.6 * Math.sin(a + da)]
       lathe([[0.95, D0 + 2.6], [0.95, D0 + 3.3], [0.72, D0 + 3.6], [0.72, D1 - 0.8], [0.95, D1 - 0.3], [0.95, D1 + 0.6], [0, D1 + 0.6]], () => light, 10, 40, c)
    }
    // The window in the bay between this pair and the next.
    const b = ((i + 1) / 8) * TAU
    const d: XY = [Math.cos(b), Math.sin(b)], t: XY = [-Math.sin(b), Math.cos(b)]
    const P = (s: number, z: number): V3 => [DC[0] + d[0] * (DR + 0.05) + t[0] * s, DC[1] + d[1] * (DR + 0.05) + t[1] * s, z]
    const arch = archShape(0, 4.4, 34.0, 43.0, low ? 4 : 8)
    const q = arch.map(([s, z]) => P(s, z))
    for (let k = 1; k < q.length - 1; k++) flatTri(win, q[0], q[k], q[k + 1], [d[0], d[1], 0])
    // The aedicule round the window: pilasters either side and a pediment.
    const out = (s: number, z: number, o: number): V3 => [DC[0] + d[0] * (DR + o) + t[0] * s, DC[1] + d[1] * (DR + o) + t[1] * s, z]
    const nd: V3 = [d[0], d[1], 0], nt: V3 = [t[0], t[1], 0]
    for (const sgn of [-1, 1]) {
      const s0 = sgn * 2.7, s1 = sgn * 3.4
      flat(stone, [out(s0, 33.4, 0.45), out(s1, 33.4, 0.45), out(s1, 45.6, 0.45), out(s0, 45.6, 0.45)], nd)
      // both sides of the pilaster (from behind the drum's curve too)
      const lo = Math.min(s0, s1), hi = Math.max(s0, s1)
      if (!low || sgn < 0) flat(stone, [out(lo, 33.4, -0.4), out(lo, 33.4, 0.45), out(lo, 45.6, 0.45), out(lo, 45.6, -0.4)], [-t[0], -t[1], 0])
      if (!low || sgn > 0) flat(stone, [out(hi, 33.4, -0.4), out(hi, 33.4, 0.45), out(hi, 45.6, 0.45), out(hi, 45.6, -0.4)], nt)
    }
    {
      const z0 = 45.6, zt = 47.8, o = 0.7, w2 = 3.7
      const A = out(-w2, z0, o), B = out(w2, z0, o), C = out(0, zt, o)
      flatTri(light, A, B, C, nd)
      const A0 = out(-w2, z0, 0), B0 = out(w2, z0, 0), C0 = out(0, zt, 0)
      flat(light, [A, C, C0, A0], [-t[0] * 0.6, -t[1] * 0.6, 0.8])
      flat(light, [C, B, B0, C0], [t[0] * 0.6, t[1] * 0.6, 0.8])
      if (!low) {
        flat(light, [A0, B0, B, A], [0, 0, -1])
        // the back, behind which the drum curves away
        const Ab = out(-w2, z0, -0.5), Bb = out(w2, z0, -0.5), Cb = out(0, zt, -0.5)
        flatTri(light, Ab, Bb, Cb, [-d[0], -d[1], 0])
        flat(light, [A0, C0, Cb, Ab], [-t[0] * 0.6, -t[1] * 0.6, 0.8])
        flat(light, [C0, B0, Bb, Cb], [t[0] * 0.6, t[1] * 0.6, 0.8])
      }
    }
    // attic windows and, in the detail model, the drum's base-storey windows
    const ring = (rr: number, s0: number, s1: number, z0: number, z1: number) => rectShape(s0, s1, z0, z1).map(([s, z]) => [DC[0] + d[0] * rr + t[0] * s, DC[1] + d[1] * rr + t[1] * s, z] as V3)
    if (!low) {
      const q2 = ring(18.65, -1.4, 1.4, 51.4, 53.2)
      flatTri(win, q2[0], q2[1], q2[2], [d[0], d[1], 0]); flatTri(win, q2[0], q2[2], q2[3], [d[0], d[1], 0])
    }
  }

  // ── The main dome: stilted, ribbed, with oculi ──
  const DOME: [number, number][] = [[18.0, ATT1], [17.9, 57.5], [17.3, 61.5], [15.9, 65.8], [13.6, 70.0], [10.3, 74.0], [6.6, 77.2], [3.9, 78.8]]
  ribbedDome(copper, copper, DOME, K, low ? 10 : 24, low ? 1.6 : 0.9, low ? 0.45 : 0.3, DC, 0, DOME.length - (low ? 2 : 1), Math.PI / (low ? 10 : 24))
  lathe([[3.9, 78.8], [0, 78.8]], () => copper, 12, 40, DC)
  // Oculi: two rows, dark, in bulging copper frames.
  {
    const rows: [number, number, number][] = low ? [[17.55, 59.2, 0.95]] : [[17.55, 59.2, 0.95], [12.9, 70.8, 0.7]]
    const nPer = low ? 12 : 24
    for (const [r, z, rad] of rows) {
      for (let i = 0; i < nPer; i++) {
        const a = (i / nPer) * TAU
        const d: XY = [Math.cos(a), Math.sin(a)], t: XY = [-Math.sin(a), Math.cos(a)]
        const slope = z > 65 ? 0.6 : 0.15 // lean back with the dome
        const nrm: V3 = [d[0], d[1], slope]
        const NO = low ? 4 : 8
        const ringAt = (rr: number, o: number) => Array.from({ length: NO }, (_, k) => {
          const u = rr * Math.cos((k / NO) * TAU), v = rr * Math.sin((k / NO) * TAU)
          return [DC[0] + d[0] * (r + o - v * slope) + t[0] * u, DC[1] + d[1] * (r + o - v * slope) + t[1] * u, z + v] as V3
        })
        const outer = ringAt(rad + 0.3, 0.35), inner = ringAt(rad, 0.42)
        if (!low) for (let k = 0; k < 8; k++) {
          const l = (k + 1) % 8
          flat(copper, [outer[k], outer[l], inner[l], inner[k]], nrm)
        }
        for (let k = 1; k < NO - 1; k++) flatTri(win, inner[0], inner[k], inner[k + 1], nrm)
      }
    }
  }
  // The lantern: copper columns round a glazed drum, the gilt flared cap,
  // ball and cross.
  lathe([[4.0, 78.6], [4.0, 79.3], [3.4, 79.3]], () => gold, low ? 10 : 16, 20, DC)
  lathe([[2.6, 79.3], [2.6, 83.6]], () => win, 12, 50, DC)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU, c: XY = [DC[0] + 3.3 * Math.cos(a), DC[1] + 3.3 * Math.sin(a)]
    lathe([[0.32, 79.3], [0.32, 83.8], [0, 83.8]], () => copper, low ? 3 : 6, 50, c)
  }
  lathe([[3.7, 83.6], [3.7, 84.3], [3.0, 84.6], [2.0, 85.4], [1.1, 86.6], [0.75, 88.0], [0.6, 89.0], [0, 89.0]], () => gold, low ? 6 : 16, 50, DC)
  lathe([[0.12, 89.0], [0.12, 89.5]], () => gold, 6, 50, DC)
  {
    const S: [number, number][] = []
    const nb = low ? 4 : 6
    for (let i = 0; i <= nb; i++) { const a = -Math.PI / 2 + (i / nb) * Math.PI; S.push([0.75 * Math.cos(a), 90.2 + 0.75 * Math.sin(a)]) }
    S[0][0] = 0.001
    lathe(S, () => gold, low ? 6 : 10, 50, DC)
  }
  // The cross, 7 m: a square shaft and arms.
  box(gold, DC[0] - 0.3, DC[0] + 0.3, DC[1] - 0.3, DC[1] + 0.3, 90.9, 98, gold, low ? 0 : 0.05)
  box(gold, DC[0] - 0.3, DC[0] + 0.3, DC[1] - 1.8, DC[1] + 1.8, 95.4, 96.0, gold, low ? 0 : 0.05)
  box(gold, DC[0] - 1.8, DC[0] + 1.8, DC[1] - 0.3, DC[1] + 0.3, 95.4, 96.0, gold, low ? 0 : 0.05)

  // ── Corner towers ──
  /**
   * A square tower on the roof: a lower stage (front towers) with a round
   * window, the belfry with an arched opening on each face and columns at
   * its corners, a pediment on each face, the tambour and the copper dome
   * with a finial and a gilt ball.
   */
  function tower(c: XY, h: number, z0: number, belfry: [number, number], bw: number, domeZ: number, domeR: number, domeTop: number, ballR: number, lower: boolean) {
    const sq = (hh: number): XY[] => ccw(rect(c[0] - hh, c[0] + hh, c[1] - hh, c[1] + hh))
    prism(stone, sq(h), z0, belfry[1], null, 0)
    cornice(stone, sq(h), belfry[0] - 0.6, 0.6, 0.3, null)
    cornice(light, sq(h), belfry[1], 1.0, 0.5, roof)
    const faces: [XY, XY][] = [[[c[0] - h, c[1] - h], [c[0] + h, c[1] - h]], [[c[0] + h, c[1] - h], [c[0] + h, c[1] + h]], [[c[0] + h, c[1] + h], [c[0] - h, c[1] + h]], [[c[0] - h, c[1] + h], [c[0] - h, c[1] - h]]]
    const zs = belfry[1] - 1.4 - bw / 2 // the opening's springing
    for (const [a, b] of faces) {
      onWall(dark, a, b, archShape(h, bw, belfry[0] + 0.8, zs, low ? 6 : 8), 0.05)
      if (lower && !low) onWall(win, a, b, Array.from({ length: low ? 6 : 12 }, (_, i) => [h + 0.9 * Math.cos((i / (low ? 6 : 12)) * TAU), (z0 + belfry[0]) / 2 + 0.9 * Math.sin((i / (low ? 6 : 12)) * TAU)] as [number, number]), 0.05)
      // the columns at the belfry's corners, proud of the wall
      onWall(light, a, b, rectShape(0.15, 1.15, belfry[0], belfry[1]), 0.3)
      onWall(light, a, b, rectShape(2 * h - 1.15, 2 * h - 0.15, belfry[0], belfry[1]), 0.3)
      if (!low) {
        onWallAll(light, a, b, frameShapes(h, bw, belfry[0] + 0.8, zs, 0.4), 0.04)
        onWall(light, a, b, rectShape(1.5, 2.3, belfry[0], belfry[1]), 0.25)
        onWall(light, a, b, rectShape(2 * h - 2.3, 2 * h - 1.5, belfry[0], belfry[1]), 0.25)
      }
    }
    // a pediment over each face, in front of the tambour
    const zb = belfry[1] + 1.0, pw = h * 0.62, pd = 1.3, ph = h * 0.36
    gableRoof(roof, light, c[0] - pw, c[0] + pw, c[1] - h - 0.2, c[1] - h + pd, zb, zb + ph, 'y', 0.1, 0)
    gableRoof(roof, light, c[0] - pw, c[0] + pw, c[1] + h - pd, c[1] + h + 0.2, zb, zb + ph, 'y', 0.1, 0)
    gableRoof(roof, light, c[0] - h - 0.2, c[0] - h + pd, c[1] - pw, c[1] + pw, zb, zb + ph, 'x', 0.1, 0)
    gableRoof(roof, light, c[0] + h - pd, c[0] + h + 0.2, c[1] - pw, c[1] + pw, zb, zb + ph, 'x', 0.1, 0)
    // tambour and dome
    lathe(low ? [[domeR + 0.35, zb], [domeR + 0.35, domeZ], [domeR, domeZ]] : [[domeR + 0.35, zb], [domeR + 0.35, domeZ - 0.3], [domeR + 0.6, domeZ], [domeR, domeZ]], () => stone, low ? 8 : 20, 30, c)
    if (!low) {
      // urns at the corners of the belfry's top
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const u: XY = [c[0] + sx * (h - 0.6), c[1] + sy * (h - 0.6)]
        lathe([[0.001, zb], [0.45, zb + 0.2], [0.3, zb + 0.6], [0.55, zb + 1.1], [0.3, zb + 1.6], [0.08, zb + 2.0], [0.001, zb + 2.1]], () => light, 8, 60, u)
      }
    }
    const dh = domeTop - domeZ
    const prof: [number, number][] = [[domeR, domeZ], [domeR * 0.98, domeZ + dh * 0.25], [domeR * 0.9, domeZ + dh * 0.5], [domeR * 0.72, domeZ + dh * 0.75], [domeR * 0.42, domeZ + dh * 0.93], [domeR * 0.16, domeTop]]
    if (low) lathe(prof, () => copper, 8, 50, c)
    else ribbedDome(copper, copper, prof, 20, 8, 0.5, 0.18, c, 0, prof.length - 1, Math.PI / 8)
    lathe([[domeR * 0.16, domeTop], [domeR * 0.12, domeTop + 0.6], [domeR * 0.09, domeTop + 1.3], [0, domeTop + 1.3]], () => copper, 8, 40, c)
    const S: [number, number][] = []
    const nb = low ? 3 : 5
    for (let i = 0; i <= nb; i++) { const a = -Math.PI / 2 + (i / nb) * Math.PI; S.push([Math.max(0.001, ballR * Math.cos(a)), domeTop + 1.3 + ballR + ballR * Math.sin(a)]) }
    lathe(S, () => gold, low ? 6 : 8, 50, c)
  }
  for (const c of FT) tower(c, 7.0, ROOF, [32.4, 45.0], 3.4, 50.3, 5.9, 57.8, 0.65, true)
  for (const c of RT) tower(c, 4.5, ROOF, [29.0, 36.5], 2.4, 39.3, 4.0, 44.0, 0.5, false)

  // ── Statues: bold green bronze silhouettes in both models ──
  {
    /** A standing figure on a plinth: robe, shoulders, head; `wings` for the angels. */
    const figure = (c: XY, z: number, h: number, facing: number, part: Part, wings: boolean) => {
      const f: XY = [Math.cos(facing), Math.sin(facing)]
      if (low) {
        // a robed figure in one lathe: robe, shoulders, head
        lathe([[h * 0.2, z], [h * 0.11, z + h * 0.8], [0, z + h]], () => part, 3, 40, c, facing)
      } else {
        box(stone, c[0] - h * 0.18, c[0] + h * 0.18, c[1] - h * 0.18, c[1] + h * 0.18, z, z + h * 0.12, stone, 0.05, true)
        lathe([[h * 0.16, z + h * 0.12], [h * 0.13, z + h * 0.55], [h * 0.11, z + h * 0.78], [h * 0.06, z + h * 0.82], [0, z + h * 0.82]], () => part, 6, 40, c)
        const head: [number, number][] = [[0.001, z + h * 0.8], [h * 0.065, z + h * 0.86], [h * 0.06, z + h * 0.93], [0.001, z + h * 0.98]]
        lathe(head, () => part, 6, 60, c)
        // arms: a forearm held forward
        for (const s of [-1, 1]) {
          const side: XY = [-f[1] * s, f[0] * s]
          const sh: V3 = [c[0] + side[0] * h * 0.12, c[1] + side[1] * h * 0.12, z + h * 0.76]
          const el: V3 = [c[0] + side[0] * h * 0.15 + f[0] * h * 0.05, c[1] + side[1] * h * 0.15 + f[1] * h * 0.05, z + h * 0.56]
          const hd: V3 = [c[0] + side[0] * h * 0.1 + f[0] * h * 0.2, c[1] + side[1] * h * 0.1 + f[1] * h * 0.2, z + h * (s > 0 ? 0.62 : 0.52)]
          const wq = h * 0.035
          for (const [p, q] of [[sh, el], [el, hd]] as [V3, V3][]) {
            const pp: V3[] = [[p[0] - wq, p[1], p[2]], [p[0] + wq, p[1], p[2]], [q[0] + wq, q[1], q[2]], [q[0] - wq, q[1], q[2]]]
            const qq: V3[] = [[p[0], p[1] - wq, p[2]], [p[0], p[1] + wq, p[2]], [q[0], q[1] + wq, q[2]], [q[0], q[1] - wq, q[2]]]
            part.tri(pp[0], pp[1], pp[2]); part.tri(pp[0], pp[2], pp[3]); part.tri(pp[0], pp[2], pp[1]); part.tri(pp[0], pp[3], pp[2])
            part.tri(qq[0], qq[1], qq[2]); part.tri(qq[0], qq[2], qq[3]); part.tri(qq[0], qq[2], qq[1]); part.tri(qq[0], qq[3], qq[2])
          }
        }
      }
      if (wings) {
        for (const s of [-1, 1]) {
          const side: XY = [-f[1] * s, f[0] * s]
          const root: V3 = [c[0] + side[0] * h * 0.08 - f[0] * h * 0.06, c[1] + side[1] * h * 0.08 - f[1] * h * 0.06, z + h * 0.72]
          const tip: V3 = [c[0] + side[0] * h * 0.42 - f[0] * h * 0.2, c[1] + side[1] * h * 0.42 - f[1] * h * 0.2, z + h * 1.02]
          const low2: V3 = [c[0] + side[0] * h * 0.16 - f[0] * h * 0.14, c[1] + side[1] * h * 0.16 - f[1] * h * 0.14, z + h * 0.3]
          part.tri(root, tip, low2); part.tri(root, low2, tip)
        }
      }
    }
    const FRONTN = -Math.PI / 2 // facing the Lustgarten
    // The 20 angels round the dome's foot, on the attic ring.
    for (let i = 0; i < 20; i++) {
      const a = ((i + 0.5) / 20) * TAU
      figure([DC[0] + 19.0 * Math.cos(a), DC[1] + 19.0 * Math.sin(a)], ATT1, low ? 4.0 : 3.4, a, copper, true)
    }
    // Figures on the portico's entablatures, flanking the tabernacles.
    for (const x of [-15.6, -10.5, 10.5, 15.6]) figure([x, FP - 2.2], 27.9, low ? 4.2 : 3.6, FRONTN, copper, false)
    // on the side bays' balustrade, and over the pavilions' columns
    if (!low) for (const x of [-21.3, 21.3]) figure([x, FS + 0.6], 28.8, low ? 3.8 : 3.2, FRONTN, copper, false)
    for (const s of [-1, 1]) for (const pr of [-1, 1]) figure([s * PC + pr * 6.0, FPAV - 1.0], 27.6, low ? 3.8 : 3.2, FRONTN, copper, false)
    // the angel group under the cross
    figure([0, -31.1], 33.3, 2.6, FRONTN, copper, true)
    // the bronze evangelists standing on the pedestals between the column pairs
    for (const x of [-13.1, 13.1]) figure([x, FP - 1.6], 9, low ? 4.6 : 4.2, FRONTN, copper, false)
    // figures at the front towers' feet, on the pavilion roofs
    if (!low) for (const [cx, cy] of FT) for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      if (sy > 0 && Math.sign(sx) !== Math.sign(cx)) continue // inside the body
      figure([cx + sx * 7.8, cy + sy * 7.8], ROOF, low ? 3.8 : 3.4, Math.atan2(sy, sx), copper, false)
    }
    if (!low) {
      // the Christ in the aedicule's niche, more figures along the front
      // balustrade and on the transept gables
      figure([0, -33.0], 28.6, 2.0, FRONTN, copper, false)
      for (const x of [-24.0, -18.6, 18.6, 24.0]) figure([x, FS + 0.6], 28.8, 3.0, FRONTN, copper, false)
      for (const sx of [-1, 1]) for (const y of [-6.4, 4.0, 14.4]) figure([sx * (BX + 0.3), y], y === 4.0 ? 33.0 : 29.6, 3.0, sx < 0 ? Math.PI : 0, copper, y === 4.0)
      // figures on the corners of the drum's base, round the dome's angels
      for (let i = 0; i < 4; i++) {
        const a = ((i + 0.5) / 4) * TAU
        figure([DC[0] + 21.4 * Math.cos(a), DC[1] + 21.4 * Math.sin(a)], D0 + 2.6, 3.2, a, copper, false)
      }
      // a figure in the niche of the Spree front's piers
      for (const x of [-17.2, 17.2]) figure([x, REAR + 0.5], 11.0, 2.6, Math.PI / 2, copper, false)
      // the drum gallery's balustrade
      for (let i = 0; i < 64; i++) {
        const an = (i / 64) * TAU, c: XY = [DC[0] + 20.2 * Math.cos(an), DC[1] + 20.2 * Math.sin(an)]
        box(light, c[0] - 0.16, c[0] + 0.16, c[1] - 0.16, c[1] + 0.16, D1 + 2.2, D1 + 3.2, null, 0)
      }
      lathe([[20.4, D1 + 3.2], [20.4, D1 + 3.45], [19.9, D1 + 3.45], [19.9, D1 + 3.2]], () => light, 40, 20, DC)
      // balustrades along the side attics and the Spree front
      const rail = (x0: number, y0: number, x1: number, y1: number, z: number) => {
        const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.floor(L / 1.2))
        for (let k = 0; k <= n; k++) {
          const x = x0 + ((x1 - x0) * k) / n, y = y0 + ((y1 - y0) * k) / n
          box(stone, x - 0.2, x + 0.2, y - 0.2, y + 0.2, z, z + 1.0, null, 0)
        }
        // the handrail (the rails here all run along x or y)
        box(light, Math.min(x0, x1) - 0.25, Math.max(x0, x1) + 0.25, Math.min(y0, y1) - 0.25, Math.max(y0, y1) + 0.25, z + 1.0, z + 1.25, light, 0)
      }
      for (const s of [-1, 1]) {
        const x = s * (BX - 0.45)
        rail(x, PAVB, x, -7.4, ROOF)
        rail(x, 15.4, x, RB.y0 - 0.2, ROOF)
        rail(s * 13.2, REAR - 0.45, s * (RB.x0 - 0.2), REAR - 0.45, ROOF)
      }
      // the front balustrade over the side bays
      for (const s of [-1, 1]) rail(s * 17.8, FS + 0.15, s * (PAV0 - 0.3), FS + 0.15, ROOF)
    }
  }

  // ── The lift: everything above stands on the main floor, Z0 over y = 0 ──
  for (const p of [stone, copper, gold, win, light, dark]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += Z0
  // The walls run on down to the lowest ground under every footprint (no
  // ledge: a ledge at Z0 would be buried where the ground is high).
  for (const r of rings) prism(stone, r, 0, Z0, null, 0)
  // The front terrace across the whole front, and eight steps down to the
  // Lustgarten.
  box(stone, -PAV1 - 0.25, PAV1 + 0.25, FP - 3.8, FS, 0, Z0, stone, 0)
  // (the steps only in front of the centre: the ground is higher in front of the pavilions)
  for (const [k, d] of [[1, 0.45], [2, 0.9], [3, 1.35], [4, 1.8], [5, 2.25], [6, 2.7], [7, 3.15], [8, 3.6]]) box(stone, -17.5 + 0.3 * k, 17.5 - 0.3 * k, FP - 3.8 - d, FP - 3.8 - d + 0.45, 0, Z0 - 0.25 * k, stone, 0)

  // ── Output ──
  // Sandstone: the photos' sunlit grey-brown (about #9d8e7b), pulled toward
  // the palette's lightness; the carved stone lighter; copper: the domes' and
  // roofs' blue-green patina; gold: the lantern cap, balls and crosses
  // only; bronze: the doors and the deep shadowed recesses.
  const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.25 : p[2] < 64 ? 0.9 : 0.6)
  const domeLit = (p: V3, n: V3) => (n[2] > 0.9 ? 0.1 : p[2] < 74 ? 0.45 : 0.25)
  const parts = [
    { part: stone, material: { ...finish('dom-sandstone', 0x9e917f), floodlight: lit } },
    { part: copper, material: low ? finish('dom-copper', 0x6c9d8d) : { ...finish('dom-copper', 0x6c9d8d), floodlight: domeLit } },
    { part: light, material: { ...finish('dom-sandstone-light', 0xc4b79f), floodlight: lit } },
    { part: gold, material: finish('dom-gilt', 0xf0b948, 0.25, 1) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('dom-bronze', 0x5e5850) },
  ]
  const extras = { bearing: BEARING, elevation: 0, height: 98 + Z0 }
  if (process.env.DEBUG) console.log(parts.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  if (low) return save('berlin-dom', 'Berliner Dom', parts, extras, 6500)
  const tris = parts.reduce((n, p) => n + p.part.triangles, 0)
  const glb = writeGlb('Berliner Dom', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  if (tris > 40000 || glb.length > 1_500_000) throw new Error(`detail over budget: ${tris} triangles, ${glb.length} bytes`)
  await Bun.write(new URL('../models/berlin-dom.detail.glb', import.meta.url).pathname, glb)
  console.log(parts.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  console.log(`models/berlin-dom.detail.glb: ${tris} triangles, ${glb.length} bytes`)
}

await build(true)
await build(false)
void capPoly
