/**
 * Michaeliskirche on the Nordplatz, Leipzig: a sandstone church of 1901-1904
 * by Heinrich Rust and Alfred Mueller that mixes Renaissance, Gothic, Baroque
 * and Art Nouveau: a short cross with three-gabled transepts, low chapels
 * round the choir and a broad tower over the south front.
 *
 * Frame: x east, y north along the nave (front and tower at -y, choir at +y),
 * z up, metres. Origin under the ridge turret at 12.3740281, 51.3527980;
 * bearing 355.45. Height 0 is 0.6 m under the surface model's lowest ground;
 * the ground is at 0 to 0.7 m, walls run down to 0, no LIFT was needed.
 *
 * Sources
 * - GeoSN (Landesamt fuer Geobasisinformation Sachsen), dl-de/by-2-0,
 *   https://www.geodaten.sachsen.de/: LoD2, DOM1 and DGM1 (plan, roofs,
 *   ground), orthophoto (roof lines).
 * - OpenStreetMap contributors, ODbL 1.0, ways 40861887 and 189209165.
 * - Photos on Wikimedia Commons (the title after https://commons.wikimedia.org/wiki/File:):
 *   Leipzig Michaeliskirche 1.jpg - Radler59, CC BY-SA 3.0: south front
 *   Leipzig Michaeliskirche 137, 138, 139.jpg - GFreihalter, CC BY-SA 4.0: south, details
 *   Leipzig, Michaeliskirche, von Nordosten / Osten / Sueden / Westen.jpg
 *     (spelt with an umlaut) - LostArtilleryMan, public domain: the four sides
 *   Michaeliskirche Leipzig.jpg, Michaeliskirche Eingang.jpg - Appaloosa, CC BY-SA 3.0
 *   Kirchturm der Michaeliskirche am Nordplatz - panoramio.jpg - Appaloosa LE, CC BY-SA 3.0
 *   L-MichaelisPortal.JPG - Jwaller, CC BY-SA 3.0: portal
 *   ArthurTrebstErzengelMichael.JPG - Exspe, CC BY-SA 3.0: the archangel
 *   Leipzig-Nordplatz-Michaeliskirche-vNordWest-IMG 4775-5x5B-360x180G-PanoS-22-07-2024.jpg
 *     - Joachim Koehler, CC BY-SA 4.0: north-west corner, doors
 *   Zentrum-Nord, Leipzig, Germany - panoramio (32).jpg - Timur Y, CC BY 3.0: the eagle vane
 *   Michaelis-SWL.jpg - Tnemtsoni, CC BY-SA 3.0: tower from afar
 * - German Wikipedia, "Michaeliskirche (Leipzig)", CC BY-SA 4.0: dates, makers, height.
 *
 * Published: tower 70 m (Wikipedia). Measured: 70.6 m to the top of the cross.
 * Measured: plan, roofs and ground from GeoSN; the whole south front, the
 * tower, the transept gables and the turret from five photos whose cameras
 * were solved together (most points within 10 px).
 * Estimated: the choir windows, the low rooms behind the choir and their
 * windows (no photo shows the north end closely), the pattern of rough blocks
 * (random, in real course heights), depths of reveals and mouldings; the west
 * flank is the east flank mirrored, as far as photos show that is true.
 * Gold: photos 1 and 138 show cross, balls and vane shining, so they are bare
 * metal. No night photo was found: no floodlight.
 * Simplified or left out: figures on gables as plain knobs and blocks, clock
 * numerals as bars, carved friezes, rain pipes, skylights. The green copper on
 * ledges shares the dark stone (six materials at most).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { arch, archLine, bar, beam, coneRoof, cullHidden, fill, gableCoping, gableRoof, moulding, ngon, pane, place, plain, plate, pointed, quad, rect, reveal, ribbon, roundel, sq, tri, walls, whole, type Contour, type Facet, type XY } from './leipzig-thomaskirche'
import { turned } from './leipzig-oper'
import { box, facing, figure, roll } from './leipzig-lutherkirche'

const ID = 'leipzig-michaeliskirche'
// Plan: origin under the ridge turret, x to the east, y to the choir (north), z up.
type Parts = { st: Part; ro: Part; dk: Part; sl: Part; gl: Part; au: Part }
const parts0 = (): Parts => ({ st: new Part(), ro: new Part(), dk: new Part(), sl: new Part(), gl: new Part(), au: new Part() })
const K = Math.SQRT2 - 1, TY = -17.6 // the tower's middle
const SX = 5.06, SS = -21.58, SN = -13.6 // the tower's shaft: half width, south and north face
const FX = 7.07, FY = -22.17 // the south front

/** Everything in `half` and its mirror image across x = 0. */
function mirrored(to: Part, half: Part) {
  const q = half.pos, n = half.nrm
  for (let i = 0; i < q.length; i += 9) {
    to.pos.push(...q.slice(i, i + 9)); to.nrm.push(...n.slice(i, i + 9)); to.uv.push(0, 0, 0, 0, 0, 0)
    for (const k of [0, 6, 3]) { to.pos.push(-q[i + k], q[i + k + 1], q[i + k + 2]); to.nrm.push(-n[i + k], n[i + k + 1], n[i + k + 2]) }
    to.uv.push(0, 0, 0, 0, 0, 0)
  }
}
let seed = 7
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
/** Rough-hewn blocks standing out of a dressed wall, in courses; `keep` are boxes [s0, s1, z0, z1] they leave free, `inside` bounds the wall. */
function rough(P: Parts, f: Facet, z0: number, z1: number, hi: boolean, keep: number[][] = [], much = 0.5, inside: (s: number, z: number) => boolean = () => true, d = 0) {
  if (!hi) return
  for (let z = z0, row = 0; z + 0.5 < z1; z += 0.66, row++) {
    const top = z + 0.59, free: XY[] = []; let a = -1
    for (let k = 0; k <= Math.floor(f.w * 10); k++) { const s = k / 10, ok = s > 0 && s < f.w - 0.02 && inside(s, z) && inside(s, top) && !keep.some(([p, q, r, t]) => s > p - 0.05 && s < q + 0.05 && top > r - 0.06 && z < t + 0.06); if (ok && a < 0) a = s; if ((!ok || k === Math.floor(f.w * 10)) && a >= 0) { free.push([a, ok ? s : s - 0.1]); a = -1 } }
    for (const [p, q] of free) {
      if (q - p < 0.45) continue
      if (q - p < 1.5) { if (rnd() < 0.35 + much * 0.5) bar(P.ro, f, [p, z], [q, z], 0.59, d, d + 0.07); continue }
      for (let s = p + (row % 2 ? 0 : 0.3 + rnd() * 0.8); s < q - 0.5;) { const b = Math.min(s + 1.1 + rnd() * 1.9, q); if (rnd() < 0.48 + much * 0.5) bar(P.ro, f, [s, z], [b, z], 0.59, d, d + 0.07); s = b + 0.3 + rnd() * 1.1 }
    }
  }
}
/** A round-arched window: splayed stone reveal, pane, bars, dark hood and sill. Returns the hole it leaves. */
function light(P: Parts, f: Facet, c: number, w: number, z0: number, top: number, hi: boolean, o: { hood?: number; d?: number; rows?: number; cols?: number; glass?: Part; splay?: number; sill?: boolean; drop?: number } = {}): Contour {
  const d = o.d ?? 0, zs = top - w / 2, g = o.glass ?? P.gl
  if (!hi) return w < 0.7 ? [] : pane(g, f, arch(c, w, z0, zs, w > 1.5 ? 3 : 2), d)
  const n = w > 1.5 ? 9 : w > 1.2 ? 8 : 6, sp = o.splay ?? 0.13, out = arch(c, w + sp * 2, z0, zs, n), inn = arch(c, w, z0, zs, n), D = d - 0.38
  reveal(P.st, f, out, d, inn, D); fill(g, f, inn, D)
  for (let i = 1; i < (o.cols ?? 1); i++) { const s = c - w / 2 + (w * i) / (o.cols ?? 1), e = s - c; ribbon(P.dk, f, [[s, z0], [s, zs + Math.sqrt(Math.max(0, (w * w) / 4 - e * e))]], 0.05, D - 0.01, D + 0.07, false, false) }
  for (let i = 1; i <= (o.rows ?? 0); i++) { const z = z0 + ((zs - z0) * i) / (o.rows ?? 1); ribbon(P.dk, f, [[c - w / 2, z], [c + w / 2, z]], 0.05, D - 0.01, D + 0.085, false, false) }
  if (o.hood) { const r = w / 2 + sp + o.hood / 2 + 0.05, q = o.drop ?? 0.1, e = Array.from({ length: n + 1 }, (_, i): XY => { const a = (i / n) * Math.PI; return [c + r * Math.cos(Math.PI - a), zs + r * Math.sin(a)] }); ribbon(P.ro, f, [[c - r, zs - q], ...e, [c + r, zs - q]], o.hood, d, d + 0.14) }
  if (o.sill !== false) bar(P.dk, f, [c - w / 2 - sp - 0.1, z0 - 0.16], [c + w / 2 + sp + 0.1, z0 - 0.16], 0.16, d, d + 0.16)
  return out
}
/** Louvre boards in a tall dark opening. */
function louvre(P: Parts, f: Facet, c: number, w: number, z0: number, top: number, hi: boolean, d = 0, hood = true, out = 0.16): Contour {
  const zs = top - w / 2, o = arch(c, w, z0, zs, hi ? 6 : 2)
  if (!hi) return pane(P.dk, f, o, d)
  reveal(P.st, f, o, d, o, d - 0.5); fill(P.dk, f, o, d - 0.5)
  for (let z = z0 + 0.1; z < zs; z += 0.56) { const a = c - w / 2, b = c + w / 2; quad(P.sl, f.at(a, z, d - 0.3), f.at(b, z, d - 0.3), f.at(b, z + 0.3, d - 0.48), f.at(a, z + 0.3, d - 0.48)); quad(P.sl, f.at(a, z, d - 0.48), f.at(b, z, d - 0.48), f.at(b, z, d - 0.3), f.at(a, z, d - 0.3)) }
  if (hood) { const r = w / 2 + 0.24, e = Array.from({ length: 9 }, (_, i): XY => { const a = (i / 8) * Math.PI; return [c - r * Math.cos(a), zs + r * Math.sin(a)] }); ribbon(P.dk, f, [[c - r, zs - 0.15], ...e, [c + r, zs - 0.15]], 0.42, d - 0.02, d + out) }
  return o
}
/** A round-headed dark crest (shell pediment) `w` wide on top of a gable or ear, `t` thick about depth d. */
function crest(p: Part, f: Facet, c: number, w: number, z0: number, h: number, d0: number, d1: number, hi: boolean) {
  const n = hi ? 10 : 3, c0: Contour = [[c - w / 2, z0], [c + w / 2, z0], ...Array.from({ length: n + 1 }, (_, i): XY => { const a = (i / n) * Math.PI; return [c + (w / 2 - 0.04) * Math.cos(a), z0 + 0.12 + (h - 0.12) * Math.sin(a)] })]
  fill(p, f, c0, d1); reveal(p, f, c0, d0, c0, d1); const g = walls([[f.at(f.w, 0, d0)[0], f.at(f.w, 0, d0)[1]], [f.at(0, 0, d0)[0], f.at(0, 0, d0)[1]]])[0]; fill(p, g, c0.map(([s, z]): XY => [f.w - s, z]).reverse(), 0)
}
/** The back of a wall that stands up free, `t` behind its face; `c` is its outline on the face. */
function back(p: Part, f: Facet, c: Contour, t: number) { const a = f.at(f.w, 0, -t), b = f.at(0, 0, -t), g = walls([[a[0], a[1]], [b[0], b[1]]])[0]; fill(p, g, c.map(([s, z]): XY => [f.w - s, z]).reverse(), 0) }
/** A bar with its back closed, for copings that stand free. */
function rake(p: Part, f: Facet, a: XY, b: XY, h: number, d0: number, d1: number, skip = '') { bar(p, f, a, b, h, d0, d1, skip); const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(-(b[1] - a[1]) / l) * h, ((b[0] - a[0]) / l) * h]; quad(p, f.at(...b, d0), f.at(...a, d0), f.at(a[0] + n[0], a[1] + n[1], d0), f.at(b[0] + n[0], b[1] + n[1], d0)) }
const knob = (p: Part, x: number, y: number, z: number, h: number, hi: boolean) => turned(p, x, y, hi ? [[0.2, z], [0.2, z + h * 0.2], [0.1, z + h * 0.3], [0.13, z + h * 0.45], [0.27, z + h * 0.7], [0.2, z + h * 0.85], [0, z + h]] : [[0.2, z], [0.22, z + h * 0.7], [0, z + h]], hi ? 6 : 3)
/** A roof slab edge: a turned bell roof on an eight- or four-sided plan. */
function bell(p: Part, cx: number, cy: number, n: number, prof: [number, number][], turn = 0) {
  const r = prof.map(([a, z]) => ngon(cx, cy, a, n, turn).map(([x, y]): V3 => [x, y, z])); p.cap(r[0], false); p.loft(r); p.cap(r[r.length - 1], true)
}
/** A gilt ball and a point on a dark stem. */
function finial(P: Parts, x: number, y: number, z: number, h: number, hi: boolean) {
  if (!hi) { turned(P.au, x, y, [[0.1, z - 0.1], [0.16, z + h * 0.85], [0, z + h]], 3); return }
  turned(P.sl, x, y, hi ? [[0.14, z - 0.1], [0.07, z + h * 0.3], [0.2, z + h * 0.38], [0.2, z + h * 0.44], [0.06, z + h * 0.52], [0.05, z + h * 0.8]] : [[0.13, z - 0.1], [0.05, z + h * 0.8]], 5); turned(P.au, x, y, [[0.05, z + h * 0.75], [0.17, z + h * 0.84], [0.17, z + h * 0.92], [0, z + h]], 6)
}

// ================= the tower
function octagon(r: number, half: number): XY[] { return [[-half, -r], [half, -r], [r, -half], [r, half], [half, r], [-half, r], [-r, half], [-r, -half]].map(([x, y]): XY => [x, y + TY]) }
function tower(P: Parts, hi: boolean) {
  const sh = walls([[-SX, SS], [SX, SS], [SX, SN], [-SX, SN]], true), zE = 32.2
  sh.forEach((f, i) => {
    const c = f.w / 2, cross = i % 2 === 1, holes: Contour[] = [], z0 = i === 0 ? 17 : i === 2 ? 14 : 12
    if (cross) { // east and west: a gable over one tall louvred window
      holes.push(louvre(P, f, c, 1.36, 23.6, 30.75, hi)); if (hi) bar(P.dk, f, [c - 0.95, 23.2], [c + 0.95, 23.2], 0.36, -0.02, 0.26)
      const zk = 39.0, gab: Contour = [[0, z0], [f.w, z0], [f.w, zE + 0.1], [c, zk], [0, zE + 0.1]]
      if (i === 1 || i === 3) holes.push(light(P, f, i === 1 ? 4.2 : f.w - 4.2, 1.1, 16.3, 17.55, hi, { hood: 0.3, cols: 3, splay: 0.1 }))
      plate(P.st, f, gab, holes); rake(P.dk, f, [-0.45, 31.4], [c, 38.97], 0.3, -0.2, 0.3); rake(P.dk, f, [c, 38.97], [f.w + 0.45, 31.4], 0.3, -0.2, 0.3)
      { const ci = (r: number): Contour => Array.from({ length: hi ? 16 : 8 }, (_, k): XY => { const a = (k / (hi ? 8 : 4)) * Math.PI; return [c + r * Math.cos(a), 33.9 + r * Math.sin(a)] })
        if (hi) { const o = ci(0.95), q = ci(0.62); plate(P.dk, f, o, [q], 0.16); reveal(P.dk, f, o, 0, o, 0.16); reveal(P.dk, f, q, 0.16, q, 0); const p = f.at(c, 0, 0.06); turned(P.dk, p[0], p[1], [[0, 33.6], [0.24, 33.72], [0.3, 33.9], [0.24, 34.08], [0, 34.2]], 8); for (const [s, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) bar(P.dk, f, [c + s * 0.95 - 0.2, 33.9 + z * 0.95 - 0.2], [c + s * 0.95 + 0.2, 33.9 + z * 0.95 - 0.2], 0.4, -0.02, 0.24) } else pane(P.dk, f, ci(0.95)) }
      rough(P, f, 18.3, 29.2, hi, [[c - 1.3, c + 1.3, 22.9, 31.5]], 0.5); rough(P, f, 32.3, 37, hi, [[c - 1.3, c + 1.3, 32.4, 35.2]], 0.5, (s, z) => z < 38.4 - Math.abs(s - c) * 1.68)
      knob(P.dk, f.at(c, 0, 0)[0], TY, 39.3, 0.8, hi); for (const s of [0.25, f.w - 0.25]) { const p = f.at(s, 0, -0.25); if (hi) box(P.dk, p[0] - 0.3, p[0] + 0.3, p[1] - 0.3, p[1] + 0.3, 32.1, 33.2); if (hi) knob(P.dk, p[0], p[1], 33.2, 0.8, hi) }
    } else {
      for (const s of [-1.95, 1.95]) holes.push(louvre(P, f, c + s, 1.05, 23.9, 30.45, hi, 0, true, 0.3))
      plate(P.st, f, [[0, z0], [f.w, z0], [f.w, zE], [c + 1.1, zE], [c + 1.1, 24.2], [c - 1.1, 24.2], [c - 1.1, zE], [0, zE]], holes)
      rough(P, f, z0 + 0.5, 29.2, hi, [[c - 2.95, c + 2.95, 14, 32]], 0.5)
      if (hi) for (const [a, b] of [[-0.15, c - 2.0], [c + 2.0, f.w + 0.15]]) bar(P.dk, f, [a, 31.95], [b, 31.95], 0.3, -0.1, 0.26)
    }
  })
  // string course, broken by the windows
  sh.forEach((f, i) => { const c = f.w / 2, cuts = i % 2 ? [[-0.2, c - 0.95], [c + 0.95, f.w + 0.2]] : [[-0.2, c - 2.7], [c + 2.7, f.w + 0.2]]; for (const [a, b] of cuts) bar(P.dk, f, [a, 29.45], [b, 29.45], 0.42, -0.02, 0.2) })
  // the gable roof that the octagon grows out of
  for (const s of [-1, 1]) gableRoof(P.sl, Math.min(s * 1.9, s * (SX + 0.1)), Math.max(s * 1.9, s * (SX + 0.1)), SS - 0.3, SN + 0.3, 31.85, 39.1, 'x', 0.2)
  // octagon
  const O = octagon(4.18, 2.0), F = walls(O, true), zc = 41.65
  F.forEach((f, i) => {
    const card = i % 2 === 0, ns = i % 4 === 0, c = f.w / 2, holes: Contour[] = [], base = ns ? 23.9 : 31
    if (ns) { holes.push(louvre(P, f, c, 1.46, 30.35, 34.1, hi)); holes.push(hi ? sinkPane(P, f, rect(c - 0.74, c + 0.74, 24.2, 29.3)) : pane(P.dk, f, rect(c - 0.74, c + 0.74, 24.2, 29.3))) }
    const T: Contour = ns ? [[c - 1.3, base], [c + 1.3, base], [c + 1.3, 32.15], [f.w, 32.15], [f.w, 44], [0, 44], [0, 32.15], [c - 1.3, 32.15]] : [[0, base], [f.w, base], [f.w, 44], [0, 44]]; plate(P.st, f, T, holes); if (ns) { const a = f.at(c - 1.3, 0, -0.35), b = f.at(c + 1.3, 0, -0.35), a0 = f.at(c - 1.3, 0, 0), b0 = f.at(c + 1.3, 0, 0), u = (p: V3, z: number): V3 => [p[0], p[1], z]; quad(P.st, u(a, base), u(a0, base), u(a0, 32.15), u(a, 32.15)); quad(P.st, u(b0, base), u(b, base), u(b, 32.15), u(b0, 32.15)); quad(P.st, u(a, base), u(b, base), u(b0, base), u(a0, base)); for (const [p, q] of [[0, c - 1.3], [c + 1.3, f.w]]) quad(P.st, f.at(p, 32.15, -0.35), f.at(q, 32.15, -0.35), f.at(q, 32.15, 0), f.at(p, 32.15, 0)) }
    if (card) {
      for (const s of hi ? [0.32, f.w - 0.32] : []) { bar(P.st, f, [s - 0.3, 39.4], [s + 0.3, 39.4], 3.75, -0.02, 0.18); bar(P.dk, f, [s - 0.34, 43.05], [s + 0.34, 43.05], 0.6, -0.02, 0.26) }
      const dial = (r: number, n = hi ? 20 : 7): Contour => Array.from({ length: n }, (_, k): XY => { const a = (k / n) * 2 * Math.PI; return [c + r * Math.cos(a), zc + r * Math.sin(a)] }), q = (a: number, r: number): XY => [c + r * Math.sin(a), zc + r * Math.cos(a)]
      if (hi) { fill(P.ro, f, dial(1.32), 0.08); reveal(P.ro, f, dial(1.32), 0, dial(1.32), 0.08); ribbon(P.dk, f, [...dial(1.16), dial(1.16)[0]], 0.12, 0.06, 0.24) }
      if (!hi) { fill(P.dk, f, dial(1.4), 0.08); reveal(P.dk, f, dial(1.4), 0, dial(1.4), 0.08) }
      fill(P.st, f, dial(1.1), 0.15); reveal(P.st, f, dial(1.1), 0.08, dial(1.1), 0.15)
      if (hi) { for (let k = 0; k < 12; k++) { const a = (k / 12) * 2 * Math.PI; ribbon(P.dk, f, [q(a, 0.68), q(a, 1.0)], k % 3 ? 0.1 : 0.15, 0.14, 0.215) } }
      ribbon(P.dk, f, [q(Math.PI / 3 + 0.05, -0.12), q(Math.PI / 3 + 0.05, 0.55)], hi ? 0.13 : 0.2, 0.14, 0.25); ribbon(P.dk, f, [q(0.06, -0.2), q(0.06, 0.9)], hi ? 0.09 : 0.15, 0.14, 0.29)
      // the curved pediment over the cornice
      const pd = (r: number, h: number): Contour => [[c - r, 44.5], [c + r, 44.5], ...Array.from({ length: hi ? 9 : 4 }, (_, k): XY => { const a = (k / (hi ? 8 : 3)) * Math.PI; return [c + r * 0.98 * Math.cos(a), 44.6 + h * Math.sin(a) ** 0.8] })]
      const A = pd(1.78, 1.85), B = pd(1.42, 1.4); reveal(P.dk, f, A, -0.9, A, 0.25); if (!hi) fill(P.st, f, A, 0.25); else { plate(P.dk, f, A, [B], 0.25); plate(P.st, f, B, [], 0.06); reveal(P.dk, f, B, 0.25, B, 0.06) } if (hi) bar(P.dk, f, [c - 0.25, 44.9], [c + 0.25, 44.9], 0.5, 0.05, 0.16)
      if (hi && ns) rough(P, f, 34.9, 38.4, hi, [], 0.3)
    } else rough(P, f, 33, 43.4, hi, [[0, f.w, 38.3, 39.6]], 0.45)
  })
  moulding(P.dk, O, true, hi ? [[0, 38.65], [0.14, 38.75], [0.14, 38.95], [0.3, 39.1], [0.3, 39.25], [0, 39.5]] : [[0, 38.7], [0.3, 39.3], [0, 39.5]]); moulding(P.dk, O, true, hi ? [[0, 43.55], [0.16, 43.7], [0.16, 43.9], [0.5, 44.2], [0.5, 44.45], [0, 44.7]] : [[0, 43.6], [0.5, 44.2], [0.5, 44.45], [0, 44.7]])
  // helm: bell, open lantern, second bell, needle
  const ring = (r: number, z: number): V3[] => octagon(r, r * (K + 0.05)).map(([x, y]) => [x, y, z])
  P.dk.loft((hi ? [[4.25, 44.6], [4.1, 45.6], [3.95, 46.7], [3.75, 47.3], [3.72, 48.6], [3.5, 49.3], [3.05, 50.1], [2.62, 50.9], [2.38, 51.7], [2.32, 52.6], [2.42, 52.75], [2.42, 52.95], [2.14, 53.2], [2.1, 53.9]] : [[4.25, 44.6], [3.75, 47.1], [3.72, 48.6], [3.05, 50.1], [2.35, 51.8], [2.25, 53.9]]).map(([r, z]) => ring(r, z))); P.dk.cap(ring(hi ? 2.1 : 2.25, 53.9), true)
  if (hi) {
    const L = octagon(1.95, 1.95 * (K + 0.05))
    for (const [x, y] of L) box(P.dk, x - 0.16, x + 0.16, y - 0.16, y + 0.16, 53.85, 55.2)
    for (const f of walls(L, true)) { beam(P.dk, f, [0.2, 53.95], [f.w - 0.2, 54.95], 0.1, -0.16, -0.06); beam(P.dk, f, [0.2, 54.95], [f.w - 0.2, 53.95], 0.1, -0.05, 0.05) }
    for (const [x, y] of octagon(2.2, 2.2 * (K + 0.05))) turned(P.dk, x, y, [[0, 54.5], [0.12, 54.7], [0.14, 55.0], [0, 55.1]], 5)
  } else bell(P.dk, 0, TY, 8, [[2.0, 53.85], [2.0, 55.15]])
  const up: number[][] = hi ? [[2.05, 55.05], [2.3, 55.1], [2.3, 55.25], [2.08, 55.7], [2.0, 56.6], [1.9, 57.6], [1.62, 58.4], [1.34, 59.25], [1.2, 60], [1.06, 60.6], [1.12, 60.7], [0.98, 61.4], [0.72, 62], [0.5, 62.8], [0.33, 64], [0.22, 65.95]] : [[2.25, 55.1], [2.0, 56.6], [1.34, 59.25], [0.98, 61.4], [0.5, 62.8], [0.22, 65.95]]
  P.dk.cap(ring(up[0][0], up[0][1]), false); P.dk.loft(up.map(([r, z]) => ring(r, z))); P.dk.cap(ring(0.22, 65.95), true)
  if (hi) for (let i = 0; i < 8; i++) { const a = ring(4.1, 45.6), b = ring(3.72, 48.6); void a; void b }
  turned(P.au, 0, TY, hi ? [[0.24, 65.9], [0.3, 66.1], [0.22, 66.25], [0.45, 66.45], [0.48, 66.65], [0.36, 66.85], [0.16, 67.0], [0.13, 67.2]] : [[0.24, 65.9], [0.48, 66.6], [0.13, 67.1]], hi ? 12 : 4)
  box(P.au, -0.1, 0.1, TY - 0.1, TY + 0.1, 67.0, 70.5); box(P.au, -1.05, 1.05, TY - 0.09, TY + 0.09, 68.92, 69.1)
  if (hi) { const f = walls([[-1.2, TY], [1.2, TY]])[0]; for (const [s, z] of [[0.1, 69.01], [2.3, 69.01], [1.2, 70.6]]) { const p = f.at(s, z, 0); turned(P.au, p[0], p[1], [[0, z - 0.14], [0.14, z], [0, z + 0.14]], 6) } const arc = (sx: number, sz: number): XY[] => [[0.95, 0], [0.55, 0.3], [0.3, 0.55], [0, 1.05]].map(([a, b]) => [1.2 + sx * a, 69.01 + sz * b]); for (const sx of [-1, 1]) for (const sz of [-1, 1]) ribbon(P.au, f, sx * sz > 0 ? arc(sx, sz) : arc(sx, sz).reverse(), 0.06, -0.04, 0.04, true) }
}
function sinkPane(P: Parts, f: Facet, o: Contour): Contour { // the lower middle louvre, square-headed
  reveal(P.st, f, o, 0, o, -0.5); fill(P.dk, f, o, -0.5); const a = o[0][0], b = o[1][0]
  for (let z = o[0][1] + 2.2; z < o[2][1] - 0.2; z += 0.5) { quad(P.sl, f.at(a, z, -0.3), f.at(b, z, -0.3), f.at(b, z + 0.3, -0.48), f.at(a, z + 0.3, -0.48)); quad(P.sl, f.at(a, z, -0.48), f.at(b, z, -0.48), f.at(b, z, -0.3), f.at(a, z, -0.3)) }
  return o
}

// ================= the south front (whole width)
function front(P: Parts, hi: boolean) {
  const f = walls([[-FX, FY], [FX, FY]])[0], c = FX
  // the great arch: a recess with two lancets and the archangel's niche
  const rec: Contour = [[c - 3.14, 7.2], [c + 3.14, 7.2], [c + 3.14, 13.1], [c + 3.02, 13.9], ...(hi ? [[c + 2.65, 14.75], [c + 2.15, 15.35], [c + 1.9, 15.5], [c + 1.45, 16.1], [c + 0.85, 16.6]] as XY[] : [[c + 1.9, 15.6]] as XY[]), [c, 16.85], ...(hi ? [[c - 0.85, 16.6], [c - 1.45, 16.1], [c - 1.9, 15.5], [c - 2.15, 15.35], [c - 2.65, 14.75]] as XY[] : [[c - 1.9, 15.6]] as XY[]), [c - 3.02, 13.9], [c - 3.14, 13.1]]
  const gab: Contour = [[0, 0], [c - 3.4, 0], [c - 3.4, 6.5], [c + 3.4, 6.5], [c + 3.4, 0], [f.w, 0], [f.w, 14.55], [c + 2.43, 21.5], [c - 2.43, 21.5], [0, 14.55]], R = -0.42
  const line = rec.slice(2); // jamb top, arch, jamb top
  if (hi) {
    reveal(P.st, f, rec, 0, rec, R); const inner = [light(P, f, c - 2.05, 0.94, 10.3, 13.8, hi, { d: R, rows: 4, cols: 2, splay: 0.16 }), light(P, f, c + 2.05, 0.94, 10.3, 13.8, hi, { d: R, rows: 4, cols: 2, splay: 0.16 })]
    const ni = pointed(c, 1.7, 12.75, 15.3, 0.95, 5); reveal(P.st, f, ni, R, ni, R - 0.55); fill(P.st, f, ni, R - 0.55); ribbon(P.st, f, [[c - 1.0, 12.75], ...archLine(c, 1.0, 15.3, 1.12, 5), [c + 1.0, 12.75]], 0.2, R - 0.02, R + 0.12)
    plate(P.st, f, rec, [...inner, ni], R)
    bar(P.dk, f, [c - 1.05, 12.3], [c + 1.05, 12.3], 0.5, R - 0.02, 0.35); bar(P.dk, f, [c - 0.7, 11.8], [c + 0.7, 11.8], 0.5, R - 0.02, 0.2)
    for (const s of [-3.35, 3.35]) { const p = f.at(c + s, 0, 0.02); turned(P.dk, p[0], p[1], [[0.05, 8.6], [0.26, 8.9], [0.3, 9.3], [0.3, 9.45], [0.2, 9.7]], 8); turned(P.ro, p[0], p[1], [[0.19, 9.65], [0.19, 12.15]], 8); turned(P.dk, p[0], p[1], [[0.2, 12.1], [0.32, 12.45], [0.32, 12.9], [0, 12.94]], 8) }
    // Saint Michael: sword before him, wings folded behind
    const a = new Part(); figure(a, 0, 0, 12.95, 2.55, 1, true, true); place(P.dk, a, 90, 0, FY + 0.22)
    for (const s of [-1, 1]) { const w: Contour = ([[0.1, 1.3], [0.34, 0.5], [0.55, 0.7], [0.68, 1.3], [0.62, 1.95], [0.42, 2.12], [0.1, 1.9]] as XY[]).map(([x, z]): XY => [c + s * x, 12.85 + z]), v = s > 0 ? w : w.slice().reverse(); plate(P.dk, f, v, [], 0.05 + R + 0.32); reveal(P.dk, f, v, R - 0.3, v, 0.05 + R + 0.32) }
    bar(P.dk, f, [c - 0.6, 12.78], [c + 0.6, 12.78], 0.2, R - 0.4, 0.3)
  } else {
    reveal(P.st, f, rec, 0, rec, R); plate(P.st, f, rec, [], R); for (const s of [-2.05, 2.05]) pane(P.gl, f, arch(c + s, 1.0, 10.3, 13.3, 2), R)
    const a = new Part(); figure(a, 0, 0, 12.85, 2.55, 1, false, false); place(P.dk, a, 90, 0, FY + 0.15); bar(P.dk, f, [c - 1, 12.1], [c + 1, 12.1], 0.75, R, 0.3)
  }
  const out = 0.2, big: XY[] = line.map(([s, z]): XY => { const l = Math.hypot(s - c, z - 12.6) || 1; return [s + ((s - c) / l) * out, z + ((z - 12.6) / l) * out] })
  ribbon(P.dk, f, big.slice().reverse(), 0.4, 0, 0.24)
  if (hi) { bar(P.dk, f, [c - 0.5, 16.75], [c + 0.5, 16.75], 0.95, -0.02, 0.4); bar(P.dk, f, [c - 0.65, 17.55], [c + 0.65, 17.55], 0.25, -0.02, 0.5); for (const s of [-2.28, 2.28]) { const p = f.at(c + s, 0, 0.18); turned(P.dk, p[0], p[1], [[0, 15.3], [0.26, 15.45], [0.26, 15.75], [0, 15.9]], 6) } }
  plate(P.st, f, gab, [rec]); for (const s of [-1, 1]) { const v: Contour = [[c + s * 7.07, 14.5], [c + s * 4.8, 14.5], [c + s * 4.8, 17.95]]; back(P.st, f, s < 0 ? v : v.reverse(), 0.56) }
  for (const [a, b] of [[-0.22, c - 3.35], [c + 3.35, f.w + 0.22]]) { bar(P.dk, f, [a, 12.95], [b, 12.95], 0.5, -0.02, 0.24) }
  rough(P, f, 7.2, 12.8, hi, [[c - 3.75, c + 3.75, 0, 30]], 0.55); rough(P, f, 13.6, 21.2, hi, [[c - 3.9, c + 3.9, 0, 15], [c - 3.2, c + 3.2, 14, 16.8], [c - 2, c + 2, 16, 18.1]], 0.5, (s, z) => z < 20.9 - (Math.abs(s - c) - 2.43) * 1.5)
  for (const s of [-1, 1]) box(P.sl, Math.min(s * 1.1, s * 5), Math.max(s * 1.1, s * 5), FY + 0.46, SS + 0.08, 14.9, 15.35)
  // raking copings with their kneelers
  for (const s of [-1, 1]) {
    const a: XY = [c + s * 7.3, 14.2], b: XY = [c + s * 2.42, 21.5]; if (s < 0) rake(P.dk, f, a, b, 0.42, -0.8, 0.3); else rake(P.dk, f, b, a, 0.42, -0.8, 0.3)
    box(P.dk, s * 6.9 - 0.5, s * 6.9 + 0.5, FY - 0.45, FY + 0.5, 14.2, 15.0); if (hi) turned(P.dk, s * 7.3, FY - 0.35, [[0, 14.25], [0.26, 14.4], [0.3, 14.75], [0.12, 14.95], [0, 15.05]], 6)
  }
  // the little house on top of the gable
  const A = walls([[-2.45, FY - 0.12], [2.45, FY - 0.12]])[0], m = 2.45; for (const s of [-1, 1]) box(P.st, Math.min(s * 1.3, s * 2.45), Math.max(s * 1.3, s * 2.45), FY - 0.12, SS + 0.1, 21.5, 22.6); bar(P.dk, A, [-0.1, 21.45], [A.w + 0.1, 21.45], 0.25, -0.1, 0.16)
  if (hi) for (const s of [-1.3, 1.3]) bar(P.dk, A, [m + s - 0.16, 20.9], [m + s + 0.16, 20.9], 0.56, -0.2, 0.14)
  const nic = light(P, A, m, 0.5, 21.95, 23.2, hi, { splay: 0.05, sill: false }); { const g = walls([[-1.35, FY - 0.2], [1.35, FY - 0.2]])[0], o = nic.map(([s, z]): XY => [s - m + 1.35, z]); if (hi) { reveal(P.st, g, o, 0, o, -0.08); plate(P.st, g, [[0, 21.7], [g.w, 21.7], [g.w, 24.5], [0, 24.5]], [o]) } else plain(P.st, g, 21.7, 24.5)
    for (const x of [walls([[1.35, FY - 0.2], [1.35, SS + 0.05]])[0], walls([[-1.35, SS + 0.05], [-1.35, FY - 0.2]])[0]]) plain(P.st, x, 21.7, 24.5)
    for (const [a, b] of [[0, 0.55], [2.15, 2.7]]) if (hi) bar(P.st, g, [a, 21.7], [b, 21.7], 2.6, -0.02, 0.1)
    bar(P.dk, g, [-0.18, 24.4], [g.w + 0.18, 24.4], 0.28, -0.8, 0.28); const ped: Contour = [[0, 24.66], [2.7, 24.66], [2.1, 25.6], [1.35, 26.2], [0.6, 25.6]], pin: Contour = [[0.45, 24.8], [2.25, 24.8], [1.8, 25.45], [1.35, 25.8], [0.9, 25.45]]; plate(P.dk, g, ped, [pin], 0.2); reveal(P.dk, g, ped, -0.8, ped, 0.2); reveal(P.dk, g, pin, 0.2, pin, 0); plate(P.st, g, pin, [], 0); knob(P.dk, 0, FY - 0.3, 26.1, 1.05, hi) }
  if (hi) for (const s of [-1, 1]) { // the crouching beasts beside it
    const v: Contour = ([[1.4, 22.55], [2.55, 22.55], [2.5, 23.0], [2.1, 23.15], [1.75, 23.35], [1.4, 23.9]] as XY[]).map(([x, z]): XY => [m + s * x, z]), w = s > 0 ? v : v.slice().reverse(); plate(P.dk, A, w, [], 0.1); reveal(P.dk, A, w, -0.35, w, 0.1) }
}

/** The south porch: gable, five-stepped round arch, two doors. */
function porch(P: Parts, hi: boolean) {
  const Y = -23.35, f = walls([[-4.25, Y], [4.25, Y]])[0], c = 4.25, zs = 4.25, sill = 1.2, half = 3.2
  const gab: Contour = [[0, 0], [f.w, 0], [f.w, 7.1], [c + 2.85, 7.1], [c + 1.0, 11.45], [c - 1.0, 11.45], [c - 2.85, 7.1], [0, 7.1]], A = (r: number): Contour => arch(c, r * 2, sill, zs, hi ? 12 : 4)
  const n = hi ? 5 : 1, dr = (half - 2.05) / n; let d = 0; plate(P.st, f, gab, [A(half)])
  for (let i = 0; i < n; i++) { const a = A(half - dr * i), b = A(half - dr * (i + 1)), e = hi ? 0.24 : 1.1; reveal(i % 2 ? P.ro : P.st, f, a, d, a, d - e); d -= e; if (i < n - 1) plate(i % 2 ? P.ro : P.st, f, a, [b], d); else plate(P.ro, f, a, [rect(c - 1.95, c - 0.33, sill, 3.7), rect(c + 0.33, c + 1.95, sill, 3.7), lunette(c, 2.0, 4.45, hi)], d) }
  ribbon(P.dk, f, arcPts(c, half + 0.19, zs - 0.15, zs, hi ? 12 : 4), 0.36, 0, 0.2)
  const D = d - 0.22, lu = lunette(c, 2.0, 4.45, hi); reveal(P.ro, f, lu, d, lu, D); fill(P.gl, f, lu, D)
  for (const s of [-1.14, 1.14]) { const o = rect(c + s - 0.81, c + s + 0.81, sill, 3.7); reveal(P.ro, f, o, d, o, D); fill(P.dk, f, o, D)
    if (hi) { const q = (r: number): XY[] => Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * 2 * Math.PI; return [c + s + r * Math.cos(a), 2.75 + r * Math.sin(a)] }); ribbon(P.ro, f, q(0.45), 0.09, D - 0.02, D + 0.09); ribbon(P.ro, f, [[c + s, 1.3], [c + s, 3.6]], 0.1, D - 0.02, D + 0.075); ribbon(P.ro, f, [[c + s - 0.7, 2.75], [c + s + 0.7, 2.75]], 0.1, D - 0.02, D + 0.06, false, false); ribbon(P.ro, f, [[c + s - 0.7, 1.45], [c + s + 0.7, 1.45]], 0.1, D - 0.02, D + 0.06) } }
  if (hi) {
    for (let i = 1; i < 8; i++) { const a = (i / 8) * Math.PI; ribbon(P.dk, f, [[c + 0.5 * Math.cos(a), 4.45 + 0.5 * Math.sin(a)], [c + 1.97 * Math.cos(a), 4.45 + 1.97 * Math.sin(a)]], 0.06, D - 0.02, D + 0.07, false, false) } ribbon(P.dk, f, arcPts(c, 1.2, 4.45, 4.45, 12), 0.06, D - 0.02, D + 0.085)
    // the cross with an angel's head before the glass
    bar(P.ro, f, [c - 0.2, 4.4], [c + 0.2, 4.4], 1.95, D, d + 0.12); bar(P.ro, f, [c - 0.55, 5.45], [c + 0.55, 5.45], 0.34, D, d + 0.1); { const p = f.at(c, 0, d + 0.2); turned(P.ro, p[0], p[1], [[0, 5.3], [0.2, 5.42], [0.23, 5.62], [0, 5.85]], 8) }
    bar(P.ro, f, [c - 2.05, 3.78], [c + 2.05, 3.78], 0.5, d - 0.02, d + 0.14)
    // shafts in the jambs, the middle pier
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const p = f.at(c + s * (half - 0.2 - i * 0.37), 0, -0.29 - i * 0.24); turned(P.ro, p[0], p[1], [[0.2, 1.2], [0.2, 1.45], [0.14, 1.55], [0.14, 3.35], [0.24, 3.85], [0.24, 4.2]], 6); turned(P.dk, p[0], p[1], [[0.2, 4.19], [0.31, 4.21], [0.31, 4.42], [0, 4.44]], 6) }
    { const p = f.at(c, 0, d + 0.1); turned(P.ro, p[0], p[1], [[0.34, 1.2], [0.34, 1.5], [0.25, 1.62], [0.25, 3.2], [0.34, 3.35], [0.36, 3.85], [0, 3.87]], 9) }
    // winged head and crest over the arch
    bar(P.dk, f, [c - 0.42, 7.1], [c + 0.42, 7.1], 1.15, -0.02, 0.42); bar(P.dk, f, [c - 0.95, 7.85], [c + 0.95, 7.85], 0.35, -0.02, 0.34); bar(P.dk, f, [c - 0.62, 8.2], [c + 0.62, 8.2], 0.22, -0.02, 0.5); bar(P.dk, f, [c - 0.38, 8.4], [c + 0.38, 8.4], 0.75, -0.02, 0.28); { const p = f.at(c, 0, 0.45); turned(P.dk, p[0], p[1], [[0, 7.15], [0.22, 7.3], [0.27, 7.6], [0, 7.95]], 8) }
  } else bar(P.dk, f, [c - 0.5, 7.3], [c + 0.5, 7.3], 1.7, -0.02, 0.35)
  if (hi) bar(P.ro, f, [c - 2.15, 9.05], [c + 2.15, 9.05], 0.2, -0.02, 0.08)
  rough(P, f, 1.3, 9, hi, [[c - 3.65, c + 3.65, 0, 4.4], [c - 3.5, c + 3.5, 4, 6.2], [c - 2.9, c + 2.9, 6, 7.4], [c - 1.3, c + 1.3, 7, 9.4]], 0.45, (s, z) => z < 7.1 || Math.abs(s - c) < 2.7 - (z - 7.1) * 0.43)
  // gable edges: dark rakes, curled feet, round crest
  for (const s of [-1, 1]) {
    const a: XY = [c + s * 2.89, 7.0], b: XY = [c + s * 1.0, 11.44]; if (s < 0) rake(P.dk, f, a, b, 0.32, -0.9, 0.24); else rake(P.dk, f, b, a, 0.32, -0.9, 0.24)
    if (hi) { const v: XY[] = ([[1.15, 11.1], [1.42, 10.6], [1.9, 10.3], [2.2, 9.95], [2.32, 9.6]] as XY[]).map(([x, z]) => [c + s * x, z]); ribbon(P.dk, f, s > 0 ? v : v.reverse(), 0.26, -0.5, 0.3, true); const p = f.at(c + s * 2.45, 0, 0.1); turned(P.dk, p[0], p[1], [[0, 9.3], [0.28, 9.45], [0.28, 9.8], [0, 9.95]], 8) }
    // the ears with their round crests and small roofs
    const e = s * 3.62; crest(P.dk, f, c + e, 1.3, 7.05, 1.3, -0.3, 0.22, hi); box(P.sl, e - (s > 0 ? 0.74 : 0.69), e + (s > 0 ? 0.69 : 0.74), Y + 0.25, FY + 0.05, 7.12, 7.9); if (hi) knob(P.dk, e, Y + 0.1, 8.3, 0.55, hi)
    const side = walls(s > 0 ? [[4.25, Y], [4.25, FY + 0.1]] : [[-4.25, FY + 0.1], [-4.25, Y]])[0]; plain(P.st, side, 0, 7.1); bar(P.dk, f, [c + e - 0.72, 6.9], [c + e + 0.72, 6.9], 0.2, -0.1, 0.16)
  }
  back(P.st, f, [[c - 2.64, 7.6], [c + 2.64, 7.6], [c + 1.0, 11.45], [c - 1.0, 11.45]], 0.7)
  crest(P.dk, f, c, 2.4, 11.5, 1.55, -0.6, 0.26, hi); if (hi) { const t: Contour = [[c - 0.75, 11.5], [c + 0.75, 11.5], [c, 12.6]]; plate(P.dk, f, t, [], 0.42); reveal(P.dk, f, t, 0.24, t, 0.42) }
  gableRoof(P.sl, -2.95, 2.95, Y + 0.05, FY + 0.46, 6.9, 11.55, 'y', 0.1)
  // steps
  for (let i = 0; i < 4; i++) if (hi || i % 2 === 0) box(P.ro, -3.3 - i * 0.18, 3.3 + i * 0.18, Y - 0.5 - i * 0.36, i ? Y + 0.1 : Y + 1.6, 0, 1.26 - i * 0.14)
  if (hi) for (const s of [-1, 1]) { const r = walls([[s * 3.57, Y - 0.1], [s * 3.57, Y - 2.1]])[0]; ribbon(P.dk, r, [[0.1, 1.95], [1.8, 1.25]], 0.07, -0.035, 0.035, true); beam(P.dk, r, [0.12, 0.9], [0.19, 0.9], 1.02, -0.035, 0.035); beam(P.dk, r, [1.74, 0.2], [1.81, 0.2], 1.05, -0.035, 0.035) }
}
const arcPts = (c: number, r: number, z0: number, zs: number, n: number): XY[] => [...(z0 < zs ? [[c - r, z0] as XY] : []), ...Array.from({ length: n + 1 }, (_, i): XY => { const a = Math.PI - (i / n) * Math.PI; return [c + r * Math.cos(a), zs + r * Math.sin(a)] }), ...(z0 < zs ? [[c + r, z0] as XY] : [])]
const lunette = (c: number, r: number, z: number, hi: boolean): Contour => Array.from({ length: (hi ? 12 : 6) + 1 }, (_, i): XY => { const a = (i / (hi ? 12 : 6)) * Math.PI; return [c + r * Math.cos(a), z + r * Math.sin(a)] }).reverse().reverse()

// ================= everything that stands twice (drawn for x > 0)
function half(P: Parts, hi: boolean) {
  plinth(P, [[4.25, -23.1], [10.45, -23.1], [10.45, -12.7], [9.35, -12.7], [9.35, -7.1], [11.1, -7.1], [15.25, -2.95], [15.25, 2.95], [11.1, 7.1], [10.45, 7.1]], hi)
  // front block's flank and the parapet walk round the tower's foot
  const fl = walls([[FX, FY], [FX, SN]])[0], sl = [1.35, 4.95, 7.8].map((s) => light(P, fl, s, 0.5, 13.75, 14.6, hi, { splay: 0.05, sill: false }))
  plate(P.st, fl, whole(fl, 7, 15), sl); bar(P.dk, fl, [-0.1, 12.95], [fl.w, 12.95], 0.5, -0.02, 0.24); bar(P.dk, fl, [0.1, 14.95], [fl.w, 14.95], 0.3, -0.1, 0.24)
  box(P.sl, SX - 0.2, FX - 0.1, FY + 0.3, SN - 0.08, 14.9, 15.35)
  { const g = walls([[SX + 0.55, -19.5], [SX + 0.55, -15.6]])[0], os = [0.65, 1.95, 3.25]; if (hi) { const h = os.map((s) => arch(s, 0.9, 15.45, 15.55, 5)); for (const o of h) { reveal(P.dk, g, o, 0, o, -0.3); fill(P.gl, g, o, -0.3) } plate(P.dk, g, whole(g, 15.2, 16.25), h) } else plain(P.dk, g, 15.2, 16.25); box(P.dk, SX - 0.1, SX + 0.62, -19.55, -15.55, 16.18, 16.4) }
  for (const y of [-20.75, -14.45]) { // small turrets on its corners
    const q = ngon(6.05, y, 1.0, 8).map(([a, b]): XY => [a, b]), F = walls(q, true); F.forEach((f) => plain(P.st, f, 14.5, 17)); if (hi) moulding(P.dk, q, true, [[0, 15.6], [0.12, 15.7], [0.12, 15.85], [0, 15.95]]); if (hi) moulding(P.dk, q, true, [[0, 16.75], [0.2, 16.9], [0.2, 17.05], [0, 17.1]])
    bell(P.dk, 6.05, y, 8, hi ? [[1.22, 17.02], [1.0, 17.6], [0.62, 18.7], [0.2, 19.7]] : [[1.22, 17.02], [0.2, 19.7]]); knob(P.dk, 6.05, y, 19.6, 0.6, hi)
    if (hi && y < -18) crest(P.dk, walls([[5.3, y - 1.05], [6.8, y - 1.05]])[0], 0.75, 1.3, 16.95, 0.85, -0.25, 0.14, hi)
  }
  wing(P, hi); bay(P, hi); nave(P, hi); arm(P, hi); east(P, hi)
}
function plinth(P: Parts, pts: XY[], hi: boolean) { moulding(P.ro, pts, false, !hi ? [[0.2, 0], [0.2, 1.0], [0, 1.1]] : [[0.22, 0], [0.22, 0.95], [0.12, 1.1], [0, 1.15]]) }

/** The low wing beside the front: gabled to the side, lead roofs leaning on the front block. */
function wing(P: Parts, hi: boolean) {
  const X = 10.45, s0 = walls([[4.25, -23.1], [X, -23.1]])[0], e = walls([[X, -23.1], [X, -12.7]])[0], n = walls([[X, -12.7], [9, -12.7]])[0]
  const w = light(P, s0, 1.5, 1.14, 2.6, 4.25, hi, { hood: 0.24, rows: 2, cols: 3, splay: 0.2, glass: P.gl }), slit = [3.9, 5.0].map((s) => hi ? (() => { const o = rect(s - 0.17, s + 0.17, 1.45, 2.1); reveal(P.st, s0, o, 0, o, -0.25); fill(P.dk, s0, o, -0.25); return o })() : [])
  plate(P.st, s0, [[0, 0], [s0.w, 0], [s0.w, 3.95], [2.5, 3.95], [2.5, 5.2], [0, 5.2]], [w, ...slit].filter((c) => c.length)); rough(P, s0, 1.25, 5, hi, [[0.4, 2.6, 2.3, 5.3], [3.6, 5.3, 1.3, 2.3]], 0.5, (s, z) => s < 2.4 || z < 3.9)
  // lead roof between porch and bay
  bar(P.dk, s0, [0, 5.1], [2.6, 5.1], 0.2, -0.1, 0.16); { const p = (x: number, y: number, z: number): V3 => [x, y, z], r = [[-23.26, 5.3], [-22.85, 5.75], [-22.4, 6.6], [-22.1, 6.75]]; for (let i = 0; i < 3; i++) quad(P.dk, p(4.2, r[i][0], r[i][1]), p(6.8, r[i][0], r[i][1]), p(6.8, r[i + 1][0], r[i + 1][1]), p(4.2, r[i + 1][0], r[i + 1][1])) }
  plate(P.st, walls([[6.75, -23.1], [6.75, -21.9]])[0], [[0, 3.9], [1.2, 3.9], [1.2, 6.73], [0.7, 6.58], [0.25, 5.73], [0, 5.4]])
  // side front with its gable
  const c = 7.4, zk = 8.1, top = 11.6, gab: Contour = [[0, 0], [e.w, 0], [e.w, 7.6], [c + 2.45, 7.6], [c + 2.45, zk], [c + 0.6, top], [c - 0.6, top], [c - 2.45, zk], [c - 2.45, 7.0], [3.5, 7.0], [3.5, 3.95], [0, 3.95]], h: Contour[] = []
  for (const s of [-1.9, -0.9, 0.9, 1.9]) h.push(light(P, e, c + s, 0.6, 6.1, 7.4, hi, { hood: 0.16, rows: 1, cols: 2, splay: 0.06, sill: false })); bar(P.dk, e, [c - 2.45, 5.85], [c + 2.45, 5.85], 0.2, -0.02, 0.2)
  for (const s of [-1.35, 1.35]) h.push(light(P, e, c + s, 1.25, 0.8, 4.2, hi, { hood: 0.24, glass: P.dk, splay: 0.16, sill: false }))
  if (hi) { const o = rect(c - 0.14, c + 0.14, 9.05, 9.85); reveal(P.st, e, o, 0, o, -0.25); fill(P.gl, e, o, -0.25); h.push(o); bar(P.dk, e, [c - 0.3, 8.9], [c + 0.3, 8.9], 0.14, -0.02, 0.12); bar(P.dk, e, [c - 0.5, 4.55], [c + 0.5, 4.55], 0.5, -0.02, 0.24) }
  plate(P.st, e, gab, h.filter((q) => q.length)); back(P.st, e, [[c - 2.45, 7.5], [c + 2.45, 7.5], [c + 2.45, zk], [c + 0.6, top], [c - 0.6, top], [c - 2.45, zk]], 0.5); rough(P, e, 1.25, 6.9, hi, [[c - 2.5, c + 2.5, 0, 9], [0, 3.6, 3.4, 8]], 0.5); rough(P, e, 1.25, 10.8, hi, [[0, c - 2.4, 0, 20], [c - 2.45, c + 2.45, 0, 4.9], [c - 2.45, c + 2.45, 5.7, 7.85], [c - 0.35, c + 0.35, 8.8, 10]], 0.4, (s, z) => z < 7.9 || Math.abs(s - c) < 2.2 - (z - 8.1) * 0.53)
  for (const s of [-1, 1]) { const a: XY = [c + s * 2.61, 7.8], b: XY = [c + s * 0.59, 11.62]; if (s < 0) rake(P.dk, e, a, b, 0.3, -0.7, 0.24); else rake(P.dk, e, b, a, 0.3, -0.7, 0.24); const p = e.at(c + s * 2.65, 0, 0.1); if (hi) box(P.dk, p[0] - 0.5, p[0] + 0.25, p[1] - 0.28, p[1] + 0.28, 7.5, 8.4) }
  crest(P.dk, e, c, 1.7, 11.6, 1.1, -0.57, 0.26, hi); if (hi) { const p = e.at(c, 0, 0.3); turned(P.dk, p[0], p[1], [[0, 11.1], [0.24, 11.3], [0.26, 11.6], [0, 11.9]], 6) }
  rough(P, n, 1.25, 7, hi); plain(P.st, n, 0, 7.6)
  // roofs: a slope leaning on the block, hipped to the south, the side gable running into it
  const E = X + 0.25, g = 7.0; const ya = -18.15, yb = -13.25, xi = X - 0.02, zi = g + ((E - xi) * (12.6 - g)) / (E - FX + 0.05), T = FX - 0.05; quad(P.sl, [E, -19.8, g], [E, ya, g], [T, ya, 12.6], [T, -18.6, 12.6]); plain(P.st, walls([[8.6, -19.6], [X, -19.6]])[0], 3.9, 7.02); quad(P.sl, [xi, ya, zi], [xi, yb, zi], [T, yb, 12.6], [T, ya, 12.6]); quad(P.sl, [E, yb, g], [E, -12.5, g], [T, -12.5, 12.6], [T, yb, 12.6]); tri(P.sl, [E, -19.8, g], [T, -18.6, 12.6], [T, -21.6, g]); tri(P.sl, [E, -19.8, g], [T, -21.6, g], [T, -22.15, g])
  tri(P.st, [X, -12.72, 7.55], [FX, -12.72, 7.55], [FX, -12.72, 12.55]); tri(P.st, [FX, -12.7, 7.55], [X, -12.7, 7.55], [FX, -12.7, 12.55]); bar(P.dk, e, [3.3, 6.85], [c - 2.5, 6.85], 0.2, -0.1, 0.25); bar(P.dk, e, [c + 2.5, 7.4], [e.w + 0.07, 7.4], 0.22, -0.1, 0.25)
  gableRoof(P.sl, FX + 0.3, X - 0.05, -23.1 + c - 2.6, -23.1 + c + 2.6, 7.6, 11.9, 'x', 0.14)
}
/** The eight-sided bay with its bell roof at the front's corner. */
function bay(P: Parts, hi: boolean) {
  const x = 8.45, y = -21.1, o = ngon(x, y, 1.95, 8), F = walls(o, true)
  F.forEach((f) => { const q = f.at(f.w / 2, 0, 1), nx = q[0] - f.at(f.w / 2, 0, 0)[0], ny = q[1] - f.at(f.w / 2, 0, 0)[1], open = ny < 0.1 && nx > -0.5 && (ny < -0.5 || nx > 0.9), h = open ? light(P, f, f.w / 2, 0.76, 4.12, 6.3, hi, { hood: 0.2, rows: 2, cols: 2, splay: 0.13 }) : []; plate(P.st, f, whole(f, 3.6, 7.0), h.length ? [h] : []) })
  // the square foot's corners, sloped off
  const T: [number, number][] = [[10.45, -23.1], [6.75, -23.1], [10.45, -19.6]]; for (const [a, b] of T) { const sx = Math.sign(a - x), sy = Math.sign(b - y), m = 1.95 * K, p0: V3 = [a, b, 3.95], p1: V3 = [x + sx * m, b, 3.95], p2: V3 = [a, y + sy * m, 3.95], q1: V3 = [x + sx * m, y + sy * 1.95, 4.1], q2: V3 = [x + sx * 1.95, y + sy * m, 4.1], up = [(q1[0] + q2[0]) / 2, (q1[1] + q2[1]) / 2, 4.9] as V3; const t = (a1: V3, b1: V3, c1: V3) => (sx * sy < 0 ? tri(P.dk, a1, b1, c1) : tri(P.dk, c1, b1, a1)); t(p0, up, q1); t(p0, q1, p1); t(p0, q2, up); t(p0, p2, q2) }
  if (hi) moulding(P.dk, o, true, [[0, 3.88], [0.16, 3.94], [0.16, 4.06], [0, 4.12]]); moulding(P.dk, o, true, [[0, 6.75], [0.3, 7.0], [0.3, 7.12], [0, 7.14]])
  bell(P.dk, x, y, 8, hi ? [[2.38, 7.1], [2.36, 7.2], [1.98, 7.95], [1.62, 8.75], [1.28, 9.3], [0.86, 9.8], [0.4, 10.2], [0.12, 10.5]] : [[2.38, 7.1], [1.65, 8.75], [0.86, 9.8], [0.12, 10.5]]); finial(P, x, y, 10.45, 1.35, hi)
}

/** One nave bay: the big window, the arcaded parapet, the slated dormer. */
function parapet(P: Parts, pts: XY[], z: number, h: number, hi: boolean, w = 1.3) {
  walls(pts).forEach((f) => {
    const n = Math.max(1, Math.round((f.w - 0.3) / w)), u = (f.w - 0.3) / n, a = Array.from({ length: n }, (_, i) => arch(0.15 + u * (i + 0.5), u * 0.7, z + 0.2, z + 0.5, hi ? 5 : 2))
    if (hi) { for (const o of a) reveal(P.dk, f, o, 0, o, -0.3); plate(P.dk, f, whole(f, z, z + h), a); const g = walls([[f.at(f.w, 0, -0.3)[0], f.at(f.w, 0, -0.3)[1]], [f.at(0, 0, -0.3)[0], f.at(0, 0, -0.3)[1]]])[0]; plate(P.dk, g, [[0, z], [g.w, z], [g.w, z + h], [0, z + h]], a.map((o) => o.map(([s, q]): XY => [g.w - s, q]).reverse())) }
    else { plain(P.dk, f, z, z + h); const g = walls([[f.at(f.w, 0, -0.3)[0], f.at(f.w, 0, -0.3)[1]], [f.at(0, 0, -0.3)[0], f.at(0, 0, -0.3)[1]]])[0]; plain(P.dk, g, z, z + h) }
    rake(P.dk, f, [-0.05, z + h - 0.04], [f.w + 0.05, z + h - 0.04], 0.2, -0.36, 0.1); for (const e of [0, f.w]) { const q = [f.at(e, z, 0), f.at(e, z, -0.3), f.at(e, z + h, -0.3), f.at(e, z + h, 0)]; if (e) quad(P.dk, q[0], q[1], q[2], q[3]); else quad(P.dk, q[1], q[0], q[3], q[2]) } if (hi) for (let i = 1; i < n; i++) bar(P.dk, f, [0.15 + u * i - 0.12, z], [0.15 + u * i + 0.12, z], h - 0.1, -0.02, 0.12)
  })
}
function nave(P: Parts, hi: boolean) {
  const f = walls([[9.35, SN + 0.1], [9.35, -7.1]])[0], c = -9.8 - SN - 0.1, w = light(P, f, c, 2.4, 6.95, 11.75, hi, { hood: 0.3, rows: 4, cols: 3, splay: 0.28 }), lo = [c - 1.1, c + 1.1].map((s) => light(P, f, s, 1.1, 2.2, 4.1, hi, { hood: 0.22, rows: 2, cols: 2 }))
  plate(P.st, f, whole(f, 0, 14), [w, ...lo].filter((q) => q.length)); rough(P, f, 1.25, 13.3, hi, [[c - 1.95, c + 1.95, 1.9, 12.9], [0, f.w, 5.5, 6.2]], 0.5); bar(P.ro, f, [0, 5.72], [f.w, 5.72], 0.24, -0.02, 0.14)
  rake(P.dk, f, [-0.17, 13.75], [f.w, 13.75], 0.34, -0.1, 0.34); if (hi) bar(P.dk, f, [c - 0.24, 12.1], [c + 0.24, 12.1], 0.75, -0.02, 0.26)
  parapet(P, [[9.3, SN + 0.16], [9.3, -7.2]], 14.05, 1.3, hi); quad(P.sl, [9.35, SN + 0.05, 14.08], [9.35, -6.1, 14.08], [6.1, -6.1, 14.6], [6.1, SN + 0.05, 14.6])
  box(P.st, FX - 0.1, 9.35, SN, SN + 0.1, 7, 15.3)
  // dormer: a slated pyramid on the walk
  const y = -10.3, e = 2.3, z0 = 14.45, zt = 18.5, a: V3 = [9.0, y - e, z0], b: V3 = [9.0, y + e, z0], t: V3 = [7.85, y, zt], r: V3 = [4.0, y, zt]; tri(P.sl, a, b, t); quad(P.sl, [4.0, y - e, z0], a, t, r); quad(P.sl, b, [4.0, y + e, z0], r, t); if (hi) { roll(P.sl, a, t, 0.07); roll(P.sl, b, t, 0.07) } finial(P, 7.85, y, 18.45, 1.3, hi)
  tri(P.dk, [9.05, y - e, 14.1], [9.05, y + e, 14.1], [9.05, y + e, z0]); tri(P.dk, [9.05, y - e, 14.1], [9.05, y + e, z0], [9.05, y - e, z0])
}

/** The transept: three gabled sides of an octagon. */
function arm(P: Parts, hi: boolean) {
  const pts: XY[] = [[9.35, -7.1], [11.1, -7.1], [15.25, -2.95], [15.25, 2.95], [11.1, 7.1], [5.6, 7.1]], F = walls(pts)
  F.forEach((f, i) => {
    if (i === 0 || i === 4) { plain(P.st, f, 0, 13.95); rough(P, f, 1.25, 13.3, hi); rake(P.dk, f, [-0.1, 13.75], [f.w + 0.1, 13.75], 0.34, -0.1, 0.34); return }
    const c = f.w / 2, h: Contour[] = []
    h.push(light(P, f, c, 2.3, 7.7, 13.3, hi, { hood: 0.34, rows: 4, cols: 3, splay: 0.28, drop: 0.5, sill: false }))
    for (const s of [-0.95, 0.95]) h.push(light(P, f, c + s, 1.05, 2.2, 4.15, hi, { hood: 0.2, rows: 2, cols: 2, splay: 0.12 }))
    if (hi) { const o = rect(c - 1.15, c + 1.15, 6.45, 7.5); reveal(P.st, f, o, 0, o, -0.3); fill(P.st, f, o, -0.3); h.push(o); for (let k = 0; k < 5; k++) { const p = f.at(c - 0.92 + k * 0.46, 0, -0.14); turned(P.dk, p[0], p[1], [[0.13, 6.45], [0.09, 6.68], [0.15, 6.95], [0.08, 7.25], [0.13, 7.5]], 5) } bar(P.ro, f, [c - 1.4, 7.44], [c + 1.4, 7.44], 0.18, -0.3, 0.12); bar(P.dk, f, [c - 1.45, 6.27], [c + 1.45, 6.27], 0.18, 0, 0.22) } else bar(P.dk, f, [c - 1.15, 6.4], [c + 1.15, 6.4], 1.1, -0.02, 0.09)
    plate(P.st, f, [[0, 0], [f.w, 0], [f.w, 13.9], [c + 0.6, 17.9], [c - 0.6, 17.9], [0, 13.9]], h.filter((q) => q.length)); if (hi) bar(P.ro, f, [0, 5.3], [f.w, 5.3], 0.26, -0.02, 0.16)
    rough(P, f, 1.25, 16.6, hi, [[c - 1.75, c + 1.75, 1.8, 4.9], [c - 1.56, c + 1.56, 5.9, 11.8], [c - 1.95, c + 1.95, 11.7, 14.6], [0, f.w, 5.1, 5.7], [c - 0.6, c + 0.6, 14, 17], [0, 0.35, 0, 14], [f.w - 0.35, f.w, 0, 14]], 0.5, (s, z) => z < 13.5 || Math.abs(s - c) < 2.4 - (z - 13.9) * 0.62)
    for (const s of [-1, 1]) { const a: XY = [c + s * 3.1, 13.55], b: XY = [c + s * 0.57, 17.95]; if (s < 0) rake(P.dk, f, a, b, 0.32, -0.6, 0.26, hi ? '' : 'e'); else rake(P.dk, f, b, a, 0.32, -0.6, 0.26, hi ? '' : 'e') }
    crest(P.dk, f, c, 1.95, 17.85, 1.15, -0.6, 0.28, hi)
    if (hi) { const q = f.at(c, 0, 0.3); turned(P.dk, q[0], q[1], [[0, 17.3], [0.25, 17.5], [0.28, 17.8], [0, 18.15]], 7); const k = f.at(c, 0, 0.1); bar(P.ro, f, [c - 0.2, 14.75], [c + 0.2, 14.75], 0.95, -0.02, 0.15); bar(P.dk, f, [c - 0.34, 15.7], [c + 0.34, 15.7], 0.66, -0.02, 0.16); turned(P.dk, k[0], k[1], [[0, 15.76], [0.22, 15.88], [0.27, 16.03], [0.22, 16.18], [0, 16.3]], 7) } 
    // the cross roof behind the gable, running into the hip
    const g = new Part(); gableRoof(g, -2.95, 2.95, -4.6, -0.05, 13.85, 17.95, 'y', 0.16); const m = f.at(c, 0, 0), n = [f.at(c, 0, 1)[0] - m[0], f.at(c, 0, 1)[1] - m[1]]; place(P.sl, g, (Math.atan2(n[1], n[0]) * 180) / Math.PI - 90, m[0], m[1])
  })
  F.forEach((f, i) => { if (i > 0 && i < 4) { const c = f.w / 2; back(P.st, f, [[c - 2.9, 13.9], [c + 2.9, 13.9], [c + 0.6, 17.9], [c - 0.6, 17.9]], 0.55) } })
  // piers on the corners with copper caps, beasts and urns over them
  for (let i = 1; i < 5; i++) {
    const p = pts[i], a = ((i - 2.5) * Math.PI) / 4, n: XY = [Math.cos(a), Math.sin(a)], f = facing(p, n, 0.95), w = f.w
    const step = (z0: number, z1: number, d0: number, d1: number, q: Part, s = P.st, e = 0) => { quad(q, f.at(-e, z0, d0), f.at(w + e, z0, d0), f.at(w + e, z1, d1), f.at(-e, z1, d1)); quad(s, f.at(w + e, z0, d0), f.at(w + e, z0, -0.5), f.at(w + e, z1, -0.5), f.at(w + e, z1, d1)); quad(s, f.at(-e, z0, -0.5), f.at(-e, z0, d0), f.at(-e, z1, d1), f.at(-e, z1, -0.5)) }
    step(0, 1.1, 1.05, 1.05, P.ro, P.ro, 0.08); quad(P.ro, f.at(-0.08, 1.1, 1.05), f.at(w + 0.08, 1.1, 1.05), f.at(w + 0.08, 1.1, -0.1), f.at(-0.08, 1.1, -0.1)); step(1.1, 5.2, 0.92, 0.92, P.st); if (hi) bar(P.ro, f, [-0.08, 5.15], [w + 0.08, 5.15], 0.24, -0.3, 1.0); else quad(P.st, f.at(0, 5.2, 0.92), f.at(w, 5.2, 0.92), f.at(w, 5.2, 0.55), f.at(0, 5.2, 0.55)); step(hi ? 5.35 : 5.2, 11.1, 0.55, 0.55, P.st); step(11.1, 12.5, 0.55, 0.0, P.dk, P.st, 0.0); if (hi) { quad(P.dk, f.at(0, 12.5, 0), f.at(w, 12.5, 0), f.at(w, 12.5, -0.5), f.at(0, 12.5, -0.5)); rough(P, f, 5.75, 10.9, hi, [], 0.3, undefined, 0.55) }
    if (hi) { const t: Contour = [[-0.02, 5.39], [w + 0.02, 5.39], [w / 2, 6.7]]; plate(P.st, f, t, [], 0.95); if (hi) ribbon(P.dk, f, [[0.02, 5.42], [w / 2, 6.62], [w - 0.02, 5.42]], 0.12, 0.93, 1.02); const A = t.map(([s, z]) => f.at(s, z, 0.95)), B = t.map(([s, z]) => f.at(s, z, 0.3)); quad(P.dk, A[1], B[1], B[2], A[2]); quad(P.dk, B[0], A[0], A[2], B[2]) }
    { const q = f.at(w / 2, 0, 0.3); box(P.dk, q[0] - 0.34, q[0] + 0.34, q[1] - 0.34, q[1] + 0.34, 13.45, 14.1); if (hi) { knob(P.dk, q[0] - n[0] * 0.15, q[1] - n[1] * 0.15, 14.05, 1.3, hi); const b = f.at(w / 2, 0, 0.72); turned(P.dk, b[0], b[1], [[0, 13.4], [0.18, 13.55], [0.2, 13.8], [0, 13.98]], 6) } }
  }
}

/** Stair tower, vestibule and sacristy on the choir's flank. */
function east(P: Parts, hi: boolean) {
  // stair tower with a curved lead roof
  const T: XY[] = [[7.2, 6.9], [10.4, 6.9], [10.4, 10.1], [7.2, 10.1]], F = walls(T, true); F.forEach((f, i) => { const h = i === 1 ? [light(P, f, 1.9, 0.95, 6.4, 8.7, hi, { hood: 0.24, rows: 3, cols: 2 })].filter((q) => q.length) : []; plate(P.st, f, whole(f, 0, 11.3), h); if (i === 1 || i === 2) rough(P, f, 1.25, 10.7, hi, [[1.0, 2.8, 5.9, 9.3]], 0.45) }); moulding(P.dk, T, true, [[0, 11.0], [0.3, 11.3], [0.3, 11.45], [0, 11.5]])
  bell(P.dk, 8.8, 8.5, 4, hi ? [[1.95, 11.42], [1.9, 11.9], [1.6, 12.4], [1.1, 13.0], [0.65, 13.7], [0.3, 14.4], [0.1, 14.95]] : [[1.95, 11.42], [1.6, 12.4], [0.65, 13.7], [0.1, 14.95]]); finial(P, 8.8, 8.5, 14.9, 1.2, hi)
  // vestibule
  const V: XY[] = [[10.4, 9.7], [13.35, 9.7], [13.35, 12.7]], G = walls(V); G.forEach((f, i) => { const c = f.w / 2, h = [i === 0 ? light(P, f, 1.3, 1.3, 0.72, 3.2, hi, { glass: P.dk, hood: 0.24, sill: false }) : light(P, f, c, 1.3, 0.6, 2.8, hi, { glass: P.dk, hood: 0.24, sill: false })]; if (hi) { const o = rect(c - 0.5, c + 0.5, 3.75, 4.95); reveal(P.st, f, o, 0, o, -0.3); fill(P.gl, f, o, -0.3); h.push(o); ribbon(P.dk, f, [[c, 3.75], [c, 4.95]], 0.06, -0.31, -0.22); for (const z of [4.15, 4.55]) ribbon(P.dk, f, [[c - 0.5, z], [c + 0.5, z]], 0.05, -0.31, -0.235, false, false) } plate(P.st, f, whole(f, 0, 5.4), h.filter((q) => q.length)) })
  moulding(P.dk, V, false, [[0, 5.1], [0.28, 5.35], [0.28, 5.5], [0, 5.52]]); { const q = (d: number, z: number): V3[] => [[5.4, 9.7 - 0.28 + d, z], [13.63 - d, 9.7 - 0.28 + d, z], [13.63 - d, 13, z]], r = hi ? [q(0, 5.5), q(0.35, 6.1), q(0.95, 6.6), q(1.3, 7.3), q(1.8, 7.7), q(2.3, 8.1)] : [q(0, 5.5), q(0.95, 6.6), q(2.3, 8.1)]; for (let k = 0; k < r.length - 1; k++) for (let j = 0; j < 2; j++) quad(P.dk, r[k][j], r[k][j + 1], r[k + 1][j + 1], r[k + 1][j]); const t = r[r.length - 1]; quad(P.dk, t[0], t[1], t[2], [5.4, 13, 8.1]); for (let k = 0; k < r.length; k++) { const a = r[k][2], b: V3 = k + 1 < r.length ? r[k + 1][2] : [5.4, 13, 8.1]; tri(P.dk, b, a, [5.4, 13, 5.5]) } }
  if (hi) for (const [x, y, z] of [[12.5, 10.55, 6.9], [11.6, 11.6, 8.0]]) finial(P, x, y, z, 0.9, hi)
  // sacristy, eight-sided to the east
  const S: XY[] = [[13.9, 12.6], [15.8, 14.5], [15.8, 17.3], [13.9, 19.2], [6.9, 19.2]], H = walls(S); H.forEach((f, i) => { const c = f.w / 2, h = (i === 1 ? [[c, 1.6]] : i === 3 ? [[1.9, 1.6], [5.0, 1.6]] : []).map(([s, w]) => light(P, f, s, w, 2.5, 5.1, hi, { hood: 0.26, rows: 3, cols: 2, splay: 0.2 })); plate(P.st, f, whole(f, 0, 6.2), h.filter((q) => q.length)); rough(P, f, 1.25, 5.7, hi, i === 1 ? [[c - 1.3, c + 1.3, 2.2, 5.6]] : i === 3 ? [[0.6, 3.2, 2.2, 5.6], [3.7, 6.3, 2.2, 5.6]] : [], 0.45) })
  { const f = walls([[13.0, 12.6], [13.9, 12.6]])[0]; plain(P.st, f, 0, 6.2) } const S2: XY[] = [[11.0, 12.6], ...S]; plinth(P, [[13.35, 12.6], ...S], hi); moulding(P.dk, S2, false, [[0, 5.85], [0.34, 6.15], [0.34, 6.3], [0, 6.32]])
  const ev: V3[] = [[11.0, 12.26, 6.3], [14.04, 12.26, 6.3], [16.14, 14.36, 6.3], [16.14, 17.44, 6.3], [14.04, 19.54, 6.3], [7, 19.54, 6.3]], a: V3 = [12.7, 15.9, 9.0], b: V3 = [7, 15.9, 9.0]
  quad(P.sl, [7, 12.26, 6.3], ev[1], a, b); for (let i = 1; i < 4; i++) tri(P.sl, ev[i], ev[i + 1], a); quad(P.sl, ev[4], ev[5], b, a); if (hi) for (let i = 1; i < 5; i++) roll(P.sl, a, ev[i], 0.07); finial(P, 12.7, 15.9, 8.95, 1.5, hi)
  quad(P.sl, [7.16, 15.6, 5.65], [7.16, 17.6, 5.65], [7.16, 17.6, 8], [7.16, 15.6, 8]); tri(P.sl, [7.16, 17.6, 5.65], [7.16, 20.46, 5.65], [7.16, 17.6, 8])
  tri(P.st, [7, 19.54, 6.3], [7, 12.26, 6.3], [7, 15.9, 9.0]); tri(P.dk, [7.02, 11.4, 7.92], [7.02, 15.9, 7.92], [2.6, 15.9, 7.92]); tri(P.dk, [7.02, 12.26, 6.3], [7.02, 14.45, 7.92], [7.02, 12.26, 7.92]) // and the flat roof in the corner by the choir
  // low room behind the choir
  const N: XY[] = [[6.9, 19.2], [6.9, 20.2], [2.9, 20.2], [1.25, 21.9]], W = walls(N); W.forEach((f, i) => { const h = i === 1 ? [1.1, 2.9].map((s) => light(P, f, s, 0.9, 2.3, 4.3, hi, { hood: 0.22, rows: 2, cols: 2 })).filter((q) => q.length) : i === 2 ? [light(P, f, f.w / 2, 0.8, 2.3, 4.3, hi, { hood: 0.2, rows: 2, cols: 2 })].filter((q) => q.length) : []; plate(P.st, f, whole(f, 0, 5.6), h); if (i === 1) rough(P, f, 1.25, 5, hi, [[0.4, 3.6, 2, 4.9]], 0.45) })
  plinth(P, N.slice(0, 3), hi); moulding(P.dk, N.slice(0, 3), false, [[0, 5.3], [0.26, 5.5], [0.26, 5.65], [0, 5.67]])
  const r0: V3 = [7.16, 20.46, 5.65], r1: V3 = [3.0, 20.46, 5.65], r2: V3 = [1.35, 22.16, 5.65]; quad(P.sl, r0, r1, [2.2, 17.6, 8.0], [7.16, 17.6, 8.0]); quad(P.sl, r1, r2, [0, 19.3, 8.0], [2.2, 17.6, 8.0]); tri(P.sl, r2, [0, 22.16, 5.65], [0, 19.3, 8.0]); tri(P.sl, [2.2, 17.6, 8.0], [0, 19.3, 8.0], [0, 15.6, 8.0]); tri(P.sl, [2.2, 17.6, 8.0], [0, 15.6, 8.0], [7.16, 15.6, 8.0]); tri(P.sl, [2.2, 17.6, 8.0], [7.16, 15.6, 8.0], [7.16, 17.6, 8.0])
}

// ================= choir, roofs, ridge turret (whole width)
function choir(P: Parts, hi: boolean) {
  const C: XY[] = [[6.9, 6.5], [6.9, 11.66], [2.86, 15.7], [-2.86, 15.7], [-6.9, 11.66], [-6.9, 6.5]], F = walls(C); F.forEach((f, i) => { const c = f.w / 2, h = i > 0 && i < 4 ? [light(P, f, c, 1.7, 9.0, 12.2, hi, { hood: 0.26, rows: 3, cols: 2, splay: 0.2 })].filter((q) => q.length) : []; plate(P.st, f, whole(f, 0, 13.2), h); rough(P, f, 8.6, 12.7, hi, i > 0 && i < 4 ? [[c - 1.4, c + 1.4, 8.6, 12.9]] : [], 0.45) })
  moulding(P.dk, C, false, [[0, 12.8], [0.32, 13.1], [0.32, 13.3], [-0.3, 13.32]]); parapet(P, C, 13.25, 1.2, hi)
  for (const [x, y] of C.slice(1, 5)) { if (hi) box(P.dk, x - 0.4, x + 0.4, y - 0.4, y + 0.4, 13.1, 14.75) }
  const d: V3[] = C.map(([x, y]): V3 => [x, y, 13.3]); tri(P.sl, d[0], d[1], d[2]); tri(P.sl, d[0], d[2], d[3]); tri(P.sl, d[0], d[3], d[4]); tri(P.sl, d[0], d[4], d[5])
  const e = 6.35, y0 = 8.3, z = 13.4, A: V3 = [0, y0, 23.8], k = e * K, E: V3[] = [[e, 0, z], [e, y0 + 0.2 + k, z], [k, y0 + e + 0.2, z], [-k, y0 + e + 0.2, z], [-e, y0 + 0.2 + k, z], [-e, 0, z]]
  quad(P.sl, E[0], E[1], A, [0, 0, 23.8]); for (let i = 1; i < 4; i++) tri(P.sl, E[i], E[i + 1], A); quad(P.sl, E[4], E[5], [0, 0, 23.8], A); if (hi) { roll(P.sl, [0, 0, 23.8], A, 0.1); for (let i = 1; i < 5; i++) roll(P.sl, A, E[i], 0.08) }
  { const f = walls([[1.25, 21.9], [-1.25, 21.9]])[0], h = [light(P, f, 1.25, 0.9, 2.3, 4.3, hi, { hood: 0.22, rows: 2, cols: 2 })].filter((q) => q.length); plate(P.st, f, whole(f, 0, 5.6), h); moulding(P.dk, [[2.9, 20.2], [1.25, 21.9], [-1.25, 21.9], [-2.9, 20.2]], false, [[0, 5.3], [0.26, 5.5], [0.26, 5.65], [0, 5.67]]); moulding(P.ro, [[2.9, 20.2], [1.25, 21.9], [-1.25, 21.9], [-2.9, 20.2]], false, [[0.22, 0], [0.22, 0.95], [0.12, 1.1], [0, 1.15]]) }
  finial(P, 0, y0, 23.75, 1.4, hi)
}
function roofs(P: Parts, hi: boolean) {
  const S = 1.6, Z = 25.1, z = 13.9, w = (Z - z) / S // half width of nave and transept roofs
  quad(P.sl, [w, SN - 0.3, z], [w, 0, z], [0, 0, Z], [0, SN - 0.3, Z]); quad(P.sl, [-w, 0, z], [-w, SN - 0.3, z], [0, SN - 0.3, Z], [0, 0, Z]); if (hi) roll(P.sl, [0, SN, Z], [0, 0, Z], 0.1)
  for (const s of [-1, 1]) {
    const m = (p: V3): V3 => [s * p[0], p[1], p[2]], q = (...v: V3[]) => { const u = (s > 0 ? v : v.slice().reverse()).map(m); tri(P.sl, u[0], u[1], u[2]); if (u[3]) tri(P.sl, u[0], u[2], u[3]) }
    const R: V3 = [7.8, 0, Z], O: V3 = [0, 0, Z], e = 15.1, k = 2.9, c: V3[] = [[11.0, -w, z], [e, -k, z], [e, k, z], [11.0, w, z]]
    q([0, -w, z], c[0], R, O); q(c[0], c[1], R); q(c[1], c[2], R); q(c[2], c[3], R); q(c[3], [0, w, z], O, R)
    if (hi) { roll(P.sl, O, m(R), 0.1); for (const p of c) roll(P.sl, m(R), m(p), 0.08) }
    finial(P, s * 7.8, 0, Z - 0.05, 1.6, hi); if (hi) box(P.au, s * 7.8 - 0.42, s * 7.8 + 0.42, -0.04, 0.04, 26.75, 26.95)
  }
  // ridge turret over the crossing
  const g = (r: number, a: number) => ngon(0, 0, r, 8).map(([x, y]): V3 => [x, y, a])
  P.dk.loft([g(1.5, 22.6), g(1.5, 26.5), g(1.68, 26.6), g(1.68, 26.8), g(1.5, 27.0)])
  walls(ngon(0, 0, 1.5, 8), true).forEach((f, i) => { if (hi) { const o = rect(0.28, f.w - 0.28, 27.2, 28.7); reveal(P.dk, f, o, 0, o, -0.25); fill(P.sl, f, o, -0.25); plate(P.dk, f, whole(f, 26.95, 29.1), [o]); for (const z of [27.45, 27.85, 28.25]) bar(P.dk, f, [0.28, z], [f.w - 0.28, z], 0.12, -0.27, -0.08) } else { plain(P.dk, f, 26.95, 29.1);  } })
  const prof: number[][] = hi ? [[1.5, 29.0], [1.85, 29.2], [1.85, 29.4], [1.6, 29.55], [1.5, 30.3], [1.5, 30.9], [1.3, 31.5], [0.98, 32.1], [0.85, 32.6], [0.92, 32.7], [0.85, 33.1], [0.5, 33.6], [0.3, 34.3], [0.12, 36.05]] : [[1.85, 29.1], [1.5, 30.9], [0.85, 32.6], [0.45, 33.7], [0.12, 36.05]]
  P.dk.cap(g(prof[0][0], prof[0][1]), false); P.dk.loft(prof.map(([r, a]) => g(r, a)))
  turned(P.au, 0, 0, hi ? [[0.13, 36], [0.17, 36.15], [0.33, 36.35], [0.33, 36.5], [0.12, 36.75], [0.09, 36.85]] : [[0.13, 36], [0.33, 36.4], [0.08, 36.85]], hi ? 10 : 5); turned(P.au, 0, 0, hi ? [[0.07, 36.8], [0.07, 38.7], [0.15, 38.8], [0.13, 38.95], [0, 39.0]] : [[0.07, 36.8], [0.07, 39]], hi ? 6 : 3)
  const v = walls([[-1, 0], [1, 0]])[0], ea: Contour = hi ? [[0.05, 37.95], [0.35, 37.55], [0.3, 37.4], [0.7, 37.3], [1.2, 37.35], [1.5, 37.45], [1.78, 37.42], [1.88, 37.55], [1.7, 37.68], [1.45, 37.72], [1.1, 37.85], [0.6, 37.9]] : [[0.05, 37.9], [0.5, 37.35], [1.85, 37.5], [1.2, 37.85]]
  plate(P.au, v, ea, [], 0.06); reveal(P.au, v, ea, -0.06, ea, 0.06); plate(P.au, walls([[1, 0], [-1, 0]])[0], ea.map(([s, a]): XY => [2 - s, a]).reverse(), [], 0.06)
}

function build(hi: boolean) {
  seed = 7
  const P = parts0(), H = parts0(); half(H, hi); for (const k of Object.keys(P) as (keyof Parts)[]) mirrored(P[k], H[k])
  front(P, hi); porch(P, hi); choir(P, hi); roofs(P, hi); tower(P, hi)
  return [
    { part: P.st, material: finish('sandstone', 0xcfc4ad) },
    { part: P.ro, material: finish('rough-sandstone', 0xa0937b) },
    { part: P.dk, material: finish('dark-stone', 0x4f4b48) },
    { part: P.sl, material: finish('slate', 0x494c53) },
    { part: P.gl, material: { ...PALETTE.window, color: 0x56646b } },
    { part: P.au, material: finish('gold', 0xe8bf5a, 0.25, 1) },
  ]
}

if (import.meta.main) {
  const only = process.env.ONLY, draft = !!process.env.DRAFT
  for (const [hi, file, maxTris, maxBytes] of [[false, `${ID}.glb`, 6400, 239.5e3], [true, `${ID}.detail.glb`, 37500, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.2 : 0.3), b0 = writeGlb(ID, parts).length
    if (!draft) closeUp(parts, roomFor(n(), maxTris, b0, maxBytes))
    const glb = writeGlb(ID, parts, { license: 'CC0-1.0' } as never); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'drawn,', gone, 'hidden ones out )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
