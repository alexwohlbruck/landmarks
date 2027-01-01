/**
 * Bundesverwaltungsgericht, Leipzig: the former Reichsgericht on Simsonplatz, 1888-1895
 * (Ludwig Hoffmann with Peter Dybwad). Original procedural geometry, CC0-1.0.
 *
 * Frame: +Y up, -Z north, +X east, metres, origin on the ground at the anchor 12.369778, 51.333122.
 * Modelled with x towards the main front (east) and y along the long axis; the catalog turns it by
 * 345.1 degrees, the long axis of the OSM outline. y = 0 is the street, about 110.2 m above sea level
 * (DGM1); the ground is level round the whole block (2.4-2.9 m in the terrain tiles' own frame).
 * Inside `build` everything stands about the building's own middle and moves by (-0.6, -0.4) at the end.
 *
 * SOURCES
 *   OpenStreetMap contributors (ODbL): relation/10616532 and its parts: outline, courts, portico columns.
 *   GeoSN, DOM1, DGM1, LoD2 and DOP20 (https://www.geodaten.sachsen.de/, DL-DE-BY-2.0): heights of every
 *     roof, cornice, court and stair; the roofs' colours and joints; the forecourt's walls.
 *   https://de.wikipedia.org/wiki/Reichsgerichtsgeb%C3%A4ude and https://www.bverwg.de/gebaeude/virtueller-rundgang:
 *     architects, 68.50 m to the torch, 5.50 m figure "Die Wahrheit", who the north statues are, storey of 2001.
 *   Photos, all on Wikimedia Commons:
 *     front: "Bundesverwaltungsgericht Leipzig Eingang 2013.jpg", Tuxyso, CC BY-SA 3.0 (measured);
 *       "Bundesverwaltungsgericht, Leipzig.jpg", Florian Koppe, CC BY-SA 3.0; "Leipzig - Simsonplatz -
 *       Reichsgericht 05 ies.jpg", Frank Vincentz, CC BY-SA 3.0; "Reichsgerichtsgebauede - Giebelrelief.png",
 *       Polarlys, CC BY 2.5
 *     south-east, south, west: four pictures "Reichsgerichtsgebaeude ... Mitte Mai 2019", Cmuelle8, CC0;
 *       "Leipzig - Beethovenstrasse - Reichsgericht 02 ies.jpg", "Leipzig - Wilhelm-Seyfferth-Strasse -
 *       Reichsgericht 01 ies.jpg" and "02 ies.jpg", Frank Vincentz, CC BY-SA 3.0
 *     north: "Leipzig Reichsgericht aussen Statuen.jpg", Andreas Praefcke, CC BY 3.0; "J29 863 Reichsgericht.jpg"
 *       and "J29 865 Mendelssohnufer, Reichsgericht.jpg", Falk2, CC BY-SA 4.0
 *     above: "Leipzig (Rathausturm, Neues Rathaus)" 23, 27, 30, 31 and 32 ies.jpg, Frank Vincentz, CC BY-SA 3.0
 *     dome: "L03 761 Reichsgericht, Kuppel.jpg", Falk2, CC BY-SA 4.0
 *     court: "Leipzig Reichsgericht Innenhof.jpg", Andreas Praefcke, CC BY 3.0
 *     night: "Federal Administrative Court Leipzig at night 1 (aka).jpg", Andre Karwath, CC BY-SA 2.5
 *
 * MEASURED: outline, courts and portico columns (OSM); cornice 19.4, balustrade 21, crossing 30.2, drum 41.4, dome
 *   profile, lantern, towers, roofs, deck and stairs (DOM1 against photos); windows, doors, gables and
 *   the towers' parts (the square-on photo of the front, camera worked out from the columns).
 * PUBLISHED: 68.50 m to the torch; the figure's 5.50 m.
 * ESTIMATED: depths of recesses and mouldings, sizes of urns, eagles and statues, the forecourt walls' tops,
 *   the oculus and gate on the south front, how far the columns stand before the walls.
 * INVENTED: which way the figures in the small gables and on the pavilions turn; window sizes and count in the courts
 *   (one photo shows part of one court; no photo shows the north court's walls); plant boxes on the terraces.
 * SIMPLER THAN THE BUILDING: the south, north and west middle parts share one build-up; balusters stand wider apart
 *   than the real ones; the forecourt's lowest step and the ramps' feet are 0.36-0.42 m high, because the map's
 *   terrain rises up to 0.4 m there; the wings' cornice has no dentils (they are 0.35 m wide, the budget went to the dome,
 *   the portico and the windows); five rustic courses for about twelve; reliefs have figures, no scenery.
 * LEFT OUT: glazing bars finer than the timber cross, letters on the statues' plinths, lightning rods, handrails,
 *   lamps, planting, the lawn's low rail.
 *
 * No bare metal: the dome, lantern and figure are weathered copper and bronze, green all over, so `metal` stays 0.
 * Night: lit as in the night photo, dome, lantern and figure brightest, then drum, portico and the corners.
 * Wikidata: Q2139484 is the building (OSM's own tag); Q702424 is the court as an institution.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { writeModel } from './london-buckingham-palace'
import { closeBacks } from './close-backs'

const ID = 'leipzig-bundesverwaltungsgericht'
type P2 = [number, number]
type Face = { n: V3; u: V3; P: (s: number, z: number, d?: number) => V3 }
type Hole = { s: number; w: number; z0: number; z1: number; arch?: boolean }
type G = { stone: Part; rust: Part; dark: Part; cop: Part; met: Part; win: Part }

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const arr = <T>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** A convex flat shape turned towards `to`; `lit` lights it as if it faced that way, so small pieces share corners. */
function poly(p: Part, q: V3[], to: V3, lit?: V3) {
  const m = arr(q.length, (i) => cross(sub(q[(i + 1) % q.length], q[i]), sub(q[(i + 2) % q.length], q[i]))).reduce((a, b) => (Math.hypot(...a) > Math.hypot(...b) ? a : b))
  if (Math.hypot(...m) < 1e-9) return
  const f = dot(m, to) < 0, t = unit(f ? [-m[0], -m[1], -m[2]] : m), n = lit ? unit([lit[0] + t[0] * 1e-6, lit[1] + t[1] * 1e-6, lit[2] + t[2] * 1e-6]) : t, o = f ? [...q].reverse() : q
  for (let i = 1; i + 1 < o.length; i++) p.tri(o[0], o[i], o[i + 1], undefined, undefined, undefined, [n, n, n])
}
/**
 * A wall plane `D` from the middle, facing east (0), north (1), west (2) or south (3):
 * s runs to the right as seen from outside, z up, d out of the wall.
 */
function face(k: number, D: number, c = 0): Face {
  const n: V3 = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]][k] as V3, u: V3 = [-n[1], n[0], 0]
  return { n, u, P: (s, z, d = 0) => [u[0] * (s + c) + n[0] * (D + d), u[1] * (s + c) + n[1] * (D + d), z] }
}
const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]], UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]
/** A box on a wall: f front, l r sides, t top, b underside, k back; '1' lights the sides as the front, which keeps small pieces small in the file. */
function block(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, w = 'flrtb', top = p) {
  const P = f.P, one = w.includes('1') || Math.min(s1 - s0, z1 - z0) < 0.3 ? f.n : undefined, flat = w.includes('1') ? f.n : undefined
  if (w.includes('f')) poly(p, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], f.n)
  if (w.includes('k')) poly(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z1, d0), P(s0, z1, d0)], neg(f.n))
  if (w.includes('l')) poly(p, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], neg(f.u), one)
  if (w.includes('r')) poly(p, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], f.u, one)
  if (w.includes('t')) poly(top, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], UP)
  if (w.includes('b')) poly(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], DN, flat)
}
/** An upright box round a point, all sides but the underside (which `w` can add as 'b'). */
const post = (p: Part, x: number, y: number, a: number, b: number, z0: number, z1: number, w = 'flrtk', top = p) => block(p, face(0, x), y - b, y + b, z0, z1, -a, a, w, top)
/** A flat convex shape standing out of a wall, with its rim. */
function stud(p: Part, f: Face, q: P2[], d0: number, d1: number, rim = p, back = false) {
  const c = q.reduce((a, b) => [a[0] + b[0] / q.length, a[1] + b[1] / q.length] as P2, [0, 0] as P2)
  const w = Math.max(...q.map((a) => a[0])) - Math.min(...q.map((a) => a[0])), one = w < 1.25 ? f.n : undefined
  poly(p, q.map(([s, z]) => f.P(s, z, d1)), f.n)
  if (back) poly(p, q.map(([s, z]) => f.P(s, z, d0)), neg(f.n))
  q.forEach((a, i) => { const b = q[(i + 1) % q.length], m = f.P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0), o = f.P(c[0], c[1], 0), e = sub(f.P(b[0], b[1]), f.P(a[0], a[1])); let t = cross(e, f.n); if (dot(t, sub(m, o)) < 0) t = neg(t); poly(rim, [f.P(a[0], a[1], d0), f.P(b[0], b[1], d0), f.P(b[0], b[1], d1), f.P(a[0], a[1], d1)], t, one) })
}
/** A moulding along a wall; e0/e1 = 1 at a corner that turns away, -1 at one that turns in, 0 square cut. `prof` runs upwards as [out, z]; `lid` takes its last strip. */
function strip(p: Part, f: Face, s0: number, s1: number, e0: number, e1: number, prof: P2[], lid = p, ends = false) {
  for (let i = 0; i + 1 < prof.length; i++) {
    const [o, z] = prof[i], [q, y] = prof[i + 1], up = y - z, out = q - o
    poly(i === prof.length - 2 ? lid : p, [f.P(s0 - e0 * o, z, o), f.P(s1 + e1 * o, z, o), f.P(s1 + e1 * q, y, q), f.P(s0 - e0 * q, y, q)], [f.n[0] * up, f.n[1] * up, -out])
  }
  if (ends) for (const [s, m, e] of [[s0, neg(f.u), e0], [s1, f.u, e1]] as [number, V3, number][]) if (!e) for (let i = 1; i + 1 < prof.length; i++) poly(p, [f.P(s, prof[0][1], 0), f.P(s, prof[i][1], Math.max(0, prof[i][0])), f.P(s, prof[i + 1][1], Math.max(0, prof[i + 1][0]))], m)
}
/** A grid of rings, smoothly shaded; rings share a count, `end` closes the last to a cap. */
function skin(p: Part, rows: V3[][], end = false, flat = false) {
  const n = rows[0].length, mid = (r: V3[]): V3 => r.reduce((a, b) => [a[0] + b[0] / n, a[1] + b[1] / n, a[2] + b[2] / n] as V3, [0, 0, 0] as V3), C = rows.map(mid)
  const nrm = rows.map((r, k) => r.map((q, i) => {
    const t = sub(r[(i + 1) % n], r[(i + n - 1) % n]), v = sub(rows[Math.min(k + 1, rows.length - 1)][i], rows[Math.max(k - 1, 0)][i]); let m = cross(t, v)
    if (Math.hypot(...m) < 1e-9) m = sub(q, C[k]); if (Math.hypot(...m) < 1e-9) m = UP
    return unit(m)
  }))
  // the sense of turning is the same for the whole skin
  let s = 0; rows.forEach((r, k) => r.forEach((q, i) => { s += dot(nrm[k][i], sub(q, C[k])) }))
  const f = s < 0 ? -1 : 1, N = nrm.map((r) => r.map((v): V3 => [v[0] * f, v[1] * f, v[2] * f]))
  for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [[k, i], [k, j], [k + 1, j], [k + 1, i]].map(([a, b]) => ({ p: rows[a][b], n: N[a][b] }))
    if (flat) { poly(p, q.map((x) => x.p), [0, 1, 2].map((x) => q.reduce((a, b) => a + b.n[x], 0)) as V3); continue }
    for (const t of [[0, 1, 2], [0, 2, 3]]) {
      const [a, b, c] = t.map((x) => q[x]), m = cross(sub(b.p, a.p), sub(c.p, a.p)); if (Math.hypot(...m) < 1e-8) continue
      const w = dot(m, [a.n[0] + b.n[0] + c.n[0], a.n[1] + b.n[1] + c.n[1], a.n[2] + b.n[2] + c.n[2]]) < 0 ? [a, c, b] : [a, b, c]
      p.tri(w[0].p, w[1].p, w[2].p, undefined, undefined, undefined, w.map((x) => x.n) as V3[])
    }
  }
  if (end) poly(p, rows[rows.length - 1], sub(C[rows.length - 1], C[rows.length - 2]))
}
/** A turned piece: [radius, z] rows. `turn` a half step for square ones. */
function turned(p: Part, x: number, y: number, prof: P2[], n: number, turn = 0, flat = false, end = true, wave = 0) {
  skin(p, prof.map(([r, z], k) => arr(n, (i): V3 => { const a = ((i + turn) / n) * 2 * Math.PI, w = r * (1 + (k % 2 ? wave * (i % 2 ? 1 : -1) : 0)); return [x + w * Math.cos(a), y + w * Math.sin(a), z] })), end && prof[prof.length - 1][0] > 0.01, flat)
}
/** A square tapering piece; half widths. */
const square = (p: Part, x: number, y: number, prof: P2[], end = true) => turned(p, x, y, prof.map(([r, z]) => [r * Math.SQRT2, z]), 4, 0.5, true, end)
/** A round limb between two points. */
function limb(p: Part, a: V3, b: V3, ra: number, rb: number, n = 3, both = false) {
  if (both) limb(p, lerp3(a, b, 0.5), a, (ra + rb) / 2, ra, n)
  if (both) a = lerp3(a, b, 0.5), ra = (ra + rb) / 2
  const d = unit(sub(b, a)), h: V3 = Math.abs(d[2]) < 0.8 ? UP : [1, 0, 0], u = unit(cross(d, h)), v = cross(d, u)
  skin(p, [[a, ra], [b, rb]].map(([c, r]) => arr(n, (i): V3 => { const t = (i / n) * 2 * Math.PI, q = c as V3, s = r as number; return [0, 1, 2].map((k) => q[k] + s * (Math.cos(t) * u[k] + Math.sin(t) * v[k])) as V3 })), n > 4)
}

// ================= figures
type Pose = { sit?: boolean; lie?: boolean; torch?: Part; arm?: number; lean?: number; n?: number; plain?: boolean }
/**
 * A draped figure `h` tall. `M` places it: x to its left as seen from the front, y to the front, z up.
 * Robe with folds, waist, shoulders, neck and head, two arms.
 */
function person(p: Part, M: (x: number, y: number, z: number) => V3, h: number, o: Pose = {}) {
  const n = o.n ?? 8, k = h / 2, T = (x: number, y: number, z: number) => M(x * k, y * k, z * k), L = o.lean ?? 0
  if (n < 5 && !o.lie) { // far away: robe, shoulders and head in one piece
    const at = (x: number, y: number, z: number, a: number, b: number) => arr(n, (i) => { const t = ((i + 0.5) / n) * 2 * Math.PI; return T(x + a * Math.cos(t), y + b * Math.sin(t), z) })
    skin(p, o.sit ? [at(0, 0.28, 0, 0.42, 0.42), at(0, 0.05, 1.1, 0.4, 0.26), at(L * 0.7, 0, 1.6, 0.08, 0.08)] : [at(0, 0, 0, 0.38, 0.32), at(L * 0.6, 0, 1.5, 0.37, 0.22), at(L * 0.7, 0, 2, 0.09, 0.09)], true)
    if (o.torch) limb(o.torch, T(0.36 * (o.arm ?? 1), 0.05, o.sit ? 1.14 : 1.44), T(0.38 * (o.arm ?? 1), 0.1, o.sit ? 2.36 : 2.66), 0.1 * k, 0.05 * k, 3)
    return
  }
  const ring = (cx: number, cy: number, z: number, a: number, b: number, w = 0) => arr(n, (i) => { const t = ((i + 0.5) / n) * 2 * Math.PI, f = 1 + (i % 2 ? w : -w); return T(cx + a * f * Math.cos(t), cy + b * f * Math.sin(t), z) })
  let sh = 1.62, cx = 0, cy = 0
  if (o.lie) { // half lying, propped on one arm: a skin that runs along x
    const s = o.arm ?? 1, r = (x: number, y: number, z: number, a: number, b: number) => arr(n, (i) => { const t = (i / n) * 2 * Math.PI; return T(s * x, y + b * Math.sin(t), z + a * Math.cos(t)) })
    skin(p, [r(-1.25, 0.05, 0.1, 0.09, 0.12), r(-0.6, 0.12, 0.3, 0.2, 0.18), r(-0.25, 0.08, 0.24, 0.22, 0.22), r(0.05, 0.02, 0.36, 0.24, 0.2), r(0.3, 0, 0.72, 0.18, 0.16), r(0.34, 0, 0.86, 0.06, 0.07)], true)
    const c = [0.4, 0, 1.05]; skin(p, [[0.02, -0.17], [0.12, -0.08], [0.13, 0.04], [0.03, 0.15]].map(([a, z]) => arr(n, (i) => { const t = (i / n) * 2 * Math.PI; return T(s * c[0] + a * Math.cos(t), a * Math.sin(t), c[2] + z) })), true)
    if (!o.plain) { limb(p, T(s * 0.42, 0.05, 0.72), T(s * 0.72, 0.1, 0.05), 0.07 * k, 0.06 * k); limb(p, T(s * 0.12, 0.14, 0.7), T(s * -0.35, 0.2, 0.48), 0.07 * k, 0.05 * k) }
    return
  }
  if (o.sit) {
    skin(p, n < 5 ? [ring(0, 0.3, 0, 0.36, 0.3), ring(0, 0.2, 0.62, 0.34, 0.44), ring(0, 0, 1.2, 0.3, 0.18), ring(0, 0, 1.36, 0.08, 0.08)] : [ring(0, 0.3, 0, 0.36, 0.3, 0.1), ring(0, 0.34, 0.42, 0.31, 0.3, 0.08), ring(0, 0.2, 0.62, 0.32, 0.42), ring(0, 0, 0.82, 0.24, 0.2), ring(L * 0.5, 0, 1.12, 0.3, 0.2), ring(L * 0.7, 0, 1.28, 0.27, 0.15), ring(L * 0.7, 0, 1.36, 0.08, 0.08)]); sh = 1.24; cx = L * 0.7
  } else {
    const r = [ring(0, 0, 0, 0.3, 0.27, 0.1), ring(0.02, 0, 0.45, 0.26, 0.23, 0.12), ring(0.04, 0, 0.95, 0.27, 0.21, 0.05), ring(0.02, 0, 1.2, 0.21, 0.16), ring(L * 0.6, 0, 1.5, 0.3, 0.18), ring(L * 0.7, 0, 1.64, 0.27, 0.14), ring(L * 0.7, 0, 1.7, 0.08, 0.08)]
    skin(p, o.plain ? n < 5 ? [r[0], r[4], r[6]] : [r[0], r[2], r[4], r[6]] : n < 8 ? [r[0], r[2], r[3], r[4], r[5], r[6]] : r); cx = L * 0.7
  }
  const H = sh + 0.24
  skin(p, (n < 5 ? [[0.12, -0.14], [0.14, 0.08]] : n < 8 ? [[0.09, -0.18], [0.14, -0.02], [0.03, 0.14]] : [[0.07, -0.18], [0.115, -0.08], [0.125, 0.03], [0.03, 0.14]]).map(([a, z]) => arr(n, (i) => { const t = (i / n) * 2 * Math.PI; return T(cx + a * Math.cos(t), cy + 0.02 + a * 1.1 * Math.sin(t), H + z) })), true)
  if (o.torch && n < 6) limb(o.torch, T(cx + 0.36 * (o.arm ?? 1), 0.05, sh - 0.1), T(cx + 0.38 * (o.arm ?? 1), 0.1, sh + 1.12), 0.1 * k, 0.05 * k, 3)
  else if (o.torch) { // one arm high, with a torch
    const s = o.arm ?? 1, e = T(cx + s * 0.42, 0.05, sh + 0.22), w = T(cx + s * 0.38, 0.1, sh + 0.58)
    limb(p, T(cx + s * 0.25, 0, sh - 0.04), e, 0.09 * k, 0.07 * k); limb(p, e, w, 0.07 * k, 0.05 * k)
    limb(o.torch, T(cx + s * 0.38, 0.1, sh + 0.42), T(cx + s * 0.38, 0.1, sh + 0.8), 0.03 * k, 0.07 * k, 5); limb(o.torch, T(cx + s * 0.38, 0.1, sh + 0.78), T(cx + s * 0.38, 0.1, sh + 1.12), 0.08 * k, 0.012 * k, 5)
    limb(p, T(cx - s * 0.27, 0, sh - 0.02), T(cx - s * 0.33, 0.16, sh - 0.55), 0.08 * k, 0.06 * k)
  } else if (!o.plain) for (const s of [-1, 1]) {
    const e = T(cx + s * 0.36, 0.06, sh - 0.42), up = s === (o.arm ?? 0); if (n < 5 && !up) continue
    const at3 = (c: V3, q: number) => arr(3, (i): V3 => { const t = (i / 3) * 2 * Math.PI; return [c[0] + q * k * Math.cos(t), c[1] + q * k * Math.sin(t), c[2]] })
    // elbow lower than shoulder and hand: two pieces, or the forearm turns inside out
    const hand = at3(up ? T(cx + s * 0.62, 0.2, sh - 0.12) : T(cx + s * 0.08, 0.27, sh - 0.36 + s * 0.06), 0.07)
    skin(p, [at3(T(cx + s * 0.22, 0, sh - 0.03), 0.05), at3(e, 0.1)], true); skin(p, [at3(e, 0.1), hand], true)
  }
}
/** An eagle with spread wings, `w` from tip to tip, seen from the front. */
function eagle(p: Part, M: (x: number, y: number, z: number) => V3, w: number, n: number, folded = false) {
  const k = w / 2, T = (x: number, y: number, z: number) => M(x * k, y * k, z * k), ring = (y: number, z: number, a: number, b: number) => arr(n, (i) => { const t = (i / n) * 2 * Math.PI; return T(a * Math.cos(t), y + b * Math.sin(t), z) })
  if (folded && n < 5) { skin(p, [ring(0, 0, 0.45, 0.4), ring(0.05, 1.1, 0.6, 0.5), ring(0.15, 2.05, 0.15, 0.2)], true); return }
  if (folded) { // upright, wings closed: the pairs on the west attic
    skin(p, [ring(0, 0, 0.42, 0.34), ring(0.05, 0.6, 0.5, 0.42), ring(0.08, 1.25, 0.42, 0.36), ring(0.12, 1.65, 0.2, 0.2), ring(0.22, 1.92, 0.19, 0.24), ring(0.2, 2.08, 0.06, 0.08)], true)
    limb(p, T(0, 0.35, 1.9), T(0, 0.62, 1.76), 0.09 * k, 0.02 * k)
    for (const s of [-1, 1]) skin(p, [[0.3, -0.15, 1.6, 0.02], [0.52, -0.1, 1.1, 0.2], [0.3, -0.35, -0.1, 0.05]].map(([x, y, z, r]) => arr(4, (i) => { const t = ((i + 0.5) / 4) * 2 * Math.PI; return T(s * x + r * 0.6 * Math.cos(t), y + r * 1.8 * Math.sin(t), z) })), true)
    return
  }
  skin(p, [ring(0.1, 0, 0.3, 0.36), ring(0.3, 0.35, 0.3, 0.3), ring(0.52, 0.55, 0.13, 0.16), ring(0.6, 0.72, 0.03, 0.05)], true)
  for (const s of [-1, 1]) { const q = [[0.15, 0, 0.5], [0.95, -0.15, 0.62], [1, -0.2, 0.45], [0.6, -0.1, 0.1], [0.15, 0, 0.05]]; for (const m of [1, -1]) poly(p, q.map(([x, y, z]) => T(s * x, y + 0.05 * m, z)), sub(T(0, m, 0), T(0, 0, 0))); q.forEach((a, i) => { const b = q[(i + 1) % 5]; poly(p, [T(s * a[0], a[1] - 0.05, a[2]), T(s * b[0], b[1] - 0.05, b[2]), T(s * b[0], b[1] + 0.05, b[2]), T(s * a[0], a[1] + 0.05, a[2])], sub(T(s * (a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2), T(s * 0.55, 0, 0.35))) }) }
}
/** Places a figure in front of a wall; `flat` presses it into a relief. */
const on = (f: Face, s: number, z: number, d: number, flat = 1) => (x: number, y: number, h: number): V3 => f.P(s + x, z + h, d + y * flat)

// ================= the building, about its own middle; heights over the street
const E = 36.5, PAV = 37.8, N = 62.1, YP = 51.1, BX = 40.5, BY = 17.4
const CREST = 19.4, TERR = 19.3
export function build(hi: boolean) {
  const g: G = { stone: new Part(), rust: new Part(), dark: new Part(), cop: new Part(), met: new Part(), win: new Part() }
  const { stone, rust, dark, cop, met, win } = g

  // ----------------- walls and openings
  /** The arc of an arched opening from left to right. */
  const arc = (h: Hole, m: number, grow = 0): P2[] => arr(m + 1, (i) => { const a = Math.PI * (1 - i / m), r = h.w / 2 + grow; return [h.s + r * Math.cos(a), h.z1 - h.w / 2 + r * Math.sin(a)] })
  const AN = hi ? 8 : 4
  /** A wall with holes cut out. */
  function wall(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, holes: Hole[], d = 0, an = AN) {
    const zs = [...new Set([z0, z1, ...holes.flatMap((h) => [h.z0, h.z1])])].filter((z) => z >= z0 && z <= z1).sort((a, b) => a - b)
    for (let i = 0; i + 1 < zs.length; i++) {
      const cut = holes.filter((h) => h.z0 < zs[i + 1] - 1e-6 && h.z1 > zs[i] + 1e-6).sort((a, b) => a.s - b.s); let s = s0
      for (const h of cut) { block(p, f, s, h.s - h.w / 2, zs[i], zs[i + 1], 0, d, 'f'); s = h.s + h.w / 2 }
      block(p, f, s, s1, zs[i], zs[i + 1], 0, d, 'f')
    }
    for (const h of holes) if (h.arch) { const q = arc(h, an), k = an / 2; for (const [c, r] of [[h.s - h.w / 2, q.slice(0, k + 1)], [h.s + h.w / 2, q.slice(k)]] as [number, P2[]][]) for (let i = 0; i < k; i++) poly(p, [f.P(c, h.z1, d), f.P(r[i][0], r[i][1], d), f.P(r[i + 1][0], r[i + 1][1], d)], f.n) }
  }
  /** What fills an opening: reveals `dep` deep and the pane at their back. Low: the pane alone, a hand in front of the wall. */
  function fill(f: Face, h: Hole, d = 0, dep = 0.38, pane = win, jamb = stone, bars = 2, an = AN) {
    const edge: P2[] = [[h.s - h.w / 2, h.z0], [h.s + h.w / 2, h.z0], ...(h.arch && an ? arc(h, an).reverse() : [[h.s + h.w / 2, h.z1], [h.s - h.w / 2, h.z1]] as P2[])]
    if (!hi) { poly(pane, edge.map(([s, z]) => f.P(s, z, d + 0.1)), f.n); return }
    const mid: V3 = f.P(h.s, (h.z0 + h.z1) / 2, d - dep / 2)
    edge.forEach((a, i) => { const b = edge[(i + 1) % edge.length]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6) return; const q = [f.P(a[0], a[1], d), f.P(b[0], b[1], d), f.P(b[0], b[1], d - dep), f.P(a[0], a[1], d - dep)]; const e = sub(q[1], q[0]); let t = cross(e, f.n); if (dot(t, sub(mid, q[0])) < 0) t = neg(t); poly(jamb, q, t, h.w < 1.9 ? f.n : undefined) })
    poly(pane, edge.map(([s, z]) => f.P(s, z, d - dep)), f.n)
    // the timber cross in front of the pane
    const ridge = (s0: number, s1: number, z0: number, z1: number) => { const o = d - dep + 0.09, v = z1 - z0 > s1 - s0, A = f.P(s0, z0, d - dep), B = f.P(s1, z0, d - dep), C = f.P(s1, z1, d - dep), D = f.P(s0, z1, d - dep), m = v ? [f.P((s0 + s1) / 2, z0, o), f.P((s0 + s1) / 2, z1, o)] : [f.P(s0, (z0 + z1) / 2, o), f.P(s1, (z0 + z1) / 2, o)]
      if (v) { poly(rust, [A, m[0], m[1], D], f.n, f.n); poly(rust, [m[0], B, C, m[1]], f.n, f.n) } else { poly(rust, [f.P(s0, z0, o), f.P(s1, z0, o), f.P(s1, z1, o), f.P(s0, z1, o)], f.n) } }
    if (bars > 1) ridge(h.s - 0.09, h.s + 0.09, h.z0, h.z1 - 0.02)
    if (bars > 2 || (bars > 1 && h.z0 > 8)) { const z = h.arch ? h.z1 - h.w / 2 : lerp(h.z0, h.z1, 0.68); ridge(h.s - h.w / 2, h.s + h.w / 2, z - 0.08, z + 0.08) }
  }
  /** Rustic courses: every course leans out over the joint below it; the joints are where `zs` say, holes start and end on them. */
  function courses(f: Face, s0: number, s1: number, e0: number, e1: number, zs: number[], holes: Hole[], d: number) {
    if (!hi) { wall(rust, f, s0 - e0 * d, s1 + e1 * d, zs[0], zs[zs.length - 1], [], d); return }
    const g0 = 0.08, o = 0.1
    for (let i = 0; i + 1 < zs.length; i++) {
      const cut = holes.filter((h) => h.z0 < zs[i + 1] - 0.01 && h.z1 > zs[i] + 0.01).sort((a, b) => a.s - b.s), run: [number, number, number, number][] = []; let s = s0, e = e0
      for (const h of cut) { run.push([s, h.s - h.w / 2, e, 0]); s = h.s + h.w / 2; e = 0 }
      run.push([s, s1, e, e1])
      for (const [a, b, ea, eb] of run) strip(rust, f, a, b, ea, eb, zs[i] < 1 ? [[d, zs[i]], [d, zs[i + 1]]] : [[d, zs[i]], [d + o, zs[i] + g0], [d, zs[i + 1]]])
      if (zs[i] > 1) for (const [x, m] of [...cut.flatMap((h) => [[h.s - h.w / 2, -1], [h.s + h.w / 2, 1]]), ...(e0 ? [] : [[s0, 1]]), ...(e1 ? [] : [[s1, -1]])]) { poly(rust, [f.P(x, zs[i], d), f.P(x, zs[i] + g0, d + o), f.P(x, zs[i + 1], d)], [f.u[0] * -m, f.u[1] * -m, 0]) } // the cut ends at a window
    }
  }
  /** A small gable over a window: tympanum, slanting lids, underside. */
  function gable(f: Face, s: number, w: number, z: number, h: number, d: number, p = stone, lid = dark, base = 0) {
    const q: P2[] = [[s - w / 2, z], [s + w / 2, z], [s, z + h]]
    if (!hi && w < 5) { // a hood: leans out to its ridge, closed on all sides
      const A = f.P(q[0][0], z, base), B = f.P(q[1][0], z, base), C = f.P(s, z + h, d + 0.1), D = f.P(s, z + h, base)
      poly(p, [A, B, C], f.n); for (const [o, x] of [[-1, A], [1, B]] as [number, V3][]) poly(lid, [x, C, D], [f.u[0] * o, f.u[1] * o, 1]); return
    }
    if (!hi) { poly(p, q.map(([a, b]) => f.P(a, b, d)), f.n); poly(p, [f.P(q[0][0], z, base), f.P(q[1][0], z, base), f.P(q[1][0], z, d), f.P(q[0][0], z, d)], DN); for (const m of [0, 1]) poly(lid, [f.P(q[m][0], z, base), f.P(q[m][0], z, d), f.P(s, z + h, d), f.P(s, z + h, base)], [f.u[0] * (m ? 1 : -1), f.u[1] * (m ? 1 : -1), 1]); return }
    if (w < 4) { // the slates stand out over the wall itself
      for (const m of [0, 1]) { const sg = m ? 1 : -1, e = q[m][0] + sg * 0.12, T = 0.26, R: V3 = [f.u[0] * sg, f.u[1] * sg, 1]; poly(lid, [f.P(e, z, base), f.P(e, z, d + 0.05), f.P(s, z + h + T, d + 0.05), f.P(s, z + h + T, base)], R); poly(lid, [f.P(e, z, d + 0.05), f.P(s, z + h + T, d + 0.05), f.P(s, z + h, d + 0.05)], f.n); poly(p, [f.P(e, z, base), f.P(e, z, d + 0.05), f.P(s, z + h, d + 0.05), f.P(s, z + h, base)], neg(R)) }
      return
    }
    const t = Math.min(0.34, h * 0.24), b = d * 0.42
    // frame round a sunk field
    const i: P2[] = [[s - w / 2 + t * 2.3, z + t * 0.7], [s + w / 2 - t * 2.3, z + t * 0.7], [s, z + h - t * 1.15]]
    for (let k = 0; k < 3; k++) { const j = (k + 1) % 3; poly(p, [q[k], q[j], i[j], i[k]].map(([a, c]) => f.P(a, c, d)), f.n); poly(p, [f.P(i[k][0], i[k][1], d), f.P(i[j][0], i[j][1], d), f.P(i[j][0], i[j][1], b), f.P(i[k][0], i[k][1], b)], k === 0 ? UP : k === 1 ? [-f.u[0], -f.u[1], -1] : [f.u[0], f.u[1], -1]) }
    poly(p, i.map(([a, c]) => f.P(a, c, b)), f.n)
    poly(p, [f.P(q[0][0] - 0.05, z, base), f.P(q[1][0] + 0.05, z, base), f.P(q[1][0] + 0.05, z, d + 0.05), f.P(q[0][0] - 0.05, z, d + 0.05)], DN)
    for (const m of [0, 1]) { const sg = m ? 1 : -1, e = q[m][0] + sg * 0.05, top = 0.1; poly(lid, [f.P(e, z + top, base), f.P(e, z + top, d + 0.05), f.P(s, z + h + top, d + 0.05), f.P(s, z + h + top, base)], [f.u[0] * sg, f.u[1] * sg, 1]); poly(lid, [f.P(e, z - 0.05, d + 0.05), f.P(e, z + top, d + 0.05), f.P(s, z + h + top, d + 0.05), f.P(s, z + h - 0.03, d + 0.05)], f.n); poly(lid, [f.P(e, z, base), f.P(e, z, d + 0.05), f.P(e, z + top, d + 0.05), f.P(e, z + top, base)], [f.u[0] * sg, f.u[1] * sg, 0]) }
  }
  /** One baluster. */
  const BN = 3
  const baluster = (p: Part, q: V3, z0: number, z1: number, r = 0.25) => turned(p, q[0], q[1], [[r * 1.15, z0], [r * 0.6, z1]], BN, 0.25, false, false)
  /** A balustrade between s0 and s1, its posts at `at`; caps stained dark. */
  function balustrade(f: Face, s0: number, s1: number, z: number, h: number, at: number[], o: { d?: number; w?: number; step?: number; cap?: Part; post?: Part; pw?: number; e0?: number; e1?: number } = {}) {
    const w = o.w ?? 0.36, d1 = o.d ?? -0.1, d0 = d1 - w, cap = o.cap ?? dark, pw = o.pw ?? 0.42
    const e = (m: number) => [s0 - (o.e0 ?? 0) * m, s1 + (o.e1 ?? 0) * m]
    if (!hi) { const ends = (o.e0 ? '' : 'l') + (o.e1 ? '' : 'r'), [a, b] = e(d1), [a1, b1] = e(d1 + 0.12); block(stone, f, a, b, z, z + h - 0.3, d0, d1, 'f'); block(cap, f, a1, b1, z + h - 0.3, z + h, d0 - 0.06, d1 + 0.12, 'ftblr'); block(cap, f, a, b, z, z + h, d0 - 0.06, d1, 'k' + ends); return }
    const [a, b] = e(d1); const w2 = o.post === stone ? 'lr' : ''; block(stone, f, a, b, z, z + 0.24, d0, d1, 'ftk' + w2); block(cap, f, a, b, z + h - 0.22, z + h, d0 - 0.05, d1 + 0.05, 'ftbk1' + w2)
    const q = [a, ...at, b]
    for (const s of at) { const c = (y: number): V3[] => [f.P(s - pw, y, d0 - 0.1), f.P(s + pw, y, d0 - 0.1), f.P(s + pw, y, d1 + 0.12), f.P(s - pw, y, d1 + 0.12)]; skin(o.post ?? dark, [c(z), c(z + h + 0.1)], true) }
    for (let i = 0; i + 1 < q.length; i++) { const u = q[i] + (i ? pw : 0.05), v = q[i + 1] - (i + 2 < q.length ? pw : 0.05), m = Math.round((v - u) / (o.step ?? 1.95)); for (let j = 0; j < m; j++) baluster(stone, f.P(u + ((v - u) * (j + 0.5)) / m, 0, (d0 + d1) / 2), z + 0.2, z + h - 0.2) }
  }
  /** The row of brackets under the eaves, wedges with one light and one dark side. */
  const brackets = (f: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, step: number, w = 0.62, p = stone) => { if (!hi) return; const m = Math.max(1, Math.round((s1 - s0) / step / 1.7)); for (let i = 0; i < m; i++) { const c = s0 + ((s1 - s0) * (i + 0.5)) / m; const A = (z: number): V3[] => [f.P(c - w / 2, z, d0), f.P(c, z, d1), f.P(c + w / 2, z, d0)], a = A(z0), b = A(z1); for (const i of [0, 1]) poly(p, [a[i], a[i + 1], b[i + 1], b[i]], [f.n[0] + f.u[0] * (i - 0.5), f.n[1] + f.u[1] * (i - 0.5), 0]); poly(p, a, DN) } }
  /** The main cornice of the wings. */
  const crest = (f: Face, s0: number, s1: number, e0: number, e1: number) => {
    strip(stone, f, s0, s1, e0, e1, hi ? [[0, 17.35], [0.2, 17.45], [0.08, 17.75], [0.08, 18.25], [0.3, 18.4], [0.3, 18.78], [1.02, 18.78], [1.22, 19.2], [-0.1, CREST]] : [[0, 18.2], [1.2, 19.0], [-0.1, CREST]], dark)
  }
  const Z1 = [0.9, 2.5, 4.1], Z2 = [4.5, 5.8, 7.1, 8.4]
  /** Cellar storey with its smooth foot and ledge. */
  function cellar(f: Face, s0: number, s1: number, e0: number, e1: number, bays: number[], doors: Hole[] = []) {
    const d = 0.3, wins = bays.map((s): Hole => ({ s, w: 1.25, z0: 0.9, z1: 2.5 })), all = [...wins, ...doors]
    if (hi) wall(rust, f, s0 - e0 * 0.45, s1 + e1 * 0.45, 0, 0.9, doors.map((h) => ({ ...h, z1: 0.9, arch: false })), 0.45)
    if (hi) for (const h of doors) for (const s of [-1, 1]) poly(rust, [f.P(h.s + s * h.w / 2, 0, 0), f.P(h.s + s * h.w / 2, 0, 0.45), f.P(h.s + s * h.w / 2, 0.9, 0.45), f.P(h.s + s * h.w / 2, 0.9, 0)], [f.u[0] * -s, f.u[1] * -s, 0])
    if (hi) strip(rust, f, s0, s1, e0, e1, [[0.45, 0.9], [d, 0.92]])
    courses(f, s0, s1, e0, e1, hi ? Z1 : [0, 4.1], all, d)
    if (hi) for (const h of wins) fill(f, h, d, 0.45, win, rust, 0)
    strip(stone, f, s0, s1, e0, e1, hi ? [[d, 4.1], [0.5, 4.16], [0.5, 4.36], [0.12, 4.5]] : [[d, 4.1], [0, 4.5]], stone, true)
  }
  /** Ground floor: rustic, plain windows with a keystone. */
  function ground(f: Face, s0: number, s1: number, e0: number, e1: number, bays: number[], masks = true) {
    const wins = bays.map((s): Hole => ({ s, w: 1.4, z0: 4.5, z1: 7.1 })), d = hi ? 0.12 : 0
    if (hi) courses(f, s0, s1, e0, e1, Z2, wins, d)
    for (const h of wins) {
      fill(f, h, d, 0.45, win, rust)
      if (hi) { block(stone, f, h.s - 1.0, h.s + 1.0, 4.3, 4.55, 0.1, 0.62, 'flrtb1'); stud(stone, f, [[h.s - 0.26, 7.1], [h.s + 0.26, 7.1], [h.s + 0.4, 8.2], [h.s - 0.4, 8.2]], d, d + 0.28); if (masks && f.n[0] > 0.5) { const c = f.P(h.s, 0, d + 0.26); turned(stone, c[0], c[1], [[0, 7.25], [0.28, 7.75], [0, 8.12]], 4, 0, false, false) } }
    }
    strip(stone, f, s0, s1, e0, e1, hi ? [[d, 8.4], [0.34, 8.5], [0.4, 8.8], [0, 8.95]] : [[0, 8.4], [0.45, 8.65], [0, 8.95]])
  }
  /** A main-floor window with its frame, gable and little balustrade. */
  function noble(f: Face, s: number, big = 0, plain = false) {
    const h: Hole = { s, w: big ? 1.6 : 1.36, z0: 9.75, z1: big ? 13.1 : 12.75 }, r = h.w / 2
    if (hi) fill(f, h, 0.24, 0.62); else fill(f, h)
    const z = h.z1 + 0.95 + big * 0.35
    if (hi) {
      for (const m of [-1, 1]) block(stone, f, m > 0 ? s + r : s - r - 0.42, m > 0 ? s + r + 0.42 : s - r, 9.7, z - 0.28, 0, 0.24, m > 0 ? 'fr' : 'fl'); block(stone, f, s - r, s + r, h.z1, z - 0.28, 0, 0.24, 'f')
            const w = r + 0.55
      if (!big) { block(stone, f, s - w, s + w, 9.5, 9.76, 0, 0.42, 'flrtb') }
    }
    if (hi) block(stone, f, s - r - 0.7, s + r + 0.7, z - 0.28, z + 0.04, 0, 0.6, 'flrtb')
    gable(f, s, 2 * r + 1.4, z, 0.98 + big * 0.3, 0.55)
  }
  const upper = (f: Face, s0: number, s1: number, e0: number, e1: number, bays: number[], big = 0, zt = 18.45) => { wall(rust, f, s0, s1, hi ? 8.95 : 4.5, zt, hi ? bays.map((s): Hole => ({ s, w: big ? 1.6 : 1.36, z0: 9.75, z1: big ? 13.1 : 12.75 })) : []); for (const s of bays) noble(f, s, big) }
  const side = (k: number, D: number, s0: number, s1: number, e0: number, e1: number, bays: number[], doors: Hole[] = [], big = 0) => { const f = face(k, D); cellar(f, s0, s1, e0, e1, bays.filter((b) => !doors.some((d) => d.s === b)), doors); ground(f, s0, s1, e0, e1, bays); upper(f, s0, s1, e0, e1, bays, big); crest(f, s0, s1, e0, e1); return f }

  // ----------------- columns
  /** A column with its base, swelling shaft and leafy capital. */
  function column(x: number, y: number, z0: number, z1: number, r: number, plinth: number, cap = stone, shaft = stone) {
    const big = r > 0.8, n = hi ? (big ? 10 : 6) : big ? 7 : 4, h = r * 1.85, zc = z1 - h
    if (hi || big) post(shaft, x, y, r * 1.22, r * 1.22, z0, z0 + plinth, hi ? (big ? 'flrtk' : 'flrtk1') : 'flrt1')
    const b = hi || big ? z0 + plinth : z0
    if (!hi) { turned(shaft, x, y, big ? [[r * 1.05, b], [r * 0.86, zc], [r * 1.35, z1]] : [[r, b], [r, z1]], big ? 6 : 4, 0.5, false, false); return }
    if (!big) {
      turned(shaft, x, y, [[r * 1.2, b], [r, b + 0.42], [r * 0.85, zc]], n, 0, false, false)
      turned(cap, x, y, [[r * 0.85, zc], [r * 1.12, zc + h * 0.42], [r * 1.2, z1 - 0.16]], 8, 0.5, false, false, 0.08)
      post(cap, x, y, r * 1.24, r * 1.24, z1 - 0.18, z1, 'flrtkb1'); return
    }
    turned(shaft, x, y, [[r * 1.3, b], [r * 1.32, b + r * 0.28], [r * 1.08, b + r * 0.5], [r, b + r * 0.75], [r * 0.98, lerp(b, zc, 0.4)], [r * 0.85, zc]], n, 0, false, false)
    turned(cap, x, y, [[r * 0.85, zc], [r * 1.12, zc + h * 0.33], [r * 0.96, zc + h * 0.36], [r * 1.24, zc + h * 0.7], [r * 1.02, zc + h * 0.73], [r * 1.18, z1 - 0.2]], 10, 0, false, false, 0.09)
    for (const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) limb(cap, [x + i * r * 0.8, y + j * r * 0.8, z1 - h * 0.36], [x + i * r * 1.12, y + j * r * 1.12, z1 - h * 0.14], r * 0.16, r * 0.26, 5)
    post(cap, x, y, r * 1.28, r * 1.28, z1 - 0.2, z1, 'flrtkb')
  }
  const urn = (x: number, y: number, z: number, h: number, p = stone) => { if (hi) post(p, x, y, h * 0.2, h * 0.2, z, z + h * 0.2, 'flrtk1'); turned(p, x, y, hi ? [[0.1, 0.18], [0.25, 0.5], [0.13, 0.68], [0.14, 0.78], [0, 1]].map(([r, t]): P2 => [r * h, z + t * h]) : [[0.1, 0.1], [0.26, 0.5], [0, 1]].map(([r, t]): P2 => [r * h, z + t * h]), hi ? 5 : 4) }

  // ================= four fronts of the wings
  const EB = arr(7, (i) => 20.1 + 4.87 * i), WB = [30.5, 35.2, 40, 44.8, 49.4], NB = [15.4, 20.1, 24.85, 29.6, 34.3], mir = (b: number[], m: number) => b.map((s) => s * m).sort((a, c) => a - c)
  const half = (m: number, a: number, b: number): [number, number] => (m > 0 ? [a, b] : [-b, -a]), ends = (m: number, a: number, b: number): [number, number] => (m > 0 ? [a, b] : [b, a])
  const mids = (b: number[], a: number, c: number) => [a, ...b.slice(1).map((s, i) => (s + b[i]) / 2), c]
  for (const m of [-1, 1]) {
    { // east wing and west wing
      const [a, b] = half(m, BY, YP), [e, f] = ends(m, 0, -1)
      const F = side(0, E, a, b, e, f, mir(EB, m), hi ? [{ s: m * EB[3], w: 1.2, z0: 0, z1: 2.5 }] : [])
      if (hi) fill(F, { s: m * EB[3], w: 1.2, z0: 0, z1: 2.5 }, 0.3, 0.3, dark, rust, 0)
      balustrade(F, a, b, CREST, 1.55, mids(mir(EB, m), a + 0.42, b - 0.42))
      const [c, d] = half(m, 27.9, YP), w = side(2, E, c, d, e, f, mir(WB, m)); balustrade(w, c, d, CREST, 1.55, mids(mir(WB, m), c + 0.42, d - 0.42))
    }
    for (const k of [0, 2]) { // corner pavilions, with their big coat of arms
      const [a, b] = half(m, YP, N), c = (a + b) / 2, f = side(k, PAV, a, b, 1, 1, [c], [], 1)
      // a bigger window, a balcony, two reclining figures
      if (hi) {
        block(stone, f, c - 1.95, c + 1.95, 8.45, 8.95, 0, 1.25); balustrade(f, c - 1.9, c + 1.9, 8.95, 1.0, [c - 1.72, c + 1.72], { d: 1.15, w: 0.3, step: 0.6, pw: 0.18, post: stone, cap: stone })
        for (const o of [-1, 1]) { block(stone, f, c + o * 1.76 - 0.17, c + o * 1.76 + 0.17, 8.95, 9.9, 0, 0.9, 'lrt'); stud(stone, f, [[c + o * 1.3 - 0.24, 7.0], [c + o * 1.3 + 0.24, 7.0], [c + o * 1.3 + 0.28, 8.45], [c + o * 1.3 - 0.28, 8.45]], 0.1, 0.85) }
        for (const o of [-1, 1]) person(stone, on(f, c + o * 0.95, 14.85, 0.35), 1.7, { lie: true, arm: -o, n: 5, plain: true })
        
      } else block(stone, f, c - 1.95, c + 1.95, 8.45, 9.95, 0, 1.2, 'flrtb1')
      const q = [a + 0.45, c - 2.3, c + 2.3, b - 0.45]
      balustrade(f, a, b, CREST, 1.55, q, { e0: 1, e1: 1 })
      // the coat of arms: oval shield, scrolls, crown
      const z = CREST, D = -0.75
      block(stone, f, c - 2.0, c + 2.0, z, z + 1.7, D - 0.35, 0.12, 'flrtk')
      const ov = (rs: number, rz: number, n: number): P2[] => arr(n, (i) => { const t = (i / n) * 2 * Math.PI, w = Math.cos(t), v = Math.sin(t); return [c + rs * w * (1 - 0.18 * Math.max(0, -v)), z + 3.0 + rz * v] })
      stud(stone, f, ov(1.35, 1.65, hi ? 14 : 6), D - 0.3, D + 0.35, stone, true)
      if (hi) {
        stud(stone, f, ov(0.92, 1.2, 12), D + 0.35, D + 0.62); stud(dark, f, [[c - 0.3, z + 2.15], [c + 0.3, z + 2.15], [c + 0.62, z + 3.55], [c, z + 3.95], [c - 0.62, z + 3.55]], D + 0.62, D + 0.74)
        for (const o of [-1, 1]) { limb(stone, f.P(c + o * 1.35, z + 2.5, D), f.P(c + o * 1.95, z + 1.6, D), 0.24, 0.42, 6, true); limb(stone, f.P(c + o * 1.2, z + 3.9, D), f.P(c + o * 0.75, z + 4.6, D), 0.34, 0.2, 6, true); limb(stone, f.P(c + o * 1.42, z + 2.6, D), f.P(c + o * 1.32, z + 3.7, D), 0.2, 0.26, 5, true) }
      }
      const t = f.P(c, 0, D); turned(stone, t[0], t[1], hi ? [[0.05, z + 4.48], [0.55, z + 4.5], [0.78, z + 5.0], [0.5, z + 5.4], [0.14, z + 5.6], [0, z + 5.95]] : [[0.1, z + 4.3], [0.8, z + 4.6], [0, z + 5.8]], hi ? 8 : 4)
      for (const s1 of [a + 0.5, b - 0.5]) { const u = f.P(s1, 0, -0.4); urn(u[0], u[1], CREST + 1.65, 1.9) }
    }
    for (const x of [PAV, -PAV]) { // the short returns of the pavilions
      const k = m > 0 ? 3 : 1, D = -YP, s = (k === 1 ? -1 : 1) * x, o = (k === 1 ? -1 : 1) * Math.sign(x) * E, [a, b] = s > o ? [o, s] : [s, o], e: [number, number] = s > o ? [-1, 1] : [1, -1]
      if (!hi) { const q = face(k, D); cellar(q, a, b, e[0], e[1], []); wall(rust, q, a, b, 4.5, 18.2, []); strip(stone, q, a, b, e[0], e[1], [[0, 8.4], [0.45, 8.65], [0, 8.95]]); crest(q, a, b, e[0], e[1]); block(stone, q, s > o ? a : a + 0.16, s > o ? b - 0.16 : b, CREST - 0.1, CREST + 1.4, -0.4, -0.14, 'flrtk'); continue }
      const f = side(k, D, a, b, e[0], e[1], []); balustrade(f, a, b, CREST, 1.55, [], { e0: e[0], e1: e[1] })
    }
    for (const k of [1, 3]) { const [a, b] = half(m, 13.5, PAV), [e, c] = ends(m, 0, 1), f = side(k, N, a, b, e, c, mir(NB, m)); balustrade(f, a, b, CREST, 1.55, mids(mir(NB, m), a + (m > 0 ? 0.42 : 0.62), b - (m > 0 ? 0.62 : 0.42)), { e0: e, e1: c }) }
  }

  // ================= the middle parts: base, columns, entablature, attic
  /** Base storey, wall behind the columns, columns, entablature and cornice. DB base plane, DW wall, DC column axis. */
  function middle(k: number, DB: number, DW: number, s0: number, s1: number, cols: number[], bays: number[], o: { lunette?: boolean; mezz?: boolean; doors?: Hole[]; own?: (f: Face) => Hole[]; skip?: number[]; round?: boolean } = {}) {
    const b = face(k, DB), f = face(k, DW), DC = DB - 0.72, r = 0.62, c = face(k, DC), DE = DB - 0.05
    cellar(b, s0, s1, 1, 1, bays.filter((s) => !(o.doors ?? []).some((d) => Math.abs(d.s - s) < 1)), o.doors); const g = hi ? 0.12 : 0; poly(stone, [b.P(s0 - g, 4.5, g), b.P(s1 + g, 4.5, g), f.P(s1 + g, 4.5), f.P(s0 - g, 4.5)], UP)
    for (const [s, kk, e] of [[s0, (k + 3) % 4, -1], [s1, (k + 1) % 4, 1]] as [number, number, number][]) { // the base's and the entablature's ends
      const q = face(kk, e * s), X = (D: number) => D * -e
      const a = Math.min(X(DB), X(DW - 1)), z = Math.max(X(DB), X(DW - 1)), first = a === X(DB)
      cellar(q, a, z, first ? 1 : 0, first ? 0 : 1, []); 
      const A = Math.min(X(DE), X(DW - 1)), Z = Math.max(X(DE), X(DW - 1)); wall(stone, q, A, Z, 16.6, 18.45, []); crest(q, A, Z, first ? 1 : 0, first ? 0 : 1)
      const A2 = Math.min(X(DW), X(DW - 1)), Z2 = Math.max(X(DW), X(DW - 1)); wall(rust, q, A2, Z2, 4.5, 16.6, []) 
    }
    const low = bays.filter((s) => !(o.skip ?? []).includes(s))
    const wl = low.map((s): Hole => ({ s, w: 1.4, z0: 4.5, z1: 7.1 })), wu = low.map((s): Hole => ({ s, w: 1.36, z0: 9.75, z1: 12.75 })), extra = low.map((s): Hole => (o.lunette ? { s, w: 2.0, z0: 15.0, z1: 16.0, arch: true } : { s, w: 1.0, z0: 15.35, z1: 16.25 })), own = o.own?.(f) ?? []
    if (hi) wall(rust, f, s0, s1, 4.5, 8.5, [...wl, ...own.filter((h) => h.z1 < 8.5)], 0); wall(rust, f, s0, s1, hi ? 8.5 : 4.5, 16.6, hi ? [...wu, ...extra, ...own.filter((h) => h.z0 > 8)] : [])
    for (const h of wl) { fill(f, h, 0, 0.35, win, rust); if (hi) { stud(stone, f, [[h.s - 0.26, 7.1], [h.s + 0.26, 7.1], [h.s + 0.4, 8.1], [h.s - 0.4, 8.1]], 0, 0.3); for (const z of [4.5, 5.8]) for (const m of [-1, 1]) strip(rust, f, h.s + m * 1.25 - 0.5, h.s + m * 1.25 + 0.5, 0, 0, [[0, z], [0.1, z + 0.08], [0, z + 1.3]]) } }
    for (const s of low) noble(f, s); if (hi || o.lunette) for (const h of extra) fill(f, h, 0, 0.3, win, stone, 1)
    strip(stone, f, s0, s1, 0, 0, [[0, 8.4], [0.36, 8.55], [0.36, 8.85], [0, 8.95]], stone, true)
    for (const s of cols) { const q = c.P(s, 0); column(q[0], q[1], 4.5, 16.6, r, 0.4) }
    const e = face(k, DE); block(stone, e, s0, s1, 16.6, 18.45, DW - DE, 0, 'fb'); crest(e, s0, s1, 1, 1); poly(dark, [e.P(s0, CREST, -0.1), e.P(s1, CREST, -0.1), e.P(s1, CREST, -1.38), e.P(s0, CREST, -1.38)], UP); if (hi) for (const [x, y] of [[s0, s0 + 0.35], [s1 - 0.35, s1]]) poly(dark, [e.P(x, CREST - 0.01, -1), e.P(y, CREST - 0.01, -1), e.P(y, CREST - 0.01, -2), e.P(x, CREST - 0.01, -2)], UP)
    if (hi) strip(stone, e, s0, s1, 1, 1, [[0, 16.9], [0.1, 16.95], [0.1, 17.15], [0, 17.2]])
    return { b, f, e }
  }
  /** Attic over a middle part: block with panels between piers, a cap, the roof behind. */
  function attic(k: number, D: number, s0: number, s1: number, back: number, z1: number, piers: number[], p: Part, panel = true) {
    const f = face(k, D), z0 = CREST - 0.15
    for (const q of [f]) { wall(p, q, s0, s1, z0, z1 - 0.3, []); if (hi) { block(p, q, s0, s1, z0, z0 + 0.45, 0, 0.14, 'ft'); for (const s of piers) block(p, q, s - 0.55, s + 0.55, z0 + 0.45, z1 - 0.3, 0, 0.16, 'flr'); if (panel) for (let i = 0; i + 1 < piers.length; i++) { const a = piers[i] + 0.95, b = piers[i + 1] - 0.95; if (b - a > 0.6) block(stone, q, a, b, z0 + 0.8, z1 - 0.7, 0, 0.1, 'flrtb') } } }
    const cap: P2[] = hi ? [[0, z1 - 0.3], [0.32, z1 - 0.25], [0.36, z1 - 0.02], [-0.3, z1 + 0.05]] : [[0, z1 - 0.3], [0.36, z1 - 0.02], [-0.3, z1 + 0.05]]
    strip(p, f, s0, s1, 1, 1, cap, dark); if (hi) poly(dark, [f.P(s0, z1 + 0.04, -0.3), f.P(s1, z1 + 0.04, -0.3), f.P(s1, z1 - 0.03, 0.36), f.P(s0, z1 - 0.03, 0.36)], DN)
    for (const [kk, e, s] of [[(k + 3) % 4, -1, s0], [(k + 1) % 4, 1, s1]] as [number, number, number][]) { const q = face(kk, e * s), X = (d: number) => d * -e, a = Math.min(X(D), X(back)), z = Math.max(X(D), X(back)), first = a === X(D); wall(rust, q, a, z, z0 - 0.7, z1 - 0.3, []); const t = k === 2 ? 0.07 : 0; strip(stone, q, first ? a : a + t, first ? z - t : z, first ? 1 : 0, first ? 0 : 1, cap, dark, true) }
    const w = face((k + 2) % 4, -back); wall(rust, w, -s1, -s0, z0 - 1.5, k === 2 ? 22.87 : z1 + 0.05, [])
    return f
  }
  const roofTop = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number) => poly(p, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], UP)

  { // north: six columns, six jurists
    const door: Hole = { s: 0, w: 2.2, z0: 0.9, z1: 7.2, arch: true }
    const { b, f } = middle(1, 63.5, 62.2, -13.5, 13.5, [-12, -7.2, -2.4, 2.4, 7.2, 12], [-9.55, -4.85, 0, 4.85, 9.55], { lunette: true, doors: hi ? [{ s: 0, w: 2.6, z0: 0, z1: 4.1 }] : [], skip: [0], own: () => [{ ...door, z0: 4.5 }, { s: 0, w: 1.36, z0: 9.75, z1: 12.75 }, { s: 0, w: 2, z0: 15, z1: 16, arch: true }] })
    noble(f, 0); fill(f, { s: 0, w: 2, z0: 15, z1: 16, arch: true }, 0, 0.3, win, stone, 1)
    if (hi) { // the way in runs through base and wall
      poly(dark, [f.P(-1.3, 0.9, -0.1), f.P(1.3, 0.9, -0.1), f.P(1.3, 4.5, -0.1), f.P(-1.3, 4.5, -0.1)], f.n); fill(f, { ...door, z0: 4.5 }, 0, 0.1, dark, rust, 1)
      for (const m of [-1, 1]) poly(rust, [f.P(m * 1.3, 0.9, -0.1), b.P(m * 1.3, 0.9, 0.3), b.P(m * 1.3, 4.5, 0.3), f.P(m * 1.3, 4.5, -0.1)], [f.u[0] * -m, f.u[1] * -m, 0]); poly(rust, [f.P(-1.3, 0.9, -0.1), f.P(1.3, 0.9, -0.1), b.P(1.3, 0.9, 0.45), b.P(-1.3, 0.9, 0.45)], UP)
      stud(stone, f, [[-0.35, 7.2], [0.35, 7.2], [0.5, 8.3], [-0.5, 8.3]], 0, 0.45)
    } else poly(dark, [b.P(-1.1, 0.9, 0.4), b.P(1.1, 0.9, 0.4), b.P(1.1, 4, 0.4), b.P(-1.1, 4, 0.4)], f.n)
    for (let i = 0; i < (hi ? 6 : 3); i++) { const t = hi ? 6 : 3; block(rust, b, -2.2 - (t - i) * 0.12 + 0.12, 2.2 + (t - i) * 0.12 - 0.12, (0.9 * (t - 1 - i)) / t, (0.9 * (t - i)) / t, 0.45, 0.8 + ((i + 1) * 2) / t, 'flrt') }
    const cols = [-12, -7.2, -2.4, 2.4, 7.2, 12], a = attic(1, 62.4, -13.4, 13.4, hi ? 39.3 : 41.6, 23.3, cols, dark, false)
    if (hi) for (let i = 0; i < 5; i++) block(stone, a, cols[i] + 1.25, cols[i + 1] - 1.25, 20.3, 22.3, 0, 0.09, 'flrtb')
    cols.forEach((s, i) => {
      block(dark, a, s - 0.62, s + 0.62, CREST - 0.1, 20.05, 0, 1.25, 'flrt1'); person(stone, on(a, s, 20.05, 0.72), 3.0, { n: hi ? 5 : 4, plain: !hi, arm: i % 2 ? 1 : -1, lean: i % 2 ? 0.08 : -0.08 })
      const h: Hole = { s, w: 1.5, z0: 23.3, z1: 24.55, arch: true }; stud(stone, a, [[s - 0.75, 23.3], [s + 0.75, 23.3], ...(hi ? arc(h, AN).reverse() : [[s + 0.45, 24.5], [s - 0.45, 24.5]] as P2[])], -0.55, 0.12, stone, true)
      if (hi) for (let j = 0; j < 3; j++) { const t = (Math.PI * (j + 0.5)) / 3; if (j === 1) stud(stone, a, [[s - 0.08, 23.7], [s + 0.08, 23.7], [s + 0.55 * Math.cos(t - 0.16), 23.72 + 0.6 * Math.sin(t - 0.16)], [s + 0.55 * Math.cos(t + 0.16), 23.72 + 0.6 * Math.sin(t + 0.16)]], 0.12, 0.2) }
    })
    roofTop(met, -13.4, 13.4, 55, 62.1, 23.35); roofTop(cop, -13.4, 13.4, hi ? 39.3 : 41.6, 55, 23.35)
    for (const x of [-4.8, -1.6, 1.6, 4.8]) if (hi) { post(met, x, 57, 1.0, 1.0, 23.3, 23.6, 'flrk'); square(win, x, 57, [[1.0, hi ? 23.6 : 23.3], [0, 24.2]], false) }
    if (hi) { post(met, -4, 43, 2, 0.8, 23.3, 24.3); post(cop, -3, 48.5, 1.8, 1.8, 23.3, 24.2); post(met, 6, 44, 0.9, 1.5, 23.3, 24.0) }
  }
  { // south: the gate, the great window, a gable with a stone group
    const gate: Hole = { s: 0, w: 2.7, z0: 0, z1: 5.0, arch: true }, big: Hole = { s: 0, w: 2.9, z0: 9.6, z1: 15.6, arch: true }
    const { b, f, e } = middle(3, 63.3, 62.1, -13.5, 13.5, [-7.0, -2.5, 2.5, 7.0], [-9.55, -4.8, 0, 4.8, 9.55], { doors: hi ? [{ s: 0, w: 2.7, z0: 0, z1: 4.1 }, { s: -4.8, w: 1.1, z0: 0, z1: 2.5 }, { s: 4.8, w: 1.1, z0: 0, z1: 2.5 }] : [], skip: [-4.8, 0, 4.8], own: () => [{ ...gate, z0: 4.5 }, big, { s: -4.8, w: 1.36, z0: 9.75, z1: 12.75 }, { s: 4.8, w: 1.36, z0: 9.75, z1: 12.75 }] })
    fill(f, big, 0, 0.35, win, stone, 0)
    if (hi) { for (const s of [-0.5, 0.5]) block(stone, f, s - 0.09, s + 0.09, 9.6, 15.2, -0.35, -0.12, 'flr'); block(stone, f, -1.45, 1.45, 13.9, 14.15, -0.35, -0.08, 'ftb'); stud(stone, f, [[-0.3, 15.5], [0.3, 15.5], [0.42, 16.55], [-0.42, 16.55]], 0.1, 0.4); balustrade(f, -1.75, 1.75, 8.95, 0.9, [], { d: 0.62, w: 0.3, step: 0.42, cap: stone }); block(stone, f, -1.95, 1.95, 8.55, 8.95, 0, 0.7) }
    for (const m of [-1, 1]) {
      const h: Hole = { s: m * 4.8, w: 1.36, z0: 9.75, z1: 12.75 }; fill(f, h)
      if (hi) { block(stone, f, h.s - 0.95, h.s + 0.95, 12.95, 13.2, 0, 0.2); stud(stone, f, [[h.s - 0.6, 13.9], [h.s, 13.5], [h.s + 0.6, 13.9], [h.s + 0.6, 15.3], [h.s - 0.6, 15.3]], 0, 0.18); block(stone, f, h.s - 1.05, h.s + 1.05, 8.9, 9.65, 0, 0.3) }
      const oc = arr(hi ? 12 : 8, (i): P2 => { const t = (i / (hi ? 12 : 8)) * 2 * Math.PI; return [m * 4.8 + 0.52 * Math.cos(t), 6.3 + 0.52 * Math.sin(t)] }); if (hi) stud(stone, f, oc.map(([s, z]): P2 => [m * 4.8 + (s - m * 4.8) * 1.55, 6.3 + (z - 6.3) * 1.55]), 0, 0.16); stud(win, f, oc, 0, hi ? 0.24 : 0.12, stone)
      if (hi) fill(b, { s: m * 4.8, w: 1.1, z0: 0, z1: 2.5 }, 0.3, 0.3, dark, rust, 0)
      // corner pilasters
      block(stone, f, m * 12.3 - 0.65, m * 12.3 + 0.65, 4.5, 15.3, 0, 0.5, 'flr'); block(stone, f, m * 12.3 - 0.8, m * 12.3 + 0.8, 15.3, 16.6, 0, 0.68, 'flrb')
      if (hi) for (const z of [15.7, 16.15]) for (const t of [-0.5, 0, 0.5]) stud(stone, f, [[m * 12.3 + t - 0.2, z - 0.25], [m * 12.3 + t + 0.2, z - 0.25], [m * 12.3 + t, z + 0.28]], 0.68, 0.82)
    }
    if (hi) { // the gate: a barrel through the base
      const q = arc({ ...gate }, AN), all: P2[] = [[-1.35, 0], ...q, [1.35, 0]]; for (let i = 0; i + 1 < all.length; i++) { const [A, B] = [all[i], all[i + 1]], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; poly(rust, [b.P(A[0], A[1], 0.3), b.P(B[0], B[1], 0.3), f.P(B[0], B[1], -0.1), f.P(A[0], A[1], -0.1)], [-f.u[0] * m[0], -f.u[1] * m[0], 2 - m[1]]) }
      poly(dark, all.map(([s, z]) => f.P(s, z, -0.1)), f.n)
      block(rust, b, -2.6, 2.6, 4.1, 5.9, -1.3, 0.3, 'lrt'); wall(rust, b, -2.6, 2.6, 4.1, 5.9, [], 0.3)
    }
    // front of the gate, drawn over the base
    { const q = arc(gate, AN), pts: P2[] = [[-1.35, 0], ...q, [1.35, 0]]; stud(dark, b, pts.reverse(), 0.3, hi ? 0.42 : 0.42, stone); if (hi) { const r0 = arc(gate, 9), r1 = arc(gate, 9, 0.95); for (let i = 0; i < 9; i++) stud(i % 2 ? stone : rust, b, [r0[i], r0[i + 1], r1[i + 1], r1[i]], 0.3, i % 2 ? 0.62 : 0.55) } }
    // gable
    const G0 = 9.0, z = CREST - 0.1, h = 4.5
    pediment(e, 0, 2 * G0, z, h, 1.15, -1.2, 1.0)
    relief(e, 0, G0 * 0.7, z + 0.35, h * 0.74, 0.28, hi ? 2 : 0)
    const a = attic(3, 62.1, -13.4, 13.4, 48.7, 22.9, [-12.6, -8.4, 8.4, 12.6], stone)
    for (const s of [-12.7, -8.4, 8.4, 12.7]) { const u = a.P(s, 0, -0.5); urn(u[0], u[1], 22.9, 2.3) }
    block(stone, e, -1.5, 1.5, 22.9, 25.0, -1.5, 0.3, 'flrtk'); if (hi) block(stone, e, -1.7, 1.7, 24.7, 25.0, -1.7, 0.45, 'flrtkb')
    person(stone, on(e, 0, 25, -0.65), 3.3, { n: hi ? 7 : 4, plain: !hi, arm: 1 }); for (const m of [-1, 1]) person(stone, on(e, m * 0.95, 25, -0.45), 2.3, { n: hi ? 6 : 4, plain: !hi, arm: -m, lean: -m * 0.12 })
    roofTop(cop, -13.4, 13.4, -61.8, -48.7, 22.95); if (hi) for (const x of [-4.4, 4.4]) post(cop, x, -55.2, 0.14, 6.2, 22.9, 23.2)
  }
  /** A great gable: raking cornice with blocks under it, sunk field, lid sheets running back. */
  function pediment(f: Face, c: number, w: number, z: number, h: number, d: number, back: number, step = 1, lid = dark) {
    const L = w / 2, t = 0.42, len = Math.hypot(L, h), ux = L / len, uz = h / len
    for (const m of [-1, 1]) {
      const A: P2 = [c + m * (L + 0.5), z - 0.02], B: P2 = [c, z + h], q = (p: P2, down: number): P2 => [p[0], p[1] - down], to: V3 = [f.u[0] * m * uz, f.u[1] * m * uz, ux]
      poly(lid, [f.P(A[0], A[1] + t, back), f.P(A[0], A[1] + t, d), f.P(B[0], B[1] + t, d), f.P(B[0], B[1] + t, back)], to)
      const n0 = q(A, 0), n1 = q(B, 0); poly(stone, [f.P(n0[0], n0[1], d), f.P(n1[0], n1[1], d), f.P(B[0], B[1] + t - 0.14, d), f.P(A[0], A[1] + t - 0.14, d)], f.n); poly(dark, [f.P(A[0], A[1] + t - 0.14, d), f.P(B[0], B[1] + t - 0.14, d), f.P(B[0], B[1] + t, d), f.P(A[0], A[1] + t, d)], f.n); poly(stone, [f.P(A[0], A[1], d), f.P(B[0], B[1], d), f.P(B[0], B[1], 0.05), f.P(A[0], A[1], 0.05)], neg(to)); poly(lid, [f.P(A[0], A[1], back), f.P(A[0], A[1], d), f.P(A[0], A[1] + t, d), f.P(A[0], A[1] + t, back)], [f.u[0] * m, f.u[1] * m, 0])
      if (hi) { const k = Math.floor((len - 1.2) / step / 1.15), W = 0.3, sl = -m * (h / L); for (let i = 0; i < k; i++) { const u = (i + 1) / (k + 0.6), a = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u), T = (o: number, e: number, v: number) => f.P(a + o, y + o * sl - v, e), lo = [T(-W, 0.05, 0.4), T(0, d - 0.2, 0.4), T(W, 0.05, 0.4)], up = [T(-W, 0.05, 0), T(0, d - 0.2, 0), T(W, 0.05, 0)]
        for (const o of [0, 1]) poly(stone, [lo[o], lo[o + 1], up[o + 1], up[o]], [f.n[0] + f.u[0] * (o - 0.5), f.n[1] + f.u[1] * (o - 0.5), 0]); poly(stone, lo, DN) } }
    }
    poly(rust, [f.P(c - L - 0.5, z - 0.3, 0.05), f.P(c + L + 0.5, z - 0.3, 0.05), f.P(c + L + 0.5, z, 0.05), f.P(c, z + h, 0.05), f.P(c - L - 0.5, z, 0.05)], f.n); if (!hi) poly(rust, [f.P(c - L - 0.5, z, 0.02), f.P(c + L + 0.5, z, 0.02), f.P(c, z + h, 0.02)], neg(f.n))
  }
  /** Figures in a gable: a tall one in the middle, lower ones to the corners. */
  function relief(f: Face, c: number, half: number, z: number, h: number, d: number, per: number) {
    if (!hi) return
    if (!per) { stud(stone, f, [[c - half, z], [c + half, z], [c, z + h]], 0.05, d); return }
    stud(stone, f, [[c - 0.55, z + h * 0.35], [c + 0.55, z + h * 0.35], [c + 0.62, z + h * 0.72], [c, z + h * 0.92], [c - 0.62, z + h * 0.72]], 0.05, 0.3)
    for (const m of [-1, 1]) { person(stone, on(f, c + m * half * 0.24, z, 0.2, 0.7), h * 0.66, { n: 5, sit: true, arm: m, lean: -m * 0.1, plain: true }); person(stone, on(f, c + m * half * 0.6, z, 0.2, 0.7), h * 0.55, { n: 5, lie: true, arm: -m, plain: true }) }
  }
  { // west: two end parts with gables, five bays between them
    for (const m of [-1, 1]) {
      const [a, b] = half(m, 12.8, 27.9), cols = mir([13.6, 17.35, 21.9, 27.05], m), bays = mir([15.45, 19.6, 24.45], m), c = (a + b) / 2
      const { e } = middle(2, 38.6, 37.3, a, b, cols, bays, { mezz: true })
      pediment(e, c, b - a - 0.6, CREST - 0.1, 3.5, 1.15, -1.2, 1.0); relief(e, c, (b - a) * 0.3, CREST + 0.2, 2.6, 0.4, 0)
      const t = e.P(c, 0, -0.1); turned(stone, t[0], t[1], hi ? [[0.55, 23.1], [0.5, 23.5], [0.75, 24.0], [0.45, 24.5], [0.1, 24.8]] : [[0.5, 23.0], [0.7, 24], [0.1, 24.8]], hi ? 8 : 5)
      const at = attic(2, 37.2, m > 0 ? 12.7 : a + 0.1, m > 0 ? b - 0.1 : -12.7, 25, 22.8, [a + 0.8, b - 0.8], stone, false)
      for (const s of [a + 0.9, b - 0.9]) { block(stone, at, s - 0.7, s + 0.7, 22.8, 23.5, -1.4, 0, 'flrtk'); eagle(stone, on(at, s, 23.5, -0.75), 1.9, hi ? 6 : 4, true) }
    }
    const { e } = middle(2, 38.0, 37.1, -12.8, 12.8, [-7.2, -2.4, 2.4, 7.2], [-9.55, -4.8, 0, 4.8, 9.55], { mezz: true }); void e
    const at = attic(2, 37.0, -12.8, 12.8, 25, 22.7, [-11.6, -7.2, -2.4, 2.4, 7.2, 11.6], stone); for (const s of [-7.2, -2.4, 2.4, 7.2]) { const u = at.P(s, 0, -0.5); urn(u[0], u[1], 22.7, 1.9) }
    roofTop(cop, -34.5, -25, -27.8, 27.8, 22.85); roofTop(dark, -37, -34.5, -27.8, 27.8, 22.85)
    if (hi) for (const m of [-1, 1]) post(cop, -29.7, m * 9, 4.6, 0.12, 22.8, 23.1)
  }

  // ================= terraces, courts, the storey of 2001
  const X0 = 21.6
  type Court = P2[]
  const north: Court = [[X0, 18.1], [X0, 41.4], [13.5, 41.4], [13.5, 39.3], [-13.5, 39.3], [-13.5, 41.4], [-X0, 41.4], [-X0, 18.1], [-12.3, 18.1], [-12.3, 20.7], [12.6, 20.7], [12.6, 18.1]]
  const south: Court = [[-X0, -17.4], [-X0, -41.4], [-12.6, -41.4], [-12.6, -38.9], [12.5, -38.9], [12.5, -41.4], [X0 + 0.4, -41.4], [X0 + 0.4, -17.4], [12.6, -17.4], [12.6, -19.4], [7.4, -19.4], [7.4, -21.3], [-6.8, -21.3], [-6.8, -19.4], [-12.3, -19.4], [-12.3, -17.4]]
  for (const [ci, court] of (hi ? [north, south] : [[[X0, 18.1], [X0, 41.4], [-X0, 41.4], [-X0, 18.1]], [[-X0, -17.4], [-X0, -41.4], [X0 + 0.4, -41.4], [X0 + 0.4, -17.4]]] as Court[]).entries()) {
    const area = court.reduce((t, a, i) => { const b = court[(i + 1) % court.length]; return t + a[0] * b[1] - b[0] * a[1] }, 0), q = area > 0 ? [...court].reverse() : court
    // walked clockwise: the yard is on the right, the house on the left
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), u: V3 = [dx / L, dy / L, 0], n: V3 = [u[1], -u[0], 0], f: Face = { n, u, P: (s, z, d = 0) => [a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d, z] }
      const turn = (p: P2, o: P2, r: P2) => Math.sign((o[0] - p[0]) * (r[1] - o[1]) - (o[1] - p[1]) * (r[0] - o[0])), e0 = turn(q[(i + q.length - 1) % q.length], a, b), e1 = turn(a, b, q[(i + 2) % q.length])
      const m = L > 5 ? Math.round(L / 5.3) : 0, H: Hole[] = arr(m, (j) => (L * (j + 0.5)) / m).flatMap((s): Hole[] => [{ s, w: 1.7, z0: 3.4, z1: 7.2, arch: true }, { s, w: 1.7, z0: 9.6, z1: 13.9, arch: true }])
      wall(rust, f, 0, L, 0, 17, [])
      for (const h of H) if (hi) block(win, f, h.s - h.w / 2, h.s + h.w / 2, h.z0, h.z1, 0, 0.07, 'f')
      if (L > 1 && hi) strip(stone, f, 0, L, e0, e1, [[0, 8.2], [0.2, 8.4], [0, 8.7]]); if (L < 1) return
      if (!hi) { strip(cop, f, 0, L, e0, e1, [[0.1, 16.8], [-0.4, 19.3]]); return }
      strip(stone, f, 0, L, e0, e1, [[0, 16.3], [0.6, 16.7], [0.3, 17.0]], cop); strip(cop, f, 0, L, e0, e1, [[0.3, 17.0], [-0.4, 19.3]])
    })
    roofTop(rust, -X0, X0 + 0.4, ci ? -41.4 : 18.1, ci ? -17.4 : 41.4, 0.02)
    if (ci && hi) { post(win, 20.6, -24, 1.2, 1.4, 0, 18, 'flrk'); post(met, 20.6, -24, 1.3, 1.5, 18, 18.3, 'flrtkb') } // the glazed lift
  }
  // roofs level with the walk behind the balustrades: planted, brown and green
  { const T = (x0: number, x1: number, y0: number, y1: number) => roofTop(dark, x0, x1, y0, y1, TERR), X = X0 + 0.36
    T(-E - 0.1, -X, -N, N); T(X, E + 0.1, -BY, BY); for (const m of [-1, 1]) { const [a, b] = half(m, BY, N), [c, d] = half(m, YP, N); T(m > 0 ? X : X + 0.44, E + 0.1, a, b); for (const o of [-1, 1]) T(Math.min(o * E, o * PAV), Math.max(o * E, o * PAV), c, d) } T(-X, X, 41.8, N); if (hi) T(-13.1, 13.1, 39.7, 41.8); T(-X, X + 0.44, -N, -41.8); if (hi) T(-12.2, 12.1, -41.8, -39.3)
    T(-X, X, -17, 17.7); if (hi) { T(-11.9, 12.2, 17.7, 20.3); T(-11.9, 12.2, -19, -17); T(-6.4, 7, -20.9, -19) } }
  // the set-back storey: glass and dark shutters under a light grey roof
  const lodge = (x0: number, x1: number, y0: number, y1: number, out: number[]) => {
    const z0 = TERR, z1 = 21.75, o = 0.55
    for (const k of [0, 1, 2, 3]) {
      const D = [x1, y1, -x0, -y0][k], [a, b] = [[y0, y1], [-x1, -x0], [-y1, -y0], [x0, x1]][k], f = face(k, D); if (b - a < 0.5) continue
      block(out.includes(k) ? win : dark, f, a, b, z0, z1 + 0.3, 0, 0, 'f'); if (hi && b - a > 3 && out.includes(k)) { const m = Math.round((b - a) / 5); for (let i = 0; i <= m; i++) { const s = lerp(a + 0.12, b - 0.12, i / m); block(out.includes(k) ? dark : met, f, s - 0.08, s + 0.08, z0, z1, 0, 0.09, 'flr1') } }
      block(dark, f, a - o, b + o, z1, z1, 0, o, 'b')
      strip(met, f, a, b, 1, 1, [[o, z1], [o, z1 + 0.4]])
    }
    roofTop(met, x0 - o, x1 + o, y0 - o, y1 + o, z1 + 0.4)
  }
  for (const m of [-1, 1]) {
    const [a, b] = half(m, BY - 0.3, 48.8), [c, d] = half(m, 28, 48.8), [e, f] = half(m, 48.8, 57.1); void d
    lodge(24.4, 33, a, b, [0]); lodge(-32.7, -24.4, c, half(m, 28, 48.8)[1], [2])
    lodge(13.6, 33, e, f, [m > 0 ? 1 : 3, 0]); lodge(-32.7, -13.6, e, f, [m > 0 ? 1 : 3, 2])
    if (hi) { block(rust, face(0, 34.6), ...half(m, BY + 0.5, 60), TERR, 19.85, -0.35, 0.35, 'flrtk'); block(rust, face(0, -34.8), ...half(m, 28.5, 60), TERR, 19.85, -0.35, 0.35, 'flrtk') } // hedges
  }
  // glazed shed west of the crossing
  { const f = face(2, 19.3); stud(win, face(3, 7.6), [[-22.4, TERR - 0.1], [-18.6, TERR - 0.1], [-18.6, 20.9], [-22.4, 19.9]], -15.2, 0, stone, true); const q: V3[] = [[-22.4, -7.55, 19.94], [-18.65, -7.55, 20.927], [-18.65, 7.55, 20.927], [-22.4, 7.55, 19.94]]; poly(win, q, UP); if (hi) for (let i = 0; i <= 8; i++) { const y = lerp(-7.5, 7.5, i / 8); poly(dark, [[-22.4, y - 0.08, 20.0], [-18.6, y - 0.08, 21.0], [-18.6, y + 0.08, 21.0], [-22.4, y + 0.08, 20.0]], UP) } void f }

  // ================= the east block with the two towers
  {
    const f = face(0, BX), WX = 40.5
    for (const m of [-1, 1]) {
      const [a, b] = half(m, 12.6, BY), c = m * 14.6, [e0, e1] = ends(m, 0, 1)
      cellar(f, a, b, e0, e1, []); for (const [d, z0, z1] of hi ? [[0.45, 0, 0.9], [0.3, 0.9, 4.1], [0.12, 4.5, 8.4]] : [[0.3, 0, 4.1]]) poly(rust, [f.P(m * 12.6, z0, -0.1), f.P(m * 12.6, z0, d), f.P(m * 12.6, z1, d), f.P(m * 12.6, z1, -0.1)], [0, -m, 0])
      const lowW: Hole = { s: c, w: 1.25, z0: 4.5, z1: 7.1 }, slits = [-0.85, 0, 0.85].map((o): Hole => ({ s: c + o, w: 0.42, z0: 14.7, z1: 15.9 })), niche: Hole = { s: c, w: 1.7, z0: 9.9, z1: 13.1, arch: true }
      if (hi) courses(f, a, b, e0, e1, Z2, [lowW], 0.12); strip(stone, f, a, b, e0, e1, hi ? [[0.12, 8.4], [0.34, 8.5], [0.4, 8.8], [0, 8.95]] : [[0, 8.4], [0.4, 8.7], [0, 8.95]], stone, true)
      fill(f, lowW, 0.12, 0.45, win, rust); wall(rust, f, a, b, hi ? 8.95 : 4.5, 24.2, hi ? [...slits, niche] : [])
      if (hi) for (const h of slits) fill(f, h, 0, 0.35, win, stone, 0)
      if (hi) { fill(f, niche, 0, 0.75, stone, stone, 0); block(stone, f, c - 1.2, c + 1.2, 9.6, 9.9, 0, 0.35); for (const o of [-1, 1]) block(stone, f, c + o * 1.06 - 0.2, c + o * 1.06 + 0.2, 9.9, 12.25, 0, 0.1, 'flr') } else fill(f, niche, -0.02, 0, stone)
      // carved frame higher up
      const pn: P2[] = [[c - 1.05, 20.6], [c + 1.05, 20.6], [c + 1.2, 23], [c - 1.2, 23]]; stud(stone, f, pn, 0, 0.16); if (hi) { stud(rust, f, [[c - 0.62, 21], [c + 0.62, 21], [c + 0.62, 22.5], [c - 0.62, 22.5]], 0.16, 0.24); for (const o of [-1, 1]) { limb(stone, f.P(c + o * 0.95, 20.9, 0.2), f.P(c + o * 1.0, 22.9, 0.2), 0.14, 0.22, 5); limb(stone, f.P(c + o * 1.0, 22.9, 0.2), f.P(c + o * 0.3, 23.2, 0.2), 0.2, 0.12, 5) } }
      // side fronts of the block
      const k = m > 0 ? 1 : 3, g2 = face(k, BY), X = (x: number) => (k === 1 ? -x : x), s0 = Math.min(X(WX), X(23.9)), s1 = Math.max(X(WX), X(23.9)), l = k === 1
      const w0 = Math.min(X(WX), X(E)), w1 = Math.max(X(WX), X(E)); cellar(g2, w0, w1, l ? 1 : -1, l ? -1 : 1, []); ground(g2, w0, w1, l ? 1 : -1, l ? -1 : 1, [], false); wall(rust, g2, w0, w1, hi ? 8.95 : 4.5, 19.3, []); wall(rust, g2, s0, s1, 19.3, 24.2, [])
      const fz: P2[] = hi ? [[0, 17.4], [0.16, 17.5], [0.16, 18.1], [0.3, 18.3], [0.3, 18.6], [0, 18.75]] : [[0, 17.4], [0.25, 18.5], [0, 18.75]]; strip(stone, f, a, b, e0, e1, fz); strip(stone, g2, w0, w1, l ? 1 : 0, l ? 0 : 1, fz)
      const hc = (h: Face, x: number, y: number, p: number, q: number, cap = false) => { strip(stone, h, x, y, p, q, hi ? [[0, 23.9], [0.15, 24.0], [0.15, 24.2], [0.75, 24.3], [0.85, 24.75], [-0.2, 24.95]] : [[0, 24.0], [0.8, 24.35], [0.85, 24.75], [-0.2, 24.95]], dark, cap); brackets(h, x, y, 24.0, 24.3, 0.15, 0.62, 0.8, 0.5) }
      hc(f, a, b, m > 0 ? 1 : 1, m > 0 ? 1 : 1); hc(g2, s0, s1, l ? 1 : 0, l ? 0 : 1, true)
      { const h = face(m > 0 ? 3 : 1, -12.6), x = [X(WX), X(37)].map((v) => -v); hc(h, Math.min(...x), Math.max(...x), m > 0 ? 0 : 1, m > 0 ? 1 : 0, true); wall(rust, h, Math.min(...x), Math.max(...x), 19, 24.2, []); if (hi) poly(rust, [[40.2, m * 12.6, 19.5], [40.5, m * 12.6, 19.5], [40.5, m * 12.6, 24.25], [40.2, m * 12.6, 24.25]], [0, -m, 0]) }
      // tower top: carved tier, square dome, lantern of two stages, cross
      const tx = 36.6, ty = m * 14.3, R = 3.1
      square(stone, tx, ty, [[R + 0.06, 24.8], [R, 27.0]], false); square(stone, tx, ty, hi ? [[R, 27.0], [R + 0.45, 27.25], [R + 0.45, 27.5], [R - 0.1, 27.7]] : [[R, 27.0], [R + 0.4, 27.3], [R - 0.1, 27.7]])
      for (const kk of [0, 1, 2, 3]) { const h = face(kk, R + [tx, ty, -tx, -ty][kk], [ty, -tx, -ty, tx][kk]); if (hi) { block(stone, h, -0.95, 0.95, 25.7, 26.75, 0, 0.12); for (const o of [-1, 1]) { block(dark, h, o * 2.0 - 0.75, o * 2.0 + 0.75, 25.6, 26.85, 0, 0.1) } } }
      const dome: P2[] = [[2.5, 27.6], [2.5, 28.1], [2.46, 28.9], [2.32, 29.9], [2.0, 31.0], [1.45, 32.2], [1.12, 32.8]]; square(cop, tx, ty, hi ? dome : [dome[0], dome[3], dome[5], dome[6]], false)
      if (hi) for (const kk of [0, 1, 2, 3]) { const h = face(kk, [tx, ty, -tx, -ty][kk], [ty, -tx, -ty, tx][kk]); for (const o of [-1, 1]) for (let i = 1; i + 1 < dome.length; i++) { const [r0, z0] = dome[i], [r1, z1] = dome[i + 1], A = (r: number, u: number, d: number, z: number) => h.P(o * r * u, z, r + d); for (const [u, m] of [[0.7, -1], [0.88, 1]]) poly(cop, [A(r0, u, 0, z0), A(r0, 0.79, 0.12, z0), A(r1, 0.79, 0.12, z1), A(r1, u, 0, z1)], [h.n[0], h.n[1], 0.4], unit([h.n[0] + h.u[0] * m * o * 0.8, h.n[1] + h.u[1] * m * o * 0.8, 0.5])) } ; block(dark, h, -0.7, 0.7, 28.15, 28.3, 2.45, 2.55) }
      square(cop, tx, ty, hi ? [[1.0, 32.7], [1.4, 32.72], [1.45, 32.95], [1.05, 33.15], [0.95, 33.4], [0.82, 34.15], [1.25, 34.4], [1.3, 34.55], [0.8, 34.75], [0.78, 35.1], [0.92, 35.25], [0.45, 35.45], [0.42, 35.9], [0.08, 36.35]] : [[0.9, 32.6], [1.4, 32.7], [0.85, 34.1], [1.3, 34.5], [0.08, 36.35]])
      if (hi) { for (const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { limb(cop, [tx + i * 1.15, ty + j * 1.15, 33.05], [tx + i * 0.95, ty + j * 0.95, 34.25], 0.26, 0.16, 5) } for (const kk of [0, 1, 2, 3]) { const h = face(kk, [tx, ty, -tx, -ty][kk], [ty, -tx, -ty, tx][kk]); stud(cop, h, arr(8, (i): P2 => [0.42 * Math.cos((i * Math.PI) / 4), 33.75 + 0.38 * Math.sin((i * Math.PI) / 4)]), 0.8, 1.02) } post(cop, tx, ty, 0.05, 0.05, 36.25, 37.0, 'flrtk1'); post(cop, tx, ty, 0.045, 0.24, 36.6, 36.7, 'flrtkb1') } else post(cop, tx, ty, 0.06, 0.06, 36.25, 37.0, 'flrtk1')
      for (const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = tx + i * 2.72, y = ty + j * 2.72; if (hi) square(stone, x, y, [[0.42, 27.5], [0.42, 28.3], [0.25, 28.6]]); turned(stone, x, y, hi ? [[0.2, 28.5], [0.28, 29.3], [0.18, 29.9], [0.3, 30.15], [0.05, 30.5]] : [[0.45, 27.5], [0.12, 30.5]], hi ? 5 : 3, 0, false, hi) }
    }
    { const q = face(0, 40.25); wall(rust, q, -12.75, 12.75, 17, 24.3, []); strip(stone, q, -12.6, 12.6, 0, 0, [[0, 24.3], [0.5, 24.55], [0.5, 24.8], [-0.2, 24.96]], dark, true) }
    // the back of the block and its roof
    const bk = face(2, -23.96); wall(rust, bk, -BY, BY, TERR - 0.2, 24.95, []); if (hi) for (const s of arr(7, (i) => -13.5 + i * 4.5)) fill(bk, { s, w: 1.9, z0: 20.2, z1: 22.4 }, 0.08, 0, win, stone, 0)
    roofTop(cop, 23.9, 40.11, 0.1 - BY, BY - 0.1, 24.9); for (const m of [-1, 1]) roofTop(cop, 40.11, 40.36, m > 0 ? 12.7 : 0.1 - BY, m > 0 ? BY - 0.1 : -12.7, 24.9); block(met, face(0, 25.6), -13, 13, 24.9, 25.45, -1.6, 1.6, 'flrtk')
    if (hi) { post(win, 34, -4.5, 1.0, 1.2, 24.9, 25.4); post(met, 32, 1, 0.8, 1.6, 24.9, 25.9); post(met, 34.5, 4.5, 0.5, 1.2, 24.9, 25.7); post(cop, 29, -2, 0.1, 13, 24.9, 25.15) }

    // the wall behind the columns
    const DW = 39.6, w = face(0, DW), five = [-9.44, -4.72, 0, 4.72, 9.44], doors = [-4.72, 0, 4.72].map((s): Hole => ({ s, w: 2.1, z0: 2.1, z1: 6.5 })), small = [-9.44, 9.44].map((s): Hole => ({ s, w: 1.2, z0: 4.5, z1: 6.9 })), tall = five.map((s): Hole => ({ s, w: 2.6, z0: 10, z1: 15.4 }))
    if (hi) wall(rust, w, -12.6, 12.6, 0, 8.6, [...doors, ...small]); wall(rust, w, -12.6, 12.6, hi ? 8.6 : 0, 17.2, hi ? tall : [])
    for (const m of [-1, 1]) for (const [y, z] of hi ? [[0, 4.3], [4.3, 6.5], [6.5, 8.6], [8.6, 17.2]] : [[0, 17.2]]) poly(rust, [f.P(m * 12.6, y, 0), w.P(m * 12.6, y), w.P(m * 12.6, z), f.P(m * 12.6, z, 0)], [0, -m, 0])
    for (const h of doors) { fill(w, h, 0, 0.6, win, rust, 0); if (hi) { for (let i = 0; i < 5; i++) block(dark, w, h.s - 0.84 + i * 0.42 - 0.06, h.s - 0.84 + i * 0.42 + 0.06, 2.1, 6.2, -0.3, -0.22, 'flr1'); for (const z of [2.15, 3.5, 6.1]) block(dark, w, h.s - 1.05, h.s + 1.05, z, z + 0.16, -0.34, -0.16, 'ftb1') } }
    for (const h of small) fill(w, h, 0, 0.4, win, rust)
    for (const h of tall) {
      fill(w, h, 0, 0.45, win, stone, 0)
      if (hi) { for (const o of [-0.62, 0.62]) block(stone, w, h.s + o - 0.12, h.s + o + 0.12, 10, 15.4, -0.45, -0.18, 'flr'); for (const z of [11.15, 14.0]) block(stone, w, h.s - 1.3, h.s + 1.3, z, z + 0.24, -0.45, -0.16, 'ftb'); stud(stone, w, [[h.s - 0.35, 15.4], [h.s + 0.35, 15.4], [h.s + 0.5, 16.6], [h.s - 0.5, 16.6]], 0, 0.25) }
      if (hi) block(stone, w, h.s - 1.6, h.s + 1.6, 8.6, 8.9, 0, 0.8); if (hi) { balustrade(w, h.s - 1.55, h.s + 1.55, 8.9, 0.95, [h.s - 1.36, h.s + 1.36], { d: 0.72, w: 0.26, step: 0.5, pw: 0.18, cap: stone, post: stone }); for (const o of [-1, 1]) block(stone, w, h.s + o * 1.35 - 0.16, h.s + o * 1.35 + 0.16, 8.0, 8.6, 0, 0.65, 'flrb'); stud(stone, w, [[h.s - 0.8, 7.55], [h.s, 7.05], [h.s + 0.8, 7.55], [h.s + 0.55, 8.4], [h.s - 0.55, 8.4]], 0, 0.3); limb(stone, w.P(h.s - 1.0, 8.2, 0.12), w.P(h.s + 1.0, 8.2, 0.12), 0.16, 0.16, 5) } else block(stone, w, h.s - 1.5, h.s + 1.5, 8.6, 9.85, 0, 0.7, 'ftblr')
    }
    const col = arr(6, (i) => -11.8 + 4.72 * i)
    if (hi) for (const s of col) block(stone, w, s - 0.6, s + 0.6, 2.1, 16.6, 0, 0.35, 'flr')
    // the six columns
    const c = face(0, 42.6); for (const s of col) column(42.6, s, 2.1, 16.6, 0.84, 1.5)
    // entablature, lettering, gable
    const H = 12.75, en = face(0, 43.45); void c
    block(stone, en, -H, H, 16.6, 18.55, DW - 43.45, 0, 'fb'); for (const m of [-1, 1]) { const sd = face(m > 0 ? 1 : 3, H), a = m > 0 ? -43.45 : BX, b = m > 0 ? -BX : 43.45; wall(stone, sd, a, b, 16.6, 18.55, []); pc(sd, a, b, m > 0 ? 1 : 0, m > 0 ? 0 : 1) }
    function pc(h: Face, a: number, b: number, e0: number, e1: number) { strip(stone, h, a, b, e0, e1, hi ? [[0, 16.95], [0.09, 17.0], [0.09, 17.15], [0, 17.2]] : [[0, 16.6], [0, 16.7]]); strip(stone, h, a, b, e0, e1, [[0, 18.4], [0.2, 18.55], [0.2, 18.95], [0.8, 18.95], [0.9, 19.4], [0, 19.55]], dark); brackets(h, a - 0.5 * e0, b + 0.5 * e1, 18.6, 18.95, 0.2, 0.8, 0.8, 0.55) }
    pc(en, -H, H, 1, 1)
    if (hi) letters(dark, 'BUNDESVERWALTUNGSGERICHT', en, 0, 17.38, 0.8, 16.6)
    pediment(en, 0, 2 * H - 0.6, 19.5, 5.0, 1.1, -3.2, 1.02, cop)
    if (!hi) relief(en, 0, 8.6, 19.75, 3.9, 0.35, 0)
    else { // Justice enthroned before a shell; the freed to her right, the condemned to her left
      const z = 19.6; stud(stone, en, [[-1.15, z], [1.15, z], [1.15, 22.6], ...arc({ s: 0, w: 2.3, z0: 0, z1: 23.6 }, 8).reverse(), [-1.15, 22.6]], 0.05, 0.25)
      for (let j = 0; j < 7; j++) { const t = (Math.PI * (j + 0.5)) / 7; stud(stone, en, [[-0.1, 22.5], [0.1, 22.5], [Math.cos(t - 0.13), 22.5 + Math.sin(t - 0.13)], [Math.cos(t + 0.13), 22.5 + Math.sin(t + 0.13)]], 0.25, 0.36) }
      person(stone, on(en, 0, z + 0.3, 0.3, 0.8), 4.4, { sit: true, n: 8 }); limb(stone, en.P(-0.75, z + 1.2, 0.75), en.P(-1.0, z + 3.3, 0.6), 0.08, 0.05)
      for (const [s, h, o] of [[-1.75, 2.9, { arm: -1, lean: 0.1 }], [-3.3, 2.55, { arm: 1, lean: 0.25 }], [-4.8, 2.6, { sit: true, arm: 1, lean: 0.3 }], [-5.9, 2.3, { sit: true, arm: 1 }], [-7.3, 1.75, { lie: true, arm: 1 }], [1.8, 2.8, { sit: true, arm: 1 }], [2.85, 2.7, { arm: 1, lean: 0.3 }], [4.0, 2.4, { arm: 1, lean: 0.35 }], [3.9, 1.5, { lie: true, arm: -1 }], [5.6, 2.2, { sit: true, arm: 1, lean: -0.25 }], [7.6, 1.6, { lie: true, arm: -1 }]] as [number, number, Pose][]) person(stone, on(en, s, z - 0.16, 0.22, 0.75), h, { ...o, n: 5, plain: Math.abs(s) > 4.5 })
    }
    turned(dark, 40.6, 0, [[0.09, 24.9], [0.05, 33.5]], hi ? 6 : 3) // flagpole
  }

  // ================= crossing, drum and dome
  {
    const Q = 12.5, qs = [0, 1, 2, 3].map((k) => face(k, Q))
    qs.forEach((f, k) => {
      const ns = k % 2 === 1, h: Hole = { s: 0, w: ns ? 10 : 9.4, z0: ns ? 20.2 : 19.8, z1: ns ? 26.3 : 25.6, arch: true }
      wall(rust, f, -Q, Q, TERR - 0.2, 30.2, [])
      strip(stone, f, -Q, Q, 1, 1, hi ? [[0, 29.75], [0.15, 29.85], [0.55, 30.1], [0.6, 30.35], [0, 30.5]] : [[0, 29.8], [0.6, 30.2], [0, 30.5]], dark)
      strip(dark, f, -Q, Q, 1, 1, hi ? [[0, 30.5], [0, 31.0], [-0.3, 31.05], [-0.3, 31.5]] : [[0, 30.5], [-0.2, 31.5]])
      // the four arms: on the long axis a gabled house, on the others a blind gable on the wall
      if (ns) {
        const p = face(k, Q + 0.55); wall(rust, p, -8.6, 8.6, TERR - 0.2, 25.2, hi ? [h] : []); for (const m of [-1, 1]) poly(stone, [p.P(m * 8.6, TERR - 0.2), p.P(m * 8.6, TERR - 0.2, -0.55), p.P(m * 8.6, 25.2, -0.55), p.P(m * 8.6, 25.2)], [f.u[0] * m, f.u[1] * m, 0])
        gable(p, 0, 17.6, 25.2, 3.6, 0.5, rust, dark, -0.55); lun(p, h, 0)
      } else {
        const p = face(k, 18), w = 8.5, zr = 29.2, ze = 25.4
        wall(rust, p, -w, w, TERR - 0.2, ze, hi ? [h] : []); for (const m of [-1, 1]) { const sd = face((k + (m > 0 ? 1 : 3)) % 4, w), a = [f.P(0, 0)[0], p.P(0, 0)[0]].map((x) => (sd.u[0] * x)); wall(rust, sd, Math.min(...a), Math.max(...a), TERR - 0.2, ze, []); poly(cop, [f.P(m * (w + 0.5), ze - 0.05), p.P(m * (w + 0.5), ze - 0.05, hi ? 0.5 : 0), p.P(0, zr, hi ? 0.5 : 0), f.P(0, zr)], [f.u[0] * m * 0.5, f.u[1] * m * 0.5, 1]); poly(cop, [f.P(m * (w + 0.5), ze - 0.05), p.P(m * (w + 0.5), ze - 0.05, hi ? 0.5 : 0), p.P(m * w, ze - 0.05, hi ? 0.5 : 0), f.P(m * w, ze - 0.05)], DN)
          const cb = m * 10.6; { const x = k === 0 ? 1 : -1, y = f.P(cb, 0)[1]; post(stone, x * 14.6, y, 2.2, 2.0, TERR - 0.2, 24.2, hi ? 'flrk' : 'flrtk', dark); if (hi) square(dark, x * 14.6, y, [[2.35, 24.2], [2.35, 24.45], [0.1, 25.3]]); if (hi) post(dark, x * 14.6, y, 2.35, 2.35, 24.2, 24.3, 'b') } }
        gable(p, 0, 2 * w + 1, ze - (hi ? 0.1 : 0.05), zr - ze + (hi ? 0.1 : 0.05), 0.5, rust, dark, 0); lun(p, h, 0); if (hi) for (const m of [-1, 1]) poly(rust, [p.P(m * 8.5, 25.3, 0), p.P(m * 9, 25.3, 0), p.P(m * 9, 25.36, 0), p.P(m * 8.5, 25.54, 0)], neg(p.n))
      }
      // parapet with balustrade, shield in the middle, eagles on the corner pedestals
      const f2 = face(k, Q - 0.3); balustrade(f2, -Q + 1.6, Q - 1.6, 31.5, 1.45, [-6.6, -1.7, 1.7, 6.6], { d: 0, w: 0.4, step: 1.15, pw: 0.5 })
      if (hi) block(stone, f2, -1.5, 1.5, 31.5, 33.2, -0.6, 0.25, 'flrtk'); const cs: Hole = { s: 0, w: 2.2, z0: 32, z1: 34.4, arch: true }; stud(stone, f2, [[-1.1, hi ? 33.2 : 31.5], [1.1, hi ? 33.2 : 31.5], ...(hi ? arc(cs, AN).reverse() : [[0, 35]] as P2[])], -0.5, 0.2, dark, true); if (hi) { const u = f2.P(0, 0, -0.15); urn(u[0], u[1], 34.3, 1.3) } if (hi) stud(stone, f2, [[0, 31.7], [0.62, 32.4], [0.5, 33.5], [-0.5, 33.5], [-0.62, 32.4]], 0.25, 0.42)
      // steps up to the drum
      const st = hi ? 3 : 1; if (!hi) strip(dark, face(k, 10.9), -10.9, 10.9, 1, 1, [[0, 32], [-1.6, 35.75]]); else for (let i = 0; i < st; i++) { const r = lerp(10.9, 9.55, i / (st - 1)), z0 = 32 + ((35.7 - 32) * i) / st, z1 = 32 + ((35.7 - 32) * (i + 1)) / st, n = lerp(10.9, 9.55, Math.min(1, (i + 1) / (st - 1))); strip(dark, face(k, r), -r, r, 1, 1, [[0, i ? z0 : 31.7], [0, z1], [i === st - 1 ? -0.35 : n - r, z1 + 0.001]]) }
      strip(dark, face(k, Q - 0.7), -Q + 0.7, Q - 0.7, 1, 1, [[0.45, 31.48], [-1.6, 32.1]])
      // drum
      const R = 9.25, d = face(k, R), five = [-4.0, -2.0, 0, 2.0, 4.0].map((s) => s * 0.92), rec = 0.62
      wall(rust, d, -R, R, 35.7, 40.5, hi ? [{ s: 0, w: 11, z0: 36, z1: 40 }] : []); const b = face(k, hi ? R - rec : R), wn = five.map((s): Hole => ({ s, w: 0.85, z0: 36.3, z1: 38.4 }))
      if (!hi) { block(win, b, -5, 5, 36.2, 39.6, 0, 0.08, 'f'); for (let i = 0; i < 6; i++) block(stone, b, -5.32 + 2 * i, -4.68 + 2 * i, 36, 40, 0, 0.3, 'flr1') }
      else {
      wall(rust, b, -5.5, 5.5, 36, 40, wn); for (const m of [-1, 1]) poly(stone, [d.P(m * 5.5, 36), b.P(m * 5.5, 36), b.P(m * 5.5, 40), d.P(m * 5.5, 40)], [f.u[0] * -m, f.u[1] * -m, 0]); poly(dark, [d.P(-5.5, 36), d.P(5.5, 36), b.P(5.5, 36), b.P(-5.5, 36)], UP); poly(stone, [d.P(-5.5, 40), d.P(5.5, 40), b.P(5.5, 40), b.P(-5.5, 40)], DN)
      for (const h2 of wn) { fill(b, h2, 0, 0.3, win, stone, 1); stud(win, b, arr(6, (i): P2 => { const t = (i / 6) * 2 * Math.PI; return [h2.s + 0.34 * Math.cos(t), 39.25 + 0.34 * Math.sin(t)] }), 0, 0.07, stone) }
      for (let i = 0; i < 6; i++) { const q = b.P(-5.0 + 2.0 * i, 0, 0.32); turned(stone, q[0], q[1], [[0.42, 36], [0.32, 36.3], [0.29, 39.5], [0.42, 40]], 5, 0, false, false) }
      }
      strip(stone, d, -R, R, 1, 1, hi ? [[0, 40.4], [0.12, 40.5], [0.12, 40.75], [0.3, 40.85], [0.95, 40.95], [1.0, 41.2]] : [[0, 40.4], [1.0, 41.0]]); strip(cop, d, -R, R, 1, 1, hi ? [[1.0, 41.2], [1.08, 41.45], [0.2, 41.54]] : [[1.0, 41.0], [1.05, 41.45], [0.2, 41.6]]); brackets(d, -R, R, 40.72, 40.95, 0.1, 0.62, 1.1, 0.6)
      if (hi) strip(dark, d, -R, R, 1, 1, [[0.4, 41.42], [0.3, 41.6], [0.1, 42.3], [-0.6, 42.4]]); else strip(dark, d, -R, R, 1, 1, [[0.2, 41.5], [-0.25, 42.4], [-0.7, 42.4]])
    })
    /** A half-round window with its stone ring and mullions. */
    function lun(p: Face, h: Hole, d: number) {
      fill(p, h, d, 0.48, win, stone, 0)
      if (!hi) return
      for (const s of [-0.25, 0.25]) block(stone, p, s * h.w - 0.18, s * h.w + 0.18, h.z0, h.z1 - (h.w / 2) * 0.16, -0.48, -0.2, 'flr'); block(dark, p, -h.w / 2, h.w / 2, h.z1 - h.w / 2 - 0.1, h.z1 - h.w / 2 + 0.1, -0.48, -0.35, 'ftb')
      for (let i = 0; i < 4; i++) { const s = [-0.38, -0.13, 0.13, 0.38][i] * h.w, t = h.z1 - h.w / 2 + Math.sqrt(Math.max(0, (h.w / 2) ** 2 - s * s)); block(dark, p, s - 0.05, s + 0.05, h.z0, t, -0.48, -0.4, 'f') }
    }
    // corner pedestals with a seated figure on an eagle, torch raised; obelisks at the dome's foot
    for (const i of [-1, 1]) for (const j of [-1, 1]) {
      const x = i * 11.35, y = j * 11.35; square(dark, x, y, hi ? [[1.12, 31.0], [1.12, 31.6], [1.05, 31.7], [1.1, 33.8], [1.3, 33.95], [1.3, 34.3]] : [[1.2, 31.0], [1.2, 34.3]])
      const c = Math.SQRT1_2, M = (a: number, b: number, z: number): V3 => [x + (-j * a + i * b) * c, y + (i * a + j * b) * c, 34.3 + z]
      if (hi) { eagle(dark, (a, b, z) => M(a, b + 0.35, z), 3.6, 7); person(dark, (a, b, z) => M(a, b - 0.25, z + 0.65), 2.55, { sit: true, torch: cop, arm: -1, n: 7 }) }
      else { stud(dark, { n: [i * c, j * c, 0], u: [-j * c, i * c, 0], P: (s, z, d = 0) => M(s, d, z - 34.3) }, [[-1.7, 35.3], [0, 34.2], [1.7, 35.3]], -0.6, 0.6, dark, true); person(dark, (a, b, z) => M(a, b - 0.1, z + 0.6), 2.6, { sit: true, torch: cop, arm: -1, n: 4 }) }
      const u = i * 9.2, v = j * 9.2; square(stone, u, v, hi ? [[0.75, 41.4], [0.7, 42.6], [0.52, 42.8], [0.26, 46.7], [0, 47.1]] : [[0.75, 41.4], [0.1, 47.1]], false); if (hi) turned(stone, u, v, [[0.6, 42.9], [0.95, 43.25], [0.5, 43.8]], 8, 0, false, false, 0.12)
    }
    // the dome, square in plan
    const prof: P2[] = [[8.95, 42.3], [8.55, 43.9], [7.98, 46.1], [7.1, 48.2], [5.62, 50.6], [4.1, 52.5], [2.6, 54.5]]
    square(cop, 0, 0, hi ? prof : [prof[0], prof[2], prof[3], prof[4], prof[5], prof[6]], false)
    const at = (z: number): number => { for (let i = 0; i + 1 < prof.length; i++) if (z <= prof[i + 1][1]) return lerp(prof[i][0], prof[i + 1][0], (z - prof[i][1]) / (prof[i + 1][1] - prof[i][1])); return prof[prof.length - 1][0] }
    const pitch = (z: number) => (z < 50.6 ? lerp(2.12, 1.95, (z - 42.3) / 8.3) : lerp(1.95, 0.95, (z - 50.6) / 3.9)), rim = (z: number) => lerp(1.45, 0.42, (z - 42.3) / 12.2)
    for (let k = 0; k < 4; k++) {
      const f = face(k, 0), up: V3 = [f.n[0], f.n[1], 0.5]
      /** A raised band from level to level: its left and right edges by height. */
      const band = (l: (z: number) => number, r: (z: number) => number, zs: number[], o: number, sides = true, flat = false) => { for (let i = 0; i + 1 < zs.length; i++) { const [z0, z1] = [zs[i], zs[i + 1]], A = (s: number, z: number, d: number) => f.P(s, z + d * 0.35, at(z) + d), M = (z: number) => (l(z) + r(z)) / 2, up1: V3 = [0, 0, 0.35 + (z0 + z1 - 88) * 0.055]
        if (flat) { poly(cop, [A(l(z0), z0, o), A(r(z0), z0, o), A(r(z1), z1, o), A(l(z1), z1, o)], up, unit([f.n[0], f.n[1], up1[2]])); if (sides) for (const [q, m] of [[l, -1], [r, 1]] as [typeof l, number][]) poly(cop, [A(q(z0), z0, 0), A(q(z0), z0, o), A(q(z1), z1, o), A(q(z1), z1, 0)], [f.u[0] * m, f.u[1] * m, 0], [f.u[0] * m, f.u[1] * m, 0]) }
        else for (const [q, m] of [[l, -1], [r, 1]] as [typeof l, number][]) poly(cop, [A(q(z0), z0, 0), A(M(z0), z0, o), A(M(z1), z1, o), A(q(z1), z1, 0)], up, unit([f.n[0] + f.u[0] * m * 0.8, f.n[1] + f.u[1] * m * 1.5, 0.7])) } }
      const Zs = prof.map((x) => x[1])
      if (hi) for (const m of [-1, 1]) band(m > 0 ? (z) => at(z) - rim(z) : (z) => -at(z) - 0.0, m > 0 ? (z) => at(z) : (z) => -at(z) + rim(z), Zs, 0.13, true, true)
      for (const i of hi ? [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5] : [-0.5, 0.5]) {
        const c = (z: number) => i * pitch(z); let top = Zs[Zs.length - 1]; for (let z = 42.4; z < top; z += 0.1) if (Math.abs(c(z)) + 0.2 > at(z) - rim(z)) { top = z; break }
        const zs = [...(hi ? Zs : [42.3, 50.6, 54.5]).filter((z) => z < top - 0.3), top], w = hi ? 0.24 : 0.26; if (zs.length < 2) continue
        band((z) => c(z) - w, (z) => c(z) + w, zs, 0.26, hi)
      }
      if (hi) {
        for (let i = -4; i <= 3; i++) { const c = i * pitch(43); block(dark, f, c + pitch(43) / 2 - 0.26, c + pitch(43) / 2 + 0.26, 41.95, 42.45, 8.9, 9.4, 'flrt1') }
        band(() => -7, () => 7, [43.95, 44.2], 0.1, true, true)
        for (let i = -2; i <= 2; i++) { const z = 50.1, c = i * pitch(z), sl = (at(z + 0.8) - at(z - 0.8)) / 1.6, el = arr(7, (j) => { const t = (j / 7) * 2 * Math.PI; return [c + 0.62 * Math.cos(t), 0.85 * Math.sin(t)] as P2 }); const Pt = (s: number, v: number, o: number) => f.P(s, z + v * 0.86 + o * 0.6, at(z) + sl * v * 0.86 + o); poly(cop, el.map(([s, v]) => Pt(s, v, 0.26)), up); el.forEach((a, j) => { const b = el[(j + 1) % 7]; poly(cop, [Pt(a[0], a[1], -0.05), Pt(b[0], b[1], -0.05), Pt(b[0], b[1], 0.26), Pt(a[0], a[1], 0.26)], [f.u[0] * (a[0] - c), f.u[1] * (a[0] - c), a[1]], unit([f.u[0] * (a[0] - c) + f.n[0] * 0.3, f.u[1] * (a[0] - c) + f.n[1] * 0.3, a[1]])) }) }
      }
    }
    // the lantern: four piers, an arch to every side, open through
    square(cop, 0, 0, hi ? [[3.0, 54.3], [3.0, 54.75], [2.7, 54.9], [2.6, 55.5], [2.75, 55.6], [2.75, 55.95], [2.2, 56.0]] : [[3.0, 54.3], [2.7, 55.0], [2.7, 55.95]])
    for (let k = 0; k < 4; k++) {
      const R = 1.95, f = face(k, R), h: Hole = { s: 0, w: 1.7, z0: 55.9, z1: 58.3, arch: true }, t = 0.45, b = face((k + 2) % 4, -(R - t))
      wall(dark, f, -R, R, 55.9, 58.6, [h]); wall(dark, b, -R + t, R - t, 55.9, 58.6, [h])
      const q: P2[] = [[-0.85, 55.9], ...arc(h, AN), [0.85, 55.9]]; for (let i = 0; i + 1 < q.length; i++) { const [A, B] = [q[i], q[i + 1]]; poly(dark, [f.P(A[0], A[1]), f.P(B[0], B[1]), f.P(B[0], B[1], -t), f.P(A[0], A[1], -t)], [-f.u[0] * (A[0] + B[0]), -f.u[1] * (A[0] + B[0]), 57 - (A[1] + B[1]) / 2 > 0 ? 0 : -1]) }
      strip(cop, f, -R, R, 1, 1, hi ? [[0, 58.4], [0.2, 58.5], [0.25, 58.75], [0.75, 58.85], [0.85, 59.15], [-0.4, 59.4]] : [[0, 58.4], [0.85, 59.0], [-0.4, 59.4]])
      if (hi) { for (const m of [-1, 1]) block(cop, f, m * 1.55 - 0.3, m * 1.55 + 0.3, 56, 58.45, 0, 0.12, 'flr'); block(cop, f, -0.85, 0.85, 56.5, 56.6, -0.2, -0.1, 'ftbk'); const r1 = arc(h, 8, 0.2), r0 = arc(h, 8); for (let i = 0; i < 8; i++) stud(cop, f, [r0[i], r0[i + 1], r1[i + 1], r1[i]], 0, 0.1) }
    }
    poly(dark, [[-1.6, -1.6, 58.6], [1.6, -1.6, 58.6], [1.6, 1.6, 58.6], [-1.6, 1.6, 58.6]], DN)
    for (const i of [-1, 1]) for (const j of [-1, 1]) { // scrolls against the corners, small urns over them
      const c = Math.SQRT1_2, F: Face = { n: [-j * c, i * c, 0], u: [i * c, j * c, 0], P: (s, z, d = 0) => [i * c * s - j * c * d, j * c * s + i * c * d, z] }
      if (hi) { for (const q of [[[2.6, 56.0], [3.75, 56.0], [3.85, 56.45], [3.45, 57.0], [2.6, 57.2]], [[2.6, 57.2], [3.35, 57.05], [3.1, 57.7], [2.6, 57.8]], [[2.6, 57.8], [3.12, 57.7], [3.3, 58.4], [2.6, 58.5]]] as P2[][]) stud(cop, F, q, -0.26, 0.26, cop, true) } else stud(cop, F, [[2.6, 56], [3.75, 56], [2.8, 58.3]], -0.26, 0.26, cop, true)
      turned(cop, i * 2.35, j * 2.35, hi ? [[0.24, 59.15], [0.24, 59.5], [0.12, 59.6], [0.22, 59.95], [0.2, 60.2], [0.1, 60.3], [0.13, 60.5], [0, 60.8]] : [[0.26, 59.1], [0.05, 60.8]], hi ? 6 : 3, 0, false, hi)
    }
    square(cop, 0, 0, hi ? [[1.75, 59.35], [1.75, 59.7], [1.6, 59.8], [1.5, 60.4], [1.22, 61.1], [0.85, 61.6], [0.95, 61.7], [0.95, 61.85], [0.72, 61.95], [0.62, 62.8], [0.75, 62.9], [0.75, 63.0]] : [[1.75, 59.35], [1.22, 61.1], [0.65, 62.0], [0.7, 63]])
    // "Die Wahrheit": bronze, torch in the raised right hand
    person(cop, (a, b, z) => [b, a, 63 + z], 4.02, { torch: cop, arm: 1, n: hi ? 10 : 4 })
  }

  // ================= steps, carriage way and ramps before the portico
  {
    const deck = 2.1, plat = 0.7, st = rust
    poly(st, [[39.6, -14.4, deck], [48.4, -12.9, deck], [48.4, 12.9, deck], [39.6, 14.4, deck]], UP)
    const n = hi ? 9 : 4, X = 48.4, run = 3.5, S = 12.95
    for (let i = 0; i < n; i++) { const x = X + (run * i) / n, z0 = deck - ((deck - plat) * (i + 1)) / n, z1 = deck - ((deck - plat) * i) / n, x1 = X + (run * (i + 1)) / n; poly(st, [[x, -S, z0], [x, S, z0], [x, S, z1], [x, -S, z1]], [1, 0, 0]); if (i + 1 < n) poly(st, [[x, -S, z0], [x1, -S, z0], [x1, S, z0], [x, S, z0]], UP) }
    const Xe = 56; poly(st, [[X, -15.8, plat], [Xe, -15.8, plat], [Xe, 15.8, plat], [X, 15.8, plat]], UP)
    for (let i = 0; i < 2; i++) { const x = Xe + i * 0.8, z1 = i ? 0.42 : plat, z0 = i ? 0 : 0.42, w = 15.8; poly(st, [[x, -w, z0], [x, w, z0], [x, w, z1], [x, -w, z1]], [1, 0, 0]); if (i < 1) poly(st, [[x, -w, z0], [x + 0.8, -w, z0], [x + 0.8, w, z0], [x, w, z0]], UP) }
    for (const m of [-1, 1]) {
      for (const y of [7.8, 12.4]) { post(stone, 50.4, m * y, 0.83, 0.85, plat, hi ? 2.85 : 3.05, 'flrtk'); if (hi) post(stone, 50.4, m * y, 0.98, 1.0, 2.85, 3.05, 'flrtkb1'); if (hi) turned(dark, 50.4, m * y, hi ? [[0.3, 3.05], [0.6, 3.2], [0.95, 3.65]] : [[0.3, 3.05], [0.95, 3.65]], hi ? 8 : 4) }
      // a wall with a coping along a bent line; tops given per point
      const wallAlong = (q: [number, number, number][], th: number) => {
        const off = q.map((p, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] as P2 }), W = (i: number, s: number, w: number, z: number): V3 => [q[i][0] + off[i][0] * s * w, m * (q[i][1] + off[i][1] * s * w), z]
        for (let i = 0; i + 1 < q.length; i++) { for (const s of [-1, 1]) { const to: V3 = [off[i][0] * s, m * off[i][1] * s, 0]; poly(st, [W(i, s, th, 0), W(i + 1, s, th, 0), W(i + 1, s, th, q[i + 1][2]), W(i, s, th, q[i][2])], to);  } const h = 0, t = th; poly(stone, [W(i, -1, t, q[i][2] + h), W(i, 1, t, q[i][2] + h), W(i + 1, 1, t, q[i + 1][2] + h), W(i + 1, -1, t, q[i + 1][2] + h)], UP) }
        for (const [i, j] of [[0, 1], [q.length - 1, q.length - 2]]) poly(st, [W(i, -1, th, 0), W(i, 1, th, 0), W(i, 1, th + 0, q[i][2]), W(i, -1, th, q[i][2])], [q[i][0] - q[j][0], m * (q[i][1] - q[j][1]), 0])
      }
      const thin = <T>(q: T[]) => (hi ? q : q.filter((_, i) => i % 3 === 0 || i === q.length - 1)), inner = [[43.2, 14.9, 2.6], [43.7, 17.4, 2.4], [45.3, 20.6, 2.1], [47.1, 23.05, 1.8], [49.1, 25.7, 1.5], [51.6, 27.85, 1.2], [53.5, 29.5, 1.05], [54.8, 32.6, 0.9]] as [number, number, number][]
      wallAlong(thin([[49, 12.9, 2.4], [49.2, 15.2, 2.35], [50.2, 17.2, 2.2], [52.1, 18.4, 2.0], [54.2, 18.5, 1.8], [56.0, 17.6, 1.6], [56.8, 16.2, 1.4]]), 0.28)
      wallAlong(hi ? inner : [0, 2, 4, 6, 7].map((i) => inner[i]), 0.26)
      // the platform runs on to the curved wall and is closed at its ends
      { const e = hi ? 17.6 : 16.57, q: P2[] = hi ? [[48.4, 15.8], [50.2, 17.2], [52.1, 18.4], [54.2, 18.5], [56, e], [56, 15.8]] : [[48.4, 15.8], [52.1, 18.4], [56, e], [56, 15.8]]
        poly(st, q.map(([x, y]): V3 => [x, m * y, plat]), UP); poly(st, [[56, m * 15.8, 0], [56, m * e, 0], [56, m * e, plat], [56, m * 15.8, plat]], [1, 0, 0]); poly(st, [[56, m * 15.8, 0], [56.8, m * 15.8, 0], [56.8, m * 15.8, 0.42], [56, m * 15.8, 0.42]], [0, m, 0]) }
      // the ramp between them
      const L: [number, number, number, number, number][] = [[39.6, 14.4, 48.4, 12.9, deck], hi ? [43.7, 17.4, 49.2, 15.2, 1.95] : [43.2, 14.9, 48.8, 13.5, 2.05], [45.3, 20.6, 52.1, 18.4, 1.45], [49.1, 25.7, 56, 18.6, 0.85], [53.5, 29.5, 58.4, 21.5, 0.52], [54.7, 32.5, 60.2, 25.5, 0.36]] // its foot runs into the street, which lies up to 0.4 m higher here
      for (let i = 0; i + 1 < L.length; i++) { const [a, b] = [L[i], L[i + 1]]; poly(st, [[a[0], m * a[1], a[4]], [a[2], m * a[3], a[4]], [b[2], m * b[3], b[4]]], UP); poly(st, [[a[0], m * a[1], a[4]], [b[2], m * b[3], b[4]], [b[0], m * b[1], b[4]]], UP); poly(st, [[a[2], m * a[3], 0], [b[2], m * b[3], 0], [b[2], m * b[3], b[4]], [a[2], m * a[3], a[4]]], [1, -m, 0]) }
      poly(st, [[54.7, m * 32.5, 0], [60.2, m * 25.5, 0], [60.2, m * 25.5, 0.36], [54.7, m * 32.5, 0.36]], [0.8, m * 0.6, 0])
      { const q = hi ? [43.7, 17.4, 1.95] : [43.2, 14.9, 2.05]; poly(st, [[39.6, m * 14.4, 0], [q[0], m * q[1], 0], [q[0], m * q[1], q[2]], [39.6, m * 14.4, deck]], [-1, m, 0]) }
    }
  }
  // from the building's own middle to the anchor
  for (const p of Object.values(g)) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= 0.6; p.pos[i + 2] += 0.4 }
  return g
}

/** Roman capitals with serifs, drawn as strokes 'x0 y0 x1 y1 w' in a cell 1 high; thick stems, thin joins. */
const GLYPH: Record<string, [number, number[][]]> = {
  B: [0.62, [[0.14, 0, 0.14, 1, 0.15], [0.14, 0.95, 0.4, 0.95, 0.09], [0.14, 0.52, 0.42, 0.52, 0.09], [0.14, 0.05, 0.42, 0.05, 0.09], [0.4, 0.95, 0.5, 0.74, 0.13], [0.5, 0.74, 0.4, 0.52, 0.13], [0.42, 0.52, 0.55, 0.28, 0.14], [0.55, 0.28, 0.42, 0.05, 0.14]]],
  U: [0.74, [[0.16, 0.25, 0.16, 1, 0.14], [0.6, 0.25, 0.6, 1, 0.09], [0.16, 0.27, 0.3, 0.05, 0.12], [0.3, 0.05, 0.47, 0.05, 0.1], [0.47, 0.05, 0.6, 0.27, 0.1], [0.03, 0.97, 0.29, 0.97, 0.06], [0.48, 0.97, 0.72, 0.97, 0.06]]],
  N: [0.76, [[0.14, 0, 0.14, 1, 0.09], [0.62, 0, 0.62, 1, 0.09], [0.14, 0.95, 0.62, 0.08, 0.15], [0.02, 0.03, 0.27, 0.03, 0.06], [0.5, 0.97, 0.75, 0.97, 0.06]]],
  D: [0.72, [[0.14, 0, 0.14, 1, 0.15], [0.14, 0.95, 0.4, 0.95, 0.09], [0.14, 0.05, 0.4, 0.05, 0.09], [0.4, 0.95, 0.6, 0.68, 0.13], [0.6, 0.7, 0.6, 0.3, 0.14], [0.6, 0.32, 0.4, 0.05, 0.13]]],
  E: [0.58, [[0.14, 0, 0.14, 1, 0.15], [0.14, 0.95, 0.52, 0.95, 0.09], [0.14, 0.52, 0.42, 0.52, 0.08], [0.14, 0.05, 0.54, 0.05, 0.09], [0.5, 0.78, 0.5, 0.97, 0.06], [0.52, 0.02, 0.52, 0.24, 0.06]]],
  S: [0.54, [[0.46, 0.8, 0.3, 0.95, 0.1], [0.3, 0.95, 0.12, 0.76, 0.13], [0.12, 0.76, 0.42, 0.42, 0.14], [0.42, 0.42, 0.42, 0.2, 0.13], [0.42, 0.2, 0.25, 0.05, 0.11], [0.25, 0.05, 0.08, 0.22, 0.1]]],
  V: [0.72, [[0.12, 1, 0.37, 0.02, 0.15], [0.6, 1, 0.37, 0.02, 0.09], [0.01, 0.97, 0.26, 0.97, 0.06], [0.48, 0.97, 0.71, 0.97, 0.06]]],
  R: [0.66, [[0.14, 0, 0.14, 1, 0.15], [0.14, 0.95, 0.4, 0.95, 0.09], [0.14, 0.5, 0.4, 0.5, 0.09], [0.4, 0.95, 0.52, 0.73, 0.13], [0.52, 0.73, 0.4, 0.5, 0.13], [0.34, 0.5, 0.6, 0.02, 0.15]]],
  W: [1.0, [[0.1, 1, 0.3, 0.02, 0.14], [0.5, 1, 0.3, 0.02, 0.09], [0.5, 1, 0.7, 0.02, 0.14], [0.9, 1, 0.7, 0.02, 0.09], [0.0, 0.97, 0.22, 0.97, 0.06], [0.8, 0.97, 1.0, 0.97, 0.06]]],
  A: [0.74, [[0.36, 1, 0.12, 0, 0.09], [0.36, 1, 0.62, 0, 0.15], [0.2, 0.34, 0.54, 0.34, 0.08], [0.0, 0.03, 0.24, 0.03, 0.06], [0.48, 0.03, 0.74, 0.03, 0.06]]],
  L: [0.56, [[0.14, 0, 0.14, 1, 0.15], [0.14, 0.05, 0.52, 0.05, 0.09], [0.5, 0.02, 0.5, 0.26, 0.06], [0.02, 0.97, 0.28, 0.97, 0.06]]],
  T: [0.66, [[0.33, 0, 0.33, 1, 0.15], [0.04, 0.95, 0.62, 0.95, 0.09], [0.05, 0.76, 0.05, 0.97, 0.06], [0.61, 0.76, 0.61, 0.97, 0.06], [0.2, 0.03, 0.46, 0.03, 0.06]]],
  G: [0.72, [[0.6, 0.78, 0.4, 0.95, 0.1], [0.4, 0.95, 0.13, 0.65, 0.13], [0.13, 0.67, 0.13, 0.33, 0.14], [0.13, 0.35, 0.4, 0.05, 0.13], [0.4, 0.05, 0.6, 0.12, 0.1], [0.6, 0.08, 0.6, 0.44, 0.13], [0.46, 0.44, 0.7, 0.44, 0.06]]],
  I: [0.3, [[0.15, 0, 0.15, 1, 0.15], [0.02, 0.97, 0.28, 0.97, 0.06], [0.02, 0.03, 0.28, 0.03, 0.06]]],
  C: [0.7, [[0.6, 0.78, 0.4, 0.95, 0.1], [0.4, 0.95, 0.13, 0.65, 0.13], [0.13, 0.67, 0.13, 0.33, 0.14], [0.13, 0.35, 0.4, 0.05, 0.13], [0.4, 0.05, 0.62, 0.22, 0.1]]],
  H: [0.78, [[0.15, 0, 0.15, 1, 0.15], [0.62, 0, 0.62, 1, 0.15], [0.15, 0.52, 0.62, 0.52, 0.08]]],
}
function letters(p: Part, text: string, f: Face, c: number, z: number, h: number, total: number) {
  const w = [...text].reduce((a, t) => a + GLYPH[t][0] * h, 0), gap = (total - w) / (text.length - 1); let s = c - total / 2
  for (const t of text) {
    const [cw, st] = GLYPH[t]
    st.forEach(([x0, y0, x1, y1, b], i) => { const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = (-(y1 - y0) / l) * (b / 2), ny = ((x1 - x0) / l) * (b / 2), q: P2[] = [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]; const Q = q.map(([x, y]) => f.P(s + x * h, z + y * h, 0.09 + (i % 3) * 0.004)); poly(p, Q, f.n) })
    s += cw * h + gap
  }
}

// ================= colours, night, files
/** What the floodlights reach at night: corners and columns warm, drum, dome and figure brightest. */
function flood(p: V3): number {
  const [x, y, z] = [p[0] + 0.6, p[1] + 0.4, p[2]]
  if (z > 54.2 && Math.abs(x) < 5) return 1
  if (z > 35 && Math.hypot(x, y) < 16) return z > 41.4 ? 0.8 : 0.6
  if (x > 32 && z > 24.5) return 0.4
  if (z > 19.5) return x > 40 ? 0.35 : z > 30 ? 0.25 : 0.08
  if (x > 39 && Math.abs(y) < 13.2) return z < 9 ? 0.75 : 0.45
  const e = Math.abs(y) > 46 ? 1 : Math.abs(x) > 34 ? 0.4 : 0.5
  return Math.abs(x) > 22 && Math.abs(x) < 34 && Math.abs(y) < 45 ? 0 : Math.abs(x) < 23 && Math.abs(y) < 45 ? 0 : e * (0.62 - 0.015 * z)
}
export const parts = (g: G): { part: Part; material: MaterialSpec }[] => [
  { part: g.stone, material: { ...finish('leipzig-ochre-sandstone', 0xd3c19c), floodlight: flood } },
  { part: g.rust, material: { ...finish('leipzig-rustic-sandstone', 0xc2aa80), floodlight: flood } },
  { part: g.dark, material: { ...finish('leipzig-dark-stone-and-slate', 0x8e7f65) } },
  { part: g.cop, material: { ...finish('leipzig-green-copper', 0x90c2af), floodlight: flood } },
  { part: g.met, material: finish('leipzig-grey-roof-metal', 0xb3b7ba) },
  { part: g.win, material: { ...PALETTE.window, color: 0x3b4450 } },
]
/**
 * Takes out the triangles nobody can see: no sample point on them reaches the sky or an eye that stands
 * in the open 15 or 60 m away. (Looking only for the sky would also take the soffits between the roofs.)
 * Then gives the backs such an eye does see a front of their own, the largest in its view first, at most `room` of them.
 */
function cull(list: { part: Part }[], far: number, room: number, step = 0.3): [number, number] {
  const P: number[] = []; for (const { part: { pos } } of list) for (let i = 0; i < pos.length; i += 3) P.push(pos[i], -pos[i + 2], pos[i + 1])
  const T = Float64Array.from(P), n = T.length / 9, ord = Int32Array.from({ length: n }, (_, i) => i), box: number[] = [], kid: number[] = [], stack = new Int32Array(128)
  const out = new Uint8Array(n)
  const make = (a: number, b: number): number => { // boxes in boxes
    const id = kid.length / 3, lo = [1e9, 1e9, 1e9], up = [-1e9, -1e9, -1e9]; kid.push(-1, a, b); box.push(0, 0, 0, 0, 0, 0)
    for (let i = a; i < b; i++) for (let q = 0; q < 9; q++) { const x = T[ord[i] * 9 + q]; lo[q % 3] = Math.min(lo[q % 3], x); up[q % 3] = Math.max(up[q % 3], x) }
    for (let q = 0; q < 3; q++) { box[id * 6 + q] = lo[q] - 1e-6; box[id * 6 + 3 + q] = up[q] + 1e-6 }
    if (b - a <= 4) return id
    const w = lo.map((x, q) => up[q] - x), ax = w.indexOf(Math.max(...w)), mid = (a + b) >> 1, c = (t: number) => T[t * 9 + ax] + T[t * 9 + 3 + ax] + T[t * 9 + 6 + ax]
    ord.subarray(a, b).sort((x, y) => c(x) - c(y)); const l = make(a, mid), r = make(mid, b); kid[id * 3] = l; kid[id * 3 + 1] = r; kid[id * 3 + 2] = -1
    return id
  }
  make(0, n)
  /** Is the way from `o` along `d` free up to `far`, or to the ground? */
  const free = (o: V3, d: V3, far: number, self: number): boolean => {
    if (d[2] < 0) far = Math.min(far, o[2] / -d[2]); const inv = d.map((x) => 1 / (x || 1e-12)); let sp = 0; stack[sp++] = 0
    while (sp) {
      const q = stack[--sp], b = q * 6; let t0 = 0, t1 = far
      for (let a = 0; a < 3; a++) { const u = (box[b + a] - o[a]) * inv[a], v = (box[b + 3 + a] - o[a]) * inv[a]; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)) }
      if (t0 > t1) continue
      if (kid[q * 3] >= 0) { stack[sp++] = kid[q * 3]; stack[sp++] = kid[q * 3 + 1]; continue }
      for (let i = kid[q * 3 + 1]; i < kid[q * 3 + 2]; i++) {
        const t = ord[i], c = t * 9; if (t === self || out[t]) continue
        const ax = T[c + 3] - T[c], ay = T[c + 4] - T[c + 1], az = T[c + 5] - T[c + 2], bx = T[c + 6] - T[c], by = T[c + 7] - T[c + 1], bz = T[c + 8] - T[c + 2]
        const px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz; if (Math.abs(det) < 1e-12) continue
        const x = o[0] - T[c], y = o[1] - T[c + 1], z = o[2] - T[c + 2], u = (x * px + y * py + z * pz) / det; if (u < 0 || u > 1) continue
        const qx = y * az - z * ay, qy = z * ax - x * az, qz = x * ay - y * ax, v = (d[0] * qx + d[1] * qy + d[2] * qz) / det; if (v < 0 || u + v > 1) continue
        const r = (bx * qx + by * qy + bz * qz) / det; if (r > 1e-5 && r < far) return false
      }
    }
    return true
  }
  const looks: V3[] = [-0.12, 0.25, 0.65, 1.1].flatMap((e, k) => arr(16, (i): V3 => { const a = ((i + (k % 2) / 2) / 16) * 2 * Math.PI; return [Math.cos(a) * Math.cos(e), Math.sin(a) * Math.cos(e), Math.sin(e)] }))
  // an eye stands in the open: over the front of a roof or the ground, sky above it and on two sides at least
  const cells = new Map<number, number[]>(), cell = (x: number, y: number) => Math.floor(x / 2) * 1000 + Math.floor(y / 2)
  for (let t = 0; t < n; t++) { const X = [0, 3, 6].map((q) => Math.floor(T[t * 9 + q] / 2)), Y = [1, 4, 7].map((q) => Math.floor(T[t * 9 + q] / 2)); for (let x = Math.min(...X); x <= Math.max(...X); x++) for (let y = Math.min(...Y); y <= Math.max(...Y); y++) { const k = x * 1000 + y, l = cells.get(k); l ? l.push(t) : cells.set(k, [t]) } }
  const over = ([x, y, z]: V3): boolean => {
    let top = 0, up = true
    for (const t of cells.get(cell(x, y)) ?? []) {
      const c = t * 9, ax = T[c + 3] - T[c], ay = T[c + 4] - T[c + 1], bx = T[c + 6] - T[c], by = T[c + 7] - T[c + 1], D = ax * by - ay * bx; if (Math.abs(D) < 1e-9) continue
      const u = ((x - T[c]) * by - (y - T[c + 1]) * bx) / D, v = (ax * (y - T[c + 1]) - ay * (x - T[c])) / D; if (u < 0 || v < 0 || u + v > 1) continue
      const h = T[c + 2] + u * (T[c + 5] - T[c + 2]) + v * (T[c + 8] - T[c + 2]); if (h < z && h > top) { top = h; up = D > 0 }
    }
    return up
  }
  const open = new Map<string, boolean>(), air = (c: V3) => { const k = c.map((x) => x.toFixed(2)).join(); let v = open.get(k); if (v === undefined) { v = over(c) && free(c, [0.01, 0.013, 1], 1e6, -1) && arr(8, (i) => i).filter((i) => free(c, [Math.cos(i * 0.785 + 0.1), Math.sin(i * 0.785 + 0.1), 0.5], 1e6, -1)).length > 1; open.set(k, v) } return v }
  let t = 0, gone = 0; const drop: number[] = [], own: [number, V3[], V3][] = []
  for (const [at, { part }] of list.entries()) {
    const pos: number[] = [], nrm: number[] = [], uv: number[] = []
    for (let i = 0; i < part.pos.length / 9; i++, t++) {
      const v = [0, 3, 6].map((q): V3 => [T[t * 9 + q], T[t * 9 + q + 1], T[t * 9 + q + 2]]), e = sub(v[1], v[0]), g = sub(v[2], v[0]), c = cross(e, g); if (Math.hypot(...c) < 1e-7) { gone++; drop.push(t); continue }
      const N = unit(c), m = Math.max(3, Math.min(14, Math.ceil(Math.max(Math.hypot(...e), Math.hypot(...g)) / step))), O: V3[] = []
      for (let a = 0; a < m; a++) for (let b = 0; b < m - a; b++) { const u = (a + 0.05 + (a ? 0.3 : 0)) / m, w = (b + 0.05 + (b ? 0.3 : 0)) / m; if (u + w < 0.97) O.push([0, 1, 2].map((q) => v[0][q] + e[q] * u + g[q] * w + N[q] * 2e-4) as V3) }
      const faces = looks.filter((d) => dot(d, N) > 0.03)
      const seen = (N[2] < -0.5 && Math.hypot(...c) > (far < 30 ? 0.4 : 0.6)) || O.some((o) => free(o, N, 1e6, t)) || O.some((o, j) => faces.some((d, k) => (j + k) % 3 === 0 && free(o, d, 1e6, t)))
        || [15, 60].some((D) => faces.some((d) => { const eye: V3 = [v[0][0] + d[0] * D, v[0][1] + d[1] * D, Math.max(1.6, v[0][2] + d[2] * D)]; return air(eye) && O.some((o, j) => { if (O.length > 40 && j % 3) return false; const l = sub(eye, o), L = Math.hypot(...l), w = unit(l); return dot(w, N) > 0.02 && free(o, w, L, t) }) }))
        || O.some((o) => faces.some((d) => free(o, d, 1e6, t)))
      if (!seen) { gone++; drop.push(t); continue }
      own[t] = [at, v, N]
      for (let q = 0; q < 9; q++) { pos.push(part.pos[i * 9 + q]); nrm.push(part.nrm[i * 9 + q]) } for (let q = 0; q < 6; q++) uv.push(part.uv[i * 6 + q] ?? 0)
    }
    part.pos = pos; part.nrm = nrm; part.uv = uv
  }
  for (const d of drop) out[d] = 1
  // for backs an eye counts as soon as half the sky round it is free
  const stands = new Map<string, boolean>(), outside = (c: V3) => { const k = c.map((x) => x.toFixed(2)).join(); let v = stands.get(k); if (v === undefined) { v = (free(c, [0.01, 0.013, 1], 1e6, -1) ? 2 : 0) + arr(8, (i) => i).filter((i) => free(c, [Math.cos(i * 0.785 + 0.1), Math.sin(i * 0.785 + 0.1), 0.5], 1e6, -1)).length > 3; stands.set(k, v) } return v }
  const F = (603 / far) ** 2, bare: { px: number; at: number; v: V3[]; N: V3 }[] = [], least = far > 30 ? 16 : 13
  own.forEach(([at, v, N], t) => {
    const e = sub(v[1], v[0]), g = sub(v[2], v[0]), A = Math.hypot(...cross(e, g)) / 2, m = Math.max(4, Math.min(9, Math.ceil(Math.sqrt(A) / 0.15)), Math.min(22, Math.ceil(Math.max(Math.hypot(...e), Math.hypot(...g)) / (far / 30)))), O: V3[] = []
    if (A * F < 12) return
    for (let a = 0; a < m; a++) for (let b = 0; b < m - a; b++) O.push([0, 1, 2].map((q) => v[0][q] + (e[q] * (a + 0.33) + g[q] * (b + 0.33)) / m - N[q] * 3e-3) as V3)
    let px = 0
    const live = O.filter((o) => o[2] > 0.1 && looks.some((d) => dot(d, N) < -0.03 && free(o, d, 1.5, t))); if (!live.length) return
    const c = live.reduce((s, o) => s.map((x, q) => x + o[q] / live.length) as V3, [0, 0, 0] as V3)
    for (const d of looks) {
      const eye: V3 = [c[0] + d[0] * far, c[1] + d[1] * far, Math.max(1.6, c[2] + d[2] * far)], cs = -dot(unit(sub(eye, c)), N); if (cs < 0.03 || live.length / O.length * A * cs * F <= px) continue
      if (live.length > 24 && !live.some((o, j) => { if (j % 4) return false; const l = sub(eye, o), L = Math.hypot(...l); return dot(l, N) < 0 && free(o, unit(l), L, t) })) continue
      const sees = live.filter((o) => { const l = sub(eye, o), L = Math.hypot(...l); return dot(l, N) < 0 && free(o, unit(l), L, t) }).length; if ((sees / O.length) * A * cs * F <= Math.max(px, 9.9) || !outside(eye)) continue
      px = (sees / O.length) * A * cs * F
    }
    if (px >= least) bare.push({ px, at, v, N })
  })
  bare.sort((a, b) => b.px - a.px)
  if (process.env.BARE) for (const b of bare) console.log(b.px.toFixed(0), b.at, b.v.map((q) => q.map((x) => x.toFixed(2)).join()).join(' | '))
  for (const { at, v, N } of bare.slice(0, room)) list[at].part.tri(v[0], v[2], v[1], undefined, undefined, undefined, [neg(N), neg(N), neg(N)])
  return [gone, bare.length]
}
if (import.meta.main) for (const hi of [false, true]) {
  if (process.env.ONLY && (process.env.ONLY === 'low') === hi) continue
  const list = parts(build(hi)), n = () => list.reduce((s, p) => s + p.part.triangles, 0), t0 = n(), [gone, bare] = process.env.OPEN ? [0, 0] : cull(list, hi ? 15 : 60, hi ? 1000 : 90)
  console.log(hi ? 'detail' : 'low', t0, 'drawn', gone, 'hidden ones out', bare, 'backs seen')
  if (!process.env.OPEN && !process.env.DRY) closeBacks(list.filter((p) => p.part.triangles), Math.max(0, Math.floor(((hi ? 1556e3 : 245.5e3) - writeGlb('size', list).length) / 100)))
  writeModel('Bundesverwaltungsgericht', ID, list, { bearing: 345.1, osm: 'relation/10616532', height: 68.5 }, hi ? 40000 : 8000, hi ? `${ID}.detail` : ID)
}
