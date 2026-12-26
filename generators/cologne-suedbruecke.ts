/**
 * Südbrücke, Köln (1906-10, Beermann, Dircksen, Schwechten; rebuilt 1946-50) - procedural, CC0-1.0, no textures.
 * bun generators/cologne-suedbruecke.ts
 *
 * Two-track railway bridge: three two-hinged truss arches with the deck hung in them, footways on both sides, two river
 * piers, the great pier with its pair of stair towers, three arched deck spans over the flood plain, and the bridgeheads:
 * towers and a double stone arch on the left bank, cut-down towers and one stone arch on the right.
 * Writes the low model and models/cologne-suedbruecke.detail.glb. Helpers come from cologne-severinsbruecke.ts.
 *
 * Frame: x along the bridge towards Poll, y across (downstream), z up, metres. Anchor 6.9730447, 50.9170782 (middle of the
 * middle arch, on the axis of the trusses), bearing -20. z = 0 is the drawn Rhine (39.4 m a.s.l.). Feet run down to z = 0.
 * No roadway: the model owns tracks (bed 15.45, rail 15.65) and footways (15.9).
 *
 * Published: spans 101.5 / 165 / 101.5 m, 368 m, two tracks, traction power line on brackets since 2002
 *   (de.wikipedia.org/wiki/Südbrücke_(Köln)). Its footway width of 3.57 m does not fit the survey, which gives 2.4 m clear.
 * Measured, Geobasis NRW (dl-de/zero-2-0), DOM https://www.wcs.nrw.de/geobasis/wcs_nw_dom, bare earth
 *   https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, orthophoto https://www.wms.nrw.de/geobasis/wms_nw_dop: top chords (parabolas,
 *   crests 41.5 and 32.0, 23 over the piers, within 0.5 m at almost every sample), trusses 8.8 m apart, tops of the towers
 *   30.8 west, 27.2 on the river, 20.4 east, masts 26.1, parapets, landings of the stairs.
 * OSM: outline way/375988772, piers way/824218838 to way/824218842, tower roofs way/320537844, way/320537845, way/284267650,
 *   way/284267682, way/833165283, way/833165284, stairs way/421151319, way/421151320, way/1213725089, way/126829379.
 * Photos (Wikimedia Commons):
 *   South Bridge over the Rhine in Cologne, Germany (48987602248).jpg (dronepicr, CC BY 2.0): 14 + 22 + 14 panels, land spans, stairs
 *   Südbrücke 2013-06-14-01.JPG (Rolf Heinrich, CC BY 3.0); Kölner Südbrücke, Ostseite v S, 3.jpeg (Renardo la vulpo, CC0)
 *   Köln Südbrücke – Drohnenaufnahme von Norden 2019.jpg (Maximilian Schönherr, CC BY-SA 4.0)
 *   Südbrücke Köln, rechtsrheinische Vorlandbrücke-1074.jpg, ... rechtsrheinischer Brückenpfeiler-1086.jpg, Rechtsrheinische
 *   Flusspfeiler der Südbrücke Köln-1017.jpg (Raimond Spekking, CC BY-SA 4.0): ribs, great pier, tower faces, portal
 *   Südbrücke Köln 1.jpg, 2.jpg (Gerd Fahrenhorst, CC BY 4.0): struts on the pier, bracing under the deck
 *   Köln südbrücke tuerme rechtsrheinisch.jpg (Hans Peter Schaefer, CC BY-SA 3.0): footway; RE 9 Köln Südbrücke.JPG (Bahnthaler, CC BY 3.0)
 *   Befestigung der Bahnstromleitung an den neu-romanischen Treppen-Türmen.jpg (Lippenrother, CC BY-SA 4.0): left bridgehead
 *
 * Estimated from photos: lower chords (34.7 and 27.2 at the crowns), member sizes, depth of the deck, arched ribs (12.6 under
 *   the crown), openings of the stone arches, windows, lamp spacing (every fourth panel).
 * Invented for want of photos: faces of the cut-down eastern towers (only their plan, height and portal are known).
 * Simplified: masonry in plain faces, courses only on the piers; oriels alike on all four tall towers (the western ones have a
 *   round turret too); footways equal on both sides. The low model has every second panel point and no bracing below.
 * Left out: wires, signals, insulator chains beyond one pair per bracket, carved corbels, graffiti, the porch at the foot of
 *   the western tower, spiral stairs inside the towers.
 * Night: no floodlighting documented; only the footway lamps glow.
 */
import { Part, cross, len, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { bead, face, stations } from './bridge-kit'
import { closeUp, roomFor } from './close-backs'
import { box, plus, post, slim, solid, type P2 } from './cologne-severinsbruecke'

type Layer = { steel: Part; stone: Part; path: Part; track: Part; dark: Part; lamp: Part }
const layer = (): Layer => ({ steel: new Part(), stone: new Part(), path: new Part(), track: new Part(), dark: new Part(), lamp: new Part() })
const times = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k], unit = (a: V3): V3 => times(a, 1 / (len(a) || 1))
const UP: V3 = [0, 0, 1], SIDES = [1, -1]

/** A straight member of four faces, `w` across and `h` along `up`; its ends die into other members. */
function beam(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = UP, caps = false) {
  const t = unit(sub(b, a)), s = unit(cross(t, up)), u = cross(s, t)
  const at = (c: V3) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).map(([i, j]) => plus(c, plus(times(s, (i * w) / 2), times(u, (j * h) / 2))))
  const A = at(a), B = at(b); [times(u, -1), s, u, times(s, -1)].forEach((n, i) => face(p, A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i], n))
  if (caps) { face(p, A[0], A[1], A[2], A[3], times(t, -1)); face(p, B[0], B[1], B[2], B[3], t) }
}
/** An open channel of width `w` along x: the line a-b lies in a plate, `d` points out of it. */
function fin(p: Part, a: V3, b: V3, w: number, d: V3) {
  const q = (c: V3, s: number, o: number): V3 => [c[0] + (s * w) / 2 + o * d[0], c[1] + o * d[1], c[2] + o * d[2]]
  face(p, q(a, -1, 1), q(a, 1, 1), q(b, 1, 1), q(b, -1, 1), d)
  for (const s of [-1, 1]) face(p, q(a, s, 0), q(b, s, 0), q(b, s, 1), q(a, s, 1), [s, 0, 0])
}
/** Box between y1 and y2 in any order. */
const by = (p: Part, x0: number, x1: number, y1: number, y2: number, z0: number, z1: number) => box(p, x0, x1, Math.min(y1, y2), Math.max(y1, y2), z0, z1)
/** A curved chord in the plane y = yc through [x, z] points, `d` deep, `w` wide, closed. */
const chord = (p: Part, pts: P2[], yc: number, w: number, d: number) =>
  solid(p, pts.map(([x, z]) => [[x, yc - w / 2, z - d / 2], [x, yc + w / 2, z - d / 2], [x, yc + w / 2, z + d / 2], [x, yc - w / 2, z + d / 2]] as V3[]), true)

type Hole = { c: number; r: number; spring: number; rise: number }
/** A wall `u0` to `u1`, `z0` to `z1`, thickness `t0` to `t1`, with arched openings that start at `z0`. `m` places it. */
function pierced(p: Part, m: (u: number, t: number, z: number) => V3, u0: number, u1: number, z0: number, z1: number, t0: number, t1: number, holes: Hole[], n: number) {
  const dir = (u: number, t: number, z: number) => sub(m(u, t, z), m(0, 0, 0)), sides: [number, V3][] = [[t0, dir(0, -1, 0)], [t1, dir(0, 1, 0)]]
  const rect = (a: number, b: number, c: number, d: number, e = c, f = d) => { for (const [t, N] of sides) face(p, m(a, t, c), m(b, t, e), m(b, t, f), m(a, t, d), N) }
  let u = u0
  const solidTo = (b: number) => { rect(u, b, z0, z1); face(p, m(u, t0, z0), m(b, t0, z0), m(b, t1, z0), m(u, t1, z0), [0, 0, -1]) }
  for (const { c, r, spring, rise } of holes) {
    solidTo(c - r)
    for (const s of [-1, 1]) face(p, m(c + s * r, t0, z0), m(c + s * r, t1, z0), m(c + s * r, t1, spring), m(c + s * r, t0, spring), dir(-s, 0, 0))
    const pt = (k: number): P2 => { const g = Math.PI - (k * Math.PI) / n; return [c + r * Math.cos(g), spring + rise * Math.sin(g)] }
    for (let k = 0; k < n; k++) { const [a, b] = [pt(k), pt(k + 1)]; rect(a[0], b[0], a[1], z1, b[1], z1); face(p, m(a[0], t0, a[1]), m(b[0], t0, b[1]), m(b[0], t1, b[1]), m(a[0], t1, a[1]), dir(c - (a[0] + b[0]) / 2, 0, spring - (a[1] + b[1]) / 2)) }
    u = c + r
  }
  solidTo(u1)
  face(p, m(u0, t0, z1), m(u1, t0, z1), m(u1, t1, z1), m(u0, t1, z1), UP)
  for (const [e, s] of [[u0, -1], [u1, 1]]) face(p, m(e, t0, z0), m(e, t1, z0), m(e, t1, z1), m(e, t0, z1), dir(s, 0, 0))
}

// ---- The three arches ------------------------------------------------------------------------------
const TR = 4.4, WALK = 15.9, BED = 15.45, UNDER = 13.4, PIER = 82.5, END = 184
type Span = { x0: number; x1: number; n: number; top: (x: number) => number; low: (x: number) => number }
/** Upper faces of the top chords as surveyed; lower chords drawn on their centre line. */
const sideTop = (x: number) => 32 - 9.3 * ((Math.abs(x) - 134) / 51) ** 2, sideLow = (x: number) => 27.2 - 11.3 * ((Math.abs(x) - 135.7) / 42.3) ** 2
const SPANS: Span[] = [
  { x0: -END, x1: -PIER, n: 14, top: sideTop, low: sideLow },
  { x0: -PIER, x1: PIER, n: 22, top: (x) => 41.5 - 18.5 * (x / PIER) ** 2, low: (x) => 34.7 - 18.8 * (x / 70.1) ** 2 },
  { x0: PIER, x1: END, n: 14, top: sideTop, low: sideLow },
]
const CD = 0.95
function arches(L: Layer, fine: boolean) {
  const p = L.steel, rod = (a: V3, b: V3, w: number, h: number, up: V3 = UP) => (fine ? beam(p, a, b, w, h, up) : slim(p, a, b, (w + h) / 3.2))
  for (const S of SPANS) {
    const h = (S.x1 - S.x0) / S.n, X = (i: number) => S.x0 + i * h, step = fine ? 1 : 2, mid = S.x0 < -90 ? 7 : S.x0 > 0 ? 7 : 11
    const T = (i: number) => S.top(X(i)) - CD / 2, outer = (i: number) => (S.x0 < -90 ? i === 1 : S.x0 > 0 ? i === S.n - 1 : false), B = (i: number) => (outer(i) ? 14.6 : S.low(X(i)))
    const nodes = Array.from({ length: S.n + 1 }, (_, i) => i), inner = nodes.slice(1, -1)
    for (const s of SIDES) {
      const y = s * TR
      chord(p, nodes.filter((i) => i % step === 0).map((i): P2 => [X(i), T(i)]), y, 0.85, CD)
      chord(p, inner.filter((i) => fine || i === 1 || i === S.n - 1 || i % 2 === 1 || (S.x0 > 0 && i === 12)).map((i): P2 => [X(i), B(i)]), y, 0.8, 0.85)
      for (const i of inner) {
        const z = Math.max(B(i), 15.2)
        if (fine || i % 2 === 1) rod([X(i), y, B(i) > 17 && !fine ? 15.2 : z], [X(i), y, T(i)], 0.5, 0.5, [1, 0, 0])
        if (B(i) > 17 && fine) beam(p, [X(i), y, 15.2], [X(i), y, B(i)], 0.36, 0.4, [1, 0, 0])
      }
      for (let i = 0; i < S.n; i++) { // the diagonals fall towards the middle of the span
        const [a, b] = i < mid ? [i, i + 1] : [i + 1, i]
        if (fine || i % 2 === 0 || i === S.n - 1) rod([X(a), y, T(a)], [X(b), y, Math.max(B(b), 14.9)], 0.42, 0.5)
      }
      for (const [e, i] of [[S.x0, 1], [S.x1, S.n - 1]]) if (Math.abs(e) < 90) beam(p, [X(i), y, B(i) + 0.1], [e, y, 8.1], 0.95, 1.05)
    }
    for (let i = 0; i <= S.n; i++) { // across the track: struts on both chords, crosses between the top chords
      if (!fine && i % 2) continue
      const w = 0.32
      if (i % S.n) rod([X(i), -TR, T(i)], [X(i), TR, T(i)], w, 0.45)
      if (i + step <= S.n) for (const s of fine ? SIDES : [i % 4 ? 1 : -1]) rod([X(i), -s * TR, T(i) + 0.1 * s], [X(i + step), s * TR, T(i + step) + 0.1 * s], w, 0.16)
      if (fine && i % S.n && B(i) > 21.6) {
        beam(p, [X(i), -TR, B(i)], [X(i), TR, B(i)], w, 0.45)
        if (i % 2) for (const s of SIDES) beam(p, [X(i) + 0.05 * s, -s * TR, B(i)], [X(i) + 0.05 * s, 0, T(i)], 0.14, 0.2)
      }
    }
  }
  // posts over the piers and at the ends, each pair joined by an arched portal
  for (const x of [-END, -PIER, PIER, END]) {
    const pier = Math.abs(x) < 90, zt = pier ? 23.0 : sideTop(x), g = pier ? 0.6 : 0.5, m = fine ? 8 : 4
    for (const s of SIDES) box(p, x - g, x + g, s * TR - 0.5, s * TR + 0.5, pier ? 7.9 : UNDER, zt + 0.12)
    solid(p, Array.from({ length: m + 1 }, (_, k): V3[] => { const y = -4.1 + (8.2 * k) / m, z = zt - 1.2 - 2.4 * Math.abs(y / 4.1) ** 2.4; return [[x - 0.24, y, z], [x + 0.24, y, z], [x + 0.24, y, zt - 0.1], [x - 0.24, y, zt - 0.1]] }))
  }
}

// ---- Decks: track bed, footways, girders ---------------------------------------------------------------
const RUNS: [number, number][] = [[-END - 0.5, END + 0.35], [193.4, 374.1]]
function railing(L: Layer, x0: number, x1: number, y: number, z: number, fine: boolean, every = 2.3, first = 1) {
  if (!fine) { box(L.steel, x0, x1, y - 0.05, y + 0.05, z - 0.04, z + 1.08); return }
  for (const [a, b, d] of [[1.0, 1.1, 0.07], [0.14, 0.22, 0.03]]) box(L.steel, x0, x1, y - d, y + d, z + a, z + b)
  const n = Math.max(1, Math.round((x1 - x0) / every))
  for (let k = 0; k <= n; k++) post(L.steel, x0 + 0.1 + ((x1 - x0 - 0.2) * k) / n, y, z - 0.03, z + 1.03, k % 3 === first ? 0.075 : 0.045)
}
function rails(L: Layer, x0: number, x1: number, fine: boolean) {
  if (fine) for (const c of [-1.9, 1.9]) for (const r of [-0.76, 0.76]) box(L.path, x0, x1, c + r - 0.05, c + r + 0.05, BED - 0.05, BED + 0.2)
}
function decks(L: Layer, fine: boolean) {
  for (const [a, b] of RUNS) {
    const river = a < 0
    { const w = river ? 4.1 : 3.95; box(L.track, river ? a + 0.12 : a, river ? b + 0.1 : b, -w, w, 14.62, BED) }; rails(L, a, b, fine)
    for (const s of SIDES) {
      if (river) by(L.steel, a + 0.2, b - 0.2, s * (TR - 0.36), s * (TR + 0.36), UNDER, BED + 0.1)
      else by(L.path, a - 0.04, b + 0.04, s * 3.86, s * 4.98, 14.4, WALK + 0.3)
      by(L.path, a + 0.07, b - 0.07, s * (river ? 4.7 : 4.9), s * 7.3, 15.55, WALK)
      by(L.steel, a + 0.14, b - 0.14, s * 7.2, s * 7.42, 15.2, WALK + 0.1)
      railing(L, a + 0.1, b - 0.1, s * 7.31, WALK + 0.1, fine)
      if (fine) railing(L, a + 0.1, river ? 182.65 : b - 0.1, s * 5.08, WALK, fine, 5)
    }
    if (river) {
      for (const S of SPANS) for (let i = 0; i <= S.n; i++) {
        const x = S.x0 + ((S.x1 - S.x0) * i) / S.n; if ((!fine && i % 4) || (i === S.n && x < 100)) continue
        fin(L.steel, [x, -4.1, 14.72], [x, 4.1, 14.72], fine ? 0.3 : 0.6, [0, 0, -1.0])
        if (fine) for (const s of SIDES) solid(L.steel, [x - 0.09, x + 0.09].map((u) => [[u, s * 4.62, 13.7], [u, s * 7.21, 15.25], [u, s * 7.21, 15.65], [u, s * 4.62, 15.65]] as V3[]))
        if (fine && i < S.n) {
          const h = (S.x1 - S.x0) / S.n
          for (const s of SIDES) { beam(L.steel, [x, -s * 4.1, 13.75 + 0.06 * s], [x + h, s * 4.1, 13.75 + 0.06 * s], 0.3, 0.1); fin(L.steel, [x + h / 2, s * 4.62, 15.62], [x + h / 2, s * 7.21, 15.62], 0.12, [0, 0, -0.3]) }
        }
      }
      if (fine) for (const y of [-2.65, -1.15, 1.15, 2.65]) box(L.steel, a + 0.2, b - 0.2, y - 0.12, y + 0.12, 14.0, 14.75)
    }
  }
}

// ---- The approach on the right bank: four arched ribs in each of three spans --------------------------------
const LAND: [number, number][] = [[193.4, 248.9], [255.9, 311.8], [319.1, 374.1]]
function approach(L: Layer, fine: boolean) {
  const p = L.steel, ribs = [-4.4, -1.1, 1.1, 4.4]
  for (const [a, b] of LAND) {
    const c = (a + b) / 2, h = (b - a) / 2, n = fine ? 10 : 6, bot = (x: number) => 12.55 - 5.0 * ((x - c) / h) ** 2, xs = Array.from({ length: n + 1 }, (_, k) => a + ((b - a) * k) / n)
    for (const y of ribs) {
      if (!fine && Math.abs(y) < 2) continue
      chord(p, xs.map((x): P2 => [x, bot(x) + 0.65]), y, fine ? 0.2 : 0.5, 1.3)
      if (fine) chord(p, xs.map((x): P2 => [x, bot(x) + 0.03]), y, 0.62, 0.1)
      box(p, a + 0.08, b - 0.08, y - 0.2, y + 0.2, 13.75, 14.75)
      for (let x = a + 1.4; x < b - 1; x += (b - a - 2.8) / 12) { const z = bot(x) + 1.25; if (z > 13.4) continue; if (fine) beam(p, [x, y, z], [x, y, 13.8], 0.3, 0.3, [1, 0, 0]); else if (Math.abs(x - c) > h * 0.6) slim(p, [x, y, z - 0.2], [x, y, 13.8], 0.22) }
    }
    for (let k = 0; k <= 12; k++) {
      const x = a + 1.4 + ((b - a - 2.8) * k) / 12, z = bot(x) + 1.25
      if (!fine && k % 3) continue
      fin(p, [x, -4.4, 14.72], [x, 4.4, 14.72], 0.24, [0, 0, -0.75])
      if (fine) for (const s of SIDES) solid(p, [x - 0.08, x + 0.08].map((u) => [[u, s * 4.5, 13.8], [u, s * 7.21, 15.25], [u, s * 7.21, 15.65], [u, s * 4.5, 15.65]] as V3[]))
      if (!fine) continue
      if (z < 13.2) for (const [y0, y1] of [[-4.4, -1.1], [1.1, 4.4]]) { slim(p, [x, y0, z], [x, y1, 13.8], 0.1); slim(p, [x, y1, z], [x, y0, 13.8], 0.1); beam(p, [x, y0, z - 0.7], [x, y1, z - 0.7], 0.2, 0.3) }
      for (const y of [-4.4, 4.4]) { const s = Math.sign(y); fin(p, [x, y + s * 0.08, bot(x) + 0.05], [x, y + s * 0.08, bot(x) + 1.25], 0.12, [0, s * 0.2, 0]) }
    }
  }
}

// ---- Masonry ---------------------------------------------------------------------------------------------
/** A pier's plan: straight sides `hx`, noses rounded over the last `r` metres before `hy`. */
const nosed = (cx: number, hx: number, hy: number, r: number, n: number, z: number): V3[] => {
  const o: V3[] = []
  for (const s of [1, -1]) for (let k = 0; k <= n; k++) { const g = (k * Math.PI) / n; o.push([cx + s * hx * Math.cos(g), s * (hy - r + r * Math.sin(g)), z]) }
  return o
}
/** A pier shaft with grooved courses in the detail model and a projecting cap. */
function shaft(L: Layer, cx: number, hx: number, hy: number, r: number, top: number, batter: number, fine: boolean, nose = 6) {
  const n = fine ? nose : 3, at = (z: number, g = 0) => nosed(cx, hx + g + batter * (1 - z / top), hy + g + batter * (1 - z / top), r, n, z), R = [at(0)]
  if (fine) for (let z = cx > 200 ? 2.4 : 1.5; z < top - 0.9; z += 1.5) R.push(at(z - 0.06), at(z, -0.1), at(z + 0.06))
  solid(L.stone, fine ? [...R, at(top - 0.55), at(top - 0.5, 0.22), at(top, 0.22)] : [at(0), at(top, 0.1)])
}
/** Dark opening set into a wall: `s` the wall's outward side, `f` its plane; u along the wall. */
function slot(L: Layer, axis: 'x' | 'y', f: number, s: number, u: number, w: number, z0: number, z1: number, arch = false) {
  const d = [f - s * 0.3, f + s * 0.07], q = (c: number, v: number, z: number): V3 => (axis === 'x' ? [c, v, z] : [v, c, z])
  const pts: P2[] = [[u - w / 2, z0], [u + w / 2, z0], ...(arch ? [0, 1, 2, 3, 4].map((k): P2 => [u + (w / 2) * Math.cos((k * Math.PI) / 4), z1 - w / 2 + (w / 2) * Math.sin((k * Math.PI) / 4)]) : [[u + w / 2, z1], [u - w / 2, z1]] as P2[])]
  const [A, B] = d.map((c) => pts.map(([v, z]) => q(c, v, z))), mid = pts.reduce((a, b) => [a[0] + b[0] / pts.length, a[1] + b[1] / pts.length], [0, 0]), N = q(s, 0, 0)
  for (let i = 1; i + 1 < pts.length; i++) { const g = cross(sub(B[i], B[0]), sub(B[i + 1], B[0])); g[0] * N[0] + g[1] * N[1] + g[2] * N[2] > 0 ? L.dark.tri(B[0], B[i], B[i + 1]) : L.dark.tri(B[0], B[i + 1], B[i]) }
  pts.forEach((a, i) => { const j = (i + 1) % pts.length, b = pts[j]; face(L.dark, A[i], A[j], B[j], B[i], q(0, (a[0] + b[0]) / 2 - mid[0], (a[1] + b[1]) / 2 - mid[1])) })
}
type Tower = { x0: number; x1: number; z0: number; top: number; pass: boolean; y0: number; y1: number }
function tower(L: Layer, t: Tower, s: number, fine: boolean) {
  const S = L.stone, { x0, x1, y0, y1, z0, top } = t, ya = s * y0, yb = s * y1, lo = Math.min(ya, yb), hi = Math.max(ya, yb), cy = (lo + hi) / 2, cx = (x0 + x1) / 2
  if (t.pass) {
    box(S, x0, x1, lo, hi, z0, WALK - 0.12)
    pierced(S, (u, v, z) => [v, u, z], lo, hi, WALK - 0.12, top, x0, x1, [{ c: s * 6.45, r: 1.15, spring: 17.6, rise: 1.15 }], fine ? 10 : 4)
    by(L.path, x0 - 0.1, x1 + 0.1, s * 5.35, s * 7.55, WALK - 0.22, WALK)
  } else box(S, x0, x1, lo, hi, z0, top)
  box(L.dark, x0 - 0.4, x1 + 0.4, lo - 0.4, hi + 0.4, top, top + 0.45)
  if (!fine) { if (top > 25) { for (const [f, e] of [[x0, -1], [x1, 1]]) slot(L, 'x', f, e, cy, 1.6, top - 6.6, top - 4.2); slot(L, 'y', yb, s, cx, 4.2, top - 2.3, top - 1.2) } return }
  const ring = (z: number, h: number, g: number) => { for (const [a, b, c, d] of [[x0 - g, x1 + g, lo - g, lo + 0.1], [x0 - g, x1 + g, hi - 0.1, hi + g], [x0 - g, x0 + 0.1, lo, hi], [x1 - 0.1, x1 + g, lo, hi]]) box(S, a, b, c, d, z, z + h) }
  ring(top - 0.35, 0.35, 0.2)
  if (top < 25) { ring(18.85, 0.25, 0.14); for (const [f, e] of [[x0, -1], [x1, 1]]) slot(L, 'x', f, e, s * 6.5, 1.9, WALK, 18.6, true); slot(L, 'y', yb, s, cx - 2.5, 0.9, 11.5, 13.6, true); slot(L, 'y', yb, s, cx + 2.5, 0.9, 11.5, 13.6, true); return }
  ring(top - 2.75, 0.22, 0.12)
  for (const [f, e] of [[x0, -1], [x1, 1]]) { // faces along the track: arcade, two round lights, three slits and a corbelled oriel
    for (let k = 0; k < 5; k++) slot(L, 'x', f, e, cy + (k - 2) * 0.95, 0.6, top - 2.3, top - 1.1, true)
    for (const d of [-1.55, 1.55]) slot(L, 'x', f, e, cy + d, 0.7, top - 7.6, top - 5.6)
    for (const z of [top - 4.0]) solid(L.dark, [f - e * 0.2, f + e * 0.08].map((c) => Array.from({ length: 8 }, (_, k): V3 => [c, cy - s * 2.0 + 0.4 * Math.cos((k * Math.PI) / 4), z + 0.4 * Math.sin((k * Math.PI) / 4)])))
    const o = (g: number, z: number): V3[] => [[f - e * 0.2, cy - g, z], [f + e * g * 0.55, cy - g, z], [f + e * g * 0.95, cy - g * 0.45, z], [f + e * g * 0.95, cy + g * 0.45, z], [f + e * g * 0.55, cy + g, z], [f - e * 0.2, cy + g, z]]
    solid(S, [o(0.35, top - 9.5), o(0.95, top - 8.6), o(1.02, top - 8.55), o(1.02, top - 8.2), o(0.88, top - 8.15), o(0.88, top - 4.8), o(1.02, top - 4.75), o(1.02, top - 4.5), o(0.12, top - 3.4)])
    slot(L, 'x', f + e * 0.83, e, cy, 0.42, top - 7.5, top - 5.6)
    if (!t.pass) slot(L, 'x', f, e, s * 6.4, 1.9, WALK, 18.9, true)
  }
  for (let k = 0; k < 5; k++) slot(L, 'y', yb, s, cx + (k - 2) * 1.0, 0.62, top - 2.35, top - 1.1, true)
  for (const d of [-1, 0, 1]) slot(L, 'y', yb, s, cx + d * 0.95, 0.65, top - 7.4 - (d ? 0 : 0.2), top - 5.5 + (d ? 0 : 0.35), true)
  by(S, cx - 1.8, cx + 1.8, yb - s * 0.2, yb + s * 0.32, top - 8.1, top - 7.75)
  for (const d of [-3, 3]) slot(L, 'y', yb, s, cx + d, 0.5, 11.6, 12.4)
}
const RIVER: Tower = { x0: 182.75, x1: 192.9, y0: 5.0, y1: 11.0, z0: 6.9, top: 26.8, pass: true }, WEST: Tower = { x0: -232.2, x1: -222.7, y0: 4.95, y1: 11.8, z0: 0, top: 30.3, pass: false }, EAST: Tower = { x0: 374.4, x1: 386.7, y0: 4.95, y1: 11.9, z0: 0, top: 20.0, pass: false }

function masonry(L: Layer, fine: boolean) {
  const S = L.stone
  for (const x of [-PIER, PIER]) { shaft(L, x, 3.5, 10.9, 4.6, 7.0, 0.6, fine); for (const s of SIDES) box(S, x - 1.3, x + 1.3, s * TR - 1.2, s * TR + 1.2, 6.9, 7.95); if (fine) for (const s of SIDES) for (const e of SIDES) { const y = s * 7.9; for (const h of [0.5, 1.0]) beam(L.steel, [x + e * 3.3, -y, 7 + h], [x + e * 3.3, y, 7 + h], 0.06, 0.06, UP, true); post(L.steel, x + e * 3.3, y * 0.98, 6.95, 8.05, 0.06); post(L.steel, x + e * 3.3, y * 0.5, 6.95, 8.05, 0.06) } }
  // the great pier with its two towers
  const G = 187.6; shaft(L, G, 5.5, 15.1, 5.4, 7.2, 0.35, fine, 8)
  for (const s of SIDES) { const n = fine ? 8 : 4; solid(S, [[7.1, 1], [9.4, 0.12]].map(([z, k]) => Array.from({ length: n + 1 }, (_, i): V3 => { const g = (i * Math.PI) / n; return [G + 5.0 * Math.cos(g) * (0.35 + 0.65 * k), s * (10.9 + 4.0 * Math.sin(g) * k), z] }))) }
  box(S, 182.75, 192.9, -5.2, 5.2, 6.9, UNDER - 0.12); box(S, 184.75, 193.2, -5.2, 5.2, UNDER - 0.2, 14.7)
  box(L.track, 184.42, 193.33, -3.95, 3.95, 14.6, BED); rails(L, 184.4, 193.35, fine)
  for (const s of SIDES) { by(L.path, 184.5, 193.27, s * 3.86, s * 5.1, 14.5, WALK + 0.3); tower(L, RIVER, s, fine); tower(L, WEST, s, fine); tower(L, EAST, s, fine) }
  // piers on the flood plain: a broad base, a slimmer shaft, round heads that rise past the footways
  for (const x of [252.4, 315.45]) {
    shaft(L, x, 3.6, 10.3, 3.6, 6.9, 0.3, fine); box(S, x - 3.1, x + 3.1, -7.6, 7.6, 6.8, UNDER + 0.2); box(L.steel, x - 3.5, x + 3.5, -4.8, 4.8, UNDER + 0.1, 14.72)
    for (const s of SIDES) {
      const n = fine ? 8 : 4, R = (g: number, z: number): V3[] => Array.from({ length: n + 1 }, (_, i): V3 => { const a = (i * Math.PI) / n; return [x + (2.5 + g) * Math.cos(a), s * (7.5 + (2.1 + g) * Math.sin(a)), z] })
      solid(S, [R(0, 6.8), R(0, 16.5), R(0.2, 16.55), R(0.2, 17.0)])
    }
  }
  // left bank: abutment, two arches over the street, footways behind parapets
  box(S, -192.5, -182.4, -10.9, 10.9, 0, UNDER - 0.12); box(S, -192.45, -184.65, -7.6, 7.6, UNDER - 0.2, 14.8)
  for (const s of SIDES) { by(S, -192.45, -182.45, s * 7.55, s * 10.85, UNDER - 0.2, 15.6); by(L.path, -192.38, -182.53, s * 7.47, s * 10.78, 15.5, WALK); by(L.path, -192.38, -184.73, s * 4.82, s * 7.68, 14.55, WALK) }
  pierced(S, (u, v, z) => [u, v, z], -222.9, -192.45, 0, 14.8, -7.45, 7.45, [{ c: -215.2, r: 6.45, spring: 8.0, rise: 6.0 }, { c: -199.1, r: 6.4, spring: 8.0, rise: 6.0 }], fine ? 14 : 5)
  pierced(S, (u, v, z) => [u, v, z], 386.65, 413.6, 0, 14.8, -4.95, 4.95, [{ c: 398, r: 8.6, spring: 7.2, rise: 6.5 }], fine ? 14 : 5)
  if (fine) for (const [c, r, rise, spring, y] of [[-215.2, 6.45, 6, 8, 7.45], [-199.1, 6.4, 6, 8, 7.45], [398, 8.6, 6.5, 7.2, 4.95]]) for (const s of SIDES) { // voussoirs stand a little proud
    const n = 14, P = (k: number, g: number): P2 => { const a = Math.PI - (k * Math.PI) / n; return [c + (r + g) * Math.cos(a), spring + (rise + g * 0.9) * Math.sin(a)] }
    solid(S, Array.from({ length: n + 1 }, (_, k): V3[] => { const [a, b] = [P(k, 0.03), P(k, 0.62)]; return [[a[0], s * (y - 0.2), a[1]], [a[0], s * (y + 0.12), a[1]], [b[0], s * (y + 0.12), b[1]], [b[0], s * (y - 0.2), b[1]]] }))
  }
  for (const [a, b, w, walk] of [[-222.9, -192.45, 7.45, true], [386.65, 413.6, 4.95, false]] as [number, number, number, boolean][]) {
    for (const s of SIDES) {
      by(S, a, b, s * (w - 0.45), s * w, 14.7, walk ? 17.0 : 16.2); if (fine) by(S, a, b, s * (w - 0.55), s * (w + 0.12), walk ? 16.85 : 16.05, walk ? 17.12 : 16.32)
      if (walk) { by(L.path, a + 0.07, b - 0.07, s * 4.72, s * (w - 0.37), 14.55, WALK + 0.05); by(S, a, b, s * 3.86, s * 4.8, 14.7, WALK + 0.45) } else by(L.path, a + 0.07, b - 0.07, s * 3.86, s * 4.58, 14.4, 15.6)
    }
  }
  box(L.track, -232.1, -184.38, -3.95, 3.95, 14.6, BED); box(L.track, 374.2, 413.45, -3.95, 3.95, 14.6, BED); box(S, -232.2, -222.7, -4.1, 4.1, 0, 15.3); box(S, 374.4, 386.7, -4.1, 4.1, 0, 14.7)
  for (const s of SIDES) { by(S, -232.2, -222.7, s * 3.86, s * 5, 0, WALK + 0.2); by(S, 374.4, 386.7, s * 3.86, s * 5, 0, WALK + 0.2); by(S, -192.5, -184.6, s * 3.86, s * 4.95, 14.7, WALK + 0.3) }
  rails(L, -232.05, -184.55, fine); rails(L, 374.2, 413.4, fine)
  for (const s of SIDES) { // bastion on the pillar between the two arches
    by(S, -208.6, -205.7, s * 7.4, s * 8.3, 13.0, 17.2); solid(S, [[11.6, 7.5], [13.05, 8.3]].map(([z, y]) => [[-208.4, s * 7.3, z], [-205.9, s * 7.3, z], [-205.9, s * y, z], [-208.4, s * y, z]] as V3[]))
    if (fine) slot(L, 'y', s * 8.3, s, -207.15, 1.7, 14.2, 16.2, true)
    by(S, -192.45, -191.9, s * 7.6, s * 10.85, 15.7, 16.95); by(S, -182.95, -182.45, s * 7.36, s * 10.85, 15.7, 16.95); by(S, -190.4, -182.45, s * 10.4, s * 10.85, 15.7, 16.95)
  }
}

/** The stairs down to the street on the left bank: slabs between solid parapets, on slim columns. */
function stairs(L: Layer, fine: boolean) {
  const C = L.path
  const flight = (a: V3, b: V3, w: number, n: number) => { // from the top `a` down to `b`, w wide
    const d = unit([b[0] - a[0], b[1] - a[1], 0]), o: V3 = [-d[1], d[0], 0], at = (c: V3, v: number, z: number): V3 => [c[0] + o[0] * v, c[1] + o[1] * v, c[2] + z]
    solid(C, [a, b].map((c) => [at(c, -w / 2, -0.5), at(c, w / 2, -0.5), at(c, w / 2, -0.2), at(c, -w / 2, -0.2)]))
    for (const s of SIDES) solid(C, [a, b].map((c) => [at(c, s * w / 2, -0.55), at(c, s * (w / 2 - 0.16), -0.55), at(c, s * (w / 2 - 0.16), 1.0), at(c, s * w / 2, 1.0)]))
    if (fine) for (let k = 0; k < n; k++) {
      const l = (t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0], z = a[2] + ((b[2] - a[2]) * k) / n, y = a[2] + ((b[2] - a[2]) * (k + 1)) / n, v = w / 2 - 0.08
      const q = (t: number, e: number, h: number) => at(l(t), e, h)
      face(C, q(k / n, -v, z), q(k / n, v, z), q((k + 1) / n, v, z), q((k + 1) / n, -v, z), UP); face(C, q((k + 1) / n, -v, y - 0.05), q((k + 1) / n, v, y - 0.05), q((k + 1) / n, v, z), q((k + 1) / n, -v, z), d)
    }
  }
  for (const s of SIDES) {
    const y = (v: number) => s * v
    by(C, -192.6, -190.3, y(10.8), y(13.1), 15.4, WALK)
    flight([-190.4, y(12), WALK], [-184, y(12), 13.6], 2.2, fine ? 14 : 1); by(C, -184.1, -181.3, y(10.95), y(16.1), 13.15, 13.6)
    flight([-184, y(14.9), 13.6], [-190.6, y(14.9), 11.0], 2.2, 16); by(C, -193.4, -190.5, y(13.75), y(16.1), 10.55, 11.0)
    flight([-192, y(16), 11.0], [-192, y(25.4), 6.9], 2.5, 24)
    for (const [x, v, z] of [[-182.6, 13.6, 13.2], [-192, 14.9, 10.6], [-192, 20.6, 8.6], [-191.6, 12.4, 15.45]]) box(C, x - 0.3, x + 0.3, Math.min(y(v - 0.3), y(v + 0.3)), Math.max(y(v - 0.3), y(v + 0.3)), 0, z)
    // parapets round the landings
    if (fine) for (const [x0, x1, v0, v1, z] of [[-181.46, -181.3, 10.95, 16.1, 13.6], [-184.1, -181.3, 15.94, 16.1, 13.6], [-193.4, -193.24, 13.75, 16.1, 11], [-193.4, -190.5, 13.75, 13.91, 11], [-192.6, -190.3, 12.94, 13.1, WALK], [-192.6, -192.36, 10.92, 13.1, WALK]]) by(C, x0, x1, y(v0), y(v1), z - 0.1, z + 1.0)
  }
}

/** Masts of the catenary and the traction power line, its brackets on towers and arches; lamps on the footways. */
function power(L: Layer, fine: boolean) {
  const p = L.steel
  const cross = (x: number, z: number, w: number, d = 0.3) => { box(p, x - d / 2, x + d / 2, -w, w, z - 0.18, z + 0.18); if (fine) for (const s of SIDES) for (const e of [0, 0.9]) beam(L.dark, [x, s * (w - 0.15 - e), z - 0.15], [x, s * (w - 0.6), z - 1.5], 0.13, 0.13, UP, true) }
  for (const x of [-185.6, 252.4, 315.45]) { for (const s of SIDES) box(p, x - 0.2, x + 0.2, s * TR - 0.2, s * TR + 0.2, x < 0 ? 15.5 : 15.6, 26.1); cross(x, 26.0, 8.4) }
  for (const x of [RIVER.x0 - 0.16, RIVER.x1 + 0.16]) cross(x, 25.3, 13.6)
  for (const x of [WEST.x0 - 0.16, WEST.x1 + 0.16]) for (const z of [29.5, 26.4]) box(p, x - 0.15, x + 0.15, -7.2, 7.2, z - 0.18, z + 0.18)
  for (const x of [-134, -48.6, 48.6, 134]) { const z = (Math.abs(x) > 90 ? sideTop(x) : SPANS[1].top(x)) + 0.3; cross(x, z, 7.6) }
  for (const s of SIDES) {
    const lampAt = (x: number, y: number, own: boolean) => {
      const z = 20.0, e = y + s * 0.95
      if (own) post(p, x, y, WALK - 0.1, z + 0.05, fine ? 0.09 : 0.12)
      if (fine) { slim(p, [x, y, z], [x, e, z + 0.1], 0.06); box(p, x - 0.14, x + 0.14, Math.min(e, e + s * 0.6), Math.max(e, e + s * 0.6), z, z + 0.16); bead(L.lamp, [x, e + s * 0.3, z - 0.05], 0.24, true) }
      else bead(L.lamp, [x, y + s * 0.25, z], 0.45, true)
    }
    for (const S of SPANS) for (let i = 2; i < S.n; i += 4) lampAt(S.x0 + ((S.x1 - S.x0) * i) / S.n, s * 4.85, true)
    for (const x of [204, 222, 240, 267, 285, 303, 330, 348, 366]) lampAt(x, s * 5.08, true)
  }
}

if (import.meta.main) for (const fine of [false, true]) {
  const L = layer(); arches(L, fine); decks(L, fine); approach(L, fine); masonry(L, fine); stairs(L, fine); power(L, fine)
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: L.steel, material: { name: 'bridge-green', color: 0x7b8b80 } },
    { part: L.stone, material: { name: 'stone', color: 0x967668 } },
    { part: L.path, material: { name: 'path', color: 0xb3aea6 } },
    { part: L.track, material: { name: 'track-bed', color: 0x8f857b } },
    { part: L.dark, material: { name: 'dark', color: 0x6b6460 } },
    { part: L.lamp, material: { name: 'lamp', color: 0xd9d6cb } },
  ]
  const file = `cologne-suedbruecke${fine ? '.detail' : ''}.glb`, [maxT, maxB] = fine ? [38000, 1460 * 1024] : [6400, 243 * 1024]
  const count = () => list.reduce((n, { part }) => n + part.triangles, 0), own = count(), size = writeGlb('Südbrücke', list).length
  const room = roomFor(own, maxT, size, maxB), added = process.env.FAST ? 0 : closeUp(list.filter(({ part }) => part !== L.lamp), { tris: Math.max(0, Math.min(room.tris, 300)), bytes: Math.max(0, room.bytes) })
  const glb = writeGlb('Südbrücke', list, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at mid-river on the water', bearing: -20 })
  console.log(`${file}: ${own} + ${added} triangles, ${(glb.length / 1024).toFixed(0)} KB;`, Object.entries(L).map(([k, v]) => `${k} ${v.triangles}`).join(', '))
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  if (!process.env.FAST && (count() > (fine ? 40000 : 6500) || glb.length > (fine ? 1536 : 250) * 1024)) throw new Error(`${file} is over budget`)
}
