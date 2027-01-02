/**
 * Kokerei Zollverein, Essen: the long block of coke oven batteries of 1957-61 by
 * Fritz Schupp, closed in 1993, with its coal towers, the conveyor gallery that
 * fed them and the coke screening building behind; and, as two more models placed
 * six times, its row of free-standing chimneys. Original procedural geometry,
 * CC0-1.0. Small helpers come from essen-zollverein-schacht-xii.
 *
 * Frame: x along the batteries (bearing 69.3), y across them towards the machine
 * side (339.3), metres, y = 0 (height) at 47.06 m a.s.l., about 0.3 m under the
 * lowest ground at the block (north side); the coke side lies about 2.8 m higher.
 *
 * Measured
 * - Outlines and bearing: OpenStreetMap way 344127949 (block), 344127934, 344127935,
 *   344127953, 344127954 (coal towers), 344127937, 344127943 (screening), 344127938,
 *   344127946 (sheds), 37208300-37208305 (chimneys), ODbL.
 * - Every height, the roof profile, gallery, conveyor bridges, gas-pipe bridges, the
 *   machines' places and the chimneys' heights: surface model DOM and terrain DGM,
 *   roofs and frame bays from the orthophoto DOP, some eaves from LoD2.
 *   Geobasis NRW, dl-de/zero-2-0, https://www.opengeodata.nrw.de/produkte/geobasis/
 *   OSM gives the four inner chimneys 60 m; the surface model shows 81 m, LoD2 too.
 * Counted: 24 to 26 ovens in each half of a battery (photos K11, K12); 300 are
 *   drawn. Published: 304 ovens, 1957-61, Fritz Schupp, closed 1993
 *   (https://de.wikipedia.org/wiki/Kokerei_Zollverein).
 * Estimated: depths of doors and buckstays, pipe sizes, the undersides of gallery
 *   and bridges, trestle places (one every 21 m or so), the north walls behind the
 *   green frames, east front of the screening building and its bridges' sides.
 * Left out in the low model: the tower's lettering, railings, bracing and most posts;
 *   its oven doors stand in bold groups, six to a half battery.
 * Left out: scaffolding and sheeting on the middle tower and chimneys (photos of
 *   2011 and 2018), the Ferris wheel (taken down), the basin's water and ground,
 *   the pipes south of the gallery, cables, most stairs and railings, loose cars.
 *
 * Photos (Wikimedia Commons)
 * - "Kokerei Zollverein (Suedseite)", "(Suedseite)-1", "(Suedseite-Panorama)",
 *   "(NE-Seite)", "(NW-Seite)", Dominik Wesche, CC BY-SA 3.0, 2011
 * - "0 Kokerei Kohlenbunker", "Kohlenbunker2", "Koksoefen10", K11 "Koksoefen11",
 *   K12 "Koksoefen12", "Loeschgleisbecken", "Loeschturm Ost4", Freddo213, CC BY 4.0
 * - "Kokerei Zollverein - Weisse Seite", "- Maschinenseite", "- Koksbatterien2",
 *   "- Blick zur Essener City2", "- Schornstein", Rainer Halama, CC BY-SA 2.5
 * - "Zollverein4001" (night), Rainer Halama, CC BY-SA 3.0, 2010
 * - "Kokerei Zollverein (1992)-2", Ion Tichy, CC BY-SA 4.0
 * - "20180114 An den Koksoefen der Kokerei Zollverein, Essen (02050)",
 *   Guenter Seggebaeing, CC BY-SA 3.0, 2018
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closeSides, closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { beam, facet, railing, steelFacade, type P2 } from './essen-zollverein-schacht-xii'

type Side = 'S' | 'N' | 'E' | 'W' | 'T' | 'B'
/** A box showing only the named faces (south, north, east, west, top, bottom). */
function bx(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, faces = 'SNEWT') {
  const f: Record<Side, [V3[], V3]> = {
    S: [[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0]], N: [[[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0]],
    W: [[[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0]], E: [[[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0]],
    T: [[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1]], B: [[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1]],
  }
  for (const s of faces) facet(p, ...f[s as Side])
}
/** Round (n-sided) bodies through rings [centre, radius] along one axis, ends closed. */
function round(p: Part, rings: [V3, number][], n: number, caps = 'ab') {
  const a = rings[0][0], b = rings[rings.length - 1][0], d = [0, 1, 2].map((k) => b[k] - a[k]), l = Math.hypot(...d), D = d.map((v) => v / l) as V3
  const u: V3 = Math.abs(D[2]) > 0.9 ? [1, 0, 0] : [-D[1] / Math.hypot(D[0], D[1]), D[0] / Math.hypot(D[0], D[1]), 0]
  const w: V3 = [D[1] * u[2] - D[2] * u[1], D[2] * u[0] - D[0] * u[2], D[0] * u[1] - D[1] * u[0]]
  const dir = (i: number): V3 => { const t = ((i + 0.5) * 2 * Math.PI) / n; return [0, 1, 2].map((k) => u[k] * Math.cos(t) + w[k] * Math.sin(t)) as V3 }
  const at = ([c, r]: [V3, number], i: number): V3 => { const q = dir(i); return [c[0] + q[0] * r, c[1] + q[1] * r, c[2] + q[2] * r] }
  for (let j = 0; j + 1 < rings.length; j++) for (let i = 0; i < n; i++) { const m = dir(i + 0.5); facet(p, [at(rings[j], i), at(rings[j], i + 1), at(rings[j + 1], i + 1), at(rings[j + 1], i)], [0, 1, 2].map((k) => m[k] + (rings[j][1] - rings[j + 1][1]) * D[k] * 0.01) as V3) }
  if (caps.includes('a')) facet(p, Array.from({ length: n }, (_, i) => at(rings[0], i)), [-D[0], -D[1], -D[2]])
  if (caps.includes('b')) facet(p, Array.from({ length: n }, (_, i) => at(rings[rings.length - 1], i)), D)
}

/** The dark inside of an open pipe end: a cone from radius r0 at z down to r1, `deep` below, with its floor. */
function cup(p: Part, x: number, y: number, z: number, r0: number, r1: number, deep: number, n: number) {
  // the same corners as `round` along z, seen from inside
  const at = (i: number, r: number, h: number): V3 => { const t = ((i + 0.5) * 2 * Math.PI) / n; return [x + r * Math.cos(t), y + r * Math.sin(t), h] }
  for (let i = 0; i < n; i++) { const t = ((i + 1) * 2 * Math.PI) / n; facet(p, [at(i, r0, z), at(i + 1, r0, z), at(i + 1, r1, z - deep), at(i, r1, z - deep)], [-Math.cos(t), -Math.sin(t), 0.2]) }
  facet(p, Array.from({ length: n }, (_, i) => at(i, r1, z - deep)), [0, 0, 1])
}

const GAL = 37.3
/** Roof height of the conveyor gallery over x. */
const gal = (x: number) => (x < -93 ? 33.2 : x < 211 ? GAL : 36.4 - (x - 215.5) * 0.2825)

function build(detail: boolean) {
  const steel = new Part(), brick = new Part(), conc = new Part(), dark = brick, sign = new Part(), door = new Part(), green = new Part(), glass = new Part()
  const n = detail ? 10 : 6

  // ---- the batteries ----------------------------------------------------------
  const F = -4.3, DECK = 14.3, PL = 6.1 // oven face, charging deck, platform on the coke side
  // platform with its lit basement; the red channel cover along the edge
  const px0 = -303, px1 = 309.5
  bx(dark, px0, px1, -7, F, PL - 0.35, PL, 'SEWTB')
  bx(steel, px0, px1, -7.75, -7, PL - 0.75, PL - 0.1, 'SNEWTB')
  const nb = detail ? 128 : 10, bay = (px1 - px0) / nb
  const posts = Array.from({ length: nb - 1 }, (_, i) => (i + 1) * bay)
  if (detail) steelFacade({ brick, steel, glass }, [px0, -6.6], [px1, -6.6], 0, PL - 0.35, {
    win: posts.concat(px1 - px0).map((s) => ({ s0: s - bay + 0.35, s1: s - 0.35, h0: 4.05, h1: 5.5 })), deep: 0.12 }, true)
  else steelFacade({ brick, steel, glass }, [px0, -6.6], [px1, -6.6], 0, PL - 0.35, { win: [{ s0: 1, s1: px1 - px0 - 1, h0: 4.05, h1: 5.5 }], deep: 0.12 }, false)
  for (const s of posts) { const w = detail ? 0.13 : 0.35; bx(steel, px0 + s - w, px0 + s + w, -6.75, -6.6, 0, PL - 0.35, 'SEW') }
  bx(brick, px0, px1, -6.6, F, 0, PL - 0.35, 'EW'); bx(brick, px0, -296, F, 0, 0, PL, 'WNT')

  /** Battery blocks between the coal towers: body from x0 to x1, the ovens' two halves, roof finish. */
  const B: [number, number, [number, number, Part][]][] = [
    [-296, -102.75, [[-282, -196, conc], [-196, -102.75, dark]]],
    [-82.25, -1.6, [[-82.25, -1.6, conc]]],
    [22.1, 102.75, [[22.1, 102.75, conc]]],
    [123.25, 309.5, [[123.25, 309.5, dark]]],
  ]
  const R0: P2 = [11.8, 16.1], R1: P2 = [20.6, 22.6], NW = 23.6, rz = (y: number) => R0[1] + ((y - R0[0]) * (R1[1] - R0[1])) / (R1[0] - R0[0])
  for (const [x0, x1, roofs] of B) {
    const r0 = roofs[0][0], q = (p: Part, a: number, b: number, y0: number, z0: number, y1: number, z1: number, N: V3) => facet(p, [[a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1]], N)
    q(dark, x0, x1, F, PL, F, DECK, [0, -1, 0]); q(dark, x0, x1, F, DECK, R0[0], DECK, [0, 0, 1])
    q(green, r0, x1, R0[0], DECK, R0[0], R0[1], [0, -1, 0]); q(green, r0, x1, R1[0], R1[1], R1[0], 25.1, [0, -1, 0]); q(green, r0, x1, R1[0], 25.1, NW, 25.1, [0, 0, 1])
    q(green, r0, x1, NW, 21.2, NW, 25.1, [0, 1, 0]); q(dark, r0, x1, NW, 0, NW, 21.2, [0, 1, 0])
    if (detail) bx(green, r0, x1, NW, NW + 0.15, 20.9, 21.5, 'NEWTB') // girt over the seam of the two sheetings
    for (const [a, b, p] of roofs) {
      q(p, a, b, R0[0], R0[1], R1[0], R1[1], [0, 0, 1])
      if (detail) for (let k = Math.ceil((a + 1) / 6); k * 6 < b - 1; k++) { // a roof rib: top, two sides and the eaves end
        const x = k * 6, A = (o: number, h: number): V3 => [x + o, R0[0] + 0.1, rz(R0[0] + 0.1) + h], E = (o: number, h: number): V3 => [x + o, R1[0], R1[1] + h]
        facet(green, [A(-0.15, 0.3), A(0.15, 0.3), E(0.15, 0.3), E(-0.15, 0.3)], [0, 0, 1]); facet(green, [A(-0.15, -0.1), A(0.15, -0.1), A(0.15, 0.3), A(-0.15, 0.3)], [0, -1, 0])
        for (const o of [-1, 1]) facet(green, [A(o * 0.15, -0.1), E(o * 0.15, -0.1), E(o * 0.15, 0.3), A(o * 0.15, 0.3)], [o, 0, 0])
      }
    }
    for (const [x, N] of [[x0, -1], [x1, 1]] as const) facet(brick, [[x, F, PL], [x, R0[0], PL], [x, R0[0], DECK], [x, F, DECK]], [N, 0, 0])
    for (const [x, N] of [[x0, -1], [x1, 1]] as const) facet(brick, [[x, F, 0], [x, R0[0], 0], [x, R0[0], PL], [x, F, PL]], [N, 0, 0])
    for (const [x, N] of [[r0, -1], [x1, 1]] as const) facet(green, [[x, R0[0], 0], [x, NW, 0], [x, NW, 25.1], [x, R1[0], 25.1], [x, R1[0], R1[1]], [x, R0[0], R0[1]]], [N, 0, 0])
    if (x0 < r0) bx(brick, x0, r0, R0[0], R0[0], 0, DECK, 'N')
  }

  // ovens: buckstays and doors, 25 to a half battery; gas main, its flare pipes
  const halves: [number, number][] = [[-281.5, -243.7], [-238.8, -201], [-190, -149.4], [-144.6, -104.6], [-80.4, -44.4], [-39.6, -3.4], [23.9, 60.2], [65, 101], [125, 164.4], [169.2, 209.5], [220.8, 261.4], [266.2, 306.5]]
  for (const [a, b] of halves) {
    const N = detail ? 25 : 6, p = (b - a) / N, w = detail ? 0.2 : 1.5
    // dark buckstays under one long lintel, the rusty doors set back between them
    bx(dark, a - 0.3, b + 0.3, F - 0.52, F, DECK - 0.15, DECK + 0.3, 'SNEWTB')
    if (!detail) for (let i = 0; i < N; i++) { const c = a + (i + 0.5) * p; bx(door, c - w, c + w, F - 0.45, F, PL, DECK - 0.15, 'SEW') } // doors in bold groups, darker than the pipes
    else for (let i = 0; i <= N; i++) bx(dark, a + i * p - w, a + i * p + w, F - 0.45, F, PL, DECK - 0.15, 'SEW')
    if (detail) for (let i = 0; i < N; i++) {
      const c = a + (i + 0.5) * p
      bx(steel, c - 0.27, c + 0.27, F - 0.26, F, PL, DECK - 0.15, 'SEW')
      if (i % 5 === 2) bx(steel, c - 0.3, c + 0.3, -3.6, -2.9, DECK, 16.5, 'SNEW')
    }
    if (detail) for (const z of [7.6, 12]) bx(dark, a, b, F - 0.36, F - 0.26, z, z + 0.3, 'STB')
    // piers at both ends and the gas main on its stubs
    for (const [x0, x1] of [[a - 1.1, a - 0.55], [b + 0.55, b + 1.1]]) if (detail || x0 > b) bx(conc, x0, x1, F - 0.35, F, PL, DECK + 0.12, 'SNEWT')
    round(steel, [[[a - 0.3, -3.25, 17.3], 0.98], [[b + 0.3, -3.25, 17.3], 0.98]], detail ? 8 : 5)
    if (!detail) bx(steel, a + 1, b - 1, -3.5, -3, DECK, 16.6, 'SNEW')
    for (const f of detail ? [0.25, 0.75] : [0.5]) {
      const x = a + (b - a) * f, at = (z: number, r: number): [V3, number] => [[x, -4.1, z], r]
      if (detail) { round(steel, [at(17.2, 0.45), at(22.1, 0.45), at(22.3, 0.75), at(25.2, 1.1)], 7, 'a'); cup(dark, x, -4.1, 25.2, 1.1, 0.3, 1, 7); bx(steel, x - 1.7, x + 1.7, -5.6, -2.4, 18.55, 18.75, 'SNEWTB') }
      else round(steel, [at(17.2, 0.55), at(25.2, 1.15)], 4, 'b')
    }
    if (detail) for (const z of [18.95, 19.6]) beam(steel, [a, -1.5, z], [b, -1.5, z], 0.12, 0.12)
    if (detail) for (let i = 0; i <= 4; i++) { const x = a + 0.2 + ((b - a - 0.4) * i) / 4; bx(steel, x - 0.12, x + 0.12, -1.62, -1.38, DECK, 19.6, 'SNEW') }
  }
  // the passages between the halves
  for (let i = 0; i < halves.length; i += 2) { const c = (halves[i][1] + halves[i + 1][0]) / 2; bx(brick, c - 0.75, c + 0.75, F - 0.12, F, PL, 13, 'SEWT') }
  if (detail) railing(steel, [[px0 + 0.3, -6.9, PL], [px1 - 0.3, -6.9, PL]], { gap: 9 })
  // charging cars and the end stages
  for (const [a, b] of [[-146.6, -140], [-45.6, -39], [192.6, 199.2]]) { bx(steel, a, b, -0.5, 8.6, DECK + 0.7, 17.3, 'SNEWTB'); bx(dark, a + 0.5, b - 0.5, 0.5, 7.6, DECK, DECK + 0.7, 'SNEW'); bx(steel, a + 1, b - 2.6, 1, 4, 17.3, 18.6) }
  bx(steel, -295.6, -292.4, 0.2, 9, DECK, 21.9); bx(brick, 309.6, 319.6, F, 13.6, 0, 14.4, 'SNEWT'); bx(steel, 311.4, 319, 1, 9.4, 14.4, 18.4); bx(steel, 316.6, 319, 1, 7, 18.4, 21.9)
  // machines on the machine side, at both ends: green steel on legs
  for (const [a, b] of [[-304.5, -296.6], [-294.8, -284.2], [313.4, 324]] as P2[]) {
    bx(green, a, b, 14, 21.6, 10.6, 13.2, 'SNEWTB'); if (!detail) { bx(green, a + 0.8, b - 0.8, 15.6, 21, 13.2, 18.1); bx(green, a, a + 1, 15, 21, 0, 10.6, 'SNEW'); bx(green, b - 1, b, 15, 21, 0, 10.6, 'SNEW'); continue }
    bx(green, a + 0.8, b - 0.8, 15.6, 21, 13.2, 18.1)
    for (const x of [a + 0.5, b - 0.5]) for (const y of [14.6, 21]) bx(green, x - 0.4, x + 0.4, y - 0.4, y + 0.4, 0, 10.6, 'SNEW')
  }
  // coke cars straddling the quenching basin
  for (const [a, b, p] of [[-221.2, -212.2, green], [-210.6, -200.4, steel], [20.4, 32.6, steel], [297.2, 308.4, steel]] as [number, number, Part][]) {
    if (!detail) { bx(p, a, b, -21.3, -8, 6.6, 11.2, 'SNEWTB'); for (const y of [-20.6, -9]) bx(p, a + 0.3, b - 0.3, y - 0.6, y + 0.6, 0, 6.6, 'SNEW'); continue }
    bx(p, a, b, -21.6, -8, 6.6, 7.6, 'SNEWTB'); bx(dark, a + 0.9, b - 0.9, -20.4, -8.6, 7.6, 9.2, 'SNEW'); bx(p, a + 0.3, b - 0.3, -21, -8.2, 9.2, 11.2, 'SNEWTB')
    for (const x of [a + 0.7, b - 0.7]) for (const y of [-20.9, -9]) bx(p, x - 0.5, x + 0.5, y - 0.6, y + 0.6, 0, 6.6, 'SNEW')
    if (detail) { railing(steel, [[a + 0.4, -20.9, 11.2], [b - 0.4, -20.9, 11.2], [b - 0.4, -8.4, 11.2]], { gap: 6 }); for (const x of [a + 0.35, b - 0.35]) { beam(p, [x, -20.4, 4.4], [x, -17.4, 6.7], 0.3, 0.4); beam(p, [x, -9.4, 4.4], [x, -12.4, 6.7], 0.3, 0.4) } }
  }

  // ---- machine side: green sheds, half frames, ducts ----------------------------
  for (const [a, b] of [[-287.2, -246.4], [269.1, 309.4]]) { facet(green, [[a, NW, 22], [b, NW, 22], [b, 34, 22.5], [a, 34, 22.5]], [0, 0, 1]); bx(green, a, b, NW, 34, 0, 22, 'EW'); for (const x of [a, b]) facet(green, [[x, NW, 22], [x, 34, 22], [x, 34, 22.5]], [x === a ? -1 : 1, 0, 0]); bx(green, a, b, NW, 34, 0, 22.5, 'N') }
  bx(green, -287.2, -282, NW, NW, 0, 22, 'S')
  const step = detail ? 6 : 24
  for (const [a, b] of [[-197, -107], [-81, -57], [27, 99]]) {
    for (let x = a; x <= b + 0.1; x += step) { bx(green, x - 0.25, x + 0.25, 31.6, 32.4, 0, 14, 'SNEW'); beam(green, [x, 32.2, 13.9], [x, NW - 0.6, 21.92], 0.45, 0.8, [0, 0, 1], false) }
    beam(green, [a - 0.4, 32, 14.3], [b + 0.4, 32, 14.3], 0.9, 0.6)
  }
  for (const [a, b] of [[-232, -56], [172, 247]]) {
    const y = 25.4, z = 24.4
    round(green, [[[a, y, z], 0.85], [[b, y, z], 0.85]], n)
    for (let x = a + 4; x < b - 1; x += detail ? 12 : 48) if (x < -102.7 || x > -82.3) bx(green, x - 0.3, x + 0.3, NW, y + 0.3, 22.6, 23.8, 'NEWTB')
  }
  if (detail) { // the return duct of the east side, on posts
  round(green, [[[172, 31, 14.6], 0.85], [[247, 31, 14.6], 0.85]], n)
  for (let x = 175; x < 248; x += detail ? 11.5 : 23) bx(green, x - 0.25, x + 0.25, 30.7, 31.3, 0, 13.9, 'SNEW')
  for (const x of [172.9, 246.1]) round(green, [[[x, 31, 14.6], 0.84], [[x, 25.4, 24.4], 0.84]], n, '')
  }

  // ---- coal towers ------------------------------------------------------------
  const W: { brick: Part; steel: Part; glass: Part } = { brick, steel, glass }
  for (const [x0, x1] of [[-102.6, -82.4], [103, 123.1]]) {
    const y0 = -6.6, y1 = 13, t = 47.5, L = x1 - x0, sx = x0 + 6.6, sy = -8.8, lw = detail ? 0.12 : 0.24
    const bands = detail ? [19, 34.6, 37.2, 40.4, 44.2, 47.3] : [34.6], v = detail ? [0.06, L / 3, (2 * L) / 3, L - 0.06] : []
    const small = (l: number) => (detail ? [1 / 6, 1 / 2, 5 / 6].flatMap((f) => [{ s0: l * f - 0.8, s1: l * f + 0.5, h0: 35.4, h1: 36.6, bars: 1 }]) : [])
    // foot on the platform, set back on the coke side
    bx(brick, x0, x1, -4.6, y1, 0, 19, 'ENW'); steelFacade(W, [x0, -4.6], [x1, -4.6], 0, 19, { win: detail ? [1.4, 4, 11.5, 14.4, 17].map((s) => ({ s0: s, s1: s + 1.6, h0: 8.2, h1: 11, bars: 1, rails: [9.6] })) : [], w: lw }, detail)
    facet(brick, [[x0, y0, 19], [x1, y0, 19], [x1, -4.6, 19], [x0, -4.6, 19]], [0, 0, -1])
    for (const [a, b, l] of [[[x1, y0], [x1, y1], y1 - y0], [[x1, y1], [x0, y1], L], [[x0, y1], [x0, y0], y1 - y0], [[x0, y0], [x1, y0], L]] as [P2, P2, number][])
      steelFacade(W, a, b, 19, t - 0.35, { v: v.map((s) => (s * l) / L), h: bands, win: a[1] === y1 && b[1] === y1 ? [] : small(l).filter((q) => a[1] !== b[1] || q.s1 < 6 || q.s0 > 13.5), w: lw, d: 0.07 }, detail)
    bx(steel, x0 - 0.12, x1 + 0.12, y0 - 0.12, y1 + 0.12, t - 0.35, t, 'SNEWB'); bx(dark, x0 - 0.12, x1 + 0.12, y0 - 0.12, y1 + 0.12, t - 0.35, t, 'T')
    // stair shaft on the coke side, with its strip of glass
    bx(brick, sx, sx + 6.6, sy, y0, 13.6, 45.2, 'EW'); steelFacade(W, [sx, sy], [sx + 6.6, sy], 13.6, 45.2, { win: [{ s0: 0.5, s1: 2.1, h0: 15, h1: 20, rails: detail ? [16.7, 18.3] : [] }, { s0: 0.5, s1: 2.1, h0: 22, h1: 39.4, rails: detail ? [24.5, 27, 29.5, 32, 34.5, 37] : [] }] }, detail)
    bx(brick, sx, sx + 6.6, sy, -4.6, 13.6, 13.6, 'B'); bx(brick, sx, sx + 6.6, y0, -4.6, 13.6, 19, 'EW'); bx(dark, sx - 0.1, sx + 6.7, sy - 0.1, y0, 45.2, 45.5, 'SEWTB')
    if (detail) { railing(steel, [[sx, y0 - 0.2, 45.5], [sx, sy, 45.5], [sx + 6.6, sy, 45.5], [sx + 6.6, y0 - 0.2, 45.5]], { gap: 2.2 }); beam(dark, [x0 + 4, 4, t], [x0 + 4, 4, t + 4], 0.12, 0.12, [1, 0, 0]) }
  }
  // the two slim concrete towers
  for (const [x0, x1] of [[-198.4, -192.2], [212.3, 218.5]]) {
    bx(conc, x0, x1, -5, 13.9, 0, 42, 'EWNS'); bx(steel, x0 - 0.1, x1 + 0.1, -5.1, 14, 41.9, 42.2, 'SNEWB'); bx(dark, x0 - 0.1, x1 + 0.1, -5.1, 14, 41.9, 42.2, 'T')
    if (detail) for (const x of [x1]) bx(steel, x, x + 0.1, 3.4, 5.4, 36.6, 39.2, 'SNETB')
  }

  // ---- middle: open steel frame over a concrete base, and the quenching shaft ------
  steelFacade({ brick: conc, steel: conc, glass: dark }, [-1.6, F], [22.1, F], 0, DECK, { win: [0.9, 6.8, 12.7, 18.6].map((s) => ({ s0: s, s1: s + 4.4, h0: PL + 0.1, h1: 13.2 })), deep: 0.9 }, detail)
  bx(conc, -1.6, 22.1, F, 13, 0, DECK, 'NT')
  const fx = [-1.1, 6.4, 13.9, 21.5], fy = [-3.7, 9.8]
  for (const x of fx) for (const y of fy) bx(steel, x - 0.25, x + 0.25, y - 0.25, y + 0.25, DECK, 27, 'SNEW')
  for (const y of fy) for (const z of detail ? [20.5, 27] : [27]) beam(steel, [fx[0] - 0.4, y, z], [fx[3] + 0.4, y, z], 0.42, 0.5)
  for (const x of fx) beam(steel, [x, fy[0], 26.95], [x, fy[1], 26.95], 0.4, 0.45, [0, 0, 1], false)
  for (const x of detail ? [8.2, 11.4] : [9.8]) beam(steel, [x, 12.5, 23.6], [x, -7.4, 31], 0.4, 0.7) // hoist track
  bx(steel, 7.6, 12, -4.6, -3.4, 26.8, 29.4, 'SNEWTB')
  if (detail) for (const y of fy) for (let i = 0; i < 3; i++) for (const [a, b] of [[DECK, 20.5]]) { beam(steel, [fx[i], y, a], [fx[i + 1], y, b], 0.14, 0.14); beam(steel, [fx[i], y + 0.2, b], [fx[i + 1], y + 0.2, a], 0.14, 0.14) }
  bx(brick, -0.5, 21, 13, 33, 0, 12.6, 'NEWT'); facet(dark, [[-0.5, 13, 9.4 + 3.4], [21, 13, 12.8], [21, 23.8, 16.4], [-0.5, 23.8, 16.4]], [0, 0, 1])
  for (const [x, N] of [[-0.5, -1], [21, 1]] as const) facet(brick, [[x, 13, 12.6], [x, 23.8, 12.6], [x, 23.8, 16.4], [x, 13, 12.8]], [N, 0, 0])
  bx(brick, -0.5, 21, 13, 23.8, 12.6, 16.4, 'N')
  {
    const x0 = 5.2, x1 = 14.6, y0 = 23.9, y1 = 32, ring = (z: number, o: number): V3[] => [[x0 - o, y0 - o, z], [x1 + o, y0 - o, z], [x1 + o, y1 + o, z], [x0 - o, y1 + o, z]]
    const N: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]], lv: [number, number][] = [[12.6, 0], [27, 0], [36.5, 1]]
    for (let j = 0; j < 2; j++) { const a = ring(...lv[j]), b = ring(...lv[j + 1]); for (let i = 0; i < 4; i++) { const k = (i + 1) % 4; facet(dark, [a[i], a[k], b[k], b[i]], N[i])
      if (detail) for (const [c, d] of [[0, 0.5], [0.5, 1]]) { const P = (s: V3, t: V3, f: number): V3 => [0, 1, 2].map((q) => s[q] + (t[q] - s[q]) * f + N[i][q] * 0.1) as V3; beam(steel, P(a[i], b[i], c), P(a[k], b[k], d), 0.22, 0.2, N[i]); beam(steel, P(a[k], b[k], c), P(a[i], b[i], d), 0.22, 0.26, N[i]) } } }
    const a = ring(36.5, 1), b = ring(36.5, 0.5), c = ring(33.5, 0.3)
    for (let i = 0; i < 4; i++) { const k = (i + 1) % 4, m = N[i].map((v) => -v) as V3; facet(steel, [a[i], a[k], b[k], b[i]], [0, 0, 1]); facet(dark, [b[i], b[k], c[k], c[i]], m) }
    facet(dark, c, [0, 0, 1])
  }

  // ---- conveyor gallery and its bridges ---------------------------------------
  /** A covered conveyor from a to b (plan), roof heights za and zb, `deep` high. Red sheeting over brick, or all sheeting. */
  const conveyor = (a: P2, b: P2, za: number, zb: number, wide: number, deep: number, red: number, ends = '', seg = 7) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m: P2 = [t[1], -t[0]], h = wide / 2
    const at = (s: number, o: number, d: number): V3 => [a[0] + t[0] * s + m[0] * o, a[1] + t[1] * s + m[1] * o, Math.max(0, za + ((zb - za) * s) / l - d)]
    facet(dark, [at(0, -h - 0.15, 0), at(l, -h - 0.15, 0), at(l, h + 0.15, 0), at(0, h + 0.15, 0)], [0, 0, 1])
    facet(red < deep ? brick : steel, [at(0, -h, deep), at(l, -h, deep), at(l, h, deep), at(0, h, deep)], [0, 0, -1])
    for (const o of [-1, 1]) {
      const N: V3 = [m[0] * o, m[1] * o, 0], quad = (p: Part, s0: number, s1: number, d0: number, d1: number) => facet(p, [at(s0, o * h, d1), at(s1, o * h, d1), at(s1, o * h, d0), at(s0, o * h, d0)], N)
      facet(dark, [at(0, o * h, 0.22), at(l, o * h, 0.22), at(l, o * (h + 0.15), 0.22), at(0, o * (h + 0.15), 0.22)], [0, 0, -1])
      facet(dark, [at(0, o * (h + 0.15), 0.22), at(l, o * (h + 0.15), 0.22), at(l, o * (h + 0.15), 0), at(0, o * (h + 0.15), 0)], N)
      if (red < deep) {
        const k = detail ? Math.max(2, Math.round(l / seg)) : 1, w = 0.55
        for (let i = 0; i < k; i++) { const s0 = (l * i) / k, s1 = (l * (i + 1)) / k; if (detail) { quad(steel, s0, s1 - 2 * w, 0.22, red); quad(conc, s1 - 2 * w, s1, 0.22, red) } else quad(steel, s0, s1, 0.22, red) }
        quad(brick, 0, l, red, deep)
      } else quad(steel, 0, l, 0.22, deep)
    }
    for (const [q, s, k] of [['a', 0, -1], ['b', l, 1]] as const) if (ends.includes(q)) {
      const N: V3 = [t[0] * k, t[1] * k, 0]
      facet(brick, [at(s, -h, deep), at(s, h, deep), at(s, h, 0), at(s, -h, 0)], N)
      for (const o of [-1, 1]) facet(brick, [at(s, o * h, 0.22), at(s, o * (h + 0.15), 0.22), at(s, o * (h + 0.15), 0), at(s, o * h, 0)], N)
    }
  }
  conveyor([-192, -41.8], [-97.8, -41.8], 33.2, 33.2, 3.4, 3.9, 1.9)
  conveyor([-88.6, -41.4], [109, -41.4], GAL, GAL, 4.2, 4.1, 1.9)
  conveyor([118.6, -40.6], [205, -40.6], GAL, GAL, 5.6, 4.1, 1.9)
  conveyor([211.4, -40.7], [325.4, -40.7], gal(211.4), gal(325.4), 6, 4, 1.9, 'b')
  /** Corner towers: a box between zb and zt on four legs. */
  const corner = (x0: number, x1: number, y0: number, y1: number, zb: number, zt: number, p: Part) => {
    bx(p, x0, x1, y0, y1, zb, zt - 0.25, 'SNEWB'); bx(dark, x0 - 0.12, x1 + 0.12, y0 - 0.12, y1 + 0.12, zt - 0.25, zt, 'SNEWTB')
    if (detail && p === brick) for (const y of [y0, y1]) { const o = y === y0 ? -0.07 : 0.07; for (const z of [zb + 0.1, zb + (zt - zb) / 2, zt - 2.6]) bx(steel, x0, x1, Math.min(y, y + o), Math.max(y, y + o), z, z + 0.14, y === y0 ? 'STB' : 'NTB'); for (const x of [x0 + 0.1, (x0 + x1) / 2, x1 - 0.1]) bx(steel, x - 0.08, x + 0.08, Math.min(y, y + o * 1.7), Math.max(y, y + o * 1.7), zb, zt - 0.25, y === y0 ? 'SEW' : 'NEW') }
    if (!detail) { const x = (x0 + x1) / 2; for (const y of [y0 + 0.9, y1 - 0.9]) bx(steel, x - 0.6, x + 0.6, y - 0.6, y + 0.6, 0, zb, 'SNEW'); return }
    for (const x of [x0 + 0.4, x1 - 0.4]) for (const y of [y0 + 0.4, y1 - 0.4]) bx(steel, x - 0.35, x + 0.35, y - 0.35, y + 0.35, 0, zb, 'SNEW')
    for (const z of [zb - 0.5, (zb + 3) * 0.5]) { for (const y of [y0 + 0.4, y1 - 0.4]) beam(steel, [x0 + 0.4, y, z], [x1 - 0.4, y, z], 0.35, 0.45, [0, 0, 1], false); for (const x of [x0 + 0.4, x1 - 0.4]) beam(steel, [x, y0 + 0.4, z], [x, y1 - 0.4, z], 0.35, 0.45, [0, 0, 1], false) }
  }
  corner(-198.7, -192, -45.4, -38, 23.2, 34.6, steel); corner(-97.8, -88.6, -46, -37.6, 25, 38.6, brick); corner(109, 118.6, -46, -35.4, 25, 38.6, brick); corner(205, 211.4, -46, -35.6, 25, 38.6, brick)
  conveyor([-195.3, -38], [-195.3, -5], 30.3, 40.2, 3.4, 3.3, 9)
  conveyor([-92.7, -37.6], [-92.7, -8.8], 35.2, 43.7, 3.6, 3.9, 1.9)
  conveyor([112.9, -35.4], [112.9, -8.8], 35.6, 43.7, 3.6, 3.9, 1.9)
  conveyor([208.8, -36.1], [215.4, -4.7], 32.27, 40.2, 3.4, 3.3, 9)

  // trestles under the gallery: raking legs with cross members
  const tr = (x: number, y: number, top: number, spread: number, wide: number) => {
    const y0 = (z: number) => wide / 2 + (spread * (top - z)) / top
    for (const s of [-1, 1]) beam(steel, [x, y + s * y0(0), 0], [x, y + s * y0(top), top], 0.55, 0.55, [1, 0, 0], false)
    for (const f of detail ? [0.4, 0.78] : []) beam(steel, [x, y - y0(top * f), top * f], [x, y + y0(top * f), top * f], 0.32, 0.45, [0, 0, 1], false)
  }
  const off = [-272, -145, -39.5, 60.5, 165, 311]
  for (const [a, b, k] of detail ? [[-178, -112, 4], [-72, 94, 9], [134, 192, 4], [228, 290, 4]] : [[-168, -120, 2], [-60, 84, 5], [140, 186, 2], [232, 280, 2]]) for (let i = 0; i < k; i++) { let x = a + ((b - a) * i) / (k - 1); if (off.some((o) => Math.abs(o - x) < 2)) x += 4; tr(x, x < -93 ? -41.8 : x < 110 ? -41.4 : -40.7, gal(x) - (x < -93 ? 3.9 : x > 211 ? 3.8 : 4.05), 1.6, x > 110 ? 4 : 2.6) }

  // ---- gas-pipe bridges over the basin and the main they feed ----------------------
  const MZ = 15.2, my = -46.8
  round(steel, [[[-261, my, MZ], 0.85], [[247, my, MZ], 0.85]], detail ? 10 : 5)
  for (let x = -250; x < 246; x += detail ? 32 : 80) for (const o of detail ? [-0.5, 0.5] : [0]) bx(steel, x - 0.2, x + 0.2, my + o - 0.2, my + o + 0.2, 0, MZ - 0.4, 'SNEW')
  for (const x of [-260, -221.8, -166, -123.5, -60.7, -18.5, 39.4, 81.5, 144.6, 186.9, 246, 281.5]) {
    const y0 = x === 281.5 ? -37 : my, y1 = -4.2, w = 1.25, g = 15.2, zt = 17.1, zb = 14
    if (!detail) { round(steel, [[[x, y0, g], 0.8], [[x, y1, g], 0.8]], 5, ''); bx(steel, x - w, x + w, y0 + 1, y1 - 1.5, 15.85, 16.2, 'SNEWTB'); bx(steel, x - 0.9, x + 0.9, -36.5, -35.9, 0, 15.85, 'SNEW'); continue }
    round(steel, [[[x, y0, g], 0.7], [[x, y1, g], 0.7]], 8)
    round(steel, [[[x, y1 + 0.1, g - 0.4], 0.68], [[x, -3.25, 17.2], 0.68]], 8, 'a')
    const k = 5, Y = (i: number) => y0 + 1 + ((y1 - 1.5 - y0 - 1) * i) / k
    for (const s of [-1, 1]) {
      for (const z of [zt, zb]) beam(steel, [x + s * w, Y(0) - 0.14, z], [x + s * w, Y(k) + 0.14, z], 0.28, 0.3)
      for (let i = 0; i <= k; i++) beam(steel, [x + s * w, Y(i), zb], [x + s * w, Y(i), zt], 0.24, 0.24, [1, 0, 0], false)
    }
    for (let i = 0; i <= k; i += 5) beam(steel, [x - w, Y(i), zb], [x + w, Y(i), zb], 0.24, 0.24, [0, 0, 1], false)
    // portal under the outer end
    for (const y of [-35.4, -39]) if (x !== 281.5 || y > -36) {
      for (const s of [-1, 1]) bx(steel, x + s * w - 0.14, x + s * w + 0.14, y - 0.22, y + 0.22, 0, zb - 0.1, 'SNEW')
      for (const z of [7.5, zb - 0.3]) beam(steel, [x - w, y, z], [x + w, y, z], 0.28, 0.36, [0, 0, 1], false)
    }
  }

  // ---- coke screening building behind the batteries --------------------------------
  const wf = (a: P2, b: P2, h0: number, h1: number, rows: [number, number][], m: number, P = W) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), M = detail || rows[0]?.[0] === 28 ? m : Math.ceil(m / 3)
    steelFacade(P, a, b, h0, h1, { win: rows.flatMap(([z0, z1]) => Array.from({ length: M }, (_, i) => ({ s0: (l * (i + 0.12)) / M, s1: (l * (i + 0.88)) / M, h0: z0, h1: z1, bars: detail && P === W ? Math.round((l / m) * 0.42) : 0, rails: detail && P === W && z1 - z0 > 3 ? [(z0 + z1) / 2] : [] }))) }, detail)
  }
  const cap = (x0: number, x1: number, y0: number, y1: number, z: number) => { bx(dark, x0 - 0.1, x1 + 0.1, y0 - 0.1, y1 + 0.1, z - 0.35, z, 'SNEWTB') }
  const D = { brick: conc, steel: conc, glass: dark }
  // west part: concrete legs, brick with two rows of windows, a concrete bunker, open top floor
  wf([-50.6, 68.4], [-50.6, 50.4], 0, 6, [[0, 5.2]], 2, D); wf([-50.6, 68.4], [-50.6, 50.4], 6, 18.6, [[7, 9.4], [12, 15.8]], 2); wf([-50.6, 68.4], [-50.6, 50.4], 18.6, 33, [[28, 32.2]], 3, D)
  wf([-32.4, 68.4], [-50.6, 68.4], 0, 6, [[0, 5.2]], 2, D); wf([-32.4, 68.4], [-50.6, 68.4], 6, 18.6, [[7, 9.4], [12, 15.8]], 2); wf([-32.4, 68.4], [-50.6, 68.4], 18.6, 33, [], 1, D)
  bx(conc, -50.6, -32.4, 50.4, 68.4, 10.4, 33, 'S'); cap(-50.6, -32.4, 50.4, 68.4, 33.3)
  // middle part, the tallest
  bx(brick, -32.4, -16.4, 50.4, 69, 21, 45, 'S'); bx(brick, -32.4, -32.4, 68.4, 69, 0, 33.3, 'W'); wf([-16.4, 69], [-32.4, 69], 0, 45, [[7, 9.4], [12, 15.8], [38, 41]], 2); wf([-32.4, 69], [-32.4, 50.4], 33.3, 45, [[38, 41]], 3); wf([-16.4, 50.4], [-16.4, 69], 26, 45, [[39.8, 42.6]], 2)
  cap(-32.4, -16.4, 50.4, 69, 45.3)
  if (detail) for (const y of [56, 66]) { round(steel, [[[-24, y, 45.3], 0.7], [[-24, y, 48.2], 0.7]], 8, 'b'); bx(steel, -26.4, -21.6, y - 0.6, y + 0.6, 46.2, 47.2, 'SNEWTB') }
  bx(brick, -16.4, -5.7, 50.4, 69, 0, 26.1, 'NE'); bx(brick, -16.4, -5.7, 50.4, 69, 21, 26.1, 'S'); cap(-16.3, -5.7, 50.4, 69, 26.4)
  // low hall and the part joined to the batteries
  wf([-50.6, 50.4], [-50.6, 32], 0, 5, [[0.3, 4]], 3, { brick, steel, glass: dark }); wf([-50.6, 50.4], [-50.6, 32], 5, 10.1, [[6, 8.6]], 3); wf([-50.6, 32], [-31, 32], 0, 10.1, [[6, 8.6]], 3); cap(-50.6, -31, 32, 50.3, 10.4)
  wf([-31, 50.4], [-31, NW], 10, 21, [[14, 17.4]], 4); bx(brick, -31, -31, NW, 32, 0, 10, 'W'); bx(brick, -32.4, -31, 50.4, 50.4, 10, 21, 'S'); wf([-5.7, NW], [-5.7, 50.4], 0, 21, [[6, 8.6], [14, 17.4]], 4); cap(-31, -5.7, NW + 0.1, 50.3, 21.3)
  // its bridges to the coke loading house
  conveyor([-16.4, 59.8], [44, 59.8], 40.8, 21.9, 4.2, 3.4, 9); conveyor([-5.7, 42.2], [44, 42.2], 10.8, 23.4, 4.4, 3.4, 9)
  bx(brick, 44, 52, 34, 67, 14, 26.3, 'SNEWB'); cap(44, 52, 34, 67, 26.6)
  for (const x of [44.5, 51.5]) for (const y of [34.5, 45, 56, 66.5]) bx(conc, x - 0.45, x + 0.45, y - 0.45, y + 0.45, 0, 14, 'SNEW')
  if (detail) for (const x of [44, 52]) { const s = x === 44 ? -0.07 : 0.07; for (const z of [16.4, 20.4, 24.4]) bx(steel, Math.min(x, x + s), Math.max(x, x + s), 34, 67, z, z + 0.14, x === 44 ? 'WTB' : 'ETB') }
  conveyor([52, 53], [134, 53], 24.6, 6.6, 2.8, 2.6, 9, 'b'); for (const x of [75, 98, 118]) tr(x, 53, 24.6 - (x - 52) * 0.2195 - 2.5, 0.6, 1.8)

  // ---- lettering on the west tower ---------------------------------------------------
  if (detail) {
    const X = -198.4, line = (word: string, u0: number, v0: number, size: number, w = 0.2) => {
      let u = 0
      for (const ch of word) { const [pen, adv] = glyph(ch); strokes(sign, pen.paths, { width: w, depth: 0.2, place: (a, b, d) => [X - 0.02 - d, 13.9 - (u0 + (u + a) * size), v0 + b * size] }); u += adv }
    }
    line('Kokerei', 3.2, 32.6, 1.75); line('Zollverein', 3.2, 30.1, 1.75); line('RAG', 4.1, 36, 2.3, 0.14)
  }

  const red = (p: V3) => (p[1] < -2.8 && p[1] > -7 && p[2] > 6 && p[2] < 20 ? 0.85 : 0) // the light installation on the oven front
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: steel, material: { ...finish('kokerei-steel', 0x745142, 0.8), floodlight: red } },
    { part: conc, material: finish('kokerei-concrete', 0xb3af9b) },
    { part: dark, material: { ...finish('kokerei-brick', 0x5a504a), floodlight: red } },
    { part: green, material: finish('kokerei-green', 0x718573, 0.7) },
    { part: glass, material: finish('window-basement', 0x78848a, 0.4) },
    { part: sign, material: finish('kokerei-sign', 0xf2f0ea) },
    { part: door, material: { ...finish('kokerei-doors', 0x634539, 0.8), floodlight: red } }, // low only: the detail's doors are thin enough for the steel
  ]
  return list.filter((p) => p.part.triangles)
}

/** Single strokes of the sign's grotesque, cap height 1, with the advance. */
function glyph(ch: string): [Pen, number] {
  const p = new Pen(), x = 0.72, r = 0.27, o = 0.1
  const bowl = () => p.circle([o + r, x / 2], r, x / 2 - 0.08, 8)
  switch (ch) {
    case 'K': p.moveTo([o, 0]).lineTo([o, 1]); p.moveTo([0.66, 1]).lineTo([o + 0.12, 0.45]); p.moveTo([0.28, 0.6]).lineTo([0.7, 0]); return [p, 0.86]
    case 'k': p.moveTo([o, 0]).lineTo([o, 1]); p.moveTo([0.5, x]).lineTo([o + 0.1, 0.34]); p.moveTo([0.24, 0.45]).lineTo([0.54, 0]); return [p, 0.7]
    case 'Z': p.moveTo([0.06, 0.92]).lineTo([0.62, 0.92]).lineTo([0.1, 0.08]).lineTo([0.66, 0.08]); return [p, 0.82]
    case 'o': bowl(); return [p, 0.84]
    case 'l': p.moveTo([o, 0]).lineTo([o, 1]); return [p, 0.34]
    case 'i': p.moveTo([o, 0]).lineTo([o, x]); p.moveTo([o, 0.86]).lineTo([o, 1.02]); return [p, 0.34]
    case 'r': p.moveTo([o, 0]).lineTo([o, x]); p.moveTo([o, 0.4]).quadTo([o + 0.06, x - 0.1], [0.42, x - 0.09], 4); return [p, 0.52]
    case 'n': p.moveTo([o, 0]).lineTo([o, x]); p.moveTo([o, 0.4]).quadTo([o + 0.04, x - 0.08], [0.34, x - 0.08], 4).quadTo([0.54, x - 0.08], [0.54, 0.4], 4).lineTo([0.54, 0]); return [p, 0.78]
    case 'v': p.moveTo([0.04, x]).lineTo([0.28, 0.04]).lineTo([0.52, x]); return [p, 0.66]
    case 'e': p.moveTo([o + 0.02, x / 2 - 0.01]).lineTo([o + 2 * r, x / 2 - 0.01]).arc([o + r, x / 2 - 0.01], (Math.PI * 1.72), 8); return [p, 0.8]
    case 'R': p.moveTo([o, 0]).lineTo([o, 0.93]).lineTo([0.42, 0.93]).quadTo([0.68, 0.93], [0.68, 0.69], 4).quadTo([0.68, 0.45], [0.42, 0.45], 4).lineTo([o, 0.45]); p.moveTo([0.42, 0.45]).lineTo([0.7, 0]); return [p, 0.84]
    case 'A': p.moveTo([0.02, 0]).lineTo([0.4, 0.96]).lineTo([0.78, 0]); p.moveTo([0.18, 0.3]).lineTo([0.62, 0.3]); return [p, 0.86]
    case 'G': p.moveTo([0.78, 0.76]).quadTo([0.68, 0.94], [0.44, 0.94], 4).quadTo([0.07, 0.94], [0.07, 0.5], 5).quadTo([0.07, 0.06], [0.44, 0.06], 5).quadTo([0.78, 0.06], [0.78, 0.46], 5).lineTo([0.46, 0.46]); return [p, 0.9]
  }
  throw new Error('no glyph ' + ch)
}

/**
 * A brick chimney `top` metres above the ground, standing on y = 0 a little under it.
 * The four inner ones are bound with iron bands all the way up (photos "Weisse Seite",
 * "Suedseite"); the two tall outer ones are smooth red brick with bands at the top only
 * ("Schornstein", "Blick zur Essener City2").
 */
function chimney(top: number, rb: number, rt: number, detail: boolean) {
  const brick = new Part(), iron = new Part(), dark = new Part(), n = detail ? 28 : 16, H = top + 0.3, tall = top > 90
  // radius on the drawn, straight-sided rings, so that bands and rungs keep their distance from the brick
  const cut = H * (tall ? 0.86 : 0.78), zs = detail ? [0, 6, 14, 26, 42, 58] : [0, 14, 40], ring = [...zs, cut, H - 1.2, H]
  const curve = (z: number) => rt + (rb - rt) * Math.pow(1 - z / H, 1.35)
  const r = (z: number) => { const i = Math.max(1, ring.findIndex((q) => q >= z - 1e-6)), a = ring[i - 1], b = ring[i]; return curve(a) + ((curve(b) - curve(a)) * (z - a)) / (b - a) }
  const c = (z: number, d = 0): [V3, number] => [[0, 0, z], r(z) + d]
  round(brick, [...zs, cut].map((z) => c(z)), n, ''); round(dark, [cut, H - 1.2].map((z) => c(z)), n, '')
  round(dark, [c(H - 1.2), c(H - 1.2, 0.14), c(H, 0.14), [[0, 0, H], rt - 0.45]], n, ''); cup(dark, 0, 0, H, rt - 0.45, rt - 0.6, 3, n)
  // iron bands, 2.9 m apart; bolder and fewer in the low model
  for (let z = tall ? H * 0.86 : detail ? 4 : 10; z < H - 2; z += detail ? 2.9 : tall ? 4.6 : 8.7) { const h = detail ? 0.16 : 0.34; round(iron, [c(z), c(z, 0.09), c(z + h, 0.09), c(z + h)], n, '') }
  // the flue's brick chamber on the ovens' side
  bx(brick, -1.7, 1.7, 0, rb + 3.4, 0, 2.6, 'EWNT')
  if (detail) { // rungs in their guard
    const at = (z: number, u: number, o: number): V3 => [-(r(z) + o), u, z], N = 14
    for (const u of [-0.3, 0.3]) for (let i = 0; i < N; i++) { const a = 3 + ((H - 4) * i) / N, b = 3 + ((H - 4) * (i + 1)) / N; beam(iron, at(a, u, 0.22), at(b, u, 0.22), 0.09, 0.09, [1, 0, 0]) }
    for (let z = 4; z < H - 1.5; z += 2.9) beam(iron, at(z, 0, 0.1), at(z, 0, 0.26), 0.7, 0.1)
  }
  return [
    { part: brick, material: tall ? finish('kamin-brick-red', 0x855a4c) : finish('kamin-brick', 0x8a6e60) }, { part: iron, material: finish('kamin-iron', 0x5d463f, 0.7) }, { part: dark, material: tall ? finish('kamin-soot-red', 0x6e4f45) : finish('kamin-soot', 0x6f5f57) },
  ] as { part: Part; material: MaterialSpec }[]
}

const LOW = [6500, 250_000], FINE = [40_000, 1_500_000]
if (import.meta.main) for (const [file, make, cap] of [
  ['essen-zollverein-kokerei', () => build(false), LOW], ['essen-zollverein-kokerei.detail', () => build(true), FINE],
  ['essen-zollverein-kamin-98', () => chimney(98.4, 3.6, 2, false), LOW], ['essen-zollverein-kamin-98.detail', () => chimney(98.4, 3.6, 2, true), FINE],
  ['essen-zollverein-kamin-81', () => chimney(80.9, 3.3, 1.95, false), LOW], ['essen-zollverein-kamin-81.detail', () => chimney(80.9, 3.3, 1.95, true), FINE],
] as [string, () => { part: Part; material: MaterialSpec }[], number[]][]) {
  if (process.argv[2] && !file.includes(process.argv[2])) continue
  const parts = make(), tris = () => parts.reduce((n, p) => n + p.part.triangles, 0), t0 = tris(), b0 = writeGlb('size', parts).length
  console.log(file, t0, b0, parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
  // the 620 m block has its open backs closed by hand: filling them here lays two colours on one plane
  const room = roomFor(t0, cap[0], b0, cap[1]); if (file === 'essen-zollverein-kokerei.detail') closeSides(parts, Math.min(room.tris, room.bytes / 64)); else closeUp(parts, room)
  const glb = writeGlb(file.replace('.detail', ''), parts, { license: 'CC0-1.0' })
  writeFileSync(new URL(`../models/${file}.glb`, import.meta.url), glb)
  console.log(file, t0, '->', tris(), 'triangles', glb.length, 'bytes')
}
