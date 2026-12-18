/**
 * St. Pauli-Elbtunnel (Alter Elbtunnel), the north entrance building
 * (Raabe & Wöhlecke, 1907-1911, tuff stone, copper dome): original
 * procedural geometry, CC0-1.0.
 * bun generators/hamburg-alter-elbtunnel.ts
 * Writes models/hamburg-alter-elbtunnel.glb (Low) and
 * models/hamburg-alter-elbtunnel.detail.glb (High: window bars, the
 * pilasters at their count, the porch's columns, the dome's ribs, the
 * gables' cornices).
 *
 * Model frame: x east, y north, z up, metres, bearing 0. Origin = the OSM
 * outline's centroid, 9.966604 E, 53.545880 N.
 *
 * A separate building from the Landungsbrücken (its own model): in OSM and
 * on the LGV orthophoto the two stand about 7 m apart, with a ramp and
 * stairs between them, and meet only underground.
 *
 * Ground. As at the Landungsbrücken, Mapterhorn smooths the quay into the
 * river: across the footprint it falls from about 6.5 m (street, north) to
 * about 2.5 m (south), where the building really stands on level ground
 * above the promenade (LGV LoD2: ground 5.8 m DHHN2016 all round). The
 * street is written LIFT = 3 m above y = 0 and the walls run down to
 * y = 0, so up to 3 m of plain base shows on the river side, where the
 * real terrace wall drops to the promenade, and the street front sinks
 * about 1 m into the map's slope. Catalog elevation stays 0.
 *
 * What makes it the Elbtunnel building, and how each is drawn
 * 1. The great low copper dome over the lift shaft, filling nearly the
 *    whole roof, brown-grey (renewed copper, not yet green: brown on every
 *    photo from 2013 to 2026 and on the 2024 orthophoto), on a ring roof
 *    with twelve round dormers.
 * 2. The rounded river front: a half-drum of tall windows between stone
 *    pilasters.
 * 3. The square stone hall, its roof a low deck under the dome with a
 *    short gabled wing behind a temple pediment at the east and west ends;
 *    the arched vehicle gate at the south end of the east front.
 * 4. The porch on the street front under a broad low pediment.
 * There is no lantern on the dome today, only a small round cap: none of
 * the photos from 2013 to 2026 or the orthophoto shows one.
 *
 * Sources
 * - OSM way/48361392 (outline) and its parts way/697524432 (the hall,
 *   16 m, gabled), 697624037 (the drum, 21 m), 362565055 (the dome, 22 m),
 *   362565056 (the porch, 9 m, gabled across), (c) OpenStreetMap
 *   contributors, ODbL: every plan line, the heights checked below.
 * - LGV Hamburg 2024 true orthophoto (DOP 20 cm) and LoD2-DE heights
 *   (measuredHeight 19.9 m), Freie und Hansestadt Hamburg, LGV, Datenlizenz
 *   Deutschland Namensnennung 2.0 (dl-de/by-2-0): the dome's plan, ribs and
 *   colour, the round dormers, the hall's roof.
 * - Published: architects Raabe & Wöhlecke, 1907-1911, tuff on the St.
 *   Pauli side, copper domes, renovated 2008 and again from 2019
 *   (https://de.wikipedia.org/wiki/St._Pauli-Elbtunnel).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg 20260815 Alter Elbtunnel", NutzerAusBerlin, CC0 (the river
 *     front, 2026)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_Alter_Elbtunnel.jpg
 *   "St. Pauli Elbtunnel", Kim Lembke, CC BY-SA 4.0 (the street and east
 *     fronts from the north-east, 2021)
 *     https://commons.wikimedia.org/wiki/File:St._Pauli_Elbtunnel.jpg
 *   "Hamburg, Blick von Steinwerder auf die St. Pauli-Landungsbrücken",
 *     Thoroe, CC BY-SA 3.0 de (the river front, 2024; heights measured on it)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Blick_von_Steinwerder_auf_die_St._Pauli-Landungsbrücken.jpg
 *   "Eingangsgebäude zum Alten Elbe Tunnel", Martina Nolte, CC BY-SA 3.0 de
 *     (aerial, 2013)
 *     https://commons.wikimedia.org/wiki/File:Eingangsgebäude_zum_Alten_Elbe_Tunnel.jpg
 *   "Landungsbrücken (Hamburg-St. Pauli).1.phb.ajb" and ".3.phb.ajb",
 *     Ajepbah, CC BY-SA 3.0 de (aerials, 2013)
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken_(Hamburg-St._Pauli).1.phb.ajb.jpg
 *
 * Measured / published / estimated
 * - From OSM: the hall 30.6 x 19.3 m, the drum's circle (radius 12.6 m),
 *   the porch 19.8 x 2.3 m.
 * - Measured on the Steinwerder photo (scale from OSM spacings, levels from
 *   the Landungsbrücken's 9 m parapet, checked against LoD2's 19.9 m):
 *   walls 12.2 m, gable peaks 15 m (OSM 16 m); the ring roof a band to
 *   14.2 m; the dome rising about 0.44 of the wall height above it, to
 *   19.6 m (OSM says 22 m; LoD2's 19.9 m includes the cap, so LoD2 wins).
 * - The dome's radius, 10.2 m, from the 2026 river photo (two thirds of the
 *   front's width). The orthophoto's circle, 11.2 m, takes in the ring
 *   roof's lower edge. Its centre, 4 m south of the hall's axis, and the
 *   twelve round dormers in the ring roof are from the orthophoto.
 * - Colours sampled from the 2026 river photo and Kim Lembke's: grey-brown
 *   tuff; the copper dark brown-black with ribs.
 * - Estimated from photos: the ring roof's pitch, the dome's profile, every window, the porch's height and columns.
 * - Not seen squarely: the west front (drawn as the east front, without
 *   its gate) and the hall roof's north slope.
 * - Night: the tall windows glow. The building is not floodlit in any
 *   night photo found.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const LIFT = 3
const Z = (z: number) => (z <= 0 ? 0 : z + LIFT)
type XY = [number, number]
// OSM plan, shifted to the outline's centroid.
const OX = 0.27, OY = 1.12
const X0 = -15.1 - OX, X1 = 15.5 - OX, Y0 = -7.2 - OY, Y1 = 12.1 - OY // the hall
const CX = 0.35 - OX, CY = -1.6 - OY, R = 12.6                       // the drum
const P0 = -9.2 - OX, P1 = 10.6 - OX, PY = 14.3 - OY                  // the porch
const WALL = 12.2, PEAK = 15.0, RING = 14.2, DOME = 19.6, RD = 10.2

function build(detail: boolean) {
  const stone = new Part(), trim = new Part(), cop = new Part(), win = new Part(), door = new Part()

  function poly(part: Part, pts: V3[], out: V3) {
    const q = pts.map(([x, y, z]): V3 => [x, y, Z(z)])
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) q.reverse()
    for (let i = 1; i < q.length - 1; i++) part.tri(q[0], q[i], q[i + 1])
  }
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true) {
    poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    poly(part, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    poly(part, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    poly(part, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (top) poly(part, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  }
  const ringAt = (r: number, z: number, n: number, x = CX, y = CY): V3[] =>
    Array.from({ length: n }, (_, i) => {
      const a = (i + 0.5) * 2 * Math.PI / n
      return [x + r * Math.cos(a), y + r * Math.sin(a), Z(z)] as V3
    })
  /** A surface of revolution from [radius, height] steps; smooth normals from the profile. */
  function turned(part: Part, steps: [number, number][], n: number, smooth = false, x = CX, y = CY, top = true) {
    const rings = steps.map(([r, z]) => ringAt(r, z, n, x, y))
    if (!smooth) part.loft(rings)
    else for (let k = 0; k < rings.length - 1; k++) {
      const nrm = (s: number) => {
        const a = steps[Math.max(0, s - 1)], b = steps[Math.min(steps.length - 1, s + 1)]
        const dr = b[1] - a[1], dz = a[0] - b[0], l = Math.hypot(dr, dz) || 1
        return [dr / l, dz / l]
      }
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, ang = (m: number) => (m + 0.5) * 2 * Math.PI / n
        const N = (m: number, s: number): V3 => { const [a, b] = nrm(s); return [Math.cos(ang(m)) * a, Math.sin(ang(m)) * a, b] }
        const b0 = rings[k][i], b1 = rings[k][j], t0 = rings[k + 1][i], t1 = rings[k + 1][j]
        part.tri(b0, b1, t1, [0, 0], [0, 0], [0, 0], [N(i, k), N(j, k), N(j, k + 1)])
        if (steps[k + 1][0] > 0.02) part.tri(b0, t1, t0, [0, 0], [0, 0], [0, 0], [N(i, k), N(j, k + 1), N(i, k + 1)])
      }
    }
    const [r, z] = steps[steps.length - 1]
    if (top && r > 0.04) part.cap(ringAt(r, z, n, x, y), true)
  }
  /** A wall's frame from a to b, outward to the right of a->b. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, z: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, z]
    const N: V3 = [o[0], o[1], 0]
    const panel = (part: Part, s: number, w: number, z0: number, z1: number, d = 0.06) =>
      poly(part, [P(s - w / 2, z0, d), P(s + w / 2, z0, d), P(s + w / 2, z1, d), P(s - w / 2, z1, d)], N)
    const arch = (part: Part, s: number, w: number, z0: number, spring: number, d = 0.06, n = detail ? 10 : 6) => {
      const r = w / 2, pts: V3[] = [P(s - r, z0, d), P(s + r, z0, d)]
      for (let i = 0; i <= n; i++) pts.push(P(s + r * Math.cos(Math.PI * i / n), spring + r * Math.sin(Math.PI * i / n), d))
      poly(part, pts, N)
    }
    const slab = (part: Part, s0: number, s1: number, z0: number, z1: number, d: number) => {
      poly(part, [P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d)], N)
      poly(part, [P(s0, z1, 0), P(s1, z1, 0), P(s1, z1, d), P(s0, z1, d)], [0, 0, 1])
      poly(part, [P(s0, z0, 0), P(s0, z0, d), P(s0, z1, d), P(s0, z1, 0)], [-t[0], -t[1], 0])
      poly(part, [P(s1, z0, 0), P(s1, z1, 0), P(s1, z1, d), P(s1, z0, d)], [t[0], t[1], 0])
    }
    return { L, P, N, panel, arch, slab }
  }
  /** Tall windows between pilasters: a light per bay, bars close up. */
  function tall(f: ReturnType<typeof face>, s: number, w: number, z0: number, z1: number) {
    f.panel(win, s, w, z0, z1)
    if (detail) {
      f.panel(trim, s, 0.12, z0, z1, 0.12)
      for (let z = z0 + 1.6; z < z1 - 0.5; z += 1.6) f.panel(trim, s, w, z, z + 0.1, 0.12)
    }
  }

  // ===== The hall ===========================================================
  box(stone, X0, X1, Y0, Y1, 0, WALL, false)
  const fS = face([X0, Y0], [X1, Y0]), fN = face([X1, Y1], [X0, Y1]), fE = face([X1, Y0], [X1, Y1]), fW = face([X0, Y1], [X0, Y0])
  for (const f of [fS, fN, fE, fW]) {
    f.slab(trim, -0.2, f.L + 0.2, WALL - 0.6, WALL, 0.35)        // cornice
    if (f === fS) f.slab(trim, 0.08, f.L - 0.08, 0.4, 0.8, 0.12)          // plinth course on the river side
    for (const c of [0.6, f.L - 0.6]) f.slab(stone, c - 0.6, c + 0.6, 0, WALL - 0.6, 0.2) // corner pilasters
  }
  // East (and west) fronts: the vehicle gate (east only), tall windows, a row of small ones.
  for (const [f, gate] of [[fE, true], [fW, false]] as const) {
    const m = f.L / 2
    if (gate) { f.arch(door, f.L * 0.28, 5.0, 0.05, 3.6, 0.18); f.arch(trim, f.L * 0.28, 5.8, 0.03, 3.6, 0.12) }
    for (const s of [m - 1.2, m + 1.2, m + 3.6]) tall(f, s, 1.2, 4.2, 10.6)
    for (let i = 0; i < 4; i++) f.panel(win, f.L * 0.18 + i * 1.15, 0.8, 9.6, 10.8)
    if (detail) for (const s of [m - 2.4, m, m + 2.4, m + 4.8]) f.slab(stone, s - 0.3, s + 0.3, 3.8, WALL - 0.6, 0.25)
    // The pediment over the end, on the roof's line.
    const p = [f.P(-0.2, WALL, 0.35), f.P(f.L + 0.2, WALL, 0.35), f.P(f.L / 2, PEAK, 0.35)]
    poly(stone, p, f.N)
    if (detail) {
      const q = [f.P(0.8, WALL + 0.3, 0.4), f.P(f.L - 0.8, WALL + 0.3, 0.4), f.P(f.L / 2, PEAK - 0.45, 0.4)]
      poly(trim, [p[0], p[1], q[1], q[0]].map(([x, y, z]): V3 => [x, y, z]), f.N)
    }
  }
  // Street front over the porch: tall windows.
  for (const s of [3.0, fN.L - 3.0]) tall(fN, s, 1.2, 3.2, 10.6)
  for (let i = 0; i < 4; i++) fN.panel(win, fN.L / 2 - 4.5 + i * 3.0, 1.3, 9.4, 11.6)
  // The hall's roof: a low deck the dome stands on, and a short gabled wing
  // at each end behind its pediment, its ridge on the hall's axis, running
  // in until it meets the dome (orthophoto, aerials).
  const ry = (Y0 + Y1) / 2, xin = 6.5
  poly(cop, [[X0 - 0.2, Y0 - 0.35, WALL + 0.08], [X1 + 0.2, Y0 - 0.35, WALL + 0.08], [X1 + 0.2, Y1 + 0.35, WALL + 0.08], [X0 - 0.2, Y1 + 0.35, WALL + 0.08]], [0, 0, 1])
  for (const e of [-1, 1]) {
    const xo = e < 0 ? X0 - 0.2 : X1 + 0.2, xi = CX + e * xin
    poly(cop, [[xo, Y0 - 0.35, WALL], [xi, Y0 - 0.35, WALL], [xi, ry, PEAK], [xo, ry, PEAK]], [0, -1, 3])
    poly(cop, [[xo, Y1 + 0.35, WALL], [xi, Y1 + 0.35, WALL], [xi, ry, PEAK], [xo, ry, PEAK]], [0, 1, 3])
    poly(stone, [[xo, Y0 - 0.35, WALL], [xo, Y1 + 0.35, WALL], [xo, ry, PEAK]], [e, 0, 0])
    poly(cop, [[xi, Y0 - 0.35, WALL], [xi, Y1 + 0.35, WALL], [xi, ry, PEAK]], [-e, 0, 0])
  }

  // ===== The river half-drum, ring roof and dome ===========================
  const n = detail ? 32 : 20
  turned(stone, [[R, 0], [R, WALL]], n, false, CX, CY, false) // top hidden under the ring roof
  turned(trim, [[R, WALL - 0.6], [R + 0.35, WALL - 0.6], [R + 0.35, WALL], [R, WALL]], n, false, CX, CY, false)
  if (detail) turned(trim, [[R, 0.4], [R + 0.12, 0.4], [R + 0.12, 0.8], [R, 0.8]], n, false, CX, CY, false)
  // Tall windows and pilasters round the river side, where the drum stands clear of the hall.
  const bays = 5, span = 2 * Math.PI / 3
  const onDrum = (a: number) => {
    const c: XY = [CX + R * Math.cos(a), CY + R * Math.sin(a)], T: XY = [-Math.sin(a), Math.cos(a)]
    return face([c[0] - T[0] * 0.01, c[1] - T[1] * 0.01], [c[0] + T[0] * 0.01, c[1] + T[1] * 0.01])
  }
  for (let i = 0; i < bays; i++) {
    const a = -Math.PI / 2 + (i - (bays - 1) / 2) * span / (bays - 1)
    tall(onDrum(a), 0.01, 2.1, 2.6, 10.8)
    if (detail) onDrum(a).panel(win, 0.01, 1.6, 0.9, 1.9)
  }
  for (let i = 0; i <= bays; i++) {
    const a = -Math.PI / 2 + (i - bays / 2) * span / (bays - 1)
    onDrum(a).slab(stone, -0.6, 0.62, 0.8, WALL - 0.6, 0.25)
  }
  // The ring roof with its round dormers, then the dome.
  turned(cop, [[R + 0.45, WALL], [RD, RING]], n)
  const nd = 12
  for (let i = 0; i < nd; i++) {
    const a = (i + 0.5) * 2 * Math.PI / nd, u: XY = [Math.cos(a), Math.sin(a)], t: XY = [-u[1], u[0]]
    const rr = RD + 0.6, w = 0.85, zb = WALL + (RING - WALL) * (R + 0.45 - rr) / (R + 0.45 - RD) - 0.1, zt = zb + 1.7, back = 1.6
    const at = (s0: number, d: number, z: number): V3 => [CX + u[0] * (rr + d) + t[0] * s0, CY + u[1] * (rr + d) + t[1] * s0, z]
    poly(cop, [at(-w, 0, zb), at(w, 0, zb), at(w, 0, zt), at(-w, 0, zt)], [u[0], u[1], 0])
    for (const e of [-1, 1]) poly(cop, [at(e * w, 0, zb), at(e * w, -back, zt), at(e * w, 0, zt)], [e * t[0], e * t[1], 0])
    poly(cop, [at(-w, 0.1, zt), at(w, 0.1, zt), at(w, -back, zt + 0.35), at(-w, -back, zt + 0.35)], [u[0], u[1], 4])
    const m = detail ? 12 : 8, pts: V3[] = [], zc = (zb + zt) / 2, r = 0.62
    for (let k = 0; k < m; k++) {
      const b = 2 * Math.PI * k / m
      pts.push(at(r * Math.cos(b), 0.06, zc + r * Math.sin(b)))
    }
    poly(win, pts, [u[0], u[1], 0])
    if (detail) {
      const outer = pts.map(([x, y, z]): V3 => [x + u[0] * 0.02 + (x - (CX + u[0] * (rr + 0.06))) * 0.25, y + u[1] * 0.02 + (y - (CY + u[1] * (rr + 0.06))) * 0.25, zc + (z - zc) * 1.25])
      const inner = pts.map(([x, y, z]): V3 => [x + u[0] * 0.02, y + u[1] * 0.02, z])
      for (let k = 0; k < m; k++) poly(trim, [inner[k], outer[k], outer[(k + 1) % m], inner[(k + 1) % m]], [u[0], u[1], 0])
    }
  }
  // A flat, segmental dome: no vertical start, so it sits low on the ring roof.
  const prof: [number, number][] = []
  const m = detail ? 10 : 6
  for (let i = 0; i <= m; i++) {
    const r = RD * (1 - i / m)
    prof.push([r, RING + (DOME - 0.35 - RING) * Math.pow(1 - (r / RD) ** 2, 0.6)])
  }
  prof[prof.length - 1][0] = 0.9
  turned(cop, prof, n, true)
  turned(cop, [[0.9, DOME - 0.35], [0.9, DOME - 0.1], [0.5, DOME]], 10)
  if (detail) {
    // Standing seams: shallow ribs on the dome.
    for (let i = 0; i < 24; i++) {
      const a = 2 * Math.PI * i / 24
      for (let k = 0; k < prof.length - 2; k++) {
        const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
        const o = 0.06, w = 0.07, t: XY = [-Math.sin(a), Math.cos(a)], u: XY = [Math.cos(a), Math.sin(a)]
        const p = (r: number, z: number, e: number, out: number): V3 => [CX + u[0] * (r + out) + t[0] * e, CY + u[1] * (r + out) + t[1] * e, z]
        poly(cop, [p(r0, z0, -w, o), p(r0, z0, w, o), p(r1, z1, w, o), p(r1, z1, -w, o)], [u[0] * (z1 - z0), u[1] * (z1 - z0), r0 - r1])
      }
    }
  }

  // ===== The street porch ===================================================
  {
    const z1 = 6.4, peak = 9.0
    const f = face([P1, PY], [P0, PY])
    // The colonnade: dark openings between square columns, under a band.
    poly(door, [[P0 + 0.6, PY - 0.6, 0], [P1 - 0.6, PY - 0.6, 0], [P1 - 0.6, PY - 0.6, z1 - 1.2], [P0 + 0.6, PY - 0.6, z1 - 1.2]], [0, 1, 0])
    const cols = detail ? 8 : 5
    for (let i = 0; i < cols; i++) {
      const x = P0 + 0.6 + (P1 - P0 - 1.2) * i / (cols - 1)
      box(stone, x - 0.45, x + 0.45, Y1, PY, 0, z1 - 1.2)
    }
    box(stone, P0, P1, Y1, PY, z1 - 1.2, z1)
    f.slab(trim, -0.15, f.L + 0.15, z1 - 0.3, z1, 0.15)
    // The broad low pediment facing the street, and the roof slopes east and west.
    const xm = (P0 + P1) / 2
    poly(stone, [[P0, PY, z1], [P1, PY, z1], [xm, PY, peak]], [0, 1, 0])
    poly(cop, [[P0 - 0.2, Y1, z1 - 0.05], [P0 - 0.2, PY + 0.3, z1 - 0.05], [xm, PY + 0.3, peak + 0.1], [xm, Y1, peak + 0.1]], [-1, 0, 4])
    poly(cop, [[P1 + 0.2, PY + 0.3, z1 - 0.05], [P1 + 0.2, Y1, z1 - 0.05], [xm, Y1, peak + 0.1], [xm, PY + 0.3, peak + 0.1]], [1, 0, 4])
    if (detail) f.slab(trim, f.L / 2 - 0.9, f.L / 2 + 0.9, z1 + 0.4, z1 + 1.6, 0.1)
  }

  return { stone, trim, cop, win, door }
}

for (const detail of [false, true]) {
  const m = build(detail)
  const parts = [
    { part: m.stone, material: finish('et-tuff', 0x8a7d6c) },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xc2b39a } },
    { part: m.cop, material: finish('et-copper', 0x4d4743) },
    { part: m.win, material: { ...PALETTE.window, color: 0x3d4650 } },
    { part: m.door, material: { ...PALETTE.entrance, color: 0x5c5048 } },
  ]
  const name = detail ? 'hamburg-alter-elbtunnel.detail' : 'hamburg-alter-elbtunnel'
  const glb = writeGlb('hamburg-alter-elbtunnel', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
