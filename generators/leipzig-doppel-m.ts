/**
 * Doppel-M (1965), the sign of the Leipzig trade fair at the east gate of the old fairground: two stacked letters M of steel clad in
 * aluminium sheet. The lower one stands across the street on three feet, the upper one hangs on it by struts.
 *
 * SOURCES
 *   OSM way/245159893 (ODbL): place, direction, depth; height 27, built 1965, steel with aluminium sheet.
 *   GeoSN DOM1, DGM1, DOP20, dl-de/by-2-0, https://www.geodaten.sachsen.de/: heights and plan.
 *   https://de.wikipedia.org/wiki/Alte_Messe_Leipzig: 28 m high (after Hocquel 1994).
 *   https://de.wikipedia.org/wiki/Erich_Gruner_(Grafiker): drew the trademark (1917). No source found names who designed the 1965 structure.
 *   Photos (Wikimedia Commons):
 *   p1: "Leipzig - Alte Messe + Osttor 02 ies.jpg", Frank Vincentz, CC-BY-SA-3.0: straight on from the fairground: traced
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Alte_Messe_+_Osttor_02_ies.jpg
 *   p2: "Dvojité M v Lipsku.jpg", Ladislav Boháč, CC-BY-SA-4.0: from the fairground, close: openings, seams, feet, struts
 *      https://commons.wikimedia.org/wiki/File:Dvojité_M_v_Lipsku.jpg
 *   p3: "Leipzig - Prager Straße + Osttor 03 ies.jpg", Frank Vincentz, CC-BY-SA-3.0: straight on from Prager Strasse
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Prager_Straße_+_Osttor_03_ies.jpg
 *   p4: "Leipzig - Prager Straße + Osttor 01 ies.jpg", Frank Vincentz, CC-BY-SA-3.0: foot and opening close
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Prager_Straße_+_Osttor_01_ies.jpg
 *   p5: "Leipzig, Alte Messe, 14.jpeg", Aisano, CC0-1.0: from Prager Strasse at a slant
 *      https://commons.wikimedia.org/wiki/File:Leipzig,_Alte_Messe,_14.jpeg
 *   p6: "Leipzig Doppel-M Altes Messegelaende.jpg", Joeb07, CC-BY-3.0: straight on, colour
 *      https://commons.wikimedia.org/wiki/File:Leipzig_Doppel-M_Altes_Messegelaende.jpg
 *   p7: "Leipzig - Alte Messe - Osttor 01 ies.jpg", Frank Vincentz, CC-BY-SA-3.0: from below
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Alte_Messe_-_Osttor_01_ies.jpg
 *
 * NUMBERS
 *   Published: 28 m. DOM1 shows 26.7 m, but its 1 m cells miss points this sharp; the photo p3 gives 3.0 times the peak spacing, 28 m.
 *   Measured: peaks 9.3 m apart (DOM1), depth 2.95 m (DOP20, p2; 2.6-2.8 m in OSM).
 *   From p1 and p3: lean and width of the legs, lower letter's peak 19.4 m, free ends 7.4 m, height of the struts.
 *   Estimated: height of the concrete feet (0.35 m over the street, from p2 and p4), thickness of the struts, seams drawn 3 cm wide, depth of the openings.
 * LIFT: the map sinks a flat model 0.3 m, so the street is at 0.3 m.
 * BARE METAL: none polished: the sheets are weathered and dull (p2, p7).
 * NIGHT: no night photo found and no lamp seen, so it is unlit.
 * LEFT OUT: the small square panes and hatches on the long inner faces of the outer legs (p3, p7), graffiti, small bolts, traffic signs, tram wires. Plates and hatches are only placed where a photo shows them.
 * No side is missing.
 * DRAFT=1 skips the closing step, ONLY=low|detail builds one file.
 */
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const D = 2.95 / 2 // half the depth
const A = 4.66 // the two peaks stand this far from the middle
const K = 0.2785 // how far a leg leans for each metre of height
const LEG = 3.95 // height of a leg cut upright: peak to notch
const LIFT = 0.3 // the map sinks a flat model this far, so the street is drawn here
const BLOCK = LIFT + 0.35 // top of the concrete feet
/** The upper letter hangs free, the lower one stands on its feet. */
const LIP = 0.05, HIGH = 0.06 // the edge lips: width and how far they and the seams stand out
const LETTERS = [{ peak: LIFT + 28, end: LIFT + 7.4, stands: false }, { peak: LIFT + 19.4, end: BLOCK, stands: true }]

const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
function face(p: Part, v: V3[], n: V3) { for (let i = 1; i + 1 < v.length; i++) p.tri(v[0], v[i], v[i + 1], undefined, undefined, undefined, [n, n, n]) }
type Put = (t: number, d: number, out: number) => V3
/** A low bar on a face from (t0, d0) to (t1, d1), its top `h` above it; its back lies on the face. */
function rib(p: Part, at: Put, t0: number, t1: number, d0: number, d1: number, h: number, low = 0) {
  const b = [[t0, d0], [t1, d0], [t1, d1], [t0, d1]].map(([t, d]) => [at(t, d, low), at(t, d, h)] as const)
  const n = unit([0, 1, 2].map((k) => at(0, 0, 1)[k] - at(0, 0, 0)[k]) as V3), c = at((t0 + t1) / 2, (d0 + d1) / 2, 0)
  face(p, b.map((x) => x[1]), n)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = [0, 1, 2].map((k) => (b[i][0][k] + b[j][0][k]) / 2 - c[k]) as V3; face(p, [b[i][0], b[j][0], b[j][1], b[i][1]], m) }
}

export function build(hi: boolean): { part: Part; material: MaterialSpec }[] {
  const al = new Part(), seam = new Part(), trim = new Part(), dark = new Part(), beam = new Part(), con = new Part()
  const cosA = 1 / Math.hypot(1, K)
  for (const { peak, end, stands } of LETTERS) {
    const valley = peak - A / K, tip = Math.max(end, valley - LEG), notch = peak - LEG
    const over = (z: number) => A + (peak - z) * K, under = (z: number) => A + (notch - z) * K // outer leg, its two edges
    const inOver = (z: number) => A - (peak - z) * K, inUnder = (z: number) => Math.max(0, A - (notch - z) * K) // inner leg
    // the sheets: seams square to each leg, on one grid for all its faces, counted from the notch (k = 0) to the foot
    const T0 = LEG * cosA, N = Math.round(((peak - end) / cosA - T0) / 1.03), P = ((peak - end) / cosA - T0) / N
    for (const s of [-1, 1]) {
      // the front and the back sheet of half a letter
      const outline: [number, number][][] = [
        [[A, peak], [over(end), end], [under(end), end], [A, notch]],
        [[A, peak], [A, notch], [inUnder(tip), tip], [0, tip], [0, valley]],
      ]
      for (const y of [-D, D]) for (const o of outline) face(al, o.map(([x, z]) => [s * x, y, z] as V3), [0, Math.sign(y), 0])
      // the four long faces, seen as strips of length t (from above down) and depth d
      const side = (x: (z: number) => number, z0: number, z1: number, out: 1 | -1, lean: 1 | -1, from: number, holes: [number, number][]) => {
        const L = (z0 - z1) / cosA, n: V3 = [s * out * cosA, 0, lean * K * cosA]
        const at: Put = (t, d, o) => { const z = z0 - t * cosA; return [s * x(z) + n[0] * o, d, z + n[2] * o] }
        let t = 0
        const W = D - 0.12
        for (const [a, b] of holes) {
          face(al, [at(t, -D, 0), at(a, -D, 0), at(a, D, 0), at(t, D, 0)], n)
          for (const e of [-1, 1]) face(al, [at(a, e * D, 0), at(b, e * D, 0), at(b, e * W, 0), at(a, e * W, 0)], n)
          const r = [[a, -W], [b, -W], [b, W], [a, W]]
          r.forEach(([p, q], i) => { const [u, v] = r[(i + 1) % 4], c = at((a + b) / 2, 0, 0), m = at((p + u) / 2, (q + v) / 2, 0); face(al, [at(p, q, 0), at(u, v, 0), at(u, v, -0.14), at(p, q, -0.14)], [c[0] - m[0], c[1] - m[1], c[2] - m[2]]) })
          face(dark, r.map(([p, q]) => at(p, q, -0.14)), n)
          // thin bars: three panes side by side; in the peaks only below a cross bar, the dark field above it is undivided
          const m = b - a > 1.5 * P ? 1.15 * P : a
          if (hi && m > a) rib(seam, at, m - 0.035, m + 0.035, -W, W, -0.04, -0.14)
          if (hi) for (const q of [-W / 3, W / 3]) rib(seam, at, m > a ? m + 0.035 : a, b, q - 0.035, q + 0.035, -0.04, -0.14)
          t = b
        }
        face(al, [at(t, -D, 0), at(L, -D, 0), at(L, D, 0), at(t, D, 0)], n)
        return { at, L, from, holes }
      }
      // openings in the inner faces: two sheets long under each notch, one sheet low on every standing leg (the fourth from the foot),
      // and one on the hanging letter's inner legs beside its middle point
      const sheet = (a: number, b: number): [number, number] => [a ? a * P + 0.07 : 0.04, b * P - 0.07]
      const top = sheet(0, 2), foot = sheet(12, 13)
      const S = [
        side(over, peak, end, 1, 1, T0 - 3 * P, []), side(under, notch, end, -1, -1, P, stands ? [top, foot] : [top]),
        side(inOver, peak, valley, -1, 1, T0 - 3 * P, []), side(inUnder, notch, tip, 1, -1, P, [top, foot]),
      ]
      if (!stands) face(al, [[s * over(end), -D, end], [s * under(end), -D, end], [s * under(end), D, end], [s * over(end), D, end]], [0, 0, -1])
      if (hi) {
        // standing seams of the sheets from lip to lip, and the lip along every edge
        for (const { at, L, from, holes } of S) {
          for (let t = from; t < L - 0.2; t += P) if (!holes.some(([a, b]) => t > a && t < b)) rib(seam, at, t - 0.015, t + 0.015, -D + LIP, D - LIP, HIGH)
          for (const e of [-1, 1]) rib(trim, at, from === P ? 0.25 : 0.15, at === S[2].at ? L - 0.3 : L - 0.03, e > 0 ? D - LIP : -D, e > 0 ? D : -D + LIP, HIGH)
        }
        for (const y of [-1, 1]) {
          const leg = (sx: number, z1: number, e0: number, e1: number) => { // a leg's sheet: t runs down the outer edge, d across
            const e: V3 = [s * sx * K * cosA, 0, -cosA], w: V3 = [-s * sx * cosA, 0, -K * cosA], wide = LEG * K * cosA
            const at: Put = (t, d, o) => [s * A + e[0] * t + w[0] * d, y * (D + o), peak + e[2] * t + w[2] * d]
            for (let t = T0; t < z1; t += P) rib(seam, at, t - 0.015, t + 0.015, LIP, wide - LIP, HIGH)
            // the lips reach round the corner onto those of the side faces
            rib(trim, at, 0.35, e0, -HIGH, LIP, HIGH); rib(trim, at, T0 + 0.25, e1, wide - LIP, wide + HIGH, HIGH)
          }
          const back = K * K * LEG * cosA // the inner edge of a level cut comes this much sooner
          leg(1, (peak - end) / cosA - 0.3, (peak - end) / cosA - 0.03, (peak - end) / cosA - back - 0.03)
          leg(-1, (peak - valley) / cosA - 0.25, (peak - valley) / cosA - 0.25, (peak - tip) / cosA - back - (stands ? 0.03 : 0.35))
          const SHY = LIP / cosA + 0.01 // level seams end just before the sloping lips, never in them
          const flat: Put = (t, d, o) => [s * A + d, y * (D + o), t]
          if (s > 0) for (const h of [0.35, 1.25, 2.15, 3.05]) { const z = valley - h; if (z > tip + 0.3) rib(seam, (t, d, o) => [d, y * (D + o), t], z - 0.015, z + 0.015, -(LEG - h) * K + SHY, (LEG - h) * K - SHY, HIGH) }
          for (const h of [1.05, 1.2, 1.78, 2.77, 3.56]) rib(seam, flat, peak - h - 0.015, peak - h + 0.015, -h * K + SHY, h * K - SHY, HIGH)
        }
        // two plates the photos show: a pale hatch under the south-east peak, a notice by the north-west foot
        if (!stands && s > 0) rib(trim, S[2].at, T0 - 2 * P + 0.1, T0 - P - 0.15, 0, 0.85, 0.1)
        if (stands && s < 0) { const f = S[0].L - 2 * P; rib(trim, S[0].at, f + 0.1, f + 0.9, -0.25, 0.6, 0.1) }
      }
    }
    if (stands) for (const c of [-1, 0, 1]) { // the concrete feet, low and hardly wider than the legs
      const M = 0.1, a = c ? under(end) - M : -inUnder(tip) - M, b = c ? over(end) + M : inUnder(tip) + M, g = 0.03
      const x0 = c < 0 ? -b : a, x1 = c < 0 ? -a : b, E = D + M
      const ring = (o: number, z: number): V3[] => [[x0 - o, -E - o, z], [x1 + o, -E - o, z], [x1 + o, E + o, z], [x0 - o, E + o, z]]
      const p = ring(g, 0), q = ring(0, BLOCK), N: V3[] = [[0, -1, 0.2], [1, 0, 0.2], [0, 1, 0.2], [-1, 0, 0.2]]
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(con, [p[i], p[j], q[j], q[i]], unit(N[i])) }
      face(con, q, [0, 0, 1])
    }
  }
  // ---- the steel struts that hold the upper letter on the lower one, in pairs, front and back
  const [U, L] = LETTERS, uu = (z: number) => A + (U.peak - LEG - z) * K, lo = (z: number) => A + (L.peak - z) * K
  const ui = (z: number) => A - (U.peak - LEG - z) * K, li = (z: number) => A - (L.peak - z) * K
  const hi1 = LIFT + 17.35, lo1 = hi1 - 0.4, hi2 = LIFT + 9.6, lo2 = hi2 - 0.4
  for (const s of [-1, 1]) for (const [x0, z0, x1, z1] of [[uu(hi1), hi1, lo(lo1), lo1], [ui(hi1), hi1, li(lo1), lo1], [uu(hi2), hi2, lo(lo2), lo2], [ui(hi2), hi2, li(lo2), lo2]]) {
    const t = unit([x1 - x0, 0, z1 - z0]), a: V3 = [x0 - t[0] * 0.15, 0, z0 - t[2] * 0.15], b: V3 = [x1 + t[0] * 0.15, 0, z1 + t[2] * 0.15], up: V3 = t[0] < 0 ? [t[2], 0, -t[0]] : [-t[2], 0, t[0]]
    for (const y of [-0.85, 0.85]) {
      const r = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [s * (c[0] + up[0] * j * 0.16), y + i * 0.13, c[2] + up[2] * j * 0.16] as V3), p = r(a), q = r(b)
      const N: V3[] = [[-s * up[0], 0, -up[2]], [0, 1, 0], [s * up[0], 0, up[2]], [0, -1, 0]]
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(beam, [p[i], p[j], q[j], q[i]], N[i]) }
    }
  }
  return [
    { part: al, material: finish('aluminium-sheet', 0xa3a196, 0.6) },
    { part: trim, material: finish('edge-lips', 0xb1afa4, 0.6) },
    { part: seam, material: finish('seams', 0x8a887f, 0.7) },
    { part: dark, material: finish('dark-openings', 0x363b44) },
    { part: beam, material: finish('struts', 0x7d848a) },
    { part: con, material: finish('concrete', 0xaaa799) },
  ].filter(({ part }) => part.triangles)
}

if (import.meta.main) {
  // DRAFT=1 skips the closing step, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-doppel-m.glb', 1000, 60e3], [true, 'leipzig-doppel-m.detail.glb', 12000, 0.6e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Doppel-M Leipzig', parts), t = n(), b = size().length
    if (!draft) closeUp(parts, roomFor(t, maxTris, b, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
