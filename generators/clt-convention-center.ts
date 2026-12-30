/**
 * Charlotte Convention Center (501 S College St, opened 1995, Thompson,
 * Ventulett, Stainback & Associates; expanded 2021) — original procedural
 * geometry, CC0-1.0.
 * bun generators/clt-convention-center.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * ground. Anchor = centroid of the OSM outline way/239813217,
 * 35.2221174, -80.8453989. Its walls run at 50° / 140°, so the catalog
 * bearing is 50: model +y points up College Street (NE, toward MLK Blvd),
 * +x toward Brevard Street; College is the -x face, Stonewall St (now
 * Brooklyn Village Ave) the -y face.
 *
 * Identity, in order: a very large, low, cream precast block filling the
 * whole block between College and Brevard; the white barrel-vaulted
 * concourses that cross it (College to Brevard) and run up beside the LYNX
 * tracks to MLK, meeting at a glass-domed rotunda over a raised hub; arched
 * glass entrances at the vault ends under bold curved white hoods between
 * precast pylons; the 2021 rounded glass corner at College/Stonewall and the
 * bridge over Stonewall to the Westin.
 *
 * Evidence:
 *  - plan: OSM outline way/239813217 and its 55 building:parts (way/
 *    1352238822-884) plus the hub relation/18569997; USGS NAIP orthophoto
 *    (tools/usgs.py naip, fetched Oct 2026) for the vaults, rotunda, roof
 *    ridges and the Stonewall bridge, which OSM does not map.
 *  - heights: lidar USGS_LPC_NC_Phase4_Mecklenburg_2016 (flown 2016-17),
 *    1 m grid. Base = ground_min + 4.7 m (the Stonewall/Brevard corner, the
 *    lowest ground under the footprint); ground rises ~9.5 m to MLK and ~7 m
 *    to College (plane fit, used only to start facade detail above grade).
 *    Measured above base: hall roof 19.7, College wall 22.4, cross ridges
 *    22.2-23, clerestory band 25.2, trench vent towers 28.1, concourse eaves
 *    ~23 under 25.6-26 crowns, hub 30.3, rotunda dome 39.2, spine 21 under
 *    ~24, ballroom 19.7 / 24.2 / 25.8 cross, MLK portal 21.3, court canopy
 *    11. OSM part heights agree with these within ~1 m.
 *  - 2021 work (after the flight): the Stonewall-side meeting rooms take
 *    OSM's heights (19-23 m; the 2016 lidar shows ~11 m there); the rounded
 *    corner follows OSM's arc (fitted: centre -110.5/-72.5, radius 20 m, a
 *    quarter circle), glass from the plinth to 20.2 m under a 1.6 m cornice,
 *    in two-storey bands, height and teal-green glass (window #5b7c81)
 *    from Mapillary 2022 image 180334787811096; the
 *    bridge is corrected below.
 *  - published: opened 1995, TVS architects, 280,000 sq ft exhibit space,
 *    LYNX passes through it, $110M expansion with the Westin bridge
 *    completed Oct 2021 (Wikipedia, "Charlotte Convention Center").
 *  - colour: precast panels cream-beige in every daylight photo (sunlit
 *    ~#e6dcc8, shade ~#cfc3ad) -> ccc-precast #e9dcc6; white membrane roofs
 *    on NAIP, drawn a light grey (#d3d6d7), the vaults and
 *    hoods with them; glazing = window; the rotunda's dome = glass.
 *
 * Photos (evidence):
 *  - "Charlotte Convention Center in 2017.jpg", Kenneth C. Zirkel, CC BY-SA
 *    4.0, https://commons.wikimedia.org/wiki/File:Charlotte_Convention_Center_in_2017.jpg
 *    (MLK entrance: hood, arched glass, pylons)
 *  - "Entrance to Charlotte, NC, Convention Center IMG 5243.JPG", Billy
 *    Hathorn, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Entrance_to_Charlotte,_NC,_Convention_Center_IMG_5243.JPG
 *  - "Charlotte NC Convention Center 2007.jpg", Kenneth C. Zirkel, CC BY-SA
 *    4.0, https://commons.wikimedia.org/wiki/File:Charlotte_NC_Convention_Center_2007.jpg
 *    (College entrance and pylon)
 *  - "Charlotte Convention Center", pasa47, CC BY 2.0,
 *    https://www.flickr.com/photos/53301297@N00/49721488483 (MLK side, tracks)
 *  - "Charlotte Skyline From the Caldwell Street South Blvd bridge.jpg", John
 *    Ashley, CC BY 2.0, https://commons.wikimedia.org/wiki/File:Charlotte_Skyline_From_the_Caldwell_Street_South_Blvd_bridge.jpg
 *    (the long low mass from the south)
 *  - "3rd Street (LYNX station).jpg", Patriarca12, CC BY-SA 3.0,
 *    https://commons.wikimedia.org/wiki/File:3rd_Street_(LYNX_station).jpg
 *    (the spine's vault beside the tracks)
 *  - Mapillary (CC BY-SA 4.0), contributors' images 180334787811096
 *    (rounded corner, 2022), 501434965148436 (Stonewall face), 1063116400872692
 *    (MLK face), 527573339047805 (College St), 1121186182150504 and
 *    485654926906582 (Brevard).
 * Look-only: tvsdesign.com's photos of the 2021 work. No commercial imagery.
 *
 * Estimated: window and bay sizes (photos, no dimensions), pylon sizes, the
 * hoods' fascia, the court's glass wall height.
 *
 * Doubts: no licensed photo shows the 2021 Stonewall facade squarely, so it is
 * drawn like the 1995 faces, nor the wall under the Brevard walkway, which is
 * left plain (the old model had doors there that no photo supports); the College St
 * face between the entrance and the corner is mostly hidden by trees in
 * every photo. The "spires" in the brief's note were not found: the 2016
 * lidar has nothing above the 39 m dome, and the College St photos show
 * pylons and a lattice sign frame, not towers; the arched entrances under
 * their hoods are the curved glass features modelled.
 *
 * Left out: rooftop plant, the lattice frames' braces, the banners' small logo.
 *
 * Reworked December 2026 for its signs. STYLE.md letters only famous signs;
 * the user asked for this building's own, so it is an exception.
 *  - CHARLOTTE CONVENTION CENTER in white geometric capitals (a Futura) on the
 *    slate canopy beam over the doors, at MLK and at College: letters 0.5 m
 *    high, about 10 m long, measured on Hathorn's square-on photo (51 px/m at
 *    the glass, from the lidar's eave and roof width). Detail model
 *    only: they cannot be read from afar.
 *  - the same name in three small lines on a pylon at each of the two.
 *  - the video screen on College Street: a two-sided wedge 9.5 m long, plan
 *    from the state aerial, height 5.7 m from the proportions in Harryman's
 *    photo, its foot (15.5 m) estimated. What it shows changes, so it is a
 *    plain lit blue panel, the blue of that photo.
 *  - dark CHARLOTTE banners on the two lattice frames before the College
 *    doors (2022 photo shows CHARL and part of the logo; plan and 20.3 m top
 *    from the aerial and lidar; frame and banner widths estimated).
 * No open night photo shows the letters lit, so they stay dark.
 *
 * Corrected with it, all against the state aerial and the photos:
 *  - the barrel roofs are white standing-seam metal, not glass, and run
 *    straight out over the entrances to y 129.5, x -131.3 and x 97.5. The
 *    old hoods curved out in plan to y 135 and x -138;
 *  - the entrance glass stands back under them (6 m at MLK, from the
 *    photo's perspective; the same at College), with its slate beams;
 *  - the block beside the MLK doors is 19.7 m high (lidar), not 18.2;
 *  - the 2021 bridge over Brooklyn Village Avenue is an open deck beside the
 *    tracks, 9-10 m wide and level with them (10.7 m, lidar), not a closed
 *    7 m corridor. On it stands the white portal that holds Susan Narduli's
 *    light work "Skyline", with a stair down to the street; its height
 *    (6.8 m) is read from a 2022 photo;
 *  - the walkway over Brevard Street to the NASCAR Hall of Fame's ballroom,
 *    which the model lacked: 14 m wide, top 19.5 m (lidar), underside 9.6 m
 *    (2022 photo);
 *  - College Street's wall: tall glass between projecting piers (2022 photo;
 *    the piers' number is estimated), not a blank wall with slots;
 *  - the glass bay beside the rounded corner, and the corner's dark frames.
 * The rest of the Stonewall side has been glazed since 2021 too, but only
 * photos with no open licence show it (tvsdesign.com, look-only), so it keeps
 * its older windows.
 *
 * Further sources:
 *  - "20210316_Charlotte_2", Denton Harryman, CC0 (the video screen),
 *    https://www.flickr.com/photos/125583916@N08/51040816753/
 *  - NC OneMap orthoimagery, latest (NC OneMap terms: free and unrestricted
 *    use), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 *  - architects: CRVA, https://www.crva.com/press/city-of-charlotte-and-charlotte-regional-visitors-authority-open-doors-to-126-9-million-charlotte-convention-center-expansion-project
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { box as solid, flat, type Face } from './venue-kit'
import { block, inset, lathe, onWall, panel, rect, walls, type XY } from './chi-aon-center'

const PRECAST = finish('ccc-precast', 0xe9dcc6)
const ROOF = finish('ccc-roof', 0xd3d6d7)
const FRAME = finish('ccc-frame', 0x505b69)
const BLUE = finish('neon-ccc-blue', 0x2a6cb0)

let precast: Part, roof: Part, win: Part, glass: Part, frame: Part, blue: Part
let detail = false

/** Ground above the base (lidar, a plane fit): high on MLK and College, low at Stonewall/Brevard. */
const ground = (x: number, y: number) => Math.max(0, Math.min(10, 4.9 - 0.0129 * x + 0.029 * y))

/** Walls along an open chain of points (outward to the right of travel). */
function chain(p: Part, r: XY[], z0: number, z1: number) {
  for (let i = 0; i < r.length - 1; i++) p.quad([r[i][0], r[i][1], z0], [r[i + 1][0], r[i + 1][1], z0], [r[i + 1][0], r[i + 1][1], z1], [r[i][0], r[i][1], z1])
}

/** A box from the base to z1 with a bevelled top and a roof cap. */
function box(x0: number, y0: number, x1: number, y1: number, z1: number, z0 = 0, bevel = 0.5, top: Part = roof, wall: Part = precast) {
  block(wall, top, rect(x0, y0, x1, y1), z0, z1, bevel)
}

/** Arc of a barrel over a0..a1 rising `rise` from z0: points and outward normals. */
function arc(a0: number, a1: number, z0: number, rise: number, n: number) {
  const w = a1 - a0, c = (a0 + a1) / 2, R = (rise * rise + (w / 2) ** 2) / (2 * rise), th = Math.asin(w / 2 / R)
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = -th + (2 * th * i) / n
    return { a: c + R * Math.sin(t), z: z0 + R * (Math.cos(t) - Math.cos(th)), na: Math.sin(t), nz: Math.cos(t) }
  })
}

/**
 * A white barrel roof along `axis` from s0 to s1 over the band a0..a1. An
 * end with an entrance has its glass at g0 (or g1), under the roof's
 * overhang: a soffit follows the arc 0.9 m below and a fascia closes the edge.
 */
function vault(axis: 'x' | 'y', a0: number, a1: number, s0: number, s1: number, z0: number, rise: number, g0?: number, g1?: number) {
  const A = arc(a0, a1, z0, rise, detail ? 14 : 8), D = 0.9, c = (a0 + a1) / 2
  const P = (a: number, s: number, z: number): V3 => (axis === 'x' ? [s, a, z] : [a, s, z])
  const along = (d: number): V3 => (axis === 'x' ? [d, 0, 0] : [0, d, 0])
  for (let i = 0; i < A.length - 1; i++) {
    const p = A[i], q = A[i + 1], N = (o: typeof p): V3 => (axis === 'x' ? [0, o.na, o.nz] : [o.na, 0, o.nz])
    // Part.tri winds each face to agree with the normals it is given.
    const tri = (u: V3, v: V3, w: V3, n: [V3, V3, V3]) => roof.tri(u, v, w, undefined, undefined, undefined, n)
    tri(P(p.a, s0, p.z), P(q.a, s0, q.z), P(q.a, s1, q.z), [N(p), N(q), N(q)])
    tri(P(p.a, s0, p.z), P(q.a, s1, q.z), P(p.a, s1, p.z), [N(p), N(q), N(p)])
    for (const [s, g, d] of [[s0, g0, -1], [s1, g1, 1]] as [number, number | undefined, number][]) {
      if (g === undefined) continue
      flat(roof, P(p.a, s, p.z - D), P(q.a, s, q.z - D), P(q.a, s, q.z), P(p.a, s, p.z), along(d))
      flat(precast, P(p.a, s, p.z - D), P(q.a, s, q.z - D), P(q.a, g, q.z - D), P(p.a, g, p.z - D), [0, 0, -1])
      // the glass under the arc, down to the eave
      const o = g + d * 0.06
      if (Math.max(p.z, q.z) > z0 + 0.01) flat(win, P(p.a, o, z0 - D), P(q.a, o, z0 - D), P(q.a, o, q.z - D), P(p.a, o, p.z - D), along(d))
    }
  }
  // Closed edges along the overhangs, and their ends where they meet the walls.
  for (const [s, g] of [[s0, g0], [s1, g1]] as [number, number | undefined][]) {
    if (g === undefined) continue
    for (const a of [a0, a1]) {
      const out: V3 = axis === 'x' ? [0, a - c, 0] : [a - c, 0, 0]
      flat(roof, P(a, s, z0 - D), P(a, g, z0 - D), P(a, g, z0), P(a, s, z0), out)
    }
  }
}

// ---------------------------------------------------------------------------
// The name, traced from Hathorn's and Zirkel's photos: Futura capitals, round
// letters on full circles, in cap heights.

const W = 0.135, m = W / 2, hi = 1 - m
const bowl = (p: Pen, x: number, y0: number, y1: number, r: number) => {
  p.moveTo([m, y1]).lineTo([x, y1]).arc([x, (y0 + y1) / 2], -Math.PI, 5).lineTo([m, y0])
  return r
}
const GLYPHS: Record<string, [number, (p: Pen) => void]> = {
  C: [0.86, p => p.moveTo([0.8, 0.83]).arc([0.5, 0.5], 1.5 * Math.PI, 9)],
  H: [0.72, p => p.moveTo([m, 0]).lineTo([m, 1]).moveTo([0.72 - m, 0]).lineTo([0.72 - m, 1]).moveTo([m, 0.54]).lineTo([0.72 - m, 0.54])],
  A: [0.86, p => p.moveTo([m, 0]).lineTo([0.43, 0.96]).lineTo([0.86 - m, 0]).moveTo([0.2, 0.3]).lineTo([0.66, 0.3])],
  R: [0.54, p => { p.moveTo([m, 0]).lineTo([m, 1]); bowl(p, 0.24, 0.5, hi, 0); p.moveTo([0.22, 0.5]).lineTo([0.5, 0]) }],
  L: [0.4, p => p.moveTo([m, 1]).lineTo([m, m]).lineTo([0.4, m])],
  O: [1, p => p.circle([0.5, 0.5], 0.5 - m, 0.5 - m, 12)],
  T: [0.5, p => p.moveTo([0, hi]).lineTo([0.5, hi]).moveTo([0.25, hi]).lineTo([0.25, 0])],
  E: [0.44, p => p.moveTo([0.44, hi]).lineTo([m, hi]).lineTo([m, m]).lineTo([0.44, m]).moveTo([m, 0.52]).lineTo([0.42, 0.52])],
  N: [0.78, p => p.moveTo([m, 0]).lineTo([m, 0.96]).lineTo([0.78 - m, 0.04]).lineTo([0.78 - m, 1])],
  V: [0.8, p => p.moveTo([m, 1]).lineTo([0.4, 0.04]).lineTo([0.8 - m, 1])],
  I: [W, p => p.moveTo([m, 0]).lineTo([m, 1])],
}
/** A line of the name as pen paths, and its length. */
function word(text: string): { paths: Pt[][]; w: number } {
  const all = new Pen()
  let u = 0
  for (const ch of text) {
    if (ch === ' ') { u += 0.42; continue }
    const [w, draw] = GLYPHS[ch], g = new Pen()
    draw(g); all.add(g, u); u += w + 0.17
  }
  return { paths: all.paths, w: u - 0.17 }
}
/** `text` with caps `cap` high, from u0 (or centred on it) on the face f. */
function write(f: Face, text: string, u0: number, v0: number, cap: number, centred = false, flatOnly = false) {
  const { paths, w } = word(text), o = centred ? u0 - w * cap / 2 : u0
  strokes(roof, paths, { width: W, depth: 1, flat: flatOnly, place: (u, v, d) => f(o + u * cap, v0 + v * cap, d * 0.1) })
}

/** Window panels on the face a→b (counter-clockwise outline, so the outward side is to the right), between s0..s1. */
function bayRow(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, w: number, pitch: number) {
  const L = s1 - s0, k = Math.max(1, Math.floor((L + pitch - w) / pitch)), start = s0 + (L - (k - 1) * pitch - w) / 2
  for (let i = 0; i < k; i++) panel(p, a, b, start + i * pitch, start + i * pitch + w, z0, z1, 0.05)
}

function build(fine: boolean) {
  detail = fine
  precast = new Part(); roof = new Part(); win = new Part(); glass = new Part(); frame = new Part(); blue = new Part()
  // ---- Exhibit halls: the main body south of the concourse.
  const STONE_Y = -92.3 // Stonewall face (OSM)
  const M: XY[] = [
    [-100, -90.6], [-97, -90.4], [-97, -94.0], [-87.5, -94.0], [-87.5, -95.4], [-76.2, -95.4], [-76.2, -93.5], [-50.8, -93.5], [-50.8, -94.8], [-39.8, -94.8], [-39.1, STONE_Y],
    [-25.6, STONE_Y], [-25.6, -86.1], [-8.6, -86.1], [-8.6, STONE_Y], [6.0, STONE_Y], [6.0, -93.4], [16.9, -93.4], [16.9, -91.7], [42.8, -91.1], [42.8, -92.4], [53.6, -92.3], [53.6, -90.7], [67.6, -90.4], [67.7, -87.8],
    [89.5, -87.1], [89.5, 10], [-129.1, 10], [-129.1, -66.8], [-100, -66.8],
  ]
  const HALL = 19.7
  block(precast, roof, M, 0, HALL, 0.5)
  // Brevard lip, lower.
  box(89.5, -78.8, 94.6, 10, 16, 0, 0.4)
  // College Street wall, a storey proud of the hall roof.
  box(-129.1, -69, -122.8, 10, 22.4, 0, 0.5)
  // The cross-ridges over the hall's structural bays, both sides of the roof.
  for (const [x0, x1] of [[-87.5, -76.2], [-50.8, -39.8], [6.0, 16.9], [42.8, 53.6]]) {
    box(x0, STONE_Y - 1.5, x1, -65, 22.4, HALL - 1, 0.4)
    box(x0, -18, x1, 10, 22.2, HALL - 1, 0.4)
  }
  box(71.5, -79, 89.5, -46, 23.0, HALL - 1, 0.4)
  // The clerestory band down the middle of the halls, and the light-rail
  // trench's vent towers over it.
  box(-102.3, -55, -35, -43.4, 25.2, HALL - 1, 0.4)
  box(1.2, -55, 72.1, -43.5, 25.2, HALL - 1, 0.4)
  box(-34.8, -55, -26.2, -45.1, 28.1, HALL - 1, 0.4)
  box(-7.1, -55, 1.2, -44.8, 28.1, HALL - 1, 0.4)
  box(-26.2, -55, -7.1, -42.3, 23.0, HALL - 1, 0.4)

  // ---- The rounded glass corner at College and Stonewall (2021): a
  // quarter-round teal curtain wall to the cornice, on OSM's arc.
  {
    const cx = -110.5, cy = -72.5, r = 20, TOP = 20.2
    const arc: XY[] = Array.from({ length: 13 }, (_, i) => {
      const t = Math.PI + (i / 12) * (Math.PI / 2)
      return [cx + r * Math.cos(t), cy + r * Math.sin(t)] as XY
    })
    const D: XY[] = [[-100, -66.8], [-130.5, -66.8], ...arc, [-100, -92.5]]
    const face = D.slice(1, D.length - 1)
    walls(precast, D, 0, 0.6)
    chain(win, face, 0.6, TOP)
    block(precast, roof, D, TOP, 21.8, 0.4)
    walls(precast, [[-100, -92.5], [-100, -66.8], [-100.01, -66.8], [-100.01, -92.5]], 0.6, TOP)
    // two-storey glazing bands in dark frames, and the uprights between bays
    for (const z of detail ? [3.9, 7.0, 10.3, 13.6, 16.9] : [7.0, 13.6]) chain(frame, inset(D, -0.06).slice(1, D.length - 1), z, z + (detail ? 0.25 : 0.4))
    if (detail) for (let i = 0; i <= 12; i += 2) {
      const t = Math.PI + i / 12 * Math.PI / 2, X = cx + (r + 0.05) * Math.cos(t), Y = cy + (r + 0.05) * Math.sin(t)
      solid(frame, X - 0.25, X + 0.25, Y - 0.25, Y + 0.25, 0.6, TOP, 'SENW')
    }
  }

  // ---- The concourse: two barrel vaults either side of the hub, with
  // arched glass under their hoods at College and Brevard, doors at College.
  const CY0 = 10, CY1 = 32.4, EAVE = 23
  const GW = -125.3, GE = 94.8, GN = 123.5 // the entrances' glass
  box(GW, CY0, -40, CY1, EAVE, 0, 0)
  box(26, CY0, GE, CY1, EAVE, 0, 0)
  vault('x', CY0, CY1, -131.3, -40, EAVE, 3.2, GW)
  vault('x', CY0, CY1, 26, 97.5, EAVE, 3.2, undefined, GE)
  // Hub and rotunda.
  box(-40, 0, 26, CY1 + 0.1, 30.3, 0, 0.5)
  lathe(precast, 9.3, 19.4, [[7.4, 30.2], [7.4, 33.6], [7.0, 34.0]] as XY[], 16)
  lathe(glass, 9.3, 19.4, [[7.0, 34.0], [6.5, 35.9], [5.2, 37.5], [3.1, 38.7], [0, 39.2]] as XY[], 16)

  // ---- The spine: a glazed barrel along the light rail to the MLK entrance.
  const SX0 = 0.2, SX1 = 17.2, SY1 = GN
  box(SX0, CY1, SX1, SY1, 22.3, 0, 0)
  vault('y', SX0 - 0.8, SX1 - 0.4, CY1, 129.5, 22.3, 2.0, undefined, GN)
  // the eave over the track-side wall
  flat(roof, [SX0 - 0.8, CY1, 22.0], [SX0, CY1, 22.0], [SX0, GN, 22.0], [SX0 - 0.8, GN, 22.0], [0, 0, -1])
  flat(roof, [SX0 - 0.8, CY1, 22.0], [SX0 - 0.8, GN, 22.0], [SX0 - 0.8, GN, 22.3], [SX0 - 0.8, CY1, 22.3], [-1, 0, 0])

  // ---- North-east wing (ballroom) between the spine and Brevard.
  box(SX1, CY1, 94.9, 107, 19.7, 0, 0.5)
  box(20, 33.5, 89, 96, 24.2, 19, 0.4)
  box(52, 33.5, 62, 96, 25.8, 23.5, 0.3)
  box(20, 62, 89, 67, 25.8, 23.5, 0.3)
  box(SX1, 107, 34.8, 126.4, 19.7, 0, 0.4)
  box(79.9, 107, 95.2, 126.7, 18.2, 0, 0.4)
  // The curved glass court under a low canopy, and the portal beam over it on MLK.
  {
    const curve: XY[] = [[79.9, 113.5], [74.9, 110.6], [67.7, 108.2], [59.6, 107.1], [51.2, 107.3], [44.1, 109.2], [37.6, 111.7], [34.8, 113.7]]
    const court: XY[] = [[34.8, 125.4], ...curve.slice().reverse(), [79.9, 125.4]].reverse() as XY[]
    chain(win, curve, ground(55, 110), 10.4)
    chain(precast, curve, 0, ground(55, 110))
    block(precast, roof, court.slice().reverse(), 10.4, 11.4, 0.2)
    box(24.8, 125.4, 89.8, 133.8, 21.3, 15.0, 0.5)
    box(24.8, 126.3, 34.8, 133.8, 15.0, 0, 0)
    box(79.9, 126.3, 89.8, 133.8, 15.0, 0, 0)
  }

  // ---- The 2021 bridge: an open deck beside the tracks, parapets, and the
  // white portal over the head of the street stair.
  {
    const N = -91, S = -125, w = (y: number) => -33.4 + (y - N) * 0.073, e = (y: number) => -24.2 + (y - N) * 0.085, Z = 10.7
    const L: V3[] = [[w(S), S, Z], [e(S), S, Z], [e(N), N, Z], [w(N), N, Z]], down = (p: V3, d: number): V3 => [p[0], p[1], p[2] - d]
    flat(precast, L[0], L[1], L[2], L[3], [0, 0, 1])
    flat(precast, down(L[0], 1.4), down(L[1], 1.4), down(L[2], 1.4), down(L[3], 1.4), [0, 0, -1])
    flat(roof, down(L[0], 1.4), down(L[1], 1.4), L[1], L[0], [0, -1, 0])
    for (const [p, q, d] of [[L[0], L[3], -1], [L[1], L[2], 1]] as [V3, V3, number][]) {
      const up = (o: V3): V3 => [o[0], o[1], Z + 1.2]
      flat(roof, down(p, 1.4), down(q, 1.4), q, p, [d, 0, 0])
      // the parapet, broken on the west where the portal opens onto the deck
      const at = (y: number): V3 => { const t = (y - S) / (N - S); return [p[0] + (q[0] - p[0]) * t, y, Z] }
      for (const [r, s] of d < 0 ? [[p, at(-111)], [at(-102.3), q]] : [[p, q]]) for (const k of [d, -d]) flat(roof, r, s, up(s), up(r), [k, 0, 0])
    }
    // The portal: a square tube open east and west.
    const x0 = -40.5, x1 = -33.2, y0 = -111, y1 = -102.3, z0 = 9.5, z1 = 16.3, t = 0.7
    solid(roof, x0, x1, y0, y1, z0, z1, 'STB')
    flat(roof, [x0, y0 + t, z1 - t], [x1, y0 + t, z1 - t], [x1, y1 - t, z1 - t], [x0, y1 - t, z1 - t], [0, 0, -1])
    flat(roof, [x0, y0 + t, z0 + 1.2], [w(y0 + t), y0 + t, z0 + 1.2], [w(y1), y1, z0 + 1.2], [x0, y1, z0 + 1.2], [0, 0, 1]) // to the deck's edge
    flat(roof, [x0, y0 + t, z0 + 1.2], [x1, y0 + t, z0 + 1.2], [x1, y0 + t, z1 - t], [x0, y0 + t, z1 - t], [0, 1, 0])
    // The north side, open where the stair comes up.
    const a0 = -39.7, a1 = -37.4, zd = 13.6
    for (const [y, d] of [[y1, 1], [y1 - t, -1]]) {
      for (const [u0, u1, v0, v1] of [[x0, x1, z0, z0 + 1.2], [x0, a0, z0 + 1.2, zd], [a1, x1, z0 + 1.2, zd], [x0, x1, zd, z1]]) flat(roof, [u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1], [0, d, 0])
    }
    for (const [x, d] of [[a0, 1], [a1, -1]]) flat(roof, [x, y1 - t, z0 + 1.2], [x, y1, z0 + 1.2], [x, y1, zd], [x, y1 - t, zd], [d, 0, 0])
    flat(roof, [a0, y1 - t, zd], [a1, y1 - t, zd], [a1, y1, zd], [a0, y1, zd], [0, 0, -1])
    for (const [x, d] of [[x0, -1], [x1, 1]]) {
      const F = (y: number, z: number): V3 => [x, y, z]
      flat(roof, F(y0, z0), F(y1, z0), F(y1, z0 + 1.2), F(y0, z0 + 1.2), [d, 0, 0])
      flat(roof, F(y0, z1 - t), F(y1, z1 - t), F(y1, z1), F(y0, z1), [d, 0, 0])
      for (const [a, b] of [[y0, y0 + t], [y1 - t, y1]]) flat(roof, F(a, z0 + 1.2), F(b, z0 + 1.2), F(b, z1 - t), F(a, z1 - t), [d, 0, 0])
    }
    // The raised terrace along the wall (lidar 5.3 m), and the stair to it.
    solid(precast, -97, -26, -97.3, -91, 0, 5.3, 'SEWT')
    const ya = -102.3, yb = -92.4, za = 10.7, zb = 5.4
    for (const [x, d] of [[a0, -1], [a1, 1]]) flat(roof, [x, ya, za - 0.6], [x, yb, zb - 0.6], [x, yb, zb + 1], [x, ya, za + 1], [d, 0, 0])
    for (const [x, d] of [[a0, 1], [a1, -1]]) flat(roof, [x, ya, za], [x, yb, zb], [x, yb, zb + 1], [x, ya, za + 1], [d, 0, 0])
    flat(precast, [a0, ya, za], [a1, ya, za], [a1, yb, zb], [a0, yb, zb], [0, 0, 1])
    flat(precast, [a0, ya, za - 0.6], [a1, ya, za - 0.6], [a1, yb, zb - 0.6], [a0, yb, zb - 0.6], [0, 0, -1])
  }

  // ---- The walkway over Brevard Street, glazed on two floors.
  {
    const x0 = 94.8, x1 = 123.6, y0 = 15.4, y1 = 29.6
    solid(precast, x0, x1, y0, y1, 9.6, 19.5, 'SNB')
    solid(roof, x0, x1, y0, y1, 9.6, 19.5, 'T')
    for (const [a, b] of [[[x0, y0], [x1, y0]], [[x1, y1], [x0, y1]]] as [XY, XY][]) {
      panel(win, a, b, 0.6, x1 - x0 - 0.6, 15.0, 18.2)
      panel(win, a, b, 0.6, x1 - x0 - 0.6, 10.6, 13.7)
      if (detail) for (let s = 3.4; s < x1 - x0 - 1; s += 2.8) panel(frame, a, b, s, s + 0.16, 10.6, 18.2, 0.08)
    }
  }

  // ---- Facades. Tall slot windows in pairs between precast piers; glass
  // on the concourse and spine; entrances glazed.
  const g0 = (x: number, y: number) => ground(x, y) + 3.2
  // Stonewall face: bays between the cross-ridge pylons.
  const sw = (x0: number, x1: number, y: number) => {
    const z = g0((x0 + x1) / 2, y), m = (z + HALL - 3) / 2
    bayRow(win, [x0, y], [x1, y], 0, x1 - x0, z, m - 0.6, 3.0, 6.5)
    bayRow(win, [x0, y], [x1, y], 0, x1 - x0, m + 0.6, HALL - 3, 3.0, 6.5)
  }
  panel(win, [-97, -94], [-87.5, -94], 0.5, 9, 4.6, 19.2) // the glass bay beside the round corner
  for (const [x0, x1] of [[-76.2, -50.8], [-39.1, -25.6], [-8.6, 6], [16.9, 42.8], [53.6, 67.6]]) sw(x0 + 1, x1 - 1, STONE_Y - (x0 < -40 ? 1.2 : 0) - 0.02)
  for (const [x0, x1] of [[-76.2, -50.8]]) sw(x0, x1, -93.5)
  // Brevard face of the halls and the ballroom.
  bayRow(win, [94.6, -78], [94.6, 10], 2, 86, 4.5, 13.5, 3.0, 7.5)
  bayRow(win, [94.9, 33], [94.9, 107], 4, 70, 4.0, 15.5, 3.0, 8.5)
  // College face: tall glass between projecting precast piers.
  {
    const n = 10, p = 76 / n
    for (let i = 0; i < n; i++) {
      const y = 9 - i * p
      panel(win, [-129.1, 10], [-129.1, -66.8], 1 + i * p + 1.7, 1 + i * p + p - 0.5, 8.4, 18.4)
      solid(precast, -130.5, -129.1, y - 1.2, y, 0, 20.4, 'SWNT')
    }
  }
  // Concourse: the north-east face is glass between piers, the south face
  // shows above the hall roof as a clerestory.
  bayRow(win, [-40, CY1 + 0.02], [GW, CY1 + 0.02], 2, 84, ground(-80, 32) + 2.5, EAVE - 1.5, 5.4, 7.0)
  bayRow(win, [GW, CY0 - 0.02], [-40, CY0 - 0.02], 2, 84, HALL + 0.6, EAVE - 0.8, 5.4, 7.0)
  bayRow(win, [26, CY0 - 0.02], [94.8, CY0 - 0.02], 2, 66, HALL + 0.6, EAVE - 0.8, 5.4, 7.0)
  bayRow(win, [94.8, CY1 + 0.02], [26, CY1 + 0.02], 10, 66, 20.2, EAVE - 0.8, 5.4, 7.0)
  // Hub clerestory above the concourse roofs.
  bayRow(win, [26, CY1 + 0.12], [-40, CY1 + 0.12], 3, 63, EAVE + 1.0, 28.8, 3.4, 5.6)
  bayRow(win, [-40, -0.02], [26, -0.02], 3, 63, HALL + 0.8, 28.8, 3.4, 5.6)
  // Spine: the light-rail face glazed, the wing face over the ballroom roof.
  bayRow(win, [SX0 - 0.02, SY1], [SX0 - 0.02, CY1], 3, 88, 11.5, 20.8, 4.6, 6.2)

  // Entrances: a wall of glass under the hood, crossed by slate beams; the
  // lowest but one is a canopy that carries the name.
  const entrance = (a: XY, b: XY, z0: number, eave: number) => {
    const { L, P } = onWall(a, b), F: Face = (u, v, w) => P(u, v, w), u0 = 0.9, u1 = L - 0.9
    const bar = (z: number, h: number, d: number) => {
      flat(frame, F(u0, z, d), F(u1, z, d), F(u1, z + h, d), F(u0, z + h, d), P(0, 0, 1).map((v, i) => v - P(0, 0, 0)[i]) as V3)
      if (d < 0.5) return
      flat(frame, F(u0, z, 0), F(u1, z, 0), F(u1, z, d), F(u0, z, d), [0, 0, -1])
      flat(frame, F(u0, z + h, 0), F(u1, z + h, 0), F(u1, z + h, d), F(u0, z + h, d), [0, 0, 1])
      for (const [u, k] of [[u0, -1], [u1, 1]]) flat(frame, F(u, z, 0), F(u, z, d), F(u, z + h, d), F(u, z + h, 0), P(k, 0).map((v, i) => v - P(0, 0)[i]) as V3)
    }
    panel(win, a, b, u0, u1, z0, eave - 0.9, 0.06)
    const rows = [z0 + 3.55, z0 + 9.7], sign = z0 + 7.4
    for (const z of rows) bar(z, 0.65, 0.12)
    bar(sign, 0.85, 1.4)
    if (!detail) return
    // glazing bars: seven bays, and the doors' heads
    for (let k = 0; k <= 7; k++) { const u = u0 + (u1 - u0) * k / 7; panel(frame, a, b, Math.max(u0, u - 0.09), Math.min(u1, u + 0.09), z0, eave - 0.9, 0.1) }
    for (const z of [z0 + 2.5, z0 + 5.8]) panel(frame, a, b, u0, u1, z, z + 0.14, 0.1)
    write((u, v, w) => F(u, v, 1.4 + w), 'CHARLOTTE CONVENTION CENTER', L / 2, sign + 0.19, 0.5, true)
  }
  /** The name in three lines on a pylon's face. */
  const nameplate = (a: XY, b: XY, s: number, z: number, cap = 0.26) => {
    if (!detail) return
    const { P } = onWall(a, b)
    ;['CHARLOTTE', 'CONVENTION', 'CENTER'].forEach((t, i) => strokes(frame, word(t).paths, { width: W, depth: 1, flat: true, place: (u, v) => P(s + u * cap, z - i * cap * 1.45 + v * cap, 0.05) }))
  }
  entrance([GW, CY1], [GW, CY0], ground(-130, 20) + 0.2, EAVE)
  entrance([SX1, SY1], [SX0, SY1], 9.5, 22.3)
  // Pylons beside the doors, under the hoods (photos: Zirkel, Hathorn).
  box(-131, CY0 - 0.5, -125.3, CY0 + 1.4, 21.0, 0, 0.3)
  box(-131, CY1 - 1.4, -125.3, CY1 + 0.5, 21.0, 0, 0.3)
  box(SX0 - 1.4, SY1 - 0.2, SX0 + 1.4, SY1 + 4.6, 20.6, 0, 0.3)
  nameplate([SX0 + 1.4, SY1 + 4.6], [SX0 - 1.4, SY1 + 4.6], 0.4, 12.3)
  nameplate([-131, CY1 + 0.5], [-131, CY1 - 1.4], 0.1, 10.2, 0.19)

  // The two lattice frames before the College doors, and their banners.
  for (const y of [17.6, 25.6]) {
    const x0 = -135.2, x1 = -132.0, z0 = 6.8, z1 = 20.3
    solid(precast, x0 - 0.4, x1 + 0.4, y - 1, y + 1, 0, z0 + 2.2, 'SENWT')
    for (const x of [x0, x1 - 0.4]) solid(frame, x, x + 0.4, y - 0.35, y + 0.35, z0 + 2.2, z1)
    for (let z = z0 + 4; z < z1; z += detail ? 1.6 : 4.8) solid(frame, x0 + 0.4, x1 - 0.4, y - 0.15, y + 0.15, z, z + 0.2, detail ? 'SNTB' : 'SNT')
    const u0 = x0 + 0.75, u1 = u0 + 1.5, d = y - 0.45
    solid(frame, u0, u1, d, d + 0.08, z0 + 4.2, z1 - 0.4, 'SENWTB') // printed cloth, not lit
    if (detail) strokes(roof, word('CHARLOTTE').paths, { width: W, depth: 1, flat: true, place: (u, v) => [u1 - 0.32 - v * 0.86, d - 0.04, z0 + 5.1 + u * 1.12] })
  }

  // The video screen over the pavement: a wedge, lit on both faces.
  {
    const tip: XY = [-140.8, -71.2], n: XY = [-131, -70.6], q: XY = [-131, -73.1], z0 = 15.5, z1 = 21.2
    const R: XY[] = [tip, q, n]
    walls(frame, R, z0, z1)
    flat(frame, [tip[0], tip[1], z1], [q[0], q[1], z1], [n[0], n[1], z1], [n[0], n[1], z1], [0, 0, 1])
    flat(frame, [tip[0], tip[1], z0], [q[0], q[1], z0], [n[0], n[1], z0], [n[0], n[1], z0], [0, 0, -1])
    for (const [a, b] of [[tip, q], [n, tip]] as [XY, XY][]) panel(blue, a, b, 0.25, Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.25, z0 + 0.3, z1 - 0.3, 0.06)
  }

  return [
    { part: precast, material: PRECAST },
    { part: roof, material: ROOF },
    { part: win, material: { ...PALETTE.window, color: 0x5b7c81 } },
    { part: glass, material: PALETTE.glass },
    { part: frame, material: FRAME },
    { part: blue, material: BLUE },
  ]
}

if (import.meta.main) {
  for (const [file, fine, maxTri, maxBytes] of [['clt-convention-center.glb', false, 5000, 250_000], ['clt-convention-center.detail.glb', true, 12_000, 1_500_000]] as const) {
    const parts = build(fine), n = parts.reduce((q, { part }) => q + part.triangles, 0)
    const glb = writeGlb('Charlotte Convention Center', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [35.2221174, -80.8453989], bearing: 50 })
    if (n > maxTri || glb.length > maxBytes) throw new Error(`${file}: ${n} triangles, ${glb.length} bytes`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n, glb.length, parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  }
}
