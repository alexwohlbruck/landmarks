/**
 * Theatro Municipal de São Paulo (Ramos de Azevedo, Cláudio and Domiziano
 * Rossi, 1903–1911), Praça Ramos de Azevedo, Centro, São Paulo: original
 * procedural geometry, CC0-1.0, no textures.
 *   bun generators/sao-paulo-theatro-municipal.ts
 *
 * Writes two levels of detail in the same frame and materials:
 *  - models/sao-paulo-theatro-municipal.glb (low, under 5,000 triangles):
 *    bold forms; balustrades as solid bands under their coping; the side
 *    windows grouped one pale frame to a bay over both storeys; no attic
 *    windows, brackets or medallions;
 *  - models/sao-paulo-theatro-municipal.detail.glb (under 40,000): the same
 *    building one step finer (STYLE "The detail bar"): balustrades as a rail
 *    on posts, the windows per bay and storey with their surrounds and
 *    pediments, the attic windows, the modillion brackets under the main
 *    cornice, the medallions of the long sides, the banded quoins and the
 *    string course, the loggia's columns, the atlantes, the statues' props,
 *    the dome's full set of ribs, and rounder drums, columns and globes.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 35.7° (the
 * building's long axis; its front looks down the axis to 215.7°, onto the
 * Praça Ramos de Azevedo). Origin on the lowest ground under the
 * footprint. Anchor = OSM way/46927931's Nominatim centre, lng -46.6386378,
 * lat -23.5452804.
 *
 * Identity, in order: the front between its two tall corner pavilions
 * crowned by bronze statue groups (MVSICA and DRAMA), with the three
 * arched windows of the foyer over the arcade of doors and the grand stair
 * with its two great lamp standards; the low arcaded wings and the arched
 * carriage porches at either side; the green copper dome, ribbed, on its
 * drum of oval windows over the auditorium, with its lantern, and the long
 * gabled copper roof of the stage house behind it with finials on its
 * gables and urns along its attic; the separate pitched copper roofs behind
 * the balustrades; the long side fronts with their open loggia.
 *
 * Evidence
 *  - Plan: OSM way/46927931 (building=public, height 20.46) and its
 *    building:part way/421318690 (height 29.81: the auditorium drum and
 *    the stage house), every node, turned into the frame. The outline is
 *    43.6 m across and 88 m long, its pavilions 1.6 m proud of the front,
 *    the porches 5.6 m out at the sides. The drum is the round end of the
 *    part, 15.6 m in radius; the stage house its straight back half.
 *  - Front heights, measured on t1 (square on, 16 px/m from the pavilions'
 *    33 m): the stair 2.3 m; the balcony over the doors 7.4 m above the
 *    stair top; the main cornice 16.4 m; the frieze and balustrade to
 *    19.5 m; the pavilions' attics to 22 m and the statue groups to about
 *    27 m; the low wings' balustrade 7.6 m. OSM's 20.46 agrees with the
 *    balustrade over the street. The front's columns (t1, t11): pairs at
 *    the pavilions' edges through both storeys, pairs between the five
 *    ground-floor doors, single columns between the foyer's three arches.
 *    The two lamp standards at the stair's ends (t1, t11), about 11 m, a
 *    crown of globes round a top globe; 39.3 m apart on t1.
 *  - The roofs (t4, t8): behind the balustrade, separate pitched copper
 *    roofs: a hipped roof across the foyer, long gabled roofs down each
 *    side range, a hipped roof across the back; not one mansard.
 *  - The dome and drum: t4 and t3 (from above, south-east), t6 and t8 (from
 *    the street): a drum about one storey over the balustrade with ten
 *    oval windows between pilasters, a dark copper band at the dome's
 *    foot, a shallow ribbed dome (rise about half its radius) and a small
 *    lantern of arched openings under a ribbed cap and a finial (t6).
 *    Estimated: the drum to 25 m over the stair top, the dome to 32.8 m
 *    (its rise a little over half its radius, t4), the lantern to 36.2 m
 *    and its finial to 37.8 m.
 *  - The stage house (t4, t8): its walls stand an attic storey over the
 *    side roofs with square windows, urns along its cornice, a finial on
 *    each gable's apex; the gable to 29.8 m (OSM part height).
 *  - The long sides (t4, t8, t6, t2): from the porch, a bay of an arched
 *    window under a pedimented one, then the open loggia (five arches over
 *    a ground-floor colonnade, recessed; placed on t4, from above), three
 *    bays under a balcony, standing forward about 0.4 m between banded
 *    quoins (t8, t6), and the long back part with pedimented windows over a
 *    banded ground storey that has only low windows (t8), medallions
 *    between its bays over the pediments (t8); attic windows under the
 *    cornice. The modillions under the main cornice from s02 and s03.
 *  - Sculpture (t1, t6, s01): the atlantes either side of each pavilion's
 *    door under the balcony (t1); a seated bronze figure on a pedestal over
 *    each porch's front corner (t1, t6); the statue groups' seated figures
 *    hold out masks and books (s01).
 *  - Colour: the grey-brown sandstone of t4 and t6, pulled to the palette's
 *    lightness (#d6c8ad); the copper roofs and dome of t3, t4 (palette
 *    copper); the bronze statues and lamp standards (t1, t5) as a dark
 *    green-grey #5a6259; the globes as lamps (lit at night, t-night).
 *  - The map's terrain is Mapterhorn z12 only here (z13–z15 404), about
 *    30 m a pixel, and rises about 9 m from the front to the back and falls
 *    to the east. The front is the measured face, so every height is taken
 *    over the front stair's top (`F`): the street in front plus the stair.
 *    The back and the upper side sink into the rising ground.
 *  - Photos (EVIDENCE, Wikimedia Commons):
 *    - t1 Wilfredor, "Teatro Municipal de São Paulo 8.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Teatro_Municipal_de_S%C3%A3o_Paulo_8.jpg
 *    - t2 Wilfredor, "Teatro Municipal Side in São Paulo City cropped version.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Teatro_Municipal_Side_in_S%C3%A3o_Paulo_City_cropped_version.jpg
 *    - t3 Alana31415926, "Theatro Municipal de São Paulo visto do topo do Edifício Matarazzo.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_de_S%C3%A3o_Paulo_visto_do_topo_do_Edif%C3%ADcio_Matarazzo.jpg
 *    - t4 Matheus Carvalho Teixeira, "Theatro Municipal de São Paulo visto a partir do Edifício Alexandre Mackenzie.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_de_S%C3%A3o_Paulo_visto_a_partir_do_Edif%C3%ADcio_Alexandre_Mackenzie.jpg
 *    - t5 Donatas Dabravolskas, "Teatro Municipal de São Paulo - São Paulo - 20220726095955.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Teatro_Municipal_de_S%C3%A3o_Paulo_-_S%C3%A3o_Paulo_-_20220726095955.jpg
 *    - t6 Wilfredor, "Theatro Municipal de São Paulo under a cloudy sky.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_de_S%C3%A3o_Paulo_under_a_cloudy_sky.jpg
 *    - t8 Lucassilva.123lucasa, "Theatro Municipal de São Paulo (16-06-2024).jpg", CC BY 4.0.
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_de_S%C3%A3o_Paulo_(16-06-2024).jpg
 *    - t11 Donatas Dabravolskas, "Teatro Municipal de São Paulo - São Paulo - 20220726100111.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Teatro_Municipal_de_S%C3%A3o_Paulo_-_S%C3%A3o_Paulo_-_20220726100111.jpg
 *    - tn Wilfredor, "Facade of the Theatro Municipal de São Paulo at night.jpg", CC0 (night look).
 *      https://commons.wikimedia.org/wiki/File:Facade_of_the_Theatro_Municipal_de_S%C3%A3o_Paulo_at_night.jpg
 *    - s01 Sturm, "Theatro Municipal (São Paulo) 01.jpg", CC BY-SA 4.0 (the DRAMA group, close).
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_(S%C3%A3o_Paulo)_01.jpg
 *    - s02 Sturm, "Theatro Municipal (São Paulo) 02.jpg", CC BY-SA 4.0 (a pavilion's cornice and brackets).
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_(S%C3%A3o_Paulo)_02.jpg
 *    - s03 Sturm, "Theatro Municipal (São Paulo) 03.jpg", CC BY-SA 4.0 (the other pavilion's cornice).
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_(S%C3%A3o_Paulo)_03.jpg
 *    - s06 Sturm, "Theatro Municipal (São Paulo) 06.jpg", CC BY-SA 4.0 (the doors and granite columns).
 *      https://commons.wikimedia.org/wiki/File:Theatro_Municipal_(S%C3%A3o_Paulo)_06.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Simplified or invented: the plan is made symmetric about the axis (OSM's
 * is within 0.4 m of it); the lettering, masks, cartouche carving, the
 * lamps on the balustrade piers and the smaller statues are left out; the
 * ground floor's red granite columns (s06) are sandstone (six materials);
 * the banded rustication is a plain wall; the statue groups are posed masses (a standing
 * figure with a raised arm between two seated ones), not portraits; the
 * long sides' bays are spaced evenly within each part. Doubts: the dome
 * and lantern heights (no photo from the side at their level), the back
 * front (no photo), the side roofs' ridge heights (seen only from above),
 * and the absolute heights on the coarse slope.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, at, capPoly, ccw, circle, cornice, ledge, offset, save, smoothWall, wall } from './atl-flatiron-building'
import { arcade, archOn, discOn, face, pedimentOn, rectOn } from './phl-independence-hall'
import { lathe } from './chi-aon-center'
import { hipRoof } from './chi-board-of-trade'

const ID = 'sao-paulo-theatro-municipal'
const NAME = 'Theatro Municipal de São Paulo'
const ANCHOR = { lng: -46.6386378, lat: -23.5452804 }
const BEARING = 35.7

// ───────────────────────── kit shared by the sao-paulo- civic models ─────────────────────────

export type Parts = Array<{ part: Part; material: MaterialSpec }>

/**
 * Bilinear ground from a `terrain.ts grid` table (rows north to south in
 * the turned frame, i.e. the first row is y = +half), heights in metres.
 */
export function gridGround(rows: number[][], half: number, step: number) {
  return ([x, y]: XY) => {
    const n = rows.length - 1
    const m = rows[0].length - 1
    const c = Math.min(m - 1e-6, Math.max(0, (x + half) / step)), r = Math.min(n - 1e-6, Math.max(0, (half - y) / step))
    const c0 = Math.floor(c), r0 = Math.floor(r), fc = c - c0, fr = r - r0
    const v = (i: number, j: number) => rows[Math.min(n, i)][Math.min(m, j)]
    return v(r0, c0) * (1 - fc) * (1 - fr) + v(r0, c0 + 1) * fc * (1 - fr) + v(r0 + 1, c0) * (1 - fc) * fr + v(r0 + 1, c0 + 1) * fc * fr
  }
}

/** The lowest ground along a ring's edges (sampled every 2 m). */
export function lowest(ring: XY[], g: (p: XY) => number) {
  let m = Infinity
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.ceil(L / 2))
    for (let j = 0; j <= k; j++) m = Math.min(m, g([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]))
  })
  return m
}

export const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A solid parapet round a ring, `t` thick, inside the ring's line. */
export function parapet(p: Part, ring: XY[], z0: number, z1: number, t = 0.35) {
  const inner = offset(ring, -t)
  wall(p, ring, z0, z1)
  p.loft([at([...inner].reverse(), z0), at([...inner].reverse(), z1)])
  const n = ring.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    p.quad([inner[i][0], inner[i][1], z1], [ring[i][0], ring[i][1], z1], [ring[j][0], ring[j][1], z1], [inner[j][0], inner[j][1], z1])
  }
}

/**
 * A flat shape in a vertical plane, extruded across it: `poly` is
 * counter-clockwise (u, z) points, u running along `dir` from `o`, and the
 * shape is extruded `d0`..`d1` along the plan normal to the left of `dir`.
 * The shape must be convex (its faces are fans).
 */
export function extrude(p: Part, o: XY, dir: XY, poly: XY[], d0: number, d1: number) {
  const L = Math.hypot(dir[0], dir[1]), u: XY = [dir[0] / L, dir[1] / L], nl: XY = [-u[1], u[0]]
  const P = ([s, z]: XY, d: number): V3 => [o[0] + u[0] * s + nl[0] * d, o[1] + u[1] * s + nl[1] * d, z]
  face(p, poly.map((q) => P(q, d0)), [-nl[0], -nl[1], 0])
  face(p, poly.map((q) => P(q, d1)), [nl[0], nl[1], 0])
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length]
    const ex = b[0] - a[0], ez = b[1] - a[1], l = Math.hypot(ex, ez) || 1
    // outward in (u, z) for a counter-clockwise polygon: (ez, -ex)
    const N: V3 = [u[0] * (ez / l), u[1] * (ez / l), -ex / l]
    face(p, [P(a, d0), P(b, d0), P(b, d1), P(a, d1)], N)
  }
}

/** A gabled roof over a plan rectangle in frame axes, its ridge along y (`alongY`) or x. */
export function gable(roof: Part, end: Part | null, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, alongY = true, eave = 0) {
  if (alongY) {
    const xm = (x0 + x1) / 2
    face(roof, [[x0 - eave, y0, z0], [x0 - eave, y1, z0], [xm, y1, z1], [xm, y0, z1]], [-1, 0, (x1 - x0) / 2 / (z1 - z0 || 1)])
    face(roof, [[x1 + eave, y1, z0], [x1 + eave, y0, z0], [xm, y0, z1], [xm, y1, z1]], [1, 0, (x1 - x0) / 2 / (z1 - z0 || 1)])
    if (end) {
      face(end, [[x0, y0, z0], [x1, y0, z0], [xm, y0, z1]], [0, -1, 0])
      face(end, [[x1, y1, z0], [x0, y1, z0], [xm, y1, z1]], [0, 1, 0])
    }
  } else {
    const ym = (y0 + y1) / 2
    face(roof, [[x0, y0 - eave, z0], [x1, y0 - eave, z0], [x1, ym, z1], [x0, ym, z1]], [0, -1, (y1 - y0) / 2 / (z1 - z0 || 1)])
    face(roof, [[x1, y1 + eave, z0], [x0, y1 + eave, z0], [x0, ym, z1], [x1, ym, z1]], [0, 1, (y1 - y0) / 2 / (z1 - z0 || 1)])
    if (end) {
      face(end, [[x0, y1, z0], [x0, y0, z0], [x0, ym, z1]], [-1, 0, 0])
      face(end, [[x1, y0, z0], [x1, y1, z0], [x1, ym, z1]], [1, 0, 0])
    }
  }
}

/** A closed box with a chamfered top edge, in frame axes. */
export function block(p: Part, top: Part | null, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, bev = 0.3) {
  const r = rect(x0, y0, x1, y1), b = Math.min(bev, (z1 - z0) / 2, (x1 - x0) / 4, (y1 - y0) / 4)
  wall(p, r, z0, z1 - b)
  const i = offset(r, -b)
  if (b > 0) p.loft([at(r, z1 - b), at(i, z1)])
  capPoly(top ?? p, b > 0 ? i : r, z1, true)
}

/** A box turned along unit direction `u`: half-length `hl` along it, half-width `hw` across, z0..z1. */
export function obox(p: Part, c: XY, u: XY, hl: number, hw: number, z0: number, z1: number, top = true) {
  const n: XY = [-u[1], u[0]]
  const r: XY[] = ccw([
    [c[0] - u[0] * hl - n[0] * hw, c[1] - u[1] * hl - n[1] * hw],
    [c[0] + u[0] * hl - n[0] * hw, c[1] + u[1] * hl - n[1] * hw],
    [c[0] + u[0] * hl + n[0] * hw, c[1] + u[1] * hl + n[1] * hw],
    [c[0] - u[0] * hl + n[0] * hw, c[1] - u[1] * hl + n[1] * hw],
  ])
  wall(p, r, z0, z1)
  if (top) capPoly(p, r, z1, true)
}

/**
 * A balustrade along a→b, standing z0..z1, `t` thick and centred on the
 * line: a plinth, a coping, piers every `pier` m and, if `step` > 0,
 * balusters every `step` m between them. With no balusters it reads as
 * piers and rails, open between, never as a solid wall.
 */
export function balustrade(p: Part, a: XY, b: XY, z0: number, z1: number, o: { pier?: number; step?: number; t?: number; ends?: boolean; last?: boolean } = {}) {
  const { pier = 2.4, step = 0, t = 0.4, ends = true, last = ends } = o
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 0.5) return
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const P = (s: number): XY => [a[0] + u[0] * s, a[1] + u[1] * s]
  const zp = z0 + Math.min(0.25, (z1 - z0) * 0.25), zc = z1 - Math.min(0.2, (z1 - z0) * 0.2)
  obox(p, P(L / 2), u, L / 2, t / 2, z0, zp)
  obox(p, P(L / 2), u, L / 2 + 0.05, t / 2 + 0.06, zc, z1)
  const n = Math.max(1, Math.round(L / pier))
  for (let k = ends ? 0 : 1; k <= (last ? n : n - 1); k++) {
    const s = Math.min(L - 0.2, Math.max(0.2, (k * L) / n))
    obox(p, P(s), u, 0.2, t / 2 + 0.03, zp, zc, false)
    if (step > 0 && k < n) {
      const m = Math.max(1, Math.round((L / n - 0.4) / step))
      for (let j = 1; j < m; j++) obox(p, P((k * L) / n + ((L / n) * j) / m), u, 0.07, 0.07, zp, zc, false)
    }
  }
}

/** A balustrade round a closed counter-clockwise ring, set `t / 2` inside it. */
export function balustradeRing(p: Part, ring: XY[], z0: number, z1: number, o: { pier?: number; step?: number; t?: number } = {}) {
  const t = o.t ?? 0.4, r = offset(ring, -t / 2)
  r.forEach((a, i) => balustrade(p, a, r[(i + 1) % r.length], z0, z1, { ...o, t, ends: true, last: false }))
}

/** A ball of radius r at c, z (a lathe of `rings` bands, `seg` round). */
export function globe(p: Part, c: XY, z: number, r: number, seg = 8, rings = 4) {
  const prof: XY[] = []
  for (let k = 0; k <= rings; k++) {
    const t = -Math.PI / 2 + (k / rings) * Math.PI
    prof.push([Math.max(0, r * Math.cos(t)), z + r * Math.sin(t)])
  }
  prof[0][0] = 0
  prof[rings][0] = 0
  lathe(p, c[0], c[1], prof, seg)
}

/** A finial: a small base, a ball and a spike, `h` tall. */
export function finial(p: Part, c: XY, z0: number, h: number, r: number, seg = 8) {
  lathe(p, c[0], c[1], [[r, z0], [r * 0.9, z0 + h * 0.15], [r * 0.45, z0 + h * 0.25], [r * 0.75, z0 + h * 0.42], [r * 0.7, z0 + h * 0.55], [r * 0.3, z0 + h * 0.62], [0, z0 + h]], seg)
}

/**
 * Raised ribs riding on a lathe profile (a dome): `n` ribs, each `w` wide
 * and standing `o` proud, with sides, so they read from low angles too.
 */
export function domeRibs(p: Part, c: XY, prof: XY[], n: number, w: number, o: number, a0 = 0) {
  for (let k = 0; k < n; k++) {
    const t = a0 + (k / n) * Math.PI * 2, cs = Math.cos(t), sn = Math.sin(t)
    for (let j = 0; j < prof.length - 1; j++) {
      const [r0, h0] = prof[j], [r1, h1] = prof[j + 1]
      const ww0 = Math.min(w, r0 * 0.3), ww1 = Math.min(w, r1 * 0.3)
      const P = (r: number, h: number, side: number, ww: number, out: number): V3 => {
        // out along the profile's normal (dz, -dr) normalised
        const dr = r1 - r0, dz = h1 - h0, l = Math.hypot(dr, dz) || 1
        const nr = dz / l, nz = -dr / l
        return [c[0] + (r + nr * out) * cs - side * ww * sn, c[1] + (r + nr * out) * sn + side * ww * cs, h + nz * out]
      }
      const a = P(r0, h0, -1, ww0, o), b = P(r0, h0, 1, ww0, o), cc = P(r1, h1, 1, ww1, o), d = P(r1, h1, -1, ww1, o)
      const N: V3 = [cs * (h1 - h0), sn * (h1 - h0), r0 - r1]
      face(p, [a, b, cc, d], N)
      face(p, [P(r0, h0, 1, ww0, 0), P(r1, h1, 1, ww1, 0), cc, b], [-sn, cs, 0])
      face(p, [P(r0, h0, -1, ww0, 0), a, d, P(r1, h1, -1, ww1, 0)], [sn, -cs, 0])
    }
  }
}

/** Writes the low model (through `save`) and, if given, the detail model beside it. */
export async function saveLods(id: string, name: string, low: Parts, detail: Parts | null, extras: Record<string, unknown>, maxLow = 6500) {
  if (process.env.LOD_STATS) for (const [k, ps] of [['low', low], ['detail', detail ?? []]] as const) console.log(k, ps.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  await save(id, name, low, extras, maxLow)
  if (!detail) return
  const used = detail.filter((p) => p.part.triangles > 0)
  const triangles = used.reduce((s, p) => s + p.part.triangles, 0)
  if (used.length > 6) throw new Error(`${id} detail: ${used.length} materials`)
  if (triangles > 40000) throw new Error(`${id} detail: ${triangles} triangles`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  if (glb.length > 1536 * 1024) throw new Error(`${id} detail: ${glb.length} bytes`)
  const out = new URL(`../models/${id}.detail.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

// ─────────────────────────────────────── the Theatro ───────────────────────────────────────

/** Small boxes lose their bevel in the low model, where it can't be seen. */
let FINE = true
const bk = (p: Part, top: Part | null, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, bev = 0.3) => block(p, top, x0, y0, x1, y1, z0, z1, FINE ? bev : 0)

/** Mapterhorn z12 (`terrain.ts grid -46.6386378 -23.5452804 50 10 --bearing 35.7`), rows y = +50 … -50. */
const TERRAIN = [
  [15.7, 15.7, 16.0, 15.3, 15.0, 13.2, 11.3, 9.3, 7.2, 5.2, 3.7],
  [15.0, 15.3, 15.6, 15.7, 14.7, 13.6, 11.6, 9.4, 7.3, 5.5, 3.8],
  [13.8, 14.3, 14.8, 14.9, 14.4, 13.1, 11.3, 9.1, 6.8, 4.9, 3.6],
  [12.2, 13.0, 13.8, 13.9, 13.7, 12.4, 10.7, 8.2, 5.7, 3.8, 2.7],
  [10.9, 11.7, 12.5, 13.1, 12.8, 11.9, 9.7, 7.2, 4.8, 2.7, 1.5],
  [9.3, 10.3, 11.2, 12.1, 11.8, 10.8, 9.0, 6.5, 4.0, 1.9, 0.4],
  [7.5, 8.6, 9.9, 10.6, 10.9, 9.8, 8.4, 6.1, 3.5, 1.6, 0.0],
  [5.4, 6.7, 8.2, 9.3, 9.4, 9.0, 7.5, 5.9, 3.6, 1.4, 0.1],
  [3.6, 4.9, 6.4, 7.7, 7.9, 7.7, 6.8, 5.2, 3.5, 1.9, 0.5],
  [2.0, 3.5, 5.0, 6.1, 6.7, 6.6, 6.0, 4.7, 3.5, 2.2, 1.1],
  [1.6, 3.0, 4.3, 5.5, 6.1, 6.0, 5.4, 4.5, 3.3, 2.6, 1.8],
]

const C = -0.3 // the axis, from the outline's two long sides
const HW = 21.8 // half the main body's width
const YB = -38.4, YR = 44.7 // the main body's front (behind the front block) and back
const YF = -41.5, YP = -43.1 // the front block's centre and its pavilions' fronts
const PX0 = 7.7, PX1 = 15.4 // the pavilions span |x - C| from PX0 to PX1
const WING = -40.6 // the low wings' front
const PORCH = [27.4, -38.4, -32.1] as const // the porches' outer face and their y span
// The side fronts, measured from the porch's back (t8): the loggia and the balcony bays.
const LOG0 = 5.0, LOG1 = 22.4, LOGD = 3.0 // the loggia's span along the side and its depth
const BAL1 = 32.4 // the three balcony bays end here

function build(D: boolean): Parts {
  FINE = D
  const sand = new Part(), trim = new Part(), copper = new Part(), win = new Part(), bronze = new Part(), lamp = new Part()
  const S = D ? 1.5 : 1 // round things get more segments in the detail model
  const col = (c: XY, r: number, z0: number, z1: number) => smoothWall(sand, circle(c, r, D ? 12 : 6), z0, z1)
  const bal = { pier: D ? 2.2 : 4.0, step: 0.7, t: 0.4 }
  /** A balustrade: a rail on posts in the detail model, a solid band under its coping in the low one. */
  const rail = (p: Part, a: XY, b: XY, z0: number, z1: number, o: { ends?: boolean; last?: boolean } = {}) =>
    D ? balustrade(p, a, b, z0, z1, { ...bal, ...o }) : solidRail(p, a, b, z0, z1, bal.t)
  /** Iron-and-glass doors (t1): dark leaves under a glazed fanlight. */
  const doorOn = (a: XY, b: XY, c: number, hw: number, z0: number, zs: number) => {
    archOn(bronze, a, b, c, hw, z0, zs, 0.06, D ? 10 : 6)
    archOn(win, a, b, c, hw - 0.15, zs - 0.02, zs, 0.09, D ? 8 : 6)
  }

  const RAW = gridGround(TERRAIN, 50, 10)
  const foot = rect(C - PORCH[0], YP, C + PORCH[0], YR)
  const LOW = lowest(foot, RAW)
  const ground = (p: XY) => RAW(p) - LOW
  const F = ground([C, YP - 4]) + 2.3 // the stair's top: the street in front plus 2.3 m (t1)
  const z = (h: number) => F + h

  const X = (x: number) => C + x
  const mirror = (f: (s: 1 | -1) => void) => { f(1); f(-1) }

  // ── The main body: the long block of the foyer, auditorium and stage, with the side loggias cut in. ──
  const body = rect(X(-HW), YB, X(HW), YR)
  const ly0 = PORCH[2] + LOG0, ly1 = PORCH[2] + LOG1
  const notched: XY[] = ccw([
    [X(-HW), YB], [X(HW), YB], [X(HW), ly0], [X(HW - LOGD), ly0], [X(HW - LOGD), ly1], [X(HW), ly1], [X(HW), YR],
    [X(-HW), YR], [X(-HW), ly1], [X(-HW + LOGD), ly1], [X(-HW + LOGD), ly0], [X(-HW), ly0],
  ])
  wall(sand, notched, 0, z(15.4))
  wall(sand, body, z(15.4), z(17.9))
  mirror((s) => {
    const xa = s > 0 ? X(HW - LOGD) : X(-HW), xb = s > 0 ? X(HW) : X(-HW + LOGD)
    capPoly(sand, rect(xa, ly0, xb, ly1), z(15.4), false) // the loggia's ceiling
  })
  cornice(trim, body, z(17.9), 0.8, 0.5, null)
  const lip = offset(body, 0.25)
  ledge(trim, lip, offset(body, -0.05), z(18.7))
  capPoly(copper, offset(body, -0.05), z(18.7), true) // the gutter deck behind the balustrade
  if (D) balustradeRing(trim, body, z(18.7), z(19.7), bal)
  else { const r = offset(body, -bal.t / 2); r.forEach((a, i) => solidRail(trim, a, r[(i + 1) % r.length], z(18.7), z(19.7), bal.t)) }
  if (D) { brackets(trim, body, z(17.9)) } // the modillions under the main cornice (s02, s03)

  // The separate copper roofs behind the balustrade (t4, t8).
  hipRoof(copper, X(-HW + 0.6), YB + 0.6, X(HW - 0.6), -14.6, z(18.7), z(21.7)) // across the foyer
  mirror((s) => {
    const x0 = s > 0 ? X(15.7) : X(-HW + 0.6), x1 = s > 0 ? X(HW - 0.6) : X(-15.7)
    gable(copper, sand, x0, -14.6, x1, YR - 0.6, z(18.7), z(21.1), true, 0) // down each side range
  })
  hipRoof(copper, X(-15.7), 37.4, X(15.7), YR - 0.6, z(18.7), z(21.1)) // across the back

  // ── The front block between the pavilions, and the pavilions. ──
  const front: XY[] = ccw([[X(-PX1), YP], [X(-PX0), YP], [X(-PX0), YF], [X(PX0), YF], [X(PX0), YP], [X(PX1), YP], [X(PX1), YB + 0.5], [X(-PX1), YB + 0.5]])
  wall(sand, front, 0, z(17.9))
  cornice(trim, front, z(16.4), 0.5, 0.35, sand) // the main cornice under the frieze
  cornice(trim, front, z(17.9), 0.8, 0.5, trim)
  if (D) brackets(trim, front, z(17.9))
  // The balustrade runs across the centre in three lengths between pedestals (t1).
  for (const [u0, u1] of [[-PX0, -2.9], [-2.1, 2.1], [2.9, PX0]]) rail(trim, [X(u0), YF + 0.3], [X(u1), YF + 0.3], z(18.7), z(19.7), { ends: true })
  for (const dx of [-2.5, 2.5]) {
    bk(sand, sand, X(dx) - 0.55, YF - 0.1, X(dx) + 0.55, YF + 1.0, z(18.7), z(20.2), 0.1)
    seated(bronze, X(dx), YF + 0.45, z(20.2), 0.95)
  }
  mirror((s) => {
    const x0 = s > 0 ? X(PX0) : X(-PX1), x1 = s > 0 ? X(PX1) : X(-PX0)
    block(sand, trim, x0, YP, x1, YF + 3.5, z(18.7), z(21.6), 0.3)
    // The segmental pediment over the attic (t1): a low arch, extruded front to back.
    const w = x1 - x0, seg: XY[] = [[0, z(21.6)], [w, z(21.6)]]
    for (let k = 7; k >= 1; k--) seg.push([(w * k) / 8, z(21.6) + 1.7 * Math.sin((Math.PI * k) / 8)])
    extrude(trim, [x0, YP - 0.2], [1, 0], seg, 0, YF + 3.7 - YP)
    // The cartouche on the attic, under a scrolled frame, and the statue group on top.
    discOn(trim, [x0, YP], [x1, YP], w / 2, z(20.2), 1.35, 0.08, 12)
    discOn(bronze, [x0, YP], [x1, YP], w / 2, z(20.2), 0.8, 0.14, 10)
    // MVSICA / DRAMA name panels under the attic (t1).
    rectOn(trim, [x0, YP], [x1, YP], w / 2, 1.6, z(16.9), z(17.7), 0.06)
    statueGroup(bronze, sand, (x0 + x1) / 2, YP + 1.9, z(23.5), s)
  })

  // Doors and windows of the front (t1): three bays in the centre, one in each pavilion.
  const fa: XY = [X(-PX0), YF], fb: XY = [X(PX0), YF]
  for (const c of [PX0 - 5.13, PX0, PX0 + 5.13]) {
    doorOn(fa, fb, c, 1.25, F, z(3.7))
    archOn(trim, fa, fb, c, 1.6, z(8.5), z(12.4), 0.04)
    archOn(win, fa, fb, c, 1.3, z(8.7), z(12.4), 0.08)
  }
  if (D) for (const c of [PX0 - 2.56, PX0 + 2.56]) discOn(trim, fa, fb, c, z(14.3), 0.6, 0.06, 8) // the medallions between the arches
  // The frieze over the centre (its lettering left out).
  rectOn(trim, fa, fb, PX0, PX0 - 0.6, z(15.0), z(16.2), 0.05)
  mirror((s) => {
    const a: XY = s > 0 ? [X(PX0), YP] : [X(-PX1), YP], b: XY = s > 0 ? [X(PX1), YP] : [X(-PX0), YP]
    const w = PX1 - PX0
    doorOn(a, b, w / 2, 1.2, F, z(3.6))
    archOn(trim, a, b, w / 2, 1.55, z(8.5), z(12.4), 0.04)
    archOn(win, a, b, w / 2, 1.25, z(8.7), z(12.4), 0.08)
    // The atlantes flanking each pavilion's door, under the balcony (t1), as bold masses.
    if (D) for (const dx of [1.9, w - 1.9]) {
      const px = (s > 0 ? X(PX0) : X(-PX1)) + dx
      bk(sand, trim, px - 0.45, YP - 0.75, px + 0.45, YP + 0.05, F, z(1.6), 0.08)
      figure(sand, px, YP - 0.35, z(1.6), 0.42, 5.2)
    }
    // Paired giant columns flank each pavilion's window, storey over storey.
    for (const dx of [0.75, w - 0.75]) {
      const px = (s > 0 ? X(PX0) : X(-PX1)) + dx
      col([px, YP - 0.45], 0.5, 0, z(7.0))
      col([px, YP - 0.45], 0.48, z(7.8), z(16.3))
      bk(trim, trim, px - 0.6, YP - 1.05, px + 0.6, YP + 0.1, z(15.6), z(16.4), 0.1) // capital block
    }
    // Paired columns between the centre doors and single ones between the foyer's arches (t1, t11).
    for (const u of [2.56, PX0 - 0.65]) {
      const cx = X(s * u)
      for (const d of u < 3 ? [-0.42, 0.42] : [0]) col([cx + d, YF - 0.4], 0.36, 0, z(7.0))
      col([cx, YF - 0.4], 0.38, z(7.8), z(15.0))
    }
  })
  // The balcony over the doors, across the front, with its balustrade (t1).
  block(trim, trim, X(-PX1), YP - 1.0, X(PX1), YF + 0.2, z(7.0), z(7.8), 0.15)
  rail(trim, [X(-PX1) + 0.2, YP - 0.75], [X(PX1) - 0.2, YP - 0.75], z(7.8), z(8.8), { ends: true })

  // ── The low arcaded wings beside the pavilions, and the carriage porches. ──
  mirror((s) => {
    const xa = X(s * PX1), xb = X(s * HW), xo = X(s * PORCH[0])
    const wing = s > 0 ? rect(xa, WING, xb, YB + 0.5) : rect(xb, WING, xa, YB + 0.5)
    const porch = s > 0 ? rect(xb - 0.5, PORCH[1], xo, PORCH[2]) : rect(xo, PORCH[1], xb + 0.5, PORCH[2])
    for (const r of [wing, porch]) {
      wall(sand, r, 0, z(7.2))
      cornice(trim, r, z(6.6), 0.6, 0.35, null)
      capPoly(copper, r, z(7.2), true)
    }
    // One balustrade round the open edges of the wing and the porch.
    const run: XY[] = [[xa, WING + 0.2], [xb - s * 0.2, WING + 0.2], [xb - s * 0.2, PORCH[1] + 0.2], [xo - s * 0.2, PORCH[1] + 0.2], [xo - s * 0.2, PORCH[2] - 0.2], [X(s * HW), PORCH[2] - 0.2]]
    for (let i = 0; i < run.length - 1; i++) rail(trim, run[i], run[i + 1], z(7.2), z(8.1), { ends: i === 0, last: true })
    // Two arches on each wing's front, a big arch on each porch's front and side (t1, t6).
    const wa: XY = s > 0 ? [xa, WING] : [xb, WING], wb: XY = s > 0 ? [xb, WING] : [xa, WING]
    for (const c of [1.7, 4.7]) archOn(win, wa, wb, c, 1.05, F + 0.4, z(4.4), 0.06)
    const pa: XY = s > 0 ? [xb - 0.5, PORCH[1]] : [xo, PORCH[1]], pb: XY = s > 0 ? [xo, PORCH[1]] : [xb + 0.5, PORCH[1]]
    archOn(trim, pa, pb, 3.05, 2.0, Math.max(F, ground([xo, PORCH[1]])), z(3.9), 0.04)
    doorOn(pa, pb, 3.05, 1.6, Math.max(F, ground([xo, PORCH[1]])), z(3.9))
    const sa: XY = s > 0 ? [xo, PORCH[1]] : [xo, PORCH[2]], sb: XY = s > 0 ? [xo, PORCH[2]] : [xo, PORCH[1]]
    const gs = Math.max(F, ground([xo, (PORCH[1] + PORCH[2]) / 2]))
    if (gs + 2 < z(4.4)) { archOn(trim, sa, sb, 3.15, 2.3, gs, z(4.4), 0.04); doorOn(sa, sb, 3.15, 1.9, gs, z(4.4)) }
    // Rusticated piers at the porch's corners (t6), standing just proud.
    for (const [px, py] of [[xo, PORCH[1]], [xo, PORCH[2]]] as XY[]) bk(sand, trim, px - 0.7, py - 0.7, px + 0.7, py + 0.7, 0, z(7.0), 0.2)
    // A seated bronze figure on a pedestal over the porch's front corner (t1, t6).
    bk(sand, trim, xo - s * 1.3, PORCH[1] + 0.1, xo - s * 0.1, PORCH[1] + 1.3, z(7.2), z(8.7), 0.15)
    seated(bronze, xo - s * 0.7, PORCH[1] + 0.75, z(8.7), 0.85)
  })

  // ── The long side fronts (t8, t6, t2) and the back. ──
  /** A side window bay at s along a→b: arched below, pedimented above, an attic window. */
  const sideBay = (a: XY, b: XY, s: number, upper: 'pediment' | 'balcony' | 'long' | 'plain') => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const p: XY = [a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L]
    const g = ground(p)
    // The long back part and the back have a banded ground storey with only low windows (t8).
    const tall = upper === 'pediment' || upper === 'balcony'
    if (!D) {
      // The low model draws a bay as one pale frame over both storeys, its windows
      // grouped in it with a frame-coloured apron between them (STYLE, facade rules).
      const z0 = tall && g < z(1.0) ? z(1.4) : g < z(8.0) ? z(8.6) : null
      if (z0 === null) return
      rectOn(trim, a, b, s, 1.1, z0 - 0.25, z(12.9), 0.03)
      rectOn(win, a, b, s, 0.85, z0, z(12.6), 0.06)
      if (z0 < z(5)) rectOn(trim, a, b, s, 0.85, z(5.2), z(8.4), 0.09)
      return
    }
    if (tall && g < z(1.0)) {
      archOn(trim, a, b, s, 1.1, z(1.2), z(5.0), 0.03, 8)
      archOn(win, a, b, s, 0.85, z(1.4), z(5.0), 0.06, 8)
    } else if (!tall && g < z(2.4)) rectOn(win, a, b, s, 0.6, Math.max(g + 0.3, z(0.8)), z(2.0), 0.06)
    if (g < z(8.0)) {
      rectOn(trim, a, b, s, 1.1, z(8.3), z(12.9), 0.03)
      rectOn(win, a, b, s, 0.85, z(8.6), z(12.6), 0.06)
      if (upper !== 'plain') pedimentOn(trim, a, b, s, 1.3, z(13.0), z(13.9), 0.25)
    }
    if (g < z(14)) rectOn(win, a, b, s, 0.8, z(14.4), z(15.6), 0.06)
  }
  mirror((s) => {
    const xf = X(s * HW)
    // Along the side from the porch's back to the rear corner.
    const a: XY = s > 0 ? [xf, PORCH[2]] : [xf, YR], b: XY = s > 0 ? [xf, YR] : [xf, PORCH[2]]
    const SL = YR - PORCH[2], at_ = (d: number) => (s > 0 ? d : SL - d) // distance from the porch → s along a→b
    const n0 = Math.max(1, Math.round((LOG0 - 1) / 3.6))
    for (let k = 0; k < n0; k++) sideBay(a, b, at_(0.5 + (LOG0 - 1) * ((k + 0.5) / n0)), 'pediment')
    // The three balcony bays stand forward as a shallow pavilion between banded quoins (t8, t6).
    const RIS = 0.4, ry0 = PORCH[2] + LOG1 + 0.2, ry1 = PORCH[2] + BAL1 - 0.2
    bk(sand, sand, Math.min(xf, xf + s * RIS), ry0, Math.max(xf, xf + s * RIS), ry1, 0, z(17.8), 0.15)
    if (D) for (const y of [ry0 + 0.55, ry1 - 0.55]) bk(sand, trim, Math.min(xf, xf + s * (RIS + 0.25)), y - 0.55, Math.max(xf, xf + s * (RIS + 0.25)), y + 0.55, 0, z(17.6), 0.12)
    const ra: XY = [a[0] + s * RIS, a[1]], rb: XY = [b[0] + s * RIS, b[1]]
    for (let k = 0; k < 3; k++) sideBay(ra, rb, at_(LOG1 + 1.0 + (BAL1 - LOG1 - 2.0) * ((k + 0.5) / 3)), 'balcony')
    const nb = Math.round((SL - BAL1 - 2) / 4.4)
    for (let k = 0; k < nb; k++) {
      sideBay(a, b, at_(BAL1 + 1 + (SL - BAL1 - 2) * ((k + 0.5) / nb)), 'long')
      // the medallions between the long part's bays, over the pediments (t8)
      const m = at_(BAL1 + 1 + (SL - BAL1 - 2) * (k / nb))
      if (D && k > 0 && ground([xf, PORCH[2] + (s > 0 ? m : SL - m)]) < z(8)) discOn(trim, a, b, m, z(14.0), 0.5, 0.07, 10)
    }
    // In the detail model, the string course over the long part's banded ground storey (t8).
    if (D) bk(trim, trim, Math.min(xf, xf + s * 0.25), PORCH[2] + BAL1 - 0.2, Math.max(xf, xf + s * 0.25), YR, z(7.15), z(7.6), 0.08)
    // The balcony on its consoles in front of the three bays (t8).
    {
      const y0 = PORCH[2] + LOG1 + 0.6, y1 = PORCH[2] + BAL1 - 0.6, xo = xf + s * 1.0
      bk(trim, trim, Math.min(xf, xo), y0, Math.max(xf, xo), y1, z(7.4), z(7.9), 0.1)
      rail(trim, [xf + s * 0.8, y0 + 0.2], [xf + s * 0.8, y1 - 0.2], z(7.9), z(8.8), { ends: true })
    }
    // The loggia (t8): a colonnade on the ground floor, a balcony, five arches over it.
    const M = (u: number, w: number, zz: number): V3 => [xf - s * w, ly0 + u, zz]
    const LL = LOG1 - LOG0
    arcade(sand, M, 0, LL, 0.7, z(8.4), z(15.4), Array.from({ length: 5 }, (_, i) => ({ c: (LL * (i + 0.5)) / 5, hw: LL / 5 / 2 - 0.55, zs: z(12.4) })), D ? 10 : 4)
    for (let i = 0; i <= 5; i++) {
      const y = ly0 + Math.min(LL - 0.6, Math.max(0.6, (LL * i) / 5))
      bk(sand, trim, xf - s * 0.7 - 0.6, y - 0.6, xf - s * 0.7 + 0.6, y + 0.6, 0, z(7.4), 0.15) // the colonnade's piers
      if (D && i < 5) for (const d of [-0.45, 0.45]) col([xf - s * 1.2, ly0 + (LL * (i + 0.5)) / 5 + d], 0.28, z(8.4), z(12.4))
    }
    bk(trim, trim, Math.min(xf, xf - s * LOGD), ly0, Math.max(xf, xf - s * LOGD), ly1, z(7.4), z(8.4), 0.1)
    rail(trim, [xf - s * 0.2, ly0 + 0.4], [xf - s * 0.2, ly1 - 0.4], z(8.4), z(9.3), { ends: false })
    // The loggia's back wall: doors and windows behind the arches.
    const ba: XY = s > 0 ? [X(HW - LOGD), ly0] : [X(-HW + LOGD), ly1], bb: XY = s > 0 ? [X(HW - LOGD), ly1] : [X(-HW + LOGD), ly0]
    for (let i = 0; i < 5; i++) {
      const c = (LL * (i + 0.5)) / 5
      archOn(win, ba, bb, c, 1.0, z(8.6), z(12.2), 0.05, 6)
      if (D && ground([xf, ly0 + c]) < z(1)) rectOn(win, ba, bb, c, 1.0, z(1.5), z(6.0), 0.05)
    }
  })
  const back: [XY, XY] = [[X(HW), YR], [X(-HW), YR]]
  for (let k = 0; k < 10; k++) sideBay(back[0], back[1], 2 + (2 * HW - 4) * ((k + 0.5) / 10), 'plain')
  // The main body's front above the low wings.
  mirror((s) => {
    const a: XY = s > 0 ? [X(PX1), YB] : [X(-HW), YB], b: XY = s > 0 ? [X(HW), YB] : [X(-PX1), YB]
    archOn(trim, a, b, (HW - PX1) / 2, 1.35, z(8.6), z(12.2), 0.03, 8)
    archOn(win, a, b, (HW - PX1) / 2, 1.1, z(8.8), z(12.2), 0.07, 8)
    if (D) rectOn(win, a, b, (HW - PX1) / 2, 0.8, z(14.4), z(15.6), 0.06)
  })

  // ── The auditorium's drum and dome (t3, t4, t6). ──
  const DC: XY = [X(-0.2), -0.8], DR = 13.0, DN = D ? 30 : 20
  const drum = circle(DC, DR, DN, Math.PI / DN)
  smoothWall(sand, drum, z(18.0), z(24.2))
  lathe(trim, DC[0], DC[1], [[DR, z(24.2)], [DR + 0.5, z(24.45)], [DR + 0.5, z(24.9)], [DR - 0.2, z(25.0)]], DN)
  if (D) lathe(trim, DC[0], DC[1], [[DR, z(20.6)], [DR + 0.25, z(20.75)], [DR + 0.25, z(21.0)], [DR, z(21.1)]], DN) // the sill course
  for (let k = 0; k < 10; k++) {
    const t = ((k + 0.5) / 10) * Math.PI * 2
    const a: XY = [DC[0] + DR * Math.cos(t - 0.09), DC[1] + DR * Math.sin(t - 0.09)]
    const b: XY = [DC[0] + DR * Math.cos(t + 0.09), DC[1] + DR * Math.sin(t + 0.09)]
    const c = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
    discOn(trim, a, b, c, z(22.5), 1.2, 0.08, D ? 14 : 8)
    discOn(win, a, b, c, z(22.5), 0.9, 0.14, D ? 14 : 8)
    // the pilaster between two windows
    const tp = (k / 10) * Math.PI * 2, pc: XY = [DC[0] + (DR + 0.2) * Math.cos(tp), DC[1] + (DR + 0.2) * Math.sin(tp)]
    obox(sand, pc, [-Math.sin(tp), Math.cos(tp)], 0.45, 0.3, z(18.7), z(24.2), false)
  }
  // The dome: a dark copper band at its foot, then the shallow ribbed shell.
  const dome: XY[] = []
  for (let k = 0; k <= 6; k++) {
    const t = (k / 6) * (Math.PI / 2) * 0.86
    dome.push([(DR - 0.2) * Math.cos(t), z(25.6) + 7.2 * Math.sin(t)])
  }
  dome.push([2.3, z(32.8)])
  lathe(bronze, DC[0], DC[1], [[DR + 0.05, z(25.0)], [DR - 0.1, z(25.6)]], DN)
  lathe(copper, DC[0], DC[1], dome, DN)
  domeRibs(copper, DC, D ? dome.slice(0, -1) : dome.filter((_, i) => i % 2 === 0), D ? 20 : 10, D ? 0.22 : 0.45, D ? 0.16 : 0.25, Math.PI / 20)
  // The lantern (t6): a ring of arched openings under a cornice, a ribbed cap, a finial.
  const LN = D ? 12 : 8
  const lan = circle(DC, 2.2, LN)
  smoothWall(trim, lan, z(32.7), z(34.6))
  lan.forEach((_, i) => {
    const a = lan[(i + 1) % lan.length], b = lan[i]
    archOn(win, a, b, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 0.32, z(33.1), z(33.9), 0.05, 4)
  })
  const cap: XY[] = [[2.55, z(34.6)], [2.55, z(34.9)], [2.1, z(35.3)], [1.2, z(35.9)], [0.4, z(36.2)]]
  lathe(copper, DC[0], DC[1], cap, LN)
  if (D) domeRibs(copper, DC, cap.slice(1), LN, 0.08, 0.08)
  finial(bronze, DC, z(36.2), 1.6, 0.4, 8)

  // ── The stage house: an attic storey over the side roofs, urns, the long gabled copper roof (t4, t8). ──
  const SX = 15.6, SY0 = 11.4, SY1 = 36.9
  const stage = rect(X(-SX), SY0, X(SX), SY1)
  wall(sand, stage, z(18.0), z(24.0))
  cornice(trim, stage, z(23.4), 0.6, 0.35, null)
  gable(copper, sand, X(-SX), SY0, X(SX), SY1, z(24.0), z(29.8), true, 0.4)
  mirror((s) => {
    const a: XY = s > 0 ? [X(SX), SY0] : [X(-SX), SY1], b: XY = s > 0 ? [X(SX), SY1] : [X(-SX), SY0]
    if (D) for (let k = 0; k < 6; k++) rectOn(win, a, b, (SY1 - SY0) * ((k + 0.5) / 6), 0.6, z(21.9), z(23.0), 0.06)
    if (D) for (let k = 0; k <= 6; k++) {
      const y = SY0 + 0.4 + (SY1 - SY0 - 0.8) * (k / 6)
      urn(trim, [X(s * (SX + 0.1)), y], z(24.0))
    }
  })
  for (const y of [SY0, SY1]) {
    finial(trim, [X(0), y], z(29.6), 2.6, 0.7, D ? 10 : 5) // the gable's crowning ornament
    for (const x of [-SX, SX]) bk(sand, trim, X(x) - 0.6, y - 0.6, X(x) + 0.6, y + 0.6, z(23.4), z(25.4), 0.15) // corner pedestals
  }
  if (D) mirror((s) => discOn(trim, s > 0 ? [X(-SX), SY0] : [X(SX), SY1], s > 0 ? [X(SX), SY0] : [X(-SX), SY1], SX, z(26.0), 1.2, 0.06, D ? 12 : 6)) // the gables' oculi

  // ── The grand stair across the front (t1, t5): five broad steps, with the two lamp standards. ──
  const steps = 5
  for (let k = 0; k < steps; k++) {
    const y0 = YP - 5.0 + k * 0.9, h = Math.max(0.3, z(0) - 2.3 + ((k + 1) * 2.3) / steps)
    bk(sand, trim, X(-HW + 0.5), y0, X(HW - 0.5), YP + 0.05, 0, h, 0.05)
  }
  mirror((s) => lampStandard(bronze, lamp, [X(s * 19.6), YP - 5.6], Math.max(0, ground([X(s * 19.6), YP - 5.6])), D))

  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : p[1] < YB ? 0.95 : 0.55)
  return [
    { part: sand, material: { ...finish('theatro-sandstone', 0xd6c8ad), floodlight: flood } },
    { part: trim, material: { ...PALETTE.trim, floodlight: flood } },
    { part: copper, material: PALETTE.copper },
    { part: win, material: PALETTE.window },
    { part: bronze, material: finish('theatro-bronze', 0x5a6259) },
    { part: lamp, material: finish('lamp-theatro', 0xe8e2cf) },
  ]
}

/** A standing bronze figure: a tapered octagonal body and a head. */
export function figure(p: Part, cx: number, cy: number, z0: number, r: number, h: number) {
  const b = circle([cx, cy], r, 8), t = circle([cx, cy], r * 0.6, 8)
  p.loft([at(b, z0), at(t, z0 + h * 0.82)])
  lathe(p, cx, cy, [[r * 0.6, z0 + h * 0.82], [r * 0.45, z0 + h * 0.86], [r * 0.5, z0 + h * 0.93], [0, z0 + h]], 8)
}

/** A seated figure facing -y (k scales it): a lap block, a leaning torso and a head. */
function seated(p: Part, cx: number, cy: number, z0: number, k: number) {
  bk(p, p, cx - 0.55 * k, cy - 0.75 * k, cx + 0.55 * k, cy + 0.45 * k, z0, z0 + 0.8 * k, 0.12 * k) // seat and lap
  const t0 = circle([cx, cy + 0.15 * k], 0.48 * k, 8), t1 = circle([cx, cy + 0.05 * k], 0.36 * k, 8)
  p.loft([at(t0, z0 + 0.8 * k), at(t1, z0 + 1.9 * k)])
  globe(p, [cx, cy + 0.02 * k], z0 + 2.15 * k, 0.26 * k, 5, 2)
}

/**
 * A statue group on a pavilion (t1, t11): a pedestal, a tall standing
 * figure with its right arm raised high (holding a lyre over MVSICA, a
 * torch over DRAMA), and two seated figures leaning out at its feet.
 */
function statueGroup(bronze: Part, stone: Part, cx: number, cy: number, z0: number, side: 1 | -1) {
  bk(stone, stone, cx - 1.8, cy - 1.4, cx + 1.8, cy + 1.4, z0 - 1.1, z0, 0.15)
  // the standing figure: a robe flaring to the base, torso, shoulders, head
  const r = 0.75
  bronze.loft([at(circle([cx, cy], r, 8), z0), at(circle([cx, cy], r * 0.62, 8), z0 + 2.8), at(circle([cx, cy], r * 0.7, 8), z0 + 3.6)])
  capPoly(bronze, circle([cx, cy], r * 0.7, 8), z0 + 3.6, true)
  globe(bronze, [cx, cy], z0 + 4.0, 0.32, 6, 3)
  // the raised arm, up and a little out, with what it holds
  const ax = cx + side * 0.45
  obox(bronze, [ax + side * 0.15, cy], [1, 0], 0.16, 0.16, z0 + 3.4, z0 + 5.6)
  if (side < 0) bk(bronze, bronze, ax + side * 0.15 - 0.4, cy - 0.12, ax + side * 0.15 + 0.4, cy + 0.12, z0 + 5.6, z0 + 6.4, 0.06) // the lyre
  else finial(bronze, [ax + side * 0.15, cy], z0 + 5.6, 0.9, 0.22, 6) // the torch
  // the other arm, down at the side
  obox(bronze, [cx - side * 0.62, cy], [1, 0], 0.14, 0.16, z0 + 2.2, z0 + 3.5)
  // the seated figures, one each side, turned out
  for (const dx of [-1.15, 1.15]) {
    seated(bronze, cx + dx, cy - 0.2, z0, 0.95)
    if (!FINE) continue
    // in the detail model each holds out what it carries (s01): a forearm and a mask or a book
    const ox = cx + dx + Math.sign(dx) * 0.35
    obox(bronze, [ox, cy - 0.75], [0, 1], 0.4, 0.12, z0 + 1.35, z0 + 1.6)
    if (side > 0) globe(bronze, [ox, cy - 1.2], z0 + 1.75, 0.26, 6, 3) // a mask
    else bk(bronze, bronze, ox - 0.25, cy - 1.3, ox + 0.25, cy - 1.1, z0 + 1.5, z0 + 2.1, 0.04) // a book
  }
}

/** A balustrade drawn as one solid band under its coping (the low model's balustrades). */
function solidRail(p: Part, a: XY, b: XY, z0: number, z1: number, t = 0.4) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 0.5) return
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const zc = z1 - Math.min(0.2, (z1 - z0) * 0.2)
  obox(p, m, u, L / 2, t / 2, z0, zc, false)
  obox(p, m, u, L / 2 + 0.05, t / 2 + 0.06, zc, z1)
}

/** Modillion brackets under a cornice at `zt`, round a counter-clockwise ring, about every `step` m. */
function brackets(p: Part, ring: XY[], zt: number, step = 1.3) {
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 1.5) return
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
    const k = Math.floor((L - 0.8) / step)
    for (let j = 0; j <= k; j++) {
      const t = (L - k * step) / 2 + j * step
      obox(p, [a[0] + u[0] * t + n[0] * 0.2, a[1] + u[1] * t + n[1] * 0.2], u, 0.15, 0.2, zt - 0.55, zt, false)
    }
  })
}

/** An urn on a small pedestal along a cornice (t8). */
function urn(p: Part, c: XY, z0: number) {
  bk(p, p, c[0] - 0.35, c[1] - 0.35, c[0] + 0.35, c[1] + 0.35, z0, z0 + 0.5, 0.05)
  lathe(p, c[0], c[1], [[0.2, z0 + 0.5], [0.42, z0 + 0.85], [0.35, z0 + 1.15], [0.18, z0 + 1.3], [0.05, z0 + 1.55], [0, z0 + 1.6]], 8)
}

/**
 * One of the two great lamp standards at the stair's ends (t1, t11): a
 * pedestal, a fluted column, a crown of globes on curled arms round a
 * taller top globe, all in dark bronze-green paint, the globes lit.
 */
function lampStandard(post: Part, lamp: Part, c: XY, g: number, D: boolean) {
  bk(post, post, c[0] - 0.75, c[1] - 0.75, c[0] + 0.75, c[1] + 0.75, g, g + 1.6, 0.12)
  lathe(post, c[0], c[1], [[0.55, g + 1.6], [0.3, g + 2.3], [0.24, g + 4.5], [0.17, g + 11.0], [0.3, g + 11.3], [0.13, g + 11.7], [0.13, g + 12.7]], D ? 10 : 6)
  const n = D ? 6 : 4
  for (let k = 0; k < n; k++) {
    const t = (k / n) * Math.PI * 2 + Math.PI / 4, u: XY = [Math.cos(t), Math.sin(t)]
    const e: XY = [c[0] + u[0] * 0.95, c[1] + u[1] * 0.95]
    obox(post, [c[0] + u[0] * 0.5, c[1] + u[1] * 0.5], u, 0.48, 0.07, g + 11.15, g + 11.3, true)
    globe(lamp, e, g + 11.8, 0.36, D ? 8 : 5, D ? 4 : 3)
  }
  globe(lamp, c, g + 13.1, 0.45, D ? 8 : 5, D ? 4 : 3)
}

if (import.meta.main) await saveLods(ID, NAME, build(false), build(true), { anchor: ANCHOR, bearing: BEARING }, 6500)
