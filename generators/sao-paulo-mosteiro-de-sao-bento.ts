/**
 * Mosteiro de São Bento and its Basílica Abacial de Nossa Senhora da
 * Assunção (Richard Berndl, 1910–1922), Largo São Bento, Centro, São
 * Paulo: original procedural geometry, CC0-1.0, no textures.
 *   bun generators/sao-paulo-mosteiro-de-sao-bento.ts
 *
 * One model: the basilica is built against the monastery's south-east
 * wing, wall to wall. Map frame: x east, y north, z up, metres, turned to
 * bearing 28.9° (the monastery's long axis and the basilica's nave; the
 * basilica's front looks down the axis to 208.9°, onto the Largo São
 * Bento). Origin on the lowest ground under the footprint. Anchor = OSM
 * relation/4611189's Nominatim centre, lng -46.6341649, lat -23.5433858.
 *
 * Identity, in order: the grey granite front of the basilica with its two
 * square towers of unequal height under steep pyramid roofs, the tall
 * round-headed window and the clock between them over the arched portals;
 * the long pale monastery wings of four storeys under red tiled hipped
 * roofs round two cloisters, with a pavilion at the north-west corner, a
 * tower in the middle of the west front over the valley and a gabled
 * pavilion at its south end.
 *
 * Evidence
 *  - Plan: OSM relation/4611189 (the monastery: building=church,
 *    height 20.14, outers way/329385696 and way/1583300163, the cloisters
 *    way/424586783 and way/424586787 as inners) and way/1583300166 (the
 *    basilica), every node, turned into the frame and read as rectangular
 *    wings: the basilica 24 m across its front (two 8 m towers and an 8 m
 *    centre bay) and 53 m long, its nave 12.7 m wide between lower side
 *    chapels.
 *  - Heights: the monastery's eaves at OSM's 20.14 m over the Largo's
 *    ground, so its west front over the valley stands about 25 m (b12
 *    shows five rows of windows there). The basilica's front read on b9
 *    (from the Largo, looking up; the towers 8 m wide) and b12 (from the
 *    west, against the monastery's 20 m): the taller (west) tower's shaft
 *    to 36 m, its belfry of three round-headed openings to 44 m and its
 *    pyramid to 54 m with the cross to 56 m; the east tower's shaft to
 *    30 m, its belfry to 36.5 m and its pyramid to 45 m; the centre bay's
 *    cornice at 29 m under a gable to 34 m, the great window from 10.5 m
 *    to 26 m, the clock at 30.5 m; the nave's ridge 32 m. All estimated: no published heights were found.
 *  - Roofs: red tile roofs over the wings and the nave, running together
 *    (b5, from the Edifício Altino Arantes, and b12); the north-west
 *    pavilion's steep pyramid with flared eaves, the west tower's flat top
 *    with a round lantern (b12); the south-west pavilion's curved mansard
 *    with round dormers (b5); a small bell turret with a slate spirelet on
 *    the south front (b5); a balustrade with a ball finial along the south
 *    front beside the basilica (b9).
 *  - The basilica's front (b9, b5): angels on the corners of both towers'
 *    belfries, the clock over the great window, a pinnacled ornament with
 *    two angels over the centre bay, the great window's mullions, the
 *    carved frieze under it, St Benedict on his pedestal by the portals.
 *  - Colour: the grey granite of the basilica (b9), pulled to the palette's
 *    lightness (#d6d2ca); the pale ochre render of the monastery (b9, left)
 *    #e6d8b8; the tiles, palette terracotta.
 *  - The map's terrain is Mapterhorn z12 only here (z13–z15 404); it falls
 *    about 5 m from the Largo to the west front. Heights are taken over the
 *    Largo's ground at the basilica's front (`F`), so the west front over
 *    the valley stands taller, as it does.
 *  - Photos (EVIDENCE, Wikimedia Commons):
 *    - b9 Paulo JC Nogueira, "Igreja de São Bento, São Paulo, SP - panoramio.jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Igreja_de_S%C3%A3o_Bento,_S%C3%A3o_Paulo,_SP_-_panoramio.jpg
 *    - b12 Werner Haberkorn / Fotolabor / Museu Paulista, "Vista parcial do Mosteiro de São Bento. São Paulo-SP", public domain.
 *      https://commons.wikimedia.org/wiki/File:Werner_Haberkorn_-_Vista_parcial_do_Mosteiro_de_S%C3%A3o_Bento._S%C3%A3o_Paulo-SP.jpg
 *    - b5 MARCO AURÉLIO ESPARZA (Panoramio), "Avenida Prestes Maia cruzando a cidade de SP… vista do Edifício Altino Arantes", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Avenida_Prestes_Maia_cruzando_a_cidade_de_SP._A_esquerda,_o_edif%C3%ADcio_Mirante_do_Vale,_no_centro_o_Mosteiro_de_S%C3%A3o_Bento_e_a_direita_o_edif%C3%ADcio_colorido_da_Galeria_Pag%C3%A9_vista_do_Edif%C3%ADcio_Altino_Arantes_-_panoramio.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Simplified or invented: the wings are rectangles; their tiled roofs run
 * together as b5 shows them (the long west range hipped at both ends, the
 * cross ranges gabled into it), each range's pitch from its width; the
 * windows are one per 3.6 m bay, the top storey's as pairs of round-headed
 * lights (b9, b12), the others square; the angels at the towers' corners,
 * the two by the ornament over the centre bay and St Benedict are posed
 * masses; the ornament is three pinnacles, not its flamboyant tracery; the
 * great window keeps four lights in the low model and seven in the detail.
 * Doubts: every height of the basilica (estimated from upward and distant
 * views), the monastery's east (cloister) faces (no photo), the 1950s view
 * (b12) for the west front's pavilions, and the bell turret's place on the
 * south front (b5 only).
 *
 * Writes models/sao-paulo-mosteiro-de-sao-bento.glb (low) and a .detail.glb
 * with balusters for the parapets, window surrounds and sills, the belfry
 * openings' mullions, the clerestory's surrounds and all seven lights of
 * the great window.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, at, capPoly, circle, cornice, offset, wall } from './atl-flatiron-building'
import { archOn, discOn, rectOn } from './phl-independence-hall'
import { hipRoof } from './chi-board-of-trade'
import { type Parts, balustrade, balustradeRing, block, figure, finial, gable, globe, gridGround, lowest, parapet, rect, saveLods } from './sao-paulo-theatro-municipal'
import { cross, spire } from './sao-paulo-catedral-da-se'

const ID = 'sao-paulo-mosteiro-de-sao-bento'
const NAME = 'Mosteiro de São Bento'
const ANCHOR = { lng: -46.6341649, lat: -23.5433858 }
const BEARING = 28.9

/** Mapterhorn z12 (`terrain.ts grid -46.6341649 -23.5433858 70 10 --bearing 28.9`), rows y = +70 … -70. */
const TERRAIN = [
  [0.0, 2.4, 5.0, 7.7, 10.5, 12.8, 14.4, 15.2, 15.6, 15.5, 14.8, 13.8, 13.0, 12.6, 11.9],
  [0.0, 2.5, 5.4, 8.2, 11.0, 13.1, 14.8, 15.6, 16.3, 16.1, 15.7, 14.8, 14.0, 13.3, 12.5],
  [0.4, 3.1, 6.0, 8.9, 11.6, 13.8, 15.2, 16.2, 16.7, 16.8, 16.4, 15.7, 14.9, 14.0, 13.1],
  [1.3, 3.8, 6.7, 9.7, 12.3, 14.7, 16.0, 17.0, 17.5, 17.7, 17.4, 16.8, 15.9, 14.9, 13.7],
  [2.4, 5.0, 7.6, 10.5, 13.0, 15.2, 17.0, 17.9, 18.6, 18.7, 18.6, 18.0, 17.3, 16.3, 14.9],
  [4.1, 6.4, 8.7, 11.2, 13.7, 15.9, 17.7, 18.8, 19.6, 19.9, 19.9, 19.5, 18.8, 17.6, 16.0],
  [5.8, 7.6, 9.8, 12.1, 14.1, 16.2, 18.0, 19.6, 20.3, 21.1, 21.2, 21.0, 20.2, 19.3, 17.3],
  [7.1, 8.8, 10.5, 12.1, 14.1, 16.3, 17.9, 19.5, 20.7, 21.6, 21.8, 22.0, 21.7, 20.1, 17.8],
  [8.2, 9.4, 10.5, 12.2, 13.7, 15.5, 17.4, 18.9, 20.1, 20.9, 22.0, 21.8, 21.4, 19.8, 18.3],
  [8.5, 9.7, 10.8, 12.0, 13.3, 14.8, 16.3, 17.6, 18.8, 19.6, 20.2, 20.4, 20.2, 19.3, 17.8],
  [8.5, 9.8, 10.9, 11.9, 12.8, 13.6, 15.0, 16.1, 16.8, 17.4, 18.1, 18.7, 18.3, 18.1, 16.9],
  [8.5, 9.8, 10.8, 11.6, 12.3, 12.9, 13.3, 13.9, 14.4, 15.2, 15.9, 16.3, 16.3, 16.5, 16.2],
  [8.3, 9.5, 10.6, 11.4, 11.5, 11.6, 11.7, 12.0, 12.3, 13.1, 13.9, 14.4, 15.0, 15.3, 15.3],
  [7.6, 9.2, 10.1, 10.6, 10.6, 10.5, 10.4, 10.2, 10.5, 11.2, 12.2, 12.9, 13.6, 14.7, 15.0],
  [7.1, 8.6, 9.4, 9.8, 9.9, 9.6, 9.3, 8.9, 9.5, 10.1, 10.8, 11.9, 13.3, 14.5, 15.0],
]

/** The monastery's wings, read off the OSM relation in the frame: [x0, y0, x1, y1]. */
const WINGS: [number, number, number, number][] = [
  [-14.0, -40.0, 5.2, 36.4], // the west range over the valley
  [-7.0, 36.4, 21.4, 48.0], // the north range (its north face shared with way/424586918)
  [5.2, -9.8, 36.8, 8.4], // between the cloisters
  [5.2, -40.0, 36.8, -25.6], // the south range, against the basilica's tower
  [5.2, -25.6, 17.3, -9.8], // west of the south cloister
  [33.1, -25.6, 36.8, -9.8], // east of it, against the basilica
]
const NW_PAV = [-15.7, 36.4, -7.0, 51.6] as const // the north-west pavilion (b12)
const W_TOWER = [-15.0, -6.0, -7.0, 2.5] as const // the tower in the west front (b12)
const SW_PAV = [-14.0, -40.0, -2.0, -29.0] as const // the gabled pavilion at the south end (b12)

// The basilica (OSM way/1583300166 in the frame).
const BX0 = 36.8, BX1 = 60.9 // its outer sides
const NX0 = 42.2, NX1 = 54.9 // the nave
const YFT = -38.6, YFC = -36.6, YTB = -30.7, YAP = 14.9 // tower fronts, the centre bay's front, the towers' backs, the apse end
const T1 = [BX0, 44.6] as const, T2 = [52.7, BX1] as const // the west (taller) and east towers

/**
 * A tiled range roof over a plan rectangle, its ridge along the longer side
 * (or `alongY`), each end either hipped (free) or gabled and run on `ext`
 * metres into the neighbouring range's roof, so the roofs join as they do
 * on the real building instead of each range being hipped on its own (b5).
 * A gabled end against something lower (the basilica) is run on 0 m and shows its gable.
 */
function rangeRoof(tile: Part, end: Part, x0: number, y0: number, x1: number, y1: number, z0: number, alongY: boolean, hip0: boolean, hip1: boolean, ext0 = 0, ext1 = 0) {
  const w = alongY ? x1 - x0 : y1 - y0, rise = Math.min(4.2, 0.32 * w + 0.4), z1 = z0 + rise
  if (alongY) {
    const a0 = hip0 ? y0 : y0 - ext0, a1 = hip1 ? y1 : y1 + ext1, r0 = hip0 ? y0 + w / 2 : a0, r1 = hip1 ? y1 - w / 2 : a1, xm = (x0 + x1) / 2
    tile.quad([x0, a1, z0], [x0, a0, z0], [xm, r0, z1], [xm, r1, z1])
    tile.quad([x1, a0, z0], [x1, a1, z0], [xm, r1, z1], [xm, r0, z1])
    if (hip0) tile.tri([x0, a0, z0], [x1, a0, z0], [xm, r0, z1]); else end.tri([x0, a0, z0], [x1, a0, z0], [xm, a0, z1])
    if (hip1) tile.tri([x1, a1, z0], [x0, a1, z0], [xm, r1, z1]); else end.tri([x1, a1, z0], [x0, a1, z0], [xm, a1, z1])
  } else {
    const a0 = hip0 ? x0 : x0 - ext0, a1 = hip1 ? x1 : x1 + ext1, r0 = hip0 ? x0 + w / 2 : a0, r1 = hip1 ? x1 - w / 2 : a1, ym = (y0 + y1) / 2
    tile.quad([a0, y0, z0], [a1, y0, z0], [r1, ym, z1], [r0, ym, z1])
    tile.quad([a1, y1, z0], [a0, y1, z0], [r0, ym, z1], [r1, ym, z1])
    if (hip0) tile.tri([a0, y1, z0], [a0, y0, z0], [r0, ym, z1]); else end.tri([a0, y1, z0], [a0, y0, z0], [a0, ym, z1])
    if (hip1) tile.tri([a1, y0, z0], [a1, y1, z0], [r1, ym, z1]); else end.tri([a1, y0, z0], [a1, y1, z0], [a1, ym, z1])
  }
}

/** A curved (bell-cast) mansard over a rectangle: three bands drawing in, then a flat top. */
function mansard(p: Part, r: XY[], z0: number, h: number) {
  const rings = [[0, 0], [-1.0, 0.45], [-2.0, 0.75], [-3.0, 0.92], [-3.6, 1.0]].map(([o, f]) => at(offset(r, o), z0 + h * f))
  p.loft(rings)
  capPoly(p, offset(r, -3.6), z0 + h, true)
}

function build(D: boolean): Parts {
  const render = new Part(), tile = new Part(), win = new Part(), granite = new Part(), trim = new Part(), slate = new Part()
  const door = slate
  const bal = { pier: D ? 2.2 : 3.2, step: D ? 0.4 : 0, t: 0.35 }

  const RAW = gridGround(TERRAIN, 70, 10)
  const foot: XY[] = [[-15.7, -40], [BX1, -40], [BX1, YAP], [22, 52], [-15.7, 52]]
  const LOW = lowest(foot, RAW)
  const ground = (p: XY) => RAW(p) - LOW
  const F = ground([(BX0 + BX1) / 2, YFT - 4]) // the Largo in front of the basilica
  const z = (h: number) => F + h
  const EAVE = z(20.1)

  /**
   * One window per 3.6 m bay, four storeys of 4 m, on every face of a wing:
   * the top storey round-headed in pairs (b9, b12), the others square.
   */
  const windows = (r: XY[], top: number, skip: (a: XY, b: XY, own: XY[]) => boolean = () => false) => {
    r.forEach((a, i) => {
      const b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 4 || skip(a, b, r)) return
      const n = Math.max(1, Math.round((L - 2) / 3.6)), w = (L - 2) / n
      for (let k = 0; k < n; k++) {
        const s = 1 + (k + 0.5) * w, p: XY = [a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L]
        const g = ground(p)
        let first = true
        for (let h = top - 3.4; h > g + 0.8; h -= 4.0) {
          if (first) {
            for (const o of [-0.42, 0.42]) archOn(win, a, b, s + o, 0.32, h - 2.3, h - 0.32, 0.06, D ? 6 : 4)
            if (D) rectOn(trim, a, b, s, 1.0, h - 2.55, h - 2.35, 0.04)
          } else {
            if (D) rectOn(trim, a, b, s, 0.8, h - 2.4, h + 0.2, 0.03)
            rectOn(win, a, b, s, 0.62, h - 2.2, h, 0.06)
          }
          first = false
        }
      }
    })
  }
  const shared = (a: XY, b: XY, own: XY[]) => {
    // faces that stand against another wing or the basilica get no windows:
    // test a point just outside the face's middle
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const mx = (a[0] + b[0]) / 2 + ((b[1] - a[1]) / L) * 0.5, my = (a[1] + b[1]) / 2 - ((b[0] - a[0]) / L) * 0.5
    const boxes = [...WINGS, NW_PAV, [BX0, YFT, BX1, YAP]].filter(([x0, y0]) => !(x0 === own[0][0] && y0 === own[0][1]))
    return boxes.some(([x0, y0, x1, y1]) => mx > x0 && mx < x1 && my > y0 && my < y1)
  }

  // ── The monastery's wings: render walls, a cornice, red tiled roofs running together (b5, b12). ──
  for (const [x0, y0, x1, y1] of WINGS) {
    const r = rect(x0, y0, x1, y1)
    wall(render, r, 0, EAVE)
    cornice(trim, r, EAVE - 0.6, 0.6, 0.4, null)
    windows(r, EAVE - 0.8, shared)
    // the plinth course over the ground storey (b9)
    if (D) cornice(trim, r, z(4.2), 0.3, 0.15, null)
  }
  const E = EAVE, o = 0.3 // eaves overhang
  rangeRoof(tile, render, -14.0 - o, -40.0 - o, 5.2 + o, 36.4 + o, E, true, true, true) // the west range, hipped at both ends
  rangeRoof(tile, render, 5.2, 36.4 - o, 21.4, 48.0, E, false, false, true, 5) // the north range, run into the west range; no eaves over the neighbours
  rangeRoof(tile, render, 5.2, -9.8 - o, 36.8, 8.4 + o, E, false, false, false, 5, 0) // between the cloisters, into the west range; gabled over the chapels
  rangeRoof(tile, render, 5.2, -40.0 - o, 36.8, -25.6 + o, E, false, false, false, 5, 0) // the south range, into the west range and against the tower
  rangeRoof(tile, render, 5.2 - o, -25.6, 17.3 + o, -9.8, E, true, false, false, 4, 4) // west of the south cloister
  rangeRoof(tile, render, 33.1 - o, -25.6, 36.8, -9.8, E, true, false, false, 2, 2) // east of it
  // The balustrade along the south front beside the basilica, a ball and finial at its end (b9).
  balustrade(trim, [5.2, -39.8], [36.6, -39.8], EAVE, EAVE + 1.0, { ...bal, ends: true })
  globe(trim, [36.4, -39.8], EAVE + 1.4, 0.4, D ? 8 : 6, D ? 4 : 3)
  // The little bell turret on the south front (b5): a square stage over the eaves under a slate spirelet.
  {
    const c: XY = [24.0, -39.2]
    block(render, trim, c[0] - 1.6, c[1] - 1.6, c[0] + 1.6, c[1] + 1.6, EAVE - 2, EAVE + 4.2, 0.2)
    for (const [a, b] of [[[c[0] - 1.6, c[1] - 1.6], [c[0] + 1.6, c[1] - 1.6]], [[c[0] + 1.6, c[1] - 1.6], [c[0] + 1.6, c[1] + 1.6]]] as [XY, XY][]) archOn(win, a, b, 1.6, 0.55, EAVE + 1.2, EAVE + 3.0, 0.06, 4)
    spire(slate, c, 2.4, EAVE + 4.2, EAVE + 9.0, 4, Math.PI / 4)
    cross(trim, c, EAVE + 8.8, 1.2, 0.18)
  }
  // The north-west pavilion: a storey higher under a steep pyramid with flared eaves, tall
  // window strips in its west face (b12).
  {
    const [x0, y0, x1, y1] = NW_PAV, r = rect(x0, y0, x1, y1)
    wall(render, r, 0, EAVE + 2.5)
    cornice(trim, r, EAVE + 1.9, 0.6, 0.4, null)
    hipRoof(tile, x0 - 1.4, y0 - 1.4, x1 + 0.5, y1 + 0.5, EAVE + 2.3, EAVE + 3.6) // the flared skirt, held back over the neighbours to the north and east
    hipRoof(tile, x0 + 0.2, y0 + 0.2, x1 - 0.2, y1 - 0.2, EAVE + 3.2, EAVE + 9.5, 1.5)
    windows(r, EAVE + 1.7, (a, b, own) => shared(a, b, own) || Math.abs(a[0] - x0) < 0.1 && Math.abs(b[0] - x0) < 0.1)
    const wa: XY = [x0, y1], wb: XY = [x0, y0], L = y1 - y0
    for (const sx of [-1.2, 0, 1.2]) rectOn(win, wa, wb, L / 2 + sx, 0.4, z(5), EAVE - 1, 0.07)
    for (const sx of [L / 2 - 4.5, L / 2 + 4.5]) for (let h = EAVE - 1.2; h > ground([x0, y0 + L / 2]) + 1.5; h -= 4) archOn(win, wa, wb, sx, 0.6, h - 2.2, h - 0.6, 0.06, D ? 6 : 4)
  }
  // The west tower: tall slit windows, a parapet and a round lantern on top (b12).
  {
    const [x0, y0, x1, y1] = W_TOWER, r = rect(x0, y0, x1, y1)
    wall(render, r, 0, EAVE + 7)
    cornice(trim, r, EAVE + 6.4, 0.6, 0.4, null)
    if (D) balustradeRing(trim, r, EAVE + 7, EAVE + 8, bal)
    else parapet(trim, r, EAVE + 7, EAVE + 8, 0.3)
    block(tile, tile, x0 + 0.3, y0 + 0.3, x1 - 0.3, y1 - 0.3, EAVE + 6.6, EAVE + 7.2, 0.05)
    for (const s of [2.4, 4.25, 6.1]) rectOn(win, [x0, y1], [x0, y0], s, 0.5, z(6), EAVE + 4.5, 0.08)
    const lc: XY = [(x0 + x1) / 2, (y0 + y1) / 2], lr = circle(lc, 2.3, D ? 12 : 8)
    wall(render, lr, EAVE + 7.2, EAVE + 10.0)
    cornice(trim, lr, EAVE + 9.6, 0.4, 0.3, slate)
  }
  // The pavilion at the south end of the west front (b12, b5): its face a little proud, under a
  // curved mansard with round dormers.
  {
    const [x0, y0, x1, y1] = SW_PAV
    wall(render, rect(x0 - 0.6, y0, x0, y1), 0, EAVE) // its face stands a little proud
    cornice(trim, rect(x0 - 0.6, y0, x1, y1), EAVE - 0.6, 0.6, 0.4, null)
    mansard(tile, rect(x0 - 0.9, y0 - 0.4, x1, y1 + 0.4), EAVE, 6.0)
    const fa: XY = [x0 - 0.9 - 0.2, y1 + 0.4], fb: XY = [x0 - 0.9 - 0.2, y0 - 0.4]
    for (const c of [(y1 - y0) / 2 + 0.4 - 3.2, (y1 - y0) / 2 + 0.4, (y1 - y0) / 2 + 0.4 + 3.2]) discOn(win, fa, fb, c, EAVE + 1.4, 0.55, 0.45, D ? 10 : 6)
  }

  // ── The basilica: nave, side chapels, front with two towers (b9). ──
  const NAVE_EAVE = z(24), NAVE_RIDGE = z(32)
  wall(granite, rect(NX0, YTB, NX1, YAP - 1.0), 0, NAVE_EAVE)
  cornice(trim, rect(NX0, YTB, NX1, YAP - 1.0), NAVE_EAVE - 0.6, 0.6, 0.35, null)
  gable(tile, granite, NX0 - 0.4, YTB, NX1 + 0.4, YAP - 0.8, NAVE_EAVE, NAVE_RIDGE, true)
  for (const [x0, x1] of [[BX0, NX0], [NX1, BX1]]) {
    const r = rect(x0, YTB, x1, -0.6)
    wall(granite, r, 0, z(11))
    cornice(trim, r, z(10.4), 0.5, 0.3, null)
    block(tile, tile, x0 + 0.2, YTB + 0.2, x1 - 0.2, -0.8, z(10.6), z(11.6), 0.1)
  }
  // Clerestory windows down the nave and round-headed windows in the chapels.
  for (const [x, dir] of [[NX0, -1], [NX1, 1]] as [number, number][]) {
    const a: XY = dir > 0 ? [x, YTB] : [x, YAP], b: XY = dir > 0 ? [x, YAP] : [x, YTB]
    for (let s = 4; s < YAP - YTB - 2; s += 5.5) {
      if (D) archOn(trim, a, b, s, 1.15, z(13.2), z(17.5), 0.03, 6)
      archOn(win, a, b, s, 0.9, z(13.5), z(17.5), 0.06, 6)
    }
  }
  for (let y = YTB + 4; y < -2; y += 5.5) archOn(win, [BX1, YTB], [BX1, -0.6], y - YTB, 0.8, z(4), z(8), 0.06, 6)

  // The centre bay between the towers: the great window and its tracery, the clock, the portals,
  // the carved frieze, and the pinnacled ornament on top (b9).
  const ca: XY = [T1[1], YFC], cb: XY = [T2[0], YFC], CW = T2[0] - T1[1]
  wall(granite, rect(T1[1], YFC, T2[0], YTB), 0, z(29))
  cornice(trim, rect(T1[1], YFC, T2[0], YTB), z(28.4), 0.6, 0.35, null)
  capPoly(tile, rect(T1[1], YFC, T2[0], YTB), z(29), true)
  if (D) balustrade(trim, [T1[1] + 0.2, YFC + 0.3], [T2[0] - 0.2, YFC + 0.3], z(29), z(29.9), { ...bal, ends: true })
  else parapet(trim, rect(T1[1], YFC, T2[0], YFC + 0.6), z(29), z(29.9), 0.3)
  {
    const cx = (T1[1] + T2[0]) / 2, cy = YFC + 0.9
    block(granite, trim, cx - 1.4, cy - 0.8, cx + 1.4, cy + 0.8, z(29), z(31.5), 0.15)
    spire(granite, [cx, cy], 1.15, z(31.5), z(37.0), 4, Math.PI / 4)
    finial(trim, [cx, cy], z(36.8), 1.0, 0.2, 6)
    for (const dx of [-1.9, 1.9]) {
      spire(granite, [cx + dx, cy], 0.5, z(29.9), z(33.6), 4, Math.PI / 4)
      figure(slate, cx + dx * 0.55, cy - 0.95, z(29), 0.32, 1.9) // the two angels by the ornament
    }
  }
  cornice(trim, rect(T1[1], YFC, T2[0], YTB), z(8.0), 0.5, 0.35, null)
  rectOn(trim, ca, cb, CW / 2, CW / 2 - 0.4, z(8.6), z(10.3), 0.04) // the carved frieze under the window
  archOn(trim, ca, cb, CW / 2, 3.3, z(10.5), z(23), 0.04, 10)
  archOn(win, ca, cb, CW / 2, 2.9, z(10.8), z(23), 0.08, 10)
  // the tracery: mullions dividing the great window into its lights, and a transom at the springing
  const lights = D ? 7 : 4
  for (let k = 1; k < lights; k++) rectOn(trim, ca, cb, CW / 2 - 2.9 + (5.8 * k) / lights, 0.09, z(10.8), z(23) + Math.sqrt(Math.max(0, 2.9 ** 2 - (-2.9 + (5.8 * k) / lights) ** 2)) * 0.85, 0.11)
  rectOn(trim, ca, cb, CW / 2, 2.9, z(22.9), z(23.15), 0.11)
  discOn(trim, ca, cb, CW / 2, z(30.5) - 3.4, 1.6, 0.08, 12)
  discOn(door, ca, cb, CW / 2, z(30.5) - 3.4, 1.25, 0.12, 12) // the clock, under the ornament
  archOn(trim, ca, cb, CW / 2, 2.4, F, z(4.4), 0.04, 8)
  archOn(door, ca, cb, CW / 2, 1.8, F, z(4.4), 0.08, 8)
  // St Benedict on his pedestal between the two portals (b9).
  {
    const sx = T2[0] - 0.9, sy = YFT - 0.2
    block(granite, trim, sx - 0.7, sy - 0.6, sx + 0.7, sy + 0.6, F, z(5.6), 0.1)
    figure(slate, sx, sy, z(5.6), 0.5, 2.6)
  }

  // The towers: shaft, string courses, belfry of three round-headed openings, pyramid roof,
  // statues at its corners (b9, b5), cross.
  const tower = ([x0, x1]: readonly [number, number], shaft: number, belfry: number, apex: number, portal: boolean) => {
    const r = rect(x0, YFT, x1, YTB), cx = (x0 + x1) / 2, cy = (YFT + YTB) / 2
    wall(granite, r, 0, z(shaft))
    cornice(trim, r, z(8), 0.5, 0.35, null)
    cornice(trim, r, z(shaft) - 0.6, 0.6, 0.35, null)
    capPoly(granite, r, z(shaft), true)
    const br = rect(x0 + 0.4, YFT + 0.4, x1 - 0.4, YTB - 0.4)
    wall(granite, br, z(shaft), z(belfry))
    cornice(trim, br, z(belfry) - 0.6, 0.7, 0.4, null)
    capPoly(granite, br, z(belfry), true)
    br.forEach((a, i) => {
      const b = br[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (const o of [-2.1, 0, 2.1]) {
        archOn(win, a, b, L / 2 + o, 0.6, z(shaft) + 1.2, z(belfry) - 2.2, 0.07, 6)
        if (D) rectOn(trim, a, b, L / 2 + o, 0.07, z(shaft) + 1.2, z(belfry) - 2.0, 0.1)
      }
    })
    r.forEach((a, i) => {
      const b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (b[1] > YTB - 0.1 && a[1] > YTB - 0.1) return // the back, against the nave
      const g = ground([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])
      for (const o of [-1.1, 1.1]) archOn(win, a, b, L / 2 + o, 0.7, Math.max(z(shaft - 12), g + 1), z(shaft - 4.5), 0.06, 6)
      if (g < z(3)) for (const o of [-1.3, 0, 1.3]) archOn(win, a, b, L / 2 + o, 0.45, Math.max(z(2.5), g + 1), z(5.5), 0.06, 4)
    })
    if (portal) {
      const a: XY = [x0, YFT], b: XY = [x1, YFT]
      archOn(trim, a, b, (x1 - x0) / 2, 1.9, F, z(4.0), 0.04, 8)
      archOn(door, a, b, (x1 - x0) / 2, 1.4, F, z(4.0), 0.08, 8)
    }
    spire(slate, [cx, cy], (x1 - x0) / 2 * 1.38, z(belfry), z(apex), 4, Math.PI / 4)
    cross(trim, [cx, cy], z(apex) - 0.3, 2.2, 0.28)
    // a statue on each corner of the belfry's cornice (b9: angels; b5)
    for (const [px, py] of [[br[0][0] + 0.5, br[0][1] + 0.5], [br[1][0] - 0.5, br[1][1] + 0.5], [br[2][0] - 0.5, br[2][1] - 0.5], [br[3][0] + 0.5, br[3][1] - 0.5]]) {
      block(granite, granite, px - 0.45, py - 0.45, px + 0.45, py + 0.45, z(belfry), z(belfry) + 0.5, 0.05)
      figure(granite, px, py, z(belfry) + 0.5, 0.36, 2.0)
    }
  }
  tower(T1, 36, 44, 54, false)
  tower(T2, 30, 36.5, 45, true)

  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : p[1] < YTB + 1 && p[0] > BX0 - 0.5 ? 0.9 : 0)
  return [
    { part: render, material: finish('sao-bento-render', 0xe6d8b8) },
    { part: tile, material: PALETTE.terracotta },
    { part: win, material: PALETTE.window },
    { part: granite, material: { ...finish('sao-bento-granite', 0xd6d2ca), floodlight: flood } },
    { part: trim, material: { ...PALETTE.trim, floodlight: flood } },
    { part: slate, material: finish('sao-bento-slate', 0x6b6866) },
  ]
}

if (import.meta.main) await saveLods(ID, NAME, build(false), build(true), { anchor: ANCHOR, bearing: BEARING }, 6500)
