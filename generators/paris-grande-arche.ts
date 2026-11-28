/**
 * Grande Arche de La Défense, Puteaux — original procedural geometry, CC0-1.0.
 * bun generators/paris-grande-arche.ts
 *
 * Johan Otto von Spreckelsen and Paul Andreu, 1989: a hollow cube of offices,
 * two 35-storey legs joined by a roof slab, faced in white Carrara marble on
 * its two open faces and inside, and glass on its outer sides. The "Nuage"
 * fabric canopy (Peter Rice) hangs in the void over the great stair.
 *
 * Frame: BEARING 32. +x runs through the void (compass 122, towards the
 * Louvre along the axis, which the cube is turned 6.33 degrees off), +y is
 * compass 32 (the north leg), z up, metres. Origin = centroid of OSM
 * way/19441489 (2.2358742, 48.8925647). y = 0 is the lowest ground under
 * the footprint, which now includes the podium way/975001872: its
 * south-west corner reaches the street below the slab, 4.6 m (G) under the
 * dalle by Mapterhorn. The cube and its stair stand on the dalle at y = G,
 * with a plain skirt down to y = 0 round them; elevation 0.
 *
 * Evidence
 * - OSM way/19441489 (building=office, height 110, 39 levels): 111.7 m along
 *   the axis (x +-55.8) by 106.6 m across (y +-53.3). Parts, all in the
 *   frame above:
 *   - legs 225694295 (N) and 975001871 (S), height 110: the inner face at
 *     y +-34.5 for |x| < 37.5, splayed at 45 degrees to y +-52.8 at the
 *     open faces (x +-55.8). So the opening is a frustum whose mitred
 *     splays start from the cube's outer corners, as the night photo shows.
 *   - roof slab rings 225694300/313/310/326/319/321/332/304/316 (min_height
 *     108 at x +-53.8 stepping to 100 at x +-36.4): the soffit splays from
 *     108 at the faces to 100 inside; drawn as one smooth plane.
 *   - floor rings 225694296 (0.63, the whole outline), 337/325/320/303/
 *     331/308/299/314/312/330/322 (1.26 .. 7.56, x +-54.3 .. +-37.7) and
 *     306 (8.3, x +-36.4): the great stair, twelve 0.63 m terraces up to the
 *     platform in the void, on both open faces. Drawn as given.
 *   - 621620714 (building=office, the same outline).
 *   - 975001872 (building:part, 7.56 m, x -77..1.7, y -70..2.7): the slab
 *     of the dalle reaching out of the cube to the west and south, 57% of it
 *     under the cube. Drawn and replaced: its part outside the cube as a
 *     plain paved top at the dalle with a plain wall (see the podium block
 *     below for why its top is at the dalle and not 7.56 m over it).
 * - Published (Wikipedia FR/EN "Grande Arche"): 110.9 m high, 108 m wide,
 *   112 m deep, 35 storeys of offices in the legs, cube turned 6.33 degrees
 *   off the historical axis, white Carrara marble and glass; the Nuage and
 *   the panoramic lifts' mast in the void.
 * - Commons photos (daylight unless noted), in
 *   ~/landmarks-scratch/paris/work/paris-grande-arche/photos/:
 *   - "Grande Arche, France - April 2011.jpg", Cristian Bortes, CC BY 2.0
 *     (front2011.jpg): from the east along the axis; proportions of the
 *     frame and the void, the splayed soffit and legs, the mast.
 *   - "Grande Arche (36429257922).jpg", xiquinhosilva, CC BY 2.0 (xiq.jpg):
 *     the Nuage over the stair, its tent peaks and skirt, the gilded mast,
 *     the inner leg face's grid of windows in pale stone.
 *   - "Steps of the Grande Arche, La Défense, France 2012.jpg", Frédérik
 *     Vuille, CC BY 2.0 (steps2012.jpg): the white marble steps and walls.
 *   - "North facade of the Grande Arche de la Défense - 20050906.jpg",
 *     Tognopop, CC0 (north2005.jpg): the outer side, a grid of reflective
 *     blue-grey glass.
 *   - "Grande Arche, Nanterre, Hauts-de-Seine.jpg", Viault, CC BY-SA 3.0
 *     (viault.jpg), at night from the west: the floodlit white frame and
 *     splays, the lit Nuage, the mast at y ~ -16.
 *
 * Estimated: the Nuage's plan (48 x 36 m), height (underside 17 m, peaks
 * 27 m) and place (centred in the void), scaled from the night photo and
 * xiq.jpg; the mast's place (y -17 from both photos, x -4 guessed) and size;
 * the window grouping on the inner faces (bays 4.8 m, three storeys a
 * panel) and the glass-grid lines on the outer sides (every three storeys,
 * every ~11 m across). Invented: nothing. Left out: the Nuage's cables,
 * the lift cabins and their scaffold's lattice (drawn as a solid mast), the
 * marble's joint grid, the roof's patios (no licensed photo of the roof).
 *
 * Night: the marble frame, splays and the Nuage are floodlit (_FLOODLIGHT);
 * offices glow through the inner and outer glazing (`window*`).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { qf, save } from './dc-white-house'

const BEARING = 32
const ANCHOR = { lng: 2.2358742, lat: 48.8925647 }

const marble = new Part(), win = new Part(), side = new Part(), nuage = new Part(), mast = new Part(), roof = new Part()

const XF = 55.8, YO = 53.3, H = 110 // the faces, the sides, the top
const YF = 52.8, ZF = 108 // the opening at the face
const XI = 37.0, YI = 34.5, ZI = 100 // the opening inside (the tunnel)
const PLAT = 8.3 // the platform in the void
/** The dalle above the lowest ground under the footprint (Mapterhorn, terrain.ts check). */
const G = 4.6

// ---- The cube's outside.
// Outer sides (y = +-YO): glass in a marble border.
for (const s of [1, -1]) {
  const n: V3 = [0, s, 0]
  qf(marble, [-XF, s * YO, 0], [XF, s * YO, 0], [XF, s * YO, H], [-XF, s * YO, H], n)
  const y = s * (YO + 0.05), B = 1.4
  qf(side, [-XF + B, y, B], [XF - B, y, B], [XF - B, y, H - B], [-XF + B, y, H - B], n)
  // The grid: pale lines every three storeys and every ~11 m across.
  const yl = s * (YO + 0.1)
  for (let k = 1; k < 12; k++) {
    const z = B + ((H - 2 * B) * k) / 12
    qf(marble, [-XF + B, yl, z - 0.3], [XF - B, yl, z - 0.3], [XF - B, yl, z + 0.3], [-XF + B, yl, z + 0.3], n)
  }
  for (let k = 1; k < 10; k++) {
    const x = -XF + B + ((2 * XF - 2 * B) * k) / 10
    qf(marble, [x - 0.3, yl, B], [x + 0.3, yl, B], [x + 0.3, yl, H - B], [x - 0.3, yl, H - B], n)
  }
}
// Top: the white cube's lid, with the roof terrace inset in pale grey.
{
  const R = 6
  const o: V3[] = [[-XF, -YO, H], [XF, -YO, H], [XF, YO, H], [-XF, YO, H]]
  const i: V3[] = [[-XF + R, -YO + R, H], [XF - R, -YO + R, H], [XF - R, YO - R, H], [-XF + R, YO - R, H]]
  for (let k = 0; k < 4; k++) qf(marble, i[k], o[k], o[(k + 1) % 4], i[(k + 1) % 4], [0, 0, 1])
  roof.cap(i, true)
}

// ---- The open faces and the splayed opening (both ends, mirrored).
for (const s of [1, -1]) {
  const nx: V3 = [s, 0, 0], x = s * XF, xi = s * XI
  // The thin rim on the face, round the opening.
  for (const t of [1, -1]) qf(marble, [x, t * YF, 0], [x, t * YO, 0], [x, t * YO, ZF], [x, t * YF, ZF], nx)
  qf(marble, [x, -YO, ZF], [x, YO, ZF], [x, YO, H], [x, -YO, H], nx)
  // The leg splays: from the face to the tunnel, down to the dalle.
  for (const t of [1, -1]) qf(marble, [x, t * YF, 0], [xi, t * YI, 0], [xi, t * YI, ZI], [x, t * YF, ZF], [s, -t, 0])
  // The soffit splay.
  qf(marble, [x, -YF, ZF], [x, YF, ZF], [xi, YI, ZI], [xi, -YI, ZI], [s * 8, 0, -18])
}
// The tunnel: the inner leg faces and the soffit.
for (const t of [1, -1]) qf(marble, [-XI, t * YI, 0], [XI, t * YI, 0], [XI, t * YI, ZI], [-XI, t * YI, ZI], [0, -t, 0])
qf(marble, [-XI, -YI, ZI], [XI, -YI, ZI], [XI, YI, ZI], [-XI, YI, ZI], [0, 0, -1])
// Windows on the inner leg faces: one panel per 4.8 m bay and three storeys.
{
  const bays = 12, pitch = (2 * XI - 1.2) / bays, groups = 9, gz = (ZI - 1.5 - (PLAT + 1.6)) / groups
  for (const t of [1, -1]) {
    const y = t * (YI - 0.05)
    for (let b = 0; b < bays; b++) {
      const x0 = -XI + 0.6 + b * pitch + 0.8, x1 = x0 + pitch - 1.6
      for (let g = 0; g < groups; g++) {
        const z0 = PLAT + 1.6 + g * gz + 0.9, z1 = z0 + gz - 1.8
        qf(win, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [0, -t, 0])
      }
    }
  }
}

// ---- The great stair: terraces up to the platform, both faces. OSM's
// 0.63 m base terrace (225694296) is merged into the first: the map's
// terrain stands about a metre above y = 0 round the cube (a dip under the
// south leg sets y = 0), and a 0.63 m tread at the face ends up under it.
// (x half-extent, top) from the OSM rings; each is drawn out to the leg
// splay at its edge, and its ends run into the legs.
const STEPS: [number, number][] = [
  [55.8, 1.26], [52.6, 1.89], [50.9, 2.52], [49.3, 3.15], [47.6, 3.78], [45.9, 4.41],
  [44.3, 5.04], [42.6, 5.67], [40.9, 6.3], [39.3, 6.93], [37.7, 7.56], [36.4, PLAT],
]
const legY = (ax: number) => Math.min(YF, YI + Math.max(0, ax - XI))
STEPS.forEach(([X, z], k) => {
  const z0 = k === 0 ? 0 : STEPS[k - 1][1], Y = legY(X) - 0.02
  // risers on both open faces, and the tread between this step's edge and the next one's
  for (const s of [1, -1]) {
    qf(marble, [s * X, -Y, z0], [s * X, Y, z0], [s * X, Y, z], [s * X, -Y, z], [s, 0, 0])
    const Xn = k + 1 < STEPS.length ? STEPS[k + 1][0] : 0
    if (k + 1 < STEPS.length) qf(marble, [s * Xn, -Y, z], [s * X, -Y, z], [s * X, Y, z], [s * Xn, Y, z], [0, 0, 1])
  }
  if (k + 1 === STEPS.length) qf(marble, [-X, -Y, z], [X, -Y, z], [X, Y, z], [-X, Y, z], [0, 0, 1])
})

// ---- The podium way/975001872 (building:part, 7.56 m) where it reaches out
// of the cube to the west and south: the slab of the dalle over the lower
// streets. Its 7.56 m is from the street below the slab; the map's terrain
// there already stands at the dalle (Mapterhorn reads ~9.3 m all over it,
// the same as round the cube, and drops to ~2 m only past its west edge),
// so its top is drawn at the dalle's height in this frame, PODIUM, a plain
// paved top in the dalle's grey with a plain wall, and the part inside the
// cube is left to the stair and the legs. Outline in the frame:
// (1.6,-69.7) (-77,-69.8) (-76.8,2.6) (1.7,2.7) (1.7,-34.6).
const PODIUM = 0.4
{
  const rects: [number, number, number, number][] = [
    [-77.0, -XF, -69.8, 2.65], // west of the cube
    [-XF, 1.65, -69.8, -YO], // south of the cube
  ]
  for (const [x0, x1, y0, y1] of rects) {
    const r: V3[] = [[x0, y0, PODIUM], [x1, y0, PODIUM], [x1, y1, PODIUM], [x0, y1, PODIUM]]
    roof.cap(r, true)
  }
  // the outer walls (not the faces against the cube)
  const P = (x: number, y: number, z: number): V3 => [x, y, z]
  qf(marble, P(-77.0, -69.8, -G), P(1.65, -69.8, -G), P(1.65, -69.8, PODIUM), P(-77.0, -69.8, PODIUM), [0, -1, 0])
  qf(marble, P(-77.0, 2.65, -G), P(-77.0, -69.8, -G), P(-77.0, -69.8, PODIUM), P(-77.0, 2.65, PODIUM), [-1, 0, 0])
  qf(marble, P(-XF, 2.65, -G), P(-77.0, 2.65, -G), P(-77.0, 2.65, PODIUM), P(-XF, 2.65, PODIUM), [0, 1, 0])
  qf(marble, P(1.65, -69.8, -G), P(1.65, -YO, -G), P(1.65, -YO, PODIUM), P(1.65, -69.8, PODIUM), [1, 0, 0])
}

// ---- The lifts' mast: from the platform to the soffit.
{
  const cx = -4, cy = -17, r = 1.4
  const ring = (z: number): V3[] => [[cx - r, cy - r, z], [cx + r, cy - r, z], [cx + r, cy + r, z], [cx - r, cy + r, z]]
  mast.loft([ring(PLAT), ring(ZI)])
}

// ---- The Nuage: a pale fabric cloud on a skirt, six tent peaks on top.
{
  const NX = 18, NY = 24, Z0 = 17.0, ZS = 15.8, ZT = 22.5, IN = 4.5, ZP = 27.0
  const lo: V3[] = [[-NX, -NY, ZS], [NX, -NY, ZS], [NX, NY, ZS], [-NX, NY, ZS]]
  const mid: V3[] = [[-NX - 1.5, -NY - 1.5, Z0 + 1.2], [NX + 1.5, -NY - 1.5, Z0 + 1.2], [NX + 1.5, NY + 1.5, Z0 + 1.2], [-NX - 1.5, NY + 1.5, Z0 + 1.2]]
  const top: V3[] = [[-NX + IN, -NY + IN, ZT], [NX - IN, -NY + IN, ZT], [NX - IN, NY - IN, ZT], [-NX + IN, NY - IN, ZT]]
  nuage.loft([lo, mid, top])
  // the underside, slightly domed up into the cloud
  const u: V3[] = [[-NX + 6, -NY + 6, Z0 + 1.0], [NX - 6, -NY + 6, Z0 + 1.0], [NX - 6, NY - 6, Z0 + 1.0], [-NX + 6, NY - 6, Z0 + 1.0]]
  for (let k = 0; k < 4; k++) qf(nuage, lo[k], u[k], u[(k + 1) % 4], lo[(k + 1) % 4], [0, 0, -1])
  qf(nuage, u[0], u[1], u[2], u[3], [0, 0, -1])
  // six peaks over the top, 2 across the axis x 3 along y
  const tx0 = -NX + IN, tx1 = NX - IN, ty0 = -NY + IN, ty1 = NY - IN
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    const a = tx0 + ((tx1 - tx0) * i) / 2, b = tx0 + ((tx1 - tx0) * (i + 1)) / 2
    const c = ty0 + ((ty1 - ty0) * j) / 3, d = ty0 + ((ty1 - ty0) * (j + 1)) / 3
    const p: V3 = [(a + b) / 2, (c + d) / 2, ZP]
    const q: V3[] = [[a, c, ZT], [b, c, ZT], [b, d, ZT], [a, d, ZT]]
    for (let k = 0; k < 4; k++) {
      const A = q[k], B = q[(k + 1) % 4]
      nuage.tri(A, B, p) // counter-clockwise from above, so it faces out and up
    }
  }
}

// ---- Down to the low ground: the cube stands on the dalle, G above the
// lowest ground under the whole footprint (the podium's south-west corner
// touches the street below the slab), so everything above is lifted by G
// and a plain skirt runs from y = 0 up to the dalle round the cube.
for (const s of [1, -1]) {
  qf(marble, [-XF, s * YO, -G], [XF, s * YO, -G], [XF, s * YO, 0], [-XF, s * YO, 0], [0, s, 0])
  qf(marble, [s * XF, -YO, -G], [s * XF, YO, -G], [s * XF, YO, 0], [s * XF, -YO, 0], [s, 0, 0])
}
for (const part of [marble, side, win, nuage, mast, roof]) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += G

const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.25 : 0.85)
await save('paris-grande-arche', 'Grande Arche de La Défense', [
  { part: marble, material: { ...finish('arche-marble', 0xebebe7), floodlight: lit } },
  { part: side, material: windowVariant(2, 0xaebdca) },
  { part: win, material: PALETTE.window },
  { part: nuage, material: { ...finish('arche-nuage', 0xe4d8c2), floodlight: () => 0.9 } },
  { part: mast, material: { ...PALETTE.metal, color: 0xb59a6a } },
  { part: roof, material: { ...PALETTE.roof, color: 0xc9cdcf } },
], { bearing: BEARING, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: H + G })
