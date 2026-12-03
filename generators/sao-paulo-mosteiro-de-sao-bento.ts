/**
 * Mosteiro de São Bento and its Basílica Abacial de Nossa Senhora da
 * Assunção (Richard Berndl, 1910–1922), Largo São Bento, Centro, São
 * Paulo: original procedural geometry, CC0-1.0, no textures.
 *   bun generators/sao-paulo-mosteiro-de-sao-bento.ts
 *
 * One model: the basilica is built against the monastery's south-east
 * wing, wall to wall, and the Colégio de São Bento is the monastery's
 * south-west corner block. Map frame: x east, y north, z up, metres, turned
 * to bearing 28.9° (the monastery's long axis and the basilica's nave; the
 * basilica's front looks down the axis to 208.9°, onto the Largo São
 * Bento). Origin on the lowest ground under the footprint. Anchor = OSM
 * relation/4611189's Nominatim centre, lng -46.6341649, lat -23.5433858.
 *
 * Feature list (the detail bar, rework 3, December 2026), low / detail:
 * Identity
 *  - the basilica's granite front: two square towers alike (c21, c25), each
 *    a shaft with a pair of tall round-headed lights, a belfry of three
 *    lights a face, a low attic and a stone pyramid with its cross, angels
 *    on the attic's corners: both; the belfry mullions, the attic's small
 *    openings, the pyramids' courses and the towers' corner strips: detail;
 *  - the centre bay: the great window with its tracery (four lights low,
 *    six detail), the clock, the carved balcony over the two portals and
 *    St Benedict on his pedestal between them, the aedicule with two
 *    angels on top, the dark roof of the nave behind (c21, c10, b8): both;
 *    the abbey's arms, the balcony's panels, the aedicule's niche: detail;
 *  - the long ochre monastery under red tiled roofs that run together
 *    (c25, c22): both; windows grouped per bay in the low model (the top
 *    storey's pair as one round-headed panel, the storeys under it as one
 *    more, the ground storey's arch); every storey's pair with sills, the
 *    pilaster every second bay and the course over the ground storey in
 *    the detail;
 *  - the Colégio's corner block (c24, c25, b12): a storey taller under a
 *    hipped roof, a curved gable with a round medallion on each street face,
 *    the two storeys of triple loggias under them, the portico on the Largo
 *    and the balcony on the west face: both; the loggias' columns and
 *    carved panels, per-storey windows: detail;
 *  - the frontispiece and lantern turret on the Largo front (c25, c20):
 *    three tall window strips, a square belfry with pinnacles, an
 *    octagonal lantern, dome and spirelet: both; transoms, the lantern's
 *    openings: detail.
 * Secondary
 *  - the balustrade with pinnacles from the turret to the basilica and the
 *    balcony over the door beside it (c25, c1, c20): both, balusters in the
 *    detail;
 *  - the west front over the valley (b12): the north-west pavilion under a
 *    steep flared pyramid with three tall strips, the west tower with its
 *    slits and round lantern, the north half a storey taller: both;
 *  - the basilica's east side: tall side walls with paired round-headed
 *    windows, the clerestory above (c15): both; the buttress piers: detail;
 *  - the angel relief on the east tower's corner (c21, c25): both, the
 *    figure in the detail.
 *  Left out: the carving of the frieze, capitals and tracery (too fine),
 *  the cloister faces (no photo), the dormers and chimneys on the inner
 *  roofs (no clear photo).
 *
 * Evidence
 *  - Plan: OSM relation/4611189 (the monastery: building=church,
 *    height 20.14, outers way/329385696 and way/1583300163, the cloisters
 *    way/424586783 and way/424586787 as inners) and way/1583300166 (the
 *    basilica), every node, turned into the frame and read as rectangular
 *    wings: the basilica 24 m across its front (two 8 m towers and an 8 m
 *    centre bay) and 53 m long, its nave 12.7 m wide between side chapels.
 *  - Heights, re-measured in rework 3 (no published heights were found).
 *    c21 is square on to the front with its verticals corrected; the
 *    towers' widths (7.8 and 8.2 m from OSM) set its scale on each tower's
 *    plane. Both towers read alike, within half a metre: the shaft's
 *    cornice at 25.8 m, the belfry's lights 26.6–30.5 m and its cornice
 *    32.5 m, the attic to 34.3 m, the pyramid's apex 40.4 m, the cross's top
 *    42.3 m; the centre bay's cornice 26 m, the great window 8.6–18.2 m,
 *    the clock's centre 22.8 m (1.75 m round), the balcony 6.2–8 m, the
 *    portals' heads 4.4 and 4.9 m. c25 (from across the Largo) agrees: both
 *    pyramids rise alike and the belfry's cornice stands about twice the
 *    Largo front's eaves. The earlier model's 54 m and 45 m towers and
 *    20 m Largo front (all estimated from upward views) were too tall and
 *    unequal; OSM's 20.14 m is the monastery's roof, not its eaves.
 *    The Largo front's parapet at 16 m (c21, scaled at the same plane);
 *    the Colégio 19 m to its cornice and 23.2 m to its gables (c24, c25);
 *    the west range's south half and the north and inner ranges 18–19 m
 *    (c25: the inner range's top storey shows over the front roof), its
 *    north half 20 m (b12); the turret's lantern to 24.9 m (c25).
 *  - Massing changed in rework 3: the old south-west pavilion's curved
 *    mansard with round dormers was the Colégio's hipped roof and curved
 *    gables (c24, c25, b12); the turret is the frontispiece c25 shows, not
 *    a small bell turret; the towers made alike (c21, c25); the pyramids
 *    are stone (c21), the nave's roof dark (c21).
 *  - Colour: the grey granite of the basilica (c21) #d6d2ca; the pyramids'
 *    and nave roof's darker stone #8a847c; the monastery's ochre render
 *    between the 2000s ochre (c25) and today's beige (c24) #dcc9a0; the
 *    tiles, palette terracotta.
 *  - The map's terrain is Mapterhorn z12 only here (z13–z15 404). Heights
 *    are taken over the Largo's ground at the basilica's front (`F`).
 *  - Photos (EVIDENCE, Wikimedia Commons):
 *    - c21 Wilfredo Rodríguez (Wilfredor), "Front of the Mosteiro de Sao Bento in Sao Paulo.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Front_of_the_Mosteiro_de_Sao_Bento_in_Sao_Paulo.jpg
 *    - c25 Pedu0303, "Década de 2000 Mosteiro Sao Bento.png", CC0.
 *      https://commons.wikimedia.org/wiki/File:D%C3%A9cada_de_2000_Mosteiro_Sao_Bento.png
 *    - c24 Wilfredo Rodríguez (Wilfredor), "Colégio de São Bento and the tower of the basilica of the Mosteiro de São Bento, São Paulo.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Col%C3%A9gio_de_S%C3%A3o_Bento_and_the_tower_of_the_basilica_of_the_Mosteiro_de_S%C3%A3o_Bento,_S%C3%A3o_Paulo.jpg
 *    - c22 Paulo.Torres.Neto, "Centro de São Paulo- Vista do Antigo Banco do Estado.JPG", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Centro_de_S%C3%A3o_Paulo-_Vista_do_Antigo_Banco_do_Estado.JPG
 *    - c1, c10, c15, c20 Oleg Yunakov, "2018-11-15 - Mosteiro de São Bento (São Paulo) - 001.jpg" (and 010, 015, 020), CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:2018-11-15_-_Mosteiro_de_S%C3%A3o_Bento_(S%C3%A3o_Paulo)_-_001.jpg
 *      https://commons.wikimedia.org/wiki/File:2018-11-15_-_Mosteiro_de_S%C3%A3o_Bento_(S%C3%A3o_Paulo)_-_010.jpg
 *      https://commons.wikimedia.org/wiki/File:2018-11-15_-_Mosteiro_de_S%C3%A3o_Bento_(S%C3%A3o_Paulo)_-_015.jpg
 *      https://commons.wikimedia.org/wiki/File:2018-11-15_-_Mosteiro_de_S%C3%A3o_Bento_(S%C3%A3o_Paulo)_-_020.jpg
 *    - b8 Morio, "Basilica de Sao Bento 2 Sao Paulo Brasil.jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Basilica_de_Sao_Bento_2_Sao_Paulo_Brasil.jpg
 *    - b9 Paulo JC Nogueira, "Igreja de São Bento, São Paulo, SP - panoramio.jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Igreja_de_S%C3%A3o_Bento,_S%C3%A3o_Paulo,_SP_-_panoramio.jpg
 *    - b12 Werner Haberkorn / Fotolabor / Museu Paulista, "Vista parcial do Mosteiro de São Bento. São Paulo-SP", public domain.
 *      https://commons.wikimedia.org/wiki/File:Werner_Haberkorn_-_Vista_parcial_do_Mosteiro_de_S%C3%A3o_Bento._S%C3%A3o_Paulo-SP.jpg
 *    - b5 MARCO AURÉLIO ESPARZA (Panoramio), "Avenida Prestes Maia cruzando a cidade de SP… vista do Edifício Altino Arantes", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Avenida_Prestes_Maia_cruzando_a_cidade_de_SP._A_esquerda,_o_edif%C3%ADcio_Mirante_do_Vale,_no_centro_o_Mosteiro_de_S%C3%A3o_Bento_e_a_direita_o_edif%C3%ADcio_colorido_da_Galeria_Pag%C3%A9_vista_do_Edif%C3%ADcio_Altino_Arantes_-_panoramio.jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Simplified or invented: the wings are rectangles; their tiled roofs run
 * together, each range's pitch from its width; the windows are one bay per
 * 3.6 m; the angels, St Benedict and the relief are posed masses; the
 * aedicule is three pinnacles, not its flamboyant tracery. Doubts: the
 * west front (only the 1950s view b12), the inner ranges' heights (c25
 * only), the cloister faces (no photo), and the portals' order (c21 and
 * c25 disagree; c25 and c1 put the main one west of St Benedict).
 *
 * Writes models/sao-paulo-mosteiro-de-sao-bento.glb (low) and a .detail.glb
 * (zoom 16 up), one step finer: every storey's windows with sills,
 * pilasters, balusters, the tracery's six lights, the belfry mullions, the
 * loggias' columns, the pyramids' courses.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, capPoly, circle, cornice, wall } from './atl-flatiron-building'
import { along, archOn, discOn, rectOn } from './phl-independence-hall'
import { hipRoof } from './chi-board-of-trade'
import { lathe } from './chi-aon-center'
import { type Parts, balustrade, balustradeRing, block, extrude, figure, finial, globe, gridGround, lowest, obox, parapet, rect, saveLods } from './sao-paulo-theatro-municipal'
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

/**
 * The monastery's wings, read off the OSM relation in the frame: [x0, y0, x1, y1, eaves over the
 * Largo]. The Largo front stands to 16 m (c21, c25), the west range's south half and the north and
 * inner ranges a storey taller (c24, c25: the inner range shows over the front roof), the west
 * range's north half a storey taller again over the valley (b12).
 */
type Wing = [number, number, number, number, number]
const WS: Wing = [-14.0, -25.6, 5.2, -1.75, 18.0] // the west range's south half
const WN: Wing = [-14.0, -1.75, 5.2, 36.4, 20.0] // its north half, over the valley (b12)
const NR: Wing = [-7.0, 36.4, 21.4, 48.0, 18.0] // the north range (its north face shared with way/424586918)
const IR: Wing = [5.2, -9.8, 36.8, 8.4, 19.0] // between the cloisters, a storey over the Largo front (c25)
const SR: Wing = [-1.5, -40.0, 36.8, -25.6, 16.0] // the Largo front, from the Colégio to the basilica
const CW1: Wing = [5.2, -25.6, 17.3, -9.8, 16.0] // west of the south cloister
const CW2: Wing = [33.1, -25.6, 36.8, -9.8, 16.0] // east of it, against the basilica
const WINGS: Wing[] = [WS, WN, NR, IR, SR, CW1, CW2]
const COL = [-14.6, -40.0, -1.5, -25.6] as const // the Colégio's corner block (c24, c25, b12)
const NW_PAV = [-15.7, 36.4, -7.0, 51.6] as const // the north-west pavilion (b12)
const W_TOWER = [-15.0, -6.0, -7.0, 2.5] as const // the tower in the west front (b12)
const TUR = 24.0 // the Largo front's frontispiece and lantern turret, its centre along x (c25)

// The basilica (OSM way/1583300166 in the frame).
const BX0 = 36.8, BX1 = 60.9 // its outer sides
const NX0 = 42.2, NX1 = 54.9 // the nave
const YFT = -38.6, YFC = -36.6, YTB = -30.7, YAP = 14.9 // tower fronts, the centre bay's front, the towers' backs, the apse end
const T1 = [BX0, 44.6] as const, T2 = [52.7, BX1] as const // the west and east towers

/**
 * A tiled range roof over a plan rectangle, its ridge along the longer side
 * (or `alongY`), each end either hipped (free) or gabled and run on `ext`
 * metres into the neighbouring range's roof, so the roofs join as they do
 * on the real building instead of each range being hipped on its own (b5, c22).
 * A gabled end against something taller is run on 0 m and shows its gable.
 */
function rangeRoof(tile: Part, end: Part, x0: number, y0: number, x1: number, y1: number, z0: number, alongY: boolean, hip0: boolean, hip1: boolean, ext0 = 0, ext1 = 0) {
  const w = alongY ? x1 - x0 : y1 - y0, rise = Math.min(4.2, 0.3 * w + 0.4), z1 = z0 + rise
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

/** A pilaster or pier on wall a→b: `hw` half-wide at s, standing `out` proud, z0..z1. */
function pier(p: Part, a: XY, b: XY, s: number, hw: number, out: number, z0: number, z1: number) {
  const { u, P } = along(a, b), c = P(s, 0, out / 2 - 0.02)
  obox(p, [c[0], c[1]], u, hw, out / 2 + 0.02, z0, z1)
}

/** A curved (segmental) gable on wall a→b, centred at s, `hw` half-wide, rising from z0 to z1, `t` thick. */
function curvedGable(p: Part, a: XY, b: XY, s: number, hw: number, z0: number, z1: number, t: number, seg: number) {
  const { u } = along(a, b), o: XY = [a[0] + u[0] * s, a[1] + u[1] * s]
  // the arc through (−hw, z0 + 0.6), (0, z1), (hw, z0 + 0.6): a segment of a circle
  const h = z1 - (z0 + 0.6), R = (hw * hw + h * h) / (2 * h), zc = z1 - R
  const poly: XY[] = [[-hw, z0], [hw, z0]]
  for (let k = 0; k <= seg; k++) {
    const x = hw - (2 * hw * k) / seg
    poly.push([x, zc + Math.sqrt(Math.max(0, R * R - x * x))])
  }
  // extrude's normal is to the left of dir; the wall's outside is n, so run d from −0.15 (out) to t in
  extrude(p, o, u, poly, -0.15, t)
}

function build(D: boolean): Parts {
  const render = new Part(), tile = new Part(), win = new Part(), granite = new Part(), trim = new Part(), slate = new Part()
  const door = slate
  const bal = { pier: D ? 2.2 : 3.2, step: D ? 0.42 : 0, t: 0.35 }

  const RAW = gridGround(TERRAIN, 70, 10)
  const foot: XY[] = [[-15.7, -40], [BX1, -40], [BX1, YAP], [22, 52], [-15.7, 52]]
  const LOW = lowest(foot, RAW)
  const ground = (p: XY) => RAW(p) - LOW
  const F = ground([(BX0 + BX1) / 2, YFT - 4]) // the Largo in front of the basilica
  const z = (h: number) => F + h

  /**
   * A wing's windows, one bay per 3.6 m on every free face, storeys of 4 m
   * down from the eaves (c25, c24, b12): the ground storey round-headed, the
   * top storey's round-headed pairs and the square pairs between. The low
   * model groups each bay's upper storeys into one round-headed panel; the
   * detail model draws every storey's pair, with sills, and a pilaster
   * every second bay (c25).
   */
  const windows = (r: XY[], top: number, skip: (a: XY, b: XY, own: XY[]) => boolean = () => false, pil = D) => {
    r.forEach((a, i) => {
      const b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 4 || skip(a, b, r)) return
      const n = Math.max(1, Math.round((L - 2) / 3.6)), w = (L - 2) / n
      for (let k = 0; k < n; k++) {
        const s = 1 + (k + 0.5) * w, p: XY = [a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L]
        const g = ground(p)
        const heads: number[] = []
        for (let h = top - 0.9; h - 2.6 > g + 0.6; h -= 4.0) heads.push(h)
        if (!heads.length) continue
        const gnd = heads.length > 1 ? heads.pop()! : null
        if (gnd !== null) archOn(win, a, b, s, 0.55, Math.max(g + 0.6, gnd - 3.0), gnd - 0.55, 0.06, D ? 6 : 4)
        if (D) {
          heads.forEach((h, j) => {
            if (j === 0) for (const o of [-0.42, 0.42]) archOn(win, a, b, s + o, 0.3, h - 2.3, h - 0.3, 0.06, 6)
            else {
              for (const o of [-0.42, 0.42]) rectOn(win, a, b, s + o, 0.3, h - 2.3, h - 0.2, 0.06)
              rectOn(trim, a, b, s, 0.85, h - 2.5, h - 2.3, 0.08) // the sill
            }
          })
        } else if (heads.length) {
          // the top storey's pair as one round-headed panel, the storeys under it as one more
          archOn(win, a, b, s, 0.72, heads[0] - 2.3, heads[0] - 0.72, 0.06, 4)
          if (heads.length > 1) rectOn(win, a, b, s, 0.72, heads[heads.length - 1] - 2.3, heads[1] - 0.2, 0.06)
        }
        if (pil && k % 2 === 0 && n > 2) pier(trim, a, b, s - w / 2, 0.3, 0.14, Math.max(0, g), top - 0.6)
      }
    })
  }
  const shared = (a: XY, b: XY, own: XY[]) => {
    // faces that stand against another wing or the basilica get no windows:
    // test a point just outside the face's middle
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const mx = (a[0] + b[0]) / 2 + ((b[1] - a[1]) / L) * 0.5, my = (a[1] + b[1]) / 2 - ((b[0] - a[0]) / L) * 0.5
    const boxes = [...WINGS, COL, NW_PAV, W_TOWER, [BX0, YFT, BX1, YAP]].filter(([x0, y0]) => !(x0 === own[0][0] && y0 === own[0][1]))
    return boxes.some(([x0, y0, x1, y1]) => mx > x0 && mx < x1 && my > y0 && my < y1)
  }

  // ── The monastery's wings: render walls, a cornice, red tiled roofs running together (c22, c25). ──
  for (const [x0, y0, x1, y1, e] of WINGS) {
    const r = rect(x0, y0, x1, y1)
    wall(render, r, 0, z(e))
    cornice(trim, r, z(e) - 0.6, 0.6, 0.45, null)
    windows(r, z(e) - 0.6, shared)
    if (D) cornice(trim, r, z(4.4), 0.3, 0.15, null) // the course over the ground storey (c25)
  }
  const o = 0.35 // eaves overhang
  rangeRoof(tile, render, WN[0] - o, WN[1], WN[2] + o, WN[3] + o, z(WN[4]), true, false, true) // north half, its gable over the south half
  rangeRoof(tile, render, WS[0] - o, WS[1], WS[2] + o, WS[3], z(WS[4]), true, false, false, 0, 0) // south half, gabled against the taller Colégio and north half
  rangeRoof(tile, render, NR[0], NR[1] - o, NR[2], NR[3], z(NR[4]), false, false, true, 0) // the north range, against the taller north half
  rangeRoof(tile, render, IR[0], IR[1] - o, IR[2], IR[3] + o, z(IR[4]), false, false, false, 0, 0) // between the cloisters, gabled at both ends
  rangeRoof(tile, render, SR[0], SR[1] - o, SR[2], SR[3] + o, z(SR[4]), false, false, false, 0, 0) // the Largo front, gabled against the Colégio and the tower
  rangeRoof(tile, render, CW1[0] - o, CW1[1], CW1[2] + o, CW1[3], z(CW1[4]), true, false, false, 4, 0) // west of the south cloister
  rangeRoof(tile, render, CW2[0] - o, CW2[1], CW2[2], CW2[3], z(CW2[4]), true, false, false, 2, 0) // east of it

  // ── The Colégio's corner block (c24, c25, b12): a storey over the Largo front, a hipped roof,
  // a curved gable with a round medallion on each street face, stacked loggias under them and the
  // Faculdade's portico on the Largo. ──
  {
    const [x0, y0, x1, y1] = COL, r = rect(x0, y0, x1, y1), E = z(19)
    wall(render, r, 0, E)
    cornice(trim, r, E - 0.7, 0.7, 0.5, null)
    if (D) cornice(trim, r, z(4.4), 0.3, 0.15, null)
    hipRoof(tile, x0 - 0.4, y0 - 0.4, x1 + 0.4, y1 + 0.4, E, z(24.0))
    const faces: [XY, XY][] = [[[x0, y0], [x1, y0]], [[x0, y1], [x0, y0]]] // the Largo (south) and west faces
    for (const [a, b] of faces) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), c = L / 2
      curvedGable(render, a, b, c, 4.2, E - 0.1, z(23.2), 0.5, D ? 10 : 6)
      discOn(trim, a, b, c, z(21.0), 1.1, 0.12, D ? 16 : 10) // the medallion
      // the loggias: two storeys of three arches over the entrance (c24)
      for (const [h0, h1] of [[z(9.0), z(11.6)], [z(13.0), z(15.6)]]) for (const dx of [-1.3, 0, 1.3]) archOn(win, a, b, c + dx, 0.5, h0, h1 - 0.5, 0.06, D ? 6 : 4)
      if (D) {
        rectOn(trim, a, b, c, 2.1, z(11.8), z(12.8), 0.08) // the carved panels between them
        for (const dx of [-1.95, -0.65, 0.65, 1.95]) for (const [h0, h1] of [[z(9.0), z(11.1)], [z(13.0), z(15.1)]]) pier(trim, a, b, c + dx, 0.14, 0.25, h0, h1)
      }
      // the outer bays: three storeys of windows each side, grouped in the low model
      for (const dx of [-4.6, 4.6]) {
        if (D) for (const h of [z(8.6), z(12.6), z(16.6)]) archOn(win, a, b, c + dx, 0.5, h - 2.2, h - 0.5, 0.06, 6)
        else archOn(win, a, b, c + dx, 0.55, z(6.4), z(16.0), 0.06, 4)
        archOn(win, a, b, c + dx, 0.55, z(1.4), z(3.6), 0.06, D ? 6 : 4)
      }
    }
    // the Faculdade's portico on the Largo: a projecting porch of three arches under a lettered beam (c24)
    {
      const c: XY = [(x0 + x1) / 2, y0]
      block(granite, trim, c[0] - 2.6, y0 - 1.4, c[0] + 2.6, y0, z(0) - 1.5, z(5.4), 0.1)
      for (const dx of [-1.5, 0, 1.5]) archOn(door, [c[0] - 2.6, y0 - 1.4], [c[0] + 2.6, y0 - 1.4], 2.6 + dx, 0.55, z(0.2), z(3.4), 0.05, D ? 6 : 4)
      rectOn(slate, [c[0] - 2.6, y0 - 1.4], [c[0] + 2.6, y0 - 1.4], 2.6, 2.2, z(4.2), z(5.0), 0.05) // the dark lettered beam
    }
    // the west face's balcony on brackets under the loggias (c24)
    {
      const c = (y1 - y0) / 2, a: XY = [x0, y1], b: XY = [x0, y0], y = y1 - c
      block(trim, trim, x0 - 1.0, y - 2.2, x0, y + 2.2, z(7.6), z(7.9), 0.05)
      if (D) balustrade(trim, [x0 - 0.85, y - 2.1], [x0 - 0.85, y + 2.1], z(7.9), z(8.9), { ...bal, ends: true })
      else parapet(trim, rect(x0 - 1.0, y - 2.2, x0, y + 2.2), z(7.9), z(8.8), 0.2)
      void a; void b
    }
  }

  // ── The Largo front's frontispiece and lantern turret (c25, c20): a bay a little proud with three
  // tall window strips, then a square belfry over the eaves, an octagonal lantern, a small dome
  // and spirelet, with pinnacles round its foot. ──
  {
    const x0 = TUR - 2.6, x1 = TUR + 2.6, y0 = SR[1] - 0.8, y1 = SR[1]
    const fr = rect(x0, y0, x1, y1)
    wall(render, fr, 0, z(17.0))
    cornice(trim, fr, z(16.4), 0.6, 0.4, null)
    capPoly(render, fr, z(17.0), true)
    const a: XY = [x0, y0], b: XY = [x1, y0]
    for (const dx of [-1.2, 0, 1.2]) rectOn(win, a, b, 2.6 + dx, 0.36, z(4.2), z(13.6), 0.06)
    if (D) {
      for (const dx of [-1.2, 0, 1.2]) for (const h of [z(7.4), z(10.6)]) rectOn(trim, a, b, 2.6 + dx, 0.36, h, h + 0.18, 0.08) // transoms
      rectOn(trim, a, b, 2.6, 2.3, z(3.4), z(4.0), 0.1) // the carved panel under them (c20)
      for (const dx of [-0.6, 0.6]) rectOn(win, a, b, 2.6 + dx, 0.3, z(14.4), z(15.8), 0.06)
    } else rectOn(win, a, b, 2.6, 0.9, z(14.4), z(15.8), 0.06)
    archOn(door, a, b, 2.6, 0.9, ground([TUR, y0]) + 0.1, z(2.6), 0.06, D ? 6 : 4)
    // the belfry over the eaves
    const c: XY = [TUR, SR[1] + 1.2], h = 1.9, br = rect(c[0] - h, c[1] - h, c[0] + h, c[1] + h)
    wall(render, br, z(15.0), z(19.6))
    cornice(trim, br, z(19.1), 0.5, 0.35, null)
    capPoly(trim, br, z(19.6), true)
    br.forEach((p, i) => {
      const q = br[(i + 1) % 4]
      archOn(win, p, q, h, 0.6, z(17.2), z(18.5), 0.06, D ? 6 : 4)
      if (D) for (const dx of [-0.95, 0.95]) archOn(win, p, q, h + dx, 0.22, z(17.6), z(18.4), 0.06, 4)
    })
    for (const [px, py] of br) finial(trim, [px + Math.sign(c[0] - px) * 0.3, py + Math.sign(c[1] - py) * 0.3], z(19.6), D ? 1.5 : 1.2, 0.22, D ? 8 : 4)
    // the octagonal lantern, its dome and spirelet
    const lr = circle(c, 1.3, 8, Math.PI / 8)
    wall(render, lr, z(19.6), z(22.0))
    cornice(trim, lr, z(21.7), 0.3, 0.2, null)
    if (D) lr.forEach((p, i) => archOn(win, p, lr[(i + 1) % 8], Math.hypot(lr[(i + 1) % 8][0] - p[0], lr[(i + 1) % 8][1] - p[1]) / 2, 0.25, z(20.2), z(21.2), 0.05, 4))
    lathe(trim, c[0], c[1], [[1.45, z(22.0)], [1.3, z(22.6)], [0.9, z(23.1)], [0.35, z(23.4)], [0.15, z(24.3)], [0, z(24.9)]], D ? 12 : 8)
    globe(trim, c, z(24.4), 0.18, 6, 3)
  }

  // The balustrade along the Largo front from the turret to the basilica, with pinnacles (c25, c1),
  // the balcony on brackets over the door beside the basilica (c25, c20) and that door.
  {
    const y = SR[1] + 0.2, e = z(SR[4])
    balustrade(trim, [TUR + 2.7, y], [BX0 - 0.2, y], e, e + 1.0, { ...bal, ends: true })
    for (let x = TUR + 3.4; x < BX0 - 0.3; x += (BX0 - TUR - 3.6) / 3) finial(trim, [x, y], e + 1.0, D ? 1.2 : 1.0, 0.2, D ? 8 : 4)
    const a: XY = [SR[0], SR[1]], b: XY = [SR[2], SR[1]], dc = 32.6 - SR[0]
    block(trim, trim, 30.4, SR[1] - 1.0, 35.2, SR[1], z(5.0), z(5.3), 0.05)
    if (D) balustrade(trim, [30.5, SR[1] - 0.85], [35.1, SR[1] - 0.85], z(5.3), z(6.3), { ...bal, ends: true })
    else parapet(trim, rect(30.4, SR[1] - 1.0, 35.2, SR[1]), z(5.3), z(6.2), 0.2)
    archOn(trim, a, b, dc, 1.25, ground([32.6, SR[1]]), z(3.0), 0.04, D ? 8 : 4)
    archOn(door, a, b, dc, 0.95, ground([32.6, SR[1]]), z(3.0), 0.07, D ? 8 : 4)
  }

  // ── The west front over the valley (b12). ──
  // The north-west pavilion: under a steep pyramid with flared eaves, three tall window strips.
  {
    const [x0, y0, x1, y1] = NW_PAV, r = rect(x0, y0, x1, y1), E = z(WN[4] + 0.8)
    wall(render, r, 0, E)
    cornice(trim, r, E - 0.6, 0.6, 0.45, null)
    hipRoof(tile, x0 - 1.4, y0 - 1.4, x1 + 0.5, y1 + 0.5, E - 0.2, E + 1.2) // the flared skirt
    hipRoof(tile, x0 + 0.2, y0 + 0.2, x1 - 0.2, y1 - 0.2, E + 0.9, z(27.5), 1.5)
    finial(trim, [(x0 + x1) / 2, (y0 + y1) / 2 + 0.75], z(27.4), 1.4, 0.2, D ? 8 : 4)
    windows(r, E - 0.6, (p, q, own) => shared(p, q, own) || (Math.abs(p[0] - x0) < 0.1 && Math.abs(q[0] - x0) < 0.1))
    const wa: XY = [x0, y1], wb: XY = [x0, y0], L = y1 - y0
    for (const sx of [-1.2, 0, 1.2]) rectOn(win, wa, wb, L / 2 + sx, 0.4, z(5), E - 1.2, 0.07)
    for (const sx of [L / 2 - 4.5, L / 2 + 4.5]) {
      if (D) for (let h = E - 1.2; h > ground([x0, y0 + L / 2]) + 2.5; h -= 4) archOn(win, wa, wb, sx, 0.6, h - 2.2, h - 0.6, 0.06, 6)
      else archOn(win, wa, wb, sx, 0.65, Math.max(z(5), ground([x0, y0 + L / 2]) + 1.5), E - 1.8, 0.06, 4)
    }
  }
  // The west tower: tall slit windows, a parapet and a round lantern on top.
  {
    const [x0, y0, x1, y1] = W_TOWER, r = rect(x0, y0, x1, y1), T = z(WN[4] + 4.5)
    wall(render, r, 0, T)
    cornice(trim, r, T - 0.6, 0.6, 0.45, null)
    if (D) balustradeRing(trim, r, T, T + 1, bal)
    else parapet(trim, r, T, T + 1, 0.3)
    block(tile, tile, x0 + 0.3, y0 + 0.3, x1 - 0.3, y1 - 0.3, T - 0.4, T + 0.2, 0.05)
    for (const s of [2.4, 4.25, 6.1]) rectOn(win, [x0, y1], [x0, y0], s, 0.5, z(6), T - 2.5, 0.08)
    if (D) for (const s of [2.4, 4.25, 6.1]) for (let h = z(10); h < T - 3; h += 4) rectOn(trim, [x0, y1], [x0, y0], s, 0.5, h, h + 0.2, 0.1)
    for (const s of [2.6, 5.9]) archOn(win, [x0, y0], [x1, y0], s, 0.45, T - 4.6, T - 2.2, 0.06, D ? 6 : 4)
    const lc: XY = [(x0 + x1) / 2, (y0 + y1) / 2], lr = circle(lc, 2.3, D ? 12 : 8)
    wall(render, lr, T + 0.2, T + 3.0)
    cornice(trim, lr, T + 2.6, 0.4, 0.3, null)
    lathe(tile, lc[0], lc[1], [[2.55, T + 3.0], [1.9, T + 3.6], [0.6, T + 4.0], [0, T + 4.1]], D ? 12 : 8)
    if (D) lr.forEach((p, i) => i % 2 === 0 && archOn(win, p, lr[(i + 1) % lr.length], Math.hypot(lr[(i + 1) % lr.length][0] - p[0], lr[(i + 1) % lr.length][1] - p[1]) / 2, 0.3, T + 0.9, T + 2.0, 0.05, 4))
  }
  // ── The basilica: nave, side chapels, the front with its two equal towers (c21, c25). ──
  const NAVE_EAVE = z(22), NAVE_RIDGE = z(29.5)
  wall(granite, rect(NX0, YTB, NX1, YAP - 1.0), 0, NAVE_EAVE)
  cornice(trim, rect(NX0, YTB, NX1, YAP - 1.0), NAVE_EAVE - 0.6, 0.6, 0.35, null)
  hipRoof(slate, NX0 - 0.4, YFC + 0.4, NX1 + 0.4, YAP - 0.8, NAVE_EAVE, NAVE_RIDGE) // the dark roof over the nave shows behind the front (c21)
  for (const [x0, x1] of [[BX0, NX0], [NX1, BX1]]) {
    const r = rect(x0, YTB, x1, -0.6)
    wall(granite, r, 0, z(14.5)) // the side walls stand to about 14.5 m (c15)
    cornice(trim, r, z(13.9), 0.5, 0.3, null)
    block(slate, slate, x0 + 0.2, YTB + 0.2, x1 - 0.2, -0.8, z(14.1), z(15.1), 0.1)
  }
  // Clerestory windows down the nave and round-headed windows in the chapels (c15).
  for (const [x, dir] of [[NX0, -1], [NX1, 1]] as [number, number][]) {
    const a: XY = dir > 0 ? [x, YTB] : [x, YAP], b: XY = dir > 0 ? [x, YAP] : [x, YTB]
    for (let s = 4; s < YAP - YTB - 2; s += 5.5) {
      if (D) archOn(trim, a, b, s, 1.15, z(15.8), z(19.6), 0.03, 6)
      archOn(win, a, b, s, 0.9, z(16.1), z(19.6), 0.06, 6)
    }
  }
  for (let y = YTB + 4; y < -2; y += 5.5) {
    // the east side's windows, a pair to each bay (c15)
    for (const o of [-0.8, 0.8]) archOn(win, [BX1, YTB], [BX1, -0.6], y - YTB + o, 0.5, z(6.5), z(11.5), 0.06, D ? 6 : 4)
    if (D) pier(granite, [BX1, YTB], [BX1, -0.6], y - YTB + 2.75, 0.35, 0.35, 0, z(13.6))
  }

  // The centre bay between the towers (c21, c10, b8): the great window and its tracery, the clock
  // and the abbey's arms under it, the two portals with St Benedict between them under a carved
  // balcony, and the pinnacled aedicule with two angels on top.
  const ca: XY = [T1[1], YFC], cb: XY = [T2[0], YFC], CW = T2[0] - T1[1], cx = (T1[1] + T2[0]) / 2
  wall(granite, rect(T1[1], YFC, T2[0], YTB), 0, z(26))
  cornice(trim, rect(T1[1], YFC, T2[0], YTB), z(25.4), 0.6, 0.35, null)
  capPoly(granite, rect(T1[1], YFC, T2[0], YTB), z(26), true)
  if (D) balustrade(trim, [T1[1] + 0.2, YFC + 0.3], [T2[0] - 0.2, YFC + 0.3], z(26), z(26.9), { ...bal, ends: true })
  else parapet(trim, rect(T1[1], YFC, T2[0], YFC + 0.6), z(26), z(26.9), 0.3)
  {
    const cy = YFC + 0.9
    block(granite, trim, cx - 1.3, cy - 0.8, cx + 1.3, cy + 0.8, z(26), z(28.4), 0.15)
    if (D) archOn(win, [cx - 1.3, cy - 0.8], [cx + 1.3, cy - 0.8], 1.3, 0.5, z(26.6), z(27.6), 0.06, 6) // its niche
    spire(granite, [cx, cy], 1.1, z(28.4), z(32.3), 4, Math.PI / 4)
    finial(trim, [cx, cy], z(32.1), 0.9, 0.18, D ? 8 : 4)
    for (const dx of [-1.6, 1.6]) {
      spire(granite, [cx + dx, cy], 0.42, z(26.9), z(30.0), 4, Math.PI / 4)
      figure(granite, cx + dx * 0.62, cy - 1.0, z(26), 0.3, 1.7) // the two angels by the aedicule
    }
  }
  cornice(trim, rect(T1[1], YFC, T2[0], YTB), z(6.0), 0.4, 0.3, null)
  // the carved balcony over the portals, its panels of crosses (c21, b8)
  block(granite, trim, T1[1] - 0.2, YFC - 0.9, T2[0] + 0.2, YFC, z(6.2), z(8.0), 0.1)
  if (D) for (let k = 0; k < 6; k++) rectOn(trim, [T1[1] - 0.2, YFC - 0.9], [T2[0] + 0.2, YFC - 0.9], 0.9 + (k * (CW - 1.4)) / 5, 0.5, z(6.6), z(7.6), 0.05)
  archOn(trim, ca, cb, CW / 2, 3.3, z(8.4), z(15.3), 0.04, D ? 12 : 8)
  archOn(win, ca, cb, CW / 2, 2.9, z(8.6), z(15.3), 0.08, D ? 12 : 8)
  // the tracery: mullions dividing the great window into its lights, and a transom at the springing
  const lights = D ? 6 : 4
  for (let k = 1; k < lights; k++) {
    const dx = -2.9 + (5.8 * k) / lights
    rectOn(trim, ca, cb, CW / 2 + dx, D ? 0.08 : 0.09, z(8.6), z(15.3) + Math.sqrt(Math.max(0, 2.9 ** 2 - dx ** 2)) * 0.82, 0.11)
  }
  rectOn(trim, ca, cb, CW / 2, 2.9, z(15.2), z(15.45), 0.11)
  discOn(trim, ca, cb, CW / 2, z(22.8), 1.75, 0.08, D ? 20 : 12)
  discOn(slate, ca, cb, CW / 2, z(22.8), 1.4, 0.12, D ? 20 : 12) // the clock
  if (D) discOn(trim, ca, cb, CW / 2, z(20.2), 0.7, 0.1, 10) // the abbey's arms under it
  // the portals: the main one west of St Benedict, the smaller east of him (c25, c1)
  for (const [dx, hw, top] of [[-2.0, 1.25, 4.9], [2.15, 1.0, 4.4]] as [number, number, number][]) {
    archOn(trim, ca, cb, CW / 2 + dx, hw + 0.35, F, z(top), 0.04, D ? 8 : 6)
    archOn(door, ca, cb, CW / 2 + dx, hw, F, z(top), 0.08, D ? 8 : 6)
  }
  // St Benedict on his pedestal between the two portals (c21, b8).
  {
    const sy = YFC - 1.4
    block(granite, trim, cx - 0.6, sy - 0.5, cx + 0.6, sy + 0.5, F, z(3.6), 0.1)
    figure(slate, cx, sy, z(3.6), 0.45, 3.3)
  }

  // The towers (c21: alike, 26 m to the belfry, its cornice at 32.5 m, a low attic under a stone
  // pyramid to 40.4 m and the cross to 42.3 m): a plinth course, string courses, small slit windows,
  // a pair of tall round-headed lights, the belfry's three lights a face, angels on the corners.
  const tower = ([x0, x1]: readonly [number, number], outer: [XY, XY][]) => {
    const r = rect(x0, YFT, x1, YTB), cx = (x0 + x1) / 2, cy = (YFT + YTB) / 2
    wall(granite, r, 0, z(25.8))
    cornice(trim, r, z(6.0), 0.4, 0.3, null)
    cornice(trim, r, z(25.2), 0.6, 0.35, null)
    capPoly(granite, r, z(25.8), true)
    if (D) for (const [px, py] of r) block(granite, null, px - Math.sign(px - cx) * 0.5 - 0.35, py - Math.sign(py - cy) * 0.5 - 0.35, px - Math.sign(px - cx) * 0.5 + 0.35, py - Math.sign(py - cy) * 0.5 + 0.35, z(6.2), z(25.0), 0.05)
    const br = rect(x0 + 0.3, YFT + 0.3, x1 - 0.3, YTB - 0.3)
    wall(granite, br, z(25.8), z(32.5))
    cornice(trim, br, z(31.9), 0.6, 0.4, null)
    br.forEach((a, i) => {
      const b = br[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (const o of [-2.0, 0, 2.0]) {
        archOn(win, a, b, L / 2 + o, 0.55, z(26.6), z(29.9), 0.07, 6)
        if (D) rectOn(trim, a, b, L / 2 + o, 0.07, z(26.6), z(30.2), 0.1)
      }
      if (D) rectOn(trim, a, b, L / 2, 3.0, z(26.2), z(26.5), 0.1) // the sill course
    })
    // the attic over the belfry: small square openings, corner pedestals with the angels (c21)
    const ar = rect(x0 + 0.8, YFT + 0.8, x1 - 0.8, YTB - 0.8)
    wall(granite, ar, z(32.5), z(34.3))
    if (D) ar.forEach((a, i) => {
      const b = ar[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (const o of [-1.4, 0, 1.4]) rectOn(win, a, b, L / 2 + o, 0.22, z(33.0), z(33.7), 0.05)
    })
    spire(slate, [cx, cy], ((x1 - x0) / 2 - 0.5) * Math.SQRT2, z(34.3), z(40.4), 4, Math.PI / 4)
    if (D) for (const [h, f] of [[z(35.8), 0.75], [z(37.6), 0.46]] as [number, number][]) {
      const hw = ((x1 - x0) / 2 - 0.5) * f
      cornice(slate, rect(cx - hw, cy - hw, cx + hw, cy + hw), h, 0.25, 0.12, null) // the pyramid's courses
    }
    finial(trim, [cx, cy], z(40.2), 0.6, 0.25, D ? 8 : 4)
    cross(trim, [cx, cy], z(40.7), 1.6, 0.22)
    for (const [px, py] of br) {
      const qx = px + Math.sign(cx - px) * 0.5, qy = py + Math.sign(cy - py) * 0.5
      block(granite, granite, qx - 0.45, qy - 0.45, qx + 0.45, qy + 0.45, z(32.5), z(32.9), 0.05)
      figure(granite, qx, qy, z(32.9), 0.36, 2.3)
    }
    // the shaft's pair of tall lights and its slit windows, on the front and the outer side
    for (const [a, b] of outer) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (const o of [-1.0, 1.0]) archOn(win, a, b, L / 2 + o, 0.55, z(18.0), z(22.9), 0.06, 6)
      if (D) for (const o of [-1.0, 1.0]) rectOn(trim, a, b, L / 2 + o, 0.75, z(17.7), z(18.0), 0.08)
      for (const h of [z(7.6), z(13.6)]) if (h > ground([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]) + 1) rectOn(win, a, b, L / 2 + (h < z(10) ? 0 : 1.4), 0.24, h, h + 1.5, 0.06)
    }
    // the front's three small lights in the plinth (c21)
    for (const o of [-1.0, 0, 1.0]) rectOn(win, [x0, YFT], [x1, YFT], (x1 - x0) / 2 + o, 0.26, z(1.8), z(4.4), 0.06)
  }
  tower(T1, [[[T1[0], YFT], [T1[1], YFT]]]) // the west tower: its west face is against the monastery to the eaves
  tower(T2, [[[T2[0], YFT], [T2[1], YFT]], [[T2[1], YFT], [T2[1], YTB]]])
  // the west tower's west face above the monastery's roof: the pair of lights
  for (const o of [-1.0, 1.0]) archOn(win, [T1[0], YTB], [T1[0], YFT], (YTB - YFT) / 2 + o, 0.55, z(20.8), z(23.0), 0.06, 6)
  // the angel relief on the east tower's corner (c21, c25)
  block(granite, trim, T2[1] - 0.9, YFT - 0.6, T2[1] + 0.1, YFT, z(11.4), z(14.4), 0.1)
  if (D) figure(granite, T2[1] - 0.4, YFT - 0.35, z(11.6), 0.32, 2.6)

  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : p[1] < YTB + 1 && p[0] > BX0 - 0.5 ? 0.9 : 0)
  return [
    { part: render, material: finish('sao-bento-render', 0xdcc9a0) },
    { part: tile, material: PALETTE.terracotta },
    { part: win, material: PALETTE.window },
    { part: granite, material: { ...finish('sao-bento-granite', 0xd6d2ca), floodlight: flood } },
    { part: trim, material: { ...PALETTE.trim, floodlight: flood } },
    { part: slate, material: finish('sao-bento-slate', 0x8a847c) },
  ]
}

if (import.meta.main) await saveLods(ID, NAME, build(false), build(true), { anchor: ANCHOR, bearing: BEARING }, 6500)
