/**
 * Biblioteca Latino-Americana Victor Civita, Memorial da América Latina,
 * São Paulo — procedural, CC0-1.0, no textures.
 * bun generators/sao-paulo-memorial-biblioteca.ts
 * Writes models/sao-paulo-memorial-biblioteca.glb (low) and .detail.glb
 * (detail: the end glazing's mullion grid, finer curves).
 *
 * Oscar Niemeyer, 1989. "Two vaults resting on a long central beam, 90 m
 * long" between supports outside the building; "the vault of smaller
 * radius marks the entrance, clad in black glass" (pt.wikipedia, "Memorial
 * da América Latina"). Frame: x along the beam (placed at bearing 4.4, so
 * x points 94°), y across it; the Praça Cívica is on the +y (north) side.
 * Anchor -46.665689, -23.527961, the middle of the OSM outline
 * way/301417281.
 *
 * From the OSM outline, in this frame:
 * - pylons about 2.4 x 5.5 m at x -44.7 and +45.2 (90 m apart, as
 *   published), on y ≈ 1.1, the beam between them;
 * - the west vault x -30..-2, the east vault x 10.5..31, both spanning
 *   y -16..15 across the beam, which rests on their crowns (p1: the
 *   vaults seen side-on from the plaza, the beam just above their tops);
 * - between them, set back to y 9 (the outline's notch), the black-glass
 *   entrance.
 * Heights from p1 and p2, scaled by the 7 m Mão: vault crowns 7.6 m, the
 * beam a deep band from 4.6 to 12.2 m (p7, p10: its soffit shows over the
 * ground-floor glass beyond the vaults), the vaults' crowns running into
 * it, pylons 22 m. OSM's 4.1 m is an average over the
 * vaults.
 *
 * Forms from the close-ups (p6, p7, p10):
 * - the pylons are rounded shafts (a stadium in plan, long across the
 *   beam), their tops cut on a slant falling towards the plaza;
 * - the beam's top sweeps up into each pylon and its soffit sweeps down,
 *   as at the Salão de Atos; under it, between the vaults' ends and the
 *   pylons, the ground floor is dark glass;
 * - the shells are bare concrete, a shade greyer than the white beam and
 *   pylons, with a thick white rim round each end; the ends are dark glass
 *   set back inside the rim, drawn with mullions in the detail model.
 *
 * Colours: white concrete, grey concrete shells, black glass. Night:
 * glazing lit, concrete floodlit.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Memorial da América Latina 02.JPG — Dornicke, public domain
 *  p2 Biblioteca Latino Americana.jpg — Cfortsilva, CC BY-SA 4.0
 *  p3 Memorial da América Latina 01.JPG — Dornicke, public domain
 *  p4 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 *  p5 Foto Panorâmica Biblioteca Latino-Americana.jpg — Gigi Perez, CC BY-SA 4.0
 *  p6 Biblioteca Latino-Americana Victor Civita.JPG — Dornicke, public domain
 *  p7 Biblioteca Latino-Americana Victor Civita 02.JPG — Dornicke, public domain
 *  p8 Biblioteca Latino-Americana Victor Civita 01.jpg — Thomas Hobbs, CC BY-SA 2.0
 *  p10 Bibliotecavictorcivita.jpg — LeonardoG, CC BY-SA 3.0
 * Look-only sources: none. Doubts: heights estimated; the south side is
 * not seen in any photo found and mirrors the north; the west pylon's
 * slant is taken as the east one's.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { arc, barrel, bbox, beamSweep, box, finishModel, pylon, rect } from './sao-paulo-ipiranga-west-kit'

const ID = 'sao-paulo-memorial-biblioteca'
const BY = 1.1, B0 = 7.6, B1 = 12.2, BB = 4.6 // vault crowns; beam top; beam soffit

function build(D: boolean) {
  const white = new Part(), shell = new Part(), glass = new Part(), frame = new Part()
  const NP = D ? 24 : 12

  /** A barrel vault along x0..x1 spanning y0..y1 (across the beam), crown h, glazed ends set in a rim. */
  const vault = (x0: number, x1: number, y0: number, y1: number, h: number, sh: Part, rim: Part) => {
    const s = y1 - y0, cy = (y0 + y1) / 2
    const prof = arc(s, h, 64)
    const z = (y: number) => {
      const u = cy - y
      for (let k = 0; k < prof.length - 1; k++) if ((u - prof[k][0]) * (u - prof[k + 1][0]) <= 0) { const t = (u - prof[k][0]) / (prof[k + 1][0] - prof[k][0] || 1); return prof[k][1] + (prof[k + 1][1] - prof[k][1]) * t }
      return 0
    }
    barrel({ shell: sh, rim, glass, frame: D ? frame : null, map: (a, u, zz) => [a, u, zz], u0: y1, u1: y0, z, ends: [() => x0, () => x1], n: NP, rows: D ? 8 : 4, rimT: 0.7, set: 0.6, grid: 1.6 })
  }
  vault(-30, -2, -16, 15.3, B0, shell, white)
  vault(10.5, 31, -16, 13.5, B0, shell, white)
  // The black-glass entrance between them, set back from the plaza (the outline's notch).
  vault(-2, 10.5, -14, 9.0, B0 - 1.4, glass, glass)

  // The 90 m beam on its two pylons, sweeping into them.
  bbox(white, rect(-41.5, 42.0, BY - 1.1, BY + 1.1), BB, B1, 0.3, true)
  beamSweep(white, (s, w, zz) => [s, w, zz], -44.7 + 1.2, 1, BB, B1, 2.2, 2.8, BY - 1.1, BY + 1.1, D ? 10 : 5)
  beamSweep(white, (s, w, zz) => [s, w, zz], 45.2 - 1.2, -1, BB, B1, 2.2, 2.8, BY - 1.1, BY + 1.1, D ? 10 : 5)
  // Dark glass under the beam between the vaults and the pylons.
  for (const [a, b] of [[-43.5, -30], [31, 44]]) box(glass, rect(a, b, BY - 0.6, BY + 0.6), 0, BB, { top: false })
  if (D) for (const [a, b] of [[-43.5, -30], [31, 44]]) for (let x = a + 1.8; x < b - 0.5; x += 1.8) box(frame, rect(x - 0.06, x + 0.06, BY + 0.6, BY + 0.72), 0, BB)
  // The pylons: rounded shafts, the slanted tops falling towards the plaza (+y).
  for (const x of [-44.7, 45.2]) pylon(white, x, BY, 1.2, 2.75, (_x, y) => 22 - ((y - (BY - 2.75)) / 5.5) * 3.5, D ? 28 : 16)

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.6)
  return [
    { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
    { part: shell, material: { ...finish('niemeyer-concrete', 0xdcd9d1), floodlight: lit } },
    { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
    { part: frame, material: finish('glazing-frame', 0x8a9096) },
  ]
}

const extras = { bearing: 4.4, osm: 'way/301417281', footprint: [92.4, 31.6], height: 22 }
await finishModel(ID, 'Biblioteca Latino-Americana', build(false), extras, 5000)
await finishModel(ID, 'Biblioteca Latino-Americana', build(true), extras, 40000, true)
