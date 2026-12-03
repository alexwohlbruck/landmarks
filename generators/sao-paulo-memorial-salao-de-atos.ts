/**
 * Salão de Atos Tiradentes, Memorial da América Latina, São Paulo —
 * procedural, CC0-1.0, no textures. bun generators/sao-paulo-memorial-salao-de-atos.ts
 * Writes models/sao-paulo-memorial-salao-de-atos.glb (low) and .detail.glb
 * (detail: the glazing's mullion grid, finer curves).
 *
 * Oscar Niemeyer, 1989. The focus of the Praça Cívica: one concrete vault
 * resting on a long beam carried by two tall pylons (pt.wikipedia,
 * "Memorial da América Latina"). Frame: y along the beam (model north is
 * placed at bearing 6), x across it; the beam and pylons stand on the west
 * (plaza) side, the vault behind them to the east. Anchor -46.664710,
 * -23.527565, the middle of the OSM outline way/320729071.
 *
 * From the OSM outline, in this frame:
 * - the pylons, about 5.9 x 2.5 m, at y +29.8 (north) and -29.7 (south),
 *   on the line x = -14.6; the beam runs between them (59.5 m);
 * - the vault's feet at x = -15 (west, under the beam) and x = 16 (east);
 *   its glazed ends slant: the north end from y 10.7 (west) to 18.4 (east),
 *   the south end from y -11 to -17. The vault runs parallel to the beam
 *   (p1: seen broadside, both glazed ends showing).
 * Heights from p6/p7 (scaled by the 30 m pylons at their distance) and p1
 * (by the 7 m Mão): pylons 30 m, vault crown 17 m, beam 4.5-9.8 m, dark
 * glazing under the beam and vault. OSM's 9.6 m is an average over the
 * vault.
 *
 * Forms from the close-ups (p7 crops, p8, p12):
 * - the pylons are rounded shafts, not flat blades: a stadium in plan, the
 *   top cut by a plane falling towards the plaza, so its elliptical face
 *   shows from below (p7);
 * - the beam runs into each pylon in two concave sweeps, its top curving
 *   up and its soffit curving down (p7 crop);
 * - the vault's shell shows as a thick white rim round each glazed end;
 *   the black glass is a curtain wall on a square grid of about 1.6 m (p8),
 *   drawn as mullions in the detail model; the glazed ground floor has
 *   mullions every 2 m, one plane under the whole beam (p7).
 * The low white wedge seen south of the south pylon (p1, p7, p10) stands
 * outside the outline and is left to the map.
 *
 * Colours: white concrete; black glass at the ground floor and in the
 * vault's ends. Night: the glazing is lit, the concrete floodlit (p4).
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Buergerplatz,NiemeyerS.P..jpg — JanManu, CC BY-SA 3.0
 *  p2 Memorial da América Latina, vista geral.jpg — Dornicke, public domain
 *  p3 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 *  p4 Area externa do Memorial da America Latina à noite.jpg — Nselmo, CC BY-SA 4.0
 *  p5 Oscar Niemeyer, Passarela e Salão de Atos (Memorial da America Latina) (5336655689).jpg — paulisson miura, CC BY 2.0
 *  p6 Webysther 20150321164336 - Mão e o Salão de Atos.jpg — Webysther Nunes, CC BY-SA 4.0
 *  p7 SalãodeatosTiradentes.jpg — Gabrielt4e, CC BY-SA 3.0
 *  p8 Memorial- Salão dos Atos.jpg — Mariangela Ratto, CC BY-SA 4.0
 *  p10 Memorial da América Latina 2.jpg — Francisco Baraglia, CC BY-SA 4.0
 *  p12 Memorial da América Latina.jpg — Daniel Pêssego, CC BY-SA 4.0
 * Look-only sources: none. Doubts: all heights are estimated from photos;
 * the pylon tops' slant and the vault's exact curve are read from p1, p3
 * and p7.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { barrel, bbox, beamSweep, box, finishModel, prism, pylon, rect, type XY } from './sao-paulo-ipiranga-west-kit'

const ID = 'sao-paulo-memorial-salao-de-atos'
const BX = -14.6 // beam and pylon line
const CROWN = 17, B0 = 4.5, B1 = 9.8

function build(D: boolean) {
  const white = new Part(), glass = new Part(), frame = new Part()

  // --- The vault: a parabola across x from -15 to 16, its ends slanting as the outline does.
  const span = 31, xc = 0.5
  const NP = D ? 24 : 14
  const zOf = (x: number) => CROWN * (1 - (2 * (x - xc) / span) ** 2)
  const yS = (x: number) => -11 + ((x + 15) / 31) * -6
  const yN = (x: number) => 10.7 + ((x + 15) / 31) * 7.7
  // The kit's barrel: the shell, its 0.8 m rim round each slanted end, the
  // glass set 0.6 m in and, in detail, the 1.6 m mullion grid (p8).
  barrel({ shell: white, rim: white, glass, frame: D ? frame : null, map: (a, u, z) => [u, a, z], u0: xc - span / 2, u1: xc + span / 2, z: zOf, ends: [yS, yN], n: NP, rows: D ? 10 : 5, rimT: 0.8, set: 0.6, grid: 1.6 })

  // --- Dark glazed ground floor under the beam, inside the vault's ends, with mullions.
  const gp: XY[] = [[-14.6, -10.3], [13.5, -15.7], [13.5, 16.9], [-14.6, 10.0]]
  prism(glass, gp.map(([x, y]) => [Math.max(x, BX + 0.6), y] as XY), 0, B0)
  // One glazed plane under the whole beam, set back from its face (p7).
  box(glass, rect(BX - 0.4, BX + 0.6, -27.5, 27.5), 0, B0, { top: false })
  if (D) for (let y = -27; y <= 27; y += 2) box(frame, rect(BX - 0.52, BX - 0.4, y - 0.06, y + 0.06), 0, B0)

  // --- The beam between the pylons, its ends sweeping into them top and bottom (p7).
  bbox(white, rect(BX - 1.3, BX + 1.3, -27.2, 27.3), B0, B1, 0.3, true)
  for (const [yp, dir] of [[-29.7, 1], [29.8, -1]] as [number, 1 | -1][]) {
    beamSweep(white, (sv, w, z) => [w, sv, z], yp + dir * 1.25, dir, B0, B1, 2.6, 3.2, BX - 1.3, BX + 1.3, D ? 10 : 5)
  }

  // --- The pylons: rounded shafts, the top cut by a plane falling towards the plaza (p7).
  for (const y of [-29.7, 29.8]) pylon(white, BX, y, 2.95, 1.25, (x) => 30 - ((BX + 2.95 - x) / 5.9) * 4.0, D ? 28 : 16)

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.6)
  return [
    { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
    { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
    { part: frame, material: finish('glazing-frame', 0x8a9096) },
  ]
}

const extras = { bearing: 6, osm: 'way/320729071', footprint: [37, 62], height: 30 }
await finishModel(ID, 'Salão de Atos Tiradentes', build(false), extras, 5000)
await finishModel(ID, 'Salão de Atos Tiradentes', build(true), extras, 40000, true)
