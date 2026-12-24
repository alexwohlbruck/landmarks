/**
 * Stargarder Tor, Neubrandenburg: the main gate with the nine Adorantinnen on its town front, the outer gate, the Zwinger
 * walls and the former customs house in the east wall. One model. The shared kit comes from neubrandenburg-treptower-tor.ts.
 *
 * Frame: metres, x east, y north, z up, bearing 0, the origin at 13.26132, 53.55397. Each gate is built in a frame of its own and
 * set down by place(): the two are not parallel (main gate turned 2.7 degrees clockwise, outer gate 4.6 anticlockwise, from OSM,
 * which the orthophoto confirms). The ground is nearly flat: the streets lie 0.05 to 0.25 m above the lowest terrain.
 *
 * Position. The surface model and the orthophoto agree that the main gate is 10.3 m wide and the outer gate 14.5 m, with the
 * Zwinger 10 to 11.5 m across. OSM draws the main gate and the Zwinger 13 m wide, and both gates' middles lie 2 to 3 m
 * west of the measured ones. The measured shape is built, and the whole complex stands 2.0 m west of its measured
 * place, so that the street OSM draws runs through both passages.
 *
 * Measured (© GeoBasis-DE/M-V, DOM1/DGM1 surface and ground model, DOP): plan sizes, ridge heights 19.8 m (main gate) and 15.6 m
 * (outer gate), eaves, the customs house's hipped roof, wall heights.
 * Published (de.wikipedia, Neubrandenburger Stadtbefestigung): main gate 24 m high, dated to 1311 by tree rings, nine figures with terracotta heads, arms and hands.
 * The article's 18 m for the outer gate does not fit the surface model or the photos (16.5 m to its tips), so it was not used.
 * Scaled from rectified photos: every field, window, niche, wheel, gable step and figure of the four gate fronts.
 * Estimated: wall thicknesses, niche depths, the passage vaults, the customs house's east and south sides, the outer gate's ends (seen
 * only behind a tree), its rosettes' count of leaves. The main gate's east side is not in any photo and is plain.
 * Simplified: the figures are posed masses with a few pleats and no faces; no iron wall anchors, lamps or signs.
 * The dark backs of the outer gate's pierced piers and frieze stand for the holes in the moulded brick.
 *
 * Photos, Wikimedia Commons. The five titled "Friedländer Tor" are mislabelled there: they show the Stargarder Tor.
 *   Stargarder Tor Neubrandenburg Stargarder Strasse Stadtseite - Brick Gothic City Gate.JPG, Peabutter, CC0-1.0
 *   Neubrandenburg - Friedländer Tor - 20200808184628.jpg, QCA7, CC-BY-SA-4.0
 *   Neubrandenburg - Friedländer Tor - 20200808184732.jpg, QCA7, CC-BY-SA-4.0
 *   Neubrandenburg - Friedländer Tor - 20200808184739.jpg, QCA7, CC-BY-SA-4.0
 *   Neubrandenburg - Friedländer Tor - 20200808184853.jpg, QCA7, CC-BY-SA-4.0
 *   Neubrandenburg - Friedländer Tor - 20200808184925.jpg, QCA7, CC-BY-SA-4.0
 *   19 Neubrandenburg 004.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 005.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 007.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 036.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 037.jpg, Tilman2007, CC-BY-SA-3.0
 *   NB-Stargarder-Tor-11-IV-2007-106.jpg, Botaurus, Public domain
 *   NB-Stargarder-Tor-11-IV-2007-109.jpg, Botaurus, Public domain
 *   NB-Stargarder-Tor-11-IV-2007-110.jpg, Botaurus, Public domain
 *   NB-Stargarder-Tor-11-IV-2007-115.jpg, Botaurus, Public domain
 *   NB-Stargarder-Tor-11-IV-2007-116.jpg, Botaurus, Public domain
 *   NB-Stargarder-Tor-11-IV-2007-127.jpg, Botaurus, Public domain
 *   Neubrandenburg Stargarder Tor Torzwinger.JPG, Anaconda74, CC0-1.0
 *   Stargarder Tor Neubrandenburg.jpg, Jörg Fuhrmann (Intermerker), CC-BY-SA-4.0
 *   Lohmühle und Stargarder Tor.jpg, Jörg Fuhrmann (Intermerker), CC-BY-SA-4.0
 *   Blick in den Innenhof des Stargarder Tores.jpg, Accessfalk, CC-BY-SA-3.0
 *   Neubrandenburg-Stargarder Tor-Köpfe-Adorantinnen.JPG, LasseG, CC0-1.0
 *   Stargarder Tor. Fortepan 93579.jpg, Fortepan / LHM, CC-BY-SA-3.0
 */
import { Part, type V3 } from './mesh'
import { arch, at, bar, box, type Cut, disc, type Face, faceTo, lod, type Mats, mirror, newMats, poly, prism, rect, relief, rosette, save, segm, shaft, slab, type XY } from './neubrandenburg-treptower-tor'

const MAIN = { x: 0.15, y: 26.85, turn: -2.7, g: 0.1 } // middle of the town front; its turn off north, anticlockwise
const FORE = { x: 1.75, y: -26.7, turn: 4.6, g: 0.05 } // middle of the outer gate's field front
const GZ = 0.3 // street level in the Zwinger

/** Set a part built in its own frame down on its place. */
function place(to: Mats, from: Mats, o: { x: number; y: number; turn: number; g: number }) {
  const a = (o.turn * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
  for (const k of Object.keys(to) as (keyof Mats)[]) {
    const q = from[k].pos
    const v = (i: number): V3 => [o.x + q[i] * c + q[i + 2] * s, o.y + q[i] * s - q[i + 2] * c, Math.max(0, o.g + q[i + 1])]
    for (let i = 0; i < q.length; i += 9) to[k].tri(v(i), v(i + 3), v(i + 6))
  }
}

function build(D: boolean): Mats {
  lod.flat = !D
  const M = newMats()
  const A = D ? 6 : 2
  const only = <T,>(...c: T[]): T[] => (D ? c : [])
  const light = (c: number, hw: number, z0: number, zt: number, d: number, inner: Cut[] = []): Cut => ({ p: arch(c, hw, z0, zt - hw * 1.3, zt, D ? 4 : 2), d, m: M0.white, in: inner })
  const hole = (c: number, hw: number, z0: number, zt: number, d: number, m: Part): Cut => ({ p: arch(c, hw, z0, zt - hw * 1.2, zt, D ? 4 : 1), d, m })
  let M0 = M
  for (const [f, o] of [[mainGate, MAIN], [outerGate, FORE], [yard, { x: 0, y: 0, turn: 0, g: GZ }]] as [() => void, typeof MAIN][]) {
    M0 = newMats(); f(); place(M, M0, o)
    if (process.env.CHECK) console.log(f.name, Object.values(M0).reduce((t, p) => t + p.triangles, 0))
  }
  return M

  // ------------------------------------------------------------------ the main gate; y = 0 is its town front
  function mainGate() {
    const { brick, white, tile, stone, wood } = M0
    const HW = 5.15, REC = -6.9, BAY = -9.25, EAVE = 12.3, RIDGE = 19.8, G = 2, B = 2.6
    const N = faceTo(0, 0, 'N'), S = faceTo(0, REC, 'S')
    const passN = arch(0.15, 2.3, -G, 2.0, 4.6, D ? 10 : 4), passS = arch(-0.05, 2.1, -G, 2.5, 4.75, D ? 10 : 4)

    // --- town front: nine plastered fields between ribs, rising into a gable of nine steps
    const fields: [number, number, number, number][] = [ // middle, half width, foot, head
      [-4.6, 0.2, B, 15.75], [-3.6, 0.33, B + 0.1, 16.6], [-2.35, 0.34, B + 1.75, 18.5], [-1.2, 0.28, B + 2.75, 20.3], [-0.05, 0.29, B + 2.75, 22],
      [1.15, 0.33, B + 2.75, 20.35], [2.35, 0.3, B + 1.75, 18.45], [3.52, 0.33, B + 0.1, 16.6], [4.55, 0.24, B, 15.75],
    ]
    const steps: [number, number][] = [[HW, 15.95], [4.33, 17.8], [3.12, 19.6], [1.86, 21.45], [0.72, 23.2]]
    const P: XY[] = [[-HW, -G], [HW, -G]]
    steps.forEach(([u, z], i) => { P.push([u, i ? steps[i - 1][1] : z], [u, z]) })
    for (let i = steps.length - 1; i >= 0; i--) { const [u, z] = steps[i]; P.push([-u, z], [-u, i ? steps[i - 1][1] : z]) }
    const out = P.filter((p, i) => { const q = P[(i + 1) % P.length]; return p[0] !== q[0] || p[1] !== q[1] })
    const T = 0.7
    const front: Cut[] = fields.map(([c, hw, z0, zt], i): Cut => {
      const inner: Cut[] = []
      if (i === 2 || i === 4 || i === 6) inner.push(hole(c, 0.25, B + 7.05, B + 8.7, -0.42, wood))
      if (i === 4) inner.push(hole(c + 0.02, 0.24, B + 10.35, B + 11.75, -0.6, wood), hole(c + 0.06, 0.14, B + 4.45, B + 5.95, -0.5, wood))
      return i === 0 || i === 8 ? { p: rect(c - hw, c + hw, z0, zt), d: -0.18, m: white } : light(c, hw, z0, zt, -0.18, inner)
    })
    slab(brick, N, out, 0, -T, [{ p: passN, d: -1.2, open: true }, ...front], (a, b) => Math.min(a[1], b[1]) > 12 || (a[0] === b[0] && Math.max(a[1], b[1]) > 12 && false),
      [[-HW, 11.8], [HW, 11.8], ...out.slice(2)])
    // the round-cut ribs between the fields
    const ribs = fields.slice(0, -1).map(([c, hw], i) => [(c + hw + fields[i + 1][0] - fields[i + 1][1]) / 2, i]), feet = (i: number) => Math.max(fields[i][2], fields[i + 1][2])
    const rib = (u: number, w: number, z0: number, z1: number) => {
      const q: XY[] = [[u - w, 0], [u - w * 0.45, 0.1], [u + w * 0.45, 0.1], [u + w, 0]]
      for (let i = 0; i < 3; i++) poly(brick, [at(N, q[i][0], z0, q[i][1]), at(N, q[i + 1][0], z0, q[i + 1][1]), at(N, q[i + 1][0], z1, q[i + 1][1]), at(N, q[i][0], z1, q[i][1])])
      poly(brick, q.map(([x, d]) => at(N, x, z1, d))); poly(brick, q.map(([x, d]) => at(N, x, z0, d)).reverse())
    }
    if (D) {
      for (const [u, i] of ribs) rib(u, 0.13, feet(i), (steps.find(([x]) => Math.abs(u) > x - 0.45) ?? steps[4])[1] - 0.12)
      for (const s of [-1, 1]) rib(s * 4.97, 0.12, B, 15.8)
    }
    // slim turned pinnacles on the outer corner of every step, the vane between the top pair
    const tips = [17.0, 18.8, 20.7, 22.5, 24.1]
    steps.forEach(([u, z], i) => { for (const s of [-1, 1]) {
      const x = -s * (u - 0.15), y = -0.16
      shaft(brick, x, y, 0.12, 0.12, z - 0.02, tips[i] - 0.5, tips[i], D ? 0.04 : 0)
    } })
    if (D) { shaft(wood, 0, -0.3, 0.035, 0.035, 23.15, 25.1, 25.2); box(wood, faceTo(0, -0.3, 'N'), -0.75, -0.03, 24.5, 24.85, -0.03, 0.03, '+'); box(wood, faceTo(0, -0.3, 'N'), -0.2, 0.2, 24.97, 25.03, -0.03, 0.03, '+') }

    // --- the nine Adorantinnen: plaster-grey pleated dresses, terracotta heads, arms and feet
    const who: [number, number, number][] = [[-4.6, 0.78, 0], [-3.62, 1, 0], [-2.38, 1, 0], [-1.22, 1, 0], [-0.1, 1.08, 0.72], [1.15, 1, 0], [2.33, 1, 0], [3.5, 1, 0], [4.5, 0.78, 0]]
    for (const [u, k, up] of who) {
      const z0 = B + 11.42 + up, F: Face = faceTo(-u, D ? -0.18 : 0.06, 'N', z0), X = (v: number) => v * k
      const ring = (hw: number, d: number, z: number): V3[] => [at(F, -X(hw), z, 0), at(F, X(hw), z, 0), at(F, X(hw) * 0.75, z, d), at(F, -X(hw) * 0.75, z, d)]
      const body = (m: Part, rs: V3[][]) => { // front and sides only: the back leans on the wall
        for (let i = 0; i + 1 < rs.length; i++) for (const [a, b] of [[1, 2], [2, 3], [3, 0]]) m.quad(rs[i][b], rs[i][a], rs[i + 1][a], rs[i + 1][b])
        poly(m, [...rs[rs.length - 1]].reverse().reverse().map((_, i, q) => q[3 - i])); poly(m, rs[0])
      }
      if (D) {
        body(stone, [ring(0.33, 0.34, 0.28), ring(0.21, 0.3, 1.2), ring(0.17, 0.28, 1.38), ring(0.23, 0.3, 1.6), ring(0.12, 0.24, 1.72)])
        for (const t of [-0.62, -0.21, 0.21, 0.62]) { // pleats, narrowing to the waist
          const q = (w: number, hw: number, z: number, d: number): V3 => at(F, X(hw) * 0.72 * t + X(w), z, d)
          const a = q(-0.035, 0.33, 0.3, 0.34), b = q(0.035, 0.33, 0.3, 0.34), c = q(0, 0.33, 0.3, 0.4), e = q(0, 0.21, 1.17, 0.302)
          stone.tri(c, b, e); stone.tri(a, c, e); stone.tri(a, b, c)
        }
        body(brick, [ring(0.07, 0.22, 1.68), ring(0.075, 0.22, 1.78)])
        body(brick, [ring(0.08, 0.28, 1.75), ring(0.125, 0.35, 1.83), ring(0.14, 0.36, 1.96), ring(0.1, 0.32, 2.07), ring(0.03, 0.22, 2.12)])
        for (const s of [-1, 1]) {
          box(brick, F, X(s * 0.12 - 0.065), X(s * 0.12 + 0.065), 0, 0.3, 0, 0.26, 't'); box(brick, F, X(s * 0.12 - 0.07), X(s * 0.12 + 0.07), 0, 0.08, 0.26, 0.36)
          const reach = k < 1 ? 0.36 : 0.5
          bar(brick, F, [X(s * 0.2), 1.55], [X(s * reach), 1.38], 0.11, 0.2, 0.31, true)
          bar(brick, F, [X(s * reach) - s * 0.03, 1.36], [X(s * (reach + 0.12)), 1.6], 0.085, 0.21, 0.32, true)
        }
      } else {
        body(stone, [ring(0.33, 0.2, 0.28), ring(0.17, 0.18, 1.62)])
        box(brick, F, X(-0.12), X(0.12), 1.64, 2.06, 0, 0.24)
        for (const s of [-1, 1]) poly(brick, s > 0 ? [at(F, X(0.16), 1.44, 0.14), at(F, X(0.6), 1.4, 0.14), at(F, X(0.6), 1.56, 0.14), at(F, X(0.16), 1.6, 0.14)] : [at(F, -X(0.6), 1.4, 0.14), at(F, -X(0.16), 1.44, 0.14), at(F, -X(0.16), 1.6, 0.14), at(F, -X(0.6), 1.56, 0.14)])
        box(brick, F, X(-0.2), X(0.2), 0, 0.28, 0, 0.12, 't')
      }
    }

    // --- field front: the recessed middle with its stepped gable
    const fp: [number, number, number, number][] = [[-4.25, 0.24, 13.5, 15.2], [-3.25, 0.23, 13.5, 17.2], [-2.0, 0.36, 9.6, 18.9], [-0.98, 0.32, 9.6, 20.5], [0.1, 0.33, 9.6, 22], [1.2, 0.33, 9.6, 20.5], [2.45, 0.36, 9.6, 18.9], [3.55, 0.24, 13.5, 17.2], [4.4, 0.22, 13.5, 15.2]]
    const st: [number, number][] = [[HW, 16.1], [4.05, 17.9], [3.05, 19.7], [1.95, 21.4], [0.85, 22.8]]
    const R: XY[] = [[-HW, -G], [HW, -G]]
    st.forEach(([u, z], i) => { if (i) R.push([u, st[i - 1][1]]); R.push([u, z]) })
    for (let i = st.length - 1; i >= 0; i--) { R.push([-st[i][0], st[i][1]]); if (i) R.push([-st[i][0], st[i - 1][1]]) }
    const recCuts: Cut[] = [{ p: passS, d: -0.6, open: true }]
    fp.forEach(([c, hw, z0, zt], i) => {
      if (i === 3 || i === 5) { // an opening splits these fields
        recCuts.push({ p: rect(c - hw, c + hw, z0, 12.7), d: -0.18, m: white }, hole(c, 0.31, 12.95, 14.65, -0.5, wood), light(c, hw, 15.05, zt, -0.18))
      } else recCuts.push(light(c, hw, z0, zt, -0.18, i === 4 ? [hole(c, 0.29, z0 + 0.05, 11.35, -0.42, wood), hole(c, 0.28, 16.4, 18.1, -0.5, wood)] : []))
    })
    recCuts.push(hole(0.12, 0.2, 6.7, 8.2, -0.25, wood))
    slab(brick, S, R, 0, -T, recCuts, (a, b) => Math.min(a[1], b[1]) > 12, [[-HW, 11.8], [HW, 11.8], ...R.slice(2)])
    if (D) for (let i = 1; i < fp.length; i++) { const a = fp[i - 1], b = fp[i], u = (a[0] + a[1] + b[0] - b[1]) / 2, z0 = Math.abs(u) > 2.3 ? 13.5 : 9.7; box(brick, S, u - 0.09, u + 0.09, z0, (st.find(([x]) => Math.abs(u) > x - 0.35) ?? st[4])[1] - 1.1, 0, 0.07) }
    const cap = (x: number, y: number, z: number, h: number, w = 0.2) => shaft(brick, x, y, w, 0.2, z - 0.02, z + h - 0.25, z + h, D ? 0.04 : 0)
    st.forEach(([u, z], i) => { for (const s of [-1, 1]) cap(s * (u - 0.21), REC + 0.22, z, 1.05) }); cap(0, REC + 0.22, 22.8, 1.05)

    // the two bays standing in front of it, battlements, the discs and the lancets
    for (const [x0, x1] of [[-HW, -2.4], [1.95, HW]]) {
      const F = faceTo(0, BAY, 'S'), top = 13.2, w = x1 - x0, c = (x0 + x1) / 2, left = x0 < 0
      relief(brick, F, rect(x0, x1, -G, top), 0, left
        ? [{ p: disc(-3.68, 5.9, 0.66, D ? 20 : 8), d: -0.16, m: white }, { p: disc(-3.68, 4.2, 0.66, D ? 20 : 8), d: -0.16, m: white }]
        : [light(2.55, 0.18, 3.0, 6.75, -0.16), light(3.2, 0.19, 3.1, 7.1, -0.16), light(3.85, 0.18, 3.0, 6.75, -0.16)])
      relief(brick, faceTo(x0, 0, 'W'), rect(-REC, -BAY, -G, top), 0, []); relief(brick, faceTo(x1, 0, 'E'), rect(BAY, REC, -G, top), 0, [])
      box(brick, F, x0 - 0.06, x1 + 0.06, top - 0.12, top + 0.1, -(REC - BAY) - 0.05, 0.12)
      if (D) {
        const n = Math.round(w / 0.28)
        for (let i = 0; i < n; i++) box(brick, F, x0 + (i * w) / n + 0.05, x0 + (i * w) / n + 0.19, top - 0.3, top - 0.12, 0, 0.1, 't')
        const m = Math.round(w / 0.56)
        for (let i = 0; i < m; i++) { const u = x0 + ((i + 0.5) * w) / m; for (const [a, b] of [[0.24, 0.5], [0.15, 0.66], [0.07, 0.8]]) box(brick, F, u - a, u + a, top - b, top - b + 0.17, 0, 0.07, 't') }
      }
      for (const u of left ? [x0 + 0.25, c + 0.1, x1 - 0.24] : [x0 + 0.24, c, x1 - 0.25]) cap(u, BAY + 0.22, top + 0.1, 1.1, 0.23)
      if (left) box(stone, F, x0, x1, -G, 2.15, 0, 0.08); else box(stone, F, x0, x1, -G, 1.5, 0, 0.08)
    }

    // --- plain sides, the roof, the plinth of boulders, the passage
    for (const s of [-1, 1]) {
      const F = faceTo(s * HW, 0, s > 0 ? 'E' : 'W')
      relief(brick, F, s > 0 ? rect(REC, 0, -G, EAVE + 0.4) : rect(0, -REC, -G, EAVE + 0.4), 0, [])
      for (const y of [-T, REC]) { const q: V3[] = [[s * HW, y, 11.8], [s * HW, y + T, 11.8], [s * HW, y + T, y === REC ? 16.1 : 15.95], [s * HW, y, y === REC ? 16.1 : 15.95]]; poly(brick, s > 0 ? q : [...q].reverse()) }
      box(stone, F, s > 0 ? REC + 0.1 : 0, s > 0 ? 0 : -REC - 0.1, -G, s < 0 ? 3 : 1.3, 0, 0.08)
    }
    const OV = 0.35
    prism(tile, [[-HW - OV, EAVE], [HW + OV, EAVE], [0, RIDGE]], REC + T - 0.05, -T + 0.05, (s, t, v) => [s, v, t])
    box(stone, N, -HW, -2.2, -G, 1.35, 0, 0.08); box(stone, N, 2.5, HW, -G, 1.35, 0, 0.08)
    const y0 = REC + 0.6, y1 = -1.2, xw = 2.9, zt = 5.3
    relief(brick, faceTo(0, y1, 'S'), rect(-xw, xw, -G, zt), 0, [{ p: mirror(passN), d: 0, open: true }])
    relief(brick, faceTo(0, y0, 'N'), rect(-xw, xw, -G, zt), 0, [{ p: mirror(passS), d: 0, open: true }])
    relief(brick, faceTo(-xw, 0, 'E'), rect(y0, y1, -G, zt), 0, []); relief(brick, faceTo(xw, 0, 'W'), rect(-y1, -y0, -G, zt), 0, [])
    poly(brick, [[-xw, y0, zt], [-xw, y1, zt], [xw, y1, zt], [xw, y0, zt]])
  }

  // ------------------------------------------------------------------ the outer gate; y = 0 is its field front
  function outerGate() {
    const { brick, white, tile, stone, win, wood } = M0
    const HW = 7.25, DP = 5.1, G = 2, SZ = 7.95, EV = 11, RY = 2.4, RZ = 15.6
    const S = faceTo(0, 0, 'S'), N = faceTo(0, DP, 'N')
    const front = arch(0.85, 3.2, -G, 3.2, 7.1, D ? 10 : 4), gate = arch(0.95, 2.8, -G, 3.2, 6.6, D ? 10 : 4), town = arch(-0.8, 3.2, -G, 3.2, 7.1, D ? 10 : 4)
    const ros = (c: number, z: number, d: number, r = 0.42): Cut[] => rosette(c, z, r, D ? 6 : 5, d, white, false, D)
    const ringed = (c: number, z: number, r: number, d: number): Cut[] => (D ? [{ p: disc(c, z, r, 16), d: d + 0.14, in: ros(c, z, d, r - 0.03) }] : ros(c, z, d, r))

    // --- field front, lower storey
    const niche = (c: number, hw: number, z0: number, lw: number, dx: number, zr: number, wins: Cut[][]): Cut => ({ p: arch(c, hw, z0, 6.25, 7.4, A + 1), d: -0.16, in: [...ringed(c, zr, 0.45, -0.32), light(c - dx, lw, z0 + 0.05, 5.8, -0.32, wins[0]), light(c + dx, lw, z0 + 0.05, 5.8, -0.32, wins[1])] })
    const slit = (c: number, z: number): Cut => hole(c, 0.1, z, z + 0.75, -0.5, win)
    relief(brick, S, rect(-HW, HW, -G, SZ), 0, [
      { p: front, d: -1.3, open: true }, niche(-6.35, 0.6, 1.65, 0.18, 0.29, 6.42, [[], []]), niche(-4.85, 0.6, 1.65, 0.18, 0.29, 6.42, [[slit(-5.14, 1.72)], [slit(-4.56, 1.72)]]),
      ...ringed(-3.42, 6.42, 0.44, -0.2), light(-3.68, 0.18, 1.65, 5.75, -0.18), light(-3.14, 0.18, 1.65, 5.75, -0.18),
      niche(5.7, 0.74, 1.75, 0.26, 0.35, 6.35, [[slit(5.35, 2.4)], []]),
    ])
    // the diamond frieze with its tiled ledge
    const frieze = (f: Face, z: number) => {
      const n = D ? 38 : 0, w = (2 * HW) / 38
      relief(brick, { ...f, x: f.x + f.nx * 0.15, y: f.y + f.ny * 0.15 }, rect(-HW, HW, z - 0.2, z + 0.2), 0, Array.from({ length: n }, (_, i): Cut => { const u = -HW + (i + 0.5) * w; return { p: [[u, z - 0.15], [u + w * 0.42, z], [u, z + 0.15], [u - w * 0.42, z]], d: -0.09, m: M0.wood } }))
      for (const t of [-1, 1]) { const q = [at(f, t * HW, z - 0.2), at(f, t * HW, z + 0.2), at(f, t * HW, z + 0.2, 0.15), at(f, t * HW, z - 0.2, 0.15)]; poly(brick, t < 0 ? q.reverse() : q) }
      box(brick, f, -HW, HW, z + 0.2, z + 0.3, 0, 0.22); box(brick, f, -HW, HW, z - 0.3, z - 0.2, 0, 0.2)
    }
    frieze(S, 7.6)

    // --- four gables with wheels between five pierced piers
    const gc = [-5.15, -1.68, 1.76, 5.22], pc = [-6.95, -3.42, 0.04, 3.5, 6.95], T = 0.75, FOOT = 12.2
    const top: XY[] = [[-HW, SZ], [HW, SZ], [HW, FOOT]]
    for (const c of [...gc].reverse()) top.push([c + 1.5, FOOT], [c, 14.35], [c - 1.5, FOOT])
    top.push([-HW, FOOT])
    slab(brick, S, top, 0, -T, gc.map((c): Cut => ({
      p: arch(c, 1.06, SZ + 0.06, 11, 13.05, D ? 8 : 3), d: -0.2, in: [
        ...(D ? [{ p: disc(c, 11.75, 0.8, 24), d: -0.14, in: rosette(c, 11.75, 0.77, 12, -0.4, white, true, true) }] as Cut[] : rosette(c, 11.75, 0.78, 12, -0.4, white, true, false)),
        ...[-1, 1].flatMap((s): Cut[] => {
          const sp: XY[] = [[c + s * 0.96, 11.06], [c + s * 0.62, 11.03], [c + s * 0.93, 11.6]]
          return [...ringed(c + s * 0.5, 10.42, 0.44, -0.4), { p: s > 0 ? [sp[0], sp[2], sp[1]] : sp, d: -0.4, m: white },
            light(c + s * 0.8, 0.2, SZ + 0.12, 9.9, -0.4), light(c + s * 0.28, 0.2, SZ + 0.12, 9.9, -0.4, [{ p: segm(c + s * 0.28, 0.15, 8.62, 9.35, 0.12, D ? 4 : 1), d: -0.56, m: win }])]
        }),
      ],
    })), (a, b) => !(a[1] === SZ && b[1] === SZ))
    for (const c of gc) for (const s of [-1, 1]) if (D) { const a: XY = [c + s * 1.52, FOOT - 0.02], b: XY = [c + s * 0.02, 14.37]; bar(brick, S, s > 0 ? a : b, s > 0 ? b : a, 0.18, -T, 0.09, true) }
    if (D) for (const c of gc) shaft(brick, c, 0.3, 0.1, 0.1, 14.3, 14.5, 14.72)
    for (const u of pc) {
      const hw = 0.28, d = 0.14
      const holes = D ? Array.from({ length: 15 }, (_, i): Cut => { const z = 8.28 + i * 0.41; return { p: [[u, z - 0.17], [u + 0.15, z], [u, z + 0.17], [u - 0.15, z]], d: d - 0.08, m: wood, side: brick } }) : []
      relief(brick, S, rect(u - hw, u + hw, SZ, 14.35), d, holes)
      for (const s of [-1, 1]) { const q = [at(S, u + s * hw, SZ, d), at(S, u + s * hw, SZ, -0.45), at(S, u + s * hw, 14.35, -0.45), at(S, u + s * hw, 14.35, d)]; poly(brick, s > 0 ? q : [...q].reverse()) }
      poly(brick, [at(S, u + hw, 11.5, -0.45), at(S, u - hw, 11.5, -0.45), at(S, u - hw, 14.35, -0.45), at(S, u + hw, 14.35, -0.45)])
      poly(brick, [at(S, u - hw, SZ, 0), at(S, u + hw, SZ, 0), at(S, u + hw, SZ, d), at(S, u - hw, SZ, d)])
      shaft(brick, u, 0.155, hw, 0.295, 14.33, 14.35, 15.45, D ? 0.05 : 0)
    }

    // --- town side
    const twin = (c: number): Cut => ({ p: segm(c, 0.62, 8.35, 9.95, 0.5, D ? 8 : 2), d: -0.14, in: [-1, 1].map((s): Cut => ({ p: arch(c + s * 0.29, 0.21, 8.4, 9.75, 10.15, D ? 4 : 1), d: -0.28, m: white, in: [{ p: arch(c + s * 0.29, 0.17, 9.0, 9.75, 10.08, D ? 4 : 1), d: -0.42, m: win }] })) })
    const pair = (c: number, pointed: boolean): Cut[] => pointed
      ? [{ p: arch(c, 0.66, 2.95, 6.4, 7.35, A + 1), d: -0.16, in: [...ringed(c, 6.5, 0.46, -0.32), light(c - 0.3, 0.2, 3, 5.9, -0.32), light(c + 0.3, 0.2, 3, 5.9, -0.32)] }]
      : [...ringed(c, 6.5, 0.5, -0.2), light(c - 0.3, 0.2, 2.95, 5.85, -0.2), light(c + 0.3, 0.2, 2.95, 5.85, -0.2)]
    relief(brick, N, rect(-HW, HW, -G, EV), 0, [
      { p: town, d: -0.9, open: true }, ...[-5.1, -1.55, 2.0, 5.5].map(twin), ...pair(4.1, false), ...pair(5.75, true),
      { p: arch(-5.2, 0.92, 2.95, 5.7, 7.3, D ? 7 : 3), d: -0.16, in: [light(-5.2, 0.21, 3, 6.95, -0.32), light(-5.78, 0.2, 3, 5.95, -0.32), light(-4.62, 0.2, 3, 5.95, -0.32), ...only<Cut>({ p: [[-5.85, 6.1], [-5.5, 6.1], [-5.5, 6.65]], d: -0.32, m: white }, { p: [[-4.9, 6.1], [-4.55, 6.1], [-4.9, 6.65]], d: -0.32, m: white })] },
      { p: segm(-5.25, 0.6, 0.12, 1.75, 0.22, D ? 6 : 2), d: -0.22, m: wood },
    ])
    frieze(N, 7.95)

    // --- ends: raking parapet with a peak pinnacle, blind twin lancets
    const rake = (y: number) => (y < RY ? 12.5 + (y * (RZ + 0.3 - 12.5)) / RY : RZ + 0.3 - ((y - RY) * (RZ - EV - 0.45)) / (DP - RY))
    for (const s of [-1, 1]) {
      const F = faceTo(s * HW, 0, s > 0 ? 'E' : 'W'), m = (p: XY[]) => (s > 0 ? p : mirror(p)), flip = (c: Cut): Cut => ({ ...c, p: m(c.p), in: c.in?.map(flip) })
      const p: XY[] = [[0, -G], [DP, -G], [DP, rake(DP)], [RY, rake(RY)], [0, rake(0)]]
      const cuts = [1.55, 3.1].map((c): Cut => flip({ p: arch(c, 0.5, 8.3, 10, 10.75, A + 1), d: -0.16, in: [light(c - 0.21, 0.15, 8.4, 10.1, -0.3), light(c + 0.21, 0.15, 8.4, 10.1, -0.3)] }))
      slab(brick, F, m(p), 0, -0.5, cuts, (a, b) => a[1] > 9 && b[1] > 9, m([[0, 10.5], [DP, 10.5], [DP, rake(DP)], [RY, rake(RY)], [0, rake(0)]]))
      for (const [f, z0, z1] of [[S, FOOT, rake(0)], [N, EV, rake(DP)]] as [Face, number, number][]) { // the parapet's two ends above the walls
        const t = f === S ? s : -s, a = t * HW, b = t * (HW - 0.5)
        poly(brick, [at(f, Math.min(a, b), z0), at(f, Math.max(a, b), z0), at(f, Math.max(a, b), z1), at(f, Math.min(a, b), z1)])
      }
      if (D) box(brick, F, s > 0 ? 0 : -DP, s > 0 ? DP : 0, 7.8, 7.95, 0, 0.1)
      shaft(brick, s * (HW - 0.25), RY, 0.17, 0.17, RZ + 0.1, RZ + 0.65, RZ + 1.1, D ? 0.04 : 0)
      box(stone, F, s > 0 ? -0.08 : -DP - 0.08, s > 0 ? DP + 0.08 : 0.08, -G, 0.35, 0, 0.08)
    }

    // --- roof, skylights, two chimneys
    const x0 = -HW + 0.3, x1 = HW - 0.3, ye = DP + 0.35
    poly(tile, [[x0, RY, RZ], [x1, RY, RZ], [x1, ye, EV - 0.05], [x0, ye, EV - 0.05]])
    poly(tile, [[x0, 0.6, 11.9], [x1, 0.6, 11.9], [x1, RY, RZ], [x0, RY, RZ]])
    poly(tile, [[x1, ye, EV - 0.2], [x0, ye, EV - 0.2], [x0, ye, EV - 0.05], [x1, ye, EV - 0.05]])
    poly(tile, [[x0, DP - 0.05, EV - 0.2], [x0, ye, EV - 0.2], [x1, ye, EV - 0.2], [x1, DP - 0.05, EV - 0.2]])
    for (const x of [x0, x1]) { const q: V3[] = [[x, DP - 0.1, EV - 0.2], [x, ye, EV - 0.2], [x, ye, EV - 0.05], [x, DP - 0.1, EV + 0.55]]; poly(tile, x === x1 ? q : [...q].reverse()) }
    const rz = (y: number) => RZ - ((y - RY) * (RZ - EV + 0.05)) / (ye - RY)
    for (const [x, a, b] of [[4.2, 3.85, 4.4], [-0.1, 3.85, 4.4], [-4.75, 3.0, 3.5]]) prism(win, [[-0.38, 0.1], [0.38, 0.1], [0.38, -0.1], [-0.38, -0.1]], a, b, (s, t, y) => [x + s, y, rz(y) + t])
    for (const x of [3.4, -3.1]) shaft(brick, x, RY + 0.35, 0.21, 0.24, 14.2, 16, 16.15, D ? 0.05 : 0)

    // --- plinth, the passage with its inner arch, beam and iron grille
    box(stone, S, -HW, -2.37, -G, 0.35, 0, 0.08); box(stone, S, 4.07, HW, -G, 0.35, 0, 0.08)
    box(stone, N, -HW, -5.9, -G, 0.35, 0, 0.08); box(stone, N, -4.6, -4.02, -G, 0.35, 0, 0.08); box(stone, N, 2.42, HW, -G, 0.35, 0, 0.08)
    const Q = faceTo(0, 1.3, 'S'), yb = DP - 0.9, xa = -2.6, xb = 4.3, zc = 7.6
    relief(brick, Q, front, 0, [{ p: gate, d: -0.35, open: true }])
    relief(brick, faceTo(0, 1.65, 'N'), rect(-xb, -xa, -G, zc), 0, [{ p: mirror(gate), d: 0, open: true }])
    relief(brick, faceTo(0, yb, 'S'), rect(xa, xb, -G, zc), 0, [{ p: mirror(town), d: 0, open: true }])
    relief(brick, faceTo(xa, 0, 'E'), rect(1.65, yb, -G, zc), 0, []); relief(brick, faceTo(xb, 0, 'W'), rect(-yb, -1.65, -G, zc), 0, [])
    poly(brick, [[xa, 1.65, zc], [xa, yb, zc], [xb, yb, zc], [xb, 1.65, zc]])
    const K = faceTo(0, 1.4, 'S')
    box(wood, K, -1.9, 3.8, 3.9, 4.22, -0.2, 0, '+')
    const bars = D ? 24 : 6, head = (u: number) => { const r = 3.4, R = (2.8 * 2.8 + r * r) / 5.6, dx = Math.abs(u - 0.95); return 3.2 + Math.sqrt(Math.max(0, R * R - (dx + R - 2.8) ** 2)) }
    for (let i = 1; i < bars; i++) { const u = -1.85 + (5.6 * i) / bars, big = D && i % 4 === 0, hw = D ? (big ? 0.06 : 0.025) : 0.05, t = Math.min(head(u) - 0.03, big || !D ? 99 : 5.75); if (t > 4.4) box(wood, K, u - hw, u + hw, 4.22, t, -0.14, -0.06, 'b+') }
    if (D) for (const z of [4.45, 5.25]) box(wood, K, -1.55, 3.45, z, z + 0.06, -0.16, -0.04, '+')
  }

  // ------------------------------------------------------------------ the Zwinger: walls and the former customs house
  function yard() {
    const { brick, white, tile, stone, win, wood } = M0
    const G = 2
    /** A coped wall from a to b; niches on its left side. */
    const wall = (a: XY, b: XY, th: number, h: number, niches: Cut[], foot: number, peak = 0.5) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
      const F: Face = { x: a[0], y: a[1], nx: uy, ny: -ux, z: 0 } // the street face, u from a to b
      relief(brick, F, rect(0, L, -G, h), 0, niches)
      const R: Face = { x: b[0] - uy * th, y: b[1] + ux * th, nx: -uy, ny: ux, z: 0 }
      relief(brick, R, rect(0, L, -G, h), 0, [])
      for (const u of [0, L]) { const q = [at(F, u, -G, 0), at(F, u, -G, -th), at(F, u, h, -th), at(F, u, h, 0)]; poly(brick, u ? q : [...q].reverse()) }
      prism(tile, [[-th - 0.1, h], [0.1, h], [0.1, h + 0.1], [-th / 2, h + peak], [-th - 0.1, h + 0.1]], -0.04, L + 0.04, (d, t, u) => at(F, u, t, d))
      if (foot) { box(stone, F, 0.1, L - 0.1, -G, foot, 0, 0.1); box(stone, R, 0.1, L - 0.1, -G, foot, 0, 0.1) }
    }
    const bow = (c: number, hw: number, z0: number, zt: number, deep = 0.4): Cut => (D ? { p: arch(c, hw, z0, zt - hw * 1.2, zt, 5), d: -0.14, in: [{ p: arch(c, hw - 0.11, z0 + 0.03, zt - hw * 1.2, zt - 0.15, 5), d: -deep }] } : { p: arch(c, hw - 0.04, z0, zt - hw * 1.2, zt - 0.05, 2), d: -0.3 })
    // west side, street face to the east: the long wall with its row of niches, a gateway, the short piece at the main gate
    wall([-4.45, -22.3], [-4.45, 6.4], 0.85, 3.75, [...Array.from({ length: 15 }, (_, i) => bow(2.2 + i * 1.6, 0.52, 0.55, 2.35)), bow(27.2, 0.62, 0.55, 3.3)], 0.45)
    wall([-4.4, 9.3], [-4.35, 18.2], 0.85, 3.2, [1.2, 2.85, 4.5, 6.1].map((c) => bow(c, 0.5, 0.6, 2.75)), 0.35, 0.7)
    // east side, street face to the west
    wall([4.1, 18.2], [4.1, 9.5], 0.85, 3.0, [bow(6.0, 0.62, 0.95, 2.8), bow(7.5, 0.62, 0.95, 2.8)], 0.5, 0.55)
    wall([5.35, -1.9], [7.1, -22.2], 0.6, 2.75, [bow(9.5, 0.55, 0.05, 2.25)], 0.3, 0.5)

    // --- the customs house: timber frame under a hipped roof that reaches far over the street
    const x0 = 4.55, x1 = 10.4, y0 = -1.8, y1 = 5.9, ev = 2.75
    const W = faceTo(x0, 0, 'W'), N = faceTo(0, y1, 'N'), E = faceTo(x1, 0, 'E'), S = faceTo(0, y0, 'S')
    const wn = (a: number, b: number, z0: number, z1: number, m: Part = win): Cut => ({ p: rect(a, b, z0, z1), d: -0.1, m })
    relief(white, W, rect(-y1, -y0, 0.3, ev), 0, [wn(-3.95, -3.15, 0.95, 2.35), wn(-2.15, -1.35, 0.95, 2.35), wn(-0.35, 0.5, 0.34, 2.35, wood)])
    relief(white, N, rect(-x1, -x0, 0.3, ev), 0, []); relief(white, E, rect(y0, y1, 0.3, ev), 0, [wn(0.2, 1.1, 0.95, 2.2), wn(3.2, 4.1, 0.95, 2.2)]); relief(white, S, rect(x0, x1, 0.3, ev), 0, [])
    for (const [f, a, b] of [[W, -y1, -y0], [N, -x1, -x0], [E, y0, y1], [S, x0, x1]] as [Face, number, number][]) {
      box(stone, f, a - 0.04, b + 0.04, -G, 0.3, -0.1, 0.04)
      const skip = f === W ? [[-4.0, -3.1], [-2.2, -1.3], [-0.4, 0.55]] : f === E ? [[0.15, 1.15], [3.15, 4.15]] : []
      box(wood, f, a - 0.065, b + 0.065, 0.3, 0.46, 0, 0.06, 'b'); box(wood, f, a - 0.065, b + 0.065, ev - 0.3, ev - 0.14, 0, 0.07) // round the corners
      if (D) {
        const n = Math.round((b - a) / 0.95)
// a post on either side of every opening, and the rest evenly between them
        const jambs = skip.flatMap(([p, q]) => [p - 0.05, q + 0.05])
        const posts = Array.from({ length: n - 1 }, (_, i) => a + ((i + 1) * (b - a)) / n).filter((u) => !jambs.some((v) => Math.abs(u - v) < 0.4) && !skip.some(([p, q]) => u > p && u < q))
        for (const u of [...jambs, ...posts]) box(wood, f, u - 0.09, u + 0.09, 0.46, ev - 0.3, 0, 0.065, 'bt')
        box(wood, f, a - 0.065, a + 0.18, 0.46, ev - 0.3, 0, 0.065, 'bt'); box(wood, f, b - 0.18, b + 0.065, 0.46, ev - 0.3, 0, 0.065, 'bt')
        let at0 = a; for (const [p, q] of [...skip, [b, b]]) { if (p - at0 > 0.3) box(wood, f, at0, p, 1.35, 1.5, 0, 0.05); at0 = q }
      }
    }
    if (D) for (const u of [-3.95, -3.15, -2.15, -1.35]) box(wood, W, u - 0.06, u + 0.06, 0.9, 2.4, 0, 0.09) // shutters folded to the frame
    if (D) for (const [a, b] of [[-10.3, -9.45], [-4.65, -5.5]]) bar(wood, N, a < b ? [a, 0.46] : [b, 2.45], a < b ? [b, 2.45] : [a, 0.46], 0.15, 0, 0.045)
    // roof: eaves 1.1 m over the street, half a metre elsewhere
    const ex0 = 3.45, ex1 = 10.8, ey0 = -2.25, ey1 = 6.35, zr = 6.75, rx = (ex0 + ex1) / 2, ra = 1.4, rb = 2.7, e = ev - 0.1
    const c4: V3[] = [[ex0, ey0, e], [ex1, ey0, e], [ex1, ey1, e], [ex0, ey1, e]], r0: V3 = [rx, ra, zr], r1: V3 = [rx, rb, zr]
    const up = c4.map(([x, y, z]): V3 => [x, y, z + 0.16])
    tile.loft([c4, up]); tile.cap(c4, false)
    tile.tri(up[0], up[1], r0); tile.quad(up[1], up[2], r1, r0); tile.tri(up[2], up[3], r1); tile.quad(up[3], up[0], r0, r1)
    // the low range behind the wall
    const a0 = 6.2, a1 = 9.4, b0 = -7.1, b1 = y0 + 0.1
    for (const [f, a, b] of [[faceTo(a0, 0, 'W'), -b1, -b0], [faceTo(a1, 0, 'E'), b0, b1], [faceTo(0, b0, 'S'), a0, a1]] as [Face, number, number][]) relief(brick, f, rect(a, b, -G, 2.6), 0, f.nx > 0 ? [wn(-5.6, -4.6, 1, 2.1), wn(-3.8, -2.8, 1, 2.1)] : [])
    prism(tile, [[a0 - 0.15, 2.95], [a1 + 0.25, 2.5], [a1 + 0.25, 2.65], [a0 - 0.15, 3.12]], b0 - 0.15, b1, (x, z, y) => [x, y, z])
    poly(brick, [[a0, b0, 2.6], [a1, b0, 2.6], [a0, b0, 2.94]])
  }
}

if (import.meta.main) {
  save('Stargarder Tor, Neubrandenburg', 'neubrandenburg-stargarder-tor', build(false))
  save('Stargarder Tor, Neubrandenburg', 'neubrandenburg-stargarder-tor.detail', build(true))
}
