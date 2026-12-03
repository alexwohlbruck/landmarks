/**
 * SESC Pompeia factory sheds (galpões), São Paulo — procedural, CC0-1.0,
 * no textures. bun generators/sao-paulo-sesc-pompeia-galpoes.ts
 *
 * The 1938 brick sheds of the old drum factory, kept and opened up by Lina
 * Bo Bardi (1977-86) round a cobbled central street (en.wikipedia). The
 * concrete towers at the back are their own model, sao-paulo-sesc-pompeia.
 * Frame: x east, y north, bearing 0. Anchor -46.683501, -23.525910, the
 * middle of the sheds.
 *
 * From OSM, in this frame (all building=yes, no names):
 * - way/519784033, the west sheds: x -40.7..12.7 along the street, the
 *   main block y -32.5..62 and its north end to y 72, the south block
 *   y -68.4..-38 behind a cross passage (OSM 6.0 m);
 * - way/519784053, the east sheds: x 20.6..40.6 across the street,
 *   y -32.5..33.7, with a narrower north end (OSM 7.3 m);
 * - way/519784051, the north shed behind the main block, x -38.9..-2.7,
 *   y 61.6..81.5 (OSM 7.6 m);
 * - way/519784775, the south-east shed x 19.7..39.2, y -68.6..-39 (OSM
 *   6.5 m), and the small ways 519787429 and 519782801 beside it.
 *
 * The halls run across the site, east-west, so their gable ends face the
 * central street in a row on both sides (p1, p2, p3, p6: gable after gable
 * along the street), and the outermost halls show their long eaves walls
 * to the outside (p5: the south shed's long wall and tile roof under the
 * towers). Hall count from the gables' rhythm on the street, about 12-13 m
 * each (p3, p1): eight in the west main block, five in the east sheds,
 * three in the west south block and in the south-east shed, one each in
 * the north end blocks and the north shed. Eaves 5-5.5 m, roofs pitched
 * about 25° (p5), so ridges near 8 m (OSM's 6-7.3 m read as averages over
 * the roofs). Each street gable: a big timber door in a concrete frame
 * between two industrial windows, two windows in the gable, concrete
 * pilasters at the party walls and a concrete band at the eaves (p3). The
 * leisure hall (the west main block) has a glazed strip along each roof
 * slope near the ridge, seen from inside (p8); the other roofs are plain
 * tile (ESTIMATED: no aerial view was found).
 *
 * Colours: red-brown brick, terracotta tiles, grey concrete bands, dark
 * steel windows, timber doors, dark roof glazing.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Pompeia1 aussen.jpg — JanManu, CC BY-SA 3.0
 *  p2 Pom-aussen-Galpão.jpg — JanManu, CC BY-SA 3.0
 *  p3 Sesc pompeia.JPG — Nevinho, CC BY-SA 3.0
 *  p4 SESC Pompeia - São Paulo - 20220726143144.jpg — Joalpe, CC BY-SA 4.0
 *  p5 Pom-aussen-Sportturm.jpg — JanManu, CC BY-SA 3.0
 *  p6 SESC Pompeia - São Paulo - 20220726142155.jpg — Joalpe, CC BY-SA 4.0
 *  p8 SESC Pompeia, São Paulo, 01-03-2022.jpg — Jcornelius, CC BY-SA 4.0 (leisure hall, inside)
 * Look-only sources: none. Doubts: no aerial view was found, so the hall
 * widths are spread evenly over each OSM block and the far (outer) gable
 * ends, seen in no photo, are drawn plain with a window pair.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, faceOf, fblock, finishModel, fpanel, prism, rect, type Face, type XY } from './sao-paulo-ipiranga-west-kit'

const brick = new Part(), tile = new Part(), win = new Part(), concrete = new Part(), door = new Part(), glass = new Part()

// OSM frame offset: the anchor sits at OSM-local (-20.5, 10).
const X = (x: number) => x + 20.5, Y = (y: number) => y - 10
const PITCH = Math.tan((25 * Math.PI) / 180)

/**
 * Halls side by side along y (n of them) between y0 and y1, each running
 * east-west from x0 to x1 with its gable ends at x0 and x1; eaves e. The
 * end at `street` (x0 or x1) is the street front; `sky` adds the glazed
 * strips by the ridges.
 */
function halls(x0: number, x1: number, y0: number, y1: number, n: number, e: number, street: number, sky = false) {
  const w = (y1 - y0) / n, o = 0.4, r = e + (w / 2) * PITCH
  for (let i = 0; i < n; i++) {
    const a = y0 + w * i, b = a + w, m = (a + b) / 2
    box(brick, rect(x0, x1, a, b), 0, e, { top: false })
    // The two roof slopes, drawn both sides so the eaves read from below.
    const sS: V3[] = [[x0 - o, a - o, e - 0.25], [x1 + o, a - o, e - 0.25], [x1 + o, m, r], [x0 - o, m, r]]
    const sN: V3[] = [[x1 + o, b + o, e - 0.25], [x0 - o, b + o, e - 0.25], [x0 - o, m, r], [x1 + o, m, r]]
    for (const q of [sS, sN]) {
      tile.quad(q[0], q[1], q[2], q[3])
      tile.quad(q[1], q[0], q[3], q[2])
    }
    if (sky) {
      // A glazed strip along each slope just below the ridge (p8), lifted off the tiles.
      for (const [ya, yb] of [[m - 1.9, m - 0.7], [m + 0.7, m + 1.9]]) {
        const z = (y: number) => r - Math.abs(y - m) * PITCH + 0.06
        const xa = x0 + 2, xb = x1 - 2
        if (ya < m) glass.quad([xa, ya, z(ya)], [xb, ya, z(ya)], [xb, yb, z(yb)], [xa, yb, z(yb)])
        else glass.quad([xb, yb, z(yb)], [xa, yb, z(yb)], [xa, ya, z(ya)], [xb, ya, z(ya)])
      }
    }
    // Gable triangles.
    brick.tri([x0, b, e], [x0, a, e], [x0, m, r])
    brick.tri([x1, a, e], [x1, b, e], [x1, m, r])
    const fW: Face = faceOf([x0, b], [x0, a]), fE: Face = faceOf([x1, a], [x1, b])
    const front = street === x1 ? fE : fW, back = street === x1 ? fW : fE
    const c = w / 2
    // The street gable: timber door in a concrete frame, two windows beside it, two in the gable (p3).
    fblock(concrete, front, c - 1.8, c + 1.8, 0, 4.2, 0, 0.12, { top: true })
    fpanel(door, front, c - 1.5, c + 1.5, 0, 3.9, 0.16)
    for (const s of [c - 3.7, c + 3.7]) if (s > 1.2 && s < w - 1.2) fpanel(win, front, s - 1.0, s + 1.0, 1.3, 3.6, 0.06)
    for (const s of [c - 1.3, c + 1.3]) fpanel(win, front, s - 0.7, s + 0.7, e + 0.2, e + 1.1, 0.06)
    // The far gable: a window pair.
    for (const s of [c - 1.6, c + 1.6]) fpanel(win, back, s - 0.8, s + 0.8, 1.4, 3.6, 0.06)
    // Concrete pilasters at the party walls on the street front.
    if (i > 0) fblock(concrete, front, -0.3, 0.3, 0, e, 0, 0.15, { top: false })
  }
  // The concrete band at the eaves across the street front.
  const F = street === x1 ? faceOf([x1, y0], [x1, y1]) : faceOf([x0, y1], [x0, y0])
  fblock(concrete, F, 0, y1 - y0, e - 0.45, e - 0.05, 0, 0.14, { top: true, bottom: true })
  // Windows along the two outer long walls.
  const L = x1 - x0, k = Math.max(1, Math.round(L / 4.6))
  for (const f of [faceOf([x0, y0], [x1, y0]), faceOf([x1, y1], [x0, y1])]) for (let j = 0; j < k; j++) {
    const s = (L * (j + 0.5)) / k
    fpanel(win, f, s - 1.0, s + 1.0, 1.6, 3.8, 0.06)
  }
}

// West sheds, main block (the leisure hall, its street front at x = -8) and the north end.
halls(X(-59.8), X(-8.0), Y(-22.5), Y(71.8), 8, 5.0, X(-8.0), true)
halls(X(-23.2), X(-7.4), Y(71.8), Y(80.6), 1, 5.0, X(-7.4))
// The north shed (way/519784051) behind the main block, its north side cut on a slant.
halls(X(-59.4), X(-23.2), Y(72.2), Y(81.4), 1, 5.0, X(-23.2))
{
  const r = ([[-23.3, 81.4], [-56.4, 91.5], [-59.1, 89.3], [-59.2, 81.4]] as XY[]).map(([x, y]) => [X(x), Y(y)] as XY)
  prism(brick, r, 0, 5.0, { top: false })
  prism(concrete, r, 5.0, 5.4)
}
// West sheds, south block behind the cross passage.
halls(X(-60.9), X(-9.0), Y(-58.0), Y(-28.0), 3, 5.0, X(-9.0))
// East sheds across the street, their street front at x = 0.
halls(X(0.2), X(19.6), Y(-22.5), Y(43.6), 5, 5.5, X(0.2))
halls(X(7.4), X(20.1), Y(43.6), Y(54.4), 1, 5.5, X(7.4))
// South-east shed and the small blocks beside it.
halls(X(-0.7), X(18.5), Y(-58.6), Y(-29.0), 3, 5.0, X(-0.7))
{
  const small: [XY[], number][] = [
    [[[-0.7, -46.1], [-0.8, -55.6], [-9.0, -55.8], [-8.9, -46.2]], 4.6],
    [[[0.1, -58.6], [8.9, -58.6], [8.9, -62.1], [0.0, -62.0]], 3.2],
  ]
  for (const [ring, h] of small) {
    const r = ring.map(([x, y]) => [X(x), Y(y)] as XY)
    prism(brick, r, 0, h - 0.4, { top: false })
    prism(concrete, r, h - 0.4, h)
  }
}

await finishModel('sao-paulo-sesc-pompeia-galpoes', 'SESC Pompeia (factory sheds)', [
  { part: brick, material: finish('sesc-brick', 0xc99077) },
  { part: tile, material: PALETTE.terracotta },
  { part: win, material: PALETTE.window },
  { part: concrete, material: finish('sesc-concrete', 0xd3cec4) },
  { part: door, material: finish('sesc-timber', 0x9a6b47) },
  { part: glass, material: PALETTE.glass },
], { osm: 'way/519784033', footprint: [81, 143], height: 8.5 }, 5000)
