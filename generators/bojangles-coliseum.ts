/**
 * Bojangles Coliseum, Charlotte (1955, A. G. Odell Jr.) — procedural, CC0-1.0.
 * bun generators/bojangles-coliseum.ts
 *
 * Map frame: x east, y north, z up, metres; placed at bearing 0. The origin is
 * the centre of the circle fitted to the round part of the OSM outline
 * (way/323383462, r = 51.0 m), so the drum is centred on it.
 *
 * The building is its dome: a shallow aluminium-clad steel cap, 332 ft (101 m)
 * across, once the largest free-span dome in the world. It stands on 48
 * concrete columns that lean outward, with a wall of glass between them whose
 * head rises and falls in waves under precast panels, over a lower storey of
 * blue glazed tile. A low entrance block stands on the south-west.
 *
 * Two levels: the low model, and a detail model with the glazing bars, the
 * columns' chamfers and the Bojangles' ovals.
 *
 * Heights are lidar (USGS 3DEP NC Phase 4 Mecklenburg 2016, 1 m DSM, radial
 * medians about the OSM centre). y = 0 is the lowest ground round the drum
 * (north-west side), about 0.6 m under the average. The cap's edge is 17.3 m
 * at r 52, 24.6 m at r 40, 29.6 m at r 30, 33.1 m at r 20, the crown 35.6 m
 * (the published 34.1 m is from the plaza). A spherical cap through
 * (52.2, 17.3) and (0, 35.6) fits every ring within 0.6 m: unchanged.
 *
 * Rework of 2026-12-26 (sign and facade). The dome is as it was; the drum
 * under it was wrong. Old and new:
 * - 40 upright piers are now 48 columns leaning out 7 ft (2.13 m) from foot to
 *   ring. Published in the landmark report below; the state orthophotos of
 *   2010, 2016-19 and 2020-23 show 48 at the rim, one at bearing 2.0.
 * - The window heads were one slant repeated in every bay (11 m down to 8 m).
 *   Two fitted street photos (below; columns and sills within 4 px) read 9.9 m
 *   at bearing 9, 8.8 at 2, 7.9 at 355, 7.8 at 347 and 7.9 at 343: one long
 *   wave, not a sawtooth. The report calls the panels "undulating", the glass
 *   "below the line of seating", the seating "straight ... on the four sides",
 *   and the glass 35 ft (10.7 m) high on each side. So: four waves, 7.85 m at
 *   the arena's corners and 14.1 m in the middle of its sides. The north
 *   trough is measured; the rest follows from symmetry.
 * - The tiled lower storey is set back under an overhanging slab at the
 *   sills (3.05-3.45 m, fitted; the set-back is an estimate).
 * - The entrance block ends at bearing 243.3 (was 239), by lidar and
 *   orthophoto; the glass shows above its roof.
 * - The dome is bare metal. Its cladding is aluminium sheet (3,650 sheets, SAH
 *   Archipedia; "shining aluminum panels", landmark report), and in five years
 *   of state orthophotos it reflects like metal: burnt-out white toward the
 *   sun, blue-grey sky away from it, the bright side moving with the sun.
 *   Satin rather than polished, so its roughness is high (0.5).
 *
 * Signs. STYLE.md letters only famous signs; the user asked for these
 * buildings' own name signs, so they are the exception. Both street photos
 * show the red Bojangles' script on a yellow oval, hung on the glass at
 * bearing 314.3 (2.5 x 1.8 m, middle at 5.5 m) and a small one at 329 (1 m).
 * The script is traced from the same mark on the Tifton restaurant. At that
 * size it is in the detail model only. Whether it is lit is not shown by any
 * open photo, so it stays dark at night. Left out, because only the venue's
 * own photos show them: the word COLISEUM under the script, the yellow band
 * with two name signs over the south-west doors, and the three ovals above.
 *
 * Evidence:
 * - Lidar as above. NC OneMap state orthoimagery, 2010 to latest (NC OneMap
 *   terms: free and unrestricted use).
 * - "Survey and Research Report on the Charlotte Coliseum", Charlotte-
 *   Mecklenburg Historic Landmarks Commission, facts only:
 *   landmarkscommission.org/wp-content/uploads/2018/05/Charlotte-Coliseum-SR.pdf
 *   SAH Archipedia NC-01-119-0094, facts only.
 * - Mapillary 141268124780537 and 535495337492794 (2021, CC BY-SA 4.0), the
 *   north side.
 * - Commons "Bojangles Coliseum and The Park, Charlotte, NC - panoramio"
 *   (James Willamor, CC BY-SA 3.0), from the north, 2007.
 * - Commons "Bojangle's closeup, Tifton" (Michael Rivera, CC BY-SA 4.0), the
 *   script's letterforms.
 * - Look only, not drawn from: the venue's photos on boplex.com.
 * Estimated: the column's width and depth, the rails above 8 m.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { strokes, Pen, type Pt } from './lettering'
import { oval, shape, type Face } from './venue-kit'

let dome = new Part(), concrete = new Part(), tile = new Part(), win = new Part()
let yellow = new Part(), red = new Part()

const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
/** A quad with per-corner normals (flat if omitted), counter-clockwise from its front. */
function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, n?: V3[]) {
  p.tri(a, b, c, undefined, undefined, undefined, n && [n[0], n[1], n[2]])
  p.tri(a, c, d, undefined, undefined, undefined, n && [n[0], n[2], n[3]])
}
const rad = (deg: number) => (deg * Math.PI) / 180
/** A point at bearing `b` (degrees clockwise from north), radius `r`, height `z`. */
const P = (b: number, r: number, z: number): V3 => [r * Math.sin(rad(b)), r * Math.cos(rad(b)), z]
/** The outward horizontal normal at bearing `b`, optionally tilted up by `up`. */
const N = (b: number, up = 0): V3 => unit([Math.sin(rad(b)), Math.cos(rad(b)), up])

/**
 * A surface of revolution between bearings b0 and b1 (clockwise), through
 * profile points (r, z) with (out, up) normals, smooth around.
 */
function revolve(p: Part, b0: number, b1: number, seg: number, prof: [number, number][], nrm: [number, number][]) {
  for (let k = 0; k < seg; k++) {
    const a = b0 + ((b1 - b0) * k) / seg, b = b0 + ((b1 - b0) * (k + 1)) / seg
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
      const n0 = nrm[i], n1 = nrm[i + 1]
      const nn = (bb: number, n: [number, number]): V3 => unit([Math.sin(rad(bb)) * n[0], Math.cos(rad(bb)) * n[0], n[1]])
      // Bearings run clockwise from above, so b → a is counter-clockwise.
      const q: V3[] = [P(b, r0, z0), P(a, r0, z0), P(a, r1, z1), P(b, r1, z1)], m = [nn(b, n0), nn(a, n0), nn(a, n1), nn(b, n1)]
      if (r1 > 0) quadN(p, q[0], q[1], q[2], q[3], m)
      else p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [m[0], m[1], m[2]])
    }
  }
}

// ---------------------------------------------------------------------------
// Dimensions.

const COLUMNS = 48, BAY = 360 / COLUMNS
const COL0 = 2               // bearing of a column (state orthophotos)
const LEAN = 2.13 / 16.3     // 7 ft outward from foot to ring
const COL_W = 0.75, COL_D = 0.8
/** The columns' outer face, and the wall between them, both leaning out. */
const colR = (z: number) => 49.4 + LEAN * z
const wallR = (z: number) => colR(z) - COL_D
const R_TILE = 47.4          // the tiled lower storey, back under the overhang
const Z_SLAB = 3.05, Z_SILL = 3.45
const Z_WALL = 16.3          // underside of the ring
const Z_SPRING = 17.3        // where the cap springs from the ring (lidar)
const R_RIM = 52.2           // tension ring: the lidar edge
const APEX = 35.6            // lidar crown above y = 0
const RISE = APEX - Z_SPRING
const R_SPHERE = (R_RIM ** 2 + RISE ** 2) / (2 * RISE)
const VENT = 2.4             // radius of the vent ring at the crown
/**
 * The window heads rise and fall in four waves round the drum, following the
 * underside of the seating on the arena's four straight sides: lowest at the
 * corners, 7.85 m at bearing 351 (fitted), highest in the middle of the sides,
 * 14.1 m (the published 35 ft of glass). Straight from column to column.
 */
const head = (b: number) => 7.85 + 6.25 * (1 - Math.cos(rad(4 * (b - 351)))) / 2

// The entrance block on the south-west, between these bearings (lidar, ortho).
const ANNEX0 = 203.5, ANNEX1 = 243.3, R_ANNEX = 63.0, Z_ANNEX = 8.0
const behindAnnex = (b: number) => b > ANNEX0 && b < ANNEX1

// ---------------------------------------------------------------------------

/** The drum: tiled lower storey, slab, leaning wall, glass and columns. */
function drum(hi: boolean) {
  for (let k = 0; k < COLUMNS; k++) {
    const a = COL0 + k * BAY, b = a + BAY, mid = a + BAY / 2, n = N(mid, -LEAN), covered = behindAnnex(a) && behindAnnex(b)
    const wall = (p: Part, za: number, zb: number, ta: number, tb: number, o = 0) =>
      quadN(p, P(b, wallR(zb) + o, zb), P(a, wallR(za) + o, za), P(a, wallR(ta) + o, ta), P(b, wallR(tb) + o, tb), [n, n, n, n])
    const flat = N(mid), down: V3 = [0, 0, -1]
    if (!covered) {
      quadN(tile, P(b, R_TILE, 0), P(a, R_TILE, 0), P(a, R_TILE, Z_SLAB), P(b, R_TILE, Z_SLAB), [flat, flat, flat, flat])
      // The slab's underside and edge, standing a little proud of the glass.
      const R = wallR(Z_SILL) + 0.3
      quadN(concrete, P(b, R_TILE, Z_SLAB), P(a, R_TILE, Z_SLAB), P(a, R, Z_SLAB), P(b, R, Z_SLAB), [down, down, down, down])
      quadN(concrete, P(b, R, Z_SLAB), P(a, R, Z_SLAB), P(a, R, Z_SILL), P(b, R, Z_SILL), [flat, flat, flat, flat])
      quadN(concrete, P(b, R, Z_SILL), P(a, R, Z_SILL), P(a, wallR(Z_SILL), Z_SILL), P(b, wallR(Z_SILL), Z_SILL))
    }
    // One sheet of glass per bay, concrete above it.
    const sill = covered ? Z_ANNEX - 0.1 : Z_SILL, ha = head(a), hb = head(b)
    wall(win, sill, sill, ha, hb)
    wall(concrete, ha, hb, Z_WALL, Z_WALL)
    if (hi) {
      // The glazing bars: four lights to a bay, with rails that keep their
      // heights as the heads rise.
      const at = (t: number, z: number, o: number): V3 => {
        const p = P(a, wallR(z) + o, z), q = P(b, wallR(z) + o, z)
        return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z]
      }
      const o = 0.05, w = 0.05 / 6.4
      for (const t of [0.25, 0.5, 0.75]) {
        const top = ha + (hb - ha) * t
        quadN(concrete, at(t + w, sill, o), at(t - w, sill, o), at(t - w, top, o), at(t + w, top, o), [n, n, n, n])
      }
      for (const z of [4.35, 7, 7.9, 10.55, 11.45]) {
        if (z < sill + 0.3 || z > Math.max(ha, hb) - 0.15) continue
        // A rail stops where it meets the sloping head.
        const cut = (z - ha) / (hb - ha), t0 = z > ha ? cut : 0, t1 = z > hb ? cut : 1
        quadN(concrete, at(t1, z - 0.05, o), at(t0, z - 0.05, o), at(t0, z + 0.05, o), at(t1, z + 0.05, o), [n, n, n, n])
      }
    }
    // The column at `a`: a leaning fin from the ground to the ring.
    const c = N(a), t: V3 = [Math.cos(rad(a)), -Math.sin(rad(a)), 0], w = COL_W / 2, CH = hi ? 0.12 : 0
    const pt = (s: number, back: number, z: number): V3 => { const p = P(a, colR(z) - back, z); return [p[0] + t[0] * s, p[1] + t[1] * s, z] }
    const side = (s: number): V3 => [t[0] * s, t[1] * s, 0], soft = (s: number) => unit([c[0] + t[0] * s, c[1] + t[1] * s, 0])
    const deep = COL_D + 0.1, z0 = covered ? Z_ANNEX - 0.1 : 0
    const prof: [number, number, V3, V3][] = [
      [-w, deep, side(-1), side(-1)], [-w, CH, side(-1), soft(-1)], ...(hi ? [[-w + CH, 0, c, c], [w - CH, 0, c, soft(1)]] : [[w, 0, side(1), side(1)]]) as [number, number, V3, V3][],
      ...(hi ? [[w, CH, side(1), side(1)]] as [number, number, V3, V3][] : []), [w, deep, side(1), side(1)],
    ]
    for (let i = 0; i < prof.length - 1; i++) {
      const [s0, d0] = prof[i], [s1, d1] = prof[i + 1]
      const nn = i === 0 ? side(-1) : i === prof.length - 2 ? side(1) : !hi ? c : i === 1 ? soft(-1) : i === 2 ? c : soft(1)
      quadN(concrete, pt(s1, d1, z0), pt(s0, d0, z0), pt(s0, d0, Z_WALL), pt(s1, d1, Z_WALL), [nn, nn, nn, nn])
    }
    // Below the slab the column stands clear, so it has a back.
    if (hi && !covered) { const m: V3 = [-c[0], -c[1], 0]; quadN(concrete, pt(-w, deep, 0), pt(w, deep, 0), pt(w, deep, Z_SLAB), pt(-w, deep, Z_SLAB), [m, m, m, m]) }
  }
}

/** The tension ring, the aluminium cap and its vent. */
function cap(hi: boolean) {
  const seg = hi ? 72 : 48
  revolve(concrete, COL0, COL0 + 360, seg, [
    [wallR(Z_WALL) - 0.05, Z_WALL], [R_RIM - 0.25, Z_WALL], [R_RIM, Z_WALL + 0.25], [R_RIM, Z_SPRING - 0.3],
  ], [[0, -1], [0.7, -0.7], [1, 0], [1, 0]])
  const zc = APEX - R_SPHERE, phi0 = Math.asin(R_RIM / R_SPHERE), phiV = Math.asin(VENT / R_SPHERE), rings = hi ? 10 : 7
  const prof: [number, number][] = [[R_RIM, Z_SPRING - 0.3]], nrm: [number, number][] = [[Math.sin(phi0), Math.cos(phi0)]]
  for (let i = 0; i <= rings; i++) {
    const phi = phi0 + (phiV - phi0) * i / rings
    prof.push([R_SPHERE * Math.sin(phi), zc + R_SPHERE * Math.cos(phi)])
    nrm.push([Math.sin(phi), Math.cos(phi)])
  }
  revolve(dome, COL0, COL0 + 360, seg, prof, nrm)
  // The vent at the crown: a low drum with a domed lid.
  const zV = prof[prof.length - 1][1]
  revolve(concrete, 0, 360, hi ? 16 : 10, [[VENT, zV - 0.05], [VENT, zV + 0.5], [VENT * 0.8, zV + 0.8], [0, zV + 1]], [[1, 0], [0.8, 0.6], [0.3, 0.95], [0, 1]])
}

/** The entrance block: a sector off the drum, glazed on its curved face. */
function annex() {
  const seg = 8, zP = Z_ANNEX, step = (ANNEX1 - ANNEX0) / seg, r = R_ANNEX + 0.04, gap = 0.45 / R_ANNEX * (180 / Math.PI)
  revolve(concrete, ANNEX0, ANNEX1, seg, [[R_ANNEX, 0], [R_ANNEX, zP - 0.4]], [[1, 0], [1, 0]])
  revolve(concrete, ANNEX0, ANNEX1, seg, [[R_ANNEX, zP - 0.4], [R_ANNEX - 0.4, zP]], [[0.7, 0.7], [0.7, 0.7]])
  const inner = 48.5
  for (let k = 0; k < seg; k++) {
    const a = ANNEX0 + step * k, b = a + step, z0 = k === 3 || k === 4 ? 0.3 : 1.2 // doors in the middle two
    quadN(win, P(b - gap, r, z0), P(a + gap, r, z0), P(a + gap, r, 5.6), P(b - gap, r, 5.6), [N(b), N(a), N(a), N(b)])
    quadN(concrete, P(a, inner, zP), P(b, inner, zP), P(b, R_ANNEX - 0.4, zP), P(a, R_ANNEX - 0.4, zP))
  }
  // Radial end walls, facing out of the sector.
  for (const [b, sgn] of [[ANNEX0, -1], [ANNEX1, 1]] as [number, number][]) {
    const tn: V3 = [Math.cos(rad(b)) * sgn, -Math.sin(rad(b)) * sgn, 0]
    const [A, B, C, D, E] = [P(b, inner - 1.2, 0), P(b, R_ANNEX, 0), P(b, R_ANNEX, zP - 0.4), P(b, R_ANNEX - 0.4, zP), P(b, inner - 1.2, zP)]
    if (sgn > 0) { quadN(concrete, A, B, C, E, [tn, tn, tn, tn]); concrete.tri(C, D, E, undefined, undefined, undefined, [tn, tn, tn]) }
    else { quadN(concrete, B, A, E, C, [tn, tn, tn, tn]); concrete.tri(E, D, C, undefined, undefined, undefined, [tn, tn, tn]) }
  }
}

// ---------------------------------------------------------------------------
// The Bojangles' oval.

/** Pixels of the Tifton restaurant photo (cropped, y down), which the wordmark is traced from. */
const MARK = { u: 556, v: 292, px: 1 / 823 } // its middle, and one over its width
const at = ([x, y]: Pt): Pt => [(x - MARK.u) * MARK.px, (MARK.v - y) * MARK.px]
const path = (q: Pt[]): Pt[] => q.map(at)
/** Letters drawn as strokes: [weight in pixels, centre-line]. */
const SCRIPT: [number, Pt[]][] = [
  [31, new Pen().circle([420, 305], 38, 69, 12).paths[0]],                                                        // o
  [31, new Pen().moveTo([490, 236]).lineTo([500, 330]).cubicTo([504, 400], [496, 446], [438, 426], 5).paths[0]],  // j
  [28, new Pen().moveTo([532, 268]).cubicTo([540, 225], [580, 225], [585, 275], 4).lineTo([590, 380]).paths[0]],  // a
  [25, new Pen().moveTo([584, 300]).cubicTo([540, 300], [525, 345], [545, 366], 4).cubicTo([562, 376], [582, 352], [586, 330], 3).paths[0]],
  [28, [[608, 245], [618, 372]]],                                                                                 // n
  [28, new Pen().moveTo([616, 300]).cubicTo([630, 238], [656, 238], [657, 285], 4).lineTo([662, 380]).paths[0]],
  [27, new Pen().circle([713, 330], 26, 48, 10).paths[0]],                                                        // g
  [28, new Pen().moveTo([742, 272]).lineTo([741, 385]).cubicTo([738, 440], [715, 444], [680, 428], 4).paths[0]],
  [37, [[758, 98], [777, 398]]],                                                                                  // l
  [28, new Pen().moveTo([812, 308]).lineTo([856, 288]).cubicTo([862, 215], [812, 205], [810, 290], 5).cubicTo([808, 372], [845, 368], [872, 338], 4).paths[0]], // e
  [32, new Pen().moveTo([956, 214]).cubicTo([935, 160], [875, 185], [896, 240], 4).cubicTo([912, 275], [955, 290], [950, 335], 3).cubicTo([945, 375], [905, 370], [884, 344], 3).paths[0]], // s
  [28, [[910, 88], [913, 148]]],                                                                                  // '
]
const B_OUT: Pt[] = [[145, 225], [165, 180], [212, 150], [262, 145], [297, 168], [303, 208], [290, 246], [332, 264], [368, 300], [376, 345], [360, 412], [335, 456], [305, 481], [284, 468], [215, 320], [185, 268], [156, 260]]
const B_HOLES: Pt[][] = [[[226, 206], [241, 203], [250, 262], [234, 244]], [[272, 298], [306, 314], [329, 360], [319, 410], [298, 378]]]
/** The star over the j. */
const STAR: Pt[] = Array.from({ length: 10 }, (_, i) => { const t = rad(36 * i - 8), r = i % 2 ? 27 : 66; return [470 + r * Math.sin(t), 158 - r * Math.cos(t)] })

/** An oval on the glass, `width` metres wide, its middle at bearing `b`, height `z`. */
function logo(b: number, z: number, width: number) {
  const n = N(b, -LEAN), right: V3 = [-Math.cos(rad(b)), Math.sin(rad(b)), 0], up = unit([n[0] * LEAN, n[1] * LEAN, 1]), c = P(b, wallR(z) * Math.cos(rad(BAY / 2)) + 0.12, z)
  const f: Face = (u, v, w) => [0, 1, 2].map((i) => c[i] + right[i] * u + up[i] * v + n[i] * w) as V3
  // A pale rim round the yellow face.
  const n0 = width > 2 ? 24 : 14, rim = width * 0.025
  shape(concrete, f, oval(0, 0, width / 2, width * 0.365, n0), 0.1, 0)
  shape(yellow, f, oval(0, 0, width / 2 - rim, width * 0.365 - rim, n0), 0.12)
  const W = width * 0.79, k = (q: Pt): Pt => [q[0] * W, q[1] * W + width * 0.03]
  shape(red, f, path(B_OUT).map(k), 0.14)
  for (const h of B_HOLES) shape(yellow, f, path(h).map(k), 0.16)
  shape(red, f, path(STAR).map(k), 0.14)
  for (const [w, q] of SCRIPT) strokes(red, [path(q).map(k)], { lines: [], width: w * 1.15 * MARK.px * W, depth: 0.14, flat: true, place: f })
}

// ---------------------------------------------------------------------------

function build(hi: boolean) {
  ;[dome, concrete, tile, win, yellow, red] = Array.from({ length: 6 }, () => new Part())
  drum(hi)
  cap(hi)
  annex()
  if (hi) { logo(314.3, 5.5, 2.5); logo(329, 5.65, 1) }
  const parts = [
    // Bare aluminium sheet, satin with age: see the header.
    { part: dome, material: finish('dome-aluminium', 0xf0eee9, 0.5, 1) },
    { part: concrete, material: finish('concrete', 0xd4d1c8) },
    { part: tile, material: finish('blue-tile', 0x5f9db4) },
    { part: win, material: PALETTE.window },
    ...(hi ? [{ part: yellow, material: finish('bojangles-yellow', 0xf2c62f) }, { part: red, material: finish('bojangles-red', 0xc5352f) }] : []),
  ]
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  console.log(parts.map(({ part, material }) => `${material.name}: ${part.triangles}`).join(', '))
  if (triangles > (hi ? 9000 : 5000)) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Bojangles Coliseum', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 0, osm: 'way/323383462', diameter: 2 * R_RIM, height: APEX,
  })
  if (glb.length > (hi ? 1500000 : 256000)) throw new Error(`File budget exceeded: ${glb.length}`)
  return { glb, triangles }
}
for (const hi of [false, true]) {
  const { glb, triangles } = build(hi)
  const file = new URL(`../models/bojangles-coliseum${hi ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(file, glb)
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
}
