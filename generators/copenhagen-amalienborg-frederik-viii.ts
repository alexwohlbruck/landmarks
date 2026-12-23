/**
 * Frederik VIII's Palace (Brockdorff's Palace), Amalienborg, Copenhagen:
 * the north-east one of Eigtved's four palaces (1750-60).
 *
 * Its own: a clock in the parapet under the arms; four pale chimneys; dark
 * doors and gates; grey plaster on the upper storey of the links; cream
 * plastered back, sides and yard walls; nine slim grey dormers on the back;
 * the terrace in the angle on the harbour side; one tall attic window there.
 *
 * Unphotographed and so left plain: the lower floors of the left-hand side,
 * the yard side of the left-hand link and the low block behind it, the back
 * of the terrace. The garden front is partly hidden by climbing plants.
 *
 * Frame: y = azimuth 249.55, out of the front to the square; x = the viewer's left.
 *
 * Photos measured or compared:
 *  - MJK 52293 Frederik VIII's Palæ (Amalienborg).jpg, Martin Kraft, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:MJK_52293_Frederik_VIII%27s_Pal%C3%A6_(Amalienborg).jpg
 *  - Amalienborg Palace (8132069805).jpg, xlibber, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_(8132069805).jpg
 *  - Copenhagen 0946.JPG, Freepenguin, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Copenhagen_0946.JPG
 *  - Amalienborg Palace 4.jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_4.jpg
 *  - Amalienborg Palace (cropped).jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_(cropped).jpg
 *  - Amalienborg Palace 6.jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_6.jpg
 *  - Amalienborg Palace - aerial view.jpg, Rob Deutscher from Melbourne, Australia, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_-_aerial_view.jpg
 *  - Amalienborg, Copenhagen (1) (14259535928).jpg, Daniel from Glasgow, United Kingdom, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg,_Copenhagen_(1)_(14259535928).jpg
 * Names, architect and dates: https://en.wikipedia.org/wiki/Amalienborg, CC BY-SA 4.0
 *
 * Measured: plan, wings, chimney and vase places from OpenStreetMap (ODbL),
 * way/106228713 and its building:parts. Heights and bays from camera fits on
 * the frontal photos of Christian VII's Palace, checked on the others; the
 * four fronts share Eigtved's design and these heights. OSM's 19.7 m for the
 * corner pavilions is wrong: the photos give 12.1 m to the cornice and about
 * 16.3 m to the roof's peak.
 * Estimated: cornice projections, relief depth, side bays (within 0.4 m).
 * Simplified: rusticated joints, glazing bars, tiles and the carving of the
 * arms, putti, vases and reliefs. Lamps, sentry boxes, drainpipes and the
 * equestrian statue are separate things or street furniture: left out.
 */
import { PALETTE, finish } from './palette'
import { ship } from './copenhagen-rosenborg'
import { BACK, FOOT, SIDE, gardenSteps, palace, stand, type Palace } from './copenhagen-amalienborg-christian-vii'

const ID = 'copenhagen-amalienborg-frederik-viii'
const M = 0.19
const dark = finish('amalienborg-tile', 0x4e5158), cream = finish('amalienborg-cream', 0xeae3d3), zinc = finish('amalienborg-zinc', 0x8d9498), old = finish('amalienborg-weathered', 0x9c9182)
/** From the back's left corner as seen from the garden, which is the viewer's right on the square. */
const back = BACK.map((x) => 23.94 - M + x)
const spec: Palace = {
  main: { l: -23.57, r: 23.94, f: 5.66, b: -13.17 },
  porch: { l: -7.43, r: 8.42, f: 7.57 },
  roof: { l: -22, r: 22.42, f: 4.16, b: -11.67 },
  coat: {
    stone: finish('amalienborg-ochre', 0xcdba95), render: cream, white: cream, old, sheet: zinc, dormer: zinc,
    tile: dark, door: dark, glass: PALETTE.window,
  },
  chimneys: [[13.1, -3.47], [7.37, -3.57], [-7.47, -3.83], [-13.52, -3.94]].map(([u, v]) => ({ u, v, w: 1.14, d: 1.65, pale: 'white' })),
  rendered: [true, true, true],
  clock: true,
  dormers: [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => ({ side: 'back', at: M + i * 4.4, d: 1.1, w: 0.85, h: 1.45, roof: 'sheet' })),
  faces: [
    { a: [23.94, -13.17], b: [-23.57, -13.17], attic: back, upper: back, ground: back.filter((_, i) => i !== 5), cellar: back.filter((_, i) => i !== 5), trim: 'old' },
    { a: [23.94, -13.17], b: [23.94, 5.66], attic: SIDE.filter((_, i) => i !== 2), upper: SIDE.slice(0, 4), ground: SIDE.slice(0, 1), trim: 'old' },
    { a: [-23.57, -13.17], b: [-23.57, 5.66], attic: SIDE, trim: 'old' },
  ],
  wings: {
    left: {
      link: [[-23.57, 5.03], [-27.3, 8.74], [-30.41, 11.94], [-36.13, 6.14], [-32.32, -0.21], [-30.34, -2.35], [-23.57, -2.35]],
      front: [[-23.57, 5.03], [-30.41, 11.94]],
      pavilion: [[-30.41, 11.94], [-36.68, 18.24], [-46.19, 8.57], [-39.87, 2.33]],
      chimney: [-38.26, 10.31],
      annex: [[-37.42, 1.61], [-33.93, -1.83], [-32.32, -0.21], [-30.98, 1.15], [-34.51, 4.56]],
      linkCellar: [1.5, 8.35], pavilionCellar: true, street: true, faces: [], gates: [],
      skin: { front: ['stone', 'old'], back: ['white', 'white'] },
    },
    right: {
      link: [[23.93, 5.37], [27.27, 8.77], [30.78, 12.33], [36.25, 6.94], [30.62, 1.23], [23.94, 1.18]],
      front: [[23.93, 5.37], [30.78, 12.33]],
      pavilion: [[30.37, 12.74], [36.51, 18.97], [45.18, 10.42], [39.05, 4.18]],
      chimney: [37.82, 11.6],
      linkCellar: [1.5], pavilionCellar: false, street: true,
      skin: { front: ['stone', 'old'], back: ['white', 'white'] },
      faces: [
        { a: [23.94, 1.18], b: [30.62, 1.23], upper: [2.1, 5.1], trim: 'old' },
        { a: [30.62, 1.23], b: [36.25, 6.94], upper: [2, 5.8], ground: [2, 5.8], trim: 'old' },
        { a: [39.05, 4.18], b: [45.18, 10.42], upper: [2.4, 6.2], trim: 'old' },
      ],
      gates: [],
    },
  },
}

function build(D: boolean) {
  const K = palace(spec, D), { P, wall, box, light, shelf } = K
  // The third attic window on the harbour side is a tall one.
  const side = wall([23.94, -13.17], [23.94, 5.66], [0, 0])
  light(side.w, side.s(SIDE[2]), 12.1, 14.2, 0.8, 'flat', 0, true, P.old)
  // The garden door in the middle of the back.
  const rear = wall([23.94, -13.17], [-23.57, -13.17], [0, 0]), u = rear.s(23.94 - M)
  rear.w.rect(P.white, u - 0.85, u + 0.85, 1.5, 5.3, D ? 0.13 : 0.05)
  rear.w.rect(P.glass, u - 0.68, u + 0.68, 2.6, 5.15, D ? 0.17 : 0.1)
  gardenSteps(K, M, -13.17, D ? 1.53 : 1.5) // clear of the plinth's top
  // The terrace in the angle by the harbour-side wing, behind a parapet.
  const [l, r, b, f] = [23.94, 30.63, -8.9, 1.23]
  box(P.white, l, b, r, f, -FOOT, 6.3, false)
  K.flat(P.old, [[l, b], [r, b], [r, f], [l, f]], 6.3)
  box(P.white, l, b, r, b + 0.3, 6.3, 7.35); box(P.white, r - 0.3, b + 0.3, r, f, 6.3, 7.35)
  const out = wall([r, b], [r, f], [l, -4]), end = wall([r, b], [l, b], [25, 0])
  for (const x of [2, 5.05, 8.1]) light(out.w, out.s(x), 2.6, 5.2, 0.8, 'seg', 0, true, P.old)
  for (const q of [out, end]) shelf(P.white, q.w, 0, q.w.L, 6, 6.25, 0, 0.18)
  return stand(K.parts, 0.65)
}

if (import.meta.main) {
  const extras = { landmark: "Frederik VIII's Palace, Amalienborg, Copenhagen", height: 36 }
  ship(ID, ID, build(false), extras, 8000, 250_000)
  ship(ID, `${ID}.detail`, build(true), extras, 40000, 1_500_000)
}
