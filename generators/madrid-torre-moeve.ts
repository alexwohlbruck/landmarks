/**
 * Torre Moeve (Torre Cepsa, built as Torre Caja Madrid), Cuatro Torres
 * Business Area, Madrid: original procedural geometry, CC0-1.0.
 * bun generators/madrid-torre-moeve.ts
 *
 * Writes models/madrid-torre-moeve.glb and the detail model
 * models/madrid-torre-moeve.detail.glb, and exports the small helpers the
 * other madrid- generators of this batch use (`saveLods`, `box`, `bandRows`).
 *
 * Foster + Partners, 2008; 248.3 m, the tallest building in Spain.
 * Identity, in order (with the photo that shows it):
 *  1. the open void at the top, 19 m tall and the width of the building,
 *     framed by the two cores and the deep crown beam over it (Alvy,
 *     "vista desde la planta 50"; jl.cernadas 2356);
 *  2. the two light, metal-clad cores standing proud at the narrow ends,
 *     running unbroken from the ground to the crown (Ramirez de Gea; Alvy
 *     3990409087, 3991158400);
 *  3. the dark glass office floors between them in three blocks of about
 *     twelve floors, each hung below a recessed dark plant floor (Alvy
 *     3990409087, 3991158400; Zaqarbal 1458504819 under construction);
 *  4. the glazed lobby, set back under the lowest block between the cores
 *     (Ramirez de Gea).
 *
 * Frame: built turned to the plan, BEARING 11.55 (the long faces of OSM
 * way/188396764 run 11.55 degrees off east-west): x across, from core to
 * core; y along the narrow axis, +y the face to the north-north-west
 * (towards Torre PwC); z up; metres. Origin = the area centroid of
 * way/188396764 (40.4757163, -3.6877514).
 *
 * Evidence
 * - OSM (ODbL), all tagged from Catastro: way/188396764 (outline, 248.3 m,
 *   53 levels) and its parts. In this frame: the cores way/188396759 and
 *   way/188396760, x +-13.3..+-26.6, y +-11.7, to 248.3, with a dark strip
 *   (way/967391765, way/967391767) set in their outer faces, y +-7.2; the
 *   centre way/307854521, x +-13.6, y +-11, to 220; the inner floors
 *   way/188396761 and way/967391764, y +-11..+-18.8, from 15.3 to 220; the
 *   three hung blocks way/967391758..967391763, y +-18.7..+-21.4 with
 *   returns to the cores at x +-14.4..+-16.3, at 25.6-81.9, 92.1-153.5 and
 *   163.7-220; the beam way/967391766 at 239-240.4 and the crown
 *   way/188396763 at 240.4-248.3.
 * - Published: 248.3 m, 45 floors, Foster + Partners with Gamuza, 2008
 *   (OSM tags; CTBUH lists 250 m). Not re-checked against Wikipedia: its
 *   servers refused this session's requests.
 * - Photos (Flickr via Openverse, all EVIDENCE):
 *   - "Torre Cepsa Madrid.", Ramirez de Gea, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/28470120@N05/49158686652 : a core's
 *     corner from the ground, its panel grid, the recessed lobby;
 *   - untitled and "Torre Cepsa", Noel Feans, CC BY 2.0,
 *     https://www.flickr.com/photos/37563893@N00/27115425619 and
 *     /39402647701 : the office face at night, lit in horizontal lines;
 *   - "Skyline de Madrid", Nor_Photo, CC0,
 *     https://www.flickr.com/photos/193758069@N08/51651280261 ;
 *   - "Torre Caja Madrid, vista desde la planta 50 de la Torre Sacyr
 *     Vallehermoso", Alvy, CC BY 2.0,
 *     https://www.flickr.com/photos/48600106280@N01 : the void and the
 *     crown beam from level, the top block's banded glass;
 *   - "Torre Caja Madrid (CTBA) 01", Zaqarbal, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/44949176@N00/1458504819 : the
 *     structure, the three blocks and their plant floors;
 *   - "Torre Caja Madrid", Alvy, CC BY 2.0,
 *     https://www.flickr.com/photos/48600106280@N01/3990409087 and
 *     /3991158400 : the core against the office blocks, the dark plant
 *     floor between blocks;
 *   - "2356-Cuatro Torres (Madrid)", jl.cernadas, CC BY 2.0,
 *     https://www.flickr.com/photos/38035878@N07/6354076751 : the whole
 *     tower from Castellana.
 *   No look-only source shaped the model. No commercial imagery, no 3D
 *   tiles, no lidar.
 *
 * Numbers: every height and the plan are OSM's (Catastro, measured).
 * Estimated: the bands of the curtain wall, three floors each (the real
 * floors are about 4.3 m); the lobby's depth behind the cores' line.
 * Colours from the daylight photos, pulled to the palette's lightness: the
 * cores a pale silver grey, the office glass the palette's window slate,
 * the plant floors and spandrels charcoal.
 *
 * Night: the office floors glow (`window`); the cores and the crown stay
 * unlit; the lobby is `entrance`. The tower's colour-changing LED lines are
 * left out (they change, and no material can carry them).
 *
 * Doubts: the strip in each core's outer face is tagged black metal; the
 * photos show it only as a shallow recess in the panel grid, drawn so.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { block, cap, rect, walls, type XY } from './chi-aon-center'

// ---------------------------------------------------------------------------
// Helpers shared by the madrid- generators of this batch.

export type Layer = { part: Part; material: Swatch | MaterialSpec }

/** A plain rectangular box with a bevelled top edge. */
export function box(wall: Part, top: Part | null, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, bevel = 0) {
  return block(wall, top, rect(x0, y0, x1, y1), z0, z1, bevel)
}

/** Storey groups between z0 and z1, `per` floors of `floor` m each, leaving `gap` of spandrel. */
export function bandRows(z0: number, z1: number, floor: number, per: number, gap: number): [number, number][] {
  const n = Math.max(1, Math.round((z1 - z0) / (floor * per)))
  const h = (z1 - z0) / n
  return Array.from({ length: n }, (_, i) => [z0 + i * h + gap / 2, z0 + (i + 1) * h - gap / 2] as [number, number])
}

/** Write the low and the detail GLB for one model, checking both budgets. */
export async function saveLods(id: string, name: string, extras: Record<string, unknown>, low: Layer[], detail: Layer[] | null, lowMax = 5000) {
  const write = async (file: string, layers: Layer[], maxTri: number, maxBytes: number) => {
    const used = layers.filter((l) => l.part.triangles > 0)
    if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
    const triangles = used.reduce((s, l) => s + l.part.triangles, 0)
    const glb = writeGlb(name, used as any, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', ...extras })
    if (triangles > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
    const out = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
  }
  await write(`${id}.glb`, low, lowMax, 250_000)
  if (detail) await write(`${id}.detail.glb`, detail, 40_000, 1_536_000)
}

/** Window panels on one vertical face of an axis-aligned box: the face at x = c (`axis` 'x') or y = c. */
export function facePanels(p: Part, axis: 'x' | 'y', c: number, out: 1 | -1, s0: number, s1: number, rowsZ: [number, number][], cols: [number, number][] = [[s0, s1]], off = 0.05) {
  for (const [z0, z1] of rowsZ) for (const [a, b] of cols) {
    const u0 = Math.max(a, s0), u1 = Math.min(b, s1)
    if (u1 <= u0) continue
    const k = c + out * off
    const P = (s: number, z: number): V3 => (axis === 'x' ? [k, s, z] : [s, k, z])
    // counter-clockwise seen from outside
    if ((axis === 'x') === (out > 0)) p.quad(P(u0, z0), P(u1, z0), P(u1, z1), P(u0, z1))
    else p.quad(P(u1, z0), P(u0, z0), P(u0, z1), P(u1, z1))
  }
}

// ---------------------------------------------------------------------------
// Torre Moeve

/** Cut the two outer corners of a core's ring (the ones at its far x) by 0.4 m. */
function chamferOuter(r: XY[], s: number): XY[] {
  const far = Math.max(...r.map((p) => s * p[0]))
  return r.flatMap((p, i): XY[] => {
    if (s * p[0] < far - 1e-6 || Math.abs(Math.abs(p[1]) - CORE_Y) > 1e-6) return [p]
    const prev = r[(i - 1 + r.length) % r.length], next = r[(i + 1) % r.length]
    const toward = (q: XY): XY => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [p[0] + dx / l * 0.4, p[1] + dy / l * 0.4] }
    return [toward(prev), toward(next)]
  })
}

const BEARING = 11.55
const TOP = 248.3, VOID0 = 220, BEAM0 = 239
const CORE_X0 = 13.3, CORE_X1 = 26.6, CORE_Y = 11.7
const BLOCKS: [number, number][] = [[25.6, 81.9], [92.1, 153.5], [163.7, 220]]
const OUT_Y = 21.4, IN_Y = 18.8, WING_X = 16.3

function build(detail: boolean): Layer[] {
  const core = new Part(), glass = new Part(), band = new Part(), roof = new Part(), lobby = new Part()

  // --- the two cores, ground to crown, with the shallow strip in their outer faces
  for (const s of [1, -1]) {
    const x0 = s > 0 ? CORE_X0 : -CORE_X1, x1 = s > 0 ? CORE_X1 : -CORE_X0
    // the outer face's middle third is set 0.5 m back, a groove in the cladding
    const xo = s * CORE_X1, xg = s * (CORE_X1 - 0.5)
    const ring: XY[] = s > 0
      ? [[x0, -CORE_Y], [x1, -CORE_Y], [x1, -7.2], [xg, -7.2], [xg, 7.2], [x1, 7.2], [x1, CORE_Y], [x0, CORE_Y]]
      : [[x0, -CORE_Y], [x1, -CORE_Y], [x1, CORE_Y], [x0, CORE_Y], [x0, 7.2], [xg, 7.2], [xg, -7.2], [x0, -7.2]]
    walls(core, chamferOuter(ring, s), 0, TOP)
    if (detail) {
      // the cladding's panel joints, every 4.4 m up and in bays across, as pale lines
      for (let z = 4.4; z < TOP - 1; z += 4.4) {
        for (const [axis, c, o, a, b] of [['x', xo, s, -CORE_Y, -7.2], ['x', xo, s, 7.2, CORE_Y], ['y', CORE_Y, 1, x0, x1], ['y', -CORE_Y, -1, x0, x1]] as const)
          facePanels(roof, axis as 'x' | 'y', c, o as 1 | -1, a, b, [[z - 0.12, z + 0.12]], undefined, 0.06)
      }
    }
  }
  // the crown beam and the slab under it, spanning core to core, flush with them
  box(core, null, -CORE_X0, -CORE_Y, CORE_X0, CORE_Y, BEAM0, TOP, 0)
  // one top over cores and crown, bevelled at the edge
  cap(roof, rect(-CORE_X1 + 0.4, -CORE_Y, CORE_X1 - 0.4, CORE_Y), TOP)

  // --- the office floors: the inner body and the three hung blocks
  // the centre between the cores, from the ground: glazed lobby up to 15.3
  box(lobby, null, -CORE_X0, -11, CORE_X0, 11, 0, 15.3, 0)
  // inner floors, recessed behind the blocks; visible in the plant floors
  box(band, null, -14.3, -IN_Y, 14.3, IN_Y, 15.3, VOID0, 0)
  // the blocks: a front slab on each long face, with returns to the cores
  for (const sy of [1, -1]) {
    for (const [z0, z1] of BLOCKS) {
      const y0 = sy > 0 ? 10.9 : -OUT_Y, y1 = sy > 0 ? OUT_Y : -10.9
      box(band, null, -WING_X, y0, WING_X, y1, z0, z1, 0)
      // glass: bands of three floors with a dark spandrel between
      const rowsZ = detail ? bandRows(z0 + 0.4, z1 - 1.2, 4.3, 1, 0.9) : bandRows(z0 + 0.4, z1 - 1.2, 4.3, 3, 1.2)
      facePanels(glass, 'y', sy * OUT_Y, sy as 1 | -1, -WING_X + 0.35, WING_X - 0.35, rowsZ)
      // the returns' end faces, toward the cores' corners
      for (const sx of [1, -1]) {
        const ya = sy > 0 ? CORE_Y + 0.2 : -OUT_Y + 0.35, yb = sy > 0 ? OUT_Y - 0.35 : -CORE_Y - 0.2
        facePanels(glass, 'x', sx * WING_X, sx as 1 | -1, ya, yb, rowsZ)
      }
      // each block's roof shows at its top only in the plant-floor recess
      cap(roof, rect(-WING_X, y0, WING_X, y1), z1)
    }
  }
  // the top of the office floors, inside the void: a grey roof
  cap(roof, rect(-CORE_X0, -OUT_Y, CORE_X0, OUT_Y), VOID0 + 0.01)
  // the lobby's glazing on the long faces, between the cores
  for (const sy of [1, -1]) facePanels(lobby, 'y', sy * 11, sy as 1 | -1, -CORE_X0 + 0.5, CORE_X0 - 0.5, [[0.3, 14.6]], undefined, 0.05)

  return [
    { part: core, material: finish('moeve-cladding', 0xdcdedd) },
    { part: glass, material: PALETTE.window },
    { part: band, material: finish('moeve-plant', 0x50575f) },
    { part: roof, material: PALETTE.roof },
    { part: lobby, material: PALETTE.entrance },
  ]
}

if (import.meta.main) {
  await saveLods('madrid-torre-moeve', 'Torre Moeve', { anchor: [40.4757163, -3.6877514], bearing: BEARING, height: TOP }, build(false), build(true))
}
