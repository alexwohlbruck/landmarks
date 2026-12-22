/**
 * Bismarck-Denkmal, Alter Elbpark, St. Pauli, Hamburg: Hugo Lederer's
 * (sculptor) and Emil Schaudt's (architect) granite monument, 1901-06,
 * restored 2020-23. Otto von Bismarck as a Roland: a 14.8 m standing
 * figure in armour and a long cloak, both hands on the pommel of a sword
 * that stands upright before him, two eagles at his feet, on a drum of
 * engaged columns rising from a great round stepped base with eight
 * pylons carrying figures of Germanic tribes. 34.3 m in all. It stands in a
 * walled podium: a raised terrace on three sides, with a broad stair either
 * side of the drum coming up from the forecourt in the west. He looks west,
 * over the Elbe. Original procedural geometry, CC0-1.0.
 * bun generators/hamburg-bismarck-denkmal.ts
 * Writes models/hamburg-bismarck-denkmal.glb (Low) and
 * models/hamburg-bismarck-denkmal.detail.glb (High, from zoom 16).
 *
 * Model frame: x east, y north of the monument's own axes (catalog bearing
 * 4.5), z up, metres; the figure faces -x (west). Origin = the area
 * centroid of the OSM outline way/45017024 (9.9720454, 53.5487033),
 * rounded to 9.972050 E, 53.548700 N; the round base's centre in the 2024
 * orthophoto and the seamark node 2720636700 lie within a metre of it.
 * Heights in this file and its header are over the forecourt at the foot of
 * the west front, which stands LIFT = 4.0 m above y = 0 (see Ground).
 *
 * What makes it the Bismarck-Denkmal, and how each is drawn
 * 1. The colossal grey granite Roland: a cubist block of a figure with
 *    broad sloping shoulders, the cloak hanging straight behind him like a
 *    monolith with its thick front edges beside the body, the forearms
 *    level, both fists stacked on the grip of a broad sword that stands
 *    before him, belt, flaring plate skirt with the hem arched between the
 *    legs, knee pieces, and the bald head set almost on the collar, with
 *    brow, straight nose and drooping walrus moustache. Drawn as closed
 *    solids whose normals only smooth across shallow edges (solid, seLoft,
 *    beam), so planes stay planes as in the dressed stone; the head is one
 *    surface shaped by headRadius.
 * 2. The two eagles standing at his feet, front left and right, up to his
 *    thighs: a chest tapering to the talons, the outer wing folded like a
 *    tall bulging shield, flat-browed heads turned outward.
 * 3. The drum of sixteen short engaged columns under a rounded cap.
 * 4. The round base: the rusticated lower drum (28 m across), two setback
 *    tiers, the upper wall with its cavetto parapet, and the eight pylons in
 *    pairs flanking the four axes, each with a nude tribe figure in high
 *    relief on its outer face.
 * 5. The plain west front block with its two rows of corbels (3 over 6),
 *    and the drum's straight abutments either side of it.
 * 6. The podium: the terrace 4.0 m over the forecourt, held by walls 3 m
 *    thick on the north, east and south (36.8 by 57 m outside), each a
 *    plain foot course, four rough courses and a dressed coping that is the
 *    parapet, with four stone benches let into it; and the two stairs, 18 m
 *    wide at the walls, in three flights of 9, 8 and 8 risers with two
 *    landings, running into the drum. The drum's rim stands 0.7 m over the
 *    terrace.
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
 *    26.2, eagles' heads 24.2-24.6. The panorama looks up
 *    steeply, so the figure's own heights were read again from the two
 *    telephoto profiles (KMJ, 40 px/m, and SKopp, 52 px/m, scaled by the
 *    14.8 m) and averaged with it, above the figure's base at 19.8: chin 12.6,
 *    shoulder 12.1, pommel 11.0, fists 9.35-10.4, guard 9.2, belt 8.1-8.7,
 *    skirt hem 5.8 (6.5 between the legs), knees 3.9, eagles 5.4. Widths estimated at the figure's
 *    distance (f/d = 2732/62 = 44 px/m): shoulders with cloak 5.2 m, legs
 *    4.1 m, eagles 7.0 m across, column drum 8.0 m, head 1.5 m, sword
 *    blade 0.75-0.9 m. Depth from KMJ's profile (camera about 25 degrees
 *    south of square, judged from the shift between the two eagles):
 *    sword 2.0 in front of the axis, cloak back 1.9 behind it at the
 *    shoulders and 2.75 at the hem. The
 *    back view (Wallroth 001) gives the cloak's width and its folds.
 *  - Colours: one stone throughout, the same warm light-grey granite,
 *    cleaned in 2020-23. Sampled on sunlit faces in NutzerAusBerlin's 03
 *    (August 2026), mean grey level: figure 176-192, cap 173, dressed rim of
 *    the lower drum 169 (#b3aa9d), its rough courses 160, front block 150;
 *    Dirtsc's 08 (2023) gives front block : upper wall 0.93. So the base is
 *    drawn 7% darker than the figure and the rough courses 8% darker again,
 *    all pulled to the palette's lightness. The lower drum looks dark only
 *    where a photo has it in shade.
 *  - Podium plan: the walls from OSM way/409115186 (barrier=wall, area),
 *    moved by up to 0.8 m to the edges in LGV's leafless orthophoto of
 *    2025, turned into this frame; the stairs (OSM way/22735461 north,
 *    way/22755780 south), their flights and landings, the benches and the
 *    abutments from the same orthophoto, +-0.3 m.
 *  - Podium heights: 25 risers counted along the drum in Dirtsc 2023 10
 *    (9, 8, 8, the landings 1.4 and 2.7 m up) at an assumed 16 cm give
 *    the 4.0 m; the terrace meets the drum at the foot of its dressed rim
 *    (Wallroth 2023 006), which the panorama puts at about 4. The parapet,
 *    0.75 m, and the benches, 1.0 m, judged from the 0.45 m seat in Wallroth
 *    2023 008. The drum's courses were redrawn to the photos with it: a
 *    foot course of 1.3 m and four courses to the terrace's level.
 *  - Ground: in reality the forecourt is a level shelf on the mound. The
 *    map's terrain (Mapterhorn) is a smooth hill there that falls 1.8 m
 *    from the north stair's foot to the south stair's. So the forecourt is
 *    level with the highest ground along it, a strip of it 5 m deep is
 *    drawn, and a grass bank at 1 in 1.6 carries it down to the drawn
 *    ground; its depth here is the terrain's doing, not a survey. The walls
 *    run on down to y = 0, the lowest drawn ground less 0.3 m. Elevation 0.
 *  - Nothing to replace: the monument, the wall and the stairs are no
 *    buildings in OSM, so the map extrudes nothing here.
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
 *    2023): north-west and west in sun after the restoration; 02, 04, 09
 *    and 10: the stairs, their walls and the abutments.
 *  - Bismarck-Denkmal_Hamburg_2023_002/006/008/013/014/016.jpg (Sebastian
 *    Wallroth, CC BY 4.0, 2023): the podium from the park in the east, the
 *    head of the south stair, a bench in the parapet, the terrace, the
 *    north stair with its handrail.
 *  - Alter_elbpark_bismarck_01/02.jpg (Dirtsc, CC BY-SA 4.0, 2016): the west
 *    ends of the walls.
 *  - Bismarck_Denkmal_Statue_Hamburg_01/02.jpg (Mantelmoewe, CC0, 2023):
 *    the figure, eagles and cap from the north-west.
 *  - Hamburg_20260815_Bismarck-Denkmal_01-03.jpg (NutzerAusBerlin, CC0,
 *    2026): a tribe figure and its pylon, the column drum's keystones.
 *  - Hamburg-bismarck-denkmal-rückenansicht/-seitenansicht-von-
 *    neumeyerstraße.JPG (Roland.h.bueb, CC BY 3.0, 2014): back and side.
 *  - Hamburg_Bismarck-Denkmal_01_KMJ.jpg (KMJ, CC BY-SA 3.0, 2004): the
 *    figure's telephoto profile from the south, its depth scale.
 *  - Bismarck-Denkmal_in_Hamburg_von_oben.jpg (Abubiju, CC BY-SA 3.0):
 *    from a tower, the monument above the park.
 * No commercial imagery, no 3D tiles. No look-only sources.
 *
 * Left out: the inscriptions, the painted eagle and the brick drum inside,
 * the vault doors, the graffiti, the floodlight masts east of the terrace,
 * the hedge ring west of the forecourt, the upright joints of the granite
 * courses; the level ones are the detail model's chamfered courses.
 *
 * Detail model: chamfered granite courses and a foot course on the lower
 * drum, a string course under the cavetto, jointed column drums and the
 * notched keystones under the cap, the rolled coping, the
 * figure's finer face with eyes, the fingers, the arm plates and cuffs, the
 * under-skirt, the knee bands, the cloak's long folds, the eagles' brows and
 * talons, rounder tribe figures; on the podium every riser with its nosing
 * (the low model draws 12 for 25), the wall's courses, the benches' seats and
 * the handrails.
 *
 * Doubts: the south stair's handrail is taken from the north one. The eight tribe figures all differ in pose. Three poses are drawn:
 * seen from behind leaning on the stone (the west front's south pylon), one
 * arm up on a sword (its north pylon), and arms crossed with the chin in the
 * hand (east side); those three places follow the photos, the other five
 * repeat the poses. The east side of the column drum and the figure's
 * back are seen only in the 2014 winter photos through trees. Night: the
 * Commons category and searches for "Bismarck-Denkmal Hamburg Nacht" and
 * "... night" found only a painted 1900s postcard (ArmAg's 17:xx photos are
 * daylight); no evidence of floodlighting, so the monument is left unlit.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { TAU, add, boxAt, cap, ccw, clamp, cross, dot, ellipsoid, lathe, latheHard, len, limb, mul, offset, place, prism, quadN, rect, save, sub, triN, unit, walls, type Layer, type XY } from './munich-karlstor'

const ID = 'hamburg-bismarck-denkmal'
const BEARING = 4.5
/**
 * The forecourt at the foot of the west front stands this far above y = 0,
 * the lowest ground the map draws under the bank (see Ground). Everything
 * below is built from the forecourt and raised by it at the end; what stands
 * on the forecourt runs on down to y = 0.
 */
const LIFT = 4.0
/** The terrace on three sides of the drum, above the forecourt: 25 risers of 16 cm. */
const TERRACE = 4.0
/** The podium's walls: outer and inner faces, west ends, parapet top. */
const W = { x0: -14, x1: 19.7, x2: 22.8, n1: 25.2, n2: 28.25, s1: -25.6, s2: -28.75, top: 4.75, foot: 1.3 }

/** Point at radius r, angle a (radians from +x, counter-clockwise), height z. */
const P = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]

// ===== Cut-stone solids ======================================================
/**
 * A closed solid from rings of equally many points, fanned shut at both ends
 * (unless the end rings are already folded shut).
 * Normals are averaged only between faces that meet at less than `crease`
 * degrees, so planes stay planes and edges stay edges, as in dressed granite.
 * The winding follows the solid's own volume.
 */
function solid(p: Part, rings: V3[][], crease = 35, fans = true) {
  const tris: V3[][] = [], n = rings[0].length
  const mean = (r: V3[]): V3 => mul(r.reduce((s, q) => add(s, q), [0, 0, 0] as V3), 1 / r.length)
  const push = (a: V3, b: V3, c: V3) => { if (len(cross(sub(b, a), sub(c, a))) > 1e-6) tris.push([a, b, c]) }
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = rings[k][i], b = rings[k][j], c = rings[k + 1][j], d = rings[k + 1][i]
    // split along the shorter diagonal
    if (len(sub(a, c)) <= len(sub(b, d))) { push(a, b, c); push(a, c, d) } else { push(a, b, d); push(b, c, d) }
  }
  const first = rings[0], last = rings[rings.length - 1], c0 = mean(first), c1 = mean(last)
  if (fans) for (let i = 0; i < n; i++) { const j = (i + 1) % n; push(c0, first[j], first[i]); push(c1, last[i], last[j]) }
  let vol = 0
  for (const [a, b, c] of tris) vol += dot(a, cross(b, c))
  const T = vol < 0 ? tris.map(([a, b, c]) => [a, c, b]) : tris
  const N = T.map(([a, b, c]) => cross(sub(b, a), sub(c, a)))
  const key = (q: V3) => q.map((v) => Math.round(v * 2000)).join()
  const at = new Map<string, number[]>()
  T.forEach((t, i) => t.forEach((q) => { const k = key(q), l = at.get(k); if (l) l.push(i); else at.set(k, [i]) }))
  const cos = Math.cos((crease * Math.PI) / 180)
  T.forEach((t, i) => {
    const u = unit(N[i])
    p.tri(t[0], t[1], t[2], undefined, undefined, undefined, t.map((q) => {
      let s: V3 = [0, 0, 0]
      for (const j of at.get(key(q))!) if (dot(u, unit(N[j])) >= cos) s = add(s, N[j])
      return unit(s)
    }))
  })
}

/** A level superellipse ring: half-sizes hx, hy about (cx, cy), exponent e (2 round, higher squarer). */
function seRing(n: number, hx: number, hy: number, cx: number, cy: number, z: number, e = 3.2): V3[] {
  return Array.from({ length: n }, (_, i) => {
    const t = ((i + 0.5) / n) * TAU, c = Math.cos(t), s = Math.sin(t), k = 2 / e
    return [cx + hx * Math.sign(c) * Math.abs(c) ** k, cy + hy * Math.sign(s) * Math.abs(s) ** k, z] as V3
  })
}
/** A loft of superellipse rings from rows [z, hx, hy, cx, cy]. */
const seLoft = (p: Part, rows: number[][], n: number, e = 3.2, crease = 35) =>
  solid(p, rows.map(([z, hx, hy, cx, cy]) => seRing(n, hx, hy, cx, cy, z, e)), crease)

/**
 * A beam through the points: a chamfered box section (eight corners) with
 * half-width a (level, across the run) and half-height b at each point; `up`
 * orients the section.
 */
function beam(p: Part, pts: V3[], half: [number, number][], up: V3 = [0, 0, 1], ch = 0.35, crease = 40) {
  const n = pts.length // ch 0: a plain four-cornered section
  solid(p, pts.map((q, i) => {
    const d = unit(sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]))
    const s = unit(cross(d, up)), v = cross(s, d), [a, b] = half[i], c = ch * Math.min(a, b) * 1.4
    const S: [number, number][] = [[a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c], [-a + c, -b], [a - c, -b]]
    return (ch === 0 ? [[a, -b], [a, b], [-a, b], [-a, -b]] as [number, number][] : S).map(([x, y]) => add(q, add(mul(s, x), mul(v, y))))
  }), crease)
}

// ===== The figure ============================================================
/**
 * The cloak: a U-shaped shell of stone hung from the shoulders to the plinth,
 * open in front, its thick front edges standing either side of the body.
 * Rows [z, W, xb, xf, t]: half width, back, front edge, thickness.
 */
function cloak(p: Part, hi: boolean) {
  const rows = hi
    ? [[0, 2.82, 2.75, 0.15, 0.85], [1.2, 2.78, 2.66, 0.14, 0.82], [3, 2.72, 2.5, 0.1, 0.78], [5, 2.67, 2.32, 0.07, 0.75], [7, 2.62, 2.15, 0.05, 0.72], [9, 2.6, 1.98, 0.02, 0.7], [10.4, 2.58, 1.86, 0, 0.68], [11.2, 2.46, 1.76, -0.04, 0.65], [11.7, 2.24, 1.64, -0.08, 0.62], [12.1, 1.9, 1.5, -0.1, 0.6], [12.45, 1.5, 1.28, -0.1, 0.55], [12.72, 1.1, 1.05, -0.02, 0.45]]
    : [[0, 2.82, 2.75, 0.15, 0.85], [5, 2.67, 2.32, 0.07, 0.75], [10.4, 2.58, 1.86, 0, 0.68], [11.5, 2.34, 1.7, -0.06, 0.62], [12.15, 1.84, 1.48, -0.1, 0.6], [12.72, 1.1, 1.05, -0.02, 0.45]]
  const n = hi ? 48 : 12, k = 2 / 3.3
  const ring = ([z, W, xb, xf, t]: number[]): V3[] => {
    const out: V3[] = [], inn: V3[] = []
    for (let i = 0; i <= n; i++) {
      const f = -Math.PI / 2 + (Math.PI * i) / n, c = Math.abs(Math.cos(f)) ** k, s = Math.sign(f) * Math.abs(Math.sin(f)) ** k
      // long folds, deeper towards the hem
      const a = hi ? 0.05 + 0.2 * (1 - z / 12.72) : 0
      const w = a * (Math.abs(Math.sin(5.5 * f + 0.25 * Math.sin(z * 0.4))) - 0.5) * Math.min(1, 2.4 * Math.cos(f))
      out.push([xf + (xb + w - xf) * c, (W + w) * s, z])
      inn.push([xf + (xb - t - xf) * c, (W - t) * s, z])
    }
    return [...out, ...inn.reverse()]
  }
  // The mean of a crescent lies in its hollow, so the ends are shut strip by strip.
  const grid = rows.map(ring), M = 2 * (n + 1)
  const shut = (r: V3[]): V3[] => r.map((_, i) => mul(add(r[i], r[M - 1 - i]), 0.5))
  solid(p, [shut(grid[0]), ...grid, shut(grid[grid.length - 1])], 30, false)
}

/** The head's surface, chin at z = 0, crown at 1.88, looking along phi = 0. */
function headRadius(phi: number, z: number, hi: boolean): number {
  const at = (T: [number, number][]) => {
    for (let i = 1; i < T.length; i++) if (z <= T[i][0]) { const [z0, v0] = T[i - 1], [z1, v1] = T[i]; return v0 + ((v1 - v0) * (z - z0)) / (z1 - z0) }
    return T[T.length - 1][1]
  }
  const F = at([[0, 0.5], [0.1, 0.78], [0.25, 0.86], [0.42, 0.8], [0.55, 0.86], [0.8, 0.86], [1.1, 0.85], [1.28, 0.89], [1.45, 0.86], [1.6, 0.74], [1.74, 0.52], [1.82, 0.28], [1.88, 0.04]])
  const B = at([[0, 0.6], [0.4, 0.68], [0.9, 0.9], [1.3, 0.94], [1.55, 0.8], [1.74, 0.52], [1.82, 0.28], [1.88, 0.04]])
  const S = at([[0, 0.36], [0.12, 0.5], [0.4, 0.62], [0.8, 0.66], [1.25, 0.7], [1.48, 0.63], [1.66, 0.47], [1.8, 0.25], [1.88, 0.04]])
  const c = Math.cos(phi), s = Math.sin(phi), e = 2.35, X = c > 0 ? F : B
  let r = 1 / ((Math.abs(c) / X) ** e + (Math.abs(s) / S) ** e) ** (1 / e)
  const g = (v: number, w: number) => Math.exp(-((v / w) ** 2)), a = Math.abs(phi)
  const ramp = (v: number, v0: number, v1: number) => clamp((v - v0) / (v1 - v0), 0, 1)
  r += 0.27 * g(a, 0.15) * (z > 0.78 ? 1 - 0.65 * ramp(z, 0.8, 1.18) - 0.35 * ramp(z, 1.18, 1.32) : ramp(z, 0.64, 0.76)) // nose
  r -= 0.17 * g(a - 0.42, 0.17) * g(z - 1.1, 0.11) // eye sockets
  if (hi) r += 0.08 * g(a - 0.4, 0.09) * g(z - 1.08, 0.05) // eyes
  r += 0.07 * ramp(0.72 - a, 0, 0.4) * g(z - (1.3 - 0.14 * a * a), z > 1.3 ? 0.16 : 0.06) // brow
  r -= 0.05 * g(a, 0.28) * g(z - 0.42, 0.045) // mouth
  r += 0.06 * g(a, 0.3) * g(z - 0.2, 0.1) // chin
  return r
}
function head(p: Part, hi: boolean, C: V3) {
  const half = hi ? [0, 0.07, 0.15, 0.24, 0.33, 0.42, 0.52, 0.63, 0.76, 0.92, 1.12, 1.35, 1.6, 1.9, 2.25, 2.65] : [0, 0.19, 0.42, 0.66, 1.0, 1.55, 2.25]
  const ph = [...half, Math.PI, ...half.slice(1).reverse().map((v) => -v)]
  const zs = hi ? [0, 0.05, 0.12, 0.2, 0.28, 0.36, 0.41, 0.46, 0.51, 0.56, 0.61, 0.66, 0.71, 0.76, 0.8, 0.88, 0.95, 1.01, 1.06, 1.11, 1.16, 1.21, 1.26, 1.31, 1.37, 1.47, 1.58, 1.69, 1.78, 1.84, 1.88] : [0, 0.16, 0.42, 0.56, 0.66, 0.79, 1.1, 1.28, 1.46, 1.66, 1.8, 1.88]
  solid(p, zs.map((z) => ph.map((f) => { const r = headRadius(f, z, hi); return [C[0] - r * Math.cos(f), C[1] + r * Math.sin(f), C[2] + z] as V3 })), hi ? 42 : 34)
  // The walrus moustache, thick under the nose and drooping past the mouth's corners.
  for (const s of [-1, 1]) {
    const q = (f: number, z: number, d: number): V3 => { const r = headRadius(f, z, hi) + d; return [C[0] - r * Math.cos(f), C[1] + s * r * Math.sin(f), C[2] + z] }
    beam(p, hi ? [q(-0.03, 0.66, 0.04), q(0.2, 0.64, 0.05), q(0.42, 0.55, 0.03), q(0.56, 0.41, 0)] : [q(-0.05, 0.65, 0.05), q(0.3, 0.61, 0.05), q(0.56, 0.4, 0)], hi ? [[0.11, 0.1], [0.12, 0.12], [0.09, 0.09], [0.03, 0.03]] : [[0.11, 0.1], [0.11, 0.12], [0.03, 0.03]], [0, 0, 1], 0.4, hi ? 60 : 40)
  }
  // ears
  for (const s of [-1, 1]) {
    seLoft(p, hi
      ? [[C[2] + 0.64, 0.05, 0.05, C[0] + 0.02, C[1] + s * 0.62], [C[2] + 0.76, 0.12, 0.1, C[0] + 0.04, C[1] + s * 0.65], [C[2] + 1.0, 0.17, 0.12, C[0] + 0.06, C[1] + s * 0.67], [C[2] + 1.12, 0.12, 0.1, C[0] + 0.07, C[1] + s * 0.66]]
      : [[C[2] + 0.64, 0.08, 0.08, C[0] + 0.04, C[1] + s * 0.63], [C[2] + 1.12, 0.16, 0.11, C[0] + 0.07, C[1] + s * 0.67]], hi ? 10 : 4, 2.4)
  }
}

/**
 * Bismarck, facing -x, feet at z = 0 (on the plinth), crown at 14.5. Heights
 * and depths from the two telephoto profiles, widths from the front views.
 */
function bismarck(p: Part, R: number) {
  const hi = R > 1
  // Legs in plate: greave with its calf, knee piece, cuisse; sabatons.
  for (const s of [-1, 1]) {
    const y = s * 0.98
    seLoft(p, hi
      ? [[0.1, 0.5, 0.46, 0.08, y], [0.9, 0.48, 0.45, 0.1, y], [2.2, 0.68, 0.6, 0.16, y], [3.2, 0.56, 0.54, 0.04, y], [3.21, 0.66, 0.62, 0.0, y], [3.45, 0.68, 0.64, -0.02, y], [3.46, 0.62, 0.6, -0.02, y], [3.85, 0.74, 0.64, -0.08, y], [4.3, 0.66, 0.62, -0.02, y], [4.31, 0.72, 0.67, 0, y], [4.52, 0.72, 0.67, 0, y], [4.53, 0.66, 0.62, 0, y], [6.8, 0.86, 0.8, 0.05, y]]
      : [[0.1, 0.5, 0.46, 0.08, y], [2.2, 0.68, 0.6, 0.16, y], [3.25, 0.54, 0.52, 0.04, y], [3.85, 0.76, 0.66, -0.08, y], [4.45, 0.64, 0.62, 0, y], [6.8, 0.86, 0.8, 0.05, y]], hi ? 16 : 8, 2.8)
    beam(p, [[0.55, y, 0.36], [-0.35, y * 1.02, 0.4], [-1.25, y * 1.08, 0.2]], [[0.42, 0.36], [0.46, 0.4], [0.32, 0.2]])
  }
  // The skirt of plates: flaring, its hem arched between the legs.
  {
    const n = hi ? 32 : 14
    const hem = (z: number, hx: number, hy: number, lift: number, dent: number) => seRing(n, hx, hy, 0.05, 0, z, 2.9).map(([x, y, zz]): V3 => {
      const g = x < 0 ? Math.exp(-((y / 0.55) ** 2)) : 0
      return [x + dent * g, y, zz + lift * g]
    })
    if (hi) solid(p, [hem(5.62, 1.4, 1.86, 0.75, 0.2), hem(6.6, 1.36, 1.8, 0.2, 0.15)], 30) // the under-skirt
    solid(p, [hem(hi ? 5.95 : 5.75, 1.52, 1.98, 0.75, 0.22), hem(7.0, 1.42, 1.88, 0, 0.1), hem(8.25, 1.28, 1.7, 0, 0)], 30)
  }
  // Belt and cuirass.
  seLoft(p, [[8.12, 1.38, 1.8, 0.05, 0], [8.68, 1.34, 1.76, 0.05, 0]], hi ? 28 : 14, 2.9)
  seLoft(p, hi
    ? [[8.6, 1.22, 1.64, 0.08, 0], [9.2, 1.28, 1.72, 0, 0], [10.2, 1.42, 1.9, -0.06, 0], [10.9, 1.46, 2.02, -0.05, 0], [11.5, 1.38, 2.08, 0.02, 0], [12.0, 1.16, 1.96, 0.1, 0], [12.35, 0.9, 1.5, 0.14, 0], [12.62, 0.72, 1.0, 0.08, 0]]
    : [[8.6, 1.22, 1.64, 0.08, 0], [10.6, 1.46, 1.98, -0.06, 0], [11.6, 1.36, 2.08, 0.04, 0], [12.25, 0.98, 1.6, 0.12, 0], [12.62, 0.72, 1.0, 0.08, 0]], hi ? 28 : 12, 2.9)
  seLoft(p, [[12.3, 0.66, 0.66, 0.06, 0], [12.95, 0.6, 0.56, 0.06, 0]], hi ? 16 : 8, 2.3) // neck
  if (hi) seLoft(p, [[12.5, 0.82, 0.86, 0.06, 0], [12.78, 0.74, 0.74, 0.06, 0]], 16, 2.4) // gorget
  head(p, hi, [-0.15, 0, 12.62])
  for (const s of [-1, 1]) {
    // The cloak's collar over the collarbone, its tip falling on the chest.
    beam(p, hi ? [[0.6, s * 0.94, 12.74], [-0.1, s * 1.02, 12.74], [-0.72, s * 1.14, 12.32], [-1.22, s * 1.4, 11.45]] : [[0.5, s * 0.96, 12.72], [-0.35, s * 1.06, 12.64], [-1.22, s * 1.4, 11.45]], hi ? [[0.26, 0.2], [0.3, 0.22], [0.36, 0.13], [0.14, 0.07]] : [[0.28, 0.2], [0.32, 0.18], [0.14, 0.08]], [0, 0, 1], 0.35)
    // Pauldron and upper arm, hanging outside the cuirass over the cloak's edge.
    const arm: V3[] = hi
      ? [[0.12, s * 1.5, 12.12], [0.04, s * 1.7, 11.75], [-0.04, s * 1.92, 11.1], [-0.05, s * 1.92, 11.09], [-0.1, s * 1.95, 10.75], [-0.11, s * 1.95, 10.74], [-0.15, s * 1.99, 10.4], [-0.16, s * 1.99, 10.39], [-0.26, s * 2.1, 9.36]]
      : [[0.12, s * 1.5, 12.12], [0.02, s * 1.72, 11.68], [-0.1, s * 1.94, 10.7], [-0.26, s * 2.1, 9.36]]
    const ah: [number, number][] = hi
      ? [[0.46, 0.22], [0.76, 0.46], [0.84, 0.62], [0.78, 0.57], [0.8, 0.59], [0.74, 0.54], [0.76, 0.56], [0.68, 0.5], [0.62, 0.48]]
      : [[0.46, 0.22], [0.78, 0.48], [0.78, 0.57], [0.62, 0.48]]
    beam(p, arm, ah, [0, 1, 0], 0.3)
    // Forearm, level, from the square elbow to the hilt.
    beam(p, [[0.25, s * 2.22, 9.72], [-0.35, s * 2.08, 9.74], [-1.35, s * 1.0, 9.8], [-1.9, s * 0.42, 9.84]], [[0.34, 0.36], [0.5, 0.45], [0.42, 0.4], [0.34, 0.36]])
    if (hi) beam(p, [[-1.1, s * 1.27, 9.78], [-1.38, s * 0.97, 9.8]], [[0.5, 0.47], [0.48, 0.45]]) // the cuff
  }
  // The hands, one above the other round the grip: ridged fists.
  const X = -2.02
  if (hi) {
    seLoft(p, [[9.34, 0.34, 0.44, X, 0], [9.45, 0.42, 0.54, X, 0], [10.25, 0.4, 0.5, X, 0], [10.38, 0.26, 0.34, X, 0]], 16, 2.5)
    for (let i = 0; i < 7; i++) {
      const z = 9.48 + i * 0.122, s = i < 3 ? -1 : 1 // three fingers of the lower hand, four of the upper
      const a = [-1.25, -0.7, -0.15, 0.4, 0.95].map((t) => t * s)
      limb(p, a.map((t): V3 => [X - 0.4 * Math.cos(t), 0.5 * Math.sin(t) + s * 0.06, z + 0.05 * Math.sin(t * s)]), [0.072, 0.078, 0.078, 0.074, 0.06], 6)
    }
    limb(p, [[X + 0.1, 0.34, 10.38], [X - 0.22, 0.12, 10.42]], [0.11, 0.09], 7) // thumb
  } else {
    seLoft(p, [[9.34, 0.36, 0.48, X, 0], [9.5, 0.48, 0.6, X, 0], [9.78, 0.48, 0.6, X, 0], [9.86, 0.4, 0.52, X, 0], [9.94, 0.48, 0.6, X, 0], [10.22, 0.46, 0.56, X, 0], [10.38, 0.28, 0.36, X, 0]], 8, 2.6)
  }
}

/** The sword before him: scabbarded blade on the plinth, drooping cross-guard, grip and knob. */
function sword(p: Part, R: number) {
  const hi = R > 1, X = -2.02
  // Blade, a flat hexagon with a broad middle plane, hardly tapering.
  const hex = (z: number, w: number, t: number): V3[] => [[X, -w, z], [X - t, -w * 0.42, z], [X - t, w * 0.42, z], [X, w, z], [X + t, w * 0.42, z], [X + t, -w * 0.42, z]]
  solid(p, [hex(0, 0.37, 0.22), hex(8.3, 0.46, 0.27), hex(9.02, 0.46, 0.27)], 20)
  // The scabbard's mouth .
  seLoft(p, [[8.15, 0.34, 0.53, X, 0], [9.05, 0.36, 0.55, X, 0]], 8, 5)
  // Cross-guard, its arms drooping to rolled ends.
  beam(p, hi
    ? [[X, -1.16, 8.86], [X, -0.98, 8.94], [X, -0.62, 9.12], [X, 0, 9.2], [X, 0.62, 9.12], [X, 0.98, 8.94], [X, 1.16, 8.86]]
    : [[X, -1.14, 8.88], [X, -0.6, 9.12], [X, 0.6, 9.12], [X, 1.14, 8.88]],
  hi ? [[0.2, 0.15], [0.23, 0.18], [0.2, 0.13], [0.36, 0.18], [0.2, 0.13], [0.23, 0.18], [0.2, 0.15]] : [[0.22, 0.17], [0.28, 0.16], [0.28, 0.16], [0.22, 0.17]])
  // Grip above the hands and the pommel knob.
  seLoft(p, hi
    ? [[9.3, 0.17, 0.17, X, 0], [10.5, 0.16, 0.16, X, 0], [10.56, 0.21, 0.21, X, 0], [10.72, 0.27, 0.27, X, 0], [10.92, 0.23, 0.23, X, 0], [11.02, 0.1, 0.1, X, 0]]
    : [[10.2, 0.18, 0.18, X, 0], [10.5, 0.17, 0.17, X, 0], [10.74, 0.28, 0.28, X, 0], [11.02, 0.14, 0.14, X, 0]], hi ? 12 : 6, 2.2, hi ? 45 : 30)
}

/** An eagle at his feet, s = +1 north, -1 south: broad chest, the outer wing a tall shield, head turned outward. */
function eagle(p: Part, R: number, s: number) {
  const hi = R > 1, q = new Part()
  // Local frame: -x forward, y outward, z up.
  // Body: the chest tapering down to the feathered legs.
  seLoft(q, hi
    ? [[0, 0.5, 0.42, 0.05, -0.1], [0.75, 0.4, 0.38, 0.1, -0.1], [1.5, 0.55, 0.48, 0.05, -0.05], [2.6, 0.78, 0.66, -0.08, 0], [3.6, 0.98, 0.78, -0.2, 0], [4.2, 0.92, 0.74, -0.2, 0], [4.55, 0.66, 0.56, -0.2, 0], [4.8, 0.46, 0.42, -0.22, 0.02]]
    : [[0, 0.46, 0.42, 0.05, -0.1], [0.9, 0.42, 0.38, 0.1, -0.1], [3.5, 0.98, 0.78, -0.2, 0], [4.3, 0.9, 0.72, -0.2, 0], [4.8, 0.46, 0.42, -0.22, 0.02]], hi ? 18 : 8, 2.7)
  for (const v of hi ? [-0.32, -0.1, 0.12] : [-0.1]) beam(q, [[-0.2, v, 0.16], [-0.85, v * 1.3, 0.1]], hi ? [[0.11, 0.17], [0.07, 0.1]] : [[0.36, 0.2], [0.26, 0.1]]) // talons
  // Head: flat-browed skull and hooked beak, looking outward.
  seLoft(q, hi
    ? [[4.6, 0.52, 0.5, -0.26, 0.02], [4.95, 0.5, 0.58, -0.3, 0.1], [5.25, 0.44, 0.55, -0.32, 0.12], [5.42, 0.28, 0.38, -0.3, 0.06]]
    : [[4.6, 0.52, 0.5, -0.26, 0.02], [5.0, 0.5, 0.58, -0.3, 0.1], [5.42, 0.32, 0.42, -0.3, 0.06]], hi ? 14 : 8, 2.6)
  beam(q, [[-0.32, 0.5, 5.08], [-0.34, 0.95, 5.02], [-0.35, 1.14, 4.7]], [[0.24, 0.2], [0.16, 0.17], [0.05, 0.06]])
  if (hi) for (const t of [-1, 1]) beam(q, [[-0.31 + t * 0.36, 0.1, 5.26], [-0.33 + t * 0.24, 0.72, 5.2]], [[0.12, 0.06], [0.06, 0.04]]) // brows
  // The folded outer wing, a bulging shield from the shoulder to below the plinth's edge.
  const O: [number, number][] = [[-1.22, 3.0], [-1.18, 3.95], [-0.95, 4.5], [-0.45, 4.78], [0.2, 4.6], [0.85, 3.85], [1.25, 2.6], [1.2, 1.2], [0.85, -0.3], [-0.1, -0.3], [-0.72, 0.2], [-1.02, 1.5]]
  const cx = 0, cz = 2.3
  const row = (k: number, v: number, f = 0) => O.map(([x, z]): V3 => [cx + (x - cx) * k, v + f * (1 - Math.abs(z - cz) / 2.6), cz + (z - cz) * k])
  solid(q, hi ? [row(0.96, 0.3), row(1, 0.5), row(1, 0.62), row(0.9, 0.8, 0.12), row(0.55, 0.95, 0.15)] : [row(0.98, 0.35), row(1, 0.62), row(0.72, 0.9, 0.14)], 32)
  // Turned 14 degrees outward at its place beside his leg.
  const a = 0.24, c = Math.cos(a), sn = Math.sin(a)
  const rot = ([x, y, z]: V3): V3 => [x * c + y * sn * -1, s * (y * c - x * sn), z]
  place(p, q, (v) => add(rot(v), [-0.55, s * 2.32, 0]), rot)
}

// ===== The tribe figures =====================================================
/** A nude tribe figure in high relief, local frame: x along the face, y out of it, z up; standing on z = 0, 5 tall. */
function tribeFigure(p: Part, R: number, pose: number) {
  const hi = R > 1, n = hi ? 14 : 6, y = 0.14
  // Standing on one leg: hips swung to one side, shoulders to the other.
  const w = pose === 1 ? -1 : 1, hx = 0.1 * w
  seLoft(p, (hi
    ? [[2.25, 0.4, 0.36, hx], [2.6, 0.58, 0.44, hx], [3.0, 0.5, 0.36, hx * 0.5], [3.2, 0.48, 0.34, 0], [3.7, 0.66, 0.42, -hx * 0.4], [4.05, 0.76, 0.42, -hx * 0.6], [4.28, 0.6, 0.34, -hx * 0.6], [4.42, 0.24, 0.24, -hx * 0.5]]
    : [[2.3, 0.5, 0.4, hx], [3.15, 0.48, 0.34, 0], [4.05, 0.76, 0.42, -hx * 0.6], [4.42, 0.28, 0.24, -hx * 0.5]]).map(([z, a, b, cx]) => [z, a, b, cx, y]), n, 2.5, 40)
  // Weight-bearing leg straight, the other bent.
  for (const s of [-1, 1]) {
    const free = s === w
    const k: V3 = free ? [s * 0.42, y + 0.22, 1.35] : [s * 0.26 + hx, y + 0.06, 1.3], f: V3 = free ? [s * 0.5, y, 0.14] : [s * 0.2 + hx, y, 0.14]
    if (hi) limb(p, [[s * 0.28 + hx, y, 2.5], [(s * 0.28 + hx + k[0]) / 2, y + 0.1, 1.95], k, [(k[0] + f[0]) / 2, (k[1] + f[1]) / 2 - 0.02, 0.95], f], [0.33, 0.3, 0.2, 0.22, 0.13], 10)
    else beam(p, [[s * 0.28 + hx, y, 2.5], k, f], [[0.28, 0.26], [0.19, 0.18], [0.13, 0.14]], [0, 1, 0], 0, 50)
    if (hi) beam(p, [[f[0], y - 0.05, 0.12], [f[0] + s * 0.1, y + 0.38, 0.08]], [[0.15, 0.12], [0.17, 0.07]])
  }
  // Head, bowed to one side.
  const H: V3 = pose === 0 ? [-0.36, y + 0.1, 4.62] : pose === 1 ? [0.06, y + 0.16, 4.68] : [0.24, y + 0.12, 4.68]
  ellipsoid(p, H, [0.29, 0.31, 0.36], hi ? 12 : 6, hi ? 8 : 4)
  if (hi) { ellipsoid(p, [H[0] + 0.02, H[1] - 0.05, H[2] + 0.12], [0.35, 0.34, 0.28], 10, 5); limb(p, [[0, y, 4.3], [H[0], H[1], H[2] - 0.1]], [0.2, 0.17], 8) }
  const A = (pts: V3[], r: number[]) => {
    // upper arm and forearm, each its own piece, so a folded arm keeps its elbow
    for (let i = 0; i < 2; i++) {
      const q = [pts[i], pts[i + 1]], w = [r[i], r[i + 1]]
      if (hi) limb(p, q, w, 8)
      else beam(p, q, w.map((v): [number, number] => [v * 0.9, v * 0.9]), [0, 1, 0], 0, 50)
    }
  }
  if (pose === 0) {
    // From behind, leaning on the stone, both arms folded up beside the head.
    A([[-0.68, y, 4.05], [-0.95, y + 0.1, 3.4], [-0.72, y + 0.2, 3.95]], [0.22, 0.18, 0.15])
    A([[0.68, y, 4.05], [0.98, y + 0.1, 3.4], [0.82, y + 0.02, 4.45]], [0.22, 0.18, 0.14])
  } else if (pose === 1) {
    // Arms crossed, chin in the hand, over a tall shield or cloth.
    A([[-0.66, y, 4.05], [-0.74, y + 0.26, 3.3], [0.2, y + 0.46, 3.42]], [0.21, 0.18, 0.15])
    A([[0.66, y, 4.05], [0.66, y + 0.34, 3.4], [0.12, y + 0.44, 4.28]], [0.21, 0.18, 0.13])
  } else {
    // One arm up on a sword standing beside him, the other hand at the belt.
    A([[-0.66, y, 4.05], [-0.98, y + 0.12, 3.55], [-0.9, y + 0.16, 4.35]], [0.21, 0.18, 0.15])
    A([[0.66, y, 4.05], [0.9, y + 0.12, 3.15], [0.2, y + 0.4, 2.95]], [0.21, 0.18, 0.14])
  }
  // The prop: the rock or the drapery he leans on, and the sword.
  if (pose === 2) beam(p, [[-0.92, y, 0], [-0.9, y + 0.04, 2.6], [-0.9, y + 0.1, 4.55]], [[0.2, 0.3], [0.18, 0.26], [0.1, 0.12]], [0, 1, 0], hi ? 0.35 : 0)
  else beam(p, pose === 0 ? [[-0.82, y - 0.1, 0], [-0.84, y - 0.1, 3.3]] : [[0.02, y + 0.12, 0], [0.04, y + 0.2, 3.2]], pose === 0 ? [[0.34, 0.3], [0.28, 0.28]] : [[0.2, 0.22], [0.16, 0.2]], [0, 1, 0], hi ? 0.35 : 0)
}

// ===== The podium ============================================================
/** Triangle facing up, whichever way it is given. */
const upTri = (p: Part, a: V3, b: V3, c: V3) => {
  const n = cross(sub(b, a), sub(c, a))
  triN(p, a, b, c, n[2] < 0 ? mul(n, -1) : n)
}

/** The terrace, its three walls with the stone benches, and the two stairs. */
function podium(granite: Part, dark: Part, path: Part, rail: Part, hi: boolean) {
  // --- The wall, one U-shaped ring, open to the west ----------------------
  const NX: [number, number] = [7.0, 13.6] // benches on the north and south walls
  const EY: [number, number][] = [[-18.4, -11.9], [12.9, 19.4]] // and the two on the east wall
  const D = 0.9 // how deep a bench is let into the wall
  const notchE = (a: number, b: number): XY[] => [[W.x1, b], [W.x1 + D, b], [W.x1 + D, a], [W.x1, a]]
  // Counter-clockwise: the outer faces, then back along the inner ones.
  const ring: XY[] = [
    [W.x0, W.s2], [W.x2, W.s2], [W.x2, W.n2], [W.x0, W.n2], [W.x0, W.n1],
    ...(hi ? [[NX[0], W.n1], [NX[0], W.n1 + D], [NX[1], W.n1 + D], [NX[1], W.n1]] as XY[] : []),
    [W.x1, W.n1],
    ...(hi ? [...notchE(...EY[1]), ...notchE(...EY[0])] : []),
    [W.x1, W.s1],
    ...(hi ? [[NX[1], W.s1], [NX[1], W.s1 - D], [NX[0], W.s1 - D], [NX[0], W.s1]] as XY[] : []),
    [W.x0, W.s1],
  ]
  if (hi) {
    // A plain foot course, four rough courses between chamfered joints, and the dressed coping with its rounded edge.
    const B = (z0: number, d0: number, z1: number, d1: number, p = dark) => walls(p, offset(ring, d0), z0, z1, offset(ring, d1))
    B(0, 0.1, W.foot - 0.08, 0.1); B(W.foot - 0.08, 0.1, W.foot, 0)
    const h = (TERRACE - W.foot) / 4
    for (let i = 0; i < 4; i++) {
      const z = W.foot + i * h
      B(z, 0, z + h - 0.12, 0); B(z + h - 0.12, 0, z + h - 0.06, -0.08); B(z + h - 0.06, -0.08, z + h, 0)
    }
    B(TERRACE, 0, W.top - 0.2, 0, granite); B(W.top - 0.2, 0, W.top - 0.06, -0.06, granite); B(W.top - 0.06, -0.06, W.top, -0.2, granite)
    cap(granite, offset(ring, -0.2), W.top)
  } else {
    walls(dark, ring, 0, TERRACE); walls(granite, ring, TERRACE, W.top); cap(granite, ring, W.top)
  }
  // --- The four stone benches, their arms and backs a little over the parapet
  const bench = (o: XY, u: XY, n: XY, L: number) => {
    // o the middle of the bench on the wall's face, u along it, n into the terrace
    const at = (a: number, b: number): XY => [o[0] + u[0] * a + n[0] * b, o[1] + u[1] * a + n[1] * b]
    const box = (a0: number, a1: number, b0: number, b1: number, z0: number, z1: number, e = 0) => {
      const q = ccw([at(a0, b0), at(a1, b0), at(a1, b1), at(a0, b1)])
      if (e > 0) { walls(granite, q, z0, z1 - e); walls(granite, q, z1 - e, z1, offset(q, -e)); cap(granite, offset(q, -e), z1) } else prism(granite, q, z0, z1)
    }
    const H = L / 2, T = TERRACE
    if (!hi) { box(-H, H, -1.3, 0.3, T, T + 1.0); return }
    for (const s of [-1, 1]) box(Math.min(s * H, s * (H - 0.9)), Math.max(s * H, s * (H - 0.9)), -1.1, 0.32, T, T + 1.0, 0.12) // arms
    box(-H + 0.85, H - 0.85, -1.4, -0.62, T, T + 0.97, 0.1) // back
    box(-H + 0.85, H - 0.85, -0.7, 0.12, T, T + 0.46, 0.06) // seat
  }
  const nm = (NX[0] + NX[1]) / 2, nl = NX[1] - NX[0]
  bench([nm, W.n1], [1, 0], [0, -1], nl); bench([nm, W.s1], [1, 0], [0, 1], nl)
  for (const [a, b] of EY) bench([W.x1, (a + b) / 2], [0, 1], [-1, 0], b - a)

  // --- The stairs: three flights of 9, 8 and 8 risers, two landings --------
  const flights: [number, number, number][] = hi ? [[-13.0, -10.1, 9], [-7.55, -5.0, 8], [-2.6, -0.1, 8]] : [[-13.0, -10.1, 4], [-7.55, -5.0, 4], [-2.6, -0.1, 4]]
  const xs: number[] = []
  for (const [a, b, n] of flights) for (let i = 0; i < n; i++) xs.push(a + ((b - a) * i) / (n - 1))
  const zs: number[] = []
  { let c = 0; for (const [, , n] of flights) { const k = n === 4 ? (zs.length === 0 ? 9 : 8) / 4 : 1; for (let i = 0; i < n; i++) zs.push((c += k * 0.16)) } }
  const inner = (x: number) => Math.max(7.0, Math.sqrt(Math.max(0, 13.4 ** 2 - x * x))) - 0.1 // run into the drum, or the abutment beside the front block
  for (const s of [-1, 1]) {
    const yw = s > 0 ? W.n1 : W.s1
    xs.forEach((x, i) => {
      const z0 = i ? zs[i - 1] : 0, z1 = zs[i], x1 = i + 1 < xs.length ? xs[i + 1] : x
      const ya = s * inner(x)
      const R = (xx: number, za: number, zb: number, p = dark) => quadN(p, [xx, ya, za], [xx, yw, za], [xx, yw, zb], [xx, ya, zb], [-1, 0, 0])
      if (hi) {
        // The pale worn nosing over the rough, darker riser.
        R(x + 0.03, z0, z1 - 0.05); R(x, z1 - 0.05, z1, granite)
        quadN(granite, [x, ya, z1 - 0.05], [x, yw, z1 - 0.05], [x + 0.03, yw, z1 - 0.05], [x + 0.03, ya, z1 - 0.05], [0, 0, -1])
      } else R(x, z0, z1)
      if (x1 > x) quadN(granite, [x, ya, z1], [x1 + (hi ? 0.03 : 0), ya, z1], [x1 + (hi ? 0.03 : 0), yw, z1], [x, yw, z1], [0, 0, 1])
    })
    if (hi) {
      // The handrail on the wall, following flights and landings.
      const y = yw - s * 0.16, g = (x: number, z: number): V3 => [x, y, z + 0.9]
      const pts = [g(-13.3, 0.1), g(-10.1, 1.44), g(-7.75, 1.44), g(-5.0, 2.72), g(-2.8, 2.72), g(-0.1, 4.0), g(0.4, 4.0)]
      limb(rail, pts, pts.map(() => 0.045), 6)
      for (const q of [pts[0], pts[1], pts[2], pts[3], pts[4], pts[5]]) limb(rail, [q, [q[0], yw + s * 0.05, q[2] - 0.08]], [0.03, 0.03], 4, [0, 0, 1], false)
    }
  }
  // --- The terrace floor, running on under the drum's rim ------------------
  cap(path, rect(-0.1, W.s1, W.x1, W.n1), TERRACE)
  // --- The drum's straight abutments either side of the west front block ---
  for (const s of [-1, 1]) {
    const y0 = s > 0 ? 5.2 : -7.4, y1 = s > 0 ? 7.4 : -5.2
    if (hi) {
      const q = rect(-14.75, y0, -11, y1), h = (TERRACE - W.foot) / 4
      const B = (z0: number, d0: number, z1: number, d1: number) => walls(dark, offset(q, d0), z0, z1, offset(q, d1))
      B(0, 0.15, W.foot - 0.07, 0.15); B(W.foot - 0.07, 0.15, W.foot, 0)
      for (let i = 0; i < 4; i++) { const z = W.foot + i * h; B(z, 0, z + h - 0.1, 0); B(z + h - 0.1, 0, z + h - 0.05, -0.08); B(z + h - 0.05, -0.08, z + h, 0) }
      B(TERRACE, 0, 4.62, 0); B(4.62, 0, 4.72, -0.1); cap(dark, offset(q, -0.1), 4.72)
    } else prism(dark, rect(-14.75, y0, -11, y1), 0, 4.72)
  }
}

/**
 * The flat forecourt before the west front, and the bank that carries it over
 * the sloping ground the map draws here (see Ground). Heights over the
 * forecourt; the bank's foot points lie on Mapterhorn's ground, read every
 * 14 m, at a fall of 1 in 1.6.
 */
function forecourt(path: Part, grass: Part) {
  const X = -19, N = W.n2, S = W.s2
  cap(path, [[X, S], [W.x0, S], [W.x0, W.s1], [-12.9, W.s1], [-12.9, W.n1], [W.x0, W.n1], [W.x0, N], [X, N]], 0)
  const E: V3[] = // one edge point per foot point
    [[W.x0, N, 0], [X, N, 0], [X, N, 0], [X, N, 0], [X, 14, 0], [X, 0, 0], [X, -14, 0], [X, S, 0], [X, S, 0], [X, S, 0], [W.x0, S, 0], [-4.5, S, -1.5]]
  const foot: V3[] = [[W.x0, N, -0.25], [X, 29.35, -0.69], [-19.85, 29.1, -0.75], [-20.3, N, -0.81], [-20.5, 14, -0.94], [-21, 0, -1.25], [-22.4, -14, -2.13], [-24.8, S, -3.62], [-23.31, -33.06, -3.81], [X, -34.15, -3.37], [W.x0, -33.15, -2.75], [-4.5, S, -1.5]]
  // The bank runs on 0.35 m into the ground at its own fall, so its foot never shows an edge.
  for (let i = 0; i + 1 < foot.length; i++) {
    const q = foot[i], fall = E[i][2] - q[2], drop = Math.min(0.35, q[2] + LIFT - 0.02), k = fall > 0.5 ? drop / fall : 0
    foot[i] = [q[0] + (q[0] - E[i][0]) * k, q[1] + (q[1] - E[i][1]) * k, q[2] - drop]
  }
  for (let i = 0; i + 1 < foot.length; i++) {
    if (len(sub(E[i], E[i + 1])) > 1e-6) i ? upTri(grass, E[i], E[i + 1], foot[i]) : triN(grass, E[0], E[1], foot[0], [0, 1, 0])
    if (len(sub(E[i + 1], foot[i + 1])) > 1e-6) upTri(grass, E[i + 1], foot[i + 1], foot[i])
  }
  // A skirt from the bank's foot down to y = 0, under the ground, so nothing looks in below it.
  const line = foot
  const out = (a: V3, b: V3): V3 => [b[1] - a[1], a[0] - b[0], 0]
  for (let i = 0; i + 1 < line.length; i++) {
    const a = line[i], b = line[i + 1]
    if (a[2] + LIFT < 0.7 && b[2] + LIFT < 0.7) continue
    const a0: V3 = [a[0], a[1], -LIFT], b0: V3 = [b[0], b[1], -LIFT]
    quadN(grass, a, a0, b0, b, out(a, b))
  }
}

function build(R: number): Layer[] {
  const hi = R > 1
  const fig = new Part(), granite = new Part(), dark = new Part(), path = new Part(), grass = new Part(), rail = new Part()
  const S = hi ? 64 : 30 // segments round the big drums
  const SM = hi ? 40 : 20 // round the column drum and cap

  // --- 1. The rusticated lower drum, 0-4.7, r 14.0 -----------------------
  if (hi) {
    // A projecting foot course, four rusticated courses, each with a chamfered top joint, and the dressed rim over the terrace.
    const prof: [number, number][] = [[14.2, 0], [14.2, W.foot - 0.07], [14.0, W.foot]]
    const zs = [W.foot, 1.975, 2.65, 3.325, TERRACE, 4.7]
    for (let i = 0; i < zs.length - 1; i++) {
      prof.push([14.0, zs[i + 1] - 0.1], [13.9, zs[i + 1]])
      if (i < zs.length - 2) prof.push([14.0, zs[i + 1] + 0.0001])
    }
    prof.push([13.0, 4.7])
    latheHard(dark, 0, 0, prof, S)
  } else {
    latheHard(dark, 0, 0, [[14.0, 0], [14.0, 4.7], [13.0, 4.7]], S)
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
  lathe(granite, 0, 0, hi ? [[10.0, 11.0], [10.08, 11.45], [10.28, 11.85], [10.6, 12.2], [10.98, 12.4]] : [[10.0, 11.0], [10.2, 11.75], [10.98, 12.4]], S)
  // The fascia, and the coping laid back on it like a roll.
  latheHard(granite, 0, 0, [[10.98, 12.4], [11.05, 12.4], [11.05, 12.7], [10.85, 12.7]], S)
  lathe(granite, 0, 0, hi ? [[10.85, 12.7], [10.9, 12.8], [10.85, 12.92], [10.7, 13.0]] : [[10.85, 12.7], [10.7, 13.0]], S)
  latheHard(granite, 0, 0, [[10.7, 13.0], [6.0, 13.0]], S) // laps under the steps, which have fewer facets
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
      // only the five sides that stand clear of the drum behind
      for (let k = -3; k < 3; k++) {
        const e = (j: number, z: number): V3 => [c[0] + 0.56 * Math.cos(a + (j * TAU) / cs), c[1] + 0.56 * Math.sin(a + (j * TAU) / cs), z]
        const nr = (j: number): V3 => [Math.cos(a + (j * TAU) / cs), Math.sin(a + (j * TAU) / cs), 0]
        granite.tri(e(k, 14.2), e(k + 1, 14.2), e(k + 1, 17.75), undefined, undefined, undefined, [nr(k), nr(k + 1), nr(k + 1)])
        granite.tri(e(k, 14.2), e(k + 1, 17.75), e(k, 17.75), undefined, undefined, undefined, [nr(k), nr(k + 1), nr(k)])
      }
    }
    if (hi) {
      // The square keystones between the column heads.
      const b = (i / NC) * TAU, kc = P(3.74, b, 0)
      boxAt(granite, kc[0], kc[1], 0.3, 0.2, 16.95, 17.75, b, 0, 0)
      boxAt(granite, kc[0], kc[1], 0.14, 0.2, 16.6, 16.95, b, 0, 0)
      for (const [h, z] of [[0.3, 16.95], [0.14, 16.6]]) {
        const [q0, q1, q2, q3] = ([[-h, -0.2], [h, -0.2], [h, 0.2], [-h, 0.2]] as const).map(([u, v]): V3 => [kc[0] + u * Math.cos(b) - v * Math.sin(b), kc[1] + u * Math.sin(b) + v * Math.cos(b), z])
        quadN(granite, q0, q1, q2, q3, [0, 0, -1])
      }
    }
  }
  // The rounded cap, its underside over the columns.
  latheHard(granite, 0, 0, [[3.0, 17.75], [3.98, 17.75]], SM)
  lathe(granite, 0, 0, hi ? [[3.98, 17.75], [4.05, 18.05], [4.05, 18.45], [3.95, 18.85], [3.8, 19.2], [3.6, 19.45]] : [[3.98, 17.75], [4.05, 18.45], [3.9, 19.0], [3.6, 19.45]], SM)
  latheHard(granite, 0, 0, hi ? [[3.6, 19.45], [3.45, 19.5], [3.45, 19.8], [0, 19.8]] : [[3.6, 19.45], [3.45, 19.8], [0, 19.8]], SM)

  // --- 4. The eight pylons with the tribe figures ------------------------
  for (const axis of [0, 0.5, 1, 1.5]) for (const s of [-1, 1]) {
    const a = axis * Math.PI + s * (24 * Math.PI) / 180
    const er: [number, number] = [Math.cos(a), Math.sin(a)]
    const at = (r: number): [number, number] => [r * er[0], r * er[1]]
    // Base block through the setback tiers, and the plain pylon.
    const [bx, by] = at(11.0)
    boxAt(granite, bx, by, 1.75, 1.55, 6.0, 7.6, a, hi ? 0.1 : 0, hi ? 0.12 : 0)
    const [px, py] = at(10.45)
    boxAt(granite, px, py, 1.28, 1.28, 7.6, 13.9, a, hi ? 0.08 : 0, hi ? 0.1 : 0)
    // The relief on the outer face (at r 11.7), sunk into it to its own depth.
    const f = new Part()
    tribeFigure(f, R, axis === 1 ? (s > 0 ? 0 : 2) : (axis * 2 + (s > 0 ? 1 : 0)) % 3)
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
      quadN(dark, [-15.96, y - 0.22, z - 0.25], [-15.44, y - 0.22, z - 0.25], [-15.44, y + 0.22, z - 0.25], [-15.96, y + 0.22, z - 0.25], [0, 0, -1])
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
  cloak(F, hi)
  const FZ = 19.8
  place(fig, F, (q) => [q[0], q[1], q[2] + FZ], (n) => n)

  // --- 6. The podium and its stairs, the forecourt and its bank ----------
  podium(granite, dark, path, rail, hi)
  // Raise all of it by LIFT, what stands on the forecourt running on down to y = 0.
  for (const p of [fig, granite, dark, path, rail]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.abs(p.pos[i]) < 1e-6 ? 0 : p.pos[i] + LIFT
  const court = new Part()
  forecourt(court, grass)
  for (const p of [court, grass]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  place(path, court, (q) => q, (n) => n)

  // Floodlight none: no licensed night photo.
  return [
    { part: fig, material: finish('bismarck-figure-granite', 0xcbc4b9) },
    { part: granite, material: finish('bismarck-granite', 0xbfb5a8) },
    { part: dark, material: finish('bismarck-granite-rough', 0xb1a699) },
    { part: path, material: finish('path-forecourt', 0xd3c6b1) },
    { part: grass, material: finish('grass-bank', 0x9fae83) },
    ...(hi ? [{ part: rail, material: finish('bismarck-handrail', 0x5f6468) }] : []),
  ]
}

if (import.meta.main) {
  const extras = { bearing: BEARING, elevation: 0, height: 34.3 + LIFT, osm: 'way/45017024' }
  await save(`${ID}.glb`, 'Bismarck-Denkmal', build(1), extras, 6500)
  await save(`${ID}.detail.glb`, 'Bismarck-Denkmal', build(2), extras, 40_000, 1_536_000)
}
