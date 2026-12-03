/**
 * MASP — Museu de Arte de São Paulo Assis Chateaubriand (Lina Bo Bardi,
 * 1957–1968), Avenida Paulista 1578, São Paulo.
 *
 * A glass-and-concrete box 8.4 m over the open belvedere plaza (the "vão
 * livre"), hung from two red prestressed beams on its roof that turn down
 * at each end into four red pillars: a 74 m clear span.
 *
 * Frame: built turned to bearing 44, so +x runs along Avenida Paulista
 * towards the south-east and +y faces the avenue (north-east).
 *
 * Levels of detail: a low model (under 5,000 triangles) and a detail model
 * (models/sao-paulo-masp.detail.glb, from zoom 16) with a mullion per pane
 * and the glass's head and foot rails, the stair's treads, posts and
 * handrails, the foyer's posts at their real pitch and its transom, and the
 * roof ribs' bevels. The low model (rework 3, the detail bar) groups the
 * panes four to a bay, about 5.3 m, so the glass reads as a calm dark wall,
 * and keeps the frames, the bands, the transom, the 21 ribs, the stair as a
 * sloped flight between its stringers and the foyer's bold posts. A plain
 * object: the low model stays small because the building has few parts.
 *
 * Sources:
 *  - OSM way/1370081491 (outline, levels, 8.4–24.75 m), building:parts
 *    way/1578212882 (the box, 8.4–22 m), way/1370081494 and 1370081495
 *    (the roof beams, 22–24.75 m), way/1578212878–1578212881 (the four
 *    pillars, 0–24.75 m). The plan is drawn on these: box 71.2 × 30 m,
 *    beams 2.8 m wide inset 5 m from the long faces, pillars 3 × 2.8 m
 *    beyond each end.
 *  - Published: a 74 m span between the supports and the box 8 m over the
 *    plaza (pt.wikipedia, "Museu de Arte de São Paulo").
 *  - Photos (Wikimedia Commons, all evidence):
 *    MASP_Brazil.jpg (Wilfredor, CC0), from the avenue at the south-east end;
 *    Museu_de_Arte_de_São_Paulo_Assis_Chateaubriand_-_MASP.jpg (Marcelo N
 *    Valente, CC BY-SA 4.0), from the avenue, east;
 *    Museu_de_Arte_de_São_Paulo_(MASP).jpg (Rodrigo Soldon, public domain),
 *    the north-west end with the pillars;
 *    Underside_-_Museu_de_Arte_de_São_Paulo_DSC07428.jpg (Daderot, CC0), the
 *    board-marked underside;
 *    Escadaria_do_Museu_de_Arte_de_São_Paulo_em_2025.jpg and
 *    Museu_de_Arte_de_São_Paulo-_MASP_em_2025.jpg (Boaventuravinicius, CC
 *    BY 4.0), close-ups of the stair: a straight concrete flight between
 *    thick sloping concrete stringers, steel posts and cable rails on them,
 *    a concrete parapet round the well at its foot where a flight carries on
 *    down to the civic hall, and the glazed foyer beside it with its dark
 *    steel posts;
 *    Museu_de_Arte_de_São_Paulo_(Exterior).jpg (Eugenio Hansen, CC BY-SA 4.0) and
 *    MASP_-_Museu_de_Arte_de_São_Paulo_(2022).jpg (Pribruder, CC0), the avenue face
 *    from each end, with the stair and the foyer under the box;
 *    Vista_aérea_de_la_Avenida_Paulista_de_São_Paulo_06.jpg, _09.jpg
 *    (straight down) and _14.jpg (ProtoplasmaKid, CC BY-SA 4.0), drone views
 *    of the roof: the beams' real width and height, the transverse concrete
 *    roof ribs between and outside them, the upstand round the roof's edge.
 *  - Measured on the photos (box height 13.6 m as the scale): the concrete
 *    band over the glass 2.1 m and the slab edge under it 0.9 m (the old
 *    model had 1.6 m and 1.2 m), the glass set about 0.35 m behind them;
 *    the dark steel mullions at about 1.3 m (about 54 on a long face; the
 *    end faces read the same), the one transom at a little over half the
 *    glass's height (15.6 m); the roof ribs every 3.4 m (21, top-down drone
 *    photo 09); in the close drone view (14) they stand higher than the roof's
 *    edge upstand and about as wide as half their gap: drawn 0.8 m wide and
 *    1.25 m tall (rework 3; they were 0.9 by 0.9).
 *  - The stair's place, from the two avenue photos taken from each end
 *    (Exterior, 2022) and the close-ups: it rises towards the south-east,
 *    its top meeting the underside a little north-west of the middle, its
 *    foot to the north-west on the plaza, on the avenue half of the width;
 *    the glazed foyer stands beside it to the south-east. The old model had
 *    the flight on the south-east half (x 14–22); both photos put it nearer
 *    the middle. Drawn: foot at x −16, top at x −3, 4.2 m wide; the foyer x
 *    0.5 to 9.5, y −9.5 to 4.5. These are read through the box's shadow on
 *    street photos, so they are estimates to within a few metres.
 *  - No lidar here, and no look-only sources.
 *
 * Colours: the bright red of the frame (repainted 1989) pulled a little
 * toward the palette's lightness; raw grey concrete, a step darker since
 * rework 3 (the weathered bands read mid grey in every street photo); the dark blue-grey
 * glass as the palette `window`; the black steel of the mullions, rails and
 * foyer posts at the palette's charcoal limit.
 *
 * Night: the glass box and the foyer are lit from inside (window) and the
 * red frame is floodlit from the plaza (floodlight on the pillars and the
 * beams' sides).
 *
 * Left out: the sunken civic hall and the belvedere terrace (they are the
 * ground the map draws), the glass skylight pavilion on the terrace behind,
 * the new Pietro Maria Bardi tower next door (its own building), the lift
 * (inside the foyer; no photo shows it from outside), the stair's cables
 * (the detail model has the posts and handrails), the temporary red stage
 * box under the north-west end seen in 2025.
 *
 * Doubts: the beams' top is OSM's 24.75 m (measured 2.3–3.3 m over the box
 * on the street photos, so kept). The stair's and the foyer's exact place
 * (above). The map's terrain here is z12 (about 30 m a pixel) and slopes
 * several metres across the footprint, which the real plaza does not.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, chamfer, inset, rect, walls, type XY } from './chi-aon-center'
import { face } from './phl-independence-hall'
import { type Lod, fin, hbar, post, prism, rail, ringCap, writeModel } from './sao-paulo-paulista-kit'

const ID = 'sao-paulo-masp'
const NAME = 'MASP — Museu de Arte de São Paulo'
const ANCHOR: [number, number] = [-46.6559665, -23.5615013]
const BEARING = 44

// Plan, model frame (OSM, turned to the bearing).
const BX = 35.6, BY0 = -14.6, BY1 = 15.3 // the box
const Z0 = 8.4, Z1 = 22, ZB = 24.75 // box underside, roof, beam top
const PX0 = 37.0, PX1 = 41.4 // pillars beyond each end: OSM 35.6–38.6; the beams reach 5.8 m past the box in the top-down drone photo (09), the pillar face is ~4.2 m in MASP_Brazil.jpg
const BEAMS: [number, number][] = [[-11.0, -7.6], [7.4, 10.8]] // y-extents of the two frames
const SLAB = 0.9, BAND = 2.2, RECESS = 0.35 // slab edge under the glass, concrete band over it (to the roof upstand's top), glass set back
const G0 = Z0 + SLAB, G1 = Z1 + 1.1 - BAND, FLOOR = 15.4 // glass from, to; the transom
const RIB = 1.1 // the roof upstand
const RW = 0.8, RH = 1.25 // the roof ribs: width and height over the roof slab (drone photo 14)
// The stair, in u = −x: from its foot (u XF, x −16, on the plaza) up to the underside at u XT (x −3); y SY0..SY1.
const XT = 3, XF = 16, SY0 = 2.0, SY1 = 6.2, STR = 0.4
// The glazed foyer under the box, south-east of the stair.
const FOYER = rect(0.5, -9.5, 9.5, 4.5)

export function build(l: Lod) {
  const red = new Part(), concrete = new Part(), glass = new Part(), roof = new Part(), steel = new Part()

  // --- The red frames: a beam on the roof turning down into a pillar at each end.
  for (const [y0, y1] of BEAMS) {
    const beam = chamfer(rect(-PX1, y0, PX1, y1), 0.3)
    block(red, red, beam, Z1, ZB, 0.3)
    for (const s of [-1, 1]) {
      const [x0, x1] = s < 0 ? [-PX1, -PX0] : [PX0, PX1]
      // the pillar, its vertical edges chamfered like the beam's
      const col = chamfer(rect(x0, y0, x1, y1), 0.3)
      walls(red, col, 0, Z1)
      // the beam's underside between the box and the pillar
      cap(red, s < 0 ? rect(-PX0, y0, -BX, y1) : rect(BX, y0, PX0, y1), Z1, false)
    }
  }

  // --- The box: the slab edge under the glass, the glass set back, the concrete band over it.
  const box = rect(-BX, BY0, BX, BY1)
  const glz = inset(box, RECESS)
  walls(concrete, box, Z0, G0)
  cap(concrete, box, Z0, false)
  ringCap(concrete, box, glz, G0, true) // the sill
  walls(glass, glz, G0, G1)
  ringCap(concrete, box, glz, G1, false) // the band's soffit
  walls(concrete, box, G1, Z1 + RIB - 0.25)
  // the upstand round the roof, its outer edge bevelled
  const up0 = inset(box, 0.25), up1 = inset(box, 0.8)
  walls(concrete, box, Z1 + RIB - 0.25, Z1 + RIB, up0)
  ringCap(concrete, up0, up1, Z1 + RIB, true)
  walls(concrete, [...up1].reverse(), Z1, Z1 + RIB) // its inner face, looking in over the roof
  cap(roof, up1, Z1)

  // Dark steel mullions, one per pane (detail) or every fourth one (low), and the transom.
  // The low model groups the panes four to a bay (about 5.3 m) so the glass reads as a calm wall at map distance.
  const pitch = l.detail ? 1.32 : 5.28, mw = l.detail ? 0.14 : 0.3
  for (let i = 0; i < 4; i++) {
    const a = glz[i], b = glz[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.max(1, Math.round(L / pitch))
    for (let k = 1; k < n; k++) fin(steel, a, b, (k * L) / n, mw, 0.2, G0, G1)
    // corner posts
    fin(steel, a, b, mw / 2, mw, 0.2, G0, G1)
    fin(steel, a, b, L - mw / 2, mw, 0.2, G0, G1)
    hbar(steel, a, b, 0, L, 0.22, FLOOR - 0.18, FLOOR + 0.18)
    if (l.detail) {
      hbar(steel, a, b, 0, L, 0.22, G0, G0 + 0.25) // the glass's foot and head rails
      hbar(steel, a, b, 0, L, 0.22, G1 - 0.25, G1)
    }
  }

  // The roof ribs: transverse concrete beams across the whole width, cut by the red beams.
  const spans: XY[] = [[up1[0][1], BEAMS[0][0]], [BEAMS[0][1], BEAMS[1][0]], [BEAMS[1][1], up1[2][1]]]
  for (let k = 0; k < 21; k++) {
    const x = -BX + 1.6 + k * ((2 * BX - 3.2) / 20)
    for (const [ya, yb] of spans) block(concrete, concrete, rect(x - RW / 2, ya, x + RW / 2, yb), Z1, Z1 + RH, l.detail ? 0.15 : 0)
  }

  // --- The stair from the plaza up into the box: a straight flight between sloping stringers.
  const run = XF - XT, k = Z0 / run
  const tread = (x: number) => k * (XF - x)
  // Drawn in a frame mirrored along x (u = −x), so the flight rises towards −u = +x, the south-east.
  const M = (s: number, t: number, z: number): V3 => [-s, t, z]
  const mx = (q: V3): V3 => [-q[0], q[1], q[2]]
  const F = (p: Part, pts: V3[], n: V3) => face(p, pts.map(mx), [-n[0], n[1], n[2]])
  // stringers: from 0.75 under the tread line to 0.9 over it, cut at the plaza and the underside
  const TOP = 0.9, BOT = 0.75
  const stringer: XY[] = [[XF + TOP / k, 0], [XT + TOP / k, Z0], [XT - BOT / k, Z0], [XF - BOT / k, 0]]
  prism(concrete, stringer, SY0, SY0 + STR, M)
  prism(concrete, stringer, SY1 - STR, SY1, M)
  const ya = SY0 + STR, yb = SY1 - STR
  // the flight's soffit, 0.45 under the tread line
  {
    const s = 0.45
    F(concrete, [[XF - s / k, ya, 0], [XT - s / k, ya, Z0], [XT - s / k, yb, Z0], [XF - s / k, yb, 0]], [-k, 0, -1])
  }
  if (l.detail) {
    const N = 46, r = run / N, h = Z0 / N
    for (let i = 0; i < N; i++) {
      const x0 = XF - i * r, x1 = x0 - r
      F(concrete, [[x0, ya, i * h], [x0, yb, i * h], [x0, yb, (i + 1) * h], [x0, ya, (i + 1) * h]], [1, 0, 0]) // riser
      F(concrete, [[x0, ya, (i + 1) * h], [x0, yb, (i + 1) * h], [x1, yb, (i + 1) * h], [x1, ya, (i + 1) * h]], [0, 0, 1]) // tread
    }
    // steel posts and a handrail on each stringer
    for (const y of [SY0 + STR / 2, SY1 - STR / 2]) {
      for (let x = XF - 0.6; x > XT + 1.2; x -= 2.2) post(steel, -x, y, 0.09, tread(x) + TOP - 0.05, tread(x) + TOP + 1.0)
      rail(steel, mx([XF + 0.4, y, TOP + 1.0 - 0.4 * k]), mx([XT + 1.2, y, tread(XT + 1.2) + TOP + 1.0]), 0.08)
    }
  } else {
    F(concrete, [[XF, ya, 0], [XF, yb, 0], [XT, yb, Z0], [XT, ya, Z0]], [k, 0, 1])
  }
  // the dark opening in the underside the flight rises into
  F(steel, [[XT - 0.6, ya, Z0 - 0.03], [XT + 3.5, ya, Z0 - 0.03], [XT + 3.5, yb, Z0 - 0.03], [XT - 0.6, yb, Z0 - 0.03]], [0, 0, -1])
  // the parapet round the well at the foot, where a flight goes on down to the civic hall
  {
    const W0 = SY0 - 0.3, W1 = SY1 + 0.3, X2 = XF + 7
    const t = 0.3, H = 1.1
    for (const r of [rect(-X2, W0, -XF, W0 + t), rect(-X2, W1 - t, -XF, W1), rect(-X2, W0 + t, -X2 + t, W1 - t)]) block(concrete, concrete, r, 0, H, l.detail ? 0.05 : 0)
    // the well itself, dark between the parapets
    F(steel, [[XF + 0.4, W0 + t, 0.03], [X2 - t, W0 + t, 0.03], [X2 - t, W1 - t, 0.03], [XF + 0.4, W1 - t, 0.03]], [0, 0, 1])
  }

  // --- The glazed foyer beside the stair: glass walls to the underside on dark steel posts.
  {
    walls(glass, FOYER, 0, Z0)
    const pp = l.detail ? 2.2 : 4.4
    for (let i = 0; i < 4; i++) {
      const a = FOYER[i], b = FOYER[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.max(1, Math.round(L / pp))
      for (let q = 0; q <= n; q++) fin(steel, a, b, Math.min(L - 0.15, Math.max(0.15, (q * L) / n)), 0.3, 0.25, 0, Z0)
      hbar(steel, a, b, 0, L, 0.25, Z0 - 0.7, Z0) // the head beam
      if (l.detail) hbar(steel, a, b, 0, L, 0.25, 3.2, 3.4) // the transom over the doors
    }
  }

  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : Math.max(0.3, 1 - p[2] / 40))
  return [
    { part: red, material: { ...finish('masp-red', 0xd4423a), floodlight: flood } },
    { part: concrete, material: finish('masp-concrete', 0xaeaaa2) },
    { part: glass, material: { ...PALETTE.window, color: 0x587293 } },
    { part: roof, material: PALETTE.roof },
    { part: steel, material: finish('masp-steel', 0x4a4f57) },
  ]
}

if (import.meta.main) await writeModel(ID, NAME, ANCHOR, BEARING, build, true)
