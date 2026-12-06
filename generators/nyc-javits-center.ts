/**
 * Jacob K. Javits Convention Center — procedural, CC0-1.0, no textures.
 * bun generators/nyc-javits-center.ts
 *
 * Map frame: x = model east (towards Eleventh Avenue), y = model north
 * (towards 40th Street), z up, metres. Placed at bearing 29°, the Manhattan
 * grid. Anchor: area centroid of the OSM outline way/278353371.
 *
 * What makes it the Javits (I. M. Pei & Partners / James Ingo Freed, 1986;
 * FXFowle reclad 2013; TVS north expansion 2021):
 * 1. the Crystal Palace: a stepped cluster of glass cubes on a 90 ft
 *    (27.5 m) space-frame module at Eleventh Avenue and 35th Street, the
 *    centre cube 55 m tall, its four arms 40 m and the corners 31 m, each
 *    cube with a sloped glazed band round its top (Javits_bigphoto1,
 *    Javits_wideshot, HudsonRiverJavitsCenter aerial);
 * 2. the long 31 m Galleria bar running west from it to the River
 *    Pavilion, a second, smaller stepped cube group on Twelfth Avenue;
 * 3. the long, low exhibition hall around them, 22 m, with its stainless
 *    steel walls on 34th Street and Twelfth Avenue, a glass wall on Eleventh
 *    Avenue, and the 6.75-acre sedum green roof with rows of air handlers
 *    (Javits_wideshot, Javits_night, the green-roof photos);
 * 4. the glass north expansion between 38th and 40th Streets, with its
 *    glass corner box on Eleventh Avenue and the rooftop pavilion, terrace
 *    and farm (Javits_Center_November_2022, Jacob_Javits_Convention_Center_002).
 *
 * Evidence
 * - OSM way/278353371 (outline, the whole site from 34th to 40th Street) and
 *   its parts: 108160300 (the old hall), 145317764/67/69/73 (Crystal Palace
 *   and River Pavilion), 1206403392/94/95/96 (the expansion, the rooftop
 *   pavilion and greenhouse).
 * - Lidar: USGS 3DEP NY_NewYorkCity (2017), resampled in the model frame.
 *   Measured above Twelfth Avenue (the lowest ground, y = 0): the hall roof
 *   22 m (air handlers to 25 m), Galleria 31 m, Crystal Palace corners 31 m,
 *   arms 40–41 m, centre 55–56 m, River Pavilion 31/40 m, the low blocks on
 *   Twelfth Avenue 15 m and 8 m, the canopies on Eleventh Avenue 13 m. The
 *   cube grid lines read off it at x −95.5, −68, 41, 68.5, 96, 123.5 and
 *   y −182.5 … −45, every 27.5 m. Eleventh Avenue is 4–8 m above Twelfth.
 * - Published (Wikipedia, "Javits Center"): Crystal Palace 270 × 270 × 180 ft
 *   (82 × 82 × 55 m), Galleria 360 × 90 × 90 ft (110 × 27 × 27 m), River
 *   Pavilion 270 × 90 × 135 ft (82 × 27 × 41 m); 2013 recladding with clearer
 *   glass and solid stainless steel panels; 6.75-acre sedum roof. Expansion
 *   (ENR, BD+C, 2021): four-level truck marshalling building, 15,000 sq ft
 *   glass rooftop pavilion, terrace and one-acre farm.
 * - Photos (Wikimedia Commons): Javits bigphoto1, Mainphoto javitscenter,
 *   Javits wideshot, Javits night (Javits Center, CC BY-SA 4.0); Javits
 *   Center - Full Front (Ajay Suresh, CC BY 2.0); Javitts Center ready for
 *   virus, Javits Center 11av (Jim.henderson, CC BY-SA 4.0 / PD); Jacob
 *   Javits Convention Center 001/002, Javits Center November 2022 / 001
 *   (Kidfly182, CC BY 4.0 / CC BY-SA 4.0); HudsonRiverJavitsCenter
 *   (ArnoldReinhold, CC BY 2.5, 2001 aerial from the east); Javits Ctr
 *   West Side 03/04 (Tdorante10, CC BY-SA 4.0); Expansive green roof system
 *   (Oleg Yunakov, CC BY-SA 4.0).
 *
 * Estimated: the expansion postdates the lidar, so its height (31 m, from
 * the 30.4 m OSM height of the panel tower beside the corner box and the
 * photos), the pavilion's (7 m over the roof) and the greenhouse's are
 * estimates, and its west and north walls, which no photo shows, are drawn
 * as the same glass. The sloped band round each cube top (4.5 m) and the
 * stainless-steel ground-floor glazing band are read from photos. The
 * air handlers are at half their real density in the low model. The
 * space-frame grid is drawn as pale lines every 9.2 m (4.6 m in detail).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const BEARING = 29
type Box = [number, number, number, number, number] // x0, y0, x1, y1, top

type Mats = { glass: Part; steel: Part; roof: Part; green: Part; trim: Part; door: Part }

// The hall and the expansion, unioned as a height field.
const HALL = 22, EXP = 31
const BLOCKS: Box[] = [
  [-110.8, -212.2, 98, 64, HALL],
  [-42.8, 64, 98, 90, HALL],
  [-110, 128, 82, 228, EXP], // expansion: exhibition hall over the truck marshalling
  [82, 168, 94, 228, EXP],
  [-63.5, 90, 82, 128, EXP],
  [82, 88, 131, 116, 30], // the glass corner box on Eleventh Avenue
]

// Crystal Palace, Galleria and River Pavilion: chamfered glass cubes.
const X = [-95.5, -68, 41, 68.5, 96, 123.5], Y = [-182.5, -155, -127.5, -100, -72.5, -45]
const CUBES: Box[] = [
  [X[3], Y[2], X[4], Y[3], 55.5], // Crystal Palace centre
  [X[2], Y[2], X[3], Y[3], 40], [X[4], Y[2], X[5], Y[3], 40], [X[3], Y[3], X[4], Y[4], 40], [X[3], Y[1], X[4], Y[2], 40],
  [X[2], Y[3], X[3], Y[4], 31], [X[4], Y[3], X[5], Y[4], 31], [X[2], Y[1], X[3], Y[2], 31], [X[4], Y[1], X[5], Y[2], 31],
  [X[3], Y[4], X[4], Y[5], 31], [X[3], Y[0], X[4], Y[1], 31],
  [X[1], Y[2], X[2], Y[3], 31], // Galleria
  [X[0], Y[2], X[1], Y[3], 40], [X[0], Y[3], X[1], Y[4], 31], [X[0], Y[1], X[1], Y[2], 31], // River Pavilion
  // Low glass lobbies on Twelfth Avenue.
  [-111.3, Y[1], X[0], Y[2], 15], [-111.3, Y[3], X[0], Y[4], 15], [-111.3, Y[2], X[0], Y[3], 8],
]
const ROOFTOP: Box[] = [
  [-45.1, 188.2, 6, 216.5, EXP + 7], // glass pavilion
  [64.2, 190.3, 77.1, 216.5, EXP + 4], // greenhouse
]

/** Street level above Twelfth Avenue: the site rises 4 m to Eleventh Avenue, 8 m on the plaza (lidar). */
const ground = (x: number, y: number) => (x > 98 && y < -60 ? 8 : Math.max(0, Math.min(3.7, (3.7 * (x + 111)) / 209)))

function build(detail: boolean): Mats {
  const M: Mats = { glass: new Part(), steel: new Part(), roof: new Part(), green: new Part(), trim: new Part(), door: new Part() }
  const GRID = detail ? 27.5 / 6 : 27.5 / 3
  const solids = [...BLOCKS, ...CUBES, ...ROOFTOP]
  /** Top of whatever solid other than `self` stands at (x, y). */
  const cover = (x: number, y: number, self?: Box) =>
    Math.max(0, ...solids.filter((b) => b !== self && x > b[0] && x < b[2] && y > b[1] && y < b[3]).map((b) => b[4]))

  /**
   * A face running a→b (counter-clockwise from above, so it faces out).
   * at(s, z, d) is the point s along it, d out from it.
   */
  const face = (a: [number, number], b: [number, number]) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
    const at = (s: number, z: number, d = 0): V3 => [a[0] + ux * s + uy * d, a[1] + uy * s - ux * d, z]
    const quad = (p: Part, s0: number, s1: number, z0: number, z1: number, d = 0) =>
      p.quad(at(s0, z0, d), at(s1, z0, d), at(s1, z1, d), at(s0, z1, d))
    return { L, at, quad }
  }

  /** Pale space-frame lines over the exposed part of a glass face. */
  function gridLines(a: [number, number], b: [number, number], z0: number, z1: number, self: Box | undefined, step = GRID, corners = true) {
    const f = face(a, b), w = detail ? 0.22 : 0.32
    const exposedAt = (s: number) => Math.max(z0, cover(...(f.at(s, 0, 0.5).slice(0, 2) as [number, number]), self))
    const n = Math.max(1, Math.round(f.L / step)), ds = f.L / n
    for (let k = corners ? 0 : 1; k <= (corners ? n : n - 1); k++) {
      const s = Math.min(f.L - w / 2, Math.max(w / 2, k * ds)), e = exposedAt(Math.min(f.L - 0.6, Math.max(0.6, s)))
      const ww = corners && (k === 0 || k === n) ? w * 1.8 : w
      const sc = Math.min(f.L - ww / 2, Math.max(ww / 2, s))
      if (e < z1 - 0.5) f.quad(M.trim, sc - ww / 2, sc + ww / 2, e, z1, 0.07)
    }
    const nz = Math.max(1, Math.round((z1 - z0) / step))
    for (let j = 1; j <= nz; j++) {
      const z = j === nz ? z1 - w : z0 + ((z1 - z0) * j) / nz
      for (let k = 0; k < n; k++) if (exposedAt((k + 0.5) * ds) < z - 0.2) f.quad(M.trim, k * ds, (k + 1) * ds, z - w / 2, z + w / 2, 0.07)
    }
  }

  // ---- Hall and expansion: the height field ------------------------------
  const xs = [...new Set(BLOCKS.flatMap((b) => [b[0], b[2]]))].sort((p, q) => p - q)
  const ys = [...new Set(BLOCKS.flatMap((b) => [b[1], b[3]]))].sort((p, q) => p - q)
  const H = (i: number, j: number) => {
    if (i < 0 || j < 0 || i >= xs.length - 1 || j >= ys.length - 1) return 0
    const x = (xs[i] + xs[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2
    return Math.max(0, ...BLOCKS.filter((b) => x > b[0] && x < b[2] && y > b[1] && y < b[3]).map((b) => b[4]))
  }
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
    const h = H(i, j)
    if (!h) continue
    const x0 = xs[i], x1 = xs[i + 1], y0 = ys[j], y1 = ys[j + 1]
    // Roof: sedum on the hall and the expansion's terrace and farm.
    ;(h === 30 ? M.roof : M.green).cap([[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]], true)
    const sides: [[number, number], [number, number], number, 'S' | 'E' | 'N' | 'W'][] = [
      [[x0, y0], [x1, y0], H(i, j - 1), 'S'], [[x1, y0], [x1, y1], H(i + 1, j), 'E'],
      [[x1, y1], [x0, y1], H(i, j + 1), 'N'], [[x0, y1], [x0, y0], H(i - 1, j), 'W'],
    ]
    for (const [a, b, hn, side] of sides) {
      if (hn >= h) continue
      const f = face(a, b)
      // Coping lip round every roof edge.
      f.quad(M.trim, 0, f.L, h - 0.7, h + 0.25, 0.1)
      M.trim.quad(f.at(0, h + 0.25, 0.1), f.at(f.L, h + 0.25, 0.1), f.at(f.L, h + 0.25, 0), f.at(0, h + 0.25, 0))
      const glassy = h !== HALL || side === 'E' || (side === 'S' && a[0] >= 55)
      if (!glassy) {
        // Stainless steel, with the street-level glazing band.
        f.quad(M.steel, 0, f.L, hn, h)
        if (hn === 0) {
          const g0 = ground(...a), g1 = ground(...b), g = Math.max(g0, g1)
          f.quad(M.glass, 0.5, f.L - 0.5, g + 0.6, g + 4.6, 0.06)
        }
        continue
      }
      f.quad(M.glass, 0, f.L, hn, h)
      if (h === HALL) gridLines(a, b, hn, h - 0.7, undefined)
      else {
        // The expansion: floor lines and mullions on its curtain wall.
        const n = Math.max(1, Math.round(f.L / GRID)), ds = f.L / n
        for (let k = 1; k < n; k++) f.quad(M.trim, k * ds - 0.15, k * ds + 0.15, hn, h - 0.7, 0.07)
        for (const z of [7.75, 15.5, 23.25]) if (z > hn) f.quad(M.trim, 0, f.L, z - 0.2, z + 0.2, 0.07)
      }
    }
  }

  // ---- The cubes ----------------------------------------------------------
  for (const c of CUBES) {
    const [x0, y0, x1, y1, h] = c
    const ch = h > 20 ? 4.5 : 2
    const ring = (d: number, z: number): V3[] => [[x0 + d, y0 + d, z], [x1 - d, y0 + d, z], [x1 - d, y1 - d, z], [x0 + d, y1 - d, z]]
    M.glass.loft([ring(0, 0), ring(0, h - ch)])
    M.glass.loft([ring(0, h - ch), ring(ch, h)])
    M.roof.cap(ring(ch, h), true) // glazed skylight tops read dark grey-green, and stay dark at night
    // Frame along the hips and round the top.
    const r1 = ring(ch, h)
    for (let k = 0; k < 4; k++) {
      const l = (k + 1) % 4
      const dir: V3 = [r1[l][0] - r1[k][0], r1[l][1] - r1[k][1], 0], L = Math.hypot(dir[0], dir[1])
      const nx = dir[1] / L, ny = -dir[0] / L, t = 0.35
      M.trim.quad([r1[k][0] - nx * t, r1[k][1] - ny * t, h + 0.05], [r1[l][0] - nx * t, r1[l][1] - ny * t, h + 0.05], [r1[l][0] + nx * t * 0.2, r1[l][1] + ny * t * 0.2, h + 0.05], [r1[k][0] + nx * t * 0.2, r1[k][1] + ny * t * 0.2, h + 0.05])
    }
    const faces: [[number, number], [number, number]][] = [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]]
    for (const [a, b] of faces) gridLines(a, b, 0, h - ch, c)
  }

  // ---- Eleventh Avenue entrances: canopies over the plaza and doors -------
  for (const [ya, yb] of [[Y[3], Y[4]], [Y[1], Y[2]]]) {
    const z = 13, x0 = X[5], x1 = 131
    const ring = (zz: number): V3[] => [[x0, ya + 2, zz], [x1, ya + 2, zz], [x1, yb - 2, zz], [x0, yb - 2, zz]]
    M.trim.loft([ring(z - 1.4), ring(z)])
    M.trim.cap(ring(z), true)
    M.door.cap(ring(z - 1.4), false)
    for (const y of [ya + 4, yb - 4]) {
      const p: V3[] = [[x1 - 1.6, y - 0.4, 0], [x1 - 0.8, y - 0.4, 0], [x1 - 0.8, y + 0.4, 0], [x1 - 1.6, y + 0.4, 0]]
      M.trim.loft([p, p.map((q) => [q[0], q[1], z - 1.4] as V3)])
    }
    const f = face([X[5], ya], [X[5], yb])
    f.quad(M.door, 4, f.L - 4, 8, 12, 0.08)
  }
  // A small canopy on the hall's Eleventh Avenue wall (OSM way/1021536501, 3.5 m above the street).
  {
    const ring = (z: number): V3[] => [[98, -205.2, z], [99.6, -205.2, z], [99.6, -187.2, z], [98, -187.2, z]]
    M.trim.loft([ring(6.6), ring(7.1)])
    M.trim.cap(ring(7.1), true)
    M.door.cap(ring(6.6), false)
  }
  // The Twelfth Avenue lobby doors.
  face([-111.3, Y[3]], [-111.3, Y[2]]).quad(M.door, 3, 24.5, 0.3, 4.5, 0.08)

  // ---- Rooftop pavilion and greenhouse on the expansion ---------------
  for (const r of ROOFTOP) {
    const [x0, y0, x1, y1, h] = r
    const ring = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    M.glass.loft([ring(EXP), ring(h)])
    M.roof.cap(ring(h), true)
    for (const [a, b] of [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]] as [[number, number], [number, number]][]) {
      const f = face(a, b)
      f.quad(M.trim, 0, f.L, h - 0.5, h + 0.15, 0.08)
      gridLines(a, b, EXP, h - 0.5, r, detail ? 3 : 6, true)
    }
  }

  // ---- Air handlers on the sedum roof, in rows (Javits_wideshot) --------
  const rowStep = detail ? 10 : 20, unitStep = detail ? 11 : 22, uw = 3.2, ul = detail ? 8 : 14, uh = 2.8
  for (let y = -200; y < 58; y += rowStep) for (let x = -100; x < 90; x += unitStep) {
    const ox = (Math.round((y + 200) / rowStep) % 2) * (unitStep / 2)
    const ax = x + ox, bx = ax + ul
    if (bx > 92) continue
    const near = solids.some((b) => b[4] > HALL && ax < b[2] + 4 && bx > b[0] - 4 && y + uw > b[1] - 4 && y < b[3] + 4)
    if (near) continue
    const ring = (z: number): V3[] => [[ax, y, z], [bx, y, z], [bx, y + uw, z], [ax, y + uw, z]]
    M.roof.loft([ring(HALL), ring(HALL + uh)])
    M.roof.cap(ring(HALL + uh), true)
  }
  return M
}

function materials(M: Mats): Array<{ part: Part; material: MaterialSpec }> {
  return [
    // The reclad curtain wall reads blue-green in daylight; lit inside at night.
    { part: M.glass, material: { name: 'window', color: 0x7a98a3, roughness: 0.3 } },
    { part: M.steel, material: { ...finish('javits-steel', 0xd3d6d8, 0.6), floodlight: (_p, n) => (n[1] < -0.5 ? 0.85 : 0) } },
    { part: M.roof, material: { ...PALETTE.roof, color: 0x8e9fa5 } },
    { part: M.green, material: finish('grass-sedum-roof', 0x9cad84, 0.95) },
    { part: M.trim, material: PALETTE.trim },
    { part: M.door, material: PALETTE.entrance },
  ]
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  const glb = writeGlb('Jacob K. Javits Convention Center', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: BEARING, osm: 'way/278353371', height: 55.5,
  })
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}

if (import.meta.main) {
  await write('nyc-javits-center.glb', materials(build(false)), 6500, 250_000)
  await write('nyc-javits-center.detail.glb', materials(build(true)), 40_000, 1536 * 1024)
}
