/**
 * Russische Gedächtniskirche, Leipzig (1912-1913): a white church in the Novgorod manner on a terrace of arches,
 * with a tower of sixteen sides under four rings of keel arches, a gilded tent and a gilded onion. Design by
 * Wladimir Pokrowski, carried out in a simpler form by Georg Weidenbach and Richard Tschammer.
 *
 * Frame: origin on the tower's axis, x towards the apse (62.5 degrees), y to the left of it, z up. y = 0 of the
 * GLB is 124.9 m above sea level, the lowest drawn ground at the foot of the building.
 *
 * Sources
 * - Plan: OpenStreetMap way/23566049, way/189241206, way/189241207 (ODbL); its height of 4 m is wrong and unused.
 *   https://www.openstreetmap.org/way/23566049
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - History, 55 m tower, sixteen sides: https://de.wikipedia.org/wiki/Russische_Ged%C3%A4chtniskirche (CC BY-SA 4.0)
 * Photos:
 * - Leipzig - Philipp-Rosenthal-Straße+Semmelweisstraße - Russische Gedächtniskirche 01 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Philipp-Rosenthal-Stra%C3%9Fe%2BSemmelweisstra%C3%9Fe_-_Russische_Ged%C3%A4chtniskirche_01_ies.jpg
 * - Leipzig - Philipp-Rosenthal-Straße+Semmelweisstraße - Russische Gedächtniskirche 03 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Philipp-Rosenthal-Stra%C3%9Fe%2BSemmelweisstra%C3%9Fe_-_Russische_Ged%C3%A4chtniskirche_03_ies.jpg
 * - Leipzig - Philipp-Rosenthal-Straße+Semmelweisstraße - Russische Gedächtniskirche 08 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Philipp-Rosenthal-Stra%C3%9Fe%2BSemmelweisstra%C3%9Fe_-_Russische_Ged%C3%A4chtniskirche_08_ies.jpg
 * - Leipzig - Philipp-Rosenthal-Straße+Semmelweisstraße - Russische Gedächtniskirche 13 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Philipp-Rosenthal-Stra%C3%9Fe%2BSemmelweisstra%C3%9Fe_-_Russische_Ged%C3%A4chtniskirche_13_ies.jpg
 * - Leipzig - Philipp-Rosenthal-Straße+Semmelweisstraße - Russische Gedächtniskirche 21 ies, Frank Vincentz, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_-_Philipp-Rosenthal-Stra%C3%9Fe%2BSemmelweisstra%C3%9Fe_-_Russische_Ged%C3%A4chtniskirche_21_ies.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A7964WI1, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A7964WI1.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A7972WI, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A7972WI.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A7986WI, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A7986WI.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A7991WI, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A7991WI.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A7997WI, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A7997WI.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A7999WI, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A7999WI.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A8002WI, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A8002WI.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A8026WI, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A8026WI.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A8033WI, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A8033WI.jpg
 * - Russische Gedächtnisskirche in Leipzig 2H1A8017WI, Kora27, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtnisskirche_in_Leipzig_2H1A8017WI.jpg
 * - Russische Gedächtniskirche 20200809 01, Roy Zuo, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtniskirche_20200809_01.jpg
 * - Russische Gedächtniskirche 20200809 03, Roy Zuo, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtniskirche_20200809_03.jpg
 * - Russische Gedächtniskirche 20200809 06, Roy Zuo, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtniskirche_20200809_06.jpg
 * - Russische Gedächtniskirche 20200809 08, Roy Zuo, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtniskirche_20200809_08.jpg
 * - Russische Gedächtniskirche 20200809 10, Roy Zuo, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtniskirche_20200809_10.jpg
 * - Russische Gedächtniskirche north side panorama 2020-08-09, Roy Zuo, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtniskirche_north_side_panorama_2020-08-09.jpg
 * - Russische Gedächtniskirche Leipzig, GZagatta, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Russische_Ged%C3%A4chtniskirche_Leipzig.jpg
 * - Leipzig, the Russian Orthodox Church, the backside, Dguendel, CC BY 3.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig,_the_Russian_Orthodox_Church,_the_backside.jpg
 *
 * Measured: the plan (OSM against orthophoto and surface model); heights and widths above the terrace from a camera
 * fitted to photo "03 ies" from the west, those of the terrace, the wings and the south side from "2H1A7972WI".
 * The surface model ends 55.3 m over y = 0, which bears out the published 55 m; the 65 m in Wikidata are wrong.
 * LIFT: all but the feet of the walls stands 0.25 m higher than measured, or the drawn ground would bury the steps.
 * Estimated: the curved east end of the terrace and its bays, depth of the arches and what stands in them, both
 * flights of the stairs, the apse roofs (from "backside", the north photos and the surface model).
 * Invented: none of the forms; the faces of icon and mosaic, the carving of the portals and the reliefs are only
 * shapes of the right outline. The south side is mirrored to the north, where trees hide the lower arches.
 * Metal: "2H1A7991WI" shows tent, domes, crosses and the gilt reliefs shining in the sun, so gold is bare metal. The
 * weathered green copper is not.
 * One brown-grey stone tone stands for the portals, plinth and deck, the weathered roofs of the two western corner
 * blocks, and the shade inside the arcade, whose white plaster looks dark grey in every photo.
 * Left out: the stays of the main cross, the memorial stones round the church, the low wall along the street.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { FLOODLIGHT, PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { ears } from './leipzig-oper'
import { arch, bar, beam, cullHidden, fill, moulding, plate, quad, rect, reveal, ribbon, roundel, sink, tri, walls, whole, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const rad = Math.PI / 180
const mix = (a: number, b: number, t: number) => a + (b - a) * t
/** Turns a plan point about the tower's axis, degrees counter-clockwise. */
const turn = ([x, y]: XY, deg: number): XY => { const c = Math.cos(deg * rad), s = Math.sin(deg * rad); return [x * c - y * s, x * s + y * c] }
const ring = (x: number, y: number, r: number, z: number, n: number, off = 0): V3[] => Array.from({ length: n }, (_, i): V3 => { const a = ((i + off) / n) * 2 * Math.PI; return [x + r * Math.cos(a), y + r * Math.sin(a), z] })

// ---- general helpers
/** A flat top (or underside) of any plan. */
export function flat(p: Part, plan: XY[], z: number, up = true) { for (const [a, b, c] of ears(plan)) { const A: V3 = [...a, z], B: V3 = [...b, z], C: V3 = [...c, z]; if (up) tri(p, A, B, C); else tri(p, A, C, B) } }
/** A closed prism: `poly` in (u, v), pushed from w0 to w1 along the third axis of `at`. `side` takes the long faces if they have another colour; `open` leaves caps out. */
export function prism(p: Part, poly: XY[], at: (u: number, v: number, w: number) => V3, w0: number, w1: number, o: { back?: boolean; side?: Part; skip?: (i: number) => boolean } = {}) {
  let A = 0; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; A += a[0] * b[1] - a[1] * b[0] }
  const q = A > 0 ? poly : [...poly].reverse(), O = at(0, 0, 0), U = at(1, 0, 0), V = at(0, 1, 0), W = at(0, 0, 1), d = (x: V3) => [x[0] - O[0], x[1] - O[1], x[2] - O[2]], u = d(U), v = d(V), w = d(W)
  const J = ((u[1] * v[2] - u[2] * v[1]) * w[0] + (u[2] * v[0] - u[0] * v[2]) * w[1] + (u[0] * v[1] - u[1] * v[0]) * w[2]) * Math.sign(w1 - w0) > 0
  const T = (P: Part, a: V3, b: V3, c: V3) => (J ? tri(P, a, b, c) : tri(P, a, c, b))
  for (const [a, b, c] of ears(q)) { T(p, at(...a, w1), at(...b, w1), at(...c, w1)); if (o.back !== false) T(p, at(...a, w0), at(...c, w0), at(...b, w0)) }
  const A0 = A > 0
  q.forEach((a, i) => { const j = (i + 1) % q.length, b = q[j]; if (o.skip?.(A0 ? i : q.length - 1 - j)) return; const s = o.side ?? p; T(s, at(...a, w0), at(...b, w0), at(...b, w1)); T(s, at(...a, w0), at(...b, w1), at(...a, w1)) })
}
/** A raised relief of any outline on a facet. */
export const relief = (p: Part, f: Facet, c: Contour, d0: number, d1: number) => prism(p, c, (s, z, d) => f.at(s, z, d), d0, d1, { back: false })
/** A faceted stud over an outline, for reliefs seen from afar. */
export const stud = (p: Part, f: Facet, c: Contour, d: number) => { const n = c.length, o: XY = [c.reduce((a, q) => a + q[0], 0) / n, c.reduce((a, q) => a + q[1], 0) / n]; let A = 0; c.forEach((a, i) => { const b = c[(i + 1) % n]; A += a[0] * b[1] - a[1] * b[0] }); c.forEach((a, i) => { const b = c[(i + 1) % n]; if (A > 0) tri(p, f.at(...a, 0), f.at(...b, 0), f.at(...o, d)); else tri(p, f.at(...b, 0), f.at(...a, 0), f.at(...o, d)) }) }
/** A turned body; `hard` keeps its rings as edges. Closed on top when the profile ends at 0. */
export function turned(p: Part, x: number, y: number, prof: XY[], n: number, hard = false) { // prof: [r, z] upwards
  const N = prof.map((_, i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(prof.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
  for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI, P = (q: number, a: number): V3 => [x + prof[q][0] * Math.cos(a), y + prof[q][0] * Math.sin(a), prof[q][1]]
    const e = Math.hypot(prof[k + 1][0] - prof[k][0], prof[k + 1][1] - prof[k][1]) || 1, h = [(prof[k + 1][1] - prof[k][1]) / e, (prof[k][0] - prof[k + 1][0]) / e]
    const M = (q: number, a: number): V3 => { const m = hard ? h : N[q]; return [m[0] * Math.cos(a), m[0] * Math.sin(a), m[1]] }
    tri(p, P(k, a0), P(k, a1), P(k + 1, a1), [M(k, a0), M(k, a1), M(k + 1, a1)]); tri(p, P(k, a0), P(k + 1, a1), P(k + 1, a0), [M(k, a0), M(k + 1, a1), M(k + 1, a0)])
  }
}
/** A curved roof from an eaves line up to one point, smooth; `pow` over 1 bulges it. */
function shell(p: Part, eave: XY[], z0: number, apex: V3, pow: number, steps: number) {
  const G = Array.from({ length: steps + 1 }, (_, k) => { const t = k / steps; return eave.map(([x, y]): V3 => [mix(x, apex[0], t), mix(y, apex[1], t), z0 + (apex[2] - z0) * (1 - (1 - t) ** pow)]) })
  const nor = (k: number, i: number): V3 => {
    const a = G[k][Math.max(0, i - 1)], b = G[k][Math.min(eave.length - 1, i + 1)], c = G[Math.max(0, Math.min(k, steps - 1) - 1)][i], d = G[Math.min(steps, k + 1)][i]
    if (k === steps) return nor(steps - 1, i)
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) * (n[2] < 0 ? -1 : 1) || 1
    return [n[0] / l, n[1] / l, n[2] / l]
  }
  for (let k = 0; k < steps; k++) for (let i = 0; i < eave.length - 1; i++) {
    const q: [V3, V3][] = [[G[k][i], nor(k, i)], [G[k][i + 1], nor(k, i + 1)], [G[k + 1][i + 1], nor(k + 1, i + 1)], [G[k + 1][i], nor(k + 1, i)]]
    tri(p, q[0][0], q[1][0], q[2][0], [q[0][1], q[1][1], q[2][1]]); if (k < steps - 1) tri(p, q[0][0], q[2][0], q[3][0], [q[0][1], q[2][1], q[3][1]])
  }
}
/** Copies a part mirrored over the church's axis (y to -y). */
function mirror(to: Part, from: Part) {
  const o = [0, 2, 1]
  for (let t = 0; t < from.pos.length; t += 9) for (const c of o) { const i = t + c * 3; to.pos.push(from.pos[i], from.pos[i + 1], -from.pos[i + 2]); to.nrm.push(from.nrm[i], from.nrm[i + 1], -from.nrm[i + 2]); to.uv.push(0, 0) }
}

// ---- the church's own measures (metres over y = 0)
const LIFT = 0.25
const PLAT = 0.9, DECK = 5.8, TOP = 6.35 // the platform before the portal, the terrace, its parapet
const XF = -14.55, XW = -17.57, XB = -10.94, YS = 10.86, YW = 15.76, YP = 7.27
const HW = 14.5 // half the angle of the tower's eight wide sides; the narrow ones between have 16 degrees
const EAVE = 19.65

type Parts = Record<'wh' | 'st' | 'pa' | 'au' | 'dk' | 'gl' | 'li', Part>
const fresh = (): Parts => ({ wh: new Part(), st: new Part(), pa: new Part(), au: new Part(), dk: new Part(), gl: new Part(), li: new Part() })

export function build(hi: boolean) {
  const m = fresh(), h = fresh() // the whole, and the south half that is mirrored
  const S = <T>(a: T, b: T) => (hi ? a : b)
  let seen = 0 // COUNT=1 prints the triangles each section adds (the south half counts twice)
  const mark = (name: string) => { if (!process.env.COUNT) return; const T = (q: Parts) => Object.values(q).reduce((a, p) => a + p.triangles, 0), t = T(m) + 2 * T(h); console.log(name, t - seen); seen = t }

  // ---- windows: round-arched, leaded; the glass lies deep in a plain reveal
  const lancet = (q: Parts, f: Facet, c: number, w: number, z0: number, top: number, o: { hood?: boolean; depth?: number; bars?: number; d?: number } = {}): Contour => {
    const d = o.d ?? 0, r = w / 2
    if (!hi) { const a = arch(c, w, z0, top - r, 3); reveal(q.wh, f, a, d, a, d - 0.25); fill(q.gl, f, a, d - 0.25); return a }
    const a = arch(c, w, z0, top - r, 8), dep = o.depth ?? 0.34, sill = arch(c, w, z0 + 0.12, top - r, 8)
    reveal(q.wh, f, a, d, sill, d - dep); fill(q.gl, f, sill, d - dep)
    const n = o.bars ?? Math.round((top - z0) / 1.15); for (let i = 1; i < n; i++) { const z = mix(z0, top, i / n); bar(q.dk, f, [c - r + 0.01, z - 0.03], [c + r - 0.01, z - 0.03], 0.06, d - dep, d - dep + 0.07, 'e') }
    beam(q.dk, f, [c - 0.025, top - 0.02], [c - 0.025, z0 + 0.14], 0.05, d - dep, d - dep + 0.07)
    if (o.hood) ribbon(q.wh, f, Array.from({ length: 7 }, (_, i): XY => { const a2 = Math.PI * (1 - i / 6); return [c + (r + 0.3) * Math.cos(a2), top - r + (r + 0.3) * Math.sin(a2)] }).reverse(), 0.14, d, d + 0.09)
    return a
  }

  // =========================================================================
  // THE LOWER CHURCH: a terrace on arches with battered buttresses
  // =========================================================================
  /** A buttress with a raking front, standing on a stone foot, under a slab of dark slate. Its facet is centred on it. */
  const raker = (q: Parts, [x, y]: XY, out: XY) => {
    const u: XY = [-out[1], out[0]], f = walls([[x - u[0] * 0.5, y - u[1] * 0.5], [x + u[0] * 0.5, y + u[1] * 0.5]])[0], B = -0.25, s0 = 0.02, s1 = 0.98
    const side = (s: number) => (d: number, z: number, w: number): V3 => f.at(s + w, z, d)
    const body: XY[] = [[B, 0.72], [1.2, 0.72], [0.5, 4.78], [B, 4.78]]
    if (!hi) { prism(q.wh, [[B, 0], [1.25, 0], [0.5, 4.75], [B, 4.75]], side(0), s0, s1, { skip: (i) => i !== 1 }); prism(q.dk, [[B, 4.75], [0.56, 4.75], [0, 5.62], [B, 5.62]], side(0), s0 - 0.07, s1 + 0.07, { skip: (i) => i === 3 }); return }
    prism(q.wh, body, side(0), s0 + 0.03, s1 - 0.03, { skip: (i) => i === 3 || i === 0 })
    prism(q.st, [[B, 0], [1.28, 0], [1.28, 0.72], [B, 0.72]], side(0), s0, s1, { skip: (i) => i === 3 || i === 0 })
    prism(q.dk, [[B, 4.72], [0.58, 4.72], [0.58, 4.86], [0, 5.62], [B, 5.62]], side(0), s0 - 0.02, s1 + 0.02, { skip: (i) => i === 4 })
  }
  /** An arch of the arcade: a deep vaulted bay with a door or window at its back. */
  const bay = (q: Parts, f: Facet, c: number, w: number, top: number, depth: number, back: [number, number, number, boolean][]): Contour => {
    const z0 = 0.52, a = arch(c, w, 0, top - w / 2, S(12, 4)), b: Contour = hi ? [[c - w / 2, z0], [c + w / 2, z0], ...a.slice(2)] : a; reveal(q.st, f, a, 0, a, -depth, false)
    const H = back.map(([x, bw, bt, door]) => { if (!hi) { if (door) fill(q.dk, f, rect(c + x - bw / 2, c + x + bw / 2, door ? z0 : z0 + 0.4, bt - 0.1), -depth + 0.1); return [] } const g = arch(c + x, bw, door ? z0 + 0.02 : z0 + 0.4, bt - bw / 2, 6); reveal(q.st, f, g, -depth, g, -depth - 0.2); fill(door ? q.dk : q.gl, f, g, -depth - 0.2); return g })
    plate(q.st, f, b, H.filter((g) => g.length), -depth)
    if (hi) { quad(q.st, f.at(c - w / 2, z0, -0.3), f.at(c + w / 2, z0, -0.3), f.at(c + w / 2, z0, -depth), f.at(c - w / 2, z0, -depth)); quad(q.st, f.at(c - w / 2, 0, -0.3), f.at(c + w / 2, 0, -0.3), f.at(c + w / 2, z0, -0.3), f.at(c - w / 2, z0, -0.3)) } // the walk and its step
    return a
  }
  {
    // south wall, then round the east end: each bay of the curve is a flat piece with its arch between two short ones
    const P: XY[] = [[XB, -YS], [10.3, -YS]], seat: [XY, XY][] = [[[-5.98, -YS], [0, -1]], [[-2.43, -YS], [0, -1]], [[2.43, -YS], [0, -1]], [[5.88, -YS], [0, -1]]]
    const B: XY[] = [[11.25, -10.4], [14.15, -7.75], [15.45, -4.7], [16.5, -1.6], [16.5, 1.6]], bays: number[] = []
    P.push(B[0]); const nose: XY[] = []
    for (let i = 0; i < 4; i++) {
      const a = B[i], b = B[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], e = i === 0 ? 0.75 : 0.5, g = i === 0 ? 0.26 : 0.16
      const q = [e, l - e].map((t): XY => [a[0] + u[0] * t + u[1] * g, a[1] + u[1] * t - u[0] * g]); if (i < 3) { bays.push(P.length - 1 + 1); P.push(...q, b) } else nose.push(...q)
    }
    const F = walls(P), z = TOP
    const ends: XY[] = [B[0], B[1], B[2], B[3]]
    for (const [i, b] of ends.entries()) { const p = i ? B[i - 1] : ([10.3, -YS] as XY), n = B[i + 1], d = [n[0] - p[0], n[1] - p[1]], l = Math.hypot(...d); seat.push([b, [d[1] / l, -d[0] / l]]) }
    for (const [at, out] of seat) raker(h, at, out)
    F.forEach((f, i) => {
      let H: Contour[] = []; const W: Contour[] = []
      if (i === 0) {
        const s = (x: number) => x - XB
        H = [bay(h, f, s(-4.18), 2.1, 3.8, 1.9, [[0, 0.95, 2.5, true]]), bay(h, f, s(0), 3.5, 3.8, 1.9, [[-0.85, 0.85, 2.45, false], [0.85, 0.85, 2.45, false]]), bay(h, f, s(4.15), 2.05, 3.75, 1.9, [[0, 0.95, 2.5, false]]), bay(h, f, s(8.4), 3.45, 3.72, 1.9, [[-0.85, 0.95, 2.5, true], [0.85, 0.85, 2.45, false]])]
        const a = arch(s(-8.6), 2.0, 1.45, 2.25, S(10, 4)); reveal(h.wh, f, a, 0, a, -0.3); fill(h.gl, f, a, -0.3); W.push(a)
        if (hi) grille(h, f, s(-8.6), 2.0, 1.45, 3.25, -0.3)
      } else if (bays.includes(i - 0) && i > 1) H = [bay(h, f, f.w / 2, 1.95, 3.7, 1.7, [[0, 0.9, 2.5, i === bays[1]]])]
      footed(h.wh, f, z, H, W)
    })
    const N: XY[] = [B[3], ...nose, B[4]], E = walls(N); E.forEach((f, i) => footed(m.wh, f, z, i === 1 ? [bay(m, f, f.w / 2, 1.95, 3.7, 1.7, [[0, 0.9, 2.5, true]])] : [], []))
    // plinth, parapet with its dark coping and its back
    const line: XY[] = [...P, ...nose, ...[...P].reverse().map(([x, y]): XY => [x, -y])]
    const rim = (q: Part, pts: XY[]) => moulding(q, pts, false, hi ? [[0, z - 0.06], [0.07, z - 0.06], [0.07, z + 0.05], [-0.42, z + 0.05], [-0.42, z - 0.06]] : [[0, z], [-0.36, z]])
    rim(m.dk, line)
    const inner = walls(line).map((f, i, A): XY => { const q = f.at(f.l(-0.36), 0, -0.36); void i; void A; return [q[0], q[1]] }); inner.push([XB, YS - 0.36])
    for (let i = 0; i < inner.length - 1; i++) { const a = inner[i], b = inner[i + 1]; quad(m.wh, [...b, DECK], [...a, DECK], [...a, z], [...b, z]) }
    flat(m.st, [[XB, -YS + 0.36], ...inner.slice(1, -1), [XB, YS - 0.36], [XB, 7.9], [XF + 0.3, 7.9], [XF + 0.3, -7.9], [XB, -7.9]], DECK)
    if (hi) moulding(m.st, line, false, [[0.0, 0.0], [0.05, 0.0], [0.05, 0.5], [0, 0.55]], false, (i) => i > 99)
  }
  /** A wall from the ground to `z` whose first openings reach down to the ground. */
  function footed(p: Part, f: Facet, z: number, open: Contour[], holes: Contour[]) { const O = [...open].sort((a, b) => a[0][0] - b[0][0]); plate(p, f, [[0, 0], ...O.flatMap((a): XY[] => [a[0], ...a.slice(2).reverse(), a[1]]), [f.w, 0], [f.w, z], [0, z]], holes) }
  function grille(q: Parts, f: Facet, c: number, w: number, z0: number, top: number, d: number) { // wrought iron before a window
    const r = w / 2, n = Math.round(w / 0.33), k = Math.round((top - z0) / 0.36)
    for (let i = 1; i < n; i++) { const s = c - r + (w * i) / n, e = Math.sqrt(Math.max(0, r * r - (s - c) ** 2)); bar(q.dk, f, [s + 0.03, z0 + 0.02], [s + 0.03, Math.max(z0 + 0.1, top - r + e - 0.02)], 0.06, d, d + 0.14, 'e') }
    for (let i = 1; i < k; i++) { const z = mix(z0, top, i / k), e = z > top - r ? Math.sqrt(Math.max(0, r * r - (z - top + r) ** 2)) : r; if (e > 0.1) bar(q.dk, f, [c - e + 0.01, z - 0.03], [c + e - 0.01, z - 0.03], 0.06, d, d + 0.16, 'e') }
  }

  mark('terrace')
  // ---- the portals: a carved ring, stepped orders with roll mouldings, a bronze door
  const portal = (q: Parts, f: Facet, c: number, z0: number, zs: number, R: [number, number, number], o: { tip?: number; depth: number; proud: number }): Contour => {
    const [ro, ri, rd] = R, seg = S(14, 6), A = (r: number): Contour => [[c - r, z0], [c + r, z0], ...Array.from({ length: seg + 1 }, (_, i): XY => { const t = 1 - (2 * i) / seg, e = (Math.PI / 2) * Math.sign(t) * Math.abs(t) ** 1.3; return [c + r * Math.sin(e), zs + r * Math.cos(e)] })], up = o.proud // A: closer set at the top, for the small point
    const outer: Contour = A(ro).map(([s, z]): XY => [s, o.tip && z > zs ? zs + (z - zs) * 1.08 + (Math.abs(s - c) < 0.01 ? o.tip : 0) : z]) // round, a little raised, with a small keel point
    reveal(q.st, f, outer, 0, outer, up, false); plateRing(q.st, f, outer, A(ri), up)
    const n = S(3, 1), st = (ri - rd - 0.3) / n, dz = o.depth / (n + 1); let r = ri, d = up
    for (let k = 0; k < n; k++) {
      reveal(q.st, f, A(r), d, A(r), d - dz, false); d -= dz; plateRing(q.st, f, A(r), A(r - st), d)
      if (hi) { // a knotted roll in the angle
        const rr = r - st * 0.42, pts: XY[] = [[c - rr, z0], ...Array.from({ length: seg + 1 }, (_, i): XY => { const a = Math.PI * (1 - i / seg); return [c + rr * Math.cos(a), zs + rr * Math.sin(a)] }), [c + rr, z0]]
        ribbon(q.st, f, pts.reverse(), st * 0.55, d, d + dz * 0.62)
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) bar(q.st, f, [c + s * rr - st * 0.42, mix(z0 + 0.3, zs - 0.3, i / 3)], [c + s * rr + st * 0.42, mix(z0 + 0.3, zs - 0.3, i / 3)], 0.09, d, d + dz * 0.78)
      }
      r -= st
    }
    reveal(q.st, f, A(r), d, A(rd + 0.3), d, false)
    reveal(q.st, f, A(rd + 0.3), d, A(rd), d - dz, false); d -= dz
    fill(q.dk, f, A(rd), d)
    bar(q.st, f, [c - ro - 0.04, zs - 0.16], [c - rd - 0.28, zs - 0.16], 0.18, up - o.depth * 0.9, up + 0.07); bar(q.st, f, [c + rd + 0.28, zs - 0.16], [c + ro + 0.04, zs - 0.16], 0.18, up - o.depth * 0.9, up + 0.07)
    if (hi) { // the leaves: a joint, a grid of straps
      beam(q.dk, f, [c + 0.05, z0], [c + 0.05, zs + rd - 0.05], 0.1, d, d + 0.1)
      for (let i = 1; i < 5; i++) { const z = z0 + ((zs - z0 + 0.1) * i) / 4.3; for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const x = c + s * (rd * 0.22 + j * rd * 0.28); if (Math.hypot(x - c, Math.max(0, z - zs)) < rd - 0.15) prism(q.dk, rect(x - 0.07, x + 0.07, z - 0.07, z + 0.07), (a, b, w) => f.at(a, b, w), d, d + 0.08, { back: false }) } }
      // the carved ring: bosses along it
      const k = o.tip ? 11 : 11; for (let i = 0; i < k; i++) { const a = (Math.PI * (i + 0.5)) / k, rm = (ro + ri) / 2; if (o.tip) fillBoss(q.st, f, c + rm * Math.cos(a), zs + rm * 1.04 * Math.sin(a), (ro - ri) * (i === 5 ? 0.66 : i % 2 ? 0.46 : 0.36), up); else fillBoss(q.st, f, c + rm * Math.cos(a), zs + rm * Math.sin(a), (ro - ri) * 0.33, up) }
      
    }
    return outer
  }
  /** A round boss with a sloping rim. */
  function fillBoss(p: Part, f: Facet, s: number, z: number, r: number, d: number, h = 0.08) { const n = r > 0.15 ? 8 : 6, a = roundel(s, z, r, n), b = roundel(s, z, r * 0.6, n); reveal(p, f, a, d, b, d + h); fill(p, f, b, d + h) }
  /** The flat ring between two outlines of the same count, open at the foot. */
  function plateRing(p: Part, f: Facet, a: Contour, b: Contour, d: number) { for (let i = 1; i < a.length; i++) { const j = (i + 1) % a.length; quad(p, f.at(...a[i], d), f.at(...a[j], d), f.at(...b[j], d), f.at(...b[i], d)) } }

  /** The crowned double eagle, `w` wide, standing on [s, z]. */
  const eagle = (s: number, z: number, w: number): Contour => ((hi ? [[-0.12, 0], [0.12, 0], [0.16, 0.24], [0.38, 0.12], [0.5, 0.6], [0.4, 0.86], [0.34, 1.0], [0.14, 1.04], [0.17, 1.28], [0, 1.4], [-0.17, 1.28], [-0.14, 1.04], [-0.34, 1.0], [-0.4, 0.86], [-0.5, 0.6], [-0.38, 0.12], [-0.16, 0.24]] : [[-0.3, 0], [0.3, 0], [0.5, 0.6], [0.3, 1.0], [0, 1.4], [-0.3, 1.0], [-0.5, 0.6]]) as XY[]).map(([a, b]): XY => [s + a * w, z + b * w])

  // ---- the front wall with the door of the lower church
  {
    const f = walls([[XF, YP], [XF, -YP]])[0], c = YP
    const H = [portal(m, f, c, PLAT, 2.62, [2.4, 2.0, 1.2], { tip: 0.2, depth: 1.05, proud: 0.14 })]
    for (const s of [-1, 1]) {
      const wc = c + s * 4.5, a = arch(wc, 1.3, 1.75, 2.42, S(8, 4)); reveal(m.wh, f, a, 0, a, -0.28); fill(m.gl, f, a, -0.28); H.push(a)
      if (hi) { grille(m, f, wc, 1.3, 1.75, 3.07, -0.28); bar(m.wh, f, [wc - 0.72, 1.64], [wc + 0.72, 1.64], 0.1, 0, 0.1) }
      // the memorial tablets, each under an eagle
      const t = c + s * 3.08
      if (!hi) relief(m.st, f, [[t - 0.62, PLAT], [t + 0.62, PLAT], [t + 0.62, 2.7], [t, 3.5], [t - 0.62, 2.7]], 0, 0.18); else relief(m.st, f, [[t - 0.62, PLAT], [t + 0.62, PLAT], [t + 0.62, 2.62], [t + 0.34, 2.62], [t + 0.2, 2.86], [t - 0.2, 2.86], [t - 0.34, 2.62], [t - 0.62, 2.62]], 0, 0.16)
      if (hi) relief(m.st, f, eagle(t, 2.84, 0.62), 0, 0.2)
      if (hi) for (const e of [-0.48, 0.48]) {
        prism(m.st, rect(t + e - 0.14, t + e + 0.14, PLAT, 2.58), (a2, b, w) => f.at(a2, b, w), 0.16, 0.26, { back: false }); prism(m.st, rect(t + e - 0.18, t + e + 0.18, 2.52, 2.66), (a2, b, w) => f.at(a2, b, w), 0.1, 0.3)
        prism(m.st, [[t + e - 0.13, 2.66], [t + e + 0.13, 2.66], [t + e + 0.08, 3.05], [t + e + 0.12, 3.08], [t + e + 0.1, 3.3], [t + e, 3.38], [t + e - 0.1, 3.3], [t + e - 0.12, 3.08], [t + e - 0.08, 3.05]], (a2, b, w) => f.at(a2, b, w), 0, 0.24)
        for (let i = 0; i < 3; i++) fillBoss(m.st, f, t + e, 1.2 + i * 0.5, 0.1, 0.26, 0.05)
      }
    }
    if (hi) relief(m.dk, f, rect(c + 5.45, c + 6.35, 1.75, 2.42), 0, 0.09) // the bronze tablet
    plate(m.wh, f, whole(f, 0, TOP), H)
    const I = (s: number, z: number): V3 => f.at(s, z, -0.36); quad(m.wh, I(f.w, DECK), I(0, DECK), I(0, TOP), I(f.w, TOP))
    const g = (d: number, z: number, w: number): V3 => f.at(w, z, d); prism(m.dk, [[-0.42, TOP - 0.06], [0.07, TOP - 0.06], [0.07, TOP + 0.05], [-0.42, TOP + 0.05]], g, 0, f.w)
    // the platform and its four steps; it runs 0.3 m into the ground
    for (let i = 0; i < 4; i += S(1, 2)) { const x = XW - 0.15 - i * 0.36, y = 8.3 + i * 0.3, zt = PLAT - i * 0.15, x1 = i ? XW + 0.25 - i * 0.36 : XF + 1.3, q: XY[] = [[x, -y], [x1, -y], [x1, y], [x, y]]; for (let k = 0; k < 4; k++) { const a = q[k], b = q[(k + 1) % 4]; if (k !== 1) quad(m.st, [...a, 0], [...b, 0], [...b, zt], [...a, zt]) } flat(m.st, q, zt) }
  }

  mark('front')
  // ---- lamp columns: a white shaft, an iron lantern, a gilt eagle
  const lamp = (q: Parts, x: number, y: number, z0: number, z1: number) => {
    const r = 0.29, n = 8
    if (!hi) { // low: shaft, lit lantern, roof
      const R = (rr: number, z: number, n: number) => ring(x, y, rr, z1 + z, n, 0.5); turned(q.wh, x, y, [[0.29, z0], [0.29, z1]], 5); q.dk.loft([R(0.42, 0, 4), R(0.46, 0.34, 4)]); q.dk.cap(R(0.42, 0, 4), false); q.li.loft([R(0.42, 0.34, 4), R(0.42, 1, 4)]); q.dk.loft([R(0.5, 1, 4), R(0.03, 1.5, 4)]); q.dk.cap(R(0.5, 1, 4), false)
const V = [[0, 1.4], [0.24, 1.8], [0, 2.15], [-0.24, 1.8]].map(([a, b]): V3 => [x, y + a, z1 + b]); for (let n = 0; n < 4; n++) { const a = V[n], b = V[(n + 1) % 4]; tri(q.au, b, a, [x - 0.09, y, z1 + 1.8]); tri(q.au, a, b, [x + 0.09, y, z1 + 1.8]) } return
    }
    turned(q.wh, x, y, hi ? [[r, z0], [r, z1 - 0.14], [r * 0.9, z1 - 0.04], [r * 0.55, z1]] : [[r, z0], [r, z1 - 0.06], [r * 0.6, z1]], n)
    const k = 6, L = (rr: number, z: number) => ring(x, y, rr, z1 + z, k, 0.5), N = [[0.17, -0.03], [0.17, 0.1], [0.42, 0.34]] as XY[]
    q.dk.loft(N.map(([a, b]) => L(a, b))); q.dk.cap(L(0.42, 0.34), true)
    q.li.loft([L(0.36, 0.34), L(0.36, 1.0)])
    q.dk.cap(L(0.44, 0.98), false); q.dk.loft([L(0.44, 0.98), L(0.44, 1.06), L(0.16, 1.3)]); if (hi) { q.dk.loft([L(0.16, 1.3), L(0.2, 1.38), L(0.05, 1.56)]) } else q.dk.loft([L(0.16, 1.3), L(0.02, 1.5)])
    if (hi) { const a = L(0.4, 0); for (const b of a) q.dk.loft([0.3, 1.0].map((z) => ring(b[0], b[1], 0.055, z1 + z, 3))); for (const z of [0.54, 0.76]) q.dk.loft([L(0.35, z), L(0.39, z), L(0.35, z + 0.07)]) }
    const f = walls([[x, y + 0.3], [x, y - 0.3]])[0]; prism(q.au, hi ? eagle(0.3, z1 + 1.5, 0.42) : [[0.25, z1 + 1.45], [0.35, z1 + 1.45], [0.52, z1 + 1.72], [0.3, z1 + 2.1], [0.08, z1 + 1.72]], (s, z, d) => f.at(s, z, d), -0.05, 0.05)
  }

  // ---- the stair wings at the front corners
  {
    const q = h
    /** A parapet wall over a facet with a broken top line: front, dark coping, back. */
    const para = (f: Facet, line: XY[], zin: number, H: Contour[] = [], t = 0.34, z0 = 0) => {
      plate(q.wh, f, [[line[0][0], z0], [line[line.length - 1][0], z0], ...[...line].reverse()], H)
      for (let i = 0; i < line.length - 1; i++) { const [a, za] = line[i], [b, zb] = line[i + 1]
        const P = (s: number, z: number, d: number) => f.at(s, z, d)
        quad(q.dk, P(a, za + S(0.05, 0), S(0.07, 0)), P(b, zb + S(0.05, 0), S(0.07, 0)), P(b, zb + S(0.05, 0), -t - S(0.05, 0)), P(a, za + S(0.05, 0), -t - S(0.05, 0))); if (hi) { quad(q.dk, P(a, za - 0.05, 0.07), P(b, zb - 0.05, 0.07), P(b, zb + 0.05, 0.07), P(a, za + 0.05, 0.07)); quad(q.dk, P(a, za - 0.05, 0), P(b, zb - 0.05, 0), P(b, zb - 0.05, 0.07), P(a, za - 0.05, 0.07)); quad(q.dk, P(b, zb - 0.05, -t - 0.05), P(a, za - 0.05, -t - 0.05), P(a, za + 0.05, -t - 0.05), P(b, zb + 0.05, -t - 0.05)) }
        quad(q.wh, P(b, Math.min(zin, zb), -t), P(a, Math.min(zin, za), -t), P(a, za, -t), P(b, zb, -t)) }
    }
    const shut = (f: Facet, c: number, w: number, z0: number, z1: number) => { if (!hi) stud(q.dk, f, rect(c - w / 2, c + w / 2, z0, z1), 0.1); else { relief(q.dk, f, rect(c - w / 2, c + w / 2, z0, z1), 0, 0.07); bar(q.dk, f, [c - w / 2 - 0.05, z0 - 0.07], [c + w / 2 + 0.05, z0 - 0.07], 0.08, 0, 0.13); for (const s of [-0.3, 0.3]) bar(q.dk, f, [c + s * w - 0.04, z1 - 0.1], [c + s * w + 0.04, z1 - 0.1], 0.06, 0.07, 0.1) } }
    const west = walls([[XW, -YP], [XW, -YW]])[0], south = walls([[XW, -YW], [XB, -YW]])[0], east = walls([[XB, -YW], [XB, -YS]])[0]
    para(west, [[0.75, 2.12], [4.75, 4.12], [west.w, 4.15]], PLAT); shut(west, 4.85, 0.85, 1.45, 2.4); shut(west, 7.0, 0.85, 1.45, 2.4)
    const dc = 5.5, door = arch(dc, 1.05, 0.42, 1.8, S(8, 3)); reveal(q.wh, south, door, 0, door, -0.25); fill(q.dk, south, door, -0.25)
    para(south, [[0, 4.15], [south.w, 4.15]], 3.2, [door]); shut(south, 2.1, 0.88, 1.3, 2.2)
    if (hi) { // the lattice before the door and the icon over it
      for (let i = 0; i < 5; i++) { const z = 0.5 + i * 0.36; beam(q.dk, south, [dc - 0.5, z], [dc + 0.5, z + 0.3], 0.05, -0.25, -0.1); beam(q.dk, south, [dc - 0.5, z + 0.3], [dc + 0.5, z], 0.05, -0.25, -0.12) }
      prism(q.pa, [[-0.05, 2.72], [0.3, 2.66], [0.3, 2.78], [-0.05, 3.04]], (d, z, w): V3 => south.at(w, z, d), dc - 0.26, dc + 0.26); relief(q.dk, south, rect(dc - 0.14, dc + 0.14, 2.42, 2.7), 0, 0.08)
    }
    const ew = arch(2.75, 0.5, 1.5, 2.25, S(6, 2)); reveal(q.wh, east, ew, 0, ew, -0.2); fill(q.gl, east, ew, -0.2)
    para(east, [[0, 4.15], [2.9, 5.45], [east.w, TOP]], 3.2, [ew])
    // stone foot round the wing
    if (hi) moulding(q.st, [[XW, -YP - 0.02], [XW, -YW], [XB, -YW], [XB, -YS - 0.05]], false, [[0.06, 0], [0.06, 0.95], [0, 1.0]], false, (i) => i === 0)
    if (hi) for (const [a, b] of [[0, dc - 0.58], [dc + 0.58, south.w]]) prism(q.st, [[0, 0], [0.06, 0], [0.06, 0.95], [0, 1.0]], (d, z, w): V3 => south.at(w, z, d), a, b, { skip: (i) => i === 3 })
    if (hi) moulding(q.st, [[XB, -YW], [XB, -YS - 0.05]], false, [[0.06, 0], [0.06, 0.95], [0, 1.0]])
    { const e = (x: number, z: number): V3 => [x, -YS, z]; quad(q.wh, e(XB, 3), e(XB - 0.34, 3), e(XB - 0.34, TOP - S(0.05, 0)), e(XB, TOP - S(0.05, 0))); if (hi) quad(q.dk, e(XB + 0.07, TOP - 0.05), e(XB - 0.39, TOP - 0.05), e(XB - 0.39, TOP + 0.05), e(XB + 0.07, TOP + 0.05)) } // the end of the east wall
    // landing, two flights and the wall between them
    const Y1 = -12.05, inx = XB - 0.34, outx = XW + 0.34
    flat(q.st, [[outx, -YW + 0.34], [inx, -YW + 0.34], [inx, Y1], [outx, Y1]], 3.2)
    const flight = (x0: number, x1: number, ya: number, yb: number, za: number, zb: number, n: number) => {
      if (!hi) { const d = ya > yb ? 1 : -1, a: V3[] = [[x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb]]; if (d > 0) quad(q.st, a[3], a[2], a[1], a[0]); else quad(q.st, a[0], a[1], a[2], a[3]); return }
      const poly: XY[] = [[ya, za - 0.3]]; for (let i = 0; i < n; i++) { const y = mix(ya, yb, i / n), y2 = mix(ya, yb, (i + 1) / n), z = mix(za, zb, (i + 1) / n); poly.push([y, z], [y2, z]) } poly.push([yb, za - 0.3])
      prism(q.st, poly, (y, z, x): V3 => [x, y, z], x0, x1, { skip: (i) => i === poly.length - 1 })
    }
    flight(outx, XF + 0.1, -YP - 0.3, Y1, PLAT, 3.2, 14); flight(XF + 0.24, XB - 0.12, Y1, -7.9, 3.2, DECK, 16)
    const mid = walls([[XF, -YP], [XF, Y1 - 0.15]])[0]
    para(mid, [[0, TOP], [0.72, TOP], [mid.w, 4.15]], 3.2, [], 0.34)
    { const e = (d: number, z: number): V3 => [XF + d, Y1 - 0.15, z]; quad(q.wh, e(0, 3.2), e(0.34, 3.2), e(0.34, 4.15), e(0, 4.15)) } // its end
    // the terrace's own side wall beside the upper flight
    para(walls([[XB, -YS], [XB, -7.9]].reverse() as XY[])[0], [[0, TOP], [YS - S(8.33, 7.9), TOP]], DECK, [], 0.3, 3); { const f = walls([[XB, -7.9], [XB, -YS]])[0], e = (x: number, z: number): V3 => [x, -7.9, z]; quad(q.wh, e(XB + 0.3, DECK), e(XB, DECK), e(XB, TOP), e(XB + 0.3, TOP)); if (hi) plate(q.wh, f, rect(YS - 8.33, YS - 7.9, 3, TOP - 0.07)) }
    quad(q.wh, [XF + 0.34, -7.9, 3], [inx, -7.9, 3], [inx, -7.9, DECK], [XF + 0.34, -7.9, DECK])
    // the piers and their lamps
    const pier = (x: number, y: number, a: number, z0: number, z1: number) => { const P = (k: number, z: number) => [[x - k, y - k], [x + k, y - k], [x + k, y + k], [x - k, y + k]].map(([u, v]): V3 => [u, v, z]); q.wh.loft(hi ? [P(a, z0), P(a, z1 - 0.1), P(a - 0.09, z1)] : [P(a, z0), P(a, z1)]); q.wh.cap(P(hi ? a - 0.09 : a, z1), true) }
    pier(XW + 0.37, -YP - 0.37, 0.39, 0, 2.3); lamp(q, XW + 0.37, -YP - 0.37, 2.28, 4.9)
    pier(XW + 0.38, -YW + 0.38, 0.4, 3, 4.42); lamp(q, XW + 0.38, -YW + 0.38, 4.4, 6.75)
    pier(XF + 0.37, -YP - 0.38, 0.4, 5, 6.62); lamp(q, XF + 0.37, -YP - 0.38, 6.6, 9.3)
    pier(XB - 0.17, -12.45, 0.4, 3, 6.0); lamp(q, XB - 0.17, -12.45, 5.98, 9.1)
    if (hi) { const g = walls([[XW + 0.78, -YP - 0.08], [XF, -YP - 0.08]])[0]; void g // the wrought gate at the foot of the stairs
      const gt = walls([[XF + 0.02, -YP - 0.12], [XW + 0.78, -YP - 0.12]])[0], n = 7
      for (const z of [PLAT + 0.08, PLAT + 0.98]) beam(q.dk, gt, [0.02, z], [gt.w - 0.02, z], 0.06, -0.03, 0.03)
      for (let i = 0; i <= n; i++) { const s = mix(0.03, gt.w - 0.09, i / n); beam(q.dk, gt, [s + 0.06, PLAT + 0.1], [s + 0.06, PLAT + 1.0], 0.05, -0.025, 0.025) }
      for (const z of [PLAT + 0.38, PLAT + 0.68]) beam(q.dk, gt, [0.05, z], [gt.w - 0.05, z], 0.04, -0.02, 0.02) }
  }

  mark('wings+lamps')
  // =========================================================================
  // THE UPPER CHURCH
  // =========================================================================
  const R0 = 6.3
  const A16 = Array.from({ length: 8 }, (_, k) => [k * 45 - HW, k * 45 + HW]).flat() // corners of the sixteen sides
  const poly16 = (r: number): XY[] => A16.map((a) => [r * Math.cos(a * rad), r * Math.sin(a * rad)])
  // ---- the corner blocks with their pent roofs, and the smaller piers between them
  const quarter = (q: Parts, k: number, win: [boolean, boolean]) => { // the block at the corner between side k (south = 0) and the next
    const T = (p: XY) => turn(p, k * 90), v = (x: number, y: number, z: number): V3 => [...T([x, y]), z], e = 6.25
    const F = walls([T([2.95, -5.5]), T([2.95, -e]), T([e, -e]), T([e, -2.95]), T([5.5, -2.95])])
    F.forEach((f, i) => {
      const H: Contour[] = []
      if (i === 1 && win[0]) H.push(lancet(q, f, 1.2, 0.68, 12.3, 16.45, { hood: hi, d: S(-0.09, 0) }))
      if (i === 2 && win[1]) H.push(lancet(q, f, f.w - 1.2, 0.68, 12.3, 16.45, { hood: hi, d: S(-0.09, 0) }))
      if (hi && (i === 1 || i === 2)) for (let j = 0; j < 5; j++) H.push(sink(q.wh, f, arch((i === 1 ? 0.3 : f.w - 1.98) + j * 0.42, 0.24, 18.95, 19.15, 2), -0.09, 0.14))
      if (hi && (i === 1 || i === 2)) { const [a, b, u, v2] = i === 1 ? [0, 2.28, 2.28, f.w] : [f.w - 2.28, f.w, 0, f.w - 2.28]; plate(q.wh, f, rect(a, b, DECK, EAVE), H, -0.09); plate(q.wh, f, rect(u, v2, DECK, EAVE)); const e1 = i === 1 ? b : a; if (i === 1) quad(q.wh, f.at(e1, DECK, 0), f.at(e1, DECK, -0.09), f.at(e1, EAVE, -0.09), f.at(e1, EAVE, 0)); else quad(q.wh, f.at(e1, DECK, -0.09), f.at(e1, DECK, 0), f.at(e1, EAVE, 0), f.at(e1, EAVE, -0.09)); const e2 = i === 1 ? 0 : f.w, T2 = [f.at(e2, DECK, -0.09), f.at(e2, DECK, 0), f.at(e2, EAVE, 0), f.at(e2, EAVE, -0.09)]; if (i === 1) quad(q.wh, T2[0], T2[1], T2[2], T2[3]); else quad(q.wh, T2[1], T2[0], T2[3], T2[2]) } else plate(q.wh, f, whole(f, DECK, EAVE), H)
      if (hi && (i === 1 || i === 2)) { const a = i === 1 ? 0.04 : f.w - 2.24; bar(q.wh, f, [a, 19.42], [a + 2.2, 19.42], 0.1, -0.09, 0.07); bar(q.wh, f, [a, 18.78], [a + 2.2, 18.78], 0.08, -0.09, 0) }
    })
    const roof = k === -1 ? q.st : q.pa // the two beside the front are weathered grey
    if (!hi) { const a = v(2.9, -6.3, EAVE), b = v(6.3, -6.3, EAVE), c = v(6.3, -2.9, EAVE), t = v(4.28, -4.28, 23.3); tri(roof, a, b, t); tri(roof, b, c, t); tri(roof, a, t, v(2.9, -5.6, EAVE)); tri(roof, t, c, v(5.6, -2.9, EAVE)) } else {
    const a = v(2.55, -6.42, EAVE), b = v(6.42, -6.42, EAVE), c = v(6.42, -2.55, EAVE), t = v(4.28, -4.28, 23.3), dn = (p: V3): V3 => [p[0], p[1], EAVE - 0.14]
    tri(roof, a, b, t); tri(roof, b, c, t); quad(roof, dn(a), dn(b), b, a); quad(roof, dn(b), dn(c), c, b); const i0 = v(2.55, -5.6, EAVE - 0.14), i1 = v(5.6, -2.55, EAVE - 0.14); quad(roof, dn(b), dn(a), i0, v(5.6, -5.6, EAVE - 0.14)); quad(roof, dn(c), dn(b), v(5.6, -5.6, EAVE - 0.14), i1)
    tri(roof, dn(a), a, i0); tri(roof, c, dn(c), i1); tri(roof, a, t, i0); tri(roof, t, c, i1)
    }
    for (const s of [0, 1]) { // the two piers beside the corner
      const M = (x: number, y: number): XY => (s ? T([-y, -x]) : T([x, y])), P: XY[] = [[1.45, -5.9], [1.45, -6.19], [2.38, -6.19], [3.22, -5.5], [3.0, -5.1]], Q = P.map(([x, y]) => M(x, y)); if (s) Q.reverse()
      walls(Q).forEach((f) => plate(q.wh, f, whole(f, DECK, S(22.5, 22.6))))
      const E: XY[] = !hi ? P : [[1.32, -5.8], [1.32, -6.34], [2.42, -6.34], [3.44, -5.5], [3.1, -5.0]], U = E.map(([x, y]): V3 => [...M(x, y), 22.48]), O = U.map(([x, y]): V3 => [x, y, 22.6]), top: V3 = [...M(2.3, -5.55), 24.35]
      if (s) { U.reverse(); O.reverse() }
      for (let i = 0; i < 4; i++) { tri(q.pa, O[i], O[i + 1], top); if (hi) quad(q.pa, U[i], U[i + 1], O[i + 1], O[i]) } if (hi) q.pa.cap(U, false)
    }
  }
  quarter(h, 0, [true, false]); quarter(h, -1, [true, true]) // south-east; south-west (sides west and south)

  mark('corner blocks')
  // ---- the sixteen-sided tower: four rings of keel arches, each behind the one below
  const TIERS: { r: number; foot: number; w: number; n: number }[] = [{ r: R0, foot: 26.3, w: 28.85, n: 28.35 }, { r: 5.87, foot: 28.42, w: 30.8, n: 30.3 }, { r: 5.44, foot: 30.38, w: 32.6, n: 32.2 }, { r: 5.0, foot: 32.28, w: 34.25, n: 33.85 }]
  /** Half a keel arch from foot to tip, as shares of half width and rise. */
  const KEEL: XY[] = hi ? [[1, 0], [0.97, 0.24], [0.8, 0.52], [0.42, 0.78], [0, 1]] : [[1, 0], [0.86, 0.48], [0, 1]]
  const keel = (w: number, foot: number, tip: number, k = 1, dz = 0, plain = false): XY[] => { const c = w / 2, L = (plain ? [KEEL[0], KEEL[KEEL.length - 1]] : KEEL).map(([a, b]): XY => [c + a * c * k, foot + b * (tip - foot) + dz]); return [...L, ...L.slice(0, -1).reverse().map(([s, z]): XY => [w - s, z])] } // right foot, tip, left foot
  TIERS.forEach((T, t) => {
    const F = walls(poly16(T.r - S(0.1, -0.06)), true), next = t < 3 ? TIERS[t + 1].r - 0.1 : 4.4, z0 = t ? TIERS[t - 1].foot - 0.15 : DECK
    F.forEach((f, i) => {
      const wide = i % 2 === 0, side = i / 2, tip = wide ? T.w : T.n, ov = S(0.2, 0.001), W0 = f.r(ov) - f.l(ov), c = f.w / 2, H: Contour[] = []
      const line = (k: number, dz: number): XY[] => keel(W0, T.foot, tip, k, 0, !hi && (!wide || t === 3)).map(([q, z], n, A): XY => [c + q - W0 / 2, z - dz * (Math.abs(q - W0 / 2) < 0.02 ? 1.2 : n === 0 || n === A.length - 1 ? 0 : 0.8)])
      if (t === 0 && wide) {
        H.push(lancet(m, f, c, 0.66, 23.5, 26.95, { bars: 4 }))
        if (side === 6 || side === 2) H.push(lancet(m, f, c, 0.82, 12.35, 17.4, { hood: hi, bars: 5 }))
      }
      const face = hi ? line(f.w / W0, 0.1) : line(0.97, 0.12).map(([q, z], n, A): XY => [n ? (n === A.length - 1 ? 0 : q) : f.w, z]); plate(m.wh, f, [[0, z0], [f.w, z0], ...face], H)
      // the copper edge, and the little roof running back to the next ring
      const top = line(1, -0.07), low = hi ? line(1 - 0.02, 0.03) : face, back = T.r - S(0.1, -0.06) - next + 0.12, k = (f.r(-back) - f.l(-back)) / W0, sc = ([q, z]: XY): V3 => f.at(c + (q - c) * k, z + 0.1, -back)
      for (let j = 0; j < top.length - 1; j++) { quad(m.pa, f.at(...low[j], ov), f.at(...top[j], ov), f.at(...top[j + 1], ov), f.at(...low[j + 1], ov)); if (hi) quad(m.pa, f.at(...top[j], ov), sc(top[j]), sc(top[j + 1]), f.at(...top[j + 1], ov)) }
      if (!hi) { const n = top.length - 1, h2 = n / 2; for (const [a, b] of [[0, h2], [h2, n]]) { const A = sc(top[a]), B = sc(top[b]), apex = a ? A : B; for (let j = a; j < b; j++) tri(m.pa, f.at(...top[j], ov), apex, f.at(...top[j + 1], ov)); if (a) tri(m.pa, f.at(...top[n], ov), A, B); else tri(m.pa, f.at(...top[0], ov), A, B) } }
      const band = (A: XY[], B: XY[], d: number) => { for (let j = 0; j < A.length - 1; j++) quad(m.wh, f.at(...B[j], d), f.at(...A[j], d), f.at(...A[j + 1], d), f.at(...B[j + 1], d)) }
      const under = (B: XY[], d0: number, d1: number) => { for (let j = 0; j < B.length - 1; j++) quad(m.wh, f.at(...B[j], d0), f.at(...B[j], d1), f.at(...B[j + 1], d1), f.at(...B[j + 1], d0)) }
      if (hi) { const B = line(1 - 0.3 / W0, 0.17), C = line(1 - 0.58 / W0, 0.33); band(low, B, ov); under(B, t ? 0 : 0.1, ov); if (t === 0) { band(B, C, 0.1); under(C, 0, 0.1) } }
      if (t === 0 && wide) for (const s of [-1, 1]) angel(m.au, f, c + s * 0.84, 26.02, s)
      if (hi && wide && t === 0) { fillBoss(m.wh, f, c, 27.35, 0.16, 0, 0.1); relief(m.wh, f, rect(c - 0.17, c + 0.17, 27.7, 27.98), 0, 0.1); for (const s of [-1, 1]) relief(m.wh, f, rect(c + s * 0.84 - 0.24, c + s * 0.84 + 0.24, 25.55, 25.78), 0, 0.1) }
      if (hi && wide && t === 2) relief(m.wh, f, rect(c - 0.16, c + 0.16, 31.3, 31.62), 0, 0.09)
    })
    // corbels at the feet of the arches
    if (hi) for (const [x, y] of poly16(T.r + 0.04)) turned(m.wh, x, y, [[0.02, T.foot - 0.5], [0.26, T.foot - 0.05], [0.02, T.foot + 0.32]], t ? 4 : 5, true)
  })
  /** A gilt standing angel turned towards the window: gown, head with its halo, folded wing. */
  function angel(p: Part, f: Facet, s: number, z: number, dir: number) {
    const X = (pts: XY[]): Contour => { const q = pts.map(([a, b]): XY => [s + a * dir, z + b]); return q }
    if (!hi) { stud(p, f, X([[-0.2, 0], [0.2, 0.05], [0.24, 1.1], [-0.1, 1.34]]), 0.16); return }
    relief(p, f, X([[0.02, 0.1], [0.2, 0.05], [0.27, 0.5], [0.27, 0.95], [0.18, 1.14], [0.04, 1.0]]), 0, 0.08)
    relief(p, f, X([[-0.2, 0], [0.13, 0], [0.1, 0.35], [0.14, 0.75], [0.1, 1.0], [-0.06, 1.04], [-0.12, 0.85], [-0.25, 0.8], [-0.24, 0.68], [-0.12, 0.62], [-0.13, 0.3]]), 0, 0.14)
    fillBoss(p, f, s - 0.01 * dir, z + 1.17, 0.18, 0, 0.1); fillBoss(p, f, s - 0.02 * dir, z + 1.15, 0.1, 0.1, 0.07)
  }

  mark('arches')
  // ---- the gilded tent with its dark ropes and dormers
  const TENT: XY[] = [[4.72, 33.6], [3.9, 37.1], [2.68, 41.85], [2.08, 44.5]]
  const tentR = (z: number) => { if (!hi) return mix(TENT[0][0], TENT[3][0], (z - TENT[0][1]) / (TENT[3][1] - TENT[0][1])); for (let i = 0; i < 3; i++) if (z <= TENT[i + 1][1]) return mix(TENT[i][0], TENT[i + 1][0], (z - TENT[i][1]) / (TENT[i + 1][1] - TENT[i][1])); return 2.08 }
  const at16 = (r: number, z: number): V3[] => poly16(r).map(([x, y]) => [x, y, z])
  m.au.loft((hi ? TENT : [TENT[0], TENT[3]]).map(([r, z]) => at16(r, z)))
  if (hi) m.pa.loft([at16(5.0, 32.15), at16(4.3, 32.3)]) // a lead gutter between the two, so that nothing opens downwards
  m.au.loft([at16(4.4, 32.1), at16(TENT[0][0], TENT[0][1])]) // its foot, behind the last ring of arches
  A16.forEach((a) => {
    const c = Math.cos(a * rad), s = Math.sin(a * rad), w = S(0.1, 0.15), o = S(0.1, 0.16), K = S(TENT, [TENT[0], TENT[3]])
    const P = (u: number, v: number, z: number): V3 => [u * c - v * s, u * s + v * c, z]
    const strip = (rows: [number, number, number, number][]) => { for (let i = 0; i < rows.length - 1; i++) { const [a, b] = [rows[i], rows[i + 1]].map(([r0, r1, q, z]) => (hi ? [P(r0, -q, z), P(r1, -q, z), P(r1, q, z), P(r0, q, z)] : [P(r0, -q, z), P(r1, 0, z), P(r0, q, z)])); for (let n = 0; n < a.length - 1; n++) quad(m.dk, a[n], a[n + 1], b[n + 1], b[n]) } }
    strip(K.map(([r, z]) => [r - 0.08, r + o, w, z]))
    if (hi) for (let n = 0; n < 9; n++) { const z = 34.0 + n * 1.2, k = mix(0.21, 0.16, n / 8); strip([[0.11, -0.2], [k, 0], [0.11, 0.2]].map(([q, dz]) => [tentR(z) - 0.04 - dz * 0.25, tentR(z) + q + 0.05 - dz * 0.25, q, z + dz])) }
  })
  mark('tent+ropes')
  for (let k = 0; k < 8; k++) {
    const rows: [number, number, number, boolean][] = [[35.75, 37.3, 0.68, true], [37.9, 39.4, 0.6, true], [40.05, 41.3, 0.38, false], [41.85, 43.0, 0.34, false]]
    for (const [z0, z1, w, twin] of rows) {
      const ri = (z: number) => tentR(z) * Math.cos(HW * rad), d0 = ri(z0), sl = (ri(z1) - d0) / (z1 - z0), c = Math.cos(k * 45 * rad), s = Math.sin(k * 45 * rad)
      const f: Facet = { w: 2, at: (q, z, d) => { const r = d0 + sl * (z - z0) + d; return [r * c - (q - 1) * s, r * s + (q - 1) * c, z] }, l: () => 0, r: () => 2, n: () => [c, s, 0], round: false }
      const e = z0 + (z1 - z0) * (twin ? 0.55 : 0.66), O: Contour = [[1 - w, z0], [1 + w, z0], [1 + w, e], [1 + w * 0.55, e + (z1 - e) * 0.62], [1, z1], [1 - w * 0.55, e + (z1 - e) * 0.62], [1 - w, e]]
      if (!hi) { stud(m.dk, f, [[1 - w, z0], [1 + w, z0], [1 + w, e], [1, z1], [1 - w, e]], 0.28); continue }
      const hl = twin ? [-0.27, 0.27] : [0], H = hl.map((x) => arch(1 + x * (w / 0.64), twin ? 0.3 : 0.32, z0 + 0.2, z0 + (z1 - z0) * (twin ? 0.42 : 0.48), 4))
      plate(m.dk, f, O, H, 0.24); reveal(m.dk, f, O, 0, O, 0.24); H.forEach((g) => { reveal(m.dk, f, g, 0.24, g, 0.07); fill(m.gl, f, g, 0.07) })
      for (const x of [-w + 0.07, w - 0.07]) { const z = z0 + (e - z0) * 0.72; prism(m.dk, rect(1 + x - 0.1, 1 + x + 0.1, z, z + 0.14), (q, y, d) => f.at(q, y, d), 0.24, 0.33, { back: false }) }
      bar(m.dk, f, [1 - w - 0.07, z0 - 0.06], [1 + w + 0.07, z0 - 0.06], 0.12, 0, 0.32)
    }
  }
  mark('dormers')
  // ---- cornice, white drum, onion and cross
  const nd = S(28, 12)
  turned(m.pa, 0, 0, hi ? [[2.0, 44.42], [2.27, 44.5], [2.3, 44.72], [1.95, 44.9]] : [[2.0, 44.4], [2.32, 44.72], [2.05, 44.9]], nd, true)
  turned(m.wh, 0, 0, S([[2.1, 44.8], [2.02, 45.1], [2.08, 45.66], [1.98, 45.69]] as XY[], [[2.05, 44.8], [2.06, 45.66]] as XY[]), nd, true)
  const ONION: XY[] = hi ? [[2.0, 45.6], [2.1, 45.72], [2.14, 46.2], [2.25, 46.65], [2.39, 47.1], [2.48, 47.6], [2.5, 48.1], [2.44, 48.65], [2.26, 49.15], [1.95, 49.7], [1.52, 50.2], [1.07, 50.6], [0.62, 50.95], [0.33, 51.3], [0.19, 51.75], [0.12, 52.2]] : [[2.05, 45.6], [2.2, 46.5], [2.5, 48.05], [2.26, 49.15], [1.42, 50.3], [0.5, 51.05], [0.12, 52.2]]
  turned(m.au, 0, 0, ONION, nd); m.au.cap(ring(0, 0, ONION[0][0], 45.6, nd), false)
  const cross = (z0: number, top: number, half: number, t: number, low: boolean) => { // three-barred, its face to the front
    const B = (y0: number, y1: number, a: number, b: number, sl = 0) => prism(m.au, [[y0, a + sl], [y1, a - sl], [y1, b - sl], [y0, b + sl]], (y, z, x): V3 => [x + X0, y, z], -t / 2, t / 2)
    const hh = top - z0; B(-t / 2, t / 2, z0, top); B(-half, half, top - hh * 0.21 - t / 2, top - hh * 0.21 + t / 2); if (low) { B(-half * 0.42, half * 0.42, top - hh * 0.085 - t / 2, top - hh * 0.085 + t / 2); B(-half * 0.34, half * 0.34, z0 + hh * 0.4 - t / 2, z0 + hh * 0.4 + t / 2, 0.07) }
  }
  let X0 = 0; turned(m.au, 0, 0, S([[0.1, 52.15], [0.24, 52.36], [0.26, 52.5], [0.2, 52.68], [0.07, 52.8]] as XY[], [[0.1, 52.1], [0.28, 52.48], [0.05, 52.85]] as XY[]), S(10, 6)); cross(52.6, 55.4, 0.98, 0.15, true)

  mark('onion')
  // =========================================================================
  // THE PORCH with the bells
  // =========================================================================
  {
    const x0 = -9.95, x1 = -6.1, yw = 3.4, EP = 14.72, AP = 19.45, CX = -8.1, CZ = 17.2
    const f = walls([[x0, yw], [x0, -yw]])[0], c = yw
    const RAKE: XY[] = !hi ? [[3.4, 14.72], [2.3, 15.5], [0, AP]] : [[3.4, 14.72], [2.85, 15.05], [2.25, 15.6], [1.0, 17.55], [0, AP]] // half the gable, [y, z]
    const H = [portal(m, f, c, DECK, 7.38, [2.24, 1.9, 1.2], { depth: 0.85, proud: 0.12 })]
    const bell = (q: Parts, g: Facet, s: number) => { const a = arch(s, 0.82, 12.87, 13.98, S(8, 3)); reveal(q.wh, g, a, 0, a, -0.45); fill(q.dk, g, a, S(-0.75, -0.45)); if (hi) { reveal(q.dk, g, a, -0.45, a, -0.75); const o = g.at(s, 0, -0.5); turned(q.st, o[0], o[1], [[0.2, 13.12], [0.14, 13.25], [0.11, 13.42], [0.05, 13.5], [0.03, 13.95]], 8); bar(q.pa, g, [s - 0.5, 12.77], [s + 0.5, 12.77], 0.09, 0, 0.12) } return a }
    for (const s of [-1.26, 0, 1.26]) H.push(bell(m, f, c + s))
    for (const s of [-0.58, 0.58]) { const a = arch(c + s, 0.42, 15.22, 15.72, S(6, 2)); reveal(m.wh, f, a, 0, a, -0.4); fill(m.dk, f, a, -0.4); H.push(a); if (hi) bar(m.pa, f, [c + s - 0.28, 15.14], [c + s + 0.28, 15.14], 0.08, 0, 0.1) }
    if (hi) {
      const scal = (cs: number[], r: number, z: number, w: number) => { const pts: XY[] = []; cs.forEach((x) => { for (let i = 0; i <= 6; i++) { const a = Math.PI * (i / 6); pts.push([c - x + r * Math.cos(a), z + r * Math.sin(a) * 0.95]) } }); ribbon(m.wh, f, pts, w, 0, 0.1) }
      scal([-1.26, 0, 1.26], 0.63, 14.1, 0.13); scal([-0.58, 0.58], 0.58, 15.85, 0.12)
      for (const s of [-1.9, 1.9]) relief(m.wh, f, rect(c + s - 0.12, c + s + 0.12, 13.98, 14.12), 0, 0.14)
      for (const s of [-1.1, -0.74, -0.38, 0.38, 0.74, 1.1]) H.push(sink(m.wh, f, arch(c + s, 0.22, 16.78, 16.95, 4), 0, 0.12)) // the blind arches and the head between them
      fillBoss(m.wh, f, c, 16.95, 0.2, 0, 0.14)
      for (let i = -3; i <= 3; i++) H.push(sink(m.wh, f, rect(c + i * 0.24 - 0.07, c + i * 0.24 + 0.07, 17.62, 17.78), 0, 0.1))
      bar(m.wh, f, [c - 0.92, 17.42], [c + 0.92, 17.42], 0.09, 0, 0.07); for (const s of [-0.3, 0, 0.3]) { relief(m.wh, f, rect(c + s - 0.1, c + s + 0.1, 18.18, 18.25), 0, 0.08); relief(m.wh, f, rect(c + s - 0.035, c + s + 0.035, 18.25, 18.4), 0, 0.08); relief(m.wh, f, rect(c + s - 0.035, c + s + 0.035, 18.05, 18.18), 0, 0.08) }
      // the pilasters at the corners
      for (const s of [0, 2 * c - 1.06]) { prism(m.wh, rect(s, s + 1.06, DECK, 14.5), (a, b, w) => f.at(a, b, w), 0, 0.14, { back: false }); prism(m.pa, [[0, 14.5], [0.24, 14.5], [0.24, 14.56], [0, 14.72]], (d, z, w): V3 => f.at(w, z, d), s - 0.04, s + 1.1) }
    }
    plate(m.wh, f, [[0, DECK], [2 * c, DECK], ...RAKE.map(([y, z]): XY => [c + y, z]), ...RAKE.slice(0, -1).reverse().map(([y, z]): XY => [c - y, z])], H)
    // gilt reliefs: the two flying angels beside the icon, cherubs, tablets
    const P = (a: number, b: number): XY => [(a - 526) / 88, 9.63 + (1047 - b) / 86], fly = (pts: XY[], s: number): Contour => pts.map(([a, b]): XY => { const [u, z] = P(a, b); return [c + u * s, z] }), d = S(0.0, 0.0)
    for (const s of [-1, 1]) {
      const q = -s
      if (!hi) stud(m.au, f, fly([[467, 935], [437, 962], [408, 1046], [362, 1092], [339, 1022], [374, 964], [415, 925]], q), 0.3); else { relief(m.au, f, fly([[402, 946], [374, 964], [352, 992], [339, 1022], [350, 1027], [376, 1016], [396, 998]], q), d, d + 0.12)
      relief(m.au, f, fly([[406, 952], [424, 952], [437, 962], [432, 984], [416, 1012], [408, 1046], [386, 1066], [370, 1092], [360, 1090], [366, 1068], [348, 1072], [348, 1062], [372, 1042], [390, 1006]], q), d, d + 0.2)
      if (hi) { relief(m.au, f, fly([[424, 990], [418, 984], [452, 944], [459, 950]], q), 0, 0.26); relief(m.au, f, fly([[452, 932], [467, 932], [467, 948], [452, 948]], q), 0, 0.24) }
      const [hu, hz] = P(415, 938); fillBoss(m.au, f, c + hu * q, hz, 0.2, 0, 0.16); fillBoss(m.au, f, c + hu * q, hz, 0.11, 0.16, 0.08) }
      ;(hi ? (o: Contour) => relief(m.au, f, o, 0, 0.12) : (o: Contour) => stud(m.au, f, o, 0.2))((S([[1.02, 15.5], [1.2, 15.18], [1.55, 15.12], [1.72, 15.25], [2.0, 15.2], [1.86, 15.5], [1.5, 15.72], [1.22, 15.74]], [[1.05, 15.45], [1.3, 15.14], [2.0, 15.2], [1.5, 15.74]]) as XY[]).map(([y, z]): XY => [c + y * s, z]))
      { const o = rect(c + s * 3.08 - 0.17, c + s * 3.08 + 0.17, 13.66, 14.38); if (hi) relief(m.au, f, o, 0.14, 0.22); else stud(m.au, f, o, 0.14) }
    }
    relief(m.dk, f, rect(c - 0.56, c + 0.56, 10.42, 11.7), 0, 0.1); relief(S(m.pa, m.st), f, rect(c - 0.47, c + 0.47, 10.51, 11.61), 0.1, 0.16)
    if (hi) { relief(m.st, f, rect(c - 0.38, c + 0.38, 10.6, 11.52), 0.16, 0.22); fillBoss(m.au, f, c, 11.16, 0.33, 0.22, 0.05) }
    if (hi) { relief(m.dk, f, [[c - 0.17, 10.78], [c, 10.92], [c + 0.17, 10.78], [c + 0.2, 11.2], [c + 0.1, 11.38], [c - 0.1, 11.38], [c - 0.2, 11.2]], 0.27, 0.33); relief(m.st, f, [[c - 0.06, 10.82], [c + 0.06, 10.82], [c + 0.12, 11.02], [c + 0.11, 11.24], [c, 11.32], [c - 0.11, 11.24], [c - 0.12, 11.02]], 0.33, 0.39) }
    // side walls with their own gables
    const sd = walls([[x0, -yw], [x1, -yw]])[0], sg = CX - x0, hb = bell(h, sd, sg)
    plate(h.wh, sd, [[0, DECK], [sd.w, DECK], [sd.w, 15.0], [2 * sg + 0.05, EP], [sg, CZ], [0, EP]], [hb])
    // roofs: the main one runs east, the small one across it
    const slab = (p: Part, L: XY[], t: number, at: (u: number, v: number, w: number) => V3, a: number, b: number) => prism(p, [...L, ...[...L].reverse().map(([u, v]): XY => [u, v + t])], at, a, b)
    const half = RAKE.map(([y, z]): XY => [y === 3.4 ? 3.48 : y, y === 3.4 ? 14.68 : z]), L: XY[] = [...half.map(([y, z]): XY => [-y, z]), ...half.slice(0, -1).reverse()]
    slab(m.pa, L, 0.11, (y, z, x): V3 => [x, y, z], x0 - 0.1, x1 + 0.2)
    slab(m.pa, [[x0 + 0.1, EP + 0.02], [CX, CZ], [2 * CX - x0 + 0.08, EP - 0.06]], 0.11, (x, z, y): V3 => [x, y, z], -yw - 0.12, yw + 0.12)
    // drum and onion over the ridge, a small gable at its foot
    const sx = -8.0; X0 = sx; turned(m.wh, sx, 0, [[0.6, 18.3], [0.6, 19.9], [0.68, 19.98], [0.6, 20.08]], S(16, 8), true); if (hi) prism(m.pa, [[-0.5, 19.2], [0.5, 19.2], [0, 20.0]], (y, z, x): V3 => [x, y, z], sx - 0.78, sx - 0.3)
    const on: XY[] = [[0.5, 20.02], [0.62, 20.1], [0.66, 20.35], [0.79, 20.7], [0.85, 21.02], [0.82, 21.3], [0.67, 21.6], [0.43, 21.88], [0.21, 22.15], [0.09, 22.5]]
    turned(m.au, sx, 0, S(on, [on[0], on[3], on[4], on[6], on[9]]), S(20, 8)); m.au.cap(ring(sx, 0, 0.5, 20.02, S(20, 8)), false)
    if (hi) turned(m.au, sx, 0, [[0.05, 22.45], [0.12, 22.56], [0.12, 22.66], [0.04, 22.76]], 8); cross(S(22.6, 22.3), 24.55, 0.42, S(0.09, 0.12), hi)
  }

  mark('porch')
  // =========================================================================
  // THE APSES
  // =========================================================================
  {
    const c1 = [9.4, -4.7], r1 = 1.5, c0 = [9.3, 0], r0 = 3.25, pt = (c: number[], r: number, a: number): XY => [c[0] + r * Math.cos(a * rad), c[1] + r * Math.sin(a * rad)]
    const A: XY[] = [[6.2, -6.2], [9.4, -6.2], pt(c1, r1, -56), pt(c1, r1, -23), pt(c1, r1, 23), pt(c1, r1, 50), pt(c1, r1, 78)], B: XY[] = [pt(c0, r0, -84), pt(c0, r0, -62), pt(c0, r0, -40), pt(c0, r0, -16.5)], ZE = 14.05
    const fa = walls(A, false, true), fb = walls([...B, pt(c0, r0, 16.5)], false, true)
    fa.forEach((f, i) => { const H: Contour[] = []; if (i === 0) { const a = arch(1.2, 0.95, DECK + 0.1, 7.55, S(8, 3)); reveal(m.wh, f, a, 0, a, -0.25); fill(m.dk, f, a, -0.25); plate(m.wh, { ...f, round: false }, whole(f, DECK, ZE), [a]); const g = walls([[9.4, 6.2], [6.2, 6.2]])[0]; plate(m.wh, g, whole(g, DECK, ZE)); if (hi) { ribbon(m.wh, f, arch(1.2, 1.25, 7.0, 7.55, 8).slice(2), 0.12, 0, 0.09); prism(m.pa, [[0, 8.55], [0.3, 8.45], [0.3, 8.55], [0, 8.85]], (d, z, w): V3 => f.at(w, z, d), 0.95, 1.45); relief(m.dk, f, rect(1.03, 1.37, 8.2, 8.52), 0, 0.09) } return }
      if (i === 3) H.push(lancet(h, f, f.w / 2, 0.66, 8.3, 12.5)); plate(h.wh, f, whole(f, DECK, ZE), H) })
    fb.forEach((f, i) => { const q = i === 3 ? m : h, H: Contour[] = []; if (i === 1) H.push(lancet(h, f, f.w / 2, 0.76, 8.3, 12.55)); plate(q.wh, f, whole(f, DECK, ZE), H) })
    // the mosaic of Christ under its little roof
    const f = fb[3], e: Facet = { ...walls([[c0[0] + r0 * Math.cos(16.5 * rad), -0.92], [c0[0] + r0 * Math.cos(16.5 * rad), 0.92]])[0] }, c = 0.92; void f
    const M: Contour = [[c - 0.84, 10.75], [c + 0.84, 10.75], [c + 0.84, 11.9], [c + 0.5, 12.2], [c + 0.3, 12.55], [c - 0.3, 12.55], [c - 0.5, 12.2], [c - 0.84, 11.9]]
    relief(m.dk, e, M.map(([s, z]): XY => [c + (s - c) * 1.1, 11.6 + (z - 11.6) * 1.08]), -0.05, 0.12); relief(m.pa, e, M, 0.12, 0.18)
    if (hi) { relief(m.st, e, [[c - 0.5, 10.82], [c + 0.5, 10.82], [c + 0.42, 11.5], [c + 0.2, 11.85], [c - 0.2, 11.85], [c - 0.42, 11.5]], 0.18, 0.24); relief(m.au, e, [[c - 0.24, 10.9], [c + 0.24, 10.9], [c + 0.2, 11.7], [c - 0.2, 11.7]], 0.24, 0.3); fillBoss(m.au, e, c, 12.05, 0.28, 0.18, 0.06); fillBoss(m.dk, e, c, 12.02, 0.14, 0.24, 0.06) }
    prism(m.dk, [[-1.32, 12.45], [-1.32, 12.6], [0, 13.75], [1.32, 12.6], [1.32, 12.45], [0, 13.6]], (y, z, x): V3 => [x, y, z], 12.2, 13.25)
    if (hi) for (const s of [-1, 1]) { prism(m.dk, [[12.35, 11.35], [13.18, 12.5], [13.18, 12.62], [12.35, 12.62]], (x, z, y): V3 => [x, y, z], s * 1.16 - 0.06, s * 1.16 + 0.06); for (let i = 0; i < 5; i++) { const y = s * (0.14 + i * 0.25); prism(m.st, [[y - 0.1, 13.5 - Math.abs(y) * 0.87], [y + 0.1, 13.5 - Math.abs(y) * 0.87], [y, 13.24 - Math.abs(y) * 0.87]], (u, z, x): V3 => [x, u, z], 13.2, 13.3) } }
    // eaves and roofs
    const prof: XY[] = hi ? [[0, 13.5], [0.08, 13.52], [0.08, 13.66], [0.18, 13.8], [0.18, 13.92]] : [], gut: XY[] = !hi ? [[0, 13.8], [0.3, 13.95], [0.3, 14.12]] : [[0, 13.92], [0.3, 13.92], [0.3, 14.12], [-0.1, 14.2]]
    if (hi) { moulding(h.wh, A, false, prof, true); moulding(h.wh, B, false, prof, true) } moulding(h.dk, A, false, gut, true); moulding(h.dk, B, false, gut, true)
    const mid: XY[] = [pt(c0, r0, -16.5), pt(c0, r0, 16.5)]; if (hi) moulding(m.wh, mid, false, prof); moulding(m.dk, mid, false, gut)
    if (hi) for (const [L, q] of [[A, h], [B, h], [mid, m]] as [XY[], Parts][]) walls(L).forEach((g) => { const n = Math.max(1, Math.round(g.w / 0.3)); for (let i = 0; i < n; i++) { const s = ((i + 0.5) * g.w) / n; relief(q.wh, g, [[s - 0.08, 13.5], [s, 13.34], [s + 0.08, 13.5]], 0, 0.07) } })
    const grow = (L: XY[]) => { const F = walls(L); return [...F.map((g): XY => { const v = g.at(g.l(0.28), 0, 0.28); return [v[0], v[1]] }), ((): XY => { const g = F[F.length - 1], v = g.at(g.w, 0, 0.28); return [v[0], v[1]] })()] }
    shell(h.pa, [...grow(A), [9.2, -2.3], [6.0, -1.6]], 14.1, [6.0, -3.5, 17.7], 1.6, S(6, 2)); const cen: XY[] = [-96, -84, -72, -60, -48, -36, -24, -12, 0].filter((_, i) => hi || i % 2 === 0).map((a) => pt(c0, r0 + 0.28, a)); shell(h.pa, [[6.0, -r0 - 0.28], ...cen.slice(1)], 14.1, [5.9, 0, 19.9], 1.72, S(8, 3))
    // the twin turrets in the valleys between the apses, with gilt vanes
    const tx = 9.65, ty = -2.85, sq = (k: number, z: number) => [[tx - k, ty - k], [tx + k, ty - k], [tx + k, ty + k], [tx - k, ty + k]].map(([x, y]): V3 => [x, y, z])
    h.wh.loft([sq(0.72, 13.4), sq(0.55, 18.25)]); h.wh.loft([sq(0.38, 18.2), sq(0.37, S(19.25, 19.7))])
    const gab = (k: number, z: number, top: number, t: number) => { for (const ax of [0, 1]) { const at = (u: number, v: number, w: number): V3 => (ax ? [tx + w, ty + u, v] : [tx + u, ty + w, v]); prism(h.wh, [[-k + 0.06, z], [k - 0.06, z], [0, top - 0.08]], at, -k, k); prism(h.pa, [[-k - 0.1, z - 0.05], [0, top], [k + 0.1, z - 0.05], [k + 0.1, z + t - 0.05], [0, top + t], [-k - 0.1, z + t - 0.05]], at, -k - 0.08, k + 0.08) } }
    if (hi) { gab(0.55, 18.25, 18.95, 0.09); gab(0.37, 19.25, 19.8, 0.09) } else h.pa.loft([sq(0.66, 18.2), sq(0.37, 18.8)])
    h.pa.loft([sq(S(0.2, 0.5), 19.6), sq(0.035, 21.45)])
    const v = walls([[tx - 0.5, ty], [tx + 0.5, ty]])[0]; prism(h.au, !hi ? [[0.1, 21.45], [0.9, 21.45], [0.5, 21.95]] : [[0.12, 21.55], [0.36, 21.5], [0.46, 21.3], [0.56, 21.3], [0.62, 21.5], [0.9, 21.45], [0.8, 21.62], [0.6, 21.72], [0.55, 21.95], [0.42, 21.92], [0.4, 21.68]], (s, z, d) => v.at(s, z, d), -0.04, 0.04)
    if (hi) for (const g of [walls([[tx - 0.58, ty - 0.575], [tx + 0.58, ty - 0.575]])[0], walls([[tx + 0.575, ty - 0.58], [tx + 0.575, ty + 0.58]])[0], walls([[tx - 0.575, ty + 0.58], [tx - 0.575, ty - 0.58]])[0]]) { for (const s of [-0.2, 0.2]) relief(h.dk, g, arch(0.58 + s, 0.18, 17.45, 18.0, 4), -0.05, 0.05); relief(h.dk, g, arch(0.58, 0.15, 18.75, 19.05, 4), -0.25, -0.17) }
  }
  mark('apses')
  // rainwater pipes in the angles of the tower, which the photos show as dark lines
  if (hi) for (const [x, y] of [[-1.5, -6.16], [2.92, -6.27]] as XY[]) { h.dk.loft([ring(x, y, 0.05, DECK, 5), ring(x, y, 0.05, x > 0 ? 19.5 : 26, 5)]) }

  for (const k of Object.keys(m) as (keyof Parts)[]) mirrorInto(m[k], h[k])
  // the map's ground is drawn up to 0.7 m over y = 0 along the walls: everything but the feet goes up a little
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.01) p.pos[i] += LIFT
  const warm = ([, , z]: V3, n: V3) => (n[2] > 0.6 ? 0.1 : z < 6.5 ? 0.62 : z < 24 ? 0.5 : 0.38)
  return [
    { part: m.wh, material: { ...finish('white-plaster', 0xe9e7e1), floodlight: warm } },
    { part: m.st, material: { ...finish('sandstone', 0x8f887c), floodlight: (q: V3, n: V3) => (q[2] > 19 ? 0 : q[2] < 4.5 && q[0] > XB + 0.5 ? 0.12 : warm(q, n)) } },
    { part: m.pa, material: finish('green-copper', 0x98bfae) },
    { part: m.au, material: finish('gold', 0xecc463, 0.25, 1) },
    { part: m.dk, material: finish('dark-bronze', 0x47494a) },
    { part: m.gl, material: { ...PALETTE.window, color: 0x3b4042 } },
    { part: m.li, material: FLOODLIGHT },
  ]
}
const mirrorInto = (to: Part, half: Part) => { const own = new Part(); own.pos = half.pos; own.nrm = half.nrm; own.uv = half.uv; mirror(to, own); for (const k of ['pos', 'nrm', 'uv'] as const) for (const x of half[k]) to[k].push(x) }

if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-russische-kirche.glb', 6400, 243e3], [true, 'leipzig-russische-kirche.detail.glb', 38000, 1.494e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Russische Gedächtniskirche Leipzig', parts), t = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.2 : 0.3), t0 = n(), b0 = size().length
    if (!draft && !process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
