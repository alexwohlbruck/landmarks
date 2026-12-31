// Frederik's Church (Marmorkirken, the Marble Church), Copenhagen. CC0-1.0.
// bun generators/copenhagen-frederiks-kirke.ts
// Writes models/copenhagen-frederiks-kirke.glb and models/copenhagen-frederiks-kirke.detail.glb.
//
// Map frame: x along the church's axis towards the portico (bearing 115.2,
// towards Amalienborg), y to its left, z up, metres. The placement's bearing
// 25.2 turns it onto the map. Origin: the area centroid of OSM way/25524833;
// the dome stands 1.45 m behind it. Built by Nicolai Eigtved and Laurids de
// Thurah from 1749, finished by Ferdinand Meldahl 1874-94.
//
// Sources
// - OSM way/25524833 (outline) and its building:parts way/382667653 to
//   382667707: the plan, the drum's 36 m circle, the twelve axes of the dome's
//   windows, the gallery at 55.1 m, the block eaves at 19 m.
//   https://www.openstreetmap.org/way/25524833
// - Published: 79 m high, dome 30 m inside (lex.dk,
//   https://lex.dk/Frederikskirken); span 31 m, twelve pillars, 18 zinc
//   statues on the balustrade, 14 bronzes round the church (Wikipedia,
//   https://en.wikipedia.org/wiki/Frederik%27s_Church and da.wikipedia).
// - Terrain (Mapterhorn): the ground falls about 0.6 m from the middle to the
//   portico steps; y = 0 is the low side.
// - Photos, Wikimedia Commons:
//   - "Marble church facade Copenhagen", Jebulon, CC0
//     https://commons.wikimedia.org/wiki/File:Marble_church_facade_Copenhagen.jpg
//   - "Marmorkirken - DSC07147", Daderot, CC0
//     https://commons.wikimedia.org/wiki/File:Marmorkirken_-_DSC07147.JPG
//   - "Marmorkirken October 2018 02", Arild Vågen, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Marmorkirken_October_2018_02.jpg
//   - "Marmorkirken 20180722-3", Suicasmo, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Marmorkirken_20180722-3.jpg
//   - "Frederikskirche Seitenansicht", MrBenjo, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Frederikskirche_Seitenansicht.jpg
//   - "City Circle Line being built - Marmorkirken", Dragør Luftfoto ( http://www.dragoerluftfoto.dk/ ), CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:City_Circle_Line_being_built_-_Marmorkirken.jpg
//   - "Frederik's Church dome seen from Rundetårn, Copenhagen", Colin, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Frederik%27s_Church_dome_seen_from_Rundet%C3%A5rn,_Copenhagen.jpg
//   - "Marble Church back", unknown (uploader, public domain), Public domain
//     https://commons.wikimedia.org/wiki/File:Marble_Church_back.jpg
//   - "Marmorkirken Copenhagen dome", Ib Rasmussen, Public domain
//     https://commons.wikimedia.org/wiki/File:Marmorkirken_Copenhagen_dome.jpg
//   - "Marmorkirken Copenhagen dome from above", Ib Rasmussen, Public domain
//     https://commons.wikimedia.org/wiki/File:Marmorkirken_Copenhagen_dome_from_above.jpg
//   - "Marmorkirken - Kuppel Laterne", Wolfgang Sauber, CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:Marmorkirken_-_Kuppel_Laterne.jpg
//   - "Marmorkirken Copenhagen lantern close up", Ib Rasmussen, Public domain
//     https://commons.wikimedia.org/wiki/File:Marmorkirken_Copenhagen_lantern_close_up.jpg
//   - "Marmorkirken Copenhagen side entrance", Ib Rasmussen, Public domain
//     https://commons.wikimedia.org/wiki/File:Marmorkirken_Copenhagen_side_entrance.jpg
//
// Measured (OSM): the plan. Published: the total height, 79 m to the top of
// the cross. Scaled from photos against the 37 m drum cornice: every other
// height. The telephoto from the Round Tower gives the drum, dome profile and
// lantern; the Bredgade and rear photos, matched with a perspective render,
// give the lower church. They agree with 79 m to about 1 m.
// Counted in photos: 12 arched drum windows, 24 drum columns in pairs with an
// urn over each, 24 gilt-edged ribs, 12 round windows, 12 small gabled ones
// (pediments alternately pointed and curved) and 12 small round lights on the
// dome, 12 openings in the lantern, 4 portico columns, 3 front doors, 3
// windows in each quarter of the rotunda.
// The gilt line HERRENS ORD BLIVER EVINDELIG is the front's sign and is
// lettered in the detail model; the low model has a gilt bar.
//
// Estimated: the rear quarters' windows, taken as the same as the front's
// (the aerial agrees); the floodlighting (no licensed night photo found).
// Left out: the 14 street bronzes and the iron fence, which stand apart from
// the church; the balustrade's other statues where no photo fixes their place;
// relief carving in the frieze; the seams of the copper sheets.
// Doubts: OSM's roof heights for the portico (23.7) and the rotunda (28.8)
// disagree with the photos (21.7 and about 20) and were not used.
import { Part, type MaterialSpec, type V3 } from './mesh'
import { writeClosed } from './copenhagen-backs'
import { finish, PALETTE } from './palette'
import { beam as bar, lathe, offset, planar, prism, report, type XY } from './sf-de-young'
import { Pen, strokes } from './lettering'

/** The shared bar winds its faces inwards; a negative width mirrors it, so they face out. */
const beam = (p: Part, a: V3, b: V3, w: number, h = w) => bar(p, a, b, -w, h)

const ID = 'copenhagen-frederiks-kirke'
const RAD = Math.PI / 180
/** The dome's centre along the axis from the outline's centroid (the portico pulls the centroid forward). */
const CX = -1.45

// Heights, metres above the lowest ground (see the header).
const FLOOR = 1.4, ARCH = 13.6, CORNICE = 18.2, BAL = 19.9
const DRUM0 = 21.0, COLTOP = 29.5, DCORN = 32.6, DBAL = 35.0
const DR = 16.8, DECK = 54.2

type Face = { o: XY; u: XY; n: XY }
const at = (f: Face, s: number, d: number, z: number): V3 => [f.o[0] + f.u[0] * s + f.n[0] * d, f.o[1] + f.u[1] * s + f.n[1] * d, z]
/** A wall facing direction `deg`, its middle `r` from the centre. u runs to the viewer's right. */
const facing = (deg: number, r: number): Face => {
  const c = Math.cos(deg * RAD), s = Math.sin(deg * RAD)
  return { o: [c * r, s * r], u: [-s, c], n: [c, s] }
}
const shift = (f: Face, s: number, d = 0): Face => ({ ...f, o: [f.o[0] + f.u[0] * s + f.n[0] * d, f.o[1] + f.u[1] * s + f.n[1] * d] })

export function build(detail: boolean) {
  const stone = new Part(), trim = new Part(), copper = new Part(), gold = new Part(), win = new Part(), lead = new Part()

  // --- pieces set on a wall ------------------------------------------------
  const poly = (p: Part, f: Face, d: number, pts: XY[]) => planar(p, at(f, 0, d, 0), [f.u[0], f.u[1], 0], [0, 0, 1], pts)
  const rect = (p: Part, f: Face, s: number, w: number, z0: number, z1: number, d = 0.05) =>
    p.quad(at(f, s - w / 2, d, z0), at(f, s + w / 2, d, z0), at(f, s + w / 2, d, z1), at(f, s - w / 2, d, z1))
  /** A box standing on something: no underside. */
  const bx = (p: Part, c: V3, hx: number, hy: number, hz: number, rot = 0, top: Part | null = p) => {
    const cs = Math.cos(rot), sn = Math.sin(rot)
    prism(p, ([[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]] as XY[]).map(([x, y]) => [c[0] + x * cs - y * sn, c[1] + x * sn + y * cs]), c[2] - hz, c[2] + hz, top)
  }
  /** An extruded outline (counter-clockwise from outside) from depth d0 to d1, its rim in `rim`. */
  const slab = (p: Part, f: Face, pts: XY[], d0: number, d1: number, rim: Part = p) => {
    poly(p, f, d1, pts)
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; rim.quad(at(f, a[0], d0, a[1]), at(f, b[0], d0, b[1]), at(f, b[0], d1, b[1]), at(f, a[0], d1, a[1])) })
  }
  const block = (p: Part, f: Face, s: number, w: number, z0: number, z1: number, d1: number, d0 = 0) => 
{
    // no underside where it stands on something or, in the low model, where it barely projects
    const q: XY[] = [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]]
    poly(p, f, d1, q)
    for (let i = z0 < 0.01 || (!detail && d1 < 0.7) ? 1 : 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; p.quad(at(f, a[0], d0, a[1]), at(f, b[0], d0, b[1]), at(f, b[0], d1, b[1]), at(f, a[0], d1, a[1])) }
  }
  const arc = (s: number, z: number, r: number, n: number, a0 = 0, a1 = Math.PI): XY[] =>
    Array.from({ length: n + 1 }, (_, k) => { const t = a0 + ((a1 - a0) * k) / n; return [s + r * Math.cos(t), z + r * Math.sin(t)] as XY })
  const disc = (p: Part, f: Face, s: number, z: number, r: number, d: number, n: number) => poly(p, f, d, arc(s, z, r, n, 0, 2 * Math.PI).slice(0, n))
  const annulus = (p: Part, f: Face, s: number, z: number, r0: number, r1: number, d: number, n: number, a0 = 0, a1 = 2 * Math.PI, sz = 1, rim = detail) => {
    const A = arc(0, 0, r0, n, a0, a1), B = arc(0, 0, r1, n, a0, a1)
    const q = (v: XY, dd: number) => at(f, s + v[0], dd, z + v[1] * sz)
    for (let k = 0; k < n; k++) {
      p.quad(q(A[k], d), q(B[k], d), q(B[k + 1], d), q(A[k + 1], d))
      if (rim) p.quad(q(B[k], 0), q(B[k + 1], 0), q(B[k + 1], d), q(B[k], d))
    }
  }
  /** A thin raised strip from a to b lying on a surface that faces `up`: a top and two sides. */
  const strip = (p: Part, a: V3, b: V3, w: number, h: number, up: V3) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], c: V3 = [d[1] * up[2] - d[2] * up[1], d[2] * up[0] - d[0] * up[2], d[0] * up[1] - d[1] * up[0]]
    const l = Math.hypot(...c) || 1, m = Math.hypot(...up) || 1
    const q = (o: V3, s: number, t: number): V3 => [0, 1, 2].map((i) => o[i] + (c[i] / l) * s * (w / 2) + (up[i] / m) * t) as V3
    p.quad(q(a, 1, h), q(b, 1, h), q(b, -1, h), q(a, -1, h))
    p.quad(q(a, 1, 0), q(b, 1, 0), q(b, 1, h), q(a, 1, h)); p.quad(q(a, -1, h), q(b, -1, h), q(b, -1, 0), q(a, -1, 0))
  }
  /** A small pediment on a wall: its cornice line at z, `h` high. */
  const pediment = (f: Face, s: number, w: number, z: number, h: number, d: number, round: boolean) => {
    const top: XY[] = round
      ? (() => { const R = (w * w / 4 + h * h) / (2 * h), a = Math.asin(w / 2 / R); return arc(s, z + h - R, R, detail ? 8 : 4, Math.PI / 2 - a, Math.PI / 2 + a) })()
      : [[s + w / 2, z], [s, z + h], [s - w / 2, z]]
    if (detail) { slab(trim, f, [[s - w / 2, z - 0.35], [s + w / 2, z - 0.35], ...top], 0, d); return }
    poly(trim, f, d, [[s - w / 2, z - 0.2], [s + w / 2, z - 0.2], ...top])
    for (let i = 0; i < top.length - 1; i++) trim.quad(at(f, top[i][0], d, top[i][1]), at(f, top[i][0], 0, top[i][1]), at(f, top[i + 1][0], 0, top[i + 1][1]), at(f, top[i + 1][0], d, top[i + 1][1]))
  }
  const column = (x: number, y: number, z0: number, z1: number, r: number, n: number, cap = trim) => {
    const h = r * 2.3
    if (!detail && r < 0.6) { lathe(cap, [[r, z0], [r * 0.88, z1 - h], [r * 1.45, z1]], n, [x, y]); return }
    lathe(cap, [[r, z0 + (r > 0.6 ? r * 0.7 : 0)], [r * 0.86, z1 - h]], n, [x, y])
    const a = Math.atan2(y, x)
    if (r > 0.6) bx(cap, [x, y, z0 + r * 0.35], r * 1.3, r * 1.3, r * 0.35, a, cap)
    lathe(cap, detail ? [[r * 0.98, z1 - h], [r * 0.95, z1 - h * 0.55], [r * 1.4, z1 - 0.2]] : [[r * 0.88, z1 - h], [r * 1.4, z1 - 0.1]], n, [x, y])
    if (detail && r > 0.6) bx(cap, [x, y, z1 - 0.1], r * 1.32, r * 1.32, 0.1, a)
  }
    const urn = (x: number, y: number, z: number, h: number) => lathe(trim, detail
    ? [[0.34 * h * 0.6, z], [0.1 * h, z + 0.16 * h], [0.31 * h, z + 0.45 * h], [0.26 * h, z + 0.64 * h], [0.15 * h, z + 0.74 * h], [0, z + h]]
    : [[0.14 * h, z], [0.3 * h, z + 0.5 * h], [0, z + h]], detail ? 6 : 4, [x, y])
  /** A standing robed figure on a low block, facing `deg`. */
  const statue = (x: number, y: number, z: number, deg: number, h: number, pose: number) => {
    const n = detail ? 8 : 4, c = Math.cos(deg * RAD), s = Math.sin(deg * RAD)
    if (detail) bx(trim, [x, y, z + 0.15], 0.62, 0.62, 0.15, deg * RAD)
    const z0 = detail ? z + 0.3 : z
    lathe(trim, detail
      ? [[0.2 * h, z0], [0.15 * h, z0 + 0.3 * h], [0.13 * h, z0 + 0.56 * h], [0.155 * h, z0 + 0.74 * h], [0.05 * h, z0 + 0.83 * h]]
      : [[0.2 * h, z0], [0.15 * h, z0 + 0.72 * h], [0.05 * h, z0 + 0.84 * h]], n, [x, y])
    lathe(trim, [[0, z0 + 0.81 * h], [0.085 * h, z0 + 0.9 * h], [0, z0 + h]], detail ? 7 : 4, [x, y])
    if (!detail) return
    const P = (l: number, f: number, q: number): V3 => [x - s * l * h + c * f * h, y + c * l * h + s * f * h, z0 + q * h]
    const arm = (sd: number, up: boolean) => {
      beam(trim, P(0.13 * sd, 0, 0.74), P(0.22 * sd, 0.1, up ? 0.82 : 0.56), 0.09 * h)
      beam(trim, P(0.22 * sd, 0.1, up ? 0.82 : 0.56), P(up ? 0.3 * sd : 0.06 * sd, 0.2, up ? 1.05 : 0.6), 0.075 * h)
    }
    arm(1, pose === 1); arm(-1, pose === 2)
    if (pose === 1) { beam(trim, P(-0.28, 0.12, 0), P(-0.28, 0.12, 1.12), 0.04 * h); beam(trim, P(-0.36, 0.12, 1.0), P(-0.2, 0.12, 1.0), 0.04 * h) }
    if (pose === 0) beam(trim, P(-0.12, 0.2, 0.5), P(-0.12, 0.2, 0.78), 0.18 * h, 0.05 * h)
  }

  // --- the lower church: two square-cornered blocks across a rotunda -------
  const RW = 21.5, HX = 24.6, HY = 13.3, AY = 21.5
  // One quadrant's wall stations, by angle: pier, window bay, pier, …
  const a0 = Math.atan2(HY, Math.sqrt(RW * RW - HY * HY)) / RAD
  const a1 = 80.6
  const bay = (a1 - a0) / 3, half = 4.1
  const bays = [0, 1, 2].map((k) => a0 + bay * (k + 0.5))
  const q1 = detail ? [a0, ...bays.flatMap((b) => [b - half, b + half]), a1] : [a0, a0 + bay, a0 + 2 * bay, a1]
  const pol = (d: number, r = RW): XY => [r * Math.cos(d * RAD), r * Math.sin(d * RAD)]
  const outline: XY[] = [
    [HX, -HY], [HX, HY], ...q1.map((d) => pol(d)), ...[...q1].reverse().map((d) => pol(180 - d)),
    [-HX, HY], [-HX, -HY], ...q1.map((d) => pol(180 + d)), ...[...q1].reverse().map((d) => pol(360 - d)),
  ]
  const run = (p: Part, prof: XY[]) => p.loft(prof.map(([d, z]) => offset(outline, d).map((q) => [q[0], q[1], z] as V3)))
  run(stone, detail ? [[0.35, 0], [0.35, 1.5], [0, 1.7], [0, ARCH - 0.5]] : [[0.3, 0], [0, 1.6], [0.02, CORNICE - 1.4]])
  if (detail) {
    run(trim, [[0, ARCH - 0.5], [0.12, ARCH - 0.5], [0.12, ARCH + 0.3], [0.3, ARCH + 0.45], [0.3, ARCH + 0.7], [0.02, ARCH + 0.7]])
    run(stone, [[0.02, ARCH + 0.7], [0.02, CORNICE - 1.5]])
    run(trim, [[0.02, CORNICE - 1.5], [0.35, CORNICE - 1.35], [0.35, CORNICE - 0.95], [1.05, CORNICE - 0.8], [1.05, CORNICE - 0.35], [1.2, CORNICE - 0.05], [1.1, CORNICE], [-0.1, CORNICE + 0.12]])
  } else {
    run(trim, [[0.02, CORNICE - 1.4], [1.1, CORNICE - 0.7], [1.1, CORNICE], [-0.1, CORNICE + 0.1]])
  }
  // modillions under the cornice
  if (detail) for (let i = 0; i < outline.length; i++) {
    const a = outline[i], b = outline[(i + 1) % outline.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const f: Face = { o: a, u: [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: [(b[1] - a[1]) / L, -(b[0] - a[0]) / L] }
    const n = Math.max(1, Math.round(L / 2.3))
    if (i === 0) continue // the portico stands here
    for (let k = 0; k < n; k++) block(trim, f, ((k + 0.5) * L) / n, 0.42, CORNICE - 1.2, CORNICE - 0.82, 0.9, 0.35)
  }
  // balustrade
  const balustrade = (ring: XY[], z0: number, z1: number, peds: (i: number) => boolean) => {
    const solid = (p: Part, r: XY[], a: number, b: number, w: number) => {
      const inn = offset(r, -w)
      p.loft([r.map((q) => [...q, a] as V3), r.map((q) => [...q, b] as V3), inn.map((q) => [...q, b] as V3), inn.map((q) => [...q, a] as V3)])
    }
    if (!detail) { solid(trim, ring, z0, z1, 0.5); return }
    solid(trim, ring, z0, z0 + 0.4, 0.5); solid(trim, ring, z1 - 0.28, z1, 0.5)
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), rot = Math.atan2(b[1] - a[1], b[0] - a[0])
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
      if (peds(i)) { bx(trim, [(a[0] + b[0]) / 2 - u[1] * 0.25, (a[1] + b[1]) / 2 + u[0] * 0.25, (z0 + z1) / 2], L / 2, 0.27, (z1 - z0) / 2, rot, null); return }
      const n = Math.max(1, Math.round(L / 1.1))
      for (let k = 0; k < n; k++) {
        const s = ((k + 0.5) * L) / n, x = a[0] + u[0] * s - u[1] * 0.25, y = a[1] + u[1] * s + u[0] * 0.25
        lathe(trim, [[0.1, z0 + 0.4], [0.19, z0 + 0.75], [0.09, z1 - 0.28]], 4, [x, y])
      }
    })
  }
  const balRing = offset(outline, -0.15)
  balustrade(balRing, CORNICE, BAL, (i) => {
    const a = outline[i], b = outline[(i + 1) % outline.length]
    const m = Math.atan2((a[1] + b[1]) / 2, (a[0] + b[0]) / 2) / RAD, L = Math.hypot(b[0] - a[0], b[1] - a[1])
    return L < 1.4 || (L < 2.4 && Math.abs(Math.abs(Math.sin(m * RAD))) > 0.1 && bays.every((c) => Math.abs(((((m % 90) + 90) % 90) - c)) > 1 && Math.abs(90 - (((m % 90) + 90) % 90) - c) > 1))
  })
  // pedestals along the block fronts and corners
  for (const sx of [1, -1]) {
    const f = facing(sx > 0 ? 0 : 180, HX - 0.15)
    for (const s of [-12.2, -8.4, ...(sx < 0 ? [-3.2, 3.2] : []), 8.4, 12.2]) if (detail || Math.abs(s) > 5) block(trim, f, s, 1.7, CORNICE, BAL + 0.1, 0.12, -0.75)
    if (detail) for (const sy of [1, -1]) {
      const g = facing(sy * 90, HY - 0.15)
      block(trim, g, -sy * sx * (HX - 0.95), 1.7, CORNICE, BAL + 0.1, 0.12, -0.75)
      block(trim, g, -sy * sx * 18.2, 1.6, CORNICE, BAL + 0.1, 0.12, -0.75)
    }
  }
  // the roof: from inside the balustrade up to the drum's foot, stitched by angle
  {
    const inner = offset(outline, detail ? -0.65 : -0.6)
    inner.forEach((a, i) => {
      const b = inner[(i + 1) % inner.length]
      const A = Math.atan2(a[1], a[0]) / RAD, B = Math.atan2(b[1], b[0]) / RAD
      lead.quad([...a, CORNICE + 0.3], [...b, CORNICE + 0.3], [...pol(B, 18), 20], [...pol(A, 18), 20])
    })
  }
  for (const d of [...bays, ...bays.map((b) => 180 - b), ...bays.map((b) => 180 + b), ...bays.map((b) => 360 - b)])
    if (detail) for (const e of [-bay / 2]) { const p = pol(d + e, RW - 0.45); if (Math.abs(Math.abs(p[1]) - HY) > 1.5 && Math.abs(p[0]) > 5) urn(p[0], p[1], BAL, 1.7) }

  // windows of the rotunda and of the blocks
  const tallWindow = (f: Face, s: number, round: boolean, w = 2.2, noTop = false) => {
    if (detail) {
      slab(trim, f, [[s - w / 2 - 0.4, 3.7], [s + w / 2 + 0.4, 3.7], [s + w / 2 + 0.4, 8.6], [s - w / 2 - 0.4, 8.6]], 0, 0.14)
      block(trim, f, s, w + 1.4, 3.2, 3.6, 0.3)
      rect(win, f, s, w, 4.1, 8.1, 0.19)
      for (const k of [-1, 1]) block(trim, f, s + k * (w / 2 + 0.25), 0.35, 8.6, 9.3, 0.3)
    } else {
      rect(trim, f, s, w + 0.7, 3.6, 8.5, 0.04)
      rect(win, f, s, w, 4.0, 8.1, 0.09)
    }
    if (!noTop) pediment(f, s, w + 1.5, 9.65, round ? 0.85 : 1.05, detail ? 0.5 : 0.45, round)
  }
  const frieze = (f: Face, s: number, w: number) => {
    if (detail) rect(trim, f, s, w + 0.7, ARCH + 1.1, ARCH + 2.6, 0.06)
    rect(win, f, s, w, ARCH + 1.4, ARCH + 2.3, detail ? 0.1 : 0.07)
  }
  const flatR = RW * Math.cos((detail ? half : bay / 2) * RAD)
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    bays.forEach((b, k) => {
      const d = sx > 0 ? (sy > 0 ? b : 360 - b) : sy > 0 ? 180 - b : 180 + b
      const f = facing(d, flatR)
      tallWindow(f, 0, k === 1); frieze(f, 0, 1.9)
    })
    // the block's own side wall: one window between pilasters
    const g = facing(sy * 90, HY)
    const s = -sy * sx * 20.9
    tallWindow(g, s, false, 2.1)
    for (const q of [-1, 1]) pilaster(g, s + q * 2.75)
  }
  function pilaster(f: Face, s: number, w = 1.5) {
    block(stone, f, s, w, 0, detail ? ARCH - 1.9 : ARCH - 1.6, 0.32)
    if (detail) {
      block(trim, f, s, w + 0.3, 0, 2.1, 0.5)
      block(trim, f, s, w + 0.1, ARCH - 1.95, ARCH - 1.7, 0.42)
      slab(trim, f, [[s - w / 2, ARCH - 1.7], [s + w / 2, ARCH - 1.7], [s + w / 2 + 0.3, ARCH - 0.5], [s - w / 2 - 0.3, ARCH - 0.5]], 0, 0.55)
    } else block(trim, f, s, w + 0.3, ARCH - 1.6, ARCH - 0.3, 0.45)
  }
  const wreath = (f: Face, s: number, z: number) => {
    if (detail) annulus(trim, f, s, z, 0.62, 0.95, 0.22, 12, 0, 2 * Math.PI, 1.45)
  }
  const front = facing(0, HX), back = facing(180, HX)
  for (const f of [front, back]) for (const k of [-1, 1]) { pilaster(f, k * 12.4, 1.6); wreath(f, k * 10.3, 11) }

  // back front: two windows and a door under an arch, three tablets above
  for (const k of [-1, 1]) { tallWindow(back, k * 5.75, true, 2.4); if (detail) rect(lead, back, k * 5.75, 2.6, ARCH + 1.4, ARCH + 2.1, 0.06) }
  if (detail) {
    rect(lead, back, 0, 4, ARCH + 1.4, ARCH + 2.1, 0.06)
    for (const s of [-8.4, -3.2, 3.2, 8.4]) block(trim, back, s, 1.0, ARCH + 0.7, CORNICE - 1.4, 0.14)
    annulus(trim, back, 0, 9.5, 1.9, 2.35, 0.3, 10, 0, Math.PI)
  }
  const door = (f: Face, s: number, w: number, z0: number, z1: number, d = 0.1) => {
    block(trim, f, s, w + 1.0, z0, z1 + 0.6, d)
    rect(lead, f, s, w, z0, z1, d + 0.05)
    // the gilded grille over the leaves
    if (detail) for (const k of [0, 1, 2]) rect(gold, f, s, w - 0.4, z1 - 1.25 + k * 0.36, z1 - 1.07 + k * 0.36, d + 0.09)
    else rect(gold, f, s, w - 0.4, z1 - 1.1, z1 - 0.5, d + 0.09)
    if (detail) { rect(gold, f, s - w / 4, 0.5, z0 + 3.0, z0 + 3.5, d + 0.09); rect(gold, f, s + w / 4, 0.5, z0 + 3.0, z0 + 3.5, d + 0.09) }
  }
  door(back, 0, 2.6, 1.6, 7.8); pediment(back, 0, 4.6, 9.2, 1.1, 0.6, false)
  const steps = (f: Face, w: number, top: number, d0: number, n: number, run0 = 0.4, flare = 0) => {
    const N = detail ? n : Math.ceil(n / 3)
    for (let k = 0; k < N; k++) block(stone, f, 0, w + (flare * 2 * (N - k)) / N, (top * k) / N, (top * (k + 1)) / N, d0 + ((N - k) * run0 * n) / N)
  }
  steps(back, 5.6, 1.6, 0.9, 8, 0.36, 2.4)

  // the side doors: a pair of columns under a segmental gable
  for (const sy of [1, -1]) {
    const f = facing(sy * 90, AY)
    door(f, 0, 2.2, 1.6, 6.6)
    pediment(f, 0, 4.0, 7.9, 0.01, 0.5, false)
    for (const k of [-1, 1]) {
      const c = at(f, k * 2.6, 0.45, 0)
      column(c[0], c[1], 0.9, ARCH - 0.4, 0.78, detail ? 14 : 8, trim)
      block(stone, f, k * 2.6, 2.1, 0, 0.9, 1.5)
    }
    block(trim, f, 0, 7.0, ARCH - 0.4, ARCH + 0.5, 1.25)
    block(stone, f, 0, 6.8, ARCH + 0.5, CORNICE - 1.3, 1.1)
    if (detail) rect(lead, f, 0, 3, ARCH + 1.2, ARCH + 2.2, 1.15)
    block(trim, f, 0, 8.4, CORNICE - 1.3, CORNICE - 0.55, 1.6)
    const R = (4.3 * 4.3 + 1.9 * 1.9) / (2 * 1.9), a = Math.asin(4.3 / R), n = detail ? 12 : 6
    const top = arc(0, CORNICE + 1.35 - R, R, n, Math.PI / 2 - a, Math.PI / 2 + a)
    slab(trim, f, top, -0.6, 1.6, lead)
    if (detail) { const R2 = R - 0.5, b = a * 0.86; poly(stone, f, 1.64, arc(0, CORNICE + 1.35 - R, R2, n, Math.PI / 2 - b, Math.PI / 2 + b)) }
    for (const k of [-1, 1]) { const c = at(f, k * 3.1, -0.3, 0); if (detail) block(trim, f, k * 3.1, 1.3, CORNICE, BAL + 0.1, 0.3, -1); statue(c[0], c[1], BAL + 0.1, sy * 90, 2.9, k > 0 ? 1 : 0) }
    steps(f, 3.1, 1.6, 0.6, 5)
  }

  // --- the portico ---------------------------------------------------------
  const PF = 4.0, PW = 8.75 // column line in front of the block, half width of the entablature
  {
    // floor and steps
    block(stone, front, 0, 20.4, 0, FLOOR, PF + 1.5)
    const N = detail ? 8 : 2
    for (let k = 0; k < N; k++) block(stone, front, 0, 20.4, (FLOOR * k) / N, (FLOOR * (k + 1)) / N, PF + 1.5 + ((N - k) * 2.4) / N, PF + 1.4)
    for (const s of [-8.0, -2.9, 2.9, 8.0]) { const c = at(front, s, PF, 0); column(c[0], c[1], FLOOR, ARCH, 0.82, detail ? 16 : 8, trim) }
    // entablature on three sides, its soffit, the cornice
    const ent = (p: Part, w: number, d: number, z0: number, z1: number, soffit = false) => {
      const c = [at(front, -w, 0, 0), at(front, -w, d, 0), at(front, w, d, 0), at(front, w, 0, 0)]
      for (let i = 0; i < 3; i++) { const a = c[i], b = c[i + 1]; p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]) }
      if (soffit) p.quad([c[3][0], c[3][1], z0], [c[2][0], c[2][1], z0], [c[1][0], c[1][1], z0], [c[0][0], c[0][1], z0])
    }
    ent(stone, PW, PF + 0.85, ARCH, CORNICE - 1.2, true)
    if (detail) { ent(trim, PW + 0.12, PF + 0.97, ARCH + 0.95, ARCH + 1.2, true); for (let k = 0; k < 18; k++) block(trim, front, -8.7 + (k * 17.4) / 17, 0.42, CORNICE - 1.35, CORNICE - 0.8, PF + 1.5, PF + 0.8) }
    ent(trim, PW + 0.8, PF + 1.75, CORNICE - 0.8, CORNICE - 0.1, true)
    // pediment: recessed field between raking cornices, a low roof behind
    const w = PW + 0.95, h = 3.6, d = PF + 1.9, z = CORNICE - 0.1, t = 0.75
    const rake: XY[] = [[-w, z], [w, z], [0, z + h]]
    const inn: XY[] = [[-w + t * 2.6, z + 0.35], [w - t * 2.6, z + 0.35], [0, z + h - t * 1.25]]
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3
      trim.quad(at(front, rake[i][0], d, rake[i][1]), at(front, rake[j][0], d, rake[j][1]), at(front, inn[j][0], d, inn[j][1]), at(front, inn[i][0], d, inn[i][1]))
      trim.quad(at(front, inn[i][0], d, inn[i][1]), at(front, inn[j][0], d, inn[j][1]), at(front, inn[j][0], d - 0.8, inn[j][1]), at(front, inn[i][0], d - 0.8, inn[i][1]))
    }
    poly(stone, front, d - 0.8, inn)
    trim.quad(at(front, -w, 0, z), at(front, w, 0, z), at(front, w, d, z), at(front, -w, d, z)) // underside
    for (const k of [-1, 1]) {
      const A = at(front, k * w, d, z), B = at(front, 0, d, z + h), C = at(front, 0, -6.6, z + h), D = at(front, k * w, -6.6, z)
      if (k > 0) lead.quad(A, D, C, B); else lead.quad(A, B, C, D)
    }
    if (detail) for (const k of [-1, 1]) for (let i = 1; i < 10; i++) {
      const s = (k * (w - 1.6) * i) / 10, zz = z + h * (1 - Math.abs(s) / w) - t * 1.3
      block(trim, front, s, 0.4, zz - 0.18, zz + 0.2, d - 0.05, d - 0.8)
    }
    // the wall behind: three doors, the middle one under a lunette
    door(front, 0, 2.75, FLOOR, 7.8); door(front, -5.4, 2.35, FLOOR, 7.6); door(front, 5.4, 2.35, FLOOR, 7.6)
    for (const k of [-1, 1]) pediment(front, k * 5.4, 4.2, 9.5, 0.9, 0.5, true)
    block(trim, front, 0, 5.2, 9.2, 9.7, 0.5)
    poly(win, front, 0.08, arc(0, 9.7, 1.75, 10)); annulus(trim, front, 0, 9.7, 1.75, 2.4, 0.3, 10, 0, Math.PI)
    if (detail) annulus(gold, front, 0, 10.5, 0.35, 0.58, 0.16, 10)
    // HERRENS·ORD·BLIVER·EVINDELIG, gilt Roman capitals (1 Peter 1:25)
    const zt = ARCH + 1.55, ch = 0.86
    if (detail) {
      const place = (u: number, v: number, q: number) => at(front, u, PF + 0.88 + q, zt + v)
      const text = 'HERRENS.ORD.BLIVER.EVINDELIG'
      const W: Record<string, number> = { H: 0.72, E: 0.52, R: 0.62, N: 0.74, S: 0.5, '.': 0.2, O: 0.8, D: 0.74, B: 0.58, L: 0.5, I: 0.12, V: 0.72, G: 0.76 }
      const total = [...text].reduce((q, c) => q + W[c] * ch, 0), gap = (14.7 - total) / (text.length - 1)
      let x = -7.35
      for (const c of text) {
        const p = new Pen(), s = (v: number) => x + v * ch
        const m = (a: number, b: number) => [s(a), b * ch] as XY, w2 = W[c]
        if ('HERNDBLI'.includes(c)) p.moveTo(m(0.06, 0)).lineTo(m(0.06, 1))
        if (c === 'H') { p.moveTo(m(w2 - 0.06, 0)).lineTo(m(w2 - 0.06, 1)); p.moveTo(m(0.06, 0.52)).lineTo(m(w2 - 0.06, 0.52)) }
        if (c === 'E' || c === 'L') p.moveTo(m(0.06, 0.05)).lineTo(m(w2, 0.05))
        if (c === 'E') { p.moveTo(m(0.06, 0.95)).lineTo(m(w2, 0.95)); p.moveTo(m(0.06, 0.52)).lineTo(m(w2 - 0.08, 0.52)) }
        const bowl = (z0: number, z1: number, r: number) => { const pts: XY[] = arc(0, 0, 1, 5, -Math.PI / 2, Math.PI / 2); pts.forEach((q, i) => { const v = m(0.06 + r * 0.35 + q[0] * r * 0.65, (z0 + z1) / 2 + (q[1] * (z1 - z0)) / 2); if (!i) p.moveTo(m(0.06, z0)).lineTo(v); else p.lineTo(v) }); p.lineTo(m(0.06, z1)) }
        if (c === 'R' || c === 'B') bowl(0.5, 0.95, w2 - 0.12)
        if (c === 'B') bowl(0.05, 0.5, w2 - 0.06)
        if (c === 'R') p.moveTo(m(0.3, 0.5)).lineTo(m(w2, 0))
        if (c === 'D') bowl(0.05, 0.95, w2 - 0.08)
        if (c === 'N') p.moveTo(m(0.06, 1)).lineTo(m(w2 - 0.06, 0)).lineTo(m(w2 - 0.06, 1))
        if (c === 'V') p.moveTo(m(0, 1)).lineTo(m(w2 / 2, 0)).lineTo(m(w2, 1))
        if (c === '.') p.moveTo(m(0.03, 0.5)).lineTo(m(0.17, 0.5))
        const ring = (b: number, e: number, n: number) => arc(0, 0, 1, n, b, e).forEach((q, i) => { const v = m(w2 / 2 + (q[0] * (w2 - 0.12)) / 2, 0.5 + q[1] * 0.46); i ? p.lineTo(v) : p.moveTo(v) })
        if (c === 'O') ring(0, 2 * Math.PI, 9)
        if (c === 'G') { ring(0.8, 2 * Math.PI - 0.75, 7); p.moveTo(m(w2 * 0.6, 0.45)).lineTo(m(w2 - 0.06, 0.45)).lineTo(m(w2 - 0.06, 0.14)) }
        if (c === 'S') [[w2 - 0.06, 0.8], [w2 * 0.6, 0.96], [0.16, 0.88], [0.08, 0.7], [0.2, 0.56], [w2 - 0.14, 0.42], [w2 - 0.05, 0.25], [w2 - 0.16, 0.08], [0.2, 0.04], [0.04, 0.2]].forEach((q, i) => { const v = m(q[0], q[1]); i ? p.lineTo(v) : p.moveTo(v) })
        strokes(gold, p.paths, { lines: [0.045, 0.815], width: 0.13, depth: 0.08, place })
        x += w2 * ch + gap
      }
    } else rect(gold, front, 0, 14.4, zt + 0.25, zt + 0.85, PF + 0.9)
  }
  // prophets and apostles on the front block's balustrade
  ;[[-12.2, 0], [-8.4, 2], [8.4, 1], [12.2, 0]].forEach(([s, p]) => { const c = at(front, s, -0.45, 0); statue(c[0], c[1], BAL + 0.1, 0, 3.0, p) })

  // --- the drum: twelve arched bays between twelve pairs of columns --------
  if (detail) lathe(stone, [[18.35, 19.4], [18.35, DRUM0 - 0.25]], 36)
  lathe(trim, detail ? [[18.35, DRUM0 - 0.25], [18.45, DRUM0], [16.2, DRUM0]] : [[18.4, 19.6], [18.4, DRUM0], [16.6, DRUM0]], detail ? 36 : 24, [0, 0], 0, false)
  const WR = 16.9, HB = 8.6 // drum wall radius, half angle of a window bay
  const hw = WR * Math.sin(HB * RAD), fd = WR * Math.cos(HB * RAD)
  for (let i = 0; i < 12; i++) {
    const f = facing(i * 30, fd), seg = detail ? 10 : 6
    const r = 1.85, zs = 26.75, dep = detail ? 0.75 : -0.04
    // wall round the arch; the low model draws the niche flat
    if (!detail) rect(stone, f, 0, 2 * hw, DRUM0, COLTOP, 0)
    else {
    stone.quad(at(f, -hw, 0, DRUM0), at(f, -r, 0, DRUM0), at(f, -r, 0, COLTOP), at(f, -hw, 0, COLTOP))
    stone.quad(at(f, r, 0, DRUM0), at(f, hw, 0, DRUM0), at(f, hw, 0, COLTOP), at(f, r, 0, COLTOP))
    const A = arc(0, zs, r, seg)
    for (let k = 0; k < seg; k++) {
      stone.quad(at(f, A[k][0], 0, COLTOP), at(f, A[k + 1][0], 0, COLTOP), at(f, A[k + 1][0], 0, A[k + 1][1]), at(f, A[k][0], 0, A[k][1]))
      stone.quad(at(f, A[k][0], 0, A[k][1]), at(f, A[k + 1][0], 0, A[k + 1][1]), at(f, A[k + 1][0], -dep, A[k + 1][1]), at(f, A[k][0], -dep, A[k][1]))
    }
    stone.quad(at(f, r, 0, DRUM0), at(f, r, 0, zs), at(f, r, -dep, zs), at(f, r, -dep, DRUM0))
    stone.quad(at(f, -r, 0, zs), at(f, -r, 0, DRUM0), at(f, -r, -dep, DRUM0), at(f, -r, -dep, zs))
    poly(stone, f, -dep, [[-r, DRUM0], [r, DRUM0], ...A])
    }
    // archivolt, the blue window in its frame, the medallion
    annulus(trim, f, 0, zs, r, r + 0.55, 0.16, seg, 0, Math.PI)
    if (detail) {
      for (const k of [-1, 1]) { block(trim, f, k * (r + 0.28), 0.5, DRUM0, zs - 0.4, 0.08) }
      block(trim, f, 0, 2.3, 21.9, 26.0, -dep + 0.15, -dep)
      block(trim, f, 0, 2 * r, zs - 0.45, zs - 0.1, -dep + 0.25, -dep)
    }
    rect(win, f, 0, detail ? 1.55 : 1.8, 22.4, 25.6, detail ? -dep + 0.2 : 0.05)
    if (detail) { annulus(trim, f, 0, zs + 0.75, 0.42, 0.72, -dep + 0.2, 10); disc(win, f, 0, zs + 0.75, 0.42, -dep + 0.06, 10) }
    else disc(trim, f, 0, zs + 0.75, 0.75, 0.05, 8)
    // pier wall between the paired columns
    const m = i * 30 + 15, g = facing(m, WR * Math.cos((15 - HB) * RAD)), gw = 2 * WR * Math.sin((15 - HB) * RAD)
    rect(stone, g, 0, gw, DRUM0, COLTOP, 0)
    if (detail) { annulus(trim, g, 0, 27.6, 0.5, 0.75, 0.16, 12, 0, 2 * Math.PI, 1.45); block(trim, g, 0, gw - 0.4, 26.1, 26.35, 0.2) }
    for (const k of [-5, 5]) {
      const [x, y] = pol(m + k, 17.45)
      column(x, y, DRUM0, COLTOP, 0.53, detail ? 10 : 6)
      const [ux, uy] = pol(m + k, 17.45); urn(ux, uy, DBAL, detail ? 2.35 : 2.35)
    }
  }
  // entablature and attic, breaking forward over each pair of columns
  const band = (prof: [number, number, number][], mat: Part, matW: Part = mat) => {
    // prof: radius over the window bays, radius over the pairs, height
    for (let i = 0; i < 12; i++) {
      const st: [number, 0 | 1][] = detail ? [[-HB, 0], [0, 0], [HB, 0], [HB, 1], [15, 1], [30 - HB, 1], [30 - HB, 0]] : [[-HB, 0], [HB, 0], [HB, 1], [30 - HB, 1], [30 - HB, 0]]
      const R = (k: number, l: number) => pol(i * 30 + st[k][0], prof[l][st[k][1]])
      for (let k = 0; k < st.length - 1; k++) for (let l = 0; l < prof.length - 1; l++) {
        const step = st[k][0] === st[k + 1][0]
        if (step && Math.abs(prof[l][0] - prof[l][1]) + Math.abs(prof[l + 1][0] - prof[l + 1][1]) < 0.02) continue
        const p = st[k][1] + st[k + 1][1] === 0 ? matW : mat
        const q: V3[] = [[...R(k, l), prof[l][2]], [...R(k + 1, l), prof[l][2]], [...R(k + 1, l + 1), prof[l + 1][2]], [...R(k, l + 1), prof[l + 1][2]]]
        if (step) { p.quad(q[0], q[1], q[2], q[3]); continue }
        // smooth round the drum, a crease at every level
        const s = st[k][1], dr = prof[l + 1][s] - prof[l][s], dz = prof[l + 1][2] - prof[l][2], h = Math.hypot(dr, dz) || 1
        const N = q.map((v) => { const m = Math.hypot(v[0], v[1]); return [(v[0] / m) * (dz / h), (v[1] / m) * (dz / h), -dr / h] as V3 })
        p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [N[0], N[1], N[2]]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [N[0], N[2], N[3]])
      }
    }
  }
  if (detail) {
    band([[16.3, 16.3, COLTOP], [17.35, 17.95, COLTOP], [17.35, 17.95, COLTOP + 0.7], [17.5, 18.1, COLTOP + 0.8], [17.3, 17.9, COLTOP + 0.85]], trim)
    band([[17.3, 17.9, COLTOP + 0.85], [17.3, 17.9, DCORN - 1.0]], trim, stone)
    band([[17.3, 17.9, DCORN - 1.0], [17.7, 18.2, DCORN - 0.75], [18.25, 18.65, DCORN - 0.6], [18.35, 18.75, DCORN - 0.1], [17, 17, DCORN]], trim)
    for (let i = 0; i < 12; i++) for (let k = 0; k < 4; k++) { const a = i * 30 - 11.25 + k * 7.5, f = facing(a, 17.3); block(trim, f, 0, 0.36, DCORN - 1.0, DCORN - 0.6, Math.abs(a - i * 30) < HB ? 0.8 : 1.2) }
  } else {
    band([[16.7, 16.7, COLTOP], [17.35, 17.95, COLTOP]], trim)
    band([[17.35, 17.95, COLTOP], [17.35, 17.95, DCORN - 1.0]], trim, stone)
    band([[17.35, 17.95, DCORN - 1.0], [18.3, 18.7, DCORN - 0.6], [18.3, 18.7, DCORN - 0.05], [17, 17, DCORN]], trim)
  }
  if (detail) {
    // parapet: solid over the pairs, balusters over the windows
    const RB = 17.55
    for (let i = 0; i < 12; i++) {
      const f = facing(i * 30, RB * Math.cos(HB * RAD)), w = 2 * RB * Math.sin(HB * RAD)
      block(trim, f, 0, w, DCORN, DCORN + 0.75, 0, -0.5); block(trim, f, 0, w, DBAL - 0.35, DBAL - 0.08, 0, -0.5)
      stone.quad(at(f, -w / 2, -0.45, DCORN), at(f, w / 2, -0.45, DCORN), at(f, w / 2, -0.45, DBAL - 0.3), at(f, -w / 2, -0.45, DBAL - 0.3))
      for (let k = 0; k < 8; k++) { const c = at(f, ((k - 3.5) * w) / 8.4, -0.25, 0); lathe(trim, [[0.12, DCORN + 0.75], [0.2, DCORN + 1.1], [0.1, DBAL - 0.35]], 4, [c[0], c[1]]) }
      const m = i * 30 + 15, p = 15 - HB, g = facing(m, (RB + 0.15) * Math.cos(p * RAD)), gw = 2 * (RB + 0.15) * Math.sin(p * RAD)
      block(stone, g, 0, gw, DCORN, DBAL - 0.3, 0, -0.9); block(trim, g, 0, gw + 0.2, DBAL - 0.3, DBAL, 0.14, -0.95)
      for (const k of [-1, 1]) block(trim, g, k * 1.52, 0.95, DCORN, DBAL - 0.3, 0.14)
    }
    lathe(lead, [[17.2, DCORN + 0.1], [16.6, DCORN + 0.1]], 36, [0, 0], 0, false)
  } else band([[17.65, 17.65, DCORN], [17.65, 17.65, DBAL], [16.6, 16.6, DBAL]], trim, stone)

  // --- the dome ------------------------------------------------------------
  const DZ = 34.6, topR = 5.6, zTop = 54.4
  // radius by height, read off the telephoto from the Round Tower: fuller than
  // a hemisphere at the foot, straighter towards the lantern
  const PROF: XY[] = [[DZ, DR], [39, 16.5], [42.9, 15.75], [46.5, 14.2], [49.3, 12.3], [51.8, 9.9], [zTop, topR], [56, 3.9]]
  const domeR = (z: number) => {
    const i = Math.max(0, Math.min(PROF.length - 2, PROF.findIndex((q) => q[0] > z) - 1))
    const [p0, p1] = [PROF[i], PROF[i + 1]], pa = PROF[Math.max(0, i - 1)], pb = PROF[Math.min(PROF.length - 1, i + 2)]
    const h = p1[0] - p0[0], t = (z - p0[0]) / h
    const m0 = i === 0 ? 0 : (p1[1] - pa[1]) / (p1[0] - pa[0]), m1 = (pb[1] - p0[1]) / (pb[0] - p0[0])
    return (2 * t ** 3 - 3 * t * t + 1) * p0[1] + (t ** 3 - 2 * t * t + t) * h * m0 + (3 * t * t - 2 * t ** 3) * p1[1] + (t ** 3 - t * t) * h * m1
  }
  /** The surface's slope from horizontal-facing (0) to upward (90 degrees). */
  const tilt = (z: number) => Math.atan2(domeR(z - 0.3) - domeR(z + 0.3), 0.6)
  const levels = (n: number) => Array.from({ length: n + 1 }, (_, k) => { const t = k / n, z = DZ + (zTop - DZ) * (1.35 * t - 0.35 * t * t); return [domeR(z), z] as [number, number] })
  lathe(copper, [[DR, detail ? DCORN + 0.1 : DBAL - 0.1], ...levels(detail ? 10 : 5)], detail ? 72 : 24, [0, 0], 0)
  const lv = levels(detail ? 10 : 5)
  for (let i = 0; i < 12; i++) for (const k of [-5, 5]) {
    const a = i * 30 + 15 + k, f = facing(a, 0)
    for (let l = 0; l < lv.length - 1; l++) {
      const P = (q: number, s: number, h: number): V3 => {
        const [r, z] = lv[q], e = tilt(z)
        return at(f, s, r + h * Math.cos(e), z + h * Math.sin(e))
      }
      const W = (q: number) => 0.24 + (0.26 * lv[q][0]) / DR
      if (detail) {
        // a copper roll between two gilt edges, shaded smoothly along its length
        const h = 0.24, g = 0.15
        const lines: XY[] = [[-1 - g / W(l), -0.05], [-1, h + 0.05], [-1 + g / W(l), h - 0.05], [1 - g / W(l), h - 0.05], [1, h + 0.05], [1 + g / W(l), -0.05]]
        for (let c = 0; c < 5; c++) {
          const mat = c === 2 ? copper : gold, [sa, ha] = lines[c], [sb, hb] = lines[c + 1]
          const lean = Math.atan2(ha - hb, (sb - sa) * W(l))
          const N = (q: number): V3 => { const e = tilt(lv[q][1]), k = Math.cos(lean), v = Math.sin(lean); return [f.n[0] * Math.cos(e) * k + f.u[0] * v, f.n[1] * Math.cos(e) * k + f.u[1] * v, Math.sin(e) * k] }
          const p = [P(l, sa * W(l), ha), P(l, sb * W(l), hb), P(l + 1, sb * W(l + 1), hb), P(l + 1, sa * W(l + 1), ha)]
          mat.tri(p[0], p[1], p[2], undefined, undefined, undefined, [N(l), N(l), N(l + 1)]); mat.tri(p[0], p[2], p[3], undefined, undefined, undefined, [N(l), N(l + 1), N(l + 1)])
        }
      } else {
        const w0 = W(l) * 0.8, w1 = W(l + 1) * 0.8, h = 0.34
        const nrm = (q: number, s: number): V3 => { const [r, z] = lv[q], e = tilt(z), c = Math.cos(0.7 * s), v = Math.sin(0.7 * s); return [f.n[0] * Math.cos(e) * c + f.u[0] * v, f.n[1] * Math.cos(e) * c + f.u[1] * v, Math.sin(e) * c] }
        const pt = (q: number, s: number) => P(q, s * (q === l ? w0 : w1), s ? -0.12 : h)
        for (const s of [-1, 0]) {
          gold.tri(pt(l, s), pt(l, s + 1), pt(l + 1, s + 1), undefined, undefined, undefined, [nrm(l, s), nrm(l, s + 1), nrm(l + 1, s + 1)])
          gold.tri(pt(l, s), pt(l + 1, s + 1), pt(l + 1, s), undefined, undefined, undefined, [nrm(l, s), nrm(l + 1, s + 1), nrm(l + 1, s)])
        }
      }
    }
  }
  // round windows at the dome's foot, small gabled ones half way up
  for (let i = 0; i < 12; i++) {
    const a = i * 30, z = DBAL + 1.35, n = detail ? 14 : 8
    {
      const f = facing(a, domeR(z - 0.9) + 0.12)
      const shape: XY[] = !detail ? [[-2.0, z - 1.3], [2.0, z - 1.3], [1.2, z + 0.5], [0.6, z + 1.15], [-0.6, z + 1.15], [-1.2, z + 0.5]] : [[-2.0, z - 1.3], [2.0, z - 1.3], [1.75, z - 0.55], [1.15, z + 0.55], [0.6, z + 1.15], [-0.6, z + 1.15], [-1.15, z + 0.55], [-1.75, z - 0.55]]
      slab(lead, f, shape, -1.3, 0, copper)
      if (detail) annulus(gold, f, 0, z - 0.1, 0.55, 0.9, 0.12, n); else disc(gold, f, 0, z - 0.1, 1.0, 0.08, n)
      disc(win, f, 0, z - 0.1, 0.55, detail ? 0.05 : 0.14, n)
      if (detail) {
        slab(copper, f, [[-1.35, z + 0.62], [-0.65, z + 1.05], [0.65, z + 1.05], [1.35, z + 0.62], [1.35, z + 0.85], [0.65, z + 1.35], [-0.65, z + 1.35], [-1.35, z + 0.85]].reverse() as XY[], -1, 0.3, gold)
        for (const s of [-1, 1]) beam(gold, at(f, s * 1.2, 0.08, z + 0.5), at(f, s * 1.95, 0.08, z - 1.0), 0.14)
        const c = at(f, 0, 0, 0); lathe(gold, [[0.12, z + 1.35], [0.26, z + 1.6], [0, z + 2.15]], 6, [c[0], c[1]])
      } else { const c = at(f, 0, -0.1, 0); lathe(gold, [[0.35, z + 1.1], [0, z + 2.0]], 4, [c[0], c[1]]) }
    }
    {
      const zc = 43.9, f = facing(a, domeR(zc - 0.9) + 0.05), round = i % 2 === 1
      if (detail) {
        slab(copper, f, [[-0.9, zc - 0.95], [0.9, zc - 0.95], [0.9, zc + 0.6], [-0.9, zc + 0.6]], -1.8, 0)
        rect(lead, f, 0, 1.3, zc - 0.6, zc + 0.5, 0.05)
      } else block(gold, f, 0, 1.9, zc - 0.95, zc + 0.6, 0, -1.4)
      const cap: XY[] = round ? [[-1.4, zc + 0.55], [1.4, zc + 0.55], [0.9, zc + 1.15], [0, zc + 1.38], [-0.9, zc + 1.15]] : [[-1.4, zc + 0.55], [1.4, zc + 0.55], [0, zc + 1.5]]
      if (!detail) { slab(lead, f, [cap[0], cap[1], [0, zc + 1.5]], -2.4, 0.3); rect(lead, f, 0, 1.2, zc - 0.6, zc + 0.5, 0.05) }
      else {
        slab(gold, f, cap, 0.2, 0.36); slab(lead, f, cap.map((q) => [q[0] * 0.8, zc + 0.68 + (q[1] - zc - 0.55) * 0.75]), 0.3, 0.42)
        slab(lead, f, cap.map((q) => [q[0], q[1] + 0.02]), -2.8, 0.3)
        for (const s of [-1, 1]) block(gold, f, s * 0.76, 0.22, zc - 1.0, zc + 0.55, 0.16)
        block(gold, f, 0, 1.9, zc - 1.05, zc - 0.85, 0.24)
        const c = at(f, 0, 0.1, 0); lathe(gold, [[0.12, zc + 1.4], [0, zc + 2]], 4, [c[0], c[1]])
      }
    }
    if (detail) {
      // the third row, small round lights lying on the dome
      const [r, zz] = [domeR(50.6), 50.6], e = tilt(zz), c = Math.cos(a * RAD), s = Math.sin(a * RAD)
      const N: V3 = [c * Math.cos(e), s * Math.cos(e), Math.sin(e)], T: V3 = [-c * Math.sin(e), -s * Math.sin(e), Math.cos(e)], U: V3 = [-s, c, 0]
      const o = (q: number): V3 => [c * r + N[0] * q, s * r + N[1] * q, zz + N[2] * q]
      const ringPts = arc(0, 0, 0.62, 10, 0, 2 * Math.PI).slice(0, 10)
      planar(gold, o(0.3), U, T, ringPts); planar(lead, o(0.34), U, T, ringPts.map((q) => [q[0] * 0.62, q[1] * 0.62]))
      const V = (q: XY, h: number): V3 => { const b = o(h); return [b[0] + U[0] * q[0] + T[0] * q[1], b[1] + U[1] * q[0] + T[1] * q[1], b[2] + T[2] * q[1]] }
      ringPts.forEach((p, k) => { const q = ringPts[(k + 1) % 10]; copper.quad(V(p, -0.2), V(q, -0.2), V(q, 0.3), V(p, 0.3)) })
      // gilded shells between the urns
      const g = facing(a + 15, DR + 0.1)
      slab(copper, g, arc(0, DBAL - 0.2, 0.95, 6), -0.5, 0.12, gold)
      for (let k = 1; k < 4; k++) { const t = (Math.PI * k) / 4; strip(gold, at(g, 0, 0.12, DBAL - 0.1), at(g, 0.85 * Math.cos(t), 0.12, DBAL - 0.2 + 0.85 * Math.sin(t)), 0.1, 0.06, [...g.n, 0]) }
    }
  }

  // --- gallery and lantern -------------------------------------------------
  const L = detail ? 36 : 16
  if (detail) lathe(copper, [[topR - 0.3, zTop - 0.4], [topR + 0.05, DECK - 0.35], [topR + 0.05, DECK], [3.6, DECK]], L, [0, 0], 0, false)
  if (detail) {
    lathe(gold, [[topR + 0.05, DECK - 0.3], [topR + 0.18, DECK - 0.15], [topR + 0.05, DECK]], L)
    lathe(lead, [[5.38, DECK], [5.38, DECK + 1.25]], L); lathe(lead, [[5.36, DECK + 1.3], [5.36, DECK]], L) // the iron railing, dark behind the gilt garlands
    lathe(gold, [[5.42, DECK + 1.25], [5.62, DECK + 1.25], [5.62, DECK + 1.42], [5.42, DECK + 1.42]], L, [0, 0], 0, false)
    // garlands: twelve swags
    for (let i = 0; i < 12; i++) for (let k = 0; k < 4; k++) {
      const p = (t: number): V3 => [...pol(i * 30 + t * 30, 5.6), DECK + 1.2 - 0.85 * Math.sin(Math.PI * t)]
      strip(gold, p(k / 4), p((k + 1) / 4), 0.28, 0.1, [...pol(i * 30 + 15, 1), 0])
    }
  } else {
    lathe(copper, [[topR - 0.3, zTop - 0.4], [topR, DECK + 0.5]], L)
    lathe(gold, [[topR, DECK + 0.5], [topR, DECK + 1.4]], L)
    lathe(copper, [[topR, DECK + 1.4], [3.4, DECK + 0.3]], L)
  }
  const Z0 = DECK + 4.0, Z1 = 62.3, E0 = Z1 - 0.1, C0 = E0 + 2.1, S0 = C0 + 3.05
  if (detail) {
  const n12 = 24
  lathe(copper, [[3.7, DECK], [3.45, DECK + 2.4]], n12)
  lathe(gold, [[3.45, DECK + 2.4], [3.65, DECK + 2.55], [3.65, DECK + 2.8], [3.3, DECK + 2.9]], n12)
  lathe(copper, [[3.35, DECK + 2.9], [3.25, DECK + 3.75]], n12)
  lathe(gold, [[3.25, DECK + 3.75], [3.35, DECK + 3.85], [3.35, DECK + 4.0], [1.9, DECK + 4.05]], n12, [0, 0], 0, false)
  lathe(lead, [[2.2, Z0], [2.2, Z1]], 12)
  for (let i = 0; i < 12; i++) {
    const a = i * 30 + 15, [x, y] = pol(a, 2.88)
    bx(copper, [x, y, (Z0 + Z1 - 0.7) / 2], 0.32, 0.31, (Z1 - 0.7 - Z0) / 2, a * RAD, null)
    {
      bx(gold, [x, y, Z1 - 0.45], 0.42, 0.42, 0.28, a * RAD); bx(gold, [x, y, Z0 + 0.12], 0.4, 0.4, 0.12, a * RAD)
      const f = facing(i * 30, 2.95), A = arc(0, Z1 - 0.95, 0.47, 6)
      const top = Z1
      for (let k = 0; k < 6; k++) { copper.quad(at(f, A[k][0], 0, top), at(f, A[k + 1][0], 0, top), at(f, A[k + 1][0], 0, A[k + 1][1]), at(f, A[k][0], 0, A[k][1])); copper.quad(at(f, A[k][0], 0, A[k][1]), at(f, A[k + 1][0], 0, A[k + 1][1]), at(f, A[k + 1][0], -0.6, A[k + 1][1]), at(f, A[k][0], -0.6, A[k][1])) }
      const [lx, ly] = pol(a, 3.5); bx(copper, [lx, ly, DECK + 1.9], 0.3, 0.3, 0.45, a * RAD); bx(gold, [lx, ly, DECK + 1.25], 0.22, 0.25, 0.2, a * RAD)
    }
  }
  lathe(gold, [[2.4, E0], [3.2, E0], [3.25, E0 + 0.25], [3.15, E0 + 0.3]], n12, [0, 0], 0, false)
  lathe(copper, [[3.15, E0 + 0.3], [3.15, E0 + 1.1], [3.55, E0 + 1.5]], n12)
  lathe(gold, [[3.55, E0 + 1.5], [3.65, E0 + 1.6], [3.65, E0 + 1.85], [3.5, E0 + 1.92]], n12); lathe(copper, [[3.5, E0 + 1.92], [3.0, E0 + 2.15]], n12)
  const cup: [number, number][] = [[3.1, C0], [2.98, C0 + 0.8], [2.62, C0 + 1.6], [2.1, C0 + 2.25], [1.75, C0 + 2.5]]
  lathe(copper, cup, n12)
  lathe(gold, [[1.85, C0 + 2.5], [1.8, C0 + 2.6], [1.8, C0 + 2.85], [2.0, C0 + 2.95], [1.75, C0 + 3.1]], n12)
  const spire: [number, number][] = [[1.8, S0], [1.25, S0 + 0.6], [0.95, S0 + 1.3], [0.7, S0 + 2.3], [0.42, 71.0]]
  lathe(copper, spire, 16)
  {
    for (let i = 0; i < 12; i++) {
      const a = i * 30 + 15
      for (let k = 0; k < cup.length - 1; k++) strip(gold, [...pol(a, cup[k][0] - 0.03), cup[k][1]], [...pol(a, cup[k + 1][0] - 0.03), cup[k + 1][1]], 0.13, 0.12, [...pol(a, 1), 0.3 + k * 0.4])
      if (i % 2) for (let k = 0; k < spire.length - 1; k++) strip(gold, [...pol(a, spire[k][0] - 0.02), spire[k][1]], [...pol(a, spire[k + 1][0] - 0.02), spire[k + 1][1]], 0.1, 0.08, [...pol(a, 1), 0.3])
      const [x, y] = pol(a, 3.25); lathe(gold, [[0.3, C0 - 0.05], [0.28, C0 + 0.4], [0, C0 + 0.65]], 5, [x, y])
    }
  }
  } else {
    lathe(copper, [[3.75, DECK + 0.3], [3.45, DECK + 2.4]], 12)
    lathe(gold, [[3.45, DECK + 2.4], [3.75, DECK + 2.7], [3.25, DECK + 3.0]], 12)
    lathe(copper, [[3.3, DECK + 3.0], [3.3, Z0], [2, Z0]], 12, [0, 0], 0, false)
    lathe(lead, [[2.2, Z0], [2.2, Z1]], 8)
    for (let i = 0; i < 12; i++) {
      const f = facing(i * 30 + 15, 2.55)
      const side = (p: Part, w: number, d: number, z0: number, z1: number) => { const c = [[-w, 0], [-w, d], [w, d], [w, 0]]; for (let k = 0; k < 3; k++) p.quad(at(f, c[k][0], c[k][1], z0), at(f, c[k + 1][0], c[k + 1][1], z0), at(f, c[k + 1][0], c[k + 1][1], z1), at(f, c[k][0], c[k][1], z1)) }
      side(copper, 0.36, 0.62, Z0, Z1)
    }
    lathe(gold, [[2.2, Z1 - 0.5], [3.25, Z1 - 0.5], [3.25, E0 + 0.3]], 12, [0, 0], 0, false)
    lathe(copper, [[3.2, E0 + 0.3], [3.2, E0 + 1.2]], 12)
    lathe(gold, [[3.2, E0 + 1.2], [3.75, E0 + 1.65], [3.0, C0 + 0.05]], 12)
    lathe(copper, [[3.05, C0], [2.7, C0 + 1.4], [1.75, C0 + 2.55]], 12)
    lathe(gold, [[1.75, C0 + 2.5], [1.95, S0 - 0.15], [1.6, S0 + 0.1]], 10)
    lathe(copper, [[1.75, S0], [0.95, S0 + 1.2], [0.42, 71]], 8)
  }

  // globes, monogram and the rayed cross
  lathe(gold, detail
    ? [[0.3, 71.0], [0.3, 71.15], [0.55, 71.5], [0.5, 71.85], [0.18, 72.15], [0.32, 72.55], [0.12, 73.1], [0.28, 73.4], [0.09, 73.6]]
    : [[0.4, 71.0], [0.6, 71.6], [0.2, 72.2], [0.36, 72.6], [0.1, 73.4]], detail ? 10 : 6)
  const cr = detail ? 0.16 : 0.26
  beam(gold, [0, 0, 73.2], [0, 0, 79], cr)
  beam(gold, [0, -1.55, 77.3], [0, 1.55, 77.3], cr)
  const cf = facing(0, 0)
  const star = Array.from({ length: detail ? 20 : 16 }, (_, k) => { const t = (2 * Math.PI * k) / (detail ? 20 : 16), r = k % 2 ? 0.42 : 0.85; return [r * Math.cos(t), 77.3 + r * Math.sin(t)] as XY })
  planar(gold, at(cf, 0, 0.1, 0), [0, 1, 0], [0, 0, 1], star); planar(gold, at(cf, 0, -0.1, 0), [0, -1, 0], [0, 0, 1], star)
  if (detail) for (const s of [0, 1]) { const f = facing(s * 90, 0); annulus(gold, f, 0, 74.6, 0.4, 0.55, 0.05, 10); annulus(gold, facing(s * 90 + 180, 0), 0, 74.6, 0.4, 0.55, 0.05, 10) }

  // centre the model on the outline's centroid
  for (const p of [stone, trim, copper, gold, win, lead]) for (let i = 0; i < p.pos.length; i += 3) p.pos[i] += CX
  // The steps start on the ground round the church, a little over its lowest point; the base runs down.
  for (const p of [stone, trim, copper, gold, win, lead]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += 0.22

  // floodlit masonry and dome
  const lit = (p: V3, n: V3) => (n[2] > 0.8 ? 0.15 : p[2] > DRUM0 - 2 ? 0.6 : 0.4)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: stone, material: { ...finish('marmorkirken-marble', 0xcac3b2), floodlight: lit } },
    { part: trim, material: { ...finish('marmorkirken-pale-marble', 0xe6dfcd), floodlight: lit } },
    { part: copper, material: { ...finish('marmorkirken-copper', 0x89b199), floodlight: () => 0.5 } },
    { part: gold, material: { ...finish('marmorkirken-gilding', 0xd6b96a), floodlight: () => 0.7 } },
    { part: win, material: PALETTE.window },
    { part: lead, material: finish('marmorkirken-lead', 0x64605c) },
  ]
  return parts
}

if (import.meta.main) {
  const meta = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', source: 'OSM way/25524833 and licensed photos' }
  for (const detail of [false, true]) {
    const parts = build(detail)
    if (process.env.PARTS) console.log(parts.map((q) => `${q.material.name}:${q.part.triangles}`).join(' '))
    const glb = writeClosed("Frederik's Church", parts, meta, detail)
    const tris = parts.reduce((s, q) => s + q.part.triangles, 0)
    if (!detail && !process.env.PARTS) report(ID, parts, glb, 6500)
    if (detail && !process.env.PARTS && (tris > 40000 || glb.length > 1536 * 1024)) throw new Error(`detail over budget: ${tris}, ${glb.length}`)
    const out = new URL(`../models/${ID}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
  }
}
