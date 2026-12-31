/**
 * Krochhochhaus, Augustusplatz / Goethestrasse 2, Leipzig (1927-1928, German Bestelmeyer), OSM way/125212973, Wikidata Q1789670.
 *
 * FRAME: bearing 12.4 (the front line in LoD2: 14.4 grid = 12.4 true; OSM 12.4). +x = east-south-east, out of the front to the square; y north; z up.
 * y = 0 is the lowest ground the map draws under the footprint (about 114.2 m a.s.l., in the closed yard behind). The street in front is
 * drawn up to 1.65 m higher, so everything stands on L = 1.65: plain wall from 0 to LIFT, doors and windows above.
 *
 * MEASURED (GeoSN DOM1, DGM1, LoD2, DOP20): roof deck 44.3 m and figures 48.8 m over the street (115.63 m a.s.l.), front 14.05 m wide, sides 18.4 (S) and
 * 19.0 m (N) and not square to the front, rear 13.1 m. Wikipedia gives 43.2 m, which fits the top of the cornice (43.75 here). LoD2 draws the
 * block 42 m deep; the surface model and the photos show 19 m. The official position lies 1.7 m east-north-east of OSM's; the model takes
 * OSM's, so that it meets the neighbours the map draws. OSM also puts the south-west corner 2.2 m further out: that wedge is filled as a plain
 * party wall to 20 m, under the neighbour's roof, where nobody sees more of it than its top.
 * FROM PHOTOS: storeys (3.4 m apart), windows 2.1 x 1.5 m, clock 4.3 m across (published), figures 3.3 m (published), bells, reliefs, letters, rear.
 *
 * PHOTOS (Wikimedia Commons)
 *  F Leipzig - Augustusplatz - Kroch-Hochhaus 01 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (front, heights)
 *  C Leipzig - Goethestraße - Kroch-Hochhaus - Uhr 06 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (clock, moon, lions)
 *  B 2010-08-13 Leipzig Glockenmaenner Krochhochhaus .JPG, Sir James, CC BY-SA 3.0 (figures from the south)
 *  K Klockenmaenner Krochhochhaus Leipzig 2010-1.jpg, Appaloosa, CC BY-SA 3.0 (figures from the front; the gilding shines)
 *  R Leipzig (Rathausturm, Neues Rathaus) 67 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (rear, south side, roof, from above)
 *  S Krochhochhaus.jpg, Yair Haklai, CC BY-SA 4.0 (south-east); G Ägyptisches Museum Leipzig 001.jpg, Einsamer Schütze, CC BY-SA 3.0 (ground floor, frieze)
 *  N Leipzig, April 2013 - panoramio (112).jpg, Nikolai Karaneschev, CC BY 3.0 (north side); night: Augustusplatz bei Nacht, Leipzig.jpg, Florian Koppe, CC BY-SA 3.0
 *
 * GOLD is bare metal: photos K and B show the balls, flags, star and moon shining. The figures and bells are dark bronze and stay matte.
 * ESTIMATED: depth of the entrance hall (2.6 m) and its glazing, the lowest rear storeys (hidden by the neighbours), figures seen from behind,
 * roof plant. The frieze of the trades is simplified to its main figures. LEFT OUT: museum banner, roof railing, cables, stone joints.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, FLOODLIGHT, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes, type Pt } from './lettering'
import { turned } from './leipzig-oper'
import { walls, plate, fill, reveal, rect, pane, quad, tri, strip, cullHidden, moulding, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

export type Mats = { wall: Part; frame: Part; glass: Part }
/** A window set back in the wall: stone reveal, pale frame with `cols` lights (and a transom at `tr` of the height), glass behind. Returns the hole for `plate`. `flat`: the low model's raised frame on the uncut wall. */
export function lights(m: Mats, f: Facet, c: number, w: number, z0: number, z1: number, cols: number, o: { flat?: boolean; tr?: number; bar?: number; in?: number; d?: number } = {}): Contour {
  const b = o.bar ?? 0.11, d = o.d ?? 0, a = c - w / 2, W = w / cols
  if (o.flat) {
    const e = 0.13, inn = rect(a + e, a + w - e, z0 + e, z1 - e), out = rect(a, a + w, z0, z1)
    plate(m.frame, f, out, [inn], d + 0.14); reveal(m.frame, f, out, d, out, d + 0.14); fill(m.glass, f, rect(a + e - 0.03, a + w - e + 0.03, z0 + e - 0.03, z1 - e + 0.03), d + 0.07)
    return []
  }
  const D = o.in ?? 0.14, out = rect(a, a + w, z0, z1), zs = o.tr ? [z0, z0 + (z1 - z0) * o.tr, z1] : [z0, z1], holes: Contour[] = []
  for (let k = 0; k + 1 < zs.length; k++) for (let i = 0; i < cols; i++) holes.push(rect(a + i * W + (i ? b / 2 : b), a + (i + 1) * W - (i < cols - 1 ? b / 2 : b), zs[k] + (k ? b / 2 : b), zs[k + 1] - (k + 2 < zs.length ? b / 2 : b)))
  reveal(m.wall, f, out, d, out, d - D); plate(m.frame, f, out, holes, d - D)
  for (const h of holes) reveal(m.frame, f, h, d - D, h, d - D - 0.1)
  fill(m.glass, f, out, d - D - 0.1)
  return out
}
/** A closed box on a facet. */
export function bx(p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) {
  const q = (d: number) => [f.at(s0, z0, d), f.at(s1, z0, d), f.at(s1, z1, d), f.at(s0, z1, d)] as V3[], a = q(d0), b = q(d1)
  quad(p, b[0], b[1], b[2], b[3]); quad(p, a[1], a[0], a[3], a[2]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(p, a[i], a[j], b[j], b[i]) }
}
/** A closed box in the model's axes. */
export function cube(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([r(z0), r(z1)]); p.cap(r(z1), true); p.cap(r(z0), false)
}
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
/** A round, smooth, closed limb through points with radii; `flat` squeezes it along the x axis. */
export function limb(p: Part, pts: V3[], r: number[], n = 6, flat = 1) {
  const rings = pts.map((c, k) => {
    const t = unit(sub(pts[Math.min(k + 1, pts.length - 1)], pts[Math.max(k - 1, 0)])), h: V3 = Math.abs(t[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0], u = unit(crs(h, t)), v = crs(t, u)
    return Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, e = [0, 1, 2].map((q) => (u[q] * Math.cos(a) + v[q] * Math.sin(a))) as V3; return { q: [c[0] + e[0] * r[k] * flat, c[1] + e[1] * r[k], c[2] + e[2] * r[k]] as V3, n: unit([e[0] / flat, e[1], e[2]]) } })
  })
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, A = rings[k][i], B = rings[k][j], C = rings[k + 1][j], D = rings[k + 1][i]
    if (r[k] > 0.001) tri(p, A.q, B.q, C.q, [A.n, B.n, C.n]); if (r[k + 1] > 0.001) tri(p, A.q, C.q, D.q, [A.n, C.n, D.n])
  }
  const cap = (k: number, up: number) => { const c = pts[k], t = unit(sub(pts[Math.min(k + 1, pts.length - 1)], pts[Math.max(k - 1, 0)])).map((x) => x * up) as V3; if (r[k] > 0.001) for (let i = 0; i < n; i++) tri(p, c, rings[k][i].q, rings[k][(i + 1) % n].q, [t, t, t]) }
  cap(0, -1); cap(pts.length - 1, 1)
}
/** An ellipsoid with true normals. */
export function egg(p: Part, c: V3, r: V3, n = 8, m = 5) {
  const at = (i: number, k: number) => { const a = (i / n) * 2 * Math.PI, b = (k / m - 0.5) * Math.PI, e: V3 = [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]; return { q: [0, 1, 2].map((q) => c[q] + e[q] * r[q]) as V3, n: unit([e[0] / r[0], e[1] / r[1], e[2] / r[2]]) } }
  for (let k = 0; k < m; k++) for (let i = 0; i < n; i++) { const A = at(i, k), B = at(i + 1, k), C = at(i + 1, k + 1), D = at(i, k + 1); if (k) tri(p, A.q, B.q, C.q, [A.n, B.n, C.n]); if (k < m - 1) tri(p, A.q, C.q, D.q, [A.n, C.n, D.n]) }
}
/** Raised relief of an outline on a facet, its edge bevelled: closed towards the wall. */
function relief(p: Part, f: Facet, c: Contour, d: number, k = 0.8, d0 = 0) {
  const area = c.reduce((q, a, i) => { const b = c[(i + 1) % c.length]; return q + a[0] * b[1] - b[0] * a[1] }, 0), o = area < 0 ? [...c].reverse() : c
  const m = o.reduce((q, a) => [q[0] + a[0] / o.length, q[1] + a[1] / o.length] as XY, [0, 0] as XY), i = o.map(([x, y]): XY => [m[0] + (x - m[0]) * k, m[1] + (y - m[1]) * k])
  reveal(p, f, o, d0, i, d); plate(p, f, i, [], d)
}
/** A half ball on the wall. */
function boss(p: Part, f: Facet, s: number, z: number, r: number, out = 1, n = 8, m = 3, d0 = 0) {
  const at = (i: number, k: number) => { const a = (i / n) * 2 * Math.PI, b = (k / m) * (Math.PI / 2), u = Math.cos(a) * Math.cos(b), v = Math.sin(a) * Math.cos(b), w = Math.sin(b), o = f.at(s, z, d0), q = f.at(s + u * r, z + v * r, d0 + w * r * out), g = f.at(s + u, z + v, d0 + w / out); return { q, n: unit(sub(g, o)) } }
  for (let k = 0; k < m; k++) for (let i = 0; i < n; i++) { const A = at(i, k), B = at(i + 1, k), C = at(i + 1, k + 1), D = at(i, k + 1); tri(p, A.q, B.q, C.q, [A.n, B.n, C.n]); if (k < m - 1) tri(p, A.q, C.q, D.q, [A.n, C.n, D.n]) }
}
/** A flat ring standing on the wall. */
function ring(p: Part, f: Facet, s: number, z: number, r0: number, r1: number, d0: number, d1: number, n: number) {
  const c = (r: number): Contour => Array.from({ length: n }, (_, i) => [s + r * Math.cos((i / n) * 2 * Math.PI), z + r * Math.sin((i / n) * 2 * Math.PI)] as XY), a = c(r1), b = c(r0)
  reveal(p, f, a, d0, a, d1); reveal(p, f, [...b].reverse(), d0, [...b].reverse(), d1)
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(p, f.at(...b[i], d1), f.at(...a[i], d1), f.at(...a[j], d1), f.at(...b[j], d1)) }
}
/** Strokes on a wall, in wall metres. */
const draw = (p: Part, f: Facet, paths: Pt[][], w: number, d0: number, d1: number, closedBack = false) => strokes(p, paths, { width: w, depth: d1 - d0, back: closedBack, place: (u: number, v: number, o: number) => f.at(u, v, d0 + o) })

// Inscription capitals as centre lines, cap height 1.
const CAP: Record<string, [number, (g: Pen) => Pen]> = {
  O: [0.95, (g) => g.moveTo([0.47, 0.5]).circle([0.47, 0.5], 0.46)], M: [0.95, (g) => g.moveTo([0.05, 0]).lineTo([0.15, 1]).moveTo([0.17, 1]).lineTo([0.47, 0.1]).moveTo([0.47, 0.1]).lineTo([0.78, 1]).moveTo([0.8, 1]).lineTo([0.9, 0])],
  N: [0.8, (g) => g.moveTo([0.06, 0]).lineTo([0.06, 1]).moveTo([0.1, 0.97]).lineTo([0.68, 0.03]).moveTo([0.72, 0]).lineTo([0.72, 1])], I: [0.16, (g) => g.moveTo([0.08, 0]).lineTo([0.08, 1])],
  A: [0.8, (g) => g.moveTo([0, 0]).lineTo([0.38, 1]).moveTo([0.42, 1]).lineTo([0.8, 0]).moveTo([0.16, 0.36]).lineTo([0.64, 0.36])], V: [0.8, (g) => g.moveTo([0, 1]).lineTo([0.38, 0]).moveTo([0.42, 0]).lineTo([0.8, 1])],
  C: [0.8, (g) => { let q = g; for (let i = 0; i <= 7; i++) { const a = ((45 + i * 38.6) * Math.PI) / 180, x: Pt = [0.47 + 0.46 * Math.cos(a), 0.5 + 0.47 * Math.sin(a)]; q = i ? q.lineTo(x) : q.moveTo(x) } return q }],
  T: [0.7, (g) => g.moveTo([0, 0.95]).lineTo([0.7, 0.95]).moveTo([0.35, 0.95]).lineTo([0.35, 0])], L: [0.55, (g) => g.moveTo([0.06, 1]).lineTo([0.06, 0.05]).lineTo([0.55, 0.05])],
  B: [0.62, (g) => g.moveTo([0.06, 0.05]).lineTo([0.06, 0.95]).lineTo([0.4, 0.95]).lineTo([0.52, 0.75]).lineTo([0.4, 0.54]).lineTo([0.06, 0.54]).moveTo([0.4, 0.54]).lineTo([0.6, 0.3]).lineTo([0.42, 0.05]).lineTo([0.06, 0.05])],
  R: [0.68, (g) => g.moveTo([0.06, 0]).lineTo([0.06, 0.95]).lineTo([0.42, 0.95]).lineTo([0.56, 0.72]).lineTo([0.42, 0.48]).lineTo([0.06, 0.48]).moveTo([0.34, 0.48]).lineTo([0.66, 0])], ' ': [0.45, (g) => g],
}
function text(p: Part, f: Facet, s: string, c: number, z: number, h: number, w: number, d: number) {
  const gap = 0.24, W = [...s].reduce((a, ch) => a + CAP[ch][0] + gap, -gap) * h; let u = c - W / 2
  for (const ch of s) { const g = new Pen(); CAP[ch][1](g); if (g.paths.length) draw(p, f, g.paths.map((q) => q.map(([x, y]): Pt => [u + x * h, z + y * h])), w, 0, d); u += (CAP[ch][0] + gap) * h }
  return W
}

const L = 1.65, H = (z: number) => z + L
const SE: XY = [9.3, -6.3], NE: XY = [9.3, 7.75], NW: XY = [-9.6, 6], SW: XY = [-9.1, -7.1]
const WALL = 42.55, PAR = 44.65, ATT = 45.65
const SILLS = [10.05, 13.55, 17, 20.45, 23.82, 27.2, 30.54, 33.93, 37.3]

export function build(hi: boolean) {
  const st = new Part(), cr = new Part(), gl = new Part(), dk = new Part(), go = new Part(), bl = new Part(), lamp = new Part(), m = { wall: st, frame: cr, glass: gl }
  const [E, N, W, S] = walls([SE, NE, NW, SW], true), C = E.w / 2, flat = !hi
  const hall = new Part(), rearCove = new Part() // kept whole: the culling's cameras see too little of them
  // ---- front
  const holes: Contour[] = [], hood = (f: Facet, c: number, w: number, z: number, p = st) => bx(p, f, c - w / 2 - 0.14, c + w / 2 + 0.14, z, z + 0.16, 0, 0.17)
  const three = (z0: number, z1: number, cs = [-3.9, 0, 3.9]) => { for (const c of cs) { holes.push(lights(m, E, C + c, 2.1, H(z0), H(z1), 3, { flat })); if (hi) { hood(E, C + c, 2.1, H(z1) + 0.02); bx(dk, E, C + c - 1.08, C + c + 1.08, H(z0) - 0.04, H(z0) + 0.07, -0.08, 0.09) } } }
  SILLS.forEach((z, i) => three(z, z + 1.5, i === 8 ? [-3.9, 3.9] : undefined))
  three(5.35, 7.45)
  // the entrance hall under one long lintel, two dark piers in it
  const door = rect(C - 4.7, C + 4.7, H(0.22), H(3.55)), back = -2.6
  reveal(st, E, door, 0, door, back); fill(hall, E, door, back); holes.push(door)
  for (const c of [-1.85, 2.02]) bx(hall, E, C + c - 0.36, C + c + 0.36, H(0.1), H(3.6), -1.25, -0.45)
  for (const [a, b] of hi ? [[-4.4, -2.5], [-1.2, 0], [0.12, 1.35], [2.6, 4.4]] : [[-4.4, -2.4], [-1.3, 1.4], [2.5, 4.4]]) { bx(gl, E, C + a, C + b, H(0.25), H(2.5), back, back + 0.09); if (hi) bx(gl, E, C + a, C + b, H(2.65), H(3.3), back, back + 0.09) }
  bx(st, E, C - 5.05, C + 5.05, H(3.55), H(3.8), 0, 0.3)
  const outer = rect(0, E.w, 0, H(WALL))
  plate(st, E, outer, holes)

  // ---- clock, moon, lions
  const cz = H(38), n = hi ? 40 : 18
  ring(dk, E, C, cz, 2, 2.15, 0, 0.16, n); ring(dk, E, C, cz, 1.57, 1.66, 0, 0.14, n)
  { const k = hi ? 32 : 12, sun: Contour = Array.from({ length: 2 * k }, (_, i) => { const a = (i / k) * Math.PI, r = i % 2 ? (hi ? 1.02 : 1.12) : 1.32; return [C + r * Math.cos(a), cz + r * Math.sin(a)] }); reveal(dk, E, sun, 0, sun, 0.1); for (let i = 0; i < sun.length; i++) tri(dk, E.at(C, cz, 0.16), E.at(...sun[i], 0.1), E.at(...sun[(i + 1) % sun.length], 0.1)) }
  const polar = (deg: number, r: number, t = 0): Pt => { const a = (deg * Math.PI) / 180; return [C + r * Math.sin(a) + t * Math.cos(a), cz + r * Math.cos(a) - t * Math.sin(a)] }
  if (hi) {
    const rom = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
    rom.forEach((q, i) => { let t = 0; const w: Record<string, number> = { I: 0.11, V: 0.21, X: 0.23 }, tot = [...q].reduce((a, ch) => a + w[ch], 0); t = -tot / 2
      for (const ch of q) { const x = t + w[ch] / 2, a = 0.08, P = (r: number, y: number) => polar(i * 30, r, y); draw(go, E, ch === 'I' ? [[P(1.64, x), P(2.02, x)]] : ch === 'V' ? [[P(2.02, x - a), P(1.64, x)], [P(2.02, x + a), P(1.64, x)]] : [[P(2.02, x - a), P(1.64, x + a)], [P(2.02, x + a), P(1.64, x - a)]], 0.055, 0, 0.2); t += w[ch] } })
  } else for (let i = 0; i < 12; i++) draw(go, E, [[polar(i * 30, 1.62), polar(i * 30, 2.03)]], i % 3 ? 0.14 : 0.24, 0, 0.2)
  // 3:29 as in photo C: the hour hand with a leaf and a crescent, the minute hand with a star
  const hand = (deg: number, r0: number, r1: number, w: number, d: number) => draw(go, E, [[polar(deg, r0), polar(deg, r1)]], w, d - 0.07, d, true)
  hand(104, -0.72, 1, hi ? 0.09 : 0.15, 0.27); hand(174, -0.8, 1.85, hi ? 0.09 : 0.14, 0.36)
  const leaf = [polar(104, 0.85), polar(104, 1.02, -0.17), polar(104, 1.2, -0.14), polar(104, 1.55), polar(104, 1.2, 0.14), polar(104, 1.02, 0.17)]
  relief(go, E, leaf, 0.3, 0.85, 0.18)
  if (hi) { boss(go, E, C, cz, 0.12, 0.6, 8, 2, 0.33); const q = polar(174, -0.8), star = Array.from({ length: 12 }, (_, i): XY => { const a = (i / 6) * Math.PI, r = i % 2 ? 0.07 : 0.17; return [q[0] + r * Math.sin(a), q[1] + r * Math.cos(a)] }); relief(go, E, star, 0.38, 0.7, 0.28); draw(go, E, [[polar(92, -0.72), polar(98, -0.8), polar(104, -0.83), polar(110, -0.8), polar(116, -0.72)]], 0.07, 0.2, 0.28) }
  // the moon: a ball half gold, half blue, sunk in a niche
  const mz = H(41.18); ring(dk, E, C, mz, 0.72, 0.8, 0, 0.12, hi ? 24 : 12)
  { const R = 0.74, nl = hi ? 14 : 6, nk = hi ? 10 : 5, cut = hi ? 6 : 3
    const at = (i: number, k: number) => { const a = (i / nl - 0.5) * Math.PI, b = (k / nk - 0.5) * Math.PI, e = [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)], o = E.at(C, mz, 0.05); return { q: E.at(C + e[0] * R, mz + e[1] * R, 0.05 + e[2] * R * 0.75), n: unit(sub(E.at(C + e[0], mz + e[1], 0.05 + e[2] / 0.75), o)) } }
    for (let i = 0; i < nl; i++) for (let k = 0; k < nk; k++) { const p = i < cut ? go : bl, A = at(i, k), B = at(i + 1, k), D = at(i + 1, k + 1), F = at(i, k + 1); if (k) tri(p, A.q, B.q, D.q, [A.n, B.n, D.n]); if (k < nk - 1) tri(p, A.q, D.q, F.q, [A.n, D.n, F.n]) } }
  // lions, traced off photo C (146.5 px a metre, clock centre at 1104, 866): round bodies half sunk in the wall
  const nb = hi ? 10 : 6
  for (const s of [1, -1]) {
    const P = (x: number, y: number, d = 0.02): V3 => E.at(C + (s * (x - 1104)) / 146.5, cz + (866 - y) / 146.5 - 0.02, d)
    const B = (c: number[][], n = nb, d = 0.03) => limb(st, c.map(([x, y]) => P(x, y, d)), c.map((q) => q[2] / 146.5), n), G = (x: number, y: number, a: number, b: number, d: number, out = 0.3) => egg(st, P(x, y, d), [out, a / 146.5, b / 146.5], nb, hi ? 7 : 4)
    B([[470, 492, 40], [550, 480, 37], [640, 490, 42], [720, 490, 52]]); G(478, 500, 48, 50, 0.04, 0.4)
    B([[470, 505, 42], [438, 548, 26], [415, 580, 17], [440, 596, 14]], hi ? 8 : 5); B([[735, 500, 40], [735, 565, 21], [735, 590, 17], [765, 598, 15]], hi ? 8 : 5)
    B([[760, 480, 32], [825, 487, 20], [888, 492, 18]], hi ? 8 : 5); G(752, 450, 46, 82, 0.08, 0.38); G(722, 388, 36, 38, 0.16, 0.34)
    if (hi) { B([[712, 372, 20], [680, 366, 14]], 6, 0.2); B([[712, 404, 14], [692, 404, 9]], 6, 0.2); G(716, 360, 26, 14, 0.24, 0.24) }
    B([[462, 478, 13], [418, 460, 12], [394, 422, 12], [410, 385, 12], [460, 373, 12], [518, 383, 15]].slice(0, 6), hi ? 6 : 4)
    boss(st, E, C + (s * (872 - 1104)) / 146.5, cz + (866 - 552) / 146.5 - 0.02, 0.32, 1, hi ? 12 : 6, hi ? 4 : 2)
    for (const [u, v] of [[385, 472], [695, 875]]) { const q = [u, v].map((x) => C + (s * (x - 1104)) / 146.5).sort((x, y) => x - y); bx(st, E, q[0], q[1], cz + (866 - 642) / 146.5, cz + (866 - 604) / 146.5, 0, 0.26) }
  }
  // the frieze of the trades and the staff of Mercury, traced off photo G
  {
    const V = (x: number, y: number, d = 0.03): V3 => E.at(C + (x - 517) / 68, H(9.5) - (y - 190) / 70, d), B = (c: number[][], n = 7, d = 0.04) => limb(st, c.map(([x, y]) => V(x, y, d)), c.map((q) => q[2] / 68), n)
    const O = (x: number, y: number, r: number) => egg(st, V(x, y, 0.08), [r / 62, r / 62, r / 58], hi ? 8 : 5, hi ? 5 : 3)
    bx(st, E, C - 5.95, C + 6.1, H(7.97), H(8.12), 0, 0.2)
    if (hi) {
      const leg = (...c: number[][]) => B(c.map(([x, y], i) => [x, y, [9, 7, 5][i] ?? 5]), 6), arm = (...c: number[][]) => B(c.map(([x, y], i) => [x, y, [6, 5, 4][i] ?? 4]), 5, 0.1)
      // a boy with a child, the reaper with his sheaf, the vine
      O(140, 202, 10); B([[142, 250, 13], [142, 232, 12], [142, 217, 17]]); leg([136, 250], [133, 270], [130, 288]); leg([149, 250], [152, 270], [152, 288]); arm([158, 218], [168, 210], [172, 196]); arm([126, 218], [118, 235], [113, 252]); O(113, 257, 9)
      O(172, 233, 8); B([[172, 262, 9], [172, 246, 10]]); leg([169, 262], [168, 288]); leg([176, 262], [177, 288])
      O(260, 207, 11); B([[202, 244, 15], [215, 226, 15], [240, 214, 17]]); leg([206, 246], [226, 266], [218, 288]); leg([199, 246], [194, 268], [197, 288]); arm([246, 220], [258, 240], [268, 256]); B([[282, 288, 9], [281, 262, 6], [284, 238, 16], [285, 224, 20]])
      B([[320, 198, 5], [334, 230, 6], [340, 288, 8]], 6); for (const [x, y] of [[356, 212], [354, 246], [322, 238], [342, 204], [360, 230]]) O(x, y, 10)
      // the boatman, the seated river god, star, bird
      B([[386, 230, 5], [402, 262, 11], [450, 274, 13], [606, 273, 13], [642, 232, 5]], 6, 0.08); O(431, 204, 11); B([[446, 258, 14], [442, 238, 13], [438, 220, 17]]); arm([428, 220], [406, 224], [396, 208])
      O(532, 201, 13); B([[508, 258, 22], [522, 240, 21], [532, 220, 23]]); B([[520, 258, 16], [560, 246, 14], [578, 266, 11]]); arm([554, 216], [578, 222], [604, 242]); arm([510, 218], [494, 240], [488, 258]); O(626, 208, 12)
      B([[656, 240, 5], [680, 226, 15], [706, 212, 12], [724, 205, 5]]); leg([690, 238], [691, 288]); leg([700, 234], [704, 288])
      // the smith at his anvil, a youth with a load, fire
      O(800, 204, 12); B([[836, 252, 16], [828, 236, 15], [816, 220, 18]]); leg([828, 252], [796, 250], [802, 288]); leg([842, 256], [856, 272], [850, 288]); arm([802, 220], [780, 218], [764, 207]); arm([808, 230], [792, 242], [774, 242]); B([[761, 288, 14], [761, 264, 8], [761, 246, 16]], 5); O(762, 206, 7)
      O(896, 201, 10); B([[896, 250, 11], [896, 232, 11], [896, 217, 15]]); leg([890, 250], [889, 270], [893, 288]); leg([902, 250], [908, 270], [915, 288]); arm([884, 218], [872, 222], [872, 208]); O(876, 206, 11); for (const x of [852, 864, 876]) B([[x, 288, 5], [x + 2, 268, 6], [x + 5, 254, 1]], 5)
      // the staff of Mercury: winged hat, rod, two snakes
      const M = (c: number[][], n = 6) => limb(st, c.map(([x, y]) => E.at(C + (x - 540) / 60, H(5.12) - (y - 492) / 58, 0.05)), c.map((q) => q[2] / 60), n)
      M([[540, 498, 4], [540, 578, 4]]); M([[500, 492, 2], [518, 499, 6], [540, 503, 12], [562, 499, 6], [580, 492, 2]]); M([[540, 512, 4], [555, 524, 4], [540, 538, 4], [527, 550, 4], [540, 566, 3]]); M([[540, 512, 4], [525, 524, 4], [540, 538, 4], [553, 550, 4], [540, 566, 3]])
    } else for (const [x, r, h] of [[142, 14, 78], [235, 20, 74], [340, 14, 76], [440, 17, 74], [540, 26, 82], [692, 15, 72], [815, 20, 78], [896, 13, 78]]) { B([[x, 290, r * 0.8], [x, 262, r], [x + 2, 300 - h, r * 0.9]], 5); O(x + 3, 290 - h, 11) }
  }

  // ---- the blank sides: cornucopias, balls and three slits under the cornice, spaced as in photo R (from the rear forward)
  for (const f of [S, N]) {
    const u = (x: number) => { const t = (x - 528) / 644; return f === S ? t * f.w : (1 - t) * f.w }, hs: Contour[] = []
    for (const x of [717, 855, 991]) { const c = u(x), h = rect(c - 0.13, c + 0.13, H(39.75), H(40.95)); reveal(st, f, h, 0, h, -0.35); fill(dk, f, h, -0.35); hs.push(h); relief(st, f, [[c - 0.28, H(39.72)], [c - 0.12, H(39.3)], [c + 0.12, H(39.3)], [c + 0.28, H(39.72)]], 0.34, 0.8) }
    plate(st, f, rect(0, f.w, 0, H(WALL)), hs)
    for (const x of [651, 786, 924, 1060]) boss(st, f, u(x), H(40.75), 0.42, 0.9, hi ? 12 : 6, hi ? 4 : 2)
    ;[607, 692, 745, 829, 884, 966, 1019, 1100].forEach((x, i) => {
      const c = u(x), t = (i % 2 ? -1 : 1) * (f === S ? 1 : -1), P = (a: number, z: number): XY => [c + a * t, H(z)]
      limb(st, ([[0, 40.96], [-0.02, 40.5], [0.1, 40.05], [0.28, 39.72], [0.42, 39.5]] as XY[]).map(([a, z]) => f.at(...P(a, z), 0.04)), [0.33, 0.28, 0.2, 0.12, 0.03], hi ? 8 : 5)
      if (hi) { bx(st, f, c - 0.36, c + 0.36, H(40.93), H(41.05), 0, 0.36); for (const [a, r] of [[-0.2, 0.17], [0.2, 0.17], [0, 0.21]]) boss(st, f, c + a, H(41.12), r, 1.4, 6, 2) } else boss(st, f, c, H(41.08), 0.34, 0.9, 6, 2)
    })
  }
  // ---- rear: rendered, with the stairwell's windows half a storey lower and the escape stairs
  {
    const hs: Contour[] = [], ps = [39, 35.6, 32.2, 28.8, 25.4, 22, 18.6, 15.2], mm = { wall: cr, frame: cr, glass: gl }
    ps.forEach((z, i) => { for (const [a, b, n, dz] of [[1, 2.3, 2, 0], [3.5, 8.45, 6, 0], [10.05, 12.2, 3, -1.75]]) { const z0 = H(z + 1.45 + dz); if (z0 < H(13)) continue; hs.push(flat ? pane(gl, W, rect(a + 0.1, b - 0.1, z0 + 0.1, z0 + 1.45)) : lights(mm, W, (a + b) / 2, b - a, z0, z0 + 1.55, n, { bar: 0.09, in: 0.2 })) } })
    plate(cr, W, rect(0, W.w, 0, H(WALL)), hs.filter((h) => h.length))
    const rail = (a: XY, b: XY, d: number) => { if (!hi) return; const l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(l / 1.3)), P = (t: number, h: number): V3 => W.at(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + h, d); for (const h of [1, 0.5]) limb(dk, [P(0, h), P(1, h)], [0.035, 0.035], 3); for (let i = 0; i <= k; i++) limb(dk, [P(i / k, 0), P(i / k, 1)], [0.035, 0.035], 3) }
    const flight = (a: XY, b: XY, d0: number, d1: number) => { const t = 0.16, q = (d: number) => [W.at(a[0], a[1] - t, d), W.at(b[0], b[1] - t, d), W.at(b[0], b[1], d), W.at(a[0], a[1], d)] as V3[], [A, B] = [q(d0), q(d1)], p = a[0] < b[0]
      const Q = (w: V3, x: V3, y: V3, z: V3) => (p ? quad(dk, w, x, y, z) : quad(dk, z, y, x, w)); Q(B[0], B[1], B[2], B[3]); Q(A[1], A[0], A[3], A[2]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Q(A[i], A[j], B[j], B[i]) } rail([a[0], a[1]], [b[0], b[1]], d1 - 0.05) }
    ps.forEach((z, i) => {
      bx(dk, W, 0.1, 8.3, H(z - 0.16), H(z), 0, 1.15); rail([0.1, H(z)], [i ? 7.6 : 7.6, H(z)], 1.1)
      if (i === ps.length - 1) return
      bx(dk, W, 10.3, 12.4, H(z - 1.86), H(z - 1.7), 0, 1.15); rail([10.3, H(z - 1.7)], [12.4, H(z - 1.7)], 1.1)
      if (hi) { flight([10.35, H(z - 1.7)], [8.25, H(z)], 0.6, 1.12); flight([8.25, H(z - 3.4)], [10.35, H(z - 1.7)], 0.06, 0.55) }
    })
    if (hi) for (const s of [0.35, W.w - 0.55]) bx(dk, W, s - 0.07, s + 0.07, 0, H(42.4), -0.1, 0.16)
  }
  // the wedge to the neighbour as the map draws it
  { const r = (z: number): V3[] => [[-9.1, -7.1, z], [-9.15, -9.3, z], [9.2, -6.32, z]]; st.loft([r(0), r(H(20))]); st.cap(r(H(20)), true) }

  // ---- fluted cove, slab, parapet
  const cove: XY[] = hi ? [[0, WALL], [0.05, WALL], [0.05, WALL + 0.1], [0.12, WALL + 0.3], [0.24, WALL + 0.6], [0.5, WALL + 0.9]] : [[0, WALL], [0.12, WALL + 0.35], [0.5, WALL + 0.9]]
  for (const [f, k] of [[E, 13], [S, 17], [N, 18], [W, 0]] as [Facet, number][]) for (let i = 0; i + 1 < cove.length; i++) {
    const [d0, z0] = cove[i], [d1, z1] = cove[i + 1], n = hi && i > 1 ? Math.max(1, k * 4) : 1, p = f === W ? rearCove : st
    const X = (t: number, d: number, z: number, c: number) => { const g = k && hi ? [0, 0, 0, -0.07, -0.17, -0.17][c] : 0, j = Math.round(t * n); return f.at(f.l(d) + (f.r(d) - f.l(d)) * t, z, d + (j % 2 ? g : 0)) }
    for (let j = 0; j < n; j++) quad(p, X(j / n, d0, H(z0), i), X((j + 1) / n, d0, H(z0), i), X((j + 1) / n, d1, H(z1), i + 1), X(j / n, d1, H(z1), i + 1))
  }
  const R4 = [SE, NE, NW, SW], T = WALL + 0.9
  moulding(st, R4, true, [[0.28, H(T)], [0.62, H(T)], [0.64, H(T + 0.3)], [-0.03, H(T + 0.36)], [-0.03, H(PAR)], [-0.33, H(PAR)], [-0.33, H(44.3)]] as XY[])
  { const q = [E, N, W, S].map((f) => f.at(f.l(-0.33), H(44.3), -0.33)); dk.cap(q, true) }
  // ---- the inscribed attic with bells, star and bell men
  const X0 = 9.27, Y0 = SE[1] + C, a0 = H(PAR - 0.2), a1 = H(ATT), A = walls([[X0, Y0 - 3.4], [X0, Y0 + 3.4]])[0]
  cube(st, X0 - 3, X0, Y0 - 3.4, Y0 + 3.4, H(44.25), a1 - 0.01)
  bx(st, A, 0, 6.8, a1 - 0.1, a1 + 0.05, -3, -0.25); bx(dk, A, -0.06, 6.86, a1 - 0.02, a1 + 0.06, -0.25, 0.07)
  if (hi) { text(dk, A, 'OMNIA VINCIT', 3.4, H(45), 0.36, 0.075, 0.08); const w = text(dk, A, 'LABOR', 3.4, H(44.42), 0.36, 0.075, 0.08); for (const s of [-1, 1]) relief(dk, A, Array.from({ length: 10 }, (_, i): XY => { const a = (i / 5) * Math.PI, r = i % 2 ? 0.07 : 0.17; return [3.4 + s * (w / 2 + 0.36) + r * Math.sin(a), H(44.59) + r * Math.cos(a)] }), 0.08, 0.9) }
  const bxx = X0 - 1.42, z = a1 + 0.05, k = hi ? 18 : 8
  cube(dk, bxx - 0.95, bxx + 0.95, Y0 - 1, Y0 + 1, z - 0.03, z + 0.3)
  for (const [u, v] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) limb(dk, [[bxx + u * 0.5, Y0 + v * 0.55, z + 0.28], [bxx + u * 0.14, Y0 + v * 0.14, z + 1.3]], [0.08, 0.08], 4)
  limb(dk, [[bxx, Y0, z], [bxx, Y0, z + 2.1]], [0.11, 0.11], 6)
  const bell = (r: number, zl: number, h: number, crown = false) => { // lip radius, lip height
    const prof: XY[] = hi ? [[0, 0.3], [0.86, 0.03], [1, 0], [0.98, 0.05], [0.84, 0.14], [0.7, 0.3], [0.6, 0.52], [0.545, 0.74], [0.5, 0.88], [0.4, 0.96], [0, 1]] : [[0, 0.3], [1, 0], [0.8, 0.16], [0.6, 0.52], [0.5, 0.88], [0, 1]]
    turned(dk, bxx, Y0, prof.map(([q, t]): XY => [q * r, zl + t * h]), k)
    if (crown) for (let i = 0; i < (hi ? 6 : 0); i++) { const a = (i / 6) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); limb(dk, [[bxx + c * 0.34, Y0 + s * 0.34, zl + h * 0.93], [bxx + c * 0.3, Y0 + s * 0.3, zl + h + 0.3], [bxx + c * 0.1, Y0 + s * 0.1, zl + h + 0.52]], [0.07, 0.07, 0.07], 5) }
  }
  bell(0.61, z + 1.07, 0.55); bell(0.8, z + 1.42, 0.7); bell(1.07, z + 1.9, 1.7, true)
  limb(dk, [[bxx, Y0, z + 3.55], [bxx, Y0, z + 4.1], [bxx, Y0, z + 4.24]], [hi ? 0.13 : 0.26, 0.18, 0.05], hi ? 8 : 5)
  { const c: V3 = [bxx, Y0, z + 4.68], pts = Array.from({ length: 16 }, (_, i) => { const a = (i / 8) * Math.PI, r = i % 2 ? 0.13 : i % 8 === 0 ? 0.52 : i % 4 === 0 ? 0.4 : 0.3; return [c[0], c[1] + r * Math.sin(a), c[2] + r * Math.cos(a)] as V3 }) // the star, thick in the middle
    pts.forEach((q, i) => { const r = pts[(i + 1) % 16]; tri(go, [c[0] + 0.11, c[1], c[2]], r, q); tri(go, [c[0] - 0.11, c[1], c[2]], q, r) }) }
  for (const s of [-1, 1]) man(dk, hi, X0 - 0.62, Y0 + s * 2.07, z, s)
  // gilt balls with flags on the four corners
  for (const f of [E, W]) for (const s of [0.6, f.w - 0.6]) {
    const [x, y] = f.at(s, 0, -0.45), b = H(PAR), g = hi ? 12 : 8
    limb(go, [[x, y, b - 0.02], [x, y, b + 0.5]], [0.17, 0.09], hi ? 8 : 5); egg(go, [x, y, b + 0.8], [0.37, 0.37, 0.37], g, hi ? 8 : 5); limb(go, [[x, y, b + 1.1], [x, y, b + 1.95]], [0.045, 0.045], 4)
    if (hi) egg(go, [x, y, b + 1.97], [0.08, 0.08, 0.08], 5, 3)
    const F = (d: number): V3[] => [[x - d, y, b + 1.4], [x - d, y + 0.62, b + 1.72], [x - d, y, b + 1.88]], p = F(-0.03), q = F(0.03)
    tri(go, p[0], p[1], p[2]); tri(go, q[2], q[1], q[0]); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; quad(go, p[j], p[i], q[i], q[j]) }
  }
  // ---- roof: raised deck, glazed roof behind the attic, plant, mast, the lamps for the bell men
  cube(dk, -3.6, 2.6, -3.6, 2.6, H(44.3), H(44.95))
  if (hi) { for (let i = 0; i <= 5; i++) cube(cr, 2.9 + i * 0.62, 2.98 + i * 0.62, -1.6, 4.4, H(44), H(45.13)); cube(dk, 2.94, 6.04, -1.5, 4.3, H(44.1), H(45.05)); cube(cr, -5.6, -4, -4.6, -3.4, H(44), H(45.3)); cube(cr, 0.3, 1.1, -4.8, -4.1, H(44), H(45)); cube(cr, 3.4, 4.3, -4.6, -3.8, H(44), H(45.1)) }
  limb(cr, [[-1, -0.6, H(44.9)], [-1, -0.6, H(48.2)], [-1, -0.6, H(51.2)]], [0.12, 0.1, 0.05], 4)
  if (hi) { egg(cr, [-0.8, -0.6, H(47.6)], [0.12, 0.3, 0.3], 6, 4)
    for (const s of [-1, 1]) { const y = Y0 + s * 3.85, q = (d: number, h: number): V3 => [X0 - 0.35 + d, y + s * h * 0.12, H(PAR) + h]; limb(dk, [[X0 - 0.35, Y0 + s * 3.35, H(PAR + 0.55)], q(0, 0.55)], [0.05, 0.05], 4); limb(dk, [q(0, -0.35), q(0, 1.5)], [0.05, 0.05], 4); const c = q(0, 1.62); cube(dk, c[0] - 0.14, c[0] + 0.14, c[1] - 0.16, c[1] + 0.16, c[2] - 0.16, c[2] + 0.12); lamp.lens([c[0] - 0.1, c[1] - s * 0.16, c[2]], [c[0] + 0.1, c[1] - s * 0.16, c[2]], 0.2, [0, -s, 0], 0.07) } }
  // Night photo: the front and the south side washed by the orange light of the square, the bell men lit from beside.
  const wash = ([, , h]: V3, q: V3) => (q[2] > 0.6 || h > 46.9 ? 0.15 : q[0] > 0.3 ? 0.5 : q[1] < -0.3 ? 0.32 : 0.08)
  return [
    { part: st, material: { ...finish('kroch-shell-limestone', 0xc9bfae), floodlight: wash } },
    { part: cr, after: rearCove, material: { ...finish('kroch-cream-render', 0xe6dcc6), floodlight: (p: V3, q: V3) => wash(p, q) * 0.7 } },
    { part: gl, material: { ...PALETTE.window, color: 0x5a6b7e } },
    { part: dk, after: hall, material: { ...finish('kroch-dark-bronze', 0x47504c), floodlight: ([x, , h]: V3) => (h > a1 && x > 5 ? 0.5 : 0) } },
    { part: go, material: { ...finish('kroch-gold-leaf', 0xe8bf5a, 0.25, 1), floodlight: ([, , h]: V3) => (h > a1 ? 0.5 : 0.35) } },
    { part: bl, material: finish('kroch-moon-blue', 0x2c56a0) },
    ...(hi ? [{ part: lamp, material: FLOODLIGHT }] : []),
  ]
}

/** One of Wackerle's bell strikers, 3.3 m: `s` -1 the youth on the left with a level pole, 1 the bearded man on the right with a raised hammer. Faces +x. */
function man(p: Part, hi: boolean, x: number, y: number, z: number, s: number) {
  const n = hi ? 8 : 5, Z = (h: number) => z + 0.1 + h, at = (f: number, r: number, h: number): V3 => [x + f, y + r, Z(h)]
  cube(p, x - 0.42, x + 0.5, y - 0.48, y + 0.48, z, z + 0.12)
  // legs: weight on one, the other a little forward
  for (const e of [-1, 1]) {
    const fw = e === s ? 0.14 : -0.03, sp = e === s ? 0.27 : 0.17
    limb(p, [at(0, e * 0.15, 1.72), at(fw * 0.6, e * 0.19, 1.35), at(fw + 0.05, e * (sp - 0.03), 0.92), at(fw - 0.03, e * sp, 0.62), at(fw - 0.02, e * sp, 0.12)], [0.18, 0.2, 0.125, 0.135, 0.075], n)
    limb(p, [at(fw - 0.13, e * sp, 0.07), at(fw + 0.1, e * (sp + 0.02), 0.08), at(fw + 0.3, e * (sp + 0.05), 0.05)], [0.08, 0.09, 0.05], hi ? 6 : 4)
  }
  // trunk: hips, waist, chest, shoulders as flattened rings
  limb(p, [at(0, 0, 1.52), at(0, 0, 1.72), at(0.02, 0, 1.98), at(0.04, 0, 2.3), at(0.03, 0, 2.52), at(0.01, 0, 2.64), at(0.01, 0, 2.75)], [0.24, 0.32, 0.27, 0.36, 0.43, 0.38, 0.14], hi ? 10 : 6, 0.62)
  limb(p, [at(0.01, 0, 2.66), at(0.03, 0, 2.86)], [0.13, 0.11], n)
  egg(p, at(0.05, 0, 3), [0.18, 0.15, 0.21], n, hi ? 6 : 4)
  if (hi) { egg(p, at(0, 0, 3.07), [0.2, 0.175, 0.18], n, 5); limb(p, [at(0.2, 0, 3.0), at(0.25, 0, 2.94)], [0.02, 0.035], 4) }
  if (s > 0) limb(p, [at(0.14, 0, 2.95), at(0.17, 0, 2.78), at(0.12, 0, 2.62)], [0.13, 0.12, 0.03], hi ? 6 : 4) // beard
  // the pole and its hammer, both hands on it
  const F = 0.46, a = s < 0 ? at(F, -1.38, 1.5) : at(F, 1.3, 1.28), b = s < 0 ? at(F, 1.72, 1.5) : at(F, -1.67, 2.02), on = (t: number): V3 => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as V3
  limb(p, [a, b], [0.05, 0.05], hi ? 6 : 4)
  const h = on(s < 0 ? 0.985 : 0.985); cube(p, h[0] - 0.22, h[0] + 0.17, h[1] - 0.13, h[1] + 0.13, h[2] - 0.15, h[2] + 0.15)
  for (const e of [-1, 1]) {
    const hand = on(((e * 0.42 + (e === -s ? 0 : 0)) - (a[1] - y)) / (b[1] - a[1])), sh = at(0.02, e * 0.38, 2.53), el = at(0.04, e * 0.5, 2.02)
    limb(p, [sh, [(sh[0] + el[0]) / 2, (sh[1] + el[1]) / 2 + e * 0.01, (sh[2] + el[2]) / 2], el, [(el[0] + hand[0]) / 2, (el[1] + hand[1]) / 2, (el[2] + hand[2]) / 2], hand], [0.13, 0.125, 0.09, 0.095, 0.06], n)
    egg(p, hand, [0.1, 0.1, 0.09], 6, hi ? 4 : 3)
    if (hi) egg(p, [sh[0], sh[1], sh[2] - 0.01], [0.15, 0.14, 0.15], n, 5)
  }
}

/** Writes both GLBs. DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail writes one file. */
export async function write(id: string, name: string, make: (hi: boolean) => { part: Part; material: never }[] | any, keep: RegExp = /^window/) {
  for (const hi of [false, true]) {
    if (process.env.ONLY && (process.env.ONLY === 'low') === hi) continue
    const parts = (make(hi) as { part: Part; material: any; after?: Part }[]).filter((p) => p.part.triangles), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), all = n(), size = () => writeGlb(name, parts)
    // `after`: triangles that skip the culling, for deep niches and undersides
    const add = () => { for (const { part, after } of parts) if (after) { part.pos.push(...after.pos); part.nrm.push(...after.nrm); part.uv.push(...after.uv) } }
    if (process.env.DRAFT) add()
    else {
      const panes = parts.filter((p) => keep.test(p.material.name)).map((p) => ({ part: p.part, pos: [...p.part.pos], nrm: [...p.part.nrm], uv: [...p.part.uv] }))
      cullHidden(parts, hi ? 0.3 : 0.5)
      for (const q of panes) { q.part.pos = q.pos; q.part.nrm = q.nrm; q.part.uv = q.uv } // panes stay: their few sample points can all sit behind a glazing bar
      add()
      closeUp(parts, roomFor(n(), hi ? 38000 : 6400, size().length, hi ? 1.45e6 : 243e3))
    }
    const glb = size(), file = `${id}${hi ? '.detail' : ''}.glb`; await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, all, 'drawn', n(), 'written', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
if (import.meta.main) await write('leipzig-kroch-hochhaus', 'Krochhochhaus Leipzig', build)
