/**
 * Landtag von Baden-Württemberg, Stuttgart (Horst Linde and others, 1959-61;
 * renovated 2013-16): a bronze and glass box on columns over a recessed ground floor.
 *
 *   bun generators/stuttgart-landtag.ts
 *     -> models/stuttgart-landtag.glb and .detail.glb
 *
 * Frame: anchor 9.1834773, 48.7786127 (centre of the OSM square), bearing 24.7: model
 * north is the entrance side, west the garden terrace, south faces the Neues Schloss.
 * y = 0 is 244.73 m a.s.l., about 0.3 m under the lowest map terrain; the lawn is at 0.5.
 *
 * Sources
 * - OSM (ODbL): way/9712941, a 55 m square; its column parts (seven a side).
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *   Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de. The DOM1 tile sheets
 *   give 2016, updated February 2023. The orthophoto carries no date.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "2008-05-11-Landtag-Stuttgart.jpg", Gunnar Klack, CC BY-SA 4.0
 *   "2024-07-19-Haus-des-BW-Landtags-Stuttgart-Mitte.jpg", Gunnar Klack, CC BY-SA 4.0
 *   "2024-07-19-Haus-des-Landtags-Stuttgart-Mitte.jpg", Gunnar Klack, CC BY-SA 4.0
 *   "Landappbw 1003666 1819 Parlamentsgebäude Haus des Landtags Stuttgart.jpg", Martin Hahn, CC0
 *   "Landappbw 151162 1819 Parlamentsgebäude Haus des Landtags Stuttgart.jpg", Christina, CC0
 *   "Landtag von Baden-Württemberg 01.jpg", MSeses, CC BY-SA 4.0
 *   "Landtag von Baden-Württemberg 02.jpg", MSeses, CC BY-SA 4.0
 *   "Landtag von Baden-Württemberg 03.jpg", MSeses, CC BY-SA 4.0
 *   "Landtag von Baden-Württemberg 05.jpg", MSeses, CC BY-SA 4.0
 *   "Landtag von Baden-Württemberg 06.jpg", MSeses, CC BY-SA 4.0
 *   "LandtagBadenWürttemberg-pjt.jpg", Pjt56, CC BY-SA 4.0
 *   "Landtagsgebaeude vom Schlossplatz Riesenrad05012025.png", Zavijava2, CC BY-SA 3.0
 *   "S-Landtag-BW.jpg", SchiDD, CC BY-SA 4.0
 *   The first dates from before the renovation; used for proportions only.
 *
 * Measured: plan and columns (OSM), roof edge and the 1 m rise to the middle (DOM1),
 * 12 large and 36 small skylights and the hatch (DOP20).
 * Counted: 18 bays to a side; closed panels in the two outer bays each end on the
 * east side, three on the west, none south and north; the hall's tall panes on the west.
 * Scaled from photos: storey levels, bands, columns. The ground floor's setback (3.05 m
 * west and east, 6.1 m north and south) comes from cameras fitted to two corner photos
 * and the square-on views of the south and west sides; OSM's ground-floor part has
 * 6.1 m on all four sides, and the north view of 2007 would suit a smaller setback there.
 * Estimated: mullion and rail sections, skylight heights, ground-floor glazing rhythm.
 * Invented: which single panels are green on the west, north and east sides (the south
 * follows the photo of 2024), and the exact places of the ground-floor doors.
 * Doubts: the orthophoto shows a slightly darker border field on the roof, crossed by
 * four walkways, and a hatch in the south-east. The photo of January 2025 shows one
 * dark roof, which the model follows; the fields may be newer solar panels. A hatch
 * near the south-west corner in Landappbw 1003666 is not drawn.
 * Left out: the underground visitor centre, its court and white sphere, terrace,
 * flagpoles, parasols. The far GLB draws two bays as one.
 * Night: windows glow; the skylights stay dark. No night photo was found.
 */
import { Part, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { face, makeKit, poly, rect, writeModel, type Face, type XY } from './stuttgart-neues-schloss'

const BAY = 3.055 // 18 bays to a side
const A = 27.25 // the wall plane behind the mullions; the mullions reach 27.5
const S0 = 0.65 // the stone slab the columns stand on
const Z = { sof: S0 + 3.8, base: S0 + 4.72, w1: S0 + 7.62, w2: S0 + 8.74, w3: S0 + 11.52, top: S0 + 12.26, cop: S0 + 12.72 }
const GX = 24.4, GY = 21.4 // the glazed ground floor, set back one bay west and east, two bays north and south

// skylights, x east and y north of the anchor, read off the orthophoto
const BIG: XY[] = [[1.7, 10.5], [-2.95, 6.4], [4.85, 6.95], [1.7, 4.0], [7.65, 3.4], [-5.4, 2.3], [-5.3, -2.95], [1.8, -4.5], [7.8, -3.7], [-2.8, -7.0], [4.95, -7.35], [1.9, -11.0]]
const SMALL: XY[] = [[2.5, 13.5], [-1.5, 12.45], [6.4, 13.0], [-2.6, 10.25], [-4.75, 10.15], [4.8, 10.3], [7.5, 10.3], [-5.7, 7.15], [1.5, 7.25], [7.5, 6.1], [-7.4, 5.5], [-2.55, 4.0], [-1.4, 2.3], [-2.95, 1.2], [-8.0, 1.2], [2.75, 1.35], [9.3, 1.35], [4.5, 2.6], [-7.2, -1.8], [-2.6, -1.75], [2.55, -1.7], [4.85, -1.5], [9.6, -1.85], [-1.45, -3.95], [5.35, -3.6], [-7.5, -5.8], [2.4, -7.5], [7.6, -6.65], [-6.1, -7.6], [-4.3, -10.95], [-1.6, -10.7], [6.4, -10.55], [-1.35, -13.0], [3.75, -12.9], [1.7, -14.4], [6.6, -13.35]]

export function build(detail: boolean) {
  const K = makeKit(detail)
  const { fbox, box, lathe, pane } = K
  const bronze = new Part(), light = new Part(), patina = new Part(), win = new Part(), stone = new Part(), sky = new Part()
  const quad = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d: number) => pane(part, F, (s0 + s1) / 2, s1 - s0, h0, h1, d)

  // ===== slab, columns, glazed ground floor ==========================================
  box(stone, -27.9, 27.9, -27.9, 27.9, 0, S0, 'b')
  box(stone, -11.7, 10.8, 27.9, 28.35, 0, S0 - 0.16, 'bs') // a step in front of the north entrance
  const c = 27.15, w = 0.27
  for (let i = -3; i <= 3; i++) for (const g of [-1, 1]) {
    const t = Math.max(-c, Math.min(c, i * 3 * BAY))
    box(stone, t - w, t + w, g * c - w, g * c + w, S0, Z.sof, 'b')
    if (Math.abs(i) < 3) box(stone, g * c - w, g * c + w, t - w, t + w, S0, Z.sof, 'b')
  }
  const G = rect(-GX, GX, -GY, GY)
  G.forEach((a: XY, i: number) => {
    const F = face(a, G[(i + 1) % 4]), n = Math.round(F.L / (detail ? 2.03 : 6.1)), p = F.L / n, m = detail ? 0.07 : 0.16
    quad(bronze, F, 0, F.L, S0, Z.sof, 0)
    for (let k = 0; k < n; k++) quad(win, F, k * p + m, (k + 1) * p - m, S0 + 0.12, Z.sof - (detail ? 0.14 : 0.3), 0.058)
    if (detail) {
      for (let k = 0; k <= n; k++) { const s = Math.max(0.06, Math.min(F.L - 0.06, k * p)); fbox(bronze, F, s - 0.06, s + 0.06, S0, Z.sof, 0, 0.16, 'ktb') }
      quad(bronze, F, 0, F.L, S0 + 2.62, S0 + 2.72, 0.116)
      // two glazed doors a side, framed in lighter bronze
      for (const k of i % 2 ? [Math.floor(n / 2)] : [Math.floor(n * 0.22), Math.floor(n / 2)]) {
        const s = (k + 0.5) * p
        for (const q of [-0.94, 0, 0.94]) fbox(light, F, s + q - 0.06, s + q + 0.06, S0, S0 + 2.5, 0.058, 0.2, 'kb')
        fbox(light, F, s - 1.0, s + 1.0, S0 + 2.5, S0 + 2.62, 0.058, 0.2, 'k')
      }
    }
  })

  // ===== the hovering box ==============================================================
  const N = 0.42 // the open corner between two faces, with a pale post in it
  const B: XY[] = [[-A + N, -A], [A - N, -A], [A - N, -A + N], [A, -A + N], [A, A - N], [A - N, A - N], [A - N, A], [-A + N, A], [-A + N, A - N], [-A, A - N], [-A, -A + N], [-A + N, -A + N]]
  K.walls(bronze, B, Z.sof, Z.top)
  { // the pale soffit, open over the ground floor
    const t = new Part(); K.cap(t, B, [G], 0)
    for (let i = 0; i < t.pos.length; i += 9) poly(stone, [0, 1, 2].map((k): V3 => [t.pos[i + k * 3], -t.pos[i + k * 3 + 2], Z.sof]), [0, 0, -1])
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) { const q = A - N + 0.1; box(stone, x * q - 0.1, x * q + 0.1, y * q - 0.1, y * q + 0.1, Z.sof, Z.top, 'b') }
  // sides south, east, north, west; bays counted from the left of the viewer
  const faces: [Face, number][] = [[face([-A, -A], [A, -A]), 0], [face([A, -A], [A, A]), 2], [face([A, A], [-A, A]), 0], [face([-A, A], [-A, -A]), 3]]
  // verdigris on single panels: south from the square-on photo of 2024, the others in the same manner
  const TOPB = [[0, 2, 3, 5, 9], [1, 3, 4, 7, 8, 10, 13, 16], [0, 1, 3, 4, 5, 7, 8, 10, 11, 12, 13, 15, 16, 17], [0, 1, 2, 4, 5, 6, 8, 9, 11, 12, 14, 16, 17]]
  const MID = [[6, 12, 16], [2, 5, 9], [2, 3, 7, 14, 15], [0, 1, 17]]
  const LOWB = [[1, 2, 3, 4, 5, 9, 10], [], [6, 11], []]
  faces.forEach(([F, closed]: [Face, number], f: number) => {
    const x0 = F.L / 2 - 9 * BAY, at = (k: number) => x0 + k * BAY
    const cuts: number[] = []
    if (detail) for (let k = 0; k <= 18; k++) cuts.push(k)
    else if (closed === 3) cuts.push(0, 3, 5, 7, 9, 11, 13, 15, 18)
    else for (let k = 0; k <= 18; k += 2) cuts.push(k)
    const lo = N - 0.24, hi = F.L - lo // the outermost mullions edge the open corner
    const mw = detail ? 0.15 : 0.2, D = 0.058
    cuts.forEach((k: number, j: number) => {
      const s = Math.max(lo + mw, Math.min(hi - mw, at(k)))
      if (s < N || s > F.L - N) { // the end mullions, a slim box beside the corner
        const e = s < F.L / 2 ? 1 : -1, s0 = e > 0 ? N : F.L - N - 2 * mw
        fbox(light, F, s0, s0 + 2 * mw, Z.sof, Z.top - 0.16, 0, 0.25, 'k')
      } else if (detail) { // a flat strip with a fin on it
        fbox(light, F, s - 0.12, s + 0.12, Z.sof, Z.top - 0.16, 0, 0.12, 'kt')
        fbox(light, F, s - 0.055, s + 0.055, Z.sof, Z.top - 0.16, 0.12, 0.25, 'kt')
      } else fbox(light, F, s - mw, s + mw, Z.sof, Z.top - 0.16, 0, 0.25, 'kt')
      if (j === cuts.length - 1) return
      const k1 = cuts[j + 1], g = detail ? 0.1 : 0.12
      const a = (j === 0 ? N + 2 * mw : at(k) + (detail ? 0.12 : mw)) + g, b = (j === cuts.length - 2 ? F.L - N - 2 * mw : at(k1) - (detail ? 0.12 : mw)) - g
      const shut = k < closed || k >= 18 - closed, hall = f === 3 && !shut
      const rows: XY[] = hall ? [[Z.base, Z.w3]] : [[Z.base, Z.w1], [Z.w2, Z.w3]]
      for (const [h0, h1] of rows) {
        quad(shut ? patina : win, F, a, b, h0, h1, D)
        if (shut && detail) for (const t of [1, 2]) { const s = a + ((b - a) * t) / 3; quad(bronze, F, s - 0.04, s + 0.04, h0, h1, 0.116) }
      }
      if (!detail) return
      if (hall) quad(bronze, F, a, b, Z.base + 0.95, Z.base + 1.05, 0.116)
      if (TOPB[f].includes(k)) quad(patina, F, a, b, Z.w3 + 0.16, Z.top - 0.24, D)
      if (!hall && MID[f].includes(k)) quad(patina, F, a, b, Z.w1 + 0.16, Z.w2 - 0.16, D)
      if (LOWB[f].includes(k)) quad(patina, F, a, b, Z.sof + 0.14, Z.base - 0.14, D)
    })
    fbox(bronze, F, N - 0.12, F.L - N + 0.12, Z.top - 0.16, Z.top, 0, 0.29, 'k')
    if (detail) for (const h of [Z.base, Z.w1, Z.w2, Z.w3]) { // the sill and head rails between the mullions
      if (f === 3 && (h === Z.w1 || h === Z.w2)) continue
      for (let k = 0; k < 18; k++) { const a = k === 0 ? N + 0.3 : at(k) + 0.12, b = k === 17 ? F.L - N - 0.3 : at(k + 1) - 0.12, up = h === Z.base || h === Z.w2; quad(light, F, a, b, up ? h - 0.1 : h + 0.01, up ? h - 0.01 : h + 0.1, 0.09) }
    }
  })

  // ===== the roof: a low coping set back from the edge, a very flat pyramid ==============
  const C1 = 26.4, C2 = 25.5, C3 = 18.5, h1 = Z.cop, h2 = h1 + 0.28, h3 = h1 + 0.98
  K.cap(stone, B, [rect(-C1, C1, -C1, C1)], Z.top) // the bright metal gutter strip
  K.walls(bronze, rect(-C1, C1, -C1, C1), Z.top, h1)
  K.cap(light, rect(-C1, C1, -C1, C1), [rect(-C2, C2, -C2, C2)], h1)
  for (let i = 0; i < 4; i++) {
    const R = (x: number, y: number, z: number): V3 => (i === 0 ? [x, y, z] : i === 1 ? [-y, x, z] : i === 2 ? [-x, -y, z] : [y, -x, z])
    poly(bronze, [R(-C2, -C2, h1), R(C2, -C2, h1), R(C3, -C3, h2), R(-C3, -C3, h2)], [0, 0, 1])
    poly(bronze, [R(-C3, -C3, h2), R(C3, -C3, h2), R(0, 0, h3)], [0, 0, 1])
  }
  const roofAt = (x: number, y: number) => h2 + ((h3 - h2) * (C3 - Math.max(Math.abs(x), Math.abs(y)))) / C3
  for (const [x, y] of BIG) { const z = roofAt(x, y); lathe(sky, x, y, detail ? [[1.42, z - 0.12], [1.42, z + 0.14], [1.3, z + 0.2], [0.75, z + 0.28], [0, z + 0.31]] : [[1.42, z - 0.12], [1.42, z + 0.16], [0, z + 0.3]], detail ? 24 : 10, { bottom: false }) }
  for (const [x, y] of SMALL) { const z = roofAt(x, y); lathe(sky, x, y, detail ? [[0.55, z - 0.08], [0.55, z + 0.12], [0, z + 0.18]] : [[0.6, z - 0.08], [0.6, z + 0.2]], detail ? 12 : 6, { bottom: false }) }
  { const z = h1 + 0.1; box(light, 20.6, 23.7, -19.5, -16.4, z - 0.15, z + 0.25, 'b') } // roof hatch
  return { bronze, light, patina, win, stone, sky }
}

if (import.meta.main) {
  const BRONZE = finish('landtag-bronze', 0x5f5a53)
  const LIGHT = finish('landtag-bronze-light', 0x7e776e)
  const PATINA = finish('landtag-verdigris', 0x677a6e)
  const STONE = finish('landtag-concrete', 0xdcd8cd)
  const SKY = { name: 'glass', color: 0xd3dee2, roughness: 0.3 }
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/stuttgart-landtag${detail ? '.detail' : ''}.glb`, 'stuttgart-landtag', [
      { part: m.bronze, material: BRONZE }, { part: m.light, material: LIGHT }, { part: m.patina, material: PATINA },
      { part: m.win, material: windowVariant(2, 0x4d5259) }, { part: m.stone, material: STONE }, { part: m.sky, material: SKY },
    ])
  }
}
