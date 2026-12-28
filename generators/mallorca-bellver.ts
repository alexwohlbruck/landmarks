/**
 * Castell de Bellver, Palma: the round Gothic castle of James II of Mallorca, begun about 1300, Pere Salvà master of works.
 * A round body with an open round courtyard (21 round arches below, 21 pairs of pointed arches with trefoil
 * tracery above), three round towers built onto it, four turrets on sloping stalks between them, and the
 * free-standing round keep reached over a high bridge; moats round both, and an outer work in three lobes
 * with gun embrasures, barbican, gatehouse, and the bridges of the main and the Queen's portals.
 *
 * This file also holds the shapes and stone colours that mallorca-sant-carles.ts uses: merge it first.
 * Frame: x east, y north, bearing 0; the origin is the centre of the courtyard.
 *
 * SOURCES
 * - OSM relation/6214761 (outer work), 6214762 (round body), way/55170713 (keep), 418119126-418119128 (towers), ODbL.
 *   OSM's height of 4 m is wrong for the castle and is not used.
 * - SITIBSA topographic map 1:5000, 2010 flight (CC BY 4.0 SITIBSA): both rings of the outer work with their
 *   heights, ground heights in moat and courtyard, plan of body, towers and keep.
 *   https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - PNOA aerial (CC BY 4.0 scne.es): plan, roofs, lengths of shadows. https://www.ign.es/wms-inspire/pnoa-ma
 * - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   Enric, CC BY-SA 4.0, "<nnn> Castell de Bellver (Palma), ...jpg": 001 des del sud; 005 torre sud, o torre de la Reina;
 *   006 torre oest i talaia; 008 accés al recinte per l'est; 011 torre est, al fons la torre mestra; 014 torre est i talaia;
 *   016 portal major i torre oest, des del revellí; 017 pont d'accés a la torre mestra; 026 barbacana, torre oest i talaia, des del
 *   revellí; 063 pati d'armes i torre mestra, des de la galeria superior; 118 terrassa, al fons la torre mestra; 120 el pati
 *   d'armes i la torre mestra des de la terrassa; 136 fossat, al fons el pont del portal major; 138 pont del portal de la
 *   Reina, al fons torre oest i barbacana; 139 talaia sud-oest i finestra geminada
 *   Fernando Domínguez Cerejido (Fedoce1), CC BY-SA 4.0: "Castillo de Bellver (Palma de Mallorca) -- 07.jpg", 12, 16, 19
 *   "Bellver Castle Palma de Mallorca Keep 2.jpg": Wolfgang Moroder, CC BY-SA 3.0
 *   "Castillo de Bellver (Palma de Mallorca).jpg": Luis Alfonso Escudero, CC BY-SA 3.0 es
 *   "DIMG 2878 (3966375153).jpg": Bengt Nyman, CC BY 2.0
 *   "Castell Bellver 2022 WLM 60.jpg": MiguelAlanCS, CC BY-SA 4.0
 *   "Planta castell bellver.jpg", plan: Antoni I. Alomar, CC BY-SA 3.0
 *   "Bellver-seccio-exterior.jpg", old section: public domain
 *
 * NUMBERS (metres above sea level)
 * - Measured (survey, aerial, plan): radii, bearings of towers, turrets and bridges, both rings of the outer work and
 *   their wall tops, moat floor 107.6, courtyard 115.1, 21 bays.
 * - Measured from photos: towers 131-132.8, keep 139.8, parapet 126.8, by solving the camera of photo 001 against the
 *   plan; the shadows in the aerial agree. Good to 0.5-1 m. Window bearings are read off the photos, good to 3 degrees.
 * - Estimated: gallery floor 119.75 and eave, doors and windows on the galleries, barbican, gatehouse, depths of
 *   walls and openings, the slope of the keep's bridge.
 * - Simplified: machicolations to corbels under a ring; tracery to its openings; no masonry joints.
 * - Left out: well, statues, lamps, planting, the kiosk to the south (a separate building).
 *
 * GROUND: the moat is an open gap in the model and the map's own terrain is its floor. The courtyard has a floor of its
 * own, since the terrain humps to 114.9 there. Both files stand on the same low corner (LOWEST), to within 0.2 m.
 *
 * DOUBTS: no published height was found; the north-east turret's room and the barbican's back are seen in one photo only.
 * No night photo was found: the floodlight is assumed.
 */
import earcut from 'earcut'
import clipping from 'polygon-clipping'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type P2 = [number, number]

// ===========================================================================
// Shapes. x east, y north, heights in metres above sea level until `V` takes the base off.

let BASE = 103.3 // what y = 0 stands for: 0.4 m under the surveyed level, so that a hump of the map terrain stays under the west lobe
/** Another building that borrows these shapes sets its own lowest ground. */
export const setBase = (z: number) => { BASE = z }
export const V = (x: number, y: number, z: number): V3 => [x, y, z - BASE]
const RAD = Math.PI / 180
/** Compass bearing to a unit vector. */
const dir = (az: number): P2 => [Math.sin(az * RAD), Math.cos(az * RAD)]
const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/** A triangle that faces `n`, optionally smooth-shaded. */
export function tri(p: Part, a: V3, b: V3, c: V3, n: V3, smooth?: V3[]) {
  const g = crs(minus(b, a), minus(c, a))
  if (Math.hypot(...g) < 1e-7) return
  if (dot3(g, n) < 0) [b, c] = [c, b], smooth && (smooth = [smooth[0], smooth[2], smooth[1]])
  p.tri(a, b, c, undefined, undefined, undefined, smooth)
}
export function quad(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3, smooth?: V3[]) {
  tri(p, a, b, c, n, smooth && [smooth[0], smooth[1], smooth[2]])
  tri(p, a, c, d, n, smooth && [smooth[0], smooth[2], smooth[3]])
}
/** A flat outline with holes, laid out by `map`. */
export function sheet(p: Part, outline: P2[], holes: P2[][], map: (s: number, z: number) => V3, n: V3, smooth?: (q: V3) => V3) {
  const pts = [outline, ...holes].flat(), at: number[] = []
  let k = outline.length
  for (const h of holes) { at.push(k); k += h.length }
  const ix = earcut(pts.flat(), at)
  for (let i = 0; i < ix.length; i += 3) {
    const q = [0, 1, 2].map((j) => map(...pts[ix[i + j]]))
    tri(p, q[0], q[1], q[2], n, smooth && q.map(smooth))
  }
}
/** An extruded plan outline; heights may vary from corner to corner. */
type H = number | ((q: P2) => number)
const hh = (h: H, q: P2) => (typeof h === 'number' ? h : h(q))
export const area = (r: P2[]) => r.reduce((s, q, i) => { const w = r[(i + 1) % r.length]; return s + q[0] * w[1] - w[0] * q[1] }, 0) / 2
export function prism(p: Part, ring: P2[], z0: H, z1: H, o: { top?: boolean; bottom?: boolean; holes?: P2[][]; V?: (x: number, y: number, z: number) => V3; skip?: (a: P2, b: P2) => boolean } = {}) {
  const W = o.V ?? V
  for (const [r, s] of [[ring, Math.sign(area(ring))], ...(o.holes ?? []).map((h) => [h, -Math.sign(area(h))])] as [P2[], number][]) r.forEach((a, i) => {
    const b = r[(i + 1) % r.length]
    if (o.skip?.(a, b)) return
    quad(p, W(...a, hh(z0, a)), W(...b, hh(z0, b)), W(...b, hh(z1, b)), W(...a, hh(z1, a)), [(b[1] - a[1]) * s, (a[0] - b[0]) * s, 0])
  })
  if (o.top !== false) sheet(p, ring, o.holes ?? [], (x, y) => W(x, y, hh(z1, [x, y])), [0, 0, 1])
  if (o.bottom) sheet(p, ring, o.holes ?? [], (x, y) => W(x, y, hh(z0, [x, y])), [0, 0, -1])
}
/** A box round `c`: `u` its first axis, half sizes a along it and b across. */
export const rect = (c: P2, u: P2, a: number, b: number): P2[] => ([[-a, -b], [a, -b], [a, b], [-a, b]] as P2[]).map(([s, t]) => [c[0] + u[0] * s - u[1] * t, c[1] + u[1] * s + u[0] * t])
/** A smooth turned shape from [radius, height] pairs. */
export function lathe(p: Part, c: P2, prof: P2[], n: number, W = V, rot = 0) {
  for (let i = 0; i < n; i++) {
    const a = ((i + rot) * 2 * Math.PI) / n, b = ((i + 1 + rot) * 2 * Math.PI) / n
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], l = Math.hypot(r1 - r0, z1 - z0), nr = (z1 - z0) / l, nz = -(r1 - r0) / l
      const N = (t: number): V3 => [Math.cos(t) * nr, Math.sin(t) * nr, nz], P = (r: number, t: number, z: number) => W(c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z)
      quad(p, P(r0, a, z0), P(r0, b, z0), P(r1, b, z1), P(r1, a, z1), N((a + b) / 2), [N(a), N(b), N(b), N(a)])
    }
  }
}

/** The head of an opening from its left spring to its right: round (k = 0.5) or pointed (k > 0.5). */
export function head(a: number, b: number, zs: number, k: number, n: number): P2[] {
  const w = b - a, r = k * w, out: P2[] = [], end = Math.acos((r - w / 2) / r)
  if (k === 0.5) return Array.from({ length: n + 1 }, (_, i) => [a + w / 2 - (w / 2) * Math.cos((Math.PI * i) / n), zs + (w / 2) * Math.sin((Math.PI * i) / n)])
  const m = Math.ceil(n / 2)
  for (let i = 0; i <= m; i++) { const t = (end * i) / m; out.push([a + r - r * Math.cos(t), zs + r * Math.sin(t)]) }
  for (let i = m - 1; i >= 0; i--) { const t = (end * i) / m; out.push([b - r + r * Math.cos(t), zs + r * Math.sin(t)]) }
  return out
}
/** A whole opening: sill, jambs and head; k = 0 is square-headed. */
const opening = (c: number, w: number, z0: number, z1: number, k: number, n: number): P2[] => {
  if (!k) return [[c - w / 2, z0], [c - w / 2, z1], [c + w / 2, z1], [c + w / 2, z0]]
  const rise = k === 0.5 ? w / 2 : w * Math.sqrt(k - 0.25)
  return [[c - w / 2, z0], ...head(c - w / 2, c + w / 2, z1 - rise, k, n), [c + w / 2, z0]]
}

export type Bag = { stone: Part; trim: Part; deck: Part; tile: Part; win: Part; door: Part; D: boolean }
type Kind = 'twin' | 'arch' | 'square' | 'slit' | 'portal' | 'door'
/** One opening in a wall panel: `s` along it from the middle, z its sill, `h` its height, `w` its width. */
export type Open = { kind: Kind; s?: number; z: number; w?: number; h?: number }

/**
 * A flat piece of wall from a to b (as seen from outside, left to right), with real openings cut in it:
 * the jambs run back and the glass or door stands inside. `nor` gives smooth normals on round walls.
 */
export function panel(B: Bag, a: P2, b: P2, z0: number, z1: number, opens: Open[], nor?: (q: P2) => P2) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: P2 = [u[1], -u[0]]
  const M = (d: number) => (s: number, z: number) => V(a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d, z)
  const N: V3 = [n[0], n[1], 0], sm = nor && ((q: V3): V3 => { const m = nor([q[0], q[1]]); return [m[0], m[1], 0] })
  const holes: P2[][] = [], D = B.D, seg = D ? 6 : 2
  for (const o of opens) {
    if (o.kind === 'slit' && !D) continue
    const c = L / 2 + (o.s ?? 0)
    if (o.kind === 'twin') { // a pale stone panel, a little proud, with two round-headed lights either side of a slim shaft
      const w = 1.75, h = 2.95, x0 = c - w / 2, x1 = c + w / 2, za = o.z, zb = o.z + h, d = 0.07
      const out: P2[] = [[x0, za], [x0, zb], [x1, zb], [x1, za]]
      holes.push(out)
      if (!D) { // both lights in one opening, the shaft a pale strip across it
        const q: P2[] = [[c - 0.6, za + 0.05], [c - 0.6, zb - 0.6], [c - 0.35, zb - 0.35], [c + 0.35, zb - 0.35], [c + 0.6, zb - 0.6], [c + 0.6, za + 0.05]]
        sheet(B.trim, out, [q], M(0), N); rim(B.trim, q, M(0), M(-0.3), true); sheet(B.win, q, [], M(-0.3), N)
        quad(B.trim, M(-0.02)(c - 0.1, za + 0.05), M(-0.02)(c + 0.1, za + 0.05), M(-0.02)(c + 0.1, zb - 0.35), M(-0.02)(c - 0.1, zb - 0.35), N)
        continue
      }
      const lights = [-0.34, 0.34].map((k) => opening(c + k, 0.52, za + 0.05, zb - 0.35, 0.5, seg))
      sheet(B.trim, out, lights, M(d), N)
      rim(B.trim, out, M(d), M(-0.05), false)
      for (const l of lights) { rim(B.trim, l, M(d), M(-0.35), true); sheet(B.win, l, [], M(-0.35), N) }
      const S = M(0.24), S0 = M(0)
      const sill: P2[] = [[x0 - 0.12, za - 0.18], [x0 - 0.12, za], [x1 + 0.12, za], [x1 + 0.12, za - 0.18]]
      sheet(B.trim, sill, [], S, N); rim(B.trim, sill, S, S0, false)
      for (const x of [c - 0.76, c, c + 0.76]) { // imposts of the shaft and the jambs
        const q: P2[] = [[x - 0.12, zb - 0.72], [x - 0.12, zb - 0.58], [x + 0.12, zb - 0.58], [x + 0.12, zb - 0.72]]
        sheet(B.trim, q, [], M(0.17), N); rim(B.trim, q, M(0.17), M(d), false)
      }
      continue
    }
    const P = { arch: [0.62, 1.35, 0.5, 0.35], square: [0.7, 1.1, 0, 0.35], slit: [0.16, 1.5, 0, 0.3], portal: [2.3, 3, 0.5, 0.8], door: [1, 2.1, 0, 0.3] }[o.kind]
    const q = opening(c, o.w ?? P[0], o.z, o.z + (o.h ?? P[1]), P[2], o.kind === 'portal' ? seg + 3 : seg), wood = o.kind === 'portal' || o.kind === 'door'
    holes.push(q)
    rim(o.kind === 'portal' ? B.trim : B.stone, q, M(0), M(-P[3]), true)
    sheet(wood || o.kind === 'slit' ? B.door : B.win, q, [], M(-P[3]), N)
    if (o.kind === 'arch' && D) {
      const w = P[0] / 2 + 0.2, sill: P2[] = [[c - w, o.z - 0.16], [c - w, o.z], [c + w, o.z], [c + w, o.z - 0.16]]
      sheet(B.trim, sill, [], M(0.18), N); rim(B.trim, sill, M(0.18), M(0), false)
    }
    if (o.kind === 'portal' && D) { // the ring of voussoirs
      const r1 = opening(c, 2.3 + 0.9, o.z, o.z + 3.45, 0.5, seg + 3), F = M(0.1)
      for (let i = 0; i < q.length - 1; i++) { quad(B.trim, F(...q[i]), F(...q[i + 1]), F(...r1[i + 1]), F(...r1[i]), N) }
      rim(B.trim, r1, F, M(0), false, true); rim(B.trim, q, F, M(0), true, true)
    }
  }
  sheet(B.stone, [[0, z0], [L, z0], [L, z1], [0, z1]], holes, M(0), N, sm)
}
/** The faces between an outline at two depths: `inward` for an opening's jambs, else a plate's edges. */
function rim(p: Part, q: P2[], F: (s: number, z: number) => V3, G: (s: number, z: number) => V3, inward: boolean, open = false) {
  const cw = area(q) < 0 ? 1 : -1, o = F(0, 0), ax = minus(F(1, 0), o)
  for (let i = 0; i < q.length - (open ? 1 : 0); i++) {
    const a = q[i], b = q[(i + 1) % q.length], k = (inward ? -1 : 1) * cw // outline runs clockwise: its outside is to the left
    const ns = -(b[1] - a[1]) * k, nz = (b[0] - a[0]) * k
    quad(p, F(...a), F(...b), G(...b), G(...a), [ax[0] * ns, ax[1] * ns, nz])
  }
}

// ===========================================================================
// The castle. The origin is the centre of the courtyard.

const R = 24.3, R_FOOT = 28 // the round body, and the foot of its sloping base
const Z_MOAT = 107.6, Z_TALUS = 113.7, Z_COURT = 115.1, Z_GAL = 119.75, Z_EAVE = 125, Z_ROOF = 125.7, Z_TOP = 126.8
const TWIN = 119.3 // sill of the twin windows
const KEEP: P2 = [-1, 36.5]

type Win = [number, Open[]]
/** Openings of the round wall by compass bearing (read off the photos). */
const BODY: Win[] = [
  [353.2, [{ kind: 'twin', z: TWIN }, { kind: 'arch', z: 116.8 }]],
  [336, [{ kind: 'slit', z: 120.6 }, { kind: 'slit', z: 116.6 }]],
  [321, [{ kind: 'portal', z: 115 }]],
  [301, [{ kind: 'twin', z: TWIN }, { kind: 'arch', z: 116.8 }]],
  [285, [{ kind: 'twin', z: TWIN }]],
  [247, [{ kind: 'twin', z: TWIN }, { kind: 'slit', z: 116.6 }]],
  [215.5, [{ kind: 'twin', z: TWIN }, { kind: 'slit', z: 116.6 }]],
  [199, [{ kind: 'twin', z: TWIN }]],
  [191, [{ kind: 'portal', z: 115, w: 1.5, h: 2.6 }]],
  [162.7, [{ kind: 'twin', z: TWIN }]],
  [147.8, [{ kind: 'twin', z: TWIN }]],
  [125, [{ kind: 'twin', z: TWIN }]],
  [103, [{ kind: 'twin', z: TWIN }]],
  [76, [{ kind: 'twin', z: TWIN }]],
  [59, [{ kind: 'twin', z: TWIN }]],
  [36, [{ kind: 'twin', z: TWIN }]],
  [22, [{ kind: 'slit', z: 116.6 }]],
  [9, [{ kind: 'twin', z: TWIN }, { kind: 'slit', z: 116.6 }]],
]

function body(B: Bag) {
  const D = B.D, hw = (k: Kind) => (k === 'portal' ? 1.75 : k === 'twin' ? 1.2 : 0.8)
  // bearings of the wall's corners: both sides of every opening, and even steps between
  const strips: [number, number, Open[]][] = BODY.filter(([, o]) => D || o.some((q) => q.kind !== 'slit')).map(([az, o]) => { const h = Math.asin(Math.max(...o.map((q) => hw(q.kind))) / R) / RAD; return [az - h, az + h, o] as [number, number, Open[]] }).sort((p, q) => p[0] - q[0])
  const step = D ? 4 : 20, all: [number, number, Open[]][] = []
  strips.forEach((s, i) => {
    const next = i + 1 < strips.length ? strips[i + 1][0] : strips[0][0] + 360, n = Math.max(1, Math.ceil((next - s[1]) / step))
    all.push(s)
    for (let k = 0; k < n; k++) all.push([s[1] + ((next - s[1]) * k) / n, s[1] + ((next - s[1]) * (k + 1)) / n, []])
  })
  const P = (az: number, r: number): P2 => { const d = dir(az); return [d[0] * r, d[1] * r] }
  const radial = (q: P2): P2 => { const l = Math.hypot(...q); return [q[0] / l, q[1] / l] }
  const zs = (Z_TALUS - Z_MOAT) / (R_FOOT - R)
  for (const [a0, a1, o] of all) {
    // seen from outside, a larger bearing is to the left
    panel(B, P(a1, R), P(a0, R), Z_TALUS, Z_TOP, o, radial)
    const ring = (p: Part, r0: number, z0: number, r1: number, z1: number, nr: number, nz: number) => {
      const N = (az: number): V3 => { const d = dir(az); return [d[0] * nr, d[1] * nr, nz] }
      quad(p, V(...P(a0, r0), z0), V(...P(a1, r0), z0), V(...P(a1, r1), z1), V(...P(a0, r1), z1), N((a0 + a1) / 2), [N(a0), N(a1), N(a1), N(a0)])
    }
    const l = Math.hypot(1, zs)
    if (D) ring(B.stone, R_FOOT, BASE, R_FOOT, Z_MOAT, 1, 0)
    ring(B.stone, D ? R_FOOT : R + (Z_TALUS - BASE) / zs, D ? Z_MOAT : BASE, R, Z_TALUS, zs / l, 1 / l)
    ring(B.trim, R, Z_TOP, R - 0.7, Z_TOP, 0, 1)
    ring(B.stone, R - 0.7, Z_TOP, R - 0.7, Z_ROOF, -1, 0)
    ring(B.deck, R - 0.7, Z_ROOF, 12.2, Z_ROOF, 0, 1)
    if (D) ring(B.stone, 12.2, Z_ROOF, 12.2, Z_ROOF + 0.75, 1, 0)
    ring(B.trim, 12.2, D ? Z_ROOF + 0.75 : Z_ROOF, 11.6, Z_ROOF + 0.75, 0, 1)
    ring(B.stone, 11.6, Z_ROOF + 0.75, 11.6, Z_ROOF - 0.2, -1, 0)
    if (D) { // the low stone bench round the terrace
      ring(B.stone, 15.9, Z_ROOF, 15.9, Z_ROOF + 0.45, 1, 0)
      ring(B.deck, 15.9, Z_ROOF + 0.45, 15.3, Z_ROOF + 0.45, 0, 1)
      ring(B.stone, 15.3, Z_ROOF + 0.45, 15.3, Z_ROOF, -1, 0)
    }
  }
}

/** The round courtyard: 21 round arches below, 21 pairs of pointed ones above, galleries behind both. */
function court(B: Bag) {
  const D = B.D, N = 21, RA = 10.9, T = 0.6, RB = 15.3, W = 2 * RA * Math.sin(Math.PI / N)
  const az = (i: number) => (360 * i) / N + 180 / N
  const ray = (t: number, r: number): P2 => { const d = dir(t); return [d[0] * r, d[1] * r] }
  /** Ring of flat quads between two radii and heights over the bay's angles, split `m` times. */
  const band = (p: Part, r0: number, z0: number, r1: number, z1: number, n: (d: P2) => V3, m = 2) => {
    for (let i = 0; i < N * m; i++) {
      const a = az(i / m), b = az((i + 1) / m)
      quad(p, V(...ray(a, r0), z0), V(...ray(b, r0), z0), V(...ray(b, r1), z1), V(...ray(a, r1), z1), n(dir((a + b) / 2)))
    }
  }
  for (let i = 0; i < N; i++) {
    const a = az(i), b = az(i + 1), nn = dir((a + b) / 2), IN: V3 = [-nn[0], -nn[1], 0], OUT: V3 = [nn[0], nn[1], 0]
    // s runs along the bay; d is the depth behind the arcade's face
    const M = (d: number) => (s: number, z: number) => { const p = ray(a, RA + d), q = ray(b, RA + d), f = s / W; return V(p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, z) }
    const F = M(0), G = M(T), g = 0.3, seg = D ? 12 : 4, z1 = Z_GAL, zs = Z_COURT + 1.85
    const arch = head(g, W - g, zs, 0.5, seg)
    const lo: P2[] = [[0, Z_COURT], [g, Z_COURT], ...arch, [W - g, Z_COURT], [W, Z_COURT], [W, z1], [0, z1]]
    sheet(B.trim, lo, [], F, IN)
    if (D) sheet(B.trim, lo, [], G, OUT)
    rim2(B.trim, [[g, Z_COURT], ...arch, [W - g, Z_COURT]], F, G)
    // upper storey
    const c = 0.16, za = Z_GAL + 2.45, m = W / 2, us = D ? 8 : 2
    const h1 = head(c, m - c, za, 1.35, us), h2 = head(m + c, W - c, za, 1.35, us)
    const up: P2[] = [[0, z1], [c, z1], ...h1, [m - c, z1], [m + c, z1], ...h2, [W - c, z1], [W, z1], [W, Z_EAVE + 0.15], [0, Z_EAVE + 0.15]]
    const zc = za + 1.72, foil: P2[] = [[0, -0.52], [0.17, -0.36], [0.17, -0.16], [0.36, -0.13], [0.5, 0.05], [0.44, 0.24], [0.24, 0.32], [0, 0.18], [-0.24, 0.32], [-0.44, 0.24], [-0.5, 0.05], [-0.36, -0.13], [-0.17, -0.16], [-0.17, -0.36]]
    const hole = foil.map(([x, z]) => [m + x, zc + z] as P2).reverse()
    sheet(B.trim, up, D ? [hole] : [], F, IN)
    if (D) sheet(B.trim, up, [hole], G, OUT)
    rim2(B.trim, [[c, z1], ...h1, [m - c, z1]], F, G)
    rim2(B.trim, [[m + c, z1], ...h2, [W - c, z1]], F, G)
    if (D) rim2(B.trim, [...hole, hole[0]], F, G, true)
    if (D) { // capitals and bases
      const block = (s0: number, s1: number, zz0: number, zz1: number, o: number) => {
        const f = M(-o), k = M(T + o), q: P2[] = [[s0, zz0], [s0, zz1], [s1, zz1], [s1, zz0]]
        sheet(B.trim, q, [], f, IN); sheet(B.trim, q, [], k, OUT)
        for (let j = 0; j < 4; j++) { const A = q[j], C = q[(j + 1) % 4], up2 = j === 1 ? 1 : j === 3 ? -1 : 0, sd = j === 0 ? -1 : j === 2 ? 1 : 0, t = minus(F(1, 0), F(0, 0)); quad(B.trim, f(...A), f(...C), k(...C), k(...A), [t[0] * sd, t[1] * sd, up2]) }
      }
      block(-g - 0.08, g + 0.08, zs - 0.2, zs, 0.08)
      for (const s of [0, m]) { block(s - c - 0.09, s + c + 0.09, za - 0.2, za, 0.07); block(s - c - 0.07, s + c + 0.07, z1 + 0.12, z1 + 0.3, 0.06) }
      // rafter ends under the eave
      for (const s of [0, m]) { const f = M(-0.85), q: P2[] = [[s - 0.09, Z_EAVE - 0.3], [s - 0.09, Z_EAVE], [s + 0.09, Z_EAVE], [s + 0.09, Z_EAVE - 0.3]], t = minus(F(1, 0), F(0, 0)); sheet(B.door, q, [], f, IN); for (let j = 0; j < 4; j++) if (j !== 1) quad(B.door, f(...q[j]), f(...q[(j + 1) % 4]), F(...q[(j + 1) % 4]), F(...q[j]), j === 3 ? [0, 0, -1] : [t[0] * (j - 1), t[1] * (j - 1), 0]) }
    }
    // the gallery's back wall with its doors and windows
    const pw = ray(a, RB), pe = ray(b, RB)
    const opens: Open[] = []
    if (D) { if (i % 2) opens.push({ kind: 'door', z: Z_COURT + 0.12, h: 2.3, w: 1.2 }); opens.push(i % 3 === 1 ? { kind: 'door', z: Z_GAL + 0.18, h: 2.4, w: 1.2 } : { kind: 'twin', z: Z_GAL + 0.7 }) }
    panel(B, pw, pe, Z_COURT, Z_EAVE, opens)
  }
  // ledge under the upper arcade
  if (D) {
  band(B.trim, RA - 0.18, Z_GAL - 0.25, RA - 0.18, Z_GAL + 0.12, (d) => [-d[0], -d[1], 0], 1)
  band(B.trim, RA - 0.18, Z_GAL + 0.12, RA + T, Z_GAL + 0.12, () => [0, 0, 1], 1)
  band(B.trim, RA - 0.18, Z_GAL - 0.25, RA, Z_GAL - 0.25, () => [0, 0, -1], 1)
  }
  // floors and ceilings
  band(B.deck, 0, Z_COURT, RB, Z_COURT, () => [0, 0, 1], 1)
  if (D) band(B.stone, RA + T, Z_GAL - 0.6, RB, Z_GAL - 0.6, () => [0, 0, -1], 1)
  if (D) band(B.deck, RA + T, Z_GAL + 0.06, RB, Z_GAL + 0.06, () => [0, 0, 1], 1)
  if (D) band(B.stone, RA, Z_EAVE, RB, Z_EAVE, () => [0, 0, -1], 1)
  // the tiled eave
  const m = D ? 4 : 1
  band(B.tile, 9.85, Z_EAVE + 0.08, 11.6, Z_EAVE + 0.62, () => [0, 0, 1], m)
  band(B.tile, 9.85, Z_EAVE - 0.08, 9.85, Z_EAVE + 0.08, (d) => [-d[0], -d[1], 0], m)
  if (D) band(B.stone, 9.85, Z_EAVE - 0.08, RA, Z_EAVE + 0.1, () => [0, 0, -1], m)
  // the well
  lathe(B.stone, [1.2, -1.4], [[0.85, Z_COURT], [0.85, Z_COURT + 0.8], [0.6, Z_COURT + 0.8], [0.6, Z_COURT + 0.3], [0, Z_COURT + 0.3]], 8)
}
/** An arch's soffit and jambs, facing into the opening (or a closed hole's sides). */
function rim2(p: Part, q: P2[], F: (s: number, z: number) => V3, G: (s: number, z: number) => V3, closed = false) {
  const c: P2 = [q.reduce((t, v) => t + v[0], 0) / q.length, closed ? q.reduce((t, v) => t + v[1], 0) / q.length : q[0][1]], C = F(...c)
  for (let i = 0; i < q.length - 1; i++) { const a = F(...q[i]), b = F(...q[i + 1]); quad(p, a, b, G(...q[i + 1]), G(...q[i]), minus(C, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2])) }
}

/** One of the three towers: a half round in front, straight sides running back into the body. */
function tower(B: Bag, az: number, r: number, front: number, back: number, top: number, front_: Win[], left: Open[], right: Open[]) {
  const D = B.D, o = dir(az), l: P2 = [o[1], -o[0]] // outwards, and to the left seen from... larger bearing
  const L = (s: number, t: number): P2 => [o[0] * t + l[0] * s, o[1] * t + l[1] * s], c = front - r, n = D ? 13 : 6
  const pts: P2[] = [L(r, back)]
  for (let i = 0; i <= n; i++) { const t = (Math.PI * i) / n; pts.push(L(r * Math.cos(t), c + r * Math.sin(t))) }
  pts.push(L(-r, back))
  const C = L(0, c), nor = (q: P2): P2 => { const v: P2 = [q[0] - C[0], q[1] - C[1]], k = Math.hypot(...v); return [v[0] / k, v[1] / k] }
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], back_ = i === pts.length - 1, side = !D && az !== 180 ? [] : i === 0 ? left : i === pts.length - 2 ? right : []
    const open = [...side]
    if (!back_ && i > 0 && i < pts.length - 2) { // the facet nearest the wanted bearing (degrees left or right of the front)
      const mid = 90 - (180 * (i - 0.5)) / n
      for (const [d, w] of front_) if (Math.abs(d + mid) <= 90 / n + 0.01) open.push(...w)
    }
    panel(B, a, b, back_ ? Z_ROOF : Z_TALUS, top, open, side.length || back_ || i === 0 || i === pts.length - 2 ? undefined : nor)
    if (back_) continue
    const out = (q: P2, k: number): P2 => { const m: P2 = k === 0 || k === 1 ? l : k >= pts.length - 2 ? [-l[0], -l[1]] : nor(q); return [q[0] + m[0] * 3.6, q[1] + m[1] * 3.6] }
    const a2 = out(a, i), b2 = out(b, i + 1), N: V3 = [(a2[0] - a[0] + b2[0] - b[0]) / 2, (a2[1] - a[1] + b2[1] - b[1]) / 2, 2]
    if (!D) { const f = (q: P2, w: P2): P2 => [w[0] + (q[0] - w[0]) * 1.6, w[1] + (q[1] - w[1]) * 1.6]; quad(B.stone, V(...f(a2, a), BASE), V(...f(b2, b), BASE), V(...b, Z_TALUS), V(...a, Z_TALUS), N); continue }
    quad(B.stone, V(...a2, Z_MOAT), V(...b2, Z_MOAT), V(...b, Z_TALUS), V(...a, Z_TALUS), N)
    quad(B.stone, V(...a2, BASE), V(...b2, BASE), V(...b2, Z_MOAT), V(...a2, Z_MOAT), [N[0], N[1], 0])
  }
  // parapet round a sunken flat roof
  const inn = pts.map((q, i): P2 => { const v = L(0, 0), s = (q[0] - v[0]) * l[0] + (q[1] - v[1]) * l[1], t = q[0] * o[0] + q[1] * o[1]; const k = (r - 0.5) / r; return t <= back + 0.01 ? L(s * k, back + 0.5) : L(s * k, c + (t - c) * k) })
  pts.forEach((a, i) => {
    const j = (i + 1) % pts.length, b = pts[j], g = inn[i], h = inn[j]
    quad(B.trim, V(...a, top), V(...b, top), V(...h, top), V(...g, top), [0, 0, 1])
    const mid: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], cen = L(0, (back + front) / 2)
    quad(B.stone, V(...g, top - 0.8), V(...h, top - 0.8), V(...h, top), V(...g, top), [cen[0] - mid[0], cen[1] - mid[1], 0])
  })
  sheet(B.deck, inn, [], (x, y) => V(x, y, top - 0.8), [0, 0, 1])
}

/** The small round turrets on the diagonals: a drum on a long cone, on a slim shaft with a ring. */
function turret(B: Bag, az: number, kind: 'shaft' | 'room') {
  const D = B.D, n = D ? 20 : 8, d = dir(az), at = (r: number): P2 => [d[0] * r, d[1] * r], c = at(25.35), top = kind === 'room' ? 128.3 : 127.1
  lathe(B.stone, c, [[0.62, Z_TALUS - 2.4], [0.62, 119.85], [1.48, 123.8], [1.48, top]], n)
  if (D) lathe(B.trim, c, [[0.62, 119.4], [0.8, 119.48], [0.8, 119.75], [0.62, 119.85]], n)
  if (D) prism(B.stone, rect(at(24.6), d, 0.75, 0.55), Z_TALUS - 1.5, 121, { top: false })
  // the shoulder that joins cone and wall
  const q = (r: number, h: number, z: number): V3 => V(d[0] * r - d[1] * h, d[1] * r + d[0] * h, z)
  for (const s of [-1, 1]) { const N: V3 = [-d[1] * s, d[0] * s, 0]
    quad(B.stone, q(23.9, 0.55 * s, 120.5), q(25.3, 0.55 * s, 120.5), q(25.3, 1.44 * s, 123.8), q(23.9, 1.44 * s, 123.8), [N[0], N[1], -0.3])
    quad(B.stone, q(23.9, 1.44 * s, 123.8), q(25.3, 1.44 * s, 123.8), q(25.3, 1.44 * s, top), q(23.9, 1.44 * s, top), N) }
  if (kind === 'shaft') prism(B.stone, rect(at(24), d, 0.4, 1.44), Z_ROOF - 0.5, top, { top: false })
  else { // the north-east one stands higher, with a small room behind it on the terrace
    prism(B.stone, rect(at(22.9), d, 1.45, 1.44), Z_ROOF - 0.5, top, { top: false, skip: (a, b) => D && Math.hypot((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) < 21.6 })
    if (D) { const e = (s: number): P2 => [at(21.45)[0] + d[1] * s, at(21.45)[1] - d[0] * s]; panel(B, e(-1.44), e(1.44), Z_ROOF - 0.5, top, [{ kind: 'door', z: Z_ROOF + 0.12, w: 0.8, h: 1.8 }]) }
  }
  // the lid: one flat cap over drum and shoulder
  const back = kind === 'room' ? 21.35 : 23.48, hw = 1.52, ring: P2[] = []
  for (let i = 0; i <= n / 2; i++) { const t = -Math.PI / 2 + (Math.PI * i) / (n / 2), rr = 1.6, e = at(25.35 + rr * Math.cos(t)); ring.push([e[0] - d[1] * rr * Math.sin(t), e[1] + d[0] * rr * Math.sin(t)]) }
  ring.push([d[0] * back - d[1] * (hw + 0.04), d[1] * back + d[0] * (hw + 0.04)], [d[0] * back + d[1] * (hw + 0.04), d[1] * back - d[0] * (hw + 0.04)])
  prism(B.trim, ring, top - 0.15, top + 0.1, { bottom: true })
}

/** The free-standing keep, its corbelled crown, and the bridge on one tall pointed arch. */
function keep(B: Bag) {
  const D = B.D, n = D ? 36 : 16, r = 5.05, rc = 5.7, zc = 137.6, ze = 138.8, zt = 139.8, P = (az: number, q: number): P2 => { const d = dir(az); return [KEEP[0] + d[0] * q, KEEP[1] + d[1] * q] }
  const nor = (q: P2): P2 => { const v: P2 = [q[0] - KEEP[0], q[1] - KEEP[1]], l = Math.hypot(...v); return [v[0] / l, v[1] / l] }
  const wins: Win[] = [
    [180, [{ kind: 'arch', z: 132.1, h: 1.4 }, { kind: 'door', z: Z_ROOF + 0.18, w: 0.85, h: 1.8 }, { kind: 'slit', z: 136.2, h: 0.9 }, { kind: 'slit', z: 130, h: 0.9 }]],
    [130, [{ kind: 'arch', z: 126.7, h: 1.7 }]], [230, [{ kind: 'arch', z: 126.7, h: 1.7 }]], ...(D ? [[90, [{ kind: 'arch', z: 126.7, h: 1.7 }]]] as Win[] : []),
    [150, [{ kind: 'slit', z: 131.5 }]], [210, [{ kind: 'slit', z: 131.5 }]], [200, [{ kind: 'slit', z: 121 }, { kind: 'slit', z: 114.8 }]],
  ]
  for (let i = 0; i < n; i++) {
    const a = (360 * (i - 0.5)) / n, b = a + 360 / n, open = wins.filter(([w]) => w >= a && w < b).flatMap((w) => w[1])
    panel(B, P(b, r), P(a, r), Z_TALUS, ze, open, nor)
  }
  lathe(B.stone, KEEP, D ? [[8.8, BASE], [8.8, Z_MOAT], [r, Z_TALUS]] : [[11.1, BASE], [r, Z_TALUS]], n, V, 0.5)
  lathe(B.stone, KEEP, [[r - 0.02, ze - 0.2], [rc, ze - 0.2], [rc, zt]], n, V, 0.5)
  lathe(B.trim, KEEP, [[rc, zt], [rc - 0.5, zt], [rc - 0.5, zt - 0.6]], n, V, 0.5)
  lathe(B.deck, KEEP, [[rc - 0.5, zt - 0.6], [0, zt - 0.6]], n, V, 0.5)
  const k = D ? 38 : 16
  for (let i = 0; i < k; i++) { // corbels: stepped tongues, thinning to a point on the wall
    const az = (360 * (i + 0.5)) / k, d = dir(az), h = D ? 0.24 : 0.3, Q = (q: number, s: number, z: number) => V(KEEP[0] + d[0] * q - d[1] * s, KEEP[1] + d[1] * q + d[0] * s, z)
    const f: P2[] = [[r - 0.04, zc - 1.1], [r + 0.18, zc - 0.55], [rc - 0.02, zc + 0.75], [rc - 0.02, ze - 0.2]]
    if (!D) f.splice(1, 1)
    for (let j = 0; j < f.length - 1; j++) { const [q0, z0] = f[j], [q1, z1] = f[j + 1]; quad(B.trim, Q(q0, -h, z0), Q(q0, h, z0), Q(q1, h, z1), Q(q1, -h, z1), [d[0], d[1], -0.4]) }
    for (const s of [-1, 1]) for (let j = 0; j < f.length - 1; j++) { const [q0, z0] = f[j], [q1, z1] = f[j + 1]; quad(B.trim, Q(q0, h * s, z0), Q(q1, h * s, z1), Q(r - 0.1, h * s, z1), Q(r - 0.1, h * s, z0), [-d[1] * s, d[0] * s, 0]) }
  }
  // on the roof: the round stair head and the stone spike beside it
  lathe(B.stone, [KEEP[0] - 0.5, KEEP[1] - 3], [[1.35, zt - 0.6], [1.35, zt + 1.75], [1.1, zt + 1.95], [0, zt + 1.95]], D ? 16 : 8)
  const s: P2 = [KEEP[0] - 3.4, KEEP[1] - 1.9]
  { const q = rect(s, [1, 0], 0.95, 0.8), t = rect([s[0] + 0.25, s[1]], [1, 0], 0.22, 0.2); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(B.stone, V(...q[i], zt - 0.6), V(...q[j], zt - 0.6), V(...t[j], zt + 2.3), V(...t[i], zt + 2.3), [q[i][0] + q[j][0] - 2 * s[0], q[i][1] + q[j][1] - 2 * s[1], 0.3]) } sheet(B.stone, t, [], (x, y) => V(x, y, zt + 2.3), [0, 0, 1]) }
  if (D) { // the railing on the crown
    const m = 24, rr = rc - 0.3
    for (let i = 0; i < m; i++) { const p = P((360 * i) / m, rr), q = P((360 * (i + 1)) / m, rr); prism(B.door, rect(p, [1, 0], 0.05, 0.05), zt, zt + 0.85, { top: false }); const u: P2 = [(q[0] - p[0]) / 2, (q[1] - p[1]) / 2], l = Math.hypot(...u); prism(B.door, rect([p[0] + u[0], p[1] + u[1]], [u[0] / l, u[1] / l], l + 0.03, 0.05), zt + 0.8, zt + 0.9, { bottom: true }) }
  }
  // the bridge
  const x0 = -1.2, x1 = 0.2, y0 = R - 0.3, y1 = KEEP[1] - r + 0.25, a = R + 0.15, b = KEEP[1] - r - 0.15, top = Z_ROOF + 0.05
  const arch = head(a, b, 120.3, 0.68, D ? 14 : 6), side: P2[] = [[y0, 119.6], [a, 119.6], ...arch, [b, 119.6], [y1, 119.6], [y1, top + 0.55], [y0, top + 0.55]]
  sheet(B.stone, side, [], (s, z) => V(x0, s, z), [-1, 0, 0]); sheet(B.stone, side, [], (s, z) => V(x1, s, z), [1, 0, 0])
  const under: P2[] = [[y0, 119.6], [a, 119.6], ...arch, [b, 119.6], [y1, 119.6]], mid: V3 = V((x0 + x1) / 2, (a + b) / 2, 119)
  for (let i = 0; i < under.length - 1; i++) { const p = under[i], q = under[i + 1]; quad(B.trim, V(x0, ...p), V(x1, ...p), V(x1, ...q), V(x0, ...q), minus(mid, V((x0 + x1) / 2, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2))) }
  for (const [p, q] of [[x0, x0 + 0.25], [x1 - 0.25, x1]]) { quad(B.trim, V(p, y0, top + 0.55), V(q, y0, top + 0.55), V(q, y1, top + 0.55), V(p, y1, top + 0.55), [0, 0, 1]); const f = p === x0 ? q : p; quad(B.stone, V(f, y0, top), V(f, y1, top), V(f, y1, top + 0.55), V(f, y0, top + 0.55), [p === x0 ? 1 : -1, 0, 0]) }
  quad(B.deck, V(x0 + 0.25, y0, top), V(x1 - 0.25, y0, top), V(x1 - 0.25, y1, top), V(x0 + 0.25, y1, top), [0, 0, 1])
}

/** The guard box over the portal, and the small structures on the terrace. */
function roofs(B: Bag) {
  const D = B.D, d = dir(321), at = (r: number, s: number): P2 => [d[0] * r - d[1] * s, d[1] * r + d[0] * s], top = 127.9, w = 1.65
  const box = [at(23.8, -w), at(25.1, -w), at(25.1, w), at(23.8, w)]
  prism(B.stone, box, 123.6, top, { bottom: true, top: false })
  prism(B.trim, [at(23.8, -w - 0.05), at(25.15, -w - 0.05), at(25.15, w + 0.05), at(23.8, w + 0.05)], top, top + 0.15, { bottom: true })
  if (D) for (const s of [-1, 1]) prism(B.stone, rect(at(24.6, s * (w - 0.45)), d, 0.5, 0.45), top + 0.1, top + 0.75) // its two merlons
  for (let i = 0; i < 4; i++) { const s = -w + 0.2 + ((2 * w - 0.4) * i) / 3, h = 0.18, P = (r: number, t: number, z: number) => V(...at(r, s + t), z)
    const f: P2[] = [[R - 0.05, 121.6], [R + 0.25, 122.3], [25.08, 123.4], [25.08, 123.6]]
    for (let j = 0; j < 3; j++) { quad(B.trim, P(f[j][0], -h, f[j][1]), P(f[j][0], h, f[j][1]), P(f[j + 1][0], h, f[j + 1][1]), P(f[j + 1][0], -h, f[j + 1][1]), [d[0], d[1], -0.4]); for (const t of [-1, 1]) quad(B.trim, P(f[j][0], h * t, f[j][1]), P(f[j + 1][0], h * t, f[j + 1][1]), P(R - 0.1, h * t, f[j + 1][1]), P(R - 0.1, h * t, f[j][1]), [-d[1] * t, d[0] * t, 0]) } }
  prism(B.stone, [at(20.6, -1.9), at(23.8, -1.9), at(23.8, 1.6), at(20.6, 1.6)], Z_ROOF, 127.6)
  // stair head on the west side, a domed vent, the hatch by the east tower
  prism(B.stone, [[-23.1, -5.4], [-15.4, -4.9], [-15.3, -3.3], [-23.1, -2.8]], Z_ROOF, (q) => (q[0] < -20 ? 127.4 : 126.3))
  lathe(B.stone, [-19.7, 3.1], [[1.1, Z_ROOF], [1.1, Z_ROOF + 0.5], [0.7, Z_ROOF + 1], [0, Z_ROOF + 1.15]], D ? 12 : 8)
  if (D) prism(B.stone, rect([16.1, -1.2], [1, 0], 0.7, 0.8), Z_ROOF, Z_ROOF + 1)
}

// ===========================================================================
// The outer work (revellí) between the moat and the outer wall: survey polylines, [x, y, Z of the parapet].

const OUT: V3[] = [
  [-55.9, -3.1, 115.4], [-56.0, -2.6, 115.4], [-55.8, 0.7, 115.5], [-55.4, 2.3, 115.5], [-54.9, 3.8, 115.6], [-54.2, 5.3, 115.7], [-53.4, 6.7, 115.7], [-52.5, 8.0, 115.7], [-51.4, 9.2, 115.8], [-50.2, 10.3, 115.8], [-48.9, 11.3, 115.9], [-48.4, 12.0, 117.0], [-47.5, 12.9, 117.0], [-45.5, 14.3, 117.0], [-43.3, 15.4, 117.0], [-42.1, 15.7, 117.0], [-40.9, 15.9, 117.0], [-38.4, 16.0, 117.0], [-37.1, 19.6, 117.9], [-36.1, 21.3, 117.9], [-34.9, 23.0, 117.8], [-33.6, 24.5, 117.8], [-33.9, 25.6, 117.7], [-34.2, 29.0, 117.6], [-34.1, 30.8, 117.6], [-33.8, 32.4, 117.6], [-33.4, 34.1, 117.5], [-32.8, 35.7, 117.5], [-31.1, 38.7, 117.4], [-30.1, 40.1, 117.4], [-28.9, 41.3, 117.3], [-27.6, 42.4, 117.3], [-26.2, 43.4, 117.3], [-24.7, 44.2, 117.2], [-23.1, 44.9, 117.2], [-21.5, 45.4, 117.2], [-21.1, 47.3, 117.2], [-20.7, 48.5, 117.2], [-19.4, 50.7, 117.1], [-18.7, 51.7, 117.1], [-17.8, 52.7, 117.1], [-16.9, 53.5, 117.1], [-15.8, 54.3, 117.1], [-13.6, 55.5, 117.1], [-12.7, 58.3, 117.0], [-11.5, 60.2, 117.0], [-10.8, 61.1, 117.0], [-9.1, 62.6, 116.9], [-8.1, 63.2, 116.9], [-6.1, 64.2, 116.8], [-3.9, 64.7, 116.8], [-2.7, 64.8, 116.8], [-0.5, 64.6, 116.8], [1.7, 64.0, 116.7], [3.7, 63.0, 116.7], [4.6, 62.3, 116.7], [6.3, 60.7, 116.6], [7.5, 58.8, 116.6], [8.0, 57.8, 116.6], [8.4, 56.7, 116.5], [10.6, 55.5, 116.4], [12.5, 54.2, 116.3], [14.3, 52.7, 116.2], [15.9, 51.0, 116.2], [17.3, 49.1, 116.1], [18.5, 47.2, 116.0], [19.5, 45.1, 115.9], [20.3, 42.9, 115.8], [20.9, 40.7, 115.8], [21.3, 38.4, 115.7], [21.4, 36.1, 115.6], [21.3, 33.8, 115.5], [25.3, 31.4, 115.5], [27.9, 29.4, 115.5], [30.2, 27.1, 115.4], [32.4, 24.7, 115.4], [34.2, 22.0, 115.3], [35.8, 19.1, 115.3], [37.1, 16.1, 115.3], [38.2, 15.4, 115.3], [39.6, 14.2, 115.3], [40.9, 12.9, 115.3], [42.1, 11.5, 115.3], [43.1, 9.9, 115.3], [43.9, 8.3, 115.3], [44.6, 6.6, 115.3], [45.1, 4.8, 115.3], [45.6, 1.2, 115.3], [45.5, -0.7, 115.3], [45.3, -2.5, 115.3], [44.9, -4.3, 115.3], [43.6, -7.7, 115.3], [42.7, -9.3, 115.3], [41.6, -10.8, 115.3], [40.4, -12.2, 115.3], [39.1, -13.4, 115.3], [37.6, -14.6, 115.3], [36.1, -18.5, 115.3], [34.4, -21.8, 115.3], [32.4, -24.9, 115.3], [30.1, -27.7, 115.3], [27.6, -30.4, 115.3], [24.7, -32.7, 115.3], [21.7, -34.8, 115.3], [18.5, -36.5, 115.3], [18.5, -36.9, 115.3], [18.3, -38.0, 115.3], [17.9, -39.0, 115.3], [17.3, -40.0, 115.3], [16.5, -40.8, 115.3], [15.1, -41.7, 115.3], [14.9, -43.1, 115.3], [14.5, -44.5, 115.3], [13.4, -47.0, 115.3], [11.9, -49.2, 115.3], [10.9, -50.2, 115.3], [9.9, -51.1, 115.3], [8.8, -51.9, 115.3], [7.6, -52.6, 115.3], [5.0, -53.5, 115.3], [3.7, -53.8, 115.3], [2.3, -54.0, 115.3], [-0.4, -53.9, 115.3], [-1.7, -53.6, 115.3], [-4.3, -52.7, 115.3], [-5.5, -52.1, 115.3], [-6.6, -51.3, 115.3], [-8.7, -49.5, 115.3], [-10.3, -47.3, 115.3], [-11.4, -44.8, 115.3], [-11.8, -43.5, 115.3], [-14.0, -43.7, 115.3], [-15.0, -43.6, 115.3], [-17.0, -43.2, 115.3], [-18.8, -42.4, 115.3], [-20.5, -41.2, 115.3], [-21.3, -40.5, 115.3], [-22.5, -38.9, 115.3], [-23.0, -38.0, 115.3], [-23.8, -36.1, 115.3], [-24.0, -35.1, 115.3], [-27.9, -32.3, 115.1], [-30.6, -30.0, 115.0], [-33.0, -27.4, 114.9], [-35.1, -24.5, 114.8], [-37.0, -21.5, 114.7], [-38.5, -18.3, 114.5], [-40.5, -18.3, 114.7], [-42.1, -18.1, 114.7], [-43.7, -17.8, 114.8], [-45.2, -17.4, 114.8], [-48.1, -16.0, 114.9], [-49.5, -15.1, 115.0], [-51.9, -12.9, 115.1], [-53.8, -10.3, 115.2], [-54.5, -8.8, 115.2], [-55.6, -5.8, 115.3], [-55.9, -4.2, 115.3],
]
const INN: V3[] = [
  [-29.9, -11.3, 114.6], [-30.6, -11.0, 114.6], [-32.4, -10.0, 114.6], [-33.9, -8.7, 114.7], [-35.1, -7.1, 114.7], [-35.9, -5.3, 114.7], [-36.4, -3.3, 114.7], [-36.5, -1.3, 114.8], [-36.2, 0.7, 114.8], [-35.5, 2.5, 114.8], [-34.5, 4.2, 114.8], [-33.1, 5.7, 114.9], [-31.5, 6.9, 114.9], [-30.6, 7.3, 114.9], [-30.2, 8.8, 115.1], [-29.1, 11.8, 115.2], [-27.8, 14.7, 115.3], [-26.1, 17.5, 115.5], [-24.2, 20.0, 115.6], [-22.1, 22.4, 115.7], [-19.7, 24.5, 115.8], [-17.1, 26.4, 116.0], [-12.9, 28.9, 116.5], [-14.0, 31.3, 116.4], [-14.7, 34.0, 116.3], [-14.9, 35.4, 116.2], [-14.7, 38.1, 116.1], [-14.4, 39.5, 116.1], [-13.5, 42.1, 116.0], [-12.8, 43.3, 115.9], [-11.1, 45.5, 115.8], [-10.2, 46.4, 115.8], [-9.1, 47.3, 115.7], [-6.7, 48.7, 115.6], [-5.4, 49.2, 115.5], [-4.1, 49.5, 115.5], [-1.3, 49.8, 115.4], [0.0, 49.8, 115.3], [1.4, 49.6, 115.3], [2.7, 49.3, 115.2], [5.3, 48.3, 115.1], [6.5, 47.6, 115.1], [7.6, 46.8, 115.0], [8.6, 45.8, 115.0], [10.4, 43.7, 114.9], [11.7, 41.3, 114.8], [12.1, 40.0, 114.7], [12.6, 37.3, 114.6], [12.7, 35.9, 114.6], [12.6, 34.5, 114.5], [12.4, 33.1, 114.5], [12.0, 31.8, 114.4], [11.5, 30.5, 114.3], [10.9, 29.3, 114.3], [13.6, 28.2, 114.3], [16.8, 26.6, 114.3], [19.7, 24.8, 114.3], [22.4, 22.6, 114.3], [25.0, 20.2, 114.3], [27.2, 17.5, 114.4], [29.2, 14.6, 114.4], [30.9, 11.6, 114.4], [32.3, 8.3, 114.4], [33.8, 7.2, 114.4], [34.4, 6.5, 114.4], [35.6, 4.8, 114.4], [36.4, 3.0, 114.4], [36.8, 1.1, 114.4], [36.8, -0.9, 114.4], [36.4, -2.8, 114.4], [36.1, -3.8, 114.4], [35.7, -4.7, 114.4], [34.6, -6.3, 114.4], [33.2, -7.7, 114.4], [32.4, -8.3, 114.5], [30.6, -9.2, 114.5], [29.3, -13.1, 114.5], [28.0, -15.9, 114.5], [26.4, -18.6, 114.5], [24.5, -21.1, 114.5], [22.4, -23.5, 114.5], [20.1, -25.5, 114.5], [17.6, -27.4, 114.5], [14.9, -29.0, 114.5], [12.1, -30.3, 114.5], [11.7, -32.0, 114.5], [11.3, -33.1, 114.5], [10.8, -34.1, 114.5], [10.2, -35.1, 114.5], [8.8, -36.8, 114.5], [7.0, -38.2, 114.5], [6.0, -38.8, 114.5], [3.9, -39.6, 114.5], [1.6, -40.0, 114.5], [-0.6, -39.9, 114.5], [-1.7, -39.7, 114.5], [-2.8, -39.4, 114.5], [-4.9, -38.4, 114.5], [-6.7, -37.1, 114.5], [-7.5, -36.3, 114.5], [-8.2, -35.4, 114.5], [-9.4, -33.4, 114.5], [-9.8, -32.4, 114.5], [-12.6, -30.5, 114.5], [-15.6, -28.9, 114.5], [-18.3, -27.1, 114.5], [-20.9, -25.0, 114.5], [-23.2, -22.6, 114.5], [-25.3, -20.1, 114.5], [-27.1, -17.3, 114.5], [-28.7, -14.4, 114.5],
]

const near = (ring: V3[], q: P2): [number, number] => { // distance to a ring and its height there
  let best = Infinity, z = 0
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)))
    const d = Math.hypot(a[0] + dx * t - q[0], a[1] + dy * t - q[1])
    if (d < best) { best = d; z = a[2] + (b[2] - a[2]) * t }
  })
  return [best, z]
}
const thin = (r: V3[], eps: number): V3[] => { // fewer points along the curve, corners kept
  const go = (a: V3[]): V3[] => {
    if (a.length < 3) return a
    const p = a[0], q = a[a.length - 1], L = Math.hypot(q[0] - p[0], q[1] - p[1])
    let k = 0, m = 0
    a.forEach((v, i) => { const d = L < 0.01 ? Math.hypot(v[0] - p[0], v[1] - p[1]) : Math.abs((v[0] - p[0]) * (q[1] - p[1]) - (v[1] - p[1]) * (q[0] - p[0])) / L; if (d > m) m = d, k = i })
    return m > eps ? [...go(a.slice(0, k + 1)).slice(0, -1), ...go(a.slice(k))] : [p, q]
  }
  return go([...r, r[0]]).slice(0, -1)
}
/** The ring moved sideways by d (positive to its left), corners mitred. */
export const offset = (r: P2[], d: number): P2[] => r.map((q, i) => {
  const p = r[(i + r.length - 1) % r.length], n = r[(i + 1) % r.length], u = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
  const a = u(p, q), b = u(q, n), m: P2 = [a[0] + b[0], a[1] + b[1]], k = 2 / Math.max(0.6, m[0] ** 2 + m[1] ** 2)
  return [q[0] + m[0] * k * d, q[1] + m[1] * k * d]
})

const PORTAL_BRIDGE: P2[] = [[-13.7, 17], [-13.8, 28.6], [-17, 28.6], [-16.9, 17]]
const QUEEN_BRIDGE: P2[] = [[-3.8, -23], [-11.2, -33.6], [-13.2, -32.6], [-5.8, -22.4]]
/** Middles of the gun embrasures in the thick north-west parapet (aerial). */
const GUNS: P2[] = [[-2.7, 63.9], [-10.5, 59.6], [-13.9, 53.2], [-18.7, 48.4], [-23.8, 43.6], [-30.3, 36.8], [-32.2, 30.3], [-35.2, 21.2]]

const LOWEST: P2 = [-53.8, -10.3] // the corner of the outer wall on the lowest ground
function outwork(B: Bag) {
  const D = B.D, at = OUT.findIndex((q) => q[0] === LOWEST[0] && q[1] === LOWEST[1]), OU = thin([...OUT.slice(at), ...OUT.slice(0, at)], D ? 0.06 : 1.1), IN_ = thin(INN, D ? 0.06 : 1.1), xy = (r: V3[]) => r.map((q) => [q[0], q[1]] as P2)
  const s = Math.sign(area(xy(OU))), t = Math.sign(area(xy(IN_)))
  const deckZ = (q: P2) => { const [d0, z0] = near(OUT, q), [d1, z1] = near(INN, q), f = d1 / (d0 + d1 || 1); return z0 * f + z1 * (1 - f) - 0.95 - 0.95 * f }
  const outTop = (q: P2) => near(OUT, q)[1], innTop = (q: P2) => near(INN, q)[1]
  const o0 = xy(OU), o1 = offset(o0, 1.1 * s), i0 = xy(IN_), i1 = offset(i0, -0.6 * t)
  const nw = (q: P2) => q[1] > 14 && q[0] < 3.5 // where the parapet is a thick gun platform
  // scarp and counterscarp, down to the base
  // both models stand on their lowest corner, so the lowest ground must be read at the same one
  const foot = (q: P2) => (Math.hypot(q[0] - LOWEST[0], q[1] - LOWEST[1]) > 0.05 ? BASE + 0.02 : BASE)
  const wall = (r: P2[], sg: number) => {
    const nn = r.map((a, i): V3 => { const b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [((b[1] - a[1]) * sg) / l, ((a[0] - b[0]) * sg) / l, 0] })
    // round along the lobes, sharp where two of them meet
    const at = (i: number, j: number): V3 => { const a = nn[(i + r.length) % r.length], b = nn[(j + r.length) % r.length], m: V3 = [a[0] + b[0], a[1] + b[1], 0], l = Math.hypot(...m); return dot3(a, b) > 0.75 ? [m[0] / l, m[1] / l, 0] : a }
    r.forEach((a, i) => { const b = r[(i + 1) % r.length], p = at(i, i - 1), q = at(i, i + 1); quad(B.stone, V(...a, foot(a)), V(...b, foot(b)), V(...b, deckZ(b)), V(...a, deckZ(a)), nn[i], [p, q, q, p]) })
  }
  const UP = (): V3 => [0, 0, 1]
  wall(o0, s); wall(i0, -t)
  sheet(B.deck, o0, [i0], (x, y) => V(x, y, deckZ([x, y])), [0, 0, 1], UP)
  // parapets, cut open at the bridges, embrasures and the gate
  type MP = [number, number][][][]
  const ringOf = (a: P2[], b: P2[]) => [[[...a, a[0]], [...b, b[0]]]] as MP
  const lay = (mp: MP, top: (q: P2) => number, mat = B.stone) => mp.forEach((poly) => {
    const [ring, ...holes] = poly.map((r) => r.slice(0, -1) as P2[])
    if (Math.abs(area(ring)) < 0.05) return
    prism(mat, ring, (q) => deckZ(q) - 0.02, top, { holes, top: false })
    sheet(B.trim, ring, holes, (x, y) => V(x, y, top([x, y])), [0, 0, 1], UP)
  })
  const cut = (mp: MP, ...by: P2[][]) => by.reduce((m, b) => clipping.difference(m as never, [[...b, b[0]]] as never) as never as MP, mp)
  lay(cut(ringOf(i1, i0), PORTAL_BRIDGE, QUEEN_BRIDGE), innTop)
  // outer parapet, thick to the north-west
  const o2 = offset(o0, 3.5 * s), thick = o0.map((q, i) => (nw(q) ? o2[i] : o1[i]))
  const wedges = GUNS.map((c) => { // splayed from a narrow throat inside to a wide mouth
    let k = 0, m = Infinity
    o0.forEach((a, i) => { const b = o0[(i + 1) % o0.length], h: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], e = Math.hypot(h[0] - c[0], h[1] - c[1]); if (e < m) m = e, k = i })
    const a = o0[k], b = o0[(k + 1) % o0.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], v: P2 = [-u[1] * s, u[0] * s]
    const P = (x: number, y: number): P2 => [c[0] + u[0] * x + v[0] * y, c[1] + u[1] * x + v[1] * y]
    return [P(-1.35, -4), P(1.35, -4), P(0.45, 4), P(-0.45, 4)]
  })
  const gate: P2[] = GATE
  const BAR = offset(BARBICAN, -0.05 * Math.sign(area(BARBICAN)))
  const whole = cut(ringOf(o0, thick), gate, BAR)
  lay(cut(whole, ...wedges), outTop)
  lay(clipping.intersection(whole as never, wedges.map((w) => [[...w, w[0]]]) as never) as never as MP, (q) => outTop(q) - 1.05)

  // barbican: the guard house in the west lobe
  prism(B.stone, BARBICAN, BASE, 120.4, { top: false, skip: (a) => a === BARBICAN[4] })
  panel(B, BARBICAN[5], BARBICAN[4], 114, 120.4, [{ kind: 'portal', z: 115.75, s: 0.9 }, ...(D ? [{ kind: 'arch', z: 116, w: 0.8, h: 1.9, s: -1.9 } as Open] : [])])
  const bi = offset(BARBICAN, 0.45 * Math.sign(area(BARBICAN)))
  prism(B.trim, BARBICAN, 120.4, 120.85, { holes: [bi], skip: () => false })
  sheet(B.deck, bi, [], (x, y) => V(x, y, 120.42), [0, 0, 1])

  // gatehouse on the road side, and its bridge over the outer ditch
  prism(B.stone, GATE, (q) => deckZ(q) - 0.3, 119.2, { top: false, skip: (a) => a === GATE[1] || a === GATE[3] })
  for (const k of [1, 3]) panel(B, GATE[(k + 1) % 4], GATE[k], k === 1 ? 113 : 113, 119.2, [{ kind: 'portal', z: k === 1 ? 114.35 : 114.35 }])
  prism(B.tile, offset(GATE, -0.2 * Math.sign(area(GATE))), 119.2, 119.45, { bottom: true })
  prism(B.stone, rect([25.6, 42.3], [0.985, -0.17], 4.2, 1.6), BASE, 114.3)
  if (D) for (const k of [-1.45, 1.45]) prism(B.stone, rect([25.6 + 0.17 * k, 42.3 + 0.985 * k], [0.985, -0.17], 4.2, 0.2), 114.3, 115.2)

  // the two bridges over the moat
  prism(B.stone, PORTAL_BRIDGE, 113.9, 114.87, { bottom: true, top: false })
  sheet(B.deck, PORTAL_BRIDGE, [], (x, y) => V(x, y, 114.87), [0, 0, 1])
  for (const f of [0, 1]) { const [a, b] = f ? [PORTAL_BRIDGE[2], PORTAL_BRIDGE[3]] : [PORTAL_BRIDGE[0], PORTAL_BRIDGE[1]], x = (a[0] + b[0]) / 2 + (f ? 0.2 : -0.2); prism(B.stone, rect([x, 24.8], [0, 1], 3.6, 0.2), 114.8, 115.75) }
  { const [a, b, c, d] = QUEEN_BRIDGE, u: P2 = [(b[0] - a[0]), (b[1] - a[1])], l = Math.hypot(...u), e: P2 = [u[0] / l, u[1] / l], mid: P2 = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4]
    prism(B.stone, QUEEN_BRIDGE, 113.7, 114.87, { bottom: true })
    if (D) for (const k of [-0.95, 0.95]) prism(B.stone, rect([mid[0] - e[1] * k, mid[1] + e[0] * k], e, 5.6, 0.18), 114.8, 115.6)
    prism(B.stone, rect([mid[0] + e[0] * 1.5, mid[1] + e[1] * 1.5], e, 0.7, 1.1), BASE, 113.8, { top: false }) }

  // the south gate in the outer wall and its stair
  const S: P2 = [-10.6, -47], e: P2 = [-0.56, -0.83]
  prism(B.trim, rect([S[0] - e[0] * 0.3, S[1] - e[1] * 0.3], e, 0.75, 1.15), 111, 113.75)
  { const c: P2 = [S[0] + e[0] * 0.46, S[1] + e[1] * 0.46]; const l: P2 = [-e[1], e[0]]; prism(B.door, [[c[0] + l[0] * 0.8, c[1] + l[1] * 0.8], [c[0] - l[0] * 0.8, c[1] - l[1] * 0.8], [c[0] - l[0] * 0.8 + e[0] * 0.08, c[1] - l[1] * 0.8 + e[1] * 0.08], [c[0] + l[0] * 0.8 + e[0] * 0.08, c[1] + l[1] * 0.8 + e[1] * 0.08]], 111, 113.4) }
  const n = D ? 16 : 3, run = 7.2 / n
  for (let i = 0; i < n; i++) prism(B.deck, rect([S[0] + e[0] * (0.4 + run * (i + 0.5)), S[1] + e[1] * (0.4 + run * (i + 0.5))], e, run / 2, 1.3), BASE, 111.1 - ((i + 0.5) * 3) / n)
  for (const k of [-1.55, 1.55]) prism(B.stone, rect([S[0] + e[0] * 3.9 - e[1] * k, S[1] + e[1] * 3.9 + e[0] * k], e, 3.8, 0.25), BASE, (q) => 112.2 - 0.41 * ((q[0] - S[0]) * e[0] + (q[1] - S[1]) * e[1]))
}
const BARBICAN: P2[] = [[-48.6, 11.9], [-47.6, 13], [-45.6, 14.5], [-43.2, 15.6], [-38.4, 16.3], [-37.6, 10.4], [-45.3, 8.1]]
const GATE: P2[] = [[17.4, 45.5], [20.2, 45.7], [21, 39.7], [18.2, 39.2]]

// ===========================================================================

/** Floodlit after dark: the walls and towers most, tops hardly. */
const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.8)
export const STONE = { ...finish('mallorca-mares', 0xe3c59c), floodlight: lit }
export const TRIM = { ...finish('mallorca-mares-light', 0xefdab6), floodlight: lit }
export const DECK = finish('bellver-paving', 0xd9cdb8)
export const TILE = finish('mallorca-terracotta', 0xcf9a76)
export const OAK = finish('mallorca-oak', 0x8f6f52)

function build(detail: boolean) {
  const B: Bag = { stone: new Part(), trim: new Part(), deck: new Part(), tile: new Part(), win: new Part(), door: new Part(), D: detail }
  let last = 0
  const S: Open[] = [{ kind: 'square', z: 127.2, h: 0.95 }, { kind: 'square', z: 123.6, w: 0.6, h: 1.1 }, { kind: 'square', z: 119.8, h: 1.4 }]
  const two: Open[] = [{ kind: 'arch', z: TWIN + 0.2 }, { kind: 'arch', z: 125.1 }, { kind: 'slit', z: 122.3 }]
  const steps: [string, () => void][] = [
    ['body', () => body(B)], ['court', () => court(B)],
    ['towers', () => {
      tower(B, 180, 3.65, 31.4, 22.9, 132.8, [[0, S]], [], [{ kind: 'square', z: 126.9, s: 1.2 }, { kind: 'square', z: 119.8, h: 1.4, s: 1.2 }])
      tower(B, 90, 3.15, 30.4, 23.6, 131, [[0, two]], [{ ...two[0], s: -1.4 }, { ...two[1], s: -1.4 }], [])
      tower(B, 270, 3.15, 30.4, 23.6, 131, [[0, two]], [{ ...two[0], s: 0 }, { ...two[1], s: 0 }], [{ ...two[0], s: 0 }, { ...two[1], s: 0 }])
    }],
    ['turrets', () => { turret(B, 133, 'shaft'); turret(B, 223, 'shaft'); turret(B, 312, 'shaft'); turret(B, 45, 'room') }],
    ['keep', () => keep(B)], ['roofs', () => roofs(B)], ['outwork', () => outwork(B)],
  ]
  for (const [name, f] of steps) {
    f()
    const t = B.stone.triangles + B.trim.triangles + B.deck.triangles + B.tile.triangles + B.win.triangles + B.door.triangles
    if (process.env.TRIS) console.log(detail ? 'D' : 'L', name, t - last)
    last = t
  }
  return [{ part: B.stone, material: STONE }, { part: B.trim, material: TRIM }, { part: B.deck, material: DECK }, { part: B.tile, material: TILE }, { part: B.win, material: PALETTE.window }, { part: B.door, material: OAK }] as { part: Part; material: MaterialSpec }[]
}

/** Writes the low and the detail GLB, closed up within their budgets. */
export async function save(id: string, name: string, make: (detail: boolean) => { part: Part; material: MaterialSpec }[], caps: [number, number] = [7900, 39_500]) {
  for (const detail of [false, true]) {
    const parts = make(detail), maxT = caps[detail ? 1 : 0], maxB = detail ? 1_490_000 : 250_000
    const write = () => writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor' }), n = () => parts.reduce((t, p) => t + p.part.triangles, 0)
    const before = n()
    if (!process.env.FAST) closeUp(parts, roomFor(n(), maxT, write().length, maxB))
    const glb = write()
    if (n() > maxT || glb.length > maxB) console.log('OVER BUDGET')
    await Bun.write(new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
    console.log(id, detail ? 'detail' : 'low', before, '->', n(), 'triangles', glb.length, 'bytes')
  }
}
if (import.meta.main) await save('mallorca-bellver', 'Castell de Bellver', build)
