/**
 * Estadio Latinoamericano (Gran Estadio de La Habana, El Cerro; 1946,
 * enlarged 1971), La Habana: the baseball park whose blue concrete
 * grandstand wraps the infield from first base to third under a long
 * cantilevered steel roof, the lower green-seated bleachers round the
 * outfield, the scoreboard in centre field and the tall floodlight towers.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/hav-estadio-latinoamericano.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -82.376252,
 * 23.118027 = area centroid of the grandstand, OSM way/259842696
 * (building=stadium, colour blue, roof lightblue). The field (OSM
 * leisure=stadium way/665673095) is the map's and is not modelled.
 *
 * Plan (OSM): the grandstand is way/259842696, a band from the right-field
 * corner round home plate to the left-field corner; its inner edge is the
 * field side. The outfield bleachers are not mapped as a building: they
 * are drawn inside the stadium's leisure outline (way/665673095), a 20 m
 * band along its outfield edge, from Rayner Bestard's photos; the scoreboard
 * building way/1170427878 ("Pizarra") is drawn as the scoreboard and listed
 * in replaces.
 *
 * Heights, estimated from the photos (no published section found; capacity
 * 55,000): the grandstand's front wall 3 m over the field, its seats rising
 * to 21 m at the back wall, the roof from 24 m at its front edge to 27 m at
 * the back, covering the upper half of the stand behind the infield
 * (Goodgirl's photo); the outfield bleachers 2 m to 10 m; the scoreboard to
 * 20 m on a teal stepped base; six floodlight towers, white tapered
 * A-frames, to 51 m with their lamp banks (2.6 x the scoreboard; Rayner
 * Bestard's photo shows them standing in the bleachers).
 *
 * Elevation: the field is at street level (no photo shows a dug field; the
 * grandstand's street front stands from the pavement, Ibai1984). Mapterhorn
 * here is z12 from a surface model and carries a 10–15 m mound where the
 * grandstand stands; the map fills under the footprint from the ground
 * outside. Elevation 0. Because the stands are a ring round an open field,
 * the field keeps that mound and `terrain.ts check` reports the lowest
 * seat rows buried up to 7 m: the terrain is wrong for the site
 * (docs/evidence.md), and the stands are kept true to the photos.
 *
 * The roof is the dark teal-grey steel of Goodgirl's photo, a deep
 * cantilever over the upper four-fifths of the stand.
 *
 * Colours: the blue structure and the green and blue seats of the photos,
 * pulled to the palette's lightness; the roof's light blue-grey (OSM
 * roof:colour lightblue).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - La Habana - Estadio Latinoamericano.jpg, Goodgirl, CC BY-SA 2.0 de (the
 *    grandstand and its roof from the field)
 *    https://commons.wikimedia.org/wiki/File:La_Habana_-_Estadio_Latinoamericano.jpg
 *  - Latinoamericano01.JPG, Rayner.Bestard, CC BY-SA 3.0 (the outfield
 *    bleachers, scoreboard and light towers from the grandstand)
 *    https://commons.wikimedia.org/wiki/File:Latinoamericano01.JPG
 *  - Estadio latinoamericano, La Habana.jpg, Ibai1984, CC BY-SA 4.0 (the
 *    blue street front with its lettered parapet)
 *    https://commons.wikimedia.org/wiki/File:Estadio_latinoamericano,_La_Habana.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the number and places of the light towers (six drawn); the
 * roof's extent along the arms; the outfield bleachers' depth; the red
 * panels and lettering on the street front are left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE, FLOODLIGHT } from './palette'
import { box, prism, save, type XY } from './atl-flatiron-building'
import { onWall, rectShape } from './atl-tech-tower'

// the grandstand's inner (field) edge and outer edge, right-field corner to left-field corner
const INNER: XY[] = [[93.38, 32.29], [20.71, -13.51], [9.27, -16.47], [1.83, -16.76], [-11.53, -9.8], [-19.43, -1.61], [-23.52, 6.69], [-35.85, 90.61]]
const OUTER: XY[] = [[115.25, 0.97], [31.83, -60.02], [19.64, -62.44], [9.87, -63.46], [-6.05, -60.41], [-22.63, -53.97], [-38.26, -46.04], [-46.83, -40.91], [-53.02, -35.09], [-57.8, -28.04], [-61.4, -19.5], [-78.97, 85.88]]
// the leisure outline's outfield edge, left-field corner round to right-field corner
const FIELD_EDGE: XY[] = [[-78.97, 85.88], [-79.47, 91.93], [-77.55, 100.48], [-72.3, 108.07], [-66.19, 112.14], [-58.43, 115.67], [-19.84, 129.28], [14.24, 141.3], [24.95, 142.64], [36.23, 141.3], [40.88, 139.61], [64.92, 130.86], [74.57, 125.7], [85.5, 117.06], [91.78, 109.24], [115.0, 64.85], [128.99, 36.85], [130.91, 30.55], [131.19, 22.62], [130.03, 17.19], [126.12, 11.22], [115.25, 0.97]]

/** Resample a polyline to n points evenly by arc length. */
function resample(p: XY[], n: number): XY[] {
  const d = [0]
  for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
  const L = d[d.length - 1]
  return Array.from({ length: n }, (_, k) => {
    const s = (L * k) / (n - 1)
    let i = 1
    while (i < p.length - 1 && d[i] < s) i++
    const t = (s - d[i - 1]) / (d[i] - d[i - 1] || 1)
    return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t] as XY
  })
}

const BLUE = { ...finish('latino-blue', 0x86a7cf), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.5) }
const blue = new Part(), seats = new Part(), roof = new Part(), board = new Part(), tower = new Part(), lamp = new Part()
const metal = tower
const lerp2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const v = (p: XY, z: number): V3 => [p[0], p[1], z]

/** A quad wound so its normal points along `dir` (dot product > 0). */
function oq(p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) {
  const u: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w: V3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n: V3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] >= 0) p.quad(a, b, c, d)
  else p.quad(d, c, b, a)
}
const FC: XY = [25, 45] // the field's centre
const toField = (p: XY): V3 => [FC[0] - p[0], FC[1] - p[1], 0]
const fromField = (p: XY): V3 => [p[0] - FC[0], p[1] - FC[1], 0]
const UP: V3 = [0, 0, 1]

/** A raked stand between a front polyline (low) and a back polyline (high): seats, front wall, back wall, ends. */
function stand(front: XY[], back: XY[], zf: number, zb: number, zBackTop: number) {
  const n = front.length
  for (let i = 0; i < n - 1; i++) {
    // the rake in two tiers with a walkway step between
    const m0 = lerp2(front[i], back[i], 0.5), m1 = lerp2(front[i + 1], back[i + 1], 0.5), zm = (zf + zb) / 2
    const tf: V3 = [...toField(m0).slice(0, 2), 0] as V3
    const upf: V3 = [tf[0] * 0.3, tf[1] * 0.3, Math.hypot(tf[0], tf[1])]
    oq(seats, v(front[i], zf), v(m0, zm), v(m1, zm), v(front[i + 1], zf), upf)
    oq(seats, v(m0, zm + 0.6), v(back[i], zb), v(back[i + 1], zb), v(m1, zm + 0.6), upf)
    oq(blue, v(m0, zm), v(m0, zm + 0.6), v(m1, zm + 0.6), v(m1, zm), toField(m0))
    // the front wall (facing the field) and the back wall (facing the street)
    oq(blue, v(front[i], 0), v(front[i], zf), v(front[i + 1], zf), v(front[i + 1], 0), toField(front[i]))
    oq(blue, v(back[i], 0), v(back[i], zBackTop), v(back[i + 1], zBackTop), v(back[i + 1], 0), fromField(back[i]))
    // the parapet over the back row: its top and its inner face
    const bi = lerp2(back[i], front[i], 0.03), bj = lerp2(back[i + 1], front[i + 1], 0.03)
    oq(blue, v(back[i], zBackTop), v(bi, zBackTop), v(bj, zBackTop), v(back[i + 1], zBackTop), UP)
    oq(blue, v(bi, zb), v(bj, zb), v(bj, zBackTop), v(bi, zBackTop), toField(bi))
  }
  for (const i of [0, n - 1]) {
    // the end walls, both faces
    const m = lerp2(front[i], back[i], 0.5), zm = (zf + zb) / 2
    const pts: V3[] = [v(front[i], 0), v(back[i], 0), v(back[i], zBackTop), v(m, zm + 0.6), v(front[i], zf)]
    for (const q of [pts, [...pts].reverse()]) for (let k = 1; k < q.length - 1; k++) blue.tri(q[0], q[k], q[k + 1])
  }
}

// ── the grandstand ──
const N = 26
const GI = resample(INNER, N), GO = resample(OUTER, N)
stand(GI, GO, 3, 21, 22.5)
// the roof over the upper half behind the infield: a thin slab, its columns
{
  const a = 4, b = N - 5
  for (let i = a; i < b; i++) {
    const f0 = lerp2(GI[i], GO[i], 0.22), f1 = lerp2(GI[i + 1], GO[i + 1], 0.22)
    const r0 = lerp2(GI[i], GO[i], 1.0), r1 = lerp2(GI[i + 1], GO[i + 1], 1.0)
    oq(roof, v(f0, 24), v(r0, 27), v(r1, 27), v(f1, 24), UP) // top
    oq(roof, v(f1, 23.4), v(r1, 26.4), v(r0, 26.4), v(f0, 23.4), [0, 0, -1]) // underside
    oq(roof, v(f0, 23.4), v(f0, 24), v(f1, 24), v(f1, 23.4), toField(f0)) // front edge
    if (i % 3 === 0) {
      const c = lerp2(GI[i], GO[i], 0.72)
      box(metal, c[0] - 0.35, c[0] + 0.35, c[1] - 0.35, c[1] + 0.35, 12, 25.4, null, 0)
    }
  }
}

// ── the outfield bleachers: a lower stand along the leisure outline's outfield edge ──
{
  const back = resample(FIELD_EDGE, 30), C: XY = [25, 55]
  const front = back.map((p) => {
    const d = Math.hypot(C[0] - p[0], C[1] - p[1])
    return [p[0] + ((C[0] - p[0]) / d) * 20, p[1] + ((C[1] - p[1]) / d) * 20] as XY
  })
  stand(front, back, 2, 10, 11)
}

// ── the scoreboard in centre field ──
{
  const c: XY = [15.5, 135.9], t: XY = [Math.cos(0.32), -Math.sin(0.32)] // its face turned toward home plate
  const p0: XY = [c[0] - t[0] * 11, c[1] - t[1] * 11], p1: XY = [c[0] + t[0] * 11, c[1] + t[1] * 11], d: XY = [t[1] * 1.6, -t[0] * 1.6]
  const ring: XY[] = [p0, p1, [p1[0] - d[0], p1[1] - d[1]], [p0[0] - d[0], p0[1] - d[1]]]
  const lo = 11, hi = 20
  for (let i = 0; i < 4; i++) {
    const a = ring[i], b = ring[(i + 1) % 4]
    board.quad(v(a, lo), v(b, lo), v(b, hi), v(a, hi))
    board.quad(v(a, hi), v(b, hi), v(b, lo), v(a, lo))
  }
  board.quad(v(ring[0], hi), v(ring[1], hi), v(ring[2], hi), v(ring[3], hi))
  board.quad(v(ring[3], hi), v(ring[2], hi), v(ring[1], hi), v(ring[0], hi))
  // the teal stepped base under the board, its full width
  const base = (k: number, z0: number, z1: number) => {
    const q: XY[] = [[p0[0] + t[0] * k - d[0] * 1.5, p0[1] + t[1] * k - d[1] * 1.5], [p1[0] - t[0] * k - d[0] * 1.5, p1[1] - t[1] * k - d[1] * 1.5], [p1[0] - t[0] * k + d[0] * (0.6 + k * 0.4), p1[1] - t[1] * k + d[1] * (0.6 + k * 0.4)], [p0[0] + t[0] * k + d[0] * (0.6 + k * 0.4), p0[1] + t[1] * k + d[1] * (0.6 + k * 0.4)]]
    const r = q.reduce((acc, p, i) => { const w = q[(i + 1) % 4]; return acc + p[0] * w[1] - w[0] * p[1] }, 0) < 0 ? [...q].reverse() : q
    prism(seats, r, z0, z1, seats, 0.15)
  }
  base(-1, 0, 6); base(0, 6, lo)
}

// ── six floodlight towers: bold white tapered A-frames (two splayed legs with cross braces,
// facing home plate), a wide lamp bank on top; Rayner Bestard's photo: the bank's top about
// 2.6 times the scoreboard's 20 m ──
const HP: XY = [-5, -5]
const tube = (a: V3, b: V3, w: number) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2])
  const u: V3 = [d[0] / L, d[1] / L, d[2] / L]
  const ref: V3 = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const s1: V3 = [u[1] * ref[2] - u[2] * ref[1], u[2] * ref[0] - u[0] * ref[2], u[0] * ref[1] - u[1] * ref[0]]
  const l1 = Math.hypot(...s1), e1: V3 = [s1[0] / l1 * w / 2, s1[1] / l1 * w / 2, s1[2] / l1 * w / 2]
  const e2: V3 = [u[1] * e1[2] - u[2] * e1[1], u[2] * e1[0] - u[0] * e1[2], u[0] * e1[1] - u[1] * e1[0]]
  const sec = (c: V3): V3[] => [[c[0] + e1[0] + e2[0], c[1] + e1[1] + e2[1], c[2] + e1[2] + e2[2]], [c[0] - e1[0] + e2[0], c[1] - e1[1] + e2[1], c[2] - e1[2] + e2[2]], [c[0] - e1[0] - e2[0], c[1] - e1[1] - e2[1], c[2] - e1[2] - e2[2]], [c[0] + e1[0] - e2[0], c[1] + e1[1] - e2[1], c[2] + e1[2] - e2[2]]]
  tower.sweep([sec(a), sec(b)])
}
for (const [x, y] of [[-70, 60], [-45, 122], [20, 140], [80, 120], [118, 50], [100, -8]] as XY[]) {
  const dx = HP[0] - x, dy = HP[1] - y, dl = Math.hypot(dx, dy), t: XY = [-dy / dl, dx / dl] // across the face
  const P = (s: number, z: number): V3 => [x + t[0] * s, y + t[1] * s, z]
  tube(P(-6, 0), P(-2.2, 44), 1.3)
  tube(P(6, 0), P(2.2, 44), 1.3)
  for (const z of [12, 24, 35]) { const w = 6 - (3.8 * z) / 44; tube(P(-w, z), P(w, z), 0.9) }
  tube(P(-5.2, 6), P(3.6, 30), 0.7)
  // the lamp bank: a wide frame facing home plate
  const n: XY = [dx / dl, dy / dl], hb = 6.5, hd = 0.9
  const ring: XY[] = [[x + t[0] * -hb - n[0] * hd, y + t[1] * -hb - n[1] * hd], [x + t[0] * hb - n[0] * hd, y + t[1] * hb - n[1] * hd], [x + t[0] * hb + n[0] * hd, y + t[1] * hb + n[1] * hd], [x + t[0] * -hb + n[0] * hd, y + t[1] * -hb + n[1] * hd]]
  const r = ring.reduce((acc, p, i) => { const q = ring[(i + 1) % 4]; return acc + p[0] * q[1] - q[0] * p[1] }, 0) < 0 ? [...ring].reverse() : ring
  prism(tower, r, 43, 51, tower, 0.15, true)
  const fa = ring[2], fb = ring[3] // the face toward home plate (outside to the right of fa→fb?)
  const face = (r === ring ? [ring[2], ring[3]] : [ring[3], ring[2]]) as [XY, XY]
  void fa; void fb
  onWall(lamp, face[0], face[1], rectShape(0.8, 2 * hb - 0.8, 44, 50), 0.06)
}

await save('hav-estadio-latinoamericano', 'Estadio Latinoamericano', [
  { part: blue, material: BLUE },
  { part: seats, material: finish('latino-seats', 0x8fc0a6) },
  { part: roof, material: finish('latino-roof', 0x6f8885) },
  { part: board, material: finish('latino-board', 0x4a4f57) },
  { part: tower, material: { ...PALETTE.trim, floodlight: () => 0.3 } },
  { part: lamp, material: FLOODLIGHT },
], { height: 51, anchor: [23.118027, -82.376252], bearing: 0 }, 5000)
