/**
 * Edifício da FIESP — Edifício Luís Eulálio de Bueno Vidigal Filho (Rino
 * Levi, Roberto Cerqueira César and Luiz Roberto Carvalho Franco, 1979),
 * Avenida Paulista 1313, São Paulo: the Federation of Industries' dark
 * truncated pyramid on a concrete deck, its avenue face a leaning trapezoid
 * (since 2012 an LED screen at night, the Galeria de Arte Digital do SESI),
 * with a brown-tiled office slab rising through its south-east shoulder.
 *
 * Frame: built turned to bearing 41, so +x runs along Avenida Paulista
 * towards the south-east and +y faces the avenue (north-east).
 *
 * Levels of detail: a low model and a detail model
 * (models/sao-paulo-fiesp.detail.glb, from zoom 16). The low model has the
 * pyramid with its pale corner strips, the deck on its three-column portal,
 * the roof garden, and the slab's facade grouped: its pale parapet bands two
 * storeys to a panel, its mesh-screened plant storeys two rows to a panel.
 * The detail model is the same building one step finer: a parapet slab and a
 * window band per storey, the plant storeys' 4 by 4 grid of mesh squares,
 * the slot windows up the slab's brown end wall, the six floodlights on the
 * deck, the LED screen's panel joints, the shrubs of the roof garden and the
 * ground floor's sign beam.
 *
 * Sources:
 *  - OSM way/115800684 (the podium and deck, 11.6 m), way/407381463 (the
 *    pyramid's top, 81.1 m, 13.8 m wide), way/407381479 (the slab, 93.9 m)
 *    and its low pieces way/407381544 and way/407381504. The decimals look
 *    lidar-derived (São Paulo's open building heights). The neighbouring
 *    Edifício Paulista I (the blue glass tower with the mast,
 *    way/407403382) is a separate building, left to the map.
 *  - Published: 92.8 m, 18 storeys (Wikidata Q43102002).
 *  - Photos (Wikimedia Commons, all evidence):
 *    Edifício_da_FIESP.jpg (Wilfredor, CC BY-SA 4.0), the avenue face
 *    straight on, at 1,920 px: the deck and portal, the floodlights, the
 *    slab's plant storeys and parapet bands over the pyramid's top;
 *    FIESP_EM_2025.jpg (Boaventuravinicius, CC BY 4.0), the avenue face and
 *    the slab's bands from the east;
 *    Avenida_Paulista_-_7_-_FIESP.JPG (Lukaaz, CC BY-SA 3.0) and Fiesp.JPG
 *    (Lukaaz, public domain), from the south-east along the avenue: the
 *    slab's brown end wall with its two rows of slot windows, and the
 *    pyramid's avenue and back faces leaning in, in profile;
 *    FIESP.JPG (Rosana Maria Machado Marques, CC BY 2.5), the slab's bands
 *    beside the south-east slope; Building_in_Avenida_Paulista,_Brazil_4.jpg
 *    (Wilfredor, CC BY-SA 4.0), the deck and slab from the north;
 *    Federação_das_Indústrias_do_Estado_de_São_Paulo_(Fiesp)Rino_Levi_e_
 *    Paulo_Mendes_da_Rocha_(5877573943).jpg (Arte Fora do Museu, CC BY
 *    2.0), the perforated skin, its panel joints and the pale corner strip;
 *    Fiesp_building_at_night.jpg, Fiesp_building_07.jpg and
 *    Fiesp_building_09.jpg (Mauro Cateb, CC BY-SA 4.0), the LED screen on
 *    the front and both ends at night, the slab's end wall from the
 *    south-east;
 *    Vista_aérea_de_la_Avenida_Paulista_de_São_Paulo_02.jpg
 *    (ProtoplasmaKid, CC BY-SA 4.0), the pyramid's profile from above the
 *    avenue.
 *  - Corrected in this rework, from the photos and OSM together:
 *    * The avenue face and the back lean in. Seen from the south-east along
 *      the avenue (Avenida_Paulista_-_7, Fiesp.JPG) and from above
 *      (Vista_aérea 02) the pyramid's avenue side is a slope, not a
 *      vertical edge, and its back shows as a second slope beyond the
 *      slab; OSM agrees, with the deck's front at y = 39.6 and back at
 *      y = -45, and the top's at 19.9 and -25. Both faces now run from the
 *      deck's edges up to the top polygon's, 20 m in over 69.5 m; the old
 *      rear block (OSM's podium behind the pyramid) is the back slope's
 *      foot.
 *    * The base is 32 m wide, as OSM's deck (31 to 33 m). The earlier 38 m
 *      came from scaling the head-on photo by the top, which stands 20 m
 *      further from the camera than the base.
 *    * The pyramid stands on the deck at 11.6 m (OSM's podium height); the
 *      head-on photo scaled by the base puts its foot at 11.6 m too.
 *    * The deck is carried on the avenue side by a portal of three columns
 *      12.2 m apart: the middle one with short haunches, the outer ones
 *      with a long raking arm out to the deck's ends (head-on photo at
 *      1,920 px). The old splayed brackets on the back are dropped; no
 *      photo shows any.
 *    * The slab runs nearly the whole depth of the site, as OSM's 93.9 m
 *      polygon has it: its brown end wall is about as wide as it is a
 *      third of its height in the photos from the south-east (40 m). It
 *      stands from the ground beside the pyramid, its tiled strip (4 m) on
 *      the outside to y = 19.6, the windowed part inside to y = 14.3,
 *      and reaches 3.4 m over the pyramid's top (head-on photo, where its
 *      plant storeys run past the top's corner).
 *    * The slab's windowed faces are pale concrete parapet bands (1.7 m)
 *      over dark window bands (2 m), not brown; its top four storeys (73 to
 *      86 m) are a grid of large mesh-screened squares, four across.
 *  - Estimated: the parapet and window band heights (3.7 m storeys), the
 *    ground floor's glazing (4.5 m) and sign beam, the rear block's
 *    treatment, the roof garden's shrubs.
 *  - No lidar here, and no look-only sources.
 *
 * Colours: the near-black perforated metal skin at the palette's charcoal
 * limit, with a slight blue (one `neon` material for the lit faces, one
 * unlit for the back and the plant storeys' mesh); pale concrete for the
 * deck, the portal, the slab's parapets and the corner strips (the strips
 * read white in the photos; one pale material keeps to six); the slab's
 * bronze-brown tile; muted green for the roof garden.
 *
 * Night: the avenue face and the sloped ends carry the LED screen, so they
 * are `neon` in the skin's own colour; the slab's windows and the ground
 * floor's glazing glow; the mesh screens stay dark.
 *
 * Left out: the FIESP CIESP SESI SENAI letters on the south-east slope
 * (lettering), the tile joints, the perforations, the rooftop mast and
 * wind sock, the metro entrance in front (not part of the building).
 *
 * Doubts: the slab's back face (no photo; drawn like the front); the back
 * slope (seen only edge-on from the south-east); how far the ground floor's glazing is set back under the deck;
 * the exact base width (31 to 33 m from OSM).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, onWall, rect, walls, type XY } from './chi-aon-center'
import { face } from './phl-independence-hall'
import { type Lod, hbar, post, prism, writeModel } from './sao-paulo-paulista-kit'

const ID = 'sao-paulo-fiesp'
const NAME = 'Edifício da FIESP'
const ANCHOR: [number, number] = [-46.654706, -23.5636757]
const BEARING = 41

const ZF = 11.6, ZT = 81.1 // the pyramid's foot (the deck's top, OSM podium) and top (OSM)
const ZS = 10.5 // the deck's soffit (the fascia is 10.5–11.6)
const CX = 2.0 // the trapezoid's centre line (OSM top polygon and deck)
const BX0 = CX - 16, BX1 = CX + 16, TX0 = CX - 6.9, TX1 = CX + 6.9 // base 32 m (OSM deck), top 13.8 m (OSM)
const YF0 = 39.6, YF1 = 19.9 // the avenue face at the foot and at the top
const YB0 = -45.0, Y0 = -25 // the back face at the foot and at the top
// The slab: the tiled strip outside, the windowed part inside it.
const SX0 = 18.3, SX1 = 22.3, SY0 = -21.3, SY1 = 19.6, STOP = 93.9
const MX0 = 5.5, MY0 = -16.5, MY1 = 14.3, MTOP = 86.2
const ZPLANT = 73.2, STOREY = 3.7, PARAPET = 1.7 // the plant storeys' foot; storey and parapet heights

type V = V3
const P = (x: number, y: number, z: number): V => [x, y, z]
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V): V => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** x of the south-east sloped end at height z (it runs the whole depth). */
const xEnd = (z: number) => BX1 - ((BX1 - TX1) * (z - ZF)) / (ZT - ZF)

// The pyramid's corners: foot (b), top (t); front (f) and back (k); north-west (0) and south-east (1).
const bf0 = P(BX0, YF0, ZF), bf1 = P(BX1, YF0, ZF), tf1 = P(TX1, YF1, ZT), tf0 = P(TX0, YF1, ZT)
const bk0 = P(BX0, YB0, ZF), bk1 = P(BX1, YB0, ZF), tk1 = P(TX1, Y0, ZT), tk0 = P(TX0, Y0, ZT)
const N_FRONT = unit(cross(sub(tf0, bf0), sub(bf1, bf0)))
const N_SE = unit(cross(sub(tf1, bf1), sub(bk1, bf1)))
const N_NW = unit(cross(sub(tk0, bk0), sub(bf0, bk0)))
const N_BACK = unit(cross(sub(bk1, bk0), sub(tk0, bk0)))

/**
 * A strip on a planar face along its edge e0→e1, w wide towards the face's
 * inside: the inner edge runs from e0 + d0·w to e1 + d1·w (d0, d1 unit
 * vectors in the face), lifted `out` along the face normal n.
 */
function edgeStrip(p: Part, e0: V, e1: V, d0: V, d1: V, n: V, w: number, out = 0.06) {
  const o = (q: V) => add(q, n, out)
  face(p, [o(e0), o(e1), o(add(e1, d1, w)), o(add(e0, d0, w))], n)
}

/** A rectangle on the avenue face: x0..x1 across, between height fractions t0 and t1, `out` proud. */
function onFront(p: Part, x0: number, x1: number, t0: number, t1: number, out = 0.05) {
  const at = (x: number, t: number) => add(P(x, YF0 + (YF1 - YF0) * t, ZF + (ZT - ZF) * t), N_FRONT, out)
  face(p, [at(x0, t0), at(x1, t0), at(x1, t1), at(x0, t1)], N_FRONT)
}

export function build(l: Lod) {
  const skin = new Part(), dark = new Part(), concrete = new Part(), win = new Part(), bronze = new Part(), green = new Part()

  // --- The ground floor under the deck: glazing set back from the portal, a concrete band with the
  // building's name over it, and the dark recess up to the soffit.
  {
    const gf = rect(BX0 + 1.5, YB0 + 1.5, BX1 - 1.0, YF0 - 6)
    walls(win, gf, 0, 4.5)
    walls(concrete, gf, 4.5, 6.3)
    walls(dark, gf, 6.3, ZS)
    // the sign beam over the entrance on the avenue side (detail)
    if (l.detail) hbar(concrete, gf[2], gf[3], 6, gf[2][0] - gf[3][0] - 6, 0.5, 4.5, 6.3, true)
  }

  // --- The deck: a pale fascia round the pyramid's foot, its soffit, and on the avenue side a portal
  // of three columns, the outer ones with a raking arm out to the deck's ends.
  {
    const deck = rect(BX0 - 0.2, YB0 - 0.2, BX1 + 0.2, YF0 + 0.2)
    walls(concrete, deck, ZS, ZF)
    cap(concrete, deck, ZS, false)
    cap(concrete, deck, ZF)
    const M = (s: number, t: number, z: number): V => [s, t, z]
    const y0 = YF0 - 1.6, y1 = YF0 - 0.2
    const cols = [CX - 12.2, CX, CX + 12.2]
    for (const c of cols) post(concrete, c, (y0 + y1) / 2, 1.3, 0, ZS, false)
    // the outer arms, and their short inner haunches
    for (const [c, e, s] of [[cols[0], BX0 - 0.2, -1], [cols[2], BX1 + 0.2, 1]] as [number, number, number][]) {
      const arm: XY[] = s < 0
        ? [[c + 0.65, 6.6], [c + 0.65, ZS], [e, ZS], [e, ZS - 0.9], [c - 0.65, 6.0]]
        : [[c - 0.65, 6.6], [c - 0.65, ZS], [e, ZS], [e, ZS - 0.9], [c + 0.65, 6.0]]
      prism(concrete, arm, y0, y1, M)
      const hx = c - s * 0.65
      prism(concrete, s < 0 ? [[hx, ZS - 1.6], [hx + 1.6, ZS], [hx, ZS]] : [[hx, ZS - 1.6], [hx, ZS], [hx - 1.6, ZS]], y0, y1, M)
    }
    // the middle column's haunches
    prism(concrete, [[CX - 0.65, ZS - 1.4], [CX + 0.65, ZS - 1.4], [CX + 2.1, ZS], [CX - 2.1, ZS]], y0, y1, M)
    // the floodlights on the deck, at the screen's foot
    if (l.detail) for (const dx of [-13.5, -7.2, -2.5, 2.5, 7.2, 13.5]) {
      const x = CX + dx
      block(dark, concrete, rect(x - 0.45, YF0 - 0.6, x + 0.45, YF0 + 0.1), ZF, ZF + 0.55, 0.08)
    }
  }

  // --- The pyramid: the avenue face leaning back, the ends sloping in, the back vertical.
  face(skin, [bf0, bf1, tf1, tf0], N_FRONT) // the avenue face (LED screen)
  face(skin, [bf1, bk1, tk1, tf1], N_SE) // south-east end
  face(skin, [bk0, bf0, tf0, tk0], N_NW) // north-west end
  face(dark, [bk1, bk0, tk0, tk1], N_BACK) // the back, leaning in like the front: the same skin, unlit
  // pale strips on the sloped corners, on both faces of each, and along the top of the avenue face
  {
    const up0 = unit(sub(tf0, bf0)), up1 = unit(sub(tf1, bf1))
    const acrossF = unit(sub(bf1, bf0)), acrossT = unit(sub(tf1, tf0))
    const back: V = [0, -1, 0], fwd: V = [0, 1, 0]
    const acrossB = unit(sub(bk1, bk0)), acrossBT = unit(sub(tk1, tk0))
    edgeStrip(concrete, bf0, tf0, acrossF, acrossT, N_FRONT, 0.45)
    edgeStrip(concrete, bf1, tf1, [-acrossF[0], -acrossF[1], -acrossF[2]], [-acrossT[0], -acrossT[1], -acrossT[2]], N_FRONT, 0.45)
    edgeStrip(concrete, bf0, tf0, back, back, N_NW, 0.45)
    edgeStrip(concrete, bf1, tf1, back, back, N_SE, 0.45)
    // the back corners
    edgeStrip(concrete, bk0, tk0, fwd, fwd, N_NW, 0.45)
    edgeStrip(concrete, bk1, tk1, fwd, fwd, N_SE, 0.45)
    edgeStrip(concrete, bk0, tk0, acrossB, acrossBT, N_BACK, 0.45)
    edgeStrip(concrete, bk1, tk1, [-acrossB[0], -acrossB[1], -acrossB[2]], [-acrossBT[0], -acrossBT[1], -acrossBT[2]], N_BACK, 0.45)
    // the top edge of the avenue face
    const dn: V = [-up0[0], -up0[1], -up0[2]], dn1: V = [-up1[0], -up1[1], -up1[2]]
    edgeStrip(concrete, tf0, tf1, dn, dn1, N_FRONT, 0.7)
  }
  // the LED screen's panel joints (detail): faint lines a shade lighter than the skin, 4.2 m apart
  // up the face and 3.3 m across it, stopping short of the corner strips
  if (l.detail) {
    const H = ZT - ZF
    for (let z = ZF + 4.2; z < ZT - 1.5; z += 4.2) {
      const t = (z - ZF) / H, xa = BX0 + (TX0 - BX0) * t + 0.9, xb = BX1 + (TX1 - BX1) * t - 0.9
      onFront(win, xa, xb, t - 0.08 / H, t + 0.08 / H, 0.04)
    }
    for (let x = CX - 3.3 * 4; x <= CX + 3.3 * 4 + 0.01; x += 3.3) {
      // each joint runs up the face until it meets a sloped corner (less the strip)
      const tTop = x < TX0 ? (x - BX0 - 1.0) / (TX0 - BX0) : x > TX1 ? (BX1 - 1.0 - x) / (BX1 - TX1) : 1 - 1.2 / H
      if (tTop * H < 2) continue
      onFront(win, x - 0.08, x + 0.08, 0.01, Math.min(tTop, 1 - 1.2 / H), 0.04)
    }
  }
  // the roof garden: a parapet round the flat top, planting inside, shrubs (detail)
  {
    const top = rect(TX0, Y0, TX1, YF1)
    walls(concrete, top, ZT, ZT + 1.0)
    const inner = rect(TX0 + 0.35, Y0 + 0.35, TX1 - 0.35, YF1 - 0.35)
    walls(concrete, [...inner].reverse(), ZT + 0.4, ZT + 1.0)
    // the parapet's coping
    for (let i = 0; i < 4; i++) {
      const a = top[i], b = top[(i + 1) % 4], c = inner[(i + 1) % 4], d = inner[i]
      face(concrete, [P(a[0], a[1], ZT + 1.0), P(b[0], b[1], ZT + 1.0), P(c[0], c[1], ZT + 1.0), P(d[0], d[1], ZT + 1.0)], [0, 0, 1])
    }
    cap(green, inner, ZT + 0.4)
    if (l.detail) {
      const shrubs: [number, number, number][] = [[-2.5, 15.5, 1.6], [0.5, 12.0, 1.3], [-3.0, 6.0, 1.5], [1.0, 1.0, 1.2], [-2.0, -6.0, 1.6], [0.0, -13.0, 1.3], [-3.0, -20.0, 1.4], [3.5, 17.0, 1.2]]
      for (const [x, y, r] of shrubs) {
        const ring: XY[] = Array.from({ length: 6 }, (_, k) => [x + r * Math.cos((k * Math.PI) / 3), y + r * Math.sin((k * Math.PI) / 3)] as XY)
        const crown: XY[] = ring.map(([u, v]) => [x + (u - x) * 0.45, y + (v - y) * 0.45] as XY)
        walls(green, ring, ZT + 0.4, ZT + 0.4 + r * 1.1)
        walls(green, ring, ZT + 0.4 + r * 1.1, ZT + 0.4 + r * 1.6, crown)
        cap(green, crown, ZT + 0.4 + r * 1.6)
      }
    }
  }

  // --- The slab: the tiled strip from the ground to 93.9 m, the windowed part to 86.2 m.
  {
    const strip = rect(SX0, SY0, SX1, SY1), main = rect(MX0, MY0, SX0, MY1)
    block(bronze, concrete, strip, 0, STOP, 0.3)
    block(bronze, concrete, rect(SX0 + 0.2, -24.6, SX1 - 0.5, SY0), 0, 14.2, 0.2) // its low end (OSM way/407381504)
    walls(concrete, main, 0, MTOP - 1.0)
    block(concrete, concrete, main, MTOP - 1.0, MTOP, 0.25)
    // The windowed faces: the avenue side (NE, main[2]→main[3]) and the back (SW, main[0]→main[1]);
    // the north-west face shows only over the pyramid's top. Panels are drawn only where the
    // south-east slope doesn't hide them.
    const NE: [XY, XY] = [main[2], main[3]], SW: [XY, XY] = [main[0], main[1]], NW: [XY, XY] = [main[3], main[0]]
    // visible span along a face at height z: from the strip to the slope (NE runs from the strip, SW to it)
    const span = (f: [XY, XY], z: number): [number, number] => {
      const L = onWall(f[0], f[1]).L
      if (f === NW) return z >= ZT ? [0, L] : [L, L]
      const vis = Math.max(0, SX0 - Math.max(MX0, xEnd(Math.min(z, ZT))))
      return f === NE ? [0, vis] : [L - vis, L]
    }
    // parapet bands over window bands, from the plant storeys down to the deck
    const rows: [number, number][] = []
    if (l.detail) for (let zt = ZPLANT; zt - STOREY > ZF; zt -= STOREY) rows.push([zt - STOREY + 0.1, zt - PARAPET])
    else for (let zt = ZPLANT; zt - 2 * STOREY > ZF; zt -= 2 * STOREY) rows.push([zt - 2 * STOREY + PARAPET, zt - PARAPET]) // two storeys' windows and the parapet between as one panel
    for (const f of [NE, SW]) {
      for (const [z0, z1] of rows) {
        const [s0, s1] = span(f, z1)
        if (s1 - s0 < 0.8) continue
        hbar(win, f[0], f[1], s0 + (f === NE ? 0.4 : 0), s1 - (f === SW ? 0.4 : 0), 0.04, z0, z1)
        // the parapet slab proud of the face (detail)
        if (l.detail) hbar(concrete, f[0], f[1], s0, s1, 0.4, z1, z1 + PARAPET - 0.1, true)
      }
    }
    // the plant storeys: a grid of mesh-screened squares, four across the end faces, two rows to a
    // panel in the low model
    const rowH = (MTOP - 1.0 - ZPLANT) / 4
    for (const f of [NE, SW, NW]) {
      const L = onWall(f[0], f[1]).L, n = Math.max(1, Math.round(L / 3.2)), w = L / n
      const step = l.detail ? 1 : 2
      for (let r = 0; r < 4; r += step) {
        const z0 = ZPLANT + r * rowH + 0.15, z1 = ZPLANT + (r + step) * rowH - 0.15
        const [s0v, s1v] = span(f, z0)
        for (let k = 0; k < n; k++) {
          const s0 = k * w + 0.15, s1 = (k + 1) * w - 0.15
          if (s1 < s0v + 0.5 || s0 > s1v - 0.5) continue
          hbar(dark, f[0], f[1], Math.max(s0, s0v), Math.min(s1, s1v), 0.05, z0, z1)
        }
      }
    }
    // the slot windows up the brown end wall, one row near each edge (detail)
    if (l.detail) {
      const [a, b] = [strip[1], strip[2]], L = onWall(a, b).L
      for (const s of [2.2, L - 2.2]) for (let z = 4.0; z + 2.4 < STOP - 3; z += STOREY) hbar(win, a, b, s - 0.3, s + 0.3, 0.05, z, z + 2.4)
    }
  }

  return [
    { part: skin, material: finish('neon-fiesp-skin', 0x4b505c) },
    { part: dark, material: finish('fiesp-skin', 0x4b505c) },
    { part: concrete, material: finish('fiesp-concrete', 0xcdc8be) },
    { part: win, material: { ...PALETTE.window, color: 0x56636f } },
    { part: bronze, material: finish('fiesp-bronze', 0x8c7b69) },
    { part: green, material: finish('fiesp-garden', 0x8b9a70) },
  ]
}

if (import.meta.main) await writeModel(ID, NAME, ANCHOR, BEARING, build, true)
