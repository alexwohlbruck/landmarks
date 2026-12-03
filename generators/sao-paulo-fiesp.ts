/**
 * Edifício da FIESP — Edifício Luís Eulálio de Bueno Vidigal Filho (Rino
 * Levi, Roberto Cerqueira César and Luiz Roberto Carvalho Franco, 1979),
 * Avenida Paulista 1313, São Paulo: the Federation of Industries' dark
 * truncated pyramid on a concrete podium, its avenue face a trapezoid
 * (since 2012 an LED screen at night, the Galeria de Arte Digital do SESI),
 * with a bronze office tower rising behind its south-east shoulder.
 *
 * Frame: built turned to bearing 41, so +x runs along Avenida Paulista
 * towards the south-east and +y faces the avenue (north-east).
 *
 * Levels of detail: a low model (under 5,000 triangles) and a detail model
 * (models/sao-paulo-fiesp.detail.glb, from zoom 16) that adds the LED
 * screen's panel grid on the avenue face, as faint joints a shade lighter
 * than the skin, and the slot windows in the tower's stone strip. The low
 * model leaves the skin plain, so the grid never shimmers at map distance.
 *
 * Sources:
 *  - OSM way/115800684 (the podium, 11.6 m), way/407381463 (the pyramid's
 *    top, 81.1 m, 14 m wide) and way/407381479 (the bronze tower, 93.9 m).
 *    The decimals look lidar-derived (São Paulo's open building heights).
 *    The neighbouring Edifício Paulista I (the blue glass tower with the
 *    mast, way/407403382 and its parts) is a separate building and is left
 *    to the map.
 *  - Published: 92.8 m, 18 storeys (Wikidata Q43102002).
 *  - Photos (Wikimedia Commons, all evidence):
 *    Edifício_da_FIESP.jpg (Wilfredor, CC BY-SA 4.0), the avenue face straight on:
 *    the base 33 m and the top 14 m wide, the bronze tower behind on the
 *    left, the concrete podium with its brackets;
 *    FIESP_EM_2025.jpg (Boaventuravinicius, CC BY 4.0), the sloped end;
 *    Federação_das_Indústrias_do_Estado_de_São_Paulo_(Fiesp)Rino_Levi_e_
 *    Paulo_Mendes_da_Rocha_(5877573943).jpg (Arte Fora do Museu, CC BY
 *    2.0), the perforated
 *    skin and the pale edge strips;
 *    Fiesp_building_at_night.jpg, FIESP_building_52.jpg, Fiesp_building_20
 *    .jpg, Fiesp_building_02.jpg and FIESP_building_48.jpg (Mauro Cateb, CC
 *    BY-SA 4.0), the LED facade at night;
 *    Vista_aérea_de_la_Avenida_Paulista_de_São_Paulo_02.jpg
 *    (ProtoplasmaKid, CC BY-SA 4.0), the sloped end from above the avenue.
 *  - Measured on Edifício_da_FIESP.jpg, taken square on to the avenue face
 *    (scale from OSM's 81.1 m top over the street): the pyramid's foot at
 *    15 m, its base 43 m wide and its top 13–14 m (OSM's top polygon is
 *    13.8 m), so the base is 0.65 of the pyramid's height. The first model
 *    kept OSM's 33 m podium width for the base (0.50) and so drew the
 *    pyramid too narrow; the photo shows the deck under it overhanging the
 *    podium's columns on both sides. A 43 m base would run 2.4 m into the
 *    tower of Edifício Paulista I next door (OSM way/407403382, its east
 *    face 19 m from the pyramid's centre line), so the base is drawn 38 m
 *    wide, symmetric on the top: 0.58 of the height, between OSM's 0.50
 *    and the photo's 0.65.
 *    Also measured there: the deck's slab 13.7–15 m; the splayed concrete
 *    brackets on three columns carrying the podium's front fascia; the
 *    tower's stone-clad outer strip (about 4.4 m) running to 93.9 m, its
 *    windowed part ending at about 86 m with a grid of large square
 *    openings above the pyramid and storey bands (about 3.7 m) below; the
 *    tower's outer edge about 2.5 m inside the pyramid's base corner.
 *  - Estimated: the pyramid's depth (the OSM height polygons, 45 m), the
 *    podium's open ground floor (8.5 m) and fascia, the LED panel grid
 *    (about 3.3 m by 4.2 m), the tower's depth.
 *  - No lidar here, and no look-only sources.
 *
 * Colours: the near-black perforated metal skin drawn at the palette's
 * charcoal limit, with a slight blue; the pale edge strips; raw concrete
 * (also on the podium roof and the pyramid's roof garden, to keep to six
 * materials); the bronze-brown stone of the tower.
 *
 * Night: the avenue face and the sloped ends carry the LED screen, so they
 * are one `neon` material in the skin's own colour; the tower's windows
 * and the podium's glazing glow.
 *
 * Doubts: the base's width (above): either the photo or OSM's
 * neighbouring outline is off by a couple of metres. The bronze tower's place in depth. OSM's height polygons put it
 * along the whole south-east side; the photos show it rising behind the
 * sloped end, the slope passing in front of it from the east, so it is
 * drawn on the back half of that side. Whether the back face is vertical
 * (no photo shows it); the pyramid's depth; what stands on the podium
 * between the pyramid and the avenue (OSM's 11.6 m podium runs 20 m in
 * front of the pyramid; the brackets are drawn on its avenue front).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, onWall, rect, walls, type XY } from './chi-aon-center'
import { face } from './phl-independence-hall'
import { type Lod, fin, hbar, post, prism, writeModel } from './sao-paulo-paulista-kit'

const ID = 'sao-paulo-fiesp'
const NAME = 'Edifício da FIESP'
const ANCHOR: [number, number] = [-46.654706, -23.5636757]
const BEARING = 41

// OSM way/115800684 in the model frame: the podium.
const PODIUM: XY[] = [
  [-4.4, -45.0], [16.7, -45.3], [17.2, -16.8], [17.7, 14.2], [18.2, 37.9], [18.2, 39.6], [2.0, 40.0], [-12.6, 40.4],
  [-12.6, 38.1], [-13.9, 38.2], [-14.6, 14.2], [-15.1, -25.0], [-13.8, -25.0], [-14.3, -44.9],
]
const ZG = 8.5, ZP = 11.6, ZT = 81.1 // podium's open ground floor, podium top, pyramid top (OSM)
const ZD = 13.7, ZB = 15.0 // the deck's slab under the pyramid, the pyramid's foot
const CX = 1.8 // the trapezoid's centre line (OSM top polygon and podium)
const BX0 = CX - 19.0, BX1 = CX + 19.0, TX0 = CX - 6.9, TX1 = CX + 6.9 // base 38 m (the photo's 43 m, held clear of Edifício Paulista I), top 13.8 m (OSM)
const Y0 = -25, Y1 = 20 // back and avenue faces
// The tower: stone strip on the outer side, windowed part inside it; back half of the south-east side.
/** The part of a counter-clockwise ring with y ≤ yc (keep = true) or y ≥ yc (Sutherland–Hodgman). */
function clipY(r: XY[], yc: number, below: boolean): XY[] {
  const inside = (p: XY) => (below ? p[1] <= yc : p[1] >= yc)
  const out: XY[] = []
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (inside(a)) out.push(a)
    if (inside(a) !== inside(b)) {
      const t = (yc - a[1]) / (b[1] - a[1])
      out.push([a[0] + (b[0] - a[0]) * t, yc])
    }
  }
  return out
}

const TW0 = 5.5, TW1 = 22.0, TS = 4.4, TY0 = -20.5, TY1 = -3, TTOP = 93.9, TWIN = 86.2

export function build(l: Lod) {
  const skin = new Part(), back = new Part(), trim = new Part(), concrete = new Part(), win = new Part(), bronze = new Part()

  // --- The podium: glazed ground floor; behind the pyramid's avenue face a concrete fascia over it
  // to 11.6 m, in front of it only the ground floor (the head-on photo sees the deck's brackets
  // over it down to 8.5 m).
  const rear = clipY(PODIUM, Y1, true), front = clipY(PODIUM, Y1, false)
  walls(win, PODIUM, 0, ZG)
  cap(concrete, PODIUM, ZG, false)
  walls(concrete, rear, ZG, ZP)
  cap(concrete, rear, ZP)
  if (front.length >= 3) block(concrete, concrete, front, ZG, ZG + 0.6, 0.15)
  // the deck the pyramid stands on, as wide as its base
  block(concrete, concrete, rect(BX0, Y0, BX1, Y1 + 0.4), ZD, ZB, 0.2)
  cap(concrete, rect(BX0, Y0, BX1, Y1 + 0.4), ZD, false)
  walls(win, rect(BX0 + 3, Y0 + 2.5, BX1 - 3, Y1 - 2.5), ZG, ZD) // the dark recess behind the brackets
  // splayed brackets on columns under the deck's avenue and back edges (Edifício_da_FIESP.jpg):
  // three columns, each spreading into a V to the deck, and half-brackets at the overhanging ends
  {
    const M = (s: number, t: number, z: number): V3 => [s, t, z]
    for (const y of [Y1 - 1.6, Y0 + 0.4]) {
      for (const c of [CX - 14, CX, CX + 14]) {
        prism(concrete, [[c - 0.7, ZG], [c + 0.7, ZG], [c + 3.6, ZD], [c - 3.6, ZD]], y, y + 1.2, M)
        if (y < 0 || c === CX) post(concrete, c, y + 0.6, 1.3, 0, ZG, false) // the front columns stand inside the ground floor
      }
      prism(concrete, [[BX0 + 3, ZP], [BX0 + 3, ZD], [BX0 + 0.4, ZD]], y, y + 1.2, M)
      prism(concrete, [[BX1 - 3, ZP], [BX1 - 0.4, ZD], [BX1 - 3, ZD]], y, y + 1.2, M)
    }
  }

  // --- The pyramid: vertical avenue and back faces, the ends sloping in.
  const P = (x: number, y: number, z: number): V3 => [x, y, z]
  const b0 = P(BX0, Y1, ZB), b1 = P(BX1, Y1, ZB), t1 = P(TX1, Y1, ZT), t0 = P(TX0, Y1, ZT)
  const c0 = P(BX0, Y0, ZB), c1 = P(BX1, Y0, ZB), u1 = P(TX1, Y0, ZT), u0 = P(TX0, Y0, ZT)
  face(skin, [b0, b1, t1, t0], [0, 1, 0]) // the avenue face (LED screen)
  face(back, [c1, c0, u0, u1], [0, -1, 0]) // the back: the same skin, unlit
  const slope = (ZT - ZB) / (BX1 - TX1)
  face(skin, [b1, c1, u1, t1], [slope, 0, 1]) // south-east end
  face(skin, [c0, b0, t0, u0], [-slope, 0, 1]) // north-west end
  // the roof garden, and a low parapet round its planting
  face(concrete, [t0, t1, u1, u0], [0, 0, 1])
  block(concrete, concrete, rect(TX0 + 1.5, Y0 + 6, TX1 - 1.5, Y1 - 10), ZT, ZT + 1.6, 0.2)
  // pale strips on the four sloped edges, set just proud of the skin
  for (const y of [Y1, Y0]) {
    const s = y > 0 ? 1 : -1
    for (const [bx, tx] of [[BX0, TX0], [BX1, TX1]] as XY[]) {
      const e = bx < CX ? 1 : -1 // inward along x
      const w = 0.7
      face(trim, [P(bx, y + s * 0.05, ZB), P(bx + e * w, y + s * 0.05, ZB), P(tx + e * w, y + s * 0.05, ZT), P(tx, y + s * 0.05, ZT)], [0, s, 0])
    }
  }
  // the top edge of the avenue face, and the band at its foot where the floodlights stand
  face(trim, [P(TX0, Y1 + 0.05, ZT - 0.8), P(TX1, Y1 + 0.05, ZT - 0.8), P(TX1, Y1 + 0.05, ZT), P(TX0, Y1 + 0.05, ZT)], [0, 1, 0])
  // the LED screen's panel grid on the avenue face (detail only): faint joints a shade lighter than the skin
  if (l.detail) {
    const H = ZT - ZB
    for (let z = ZB + 4.2; z < ZT - 1; z += 4.2) {
      const f = (z - ZB) / H, xa = BX0 + (TX0 - BX0) * f + 0.8, xb = BX1 + (TX1 - BX1) * f - 0.8
      face(win, [P(xa, Y1 + 0.04, z - 0.08), P(xb, Y1 + 0.04, z - 0.08), P(xb, Y1 + 0.04, z + 0.08), P(xa, Y1 + 0.04, z + 0.08)], [0, 1, 0])
    }
    for (let x = CX - 3.3 * 6; x < BX1 - 1.5; x += 3.3) {
      // each joint runs up the face until it meets a sloped edge (less the edge strip)
      const top = x < TX0 ? ZB + ((x - BX0 - 1.2) / (TX0 - BX0)) * H : x > TX1 ? ZB + ((BX1 - 1.2 - x) / (BX1 - TX1)) * H : ZT - 0.8
      if (top - ZB < 2) continue
      face(win, [P(x - 0.08, Y1 + 0.04, ZB), P(x + 0.08, Y1 + 0.04, ZB), P(x + 0.08, Y1 + 0.04, top), P(x - 0.08, Y1 + 0.04, top)], [0, 1, 0])
    }
  }

  // --- The tower rising through the back of the south-east shoulder.
  {
    const strip = rect(TW1 - TS, TY0, TW1, TY1), main = rect(TW0, TY0, TW1 - TS, TY1)
    block(bronze, concrete, strip, ZP, TTOP, 0.25)
    walls(bronze, main, ZP, TWIN - 0.8)
    block(bronze, concrete, main, TWIN - 0.8, TWIN, 0.25)
    // storey bands below the pyramid's top, on the faces that show (not the west face, inside the pyramid)
    const faces = (r: XY[]) => [0, 1, 2].map(i => [r[i], r[(i + 1) % 4]] as [XY, XY])
    for (let z = ZP + 1.5; z + 3.7 < ZT - 2; z += 3.7) {
      for (const [a, b] of faces(main)) {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1])
        hbar(win, a, b, 0.6, L - 0.6, 0.05, z + 1.1, z + 3.2)
      }
    }
    // above the pyramid: a grid of large square openings in a stone frame
    for (const [a, b] of [[main[0], main[1]], [main[1], main[2]], [main[2], main[3]], [main[3], main[0]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.max(1, Math.round(L / 3.8))
      for (let k = 0; k < n; k++) {
        const s0 = 0.5 + (k * (L - 1)) / n + 0.35, s1 = 0.5 + ((k + 1) * (L - 1)) / n - 0.35
        for (let z = ZT - 1.5; z + 3.4 < TWIN - 1.2; z += 3.8) {
          const { P: W } = onWall(a, b)
          face(win, [W(s0, z, 0.05), W(s1, z, 0.05), W(s1, z + 3.4, 0.05), W(s0, z + 3.4, 0.05)], [b[1] - a[1], a[0] - b[0], 0])
        }
      }
    }
    // the stone strip's narrow slot windows (detail)
    if (l.detail) for (const [a, b] of [[strip[1], strip[2]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (let z = ZT; z < TTOP - 3; z += 3.7) fin(win, a, b, L / 2, 0.6, 0.05, z, z + 2.2)
    }
  }

  return [
    { part: skin, material: finish('neon-fiesp-skin', 0x4b505c) },
    { part: back, material: finish('fiesp-skin', 0x4b505c) },
    { part: trim, material: PALETTE.trim },
    { part: concrete, material: finish('fiesp-concrete', 0xb8b4ac) },
    { part: win, material: { ...PALETTE.window, color: 0x56636f } },
    { part: bronze, material: finish('fiesp-bronze', 0x8c7b69) },
  ]
}

if (import.meta.main) await writeModel(ID, NAME, ANCHOR, BEARING, build, true)
