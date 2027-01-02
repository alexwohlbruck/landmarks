/**
 * Parkovyi (Park) Bridge, Kyiv (1956-57): pedestrian and cycle suspension bridge over the Dnipro to Trukhaniv Island -
 * procedural, CC0-1.0, no textures.   bun generators/kyiv-parkovyi-bridge.ts   (FAST=1 skips the search for open backs)
 *
 * Two pale steel portals, two stiff chains in place of cables, laddered hangers every 10 m, a low steel deck
 * with red cast-iron railings and a red cycle lane, concrete portal piers on granite plinths, three approach spans that
 * fall to the island. Writes the low model and models/kyiv-parkovyi-bridge.detail.glb.
 *
 * Frame: x across (to the south-east, downstream), y along the bridge to the island (compass 33.09), z up, metres. Anchor
 * 30.534077, 50.456621 = middle of the OSM outline. z = 0 is the drawn river (90.5 m); piers and abutments run down to it.
 *
 * SOURCES
 * - OSM (ODbL): outline way/696988570 (436 x 8.1 m), deck way/163254636, street lamps, which stand over the piers:
 *   they put the piers at y = -196, -136, 44, 104, 140, 176 and the ends of the spans at about -214 and 212.
 * - Published (uk.wikipedia.org "Парковий міст через Дніпро (Київ)"): 429 m long; spans 17.9 + 60 + 180 + 60 + 3 x 36 m;
 *   deck 7 m, cycle lane 3 m. Its pylon height (32 m) and clearance (26 m) do not fit the photos, see below.
 * - State: in use, no war damage reported there (revision of 27 December 2026); photos of 22 May and 29 June 2025.
 * - Photos (Wikimedia Commons, all licensed):
 *   Парковий пішохідний міст через Дніпро 1, 3 (2025-05-22, CC BY-SA 4.0): from the hill, upstream; camera fit
 *   Kyiv - Trukhaniv bridge (2025-06-29, CC BY-SA 4.0): from the hill; camera fit, piers, colours
 *   Парковий пішохідний міст - детальна панорама (2020-06-28, CC BY-SA 4.0): whole bridge from downstream; camera fit, right bank
 *   Парковий пішохідний міст DJI 0210, 0218, 0227 (2019-12-15, CC BY-SA 4.0): from above, chains, fans, lights
 *   Симетрія пішоходного мосту (2016-03-11, CC BY-SA 4.0): portal, hangers, railings, lanterns
 *   Мішт пішохідний знизу вигляд (2018, CC BY-SA 4.0): underside, girder, ladder hangers
 *   Kyiv - Pedestrian bridge support; - from the bank (2018, CC BY-SA 4.0): pier, girder
 *   Парковий міст вночі (2021-10-30, CC BY-SA 4.0); Пішохідний міст Київ 05 (2019): blue lights, lit piers
 *   Authors in the catalog's references.
 *
 * MEASURED by a joint fit of two cameras to 26 points (mean error about 1.5 px) and a third to the panorama (3 px), scale
 *   from the spans: portal tops 43.5 m and deck 19.1 m at the portals, 19.5 m at mid-span, 16.2 / 13.5 / 10.7 m over the
 *   island piers, 19.1 m over the bank pier, 18.8 m at the bank end; chain heights at 20 hangers; stabilising bars 24.5 m;
 *   plinths 3 m; planes of the chains 7.8 m apart.
 * ESTIMATED from photos: sections of chains, hangers, columns, girder and piers, all lattices, lanterns, fans. Thin members
 *   are drawn at least 0.1 m thick.
 * RIGHT BANK: the map's ground is smoothed: it reaches the deck's height at y = -205.5, 8 m before the real landing (-214), and
 *   lies 3.5 m over it there. The deck therefore ends at -205.5, 0.6 m above its photographed height, and the bank pier shows
 *   only its head.
 * SIMPLIFIED OR LEFT OUT: railings are bars for the cast pattern, rivets, ladders and cages on the piers, cabins and pipes
 *   under the deck, banners, graffiti, rope-jumping gear, scrub and rubble round the plinths, stairs on the island bank.
 * NIGHT: blue light lines on chains, hangers and columns (colour changes; violet in 2019), warm lanterns, lit piers, as up
 *   to 2021. In a photo of December 2023 only lanterns are on.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { band, piecewise, stations, tube } from './bridge-kit'
import { closeUp, roomFor } from './close-backs'

const T = [-136, 44], ENDS = [-196, 104], W = -205.5, E = 217.9, XC = 3.9, TOP = 43.5, MID = -46
/** Top of the deck. */
const DECK = piecewise([[W, 19.6], [-198, 19.1], [-136, 19.06], [-106, 19.3], [-76, 19.47], [MID, 19.52], [-16, 19.47], [14, 19.3], [44, 19.06], [74, 17.9], [104, 16.2], [140, 13.5], [176, 10.7], [E, 7.65]])
/** Centre line of the chains. */
const chain = (y: number) => {
  if (y >= T[0] && y <= T[1]) return 22.3 + 20.7 * ((y - MID) / 90) ** 2
  const t = y < T[0] ? (T[0] - y) / 60 : (y - T[1]) / 60, foot = DECK(y < T[0] ? ENDS[0] : ENDS[1]) - 1.6
  return 43 + (foot - 43) * t - 4.8 * t * (1 - t)
}
type Box = [number, number, number, number, number, number]
type Parts = Record<'steel' | 'girder' | 'concrete' | 'granite' | 'red' | 'lane' | 'side' | 'kerb' | 'led' | 'lamp', Part>

/** A closed solid between two rings of the same corners (convex sections), wound outward. */
function solid(p: Part, a: V3[], b: V3[]) {
  const n = a.length, c = [0, 1, 2].map(k => [...a, ...b].reduce((s, v) => s + v[k], 0) / (2 * n)) as V3
  const tri = (u: V3, v: V3, w: V3) => { const m = cross(sub(v, u), sub(w, u)), o = sub(u, c); if (m[0] * o[0] + m[1] * o[1] + m[2] * o[2] >= 0) p.tri(u, v, w); else p.tri(u, w, v) }
  for (let i = 1; i + 1 < n; i++) { tri(a[0], a[i], a[i + 1]); tri(b[0], b[i], b[i + 1]) }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(a[i], a[j], b[j]); tri(a[i], b[j], b[i]) }
}
const rect = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
const box = (p: Part, ...[x0, x1, y0, y1, z0, z1]: Box) => solid(p, rect(x0, x1, y0, y1, z0), rect(x0, x1, y0, y1, z1))
/** A square bar from a to b, w wide across and h deep. */
function bar(p: Part, a: V3, b: V3, w: number, h = w, caps = true) {
  const d = sub(b, a), l = Math.hypot(...d), t = d.map(v => v / l) as V3
  const s0 = Math.abs(t[2]) > 0.95 ? ([1, 0, 0] as V3) : cross(t, [0, 0, 1]), sl = Math.hypot(...s0), s = s0.map(v => v / sl) as V3, u = cross(s, t)
  const ring = (q: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [0, 1, 2].map(k => q[k] + (s[k] * i * w) / 2 + (u[k] * j * h) / 2) as V3)
  const A = ring(a), B = ring(b)
  if (caps) solid(p, A, B); else p.loft([B, A])
}
/** A box along the bridge that follows a height line. */
const run = (p: Part, x0: number, x1: number, ys: number[], top: (y: number) => number, bot: (y: number) => number) => band(p, x0, x1, ys, top, bot)
/** A box whose two x ends are hidden inside other parts. */
function across(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) { p.loft([x0, x1].map(x => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]] as V3[])) }
/** x range mirrored to the side s. */
const mx = (s: number, a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a])

function chains(L: Parts, fine: boolean) {
  const sides: [number, number][] = [[ENDS[0], T[0]], [T[0], T[1]], [T[1], ENDS[1]]], H = 0.95
  for (const [a, b] of sides) {
    const ys = stations(a, b, 10), slope = (y: number) => { const c = Math.min(Math.max(y, a + 0.2), b - 0.2); return Math.hypot(1, (chain(c + 0.1) - chain(c - 0.1)) / 0.2) }
    const at = (d: number) => (y: number) => chain(y) + d * slope(y)
    for (const s of [-1, 1]) {
      if (fine) { // two webs and the plate between them, open at the top as seen from above
        run(L.steel, ...mx(s, XC - 0.45, XC - 0.27), ys, at(H / 2), at(-H / 2)); run(L.steel, ...mx(s, XC + 0.27, XC + 0.45), ys, at(H / 2), at(-H / 2))
        run(L.steel, ...mx(s, XC - 0.3, XC + 0.3), ys, at(0.05), at(-H / 2 + 0.07))
        const top = piecewise(ys.map(y => [y, chain(y) + (H / 2 + 0.75) * slope(y)])), web = piecewise(ys.map(y => [y, at(H / 2 - 0.1)(y)])), x = s * (XC + 0.36)
        tube(L.steel, ys.map(y => [x, y, top(y)] as V3), 0.055, 4) // the hand line above the chain
        for (const y of stations(a + 2, b - 2, 8)) upright(L.steel, x, y, 0.05, web(y), top(y))
        for (const y of stations(a + 5, b - 5, 10)) box(L.steel, ...mx(s, XC - 0.3, XC + 0.3), y - 0.2, y + 0.2, chain(y), at(H / 2 - 0.1)(y)) // battens
      } else run(L.steel, ...mx(s, XC - 0.45, XC + 0.45), ys, at(H / 2), at(-H / 2))
      const g = fine ? 0.07 : 0.11
      run(L.led, ...mx(s, XC + 0.43, XC + 0.57), ys, at(H / 2 - 0.16 + g), at(H / 2 - 0.16 - g))
    }
  }
}

/** Distances of the hangers from the portal: main span, side span. */
const HANG = (t: number) => [10, 20, 30, 40, 50, 60, 70, 80].map(d => (t === T[0] ? t + d : t - d)).concat([10, 20, 30, 40].map(d => (t === T[0] ? t - d : t + d)))
function hangers(L: Parts, fine: boolean) {
  for (const t of T) for (const y of HANG(t)) for (const s of [-1, 1]) {
    const z0 = DECK(y) - (fine ? 0.5 : 0.12), z1 = chain(y) - 0.35
    if (fine) {
      for (const x of [XC - 0.2, XC + 0.26]) box(L.steel, ...mx(s, x - 0.07, x + 0.07), y - 0.13, y + 0.13, z0, z1)
      const n = Math.max(1, Math.round((z1 - z0 - 0.5) / 2.1))
      for (let i = 0; i <= n; i++) { const z = z0 + 0.6 + ((z1 - z0 - 1) * i) / n; across(L.steel, ...mx(s, XC - 0.18, XC + 0.21), y - 0.09, y + 0.09, z - 0.17, z + 0.17) }
    } else L.steel.loft([z0, z1 + 0.1].map(z => rect(...mx(s, XC - 0.27, XC + 0.26), y - 0.18, y + 0.18, z)))
    const w = fine ? 0.06 : 0.1, x = fine ? XC + 0.31 : XC + 0.24, zs = [DECK(y) + 0.15, z1 - 0.15]
    if (fine) box(L.led, ...mx(s, x, x + 0.1), y - w, y + w, zs[0], zs[1]); else L.led.loft([zs[0] - 0.3, z1].map(z => rect(...mx(s, x, x + 0.1), y - w, y + w, z)))
  }
  for (const s of [-1, 1]) for (const d of [-1, 1]) bar(L.steel, [s * XC, MID + d * 0.3, chain(MID) - 0.3], [s * XC, MID + d * 3.6, DECK(MID) + 0.12], fine ? 0.44 : 0.5) // the brace at mid-span
}

function portal(L: Parts, t: number, fine: boolean) {
  const p = L.steel, z0 = DECK(t) - 0.6, c = 0.5, hy = 0.52
  for (const s of [-1, 1]) {
    box(p, ...mx(s, XC - c, XC + c), t - hy, t + hy, z0, TOP)
    if (fine) { box(p, ...mx(s, XC - c - 0.13, XC + c + 0.1), t - hy - 0.1, t + hy + 0.1, z0, DECK(t) + 0.5); for (let z = 22.5; z < 41; z += 3.1) box(p, ...mx(s, XC - c - 0.05, XC + c + 0.05), t - hy - 0.05, t + hy + 0.05, z, z + 0.18) }
    box(p, ...mx(s, XC - 0.56, XC + 0.7), t - 0.95, t + 0.95, TOP - 1.2, TOP + 0.12) // saddle
    const w = fine ? 0.07 : 0.12
    for (const d of [-1, 1]) box(L.led, ...mx(s, XC + c - 0.02, XC + c + 0.14), t + d * 0.3 - w, t + d * 0.3 + w, DECK(t) + 0.7, TOP - 1.3)
  }
  const a = XC - c + 0.1, beam = (z: number, h: number) => { box(p, -a, a, t - 0.22, t + 0.22, z - h / 2, z + h / 2) }
  if (!fine) { beam(TOP - 1.2, 2.2); beam(31.2, 1.9); for (const s of [-1, 1]) bar(p, [-s * a, t, 32.1], [s * a, t, TOP - 2.3], 0.3); return }
  beam(TOP - 0.2, 0.4); beam(TOP - 2.3, 0.4)
  for (let i = -4; i <= 4; i++) box(p, i * 0.72 - 0.11, i * 0.72 + 0.11, t - 0.16, t + 0.16, TOP - 2.2, TOP - 0.3)
  beam(32.1, 0.34); beam(30.3, 0.34)
  for (let i = -3; i < 3; i++) for (const s of [-1, 1]) bar(p, [(i + (s > 0 ? 0 : 1)) * 1.14, t + s * 0.07, 30.4], [(i + (s > 0 ? 1 : 0)) * 1.14, t + s * 0.07, 32], 0.16)
  for (const s of [-1, 1]) bar(p, [-s * a, t + s * 0.1, 32.2], [s * a, t + s * 0.1, TOP - 2.4], 0.18)
}

/** The level bars that stiffen the long hangers beside each portal. */
function stays(L: Parts, t: number, fine: boolean) {
  const m = t === T[0] ? 1 : -1, y0 = t - 20 * m, y1 = t + 30 * m, z = 24.5
  for (const s of [-1, 1]) {
    if (!fine) { bar(L.steel, [s * XC, y0, z], [s * XC, y1, z], 0.34); continue }
    for (const x of [XC - 0.24, XC + 0.24]) bar(L.steel, [s * x, y0, z], [s * x, y1, z], 0.13)
    for (let i = 0; i < 25; i++) bar(L.steel, [s * (XC + (i % 2 ? 0.22 : -0.22)), y0 + m * i * 2, z], [s * (XC + (i % 2 ? -0.22 : 0.22)), y0 + m * (i + 1) * 2, z], 0.1, 0.1, false)
  }
}

function deck(L: Parts, fine: boolean) {
  const ys = [W, -198, -167, -136, -106, -76, MID, -16, 14, 44, 74, 104, 140, 176, E]
  const D = (d: number) => (y: number) => DECK(y) + d
  run(L.side, -4.05, 4.05, ys, D(0), D(-0.4))
  const ends = [W - 0.08, ...ys.slice(1, -1), E + 0.08], ends2 = [W - 0.15, ...ys.slice(1, -1), E + 0.15]
  run(L.lane, -1.5, 1.5, ends, D(0.07), D(-0.2))
  if (fine) for (const s of [-1, 1]) { run(L.kerb, ...mx(s, 3.98, 4.17), ends, D(0.1), D(-0.18)); run(L.kerb, ...mx(s, 1.44, 1.6), ends2, D(0.14), D(-0.1)) }
  if (fine) for (const y of stations(W + 9.5, E - 6, 8)) { const q = (d: number): V3[] => [[-0.07, y - 1.2, DECK(y - 1.2) + d], [0.07, y - 1.2, DECK(y - 1.2) + d], [0.07, y + 1.2, DECK(y + 1.2) + d], [-0.07, y + 1.2, DECK(y + 1.2) + d]]; L.kerb.loft([q(-0.05), q(0.14)]); L.kerb.cap(q(0.14), true) } // dashes
  // plate girders: deeper under the chains than on the approaches
  for (const [a, b, h] of [[W + 4.4, ENDS[0] - 0.5, 1.6], [ENDS[0] - 0.5, ENDS[1] + 0.5, 2.05], [ENDS[1] + 0.5, 212.1, 1.65]] as const) {
    const q = [a, ...ys.filter(y => y > a + 0.5 && y < b - 0.5), b]
    for (const s of [-1, 1]) {
      run(L.girder, ...mx(s, 3.55, 4.1), q, D(-0.15), D(-h))
      if (fine) for (const d of [-0.62, -1.15, -h + 0.07]) run(L.girder, ...mx(s, 4.05, 4.29), q, D(d + 0.07), D(d - 0.07))
      if (fine) for (const y of stations(a + 3.3, b - 3.3, 5).filter(y => ENDS.every(e => Math.abs(y - e) > 9) && !T.some(t => HANG(t).some(h => Math.abs(y - h) < 0.5)))) upright(L.girder, s * 4.12, y, 0.09, DECK(y) - h + 0.05, DECK(y) - 0.35)
    }
    if (fine) { for (const y of stations(a + 1, b - 1, 5)) across(L.girder, -3.6, 3.6, y - 0.13, y + 0.13, DECK(y) - 1.15, DECK(y) - 0.3); for (const x of [-1.8, 0, 1.8]) run(L.girder, x - 0.1, x + 0.1, q, D(-0.35), D(-0.8)) }
    else run(L.girder, -3.6, 3.6, q, D(-0.3), D(-1))
  }
  // railings
  const rs = [W + 0.1, ...ys.slice(1, -1), E - 0.1]
  for (const s of [-1, 1]) {
    const x = 3.42
    if (!fine) { run(L.red, ...mx(s, x - 0.08, x + 0.08), rs, D(1.12), D(-0.05)); continue }
    run(L.red, ...mx(s, x - 0.08, x + 0.08), rs, D(1.15), D(1.02)); run(L.red, ...mx(s, x - 0.08, x + 0.08), rs, D(0.24), D(0.13))
    const n = Math.round((E - W - 1) / 3)
    for (let i = 0; i <= n; i++) {
      const y = W + 0.5 + ((E - W - 1) * i) / n, z = DECK(y)
      upright(L.red, s * x, y, 0.1, z - 0.05, z + 1.28); L.red.cap(rect(s * x - 0.1, s * x + 0.1, y - 0.1, y + 0.1, z + 1.28), true)
      if (i < n) for (let k = 1; k < 4; k++) { const v = y + k * 0.75, zv = DECK(v); if (T.some(t => Math.abs(v - t) < 0.7)) continue; L.red.loft([zv + 0.2, zv + 1.06].map(h => [[s * x - 0.05, v, h], [s * x + 0.04, v - 0.13, h], [s * x + 0.04, v + 0.13, h]] as V3[])) }
    }
  }
}
/** A baluster between two rails: four sides, its ends inside the rails. */
function upright(p: Part, x: number, y: number, h: number, z0: number, z1: number) { p.loft([rect(x - h, x + h, y - h, y + h, z0), rect(x - h, x + h, y - h, y + h, z1)]) }

/** A concrete portal pier on its granite plinth; cap under the girder. */
function pier(L: Parts, y: number, top: number, hy: number, plinth: number, fine: boolean) {
  const c = L.concrete, z1 = top - 0.55, leg = 1.65, out = 4.15, bat = 0.02 * (z1 - plinth)
  box(L.granite, -out - 0.75, out + 0.75, y - hy - 0.75, y + hy + 0.75, 0, plinth)
  if (fine) box(c, -out - 0.5, out + 0.5, y - hy - 0.5, y + hy + 0.5, plinth - 0.1, plinth + 0.25)
  for (const s of [-1, 1]) solid(c, rect(...mx(s, out - leg - bat, out + bat), y - hy - bat, y + hy + bat, plinth - 0.05), rect(...mx(s, out - leg, out), y - hy, y + hy, z1 - 0.1))
  // the head, with a flat arch between the legs
  const inner = out - leg, n = fine ? 8 : 2, arch = (x: number) => z1 - 1.75 - 0.45 * (x / inner) ** 2
  for (let i = 0; i < n; i++) { const a = -inner - 0.05 + ((2 * inner + 0.1) * i) / n, b = -inner - 0.05 + ((2 * inner + 0.1) * (i + 1)) / n; solid(c, [[a, y - hy + 0.06, arch(a)], [b, y - hy + 0.06, arch(b)], [b, y - hy + 0.06, z1 - 0.2], [a, y - hy + 0.06, z1 - 0.2]], [[a, y + hy - 0.06, arch(a)], [b, y + hy - 0.06, arch(b)], [b, y + hy - 0.06, z1 - 0.2], [a, y + hy - 0.06, z1 - 0.2]]) }
  box(c, -out - 0.25, out + 0.25, y - hy - 0.25, y + hy + 0.25, z1 - 0.75, z1)
  for (const s of [-1, 1]) box(L.girder, ...mx(s, 3.4, 4.1), y - 0.4, y + 0.4, z1 - 0.05, top + 0.12) // bearings
}

function lanterns(L: Parts, fine: boolean) {
  const bead = (x: number, y: number, z: number) => { const q = [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([i, j]) => [x + i * 0.26, y + j * 0.26, z] as V3); q.forEach((a, i) => { const b = q[(i + 1) % 4]; L.lamp.tri(a, b, [x, y, z + 0.26]); L.lamp.tri(b, a, [x, y, z - 0.26]) }) }
  // red posts with two lanterns over the approach piers
  for (const y of [-205, -196.8, 103.2, 140, 176, 212]) for (const s of [-1, 1]) {
    const z = DECK(y), x = s * 3.42
    box(L.red, x - 0.1, x + 0.1, y - 0.1, y + 0.1, z - 0.1, z + 4.6)
    if (fine) { box(L.red, x - 0.2, x + 0.2, y - 0.2, y + 0.2, z - 0.05, z + 0.6); bar(L.red, [x, y - 0.95, z + 4.5], [x, y + 0.95, z + 4.5], 0.11); bar(L.red, [x, y, z + 4.5], [x, y, z + 5], 0.12) }
    if (!fine) bead(x, y, z + 4.7)
    else for (const d of [-1, 1]) { solid(L.red, rect(x - 0.3, x + 0.3, y + d * 0.85 - 0.3, y + d * 0.85 + 0.3, z + 4.28), rect(x - 0.08, x + 0.08, y + d * 0.85 - 0.08, y + d * 0.85 + 0.08, z + 4.6)); bead(x, y + d * 0.85, z + 4.1) }
  }
  // single lanterns on brackets at the hangers
  for (const t of T) for (const d of [30, 60, -30, 0]) for (const s of [-1, 1]) {
    const y = t === T[0] ? t + d : t - d, z = DECK(y) + 4.6, x = s * 2.75
    if (fine) { bar(L.steel, [s * (d ? XC - 0.3 : XC - 0.4), y, z - 0.5], [x, y, z + 0.1], 0.11); solid(L.red, rect(x - 0.3, x + 0.3, y - 0.3, y + 0.3, z - 0.22), rect(x - 0.08, x + 0.08, y - 0.08, y + 0.08, z + 0.15)) }
    else bar(L.steel, [s * (XC - 0.2), y, z - 0.4], [x, y, z - 0.3], 0.16)
    bead(x, y, z - 0.38)
  }
}

/** The fans of spikes that keep people off the chains, one near each foot. */
function fans(L: Parts) {
  for (const y of [-181, 89]) for (const s of [-1, 1]) {
    const z = chain(y) + 0.5, n = 11, P = (i: number, r: number): V3 => { const a = Math.PI * (-0.12 + (1.24 * i) / (n - 1)); return [s * (XC + 0.75 - r * Math.cos(a) * 1.15), y, z + 0.3 + r * Math.sin(a)] }
    for (let i = 0; i < n; i++) { bar(L.steel, P(i, 0.35), P(i, 1.75), 0.1); if (i) { bar(L.steel, P(i - 1, 1.45), P(i, 1.45), 0.1) } }
    box(L.steel, s * XC - 0.42, s * XC + 0.42, y - 0.12, y + 0.12, z - 0.4, z + 0.45)
  }
}

function build(fine: boolean): Parts {
  const L = Object.fromEntries(['steel', 'girder', 'concrete', 'granite', 'red', 'lane', 'side', 'kerb', 'led', 'lamp'].map(k => [k, new Part()])) as Parts
  if (!fine) { L.lane = L.red; L.kerb = L.side; L.granite = L.concrete }
  chains(L, fine); hangers(L, fine); deck(L, fine)
  for (const t of T) { portal(L, t, fine); stays(L, t, fine); pier(L, t, DECK(t) - 2.05, 1, t === T[0] ? 4.6 : 3.15, fine) }
  { const y = ENDS[0], z = DECK(y) - 2.05 // only the head of this pier shows over the drawn bank
    box(L.granite, -4.5, 4.5, y - 1.4, y + 1.4, 0, 16.75); box(L.concrete, -4.2, 4.2, y - 1, y + 1, 16.7, z - 0.1); for (const s of [-1, 1]) box(L.girder, ...mx(s, 3.4, 4.1), y - 0.4, y + 0.4, z - 0.55, z + 0.12) }
   pier(L, ENDS[1], DECK(ENDS[1]) - 2.05, 0.85, 2.7, fine)
  for (const y of [140, 176]) pier(L, y, DECK(y) - 1.65, 0.75, 2.3, fine)
  // abutments in the banks
  run(L.concrete, -3.9, 3.9, [W + 0.1, W + 4.5], y => DECK(y) - 0.07, () => 0); run(L.concrete, -3.9, 3.9, [212, E - 0.1], y => DECK(y) - 0.07, () => 0)
  lanterns(L, fine); if (fine) fans(L)
  // the red diamond that marks the channel, on both sides at mid-span
  for (const s of [-1, 1]) { const x0 = s * 4.1, x1 = s * 4.45, z = DECK(MID) - 1.3, r = 1.25, q = (x: number): V3[] => [[x, MID, z - r], [x, MID + r, z], [x, MID, z + r], [x, MID - r, z]]; solid(L.red, q(x0), q(x1)) }
  return L
}

// Night: lamps under the deck light the piers from above.
const pierLight = (p: V3, n: V3) => (p[1] < -200 || p[1] > 205 ? 0 : n[2] > 0.9 ? 0.5 : Math.min(1, 0.35 + Math.max(0, p[2] - 2) * 0.05))
const M: Record<keyof Parts, MaterialSpec> = {
  steel: finish('steel-paint', 0xd0d4d4, 0.6), girder: finish('girder-paint', 0x737c82, 0.7), concrete: { ...finish('concrete', 0xbdbab3, 0.9), floodlight: pierLight },
  granite: finish('granite-plinth', 0x9a958e, 0.9), red: finish('railing-red', 0xa8524c, 0.7), lane: finish('cycle-lane', 0xb5615a, 0.9), side: finish('deck-asphalt', 0x8b938d, 0.9),
  kerb: finish('kerb-white', 0xe2e2dd, 0.8), led: finish('neon-led-blue', 0x5c7aee, 0.6), lamp: finish('lamp', 0xe8dcc0, 0.5),
}
if (import.meta.main) for (const [file, fine, maxTris, maxBytes] of [['kyiv-parkovyi-bridge.glb', false, 5000, 240 * 1024], ['kyiv-parkovyi-bridge.detail.glb', true, 39000, 1450 * 1024]] as const) {
  const L = build(fine), seen = new Set<Part>()
  const list = (['steel', 'girder', 'concrete', 'granite', 'red', 'lane', 'side', 'kerb', 'led', 'lamp'] as const).filter(k => L[k].triangles && !seen.has(L[k]) && seen.add(L[k])).map(k => ({ part: L[k], material: M[k] }))
  const count = () => list.reduce((s, l) => s + l.part.triangles, 0), glb = () => writeGlb('Parkovyi Bridge', list, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin on the deck axis, on the river', bearing: 33.09, elevation: 0, walkway: [19.6, 19.1, 19.5, 19.1, 16.2, 7.65] })
  const added = process.env.FAST ? 0 : closeUp(list, roomFor(count(), maxTris, glb().length, maxBytes)), out = glb()
  console.log(`${file}: ${count()} triangles (${added} closing), ${out.length} bytes, ${list.length} materials`)
  if (count() > maxTris || out.length > maxBytes) throw new Error('over the limit')
  await Bun.write(new URL(`../models/${file}`, import.meta.url), out)
}
