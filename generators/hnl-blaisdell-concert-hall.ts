/**
 * Neal S. Blaisdell Concert Hall, 777 Ward Avenue, Honolulu (Merrill,
 * Simms & Roehrig, 1964) — original procedural geometry, CC0-1.0, no
 * textures.
 * bun generators/hnl-blaisdell-concert-hall.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 20: the building's own
 * grid, model +y about NNE towards King Street, +x about ESE. Anchor = the
 * OSM point: -157.84981, 21.30112.
 *
 * What makes it recognisable: a stack of plain cream boxes in precast
 * panels (the stage tower highest, then the auditorium, then the wide
 * front block) standing on a low base whose parapet wall is cut all round
 * into a row of broad, shallow arches meeting in points at the ground; on
 * King Street a deep flat entrance canopy with a coffered soffit, carried
 * on two big round columns, the name along its fascia, and the glass
 * lobby wall behind.
 *
 * Evidence (the Blaisdell Center is being renovated; this is the hall as
 * photographed 2010-2022 and as scanned by the 2012 lidar)
 * - OSM: the outline way/66833119 (height 9) and its parts, the stage
 *   tower way/483957106 (28 m), the auditorium way/483957107 (23 m) and
 *   the front block way/483957109 (18 m). The OSM outline is about 2.5 m
 *   wider each side than the lidar's walls; the blocks are placed from
 *   the lidar.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 1 m grid, read in the
 *   model frame. Above ground: the stage tower 25.6 m (x -12..12.5,
 *   y -33..-19.5); the auditorium 21 m (x -15..15, y -19.5..15); the front
 *   block 16 m along y 15-21.5 over x -27..27, with 12 m roofs behind its
 *   ends; the arcaded base 4 m (x -30.5..30.5); the canopy 6 m (x -12..12,
 *   y 24-36); the backstage block 8-9 m (y -41..-21); an east annex about
 *   8.5 m.
 * - Estimated from the photos against those heights: the arches about
 *   12.5 m wide and 3.3 m high, their points 0.3 m above the ground, the
 *   coping at 4.4 m; the
 *   glazed ground storey set 2.5 m back behind them; the canopy slab
 *   1.2 m deep; the two columns 1.4 m across; the panels about 3 m square.
 * - Colours from the photos: cream panels and canopy, dark glass, pale
 *   grey mosaic columns.
 * - Not seen in the open photos: a folded-plate roof or a colonnade on
 *   the pond side; the roofs are flat in the lidar, and the only columns
 *   are the canopy's two on King Street.
 *
 * Photos (all evidence):
 *  - Blaisdell Concert Hall - Honolulu 10-Feb-2010.jpg, Robert.Allen,
 *    CC BY-SA 3.0 (the King Street front)
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Concert_Hall_-_Honolulu_10-Feb-2010.jpg
 *  - Blaisdell Concert Hall, King Street and Ward Avenue, Kakaako,
 *    Honolulu, HI.jpg, w_lemay, CC BY-SA 2.0 (May 2022)
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Concert_Hall,_King_Street_and_Ward_Avenue,_Kakaako,_Honolulu,_HI.jpg
 *  - ... HI - 52264205789.jpg, w_lemay, CC BY-SA 2.0 (May 2022)
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Concert_Hall,_King_Street_and_Ward_Avenue,_Kakaako,_Honolulu,_HI_-_52264205789.jpg
 *  - ... HI - 52262966692.jpg, w_lemay, CC BY-SA 2.0 (May 2022)
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Concert_Hall,_King_Street_and_Ward_Avenue,_Kakaako,_Honolulu,_HI_-_52262966692.jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0; the drawn terrain is flat here.
 *
 * Low model: the arcaded base with its recessed glazed storey, the
 * backstage block and east annex, the front block and its lower ends, the
 * auditorium, the stage tower, the canopy on its two columns, the lobby
 * glass.
 * Detail model adds: the panel joints, the canopy's coffers and name
 * band, the lobby mullions, the projecting window bay on the west end.
 *
 * Left out: the lawns, palms and paths.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'hnl-blaisdell-concert-hall'
const ANCHOR: [number, number] = [21.30112, -157.84981]
const BEARING = 20

type P2 = [number, number]
const BASEP: P2[] = [[-30.5, -21], [30.5, -21], [30.5, 31], [12, 31], [12, 24], [-12, 24], [-12, 31], [-30.5, 31]]
const BH = 4.4, ARCH_W = 12.5, ARCH_H = 3.3, INSET = 2.5

type M = { wall: Part; roof: Part; glass: Part; trim: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const area = (P: P2[]) => P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y }, 0) / 2
const ccw = (P: P2[]) => (area(P) < 0 ? [...P].reverse() : P)
const norm = ([x, y]: P2): P2 => { const l = Math.hypot(x, y) || 1; return [x / l, y / l] }
function offset(P: P2[], d: number): P2[] {
  const n = P.length
  return P.map((p, i) => {
    const a = P[(i - 1 + n) % n], b = P[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: P2 = [e1[1], -e1[0]], n2: P2 = [e2[1], -e2[0]]
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), c = m[0] * n1[0] + m[1] * n1[1]
    return [p[0] + (m[0] * d) / Math.max(c, 0.35), p[1] + (m[1] * d) / Math.max(c, 0.35)]
  })
}
function walls(p: Part, P: P2[], z0: number, z1: number) {
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
}
function cap(p: Part, P: P2[], z: number, up = true) {
  const Q = ccw(P), idx = Q.map((_, i) => i), tris: number[][] = []
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const i0 = idx[(i - 1 + idx.length) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length]
      if (cross(Q[i0], Q[i1], Q[i2]) <= 1e-9) continue
      let ok = true
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue
        if (cross(Q[i0], Q[i1], Q[j]) >= 0 && cross(Q[i1], Q[i2], Q[j]) >= 0 && cross(Q[i2], Q[i0], Q[j]) >= 0) { ok = false; break }
      }
      if (!ok) continue
      tris.push([i0, i1, i2]); idx.splice(i, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx)
  for (const t of tris) face(p, t.map((i) => [Q[i][0], Q[i][1], z] as V3), [0, 0, up ? 1 : -1])
}
const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A box with walls and a roof; joints in detail. */
function block(m: M, det: boolean, P: P2[], z0: number, z1: number) {
  walls(m.wall, P, z0, z1)
  cap(m.roof, P, z1)
  walls(m.wall, offset(P, 0.25), z1 - 0.6, z1 + 0.3)
  if (det) joints(m, P, z0, z1 - 0.6)
}
/** Panel joints, about 3 m apart, on the walls of a CCW polygon. */
function joints(m: M, P: P2[], z0: number, z1: number) {
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = norm([b[0] - a[0], b[1] - a[1]]), o: P2 = [e[1], -e[0]]
    const q = (u: number, z: number): V3 => [a[0] + e[0] * u + o[0] * 0.03, a[1] + e[1] * u + o[1] * 0.03, z]
    const n = Math.max(1, Math.round(L / 3))
    for (let k = 1; k < n; k++) { const u = (L * k) / n; face(m.trim, [q(u - 0.05, z0), q(u + 0.05, z0), q(u + 0.05, z1), q(u - 0.05, z1)], [o[0], o[1], 0]) }
    for (let z = z0 + 3; z < z1 - 0.5; z += 3) face(m.trim, [q(0, z - 0.05), q(L, z - 0.05), q(L, z + 0.05), q(0, z + 0.05)], [o[0], o[1], 0])
  }
}

function build(det: boolean): M {
  const m: M = { wall: new Part(), roof: new Part(), glass: new Part(), trim: new Part() }

  // ---- the arcaded base: a parapet wall cut into shallow pointed-foot arches
  const B = ccw(BASEP), I = offset(B, -INSET)
  for (let i = 0; i < B.length; i++) {
    const a = B[i], b = B[(i + 1) % B.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const e = norm([b[0] - a[0], b[1] - a[1]]), o: P2 = [e[1], -e[0]], n3: V3 = [o[0], o[1], 0]
    const q = (u: number, z: number, d = 0): V3 => [a[0] + e[0] * u - o[0] * d, a[1] + e[1] * u - o[1] * d, z]
    const back = a[1] < -20 && b[1] < -20 // against the backstage block
    const notch = Math.abs(a[0]) === 12 && Math.abs(b[0]) === 12 || (a[1] === 24 && b[1] === 24)
    if (back) continue
    if (notch || L < 6) { face(m.wall, [q(0, 0), q(L, 0), q(L, BH), q(0, BH)], n3); continue }
    const na = Math.max(1, Math.round(L / ARCH_W)), w = L / na, S = det ? 10 : 6
    for (let k = 0; k < na; k++) {
      const u0 = k * w
      // a segmental arch from foot to foot, its spandrel up to the coping
      const arc = (s: number): [number, number] => { const t = s / S; return [u0 + w * t, 0.3 + ARCH_H * Math.sin(Math.PI * t) ** 0.85] }
      for (let s = 0; s < S; s++) {
        const [ua, za] = arc(s), [ub, zb] = arc(s + 1)
        face(m.wall, [q(ua, za), q(ub, zb), q(ub, BH), q(ua, BH)], n3)
        face(m.wall, [q(ua, za), q(ub, zb), q(ub, zb, 0.5), q(ua, za, 0.5)], [0, 0, -1])
      }
    }
  }
  // the recessed storey behind: glass below, the ceiling, and the base roof
  walls(m.glass, I, 0, 3.0)
  walls(m.wall, I, 3.0, BH)
  for (let i = 0; i < B.length; i++) {
    const j = (i + 1) % B.length
    face(m.wall, [[...B[i], 3.3], [...B[j], 3.3], [...I[j], 3.3], [...I[i], 3.3]], [0, 0, -1])
  }
  cap(m.roof, B, BH)
  walls(m.wall, offset(B, 0.15), BH - 0.5, BH + 0.4)

  // ---- the backstage block, the east annex
  block(m, det, rect(-30.5, 30.5, -41, -21), 0, 8.8)
  block(m, det, rect(30.5, 35.5, -27, -12), 0, 8.5)
  // ---- the front block, its lower ends, the auditorium, the stage tower
  block(m, det, rect(-27, -15, 6, 15), BH, 12)
  block(m, det, rect(15, 27, 6, 15), BH, 12)
  block(m, det, rect(-27, 27, 15, 21.5), BH, 16)
  block(m, det, rect(-15, 15, -19.5, 15), BH, 21)
  block(m, det, rect(-12, 12.5, -33, -19.5), 8.8, 25.6)

  // ---- the canopy on its two columns, the glass lobby wall
  {
    const C = rect(-12.5, 12.5, 21.5, 36.5)
    walls(m.wall, C, 4.8, 6.0)
    cap(m.roof, C, 6.0)
    cap(m.wall, C, 4.8, false)
    for (const x of [-5.5, 5.5]) {
      const N = 10, r = 0.7, cy = 31
      walls(m.trim, Array.from({ length: N }, (_, i) => [x + r * Math.cos((2 * Math.PI * i) / N), cy + r * Math.sin((2 * Math.PI * i) / N)] as P2), 0, 4.8)
    }
    face(m.glass, [[-12, 24.05, 0], [12, 24.05, 0], [12, 24.05, 4.8], [-12, 24.05, 4.8]], [0, 1, 0])
    face(m.wall, [[-12, 21.5, BH], [12, 21.5, BH], [12, 21.5, 4.8], [-12, 21.5, 4.8]], [0, 1, 0])
    if (det) {
      // coffers: a grid of ribs under the slab; the name band; mullions
      for (let x = -11; x < 12; x += 2.5) face(m.trim, [[x - 0.12, 21.6, 4.75], [x + 0.12, 21.6, 4.75], [x + 0.12, 36.4, 4.75], [x - 0.12, 36.4, 4.75]], [0, 0, -1])
      for (let y = 23; y < 36.5; y += 2.5) face(m.trim, [[-12.4, y - 0.12, 4.75], [12.4, y - 0.12, 4.75], [12.4, y + 0.12, 4.75], [-12.4, y + 0.12, 4.75]], [0, 0, -1])
      face(m.trim, [[-7, 36.53, 5.2], [7, 36.53, 5.2], [7, 36.53, 5.6], [-7, 36.53, 5.6]], [0, 1, 0])
      for (let x = -10; x < 11; x += 2.4) face(m.wall, [[x - 0.1, 24.1, 0], [x + 0.1, 24.1, 0], [x + 0.1, 24.1, 4.8], [x - 0.1, 24.1, 4.8]], [0, 1, 0])
      // the projecting window bay on the west end
      const W = rect(-28.4, -27, 9, 13)
      walls(m.wall, W, 6.5, 11)
      cap(m.wall, W, 11)
      cap(m.wall, W, 6.5, false)
      face(m.glass, [[-28.45, 9.6, 7], [-28.45, 12.4, 7], [-28.45, 12.4, 10.5], [-28.45, 9.6, 10.5]], [-1, 0, 0])
    }
  }
  return m
}

const MAXH = 25.9
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: finish('panel-cream', 0xe9e2d0) },
    { part: m.roof, material: finish('roof-grey', 0xb7b4ac) },
    { part: m.glass, material: PALETTE.window },
    { part: m.trim, material: finish('mosaic-grey', 0xd3d0c6) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Neal S. Blaisdell Concert Hall', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
