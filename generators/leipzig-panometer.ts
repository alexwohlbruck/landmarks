/**
 * Panometer, Leipzig-Connewitz: gasometer II of the city's second gasworks (1909-1910, August Friedrich Viehweger), since 2003
 * home of Yadegar Asisi's panoramas. A yellow-brick drum of 32 bays on a red base, three rows of round-arched windows,
 * a corbelled red crown with stone cornice and parapet, and an iron dome with a lantern. The stone dial once showed the gas
 * level. The glass foyer of 2003-2005 between the two gasometers is joined to it and part of this model; the roofless
 * gasometer I to the south (relation/2924604) is a building of its own and is not.
 *
 * Frame: true north, x east, y north, z up, origin inside the drum. The ground is 125.0 m above sea level at the drum and
 * 123.3 to 124.1 round the foyer. y = 0 of the GLB is 123.07 m: half a metre under the lowest ground, because the map's coarse
 * terrain stands higher there than the real ground and would bury the podium and the plinth.
 *
 * Sources
 * - Plan: OpenStreetMap way/19785236 (drum), way/129366124 (foyer) (ODbL), https://www.openstreetmap.org/way/19785236
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - History, 57 m across, 49.4 m to the lantern: https://de.wikipedia.org/wiki/Panometer_Leipzig (CC BY-SA 4.0)
 * Photos:
 * - Leipzig - Richard-Lehmann-Straße 114 - Panometer 01 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Richard-Lehmann-Stra%C3%9Fe_114_-_Panometer_01_ies.jpg
 * - Leipzig - Richard-Lehmann-Straße 114 - Panometer 02 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Richard-Lehmann-Stra%C3%9Fe_114_-_Panometer_02_ies.jpg
 * - Leipzig - Richard-Lehmann-Straße 114 - Panometer 03 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Richard-Lehmann-Stra%C3%9Fe_114_-_Panometer_03_ies.jpg
 * - Leipzig - Richard-Lehmann-Straße 114 - Panometer + Arena 01 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Richard-Lehmann-Stra%C3%9Fe_114_-_Panometer_%2B_Arena_01_ies.jpg
 * - Leipzig - Richard-Lehmann-Straße 114 - Panometer + Arena 02 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Richard-Lehmann-Stra%C3%9Fe_114_-_Panometer_%2B_Arena_02_ies.jpg
 * - Leipzig - Richard-Lehmann-Straße 114 - Panometer + Arena 03 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Richard-Lehmann-Stra%C3%9Fe_114_-_Panometer_%2B_Arena_03_ies.jpg
 * - Leipzig - Richard-Lehmann-Straße + Panometer 01 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Richard-Lehmann-Stra%C3%9Fe_%2B_Panometer_01_ies.jpg
 * - LE-Connewitz Gasometer I Panometer-01, Radler59, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:LE-Connewitz_Gasometer_I_Panometer-01.jpg
 * - LE-Connewitz Gasometer I Panometer-02, Radler59, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:LE-Connewitz_Gasometer_I_Panometer-02.jpg
 * - Leipzig Panometer 094, GFreihalter, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_Panometer_094.jpg
 * - Leipzig Panometer 095, GFreihalter, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_Panometer_095.jpg
 * - Leipzig, Gasometer und Panometer, Dguendel, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig,_Gasometer_und_Panometer.jpg
 * - Panometer Leipzig 01, Derbrauni, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Panometer_Leipzig_01.jpg
 * - (c) asisi Arena am Panometer, Katja Etzold, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:(c)_asisi_Arena_am_Panometer.jpg
 *
 * Measured: radius (OSM, orthophoto), dome, lantern and parapet (surface model; ball at 174.4 m = the published 49.4 m over
 * the ground), 32 bays (roof seams in the orthophoto), heights of rows, bands and crown on photos with solved cameras, roof
 * lights of the foyer (orthophoto).
 * Estimated: depths of recesses, glazing bars, number of brackets and parapet posts per bay, height of the dark box at the
 * entrance, rails and the eleven steps (twelve in the photos), lantern windows, weather vane.
 * Not photographed: the west and north sides; they repeat the bays of the east side, and doors there are unknown.
 * Left out: the poster on the dark box (its wall stays plain), the figures on the dial, the ramp, fences, bushes, the outside
 * sculptures. The sign's letters are white on light grey; here they are dark, so that they can be read with six materials.
 * No bare metal: dome and lantern are dull sheet. The windows are blind inside, so they use `glass` and stay dark at night;
 * no night photo was found.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { arch, block, cullHidden, fill, moulding, plate, quad, rect, reveal, ribbon, tri, walls, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const Y0 = 123.07, Z = (asl: number) => asl - Y0
const E = Z(124.6), e = (z: number) => E + z // heights read on the photos, over the camera's eye level
const CX = 0.1, CY = -0.15, R = 28.45 // the drum, from OSM
const BAYS = 32, AXIS0 = 7.85, STEP = 360 / BAYS // compass bearing of a window axis
const mix = (a: number, b: number, t: number) => a + (b - a) * t
/** A point at radius r on a compass bearing. */
const pol = (r: number, deg: number): XY => [CX + r * Math.sin((deg * Math.PI) / 180), CY + r * Math.cos((deg * Math.PI) / 180)]

export function build(hi: boolean) {
  const ye = new Part(), re = new Part(), st = new Part(), dk = new Part(), li = new Part(), gl = new Part()
  const K = hi ? 2 : 1, N = BAYS * K, half = STEP / K / 2
  /** The ring of wall faces; counter-clockwise, so the bearing falls. Face 0 is centred on a window axis. */
  const ring = (r: number): XY[] => Array.from({ length: N }, (_, i) => pol(r, AXIS0 + half - (i * 360) / N))
  const F = walls(ring(R / Math.cos((half * Math.PI) / 180)), true, true), RR = ring(R / Math.cos((half * Math.PI) / 180))
  const bearing = (i: number) => (((AXIS0 - (i * 360) / N) % 360) + 360) % 360
  const near = (i: number, b: number, t: number) => Math.abs(((bearing(i) - b + 540) % 360) - 180) < t
  const GAUGE = 120.35
  const foyer = (i: number) => near(i, 160, 24) // the glass hall stands against these bays

  // ======================================================== the brick drum
  const Z1 = e(6.25), ZR = e(6.8), ZF = e(26.75), ZC = e(28.3), ZP = e(29.15), ZT = e(30.3)
  const ROWS = [[8.4, 11.2], [14.4, 17.2], [20.5, 23.3]], W = 1.6, WB = 1.3
  const box = (p: Part, f: Facet, c: Contour, d0: number, d1: number) => { fill(p, f, c, d1); reveal(p, f, c, d0, c, d1) }
  /** An upright brick strip standing out from the wall: front and both sides share softened normals at the edges, for the sake of size. */
  const strip = (p: Part, f: Facet, a: number, b: number, z0: number, z1: number, d: number) => {
    const O = f.at(0, 0, 0), dir = (q: V3): V3 => [q[0] - O[0], q[1] - O[1], 0], n = dir(f.at(0, 0, 1)), u = dir(f.at(1, 0, 0)), mixN = (k: number): V3 => [n[0] * 0.94 + u[0] * k, n[1] * 0.94 + u[1] * k, 0]
    const C: [number, number, V3][] = [[a, 0, [-u[0], -u[1], 0]], [a, d, mixN(-0.34)], [b, d, mixN(0.34)], [b, 0, u]]
    for (let i = 0; i < 3; i++) { const [s0, d0, n0] = C[i], [s1, d1, n1] = C[i + 1], A = f.at(s0, z0, d0), B = f.at(s1, z0, d1), T = f.at(s1, z1, d1), U = f.at(s0, z1, d0); tri(p, A, B, T, [n0, n1, n1]); tri(p, A, T, U, [n0, n1, n0]) }
  }
  /** A round-arched window: red arch ring, stone sill, glass set back behind dark bars. Returns the hole. */
  const win = (f: Facet, wall: Part, z0: number, z1: number, w: number): Contour | null => {
    const c = f.w / 2, zs = z1 - w / 2, A = arch(c, w, z0, zs, hi ? 6 : 4)
    const rim = (q: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = (Math.PI * i) / n; return [c + q * Math.cos(a), zs + q * Math.sin(a)] })
    if (!hi) { fill(re, f, [...rim(w / 2 + 0.36, 4)], 0.06); fill(gl, f, A, 0.13); return null }
    reveal(wall, f, A, 0, A, -0.34); fill(gl, f, A, -0.34)
    const I = rim(w / 2, 6), O = rim(w / 2 + 0.38, 6)
    for (let i = 0; i < 6; i++) { fill(re, f, [I[i], O[i], O[i + 1], I[i + 1]], 0.07); quad(re, f.at(...O[i], 0), f.at(...O[i + 1], 0), f.at(...O[i + 1], 0.07), f.at(...O[i], 0.07)); quad(re, f.at(...I[i + 1], 0), f.at(...I[i], 0), f.at(...I[i], 0.07), f.at(...I[i + 1], 0.07)) }
    for (const k of [-1, 1]) { const a = Math.min(k * w / 2, k * (w / 2 + 0.38)) + c; const s0 = f.at(a, zs, 0), s1 = f.at(a + 0.38, zs, 0), s2 = f.at(a + 0.38, zs, 0.07), s3 = f.at(a, zs, 0.07); quad(re, s0, s1, s2, s3) }
    box(st, f, rect(c - w / 2 - 0.22, c + w / 2 + 0.22, z0 - 0.2, z0 - 0.01), 0, 0.2)
    for (const s of [-0.25, 0, 0.25]) fill(dk, f, rect(c + s * w - 0.025, c + s * w + 0.025, z0, zs + Math.sqrt(Math.max(0, 0.25 - s * s)) * w), -0.28)
    for (let i = 1; i < 5; i++) { const z = mix(z0, zs, i / 4); fill(dk, f, rect(c - w / 2, c + w / 2, z - (i === 4 ? 0.05 : 0.025), z + (i === 4 ? 0.05 : 0.025)), -0.285) }
    for (const s of [0, 1]) fill(dk, f, s ? [[c - w / 2, z0], [c - w / 2 + 0.06, z0], [c - w / 2 + 0.06, zs], [c - w / 2, zs]] : [[c + w / 2 - 0.06, z0], [c + w / 2, z0], [c + w / 2, zs], [c + w / 2 - 0.06, zs]], -0.275)
    return A
  }
  F.forEach((f, i) => {
    const axis = i % K === 0, H: Contour[] = [], B: Contour[] = []
    if (axis) {
      for (const [a, b] of ROWS) { const o = win(f, ye, e(a), e(b), W); if (o) H.push(o) }
      if (!near(i, GAUGE, 1) && !foyer(i)) { const o = win(f, re, e(2.3), e(4.6), WB); if (o) B.push(o) }
    }
    plate(re, f, rect(0, f.w, 0, Z1 + 0.1), B); plate(ye, f, rect(0, f.w, ZR - 0.1, hi ? ZP : ZF + 0.3), H)
    for (const [a, b] of ROWS) { // the red band that links the arches at their springing
      const zs = e(b) - W / 2, c = f.w / 2, q = W / 2 + 0.38, parts: [number, number][] = axis ? [[0, c - q], [c + q, f.w]] : [[0, f.w]]
      for (const [s0, s1] of parts) { const t = hi ? 0.06 : 0.07, z0 = zs - 0.02, z1 = zs + 0.17; fill(re, f, rect(s0, s1, z0, z1), t); if (hi) { quad(re, f.at(s0, z0, 0), f.at(s1, z0, 0), f.at(s1, z0, t), f.at(s0, z0, t)); quad(re, f.at(s0, z1, t), f.at(s1, z1, t), f.at(s1, z1, 0), f.at(s0, z1, 0)) } }
      // a double red line half-way to the next row, widened to striped patches in the middle between the windows
      const zp = e(b + 1.8), line = (a0: number, a1: number, z0: number, z1: number, d: number) => { fill(re, f, rect(a0, a1, z0, z1), d); if (!hi) return; quad(re, f.at(a0, z0, 0), f.at(a1, z0, 0), f.at(a1, z0, d), f.at(a0, z0, d)); quad(re, f.at(a0, z1, d), f.at(a1, z1, d), f.at(a1, z1, 0), f.at(a0, z1, 0)) }
      if (!hi) { fill(re, f, [[0, zp - 0.3], [0.6, zp - 0.3], [0.6, zp + 0.3], [0, zp + 0.3]], 0.07); fill(re, f, rect(f.w - 0.6, f.w, zp - 0.3, zp + 0.3), 0.07); fill(re, f, rect(0.6, f.w - 0.6, zp - 0.07, zp + 0.07), 0.07) }
      else { for (const k of [-1, 1]) line(0, f.w, zp + k * 0.1 - 0.035, zp + k * 0.1 + 0.035, 0.05); if (!axis) for (const k of [-0.4, -0.25, 0.25, 0.4]) line(c - 0.6, c + 0.6, zp + k - 0.04, zp + k + 0.04, 0.05) }
    }
    // the crown: corbelled brackets and broad panels under the stone cornice
    if (hi) {
      const c = f.w / 2, s = !axis ? [-1.05, 0, 1.05] : [-1.15, -0.69, -0.23, 0.23, 0.69, 1.15], w = !axis ? [0.28, 1.05, 0.28] : Array(6).fill(0.24)
      s.forEach((x, j) => strip(re, f, c + x - w[j] / 2, c + x + w[j] / 2, ZF + 0.25, ZC + 0.1, 0.3))
      if (axis) for (const x of [-0.46, 0, 0.46]) fill(dk, f, rect(c + x - 0.09, c + x + 0.09, ZF + 0.6, ZC - 0.25), 0.06)
      // parapet: posts over a yellow ground, a broad pier between the windows
      const q = !axis ? [-1.15, -0.72, 0, 0.72, 1.15] : [-1.12, -0.67, -0.22, 0.22, 0.67, 1.12], u = !axis ? [0.2, 0.2, 0.85, 0.2, 0.2] : Array(6).fill(0.2)
      q.forEach((x, j) => strip(re, f, c + x - u[j] / 2, c + x + u[j] / 2, ZP - 0.1, ZT - 0.2, u[j] > 0.5 ? 0.2 : 0.12))
      fill(ye, f, rect(0, f.w, ZP, ZT - 0.2), 0)
    }
  })
  if (!hi) F.forEach((f) => { // from afar: the yellow fields of the crown between red brackets, flat
    const c = f.w / 2
    for (const x of [-1.8, -1.15, -0.5, 0.5, 1.15, 1.8]) { fill(ye, f, rect(c + x - 0.16, c + x + 0.16, ZF + 0.5, ZC - 0.05), 0.35) }
    for (const x of [-1.95, -1.17, -0.39, 0.39, 1.17, 1.95]) fill(ye, f, rect(c + x - 0.2, c + x + 0.2, ZP + 0.15, ZT - 0.25), 0.17)
  })
  const rg = (p: Part, prof: [number, number][]) => moulding(p, RR, true, prof, true)
  if (hi) {
    rg(st, [[0, 0], [0.18, 0], [0.18, e(0.5)], [0, e(0.62)]])
    rg(st, [[0, Z1], [0.24, Z1 + 0.06], [0.24, Z1 + 0.2]]); rg(re, [[0.24, Z1 + 0.2], [0, ZR]])
    rg(re, [[0, ZF - 0.16], [0.1, ZF], [0.1, ZF + 0.1], [0.3, ZF + 0.28]])
    rg(st, [[0, ZC], [0.36, ZC + 0.06], [0.36, ZC + 0.24], [0.74, ZC + 0.5], [0.78, ZC + 0.72], [0, ZP]])
    rg(re, [[0, ZT - 0.24], [0.2, ZT - 0.2], [0.2, ZT - 0.05]]); rg(dk, [[0.2, ZT - 0.06], [0.26, ZT - 0.05], [0.26, ZT], [-0.72, ZT], [-0.72, Z(154.2)]])
  } else {
    rg(st, [[0.16, 0], [0.16, e(0.5)], [0, e(0.6)]])
    rg(st, [[0, Z1], [0.24, Z1 + 0.2]]); rg(re, [[0.24, Z1 + 0.2], [0, ZR]]); rg(re, [[0, ZF - 0.1], [0.28, ZF + 0.3], [0.28, ZC]])
    rg(st, [[0.28, ZC], [0.78, ZC + 0.72], [0.1, ZP]]); rg(re, [[0.1, ZP - 0.02], [0.1, ZT]]); rg(dk, [[0.1, ZT], [-0.72, ZT], [-0.72, Z(154.2)]])
  }

  // ======================================================== the iron dome, surface model heights by radius
  /** A surface of revolution through [radius, height] points, smooth round and along, open at both ends. */
  const turn = (p: Part, prof: [number, number][], n: number, a0 = 0, smooth = true) => {
    const nor = prof.map((_, i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(prof.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
    const at = (i: number, k: number): V3 => [...pol(prof[k][0], a0 - (i * 360) / n), prof[k][1]], m = (i: number, k: number): V3 => { const t = ((a0 - (i * 360) / n) * Math.PI) / 180; return [nor[k][0] * Math.sin(t), nor[k][0] * Math.cos(t), nor[k][1]] }
    for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) {
      const a = at(i, k), b = at(i + 1, k), c = at(i + 1, k + 1), d = at(i, k + 1)
      if (!smooth) { quad(p, a, b, c, d); continue }
      tri(p, a, b, c, [m(i, k), m(i + 1, k), m(i + 1, k + 1)]); tri(p, a, c, d, [m(i, k), m(i + 1, k + 1), m(i, k + 1)])
    }
  }
  const dome: [number, number][] = [[28.25, 154.4], [26.3, 154.45], [26.2, 154.95], [25, 155.7], [22, 158.4], [18, 161.1], [14, 163.0], [10, 164.35], [6.6, 165.1]].map(([r, z]) => [r, Z(z)])
  turn(dk, dome.slice(0, 2), N, AXIS0 + half); turn(dk, dome.slice(1, 3), N, AXIS0 + half)
  const D = hi ? dome.slice(2) : [dome[2], dome[4], dome[5], dome[7], dome[8]]; turn(dk, D, hi ? 64 : 32, AXIS0 + half)
  if (hi) for (let i = 0; i < 32; i++) { // standing seams over the ribs
    const b = AXIS0 + i * STEP, w = 0.07
    for (let k = 0; k < D.length - 1; k++) { const P = (q: [number, number], s: number, u: number): V3 => { const [x, y] = pol(q[0], b), t = (b * Math.PI) / 180; return [x + s * Math.cos(t), y - s * Math.sin(t), q[1] + u] }; quad(dk, P(D[k], w, -0.03), P(D[k], 0, 0.12), P(D[k + 1], 0, 0.12), P(D[k + 1], w, -0.03)); quad(dk, P(D[k], 0, 0.12), P(D[k], -w, -0.03), P(D[k + 1], -w, -0.03), P(D[k + 1], 0, 0.12)) }
  }
  // ---- lantern: flared skirt, twelve-sided body with windows, curved zinc roof, drum, cone, ball and weather vane
  const L = 12, la = 15
  turn(dk, ([[6.9, 165.05], [6.2, 165.4], [5.4, 166.3], [4.9, 167.2], [4.1, 167.25]] as [number, number][]).map(([r, z]) => [r, Z(z)]), L, la, false)
  const LR = Array.from({ length: L }, (_, i) => pol(4.1, la - (i * 360) / L)), FL = walls(LR, true)
  FL.forEach((f) => {
    const z0 = Z(167.2), z1 = Z(170.25), c = f.w / 2, H: Contour[] = []
    for (const k of hi ? [-1, 0, 1] : [0]) { const w = hi ? 0.46 : 1.6, o = rect(c + k * 0.6 - w / 2, c + k * 0.6 + w / 2, z0 + 0.75, z1 - 0.5); if (hi) { reveal(dk, f, o, 0, o, -0.14); fill(gl, f, o, -0.14); H.push(o) } else fill(gl, f, o, 0.07) }
    plate(dk, f, rect(0, f.w, z0, z1), H)
  })
  if (hi) moulding(dk, LR, true, [[0, Z(167.65)], [0.12, Z(167.7)], [0.12, Z(167.85)], [0, Z(167.9)]])
  turn(li, ([[3.9, 170.1], [4.55, 170.15], [4.55, 170.3]] as [number, number][]).map(([r, z]) => [r, Z(z)]), hi ? 24 : 12, la, false)
  turn(li, ([[4.55, 170.3], [3.7, 170.75], [2.75, 171.4], [2.05, 172.1], [1.7, 172.7], [1.6, 173.35]] as [number, number][]).filter((_, i) => hi || i % 2 === 0 || i === 5).map(([r, z]) => [r, Z(z)]), hi ? 24 : 12, la)
  turn(li, ([[1.6, 173.35], [1.9, 173.4], [1.9, 173.55], [0.9, 173.85], [0.35, 174.3], [0.16, 174.7]] as [number, number][]).map(([r, z]) => [r, Z(z)]), hi ? 12 : 6, la, false)
  const ball = (p: Part, z: number, r: number, n = hi ? 8 : 5) => turn(p, [[0.001, z - r], [r * 0.8, z - r * 0.6], [r, z], [r * 0.8, z + r * 0.6], [0.001, z + r]], n)
  turn(dk, [[0.16, Z(174.2)], [0.1, Z(176.5)], [0.05, Z(179.3)], [0.001, Z(179.35)]], hi ? 6 : 4, 0, false)
  ball(dk, Z(174.8), 0.38)
  if (hi) {
    ball(dk, Z(176.9), 0.16)
    for (const a of [0, 90]) { const [x, y] = pol(0.85, a), [u, v] = pol(-0.85, a), f = walls([[u, v], [x, y]])[0]; ribbon(dk, f, [[0, Z(176.3)], [f.w, Z(176.3)]], 0.07, -0.035, 0.035, true) ; for (const s of [0, f.w]) ribbon(dk, f, [[s, Z(176.15)], [s, Z(176.5)]], 0.08, -0.035, 0.035, true) }
    const f = walls([pol(-0.95, 60), pol(0.95, 60)])[0], V: Contour = [[0, Z(177.65)], [1.3, Z(177.75)], [1.9, Z(177.9)], [1.3, Z(178.05)], [0.5, Z(178.1)], [0.1, Z(178.4)]]
    fill(dk, f, V, 0.03); reveal(dk, f, V, -0.03, V, 0.03); const M = walls([pol(0.95, 60), pol(-0.95, 60)])[0]; fill(dk, M, V.map(([s, z]): XY => [f.w - s, z]).reverse(), 0.03)
  }

  // ======================================================== the gauge: a stone dial in a raised brick field
  {
    const a = pol(R + 0.18, GAUGE + 5.2), b = pol(R + 0.18, GAUGE - 5.2), f = walls([a, b])[0], c = f.w / 2, zc = e(3.98), r = 1.95
    fill(re, f, rect(0, f.w, 0, Z1 + 0.06), 0); for (const s of [0, f.w]) { const q = s ? 1 : 0, o = f.at(s, 0, 0), t = f.at(s, 0, -0.6), o1 = f.at(s, Z1 + 0.06, 0), t1 = f.at(s, Z1 + 0.06, -0.6); q ? quad(re, o, t, t1, o1) : quad(re, t, o, o1, t1) }
    quad(re, f.at(0, Z1 + 0.06, 0), f.at(f.w, Z1 + 0.06, 0), f.at(f.w, Z1 + 0.06, -0.6), f.at(0, Z1 + 0.06, -0.6))
    const disc = (q: number, n: number): Contour => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) / n) * 2 * Math.PI - Math.PI / 2; return [c + q * Math.cos(t), zc + q * Math.sin(t)] })
    const o = disc(r, hi ? 28 : 12); fill(st, f, o, 0.14); reveal(st, f, o, 0, o, 0.14)
    for (const [x, z] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const s = c + x * (r + 0.12), v = zc + z * (r + 0.12); if (hi) box(st, f, rect(s - 0.2, s + 0.2, v - 0.2, v + 0.2), 0, 0.2) }
    if (hi) {
      for (let i = 0; i < 56; i++) { const t = (i / 56) * 2 * Math.PI, u: XY = [Math.sin(t), Math.cos(t)], w = i % 5 ? 0.02 : 0.045, r0 = i % 5 ? r * 0.86 : r * 0.76, P = (q: number, s: number): XY => [c + u[0] * q + u[1] * s, zc + u[1] * q - u[0] * s]; fill(dk, f, [P(r0, w), P(r * 0.93, w), P(r * 0.93, -w), P(r0, -w)], 0.2) }
      ribbon(dk, f, [[c - 0.75, zc + 0.16], [c + r * 0.8, zc - 0.2]], 0.1, 0.14, 0.26); box(dk, f, rect(c - 0.13, c + 0.13, zc - 0.13, zc + 0.13), 0.14, 0.3)
    } else ribbon(dk, f, [[c - 0.75, zc + 0.16], [c + r * 0.8, zc - 0.2]], 0.14, 0.14, 0.24)
  }
  // ---- the sign: its name on a pale panel that follows the wall
  {
    const SB = 87, w = 4.1, z0 = e(24.5), z1 = e(25.65), n = hi ? 4 : 2, S = R + 0.2, bear = (u: number) => SB - ((u - w / 2) / S) * (180 / Math.PI), P = (u: number, z: number, d: number): V3 => [...pol(S + d, bear(u)), z]
    for (let i = 0; i < n; i++) { const a = (i * w) / n, b = ((i + 1) * w) / n; quad(li, P(a, z0, 0), P(b, z0, 0), P(b, z1, 0), P(a, z1, 0)); quad(li, P(a, z0, -0.25), P(b, z0, -0.25), P(b, z0, 0), P(a, z0, 0)); quad(li, P(a, z1, 0), P(b, z1, 0), P(b, z1, -0.25), P(a, z1, -0.25)) }
    quad(li, P(0, z0, -0.25), P(0, z0, 0), P(0, z1, 0), P(0, z1, -0.25)); quad(li, P(w, z0, 0), P(w, z0, -0.25), P(w, z1, -0.25), P(w, z1, 0))
    const q = new Pen(), x = 0.66, r = 0.25, o = (u: number) => q.moveTo([u + 2 * r, x / 2]).arc([u + r, x / 2], 2 * Math.PI, hi ? 10 : 6)
    let u = 0
    q.moveTo([u, 0]).lineTo([u, 1]).lineTo([u + 0.3, 1]).quadTo([u + 0.56, 0.98], [u + 0.56, 0.72], 3).quadTo([u + 0.56, 0.44], [u + 0.3, 0.44], 3).lineTo([u, 0.44]); u += 0.78 // P
    const a = () => { q.moveTo([u + 0.04, 0.58]).quadTo([u + 0.44, 0.78], [u + 0.44, 0.44], 4).lineTo([u + 0.44, 0]).moveTo([u + 0.44, 0.36]).quadTo([u, 0.4], [u, 0.17], 3).quadTo([u + 0.05, -0.08], [u + 0.44, 0.12], 3); u += 0.66 }
    const arches = (k: number, s: number) => { q.moveTo([u, 0]).lineTo([u, x]); for (let i = 0; i < k; i++) q.moveTo([u + i * s, 0.42]).quadTo([u + i * s + s * 0.3, x + 0.08], [u + (i + 1) * s, 0.46], 4).lineTo([u + (i + 1) * s, 0]); u += k * s + 0.22 }
    const ee = () => { q.moveTo([u, 0.34]).lineTo([u + 0.5, 0.34]).quadTo([u + 0.5, 0.68], [u + 0.25, 0.68], 3).quadTo([u, 0.66], [u, 0.34], 3).quadTo([u, 0], [u + 0.27, 0], 3).lineTo([u + 0.46, 0.06]); u += 0.7 }
    a(); arches(1, 0.44); o(u); u += 2 * r + 0.24; arches(2, 0.4); ee()
    q.moveTo([u + 0.14, 0.9]).lineTo([u + 0.14, 0.14]).lineTo([u + 0.34, 0.03]).moveTo([u, x]).lineTo([u + 0.34, x]); u += 0.52
    ee(); q.moveTo([u, 0]).lineTo([u, x]).moveTo([u, 0.4]).quadTo([u + 0.1, 0.68], [u + 0.32, 0.64], 3); u += 0.32
    const k = (w - 0.5) / u; strokes(dk, q.paths, { width: 0.15, depth: 1, flat: !hi, place: (s, v, d) => P(0.25 + s * k, z0 + 0.28 + v * k * 1.0, hi ? d * 0.07 : 0.07) })
  }

  // ======================================================== the glass foyer between the two gasometers
  {
    const C: XY[] = [[2.1, -44.2], [27.8, -35.8], [23.6, -22.4], [-2.2, -30.5]], top = Z(132.85), FR = walls(C, true) // south, east, north, west
    const at = (d: number, z: number, i: number): V3 => FR[i].at(FR[i].l(d), z, d), loop = (d: number, z: number) => [0, 1, 2, 3].map((i) => at(d, z, i))
    const [t0, t1, t2, t3] = [loop(0, top), loop(0, top - 0.3), loop(-1.1, top - 0.62), loop(-3, top - 0.62)]
    quad(li, t0[0], t0[1], t0[2], t0[3]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(li, t1[i], t1[j], t0[j], t0[i]); quad(li, t2[i], t2[j], t1[j], t1[i]) }
    quad(li, t2[3], t2[2], t2[1], t2[0]); void t3
    // glass walls, set back 3.4 m under the canopy on the east side, where the door is
    const g = (s: number, d: number): XY => { const p = FR[1].at(s, 0, d); return [p[0], p[1]] }, wE = FR[1].w, deep = FR[0].w
    const G: XY[] = [g(0.5, -deep + 0.5), g(0.5, -3.4), g(wE - 0.4, -3.4), g(wE - 0.4, -deep + 0.5)], GF = walls(G, true), zg = top - 0.42, fl = Z(125.0)
    GF.forEach((f, i) => {
      if (i === 2) { fill(gl, f, rect(0, f.w, 0, zg), 0); return } // against the drum
      const door = i === 1 ? [f.w * 0.55, f.w * 0.55 + 2.2] : null
      fill(st, f, rect(0, f.w, 0, fl), 0.1); quad(st, f.at(0, fl, 0.1), f.at(f.w, fl, 0.1), f.at(f.w, fl, 0), f.at(0, fl, 0))
      fill(gl, f, rect(0, f.w, fl, zg), 0)
      const n = Math.round(f.w / (hi ? 1.25 : 3.75)), b = (c: Contour, d: number) => { fill(dk, f, c, d); if (hi) for (const k of c[0][1] <= fl ? [1, 2, 3] : [0, 1, 2, 3]) { const u = c[k], v = c[(k + 1) % 4]; quad(dk, f.at(...u, 0), f.at(...v, 0), f.at(...v, d), f.at(...u, d)) } }
      for (let j = 0; j <= n; j++) { const s = mix(0.04, f.w - 0.04, j / n); b(rect(s - 0.04, s + 0.04, fl, zg), 0.1) }
      for (const z of hi ? [fl, fl + 2.6, fl + 4.3, fl + 6] : [fl + 2.6]) b(rect(0, f.w, z === fl ? fl : z - 0.04, z === fl ? fl + 0.09 : z + 0.04), 0.07)
      if (door) { const [a, c] = door, m = (a + c) / 2; for (const [u, v] of [[a, m], [m, c]]) { box(dk, f, rect(u + 0.01, v - 0.01, fl - 0.05, fl + 2.5), 0, 0.14); box(gl, f, rect(u + 0.14, v - 0.14, fl + 0.2, fl + 2.36), 0.14, 0.21) } if (hi) for (const k of [-1, 1]) box(li, f, rect(m + k * 0.09 - 0.02, m + k * 0.09 + 0.02, fl + 0.9, fl + 1.7), 0.14, 0.24) }
    })
    // two round concrete columns at the east edge, and the podium they stand on
    const round = (p: Part, x: number, y: number, r: number, z0: number, z1: number, n: number, cap = false) => { const q = (i: number, z: number): V3 => [x + r * Math.cos((i * 2 * Math.PI) / n), y + r * Math.sin((i * 2 * Math.PI) / n), z], m = (i: number): V3 => [Math.cos((i * 2 * Math.PI) / n), Math.sin((i * 2 * Math.PI) / n), 0]; for (let i = 0; i < n; i++) { tri(p, q(i, z0), q(i + 1, z0), q(i + 1, z1), [m(i), m(i + 1), m(i + 1)]); tri(p, q(i, z0), q(i + 1, z1), q(i, z1), [m(i), m(i + 1), m(i)]); if (cap) tri(p, [x, y, z1], q(i, z1), q(i + 1, z1)) } }
    for (const s of [1.6, wE - 2.4]) round(li, ...g(s, -0.9), 0.24, 0, top - 0.55, hi ? 10 : 6)
    const pod = [g(-0.3, -3.5), g(-0.3, 0.7), g(wE - 1, 0.7), g(wE - 1, -3.5)], PF = walls(pod, true), gate = wE * 0.56
    PF.forEach((f, i) => { if (i !== 3) fill(st, f, rect(0, f.w, 0, fl), 0) }); quad(st, ...(pod.map(([x, y]): V3 => [x, y, fl]) as [V3, V3, V3, V3]))
    { // the steps up from the car park, with railings
      const f = PF[1], n = hi ? 11 : 4, s0 = gate - 1.3, s1 = gate + 1.3, rise = (fl - 0.4) / n, go = 3.1 / (n - 1)
      for (let j = 0; j < n - 1; j++) { const z = fl - rise * (j + 1), d = go * (j + 1); quad(st, f.at(s0, z, d), f.at(s1, z, d), f.at(s1, z, d - go), f.at(s0, z, d - go)); fill(st, f, rect(s0, s1, j === n - 2 ? 0 : z - rise, z), d); for (const [s, k] of [[s0, 0], [s1, 1]]) { const a = f.at(s, 0, d - go), b = f.at(s, 0, d), c = f.at(s, Math.max(z, 0.001), d), q = f.at(s, Math.max(z, 0.001), d - go); k ? quad(st, b, a, q, c) : quad(st, a, b, c, q) } }
      fill(st, f, rect(s0, s1, fl - rise, fl), 0.001)
      if (hi) for (const s of [s0 + 0.08, s1 - 0.08]) { // posts and two rails
        const p0 = f.at(s, 0, 0), p1 = f.at(s, 0, go * (n - 2)), r = walls([[p0[0], p0[1]], [p1[0], p1[1]]])[0], sl = -rise / go, z = (x: number, up: number) => fl - rise + sl * (x - go * 0.5) + up
        for (const up of [0.98, 0.55]) ribbon(dk, r, [[0, z(0, up)], [r.w, z(r.w, up)]], 0.05, -0.025, 0.025, true)
        for (const x of [0.05, r.w / 2, r.w - 0.05]) ribbon(dk, r, [[x, Math.max(0, z(x, -0.5))], [x, z(x, 0.98)]], 0.05, -0.024, 0.024, true)
      }
      if (hi) for (const [a, b] of [[0.1, s0 - 0.05], [s1 + 0.05, f.w - 0.1]]) { const d = -0.1; for (const up of [0.5, 0.98]) ribbon(dk, f, [[a, fl + up], [b, fl + up]], 0.05, d - 0.025, d + 0.025, true); const m = Math.max(1, Math.round((b - a) / 1.6)); for (let j = 0; j <= m; j++) { const s = mix(a + 0.03, b - 0.03, j / m); ribbon(dk, f, [[s, fl - 0.1], [s, fl + 0.98]], 0.05, d - 0.024, d + 0.024, true) } }
    }
    // the dark box at the drum: one closed side that carries changing posters (left plain), one glazed side
    const B: XY[] = [g(wE - 4.9, -2.6), g(wE - 4.9, 1.9), g(wE + 0.9, 1.9), g(wE + 0.9, -2.6)], BF = walls(B, true), zb = e(4.5)
    BF.forEach((f, i) => {
      if (i === 3) { fill(dk, f, rect(0, f.w, 0, zb), 0); return }
      const o = rect(0.25, f.w - 0.25, e(0.5), zb - 0.35)
      if (i === 0) { fill(dk, f, rect(0, f.w, 0, zb), 0); return }
      if (!hi) { fill(dk, f, rect(0, f.w, 0, zb), 0); fill(gl, f, o, 0.07); return }
      plate(dk, f, rect(0, f.w, 0, zb), [o]); reveal(dk, f, o, 0, o, -0.16); fill(gl, f, o, -0.16); const n = Math.round(f.w / 1.15)
      for (let j = 1; j < n; j++) { const s = mix(o[0][0], o[1][0], j / n), c = rect(s - 0.035, s + 0.035, o[0][1], o[2][1]); fill(dk, f, c, -0.04); for (const k of [1, 3]) { const u = c[k], v = c[(k + 1) % 4]; quad(dk, f.at(...u, -0.16), f.at(...v, -0.16), f.at(...v, -0.04), f.at(...u, -0.04)) } }
    })
    quad(dk, ...(B.map(([x, y]): V3 => [x, y, zb]) as [V3, V3, V3, V3]))
    // sloping glass strips that close the gap to the drum and reach towards the other gasometer
    { const a = g(wE - 0.4, -4.5), c = g(wE - 0.4, -deep + 4), p = (q: XY, k: number): XY => { const l = Math.hypot(q[0] - CX, q[1] - CY); return [CX + ((q[0] - CX) / l) * k, CY + ((q[1] - CY) / l) * k] }, n = 5
      for (let i = 0; i < n; i++) { const u: XY = [mix(a[0], c[0], i / n), mix(a[1], c[1], i / n)], v: XY = [mix(a[0], c[0], (i + 1) / n), mix(a[1], c[1], (i + 1) / n)]; quad(gl, [...v, top - 0.1], [...u, top - 0.1], [...p(u, R - 0.1), top + 0.05], [...p(v, R - 0.1), top + 0.05]) }
      for (const [q, k] of [[a, 1], [c, 0]] as [XY, number][]) { const w = p(q, R - 0.1), A: V3 = [...q, 0], B2: V3 = [...w, 0], T: V3 = [...w, top + 0.05], S2: V3 = [...q, top - 0.1]; k ? quad(gl, A, B2, T, S2) : quad(gl, B2, A, S2, T) } }
    // roof lights: round drums and two boxes, positions from the orthophoto
    const px = (x: number, y: number): XY => [(x - 265) / 40.5 - 2.2, -(y - 490) / 40.5 - 30.5]
    for (const [x, y, r] of [[450, 600, 1.15], [745, 470, 0.95], [980, 455, 1.2], [1255, 430, 0.95], [605, 915, 0.9], [820, 800, 1.15], [1075, 790, 1.1]]) { const q = px(x, y); round(li, q[0], q[1], r, top, top + 0.55, hi ? 14 : 8, !hi); if (hi) { const o = (k: number, z: number): V3[] => Array.from({ length: 14 }, (_, i) => [q[0] + k * Math.cos((i * 2 * Math.PI) / 14), q[1] + k * Math.sin((i * 2 * Math.PI) / 14), z]), a = o(r, top + 0.55), b = o(r - 0.18, top + 0.55), c = o(r - 0.18, top + 0.42); for (let i = 0; i < 14; i++) { const j = (i + 1) % 14; quad(li, a[i], a[j], b[j], b[i]); quad(li, b[i], b[j], c[j], c[i]); tri(gl, [q[0], q[1], top + 0.42], c[i], c[j]) } } }
    for (const [x, y] of [[575, 780], [1030, 650]]) { const q = px(x, y); block(li, q[0] - 0.8, q[0] + 0.8, q[1] - 0.55, q[1] + 0.55, top - 0.05, top + 0.5) }
    { // glazed link to the other gasometer, which is a building of its own
      const I: XY[] = [px(560, 946), px(1260, 736)], A: XY[] = [px(604, 1095), px(740, 1020), px(880, 975), px(1130, 943), px(1318, 912)], zl = top - 0.35
      const f0 = walls([I[0], A[0]])[0], f1 = walls([A[4], I[1]])[0]
      for (const f of [f0, f1]) { fill(gl, f, rect(0, f.w, 0, zl), 0); for (const s of [0.05, f.w - 0.05]) { const o = rect(s - 0.04, s + 0.04, 0, zl); fill(dk, f, o, 0.08); for (const k of [1, 3]) { const u = o[k], v = o[(k + 1) % 4]; quad(dk, f.at(...u, 0), f.at(...v, 0), f.at(...v, 0.08), f.at(...u, 0.08)) } } }
      for (const f of walls(A)) fill(gl, f, rect(0, f.w, 0, zl), 0)
      if (hi) for (const f of [f0, f1]) { const m = f.w / 2; for (const o of [rect(m - 0.04, m + 0.04, 0, zl), ...[2.6, 4.3, 6].map((z) => rect(0, f.w, Z(125) + z - 0.04, Z(125) + z + 0.04))]) box(dk, f, o, 0, 0.07) }
      for (let i = 0; i < 4; i++) { const u = (k: number): XY => [mix(I[0][0], I[1][0], k / 4), mix(I[0][1], I[1][1], k / 4)]; quad(gl, [...A[i], zl], [...A[i + 1], zl], [...u(i + 1), zl], [...u(i), zl]) }
    }
    // the low terrace on the west side
    const T: XY[] = [px(200, 1000), px(405, 1005), px(268, 520), px(110, 600)], TF = walls(T, true); TF.forEach((f) => fill(st, f, rect(0, f.w, 0, Z(125)), 0)); quad(st, ...(T.map(([x, y]): V3 => [x, y, Z(125)]) as [V3, V3, V3, V3]))
  }

  return [
    { part: ye, material: finish('yellow-brick', 0xcca16a) },
    { part: re, material: finish('dark-red-brick', 0x9a5444) },
    { part: st, material: finish('weathered-stone', 0xbdae8a) },
    { part: dk, material: finish('dark-metal', 0x484a50) },
    { part: li, material: finish('pale-zinc', 0xc0c5c8) },
    { part: gl, material: { ...PALETTE.glass, color: 0xa9bbb3 } },
  ]
}

if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-panometer.glb', 6400, 239e3], [true, 'leipzig-panometer.detail.glb', 37500, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Panometer Leipzig', parts), t = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.2 : 0.3), t0 = n(), b0 = size().length
    if (!draft) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB of', (b0 / 1000).toFixed(0), parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
