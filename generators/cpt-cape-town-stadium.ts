/**
 * Cape Town Stadium (DHL Stadium since 2021; gmp Architekten with Louis
 * Karol and Point Architects, roof by schlaich bergermann partner, opened
 * December 2009), Green Point, Cape Town: original procedural geometry,
 * CC0-1.0.
 * bun generators/cpt-cape-town-stadium.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * ground. Anchor = area centroid of the outer way of OSM relation/8706182
 * (building=stadium, height 48; outer way/626140250, inner way/626138763),
 * lng 18.4111472, lat -33.9034476. Bearing 12.3: the OSM pitch
 * (way/44948355, 105.6 x 68.1 m, long sides at 12.3 deg), so model +y runs
 * along the pitch (north-north-east) and +x across it.
 *
 * Identity, in order: the silver membrane drum, tucked in at its foot and
 * flaring out to the rim like a cup, banded horizontally; the white rim
 * with its deep saddle (high over the long sides, low over the ends); the
 * pale fritted-glass roof ring with the band of clear glass round the oval
 * opening; the stands seen through it; the grey podium (plateau) with the
 * colonnade of parking openings along its south-west edge and the broad
 * flights of steps up to it.
 *
 * Evidence
 *  - Plan: the OSM outer way is an ellipse to within a metre, half-axes
 *    130.5 (x) by 140.7 (y) in this frame; drawn as the roof rim (published
 *    290 x 265-270 m, gmp / DHL Stadium fact sheet). The OSM inner way
 *    (rounded rectangle, superellipse 3.2, half 46.6 x 73.7) is the hole in
 *    the building at ground level, i.e. the arena floor round the pitch: it
 *    is drawn as the low wall at the front of the stands.
 *  - The roof opening is NOT the OSM inner way. Corrected December 2026 by
 *    measuring p10: its camera was solved from the rim alone (plan 130.5 x
 *    140.7 from OSM, side rim held at the published 50 m), residual 1.8 px,
 *    with the end rim's height free; the earlier rim (43 m at the ends)
 *    fits only to 6.5 px, up to 13 px off. With that camera the opening is
 *    a true ellipse, half 60.4 x 72.4 (residual 1.5 px; earlier estimate 58
 *    x 82.5, exponent 3), and the clear ring's outer edge 77.6 x 88.3, i.e.
 *    16-17 m wide (published: "the inner, 16 m wide ring consists of clear
 *    glass", e-architect / gmp project text).
 *  - Heights: published 48 m (e-architect/gmp; OSM height=48) and 50 m (DHL
 *    Stadium "Fast Facts", Oct 2021). Rim 50 m over the long sides and
 *    38.5 m over the ends: p10 gives 37.7 m; p2, level from the north, 37 to
 *    40 m depending on the camera's distance, which is not known; schlaich
 *    bergermann partner publish a facade 26 to 38 m high, the same 12 m
 *    dip. The roof's inner edge stands at 43 m over the sides and 41.3 m
 *    over the ends, +-1.5 m: in6 (camera solved from the pitch markings, 2.3
 *    px) gives 43.8 and 42.7, p10 41.6 and 39.7; the two photos differ by
 *    2-3 m. So the glass falls inward by some 7 m at the sides and RISES
 *    by about 3 m at the ends.
 *  - Facade: "horizontally profiled membrane", silver-coated glass fabric
 *    (e-architect). Its foot tucked in 13 m under the rim with the flare in
 *    the upper half: estimated from the level views (p2, q10) and the
 *    podium photo q8. Seven bands, each with a 0.9 m ledge, stand for the
 *    profiling (the real one has many more, finer).
 *  - Podium: "an elevated plateau ... broad ramps and steps on three sides
 *    lead up to it; parking, goods delivery and emergency access beneath"
 *    (e-architect); "Podium perimeter 1 336 m" (fact sheet; the drawn
 *    outline is ~1 030 m, so the real one reaches further than drawn). Not
 *    mapped in OSM as a structure. Shape ESTIMATED: a rounded plateau at a
 *    steady 28 m outside the roof rim (an ellipse, half 158.5 x 168.7),
 *    the offset taken from p10 and p11 on the south-west and west and
 *    assumed the same round the rest (the real outline has straight edges
 *    and reaches further west; simplified on review). Kept where photos
 *    and OSM agree: the broad south stair (OSM steps, ways
 *    422410103-422410123; p10), drawn 30 m deep between compass 169 and
 *    194 deg, and the colonnade of parking openings on the south-west and
 *    west edge (p10), compass 201 to 277 deg. Deck height 6 m: estimated
 *    from the colonnade in p10 against the facade (the lower tier rises
 *    from the pitch, Level 00, to the podium concourse, Level 02).
 *  - Elevation 0: "due to the rocky subsoil, the pitch and bottom tier could
 *    not be sunk into the ground" (e-architect / gmp project text). The pitch
 *    is at the park's level; the podium stands on it.
 *  - Photos (Wikimedia Commons, all EVIDENCE):
 *    - p10 Pavel Spindler, "Kapske mesto, fotbalovy stadion - Jihoafricka
 *      republika - panoramio.jpg", CC BY 3.0 — from Signal Hill (south-west):
 *      the main proportion check, podium, colonnade, steps.
 *      https://commons.wikimedia.org/wiki/File:Kapsk%C3%A9_m%C4%9Bsto,_fotbalov%C3%BD_stadion_-_Jihoafrick%C3%A1_republika_-_panoramio.jpg
 *    - p6 Nicolearends16, "Cape Town Stadium - South Africa.jpg", CC BY-SA
 *      3.0 — INSIDE, a 2010 World Cup match (an earlier version of this
 *      header took it for an aerial view): screen, corner tunnel, tiers.
 *      https://commons.wikimedia.org/wiki/File:Cape_Town_Stadium_-_South_Africa.jpg
 *    - p11 Harvey Barrison, "Cape Town 2012 05 15 0175 (7365148808).jpg",
 *      CC BY-SA 2.0 — from Table Mountain (south): opening width.
 *      https://commons.wikimedia.org/wiki/File:Cape_Town_2012_05_15_0175_(7365148808).jpg
 *    - p12 landagent, "Cape Town stadium - panoramio (1).jpg", CC BY-SA 3.0
 *      — dusk, from Signal Hill: roof rings, facade banding.
 *      https://commons.wikimedia.org/wiki/File:Cape_Town_stadium_-_panoramio_(1).jpg
 *    - p9 Hendrik van den Berg, "New stadium - panoramio.jpg", CC BY 3.0 —
 *      from the hills above the city, not level: rim, bands, roof rings.
 *      https://commons.wikimedia.org/wiki/File:New_stadium_-_panoramio.jpg
 *    - p2 Winstonza, "Cape Town Stadium wza2.jpg", CC BY-SA 3.0 — level,
 *      from the sea (north). https://commons.wikimedia.org/wiki/File:Cape_Town_Stadium_wza2.jpg
 *    - q10 Azwi, "Green Point Stadiun - panoramio.jpg", CC BY-SA 3.0 —
 *      sunset silhouette from the east: saddle.
 *      https://commons.wikimedia.org/wiki/File:Green_Point_Stadiun_-_panoramio.jpg
 *    - q2 Dennis Sylvester Hurd, "Green Point Park to V&A (54277163098).jpg",
 *      CC BY 2.0 — street level: membrane, dark base band, rim.
 *      https://commons.wikimedia.org/wiki/File:Green_Point_Park_to_V%26A_(54277163098).jpg
 *    - q8 Nkansahrexford, "Table Mountain from Cape Town Stadium.jpg",
 *      CC BY-SA 4.0 — on the podium: the facade's curve at its foot.
 *      https://commons.wikimedia.org/wiki/File:Table_Mountain_from_Cape_Town_Stadium.jpg
 *    - p3 Deklerk Basson, "Cape Town Stadium, Cape Town, South Africa
 *      (Unsplash).jpg", CC0 — inside: tiers, roof edge.
 *      https://commons.wikimedia.org/wiki/File:Cape_Town_Stadium,_Cape_Town,_South_Africa_(Unsplash).jpg
 *  - Published: e-architect.com "Green Point Stadium" (gmp project data);
 *    structurae.net "Cape Town Stadium" (290 x 265 m); DHL Stadium "Fast
 *    Facts" PDF, 3 Oct 2021 (stormers.co.za): height 50 m, roof 37 000-
 *    40 000 m2 of white-fritted laminated glass, white compression ring.
 *  No look-only sources were relied on. No commercial imagery. No lidar or
 *  NAIP (none in South Africa); Mapterhorn has only z12 here (see Terrain
 *  below); Green Point Common is flat.
 *
 * Invented or simplified: the stands are three plain surfaces (lower tier,
 * box band, upper tier) drawn only for the view through the opening; the
 * roof's ceiling is a single sheet; the facade's diamond panels and steel
 * arcs are left out; the colonnade has 18 openings (count estimated); the
 * podium's shape is a steady offset (estimated), its other steps and ramps
 * are left out. Colours: membrane, roof and rim from p10 and
 * q2, pulled to the palette: roof a pale cool grey (#d6dfe3), the
 * clear ring grey-blue, the podium grey paving (#a4aaad; p10). Night: the membrane and the white rings carry
 * _FLOODLIGHT (the membrane is lit from the podium;
 * checked against k1, listed under the detail model).
 * Terrain: the pitch is drawn now, one grass fan across the arena floor
 * out to the low wall at the stands' foot, 0.3 m up (no running track: a
 * football and rugby ground, p3). Without it the bowl was a hole in the
 * model's plan, and the map flattens terrain only under what a model
 * covers: Mapterhorn is z12 here (a surface model) and draws the stadium
 * itself as a mound that stood in the open bowl and buried the lower tier.
 * To keep six materials the white rim, tension ring and roof ceiling now
 * share the membrane's swatch (one silver-white between the two, both
 * floodlit as before).
 * Corrected in December 2026: the whole stadium stood about 4 m too low. The
 * map puts y = 0 on the lowest ground at the podium's foot (12.2 m above
 * the sea, on the north side), but the pitch is not sunk (see Elevation), and
 * the ground filled in from round the podium (mean 14 to 16 m) lies at about
 * 16 m there. So the generator lifts everything by LIFT
 * = 4 m and the podium's walls run on down to y = 0; heights in this header
 * count from the field. (A catalog elevation above 0 would switch off the
 * map's filling of the ground.) Heights on the z12 ground are good to +-1 m.
 * Doubts: the height of the roof's inner edge (see Heights); the podium's height
 * and its northern and eastern extent; the clear ring is drawn darker than
 * the fritted roof (it reads darker from low angles, lighter from high
 * ones).
 *
 * DETAIL MODEL (buildDetail; same frame, plan, rim, opening, foot, podium):
 *  Photos besides those above (Wikimedia Commons, Nkansahrexford, CC BY-SA
 *  4.0, September 2014): in2, in3, in6 = "Cape Town Stadium Inside 02 / 03 /
 *  06.jpg", pan = "Cape Town Stadium Inside.jpg". Night: k1 Warren Rohner,
 *  10 April 2010, CC BY-SA 2.0, flickr.com/photos/warrenski/4508238161.
 *  - Facade: twelve bands that follow the rim at the top and lie level at
 *    the foot (p2, p9, p10), each overhanging a ledge (q8); a rib on each
 *    of the 72 columns (72: published); raking columns in the dark lobby.
 *  - Rim: white edge, then open pockets with triangular brackets, narrow at
 *    the sides and wide at the ends, and the ring's white panels (p10).
 *  - Roof: fritted glass with four wide joints (p10); clear ring with its
 *    grid; under it white cable trusses, translucent fascia, strip of pitch
 *    lights, lower ring, pale ceiling with dark radial chords (in6, p3).
 *  - Stands: three tiers, 28 aisles, entrances at the aisles' feet, the
 *    boxes' glass wall, the upper tier's waved edge, the open gap over the
 *    long side with suites, arched beam and the facade seen through it
 *    (p3, pan, in6), the box in the east middle tier (p3), black seats in
 *    the west middle tier (in3), two screens (pan north-east; in3, in6, p6
 *    south-west), corner tunnels (in6, pan, p6).
 *  - Podium: parapet, colonnade as deep bays, stair in steps with its row
 *    of gate pylons (p10, q2).
 * SEAT LETTERING: none seen (p3, in2, in3, in6, pan, p6). Name on the
 * facade: none seen (q2 shows only sponsor boards at the gates).
 * MEASURED: rim, opening, rings (p10, in6); tier fronts and heights (in6,
 * p3; +-1.5 m, the two photos differ by up to 2 m, the mean is drawn).
 * On the west the ground rises to about 3 m over the podium's foot and covers
 * the lower part of the colonnade there (compass 256 to 277).
 * ESTIMATED OR ASSUMED: the gap in the WEST side (seen only in the east;
 * taken from the published text and symmetry), the north-west tunnel, tier
 * depths, number of lamps (three a bay; four or five in p3), the arched
 * beam's height. INVENTED: which seats are the whiter ones (p3 shows an
 * even scatter, no figure); 6 lower, 5 middle, 7 upper steps for the rows.
 * LEFT OUT: the facade's diagonal braces, railings, sponsor boards,
 * numbers over the entrances, lamp posts and lines on the podium, other
 * stairs and ramps (shape not seen), event tents, the pitch's markings.
 * Colours: the low model's; seats #a4aaad (p3), dark #4d5359.
 */
import { Part, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { save } from './chi-aon-center'
import { face } from './phl-independence-hall'
import { writeModel, type Slot } from './pretoria-union-buildings'

const nrm3 = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/**
 * A smooth-shaded strip between two closed rings of the same length (one
 * vertex per angle), its normals turned to agree with `hint` at each vertex.
 */
function strip(p: Part, r0: V3[], r1: V3[], hint: (q: V3) => V3) {
  const n = r0.length
  const nv = (k: number, r: V3[]): V3 => {
    const a = r[(k - 1 + n) % n], b = r[(k + 1) % n]
    const T: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
    const U: V3 = [r1[k][0] - r0[k][0], r1[k][1] - r0[k][1], r1[k][2] - r0[k][2]]
    let m = nrm3(crs(T, U))
    if (dot(m, hint(r[k])) < 0) m = [-m[0], -m[1], -m[2]]
    return m
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const a = r0[i], b = r0[j], c = r1[j], d = r1[i]
    const na = nv(i, r0), nb = nv(j, r0), nc = nv(j, r1), nd = nv(i, r1)
    p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
  }
}
const OUT = (q: V3): V3 => [q[0], q[1], 0]
const IN = (q: V3): V3 => [-q[0], -q[1], 0]
const UP = (): V3 => [0, 0, 1]
const DOWN = (): V3 => [0, 0, -1]

// ---------------------------------------------------------------------------
// Plan, in the model frame (bearing 12.3: +y along the pitch, +x across it).

const N = 64
const PHI = Array.from({ length: N }, (_, k) => (k / N) * 2 * Math.PI)
/** Polar radius of a superellipse with half-axes a (x), b (y), exponent e. */
const se = (phi: number, a: number, b: number, e: number) =>
  Math.pow(Math.pow(Math.abs(Math.cos(phi) / a), e) + Math.pow(Math.abs(Math.sin(phi) / b), e), -1 / e)

const A = 130.5, B = 140.7 // roof rim: the OSM outline, an ellipse (fits to < 1 m)
const RO = (phi: number) => se(phi, A, B, 2)
const RI = (phi: number) => se(phi, 60.4, 72.4, 2) // roof opening: measured on p10 (see header)
const RCL = (phi: number) => se(phi, 77.6, 88.3, 2) // the clear glass ring's outer edge: p10
const RF = (phi: number) => se(phi, 46.6, 73.7, 3.2) // arena floor: the OSM inner way
/** Rim height: a saddle, high over the long sides (x), low over the ends (y). */
const H = (phi: number) => 38.5 + 11.5 * Math.cos(phi) ** 2
/** Height of the roof's inner edge (the tension ring). */
const HI = (phi: number) => 41.3 + 1.7 * Math.cos(phi) ** 2

/** The field's level over the lowest ground at the podium's foot (see Terrain in the header). */
const LIFT = 4
/** The detail's feet touch lower ground (the gates at the stair), so the map sets it 0.2 to 0.5 m deeper: lifted that much more, both stand at one height. */
const LIFT_DETAIL = 4.4
/** Raise a finished model; what stands at z = 0 is a wall's foot and stays there, so walls run down to the ground. */
function lifted<T extends { part: Part; material: object }>(slots: T[], by = LIFT): T[] {
  return slots.map(({ part, material, ...rest }) => {
    for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] !== 0) part.pos[i] += by
    const light = (material as { floodlight?: (p: V3, n: V3) => number }).floodlight
    return { ...rest, part, material: light ? { ...material, floodlight: (p: V3, n: V3) => light([p[0], p[1], p[2] - by], n) } : material } as T
  })
}

const Z_POD = 6 // podium (plateau) deck
const Z_LOBBY = 9.5 // top of the recessed glazed base under the membrane
const FLARE = 13 // how far the membrane's foot is tucked in under the rim

const at = (phi: number, r: number, z: number): V3 => [r * Math.cos(phi), r * Math.sin(phi), z]
const ring = (r: (phi: number) => number, z: (phi: number) => number): V3[] => PHI.map((f) => at(f, r(f), z(f)))

const BEARING = 12.3
/** The podium: a rounded plateau at a steady offset outside the roof rim.
 * The offset (28 m) is estimated from p10 and p11 on the south-west and
 * west; the same offset is assumed round the rest. */
const POD_OFF = 28
const RP = (phi: number) => RO(phi) + POD_OFF
const deg = (d: number) => (d * Math.PI) / 180
/** Model polar angle (from +x, counter-clockwise) of a compass bearing. */
const polar = (compass: number) => deg(90 - (compass - BEARING))

function build() {
  const membrane = new Part(), roofGlass = new Part(), clearGlass = new Part(), white = new Part(), dark = new Part(), podium = new Part()

  // --- The membrane facade: seven horizontal bands, each leaning out a
  // little more than the flare so its foot sits back behind a ledge, the
  // "horizontally profiled membrane" that reads as bands from the side.
  const zTop = (f: number) => H(f) - 2.4
  const rFace = (f: number, s: number) => RO(f) - 0.8 - FLARE * (1 - Math.pow(s, 2.2))
  const zFace = (f: number, s: number) => Z_LOBBY + (zTop(f) - Z_LOBBY) * s
  const NB = 7, LEDGE = 0.9
  for (let k = 0; k < NB; k++) {
    const s0 = k / NB, s1 = (k + 1) / NB
    const foot = ring((f) => rFace(f, s0) - (k ? LEDGE : 0), (f) => zFace(f, s0))
    const head = ring((f) => rFace(f, s1), (f) => zFace(f, s1))
    strip(membrane, foot, head, OUT)
    if (k) strip(membrane, ring((f) => rFace(f, s0), (f) => zFace(f, s0)), foot, UP)
  }

  // --- The recessed glazed base on the podium, and its soffit.
  const rLobby = (f: number) => rFace(f, 0) - 2.5
  strip(dark, ring(rLobby, () => Z_POD), ring(rLobby, () => Z_LOBBY), OUT)
  strip(dark, ring(rLobby, () => Z_LOBBY), ring((f) => rFace(f, 0), () => Z_LOBBY), DOWN)

  // --- The white rim (the compression ring's cladding): soffit, face, lip.
  strip(white, ring((f) => RO(f) - 0.8, zTop), ring(RO, zTop), DOWN)
  strip(white, ring(RO, zTop), ring(RO, (f) => H(f) + 0.3), OUT)
  strip(white, ring(RO, (f) => H(f) + 0.3), ring((f) => RO(f) - 1.8, (f) => H(f) + 0.3), UP)

  // --- The roof: white-fritted glass from the rim in to the 16 m ring of
  // clear glass round the opening: falling inward at the sides, rising at the ends.
  const rRoof = (f: number, t: number) => RI(f) + (RO(f) - 1.8 - RI(f)) * t
  const zRoof = (f: number, t: number) => HI(f) + (H(f) + 0.3 - HI(f)) * (1 - Math.pow(1 - t, 1.4))
  const tClear = (f: number) => (RCL(f) - RI(f)) / (RO(f) - 1.8 - RI(f))
  const roofRing = (t: (f: number) => number) => ring((f) => rRoof(f, t(f)), (f) => zRoof(f, t(f)))
  strip(clearGlass, roofRing(() => 0), roofRing(tClear), UP)
  const ts = [tClear, (f: number) => 0.5 * (tClear(f) + 1) - 0.12, () => 0.72, () => 1]
  for (let i = 0; i < ts.length - 1; i++) strip(roofGlass, roofRing(ts[i]), roofRing(ts[i + 1]), UP)

  // The tension ring's white fascia, where the pitch lights hang, and the
  // pale membrane ceiling under the roof, seen through the opening.
  const zUnder = (f: number, t: number) => HI(f) - 2.6 + (zTop(f) - (HI(f) - 2.6)) * t
  strip(white, ring(RI, (f) => HI(f) - 2.6), ring(RI, HI), IN)
  const T_STAND = 0.42
  const underRing = (t: number) => ring((f) => rRoof(f, t), (f) => zUnder(f, t))
  strip(white, underRing(0), underRing(T_STAND), DOWN)

  // --- The stands, seen through the opening: a low wall round the pitch,
  // the lower tier, the band of boxes, and the upper tiers rising to the
  // roof's ceiling.
  const rA = RF
  const rB = (f: number) => rRoof(f, T_STAND)
  const rM = (f: number) => rA(f) + (rB(f) - rA(f)) * 0.36
  const Z_WALL = 1.4, Z_MID = 10.5, Z_BOX = 14
  strip(dark, ring(rA, () => 0), ring(rA, () => Z_WALL), IN)
  strip(dark, ring(rA, () => Z_WALL), ring(rM, () => Z_MID), (q) => [-q[0], -q[1], 2])
  strip(dark, ring(rM, () => Z_MID), ring(rM, () => Z_BOX), IN)
  strip(dark, ring(rM, () => Z_BOX), ring(rB, (f) => zUnder(f, T_STAND)), (q) => [-q[0], -q[1], 2])

  // --- The pitch: one grass fan to the low wall at the stands' foot (the
  // same 64 angles, so no gap), 0.3 m up, clear of the base sink. Without it
  // the bowl is a hole in the model's plan and z12 Mapterhorn's mound of the
  // stadium stands in it.
  const pitch = new Part()
  {
    const edge = ring(rA, () => 0.3)
    for (let k = 0; k < N; k++) face(pitch, [[0, 0, 0.3], edge[k], edge[(k + 1) % N]], [0, 0, 1])
  }

  // --- The podium: the raised plateau the bowl stands on, with parking
  // under it: bevelled walls from the ground, the deck from under the
  // bowl's base out to the edge, the broad south stair and the colonnade.
  const BEV = 0.5
  strip(podium, ring(RP, () => 0), ring(RP, () => Z_POD - BEV), OUT)
  strip(podium, ring(RP, () => Z_POD - BEV), ring((f) => RP(f) - BEV, () => Z_POD), (q) => [q[0], q[1], 1])
  strip(podium, ring((f) => RO(f) - FLARE - 4.5, () => Z_POD), ring((f) => RP(f) - BEV, () => Z_POD), UP)
  // The broad south stair (OSM steps, ways 422410103-422410123, seen in
  // p10): from the deck edge down 30 m outwards, between compass 169 and 194.
  {
    const f0 = polar(194), f1 = polar(169), NS = 5, RUN = 30
    const top = (f: number): V3 => at(f, RP(f), Z_POD), foot = (f: number): V3 => at(f, RP(f) + RUN, 0.01), down = (f: number): V3 => at(f, RP(f) + RUN, 0) // 1 cm up: lifted with the stair, its wall runs down
    for (let k = 0; k < NS; k++) {
      const a = f0 + ((f1 - f0) * k) / NS, b = f0 + ((f1 - f0) * (k + 1)) / NS
      face(podium, [top(a), foot(a), foot(b), top(b)], [0, 0, 1])
      face(podium, [foot(a), down(a), down(b), foot(b)], [Math.cos(a), Math.sin(a), 0])
      face(podium, [at(a, RP(a) - BEV - 1, Z_POD), top(a), top(b), at(b, RP(b) - BEV - 1, Z_POD)], [0, 0, 1]) // over the deck's bevel, and under its curved edge
    }
    for (const [f, s] of [[f0, -1], [f1, 1]] as [number, number][]) {
      const t: V3 = [-Math.sin(f) * s, Math.cos(f) * s, 0]
      face(podium, [top(f), foot(f), down(f), at(f, RP(f), 0)], t)
      face(podium, [top(f), at(f, RP(f) - BEV - 1, Z_POD), at(f, RP(f) - BEV - 1, Z_POD - 1), at(f, RP(f), Z_POD - 1)], t) // and into the bevel
    }
  }
  // The colonnade of parking openings along the south-west and west edge
  // (p10), compass 201 to 277: one opening per wall segment, piers between.
  {
    const lo = polar(277), hi = polar(201)
    for (let k = 0; k < N; k++) {
      let a = PHI[k], b = PHI[(k + 1) % N] + (k === N - 1 ? 2 * Math.PI : 0)
      const mid = Math.atan2(Math.sin((a + b) / 2), Math.cos((a + b) / 2))
      if (mid < lo || mid > hi) continue
      const pa = at(a, RP(a), 0), pb = at(b, RP(b), 0)
      const u: V3 = [pb[0] - pa[0], pb[1] - pa[1], 0], len = Math.hypot(u[0], u[1])
      const n: V3 = [u[1] / len, -u[0] / len, 0]
      const P = (s: number, z: number): V3 => [pa[0] + u[0] * s + n[0] * 0.06, pa[1] + u[1] * s + n[1] * 0.06, z]
      face(dark, [P(0.22, 0.4), P(0.78, 0.4), P(0.78, 4.4), P(0.22, 4.4)], n)
    }
  }


  // Night: the membrane is floodlit from the podium and glows silver; the
  // white rim and tension ring catch the light too. Glass stays dark.
  const floodMembrane = (_p: V3, n: V3) => (n[2] > 0.85 ? 0.2 : 0.9)
  // Six materials at most: the white rim, tension ring and ceiling join the
  // membrane's swatch (near in colour, both floodlit) so the pitch has its green.
  membrane.pos.push(...white.pos); membrane.nrm.push(...white.nrm); membrane.uv.push(...white.uv)
  return [
    { part: membrane, material: { ...finish('ct-membrane', 0xe6e6e2), floodlight: floodMembrane } },
    { part: roofGlass, material: { name: 'glass', color: 0xd6dfe3, roughness: 0.3 } },
    { part: clearGlass, material: { name: 'glass-2', color: 0x93a4b2, roughness: 0.24 } },
    { part: pitch, material: finish('ct-pitch', 0x7fa35c, 0.95) },
    { part: dark, material: finish('ct-seats', 0x6f767d) },
    { part: podium, material: finish('ct-podium', 0xa4aaad) },
  ]
}


// ---------------------------------------------------------------------------
// DETAIL MODEL: same plan, rim, opening and podium; see the header for its evidence.

const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mix3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const UP3: V3 = [0, 0, 1], DN3: V3 = [0, 0, -1]
/** An even hash of a cell, 0-1. */
const cell = (i: number, j: number, k: number) => { let h = Math.imul(i + 1, 374761393) ^ Math.imul(j + 7, 668265263) ^ Math.imul(k + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); h ^= h >>> 15; h = Math.imul(h, 2246822519 | 0); return ((h ^ (h >>> 13)) >>> 0) / 4294967296 }

function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nb = na, nc = nb, nd = na) {
  p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
  p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
}
/** A flat-shaded quad, turned to agree with `hint`. */
function facet(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  let n = nrm3(crs([c[0] - a[0], c[1] - a[1], c[2] - a[2]], [d[0] - b[0], d[1] - b[1], d[2] - b[2]]))
  if (dot(n, hint) < 0) n = [-n[0], -n[1], -n[2]]
  quadN(p, a, b, c, d, n)
}
/** A bar between two four-point cross-sections; `skip` leaves out one hidden side. */
function bar4(p: Part, s0: V3[], s1: V3[], ends = true, skip = -1) {
  const mid = (s: V3[]) => s.reduce((q, v) => plus(q, v, 0.25), [0, 0, 0] as V3), m = mix3(mid(s0), mid(s1), 0.5)
  const q = (a: V3, b: V3, c: V3, d: V3) => facet(p, a, b, c, d, plus(mid([a, b, c, d]), m, -1))
  for (let i = 0; i < 4; i++) if (i !== skip) q(s0[i], s0[(i + 1) % 4], s1[(i + 1) % 4], s1[i])
  if (ends) { q(s0[0], s0[1], s0[2], s0[3]); q(s1[0], s1[1], s1[2], s1[3]) }
}
/** A thin open bar with rounded shading: its corner points are shared, so it is small in the file. */
function rod(p: Part, ...secs: V3[][]) {
  const mid = (s: V3[]) => s.reduce((q, v) => plus(q, v, 0.25), [0, 0, 0] as V3), N = secs.map((s) => s.map((v) => nrm3(plus(v, mid(s), -1))))
  for (let j = 0; j + 1 < secs.length; j++) for (let i = 0; i < 4; i++) { const l = (i + 1) % 4; quadN(p, secs[j][i], secs[j][l], secs[j + 1][l], secs[j + 1][i], N[j][i], N[j][l], N[j + 1][l], N[j + 1][i]) }
}
/** A box in a turned plan frame: centre c, tangent u and outward v, half sizes, heights. */
function boxUV(p: Part, c: V3, u: V3, v: V3, hu: number, hv: number, z0: number, z1: number, ends = true) {
  const s = (z: number): V3[] => [[-hu, -hv], [hu, -hv], [hu, hv], [-hu, hv]].map(([a, b]) => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, z] as V3)
  bar4(p, s(z0), s(z1), ends)
}

// The stands' plan: the arena wall (the OSM inner way) offset outward along
// its normals; d = metres back from the front row.
const DENSE = 2880
const FRONT: { p: [number, number]; n: [number, number] }[] = Array.from({ length: DENSE }, (_, k) => {
  const t = (k / DENSE) * 2 * Math.PI, r = RF(t), x = r * Math.cos(t), y = r * Math.sin(t)
  const gx = (Math.sign(x) * Math.pow(Math.abs(x) / 46.6, 2.2)) / 46.6, gy = (Math.sign(y) * Math.pow(Math.abs(y) / 73.7, 2.2)) / 73.7, l = Math.hypot(gx, gy)
  return { p: [x, y], n: [gx / l, gy / l] }
})
const wrap = (k: number, n: number) => ((k % n) + n) % n
const OFF = 0.04 // the wall stands 4 cm back, off the plane on which the closed-shell check puts cameras
const dense = (k: number, d: number): [number, number] => { const f = FRONT[wrap(k, DENSE)]; return [f.p[0] + f.n[0] * (d + OFF), f.p[1] + f.n[1] * (d + OFF)] }
const denseAt = (k: number, d: number): [number, number] => { const i = Math.floor(k), f = k - i, a = dense(i, d), b = dense(i + 1, d); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] }

function buildDetail() {
  const Z_DECK = Z_POD + 0.03 // just off the whole metre, on which the closed-shell check walks
  const mem = new Part(), frit = new Part(), win = new Part(), lamp = new Part(), pitch = new Part(), seats = new Part(), dark = new Part()

  // --- 72 bays: the roof's columns, trusses and the facade's pleats.
  const M = 72, AN = Array.from({ length: M }, (_, k) => { const t = (k / M) * 2 * Math.PI; return Math.atan2(B * Math.sin(t), A * Math.cos(t)) })
  const F = (k: number) => AN[wrap(k, M)], out = (k: number): V3 => [Math.cos(F(k)), Math.sin(F(k)), 0], inw = (k: number): V3 => [-Math.cos(F(k)), -Math.sin(F(k)), 0]
  const tang = (k: number): V3 => [-Math.sin(F(k)), Math.cos(F(k)), 0]
  type Z = number | ((f: number) => number)
  const val = (z: Z, f: number) => (typeof z === 'number' ? z : z(f))
  const P = (k: number, r: Z, z: Z) => at(F(k), val(r, F(k)), val(z, F(k)))
  const loop = (p: Part, r0: Z, z0: Z, r1: Z, z1: Z, hint: 'out' | 'in' | 'up' | 'down') => {
    const h = (k: number) => (hint === 'out' ? out(k) : hint === 'in' ? inw(k) : hint === 'up' ? UP3 : DN3)
    const nv = (k: number): V3 => { const n = nrm3(crs(tang(k), plus(P(k, r1, z1), P(k, r0, z0), -1))); return dot(n, h(k)) < 0 ? [-n[0], -n[1], -n[2]] : n }
    for (let k = 0; k < M; k++) { const a = nv(k), b = nv(k + 1); quadN(p, P(k, r0, z0), P(k + 1, r0, z0), P(k + 1, r1, z1), P(k, r1, z1), a, b, b, a) }
  }

  // --- The membrane: 12 bands between ring tubes. Each stands nearly upright
  // from a ledge behind the tube below, then leans out over its last quarter
  // to its own tube (q8 from below, p10 from above). A thin rib on each of the
  // 72 columns makes the vertical pleats (q2).
  const zTop = (f: number) => H(f) - 0.7, NB = 12, LEDGE = 0.8
  const rFace = (f: number, s: number) => RO(f) - 0.8 - FLARE * (1 - Math.pow(s, 2.2)), zFace = (f: number, s: number) => Z_LOBBY + (zTop(f) - Z_LOBBY) * s
  for (let j = 0; j < NB; j++) {
    const s0 = j / NB, s1 = (j + 1) / NB, sm = s0 + 0.7 * (s1 - s0), foot = (f: number) => rFace(f, s0) - (j ? LEDGE : 0), knee = (f: number) => rFace(f, sm) - LEDGE * 0.75
    loop(mem, foot, (f) => zFace(f, s0), knee, (f) => zFace(f, sm), 'out')
    loop(mem, knee, (f) => zFace(f, sm), (f) => rFace(f, s1), (f) => zFace(f, s1), 'out')
    if (j) loop(mem, (f) => rFace(f, s0), (f) => zFace(f, s0), foot, (f) => zFace(f, s0), 'up')
    if (j) for (let k = 0; k < M; k++) {
      const u = tang(k), o = out(k), a = P(k, foot, (f) => zFace(f, s0)), b = P(k, knee, (f) => zFace(f, sm))
      const w = (q: V3, e: number) => plus(plus(q, u, e), o, 0.1)
      quadN(mem, w(a, -0.17), w(a, 0.17), w(b, 0.17), w(b, -0.17), o)
    }
  }

  // --- The open lobby under it: dark, a lit band, 72 raking columns.
  const rLob = (f: number) => rFace(f, 0) - 4
  loop(dark, rLob, Z_DECK, rLob, 7, 'out'); loop(win, rLob, 7, rLob, 8.6, 'out'); loop(dark, rLob, 8.6, rLob, Z_LOBBY, 'out')
  loop(dark, rLob, Z_LOBBY, (f) => rFace(f, 0), Z_LOBBY, 'down')
  for (let k = 0; k < M; k++) {
    const u = tang(k), o = out(k), sec = (r: number, z: number): V3[] => { const c = at(F(k), r, z); return [[-0.45, -0.6], [0.45, -0.6], [0.45, 0.6], [-0.45, 0.6]].map(([a, b]) => plus(plus(c, u, a), o, b)) }
    bar4(seats, sec(rFace(F(k), 0) - 2.3, Z_DECK - 0.1), sec(rFace(F(k), 0) - 1.6, Z_LOBBY + 0.05), false)
  }

  // --- The rim: white face and lip; the open triangular pockets between it
  // and the compression ring, 2.5 m wide at the sides and 8 m at the ends,
  // with a wedge-shaped bracket on every bay; the ring's white panels (p10).
  const RS = (f: number) => RO(f) - 2.5 - 5.5 * Math.sin(f) ** 2, RR = (f: number) => RS(f) - 3.6
  loop(mem, (f) => RO(f) - 0.8, zTop, RO, zTop, 'down')
  loop(mem, RO, zTop, RO, (f) => H(f) + 0.3, 'out')
  loop(mem, RO, (f) => H(f) + 0.3, (f) => RO(f) - 0.7, (f) => H(f) + 0.3, 'up')
  loop(mem, (f) => RO(f) - 2.2, (f) => H(f) - 1, (f) => RO(f) - 0.7, (f) => H(f) + 0.3, 'in')
  loop(dark, (f) => RO(f) - 2.2, (f) => H(f) - 1, RS, (f) => H(f) - 1, 'up')
  loop(mem, RS, (f) => H(f) - 1, RS, (f) => H(f) + 0.6, 'out')
  loop(mem, RS, (f) => H(f) + 0.6, RR, (f) => H(f) + 0.6, 'up')
  loop(mem, RR, (f) => H(f) - 0.2, RR, (f) => H(f) + 0.6, 'in')
  for (let k = 0; k < M; k++) {
    const u = tang(k), h = H(F(k)), r = RO(F(k)), rs = RS(F(k)), sec = (q: number, hw: number, z0: number, z1: number): V3[] => { const c = at(F(k), q, 0); return [[-hw, z0], [hw, z0], [hw, z1], [-hw, z1]].map(([a, z]) => { const v = plus(c, u, a); return [v[0], v[1], z] as V3 }) }
    bar4(mem, sec(r - 0.9, 0.2, h - 0.1, h + 0.2), sec(rs - 0.1, 1.5, h - 0.8, h + 0.45), false)
    bar4(dark, sec(rs + 0.05, 0.14, h + 0.4, h + 0.68), sec(rs - 3.65, 0.14, h + 0.4, h + 0.68), true, 0)
  }

  // --- The glass roof: fritted from the ring down to the clear ring, which
  // falls inward at the sides and rises at the ends (p10). Joints lie on both.
  const rG = RCL, zGl = (e: number) => (f: number) => HI(f) - 0.2 * e, rGl = (e: number) => (f: number) => RI(f) + (RCL(f) - RI(f)) * e // e 0 at the edge, 1 at the clear ring's outer side
  const lift = (z: (f: number) => number, d: number) => (f: number) => z(f) + d
  const FT = [0, 0.3, 0.65, 1], rFr = (f: number, t: number) => rG(f) + (RR(f) - rG(f)) * t, zFr = (f: number, t: number) => zGl(1)(f) + (H(f) + 0.1 - zGl(1)(f)) * (1 - Math.pow(1 - t, 1.4))
  for (let i = 0; i < 3; i++) loop(frit, (f) => rFr(f, FT[i]), (f) => zFr(f, FT[i]), (f) => rFr(f, FT[i + 1]), (f) => zFr(f, FT[i + 1]), 'up')
  loop(mem, RI, lift(zGl(0), -0.35), RI, zGl(0), 'in')
  // edge, two steel joints and the ring beam are inlaid in the glass, not laid on it
  for (const [e0, e1, p] of [[0, 0.04, mem], [0.04, 0.335, win], [0.335, 0.35, frit], [0.35, 0.655, win], [0.655, 0.67, frit], [0.67, 0.955, win], [0.955, 1, dark]] as [number, number, Part][]) loop(p, rGl(e0), zGl(e0), rGl(e1), zGl(e1), 'up')
  for (const [e0, e1, p] of [[0, 0.33, frit], [0.33, 0.345, seats], [0.345, 0.66, frit], [0.66, 0.675, seats], [0.675, 1, frit]] as [number, number, Part][]) loop(p, rGl(e0), lift(zGl(e0), -0.35), rGl(e1), lift(zGl(e1), -0.35), 'down')
  for (let k = 0; k < M; k++) {
    // a radial joint per bay across the clear ring, and the four wide joints of the whole roof (p10)
    const u = tang(k), g = F(k), line = (p: Part, r0: number, z0: number, r1: number, z1: number, hw: number) => { const a = at(g, r0, z0), b = at(g, r1, z1); facet(p, plus(a, u, -hw), plus(a, u, hw), plus(b, u, hw), plus(b, u, -hw), UP3) }
    line(frit, rGl(0.045)(g), zGl(0.045)(g) + 0.24, rGl(0.96)(g), zGl(0.96)(g) + 0.24, 0.1)
    if (k % 18 === 9) for (let i = 0; i < 3; i++) line(dark, rFr(g, FT[i]) + (i ? 0 : 0.5), zFr(g, FT[i]) + 0.16, rFr(g, FT[i + 1]) - (i === 2 ? 0.1 : 0), zFr(g, FT[i + 1]) + 0.16, 0.28)
  }

  // --- Under the clear ring: the lower tension ring, the pale fascia,
  // the strip of pitch lights, the wall up to the glass (p3, in6).
  const rT = (f: number) => RCL(f) - 3, ZT = 35.6
  loop(mem, rT, ZT, (f) => rG(f) - 0.9, 39.1, 'in')
  loop(dark, (f) => rG(f) - 0.9, 39.1, (f) => rG(f) - 0.75, 39.9, 'in')
  loop(mem, (f) => rG(f) - 0.75, 39.9, rG, lift(zGl(1), -0.35), 'in')
  loop(dark, (f) => rT(f) - 0.45, ZT - 0.5, (f) => rT(f) - 0.45, ZT + 0.05, 'in')
  loop(dark, (f) => rT(f) - 0.45, ZT + 0.05, (f) => rT(f) + 0.1, ZT + 0.05, 'up')
  loop(dark, (f) => rT(f) - 0.45, ZT - 0.5, (f) => rT(f) + 0.4, ZT - 0.5, 'down')
  loop(dark, (f) => rT(f) + 0.4, ZT - 0.5, (f) => rT(f) + 0.4, ZT + 0.05, 'out')
  // the lower membrane, out to the facade's columns, and its dark chords
  // The facade's inner skin stays 1.4 m behind the bands at every height, also where the rim is low.
  const rW = (f: number, z: number) => rFace(f, (z - Z_LOBBY) / (zTop(f) - Z_LOBBY)) - LEDGE - 1.4, zCo = (f: number) => 36 + 6 * Math.cos(f) ** 2, zW = (t: number) => (f: number) => 26.4 + (zCo(f) - 26.4) * t
  // the facade's bands seen through the open gap above the stands (p3)
  for (let k = 0; k < M; k++) if (Math.abs(Math.sin((F(k) + F(k + 1)) / 2)) < 0.8 || k === M - 1) for (const t of [0.15, 0.4, 0.62, 0.84]) {
    const q = (j: number, d: number) => { const f = F(j), z = zW(t + d)(f); return at(f, rW(f, z) - 0.35, z) }
    facet(seats, q(k, 0), q(k + 1, 0), q(k + 1, 0.035), q(k, 0.035), inw(k))
  }
  loop(mem, rT, ZT, (f) => rW(f, zCo(f)), zCo, 'down')
  for (const t of [0, 1, 2]) loop(mem, (f) => rW(f, zW(t / 3)(f)), zW(t / 3), (f) => rW(f, zW((t + 1) / 3)(f)), zW((t + 1) / 3), 'in')
  for (let k = 0; k < M; k++) {
    const f = F(k), u = tang(k), o = out(k), v3 = (r: number, z: number) => at(f, r, z), T = rT(f), W = rW(f, zCo(f))
    const sec = (r: number, z: number, hw: number, h: number): V3[] => { const c = v3(r, z); return [plus(plus(c, u, -hw), UP3, h), plus(plus(c, u, hw), UP3, h), plus(plus(c, u, hw), UP3, -h), plus(plus(c, u, -hw), UP3, -h)] }
    rod(dark, sec(T + 0.5, ZT - 0.1, 0.35, 0.35), sec(W - 1, zCo(f) - 0.1, 0.35, 0.35))
    // the cable truss's curved chord, from the ring up to the glass edge
    const c0 = sec(T - 0.1, ZT, 0.14, 0.2), c1 = sec(rGl(0.52)(f), HI(f) - 3.6, 0.14, 0.2), c2 = sec(RI(f) + 0.4, HI(f) - 0.5, 0.14, 0.2)
    rod(mem, c0, c1, c2)
    // three lamps per bay (four or five in p3)
    for (let q = 0; q < 3; q++) {
      const t = (q + 0.5) / 3, a = P(k, (g) => rG(g) - 1, 39.2), b = P(k + 1, (g) => rG(g) - 1, 39.2), g = mix3(a, b, t), w = nrm3(plus(b, a, -1)), hi: V3 = [0, 0, 0.6]
      facet(lamp, plus(g, w, -0.42), plus(g, w, 0.42), plus(plus(g, w, 0.42), hi), plus(plus(g, w, -0.42), hi), inw(k))
    }
    // the raking concrete column before the outer membrane
    const col = (r: number, z: number): V3[] => [[-0.55, -0.7], [0.55, -0.7], [0.55, 0.7], [-0.55, 0.7]].map(([a, b]) => plus(plus(v3(r, z), u, a), o, b))
    rod(seats, ...[0, 0.5, 1].map((t) => col(rW(f, zW(t)(f)) - 1.1, zW(t)(f) + 0.2 * t)))
  }

  // --- The stands: 28 aisles, three chords of seats between them.
  const acc = [0]
  for (let k = 0; k < DENSE; k++) { const a = dense(k, 12), b = dense(k + 1, 12); acc.push(acc[k] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
  const idx = (s: number) => { s = wrap(s, acc[DENSE]); let lo = 0, hi = DENSE; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (acc[m] <= s) lo = m; else hi = m } return lo + (s - acc[lo]) / (acc[lo + 1] - acc[lo]) }
  const NA = 28, st: { k: number; aisle: boolean }[] = [], pitchL = acc[DENSE] / NA
  for (let i = 0; i < NA; i++) { const s = (i + 0.5) * pitchL; st.push({ k: idx(s - 0.7), aisle: true }); for (let j = 0; j < 3; j++) st.push({ k: idx(s + 0.7 + ((pitchL - 1.4) * j) / 3), aisle: false }) }
  const NS = st.length
  const S = (i: number, d: number, z: number): V3 => { const q = denseAt(st[wrap(i, NS)].k + DENSE, d); return [q[0], q[1], z] }
  const SN = (i: number): V3 => { const f = FRONT[wrap(Math.round(st[wrap(i, NS)].k), DENSE)]; return [f.n[0], f.n[1], 0] }
  const IN3 = (i: number): V3 => { const n = SN(i); return [-n[0], -n[1], 0] }
  /** Folded plan angle, degrees from the x axis, at station i or the middle of cell i. */
  const fold = (q: V3) => (Math.atan2(Math.abs(q[1]), Math.abs(q[0])) * 180) / Math.PI
  const GAP = 27
  const inGap = (i: number) => fold(mix3(S(i, 30, 0), S(i + 1, 30, 0), 0.5)) < GAP
  /** Top of the upper tier: a wave, high at the ends and beside the gaps, low between (in6). */
  const zUp = (i: number) => 31.9 + 2.6 * Math.cos((6 * (Math.max(GAP, fold(S(i, 40, 0))) - GAP) * Math.PI) / 180)
  const dUp = (i: number) => 22.4 + (zUp(i) - 22.5) / 0.55

  type Strip = { dir: [number, number]; half: number; d1: number }
  const TUN = 12.6
  const tunnels: Strip[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => ({ dir: [0.545 * sx, 0.8384 * sy] as [number, number], half: 2.6, d1: TUN }))
  const clip = (poly: V3[], g: (q: V3) => number) => {
    const o: V3[] = []
    poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], x = g(a), y = g(b); if (x >= 0) o.push(a); if ((x > 0 && y < 0) || (x < 0 && y > 0)) o.push(mix3(a, b, x / (x - y))) })
    return o
  }
  /** One convex face of a row, cut where a tunnel crosses it. */
  const lay = (p: Part, poly: V3[], d: number, n: V3 | V3[], cut: Strip[]) => {
    let rest = [poly], whole = true
    for (const s of cut) {
      const off = (q: V3) => q[0] * -s.dir[1] + q[1] * s.dir[0]
      if (d >= s.d1 || !poly.some((q) => q[0] * s.dir[0] + q[1] * s.dir[1] > 0) || poly.every((q) => off(q) > s.half) || poly.every((q) => off(q) < -s.half)) continue
      whole = false
      rest = rest.flatMap((r) => [clip(r, (q) => -s.half - off(q)), clip(r, (q) => off(q) - s.half)]).filter((r) => r.length > 2)
    }
    for (const r of rest) for (let k = 1; k + 1 < r.length; k++) {
      const [a, b, c] = [r[0], r[k], r[k + 1]]
      if (Math.hypot(...crs(plus(b, a, -1), plus(c, a, -1))) < 1e-4) continue
      const N3 = Array.isArray(n[0]) ? (n as V3[]) : null
      p.tri(a, b, c, undefined, undefined, undefined, !N3 ? [n as V3, n as V3, n as V3] : whole && r.length === 4 ? [N3[0], N3[k], N3[k + 1]] : [N3[0], N3[0], N3[0]])
    }
  }
  /** Seats: pale grey with short runs of whiter ones scattered (p3; the places are invented); the west middle tier's block is black (in3). */
  const seatOf = (i: number, tierNo: number, r: number): Part => {
    if (st[i].aisle) return mem
    const q = S(i, 18, 0)
    if (tierNo === 1 && q[0] < 0 && Math.abs(q[1]) < 38) return dark
    return seats
  }
  const tier = (no: number, d0: number, z0: number, d1: (i: number) => number, z1: (i: number) => number, steps: number, use: (i: number) => boolean, cut: Strip[] = []) => {
    for (let r = 0; r < steps; r++) for (let i = 0; i < NS; i++) {
      if (!use(i)) continue
      const D = (j: number, q: number) => d0 + ((d1(j) - d0) * q) / steps, ZZ = (j: number, q: number) => z0 + ((z1(j) - z0) * q) / steps, p = seatOf(i, no, r), l = i + 1
      const pt = (t: number, qd: number, qz: number, up = 0) => { const v = mix3(S(i, D(i, qd), ZZ(i, qz)), S(l, D(l, qd), ZZ(l, qz)), t); return [v[0], v[1], v[2] + up] as V3 }
      const face4 = (m: Part, a: number, b: number) => lay(m, [pt(a, r, r), pt(b, r, r), pt(b, r, r + 1), pt(a, r, r + 1)], D(i, r), [IN3(i), IN3(l), IN3(l), IN3(i)], cut)
      // a run of whiter seats, set into the row's face or lying on its tread
      const h = p !== seats || no === 2 ? 1 : cell(i, r, no), t0 = 0.05 + 0.45 * cell(r, i, no + 5), t1 = t0 + 0.18 + 0.27 * cell(r, no, i)
      if (h < 0.2) { face4(p, 0, t0); face4(mem, t0, t1); face4(p, t1, 1) } else face4(p, 0, 1)
      lay(p, [pt(0, r, r + 1), pt(1, r, r + 1), pt(1, r + 1, r + 1), pt(0, r + 1, r + 1)], D(i, r), UP3, cut)
      if (h >= 0.2 && h < 0.42) lay(mem, [pt(t0, r + 0.2, r + 1, 0.07), pt(t1, r + 0.2, r + 1, 0.07), pt(t1, r + 0.6, r + 1, 0.07), pt(t0, r + 0.6, r + 1, 0.07)], D(i, r), UP3, cut)
    }
  }
  const ring = (p: Part | ((i: number) => Part), d0: number, z0: number, d1: number, z1: number, dir: 'in' | 'up' | 'down', use: (i: number) => boolean = () => true, cut: Strip[] = []) => {
    for (let i = 0; i < NS; i++) if (use(i)) lay(typeof p === 'function' ? p(i) : p, [S(i, d0, z0), S(i + 1, d0, z0), S(i + 1, d1, z1), S(i, d1, z1)], d0, dir === 'up' ? UP3 : dir === 'down' ? DN3 : [IN3(i), IN3(i + 1), IN3(i + 1), IN3(i)], cut)
  }
  const all = () => true, solid = (i: number) => !inGap(i)
  // lower tier, walkway, dark concourse. The front row is at 1.8 m (in6).
  const LF = 1.8
  ring(mem, 0, 0, 0, LF, 'in', all, tunnels)
  tier(0, 0, LF, () => 17, () => 9.6, 6, all, tunnels)
  ring(dark, 17, 9.6, 20, 9.6, 'up'); ring(dark, 20, 9.6, 20, 11.2, 'in')
  // middle tier
  ring(mem, 11.5, 11.2, 11.5, 12.8, 'in'); ring(dark, 11.5, 11.2, 20, 11.2, 'down'); ring(mem, 11.5, 12.8, 12, 12.3, 'up')
  tier(1, 12, 12.3, () => 24.5, () => 20.4, 5, all)
  // the boxes' glass wall
  ring(dark, 24.5, 20.4, 26.5, 20.4, 'up'); ring((i) => (st[i].aisle ? seats : win), 26.5, 20.4, 26.5, 21.8, 'in')
  // upper tier with its wavy back wall, and the plain deck behind it
  ring(mem, 22, 21.8, 22, 23, 'in'); ring(dark, 22, 21.8, 26.5, 21.8, 'down'); ring(mem, 22, 23, 22.4, 22.5, 'up')
  tier(2, 22.4, 22.5, dUp, zUp, 7, solid)
  const deckEnd = (i: number, z: number): V3 => { const q = S(i, 30, 0), f = Math.atan2(q[1], q[0]); return at(f, rW(f, z) + 0.15, z) }
  for (let i = 0; i < NS; i++) {
    const l = i + 1, a = inGap(i) ? 26 : dUp(i), b = inGap(i) ? 26 : dUp(l), za = inGap(i) ? 26.7 : zUp(i), zb = inGap(i) ? 26.7 : zUp(l)
    if (solid(i)) { // its parapet, 0.9 m
      facet(mem, S(i, a, za), S(l, b, zb), S(l, b, zb + 0.9), S(i, a, za + 0.9), IN3(i)); facet(mem, S(i, a, za + 0.9), S(l, b, zb + 0.9), S(l, b + 0.4, zb + 0.9), S(i, a + 0.4, za + 0.9), UP3)
      facet(mem, S(i, a + 0.4, za), S(l, b + 0.4, zb), S(l, b + 0.4, zb + 0.9), S(i, a + 0.4, za + 0.9), SN(i))
    }
    const e = solid(i) ? 0.4 : 0
    facet(seats, S(i, a + e, za), S(l, b + e, zb), deckEnd(l, zb), deckEnd(i, za), UP3)
  }
  // the gaps in the long sides: a row of seats, open suites, two rows above
  ring((i) => seatOf(i, 2, 0), 22.4, 22.5, 24.6, 22.5, 'up', inGap)
  ring((i) => (st[i].aisle ? seats : dark), 24.6, 22.5, 24.6, 25.4, 'in', inGap)
  ring((i) => seatOf(i, 2, 1), 24.6, 25.4, 24.6, 26.1, 'in', inGap); ring((i) => seatOf(i, 2, 2), 24.6, 26.1, 26, 26.1, 'up', inGap); ring((i) => seatOf(i, 2, 3), 26, 26.1, 26, 26.7, 'in', inGap)
  // cheek walls where the upper tier stops, and the beam arching over the gap (p3, in6)
  for (let i = 0; i < NS; i++) if (inGap(i) !== inGap(i - 1)) {
    const j = i, side = inGap(i) ? 1 : -1, n = SN(j), t: V3 = [-n[1] * side, n[0] * side, 0] // toward the gap
    const D = dUp(j), z1 = zUp(j), zt = (d: number) => (d >= D ? z1 + (d < D + 0.4 ? 0.9 : 0) : 22.5 + ((z1 - 22.5) * (Math.floor(((d - 22.4) / (D - 22.4)) * 7) + 1)) / 7), zg = (d: number) => (d < 24.6 ? 22.5 : d < 26 ? 26.1 : 26.7)
    const ds = [...Array.from({ length: 8 }, (_, q) => 22.4 + ((D - 22.4) * q) / 7), D + 0.4, 24.6, 26].sort((a, b) => a - b).filter((d, q, l) => !q || d - l[q - 1] > 1e-6)
    ds.forEach((a, q) => {
      const last = q + 1 === ds.length, m = last ? a + 1 : (a + ds[q + 1]) / 2, hi = zt(m), lo = zg(m)
      const e0 = S(j, a, 0), e1 = last ? deckEnd(j, 26.7) : S(j, ds[q + 1], 0), w = (v: V3, z: number): V3 => [v[0], v[1], z]
      if (Math.abs(hi - lo) > 1e-3) quadN(mem, w(e0, Math.min(hi, lo)), w(e1, Math.min(hi, lo)), last ? deckEnd(j, Math.max(hi, lo)) : w(e1, Math.max(hi, lo)), w(e0, Math.max(hi, lo)), hi > lo ? t : [-t[0], -t[1], 0])
    })
  }
  for (const sx of [1, -1]) {
    const pt = (q: number): V3 => { const y = -46 + 92 * q, w = Math.sin(Math.PI * q); return [sx * (88 + 2.5 * w), y, 34.9 + 2.9 * w] }
    for (let q = 0; q < 8; q++) { const s = (c: V3): V3[] => [[c[0] - 0.5, c[1], c[2] - 0.6], [c[0] + 0.5, c[1], c[2] - 0.6], [c[0] + 0.5, c[1], c[2] + 0.6], [c[0] - 0.5, c[1], c[2] + 0.6]]; bar4(mem, s(pt(q / 8)), s(pt((q + 1) / 8)), false) }
    for (const q of [0, 1]) { const c = pt(q); facet(mem, [c[0] - 0.5, c[1], c[2] - 0.6], [c[0] + 0.5, c[1], c[2] - 0.6], [c[0] + 0.5, c[1], c[2] + 0.6], [c[0] - 0.5, c[1], c[2] + 0.6], [0, q ? 1 : -1, 0]) }
  }
  // the entrances at the foot of every middle- and upper-tier aisle (p3, in6)
  for (let i = 0; i < NS; i++) if (st[i].aisle) for (const [d, z0, z1, use] of [[14.6, 12.4, 15.6, true], [25.4, 22.6, 25.6, solid(i) && solid(i - 1)]] as [number, number, number, boolean][]) {
    if (!use) continue
    const n = SN(i), u: V3 = [-n[1], n[0], 0], c = mix3(S(i, d, 0), S(i + 1, d, 0), 0.5)
    boxUV(mem, c, u, n, 1.8, 1.5, z0, z1); boxUV(dark, plus(c, n, -1.53), u, n, 1.25, 0.09, z0 + 0.25, z1 - 0.75)
  }
  // the box in the middle of the east side's middle tier (p3, pan)
  boxUV(mem, [46.6 + 16, 0, 0], [0, 1, 0], [1, 0, 0], 4.2, 2.4, 13, 17.4); boxUV(dark, [46.6 + 13.55, 0, 0], [0, 1, 0], [1, 0, 0], 0.5, 0.1, 14.4, 15.9)
  // two video walls in the dips of the upper tier: north-east (pan), south-west (in3, in6)
  for (const deg0 of [49, -131]) {
    const a = deg(deg0), v: V3 = [Math.cos(a), Math.sin(a), 0], u: V3 = [-v[1], v[0], 0], R = se(a, 46.6, 73.7, 3.2) + 32.6
    boxUV(dark, [v[0] * R, v[1] * R, 0], u, v, 5.8, 0.5, 28.2, 35.1)
    boxUV(win, [v[0] * (R - 0.56), v[1] * (R - 0.56), 0], u, v, 5.4, 0.12, 28.7, 34.7)
  }
  // the four corner tunnels
  for (const s of tunnels) {
    const v: V3 = [s.dir[0], s.dir[1], 0], u: V3 = [-v[1], v[0], 0]
    const along = (d: number, w = 0) => { for (let i = 0; i < NS; i++) { const a = S(i, d, 0), b = S(i + 1, d, 0), x = dot(a, u) - w, y = dot(b, u) - w; if (x * y <= 0 && dot(a, v) > 0) { const f = x / (x - y); return dot(mix3(a, b, f), v) } } return 0 }
    const r0 = Math.min(along(0), along(0, 2.9), along(0, -2.9)) - 0.3, r1 = along(TUN) + 0.9, zt = LF + ((9.6 - LF) * TUN) / 17 + 1.6, p = (r: number, w: number, z: number): V3 => [v[0] * r + u[0] * w, v[1] * r + u[1] * w, z]
    quadN(seats, p(r0, -2.47, 0.4), p(r1, -2.47, 0.4), p(r1, 2.47, 0.4), p(r0, 2.47, 0.4), UP3)
    quadN(seats, p(r0, -2.45, 0), p(r0, 2.45, 0), p(r0, 2.45, 0.4), p(r0, -2.45, 0.4), [-v[0], -v[1], 0])
    quadN(dark, p(r1 - 1.1, -2.6, 0), p(r1 - 1.1, 2.6, 0), p(r1 - 1.1, 2.6, zt - 1.3), p(r1 - 1.1, -2.6, zt - 1.3), [-v[0], -v[1], 0])
    boxUV(mem, p(r1 + 0.3, 0, 0), u, v, 2.95, 1.7, zt - 1.4, zt)
    for (const w of [-1, 1]) { const sec = (r: number, z: number): V3[] => [p(r, w * 2.45, 0), p(r, w * 2.9, 0), p(r, w * 2.9, z), p(r, w * 2.45, z)]; bar4(mem, sec(r0, LF + 1.5), sec(r1 + 1.6, zt + 1.1)) }
  }

  // --- The pitch fan, as in the low model (for the map's terrain).
  for (let i = 0; i < NS; i++) pitch.tri([0, 0, 0.3], S(i, 0, 0.3), S(i + 1, 0, 0.3), undefined, undefined, undefined, [UP3, UP3, UP3])

  // --- The podium: deck, walls with the parking colonnade as deep bays, a
  // parapet, the south stair in steps with its gate pylons (p10, q2, q8).
  const NP = 144, Q = (k: number) => (wrap(k, NP) / NP) * 2 * Math.PI, pq = (k: number, r: number, z: number) => at(Q(k), r, z)
  const span = (k: number, lo: number, hi: number) => { const c = wrap(BEARING + 90 - ((k + 0.5) / NP) * 360, 360); return c > lo && c < hi }
  for (let k = 0; k < NP; k++) {
    const l = k + 1, a = RP(Q(k)), b = RP(Q(l)), o0: V3 = [Math.cos(Q(k)), Math.sin(Q(k)), 0], o1: V3 = [Math.cos(Q(l)), Math.sin(Q(l)), 0], om = nrm3(plus(o0, o1))
    quadN(seats, pq(k, RO(Q(k)) - 19, Z_DECK), pq(l, RO(Q(l)) - 19, Z_DECK), pq(l, b, Z_DECK), pq(k, a, Z_DECK), UP3)
    const stair = span(k, 169, 194)
    if (!stair) { // parapet
      quadN(mem, pq(k, a, Z_DECK), pq(l, b, Z_DECK), pq(l, b, Z_DECK + 1), pq(k, a, Z_DECK + 1), o0, o1)
      quadN(mem, pq(k, a, Z_DECK + 1), pq(l, b, Z_DECK + 1), pq(l, b - 0.35, Z_DECK + 1), pq(k, a - 0.35, Z_DECK + 1), UP3)
      quadN(mem, pq(k, a - 0.35, Z_DECK), pq(l, b - 0.35, Z_DECK), pq(l, b - 0.35, Z_DECK + 1), pq(k, a - 0.35, Z_DECK + 1), [-o0[0], -o0[1], 0], [-o1[0], -o1[1], 0])
    }
    if (!span(k, 201, 277)) { quadN(seats, pq(k, a, 0), pq(l, b, 0), pq(l, b, Z_DECK), pq(k, a, Z_DECK), o0, o1); continue }
    const w = (s: number, z: number, back = 0): V3 => { const q = plus(mix3(pq(k, a, 0), pq(l, b, 0), s), om, -back); return [q[0], q[1], z] }, sd = nrm3(plus(w(1, 0), w(0, 0), -1)), s0 = 0.1, s1 = 0.9, zb = 4.4
    quadN(seats, w(0, 0), w(s0, 0), w(s0, Z_DECK), w(0, Z_DECK), om); quadN(seats, w(s1, 0), w(1, 0), w(1, Z_DECK), w(s1, Z_DECK), om); quadN(seats, w(s0, zb), w(s1, zb), w(s1, Z_DECK), w(s0, Z_DECK), om)
    quadN(dark, w(s0, 0, 4), w(s1, 0, 4), w(s1, 3.6, 4), w(s0, 3.6, 4), om); quadN(win, w(s0, 3.6, 4), w(s1, 3.6, 4), w(s1, zb, 4), w(s0, zb, 4), om)
    quadN(dark, w(s0, zb), w(s1, zb), w(s1, zb, 4), w(s0, zb, 4), DN3); quadN(dark, w(s0, 0.05), w(s1, 0.05), w(s1, 0.05, 4), w(s0, 0.05, 4), UP3)
    quadN(seats, w(s0, 0), w(s1, 0), w(s1, 0.05), w(s0, 0.05), om) // the wall under the bay's floor, down to the ground
    quadN(seats, w(s0, 0), w(s0, 0, 4), w(s0, zb, 4), w(s0, zb), sd); quadN(seats, w(s1, 0), w(s1, 0, 4), w(s1, zb, 4), w(s1, zb), [-sd[0], -sd[1], 0])
  }
  const ks = Array.from({ length: NP }, (_, k) => k).filter((k) => span(k, 169, 194)), STEP = 12, RUN = 26.2 // ends where the low's stair ends, so both stand at one height on the map
  for (const k of ks) for (let s = 0; s < STEP; s++) {
    const l = k + 1, r = (kk: number, q: number) => RP(Q(kk)) + (RUN * q) / STEP, z = Z_DECK - (Z_DECK * (s + 1)) / (STEP + 1), z1 = Z_DECK - (Z_DECK * (s + 2)) / (STEP + 1), n: V3 = at((Q(k) + Q(k + 1) - (k + 1 === NP ? -2 * Math.PI : 0)) / 2, 1, 0)
    quadN(seats, pq(k, r(k, s), z), pq(l, r(l, s), z), pq(l, r(l, s + 1), z), pq(k, r(k, s + 1), z), UP3)
    quadN(seats, pq(k, r(k, s + 1), z1), pq(l, r(l, s + 1), z1), pq(l, r(l, s + 1), z), pq(k, r(k, s + 1), z), n)
  }
  for (const [k, sg] of [[ks[0], -1], [ks[ks.length - 1] + 1, 1]] as [number, number][]) {
    // the stair's side walls, a metre proud of the steps
    const t: V3 = [-Math.sin(Q(k)) * sg, Math.cos(Q(k)) * sg, 0], sec = (r: number, z: number): V3[] => [plus(at(Q(k), r, 0), t, -0.05), plus(at(Q(k), r, 0), t, 0.45), plus(at(Q(k), r, z), t, 0.45), plus(at(Q(k), r, z), t, -0.05)]
    bar4(mem, sec(RP(Q(k)) - 0.3, Z_DECK + 1), sec(RP(Q(k)) + RUN + 0.2, 1.2))
  }
  const f0 = Q(ks[0]), f1 = Q(ks[ks.length - 1] + 1)
  for (let q = 0; q < 12; q++) {
    const f = f0 + ((f1 - f0) * (q + 0.5)) / 12, v: V3 = [Math.cos(f), Math.sin(f), 0], u: V3 = [-v[1], v[0], 0], c = at(f, RP(f) + RUN + 2.6, 0)
    boxUV(mem, c, u, v, 0.45, 0.45, 0, 5.3); boxUV(dark, plus(c, u, 1.9), u, v, 1.45, 1, 0, 2.8)
  }

  // Night (k1): the membrane glows warm, brightest at its foot; the bowl is
  // bright, the glass roof faint, the podium dark but for the colonnade.
  const mod = (p: V3) => Math.hypot(p[0], p[1]) - RO(Math.atan2(p[1], p[0]))
  const fMem = (p: V3, n: V3) => { const e = mod(p); return p[2] < 8 ? (e > 0 ? 0.15 : 0.55) : e > -FLARE - 3 && n[0] * p[0] + n[1] * p[1] > 0 ? 0.85 - 0.5 * Math.min(1, (p[2] - Z_LOBBY) / 34) : 0.6 }
  const fSeat = (p: V3) => (mod(p) > -22 && p[2] < 10 ? 0.12 : 0.55)
  return [
    { part: mem, material: { ...finish('ct-membrane', 0xe2e3e0), floodlight: fMem } },
    { part: frit, material: { name: 'glass', color: 0xcddcdf, roughness: 0.3, floodlight: () => 0.22 } },
    { part: win, material: { name: 'window-clear', color: 0x7f919d, roughness: 0.24 } },
    { part: lamp, material: FLOODLIGHT },
    { part: pitch, material: finish('ct-pitch', 0x7fa35c, 0.95) },
    { part: seats, material: { ...finish('ct-seats', 0xa4aaad), floodlight: fSeat } },
    { part: dark, material: finish('ct-dark', 0x4d5359) },
  ]
}

if (import.meta.main) {
  await save('cpt-cape-town-stadium', 'Cape Town Stadium', [-33.9034476, 18.4111472], BEARING, lifted(build()), 5000)
  await writeModel('cpt-cape-town-stadium.detail.glb', 'Cape Town Stadium', lifted(buildDetail() as Slot[], LIFT_DETAIL), { anchor: [18.4111472, -33.9034476], bearing: BEARING }, 40_000, 1_500_000)
}
