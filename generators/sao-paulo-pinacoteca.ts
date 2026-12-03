/**
 * Pinacoteca do Estado de São Paulo — procedural, CC0-1.0, no textures.
 * bun generators/sao-paulo-pinacoteca.ts
 *
 * Frame: x across the building (model west faces the Jardim da Luz, model
 * east Avenida Tiradentes), y along it (model south faces Praça da Luz and
 * the station), z up, metres. Placed at bearing 16.5°. Anchor -46.633915,
 * -23.534289, the centre of the OSM outline way/231110974 (height 20.1 m,
 * Prefeitura survey), so the plan reads symmetric about y = 0.
 *
 * Ramos de Azevedo and Domiciano Rossi's Liceu de Artes e Ofícios (1900),
 * left in bare brick when its dome was never built; three storeys round two
 * inner courts and a central hall, which Paulo Mendes da Rocha roofed in
 * steel and glass in 1998 (pt.wikipedia). From the outline in this frame:
 * - a 50 x 77 m block, x -26.6..23.2, y -38.3..38.6;
 * - corner pavilions about 10 x 12 m proud by ~0.8 m, a little taller, with
 *   rusticated ground storeys and brick pilasters (p2, p6);
 * - the garden (west) front's central loggia, x -28.9..-26.6, y -14..14:
 *   two tiers of PAIRED brick columns (six pairs) with pale stone
 *   balustrades, pale walls behind, a brick pediment over the central door
 *   and a double stair down to the garden (p2). The old model had single
 *   stone columns;
 * - the Praça da Luz (south) front: a three-bay loggia of paired columns in
 *   the wall's plane over the entrance, reached by a double stair with
 *   balustrades and urns, the porch under a pediment (p6, p8);
 * - the Avenida Tiradentes (east) front's central pavilion, x 23.2..29.3,
 *   y -12.5..13, the original entrance under the planned dome.
 * Heights: 20.1 m to the parapet (OSM); a basement storey and two tall
 * storeys, cornice at 18.3 m, read off p2 against that height. Roofs: red
 * tile hips over the ranges round the courts, rising about 3 m behind the
 * parapet (p6, from above), and glass over the courts and the central hall.
 * The old model drew a flat grey roof. The east pavilion's attic is
 * ESTIMATED.
 *
 * Colours from p2, p5 and p6: warm red-brown brick everywhere (columns too)
 * with darker brick bands and cornices, pale stone balustrades, white
 * window frames and loggia walls, red tile roofs, glass court roofs. Night:
 * the brick is lit from the garden and the street.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p2 Pinacoteca de São Paulo, Brazil.jpg — Wilfredor, CC BY-SA 4.0 (garden front)
 *  p1 Pinacoteca de São Paulo 6.jpg — Wilfredor, CC0 (inner court)
 *  p4 Pinacoteca do Estado de São Paulo (Lado oposto).jpg — Boaventuravinicius, CC BY-SA 4.0
 *  p5 2023-01-07 Pinacoteca do Estado de São Paulo.jpg — Eugenio Hansen, OFS, CC BY-SA 4.0
 *  p6 Pinacoteca do Estado de São Paulo 2026.jpg — Pedu0303, CC0 (south front and roofs, from above)
 *  p8 2018-12-06 - Pinacoteca de São Paulo - 01.jpg — Oleg Yunakov, CC BY-SA 4.0 (entrance porch)
 * Look-only sources: none. Doubts: no photo of the east (Avenida Tiradentes)
 * front was found under an open licence, so its pavilion follows the OSM
 * outline and the garden front's language; the hip roofs' ridges and the
 * court roofs are placed from the plan and p6, not measured.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, cylinder, faces, fblock, fgable, finishModel, fpanel, hip, ledge, parapet as parapetWall, rect, type Face, type Rect } from './sao-paulo-luz-kit'

const brick = new Part(), band = new Part(), stone = new Part(), win = new Part(), tile = new Part(), glass = new Part()

const TOP = 18.3 // cornice
const PARAPET = 20.1
const flen = (f: Face) => Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])

/** A window with its white frame: frame panel, then the glass a little prouder. */
function framed(f: Face, s: number, w: number, z0: number, z1: number, d = 0.05) {
  fpanel(stone, f, s - w / 2 - 0.22, s + w / 2 + 0.22, z0 - 0.22, z1 + 0.3, d)
  fpanel(win, f, s - w / 2, s + w / 2, z0, z1, d + 0.04)
}
/** A bay: a small basement window and the two tall storeys' windows, centred at s. */
function bay(f: Face, s: number, basement = true) {
  if (basement) fpanel(win, f, s - 0.6, s + 0.6, 0.7, 1.9, 0.06)
  framed(f, s, 1.5, 3.8, 8.4)
  framed(f, s, 1.4, 10.9, 15.4)
  fblock(band, f, s - 1.1, s + 1.1, 15.7, 16.2, 0, 0.18) // lintel hood
}
function bays(f: Face, s0: number, s1: number, n: number, basement = true) {
  const pitch = (s1 - s0) / n
  for (let i = 0; i < n; i++) bay(f, s0 + pitch * (i + 0.5), basement)
}
/** Ledges round a block: basement band, sill band, cornice and parapet with recessed panels. */
function bands(r: Rect, top = TOP, parapet = PARAPET) {
  ledge(band, r, 2.6, 0.2, 0.4)
  ledge(band, r, 9.5, 0.25, 0.5)
  ledge(band, r, top - 1.0, 0.35, 0.5)
  ledge(band, r, top - 0.5, 0.7, 0.5)
  parapetWall(brick, rect(r.x0 + 0.1, r.x1 - 0.1, r.y0 + 0.1, r.y1 - 0.1), top, parapet)
  ledge(band, rect(r.x0 + 0.1, r.x1 - 0.1, r.y0 + 0.1, r.y1 - 0.1), parapet - 0.3, 0.15, 0.3)
}
/** The parapet's recessed panels on a face. */
function panels(f: Face, s0: number, s1: number, top = TOP, parapet = PARAPET) {
  const n = Math.max(1, Math.round((s1 - s0) / 3.2)), pitch = (s1 - s0) / n
  for (let i = 0; i < n; i++) fpanel(band, f, s0 + pitch * i + 0.5, s0 + pitch * (i + 1) - 0.5, top + 0.35, parapet - 0.55, 0.11)
}

// Core block.
const core = rect(-26.6, 23.2, -38.3, 38.6)
box(brick, core, 0, TOP, { top: false })
bands(core)
{
  const F = faces(core)
  // Long fronts between the corner pavilions (s from each face's start); the loggia and the east pavilion are drawn on their own.
  bays(F.w, 12.2, 24.6, 3); bays(F.w, 53, 65, 3)
  bays(F.e, 12.2, 25.2, 3); bays(F.e, 51.6, 64.7, 3)
  for (const f of [F.w, F.e]) { panels(f, 12.2, 25); panels(f, 52, 65) }
  bays(F.n, 11, 38.8, 6)
  panels(F.n, 11, 38.8)
  // South front: two bays either side of the three-bay loggia.
  bays(F.s, 11, 19.2, 2); bays(F.s, 30.6, 38.8, 2)
  panels(F.s, 11, 38.8)
}

// Corner pavilions, a little proud and a little taller, with rusticated ground storeys and corner pilasters.
for (const [x0, x1] of [[-27.4, -16.6], [12.8, 24.0]]) for (const [y0, y1] of [[-39.2, -26.9], [27.0, 39.4]]) {
  const r = rect(x0, x1, y0, y1)
  box(brick, r, 0, TOP + 0.6, { top: false })
  bands(r, TOP + 0.6, PARAPET + 0.9)
  const F = faces(r)
  for (const f of [F.n, F.s, F.e, F.w]) {
    const L = flen(f)
    bays(f, L / 2 - 3.4, L / 2 + 3.4, 2)
    for (const s of [0.55, L - 0.55]) fblock(band, f, s - 0.55, s + 0.55, 2.6, TOP - 1.0, 0, 0.22, { top: false })
    for (const z of [3.4, 5.0, 6.6, 8.2]) fpanel(band, f, 1.1, L - 1.1, z, z + 0.18, 0.04) // rustication joints
    panels(f, 1.0, L - 1.0, TOP + 0.6, PARAPET + 0.9)
  }
  tile.cap([[x0 + 0.5, y0 + 0.5, PARAPET], [x1 - 0.5, y0 + 0.5, PARAPET], [x1 - 0.5, y1 - 0.5, PARAPET], [x0 + 0.5, y1 - 0.5, PARAPET]], true)
  hip(tile, rect(x0 + 0.5, x1 - 0.5, y0 + 0.5, y1 - 0.5), PARAPET, 2.6)
}

// Red tile hips over the ranges round the two courts (p6), glass over the courts and the central hall.
{
  const z = PARAPET - 1.0, H = 3.0
  for (const r of [rect(-26.4, -14, -27, 27), rect(10.5, 23.0, -27, 27), rect(-16.6, 12.8, -38.1, -28), rect(-16.6, 12.8, 28, 38.4), rect(-14, 10.5, -9, 9)]) hip(tile, r, z, H)
  for (const r of [rect(-14, 10.5, -28, -9), rect(-14, 10.5, 9, 28)]) {
    box(brick, r, z - 0.6, z + 0.2, { top: false })
    box(glass, rect(r.x0 + 0.2, r.x1 - 0.2, r.y0 + 0.2, r.y1 - 0.2), z + 0.2, z + 0.6)
  }
  box(glass, rect(-7.1, 3.6, -5.4, 5.4), z + H - 0.6, z + H + 0.4)
}

/**
 * A two-tier loggia of paired brick columns, on the face f from s0 to s1
 * with n bays: entablatures, stone balustrades, pale walls behind with a
 * door or window per bay. `d` is how far the columns stand out.
 */
function loggia(f: Face, s0: number, s1: number, n: number, z0: number, d: number) {
  const pitch = (s1 - s0) / n
  const at = (s: number, dd: number): [number, number] => {
    const L = flen(f), ux = (f.b[0] - f.a[0]) / L, uy = (f.b[1] - f.a[1]) / L
    return [f.a[0] + ux * s + uy * dd, f.a[1] + uy * s - ux * dd]
  }
  for (let i = 0; i < n; i++) {
    const s = s0 + pitch * (i + 0.5)
    fpanel(stone, f, s - pitch / 2 + 0.5, s + pitch / 2 - 0.5, z0, 8.6, 0.03)
    fpanel(stone, f, s - pitch / 2 + 0.5, s + pitch / 2 - 0.5, 9.6, 16.8, 0.03)
    fpanel(win, f, s - 0.85, s + 0.85, z0, z0 + 4.4, 0.07)
    fpanel(win, f, s - 0.8, s + 0.8, 10.6, 14.8, 0.07)
    // balustrades between the column pairs
    fblock(stone, f, s - pitch / 2 + 0.75, s + pitch / 2 - 0.75, 9.6, 10.6, d - 0.6, d - 0.3)
    if (i !== Math.floor(n / 2)) fblock(stone, f, s - pitch / 2 + 0.75, s + pitch / 2 - 0.75, z0, z0 + 1.0, d - 0.6, d - 0.3)
  }
  for (let i = 0; i <= n; i++) for (const e of [-0.42, 0.42]) {
    const [x, y] = at(s0 + pitch * i + e, d - 0.45)
    cylinder(brick, x, y, 0.3, z0, 8.4, 8)
    cylinder(brick, x, y, 0.27, 9.6, 16.6, 8)
    box(band, rect(x - 0.38, x + 0.38, y - 0.38, y + 0.38), 8.3, 8.6)
    box(band, rect(x - 0.36, x + 0.36, y - 0.36, y + 0.36), 16.5, 16.8)
  }
  fblock(band, f, s0, s1, 8.6, 9.6, 0, d, { bottom: true })
  fblock(band, f, s0, s1, 16.8, 17.3, 0, d, { bottom: true })
}

// Garden front: the proud two-tier loggia, its pediment and the double stair (p2).
{
  const x0 = -28.9, x1 = -26.6, y0 = -14.2, y1 = 13.8
  const r = rect(x0, x1, y0, y1)
  box(brick, rect(x0, x1, y0, y1), 0, 1.8, { bottom: false })
  box(brick, rect(x0, x1, y0, y1), TOP - 1.0, TOP)
  ledge(band, r, TOP - 0.5, 0.6, 0.5, true)
  box(brick, rect(x0 + 0.2, x1, y0 + 0.2, y1 - 0.2), TOP, PARAPET)
  const back = faces(rect(x1 - 0.01, x1, y0, y1)).w
  loggia(back, 0, y1 - y0, 5, 1.8, x1 - x0)
  const F = faces(r)
  panels(F.w, 0.4, y1 - y0 - 0.4)
  // brick pediment over the central bay, on the first entablature
  fgable(band, F.w, 11.2, 16.8, 9.6, 1.6, 0, 0.4)
  // the double stair: a landing before the central bay and two flights down to the garden
  const yc = (y0 + y1) / 2
  box(stone, rect(x0 - 2.6, x0, yc - 3.2, yc + 3.2), 0, 1.8)
  for (const sgn of [-1, 1]) for (let k = 0; k < 5; k++) {
    const ya = yc + sgn * (3.2 + k * 0.9), yb = ya + sgn * 0.9
    box(stone, rect(x0 - 2.6, x0 - 0.2, Math.min(ya, yb), Math.max(ya, yb)), 0, 1.8 - (k + 1) * 0.33)
  }
}

// Praça da Luz front: the three-bay loggia in the wall's plane, the double stair and the porch (p6, p8).
{
  const F = faces(core)
  loggia(F.s, 19.2, 30.6, 3, 2.4, 0.9)
  const xc = -26.6 + 24.9, y = -38.3
  box(stone, rect(xc - 3.4, xc + 3.4, y - 3.0, y), 0, 2.4)
  for (const sgn of [-1, 1]) for (let k = 0; k < 6; k++) {
    const xa = xc + sgn * (3.4 + k * 0.8), xb = xa + sgn * 0.8
    box(stone, rect(Math.min(xa, xb), Math.max(xa, xb), y - 3.0, y - 0.6), 0, 2.4 - (k + 1) * 0.38)
  }
  for (const sgn of [-1, 1]) {
    // balustrade posts with urns at the landing's corners
    const x = xc + sgn * 3.2
    box(stone, rect(x - 0.35, x + 0.35, y - 2.95, y - 2.25), 2.4, 3.6)
    cylinder(band, x, y - 2.6, 0.32, 3.6, 4.3, 8, true)
  }
  // the porch: brick piers and a pediment over the central door
  const pf = faces(rect(xc - 2.4, xc + 2.4, y - 0.9, y)).s
  for (const s of [0.4, 4.4]) fblock(brick, pf, s - 0.4, s + 0.4, 2.4, 6.6, 0, 0.5, { top: false })
  fblock(band, pf, -0.1, 4.9, 6.6, 7.1, 0, 0.6, { bottom: true })
  fgable(band, pf, -0.1, 4.9, 7.1, 1.3, 0, 0.6)
}

// Avenida Tiradentes front: the projecting central pavilion of the old entrance.
{
  const r = rect(23.2, 29.3, -12.5, 13.0)
  box(brick, r, 0, TOP + 0.6, { top: false })
  bands(r, TOP + 0.6, PARAPET + 0.9)
  hip(tile, rect(23.4, 29.1, -12.3, 12.8), PARAPET, 2.4)
  tile.cap([[23.4, -12.3, PARAPET], [29.1, -12.3, PARAPET], [29.1, 12.8, PARAPET], [23.4, 12.8, PARAPET]], true)
  const F = faces(r)
  for (let i = 0; i < 3; i++) {
    const s = 6.5 + i * 6.25
    fpanel(stone, F.e, s - 1.9, s + 1.9, 0.6, 8.4, 0.05)
    fpanel(win, F.e, s - 1.5, s + 1.5, 1.0, 8.0, 0.09)
    framed(F.e, s, 1.5, 10.9, 15.4)
  }
  for (const s of [3.3, 9.6, 15.9, 22.2]) fblock(band, F.e, s - 0.5, s + 0.5, 0, TOP - 1.0, 0, 0.3, { top: false })
  for (const f of [F.n, F.s]) bays(f, 0, 6.1, 1)
  panels(F.e, 1.0, 24.5, TOP + 0.6, PARAPET + 0.9)
  fblock(band, F.e, 4.5, 21, PARAPET + 0.9, PARAPET + 2.0, -0.4, 0.3)
  fgable(band, F.e, 4.5, 21, PARAPET + 2.0, 2.6, -0.4, 0.3)
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : Math.abs(n[0]) > 0.5 ? 0.75 : 0.45)
await finishModel('sao-paulo-pinacoteca', 'Pinacoteca do Estado de São Paulo', [
  { part: brick, material: { ...finish('pina-brick', 0xc6927a), floodlight: lit } },
  { part: band, material: { ...finish('pina-brick-band', 0xae7a64), floodlight: lit } },
  { part: stone, material: { ...finish('pina-stone', 0xece4d6), floodlight: lit } },
  { part: win, material: PALETTE.window },
  { part: tile, material: finish('pina-tile', 0xc0765a) },
  { part: glass, material: PALETTE.glass },
], { bearing: 16.5, osm: 'way/231110974', footprint: [58.7, 78.6], height: 23 }, 5000)
