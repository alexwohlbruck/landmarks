/**
 * Florianturm, Dortmund (1958-59, Will Schwarz): the television tower of the
 * Westfalenpark, a tapering concrete shaft with a restaurant pod, an upper
 * pod for the transmitters, a crown of antennas and a red and white mast,
 * standing in a low round building. Low and detail models.
 *
 * Frame while drawing: x east, y north, z up, metres; bearing 0. Origin
 * 7.4765885 E 51.4966201 N, the axis of the shaft. Heights in the code are over
 * the park ground (118.5 m above sea level); y = 0 is 118.0 m, 0.5 m lower, the
 * lowest map terrain under the building.
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/24610663 (outline), parts way/1153063938 to
 *    1153063947.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - German Wikipedia, "Florianturm": 208.56 m since the antenna was changed on
 *    7 September 2004 (219.3 m when built); shaft to 129.75 m, revolving
 *    restaurant 137.54 m, decks 141.88 and 144.7 m.
 *    https://de.wikipedia.org/wiki/Florianturm
 *  - Wikimedia Commons photos:
 *  - Dortmund - Florianturm (Phoenixpark) 02 ies.jpg — Frank Vincentz, CC BY-SA 3.0, 2013-11-16
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Florianturm_(Phoenixpark)_02_ies.jpg
 *  - Turmkorb Florianturm Dortmund.jpg — Frank Escher, CC BY-SA 4.0, 2019-06-16
 *    https://commons.wikimedia.org/wiki/File:Turmkorb_Florianturm_Dortmund.jpg
 *  - Dortmund Florianturm 2.jpg — Zairon, CC BY-SA 4.0, 2016-05-28
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Florianturm_2.jpg
 *  - Dortmund Florianturm 1.jpg — Zairon, CC BY-SA 4.0, 2016-05-28
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Florianturm_1.jpg
 *  - Floriantum Turmkopf.jpg — Matthias Nonnenmacher, CC BY-SA 4.0, 2015-10-11
 *    https://commons.wikimedia.org/wiki/File:Floriantum_Turmkopf.jpg
 *  - Florianturm Aussichtsebene Okt2015.jpg — Matthias Nonnenmacher, CC BY-SA 4.0, 2015-10-11
 *    https://commons.wikimedia.org/wiki/File:Florianturm_Aussichtsebene_Okt2015.jpg
 *  - Florianturm mit Zedern Okt2015.jpg — Matthias Nonnenmacher, CC BY-SA 4.0, 2015-10-11
 *    https://commons.wikimedia.org/wiki/File:Florianturm_mit_Zedern_Okt2015.jpg
 *  - Florianturm Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015-09-10
 *    https://commons.wikimedia.org/wiki/File:Florianturm_Dortmund.jpg
 *  - Blick auf den Florianturm.jpg — SerapioN, CC BY-SA 4.0, 2016-09-23
 *    https://commons.wikimedia.org/wiki/File:Blick_auf_den_Florianturm.jpg
 *  - Blick vom Florianturm.jpg — SerapioN, CC BY-SA 4.0, 2016-09-23
 *    https://commons.wikimedia.org/wiki/File:Blick_vom_Florianturm.jpg
 *  - Florian Spitze IMG 3612.jpg — Mbdortmund, CC BY-SA 2.5, 2007-03-15
 *    https://commons.wikimedia.org/wiki/File:Florian_Spitze_IMG_3612.jpg
 *  - Florianturm IMG 3625.jpg — Mbdortmund, CC BY-SA 3.0, 2007-03-15
 *    https://commons.wikimedia.org/wiki/File:Florianturm_IMG_3625.jpg
 *  - Florianturm.jpg — Wladyslaw, CC BY-SA 3.0, Autumn 2004
 *    https://commons.wikimedia.org/wiki/File:Florianturm.jpg
 *  - NRW, Dortmund - Fernsehturm Florian 07.jpg — Островский Александр, Киев, CC BY-SA 3.0, 2009-09-19
 *    https://commons.wikimedia.org/wiki/File:NRW,_Dortmund_-_Fernsehturm_Florian_07.jpg
 *  - Dortmund Florianturm nachts IMGP8456.jpg — Smial, CC BY-SA 2.0 de, 21 June 2007
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Florianturm_nachts_IMGP8456.jpg
 *  - Florianturm bei Nacht.jpg — Flofeld, CC BY 3.0, 2010-08-15
 *    https://commons.wikimedia.org/wiki/File:Florianturm_bei_Nacht.jpg
 *  - Florianturm (4995634034).jpg — Riessdo from Dortmund-Husen, CC BY 2.0, 2010-09-04
 *    https://commons.wikimedia.org/wiki/File:Florianturm_(4995634034).jpg
 *  - Florianturm-Dortmund von-Halde-Gotthelf Oktober-2013.JPG — Matthias Nonnenmacher, CC BY-SA 4.0, 2013-10-18
 *    https://commons.wikimedia.org/wiki/File:Florianturm-Dortmund_von-Halde-Gotthelf_Oktober-2013.JPG
 *  - Westfalenpark mit Florianturm.jpg — G. Rieß, CC BY-SA 3.0, 2004-10-03
 *    https://commons.wikimedia.org/wiki/File:Westfalenpark_mit_Florianturm.jpg
 *  - GER Dortmund Westfalenpark 001.jpg — -wuppertaler, CC BY-SA 4.0, 2019-07-07
 *    https://commons.wikimedia.org/wiki/File:GER_Dortmund_Westfalenpark_001.jpg
 *  - Florianturm, Dortmund, Germany, 1959.jpg — Walter Koch, CC BY-SA 4.0, photo of 1959
 *    https://commons.wikimedia.org/wiki/File:Florianturm,_Dortmund,_Germany,_1959.jpg
 *
 * Measured
 *  - Mast top: 209.5 m over the park in the surface model (328.0 m above sea
 *    level). The published 208.56 m counts from the tower's own zero, about
 *    0.85 m above the park; both give the same top.
 *  - Shaft taper, pods, balcony, hoops, crown and all mast sections from the
 *    sharpest photo (Frank Vincentz, 2013, 11.6 pixels a metre), tied
 *    to the upper pod's roof in the surface model, 159.5 m.
 *  - Roof levels of the foot building from the surface model, plans from OSM and
 *    the orthophoto.
 * Counted: 40 facets and windows of the restaurant pod, 14 windows in two rows
 *    on the upper pod.
 * Estimated: positions and bearings of dishes, yagi antennas and dipoles, three
 *    of the four small shaft windows (the one at 60 m on the north is a guess),
 *    glazing under the canopy, depth of reveals.
 * Not seen in any photo: north, north-east and east walls of the foot
 *    building; kept plain.
 * Simplified in low: 24-sided shaft, 20-sided pod, mast tube 1.0 m instead of
 *    0.78 m in radius so that it does not flicker.
 * Left out: advertising wrap, white shaft band and bungee arm (gone since
 *    the renovation of 2011-12), a red bracket frame at the crown, the
 *    sheds way/1097142871 and way/529377356 and the kiosk way/128309573.
 *
 * Night: the hollow between the pods is floodlit (photos of 21 June 2007 and
 *    15 August 2010; the lamps are still there in 2015) and red beacons
 *    stand at the mast foot and on the shaft. Coloured event light is left out.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, block, box, face, flat, panel, poly, reveal, roofed, wall, type Face, type Rect, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

const ID = 'dortmund-florianturm'
/** Heights below are over the park ground, 118.5 m above sea level; y = 0 is 118.0 m. */
const G = 0.5
const TAU = Math.PI * 2
const rad = (d: number) => (d * Math.PI) / 180

// ===== Round solids ==========================================================
/** Directions of a ring's corners, counter-clockwise from above. */
const ring = (n: number, off = 0): number[] => Array.from({ length: n }, (_: unknown, i: number) => off + (TAU * i) / n)
const on = (a: number, r: number, z: number): V3 => [Math.cos(a) * r, Math.sin(a) * r, z + G]
type RZ = [number, number]
/** One band of a turned solid; the outside lies to the right of the way from p to q. */
function band(part: Part, A: number[], p: RZ, q: RZ, flatFaces = false, only?: (k: number) => boolean) {
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nr = (q[1] - p[1]) / l, nz = -(q[0] - p[0]) / l
  A.forEach((a: number, k: number) => {
    if (only && !only(k)) return
    const b = k + 1 < A.length ? A[k + 1] : A[0] + TAU, m = (a + b) / 2
    const N = (t: number): V3 => [Math.cos(flatFaces ? m : t) * nr, Math.sin(flatFaces ? m : t) * nr, nz]
    const P0 = on(a, p[0], p[1]), P1 = on(b, p[0], p[1]), Q1 = on(b, q[0], q[1]), Q0 = on(a, q[0], q[1])
    if (p[0] > 1e-6) part.tri(P0, P1, Q1, undefined, undefined, undefined, [N(a), N(b), N(b)])
    if (q[0] > 1e-6) part.tri(P0, Q1, Q0, undefined, undefined, undefined, [N(a), N(b), N(a)])
  })
}
const lathe = (part: Part, A: number[], prof: RZ[], flatFaces = false) => { for (let i = 0; i + 1 < prof.length; i++) band(part, A, prof[i], prof[i + 1], flatFaces) }
/** A closed hoop of rectangular section. */
const hoop = (part: Part, A: number[], r0: number, r1: number, z0: number, z1: number) => lathe(part, A, [[r0, z0], [r1, z0], [r1, z1], [r0, z1], [r0, z0]])
/** A row of windows set back into a round or many-sided wall; facets where `has` is false stay wall. */
function windowRow(wallP: Part, glass: Part, A: number[], p: RZ, q: RZ, t0: number, t1: number, depth: number, flatFaces: boolean, has: (k: number) => boolean) {
  band(wallP, A, p, q, flatFaces, (k: number) => !has(k))
  A.forEach((a: number, k: number) => {
    if (!has(k)) return
    const b = k + 1 < A.length ? A[k + 1] : A[0] + TAU, m = (a + b) / 2, out: V3 = [Math.cos(m), Math.sin(m), 0], side: V3 = [-out[1], out[0], 0]
    const at = (t: number, d: number, top: boolean): V3 => {
      const [r, z] = top ? q : p, u = on(a, r, z), v = on(b, r, z)
      return [u[0] + (v[0] - u[0]) * t - out[0] * d, u[1] + (v[1] - u[1]) * t - out[1] * d, z + G]
    }
    for (const [s0, s1] of [[0, t0], [t1, 1]]) if (s1 - s0 > 1e-3) poly(wallP, [at(s0, 0, false), at(s1, 0, false), at(s1, 0, true), at(s0, 0, true)], out)
    poly(glass, [at(t0, depth, false), at(t1, depth, false), at(t1, depth, true), at(t0, depth, true)], out)
    poly(wallP, [at(t0, 0, false), at(t0, depth, false), at(t0, depth, true), at(t0, 0, true)], side)
    poly(wallP, [at(t1, 0, false), at(t1, depth, false), at(t1, depth, true), at(t1, 0, true)], [-side[0], -side[1], 0])
    poly(wallP, [at(t0, 0, false), at(t1, 0, false), at(t1, depth, false), at(t0, depth, false)], [0, 0, 1])
    poly(wallP, [at(t0, 0, true), at(t1, 0, true), at(t1, depth, true), at(t0, depth, true)], [0, 0, -1])
  })
}
/** A wall plane square to the direction `a`, `r` out from the axis; s = 0 in its middle. */
const facing = (a: number, r: number): Face => {
  const c = Math.cos(a), s = Math.sin(a)
  return face([c * r, s * r], [c * r - s, s * r + c])
}
const bead = (part: Part, c: V3, s: number) => {
  const [x, y, z] = c, e: V3[] = [[x + s, y, z], [x, y + s, z], [x - s, y, z], [x, y - s, z]]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; part.tri(e[i], e[j], [x, y, z + s]); part.tri(e[j], e[i], [x, y, z - s]) }
}
/** A drum-shaped dish facing direction `a`. */
function dish(part: Part, back: Part, c: V3, a: number, r: number, depth: number, n = 12) {
  const o: V3 = [Math.cos(a), Math.sin(a), 0], s: V3 = [-o[1], o[0], 0]
  const P = (k: number, d: number, q: number): V3 => { const t = (TAU * k) / n, u = Math.cos(t) * q, v = Math.sin(t) * q; return [c[0] + s[0] * u + o[0] * d, c[1] + s[1] * u + o[1] * d, c[2] + v] }
  poly(part, Array.from({ length: n }, (_: unknown, k: number) => P(k, depth / 2, r)), o)
  poly(back, Array.from({ length: n }, (_: unknown, k: number) => P(k, -depth / 2, r * 0.8)), [-o[0], -o[1], 0])
  for (let k = 0; k < n; k++) { const t = (TAU * (k + 0.5)) / n; poly(back, [P(k, -depth / 2, r * 0.8), P(k + 1, -depth / 2, r * 0.8), P(k + 1, depth / 2, r), P(k, depth / 2, r)], [s[0] * Math.cos(t), s[1] * Math.cos(t), Math.sin(t)]) }
}

// ===== Plan of the foot building =============================================
/** OSM way/24610663 about the shaft's axis (x east, y north). */
const OSM: XY[] = [[-18.58, -17.78], [-14.1, -21.33], [-10.73, -23.04], [-7.25, -24.26], [-4.37, -24.78], [-1.18, -25.01], [2.57, -24.93], [7.2, -23.74], [10.42, -22.58], [13.76, -20.7], [16.93, -18.33], [13.58, -14.19], [15.67, -11.36], [17.26, -8.27], [18.9, -4.29], [19.42, -0.58], [19.86, 3.13], [19.71, 7.61], [18.83, 11.88], [17.05, 15.28], [15.03, 17.92], [12.41, 20.39], [9.45, 22.72], [6.03, 24.4], [4.99, 22.38], [0.5, 23.77], [-2.88, 24.48], [-6.39, 24.42], [-9.64, 24.05], [-14.45, 22.54], [-17.79, 20.81], [-20.73, 18.72], [-22.97, 16.32], [-25.48, 12.91], [-28.02, 7.61], [-28.66, 4.69], [-28.8, 2.63], [-29.6, 2.59], [-29.79, -0.66], [-29.4, -3.96], [-28.19, -7.45], [-26.69, -10.67], [-25.02, -13.6], [-18.07, -9.5], [-14.92, -13.49]]
const run = (a: number, b: number): XY[] => OSM.slice(a, b + 1)
/** A point read off the orthophoto (0.1 m pixels, grid north up), turned to true north about the axis. */
const D = (px: number, py: number): XY => { const x = (px - 500) / 10, y = (500 - py) / 10, c = Math.cos(rad(1.2)), s = Math.sin(rad(1.2)); return [x * c - y * s + 0.1, x * s + y * c] }

/** Radius of the shaft: a straight taper. */
const shaftR = (z: number) => 2.76 + (130.45 - z) * 0.0243

export function build(detail: boolean) {
  const conc = new Part(), pale = new Part(), grey = new Part(), win = new Part(), red = new Part(), neon = new Part()
  const A = ring(detail ? 48 : 24), B = ring(detail ? 32 : 16)

  // ----- foot building ----------------------------------------------------------
  {
    const T = { north: 8.7, east: 6.3, plant: 7.1, slot: 4.0, west: 5.0, pav: 3.8, hall: 5.3, canopy: 2.95, court: 3.2 }
    const h = (z: number) => z + G
    const rd = (p: XY[], top: number, skip: number[] = []) => roofed(pale, grey, p, 0, h(top), { h: 0.35, w: detail ? 0.45 : 0.6, skip })
    rd([D(216, 446), D(440, 450), D(551, 460), ...run(24, 34)], T.north)
    rd([D(546, 408), OSM[17], ...run(18, 23), D(546, 262)], T.plant)
    rd([D(546, 470), OSM[16], [19.72, 7.5], D(546, 400)], T.slot)
    rd([D(556, 545), ...run(12, 16), D(540, 464)], T.east)
    rd([D(222, 440), OSM[36], D(290, 478), OSM[43], D(437, 527), D(470, 500), D(450, 440)], T.west)
    rd([OSM[43], OSM[44], OSM[11], OSM[12], D(565, 525), D(430, 510)], T.court)
    // the pavilion on the south-west: dark glazing between white piers
    const pav: XY[] = [...run(37, 43), D(310, 474)]
    rd(pav, T.pav, [0, 1, 2, 3, 4, 5])
    for (let i = 0; i < 6; i++) {
      const F = face(pav[i], pav[i + 1]), hole: Rect[] = i < 5 ? [{ s0: 0.4, s1: F.L - 0.4, z0: h(0.15), z1: h(2.85) }] : [{ s0: F.L - 2.0, s1: F.L - 0.8, z0: h(0.05), z1: h(2.3) }]
      wall(pale, F, 0, F.L, 0, h(T.pav), hole)
      for (const r of hole) {
        reveal(pale, F, r, -0.4, 0); panel(win, F, r, -0.4)
        if (detail && i < 5) { box(pale, F, F.L / 2 - 0.06, F.L / 2 + 0.06, r.z0, r.z1, -0.4, -0.28, 'tb'); box(grey, F, r.s0, r.s1, h(0.7), h(0.8), -0.4, -0.3, 'lr') }
      }
    }
    // the hall towards the terrace, with a strip of windows over the canopy
    const hall: XY[] = [D(342, 640), D(390, 668), D(450, 692), D(510, 698), D(560, 691), D(600, 676), D(636, 646), D(612, 614), D(560, 594), D(500, 589), D(440, 593), D(380, 606)]
    rd(hall, T.hall, [0, 1, 2, 3, 4, 5])
    for (let i = 0; i < 6; i++) {
      const F = face(hall[i], hall[i + 1]), n = detail ? 2 : 1, holes = Array.from({ length: n }, (_: unknown, k: number): Rect => ({ s0: 0.25 + (k * (F.L - 0.25)) / n, s1: ((k + 1) * (F.L - 0.25)) / n, z0: h(3.4), z1: h(4.45) }))
      wall(pale, F, 0, F.L, 0, h(T.hall), holes)
      for (const r of holes) { reveal(pale, F, r, -0.2, 0); panel(win, F, r, -0.2) }
    }
    // the canopy: a slab on white posts, glazed front set back under it
    const lip = run(0, 10), k = 22.7 / 25
    const front: XY[] = [...lip.map((p: XY): XY => [p[0] * k, p[1] * k]), OSM[11], OSM[44]]
    front.forEach((p: XY, i: number) => {
      const F = face(p, front[(i + 1) % front.length])
      if (i > 9) { panel(pale, F, { s0: 0, s1: F.L, z0: 0, z1: h(2.5) }, 0); return }
      const r: Rect = { s0: 0.12, s1: F.L - 0.12, z0: h(0.25), z1: h(2.5) }
      wall(pale, F, 0, F.L, 0, h(2.5), [r]); reveal(pale, F, r, -0.15, 0); panel(win, F, r, -0.15)
      if (detail) box(pale, F, F.L / 2 - 0.05, F.L / 2 + 0.05, r.z0, r.z1, -0.15, -0.03, 'tb')
    })
    const slab: XY[] = [...lip, OSM[11], OSM[44]]
    slab.forEach((p: XY, i: number) => { const F = face(p, slab[(i + 1) % slab.length]); panel(pale, F, { s0: 0, s1: F.L, z0: h(2.5), z1: h(T.canopy) }, 0) })
    flat(grey, slab, h(T.canopy)); flat(pale, slab, h(2.5), false)
    lip.forEach((p: XY, i: number) => {
      if (!detail && i % 2) return
      const a = Math.atan2(p[1], p[0]) + (i === 0 ? 0.025 : i === 10 ? -0.025 : 0), F = facing(a, 24.4), w = detail ? 0.13 : 0.2
      box(pale, F, -w, w, 0, h(2.5), -w * 2, 0, 'tbK')
      box(pale, F, -w, w, 0, h(2.5), -w * 2, -w * 2, 'ftblr' + 'K')
    })
    // roof plant, rooflights
    const bx = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, p = pale) => {
      const q = [D(x0, y1), D(x1, y1), D(x1, y0), D(x0, y0)]
      q.forEach((a: XY, i: number) => panel(p, face(a, q[(i + 1) % 4]), { s0: 0, s1: face(a, q[(i + 1) % 4]).L, z0: h(z0), z1: h(z1) }, 0))
      flat(p, q, h(z1))
    }
    bx(562, 350, 645, 376, T.plant - 0.4, T.plant + 0.9)
    if (detail) {
      for (const [x0, y0, x1, y1, t] of [[560, 292, 612, 300, 0.5], [560, 306, 606, 313, 0.5], [560, 322, 610, 329, 0.5], [572, 384, 634, 398, 0.7], [648, 356, 662, 372, 0.6]]) bx(x0, y0, x1, y1, T.plant - 0.4, T.plant + t)
      for (let i = 0; i < 9; i++) bx(248 + i * 20.5, 456, 259 + i * 20.5, 467, T.west - 0.4, T.west + 0.25)
      for (let i = 0; i < 9; i++) { const F = face(D(560 + i * 14.5, 455), D(560 + i * 14.5, 419)); box(grey, F, 0, F.L, h(T.slot - 0.36), h(T.slot + 0.05), -0.18, 0, 'bK'); box(grey, F, 0, F.L, h(T.slot - 0.36), h(T.slot + 0.05), -0.18, -0.18, 'ftblrK') }
      for (const [x, y] of [[227, 497], [250, 498], [274, 498], [248, 542], [247, 592], [266, 582], [287, 577]]) {
        const c = D(x, y), n = 12, L: RZ[] = [[0.8, T.pav - 0.4], [0.8, T.pav + 0.05], [0.62, T.pav + 0.32], [0.33, T.pav + 0.48], [0, T.pav + 0.53]], dome = new Part()
        lathe(dome, ring(n), L)
        for (let i = 0; i < dome.pos.length; i += 9) {
          const v = (j: number): V3 => [dome.pos[i + j] + c[0], -dome.pos[i + j + 2] + c[1], dome.pos[i + j + 1]], m = (j: number): V3 => [dome.nrm[i + j], -dome.nrm[i + j + 2], dome.nrm[i + j + 1]]
          pale.tri(v(0), v(3), v(6), undefined, undefined, undefined, [m(0), m(3), m(6)])
        }
      }
    }
  }

  // ----- shaft --------------------------------------------------------------------
  lathe(conc, A, [[shaftR(-G), -G], [shaftR(65), 65], [shaftR(131), 131]])
  lathe(conc, A, [[2.78, 142.4], [2.78, 149.2]]) // between the two pods
  for (const z of [38.7, 69.5, 99.8]) for (let i = 0; i < (detail ? 6 : 3); i++) bead(neon, on(rad(-98 + i * (detail ? 60 : 120)), shaftR(z) + 0.12, z), detail ? 0.22 : 0.4)
  if (detail) {
    // small openings in the shaft
    for (const [a, z, w, t] of [[-80, 88.2, 0.35, 1.35], [-84, 30.2, 0.35, 1.35], [-60, 33, 0.25, 0.5], [100, 60, 0.35, 1.35]]) {
      const F = facing(rad(a), shaftR(z + t) - 0.02), o = shaftR(z) - shaftR(z + t) + 0.1
      box(pale, F, -w - 0.12, w + 0.12, z + G - 0.12, z + t + G + 0.12, -0.2, o)
      panel(win, F, { s0: -w, s1: w, z0: z + G, z1: z + t + G }, o + 0.06)
    }
  }

  // ----- restaurant pod: a 40-sided drum opening upwards ----------------------------
  {
    const n = detail ? 40 : 20, R = ring(n, rad(-90)), k = 1 / Math.cos(Math.PI / n), f = (r: number, z: number): RZ => [r * k, z]
    const all = () => true
    lathe(grey, R, [f(2.6, 130.4), f(2.85, 130.45), f(5.2, 131.6), f(6.85, 132.2)], true)
    lathe(grey, R, [f(6.85, 132.2), f(7.2, 132.65)], true)
    lathe(pale, R, [f(7.2, 132.65), f(7.41, 134.45)], true)
    const d = detail ? 0.2 : 0.15, p0 = 0.24, p1 = 0.76
    windowRow(pale, win, R, f(7.41, 134.45), f(7.5, detail ? 135.2 : 135.3), detail ? p0 : 0.14, detail ? p1 : 0.86, d, true, all)
    lathe(detail ? grey : pale, R, detail ? [f(7.5, 135.2), f(7.66, 135.24), f(7.66, 135.42), f(7.52, 135.5)] : [f(7.5, 135.3), f(7.52, 135.5)], true)
    lathe(pale, R, [f(7.52, 135.5), f(7.69, 138.2)], true)
    windowRow(pale, win, R, f(7.69, 138.2), f(7.77, 139.95), detail ? 0.18 : 0.1, detail ? 0.82 : 0.9, d, true, all)
    lathe(detail ? grey : pale, R, detail ? [f(7.77, 139.95), f(7.95, 140.0), f(7.95, 140.2), f(7.8, 140.28)] : [f(7.77, 139.95), f(7.8, 140.28)], true)
    lathe(pale, R, [f(7.8, 140.28), f(7.95, 143.25), f(7.7, 143.3), f(7.6, 142.75)], true)
    lathe(grey, R, [f(7.6, 142.75), f(4.35, 142.75)], true)
    if (detail) { // joints of the panels
      for (const [r, z] of [[7.6, 136.85], [7.88, 141.8]] as RZ[]) lathe(grey, R, [f(r - 0.02, z - 0.04), f(r + 0.05, z - 0.04), f(r + 0.05, z + 0.04), f(r - 0.02, z + 0.04)], true)
    }
    // upper lookout on its own drum, with the open deck below it
    lathe(grey, B, [[4.6, 142.7], [4.6, 144.2], [5.0, 144.3], [5.0, 144.55], [2.7, 144.55]])
    if (detail) {
      const m = 40
      hoop(pale, ring(m), 4.84, 4.92, 145.58, 145.68); hoop(pale, ring(m), 4.85, 4.91, 145.05, 145.11)
      for (let i = 0; i < m; i++) bar(pale, on((TAU * i) / m, 4.88, 144.5), on((TAU * i) / m, 4.88, 145.62), 0.07, false)
      // outer railing: posts curving inwards, two rails
      hoop(pale, R, 7.72, 7.8, 143.85, 143.92); hoop(pale, R, 7.4, 7.48, 144.55, 144.63)
      R.forEach((a: number, i: number) => {
        bar(pale, on(a, 7.8, 143.2), on(a, 7.76, 143.9), 0.09, false); bar(pale, on(a, 7.76, 143.88), on(a, 7.44, 144.62), 0.09)
        if (i % 5 === 2) { const F = facing(a, 7.5); bar(grey, on(a, 7.42, 144.5), on(a, 7.42, 145.15), 0.09, false); box(grey, F, -0.32, 0.32, 145.1 + G, 145.42 + G, -0.35, 0.1, 'K') }
      })
    } else {
      lathe(pale, B, [[4.85, 144.5], [4.85, 145.5], [4.65, 145.5], [4.65, 144.5]])
    }
    for (const [a, z, r] of detail ? [[-150, 147.4, 0.55], [-35, 146.6, 0.35], [70, 147.0, 0.35]] : []) {
      dish(pale, grey, on(rad(a), 3.6, z), rad(a), r, 0.35); bar(grey, on(rad(a), 2.7, z), on(rad(a), 3.5, z), 0.12, false)
    }
  }

  // ----- upper pod: a round drum with two rows of small windows in deep reveals ------
  {
    const bays = 14, step = TAU / bays, half = rad(5.8), a0 = rad(-88) - half, S: number[] = []
    for (let i = 0; i < bays; i++) { S.push(a0 + i * step, a0 + i * step + 2 * half); if (detail) S.push(a0 + i * step + half + step / 2) }
    const per = detail ? 3 : 2, has = (k: number) => k % per === 0, r = 6.92, d = detail ? 0.45 : 0.2
    lathe(grey, S, [[2.7, 148.65], [4.95, 149.9], [6.6, 150.65], [r, 151.05], [r, 152.95]])
    windowRow(grey, win, S, [r, 152.95], [r, 154.15], 0, 1, d, false, has)
    band(grey, S, [r, 154.15], [r, 156.75])
    windowRow(grey, win, S, [r, 156.75], [r, 157.95], 0, 1, d, false, has)
    lathe(grey, S, [[r, 157.95], [r, 159.5], [r - 0.35, 159.5], [r - 0.35, 159.2], [2.6, 159.2]])
    if (detail) for (let i = 0; i < bays; i++) {
      const a = a0 + half + i * step, F = facing(a, r - 0.02)
      for (const [z, w, t] of [[158.35, 0.72, 0.32], [155.6, 0.72, 0.32], [152.5, 0.55, 0.22]]) { box(pale, F, -w, w, z + G, z + t + G, -0.2, 0.1) }
      // seams of the metal cladding
      for (const o of [0.32, 0.5, 0.68]) { const q = a + o * step, H = facing(q, r - 0.06); box(grey, H, -0.05, 0.05, 151.05 + G, 159.5 + G, -0.1, 0.13) }
      // frame of the panes
      const H = facing(a, r * Math.cos(half) - d)
      for (const z of [152.95, 156.75]) { box(pale, H, -0.7, 0.7, z + G, z + 0.1 + G, 0, 0.09, 'lrb'); box(pale, H, -0.7, 0.7, z + 1.1 + G, z + 1.2 + G, 0, 0.09, 'lrt'); for (const s of [-1, 1]) box(pale, H, Math.min(s * 0.7, s * 0.6), Math.max(s * 0.7, s * 0.6), z + 0.1 + G, z + 1.1 + G, 0, 0.09, 'tb') }
    }
    if (detail) for (const [a, h0] of [[-100, 162.0], [-20, 161.6], [80, 162.2], [165, 161.4]]) {
      // antenna posts on the roof with their dishes
      const p = on(rad(a), 5.9, 159.15); bar(grey, p, [p[0], p[1], h0 + G], 0.2)
      const F = facing(rad(a), 6.1)
      for (const [s, z] of [[-0.55, h0 - 1.5], [0.55, h0 - 1.7], [-0.55, h0 - 0.7], [0.55, h0 - 0.6]]) { const c = F.P(s, z + G, 0.1); dish(pale, grey, c, rad(a), 0.33, 0.25, 10); bar(grey, F.P(0, z + G, -0.2), F.P(s, z + G, 0), 0.08, false) }
    }
  }

  // ----- stem over the upper pod: balcony, three hoops, crown of panel antennas ----------
  {
    lathe(pale, B, [[2.72, 159.1], [2.72, 170.6]])
    lathe(grey, A, [[2.6, 162.3], [4.6, 162.75], [5.0, 162.85]]); lathe(pale, A, [[5.0, 162.85], [5.0, 163.2]]); lathe(grey, A, [[5.0, 163.2], [2.6, 163.2]])
    if (detail) {
      const m = 48
      hoop(pale, ring(m), 4.88, 4.97, 164.3, 164.4); hoop(pale, ring(m), 4.89, 4.95, 163.4, 163.46)
      for (let i = 0; i < m; i++) bar(pale, on((TAU * i) / m, 4.92, 163.15), on((TAU * i) / m, 4.92, 164.35), i % 4 ? 0.055 : 0.12, false)
    } else lathe(pale, A, [[4.98, 163.15], [4.98, 164.3], [4.78, 164.3], [4.78, 163.15]])
    for (const z of [165.9, 167.2, 168.5]) {
      if (detail) {
        hoop(grey, ring(24), 3.12, 3.28, z, z + 0.16)
        for (let i = 0; i < 8; i++) bar(grey, on((TAU * i) / 8, 2.68, z + 0.08), on((TAU * i) / 8, 3.15, z + 0.08), 0.1, false)
      } else lathe(grey, B, [[2.65, z - 0.1], [3.2, z - 0.1], [3.2, z + 0.25], [2.65, z + 0.25]])
    }
    lathe(grey, B, [[2.6, 169.8], [3.4, 170.3], [3.4, 170.9], [2.6, 170.9]])
    lathe(pale, B, [[2.85, 170.85], [2.85, 172.5]]); lathe(grey, B, [[2.85, 172.5], [1.9, 172.7], [1.9, 173.2], [0, 173.2]])
    const m = detail ? 18 : 12
    for (let i = 0; i < m; i++) {
      const F = facing((TAU * i) / m, 3.7), w = detail ? 0.3 : 0.5
      box(pale, F, -w, w, (detail ? 171 : 170.7) + G, 173.2 + G, -0.25, 0, 'K')
      if (detail) { bar(grey, F.P(0, 171.4 + G, -0.2), F.P(0, 171.4 + G, -0.9), 0.12, false); bar(grey, F.P(0, 172.3 + G, -0.2), F.P(0, 172.3 + G, -0.9), 0.12, false); bar(grey, F.P(0, 170.6 + G, -0.32), F.P(0, 172.9 + G, -0.32), 0.12, false) }
      else box(grey, F, -0.25, 0.25, 170.8 + G, 171.6 + G, -0.95, -0.2, 'fK')
    }
  }

  // ----- lattice section ------------------------------------------------------------------
  {
    const z0 = 173.1, zc = 181.3, z1 = 185.8, n = detail ? 8 : 4, rr = detail ? 1.3 : 1.15, w = detail ? 0.2 : 0.42
    // solid core: red below, pale above
    lathe(red, ring(8), [[detail ? 0.62 : 0.8, z0], [detail ? 0.62 : 0.8, zc]]); lathe(pale, ring(8), [[detail ? 0.62 : 0.8, zc], [detail ? 0.62 : 0.8, z1]])
    for (let i = 0; i < n; i++) {
      const a = (TAU * (i + 0.5)) / n
      bar(red, on(a, rr, z0), on(a, rr, zc), w, false); bar(detail ? grey : pale, on(a, rr, zc), on(a, rr, detail ? 185.3 : z1), w)
    }
    const levels = detail ? [175.3, 177.8, 180.3, 184.2] : [180.6]
    for (const z of levels) {
      const p = z > zc ? grey : red
      for (let i = 0; i < n; i++) { const a = (TAU * (i + 0.5)) / n; bar(p, on(a, rr, z), on(a + TAU / n, rr, z), detail ? 0.14 : 0.35, false); if (detail) bar(p, on(a, 0.55, z), on(a, rr, z), 0.12, false) }
    }
    if (detail) {
      for (const [a0, b0] of [[173.2, 175.3], [175.3, 177.8], [177.8, 180.3]]) for (let i = 0; i < n; i += 1) { const a = (TAU * (i + 0.5)) / n; bar(red, on(a, rr, i % 2 ? a0 : b0), on(a + TAU / n, rr, i % 2 ? b0 : a0), 0.1, false) }
      // ladder up the south side
      for (const s of [-0.22, 0.22]) { const F = facing(rad(-90), 0.95); bar(pale, F.P(s, z0 + G, 0), F.P(s, z1 + G, 0), 0.09, false) }
      for (let z = z0 + 0.4; z < z1; z += 0.55) { const F = facing(rad(-90), 0.95); bar(pale, F.P(-0.22, z + G, 0), F.P(0.22, z + G, 0), 0.07, false) }
      for (let i = 0; i < 8; i++) { const a = (TAU * (i + 0.5)) / 8, F = facing(a, 1.72); box(i % 2 ? red : pale, F, -0.27, 0.27, 182.5 + G, 184.0 + G, -0.35, 0, 'K') }
      // yagi antennas on the east side
      for (const z of [176.2, 178.4, 180.7]) { const F = facing(rad(12), 1.3); bar(grey, F.P(0, z + G, -0.05), F.P(0, z + 0.25 + G, 1.9), 0.1); for (const e of [0.6, 1.2, 1.8]) bar(grey, F.P(-0.45, z + 0.13 * e + G, e), F.P(0.45, z + 0.13 * e + G, e), 0.08) }
    }
  }

  // ----- red platform and the banded tube -----------------------------------------------------
  {
    const M = ring(detail ? 24 : 12), r = detail ? 0.78 : 1.0
    lathe(red, M, [[0, 185.4], [r, 185.4], [r, 187.0]])
    lathe(red, M, [[r - 0.1, 186.9], [1.6, detail ? 187.05 : 186.7], [1.6, detail ? 187.3 : 187.5], [r - 0.1, 187.5]])
    lathe(red, M, [[detail ? 0.95 : 1.12, 187.2], [detail ? 0.95 : 1.12, 189.2]])
    let z = 189.2
    if (detail) { lathe(pale, M, [[0.95, 189.2], [0.97, 189.25], [0.78, 190.3]]); z = 190.3 } else { lathe(pale, M, [[1.12, 189.2], [r, 190.3]]); z = 190.3 }
    for (const [p, top] of [[pale, 194.1], [red, 198.85], [pale, 203.65], [red, 208.55]] as [Part, number][]) { lathe(p, M, [[r, z], [r, top]]); z = top }
    lathe(red, M, [[r, 208.55], [0, 208.6]])
    if (detail) {
      hoop(red, ring(16), 1.62, 1.72, 188.85, 188.95); hoop(red, ring(16), 1.63, 1.71, 188.1, 188.17)
      for (let i = 0; i < 8; i++) { const a = (TAU * i) / 8; bar(red, on(a, 1.55, 187.1), on(a, 1.67, 188.92), 0.1, false) }
      for (let i = 0; i < 6; i++) { // dipole arms
        const a = (TAU * (i + 0.25)) / 6, F = facing(a, 3.0), y = i % 2 ? 187.0 : 187.6
        bar(red, on(a, 1.5, 187.15), on(a, 3.05, y), 0.12); bar(grey, F.P(-0.55, y + G, 0), F.P(0.55, y + G, 0), 0.1)
      }
      for (const [q, h] of [[1.05, 208.95], [1.4, 209.4]]) hoop(red, ring(24), q - 0.05, q + 0.05, h - 0.05, h + 0.05)
      for (let i = 0; i < 8; i++) { const a = (TAU * i) / 8; bar(red, on(a, 0.74, 208.3), on(a, 1.05, 208.95), 0.08, false); bar(red, on(a, 1.05, 208.95), on(a, 1.4, 209.4), 0.08, false) }
    } else {
      hoop(red, ring(8), 1.15, 1.5, 209.1, 209.4)
      for (let i = 0; i < 4; i++) { const a = (TAU * i) / 4; bar(red, on(a, 0.9, 208.4), on(a, 1.32, 209.2), 0.3, false) }
    }
    for (let i = 0; i < (detail ? 4 : 3); i++) { const a = (TAU * (i + 0.5)) / (detail ? 4 : 3); bead(neon, on(a, detail ? 1.35 : 1.45, detail ? 187.62 : 187.8), detail ? 0.28 : 0.45) }
  }

  // Night: the hollow between the pods is floodlit from the lower deck
  const flood = (p: V3, nr: V3): number => {
    const z = p[2] - G
    if (z < 142.3 || z > 152.9 || Math.hypot(p[0], p[1]) > 7.2) return 0
    return nr[2] > 0.5 ? 0.35 : z > 151.04 ? Math.max(0, 0.45 - (z - 151) * 0.2) : 1
  }
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: conc, material: { ...finish('florian-concrete', 0xd6cfbe), floodlight: flood } },
    { part: pale, material: finish('florian-panel', 0xe9e8e4) },
    { part: grey, material: { ...finish('florian-weathered', 0xaea89e), floodlight: flood } },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('florian-red', 0xc9503f) },
    { part: neon, material: finish('neon-beacon', 0xd8402f) },
  ]
  return parts
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), glb = writeGlb('Florianturm', parts, { id: ID, lod: detail ? 'detail' : 'low' })
    writeFileSync(new URL(`../models/${ID}${detail ? '.detail' : ''}.glb`, import.meta.url), glb)
    console.log(detail ? 'detail' : 'low', parts.reduce((n: number, p: { part: Part }) => n + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
  }
}
