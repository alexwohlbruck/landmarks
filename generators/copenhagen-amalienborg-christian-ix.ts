/**
 * Christian IX's Palace (Schack's Palace), Amalienborg, Copenhagen: the
 * south-east one of Eigtved's four palaces (1750-60), with C. F. Harsdorff's
 * Ionic colonnade over Amaliegade (1794-95).
 *
 * Scope: the colonnade (way/382352037) joins this palace to Christian VII's
 * above ground. It can only be in one model, and OSM gives it corners in
 * common with this palace, so it is here.
 *
 * Its own: greyer sandstone and grey-plastered wings, sides and back; five
 * pale chimneys; two round dormers on the front slope, nine red-roofed ones
 * on the back and one on each end; a closed parapet along the back; dark flat
 * link roofs; the arched yard gate with its fanlight.
 *
 * Unphotographed and so left plain: the lower floors of the right-hand side
 * and the yard side of the right-hand link. The garden door is half hidden by
 * trees. The colonnade's columns are fluted; here they are smooth.
 *
 * Frame: y = azimuth 339.88, out of the front to the square; x = the viewer's left.
 *
 * Photos measured or compared:
 *  - København Amalienborg 3.jpg, Andrzej Otrębski, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_Amalienborg_3.jpg
 *  - Amalienborg slott 10.jpg, Trond Arild Ydersbond, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_slott_10.jpg
 *  - Kopenhagen Mai 2009 PD 632.JPG, Dornum72, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Kopenhagen_Mai_2009_PD_632.JPG
 *  - Amalienborg 1.jpg, Christian Bickel, CC BY-SA 2.0 de
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_1.jpg
 *  - Kopenhagen Mai 2009 PD 639.JPG, Dornum72, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Kopenhagen_Mai_2009_PD_639.JPG
 *  - Amalienborg Palace 2.jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_2.jpg
 *  - Amalienborg Palace (cropped).jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_(cropped).jpg
 *  - Amalienborg Palace 6.jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_6.jpg
 *  - Amalienborg Palace - aerial view.jpg, Rob Deutscher from Melbourne, Australia, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_-_aerial_view.jpg
 *  - Amalienborg, Copenhagen (1) (14259535928).jpg, Daniel from Glasgow, United Kingdom, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg,_Copenhagen_(1)_(14259535928).jpg
 *  - Amalienborg colonade.jpg, Poom!, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_colonade.jpg
 *  - Amalienborg slott 5.JPG, Trond Arild Ydersbond, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_slott_5.JPG
 *  - Livgarden i galla på Amalienborg 10.jpg, Leif Jørgensen, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Livgarden_i_galla_p%C3%A5_Amalienborg_10.jpg
 *  - MJK 52244 Colonnade (Amalienborg).jpg, Martin Kraft, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:MJK_52244_Colonnade_(Amalienborg).jpg
 *  - Slottskompleks københavn 2.jpg, Øyvind Holmstad, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Slottskompleks_k%C3%B8benhavn_2.jpg
 * Names, architect and dates: https://en.wikipedia.org/wiki/Amalienborg, CC BY-SA 4.0
 *
 * Measured: plan, wings, chimney and vase places from OpenStreetMap (ODbL),
 * way/106105466 and its building:parts. Heights and bays from camera fits on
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
import { type XY, face, ngon, prism, ship, turned, up } from './copenhagen-rosenborg'
import { BACK, FOOT, SIDE, gardenSteps, palace, stand, type Palace } from './copenhagen-amalienborg-christian-vii'

const ID = 'copenhagen-amalienborg-christian-ix'
const M = -0.49
const dark = finish('amalienborg-tile', 0x4e5158), old = finish('amalienborg-greige', 0xa89d8b)
const back = BACK.map((x) => 22.77 - M + x)
const spec: Palace = {
  main: { l: -23.75, r: 22.77, f: 6, b: -13.32 },
  porch: { l: -8.58, r: 7.2, f: 7.55 },
  roof: { l: -22.24, r: 21.27, f: 4.48, b: -11.82 },
  coat: {
    stone: finish('amalienborg-grey-sandstone', 0xc4b697), render: old, old, white: finish('amalienborg-white', 0xe8e2d5), dormer: finish('amalienborg-dormer', 0xab8270),
    tile: dark, sheet: dark, door: dark, glass: PALETTE.window,
  },
  chimneys: [[-14.47, -3.43], [-8.5, -3.35], [-0.67, -3.25], [7.2, -3.15], [13.39, -3.06]].map(([u, v]) => ({ u, v, w: 0.98, d: 1.74, pale: 'stone' })),
  rendered: [true, true, true],
  solidBack: true,
  dormers: [
    ...[17.2, 12.7, 8.4, 5.1, 0.1, -4.8, -10.9, -14, -18.2].map((x) => ({ side: 'back', at: M + x, d: 1.2, w: 1.3, h: 1.25, roof: 'dormer' }) as const),
    { side: 'left', at: -4, d: 1.7, w: 1.3, h: 1.25, roof: 'sheet' }, { side: 'right', at: -4, d: 1.7, w: 1.3, h: 1.25, roof: 'sheet' },
    { side: 'front', at: M - 6, d: 3.4, w: 1.5, h: 1.6, round: true, roof: 'sheet' }, { side: 'front', at: M + 6, d: 3.4, w: 1.5, h: 1.6, round: true, roof: 'sheet' },
  ],
  faces: [
    { a: [22.77, -13.32], b: [-23.75, -13.32], attic: back, upper: back, ground: back.filter((_, i) => i !== 5), trim: 'old' },
    { a: [-23.75, -13.32], b: [-23.73, 5.99], attic: SIDE, upper: SIDE.slice(0, 4), ground: SIDE.slice(0, 4), trim: 'old' },
    { a: [22.77, -13.32], b: [22.77, 6], attic: SIDE.filter((_, i) => i !== 2), trim: 'old' },
  ],
  wings: {
    left: {
      link: [[-23.73, 5.24], [-24.95, 5.27], [-31.15, 11.45], [-36, 6.6], [-30.94, 1.57], [-23.74, 1.35]],
      front: [[-24.95, 5.27], [-31.15, 11.45]],
      pavilion: [[-30.5, 12.11], [-36.6, 18.18], [-45.21, 9.55], [-39.11, 3.48]],
      chimney: [-37.83, 10.84],
      linkCellar: [1.2], pavilionCellar: false, street: true,
      skin: { front: ['stone', 'old'], back: ['old', 'old'], pavilion: ['stone', 'old'], pavilionBack: ['old', 'old'] },
      faces: [
        { a: [-23.74, 1.35], b: [-30.94, 1.57], upper: [5], ground: [2, 5], trim: 'old' },
        { a: [-30.94, 1.57], b: [-36, 6.6], upper: [1.9, 5.4], ground: [5.4], trim: 'old' },
        { a: [-39.11, 3.48], b: [-45.21, 9.55], upper: [2.4, 6.1], trim: 'old' },
      ],
      gates: [{ face: 1, gate: { at: 2.1, hw: 1.4, top: 4.4, leaves: 'glazed' } }],
    },
    right: {
      link: [[22.77, 5.1], [26.62, 8.88], [29.89, 12.22], [35.2, 6.93], [30.07, 1.7], [22.77, 1.25]],
      front: [[22.77, 5.1], [29.89, 12.22]],
      pavilion: [[29.38, 12.73], [35.07, 18.45], [43.51, 9.98], [37.86, 4.29]],
      chimney: [36.47, 11.38],
      annex: [[33.59, -1.79], [36.7, 1.34], [33.15, 4.87], [31.75, 3.41], [30.07, 1.7]],
      linkCellar: [1.5, 8.35], pavilionCellar: true, street: false,
      skin: { front: ['stone', 'old'], back: ['old', 'old'], pavilion: ['stone', 'old'], pavilionBack: ['old', 'old'] },
      faces: [{ a: [37.86, 4.29], b: [43.51, 9.98], upper: [2.2, 5.8], trim: 'old' }], gates: [],
    },
  },
}

/** Harsdorff's colonnade over Amaliegade, from this palace's pavilion to Christian VII's. */
function colonnade(K: ReturnType<typeof palace>) {
  const { P, D, ccw, wall, shelf, scroll } = K
  // s runs along the colonnade from this palace, t back from the square.
  const Q: XY = [50.44, 32.11], O: XY = [35.94, 17.57], N: XY = [42.68, 10.87]
  const L = Math.hypot(Q[0] - O[0], Q[1] - O[1]), W = Math.hypot(N[0] - O[0], N[1] - O[1])
  const p = (s: number, t: number): XY => [O[0] + ((Q[0] - O[0]) * s) / L + ((N[0] - O[0]) * t) / W, O[1] + ((Q[1] - O[1]) * s) / L + ((N[1] - O[1]) * t) / W]
  const block = (part: typeof P.stone, s0: number, t0: number, s1: number, t1: number, z0: number, z1: number, top = true) => prism(part, ccw([p(s0, t0), p(s1, t0), p(s1, t1), p(s0, t1)]), z0, z1, top ? part : null)
  const a = 2.1, e = 0.35 // end walls; set-in from the frieze
  const S = [2.55, 7.7, 12.85, 18] // column rows, evenly under the beam
  // Closed end walls, rusticated lightly.
  for (const [s0, s1] of [[0, a], [L - a, L]]) {
    block(P.stone, s0, e, s1, W - e, 0.75, 10.1, false)
    block(P.dormer, s0 ? s0 - 0.1 : 0, e - 0.1, s0 ? s1 : s1 + 0.1, W - e + 0.1, -FOOT, 0.75)
  }
  if (D) for (const v of [e, W - e]) for (const [s0, s1] of [[0, a], [L - a, L]]) {
    const w = wall(p(s0, v), p(s1, v), p(s0, W / 2)).w
    for (let z = 1.5; z < 9.8; z += 0.92) w.box(P.stone, 0.05, w.L - 0.05, z, z + 0.84, 0, 0.05)
  }
  // Doors with pediments in the passage walls.
  for (const [s, k] of [[a, 1], [L - a, -1]]) {
    const { w } = wall(p(s, 1), p(s, W - 1), p(s - k * 5, W / 2)), u = w.L / 2
    w.box(P.door, u - 0.75, u + 0.75, 0.3, 3.6, 0, 0.16) // proud of the plinth
    const tri: XY[] = [[u - 1.6, 4.3], [u + 1.6, 4.3], [u, 5.25]]
    if (D) {
      for (const j of [-1, 1]) w.box(P.stone, u + j * 1.02 - 0.24, u + j * 1.02 + 0.24, 0, 3.85, 0, 0.28)
      w.box(P.stone, u - 1.35, u + 1.35, 3.85, 4.3, 0, 0.3); w.solid(P.stone, tri, 0, 0.5); w.poly(P.old, [[u - 1.05, 4.45], [u + 1.05, 4.45], [u, 5.05]], 0.54)
    } else w.solid(P.stone, tri, 0, 0.35)
  }
  // Ionic columns: free ones four deep, and one against each end of the walls.
  const column = (s: number, t: number) => {
    const q = p(s, t), x = -q[0], y = q[1]
    block(P.dormer, s - 0.82, t - 0.82, s + 0.82, t + 0.82, -FOOT, 0.8)
    if (D) {
      turned(P.stone, x, y, [[0.8, 0.78], [0.98, 0.8], [1.08, 0.68], [1.2, 0.73], [1.3, 0.62], [4.5, 0.62], [9.4, 0.52], [9.5, 0.62], [9.86, 0.62]], 12, true)
      block(P.stone, s - 0.68, t - 0.68, s + 0.68, t + 0.68, 9.85, 10.1, false)
      // Scrolls to the square and to the street, with fillets for the flutes.
      for (const [v, c] of [[t - 0.5, 1], [t + 0.5, -1]]) {
        const { w, s: d } = wall(p(s - 1, v), p(s + 1, v), p(s, v + c))
        for (const j of [-1, 1]) scroll(w, d(1 + j * 0.62), 9.68, 0.27, -0.15, 0.2)
      }
    } else turned(P.stone, x, y, [[0.8, 0.68], [9.4, 0.54], [9.6, 0.74], [10.1, 0.74]], 8, true)
  }
  for (const t of [1.15, 3.5, 5.85, W - 1.15]) for (const s of [S[1], S[2]]) column(s, t)
  for (const t of [1.15, W - 1.15]) for (const s of [S[0], S[3]]) column(s, t)
  // Entablature, soffit and the low dark roof.
  const beam = ccw([p(0, e), p(L, e), p(L, W - e), p(0, W - e)])
  P.stone.cap(up(beam, 10.1), false)
  for (const t of [e, W - e]) {
    const { w } = wall(p(0, t), p(L, t), p(0, W / 2))
    w.rect(P.stone, 0, w.L, 10.1, 11.75)
    if (D) { shelf(P.stone, w, 0, w.L, 10.42, 10.75, 0, 0.06); shelf(P.stone, w, 0, w.L, 10.75, 10.9, 0, 0.16) }
    shelf(P.stone, w, 0, w.L, D ? 11.75 : 11.65, 12.05, 0, 0.4, true)
    shelf(P.stone, w, 0, w.L, 12.05, 12.3, 0, 0.62, true)
    if (D) {
      const n = Math.round(w.L / 0.55)
      for (let i = 0; i < n; i++) w.box(P.stone, ((i + 0.22) * w.L) / n, ((i + 0.78) * w.L) / n, 11.52, 11.75, 0, 0.26)
      for (let i = 0; i < 9; i++) w.solid(P.old, ngon(((i + 0.5) * w.L) / 9, 12.17, 0.14, 6), 0.6, 0.76) // lion heads
    }
  }
  const E = -0.25, R = 13.5
  for (const t0 of [E, W - E]) {
    const q = [p(0, t0), p(L, t0), p(L, W / 2), p(0, W / 2)], z = [12.3, 12.3, R, R]
    face(P.tile, q.map((c, i) => [-c[0], c[1], z[i]]), [0, 0, 1])
  }
  for (const s of [0, L]) {
    const q = [p(s, E), p(s, W - E), p(s, W / 2)], g = wall(p(s, e), p(s, W - e), p(L / 2, W / 2)).w, n = p(s + (s ? 1 : -1), 0), o = p(s, 0)
    face(P.stone, q.map((c, i) => [-c[0], c[1], i === 2 ? R : 12.3]), [-(n[0] - o[0]), n[1] - o[1], 0])
    g.rect(P.stone, 0, g.L, 10.1, 12.3)
  }
}

function build(D: boolean) {
  const K = palace(spec, D), { P, wall } = K
  const rear = wall([22.77, -13.32], [-23.75, -13.32], [0, 0]), u = rear.s(22.77 - M)
  rear.w.rect(P.white, u - 0.85, u + 0.85, 1.5, 5.3, D ? 0.13 : 0.05)
  rear.w.rect(P.glass, u - 0.68, u + 0.68, 2.6, 5.15, D ? 0.17 : 0.1)
  gardenSteps(K, M, -13.32, 1.5)
  colonnade(K)
  return stand(K.parts)
}

if (import.meta.main) {
  const extras = { landmark: "Christian IX's Palace, Amalienborg, Copenhagen", height: 35.9 }
  ship(ID, ID, build(false), extras, 8000, 250_000)
  ship(ID, `${ID}.detail`, build(true), extras, 40000, 1_500_000)
}
