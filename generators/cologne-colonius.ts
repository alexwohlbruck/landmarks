/**
 * Colonius, Köln: procedural, CC0-1.0.
 * bun generators/cologne-colonius.ts
 *
 * The 1978-81 telecommunications tower on Innere Kanalstraße: a tapering
 * concrete shaft, a three-storey pod that widens upwards, two ring platforms
 * for antennas hung in a cage of raking struts, a pale mast sleeve with a
 * red-white-red tip, and the low round entrance building beside the foot.
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the tower is round).
 * Origin: the shaft's axis, 6.931920 50.947133, the common centre of OSM's
 * tower parts (relation 15766242). y = 0 is the ground at the foot (48.4 m
 * a.s.l.; the map's terrain is flat here within 0.4 m, so there is no LIFT).
 *
 * Published: 266 m to the tip since the early 1990s, unchanged when the tip
 * was replaced in April 2004 (252.9 m in 1981); pod at 166 m
 * (https://de.wikipedia.org/wiki/Colonius). OSM's part notes agree and give
 * the levels of the pod's bands and the diameters.
 *
 * Measured:
 * - every level and radius off "Köln Fernsehturm Colonius.jpg" (N. Ittermann,
 *   June 2025, a telephoto from the KölnTriangle side, near level) at 8.0
 *   px/m, which fits the 44 m pod, its 15.35 m height and the 266 m tip at
 *   once: shaft taper, pod, rings, struts, skirt, mast bands and collars;
 * - pod roof (227.5 m a.s.l.), rings and the entrance building (roof 5.4 m
 *   above ground) checked on the NRW surface model;
 * - the pod's 60 bays, counted on the 2020 drone photo and the May 2026 photo;
 * - the three T signs at compass 138, 244 and 18 degrees: the first two from
 *   the bearings of three photos, the third from the 2020 drone photo only.
 *
 * Estimated: which rod antenna stands on the near or the far side of a ring
 * (positions along the ring come from the drone photo, from the west-north-west,
 * and the 2025 photo, from the east); the dish clusters on the pod roof
 * (typical groups at photographed places, drawn thicker than life); the
 * entrance building's 18 bays; the obstruction beads' count per level.
 *
 * T signs: until 2024 photos show the T with extra dots to its right; the 2025
 * and 2026 photos show the T with two squares only, which is modelled.
 *
 * Left out: hand-rails on the upper ring, ladders, cables, cameras, cooling
 * units' fans, the shaft's formwork joints and lamp niches. The two dark
 * bands on the shaft in some photos are the rings' shadows. No photo shows
 * the link between the foot and the entrance building or a door; the link is
 * a plain box on its OSM outline (way/1165360087).
 *
 * Night (photo of September 2010): lit T signs, red lights on the shaft at
 * about 133 m, on the mast at 242 m and at the tip, and lamps on the upper ring that
 * wash the foot of the mast. The pod has been empty since the 1990s and is
 * dark, so its windows are `glass`. The signs glow white in 2010 and magenta in 2024; red
 * lights and signs share one `neon` finish to stay within six materials.
 *
 * Sources: OpenStreetMap (ODbL); Geobasis NRW surface model, bare earth and
 * orthophoto, dl-de/zero-2-0 (https://www.wcs.nrw.de/geobasis/wcs_nw_dom,
 * https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, https://www.wms.nrw.de/geobasis/wms_nw_dop).
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - Köln_Fernsehturm_Colonius.jpg, Norbert Ittermann, CC BY-SA 4.0 (2025)
 * - 2026-05-16-Colonius-068600.jpg, Superbass, CC BY-SA 4.0
 * - 2020-04-25-Colonius-0666.jpg, -0674.jpg, -0675.jpg, Superbass, CC BY-SA 4.0
 * - 2024-01-18-Colonius-1894.jpg, Superbass, CC BY-SA 4.0
 * - NRW,_Cologne_-_Colonius_02.jpg, Островский Александр, CC BY-SA 3.0 (from below)
 * - MediaBroadcast_Technik_Turm-Köln_19_web.jpg, Thomas Eberwein, CC BY-SA 4.0 (platforms)
 * - Kinetische_Plastik,_Arnulf_Hoffmann,_Innere_Kanalstraße_98,_Köln-9997.jpg,
 *   Raimond Spekking, CC BY-SA 4.0 (2026, the foot and the entrance building)
 * - Colonius_bei_Nacht.jpg, Hexenmeister 70, CC BY-SA 3.0 (night)
 * Look-only: none.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { lathe } from './berlin-fernsehturm'
import { closeUp, roomFor } from './close-backs'

const ID = 'cologne-colonius'
type RZ = [number, number]
const RAD = Math.PI / 180
const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
/** Unit vector toward a compass bearing. */
const toward = (deg: number): V3 => [Math.sin(deg * RAD), Math.cos(deg * RAD), 0]
const at = (deg: number, r: number, z: number): V3 => { const t = toward(deg); return [t[0] * r, t[1] * r, z] }
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A closed solid: a convex planar ring pushed along `d`, every face turned outward. */
function solid(p: Part, ring: V3[], d: V3, ends = true) {
  const far = ring.map((q) => add(q, d)), all = [...ring, ...far]
  const c = all.reduce((s, q) => add(s, q, 1 / all.length), [0, 0, 0] as V3)
  const face = (q: V3[]) => {
    const n = cross(sub(q[1], q[0]), sub(q[2], q[0])), o = sub(q[0], c)
    const f = n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i + 1 < f.length; i++) p.tri(f[0], f[i], f[i + 1])
  }
  if (ends) { face(ring); face(far) } // without ends where both are buried
  ring.forEach((q, i) => { const j = (i + 1) % ring.length; face([q, ring[j], far[j], far[i]]) })
}
/** A square member from a to b, `w` across and `h` high. */
function bar(p: Part, a: V3, b: V3, w: number, h = w, ends = true) {
  const d = sub(b, a), n = unit(d), s = unit(cross(n, Math.abs(n[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1])), u = unit(cross(s, n))
  solid(p, ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]) => add(add(a, s, (i * w) / 2), u, (j * h) / 2)), d, ends)
}
/** An upright box at a bearing: `w` along the ring, `t` deep. */
function box(p: Part, deg: number, r: number, w: number, t: number, z0: number, z1: number) {
  const o = toward(deg), s = toward(deg + 90), c = at(deg, r, z0)
  solid(p, ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]) => add(add(c, s, (i * w) / 2), o, (j * t) / 2)), [0, 0, z1 - z0])
}
/** A drum dish at c facing d. */
function dish(p: Part, c: V3, d: V3, r: number, depth: number, n = 8) {
  const f = unit(d), s = unit(cross(f, [0, 0, 1])), u = cross(s, f)
  solid(p, Array.from({ length: n }, (_, i) => add(add(c, s, r * Math.cos((i / n) * 2 * Math.PI)), u, r * Math.sin((i / n) * 2 * Math.PI))), [f[0] * depth, f[1] * depth, f[2] * depth])
}

// ── Measured profiles ──
/** Shaft radius below the pod, by height. */
const SHAFT: RZ[] = [[7.45, 0], [7.0, 9], [6.55, 20], [6.2, 30], [5.8, 45], [5.5, 66], [5.18, 90], [4.88, 112], [4.62, 135], [4.38, 158], [4.35, 166.6]]
/** Pod wall: 18 m at the lower edge to 22 m at the rim. */
const POD0 = 166, POD1 = 181.35
const podR = (z: number) => 18.0 + ((z - POD0) / (POD1 - POD0)) * 4.0
const WINDOWS: RZ[] = [[167.75, 170.55], [171.65, 174.25], [176.9, 178.35]]
const ROOF = 181.05
/** The mast sleeve, bottom to top, and its collars. */
const mastR = (z: number) => 2.73 + ((z - 203.3) / (239.9 - 203.3)) * (1.56 - 2.73)
const COLLARS = [209.2, 212.6, 217.1, 221.5, 226.2, 231.0, 235.5, 239.9, 241.6, 244.2, 245.4]
const SIGNS = [138, 244, 18]

function build(hi: boolean): { part: Part; material: MaterialSpec }[] {
  const concrete = new Part(), panel = new Part(), glass = new Part(), pale = new Part(), red = new Part(), neon = new Part()
  const K = hi ? 48 : 20, POD = hi ? 60 : 30

  // ── Shaft below and above the pod ──
  lathe(hi ? SHAFT : SHAFT.filter((_, i) => i % 2 === 0), () => concrete, K, 40)
  lathe([[4.2, ROOF - 0.3], [3.95, 188], [3.4, 195.6], [3.3, 199.3]], () => concrete, hi ? 36 : 20, 40)

  // ── Pod: bands of bronze panels, windows set back between them ──
  const inset = 0.45, step = 360 / POD
  const wall: RZ[] = [[17.4, POD0 + 0.45], [17.4, POD0], [podR(POD0), POD0]], own: Part[] = [panel, panel]
  for (const [a, b] of WINDOWS) {
    wall.push([podR(a), a], [podR(a) - inset, a], [podR(b) - inset, b], [podR(b), b])
    own.push(panel, panel, glass, panel)
  }
  wall.push([podR(POD1), POD1], [podR(POD1) - 0.6, POD1], [podR(POD1) - 0.6, ROOF], [4.0, ROOF])
  own.push(panel, panel, panel, pale)
  // the bays are flat panels, and their joints lie where the posts stand
  lathe(wall, (i) => own[i], POD, 1)
  // underside: a flat dark plate set back into the rim, with radial ribs
  lathe([[4.3, POD0 + 0.45], [17.4, POD0 + 0.45]], () => glass, POD, 1)
  const ribs = hi ? 30 : 15
  for (let i = 0; i < ribs; i++) {
    const a = 90 - ((i + 0.5) * 360) / ribs
    bar(panel, at(a, 4.2, POD0 + 0.3), at(a, 17.5, POD0 + 0.3), hi ? 0.3 : 0.5, 0.34, false)
  }
  for (let i = 0; i < POD; i++) {
    const a = 90 - i * step, s = toward(a + 90), o = toward(a)
    const post = (z0: number, z1: number, w: number, back: number, front: number) => {
      const c0 = at(a, podR(z0), z0), c1 = at(a, podR(z1), z1)
      solid(panel, ([[-1, -back], [1, -back], [1, front], [-1, front]] as const).map(([i, j]) => add(add(c0, s, (i * w) / 2), o, j)), sub(c1, c0), hi)
    }
    if (hi) post(POD0 + 0.05, POD1 - 0.05, 0.16, inset + 0.1, 0.12)
    else for (const [z0, z1] of WINDOWS) post(z0 - 0.05, z1 + 0.05, 0.34, inset + 0.1, -0.02)
  }
  // plinth of the shaft on the roof
  lathe([[5.6, ROOF - 0.1], [5.6, ROOF + 0.95], [3.9, ROOF + 0.95]], () => panel, hi ? 24 : 12, 1)

  // ── Ring platforms, 24-sided ──
  const rings: [number, number, number][] = [[13.2, 17.3, 188.35], [8.7, 12.1, 195.55]]
  for (const [ri, ro, z] of rings) {
    if (hi) {
      lathe([[ro - 0.3, z - 0.75], [ro, z - 0.75], [ro, z], [ro - 0.3, z], [ro - 0.3, z - 0.75]], () => panel, 24, 1, [0, 0], 0)
      lathe([[ri, z - 0.55], [ri + 0.25, z - 0.55], [ri + 0.25, z], [ri, z], [ri, z - 0.55]], () => panel, 24, 1)
      lathe([[ri + 0.2, z - 0.25], [ro - 0.2, z - 0.25], [ro - 0.2, z - 0.07], [ri + 0.2, z - 0.07], [ri + 0.2, z - 0.25]], () => panel, 24, 1)
      for (let i = 0; i < 24; i++) bar(panel, at(i * 15, i % 2 ? ri + 0.1 : 3.2, z - 0.42), at(i * 15, ro - 0.15, z - 0.42), 0.24, 0.42)
    } else {
      lathe([[ri, z - 0.75], [ro, z - 0.75], [ro, z], [ri, z], [ri, z - 0.75]], () => panel, 24, 1)
      for (let i = 0; i < 6; i++) bar(panel, at(i * 60 + 24, 3.2, z - 0.4), at(i * 60 + 24, ri + 0.2, z - 0.4), 0.4, 0.4, false)
    }
  }
  // hand-rail round the opening of the lower ring
  if (hi) for (let i = 0; i < 24; i++) {
    bar(panel, at(i * 15, 13.4, 188.3), at(i * 15, 13.4, 189.4), 0.1)
    bar(panel, at(i * 15, 13.4, 189.4), at(i * 15 + 15, 13.4, 189.4), 0.1)
  }
  // ── The cage: twelve pairs of struts from the pod's roof to the skirt ──
  for (let i = 0; i < 12; i++) {
    const a = 24 + i * 30, s = toward(a + 90)
    for (const off of hi ? [-0.5, 0.5] : [0]) {
      const q = (r: number, z: number) => add(at(a, r, z), s, off)
      const w = hi ? 0.26 : 0.5
      bar(panel, q(15.5, ROOF - 0.1), q(12.0, 187.75), w, w, hi)
      bar(panel, q(10.9, 188.0), q(5.9, 194.95), w, w, hi)
      bar(panel, q(5.7, 195.2), q(3.5, 199.4), w, w, hi)
      // short bearers carry the feet of the upper struts from ring to ring
      if (hi) { bar(panel, q(10.7, 187.95), q(13.4, 187.95), 0.26, 0.3); bar(panel, q(5.5, 195.1), q(8.9, 195.1), 0.26, 0.3) }
      else { bar(panel, q(10.6, 187.95), q(13.4, 187.95), 0.45); bar(panel, q(5.4, 195.1), q(8.9, 195.1), 0.45) }
    }
  }

  // ── Mast: skirt, sleeve, collars, red and white tip ──
  const M = hi ? 32 : 16
  lathe([[3.2, 198.9], [4.2, 199.9], [2.73, 203.3], [1.56, 239.9], [1.36, 247.7]], () => pale, M, 35)
  lathe([[1.36, 247.7], [1.36, 248.4], [0.78, 250.6], [0.78, 253.8]], () => red, M, 35)
  lathe([[0.78, 253.8], [0.76, 259.4]], () => pale, M, 35)
  lathe([[0.76, 259.4], [0.75, 265.0], [0, 265.0]], () => red, M, 35)
  for (const z of hi ? COLLARS : [212.6, 221.5, 231.0, 239.9]) {
    const r = (z > 239.9 ? 1.56 - ((z - 239.9) / 7.8) * 0.2 : mastR(z)), h = hi ? 0.11 : 0.22
    lathe([[r - 0.1, z - h], [r + 0.09, z - h], [r + 0.09, z + h], [r - 0.1, z + h]], () => panel, M, 1)
  }
  // the lightning basket
  const N = hi ? 10 : 5
  for (let i = 0; i < N; i++) {
    const a = (i * 360) / N, b = a + 360 / N, w = hi ? 0.09 : 0.18
    bar(red, at(a, 0.7, 264.9), at(a, 1.35, 265.95), w)
    bar(red, at(a, 1.35, 265.95), at(b, 1.35, 265.95), w)
  }

  // ── The T signs: a serif T between two squares, on a frame off the wall ──
  const lean = Math.atan2(4.0, POD1 - POD0)
  for (const a of SIGNS) {
    const o = toward(a), u = toward(a - 90) // to the right, seen from outside
    const up: V3 = [o[0] * Math.sin(lean), o[1] * Math.sin(lean), Math.cos(lean)], n: V3 = [o[0] * Math.cos(lean), o[1] * Math.cos(lean), -Math.sin(lean)]
    const Z = 174.95, foot = at(a, podR(Z), Z)
    const pt = (x: number, y: number, d: number) => add(add(add(foot, u, x), up, y), n, d)
    const piece = (q: RZ[]) => solid(neon, q.map(([x, y]) => pt(x, y, 0.85)), [n[0] * 0.45, n[1] * 0.45, n[2] * 0.45])
    piece([[-3.1, 6.25], [3.1, 6.25], [3.0, 7.1], [-3.0, 7.1]])
    piece([[-0.85, 0.7], [0.85, 0.7], [0.85, 6.25], [-0.85, 6.25]])
    piece([[-1.9, 0], [1.9, 0], [1.9, 0.35], [0.85, 0.7], [-0.85, 0.7], [-1.9, 0.35]])
    for (const s of [-1, 1]) {
      piece([[s * 3.1, 6.25], [s * 1.9, 6.25], [s * 2.55, 5.5], [s * 3.2, 4.5]])
      piece([[s * 1.45, 2.5], [s * 3.05, 2.5], [s * 3.05, 4.0], [s * 1.45, 4.0]])
      for (const y of [3.25, 6.6]) bar(panel, pt(s * 2.2, y, -0.7), pt(s * 2.2, y, 0.86), hi ? 0.2 : 0.35)
    }
    // the rails that carry squares and stem
    for (const y of hi ? [2.8, 3.7] : [3.25]) bar(panel, pt(-2.6, y, 0.72), pt(2.6, y, 0.72), hi ? 0.18 : 0.3)
    bar(panel, pt(0, 0.9, -0.7), pt(0, 0.9, 0.86), hi ? 0.2 : 0.35)
  }

  // ── Entrance building beside the foot: an 18-sided bronze drum, and its link ──
  const C: [number, number] = [-20.1, -17.5], H = 5.4
  const drum: RZ[] = [[7.4, 0], [7.4, 1.6], [7.15, 1.6], [7.15, 3.8], [7.4, 3.8], [7.4, 4.85], [7.55, 4.85], [7.55, H], [7.1, H], [7.1, H - 0.2], [1.3, H - 0.2], [1.3, H + 0.3], [0, H + 0.3]]
  lathe(drum, (i) => (i === 2 ? glass : panel), 18, 1, C)
  for (let i = 0; i < 18; i++) {
    const b = 90 - i * 20, o = toward(b), s = toward(b + 90)
    const c: V3 = [C[0] + o[0] * 7.25, C[1] + o[1] * 7.25, hi ? 0 : 1.55]
    solid(panel, ([[-1, -0.25], [1, -0.25], [1, 0.22], [-1, 0.22]] as const).map(([i, j]) => add(add(c, s, i * 0.1), o, j)), [0, 0, (hi ? 4.9 : 3.85) - c[2]], false)
  }
  const LINK: V3[] = [[-4.4, -4.4, 0], [-13.9, -15.3, 0], [-13.9, -19.7, 0], [-3.0, -6.3, 0]]
  solid(panel, LINK, [0, 0, 4.4])

  // ── Obstruction lights ──
  const bead = (a: number, r: number, z: number, s: number) => box(neon, a, r, s, s, z - s / 2, z + s / 2)
  for (let i = 0; i < 8; i++) bead(i * 45, 4.75, 133, hi ? 0.55 : 0.7)
  for (let i = 0; i < 4; i++) { bead(i * 90 + 24, 1.6, 242.6, hi ? 0.45 : 0.6); bead(i * 90 + 24, 1.35, 266, hi ? 0.4 : 0.5) }

  if (hi) {
    // ── Rod antennas on the rings: [bearing, height above the deck] ──
    const lower: RZ[] = [[166, 4.9], [38, 4.7], [142, 4.9], [149, 5.5], [356, 5.1], [345, 2.2], [243, 6.8], [235, 3.5], [318, 3.2], [294, 3.2], [110, 3.0], [70, 3.0], [200, 3.6], [270, 2.6]]
    const upper: RZ[] = [[167, 4.8], [172, 3], [137, 3.4], [98, 5.3], [66, 3.4], [59, 3.0], [45, 3], [346, 3.4], [332, 3.6], [316, 5.6], [282, 3.6], [265, 3.4], [256, 3.6], [234, 4.8], [229, 4.6], [205, 3.2], [15, 3.4]]
    for (const [list, r, z] of [[lower, 16.5, 188.35], [upper, 11.3, 195.55]] as [RZ[], number, number][])
      for (const [i, [a, h]] of list.entries()) {
        box(panel, a, r, 0.2, 0.2, z - 0.2, z + h)
        bar(panel, at(a - 1.6, r, z + 0.06), at(a + 1.6, r, z + 0.06), 0.3)
        if (i % 2 === 0) box(pale, a, r + 0.16, 0.32, 0.32, z + 0.9, z + Math.min(h - 0.2, 3.1)) // a panel antenna on it
      }
    // the big drum dish on the lower ring's south-west side
    bar(panel, at(226, 16.5, 188.2), at(226, 16.5, 192.3), 0.26)
    dish(pale, at(226, 16.55, 191.5), toward(212), 0.95, 0.75, 14)
    // ── Pod roof: masts with small dishes, cooling units ──
    for (const [a, h] of [[177, 3.2], [163, 4.2], [144, 4.2], [128, 3.0], [48, 3.2], [40, 2.6], [231, 4.6], [222, 3.2], [323, 3.6], [349, 3.4], [300, 2.8], [85, 3.0]] as RZ[]) {
      bar(panel, at(a, 19.8, ROOF - 0.1), at(a, 19.8, ROOF + h), 0.22)
      bar(panel, at(a - 3, 19.8, ROOF + 0.1), at(a + 3, 19.8, ROOF + 0.1), 0.3)
      for (const [k, dz] of [[-35, 0.4], [30, 1.0], [-10, 1.7]] as RZ[]) {
        const c = at(a, 19.8, ROOF + h - dz)
        dish(pale, add(c, toward(a + k), 0.05), toward(a + k), 0.42, 0.42)
      }
    }
    for (const [a, r, w, t, h] of [[312, 9.5, 5.2, 2.2, 2.3], [84, 9.6, 4.6, 2.2, 2.2], [282, 8.2, 2.2, 1.8, 2.6], [20, 17.6, 2.4, 1.3, 1.3], [190, 17.4, 2.2, 1.3, 1.2]]) box(pale, a, r, w, t, ROOF - 0.1, ROOF + h)
  } else {
    // the tallest rods only, thick enough for a phone
    for (const a of [166, 38, 243, 356]) bar(panel, at(a, 16.4, 188.2), at(a, 16.4, 193.2), 0.4)
    for (const a of [167, 98, 45, 316, 234]) bar(panel, at(a, 11.2, 195.4), at(a, 11.2, 200), 0.4)
  }

  /** Lamps on the upper ring light the foot of the mast. */
  const wash = (p: V3, n: V3) => (p[2] < 198.5 || p[2] > 250 || Math.hypot(p[0], p[1]) > 4.5 ? 0 : Math.max(0, 0.85 * (1 - (p[2] - 199) / 52)) * (n[2] > 0.9 ? 0.2 : 1))
  return [
    { part: concrete, material: finish('colonius-concrete', 0xcfc2ae) },
    { part: panel, material: finish('colonius-panel', 0x8f887c, 0.6) },
    { part: glass, material: { name: 'glass', color: 0x55656b, roughness: 0.3 } },
    { part: pale, material: { ...finish('colonius-mast', 0xe6e6e0), floodlight: wash } as MaterialSpec },
    { part: red, material: finish('colonius-red', 0xdd5038) },
    { part: neon, material: finish('neon-telekom', 0xe4124f) },
  ]
}

if (import.meta.main) for (const hi of process.env.LOW ? [false] : [false, true]) {
  // DRAFT=1 skips the slow closing pass while the shape is being worked on
  const parts = build(hi), maxT = hi ? 38000 : 5800, maxB = hi ? 1420000 : 238000
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' }
  const count = () => parts.reduce((s, p) => s + p.part.triangles, 0)
  const before = count()
  if (!process.env.DRAFT) closeUp(parts, roomFor(before, maxT, writeGlb('Colonius', parts, extras).length, maxB))
  const glb = writeGlb('Colonius', parts, extras)
  await Bun.write(new URL(`../models/${ID}${hi ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(hi ? 'detail' : 'low', before, '->', count(), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
