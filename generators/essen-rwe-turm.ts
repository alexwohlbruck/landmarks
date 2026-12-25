/**
 * Evonik-Tower (RWE-Turm), Essen: Ingenhoven's glass cylinder of 1996.
 * RWE-Turm to 2020, Westenergie-Turm to 2024, Evonik's head office from 1 July 2026.
 *
 * Sources
 * - OSM way 183138917 (outline) and its parts 32491538, 121220834, 183138918,
 *   183138916; neighbours 32491591 and 113301522, which stay on the map.
 *   https://www.openstreetmap.org/way/183138917 (ODbL)
 * - DOM, DGM (1 m) and DOP of Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/
 * - https://de.wikipedia.org/wiki/Westenergie-Turm (CC BY-SA 4.0): 127 m, mast tip
 *   162 m, a polygon of 51 corners and 32 m across, ground floor and 26 office
 *   floors, two plant floors between the 17th and the 18th, one lift outside.
 * Photos (Wikimedia Commons)
 * - RWE Tower only Tower 2014.jpg, Tuxyso, CC BY-SA 3.0 (from WSW, on the axis of the entrance)
 * - Westenergie-Turm-RWE-Tower-2026.jpg, Tuxyso, CC BY-SA 4.0 (from the west, 2026-02-21, the newest)
 * - RWE-Turm Essen, abends.jpg, Wiki05, CC0 (from the NNE, dusk, 2013)
 * - Essen, RWE-Turm, 2017-04 CN-01.jpg, Steffen Schmitz, CC BY-SA 4.0 (from WSW, night)
 * - NRW, Essen, Sudviertel - RWE-Turm.jpg and NRW, Essen - RWE-Turm 01.jpg / 02.jpg,
 *   Alexander Ostrowski, CC BY-SA 3.0 (canopies and foot)
 * - Essen - RWE-Turm (49419548186).jpg, Fred Romero, CC BY 2.0 (from the south-west)
 * - Essen-Suedviertel Luft.jpg, Wiki05, public domain (aerial)
 *
 * Measured (heights above the plaza, 93.7 m a.s.l.)
 * - Roof levels: garden 112.3, rooms 116.4 to 119.3, core 117.3, ring and louvre
 *   disc 124.2, crane beam 126.2, lift slab 126.5 (DOM). The published 127 m is the
 *   slab's top; DOM's "140 m" counts from the sunken garden and catches the mast.
 * - Cylinder, slab and its gap (OSM, agrees with the DOM). The ring, the nine beams,
 *   the crane, the great canopy's plan, its 16 bays and three pairs of columns (DOP).
 * - Great canopy top 24.5, entrance canopy's top 8.3 (DOM).
 * - The order of the storeys: lobby, 17 floors, 2 plant floors, 9 floors (counted in
 *   the 2014 photo). Bearings of the plant floors' paired openings, of the closed
 *   north side with its strips of single windows, and the open roof garden's limits
 *   (photos, about 4 degrees).
 * Estimated
 * - Storey height 3.68 m (plant 4.15): 104.0 m between lobby and roof garden shared
 *   out as the photo shows. The glass screen's top, 119.9 (photos). The mast's bands and
 *   thickness (2017 photo). The great canopy's depth. The posts under the ring.
 * Invented
 * - Which panes have their blinds down: it differs in every photo. About two thirds, in runs, so
 *   the night view stays as sparsely lit as the 2013 and 2017 photos.
 *
 * Two models: the tower, and the great louvred canopy (essen-rwe-turm-vordach), which
 * stands free on six columns 14 m from it. OSM does not map the canopy, so it replaces
 * nothing; it stops 0.9 m short of the wings on either side, which stay on the map. The
 * small glass canopy hangs on the tower and stays with it, drawn 2.4 m deep instead of
 * 6.4: drawn whole, it makes the map dig the sunken garden's slope in under the doors.
 *
 * Doubts: no photo shows the side towards the lift slab from the south-east (drawn like
 * the rest); the third strip of windows at 327 degrees is seen only edge on. No sign is
 * drawn: no dated photo shows one after the 2026 move. Left out: flags and banners,
 * the fine louvres of the blinds, the small davit on the slab, planting in the garden.
 *
 * Datum: the plaza lies 0.9 m above the tower's y = 0 and 4 m above the canopy's;
 * everything runs down to it, for the sunken garden beside both.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'essen-rwe-turm', CANOPY = 'essen-rwe-turm-vordach'
/** The canopy's anchor from the tower's axis, in the model's frame. */
const AT = [-14.6, -30.2]
const BRG = 31 // compass bearing of the model's north; the lift slab then lies on +x
let P = 0 // plaza above y = 0, set per model below
const R = 15.95
/** 51 facets, as published; the low model makes do with 34. */
let N = 51, STEP = 360 / N
const LOBBY = 8.3, H = 3.68, HT = 4.15
const TECH0 = LOBBY + 17 * H, TECH1 = TECH0 + 2 * HT, DECK = TECH1 + 9 * H // 112.3
const ROOM = 116.6, RIM = 119.9, CORE = 117.3, DISC = 124.2

type Q = [V3, V3, V3, V3]
const rad = (d: number) => (d * Math.PI) / 180
/** A point by compass bearing from the tower's axis, height above the plaza. */
const pol = (r: number, compass: number, z: number): V3 => {
  const a = rad(compass - BRG)
  return [r * Math.sin(a), r * Math.cos(a), z + P]
}
const dir = (compass: number): V3 => { const a = rad(compass - BRG); return [Math.sin(a), Math.cos(a), 0] }
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
/** A quad that faces `n`; `smooth` gives each corner its own normal. */
function face(p: Part, [a, b, c, d]: Q, n: V3, smooth?: V3[]) {
  const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]
  const s = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2]
  const v = s > 0 ? [a, b, c, d] : [a, d, c, b], m = smooth && (s > 0 ? smooth : [smooth[0], smooth[3], smooth[2], smooth[1]])
  p.tri(v[0], v[1], v[2], undefined, undefined, undefined, m && [m[0], m[1], m[2]])
  p.tri(v[0], v[2], v[3], undefined, undefined, undefined, m && [m[0], m[2], m[3]])
}
/** A box from its middle line a-b, `w` wide (level) and from z0 to z1 at each end; `skip` leaves out ends or the bottom. */
function beam(p: Part, a: V3, b: V3, w: number, h: number, skip = '') {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), s: V3 = [(-dy / l) * (w / 2), (dx / l) * (w / 2), 0], up: V3 = [0, 0, h]
  const t: V3 = [dx / l, dy / l, 0], back: V3 = [-t[0], -t[1], 0], neg: V3 = [-s[0], -s[1], 0]
  const c = [add(a, s, -1), add(b, s, -1), add(b, s), add(a, s)], d = c.map((x) => add(x, up))
  face(p, [d[0], d[1], d[2], d[3]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [c[0], c[1], c[2], c[3]], [0, 0, -1])
  face(p, [c[0], c[1], d[1], d[0]], neg)
  face(p, [c[3], c[2], d[2], d[3]], s)
  if (!skip.includes('e')) { face(p, [c[0], c[3], d[3], d[0]], back); face(p, [c[1], c[2], d[2], d[1]], t) }
}
/** An upright prism of `n` sides, tapering from r0 to r1, smooth. */
function post(p: Part, x: number, y: number, z0: number, z1: number, r0: number, r1: number, n: number, top = false, bottom = false) {
  const at = (i: number, r: number, z: number): V3 => [x + r * Math.cos((2 * Math.PI * i) / n), y + r * Math.sin((2 * Math.PI * i) / n), z]
  const nr = (i: number): V3 => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n), 0]
  for (let i = 0; i < n; i++) face(p, [at(i, r0, z0), at(i + 1, r0, z0), at(i + 1, r1, z1), at(i, r1, z1)], nr(i + 0.5), [nr(i), nr(i + 1), nr(i + 1), nr(i)])
  if (top) p.cap(Array.from({ length: n }, (_, i) => at(i, r1, z1)), true)
  if (bottom) p.cap(Array.from({ length: n }, (_, i) => at(i, r0, z0)), false)
}
/** A ring of rectangular section about the tower's axis, over a list of bearings. */
function ring(p: Part, r0: number, r1: number, z0: number, z1: number, az: number[], o: { in?: boolean; ends?: boolean; bottom?: boolean; top?: boolean } = {}) {
  const inner = o.in ?? true
  for (let i = 0; i < az.length - 1; i++) {
    const a = az[i], b = az[i + 1], m = dir((a + b) / 2), na = dir(a), nb = dir(b), neg = (v: V3): V3 => [-v[0], -v[1], 0]
    face(p, [pol(r1, a, z0), pol(r1, b, z0), pol(r1, b, z1), pol(r1, a, z1)], m, [na, nb, nb, na])
    if (inner) face(p, [pol(r0, a, z0), pol(r0, b, z0), pol(r0, b, z1), pol(r0, a, z1)], neg(m), [neg(na), neg(nb), neg(nb), neg(na)])
    if (o.top !== false) face(p, [pol(r0, a, z1), pol(r0, b, z1), pol(r1, b, z1), pol(r1, a, z1)], [0, 0, 1])
    if (o.bottom !== false) face(p, [pol(r0, a, z0), pol(r0, b, z0), pol(r1, b, z0), pol(r1, a, z0)], [0, 0, -1])
  }
  if (o.ends) for (const [a, s] of [[az[0], -90], [az[az.length - 1], 90]]) face(p, [pol(r0, a, z0), pol(r1, a, z0), pol(r1, a, z1), pol(r0, a, z1)], dir(a + s))
}
const span = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

// ===== The facade =====
/** Facet i runs from bearing edge(i) to edge(i + 1); facet 0's middle faces the lift slab. */
const edge = (i: number) => 121 + (i - 0.5) * STEP
const mid = (i: number) => (((121 + i * STEP) % 360) + 360) % 360
const within = (c: number, a: number, b: number) => (a <= b ? c >= a && c < b : c >= a || c < b)
/** Closed panels all the way up: the stair and service side, seen only from the north. */
const SOLID = (c: number) => within(c, 310, 17)
/** Its three strips of single windows, a facet wide. */
const STRIP = (c: number) => [327, 347, 1].some((s) => Math.abs(((c - s + 540) % 360) - 180) <= STEP / 2)
const HOLES = [176, 190, 204, 218, 253, 267, 281, 295, 309, 20, 34, 48, 62, 76, 90]
const nearest = (c: number) => [...Array(N).keys()].reduce((a, b) => (Math.abs(((mid(a) - c + 540) % 360) - 180) < Math.abs(((mid(b) - c + 540) % 360) - 180) ? a : b))
/** Which panes have their blinds down: runs of two to six facets, fixed by the seed. */
function blinds(rows: number, share: number, seed: number, shortest: number, longest: number) {
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let k = 0; k < 5; k++) rnd()
  return Array.from({ length: rows }, () => {
    const row: boolean[] = [], start = Math.floor(rnd() * N)
    while (row.length < N) { const down = rnd() < share, n = shortest + Math.floor(rnd() * (longest - shortest + 1)); for (let k = 0; k < n; k++) row.push(down) }
    return Array.from({ length: N }, (_, i) => row[(i + start) % N])
  })
}

// ===== The roof, by bearing (DOM, orthophoto, photos) =====
/** Rooms between the core and the facade: [from, to, top]. Between them the roof garden lies open at DECK. */
const ROOMS: [number, number, number][] = [[284, 310, ROOM], [310, 17, 119.3], [17, 42, ROOM], [95, 118, 117.5], [118, 172, 119.3], [172, 213, ROOM]]

function build(detail: boolean) {
  N = detail ? 51 : 34
  STEP = 360 / N
  const window = new Part(), panel = new Part(), frame = new Part(), dark = new Part(), red = new Part(), clear = new Part()
  /** One facet's plate between two heights, d in front of the wall. */
  const plate = (p: Part, i: number, z0: number, z1: number, d = 0) =>
    face(p, [pol(R + d, edge(i), z0), pol(R + d, edge(i + 1), z0), pol(R + d, edge(i + 1), z1), pol(R + d, edge(i), z1)], dir(mid(i)), detail && p !== frame ? undefined : [dir(edge(i)), dir(edge(i + 1)), dir(edge(i + 1)), dir(edge(i))])
  const every = [...Array(N).keys()], round = [...every, N].map(edge)
  // rooms end where a facet does, or their wall would stand free beyond them
  const snap = (c: number) => (edge(Math.round((c - edge(0)) / STEP)) + 360) % 360
  const rooms = ROOMS.map(([a, b, top]) => [snap(a), snap(b), top])
  const roomAt = (c: number) => rooms.find(([a, b]) => within(c, a, b))

  // ----- storeys: [bottom, top, closed all round] -----
  type Row = [number, number, boolean]
  const rows: Row[] = []
  if (detail) {
    for (let k = 0; k < 17; k++) rows.push([LOBBY + k * H, LOBBY + (k + 1) * H, false])
    rows.push([TECH0, TECH0 + HT, true], [TECH0 + HT, TECH1, true])
    for (let k = 0; k < 9; k++) rows.push([TECH1 + k * H, TECH1 + (k + 1) * H, false])
  } else {
    let z = LOBBY
    for (const n of [1, 2, 2, 2, 2, 2, 2, 2, 2]) { rows.push([z, z + n * H, false]); z += n * H }
    rows.push([TECH0, TECH1, true])
    z = TECH1
    for (const n of [2, 2, 2, 2, 1]) { rows.push([z, z + n * H, false]); z += n * H }
  }
  const down = blinds(rows.length + 1, 0.66, detail ? 4711 : 2024, detail ? 2 : 1, detail ? 6 : 2)
  const FIN = 0.1, HEAD = detail ? 0.52 : 0.68
  const pane = (r: number, i: number, z0: number, z1: number, shut: boolean) => {
    const c = mid(i), solid = SOLID(c) && !STRIP(c), closed = shut || solid || (!STRIP(c) && down[r][i])
    if (solid) { plate(panel, i, z0, z1); return }
    plate(frame, i, z1 - HEAD, z1)
    plate(closed ? panel : window, i, z0, z1 - HEAD)
    if (detail && !closed && !STRIP(c)) {
      // the posts between the room-high windows: one pale bar in the middle
      const m = dir(c), t: V3 = [m[1] * 0.06, -m[0] * 0.06, 0], a = pol(R * Math.cos(rad(STEP / 2)), c, z0), up: V3 = [0, 0, z1 - HEAD - z0], o = 0.09
      const q = [add(a, t, -1), add(a, t)], f = q.map((v) => add(v, m, o))
      face(frame, [f[0], f[1], add(f[1], up), add(f[0], up)], m)
      face(frame, [q[0], f[0], add(f[0], up), add(q[0], up)], [-t[0], -t[1], 0])
      face(frame, [q[1], f[1], add(f[1], up), add(q[1], up)], t)
    }
  }
  rows.forEach(([z0, z1, shut], r) => every.forEach((i) => pane(r, i, z0, z1, shut)))
  // the roof storey's outside wall, where rooms stand behind it
  every.forEach((i) => {
    const room = roomAt(mid(i))
    if (!room) { plate(frame, i, DECK, DECK + 0.45); return }
    if (room[2] > ROOM + 1.5) plate(panel, i, DECK, RIM)
    else pane(rows.length, i, DECK, room[2], false)
  })
  // lobby: tall dark glass, a transom at two thirds
  every.forEach((i) => {
    plate(frame, i, LOBBY - 0.5, LOBBY)
    plate(SOLID(mid(i)) ? panel : window, i, -P, LOBBY - 0.5)
  })
  if (detail) {
    for (const [z0] of [...rows, [DECK, 0, false] as Row]) ring(dark, R - 0.05, R + 0.17, z0 - FIN, z0 + FIN, round, { in: false })
    ring(dark, R - 0.05, R + 0.17, 5.4, 5.52, round, { in: false })
  }
  // the frames between the facets, full height
  for (const i of every) if (detail) {
    const c = edge(i), m = dir(c), t: V3 = [m[1] * 0.06, -m[0] * 0.06, 0], top = RIM + P
    const a = pol(R - 0.06, c, -P), f = pol(R + 0.1, c, -P), h = (v: V3): V3 => [v[0], v[1], top]
    face(frame, [add(f, t, -1), add(f, t), h(add(f, t)), h(add(f, t, -1))], m)
    face(frame, [add(a, t), add(f, t), h(add(f, t)), h(add(a, t))], t)
    face(frame, [add(a, t, -1), add(f, t, -1), h(add(f, t, -1)), h(add(a, t, -1))], [-t[0], -t[1], 0])
    const g = (v: V3): V3 => [v[0], v[1], DECK + P]
    face(frame, [g(add(a, t, -1)), g(add(a, t)), h(add(a, t)), h(add(a, t, -1))], [-m[0], -m[1], 0]) // seen from the roof
    face(frame, [h(add(a, t, -1)), h(add(f, t, -1)), h(add(f, t)), h(add(a, t))], [0, 0, 1])
  }
  // paired round openings of the plant floors
  for (const c0 of HOLES) for (const z of [TECH0 + 1.15, TECH0 + 2.65]) {
    const b = detail ? mid(nearest(c0)) : c0 // the low model's facets are wider than the openings' spacing allows
    const m = dir(b), s: V3 = [m[1], -m[0], 0], c = pol(R * Math.cos(rad(STEP / 2)), b, z), n = detail ? 12 : 6
    const at = (k: number, r: number, d: number): V3 => {
      const a = (2 * Math.PI * (k + 0.5)) / n
      return add(add(add(c, s, r * Math.cos(a)), [0, 0, 1], r * Math.sin(a)), m, d)
    }
    const out = (k: number): V3 => { const a = (2 * Math.PI * (k + 0.5)) / n; return [s[0] * Math.cos(a), s[1] * Math.cos(a), Math.sin(a)] }
    const r = 0.55, w = detail ? 0.1 : 0, d = detail ? 0.3 : 0.2
    const lid = (rr: number, dd: number) => { for (let k = 1; k < n - 1; k++) dark.tri(at(0, rr, dd), at(k, rr, dd), at(k + 1, rr, dd), undefined, undefined, undefined, [m, m, m]) }
    for (let k = 0; k < n; k++) {
      const o = out(k + 0.5), on = [out(k), out(k + 1), out(k + 1), out(k)]
      face(detail ? panel : dark, [at(k, r + w, 0), at(k + 1, r + w, 0), at(k + 1, r + w, d), at(k, r + w, d)], o, on)
      if (!detail) continue
      face(panel, [at(k, r, d), at(k + 1, r, d), at(k + 1, r + w, d), at(k, r + w, d)], m)
      face(dark, [at(k, r, 0.07), at(k + 1, r, 0.07), at(k + 1, r, d), at(k, r, d)], [-o[0], -o[1], -o[2]])
    }
    lid(r, detail ? 0.07 : d)
  }

  // ----- the roof -----
  const RC = 10.4 // core
  // the garden's floor, and the core with the deck under the louvre disc
  const deck = every.map((i) => pol(R - 0.01, edge(i), DECK)).reverse()
  frame.cap(deck, true)
  const nc = detail ? 36 : 18, coreAz = span(0, 360, nc)
  for (let i = 0; i < nc; i++) {
    const a = coreAz[i], b = coreAz[i + 1], n = [dir(a), dir(b)]
    face(window, [pol(RC, a, DECK), pol(RC, b, DECK), pol(RC, b, CORE - 0.7), pol(RC, a, CORE - 0.7)], dir((a + b) / 2), [n[0], n[1], n[1], n[0]])
    face(frame, [pol(RC, a, CORE - 0.7), pol(RC, b, CORE - 0.7), pol(RC, b, CORE), pol(RC, a, CORE)], dir((a + b) / 2), [n[0], n[1], n[1], n[0]])
  }
  panel.cap(coreAz.slice(0, -1).map((a) => pol(RC, a, CORE)).reverse(), true)
  for (const [a, b0, top] of rooms) {
    const b = b0 < a ? b0 + 360 : b0
    // its bearings: the ends and the facade's corners between them
    const az = [a, ...Array.from({ length: 3 * N }, (_, i) => edge(i - N)).filter((e) => e > a + 0.5 && e < b - 0.5), b]
    const outer = (c: number) => { const m = Math.floor((c - edge(0)) / STEP) * STEP + edge(0) + STEP / 2; return (R * Math.cos(rad(STEP / 2))) / Math.cos(rad(c - m)) }
    const tall = top > ROOM + 1.5, ro = tall ? 0.3 : 0
    for (let i = 0; i < az.length - 1; i++) {
      const c = az[i], d = az[i + 1]
      face(panel, [pol(RC - 0.1, c, top), pol(RC - 0.1, d, top), pol(outer(d) - ro, d, top), pol(outer(c) - ro, c, top)], [0, 0, 1])
      if (tall) { // the closed facade's coping
        face(frame, [pol(outer(c) - 0.3, c, RIM), pol(outer(d) - 0.3, d, RIM), pol(outer(d), d, RIM), pol(outer(c), c, RIM)], [0, 0, 1])
        face(frame, [pol(outer(c) - 0.3, c, top), pol(outer(d) - 0.3, d, top), pol(outer(d) - 0.3, d, RIM), pol(outer(c) - 0.3, c, RIM)], [-dir(c)[0], -dir(c)[1], 0])
      }
      if (top > CORE) face(frame, [pol(RC - 0.1, c, CORE), pol(RC - 0.1, d, CORE), pol(RC - 0.1, d, top), pol(RC - 0.1, c, top)], [-dir(c)[0], -dir(c)[1], 0])
    }
    for (const [c, s] of [[a, -90], [b, 90]] as [number, number][]) {
      const next = roomAt((((c + s / 90) % 360) + 360) % 360), z0 = next ? next[2] : DECK
      if (z0 < top - 0.05) face(frame, [pol(RC - 0.1, c, z0), pol(outer(c), c, z0), pol(outer(c), c, top), pol(RC - 0.1, c, top)], dir(c + s))
      if (tall) face(frame, [pol(outer(c) - 0.3, c, top), pol(outer(c), c, top), pol(outer(c), c, RIM), pol(outer(c) - 0.3, c, RIM)], dir(c + s))
    }
  }
  // the open glass screen that carries the facade on above the roof, its uprights and rails
  every.forEach((i) => {
    const room = roomAt(mid(i))
    if (room && room[2] > ROOM + 1.5) return
    const z0 = room ? room[2] : DECK + 0.45
    plate(clear, i, z0, RIM)
    // the parapet of the open garden: its top and its inner side
    if (!room) face(frame, [pol(R - 0.25, edge(i), z0), pol(R - 0.25, edge(i + 1), z0), pol(R, edge(i + 1), z0), pol(R, edge(i), z0)], [0, 0, 1])
    if (!room) face(frame, [pol(R - 0.25, edge(i), DECK), pol(R - 0.25, edge(i + 1), DECK), pol(R - 0.25, edge(i + 1), z0), pol(R - 0.25, edge(i), z0)], [-dir(mid(i))[0], -dir(mid(i))[1], 0])
    const rails = detail ? [[RIM - 0.14, 0.14], [RIM - 1.7, 0.1]] : [[RIM - 0.3, 0.3]]
    for (const [z, h] of rails) ring(frame, R - (detail ? 0.2 : 0.3), R - 0.07, z, z + h, [edge(i), edge(i + 1)])
    if (detail || i % 2 === 0) {
      const m = edge(i), w = detail ? 0.14 : 0.3, d = detail ? 0.42 : 0.5
      beam(frame, pol(R - 0.07 - d, m, z0), pol(R - 0.07, m, z0), w, RIM - z0, 'b')
    }
  })

  // the ring and the louvre disc on it
  const nr = detail ? 48 : 20
  const RO = 12.3, RI = 8.9, bh = 0.5
  ring(frame, RO - 0.25, RO + 0.25, DISC - 0.55, DISC, span(0, 360, nr))
  ring(frame, RI - 0.18, RI + 0.18, DISC - 0.45, DISC - 0.02, span(0, 360, nr))
  // nine beams on a triangular grid; grid north lies 1.56 deg west of true north
  for (const d of [90, 30, 150]) for (const o of [-4.4, 0, 4.4]) {
    const t = dir(d - 1.56), n = dir(d - 1.56 - 90), l = Math.sqrt((RO - 0.1) ** 2 - o * o), c: V3 = [n[0] * o, n[1] * o, DISC + P - bh - 0.03 - (d === 90 ? 0 : d === 30 ? 0.03 : 0.06)]
    beam(frame, add(c, t, -l), add(c, t, l), detail ? 0.28 : 0.4, bh, 'e')
  }
  {
    // louvres: east-west, but across in the four side fields
    const lines = [30, 150].flatMap((d) => [-4.4, 4.4].map((o) => ({ n: dir(d - 1.56 - 90), o })))
    const north = dir(-1.56), gap = detail ? 0.62 : 1.45, blade = (d: number, o: number, keep: (p: V3) => boolean) => {
      const t = dir(d - 1.56), n = dir(d - 1.56 - 90), l = Math.sqrt(Math.max(0, (RI - 0.1) ** 2 - o * o))
      let from: number | null = null
      const S = 160
      for (let k = 0; k <= S; k++) {
        const s = -l + (2 * l * k) / S, p: V3 = [n[0] * o + t[0] * s, n[1] * o + t[1] * s, 0], ok = k < S && keep(p)
        if (ok && from === null) from = s
        if (!ok && from !== null) {
          if (s - from > 0.9) {
            const a: V3 = [n[0] * o + t[0] * from, n[1] * o + t[1] * from, DISC + P - 0.38], b: V3 = [n[0] * o + t[0] * s, n[1] * o + t[1] * s, DISC + P - 0.38]
            beam(frame, a, b, detail ? 0.34 : 0.85, detail ? 0.16 : 0.24, 'e')
          }
          from = null
        }
      }
    }
    const dot = (p: V3, n: V3) => p[0] * n[0] + p[1] * n[1]
    // a side field lies beyond the outer beams and beyond one of the 60 degree lines
    const side = (p: V3) => detail && Math.abs(dot(p, north)) > 4.4 && lines.some(({ n, o }) => dot(p, n) * Math.sign(o) > 4.4)
    for (let o = -RI + gap; o < RI; o += gap) blade(90, o, (p) => !side(p))
    if (detail) for (const d of [30, 150]) for (let o = -RI + gap; o < RI; o += gap)
      blade(d, o, (p) => side(p) && (dot(p, north) > 0) === ((d === 30) === (dot(p, dir(90 - 1.56)) < 0)))
  }
  // posts from the core's deck (their number is estimated)
  for (let k = 0; k < (detail ? 12 : 6); k++) { const c = pol(RI, 15 + k * (detail ? 30 : 60), CORE); post(frame, c[0], c[1], CORE + P, DISC + P - 0.4, detail ? 0.16 : 0.25, detail ? 0.16 : 0.25, detail ? 8 : 5) }
  // the maintenance crane's beam across the disc, and its cabin at the north-west end
  {
    const t = dir(125.5), z = DISC + P
    beam(frame, [t[0] * -13, t[1] * -13, z + 0.95], [t[0] * 14, t[1] * 14, z + 0.95], detail ? 0.6 : 0.8, 1.05)
    for (const s of [-12.3, -5, 0, 5, 12.3]) beam(frame, [t[0] * (s - 0.3), t[1] * (s - 0.3), z - 0.12], [t[0] * (s + 0.3), t[1] * (s + 0.3), z - 0.12], 0.45, 1.1, 'b')
    const a = pol(11.1, 298, 123.1), b = pol(14.3, 298, 123.1)
    beam(frame, a, b, 3.8, 2.3)
    for (const s of [-1.5, 1.5]) for (const r of [11.5, 13.9]) {
      const n = dir(298 + 90), c = pol(r, 298, ROOM)
      post(frame, c[0] + n[0] * s, c[1] + n[1] * s, ROOM + P, 123.2 + P, 0.2, 0.2, detail ? 8 : 5)
    }
    if (detail) {
      const q = [pol(11.15, 298, 125.35), pol(14.25, 298, 125.35)], n = dir(388)
      for (const s of [-1.8, 1.8]) { beam(frame, add(add(q[0], n, s), [0, 0, 1], 1), add(add(q[1], n, s), [0, 0, 1], 1), 0.08, 0.08); for (const e of q) { const c = add(e, n, s); post(frame, c[0], c[1], c[2], c[2] + 1.02, 0.05, 0.05, 5) } }
    }
  }

  // ----- the lift slab -----
  const X0 = 17.3, X1 = 22.6, Y = 4.55, TOP = 126.5
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => beam(p, [x0, (y0 + y1) / 2, z0 + P], [x1, (y0 + y1) / 2, z0 + P], y1 - y0, z1 - z0, skip)
  box(dark, X0, X1, -Y, Y, -P, TOP, 'b')
  // the link in the gap
  for (const y of [-1.7, 1.7]) face(panel, [[14.5, y, 0], [X0, y, 0], [X0, y, 117.5 + P], [14.5, y, 117.5 + P]], [0, y, 0])
  face(panel, [[14.5, -1.7, 117.5 + P], [X0, -1.7, 117.5 + P], [X0, 1.7, 117.5 + P], [14.5, 1.7, 117.5 + P]], [0, 0, 1])
  // corner posts and the posts between
  const py = detail ? [-Y, -1.5, 1.5, Y] : [-Y, Y], px = detail ? [X0, (X0 + X1) / 2, X1] : [X0, X1], pw = detail ? 0.16 : 0.3, out = detail ? 0.34 : 0.3
  for (const y of py) for (const x of [X0, X1]) {
    if (x === X0 && Math.abs(y) < 2) continue
    const s = x === X0 ? -1 : 1
    box(frame, Math.min(x - s * 0.1, x + s * out), Math.max(x - s * 0.1, x + s * out), y - pw / 2, y + pw / 2, -P, TOP + 0.6)
  }
  for (const x of px) for (const s of [-1, 1]) box(frame, x - pw / 2, x + pw / 2, Math.min(s * Y - s * 0.1, s * (Y + out)), Math.max(s * Y - s * 0.1, s * (Y + out)), -P, TOP + 0.6)
  /** A louvre round the three free sides and the two shoulders of the fourth. */
  const slat = (z: number, h: number, d: number) => {
    const c: [number, number][] = [[X0 - d, -1.75], [X0 - d, -Y - d], [X1 + d, -Y - d], [X1 + d, Y + d], [X0 - d, Y + d], [X0 - d, 1.75]], i: [number, number][] = [[X0 + 0.02, -1.75], [X0 + 0.02, -Y + 0.02], [X1 - 0.02, -Y + 0.02], [X1 - 0.02, Y - 0.02], [X0 + 0.02, Y - 0.02], [X0 + 0.02, 1.75]]
    for (let k = 0; k < 5; k++) {
      const a = c[k], b = c[k + 1], e = i[k], f = i[k + 1], n: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
      const z0 = z + P, z1 = z0 + h
      face(panel, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], n)
      face(panel, [[...a, z1], [...b, z1], [...f, z1], [...e, z1]], [0, 0, 1])
      face(panel, [[...a, z0], [...b, z0], [...f, z0], [...e, z0]], [0, 0, -1])
    }
    for (const [k, y] of [[0, 1], [5, -1]]) face(panel, [[...c[k], z + P], [...i[k], z + P], [...i[k], z + h + P], [...c[k], z + h + P]], [0, y, 0])
  }
  if (detail) for (let z = 2.4; z < TOP - 0.3; z += 1.84) slat(z, 0.42, 0.2)
  else for (let z = 8; z < TOP - 1; z += 11) slat(z, 0.9, 0.22)
  slat(TOP - 0.1, 0.5, detail ? 0.2 : 0.22)
  // plant on its roof
  box(panel, 18.2, 19.4, -2.9, 2.6, TOP, TOP + 1.3, 'b'); box(panel, 20.9, 22, -3.9, -1.7, TOP, TOP + 1.1, 'b')
  if (detail) {
    // railing
    for (const [a, b] of [[[X0, -Y], [X1, -Y]], [[X1, -Y], [X1, Y]], [[X1, Y], [X0, Y]], [[X0, Y], [X0, -Y]]] as [number, number][][]) for (const z of [TOP + 0.95, TOP + 1.5])
      beam(frame, [a[0], a[1], z + P], [b[0], b[1], z + P], 0.08, 0.08)
    for (const y of [-Y, -1.5, 1.5, Y]) for (const x of [X0, X1]) post(frame, x, y, TOP + P, TOP + 1.5 + P, 0.05, 0.05, 5)
    // lift-lobby lights, a window a storey, behind the louvres' line
    rows.forEach(([z0, z1], k) => {
      if (k % 2) return
      for (const s of [-1, 1]) for (const x of [18.6, 21.3]) {
        const y = s * (Y + 0.08), q: Q = [[x - 0.3, y, z0 + 0.8 + P], [x + 0.3, y, z0 + 0.8 + P], [x + 0.3, y, z1 - 0.8 + P], [x - 0.3, y, z1 - 0.8 + P]]
        face(window, q, [0, s, 0])
      }
    })
  }
  // the mast: published tip 162 m; its bands off the 2017 photo
  {
    const x = 20.2, y = -0.3, n = detail ? 14 : 8, z = [TOP, 147.8, 152.1, 156.5, 162], r = (h: number) => 0.8 - (0.48 * (h - TOP)) / (162 - TOP)
    z.slice(0, -1).forEach((a, k) => post(k % 2 ? red : frame, x, y, a + P, z[k + 1] + P, r(a), r(z[k + 1]), n, k === 3))
    post(frame, x, y, TOP + P, TOP + 1.2 + P, 1.15, 1, n, true)
  }

  // ----- the entrance: revolving doors under a glass canopy -----
  for (const c of [233, 247.6]) {
    const m = pol(R - 0.2, c, 0), n = detail ? 20 : 8, r = 1.35
    post(dark, m[0], m[1], 0, 2.6 + P, r, r, n)
    post(frame, m[0], m[1], 2.6 + P, 3.05 + P, r + 0.08, r + 0.08, n, true, true)
    if (detail) for (let k = 0; k < 8; k++) { const a = rad(k * 45 + 10); post(frame, m[0] + (r + 0.02) * Math.cos(a), m[1] + (r + 0.02) * Math.sin(a), 0, 2.65 + P, 0.05, 0.05, 5) }
  }
  {
    const az = span(213, 267, detail ? 18 : 6)
    // 6.4 m deep in reality; drawn 2.4 m, or the map would dig the sunken garden's slope in under the doors
    ring(clear, R + 0.22, 18.2, 8.17, 8.24, span(213.7, 266.3, detail ? 18 : 6), { ends: true, in: false })
    ring(frame, 18.1, 18.4, 7.95, 8.3, az, { ends: true })
    for (const c of span(213, 267, detail ? 9 : 3)) beam(frame, pol(R - 0.1, c, 7.8), pol(18.2, c, 7.8), detail ? 0.14 : 0.3, 0.3)
    if (detail) for (const r of [17.2]) ring(frame, r - 0.05, r + 0.05, 7.98, 8.08, az)
  }

  return { window, panel, frame, dark, red, clear }
}

/** The free-standing louvred canopy, in the tower's frame less its own anchor. */
function canopy(detail: boolean) {
  const frame = new Part()
  /** Beam ends off the orthophoto, on the inner circle (30 m about the tower) and the outer (49 m about [3.0, 5.3]); the ends are pulled 0.9 m off the wings. */
  const IN = [239.5, 238.2, 235.3, 232.1, 228.9, 224, 219.3, 214.7, 209.8, 205.3, 200.8, 196.1, 191.5, 188.2, 185.2, 182.5, 180.9]
  const OUT = [239, 236.4, 233, 229.5, 225.8, 221.6, 217.6, 213.7, 209.6, 205.7, 201.4, 197.6, 193.6, 189.7, 186.1, 182.5, 179.7]
  const zt = 24.5 + P
  const inner = (k: number, d = 0): V3 => { const a = rad(IN[k]); return [(30 - d) * Math.sin(a), -0.7 + (30 - d) * Math.cos(a), 0] }
  const outer = (k: number, d = 0): V3 => { const a = rad(OUT[k]); return [3 + (49 - d) * Math.sin(a), 5.3 + (49 - d) * Math.cos(a), 0] }
  const at = (k: number, t: number, z: number): V3 => { const a = inner(k), b = outer(k); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z] }
  /** A curved edge beam or purlin along the canopy at t, w wide. */
  const strip = (t: number, w: number, z0: number, z1: number) => {
    const L = (k: number, s: number) => { const a = inner(k), b = outer(k), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0]; return add(at(k, t, 0), u, s * w / 2) }
    for (let k = 0; k < 16; k++) for (const s of [-1, 1]) {
      const a = L(k, s), b = L(k + 1, s), c = L(k, -s), d = L(k + 1, -s), n: V3 = [(a[0] - c[0]), (a[1] - c[1]), 0]
      face(frame, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], n)
      if (s > 0) for (const [z, up] of [[z1, 1], [z0, -1]]) face(frame, [[a[0], a[1], z], [b[0], b[1], z], [d[0], d[1], z], [c[0], c[1], z]], [0, 0, up])
    }
    for (const [k, o] of [[0, 1], [16, 15]]) { const a = L(k, 1), b = L(k, -1), q = at(o, t, 0); face(frame, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [a[0] - q[0], a[1] - q[1], 0]) }
  }
  strip(1, 0.5, zt - 1.1, zt); strip(0, 0.5, zt - 1.0, zt - 0.02); if (detail) strip(0.52, 0.35, zt - 0.62, zt - 0.06)
  for (let k = 0; k <= 16; k++) {
    const main = (k - 4) % 4 === 0
    if (!detail && k % 2) continue
    beam(frame, at(k, 0.005, zt - (main ? 0.95 : 0.6)), at(k, 0.995, zt - (main ? 0.95 : 0.6)), main ? 0.4 : 0.2, main ? 0.91 : 0.5, 'e')
  }
  const S = detail ? 15 : 6
  for (let j = 1; j < S; j++) {
    const t = j / S
    if (Math.abs(t - 0.52) < 0.025) continue
    const every2 = detail ? 1 : 2
    for (let k = 0; k < 16; k += every2) beam(frame, at(k, t, zt - 0.42), at(k + every2, t, zt - 0.42), detail ? 0.3 : 0.75, detail ? 0.14 : 0.2, 'e')
  }
  for (const k of [4, 8, 12]) for (const t of [0.012, 0.985]) { const c = at(k, t, 0); post(frame, c[0], c[1], 0, zt - 0.96, 0.36, 0.36, detail ? 14 : 8) }
  // from the tower's axis to its own anchor
  for (let i = 0; i < frame.pos.length; i += 3) { frame.pos[i] -= AT[0]; frame.pos[i + 2] += AT[1] }
  return frame
}

/** Lit after dark (2017 photo): the crown's steel, the mast and the big canopy. */
const light = ([x, y, z]: V3, n: V3) => {
  const r = Math.hypot(x, y), h = z - P
  if (h > 121 && r < 16) return n[2] < -0.5 ? 1 : 0.75
  if (h > 126 && r > 16) return Math.max(0.15, 0.95 - (h - 126) / 40)
  return 0
}

/** The canopy's underside is lit from below. */
const lit = ([, , z]: V3, n: V3) => (z > 20 ? (n[2] < -0.5 ? 0.65 : 0.4) : 0.35)
/** The plaza above the tower's y = 0: the garden's edge pulls the map's lowest ground 0.4 (low) to 1.2 m (detail) below the doors. */
const TOWER_P = 0.9
/** The plaza above the canopy's own y = 0. */
const CANOPY_P = 4
const STEEL = finish('steel-pale', 0xdcdfde)

type Layers = { part: Part; material: MaterialSpec }[]
function write(id: string, detail: boolean, parts: Layers, most: number) {
  const tris = parts.reduce((a, p) => a + p.part.triangles, 0), size = writeGlb(id, parts).length
  closeUp(parts, detail ? roomFor(tris, 40000, size, 1_500_000) : roomFor(tris, most, size, 250_000))
  const glb = writeGlb(id, parts), file = `models/${id}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, tris, size, '->', parts.reduce((a, p) => a + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
}
for (const detail of [false, true]) {
  P = TOWER_P
  const m = build(detail)
  write(ID, detail, [
    // the low model's panes are large, so its two tones lie closer together
    { part: m.window, material: { ...PALETTE.window, color: detail ? 0x77838c : 0x838e96 } },
    { part: m.panel, material: finish('panel-silver', 0x9ea5a8, 0.5) },
    { part: m.frame, material: { ...STEEL, floodlight: light } },
    { part: m.dark, material: finish('louvre-dark', 0x565d5e) },
    { part: m.red, material: finish('mast-red', 0xc75a48) },
    { part: m.clear, material: { ...PALETTE.glass, color: 0xa9c6d4, opacity: 0.28, doubleSided: true } },
  ], 4990)
  P = CANOPY_P
  write(CANOPY, detail, [{ part: canopy(detail), material: { ...STEEL, floodlight: lit } }], 4990)
}
