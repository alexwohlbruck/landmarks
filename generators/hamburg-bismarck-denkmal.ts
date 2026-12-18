/**
 * Bismarck-Denkmal, Alter Elbpark, St. Pauli, Hamburg: Hugo Lederer's
 * (sculptor) and Emil Schaudt's (architect) granite monument, 1901-06,
 * restored 2020-23. Otto von Bismarck as a Roland: a 14.8 m standing
 * figure in armour and a long cloak, both hands on the pommel of a sword
 * that stands upright before him, two eagles at his feet, on a drum of
 * engaged columns rising from a great round stepped base with eight
 * pylons carrying figures of Germanic tribes. 34.3 m in all. He looks west,
 * over the Elbe. Original procedural geometry, CC0-1.0.
 * bun generators/hamburg-bismarck-denkmal.ts
 * Writes models/hamburg-bismarck-denkmal.glb (Low) and
 * models/hamburg-bismarck-denkmal.detail.glb (High, from zoom 16).
 *
 * Model frame: x east, y north of the monument's own axes (catalog bearing
 * 4.5), z up, metres; the figure faces -x (west). Origin = the area
 * centroid of the OSM outline way/45017024 (9.9720454, 53.5487033),
 * rounded to 9.972050 E, 53.548700 N; the round base's centre in the 2024
 * orthophoto and the seamark node 2720636700 lie within a metre of it. y = 0 is the ground
 * at the west front; the raised terrace to the east (about 4.5 m higher,
 * level with the top of the rusticated drum) is the map's.
 *
 * What makes it the Bismarck-Denkmal, and how each is drawn
 * 1. The colossal grey granite Roland: a cubist block of a figure, the
 *    cloak falling straight behind like a monolith, the sword upright in
 *    front with the hands stacked on its pommel at the chest, the bald
 *    head with brow and moustache. Drawn as squarish superellipse lofts
 *    (legs, skirt and torso, head), a crescent-section cloak, limbs for
 *    the arms, boxes for the sword.
 * 2. The two eagles standing at his feet, front left and right, wings
 *    folded like tall shields, heads turned outward.
 * 3. The drum of sixteen short engaged columns under a rounded cap.
 * 4. The round base: the rusticated lower drum (28 m across), two setback
 *    tiers, the upper wall with its cavetto parapet, and the eight pylons in
 *    pairs flanking the four axes, each with a nude tribe figure in high
 *    relief on its outer face.
 * 5. The plain west front block with its two rows of corbels (3 over 6).
 *
 * Evidence
 *  - Published (de.wikipedia, "Bismarck-Denkmal (Hamburg)"): total height
 *    34.3 m (also OSM height=34.3), figure 14.8 m, head 1.83 m, sword 10 m,
 *    eight figures of Germanic tribes (1908), faces west to the Elbe,
 *    Black Forest granite porphyry.
 *  - Plan: LGV Hamburg DOP 2024 true orthophoto, 3-6 cm per pixel after
 *    resampling (hh.py dop, half 16 and 30 m). Measured (edges along 12
 *    rays): the lower drum's rim r 13.3-14.7, drawn 14.0. Read by eye
 *    (+-0.5 m, +-5 degrees): rings at r about 11.4 and 9.7, the cap seen
 *    from above r about 4.1, the front block about 10.5 m wide with its
 *    face 15-16 m west of the centre, the pylons in pairs about 24 degrees
 *    either side of the four axes at r about 10.5. Bearing 4.5 from the
 *    terrace walls way/409115186 (west side 4.5, east side 4.9 degrees);
 *    the front block's edge in the orthophoto runs about 4 degrees from
 *    true north (measured on 7 rows, grid convergence +0.78 added).
 *  - Heights: the parapet top 13.0 m is LGV's LoD2-DE measured height of
 *    the monument's base (ground 27.80, top 40.80 DHHN2016; a second LoD2
 *    object, measuredHeight 16.68, top 43.80 on the same ground, is not used). The
 *    rest from Roland Geider's panorama from the west, its camera solved
 *    from three known heights (head top 34.3, figure base 19.5, ground 0:
 *    62.5 m out, 1.6 m up): lower drum top 4.7, setback tiers to 6.0 and
 *    7.3, upper wall foot 7.9, cavetto 11.0-12.8 (parapet 13.0 per LoD2),
 *    pylon tops 13.9, step under the columns 14.2, columns 14.2-17.7, cap to
 *    19.5, front block top 6.6, corbel rows at 1.7 and 4.0 m; the figure
 *    (pixel rows read by eye, so +-0.5 m): chin 32.3, shoulder line
 *    30.6-31.5, hands about 30-31, cross-guard 29.5, belt 27.6, skirt hem
 *    26.2, eagles' heads 24.2-24.6. Widths estimated at the figure's
 *    distance (f/d = 2732/62 = 44 px/m): shoulders with cloak 5.2 m, legs
 *    4.1 m, eagles 7.0 m across, column drum 8.0 m, head 1.5 m. The
 *    figure's depth (cloak) estimated from SKopp's and Wallroth's profiles
 *    and the rear view.
 *  - Colours from the sunlit 2023 and 2026 photos: a warm light-grey
 *    granite for the figure, a slightly warmer grey for the upper base, a
 *    darker weathered grey-brown for the rusticated drum and front block,
 *    pulled to the palette's lightness.
 *  - Terrain (Mapterhorn): a smooth mound, 1 m of fall across the
 *    footprint; it does not show the 4.5 m step between the west front and
 *    the raised terrace, so the drum stands clear of the map's ground on
 *    the east where in reality the terrace buries it. Elevation 0.
 *  - Orthophoto and LoD2 heights: Freie und Hansestadt Hamburg, LGV,
 *    Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0). Only the
 *    LoD2 height numbers were used, never its 3D shape.
 *
 * Photos (Wikimedia Commons, all evidence)
 *  - Monument_to_Bismarck_-_Hamburg_-_Germany_-_panorama.jpg (Roland
 *    Geider (Ogre), CC BY-SA 3.0, 2010): from the west; the measuring photo.
 *  - Hamburg-Bismarck-Denkmal-frontal.jpg (Bejo, CC BY-SA 3.0, 2005) and
 *    Bismarck-Denkmal_(Front,_ganz,_Fernansicht).JPG (Tanja Nierhaus, CC
 *    BY-SA 3.0, 2012): from the west, below.
 *  - Bismarck-Denkmal_(Hamburg),_ArmAg_(1)/(4).jpg (Armineaghayan, CC BY-SA
 *    4.0, 2017): the figure and the pylons from the north-west.
 *  - Bismarck_monument,_Hamburg,_from_southwest.JPG (SKopp, CC BY 4.0,
 *    2015): the figure in profile.
 *  - Bismarck-Denkmal_Hamburg_2023_001/005/010/015.jpg (Sebastian Wallroth,
 *    CC BY 4.0, 2023): south side, stairs, the base from the east terrace.
 *  - Bismarck-Denkmal_Hamburg_2023_01/03/08.jpg (Dirtsc, CC BY-SA 4.0,
 *    2023): north-west and west in sun after the restoration.
 *  - Bismarck_Denkmal_Statue_Hamburg_01/02.jpg (Mantelmoewe, CC0, 2023):
 *    the figure, eagles and cap from the north-west.
 *  - Hamburg_20260815_Bismarck-Denkmal_01-03.jpg (NutzerAusBerlin, CC0,
 *    2026): a tribe figure and its pylon, the column drum's keystones.
 *  - Hamburg-bismarck-denkmal-rückenansicht/-seitenansicht-von-
 *    neumeyerstraße.JPG (Roland.h.bueb, CC BY 3.0, 2014): back and side.
 *  - Bismarck-Denkmal_in_Hamburg_von_oben.jpg (Abubiju, CC BY-SA 3.0):
 *    from a tower, the monument above the park.
 * No commercial imagery, no 3D tiles. No look-only sources.
 *
 * Left out: the inscriptions, the painted eagle and the brick drum inside,
 * the vault doors, the graffiti, the stairs and retaining walls of the
 * terrace (the map's), the joints of the granite courses except as the
 * chamfered courses of the detail model.
 *
 * Detail model: chamfered granite courses and a foot course on the lower
 * drum, a string course under the cavetto, jointed column drums and the
 * notched keystones under the cap, the belt and breastplate ridge, ears,
 * the eagles' wing edges and tails, the cloak's long folds, finer tribe
 * figures (hips, bent limbs, a club).
 *
 * Doubts: the eight tribe figures differ in pose; they are drawn in two
 * alternating poses. The east side of the column drum and the figure's
 * back are seen only in the 2014 winter photos through trees. Night: the
 * Commons category and searches for "Bismarck-Denkmal Hamburg Nacht" and
 * "... night" found only a painted 1900s postcard (ArmAg's 17:xx photos are
 * daylight); no evidence of floodlighting, so the monument is left unlit.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { TAU, boxAt, ellipsoid, lathe, latheHard, limb, place, save, surface, type Layer } from './munich-karlstor'

const ID = 'hamburg-bismarck-denkmal'
const BEARING = 4.5

/** Point at radius r, angle a (radians from +x, counter-clockwise), height z. */
const P = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]

/** A superellipse ring: half-sizes hx, hy about (cx, cy), exponent e (2 round, higher squarer). */
function seRing(n: number, hx: number, hy: number, cx: number, cy: number, z: number, e = 3.2): V3[] {
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * TAU, c = Math.cos(t), s = Math.sin(t)
    const k = 2 / e
    return [cx + hx * Math.sign(c) * Math.abs(c) ** k, cy + hy * Math.sign(s) * Math.abs(s) ** k, z] as V3
  })
}

/** A closed superellipse loft from rows [z, hx, hy, cx, cy], shut at both ends. */
function seLoft(p: Part, rows: number[][], n: number, e = 3.2, shutBottom = true) {
  const grid = rows.map(([z, hx, hy, cx, cy]) => seRing(n, hx, hy, cx, cy, z, e))
  const last = rows[rows.length - 1], first = rows[0]
  grid.push(grid[0].map(() => [last[3], last[4], last[0]] as V3))
  if (shutBottom) grid.unshift(grid[0].map(() => [first[3], first[4], first[0]] as V3))
  const axis = (q: V3): V3 => {
    let best = rows[0], bd = Infinity
    for (const r of rows) { const d = Math.abs(r[0] - q[2]); if (d < bd) { bd = d; best = r } }
    return [best[3], best[4], q[2]]
  }
  surface(p, grid, true, axis)
}

/**
 * The cloak: a crescent-section shell behind the figure from the plinth to
 * the shoulders. Rows [z, Ax, Ay, cx, t, Phi]: outer ellipse radii about
 * (cx, 0), thickness t, spanning Phi either side of the back (+x).
 */
function cloak(p: Part, rows: number[][], n: number) {
  const ringAt = (r: number[]): V3[] => {
    const [z, Ax, Ay, cx, t, Phi] = r
    const outer: V3[] = [], inner: V3[] = []
    for (let i = 0; i <= n; i++) {
      const f = -Phi + (2 * Phi * i) / n
      outer.push([cx + Ax * Math.cos(f), Ay * Math.sin(f), z])
      inner.push([cx + (Ax - t) * Math.cos(f), (Ay - t) * Math.sin(f), z])
    }
    return [...outer, ...inner.reverse()]
  }
  const grid = rows.map(ringAt)
  const top = rows[rows.length - 1]
  // Shut the top along the crescent's midline.
  const mids: V3[] = []
  const [z, Ax, Ay, cx, t, Phi] = top
  for (let i = 0; i <= n; i++) {
    const f = -Phi + (2 * Phi * i) / n
    mids.push([cx + (Ax - t / 2) * Math.cos(f), (Ay - t / 2) * Math.sin(f), z + 0.12])
  }
  grid.push([...mids, ...[...mids].reverse()])
  const inside = (q: V3): V3 => {
    // The midline point of the nearest row at q's angle.
    let best = rows[0], bd = Infinity
    for (const r of rows) { const d = Math.abs(r[0] - q[2]); if (d < bd) { bd = d; best = r } }
    const [, A, B, c, tt] = best
    const f = Math.atan2(q[1] / (B - tt / 2), (q[0] - c) / (A - tt / 2))
    return [c + (A - tt / 2) * Math.cos(f), (B - tt / 2) * Math.sin(f), q[2]]
  }
  surface(p, grid, true, inside)
}

/**
 * Bismarck, facing -x, his base at z = 0 (on the plinth), head top at 14.5.
 * R scales the tessellation (1 low, 2 detail).
 */
function bismarck(p: Part, R: number) {
  const hi = R > 1
  const n = hi ? 20 : 12
  // Legs in armour, apart, straight columns under the skirt.
  for (const s of [-1, 1]) {
    seLoft(p, [
      [0.0, 0.95, 0.52, -0.3, s * 0.82], [0.45, 0.62, 0.5, -0.12, s * 0.82], [1.8, 0.55, 0.47, -0.05, s * 0.82],
      [2.7, 0.62, 0.52, -0.1, s * 0.8], [4.2, 0.62, 0.56, -0.04, s * 0.78], [6.4, 0.7, 0.62, 0.0, s * 0.75],
    ], hi ? 14 : 8, 3.0, false)
  }
  // Skirt (tassets to 5.6), belt and torso: squarish sections, flat planes.
  seLoft(p, [
    [5.6, 1.06, 1.66, 0.05, 0], [6.8, 1.0, 1.58, 0.05, 0], [7.5, 0.95, 1.5, 0.05, 0], [8.0, 0.98, 1.52, 0.05, 0],
    [9.4, 1.08, 1.72, 0.0, 0], [10.6, 1.08, 1.9, 0.0, 0], [11.3, 1.0, 2.1, 0.05, 0], [11.7, 0.8, 1.75, 0.1, 0],
    [11.9, 0.55, 0.8, 0.1, 0], [12.55, 0.45, 0.48, 0.05, 0],
  ], n, 3.4, false)
  if (hi) {
    // The belt, just proud of the waist.
    seLoft(p, [[7.45, 1.03, 1.56, 0.05, 0], [7.85, 1.05, 1.58, 0.05, 0]], 20, 3.4, true)
    // Breastplate ridge and the tassets' middle split.
    limb(p, [[-1.06, 0, 8.3], [-1.12, 0, 9.4], [-1.05, 0, 10.6]], [0.14, 0.16, 0.12], 6)
  }
  // Head: bald dome, brow, nose, moustache.
  seLoft(p, [
    [12.6, 0.44, 0.46, -0.22, 0], [12.9, 0.64, 0.66, -0.12, 0], [13.4, 0.76, 0.76, -0.08, 0],
    [13.9, 0.74, 0.76, -0.02, 0], [14.25, 0.58, 0.6, 0.0, 0], [14.5, 0.12, 0.12, 0.0, 0],
  ], hi ? 16 : 10, 2.3)
  ellipsoid(p, [-0.84, 0, 13.25], [0.16, 0.12, 0.24], hi ? 8 : 6, hi ? 4 : 3) // nose
  ellipsoid(p, [-0.74, 0, 13.0], [0.18, 0.52, 0.11], hi ? 10 : 6, 3) // moustache
  ellipsoid(p, [-0.68, 0, 13.6], [0.14, 0.58, 0.1], hi ? 10 : 6, 3) // brow
  if (hi) for (const s of [-1, 1]) ellipsoid(p, [-0.02, s * 0.76, 13.35], [0.14, 0.07, 0.2], 6, 3) // ears
  // Pauldrons; upper arms close to the body, elbows out at 8.7, forearms
  // rising inward so the hands meet on the grip.
  for (const s of [-1, 1]) {
    ellipsoid(p, [0.0, s * 1.85, 11.15], [0.85, 0.66, 0.6], hi ? 12 : 8, hi ? 6 : 4)
    limb(p, [[0.0, s * 1.95, 11.0], [-0.15, s * 2.0, 9.8], [-0.3, s * 1.95, 8.75]], [0.52, 0.5, 0.46], hi ? 10 : 6)
    limb(p, [[-0.3, s * 1.9, 8.75], [-0.95, s * 1.2, 9.6], [-1.4, s * 0.45, 10.35]], [0.46, 0.42, 0.36], hi ? 10 : 6)
  }
  // Hands stacked on the grip, the pommel just showing above.
  ellipsoid(p, [-1.58, 0.05, 10.3], [0.42, 0.44, 0.3], hi ? 10 : 6, hi ? 5 : 3)
  ellipsoid(p, [-1.58, -0.05, 10.78], [0.42, 0.44, 0.28], hi ? 10 : 6, hi ? 5 : 3)
}

/** The sword before him: blade from the plinth up to the guard, grip, pommel. */
function sword(p: Part, R: number) {
  const x = -1.6
  // Blade: a flat bar, the point resting on the plinth.
  boxAt(p, x, 0, 0.13, 0.36, 0.0, 9.6, 0, 0, 0.06)
  boxAt(p, x, 0, 0.1, 0.12, -0.0, 0.25, 0, 0, 0) // fuller of the point, hidden in the plinth top
  // Cross-guard.
  boxAt(p, x, 0, 0.2, 1.0, 9.6, 9.88, 0, 0.06, 0.06)
  // Grip and pommel (mostly inside the hands).
  boxAt(p, x, 0, 0.14, 0.14, 9.88, 10.9, 0, 0.04, 0)
  ellipsoid(p, [x, 0, 11.08], [0.26, 0.26, 0.2], R > 1 ? 10 : 6, R > 1 ? 5 : 3)
}

/** An eagle at the figure's feet, standing, wings folded; s = side (+1 his left, at +y? either), facing outward-forward. */
function eagle(p: Part, R: number, s: number) {
  const hi = R > 1
  const cy = s * 2.45, cx = -0.6
  seLoft(p, [
    [0.0, 1.0, 0.9, cx, cy], [1.2, 1.05, 0.95, cx, cy], [2.8, 1.0, 0.92, cx, cy],
    [3.4, 0.95, 0.86, cx - 0.05, cy], [3.95, 0.68, 0.64, cx - 0.1, cy], [4.15, 0.4, 0.4, cx - 0.12, cy],
  ], hi ? 16 : 10, 2.8, false)
  // Head turned outward and forward, a hooked beak.
  const H: V3 = [cx - 0.3, cy + s * 0.12, 4.38]
  ellipsoid(p, H, [0.52, 0.44, 0.42], hi ? 10 : 7, hi ? 6 : 4)
  limb(p, [[H[0] - 0.2, H[1] + s * 0.2, H[2] + 0.02], [H[0] - 0.45, H[1] + s * 0.42, H[2] - 0.08], [H[0] - 0.5, H[1] + s * 0.5, H[2] - 0.28]], [0.17, 0.12, 0.06], hi ? 7 : 5, [0, 0, 1], 'end')
  if (hi) {
    // The folded wings' leading edges and the tail.
    for (const t of [-1, 1]) limb(p, [[cx - 0.62, cy + t * 0.72, 0.5], [cx - 0.85, cy + t * 0.8, 2.6], [cx - 0.6, cy + t * 0.66, 3.6]], [0.16, 0.2, 0.15], 6)
    limb(p, [[cx + 0.75, cy, 0.15], [cx + 1.0, cy, 0.6], [cx + 0.95, cy, 1.4]], [[0.12, 0.45], [0.12, 0.5], [0.1, 0.4]], 6, [0, 1, 0])
  }
}

/** A nude tribe figure in high relief, local frame: x along the face, y out of it, z up; standing on z = 0, 4.9 tall. */
function tribeFigure(p: Part, R: number, pose: number) {
  const hi = R > 1
  const d = 0.06 // stands proud of y = 0 by its own depth; the core is sunk into the face
  if (!hi) {
    // Low: torso, head, legs and arms as a few bold masses.
    ellipsoid(p, [0, d, 3.75], [0.74, 0.42, 0.7], 6, 3)
    ellipsoid(p, [0, d, 2.75], [0.5, 0.36, 0.7], 6, 3)
    ellipsoid(p, [0.05, d + 0.06, 4.6], [0.27, 0.27, 0.32], 5, 3)
    for (const s of [-1, 1]) limb(p, [[s * 0.27, d, 2.2], [s * 0.32, d, 0.12]], [0.24, 0.16], 4)
    if (pose === 0) for (const s of [-1, 1]) limb(p, [[s * 0.72, d, 4.0], [s * 0.78, d + 0.08, 2.4]], [0.19, 0.14], 4)
    else {
      limb(p, [[-0.7, d, 4.0], [-0.35, d + 0.12, 4.95]], [0.19, 0.13], 4)
      limb(p, [[0.7, d, 4.0], [-0.05, d + 0.3, 2.95]], [0.19, 0.13], 4)
    }
    return
  }
  const k = 8
  ellipsoid(p, [0, d, 3.8], [0.74, 0.44, 0.65], 10, 6) // chest and shoulders
  ellipsoid(p, [0, d, 3.1], [0.5, 0.36, 0.6], 10, 5) // waist
  ellipsoid(p, [0, d, 2.45], [0.48, 0.34, 0.42], 8, 4) // hips
  ellipsoid(p, [0.05, d + 0.06, 4.6], [0.27, 0.27, 0.32], 8, 5) // head
  for (const s of [-1, 1]) limb(p, [[s * 0.25, d, 2.4], [s * 0.28, d + 0.08, 1.2], [s * 0.32, d, 0.12]], [0.26, 0.19, 0.15], k)
  if (pose === 0) {
    // Arms hanging, one hand on a club.
    for (const s of [-1, 1]) limb(p, [[s * 0.66, d, 4.0], [s * 0.78, d + 0.06, 3.1], [s * 0.72, d + 0.1, 2.3]], [0.2, 0.16, 0.14], k)
    limb(p, [[0.75, d + 0.12, 2.4], [0.8, d + 0.1, 0.4]], [0.12, 0.09], k)
  } else {
    // One arm raised to the head, the other across the body.
    limb(p, [[-0.66, d, 4.0], [-0.72, d + 0.1, 4.8], [-0.15, d + 0.15, 5.0]], [0.2, 0.16, 0.13], k)
    limb(p, [[0.66, d, 4.0], [0.62, d + 0.12, 3.2], [-0.1, d + 0.3, 2.95]], [0.2, 0.16, 0.13], k)
  }
}

function build(R: number): Layer[] {
  const hi = R > 1
  const fig = new Part(), granite = new Part(), dark = new Part()
  const S = hi ? 64 : 32 // segments round the big drums
  const SM = hi ? 40 : 20 // round the column drum and cap

  // --- 1. The rusticated lower drum, 0-4.7, r 14.0 -----------------------
  if (hi) {
    // Five courses, each with a chamfered top joint; a projecting foot course.
    const prof: [number, number][] = [[14.25, 0], [14.25, 0.55], [14.0, 0.62]]
    const zs = [0.62, 1.44, 2.26, 3.08, 3.9, 4.7]
    for (let i = 0; i < zs.length - 1; i++) {
      prof.push([14.0, zs[i + 1] - 0.1], [13.9, zs[i + 1]])
      if (i < zs.length - 2) prof.push([14.0, zs[i + 1] + 0.0001])
    }
    prof.push([13.0, 4.7])
    latheHard(dark, 0, 0, prof, S)
  } else {
    latheHard(dark, 0, 0, [[14.0, 0], [14.0, 4.6], [13.9, 4.7], [13.0, 4.7]], S)
  }
  // --- setback tiers and ledge -------------------------------------------
  latheHard(dark, 0, 0, [[13.0, 4.7], [13.0, 6.0], [11.9, 6.0]], S)
  latheHard(dark, 0, 0, [[11.9, 6.0], [11.9, 7.3], [10.9, 7.3]], S)
  latheHard(granite, 0, 0, [[10.9, 7.3], [10.9, 7.85], [10.0, 7.85]], S)
  // --- upper wall and cavetto parapet ------------------------------------
  latheHard(granite, 0, 0, [[10.0, 7.85], [10.0, 11.0]], S)
  if (hi) {
    // A string course under the cavetto.
    latheHard(granite, 0, 0, [[10.0, 10.75], [10.1, 10.8], [10.1, 10.95], [10.0, 11.0]], S)
  }
  lathe(granite, 0, 0, [[10.0, 11.0], [10.08, 11.45], [10.28, 11.85], [10.6, 12.2], [10.98, 12.45]], S)
  latheHard(granite, 0, 0, [[10.98, 12.45], [11.05, 12.5], [11.05, 12.9], [10.95, 13.0], [6.2, 13.0]], S)
  // --- the steps up to the column drum -----------------------------------
  latheHard(granite, 0, 0, [[6.2, 13.0], [6.2, 13.6], [5.0, 13.6]], SM)
  latheHard(granite, 0, 0, [[5.0, 13.6], [5.0, 14.2], [3.0, 14.2]], SM)

  // --- 3. The drum of sixteen engaged columns, 14.2-17.7 -----------------
  latheHard(granite, 0, 0, [[3.05, 14.2], [3.05, 17.75]], SM)
  const NC = 16
  for (let i = 0; i < NC; i++) {
    const a = ((i + 0.5) / NC) * TAU
    const c = P(3.4, a, 0)
    const cs = hi ? 14 : 8
    if (hi) {
      // Drums with chamfered joints.
      latheHard(granite, c[0], c[1], [[0.56, 14.2], [0.56, 15.3], [0.5, 15.35], [0.56, 15.4], [0.56, 16.5], [0.5, 16.55], [0.56, 16.6], [0.56, 17.75]], cs, a)
    } else {
      latheHard(granite, c[0], c[1], [[0.56, 14.2], [0.56, 17.75]], cs, a)
    }
    if (hi) {
      // The square keystones between the column heads.
      const b = (i / NC) * TAU, kc = P(3.95, b, 0)
      boxAt(granite, kc[0], kc[1], 0.3, 0.2, 16.95, 17.75, b, 0, 0)
      boxAt(granite, kc[0], kc[1], 0.14, 0.2, 16.6, 16.95, b, 0, 0)
    }
  }
  // The rounded cap, its underside over the columns.
  latheHard(granite, 0, 0, [[3.0, 17.75], [3.98, 17.75]], SM)
  lathe(granite, 0, 0, [[3.98, 17.75], [4.05, 18.05], [4.05, 18.45], [3.95, 18.85], [3.8, 19.2], [3.6, 19.45]], SM)
  latheHard(granite, 0, 0, [[3.6, 19.45], [3.55, 19.5], [3.45, 19.5], [3.45, 19.8], [0, 19.8]], SM)

  // --- 4. The eight pylons with the tribe figures ------------------------
  for (const axis of [0, 0.5, 1, 1.5]) for (const s of [-1, 1]) {
    const a = axis * Math.PI + s * (24 * Math.PI) / 180
    const er: [number, number] = [Math.cos(a), Math.sin(a)]
    const at = (r: number): [number, number] => [r * er[0], r * er[1]]
    // Base block through the setback tiers, the pylon, its capping.
    const [bx, by] = at(11.0)
    boxAt(granite, bx, by, 1.75, 1.55, 6.0, 7.6, a, 0.1, 0.12)
    const [px, py] = at(10.45)
    boxAt(granite, px, py, 1.25, 1.25, 7.6, 13.6, a, 0.08, 0)
    boxAt(granite, px, py, 1.35, 1.35, 13.6, 13.9, a, 0.06, 0.1)
    // The relief on the outer face (at r 11.7), sunk into it to its own depth.
    const f = new Part()
    tribeFigure(f, R, (axis * 2 + (s > 0 ? 1 : 0)) % 2)
    // Local x along the face (tangent), y outward (radial), z up; base at 7.75.
    const t: [number, number] = [-er[1], er[0]]
    const M = (q: V3): V3 => {
      const k = 1.12, rr = 11.7 + k * q[1] + 0.04
      return [er[0] * rr + t[0] * k * q[0], er[1] * rr + t[1] * k * q[0], k * q[2] + 7.75]
    }
    const Rn = (nn: V3): V3 => [er[0] * nn[1] + t[0] * nn[0], er[1] * nn[1] + t[1] * nn[0], nn[2]]
    place(granite, f, M, Rn)
    // A low plinth under each figure.
    const [fx, fy] = at(11.85)
    boxAt(granite, fx, fy, 0.3, 0.7, 7.6, 7.75, a, 0, 0)
  }

  // --- 5. The west front block with its corbels --------------------------
  boxAt(dark, -13.35, 0, 2.15, 5.3, 0, 6.6, 0, 0, hi ? 0.12 : 0)
  {
    // Rows of corbels: 6 low, 3 high, standing out from the face at x = -15.5.
    const corb = (y: number, z: number) => {
      boxAt(dark, -15.5 - 0.2 + 0.0, y, 0.26, 0.22, z - 0.25, z + 0.22, 0, 0, 0)
    }
    for (let i = 0; i < 6; i++) corb(-4.0 + i * 1.6, 1.7)
    for (let i = 0; i < 3; i++) corb(-2.6 + i * 2.6, 4.0)
  }
  if (hi) {
    // The top step of the block behind its front face.
    boxAt(dark, -12.9, 0, 1.2, 4.6, 6.6, 7.0, 0, 0, 0.08)
  }

  // --- 1/2. The figure, sword and eagles on the plinth -------------------
  const F = new Part()
  bismarck(F, R)
  sword(F, R)
  for (const s of [-1, 1]) eagle(F, R, s)
  // Cloak from the plinth to the shoulders.
  cloak(F, [
    [0.0, 3.3, 3.05, -0.1, 0.6, 1.62], [3.0, 2.8, 2.85, -0.1, 0.55, 1.6], [6.0, 2.3, 2.65, -0.08, 0.5, 1.6],
    [9.0, 1.8, 2.5, -0.05, 0.45, 1.55], [10.8, 1.45, 2.42, 0.0, 0.42, 1.5], [11.55, 1.15, 2.3, 0.05, 0.4, 1.45],
  ], hi ? 18 : 10)
  if (hi) {
    // Long vertical folds down the cloak's back.
    for (const y of [-1.4, -0.5, 0.5, 1.4]) {
      const xs = (z: number) => {
        const Ax = 3.3 + ((1.8 - 3.3) * z) / 9, Ay = 3.05 - (0.55 * z) / 9
        return -0.1 + Ax * Math.sqrt(Math.max(0, 1 - (y / Ay) ** 2)) - 0.05
      }
      limb(F, [[xs(0.3), y, 0.3], [xs(4.5), y, 4.5], [xs(8.8), y, 8.8]], [0.14, 0.16, 0.1], 6)
    }
  }
  const FZ = 19.8
  place(fig, F, (q) => [q[0], q[1], q[2] + FZ], (n) => n)

  // Floodlight none: no licensed night photo.
  return [
    { part: fig, material: finish('bismarck-figure-granite', 0xcbc4b9) },
    { part: granite, material: finish('bismarck-granite', 0xb9ad9e) },
    { part: dark, material: finish('bismarck-granite-dark', 0x968879) },
  ]
}

if (import.meta.main) {
  const extras = { bearing: BEARING, elevation: 0, height: 34.3, osm: 'way/45017024' }
  await save(`${ID}.glb`, 'Bismarck-Denkmal', build(1), extras, 6500)
  await save(`${ID}.detail.glb`, 'Bismarck-Denkmal', build(2), extras, 40_000, 1_536_000)
}
