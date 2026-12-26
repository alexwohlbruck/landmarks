/**
 * Hohenzollernbrücke, Köln (1907-11, rebuilt 1948/59, north bridge 1989) - procedural, CC0-1.0, no textures.
 * bun generators/cologne-hohenzollernbruecke.ts
 *
 * Three steel bridges side by side (south, middle, north), each of three tied, two-hinged truss arches: nine
 * arches on eighteen trusses. Rail decks, both footways, love-lock fences, the two river piers, the abutments,
 * the surviving bridgehead masonry on both banks and the four Hohenzollern horsemen.
 * Writes the low model and models/cologne-hohenzollernbruecke.detail.glb.
 *
 * Frame: x along the bridge (east), y across (north), z up, metres. Anchor 6.96570, 50.94144, bearing 0.25
 * (OSM axis). z = 0 is the drawn Rhine (39.15 m a.s.l.). Feet on land run
 * down to the map's own terrain (WEST, EAST: Mapterhorn every 3 m), so the model keeps the terrain as it is.
 *
 * Published: spans 118.88 / 167.75 / 122.56 m, 409.19 m a train, six tracks, 3.5 m north footway, two-hinged
 *   truss arch with tie (de.wikipedia.org/wiki/Hohenzollernbrücke_(Köln)). The rise is not published.
 * Measured, Geobasis NRW (dl-de/zero-2-0), DOM https://www.wcs.nrw.de/geobasis/wcs_nw_dom, bare earth
 *   https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, orthophoto https://www.wms.nrw.de/geobasis/wms_nw_dop:
 *   top chords (parabolas, within 0.3 m of the DOM: crests 44.85 mid, 35.45 sides, 23.0-23.4 at the portals), the six truss
 *   lines, end frames (which give the published spans to 0.1 m), 16 + 22 + 16 panels, wind bracing X in every
 *   panel, footways 15.5, track beds 15.05 / 15.2, pier plan, plinths and statue tops 24.75-25.55, parapets 16.2.
 *   The DOM lies 0.14 degrees off the OSM axis (0.5 m at the ends); OSM's axis is kept.
 * OSM: outline way/268130024 and its three bridge parts, statues node/1051286498, node/3656972154,
 *   node/3656972156, way/375760757. OSM's piers (way/823881793, way/823881794) lie 1 m off the
 *   orthophoto, which is followed.
 * Photos (Wikimedia Commons):
 *   Kurt-Rossa-Platz, Köln, mit Blick auf die Hohenzollernbrücke-2600 (Raimond Spekking, CC BY-SA 4.0): web, paint, piers
 *   Hohenzollernbrücke Köln, Südseite, Blick westwärts-2260 (Raimond Spekking, CC BY-SA 4.0): footway, locks, pier stone
 *   Norbert-Burger-Platz, Köln-2582 (Raimond Spekking, CC BY-SA 4.0): east portal with its arch, Wilhelm I
 *   Hohenzollernbrücke Köln von oben - rechtes Rheinufer (Raimond Spekking, CC BY-SA 4.0): east head from above
 *   Hohenzollernbrücke Köln, Rhein - Luftaufnahme-0122; Rechtsrheinische Gleise ... Luftaufnahme-0098 (Raimond Spekking, CC BY-SA 4.0)
 *   Köln, Hohenzollernbrücke -- 2014 -- 1809 and 1890; Köln, Reiterstandbild -Wilhelm I.- 1868, -Wilhelm II.- 1802 (Dietmar Rabich, CC BY-SA 4.0)
 *   GER Köln, Konrad-Adenauer-Ufer, Aussicht 0001 (-wuppertaler, CC BY 4.0): north side
 *   Hohenzollernbrücke. Kaiser Friedrich III. (nördliche linksrheinische Rampe) (Old Pionear, CC BY-SA 4.0)
 *   Friedrich Wilhelm IV. von Preußen - Statue an der Hohenzollernbrücke Köln (Raimond Spekking, CC BY-SA 4.0)
 *   Night: Cologne Cathedral and Hohenzollern Bridge at blue hour (Sandeepdattaraju, CC BY-SA 4.0);
 *   Hohenzollernbrücke mit Widerlagern und Reiterdenkmälern (EduardHert, CC BY-SA 3.0).
 *
 * Estimated: lower chord heights (38.9 and 30.4 at the crowns, from the side photos), deck depth, bearings,
 *   lamp spacing, the horses' exact limbs. Members are drawn at about their real size, the wind bracing a little thicker.
 * Simplified: the lower wind bracing has half its crosses, railings are rails on posts, the locks are one muted
 *   band that shares its colour with the track beds. The low model has every second panel point.
 * Left out: overhead wires, signals, the climbing wall, the stairs north-west (outside the outline), the river
 *   sculpture "Der Balanceur", the coats of arms on the plinths.
 */
import { Part, cross, len, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { band, bead, face, groundAt, stations, type GroundGrid } from './bridge-kit'
import { closeUp, roomFor } from './close-backs'

const plus = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const times = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const unit = (a: V3): V3 => times(a, 1 / (len(a) || 1))
const UP: V3 = [0, 0, 1]

/** A straight member of four flat faces: `w` across, `h` along `up`; its ends open unless `caps`. */
function bar(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = UP, caps = false) {
  const t = unit(sub(b, a)), s = unit(cross(t, up)), u = cross(s, t)
  const at = (c: V3, i: number, j: number) => plus(c, plus(times(s, (i * w) / 2), times(u, (j * h) / 2)))
  const A = [at(a, -1, -1), at(a, 1, -1), at(a, 1, 1), at(a, -1, 1)], B = [at(b, -1, -1), at(b, 1, -1), at(b, 1, 1), at(b, -1, 1)]
  const n = [times(u, -1), s, u, times(s, -1)]
  for (let i = 0; i < 4; i++) face(p, A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i], n[i])
  if (caps) { face(p, A[0], A[1], A[2], A[3], times(t, -1)); face(p, B[0], B[1], B[2], B[3], t) }
}
/** A three-sided member, for the low model. */
function rod3(p: Part, a: V3, b: V3, r: number, first: V3) {
  const t = unit(sub(b, a)), s = unit(cross(t, first)), u = cross(s, t)
  const n = [0, 1, 2].map((k) => { const g = (k * 2 * Math.PI) / 3 + Math.PI / 6; return plus(times(s, Math.cos(g)), times(u, Math.sin(g))) })
  for (let i = 0; i < 3; i++) { const j = (i + 1) % 3
    const q = [[a, i], [b, i], [b, j], [a, j]] as [V3, number][], v = q.map(([c, k]) => plus(c, times(n[k], r)))
    p.tri(v[0], v[1], v[2], undefined, undefined, undefined, [n[i], n[i], n[j]]); p.tri(v[0], v[2], v[3], undefined, undefined, undefined, [n[i], n[j], n[j]]) }
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = true) {
  const c = (x: number, y: number, z: number): V3 => [x, y, z]
  face(p, c(x0, y0, z0), c(x1, y0, z0), c(x1, y0, z1), c(x0, y0, z1), [0, -1, 0]); face(p, c(x0, y1, z0), c(x1, y1, z0), c(x1, y1, z1), c(x0, y1, z1), [0, 1, 0])
  face(p, c(x0, y0, z0), c(x0, y1, z0), c(x0, y1, z1), c(x0, y0, z1), [-1, 0, 0]); face(p, c(x1, y0, z0), c(x1, y1, z0), c(x1, y1, z1), c(x1, y0, z1), [1, 0, 0])
  face(p, c(x0, y0, z1), c(x1, y0, z1), c(x1, y1, z1), c(x0, y1, z1), UP)
  if (bottom) face(p, c(x0, y0, z0), c(x1, y0, z0), c(x1, y1, z0), c(x0, y1, z0), [0, 0, -1])
}
/** A chord in the plane y = yc through [x, z] points, `d` deep and `w` wide, its ends closed. */
function chord(p: Part, pts: [number, number][], yc: number, w: number, d: number) {
  const y0 = yc - w / 2, y1 = yc + w / 2, q = (x: number, y: number, z: number): V3 => [x, y, z]
  const at = (i: number): V3 => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; return unit([a[1] - b[1], 0, b[0] - a[0]]) }
  for (let i = 0; i + 1 < pts.length; i++) {
    const [[xa, za], [xb, zb]] = [pts[i], pts[i + 1]], u = at(i), v = at(i + 1)
    for (const k of [1, -1]) { // the arch's own curve in the normals, so its back shades smoothly
      const c = [q(xa, y0, za + (k * d) / 2), q(xb, y0, zb + (k * d) / 2), q(xb, y1, zb + (k * d) / 2), q(xa, y1, za + (k * d) / 2)], n = [u, v, v, u].map((m) => times(m, k))
      for (const t of k > 0 ? [[0, 1, 2], [0, 2, 3]] : [[0, 2, 1], [0, 3, 2]]) p.tri(c[t[0]], c[t[1]], c[t[2]], undefined, undefined, undefined, [n[t[0]], n[t[1]], n[t[2]]])
    }
    for (const [y, s] of [[y0, -1], [y1, 1]]) face(p, q(xa, y, za - d / 2), q(xb, y, zb - d / 2), q(xb, y, zb + d / 2), q(xa, y, za + d / 2), [0, s, 0])
  }
  for (const [e, s] of [[pts[0], -1], [pts[pts.length - 1], 1]] as [[number, number], number][])
    face(p, [e[0], y0, e[1] - d / 2], [e[0], y1, e[1] - d / 2], [e[0], y1, e[1] + d / 2], [e[0], y0, e[1] + d / 2], [s, 0, 0])
}
/** A smooth closed limb: elliptical rings [side, other] about a path, for the horsemen. */
function limb(p: Part, path: V3[], radii: (number | [number, number])[], sides: number) {
  const rings = path.map((c, i) => {
    const t = unit(sub(path[Math.min(i + 1, path.length - 1)], path[Math.max(i - 1, 0)])), h: V3 = Math.abs(t[1]) > 0.8 ? [1, 0, 0] : [0, 1, 0]
    const v = unit(cross(t, h)), s = cross(v, t), r = radii[i], [rs, rv] = typeof r === 'number' ? [r, r] : r
    return Array.from({ length: sides }, (_, k) => { const g = ((k + 0.5) * 2 * Math.PI) / sides, c0 = Math.cos(g), s0 = Math.sin(g)
      return { p: plus(c, plus(times(s, c0 * rs), times(v, s0 * rv))), n: unit(plus(times(s, c0 / rs), times(v, s0 / rv))) } })
  })
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < sides; k++) {
    const j = (k + 1) % sides, [a, b, c, d] = [rings[i][k], rings[i + 1][k], rings[i + 1][j], rings[i][j]]
    p.tri(a.p, b.p, c.p, undefined, undefined, undefined, [a.n, b.n, c.n]); p.tri(a.p, c.p, d.p, undefined, undefined, undefined, [a.n, c.n, d.n])
  }
  for (const [r, n] of [[rings[0], unit(sub(path[0], path[1]))], [rings[rings.length - 1], unit(sub(path[path.length - 1], path[path.length - 2]))]] as [typeof rings[0], V3][])
    for (let k = 1; k + 1 < sides; k++) p.tri(r[0].p, r[k].p, r[k + 1].p, undefined, undefined, undefined, [n, n, n])
}

// ---- The arches ---------------------------------------------------------------
type Span = { x0: number; x1: number; n: number; crest: number; end: number; low: number }
const SPANS: Span[] = [
  { x0: -206.2, x1: -87.32, n: 16, crest: 35.45, end: 23.0, low: 30.4 },
  { x0: -85.2, x1: 82.55, n: 22, crest: 44.85, end: 23.4, low: 38.9 },
  { x0: 84.74, x1: 207.3, n: 16, crest: 35.45, end: 23.0, low: 30.4 },
]
const BRIDGES: [number, number][] = [[-15.95, -7.0], [-4.95, 4.2], [6.3, 15.75]] // truss lines, south to north
const BED = [15.05, 15.05, 15.2]
const X0 = -207.5, X1 = 208.2, DECK0 = -206.7, DECK1 = 207.5, SOUTH = -20.4, NORTH = 20.3
const WALK = 15.5, UNDER = 12.7
const CW = 0.85, CD = 0.95, SPRING = 15.3
const parab = (s: Span, a: number, b: number) => (x: number) => { const m = (s.x0 + s.x1) / 2, h = (s.x1 - s.x0) / 2; return b - (b - a) * ((x - m) / h) ** 2 }
/** Centre lines of the chords; the surveyed heights are the top chord's upper face. */
const upper = (s: Span) => { const f = parab(s, s.end, s.crest); return (x: number) => f(x) - CD / 2 }
const lower = (s: Span) => parab(s, SPRING, s.low)

type Layer = { steel: Part; stone: Part; path: Part; patina: Part; track: Part; lamp: Part }
const layer = (): Layer => ({ steel: new Part(), stone: new Part(), path: new Part(), patina: new Part(), track: new Part(), lamp: new Part() })

function arches(L: Layer, fine: boolean) {
  const p = L.steel
  for (const s of SPANS) {
    const xs = stations(s.x0, s.x1, (s.x1 - s.x0) / (fine ? s.n : s.n / 2) + 1e-6), n = xs.length - 1, up = upper(s), lo = lower(s)
    for (const [bi, [ya, yb]] of BRIDGES.entries()) {
      for (const y of [ya, yb]) {
        const outer = Math.abs(y) > 15, w = fine ? CW : 1.05 // the low arches a little bolder, to read from afar
        if (fine || outer) { chord(p, xs.map((x) => [x, up(x)]), y, w, w + 0.1); chord(p, xs.map((x) => [x, lo(x)]), y, w, w + 0.1) }
        else for (const f of [up, lo]) for (let i = 0; i < n; i++) rod3(p, [xs[i], y, f(xs[i])], [xs[i + 1], y, f(xs[i + 1])], 0.66, [0, 1, 0])
        for (let i = 1; i < n; i++) {
          const a: V3 = [xs[i], y, 14.6], b: V3 = [xs[i], y, up(xs[i])]
          if (fine) bar(p, a, b, 0.6, 0.55, [1, 0, 0]); else rod3(p, a, b, 0.44, [1, 0, 0])
        }
        if (fine || outer) for (let i = 0; i < n; i++) { // the diagonals lean to the abutments, from the outer upper to the inner lower node
          const [o, q] = i < n / 2 ? [i, i + 1] : [i + 1, i], a: V3 = [xs[o], y, up(xs[o])], b: V3 = [xs[q], y, lo(xs[q])]
          if (fine) bar(p, a, b, 0.5, 0.55, [0, 0, 1]); else rod3(p, a, b, 0.42, [0, 1, 0])
        }
      }
      // wind bracing between the two trusses: a cross in every panel of the top chords, struts, lighter crosses below
      for (let i = 0; i < n; i++) {
        const A = (y: number, x: number): V3 => [x, y, up(x)], B = (y: number, x: number): V3 => [x, y, lo(x)]
        if (fine) {
          bar(p, A(ya, xs[i]), A(yb, xs[i + 1]), 0.32, 0.34); bar(p, A(yb, xs[i]), A(ya, xs[i + 1]), 0.3, 0.32)
          if (i && i % 2 === 0) bar(p, A(ya, xs[i]), A(yb, xs[i]), 0.34, 0.4)
          if (i % 2 === 0 && Math.min(lo(xs[i]), lo(xs[i + 1])) > 22.5) { bar(p, B(ya, xs[i]), B(yb, xs[i + 1]), 0.3, 0.3); bar(p, B(yb, xs[i]), B(ya, xs[i + 1]), 0.28, 0.28) }
        } else rod3(p, A(i % 2 ? ya : yb, xs[i]), A(i % 2 ? yb : ya, xs[i + 1]), 0.32, UP)
      }
      // the portal at each end: posts, a deep beam and knees; the south-east one has an arched truss instead
      for (const [k, x] of [s.x0, s.x1].entries()) {
        const top = s.end, out = k ? 1 : -1, xi = x - out * 0.1
        if (!fine) { // posts of three sides, and one beam over each pier for the two spans that meet there
          for (const y of [ya, yb]) rod3(p, [xi, y, Math.abs(x) > 200 ? 14.7 : 12.9], [xi, y, top - 0.1], 0.68, [1, 0, 0])
          const far = s === SPANS[0] ? k === 1 : s === SPANS[1] && k === 1
          if (far) box(p, x - 0.8, x + 3.0, ya - 0.7, yb + 0.7, top - 2.2, 23.42); else if (s !== SPANS[1] && x * out > 100) box(p, xi - 0.7, xi + 0.7, ya - 0.7, yb + 0.7, top - 2.2, top)
          continue
        }
        for (const y of [ya, yb]) box(p, xi - 0.55, xi + 0.55, y - 0.45, y + 0.45, Math.abs(x) > 200 ? 14.7 : 12.9, top)
        const y0 = ya + 0.4, y1 = yb - 0.4, w = y1 - y0
        if (bi === 0 && k === 1 && s === SPANS[2]) {
          bar(p, [xi, y0, top - 0.3], [xi, y1, top - 0.3], 0.6, 0.6)
          const r = w / 2, arc = Array.from({ length: 13 }, (_, i) => { const g = Math.PI * (1 - i / 12); return [y0 + r + r * Math.cos(g), top - 1.5 - r * 0.8 + r * 0.8 * Math.sin(g)] })
          for (let i = 0; i < 12; i++) bar(p, [xi, arc[i][0], arc[i][1]], [xi, arc[i + 1][0], arc[i + 1][1]], 0.6, 0.4, UP, true)
          for (const i of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) bar(p, [xi, arc[i][0], arc[i][1]], [xi, y0 + (w * i) / 12, top - 0.4], 0.24, 0.24, [1, 0, 0], true)
        } else {
          box(p, xi - 0.3, xi + 0.3, y0, y1, top - 2.2, top)
          for (const [y, d] of [[y0, 1], [y1, -1]]) { // knees: triangular plates 0.3 m thick
            const q = (x: number): V3[] => [[x, y, top - 2.2], [x, y + d * 1.5, top - 2.2], [x, y, top - 5]]
            const [f, g] = [q(xi - 0.15), q(xi + 0.15)]
            const tri = (v: V3[], m: V3) => p.tri(v[0], v[1], v[2], undefined, undefined, undefined, [m, m, m])
            tri(f, [-1, 0, 0]); tri(g, [1, 0, 0]); face(p, f[1], g[1], g[2], f[2], unit([0, d, -0.54]))
          }
          if (bi === 2 && (s === SPANS[0]) !== !!k) { // the maintenance gangway on the north bridge's outer portals
            box(p, out > 0 ? xi - 0.3 : xi - 1.25, out > 0 ? xi + 1.25 : xi + 0.3, ya, yb, top, top + 0.25)
            for (const z of [0.75, 1.3]) bar(p, [xi + out * 1.1, ya, top + z], [xi + out * 1.1, yb, top + z], 0.12, 0.12, UP, true)
            for (const y of stations(ya + 0.1, yb - 0.1, 2.4)) bar(p, [xi + out * 1.1, y, top + 0.2], [xi + out * 1.1, y, top + 1.3], 0.14, 0.14, [1, 0, 0])
            for (const y of [ya + 0.7, yb - 0.7]) box(p, xi - 0.3, xi + 0.4, y - 0.5, y + 0.5, top + 0.25, top + 1.5)
          }
        }
      }
    }
  }
}

// ---- Decks, footways, fences ----------------------------------------------------
const PIERS = [-86.3, 83.65]
function decks(L: Layer, fine: boolean) {
  const p = L.steel
  for (const [i, [ya, yb]] of BRIDGES.entries()) {
    const a = ya - 0.5, b = yb + 0.5, z = BED[i]
    if (!fine) { box(p, DECK0 - 0.3, DECK1 + 0.3, a, b, UNDER, z - 0.12); box(L.track, DECK0 - 0.1, DECK1 + 0.1, a + 0.95, b - 0.95, z - 0.4, z); continue }
    box(p, DECK0 - 0.3, DECK1 + 0.3, a, b, 14.1, z - 0.12)
    box(L.track, DECK0 - 0.1, DECK1 + 0.1, a + 0.95, b - 0.95, z - 0.4, z)
    for (const y of [ya, yb]) box(p, DECK0 - 0.3, DECK1 + 0.3, y - 0.3, y + 0.3, UNDER, 14.3)
    for (const t of [-2.0, 2.0]) for (const r of [-0.72, 0.72]) box(p, DECK0 - 0.3, DECK1 + 0.3, (ya + yb) / 2 + t + r - 0.09, (ya + yb) / 2 + t + r + 0.09, z - 0.1, z + 0.16)
  }
  // footways: a slab with a steel edge, carried on brackets from the outer girders
  for (const [out, inn, s] of [[SOUTH, -16.35, -1], [NORTH, 16.15, 1]]) {
    const [y0, y1] = s < 0 ? [out + 0.18, inn] : [inn, out - 0.18]
    box(L.path, X0, X1, y0, y1, WALK - 0.25, WALK)
    const e = [out, out - s * 0.2].sort((u, v) => u - v)
    box(p, DECK0 - 0.3, DECK1 + 0.3, e[0], e[1], WALK - 0.75, WALK + 0.1)
    // love-lock fence between footway and tracks
    const f = inn + s * 0.3
    box(L.track, DECK0 - 0.1, DECK1 + 0.1, f - 0.12, f + 0.12, WALK - 0.02, WALK + 1.4)
    if (!fine) continue
    box(p, DECK0 - 0.1, DECK1 + 0.1, f - 0.2, f + 0.2, WALK + 1.4, WALK + 1.52)
    box(p, DECK0 - 0.3, DECK1 + 0.3, out - s * 2.3 - 0.15, out - s * 2.3 + 0.15, WALK - 0.8, WALK - 0.2)
    const r = out - s * 0.1
    for (const z of [0.45, 0.8]) box(p, DECK0 - 0.3, DECK1 + 0.3, r - 0.05, r + 0.05, WALK + z - 0.05, WALK + z + 0.05)
    box(p, DECK0 - 0.3, DECK1 + 0.3, r - 0.1, r + 0.1, WALK + 1.12, WALK + 1.24)
  }
  for (const s of SPANS) {
    const xs = stations(s.x0, s.x1, (s.x1 - s.x0) / s.n + 1e-6)
    for (const [i, x] of xs.entries()) {
      if (fine && i && i < s.n) {
        for (const [ya, yb] of BRIDGES) { face(p, [x - 0.2, ya, 13.1], [x + 0.2, ya, 13.1], [x + 0.2, yb, 13.1], [x - 0.2, yb, 13.1], [0, 0, -1]); for (const d of [-1, 1]) face(p, [x + d * 0.2, ya, 13.1], [x + d * 0.2, yb, 13.1], [x + d * 0.2, yb, 14.2], [x + d * 0.2, ya, 14.2], [d, 0, 0]) }
        for (const [y, out] of [[-16.25, SOUTH + 0.15], [16.05, NORTH - 0.15]]) { // tapered brackets
          const q = (dx: number): V3[] => [[x + dx, y, 13.2], [x + dx, out, 14.8], [x + dx, out, 15.27], [x + dx, y, 15.27]]
          const [f, g] = [q(-0.15), q(0.15)]
          face(p, f[0], f[1], f[2], f[3], [-1, 0, 0]); face(p, g[0], g[1], g[2], g[3], [1, 0, 0])
          face(p, f[0], g[0], g[1], f[1], unit([0, Math.sign(y) * 0.38, -1]))
        }
      }
      if (fine && i < s.n) for (const [y, dy] of [[SOUTH + 0.1, 0], [NORTH - 0.1, 0]]) for (const h of [0, 0.5]) {
        const xp = x + h * (xs[1] - xs[0]); rod3(p, [xp, y + dy, WALK - 0.02], [xp, y + dy, WALK + 1.15], 0.11, [1, 0, 0])
      }
      if (i % 2 === 0 && i && i < s.n && (fine || i % 4 === 0)) for (const [y, o] of [[-16.2, -1], [16.0, 1]]) { // lamps on arms from the hangers
        const h: V3 = [x, y + o * 1.7, WALK + 4]
        if (fine) { bar(p, [x, y, WALK + 4.25], [x, y + o * 1.9, WALK + 4.25], 0.12, 0.12, UP, true); bead(L.lamp, h, 0.32) } else bead(L.lamp, [x, y + o * 0.9, WALK + 4], 0.9, true)
      }
    }
  }
}

// ---- Masonry --------------------------------------------------------------------
const WEST: GroundGrid = { x0: -246, y0: -48, step: 3, z: [
  [7.4, 7.3, 7.3, 6.7, 6.1, 6.0, 6.0, 6.0, 5.9, 5.9, 6.0, 5.6, 4.8, 4.5, 4.4, 4.3, 4.1, 3.5],
  [7.4, 7.3, 7.2, 6.6, 6.3, 6.1, 6.0, 6.0, 6.0, 5.9, 5.9, 5.4, 5.0, 4.7, 4.5, 4.3, 4.1, 3.9],
  [7.4, 7.3, 7.2, 8.8, 9.7, 9.7, 9.9, 10.3, 11.0, 10.3, 10.9, 9.8, 10.9, 10.8, 9.7, 4.5, 4.1, 3.7],
  [7.4, 7.4, 7.4, 13.1, 15.1, 15.7, 15.6, 15.7, 15.8, 15.6, 15.7, 15.7, 15.8, 15.8, 15.4, 4.6, 4.2, 3.7],
  [7.5, 7.4, 7.6, 14.7, 15.9, 15.8, 15.8, 15.7, 15.7, 15.7, 15.7, 15.7, 15.7, 15.7, 15.4, 4.6, 4.2, 3.8],
  [9.7, 9.9, 10.3, 15.3, 15.9, 15.8, 15.7, 15.7, 15.7, 15.6, 15.7, 15.7, 15.7, 15.4, 11.1, 4.4, 4.2, 3.7],
  [15.5, 15.7, 15.8, 15.9, 15.9, 15.8, 15.7, 15.6, 15.6, 15.6, 15.6, 15.6, 15.6, 14.2, 6.5, 4.3, 4.2, 3.9],
  [15.9, 15.9, 15.9, 15.9, 15.8, 15.8, 15.7, 15.6, 15.6, 15.5, 15.5, 15.5, 15.5, 13.9, 6.2, 4.3, 4.2, 3.9],
  [15.9, 15.9, 15.9, 15.9, 15.8, 15.8, 15.7, 15.7, 15.6, 15.5, 15.5, 15.5, 15.5, 13.8, 6.4, 4.3, 4.1, 3.9],
  [15.9, 15.9, 15.9, 15.9, 15.9, 15.8, 15.7, 15.7, 15.6, 15.5, 15.5, 15.4, 15.4, 14.1, 6.9, 4.2, 3.6, 2.6],
  [15.9, 15.9, 15.9, 15.8, 15.7, 15.7, 15.6, 15.6, 15.5, 15.5, 15.5, 15.4, 15.4, 13.7, 6.8, 3.8, 2.5, 1.2],
  [15.2, 15.2, 15.3, 15.3, 15.2, 15.2, 15.2, 15.1, 15.1, 15.1, 15.2, 15.1, 15.2, 13.0, 6.6, 3.5, 2.2, 0.9],
  [15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 14.9, 15.0, 14.9, 13.5, 7.0, 3.6, 2.2, 0.9],
  [15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 14.9, 14.0, 7.4, 3.6, 2.3, 1.0],
  [15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.1, 15.1, 14.1, 7.6, 3.6, 2.3, 1.0],
  [15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 14.3, 7.8, 3.7, 2.3, 1.0],
  [15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.1, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 14.2, 8.0, 3.7, 2.4, 1.0],
  [15.0, 15.0, 15.1, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 14.6, 8.5, 3.8, 2.4, 1.1],
  [15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 14.6, 8.8, 3.8, 2.5, 1.1],
  [15.2, 15.1, 15.1, 15.2, 15.2, 15.1, 15.2, 15.2, 15.1, 15.1, 15.1, 15.2, 15.1, 14.8, 8.9, 3.8, 2.5, 1.2],
  [15.2, 15.2, 15.3, 15.2, 15.3, 15.3, 15.2, 15.3, 15.3, 15.2, 15.2, 15.2, 15.2, 14.7, 8.9, 3.9, 2.5, 1.2],
  [15.4, 15.4, 15.4, 15.4, 15.3, 15.3, 15.2, 15.2, 15.2, 15.1, 15.1, 15.2, 15.1, 14.8, 9.2, 4.1, 2.9, 1.6],
  [15.4, 15.3, 15.3, 15.2, 15.1, 15.1, 15.0, 14.9, 14.9, 14.9, 15.0, 15.2, 15.2, 15.0, 9.4, 4.4, 3.8, 2.2],
  [15.0, 15.0, 15.0, 14.9, 15.0, 14.9, 14.9, 14.9, 14.9, 14.9, 14.9, 15.0, 15.4, 15.4, 13.0, 4.8, 4.1, 3.2],
  [12.2, 12.3, 13.3, 13.3, 13.5, 12.5, 12.0, 11.2, 10.4, 11.2, 13.5, 14.2, 15.3, 15.4, 14.6, 4.9, 4.1, 3.8],
  [3.4, 3.3, 4.7, 5.9, 5.0, 2.3, 2.3, 2.1, 1.9, 3.1, 5.5, 9.0, 15.2, 15.2, 14.6, 4.9, 4.1, 4.0],
  [3.3, 3.3, 4.4, 4.8, 4.1, 2.2, 2.1, 2.1, 2.0, 3.1, 4.9, 5.8, 8.7, 9.0, 6.8, 4.4, 4.1, 3.9],
  [3.5, 3.5, 4.4, 4.8, 4.3, 2.4, 2.4, 2.3, 2.2, 3.0, 4.8, 4.9, 4.9, 4.8, 4.4, 4.3, 4.1, 3.9],
] }
const EAST: GroundGrid = { x0: 195, y0: -48, step: 3, z: [
  [6.1, 6.4, 6.4, 6.7, 8.5, 8.6, 9.1, 10.4, 11.2, 12.0, 13.3, 13.8, 13.9, 13.6, 6.6, 6.4],
  [6.1, 6.4, 6.4, 6.8, 8.8, 9.1, 9.2, 10.5, 11.3, 12.0, 13.3, 13.8, 13.9, 13.9, 7.0, 6.4],
  [6.1, 6.4, 6.4, 10.2, 13.8, 14.4, 13.1, 13.3, 13.3, 14.0, 14.1, 14.0, 14.1, 14.1, 7.3, 6.4],
  [6.0, 6.4, 6.4, 11.1, 15.4, 15.4, 15.3, 15.2, 15.0, 15.0, 14.8, 14.7, 14.8, 14.7, 7.7, 6.4],
  [6.0, 6.4, 6.4, 10.9, 15.2, 15.4, 15.3, 15.1, 15.0, 14.9, 14.8, 14.7, 14.7, 14.7, 10.1, 8.6],
  [6.1, 6.4, 6.4, 6.9, 11.9, 15.3, 15.3, 15.1, 15.0, 14.9, 14.8, 14.7, 14.6, 14.6, 14.6, 14.5],
  [6.0, 6.4, 6.4, 6.9, 11.7, 15.3, 15.2, 15.1, 15.0, 14.8, 14.7, 14.7, 14.6, 14.6, 14.5, 14.5],
  [6.0, 6.4, 6.4, 7.4, 13.4, 15.4, 15.3, 15.2, 15.0, 14.9, 14.8, 14.8, 14.7, 14.7, 14.6, 14.5],
  [6.0, 6.4, 6.5, 7.4, 13.5, 15.4, 15.3, 15.2, 15.1, 14.9, 14.8, 14.7, 14.7, 14.6, 14.6, 14.5],
  [5.8, 7.3, 8.0, 9.5, 14.0, 15.4, 15.4, 15.2, 15.1, 14.9, 14.8, 14.7, 14.6, 14.6, 14.5, 14.5],
  [6.1, 7.9, 9.6, 11.2, 14.2, 15.4, 15.4, 15.2, 15.1, 15.0, 14.9, 14.9, 14.8, 14.7, 14.7, 14.6],
  [6.4, 8.3, 10.2, 12.0, 14.1, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0],
  [6.8, 8.7, 10.6, 12.5, 14.3, 14.9, 15.0, 14.9, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 15.0, 14.9],
  [7.0, 8.9, 10.8, 12.6, 14.4, 15.0, 14.9, 14.9, 15.0, 14.9, 14.9, 15.0, 14.9, 14.9, 15.0, 14.9],
  [6.9, 8.8, 10.8, 12.7, 14.5, 15.0, 15.0, 15.0, 14.9, 14.8, 14.9, 14.9, 14.9, 14.9, 14.9, 14.9],
  [6.8, 8.7, 10.7, 12.7, 14.6, 15.0, 15.0, 15.0, 15.0, 14.9, 14.9, 14.9, 14.9, 14.9, 14.9, 14.9],
  [6.6, 8.6, 10.6, 12.7, 14.6, 15.0, 15.0, 15.0, 14.9, 14.9, 14.9, 14.9, 15.0, 15.0, 14.9, 14.9],
  [6.4, 8.5, 10.6, 12.8, 14.7, 15.0, 15.1, 15.1, 15.0, 15.0, 14.9, 14.9, 15.0, 15.0, 15.0, 14.9],
  [6.2, 8.4, 10.6, 12.7, 14.7, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1],
  [6.0, 8.2, 10.4, 12.6, 14.7, 15.2, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1],
  [5.3, 7.5, 9.7, 12.0, 14.5, 15.2, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1, 15.1],
  [4.8, 6.7, 8.8, 10.6, 14.1, 15.2, 15.3, 15.3, 15.3, 15.3, 15.3, 15.3, 15.3, 15.3, 15.2, 15.2],
  [5.9, 6.4, 7.0, 8.5, 14.0, 15.4, 15.4, 15.4, 15.4, 15.4, 15.4, 15.0, 14.7, 14.5, 14.3, 14.2],
  [6.1, 6.4, 6.5, 7.2, 10.8, 12.2, 12.0, 12.2, 11.5, 10.3, 11.3, 10.1, 8.5, 7.2, 6.7, 6.6],
  [5.6, 6.4, 6.5, 6.6, 6.7, 6.8, 6.8, 6.8, 6.8, 6.7, 6.7, 6.6, 6.6, 6.6, 6.6, 6.6],
  [5.2, 6.4, 6.5, 6.6, 6.7, 6.8, 6.8, 6.8, 6.7, 6.7, 6.7, 6.6, 6.6, 6.7, 6.6, 6.7],
] }
const G = (x: number, y: number) => Math.max(0, groundAt(x < 0 ? WEST : EAST, x, y))
/** Every wall and plinth runs down to y = 0 (STYLE.md, Ground), so no foot shows on the coarse map terrain. */
const ground = (_x: number, _y: number) => 0

function piers(L: Layer, fine: boolean) {
  for (const x of PIERS) {
    const plan = (h: number, s: number, n: number): [number, number][] => [[x - h, s], [x - 0.7, s - 4.7], [x + 0.7, s - 4.7], [x + h, s], [x + h, n], [x + 0.7, n + 4.3], [x - 0.7, n + 4.3], [x - h, n]]
    const ring = (h: number, z: number, g = 0): V3[] => plan(h, SOUTH - 0.1 - g, NORTH + 0.1 + g).map(([a, b]) => [a, b, z])
    const rings: V3[][] = [ring(4.75, 0)]
    if (fine) for (let i = 0; i < 6; i++) rings.push(ring(4.75, 1.65 * i + 1.45), ring(4.6, 1.65 * i + 1.55), ring(4.6, 1.65 * i + 1.6), ring(4.75, 1.65 * i + 1.65))
    rings.push(ring(4.75, 10.4), ring(5.0, 10.4, 0.3), ring(5.0, 11.1, 0.3), ring(4.5, 11.3))
    L.stone.loft(rings); L.stone.cap(rings[rings.length - 1], true); L.stone.cap(rings[0], false)
    if (!fine) { box(L.steel, x - 1.7, x + 1.7, -16.2, 16, 11.2, 12.8); continue }
    for (const [a, b] of BRIDGES) for (const y of [a, b]) for (const d of [-1, 1]) {
      box(L.steel, x + d * 1.1 - 0.65, x + d * 1.1 + 0.65, y - 0.7, y + 0.7, 11.2, 11.8); box(L.steel, x + d * 1.1 - 0.4, x + d * 1.1 + 0.4, y - 0.45, y + 0.45, 11.7, 12.9)
    }
    for (const [y, o] of [[SOUTH - 3, -1], [NORTH + 2.7, 1]]) { // the radar booms for the river traffic
      box(L.steel, x - 0.4, x + 0.4, y - 0.4, y + 0.4, 11.2, 11.6); bar(L.steel, [x, y, 11.7], [x, y + o * 8.5, 11.7], 0.26, 0.3, UP, true)
    }
  }
}

/** A masonry wall along plan points, the outside on the right-hand side: both faces down to y = 0, a coping on top. */
function wall(p: Part, line: [number, number][], top: number, fine: boolean, thick = 0.9) {
  const n = line.length, dir = (i: number) => { const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  const off = (i: number, d: number): [number, number] => { // mitred, d to the left
    const a = dir(Math.max(0, i - 1)), b = dir(Math.min(n - 2, i)), na = [-a[1], a[0]], nb = [-b[1], b[0]], k = d / (1 + na[0] * nb[0] + na[1] * nb[1])
    return [line[i][0] + (na[0] + nb[0]) * k, line[i][1] + (na[1] + nb[1]) * k]
  }
  const strip = (d: number, z0: number | null, z1: number, side: number) => {
    for (let i = 0; i + 1 < n; i++) {
      const [a, b] = [off(i, d), off(i + 1, d)], [dx, dy] = dir(i), m: V3 = [dy * side, -dx * side, 0]
      const ts = [0, 1]
      for (let k = 0; k + 1 < ts.length; k++) {
        const P = (t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], u = P(ts[k]), v = P(ts[k + 1])
        const g = (q: number[]) => (z0 === null ? Math.min(ground(q[0], q[1]), z1 - 0.02) : z0)
        face(p, [u[0], u[1], g(u)], [v[0], v[1], g(v)], [v[0], v[1], z1], [u[0], u[1], z1], m)
      }
    }
  }
  const under = (z1: number) => { // the underside, at y = 0
    for (let i = 0; i + 1 < n; i++) {
      const [a, b, c, e] = [off(i, 0), off(i + 1, 0), off(i + 1, thick), off(i, thick)], ts = [0, 1]
      const P = (u: number[], v: number[], t: number): V3 => { const q = [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]; return [q[0], q[1], Math.min(ground(q[0], q[1]), z1 - 0.02)] }
      for (let k = 0; k + 1 < ts.length; k++) face(p, P(a, b, ts[k]), P(a, b, ts[k + 1]), P(e, c, ts[k + 1]), P(e, c, ts[k]), [0, 0, -1])
    }
  }
  const flat = (d0: number, d1: number, z: number, up: number) => { for (let i = 0; i + 1 < n; i++) { const [a, b, c, d] = [off(i, d0), off(i + 1, d0), off(i + 1, d1), off(i, d1)]; face(p, [...a, z], [...b, z], [...c, z], [...d, z], [0, 0, up]) } }
  const ends = (d0: number, d1: number, z0: number | null, z1: number) => { for (const [i, s] of [[0, -1], [n - 1, 1]]) { const [a, b] = [off(i, d0), off(i, d1)], [dx, dy] = dir(Math.min(i, n - 2)), g = (q: number[]) => (z0 === null ? Math.min(ground(q[0], q[1]), z1 - 0.02) : z0); face(p, [...a, g(a)], [...b, g(b)], [...b, z1], [...a, z1], [dx * s, dy * s, 0]) } }
  if (!fine) { strip(0, null, top, 1); strip(thick, null, top, -1); flat(0, thick, top, 1); ends(0, thick, null, top); under(top); return }
  strip(0, null, top - 0.3, 1); strip(thick, null, top - 0.3, -1); ends(0, thick, null, top - 0.3); under(top - 0.3)
  strip(-0.15, top - 0.3, top, 1); strip(thick + 0.1, top - 0.3, top, -1); flat(-0.15, thick + 0.1, top, 1); flat(-0.15, thick + 0.1, top - 0.3, -1); ends(-0.15, thick + 0.1, top - 0.3, top)
  for (let i = 0; i + 1 < n; i++) { // rough courses, standing 8 cm proud above the highest ground along the wall
    const [a, b] = [line[i], line[i + 1]], [dx, dy] = dir(i), m: V3 = [dy, -dx, 0], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (l < 1.5) continue
    const g = Math.max(...stations(0, 1, 0.1).flatMap((t) => [0, 1.5, 3].map((o) => G(a[0] + dx * l * t + m[0] * o, a[1] + dy * l * t + m[1] * o))))
    for (let z = top - 1.35; z > g + 0.3; z -= 1.15) {
      const P = (t: number, d: number, h: number): V3 => [a[0] + dx * t + m[0] * d, a[1] + dy * t + m[1] * d, h], [s, e] = [0.12, l - 0.12]
      face(p, P(s, 0.08, z), P(e, 0.08, z), P(e, 0.08, z + 0.95), P(s, 0.08, z + 0.95), m)
      face(p, P(s, 0, z + 0.95), P(e, 0, z + 0.95), P(e, 0.08, z + 0.95), P(s, 0.08, z + 0.95), UP); face(p, P(s, 0, z), P(e, 0, z), P(e, 0.08, z), P(s, 0.08, z), [0, 0, -1])
      face(p, P(s, 0, z), P(s, 0.08, z), P(s, 0.08, z + 0.95), P(s, 0, z + 0.95), [-dx, -dy, 0]); face(p, P(e, 0, z), P(e, 0.08, z), P(e, 0.08, z + 0.95), P(e, 0, z + 0.95), [dx, dy, 0])
    }
  }
}
/** A closed block down to y = 0. */
function block(p: Part, x0: number, x1: number, y0: number, y1: number, top: number) {
  const xs = [x0, x1], ys = [y0, y1], nx = xs.length - 1, ny = ys.length - 1
  const g = (x: number, y: number): V3 => [x, y, Math.min(ground(x, y), top - 0.05)], t = (x: number, y: number): V3 => [x, y, top]
  for (let i = 0; i < nx; i++) {
    for (const [y, m] of [[y0, -1], [y1, 1]]) face(p, g(xs[i], y), g(xs[i + 1], y), t(xs[i + 1], y), t(xs[i], y), [0, m, 0])
    for (let j = 0; j < ny; j++) face(p, g(xs[i], ys[j]), g(xs[i + 1], ys[j]), g(xs[i + 1], ys[j + 1]), g(xs[i], ys[j + 1]), [0, 0, -1])
  }
  for (let j = 0; j < ny; j++) for (const [x, m] of [[x0, -1], [x1, 1]]) face(p, g(x, ys[j]), g(x, ys[j + 1]), t(x, ys[j + 1]), t(x, ys[j]), [m, 0, 0])
  face(p, t(x0, y0), t(x1, y0), t(x1, y1), t(x0, y1), UP)
}

// The horsemen: centre, plinth top, statue height, facing (1 east, -1 west), and what sets each apart.
type Rider = { x: number; y: number; z: number; h: number; dir: number; plume: 'crest' | 'eagle' | 'fall'; cape: boolean; prop?: 'sword' | 'scroll'; raise: number; lx: number; ly: number }
const RIDERS: Rider[] = [
  { x: -236.7, y: 25.0, z: 19.1, h: 5.65, dir: -1, plume: 'crest', cape: false, prop: 'sword', raise: -1, lx: 3.0, ly: 1.7 },   // Friedrich III. (Tuaillon)
  { x: -236.6, y: -41.1, z: 20.0, h: 5.2, dir: -1, plume: 'eagle', cape: false, raise: 1, lx: 3.0, ly: 1.7 },                     // Wilhelm II. (Tuaillon)
  { x: 229.8, y: 21.2, z: 20.2, h: 5.35, dir: 1, plume: 'fall', cape: true, prop: 'scroll', raise: 1, lx: 2.9, ly: 1.7 },          // Friedrich Wilhelm IV. (Blaeser)
  { x: 219.9, y: -41.3, z: 20.2, h: 5.25, dir: 1, plume: 'fall', cape: true, raise: -1, lx: 2.8, ly: 1.7 },                       // Wilhelm I. (Drake)
]
function rider(L: Layer, r: Rider, fine: boolean) {
  const S = L.stone, p = L.patina
  // plinth: rough courses with sunk joints
  const foot = 15.6
  block(S, r.x - r.lx, r.x + r.lx, r.y - r.ly, r.y + r.ly, foot + 0.02)
  const ring = (d: number, z: number): V3[] => { const [a, b, c] = [r.lx - d, r.ly - d, 0.18]; return ([[-a + c, -b], [a - c, -b], [a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c]] as [number, number][]).map(([u, v]) => [r.x + u, r.y + v, z]) }
  const rings = [ring(0, foot)], N = Math.round((r.z - 0.25 - foot) / 0.75), dz = (r.z - 0.25 - foot) / N
  if (fine) for (let i = 1; i < N; i++) { const z = foot + i * dz; rings.push(ring(0, z - 0.12), ring(0.12, z - 0.05), ring(0.12, z), ring(0, z + 0.06)) }
  rings.push(ring(0, r.z - 0.45), ring(0.25, r.z - 0.25)); S.loft(rings); S.cap(rings[rings.length - 1], true)
  box(p, r.x - r.lx + 0.55, r.x + r.lx - 0.55, r.y - 0.95, r.y + 0.95, r.z - 0.3, r.z)
  const k = r.h / 5.2, at = ([a, b, c]: V3): V3 => [r.x + (a * r.dir) * k, r.y + b * r.dir * k, r.z + c * k]
  const n = fine ? 10 : 4, m = fine ? 7 : 3
  const put = (pts0: V3[], rad0: (number | [number, number])[], sides = m) => { const keep = (_: unknown, i: number) => fine || pts0.length < 4 || i % 2 === 0 || i === pts0.length - 1, pts = pts0.filter(keep), rad = rad0.filter(keep); limb(p, pts.map(at), rad.map((q) => (typeof q === 'number' ? q * k : [q[0] * k, q[1] * k])), sides) }
  put(fine ? [[-1.5, 0, 2.2], [-1.35, 0, 2.28], [-1.05, 0, 2.3], [-0.4, 0, 2.2], [0.35, 0, 2.2], [0.85, 0, 2.32], [1.1, 0, 2.42], [1.25, 0, 2.5]] : [[-1.4, 0, 2.25], [-0.9, 0, 2.28], [0.7, 0, 2.28], [1.2, 0, 2.45]],
    fine ? [0.2, 0.46, 0.6, [0.56, 0.55], [0.56, 0.6], [0.52, 0.62], 0.42, 0.2] : [0.45, 0.68, 0.68, 0.4], n)
  put([[0.8, 0, 2.5], [1.2, 0, 3.0], [1.42, 0, 3.45], [1.5, 0, 3.8]], [[0.36, 0.55], [0.27, 0.42], [0.2, 0.32], [0.16, 0.2]], fine ? 8 : 4)
  put([[1.32, 0, 3.78], [1.62, 0, 3.6], [1.95, 0, 3.2], [2.08, 0, 3.0]], [[0.16, 0.16], [0.2, 0.25], [0.13, 0.16], [0.11, 0.12]], fine ? 8 : 4)
  for (const s of [-1, 1]) {
    if (fine) put([[1.4, s * 0.12, 3.8], [1.42, s * 0.14, 4.08]], [0.08, 0.02], 4)
    const back = s === r.raise ? 0.35 : -0.15 // hind legs, one step apart
    put([[-1.0, s * 0.3, 2.2], [-0.85 + back, s * 0.3, 1.45], [-1.2 + back, s * 0.28, 1.0], [-1.1 + back, s * 0.26, 0.25], [-1.0 + back, s * 0.26, -0.02]], fine ? [[0.26, 0.45], [0.2, 0.25], 0.14, 0.1, 0.17] : [0.42, 0.26, 0.18, 0.15, 0.18])
    put(s === r.raise ? [[0.75, s * 0.28, 2.1], [1.25, s * 0.28, 1.72], [1.42, s * 0.28, 1.65], [1.4, s * 0.28, 1.05], [1.2, s * 0.28, 0.85]] : [[0.75, s * 0.28, 2.1], [0.78, s * 0.28, 1.3], [0.76, s * 0.28, 0.8], [0.76, s * 0.28, 0.2], [0.84, s * 0.28, -0.02]], fine ? [0.3, 0.17, 0.15, 0.1, 0.16] : [0.32, 0.22, 0.2, 0.15, 0.17])
    put([[-0.02, s * 0.28, 2.85], [0.42, s * 0.6, 2.4], [0.2, s * 0.68, 1.75], [0.12, s * 0.7, 1.42], [0.42, s * 0.74, 1.36]], fine ? [0.24, 0.21, 0.15, 0.12, 0.09] : [0.26, 0.24, 0.18, 0.15, 0.1])
    if (!fine) continue
    const prop = s === -1 && r.prop
    put(prop === 'scroll' ? [[-0.05, s * 0.42, 3.72], [-0.2, s * 0.75, 3.3], [0.2, s * 0.95, 3.0]] : prop === 'sword' ? [[-0.05, s * 0.42, 3.72], [-0.25, s * 0.66, 3.25], [0.3, s * 0.55, 3.3]] : [[-0.05, s * 0.42, 3.72], [-0.2, s * 0.6, 3.25], [0.4, s * 0.2, 3.1]], [0.17, 0.15, 0.11])
    if (prop) put(prop === 'scroll' ? [[0.05, s * 0.98, 2.75], [0.35, s * 0.98, 3.3]] : [[0.32, s * 0.55, 3.45], [0.3, s * 0.56, 2.3]], prop === 'scroll' ? [0.09, 0.09] : [0.07, 0.05], 5)
  }
  put([[-1.35, 0, 2.5], [-1.7, 0, 2.2], [-1.85, 0, 1.4], [-1.8, 0, 0.8]], [0.12, 0.17, 0.2, 0.05])
  put([[-0.1, 0, 2.65], [-0.08, 0, 3.05], [-0.05, 0, 3.6], [-0.03, 0, 3.86], [0, 0, 4.0]], [[0.34, 0.34], [0.27, 0.24], [0.42, 0.27], [0.36, 0.2], 0.13], fine ? 9 : 4)
  put([[0, 0, 3.95], [0.04, 0, 4.1], [0.05, 0, 4.3], [0.02, 0, 4.5], [0, 0, 4.62]], [0.12, 0.17, 0.2, 0.2, 0.08], fine ? 8 : 4)
  if (fine) put([[-0.2, 0, 4.36], [0.32, 0, 4.34]], [[0.14, 0.03], [0.1, 0.03]], 6) // helmet brim
  if (r.plume === 'crest') put([[0, 0, 4.58], [0, 0, 4.85], [0, 0, 5.2]], [0.08, 0.2, 0.17])
  if (r.plume === 'fall') put([[0, 0, 4.58], [-0.02, 0, 4.95], [-0.18, 0, 5.18], [-0.34, 0, 4.85], [-0.36, 0, 4.3]], [0.08, 0.13, 0.13, 0.15, 0.06])
  if (r.plume === 'eagle') { put([[0, 0, 4.58], [0, 0, 4.85], [0.05, 0, 5.08]], [0.07, 0.11, 0.05]); for (const s of [-1, 1]) put([[0, s * 0.02, 4.85], [0, s * 0.3, 5.15], [0, s * 0.42, 4.9]], [0.08, 0.09, 0.03], 4) }
  if (r.cape) put([[-0.12, 0, 3.86], [-0.35, 0, 3.4], [-0.6, 0, 2.7], [-0.8, 0, 2.0], [-0.82, 0, 1.75]], [[0.4, 0.14], [0.52, 0.18], [0.66, 0.2], [0.74, 0.16], [0.7, 0.05]], fine ? 10 : 4)
}

function heads(L: Layer, fine: boolean) {
  const S = L.stone
  // abutments: the sill the decks run onto, then two steps down under them, clear of the drawn slope
  block(S, X0, DECK0, SOUTH + 0.1, NORTH - 0.1, 15.12); block(S, DECK1, X1, SOUTH + 0.1, NORTH - 0.1, 15.12)
  block(S, DECK0, -205.2, SOUTH + 0.1, NORTH - 0.1, 14.85); block(S, 205.6, DECK1, SOUTH + 0.1, NORTH - 0.1, 14.85)
  block(S, -205.2, -203.9, SOUTH + 0.1, NORTH - 0.1, 13.0); block(S, 204.2, 205.6, SOUTH + 0.1, NORTH - 0.1, 13.8)
  // the lower step the vanished portal towers stood on, south of the deck (its eastern twin lies under the drawn terrain)
  block(S, -205.2, -203.9, -32.6, SOUTH - 0.05, 11.65)
  const T = 16.25
  wall(S, [[-233.5, -41.0], [-202.6, -41.0], [-202.6, -32.6], [-207.0, -32.6], [-207.0, -20.5]], T, fine)
  wall(S, [[-202.3, 20.5], [-202.3, 29.6]], T, fine)
  wall(S, [[-213, 26.1], [-233.6, 26.1]], T, fine); wall(S, [[-239.8, 26.1], [-250, 26.1]], T, fine)
  wall(S, [[208.5, -20.5], [208.5, -33.2], [204, -33.2], [204, -42.6], [217.1, -42.6]].reverse().map((q) => q) as [number, number][], T, fine)
  block(S, 204.5, 217.0, -42.1, -33.7, T - 0.5) // the paved terrace those walls hold up
  wall(S, [[226.9, 22.2], [204, 22.2], [204, 20.5]].slice().reverse().reverse() as [number, number][], T, fine)
  wall(S, [[240, 22.2], [232.7, 22.2]], T, fine)
  for (const r of RIDERS) rider(L, r, fine)
}

// ---- Night ----------------------------------------------------------------------
// The arches are lit amber from the footways and between the trusses: webs and undersides glow, the outer chords' tops stay
// dark. The horsemen are floodlit, their plinths catch some of it. Piers and deck underside stay dark.
const steelLit = (q: V3, n: V3) => (q[2] < 14.9 ? 0 : (n[2] > 0.6 ? 0.12 : 1) * (1 - 0.35 * Math.min(1, (q[2] - 15) / 30)) * (q[2] > 22.9 && Math.abs(q[1]) > 16.1 && Math.abs(n[1]) > 0.9 ? 0.55 : 1))
const stoneLit = (q: V3, n: V3) => (Math.abs(q[0]) > 212 && q[2] > 15.5 && RIDERS.some((r) => Math.hypot(q[0] - r.x, q[1] - r.y) < 4) ? (n[2] > 0.7 ? 0.2 : 0.45) : 0)
const bronzeLit = (_: V3, n: V3) => (n[2] > 0.7 ? 0.45 : 0.9)

const STEEL = 0x8a9e88
for (const fine of [false, true]) {
  const L = layer()
  arches(L, fine); decks(L, fine); piers(L, fine); heads(L, fine)
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: L.steel, material: { name: 'bridge-steel', color: STEEL, floodlight: steelLit } },
    { part: L.stone, material: { name: 'stone', color: 0xc9b8a2, floodlight: stoneLit } },
    { part: L.path, material: { name: 'path', color: 0xb9b4b0 } },
    { part: L.track, material: { name: 'track-and-locks', color: 0x9e8a7e } },
    { part: L.patina, material: { name: 'patina', color: 0x7fae9c, floodlight: bronzeLit } },
    { part: L.lamp, material: { name: 'lamp', color: STEEL } },
  ]
  const file = `cologne-hohenzollernbruecke${fine ? '.detail' : ''}.glb`, [maxT, maxB] = fine ? [38000, 1460 * 1024] : [7800, 243 * 1024]
  const count = () => list.reduce((n, { part }) => n + part.triangles, 0)
  const own = count(), size = writeGlb('Hohenzollernbrücke', list).length
  const room = roomFor(own, maxT, size, maxB)
  // steel and stone are closed as drawn; there the closing step would lay sheets onto the track, the fences and the terrain
  const added = closeUp(list.filter(({ part }) => part === L.patina), { tris: Math.min(room.tris, fine ? 2500 : 400), bytes: Math.max(0, room.bytes) })
  const glb = writeGlb('Hohenzollernbrücke', list, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at mid-bridge on the water', bearing: 0.25 })
  if (count() > (fine ? 40000 : 6500) || glb.length > (fine ? 1536 : 250) * 1024) throw new Error(`${file}: ${count()} triangles, ${glb.length} bytes`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  console.log(`${file}: ${own} + ${added} triangles, ${(glb.length / 1024).toFixed(0)} KB;`, Object.entries(L).map(([k, v]) => `${k} ${v.triangles}`).join(', '))
}
