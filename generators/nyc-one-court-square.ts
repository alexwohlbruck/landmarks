/**
 * One Court Square (the Citigroup / Citicorp Building), Long Island City,
 * Queens. Skidmore, Owings & Merrill (Raul de Armas), completed 1989-90.
 * Procedural, CC0-1.0.
 * Low model and detail model.
 *   bun generators/nyc-one-court-square.ts
 *
 * A square 50-storey slab of blue-green glass whose corners are notched in
 * two 4.6 m steps the whole way up, so each face reads as three planes,
 * topped by a stepped pyramid: four 7.8 m tiers, each two storeys, stepping
 * in by a notch at a time to a square top. The facade is pale blue-green
 * glass with a dark window in every 4.8 m bay of every 3.9 m storey (c25);
 * the low model joins the windows of two storeys.
 *
 * Sign. STYLE.md letters only famous signs; the user asked for the signs on
 * this building, so its crown sign is lettered as the exception: "optimum"
 * in white with a coral dot, for Optimum Communications, seen from October
 * 2025 to November 2026 ("Citi" stood there until 2020, then "altice", still
 * up on 26 December 2024). It stands on the west and
 * south faces of the top tier (c049, lic18, hp26) before a dark opening; the
 * north and east faces have plain windows (n94, c25b). Traced from c25
 * rectified through a camera fitted to the tiers (7 points, residuals under
 * 3 px): 18.4 m long with its dot, small letters 2.1 m tall, baseline at
 * 197.4 m. White at night (jh21 shows the sign before it, lit white in the same place).
 *
 * Map frame: x along 104 degrees, y along 14 degrees (the outline's axes),
 * z up, metres; placed at bearing 14. Origin at the centroid of OSM
 * way/281342538 (building=office, "Citigroup Building", alt_name One Court
 * Square).
 *
 * Plan and tiers (OSM): the outline, and 35 building:part ways laid on a
 * 7 x 7 grid of the notch lines (x -25.2, -20.6, -16.0, -11.4, 12.6, 17.1,
 * 21.7, 26.3; y -26.0, -21.2, -16.4, -11.7, 11.6, 16.3, 21.1, 25.8). Their
 * heights fall by 7.5 m per grid step from the 200 m core: the crown is a
 * diamond ziggurat in plan, 170 / 177.5 / 185 / 192.5 / 200. The SE corner
 * cell is chamfered (a triangle part), as OSM draws it.
 * Measured (USGS NY_NewYorkCity lidar, 2014, 0.5 m grid), above the street
 * (3.5-4.0 m over the box's lowest return): tiers at 169.7, 177.5, 185.3,
 * 193.3 and 200.8 m, so OSM's tiers stand within 0.5 m; used as measured.
 * Wikipedia gives 673 ft (205 m) to the top; a few lidar returns there are
 * aerials. The low block on the west front (in the outline, no part) is the
 * entrance portal; lidar returns there reach about 21 m.
 *
 * Photos (Wikimedia Commons; all EVIDENCE):
 * - o1 "Citicorp Building by David Shankbone.jpg", David Shankbone,
 *   CC BY 2.5: the whole tower from the south-west, notched corners.
 *   https://commons.wikimedia.org/wiki/File:Citicorp_Building_by_David_Shankbone.jpg
 * - o4 "One Court Square 018.jpg", Kidfly182, CC BY 4.0: the stepped crown.
 *   https://commons.wikimedia.org/wiki/File:One_Court_Square_018.jpg
 * - o5 "One Court Square 024.jpg" and o6 "One Court Square 047.jpg",
 *   Kidfly182, CC BY 4.0: the crown's notches and the glass colour.
 *   https://commons.wikimedia.org/wiki/File:One_Court_Square_024.jpg
 *   https://commons.wikimedia.org/wiki/File:One_Court_Square_047.jpg
 * - o3 "44th Dr Crescent St Hunter St td (2023-06-26) 12 - One Court
 *   Square.jpg", Tdorante10, CC BY-SA 4.0: the entrance portal's dark frame.
 *   https://commons.wikimedia.org/wiki/File:44th_Dr_Crescent_St_Hunter_St_td_(2023-06-26)_12_-_One_Court_Square.jpg
 * - o7 "Long Island City New York October 2016.jpg", King of Hearts,
 *   CC BY-SA 4.0: the tower over the LIC skyline from the river.
 *   https://commons.wikimedia.org/wiki/File:Long_Island_City_New_York_October_2016.jpg
 * - c25 "One Court Square December 2025.jpg", Kidfly182, CC BY 4.0: the sign, traced; the camera fit; the glass.
 *   https://commons.wikimedia.org/wiki/File:One_Court_Square_December_2025.jpg
 * - c049 "One Court Square 049.jpg", Kidfly182, CC BY 4.0: the west and south signs, October 2025.
 *   https://commons.wikimedia.org/wiki/File:One_Court_Square_049.jpg
 * - lic18 "Long Island City Queens January 2026 018.jpg", Kidfly182, CC BY 4.0: the crown, its rails and both signs.
 *   https://commons.wikimedia.org/wiki/File:Long_Island_City_Queens_January_2026_018.jpg
 * - lic08 "Long Island City Queens November 2025 008.jpg", Kidfly182, CC BY 4.0: the crown and both signs.
 *   https://commons.wikimedia.org/wiki/File:Long_Island_City_Queens_November_2025_008.jpg
 * - hp26 "Hunterspoint LIRR Platform View from I495.jpg", Basically2nd, CC0: the south sign, November 2026.
 *   https://commons.wikimedia.org/wiki/File:Hunterspoint_LIRR_Platform_View_from_I495.jpg
 * - n94 "Long Island City Queens November 2025 094.jpg", Kidfly182, CC BY 4.0: a face with no sign.
 *   https://commons.wikimedia.org/wiki/File:Long_Island_City_Queens_November_2025_094.jpg
 * - c25b "One Court Square December 2025 001.jpg", Kidfly182, CC BY 4.0: the two faces with no sign.
 *   https://commons.wikimedia.org/wiki/File:One_Court_Square_December_2025_001.jpg
 * - jh21 "Skyline Tower from 44th Dr nite 2021 jeh.jpg", Jim.henderson, CC BY 4.0: the west sign at night (then "altice").
 *   https://commons.wikimedia.org/wiki/File:Skyline_Tower_from_44th_Dr_nite_2021_jeh.jpg
 *
 * Estimated: the lobby's height under the lowest full storey (9.8 m), the
 * portal's frame proportions (o3), the rails' posts. Colours from the
 * daylight photos, the glass pulled lighter.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Glyph, type Pt, arc, curve, outlines } from './outline-letters'

type XY = [number, number]
const XS = [-25.2, -20.6, -16.0, -11.4, 12.6, 17.1, 21.7, 26.3]
const YS = [-26.0, -21.2, -16.4, -11.7, 11.6, 16.3, 21.1, 25.8]
// lidar tiers above the street
const TIER = [169.7, 177.5, 185.3, 193.3, 200.8]
/** Height of cell (c, r), 0 for none: 200.8 at the centre, a tier lower per grid step. */
function H(c: number, r: number): number {
  if (c < 0 || r < 0 || c > 6 || r > 6) return 0
  const d = Math.abs(c - 3) + Math.abs(r - 3)
  return d <= 4 ? TIER[4 - d] : 0
}
/** A cell's ring, counter-clockwise; the SE corner cell is cut on the diagonal. */
function ring(c: number, r: number): XY[] {
  const x0 = XS[c], x1 = XS[c + 1], y0 = YS[r], y1 = YS[r + 1]
  if (c === 6 && r === 2) return [[x0, y0], [x1, y1], [x0, y1]]
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
}

// Storeys are half a crown tier. Their lines run down from the lowest tier's top.
const STOREY = 3.9, BAY = 4.8, LOBBY = TIER[0] - 41 * STOREY
// The sign's baseline.
const SIGN = 197.4

// "optimum" and its dot, metres from the middle of the face and up from the baseline.
function wordmark(n: number): { white: Glyph[]; dot: Glyph } {
  const slide = (g: Glyph, du: number): Glyph => ({ ring: g.ring.map(([u, v]) => [u + du, v] as Pt), holes: g.holes?.map((h) => h.map(([u, v]) => [u + du, v] as Pt)) })
  const m: Glyph = { // 3.3 wide
    ring: [[0, 0], [0.76, 0], [0.76, 1.12], ...curve([0.78, 1.5], [1.24, 1.8], [1.26, 1.1], n), [1.26, 0], [2.02, 0], [2.02, 1.12], ...curve([2.04, 1.5], [2.5, 1.8], [2.52, 1.1], n), [2.52, 0], [3.28, 0],
      ...curve([3.28, 1.35], [3.28, 2.16], [2.6, 2.16], n), ...curve([2.3, 2.16], [2.0, 2.12], [1.84, 1.86], n), ...curve([1.68, 2.14], [1.4, 2.16], [1.28, 2.16], n), ...curve([1.05, 2.16], [0.84, 2.06], [0.72, 1.86], n), [0.72, 2.12], [0, 2.12]],
  }
  return {
    white: [
      { ring: arc([-8.05, 1.08], 1.12, 1.12, 0, 360 - 90 / n, 4 * n - 1), holes: [arc([-8.05, 1.08], 0.42, 0.42, 0, 360 - 120 / n, 3 * n - 1)] },
      { ring: [[-6.65, -0.45], [-5.88, -0.45], [-5.88, 0.12], ...arc([-5.5, 1.08], 1.14, 1.1, -108, 118, 3 * n), [-5.9, 1.95], [-5.9, 2.12], [-6.65, 2.12]], holes: [arc([-5.5, 1.08], 0.42, 0.42, 0, 360 - 120 / n, 3 * n - 1)] },
      { ring: [[-3.98, 0.95], ...curve([-3.98, 0.7], [-3.95, -0.1], [-3.1, -0.03], n), [-2.68, 0.06], [-2.68, 0.7], [-3.0, 0.68], [-3.2, 0.86], [-3.2, 1.45], [-2.7, 1.45], [-2.7, 2.12], [-3.2, 2.12], [-3.2, 2.75], [-3.98, 2.75], [-3.98, 2.12], [-4.25, 2.12], [-4.25, 1.45], [-3.98, 1.45]] },
      { ring: [[-2.4, 0], [-1.62, 0], [-1.62, 2.12], [-2.4, 2.12]] },
      { ring: arc([-2.01, 2.72], 0.46, 0.42, 0, 360 - 120 / n, 3 * n - 1) },
      slide(m, -1.22),
      { ring: [[2.4, 2.12], [2.4, 0.95], ...curve([2.4, 0.6], [2.42, -0.06], [3.4, -0.06], n), ...curve([4.42, -0.06], [4.44, 0.6], [4.44, 0.95], n).slice(0), [4.44, 2.12], [3.68, 2.12], [3.68, 1.0], ...curve([3.68, 0.9], [3.66, 0.6], [3.42, 0.6], n), ...curve([3.3, 0.6], [3.16, 0.62], [3.16, 1.0], n), [3.16, 2.12]] },
      slide(m, 4.72),
    ],
    dot: { ring: arc([8.72, 0.34], 0.5, 0.5, 0, 360 - 90 / n, 4 * n - 1) },
  }
}

function build(detail: boolean) {
  const glass = new Part(), win = new Part(), roof = new Part(), trim = new Part(), frame = new Part(), door = new Part(), rail = new Part()
  const white = new Part(), dot = new Part()

  /**
   * A wall from a to b (outside on the right as seen from above) between z0
   * and z1: pale blue-green glass with a dark window in every bay.
   */
  function wall(a: XY, b: XY, z0: number, z1: number, sign: boolean) {
    if (z1 <= z0) return
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const P = (s: number, d: number, z: number): V3 => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, z]
    const pane = (p: Part, s0: number, s1: number, lo: number, hi: number, d: number) => p.quad(P(s0, d, lo), P(s1, d, lo), P(s1, d, hi), P(s0, d, hi))
    pane(glass, 0, L, z0, z1, 0)
    const n = Math.max(1, Math.round(L / BAY)), bay = L / n, half = (detail ? 3.3 : 3.1) / 2
    // storeys down from this wall's top; the sign takes the top tier's upper storey
    const rows = z0 > 0 ? 2 : Math.round((z1 - LOBBY) / STOREY), h = z0 > 0 ? (z1 - z0) / 2 : STOREY, group = detail ? 1 : 2
    for (let r = sign ? 1 : 0; r < rows; r += group) {
      const over = Math.min(group, rows - r), hi = z1 - r * h - 1.45, lo = z1 - (r + over) * h + (detail ? 0.08 : 0.3)
      for (let k = 0; k < n; k++) pane(win, (k + 0.5) * bay - half, (k + 0.5) * bay + half, lo, hi, 0.05)
    }
    if (detail) {
      // the pale lines over and under each storey's glass band
      for (let r = 0; r < rows; r++) if (!(sign && r === 0)) pane(trim, 0, L, z1 - r * h - 1.45, z1 - r * h - 1.27, 0.08)
      // the white rail round each terrace, on posts
      if (z1 < TIER[4]) {
        const s1 = L, top = z1 + 1.05
        for (const [f, d] of [[1, 0], [-1, -0.06]]) {
          const q: V3[] = [P(0, d, top - 0.14), P(s1, d, top - 0.14), P(s1, d, top), P(0, d, top)]
          if (f > 0) rail.quad(q[0], q[1], q[2], q[3]); else rail.quad(q[3], q[2], q[1], q[0])
        }
        for (let k = 0; k <= n * 2; k++) {
          const s = 0.06 + (L - 0.12) * k / (n * 2)
          const q: V3[] = [P(s - 0.06, 0, z1), P(s + 0.06, 0, z1), P(s + 0.06, 0, top), P(s - 0.06, 0, top)]
          rail.quad(q[0], q[1], q[2], q[3]); rail.quad(q[3], q[2], q[1], q[0])
        }
      }
    }
  }

  for (let c = 0; c < 7; c++) for (let r = 0; r < 7; r++) {
    const h = H(c, r)
    if (!h) continue
    const R = ring(c, r)
    for (let i = 1; i < R.length - 1; i++) roof.tri([R[0][0], R[0][1], h], [R[i][0], R[i][1], h], [R[i + 1][0], R[i + 1][1], h])
    // walls: each edge against the neighbour across it
    for (let i = 0; i < R.length; i++) {
      const a = R[i], b = R[(i + 1) % R.length]
      let nh = 0 // the chamfer
      if (Math.abs(a[1] - b[1]) < 1e-6) nh = a[0] < b[0] ? H(c, r - 1) : H(c, r + 1)
      else if (Math.abs(a[0] - b[0]) < 1e-6) nh = a[1] < b[1] ? H(c + 1, r) : H(c - 1, r)
      // ring order: 0 south, 3 west
      wall(a, b, nh, h, c === 3 && r === 3 && (i === 0 || i === 3))
    }
  }

  // The sign on the south and west faces of the top tier: a dark louvred opening between the
  // corners' pale panels, and the letters standing in front of it.
  const x0 = XS[3], x1 = XS[4], y0 = YS[3], y1 = YS[4], top = TIER[4]
  const faces: [XY, XY][] = [[[x0, y0], [x1, y0]], [[x0, y1], [x0, y0]]] // south, west
  const word = wordmark(detail ? 4 : 2)
  for (const [a, b] of faces) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const at = (s: number, z: number, d: number): V3 => [(a[0] + b[0]) / 2 + u[0] * s + u[1] * d, (a[1] + b[1]) / 2 + u[1] * s - u[0] * d, z]
    const o = { depth: detail ? 0.45 : 0.3, flat: !detail, place: (s: number, v: number, w: number): V3 => at(s, SIGN + v, 0.35 + w) }
    frame.quad(at(-10.4, top - 4.0, 0.06), at(10.4, top - 4.0, 0.06), at(10.4, top - 1.5, 0.06), at(-10.4, top - 1.5, 0.06))
    outlines(white, word.white, o); outlines(dot, [word.dot], o)
  }

  // The entrance portal on the west front: a dark frame round a tall glass
  // screen (o3), in the outline's bump (x -30.8 to -25.2, y -3.4 to 3.4).
  {
    const x0 = -30.8, x1 = -25.2, y0 = -3.4, y1 = 3.4, top = 21
    const box = (p: Part, ax: number, ay: number, bx: number, by: number, z0: number, z1: number) => {
      const rr: V3[] = [[ax, ay, z0], [bx, ay, z0], [bx, by, z0], [ax, by, z0]]
      p.loft([rr, rr.map(([x, y]) => [x, y, z1] as V3)])
      p.cap(rr.map(([x, y]) => [x, y, z1] as V3), true)
    }
    box(frame, x0, y0, x1, y0 + 1.2, 0, top)
    box(frame, x0, y1 - 1.2, x1, y1, 0, top)
    box(frame, x0, y0, x1, y1, top - 2.2, top)
    // the glass screen and the doors, set back in the frame
    const xs = x0 + 0.8
    glass.quad([xs, y1 - 1.2, 4.2], [xs, y0 + 1.2, 4.2], [xs, y0 + 1.2, top - 2.2], [xs, y1 - 1.2, top - 2.2])
    const leaf = detail ? door : win
    leaf.quad([xs, y1 - 1.2, 0], [xs, y0 + 1.2, 0], [xs, y0 + 1.2, 4.2], [xs, y1 - 1.2, 4.2])
    // the soffit of the recess
    frame.quad([x0, y0 + 1.2, top - 2.2], [x0, y1 - 1.2, top - 2.2], [xs, y1 - 1.2, top - 2.2], [xs, y0 + 1.2, top - 2.2])
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: glass, material: { name: 'glass-spandrel', color: 0x7cba9f, roughness: 0.35 } },
    { part: win, material: { ...PALETTE.window, color: 0x476c66 } },
    { part: roof, material: PALETTE.roof },
    { part: frame, material: finish('portal-dark', 0x4a4f57) },
    { part: white, material: finish('neon-optimum-white', 0xf6f5f3) },
    { part: dot, material: finish('neon-optimum-coral', 0xf0563c) },
  ]
  if (detail) parts.push(
    { part: trim, material: finish('mullion', 0xb9d3cf) },
    { part: rail, material: finish('rail-white', 0xe9eceb) },
    { part: door, material: PALETTE.entrance },
  )
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > (detail ? 40000 : 5000)) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('One Court Square', parts, {
    license: 'CC0-1.0', bearing: 14, elevation: 0, height: 200.8,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
    replaces: ['way/281342538'],
  })
  if (glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/nyc-one-court-square${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  return Bun.write(out, glb).then(() => {
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ` + parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  })
}
await build(false)
await build(true)
