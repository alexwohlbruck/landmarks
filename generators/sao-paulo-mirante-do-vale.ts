/**
 * Edifício Mirante do Vale (Palácio Zarzur Kogan; Waldomiro Zarzur and Aron
 * Kogan, 1960–1966), Avenida Prestes Maia, Vale do Anhangabaú, São Paulo:
 * original procedural geometry, CC0-1.0, no textures.
 *   bun generators/sao-paulo-mirante-do-vale.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 24.1° so the
 * slab's long axis runs along x (to 114.1°). Origin on the lowest ground
 * under the footprint. Anchor = OSM way/182007184's Nominatim centre,
 * lng -46.6353882, lat -23.5421864.
 *
 * Identity, in order: the plain, very tall slab, its two broad faces a
 * dense grey grid of strip windows, its narrow ends blank beige concrete
 * wrapping the corners; the open dark cage of the top storeys, its frame
 * and floor slabs standing clear of a recessed core; the bulk itself, for
 * decades the tallest building in Brazil. Secondary: the pale stair core up
 * the north face, widening twice (m10); the dark glazed ground storeys
 * behind piers (m6, m10); the dishes in the cage (m7).
 *
 * Feature list (the detail bar, rework 3, December 2026), low / detail:
 *  - slab and height: both;
 *  - broad faces: low, glass grouped three storeys to a panel, 17 m bays;
 *    detail, every storey's strip broken every 3.7 m at the frame's lines;
 *  - beige end walls and their 1.3 m returns onto the broad faces (m6): both;
 *  - the open crown: frame, three slabs, columns every 5.6 m, the end
 *    walls rising through it as fins, the dark core: both;
 *  - the dishes in the crown (m7): both, rounder in the detail;
 *  - the stair core on the north face with its two wider stages (m10):
 *    both; its slit windows every third storey in the detail;
 *  - the glazed ground storeys and the piers before them: both, a pier
 *    every 7.4 m in the low model and every 3.7 m in the detail;
 *  - left out: the steel fire escape on the stair core (m13; thin rails
 *    and treads, too fine for either model), the air conditioners and the
 *    window frames every metre or so (texture-like), the low podium
 *    blocks beside the slab (separate OSM buildings).
 *
 * Evidence
 *  - Plan: OSM way/182007184 (height 170, building:levels 51), every node,
 *    turned into the frame (the in-line node at x -7.3 on the south face
 *    dropped): 70 m long and 18.4 m deep, the east end cut on
 *    a slant.
 *  - Height: 170 m and 51 storeys (pt.wikipedia "Mirante do Vale", en.wikipedia;
 *    OSM). Read here as the roof's frame at 170 m, the open crown from
 *    150 m (m1: the dark cage is the top eighth of the shaft), storeys of
 *    3.1 m below it.
 *  - Faces: m1 (the broad south-west face, square on), m4 (close-up: grey
 *    frames round dark glass, every storey), m3 (the blank end wall beside
 *    the grid), m5 (from high up to the south-east: the beige end walls,
 *    the crown).
 *  - Colour: the grey of the frames (m4) #c4c6c4; the glass a light
 *    grey-blue window-2 #8a98a5, as the face reads grey by day (m1); the end walls' beige concrete (m5) #d9d0bf; the crown's dark
 *    recess #4f555c.
 *  - The map's terrain is Mapterhorn z12 only here (z13–z15 404) and falls
 *    about 7.5 m from the west end to the east along the slab. The height
 *    is taken over the ground at the slab's middle (LIFT), as for the
 *    sibling centre towers.
 *  - Photos (EVIDENCE, Wikimedia Commons):
 *    - m1 Wilfredor, "Mirante do Vale Building.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Mirante_do_Vale_Building.jpg
 *    - m3 paulisson miura, "Mirante do Vale (São Paulo, SP) (12139184864).jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:Mirante_do_Vale_(S%C3%A3o_Paulo,_SP)_(12139184864).jpg
 *    - m4 Wilfredor, "Mirante do Vale Building Facade.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Mirante_do_Vale_Building_Facade.jpg
 *    - m7 paulisson miura, "Mirante do Vale (São Paulo, SP) (14158168136).jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:Mirante_do_Vale_(S%C3%A3o_Paulo,_SP)_(14158168136).jpg
 *    - m8 Wilfredor, "Mirante do Vale Building Facade 2.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Mirante_do_Vale_Building_Facade_2.jpg
 *    - m5 Rafael Acorsi, "Viaduto Santa Ifigênia e Mirante do Vale.jpg", CC BY-SA 2.0.
 *      https://commons.wikimedia.org/wiki/File:Viaduto_Santa_Ifig%C3%AAnia_e_Mirante_do_Vale.jpg
 *    - m6 Lukaaz, "Mirante do Vale - by Lucas.JPG", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Mirante_do_Vale_-_by_Lucas.JPG
 *    - m10 joao batista Shimoto, "Edificio Mirante do Vale. - panoramio.jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Edificio_Mirante_do_Vale._-_panoramio.jpg
 *    - m13 Gaf.arq, "Escada de segurança - Edifício Mirante do Vale - São Paulo - Brasil (Fire escape in São Paulo).jpg", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Escada_de_seguran%C3%A7a_-_Edif%C3%ADcio_Mirante_do_Vale_-_S%C3%A3o_Paulo_-_Brasil_(Fire_escape_in_S%C3%A3o_Paulo).jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Simplified: one strip window per storey on the broad faces (m4, m8),
 * glass 1.8 m tall over a 1.3 m spandrel, broken by a mullion line every
 * 3.7 m in the detail model and grouped three storeys to a panel in the
 * low one (the real window frames, every metre or so, are left out); the
 * dishes in the crown's cage (m7) as flat discs; the air conditioners and
 * the low entrance canopies (no photo shows them clearly) are left out.
 * The stair core's place along the north face (three quarters of the way
 * from the east end) and the heights of its two wider stages (42–50 m,
 * 62–78 m) are read from one upward view (m10) and are estimates. Doubts:
 * the crown's depth and how far its core is set back (only distant
 * photos), the stair core (one photo), and the absolute height on the
 * coarse slope.
 *
 * Writes models/sao-paulo-mirante-do-vale.glb (low) and a .detail.glb
 * (zoom 16 up) with every storey's windows, more piers and the core's slits.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type XY, at, capPoly, ccw, offset, wall } from './atl-flatiron-building'
import { block, gridGround, lowest, saveLods } from './sao-paulo-theatro-municipal'
import { discOn, rectOn } from './phl-independence-hall'

const ID = 'sao-paulo-mirante-do-vale'
const NAME = 'Edifício Mirante do Vale'
const ANCHOR = { lng: -46.6353882, lat: -23.5421864 }
const BEARING = 24.1

/** Mapterhorn z12 (`terrain.ts grid -46.6353882 -23.5421864 40 10 --bearing 24.1`), rows y = +40 … -40. */
const TERRAIN = [
  [12.0, 10.9, 9.0, 7.2, 5.5, 4.0, 2.5, 1.6, 1.7],
  [11.2, 10.2, 8.7, 7.1, 5.7, 4.0, 2.6, 1.4, 1.5],
  [10.4, 9.5, 8.7, 7.3, 6.0, 4.3, 2.8, 1.7, 1.1],
  [9.6, 9.0, 8.5, 7.4, 6.3, 4.7, 3.1, 1.7, 0.3],
  [8.9, 8.7, 8.1, 7.4, 6.4, 5.0, 3.1, 1.4, 0.0],
  [8.6, 8.5, 8.0, 7.3, 6.2, 4.9, 3.0, 1.3, 0.2],
  [8.4, 8.4, 8.2, 7.4, 6.3, 5.0, 3.6, 1.8, 0.4],
  [8.7, 8.6, 8.4, 7.8, 6.9, 5.6, 4.3, 3.0, 2.2],
  [9.0, 9.1, 8.9, 8.4, 7.4, 6.5, 5.6, 4.8, 4.2],
]

/** OSM way/182007184 in the frame, its in-line nodes dropped. */
const RING: XY[] = ccw([[-38.23, -9.2], [28.54, -8.68], [30.3, -0.2], [31.63, 9.19], [-38.22, 9.17]])

const H = 170 // published height
const CROWN = 150 // where the open crown begins

function build(D: boolean) {
  const concrete = new Part(), win = new Part(), frame = new Part(), dark = new Part(), roof = new Part()

  const RAW = gridGround(TERRAIN, 40, 10)
  const LOW = lowest(RING, RAW)
  const ground = (p: XY) => RAW(p) - LOW
  const LIFT = ground([-4, 0]) // the slab's middle
  const z = (h: number) => LIFT + h

  // ── The shaft: broad faces of grouped glass on a pale frame, beige end walls wrapping their
  // corners (m6), the glazed ground storeys on piers (m6, m10). ──
  wall(concrete, RING, 0, z(CROWN))
  const isBroad = (a: XY, b: XY) => Math.abs(b[0] - a[0]) > 20
  const RET = 1.3 // the end walls' returns onto the broad faces (m6)
  RING.forEach((a, i) => {
    const b = RING[(i + 1) % RING.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (!isBroad(a, b)) return
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
    const P = (s: number, h: number, o: number): V3 => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o, h]
    const g0 = Math.max(ground(a), ground(b))
    frame.quad(P(RET, z(5.6), 0.04), P(L - RET, z(5.6), 0.04), P(L - RET, z(CROWN), 0.04), P(RET, z(CROWN), 0.04))
    if (D) {
      // every storey's strip of glass (m4, m8), broken at the frame's mullion lines every 3.7 m
      const cols = Math.max(1, Math.round((L - 2 * RET) / 3.7)), cw = (L - 2 * RET) / cols
      for (let h = z(3.1 * 2); h + 3.1 <= z(CROWN) + 0.01; h += 3.1) {
        if (h < g0 + 3) continue
        for (let k = 0; k < cols; k++) {
          const s0 = RET + k * cw + 0.12, s1 = RET + (k + 1) * cw - 0.12
          win.quad(P(s0, h + 1.05, 0.09), P(s1, h + 1.05, 0.09), P(s1, h + 2.85, 0.09), P(s0, h + 2.85, 0.09))
        }
      }
    } else {
      // three storeys to a panel, broken every 17 m (STYLE: windows grouped across storeys)
      const cols = Math.max(1, Math.round((L - 2 * RET) / 17)), cw = (L - 2 * RET) / cols
      for (let h = z(3.1 * 2); h + 9.3 <= z(CROWN) + 0.01; h += 9.3) {
        if (h < g0 + 3) continue
        for (let k = 0; k < cols; k++) {
          const s0 = RET + k * cw + 0.25, s1 = RET + (k + 1) * cw - 0.25
          win.quad(P(s0, h + 0.8, 0.09), P(s1, h + 0.8, 0.09), P(s1, h + 8.8, 0.09), P(s0, h + 8.8, 0.09))
        }
      }
    }
    // the glazed ground storeys, a little set back behind piers (m6, m10)
    const gb = Math.max(0, Math.min(ground(a), ground(b)) + 0.3)
    dark.quad(P(RET, gb, 0.02), P(L - RET, gb, 0.02), P(L - RET, z(5.6), 0.02), P(RET, z(5.6), 0.02))
    frame.quad(P(RET, z(5.6), 0.12), P(L - RET, z(5.6), 0.12), P(L - RET, z(6.2), 0.12), P(RET, z(6.2), 0.12))
    const np = Math.round((L - 2 * RET) / (D ? 3.7 : 7.4))
    for (let k = 1; k < np; k++) {
      const c = P(RET + (k * (L - 2 * RET)) / np, 0, 0.35)
      block(concrete, null, c[0] - 0.3, c[1] - 0.3, c[0] + 0.3, c[1] + 0.3, gb, z(5.6), 0)
    }
  })
  // The pale stair core up the north face, widening twice on its way up (m10), the fire escape
  // that climbs it (m13) left out as too fine for either model.
  {
    const yN = 9.18, x = -21.0 // three quarters of the way from the east end (m10, seen from Avenida Prestes Maia)
    block(concrete, concrete, x - 2.2, yN - 0.1, x + 2.2, yN + 1.8, z(0) - 1, z(CROWN), 0.25)
    for (const [h0, h1] of [[42, 50], [62, 78]]) block(concrete, concrete, x - 4.0, yN - 0.1, x + 4.0, yN + 2.3, z(h0), z(h1), 0.25)
    if (D) for (let h = 12.4; h < CROWN - 3; h += 3.1 * 3) if (h + 1.8 < 42 || h > 50 && h + 1.8 < 62 || h > 78) rectOn(win, [x + 2.2, yN + 1.8], [x - 2.2, yN + 1.8], 2.2, 0.45, z(h), z(h + 1.8), 0.05)
  }

  // ── The open crown: a recessed dark core inside a frame of columns and slabs (m1, m5). ──
  const core = offset(RING, -3.5)
  wall(dark, core, z(CROWN), z(H - 1.2))
  capPoly(roof, core, z(H - 1.2), true)
  for (const h of [CROWN, CROWN + 6.6, CROWN + 13.2]) {
    // floor slabs round the core, standing clear of it
    const o = RING, inner = offset(RING, -3.5)
    wall(frame, o, z(h), z(h + 0.7))
    const nn = o.length
    for (let i = 0; i < nn; i++) {
      const j = (i + 1) % nn
      frame.quad([inner[i][0], inner[i][1], z(h + 0.7)], [o[i][0], o[i][1], z(h + 0.7)], [o[j][0], o[j][1], z(h + 0.7)], [inner[j][0], inner[j][1], z(h + 0.7)])
      frame.quad([inner[j][0], inner[j][1], z(h)], [o[j][0], o[j][1], z(h)], [o[i][0], o[i][1], z(h)], [inner[i][0], inner[i][1], z(h)])
    }
  }
  // the roof's edge beam
  wall(frame, RING, z(H - 1.6), z(H))
  frame.loft([at([...offset(RING, -0.6)].reverse(), z(H - 1.6)), at([...offset(RING, -0.6)].reverse(), z(H))])
  {
    const o = RING, inner = offset(RING, -0.6), nn = o.length
    for (let i = 0; i < nn; i++) {
      const j = (i + 1) % nn
      frame.quad([inner[i][0], inner[i][1], z(H)], [o[i][0], o[i][1], z(H)], [o[j][0], o[j][1], z(H)], [inner[j][0], inner[j][1], z(H)])
    }
  }
  // columns round the perimeter, about every 5.6 m on the broad faces and at the corners
  RING.forEach((a, i) => {
    const b = RING[(i + 1) % RING.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (!isBroad(a, b)) {
      // the blank end walls rise the full height as solid fins (m5)
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], d: XY = [-u[1] * 0.7, u[0] * 0.7]
      wall(concrete, ccw([a, b, [b[0] + d[0], b[1] + d[1]], [a[0] + d[0], a[1] + d[1]]]), z(CROWN), z(H))
      return
    }
    const n = Math.max(1, Math.round(L / 5.6))
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], nrm: XY = [u[1], -u[0]]
    for (let k = 0; k < n; k++) {
      const s = (k / n) * L, c: XY = [a[0] + u[0] * s - nrm[0] * 0.45, a[1] + u[1] * s - nrm[1] * 0.45]
      block(frame, frame, c[0] - 0.3, c[1] - 0.3, c[0] + 0.3, c[1] + 0.3, z(CROWN), z(H - 1.6), 0.05)
    }
  })

  // The dishes and antennas mounted in the crown's cage (m7), on both broad faces.
  RING.forEach((a, i) => {
    const b = RING[(i + 1) % RING.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (!isBroad(a, b)) return
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
    for (let k = 0; k < 9; k++) {
      const sx = L * ((k + 0.5) / 9), hz = z(CROWN + 9 + ((k * 5) % 3) * 2.4), c: XY = [a[0] + u[0] * sx - n[0] * 2.6, a[1] + u[1] * sx - n[1] * 2.6]
      const D0: XY = [c[0] - u[0], c[1] - u[1]], D1: XY = [c[0] + u[0], c[1] + u[1]]
      discOn(roof, D0, D1, 1, hz, 0.9 + (k % 2) * 0.4, 0.0, D ? 12 : 8)
    }
  })

  return [
    { part: concrete, material: finish('mirante-concrete', 0xd9d0bf) },
    { part: win, material: windowVariant(2, 0x8a98a5) },
    { part: frame, material: finish('mirante-frame', 0xc4c6c4) },
    { part: dark, material: finish('mirante-crown', 0x4f555c) },
    { part: roof, material: PALETTE.roof },
  ]
}

if (import.meta.main) await saveLods(ID, NAME, build(false), build(true), { anchor: ANCHOR, bearing: BEARING }, 5000)
