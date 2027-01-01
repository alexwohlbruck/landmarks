/**
 * American Museum of Natural History, Central Park West at 79th Street,
 * procedural, CC0-1.0, no textures. Writes the low and the detail model.
 *   bun generators/nyc-amnh.ts
 *
 * Map frame: x = model east (Central Park West), y = model north (81st
 * Street), z up, metres. Placed at bearing 29, the Manhattan grid. Anchor:
 * area centroid of the OSM outline way/388436810. The code measures heights
 * from 25.0 m NAVD88, the ground along 77th Street and the lawns; Central Park
 * West's sidewalk is 2.3 m and its terrace 3.5 m higher. The lowest ground the
 * building touches is the sunken areaway round the wings, about 5 m lower
 * (lidar, and Mapterhorn at 20.2 m), and the map stands y = 0 there. So the
 * whole model is raised by BASE on writing and its walls run down to y = 0.
 *
 * This is a rework. Id, anchor, bearing and frame are the old model's.
 * What changed, and why:
 * - Height on the map. The old model had y = 0 at street level, so the map,
 *   which stands it on the areaway, drew it about 5 m too low.
 * - Roofs. The old model had one flat grey roof over the whole site, with one
 *   red roof on 77th Street. Lidar and NAIP show a dozen buildings round open
 *   courts: tiled gables on three sides, steep pavilion roofs at the corners,
 *   copper roofs over the 1877 building and the memorial hall, the broad hipped
 *   roof of the Hall of Ocean Life. Each is now drawn at its lidar height.
 * - 77th Street. The corner towers have their tiers, balcony, eagles and
 *   stepped stone cones (they are stone, not tile); the pavilions their
 *   gables; the wings their turrets and dormers; the middle its hipped roof,
 *   its towers in front of the wall, the seven arches and the carriage arch.
 * - The memorial. The arch is a real opening 5.5 m deep, and the columns stand
 *   free on lower pedestals, scaled from a head-on photo.
 * - The Rose Center. The cube is clear glass on thin steel with five full bays
 *   and two halves a side, at 24-61.6 by 48-85.6 (lidar; the old one stood
 *   4 m too far north), on the terrace, over its granite entrance.
 * - The Gilder Center. Five storeys that swell and pinch, with eye-shaped
 *   windows and a glass entrance in the cleft between two lobes; the old one
 *   was a stack of even ribbons.
 *
 * Evidence
 * - OSM way/388436810: one outline for the whole complex, no parts. It does
 *   include the Gilder Center, whose curving front is its west edge.
 * - Lidar, USGS 3DEP NY_NewYorkCity (flown March–April 2014), 0.5 m grid in the model's frame.
 *   MEASURED: every roof, ridge and eave south, east and north of the Gilder
 *   Center, the corner towers (48.8 m), the cube (34.2 m), the terrace (5.3 m)
 *   and the ground.
 * - NAIP orthophoto (USGS, public domain): roof colours, the skylights.
 * - Published: corner towers 150 ft, arch 60 ft high, sphere 87 ft across, the
 *   Gilder Center five storeys over the entrance
 *   (https://en.wikipedia.org/wiki/American_Museum_of_Natural_History); the
 *   Gilder Center's roof about 105 ft (32 m) above grade, 115 ft (35 m) with its
 *   bulkheads, as planned (Final EIS, 2017,
 *   https://www.nycgovparks.org/park-features/theodore-roosevelt-park/amnh-gilder).
 *
 * Photos relied on (Wikimedia Commons, commons.wikimedia.org/wiki/File:...).
 * (*) = the camera was solved from known corners and the render laid beside it.
 * - (*) American Museum of Natural History - Entrance (48269593036).jpg, Ajay Suresh, CC BY 2.0
 * - American Museum of Natural History Statue Removed 2022.jpg, Larry D. Moore, CC BY 4.0
 * - USA-NYC-American Museum of Natural History1.JPG, Ingfbruno, CC BY-SA 3.0
 * - (*) Museum of Natural History facade.jpg, Danceqtpie9, CC BY-SA 4.0
 * - AMNH S side jeh.jpg, Jim.henderson, CC0
 * - Corner turret American Natural History Museum (4691604744).jpg, Tony Hisgett, CC BY 2.0
 * - AmericanMuseumofNaturalHistory.jpg, Detroit Publishing Co., public domain:
 *   the whole south and west side from above, about 1908
 * - (*) Rose Center for Earth and Space (48269592776).jpg, Ajay Suresh, CC BY 2.0
 * - Rose Center for Earth and Space at AMNH.jpg, Ryan Schwark, CC0
 * - Rose Center ... New York, 04003a.jpg, Carol M. Highsmith, public domain: at night
 * - (*) Richard Gilder Center ... looking east.jpg, Zeete, 2023, CC BY-SA 4.0
 * - Gilder Center in Winter.jpg, AMartin 4532, CC BY-SA 4.0
 * - AMNH at night 3.jpg, Jay Dobkin, CC BY-SA 4.0: the floodlit corner tower
 *
 * Estimated: the Gilder Center above its OSM outline. The lidar predates it, so
 * its storey heights, swell and windows are scaled from the photos, its lobes
 * to 32.6 m and the cleft to 26.2 m, its roof is the planned height and the
 * layout of what stands on the roof is invented. Also the window rhythm of the
 * courts and of Central Park West behind the trees, and the storeys of the
 * memorial (photo, between lidar levels).
 *
 * Left out: the equestrian statue of Roosevelt, removed in January 2022; the
 * Weston Pavilion, which gave way to the Gilder Center; the terrace and its
 * steps on Central Park West, and lawns and paths, which are the map's ground.
 *
 * Doubts: no photo shows the courts from inside. The real sphere is lit blue at
 * night; the map's floodlighting is warm white, so here it glows white.
 */
import { Part, type MaterialSpec, type V3, writeGlb } from './mesh'
import { PALETTE, finish } from './palette'
import { type Rect, type XY, Face, arch, faces, fill, flat, inset, panes, rect, rod, shaded, shell, solid, turn, turned, writeCloser } from './closer-kit'

const ID = 'nyc-amnh', NAME = 'American Museum of Natural History'
const R = (s0: number, s1: number, z0: number, z1: number): Rect => ({ s0, s1, z0, z1 })
const ALL = { ends: true, top: true, under: true }
type Row = { z: [number, number]; w?: number; round?: boolean; lights?: number }

/** The street's height over the lowest ground the building touches; the code measures from the street. */
const BASE = 5

/** The Rose Center's sphere: centre and radius (87 ft across). */
const BALL = { x: 42.8, y: 66.8, z: 17, r: 13.25 }
/** The corner tower on Central Park West, floodlit at night. */
const LIT = { x: 94.2, y: -87.6 }

function build(D: boolean) {
  const pink = new Part(), pale = new Part(), tile = new Part(), copper = new Part(), win = new Part(), glass = new Part()
  // Close up only; the low model draws these in the six above.
  const extra = { roof: new Part(), light: new Part(), sphere: new Part(), gilder: new Part(), brick: new Part(), dark: new Part() }
  const roof = D ? extra.roof : pale, light = D ? extra.light : pale, sphere = D ? extra.sphere : pale
  const stone = D ? extra.gilder : pale, brick = D ? extra.brick : pink, dark = D ? extra.dark : win

  // ------------------------------------------------------------------ helpers
  /** Glass drawn without a number still needs one for the night. */
  const number = (p: Part) => { for (let i = 0; i < p.uv.length; i += 6) if (p.uv.slice(i, i + 6).every((v) => v === 0)) for (let k = 0; k < 6; k++) p.uv[i + k] = [0, 0, 1, 0, 1, 1][k] }
  const box = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top: Part = p, bevel = D ? 0.12 : 0) => solid(p, top, rect(x0, y0, x1, y1), z0, z1, bevel)
  /** A flat-roofed block with a parapet round a sunk roof. */
  const block = (wall: Part, x0: number, y0: number, x1: number, y1: number, z: number, { z0 = 0, top = roof, lip = 0.8 } = {}) => {
    const ring = rect(x0, y0, x1, y1), back = inset(ring, 0.6)
    shell(wall, ring, ring, z0, z)
    if (!D) { fill(top, ring, z); return }
    ring.forEach((a, i) => { const j = (i + 1) % 4; flat(wall, [...a, z], [...ring[j], z], [...back[j], z], [...back[i], z], [0, 0, 1]) })
    shell(wall, back, back, z - lip, z, true)
    fill(top, back, z - lip)
  }
  /** Upright walls on some sides of a rectangle: 0 south, 1 east, 2 north, 3 west. */
  const walls = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, sides: number[]) => {
    const F = faces(rect(x0, y0, x1, y1)); for (const i of sides) F[i].wall(p, R(0, F[i].length, z0, z1))
  }
  const slope = (p: Part, v: V3[]) => {
    const [a, b, c] = v, n: V3 = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    const l = (n[2] < 0 ? -1 : 1) * Math.hypot(...n) || 1, m = n.map((q) => q / l) as V3
    if (v.length === 3) p.tri(v[0], v[1], v[2], undefined, undefined, undefined, [m, m, m])
    else shaded(p, v, [m, m, m, m])
  }
  /** A hipped roof: four slopes from the eaves `r` at `z0` to the top `t` at `z1`, which may be a line or a flat. */
  const hip = (p: Part, r: number[], t: number[], z0: number, z1: number) => {
    const a = rect(r[0], r[1], r[2], r[3]), b = rect(t[0], t[1], t[2], t[3])
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, same = Math.hypot(b[i][0] - b[j][0], b[i][1] - b[j][1]) < 0.01
      slope(p, same ? [[...a[i], z0], [...a[j], z0], [...b[i], z1]] : [[...a[i], z0], [...a[j], z0], [...b[j], z1], [...b[i], z1]])
    }
    if (t[2] - t[0] > 0.01 && t[3] - t[1] > 0.01) fill(p, b, z1)
  }
  /** A gabled roof over a rectangle, its ridge along x or y, its gable ends in `wall`. */
  const gable = (p: Part, wall: Part, r: number[], along: 'x' | 'y', z0: number, z1: number, flatTop = 0) => {
    const [x0, y0, x1, y1] = r, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, h = flatTop / 2
    for (const k of [-1, 1]) slope(p, along === 'x'
      ? [[x0, k < 0 ? y0 : y1, z0], [x1, k < 0 ? y0 : y1, z0], [x1, my + k * h, z1], [x0, my + k * h, z1]]
      : [[k < 0 ? x0 : x1, y0, z0], [k < 0 ? x0 : x1, y1, z0], [mx + k * h, y1, z1], [mx + k * h, y0, z1]])
    if (h) fill(p, along === 'x' ? rect(x0, my - h, x1, my + h) : rect(mx - h, y0, mx + h, y1), z1)
    for (const e of [0, 1]) {
      const n: V3 = along === 'x' ? [e ? 1 : -1, 0, 0] : [0, e ? 1 : -1, 0]
      const q: V3[] = along === 'x' ? [[e ? x1 : x0, y0, z0], [e ? x1 : x0, y1, z0], [e ? x1 : x0, my + h, z1], [e ? x1 : x0, my - h, z1]] : [[x0, e ? y1 : y0, z0], [x1, e ? y1 : y0, z0], [mx + h, e ? y1 : y0, z1], [mx - h, e ? y1 : y0, z1]]
      flat(wall, q[0], q[1], q[2], q[3], n)
    }
  }
  /** Bands of a turned shape, each `[radius, height]` to the next. */
  const rev = (p: Part, c: XY, pts: [number, number][], n: number) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [[r0, z0], [r1, z1]] = [pts[i], pts[i + 1]], a = z1 - z0, b = r0 - r1
      turned(p, c, [turn(r0, z0, a, b), turn(r1, z1, a, b)], n)
    }
  }
  /** Windows in rows and columns: cut into the wall close up, panels on it from afar. The rest of `area` is wall. */
  const facade = (f: Face, wall: Part, area: Rect, cols: number[], width: number, rows: Row[], group = 1) => {
    if (D) {
      const holes: { r: Rect; row: Row }[] = cols.flatMap((s) => rows.map((row) => { const w = (row.w ?? width) / 2; return { r: R(s - w, s + w, row.z[0], row.z[1] + (row.round ? 0.15 : 0)), row } }))
      f.wall(wall, area, holes.map((h) => h.r))
      for (const { r, row } of holes) {
        if (row.round) arch(f, wall, win, r, 0.15, 0.35, 8)
        else f.opening(wall, win, r, 0.35)
        const m = row.lights ?? (r.s1 - r.s0 > 1.9 ? 2 : 1)
        if (m > 1 && !row.round) f.uprights(wall, r, m, 0.24, -0.35, -0.12)
      }
      return
    }
    f.wall(wall, area)
    for (let i = 0; i < cols.length; i += group) {
      const s0 = cols[i], s1 = cols[Math.min(cols.length - 1, i + group - 1)]
      for (const row of rows) { const w = (row.w ?? width) / 2; if (row.round) roundPane(f, (s0 + s1) / 2, w + (s1 - s0) / 2, row.z[0], row.z[1]); else f.glass(win, R(s0 - w, s1 + w, row.z[0], row.z[1]), 0.05) }
    }
  }
  /** A round-headed pane on a wall. */
  const roundPane = (f: Face, s: number, w: number, z0: number, z1: number, p: Part = win, d = 0.05, n = D ? 14 : 6, w0 = w) => {
    const rise = Math.min(w, z1 - z0), zs = z1 - rise, pts = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * i / n; return f.at(s + w * Math.cos(a), zs + rise * Math.sin(a), d) })
    const N = [f.n, f.n, f.n], m = f.at(s, zs, d)
    for (let i = 0; i < n; i++) p.tri(m, pts[i], pts[i + 1], undefined, undefined, undefined, N)
    if (zs > z0 + 0.01) f.panel(p, R(s - w0, s + w0, z0, zs), d)
  }
  /** An archivolt: a flat band round a semicircle on a wall. */
  const ringArch = (f: Face, s: number, z: number, r0: number, r1: number, p: Part, d: number, n = D ? 16 : 8) => {
    for (let i = 0; i < n; i++) {
      const [a, b] = [Math.PI * i / n, Math.PI * (i + 1) / n], at = (r: number, t: number, q: number) => f.at(s + r * Math.cos(t), z + r * Math.sin(t), q)
      flat(p, at(r0, a, d), at(r1, a, d), at(r1, b, d), at(r0, b, d), f.n)
      if (D) { const m = (a + b) / 2, t = f.along; flat(p, at(r1, a, 0), at(r1, b, 0), at(r1, b, d), at(r1, a, d), [t[0] * Math.cos(m), t[1] * Math.cos(m), Math.sin(m)]) }
    }
  }
  const spread = (a: number, b: number, n: number) => Array.from({ length: n }, (_, i) => a + (b - a) * (i + 0.5) / n)
  /** A string course or cornice along a wall. */
  const course = (f: Face, p: Part, s0: number, s1: number, z0: number, z1: number, out: number) => {
    if (D) f.block(p, R(s0, s1, z0, z1), 0, out, ALL)
    else f.panel(p, R(s0, s1, z0, z1), 0.06)
  }

  south()
  avenues()
  courts()
  memorial()
  rose()
  gilderCenter()
  number(win)
  return { pink, pale, tile, copper, win, glass, ...extra }

  // ------------------------------------------------------------------ 77th Street
  function south() {
    const EAVE = 28.4
    for (const e of [0, 1]) {
      // The two wings: gabled tile roofs, turrets with bulbous caps, a band of dormers between them.
      const [x0, x1] = e ? [19, 66] : [-82, -34.6], f = new Face([x0, -82.2], [x1, -82.2]), L = f.length
      const t = e ? [12.8, 32.7] : [14.4, 34] // turrets, along the wall (OSM)
      const cols = [...spread(0.8, t[0] - 1.6, 3), ...spread(t[0] + 1.6, t[1] - 1.6, D ? 5 : 3), ...spread(t[1] + 1.6, L - 0.8, 3)]
      facade(f, pink, R(0, L, 0, EAVE), cols, D ? 2.1 : 2.5, D
        ? [{ z: [1.4, 4.8] }, { z: [7, 11.4], round: true }, { z: [13.6, 17] }, { z: [18, 22.8] }, { z: [24.6, 26.8] }]
        : [{ z: [1.4, 4.8] }, { z: [7, 11.4], round: true }, { z: [13.6, 22.8] }])
      for (const z of [5.7, 12.4, 23.5]) if (D || z > 20) course(f, pink, 0, L, z, z + 0.5, 0.35)
      course(f, copper, 0, L, EAVE - 0.6, EAVE, 0.55)
      walls(pink, x0, -82.2, x1, -61, 0, EAVE, [2])
      gable(tile, pink, [x0, -82.2, x1, -61], 'x', EAVE, 33.4)
      for (const s of t) {
        const c = f.at(s, 0, 0.2).slice(0, 2) as XY, n = D ? 12 : 6
        rev(pink, c, [[1.5, 0], [1.5, EAVE - 1.2]], n)
        rev(pink, c, [[1.5, EAVE - 1.2], [1.85, EAVE - 0.4], [1.85, 30.4], [1.1, 31.6], [0.05, 32.6]].filter((_, i) => D || i !== 1 && i !== 3) as [number, number][], n)
      }
      // The dormers, glazed in a row under a flat copper top.
      const d = new Face(f.at(t[0] + 2.2, 0, -1).slice(0, 2) as XY, f.at(t[1] - 2.2, 0, -1).slice(0, 2) as XY), a = d.at(0, 0), b = d.at(d.length, 0)
      box(copper, a[0], a[1], b[0], a[1] + 4.6, EAVE, 31.4, copper, 0)
      if (D) for (const s of spread(0.3, d.length - 0.3, 7)) d.glass(win, R(s - 0.85, s + 0.85, EAVE + 0.7, 30.9), 0.05)
      else d.glass(win, R(0.6, d.length - 0.6, EAVE + 0.8, 30.8), 0.05)
      // A strip of copper and glass skylight on the slope towards the court.
      if (D) for (const s of [6, 23, 40]) { const x = x0 + s, y = -65.5; slope(copper, [[x - 5.5, y, 30.75], [x + 5.5, y, 30.75], [x + 5.5, y - 3.4, 32.3], [x - 5.5, y - 3.4, 32.3]]) }
    }

    for (const e of [0, 1]) {
      // The corner pavilions: a steep tiled pyramid with a lantern, a stone gable on each street front.
      const [x0, x1, cx] = e ? [66, 92.5, 79.4] : [-108, -82, -94], y0 = -86.4, y1 = -60, E = 32
      const side = (f: Face, mid: number) => {
        const L = f.length
        facade(f, pink, R(0, L, 0, E), [mid - 5.6, mid, mid + 5.6].concat(D ? [mid - 9.8, mid + 9.8].filter((s) => s > 1.4 && s < L - 1.4) : []), D ? 2.3 : 3, D
          ? [{ z: [1.4, 4.8] }, { z: [7, 11.4] }, { z: [13.6, 17] }, { z: [18, 22.8] }, { z: [25, 28.6] }] : [{ z: [1.4, 4.8] }, { z: [7, 11.4] }, { z: [13.6, 22.8] }, { z: [25, 28.6] }])
        for (const z of [5.7, 12.4, 23.5]) if (D || z > 20) course(f, pink, 0, L, z, z + 0.5, 0.35)
        course(f, copper, 0, L, E - 0.6, E, 0.55)
        // The gable: a wall up through the eaves, a round-headed window, a finial and two pinnacles.
        const w = 4.4, g = 40.6, back = 9
        const p = (s: number, z: number, d: number) => f.at(mid + s, z, d)
        flat(pink, p(-w, E - 1, 0.25), p(w, E - 1, 0.25), p(w, 35, 0.25), p(-w, 35, 0.25), f.n)
        pink.tri(p(-w, 35, 0.25), p(w, 35, 0.25), p(0, g, 0.25), undefined, undefined, undefined, [f.n, f.n, f.n])
        for (const s of [-1, 1]) {
          const n: V3 = [f.along[0] * s, f.along[1] * s, 0]
          flat(pink, p(s * w, E - 1, 0.25), p(s * w, E - 1, -back), p(s * w, 35, -back), p(s * w, 35, 0.25), n)
          slope(tile, [p(s * w, 35, 0.25), p(0, g, 0.25), p(0, g, -back), p(s * w, 35, -back)])
          if (D) { const c = p(s * w, 0, 0.1).slice(0, 2) as XY; rev(pink, c, [[0.6, 31], [0.6, 36], [0.05, 38.2]], 8) }
        }
        roundPane(f, mid, D ? 1.1 : 1.6, 33, 36.4, win, 0.3)
        const top = p(0, 0, 0).slice(0, 2) as XY
        rev(pink, top, [[0.55, g - 0.8], [0.45, g + 0.7], [0.05, g + 1.8]], D ? 8 : 5)
      }
      const F = faces(rect(x0, y0, x1, y1))
      side(F[0], cx - x0)
      if (e) side(F[1], -72 - y0); else side(F[3], y1 + 72)
      F[2].wall(pink, R(0, F[2].length, 0, E)); F[e ? 3 : 1].wall(pink, R(0, F[1].length, 0, E))
      hip(tile, [x0 - 0.3, y0 - 0.3, x1 + 0.3, y1 + 0.3], [cx - 3.6, -75.6, cx + 3.6, -68.4], E, 42.2)
      hip(copper, [cx - 4, -76, cx + 4, -68], [cx - 0.8, -72.8, cx + 0.8, -71.2], 42.2, 43.6)

      // The round corner tower: windows in tiers, a balcony, a bracketed cornice, a stepped stone cone.
      const c: XY = e ? [LIT.x, LIT.y] : [-109.3, -87], n = D ? 24 : 12
      rev(pink, c, [[7.45, 0], [7.45, 9.2]], n); rev(pink, c, [[7.3, 9.2], [7.3, 22.4]], n)
      rev(pink, c, [[7.3, 22.4], [8, 23], [8, 24.3]], n)
      turned(pink, c, [turn(8, 24.3, 0, 1), turn(6.8, 24.3, 0, 1)], n)
      rev(pink, c, [[6.8, 24.3], [6.8, 33.6], [7.7, 34.9], [7.7, 35.8]], n)
      turned(pink, c, [turn(7.7, 35.8, 0, 1), turn(7, 35.8, 0, 1)], n)
      rev(pink, c, [[7, 35.8], [6.8, 38], [5.5, 38.6]], n)
      if (D) { const steps = 7; for (let k = 0; k < steps; k++) { const r0 = 5.6 - 4.4 * k / steps, r1 = 5.6 - 4.4 * (k + 1) / steps, z = 38.5 + 7 * k / steps; rev(pink, c, [[r0, z], [r1 + 0.12, z + 1]], n) } } else rev(pink, c, [[5.5, 38.5], [1.1, 45.6]], n)
      rev(copper, c, [[0.9, 45.3], [0.8, 46.8], [1.25, 47.4], [1.1, 48.3], [0.1, 48.8]], D ? 12 : 7)
      // Panels on the flat sides of the drum.
      const row = (r: number, z0: number, z1: number, every: number, w: number) => {
        for (let i = 0; i < n; i += every) {
          const a = 2 * Math.PI * (i + 0.5) / n, d = r * Math.cos(Math.PI / n), t: XY = [-Math.sin(a), Math.cos(a)], o: XY = [c[0] + d * Math.cos(a), c[1] + d * Math.sin(a)]
          new Face([o[0] - t[0] * w / 2, o[1] - t[1] * w / 2], [o[0] + t[0] * w / 2, o[1] + t[1] * w / 2]).glass(win, R(0, w, z0, z1), 0.05)
        }
      }
      const every = 2, w = D ? 1.35 : 1.9
      row(7.45, 3.6, 7.8, every, w); if (D) { row(7.3, 10.6, 14, every, w); row(7.3, 15.2, 21, every, w) } else row(7.3, 11, 21, every, w); row(6.8, 25.2, 27.7, every, w); row(6.8, 29.4, 32.5, D ? 1 : 2, D ? 1.05 : 1.9)
      if (D) for (let i = 0; i < 8; i++) { // the eagles
        const a = 2 * Math.PI * i / 8, x = c[0] + 6.9 * Math.cos(a), y = c[1] + 6.9 * Math.sin(a)
        rev(pink, [x, y], [[0.75, 36], [0.6, 38.6], [0.35, 39.4], [0.05, 40]], 6)
      }
    }

    // The central pavilion: a high hipped roof between two short wings that end in round towers.
    const f = new Face([-23.6, -82], [8.2, -82]), L = f.length, TOP = 30.6
    facade(f, pink, R(0, L, 12.6, TOP), D ? [...spread(0.4, 7.6, 2), ...spread(10.4, 21.4, 4), ...spread(24.2, 31.4, 2)] : [...spread(0.6, 7.4, 1), ...spread(10.4, 21.4, 1), ...spread(24.4, 31.2, 1)], D ? 1.9 : 5.6,
      D ? [{ z: [14, 16] }, { z: [19.2, 21.8] }, { z: [25, 27.4] }] : [{ z: [19.2, 21.8] }, { z: [25, 27.4] }])
    course(f, pink, 0, L, 23.4, 24.2, 0.5)
    course(f, copper, 0, L, TOP - 0.7, TOP, 0.6)
    walls(pink, -31, -82, 15.6, -61, 0, TOP, [2])
    hip(tile, [-31, -82.4, 15.6, -61], [-25, -71.8, 10, -71.6], TOP, 41.2)
    for (const x of [-24.6, 9.6]) rev(copper, [x, -71.7], [[0.4, 41], [0.05, 43]], 6)
    for (const s of [8.9, 22.9]) {
      const c = f.at(s, 0, 0.3).slice(0, 2) as XY, n = D ? 14 : 7
      rev(pink, c, [[1.45, 12.6], [1.45, 30.8]], n)
      rev(pink, c, [[1.45, 30.8], [1.95, 31.6], [1.95, 32.8], [1.7, 33.8], [0.9, 35], [0.05, 35.8]], n)
    }
    for (const x of [-29.4, 13.7]) {
      const c: XY = [x, -88.2], r = 5.45, n = D ? 24 : 10
      walls(pink, x - r, -88.2, x + r, -61, 0, TOP, [1, 3])
      gable(tile, pink, [x - r, -88.2, x + r, -61], 'y', TOP, 34.8)
      rev(pink, c, [[r, 0], [r, TOP - 4.4], [r + 0.45, TOP - 3.9], [r + 0.45, TOP - 0.5]], n)
      rev(copper, c, [[r + 0.75, TOP - 0.5], [r + 0.75, TOP]], n)
      rev(tile, c, [[r + 0.75, TOP], [0.4, 38.4]], n)
      rev(copper, c, [[0.4, 38.2], [0.35, 39.2], [0.6, 39.6], [0.05, 40.4]], 6)
      for (const [z0, z1, q] of [[4.6, 8.6, r], [11.2, 14.4, r], [17.2, 20.4, r], [27, 29.4, r + 0.45]]) for (let i = 0; i < n; i++) {
        const a = 2 * Math.PI * (i + 0.5) / n
        if (Math.sin(a) > 0.1 || i % (D && z0 > 25 ? 1 : D ? 3 : 2)) continue
        const d = q * Math.cos(Math.PI / n), w = D ? 1.05 : 1.5, t: XY = [-Math.sin(a), Math.cos(a)], o: XY = [c[0] + d * Math.cos(a), c[1] + d * Math.sin(a)]
        new Face([o[0] - t[0] * w / 2, o[1] - t[1] * w / 2], [o[0] + t[0] * w / 2, o[1] + t[1] * w / 2]).glass(win, R(0, w, z0, z1), 0.05)
      }
    }
    // Tall chimneys at the towers' outer sides, and one behind the west tower.
    for (const [x, y, z] of [[-35.2, -84.6, 39.8], [19.5, -84.6, 39.8], [-35, -64.4, 38.6]]) { box(pink, x - 0.9, y - 1.5, x + 0.9, y + 1.5, 0, z, pink, 0); if (D) box(pink, x - 1.15, y - 1.75, x + 1.15, y + 1.75, z - 1.6, z - 0.9, pink, 0) }

    // The arcade of seven round arches, its balustrade, and the stairs over the carriage arch.
    const a = new Face([-23.9, -88], [8.3, -88]), W = a.length
    a.wall(pink, R(0, W, 0, 13.2)); fill(D ? extra.roof : pale, rect(-23.9, -88, 8.3, -82), 13.2)
    for (let k = 0; k < 7; k++) {
      const s = W * (k + 0.5) / 7
      roundPane(a, s, 1.75, 6.9, 11.2)
      if (D) ringArch(a, s, 11.2 - 1.75, 1.75, 2.25, pink, 0.2)
      if (D && k) rev(pink, a.at(W * k / 7, 0, 0.1).slice(0, 2) as XY, [[0.45, 6.4], [0.42, 9.3]], 8)
    }
    course(a, pink, 0, W, 12.3, 13.2, 0.4)
    if (D) { a.block(pink, R(0, W, 14.1, 14.4), -0.3, 0.15, ALL); for (const s of spread(0, W, 32)) a.block(pink, R(s - 0.13, s + 0.13, 13.2, 14.1), -0.2, 0.05, { ends: true, top: false, under: false }) } else a.block(pink, R(0, W, 13.2, 14.3), -0.4, 0, ALL)
    // The stair block: a landing with the museum's name, the low carriage arch, a flight down each side.
    const cx = -7.8, land = 6.3, m = new Face([cx - 10.4, -99.6], [cx + 10.4, -99.6])
    box(pink, cx - 10.4, -99.6, cx + 10.4, -88, 0, land, D ? extra.roof : pale)
    m.block(pale, R(2.4, m.length - 2.4, land, land + 1.3), -0.6, 0.15, ALL)
    { // A flat segmental arch, dark inside.
      const half = 8.6, rise = 4.1, rad = (half * half + rise * rise) / (2 * rise), n = D ? 16 : 8, s = 10.4, a0 = Math.asin(half / rad)
      const pt = (i: number, k = 0) => { const q = -a0 + 2 * a0 * i / n; return [s + (rad + k) * Math.sin(q), Math.max(0, rise - rad + (rad + k) * Math.cos(q))] }
      for (let i = 0; i < n; i++) {
        const [p, q] = [pt(i), pt(i + 1)], [u, v] = [pt(i, 1), pt(i + 1, 1)]
        flat(dark, m.at(p[0], 0, 0.05), m.at(q[0], 0, 0.05), m.at(q[0], q[1], 0.05), m.at(p[0], p[1], 0.05), m.n)
        if (D) flat(pale, m.at(p[0], p[1], 0.12), m.at(q[0], q[1], 0.12), m.at(v[0], v[1], 0.12), m.at(u[0], u[1], 0.12), m.n)
      }
    }
    for (const e of [-1, 1]) {
      const n = D ? 14 : 6, run = 9.4, x0 = cx + e * 10.4
      for (let k = 0; k < n; k++) {
        const xa = x0 + e * run * k / n, xb = x0 + e * run * (k + 1) / n, z = land * (n - k) / (n + 0.5)
        flat(pale, [Math.min(xa, xb), -97.8, z], [Math.max(xa, xb), -97.8, z], [Math.max(xa, xb), -90.4, z], [Math.min(xa, xb), -90.4, z], [0, 0, 1])
        flat(pale, [xb, -97.8, 0], [xb, -90.4, 0], [xb, -90.4, z], [xb, -97.8, z], [e, 0, 0])
      }
      // The sloping stone cheeks.
      for (const y of [-98.3, -90.4]) {
        const q: XY[] = [[x0, 0], [x0 + e * (run + 1), 0], [x0 + e * (run + 1), 1.5], [x0, land + 1.1]]
        for (const [yy, ny] of [[y, -1], [y + 0.6, 1]]) flat(pink, [q[0][0], yy, q[0][1]], [q[1][0], yy, q[1][1]], [q[2][0], yy, q[2][1]], [q[3][0], yy, q[3][1]], [0, ny, 0])
        slope(pale, [[q[3][0], y, q[3][1]], [q[2][0], y, q[2][1]], [q[2][0], y + 0.6, q[2][1]], [q[3][0], y + 0.6, q[3][1]]])
        flat(pink, [q[1][0], y, 0], [q[1][0], y + 0.6, 0], [q[1][0], y + 0.6, 1.5], [q[1][0], y, 1.5], [e, 0, 0])
      }
    }
  }

  // ------------------------------------------------------------------ the gabled wings on the two avenues
  function avenues() {
    // Columbus Avenue, pink granite, carrying on the 77th Street front.
    const w = new Face([-104.4, -10.6], [-104.4, -60]), LW = w.length, tw = [14, 34]
    facade(w, pink, R(0, LW, 0, 29), [...spread(0.6, tw[0] - 1.6, 3), ...spread(tw[0] + 1.6, tw[1] - 1.6, D ? 5 : 3), ...spread(tw[1] + 1.6, LW - 0.6, 3)], D ? 2.1 : 2.5, D
      ? [{ z: [1.4, 4.8] }, { z: [7, 11.4] }, { z: [13.6, 17] }, { z: [18, 22.8] }, { z: [24.6, 27] }] : [{ z: [1.4, 4.8] }, { z: [7, 11.4] }, { z: [13.6, 22.8] }])
    for (const z of [5.7, 12.4, 23.5]) if (D || z > 20) course(w, pink, 0, LW, z, z + 0.5, 0.35)
    course(w, copper, 0, LW, 28.4, 29, 0.55)
    for (const s of tw) { const c = w.at(s, 0, 0.2).slice(0, 2) as XY; rev(pink, c, [[1.5, 0], [1.5, 27.8], [1.85, 28.6], [1.85, 30.8], [1.1, 32], [0.05, 33]], D ? 12 : 6) }
    walls(pink, -104.4, -60, -81.6, -10.6, 0, 29, [1, 2])
    gable(tile, pink, [-104.6, -60, -81.6, -10.6], 'y', 29, 33.4)
    { const [a, b] = [w.at(tw[0] + 2.2, 0, -1), w.at(tw[1] - 2.2, 0, -1)]
      box(copper, a[0], b[1], a[0] + 4.6, a[1], 29, 31.9, copper, 0)
      const d = new Face([a[0], a[1]], [b[0], b[1]])
      if (D) for (const s of spread(0.3, d.length - 0.3, 7)) d.glass(win, R(s - 0.85, s + 0.85, 29.7, 31.4), 0.05); else d.glass(win, R(0.6, d.length - 0.6, 29.8, 31.4), 0.05) }

    // Central Park West: a pink wing south of the memorial, a paler one north of it, brick behind.
    const ground = 3.6
    for (const [y0, y1, wall] of [[-60, -10.6, pink], [37.5, 92.2, pale]] as [number, number, Part][]) {
      const e = new Face([88.4, y0], [88.4, y1]), L = e.length, n = D ? 13 : 5
      facade(e, wall, R(0, L, 0, 30.4), spread(1, L - 1, n), D ? 1.9 : 6, D
        ? [{ z: [ground + 1, 7.4] }, { z: [9.4, 13.4] }, { z: [15.4, 19.2] }, { z: [20.8, 24] }, { z: [26.2, 28.2] }] : [{ z: [ground + 1, 7.4] }, { z: [9.4, 13.4] }, { z: [15.4, 24] }, { z: [26.2, 28.2] }])
      for (const z of [8, 24.8]) course(e, wall, 0, L, z, z + 0.8, 0.5)
      course(e, copper, 0, L, 29.7, 30.4, 0.7)
      const b = y0 > 0 ? brick : pink, ring = rect(68, y0, 88.4, y1)
      const [, , north, west] = faces(ring)
      west.wall(b, R(0, west.length, 0, 30.4))
      if (y0 < 0) north.wall(pink, R(0, north.length, 0, 30.4))
      else facade(north, brick, R(0, 20.4, 0, 30.4), [2.8, 17.6], 2.2, [{ z: [6, 9.4] }, { z: [12, 16] }, { z: [18, 22] }, { z: [24.5, 27.5] }])
      gable(tile, b, [68, y0, 88.6, y1], 'y', 30.4, 34.9)
    }
    box(pale, 68, -10.6, 88.2, -5, 0, 29, roof)
    // The stair tower at the 81st Street end.
    box(brick, 75.5, 92, 82.7, 98, 0, 37.4, roof)
    const t = new Face([82.7, 98], [75.5, 98])
    t.glass(win, R(2, 5.2, 12, 34), 0.05, 1, 6)
    course(t, copper, 0, 7.2, 36.8, 37.4, 0.4)
  }

  // ------------------------------------------------------------------ the halls and courts behind, roof by roof (lidar)
  function courts() {
    // The first building of 1877, a long copper roof on the axis, its two towers and north end.
    shell(brick, rect(-19, -61, 2.6, -10), rect(-19, -61, 2.6, -10), 0, 26.4)
    gable(copper, brick, [-19, -61, 2.6, -10], 'y', 26.4, 32.2, 7)
    block(brick, 2.6, -58, 13, 1, 24, { top: copper })
    block(brick, -21, -10, 6, -2, 33.6, { top: copper })
    // South-west court: a long copper roof with skylights, a flat-roofed hall, low saw-tooth skylights.
    shell(brick, rect(-75.6, -45, -26, -28), rect(-75.6, -45, -26, -28), 0, 22)
    gable(copper, brick, [-75.6, -45, -26, -28], 'x', 22, 25.3)
    block(brick, -76, -28, -43.6, -11, 29.4)
    block(brick, -81.6, -61, -20, -45, 9)
    for (const x of D ? [-73, -65.4, -57.8, -50.2, -42.6] : [-71, -52]) { const w = D ? 4.8 : 7; box(pale, x, -59, x + w, -47.5, 8, 12.4, glassy()); hip(D ? copper : copper, [x, -59, x + w, -47.5], [x + w / 2, -57, x + w / 2 + 0.02, -49.5], 12.4, 15) }
    if (D) for (let i = 0; i < 9; i++) for (const y of [-33.2, -39.8]) { const x = -72 + i * 5.2, z = 24; solid(extra.light, win, rect(x, y - 0.8, x + 2.2, y + 0.8), z - 0.8, z + 0.35, 0) }
    // South-east court: the Hall of Ocean Life under its broad dark roof, flat blocks either side.
    box(brick, 14, -48, 67.6, -18.6, 0, 7.6, roof, 0)
    hip(roof, [15.4, -47.4, 59, -19.4], [29.5, -34.8, 45, -32], 8.2, 18.6)
    if (D) for (const f of faces(rect(15.4, -47.4, 59, -19.4))) f.panel(brick, R(0, f.length, 7.6, 8.2))
    solid(D ? extra.light : pale, D ? win : pale, rect(30, -34.4, 44.5, -32.4), 18.2, 19.4, 0)
    block(brick, 18, -61, 68, -48, 35.2)
    block(brick, 8, -18.6, 59, 1, 38.4)
    box(D ? extra.roof : brick, 15, -6, 26, 1.4, 37.4, 44); box(D ? extra.roof : brick, 46, -12.5, 54.5, -3.5, 37.4, 41.4)
    box(brick, 14, 1, 59, 31, 0, 17, roof, 0)
    block(brick, 14, 6, 59, 26, 32.4)
    box(D ? extra.roof : brick, 21, 7.5, 27, 24.5, 31.4, 35.4); box(D ? extra.roof : brick, 50, 8, 58, 15.5, 31.4, 37.4)
    box(brick, 8, 11, 15, 26, 0, 42, roof)
    // The low hipped hall in the middle, copper, with its lantern.
    box(brick, -31, -11, 8, 30, 0, 16.4, roof, 0)
    hip(copper, [-22.6, -2, 7.4, 29], [-10.6, 10, -4.6, 17], 16.4, 20.6)
    solid(D ? extra.light : pale, copper, rect(-10, 10.6, -5.2, 16.4), 20.2, 21.8, 0)
    box(brick, -53, -11, -31, 24, 0, 10.4, roof, 0)
    hip(copper, [-53, 8, -31, 19], [-53, 13.4, -31, 13.6], 10.4, 13.6)
    // The hall behind the Gilder Center and the long range north of the courts.
    box(brick, -70, 26, -53, 44, 0, 13, roof, 0); box(brick, -53, 24, 28, 44, 0, 12.6, roof, 0)
    // The back of the memorial, and the link to the Rose Center.
    block(brick, 58.6, -10, 68, 47, 33.4)
    block(brick, 27.6, 31, 59, 48, 30.2)
    if (D) { box(extra.roof, 33, 34, 40, 41, 29.4, 32.6); box(extra.roof, 45, 35, 52, 40, 29.4, 31.6) }
    // Brick walls seen over the terrace.
    const n = new Face([59, 48.02], [27.6, 48.02])
    if (D) for (const s of spread(1, 31, 7)) for (const z of [15, 21, 26]) n.glass(win, R(s - 0.9, s + 0.9, z, z + 2.6), 0.05)

    // The power house of the north-west, brick, with four long skylights.
    const p = rect(-75, 47.6, -49.6, 79.6), P = faces(p)
    P.forEach((f, i) => facade(f, brick, R(0, f.length, 0, 25), i === 1 ? spread(2, f.length - 2, D ? 6 : 3) : i === 0 ? [] : spread(1.5, f.length - 1.5, D ? 6 : 3), D ? 2.6 : 5, D ? [{ z: [7.6, 12.4], round: true }, { z: [15, 21.4], round: true }] : [{ z: [8, 21.4], round: true }]))
    fill(roof, p, 25)
    course(P[3], pale, 0, P[3].length, 22.8, 23.6, 0.3); course(P[2], pale, 0, P[2].length, 22.8, 23.6, 0.3)
    for (const y of [54.4, 60.6, 66.8, 73]) gable(copper, D ? extra.light : copper, [-72, y - 2.6, -52, y + 2.6], 'x', 25, 27.4)
    for (const [x0, y0, x1, y1] of [[-75.2, 76, -66, 80], [-75.2, 47.4, -66, 51]]) box(brick, x0, y0, x1, y1, 24, 33.6, roof)
    box(brick, -62.6, 42, -52, 50, 0, 29.6, roof); box(brick, -68.6, 79, -60, 83.8, 0, 24.6, roof)
    box(brick, -83.6, 50.6, -75, 77, 0, 6.4, roof)
  }
  function glassy() { return D ? win : copper }

  // ------------------------------------------------------------------ the Theodore Roosevelt Memorial on Central Park West
  function memorial() {
    const G = 3.5, FL = 5.8, PED = 7, COL = 25.2, ENT = 30.5, ATT = 36.2, X = 101.7, cy = 16.4, y0 = cy - 18.4, y1 = cy + 18.4
    // The hall behind, under a copper gable; the block, its lower side bays, its attic.
    shell(pale, rect(68, -5, 89, 37.6), rect(68, -5, 89, 37.6), 0, 35.2)
    gable(copper, pale, [68, -5, 89, 37.6], 'y', 35.2, 39.8)
    for (const [a, b, s] of [[-12, y0, -1], [y1, 45.2, 1]]) {
      box(pale, 88, a, 93.7, b, 0, 27, roof)
      const f = new Face([93.7, a], [93.7, b]); course(f, pale, 0, f.length, 25, 26.4, 0.7); void s
      f.glass(win, R(f.length / 2 - 0.95, f.length / 2 + 0.95, 7.4, 11.3), 0.05)
    }
    const f = new Face([X, y0], [X, y1]), L = f.length, sc = L / 2, body = rect(88, y0, X, y1)
    const r = 4.8, spring = 17.2, deep = 5.5
    {
      // The wall with the great arch cut through it: a coffered vestibule and a bronze screen.
      f.wall(pale, R(0, sc - r, 0, ENT)); f.wall(pale, R(sc + r, L, 0, ENT)); f.wall(pale, R(sc - r, sc + r, 0, FL))
      arch(f, pale, null, R(sc - r, sc + r, FL, ENT), ENT - spring - r, deep, D ? 20 : 8)
      const g = new Face(f.at(0, 0, -deep).slice(0, 2) as XY, f.at(L, 0, -deep).slice(0, 2) as XY)
      roundPane(g, sc, r, FL, spring + r, win, 0)
      const bars = D ? 5 : 3
      for (let i = 1; i < bars; i++) { const s = sc - r + 2 * r * i / bars; g.block(D ? extra.dark : pale, R(s - 0.16, s + 0.16, FL, spring + Math.sqrt(Math.max(0, r * r - (s - sc) ** 2)) - 0.2), 0, 0.2, { ends: D, top: false, under: false }) }
      for (const z of D ? [9.4, 10.2, 16.8] : [9.8, 16.8]) g.block(D ? extra.dark : pale, R(sc - r, sc + r, z, z + 0.5), 0, 0.3, { ends: false, top: true, under: true })
      if (D) for (let i = 0; i < 3; i++) g.block(extra.dark, R(sc - 3.6 + i * 2.5, sc - 1.4 + i * 2.5, FL, 8.8), 0, 0.12, ALL)
    }
    const [S, , N] = faces(body)
    S.wall(pale, R(0, S.length, 0, ENT)); N.wall(pale, R(0, N.length, 0, ENT))
    fill(roof, body, ENT)
    ringArch(f, sc, spring, r, r + 1.35, light, 0.3)
    f.block(light, R(sc - 0.7, sc + 0.7, spring + r - 0.1, spring + r + 2.4), 0, 0.8, ALL) // the keystone eagle
    // The attic, broken forward behind each statue.
    const at = rect(89.6, y0 + 1.7, X - 0.6, y1 - 1.7), A = new Face([X - 0.6, y0 + 1.7], [X - 0.6, y1 - 1.7])
    solid(pale, roof, at, ENT, ATT, D ? 0.15 : 0)
    A.block(pale, R(-0.3, A.length + 0.3, ATT - 1, ATT - 0.2), 0, 0.5, ALL)
    // Medallions and the pedimented side windows.
    for (const d of [-11.4, 11.4]) {
      if (D) { ringArch(f, sc + d, 20.1, 1.05, 1.4, light, 0.15); for (let i = 0; i < 12; i++) { const [a, b] = [Math.PI * (1 + i / 12), Math.PI * (1 + (i + 1) / 12)], q = (k: number, t: number) => f.at(sc + d + k * Math.cos(t), 20.1 + k * Math.sin(t), 0.15); flat(light, q(1.05, a), q(1.4, a), q(1.4, b), q(1.05, b), f.n) } }
      f.glass(win, R(sc + d - 0.95, sc + d + 0.95, 7.4, 11.3), 0.05)
      for (const k of [-1, 1]) f.block(light, R(sc + d + k * 1.75 - 0.35, sc + d + k * 1.75 + 0.35, 7, 12.4), 0, 0.7, ALL)
      f.block(light, R(sc + d - 2.5, sc + d + 2.5, 12.4, 13.2), 0, 1, ALL)
      // A segmental pediment.
      const n = D ? 10 : 5, q = (i: number): [number, number] => { const t = -1 + 2 * i / n; return [sc + d + 2.5 * t, 13.2 + 1.3 * (1 - t * t)] }
      for (let i = 0; i < n; i++) { const [a, b] = [q(i), q(i + 1)]; flat(light, f.at(a[0], 13.2, 1), f.at(b[0], 13.2, 1), f.at(b[0], b[1], 1), f.at(a[0], a[1], 1), f.n); slope(light, [f.at(a[0], a[1], 1), f.at(b[0], b[1], 1), f.at(b[0], b[1], 0), f.at(a[0], a[1], 0)]) }
    }
    // The entablature, breaking forward over four free-standing Ionic columns, and the four explorers.
    f.block(pale, R(-0.2, L + 0.2, COL, ENT), 0, 0.6, ALL)
    f.block(light, R(-1.3, L + 1.3, ENT - 1.1, ENT), 0.6, 2.1, ALL)
    if (D) f.block(light, R(-0.4, L + 0.4, ENT - 1.7, ENT - 1.1), 0.6, 1.1, ALL)
    for (const d of [-15.3, -7.7, 7.7, 15.3]) {
      const s = sc + d, c = f.at(s, 0, 1.9).slice(0, 2) as XY, n = D ? 18 : 8
      f.block(light, R(s - 2, s + 2, G, PED), 0, 3.6, ALL)
      rev(light, c, D ? [[1.75, PED], [1.75, PED + 0.5], [1.4, PED + 0.9], [1.35, 14], [1.18, COL - 1.5]] : [[1.5, PED], [1.3, COL - 1.5]], n)
      if (D) { // the Ionic capital: a cushion between two scrolls
        f.block(light, R(s - 1.35, s + 1.35, COL - 1.5, COL - 0.8), 0.5, 3.3, ALL)
        for (const k of [-1, 1]) for (const o of [0.75, 2.75]) { const q = f.at(s + k * 1.35, COL - 1.15, o); disc(q, 0.58, 0.45) }
        f.block(light, R(s - 1.6, s + 1.6, COL - 0.7, COL), 0.3, 3.5, ALL)
      } else f.block(light, R(s - 1.8, s + 1.8, COL - 1.5, COL), 0.1, 3.6, ALL)
      f.block(light, R(s - 1.55, s + 1.55, COL, ENT - 1.1), 0.6, 3.4, ALL)
      f.block(light, R(s - 2.6, s + 2.6, ENT - 1.1, ENT), 1.6, 4.8, ALL)
      const p = f.at(s, 0, 1.7)
      f.block(light, R(s - 1.2, s + 1.2, ENT, ENT + 1.3), 0, 2.9, ALL)
      explorer(p[0], p[1], ENT + 1.3, d < 0)
      A.block(pale, R(s - 1.7 - 1.4, s - 1.7 + 1.4, ENT, ATT), 0, 0.45, ALL)
    }
    // The low wall along the terrace, which is itself the map's ground, and the steps from it to the arch.
    for (const [a, b] of [[-27, y0 - 0.2], [y1 + 0.2, 56]]) box(pale, 102.6, a, 103.8, b, 0, G + 2.1)
    const n = D ? 7 : 4
    box(pale, X - deep, cy - r, X, cy + r, FL - 0.4, FL, pale, 0)
    for (let k = 0; k < n; k++) box(pale, X - 0.2, cy - 5.6, X + 3.9 * (n - k) / n, cy + 5.6, 0, G + (FL - G) * (k + 1) / n, pale, 0)
  }
  /** One of the four explorers, facing east: a long coat, boots, a cap, a gun at his side. */
  function explorer(x: number, y: number, z: number, left: boolean) {
    const e = left ? 1 : -1, lump = (cx: number, cy: number, pts: [number, number, number][], n: number) => { // rings of [half depth, half width, height]
      const at = (q: [number, number, number]): V3[] => Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * (i + 0.5) / n; return [cx + q[0] * Math.cos(a), cy + q[1] * Math.sin(a), z + q[2]] })
      light.loft(pts.map(at)); light.cap(at(pts[pts.length - 1]), true)
    }
    if (!D) { lump(x, y, [[0.75, 0.95, 0], [0.6, 0.95, 3.1]], 4); lump(x, y, [[0.45, 0.45, 3.1], [0.35, 0.35, 4.2]], 4); return }
    for (const k of [-0.34, 0.34]) lump(x + (k * e > 0 ? 0.22 : 0), y + k, [[0.34, 0.27, 0], [0.26, 0.25, 0.5], [0.32, 0.3, 1.5]], 7)
    lump(x, y, [[0.52, 0.78, 1.1], [0.46, 0.58, 2], [0.5, 0.8, 2.9], [0.34, 0.5, 3.2], [0.18, 0.2, 3.35]], 9)
    lump(x + 0.05, y, [[0.2, 0.18, 3.25], [0.31, 0.27, 3.55], [0.36, 0.33, 3.85], [0.16, 0.15, 4.15]], 8)
    for (const k of [-1, 1]) rod(light, [x, y + k * 0.8, z + 2.9], [x + 0.55, y + k * (k === e ? 0.95 : 0.35), z + 1.9], [1, 0, 0], 0.34, 0.3)
    rod(light, [x + 0.62, y + e * 1, z], [x + 0.62, y + e * 0.95, z + 3.4], [1, 0, 0], 0.16, 0.16)
  }
  /** A scroll of a capital, a short drum lying along x. */
  function disc(q: V3, r: number, w: number) {
    const n = 10
    for (let i = 0; i < n; i++) {
      const [a, b] = [2 * Math.PI * i / n, 2 * Math.PI * (i + 1) / n], m = (a + b) / 2, at = (k: number, t: number): V3 => [q[0] + k * w, q[1] + r * Math.cos(t), q[2] + r * Math.sin(t)]
      flat(light, at(-1, a), at(1, a), at(1, b), at(-1, b), [0, Math.cos(m), Math.sin(m)])
      light.tri([q[0] + w, q[1], q[2]], at(1, a), at(1, b), undefined, undefined, undefined, [[1, 0, 0], [1, 0, 0], [1, 0, 0]])
    }
  }

  // ------------------------------------------------------------------ the Rose Center on 81st Street
  function rose() {
    const X0 = 24, X1 = 61.6, Y0 = 48, Y1 = 85.6, F = 5.3, H = 34.2
    // The planted terrace over the car park, and its dark granite wall with the low arched entrance.
    const deck = rect(-49.2, 44, 66, 94.4)
    shell(D ? extra.dark : pink, deck, deck, 0, F); fill(roof, deck, F)
    box(D ? extra.dark : pink, 20, 94, 66, 97.6, 0, 6.2, D ? extra.dark : pale)
    box(brick, -49.2, 44, -30, 82, 0, 6.9, roof, 0)
    const w = new Face([66, 97.6], [20, 97.6]), mid = 25.4, half = 12.4, rise = 3.9, n = D ? 18 : 5, rad = (half * half + rise * rise) / (2 * rise)
    for (let i = 0; i < n; i++) {
      const [a, b] = [i, i + 1].map((k) => { const t = half * (2 * k / n - 1); return [mid + t, Math.max(0, rise - rad + Math.sqrt(rad * rad - t * t))] })
      flat(win, w.at(a[0], 0, 0.05), w.at(b[0], 0, 0.05), w.at(b[0], b[1], 0.05), w.at(a[0], a[1], 0.05), w.n)
    }
    if (D) { for (const s of [-7, -4.2, -1.4, 1.4, 4.2, 7]) w.block(extra.light, R(mid + s - 0.08, mid + s + 0.08, 0, 2.6), 0.05, 0.15, ALL); w.block(extra.light, R(mid - 7.1, mid + 7.1, 2.6, 2.75), 0.05, 0.15, ALL) }

    // The sphere, standing on slim legs inside the cube.
    const { x, y, z, r } = BALL, segs = D ? 32 : 14, rings = D ? 14 : 5, low = -Math.asin((z - F) / r)
    const prof = Array.from({ length: rings + 1 }, (_, i) => { const a = low + (Math.PI / 2 - low) * i / rings; return { r: Math.max(r * Math.cos(a), 0.001), z: z + r * Math.sin(a), nr: Math.cos(a), nz: Math.sin(a) } })
    turned(sphere, [x, y], prof, segs)
    for (let k = 0; k < (D ? 6 : 3); k++) {
      const a = Math.PI / 2 + (k + 0.5) * 2 * Math.PI / (D ? 6 : 3), foot: V3 = [x + 9.6 * Math.cos(a), y + 9.6 * Math.sin(a), F], head: V3 = [x + 12.2 * Math.cos(a), y + 12.2 * Math.sin(a), 11.4], t = D ? 0.55 : 0.8
      for (const up of [[Math.cos(a), Math.sin(a), 0], [-Math.cos(a), -Math.sin(a), 0]] as V3[]) rod(light, foot, head, up, t * 2, t)
    }
    // The cube: thin steel, clear glass. A solid back wall to the south and its bridge.
    const c = rect(X0, Y0, X1, Y1), t = D ? 0.28 : 0.5
    faces(c).forEach((f, i) => {
      // Five full bays between half ones, and tubes at the heights the photos show.
      const L = f.length, bay = (k: number) => L * (k + 0.46) / 5.92, levels = [F, 11, 20.3, 29.4, H]
      f.panel(glass, R(0, L, F, H), 0)
      f.block(light, R(0, t * 1.6, F, H), -t * 1.6, 0.05, { ends: true, top: false, under: false })
      f.block(light, R(L - t * 1.6, L, F, H), -t * 1.6, 0.05, { ends: true, top: false, under: false })
      for (let k = 0; k < 6; k++) f.block(light, R(bay(k) - t / 2, bay(k) + t / 2, F, H), -t, 0.05, { ends: true, top: false, under: false })
      levels.forEach((h, k) => { const w = k === 4 ? t * 1.6 : t; f.block(light, R(0, L, k ? h - w : h, k ? h : h + w), -w, 0.05, { ends: false, top: true, under: true }) })
      if (D) for (const h of [14.1, 17.2, 23.3, 26.3]) f.panel(light, R(0, L, h, h + 0.1), 0.04)
      if (D && i !== 0) for (let k = 0; k < 6; k++) { // the trussed masts just inside the glass
        const s = bay(k), d = -2.6
        f.block(light, R(s - 0.12, s + 0.12, F, H - 2), d - 0.24, d, { ends: true, top: false, under: false })
        for (let q = 0; q < 5; q++) { const h = F + (H - F) * q / 5; rod(light, f.at(s, h, -0.2), f.at(s, h + 5.6, d), f.along, 0.16, 0.16) }
      }
    })
    // The roof: glass at the rim, a solid pale ceiling set in from it.
    fill(glass, c, H - 0.05)
    const lid = inset(c, 4.2)
    solid(light, light, lid, H - 1.7, H + 0.15, 0); fill(light, lid, H - 1.7, false)
    if (D) for (const f of faces(c)) for (let k = 1; k < 10; k++) { const s = f.length * k / 10; if (s > 4 && s < f.length - 4) rod(light, f.at(s, H - 0.2, 0), f.at(s, H - 0.2, -4.2), [0, 0, 1], 0.18, 0.2) }
    if (D) for (const [dx, dy] of [[-3, -3], [3, -3], [-3, 3], [3, 3], [0, 0]]) rev(extra.roof, [x + dx, y + dy], [[0.9, H + 0.1], [0.9, H + 0.8], [0.1, H + 1]], 10)
    // The copper-green link to the Central Park West wing, and the screen wall behind the cube.
    box(copper, X1 + 0.6, 47, 68, 86, 0, 28.6, copper, 0)
    if (D) { const f = new Face([68, 86], [X1 + 0.6, 86]); for (let k = 1; k < 7; k++) f.panel(extra.light, R(0, f.length, 5 + k * 3.4, 5.12 + k * 3.4), 0.03) }
  }

  // ------------------------------------------------------------------ the Gilder Center on Columbus Avenue
  function gilderCenter() {
    // The front line (OSM), from the older wing round to the north, by arc length.
    const line: XY[] = [[-102.2, -10.6], [-102.4, -7.3], [-103.4, -4.7], [-103.9, -1.4], [-103.7, 3.6], [-100.7, 6], [-98.3, 7.9], [-95.6, 12], [-93.3, 13.3], [-89.3, 13.9], [-86.9, 14.9], [-84.9, 16.8], [-83.7, 19.6], [-84.2, 22.4], [-85, 26.2], [-85.2, 30.7], [-84.3, 33.1], [-80.8, 35.3], [-77.9, 37.6], [-73.4, 39.5], [-70.4, 40.7], [-68.5, 42.6], [-68.1, 47.6]]
    const cum = [0]; for (let i = 1; i < line.length; i++) cum.push(cum[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]))
    const LEN = cum[cum.length - 1]
    const raw = (s: number): XY => { let i = 1; while (i < cum.length - 1 && cum[i] < s) i++; const t = Math.max(0, Math.min(1, (s - cum[i - 1]) / (cum[i] - cum[i - 1]))); return [line[i - 1][0] + (line[i][0] - line[i - 1][0]) * t, line[i - 1][1] + (line[i][1] - line[i - 1][1]) * t] }
    // Smoothed over a few metres, so that it runs as one curve.
    const base = (s: number): XY => { let x = 0, y = 0, w = 0; for (let k = -4; k <= 4; k++) { const q = Math.max(0, Math.min(LEN, s + k * 0.8)), g = Math.exp(-k * k / 8), p = raw(q); x += p[0] * g; y += p[1] * g; w += g } return [x / w, y / w] }
    const nrm = (s: number): XY => { const a = base(Math.max(0, s - 0.6)), b = base(Math.min(LEN, s + 0.6)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
    const step = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
    /** 1 in the cleft where the glass entrance stands, 0 on the two lobes. */
    const SLOT = 38.6, cleft = (s: number) => 1 - step(3.6, 8.6, Math.abs(s - SLOT))
    const top = (s: number) => 32.6 - 6.4 * (1 - step(3.4, 9.4, Math.abs(s - SLOT))) - 2.6 * (1 - step(0, 6, s)) - 1.2 * step(LEN - 9, LEN, s)
    // Storeys of stone, each swelling over the one below; the creases between them rise and fall.
    const LEVEL = [0, 6.6, 12.9, 19, 25.6]
    const crease = (k: number, s: number) => k === 0 ? 0 : k === LEVEL.length ? top(s) : Math.min(LEVEL[k] + 0.9 * Math.sin(s / 7.5 + k * 1.9) * (1 - cleft(s)), top(s) - 1.5 - (LEVEL.length - 1 - k) * 0.6)
    const swell = (s: number, k: number, t: number) => {
      const lobe = 1 - cleft(s), last = k === LEVEL.length - 1
      const body = 1.5 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + 0.88 * t)), 0.75) * (last ? 1 - 0.3 * t : 1)
      const shoulder = last ? -3 * Math.pow(Math.max(0, (t - 0.55) / 0.45), 2.4) : 0
      return lobe * (0.4 + body + 0.5 * Math.sin(s / 6 + (k + t) * 1.3)) + shoulder - 0.7 * cleft(s)
    }
    const at = (s: number, k: number, t: number, out = 0): V3 => { const p = base(s), n = nrm(s), d = swell(s, k, t) + out, z0 = crease(k, s), z1 = crease(k + 1, s); return [p[0] + n[0] * d, p[1] + n[1] * d, z0 + (z1 - z0) * t] }
    const normal = (s: number, k: number, t: number): V3 => {
      const e = 0.35, h = 0.04, a = at(Math.max(0, s - e), k, t), b = at(Math.min(LEN, s + e), k, t), c = at(s, k, Math.max(0, t - h)), d = at(s, k, Math.min(1, t + h))
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1, o = nrm(s)
      const f = n[0] * o[0] + n[1] * o[1] < 0 ? -1 : 1
      return n.map((q) => q / l * f) as V3
    }
    const NS = D ? 60 : 16, NT = D ? 6 : 2
    for (let k = 0; k < LEVEL.length; k++) for (let i = 0; i < NS; i++) for (let j = 0; j < NT; j++) {
      const s0 = LEN * i / NS, s1 = LEN * (i + 1) / NS, t0 = j / NT, t1 = (j + 1) / NT
      shaded(stone, [at(s0, k, t0), at(s1, k, t0), at(s1, k, t1), at(s0, k, t1)], [normal(s0, k, t0), normal(s1, k, t0), normal(s1, k, t1), normal(s0, k, t1)])
    }
    // The undersides where a storey swells out over the one below.
    for (let k = 1; k < LEVEL.length; k++) for (let i = 0; i < NS; i++) { const [a, b] = [LEN * i / NS, LEN * (i + 1) / NS]; shaded(stone, [at(a, k - 1, 1), at(b, k - 1, 1), at(b, k, 0), at(a, k, 0)], Array(4).fill([0, 0, -1])) }
    // The roof: a deck within the rim, its back walls, a set-back storey and the skylight over the atrium.
    const rimAt = (i: number): V3 => at(LEN * i / NS, LEVEL.length - 1, 1), deck = 26
    const edge = Array.from({ length: NS + 1 }, (_, i) => rimAt(i))
    const back = edge.map((p, i): XY => { const n = nrm(LEN * i / NS); return [p[0] - n[0] * 1.1, p[1] - n[1] * 1.1] })
    for (let i = 0; i < NS; i++) {
      const [a, b] = [edge[i], edge[i + 1]], [c, d] = [back[i], back[i + 1]], n = nrm(LEN * (i + 0.5) / NS)
      shaded(stone, [a, b, [...d, b[2]], [...c, a[2]]], [[0, 0, 1], [0, 0, 1], [0, 0, 1], [0, 0, 1]])
      if (Math.min(a[2], b[2]) > deck + 0.05) flat(stone, [...c, deck], [...d, deck], [...d, b[2]], [...c, a[2]], [-n[0], -n[1], 0])
    }
    const plan: XY[] = [...back, [-53, 46], [-53, -10.6]]
    let area = 0; plan.forEach((a, i) => { const b = plan[(i + 1) % plan.length]; area += a[0] * b[1] - a[1] * b[0] })
    fill(roof, area < 0 ? plan.slice().reverse() : plan, deck)
    // Its plain sides and back, against the older buildings.
    for (const [a, b] of [[[-102.2, -10.6], [-53, -10.6]], [[-53, -10.6], [-53, 47.6]], [[-53, 47.6], [-68.1, 47.6]]] as [XY, XY][]) new Face(a, b).wall(stone, R(0, Math.hypot(b[0] - a[0], b[1] - a[1]), 0, deck))
    box(stone, -92, -8, -56, 9, deck - 0.5, 31.6, roof, 0.3); box(stone, -74, 25, -56, 41, deck - 0.5, 31.6, roof, 0.3)
    box(roof, -70, -6, -58, 4, 31, 35); box(roof, -68, 28, -58, 36, 31, 34.4)
    { const n = D ? 24 : 8, e = (q: number): XY[] => Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * i / n; return [-72 + 6.4 * q * Math.cos(a), 17 + 4.6 * q * Math.sin(a)] }); solid(stone, D ? win : copper, e(1), deck, deck + 0.9, D ? 0.4 : 0) }

    // The windows: long eyes, flat below and round above at their ends, following the swell of the wall.
    const where = (s: number, z: number, out: number): V3 => { let k = 0; while (k < LEVEL.length - 1 && z > crease(k + 1, s)) k++; const z0 = crease(k, s), z1 = crease(k + 1, s); return at(s, k, Math.min(1, Math.max(0, (z - z0) / (z1 - z0))), out) }
    const eye = (s0: number, s1: number, z0: number, z1: number, bend = 0, power = 4, lift = 0) => {
      const n = Math.max(4, Math.round((s1 - s0) / (D ? 0.9 : 2.4))), rows = D ? 4 : 1
      const lo = (u: number) => z0 + bend * Math.sin(u * Math.PI * 1.5) + lift * u, hi = (u: number) => lo(u) + 0.25 + (z1 - z0 - 0.25) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * u - 1), power)), 0.5)
      const along = (i: number) => 0.45 * i / n + 0.55 * (1 - Math.cos(Math.PI * i / n)) / 2 // closer together at the round ends
      const p = (i: number, j: number, out: number): V3 => { const u = along(i); return where(s0 + (s1 - s0) * u, lo(u) + (hi(u) - lo(u)) * j / rows, out) }
      panes(win, n, 1, z0, () => { for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) { const m = normal(s0 + (s1 - s0) * (i + 0.5) / n, 0, 0.5); shaded(win, [p(i, j, 0.1), p(i + 1, j, 0.1), p(i + 1, j + 1, 0.1), p(i, j + 1, 0.1)], [m, m, m, m]) } }, ([x, y, z]) => [Math.max(0, Math.min(n, (x + y) % 1)), z > z0 + 1 ? 1 : 0])
      if (!D) return
      // Mullions, and the brow of stone that shades the head of each window.
      for (let i = 2; i < n; i += 2) for (let j = 0; j < rows; j++) { const o = nrm(s0 + (s1 - s0) * along(i)); rod(extra.dark, p(i, j, 0.1), p(i, j + 1, 0.1), [o[0], o[1], 0], 0.12, 0.1) }
      for (let i = 0; i < n; i++) { const u = (q: number) => { const v = along(q); return where(s0 + (s1 - s0) * v, hi(v), 0.05) }, o = nrm(s0 + (s1 - s0) * (i + 0.5) / n), [a, b] = [u(i), u(i + 1)], f = (q: V3, d: number, h: number): V3 => [q[0] + o[0] * d, q[1] + o[1] * d, q[2] + h]
        shaded(stone, [f(a, 0, -0.05), f(b, 0, -0.05), f(b, 0.55, 0.1), f(a, 0.55, 0.1)], Array(4).fill([0, 0, -1])); shaded(stone, [f(a, 0.55, 0.1), f(b, 0.55, 0.1), f(b, 0, 0.85), f(a, 0, 0.85)], Array(4).fill([o[0] * 0.8, o[1] * 0.8, 0.6])) }
    }
    // South lobe, bottom to top.
    eye(1, 11, 0.6, 5.6, 0, 2.6); eye(16.4, 26, 0.6, 5.6, 0, 3)
    eye(1, 11, 8.6, 11.4, 0, 3, -0.2); eye(22.6, 30.2, 8.4, 10.6, 0, 2.4)
    eye(1, 11.6, 14.4, 17.2, 0, 3, 0.2); eye(27.6, 31.4, 14.4, 16.8, 0, 2.2)
    eye(1, 31, 20.6, 24.6, 0.7, 6)
    eye(0.8, 5, 27, 28.8, 0, 3)
    // North lobe.
    eye(50.4, 70.6, 0.6, 4.8, 0, 3); eye(55.4, 71.6, 8.4, 11.6, 0, 6); eye(51.4, 67, 20.2, 23.2, 0, 5); eye(50.4, 67, 27.6, 30.2, 0, 5)
    // The glass entrance in the cleft, wider at its foot, with its doors.
    {
      const z1 = 22, rows = D ? 7 : 4, cols = D ? 6 : 3, half = (z: number) => 6.2 - 2.4 * (z / z1), q = (i: number, j: number, out: number) => { const z = z1 * j / rows; return where(SLOT - half(z) + 2 * half(z) * i / cols, z, out) }
      panes(win, cols, rows, 0, () => { for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const o = nrm(SLOT - 5 + 10 * (i + 0.5) / cols), m: V3 = [o[0], o[1], 0]; shaded(win, [q(i, j, 0.95), q(i + 1, j, 0.95), q(i + 1, j + 1, 0.95), q(i, j + 1, 0.95)], [m, m, m, m]) } }, ([, , z]) => [0.5, z / z1 * rows])
      const bar = D ? extra.dark : pale, o = nrm(SLOT), up: V3 = [o[0], o[1], 0], w = D ? 0.16 : 0.3
      for (let i = 0; i <= cols; i++) for (let j = 0; j < rows; j++) rod(bar, q(i, j, 0.98), q(i, j + 1, 0.98), up, w, 0.14)
      for (let j = 1; j <= rows; j++) for (let i = 0; i < cols; i++) rod(bar, q(i, j, 0.98), q(i + 1, j, 0.98), up, w, 0.14)
      // Its stone jambs and head, joining the glass to the wall behind it.
      for (let j = 0; j < rows; j++) for (const [i, e] of [[0, -1], [cols, 1]]) { const m: V3 = [-o[1] * -e, o[0] * -e, 0]; shaded(stone, [q(i, j, 0.95), q(i, j + 1, 0.95), q(i, j + 1, -0.6), q(i, j, -0.6)], [m, m, m, m]) }
      for (let i = 0; i < cols; i++) shaded(stone, [q(i, rows, 0.95), q(i + 1, rows, 0.95), q(i + 1, rows, -0.6), q(i, rows, -0.6)], Array(4).fill([0, 0, 1]))
    }
  }
}

const ballLight = (p: V3) => Math.abs(Math.hypot(p[0] - BALL.x, p[1] - BALL.y, p[2] - BASE - BALL.z) - BALL.r) < 0.15 ? 0.95 : 0
const towerLight = (p: V3, n: V3) => Math.hypot(p[0] - LIT.x, p[1] - LIT.y) < 8.8 && n[2] < 0.7 ? (p[2] < BASE + 36 ? 0.75 : 0.45) : 0

const spec = (D: boolean) => {
  const p = build(D)
  // Stand it on the lowest ground: everything rises by BASE, and what stood on the street runs down to y = 0.
  for (const part of Object.values(p)) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = part.pos[i] > 0.01 ? part.pos[i] + BASE : 0
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: p.pink, material: { ...finish('amnh-granite', 0xd3aa99), floodlight: towerLight } },
    { part: p.pale, material: { ...finish('amnh-pale-granite', 0xe4ddcf), ...(D ? {} : { floodlight: ballLight }) } },
    { part: p.tile, material: finish('amnh-tile', 0xb4715f, 0.9) },
    { part: p.copper, material: finish('amnh-copper', 0x8dbcab) },
    { part: p.win, material: PALETTE.window },
    { part: p.glass, material: { ...PALETTE.glass, color: 0x9cc9dc, opacity: 0.22, doubleSided: true } },
  ]
  if (D) list.push(
    { part: p.roof, material: PALETTE.roof },
    { part: p.light, material: finish('amnh-light-granite', 0xf4f0e8) },
    { part: p.sphere, material: { ...finish('amnh-sphere', 0xd6dfe6), floodlight: ballLight } },
    { part: p.gilder, material: finish('amnh-milford-pink', 0xe9e0d8) },
    { part: p.brick, material: finish('amnh-brick', 0xb98573) },
    { part: p.dark, material: finish('amnh-dark-granite', 0x6c6a72) },
  )
  return list
}

const EXTRAS = { bearing: 29, osm: 'way/388436810', height: 53.8 }
if (import.meta.main) {
  const low = spec(false), n = low.reduce((s, { part }) => s + part.triangles, 0)
  const glb = writeGlb(NAME, low, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', ...EXTRAS })
  await Bun.write(new URL(`../models/${ID}.glb`, import.meta.url).pathname, glb)
  console.log(`${ID}.glb: ${n} triangles, ${(glb.length / 1024).toFixed(0)} KiB; ${low.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
  await writeCloser(ID, NAME, spec(true), EXTRAS)
}
