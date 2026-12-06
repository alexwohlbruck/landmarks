/**
 * Central Union Church, 1660 South Beretania Street, Honolulu (Hart Wood
 * and Ralph Adams Cram, 1924), the sanctuary only — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/hnl-central-union-church.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 31.7: the sanctuary's own
 * long axis. Model +y runs NNE up the nave towards the chancel, -y faces
 * Beretania Street (the front, with the portico and the steeple), +x is
 * ESE. Anchor = the centre of the OSM sanctuary way/984617220:
 * -157.833685, 21.299007.
 *
 * What makes it recognisable: a long colonial-revival meeting house in
 * grey basalt rubble with cream stone trim, under a low grey gabled roof;
 * on the street end a cream temple portico (four round columns between
 * square end piers, a plain pediment), and rising from the front of the
 * nave a square stone tower with a clock, then a cream belfry stage with
 * corner pilasters and an arched louvre, a smaller stage with urns, an
 * open octagonal lantern and a tall octagonal spire.
 *
 * Evidence
 * - OSM: the sanctuary way/984617220 (building=church), about 47 x 23 m,
 *   inside the campus outline way/468548377. The other campus buildings
 *   are separate ways and are not part of this model.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 0.5 m grid, read in
 *   the model frame: the nave walls about 13 m at x -10 and +12, the roof
 *   ridge 18-20 m (modelled 18.2, the photos put it under the clock) along x about 1, the nave from y -21 to +26; the front
 *   at y -21, a 15 m portico in front of it to y -25 over x about -5..8;
 *   the steeple at x 1.5, y -17, highest point 48.8 m above the ground;
 *   the tower 22 m at its stone top.
 * - Estimated from the photos against those heights: the tower 7 m
 *   square, the belfry stage 22.5-30 m, the urn stage 30.5-33 m, the
 *   lantern 33-38.5 m, the spire from 38.5 m; the portico columns 10.5 m,
 *   the entablature to 12.2 m and the pediment to 15.3 m; the side walls'
 *   cornice level with the portico's entablature (11.6-12.2 m) and a low
 *   set-back attic above to 13.2 m; round-headed windows about 2 x 4.6 m
 *   on the ground storey and smaller square-headed windows above them.
 * - Colours from the photos: grey basalt walls, cream trim, portico and
 *   steeple, grey roof, dark louvres. (Not red brick: every open photo
 *   shows the grey stone.)
 *
 * Photos (all evidence):
 *  - Central Union Church in Honolulu.jpg, Daniel Ramirez, CC BY 2.0
 *    (the front from the lawn)
 *    https://commons.wikimedia.org/wiki/File:Central_Union_Church_in_Honolulu.jpg
 *  - Central Union Church (9889728203).jpg, Daniel Ramirez, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Central_Union_Church_(9889728203).jpg
 *  - w_lemay, Flickr 52162966392 (the portico corner), 52164480750 (the
 *    long east side), 52164231609; CC BY-SA 2.0, 2022
 *    https://www.flickr.com/photos/wlemay/52162966392
 *    https://www.flickr.com/photos/wlemay/52164480750
 *    https://www.flickr.com/photos/wlemay/52164231609
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0; the drawn ground is about 1.5 m higher under most of the
 * church than at its lowest (north-east) corner; the walls run down to
 * that point and the portico steps rise 2 m to the floor.
 *
 * Low model: the nave with its cornice, attic and gabled roof, the front
 * gable, the portico (columns, piers, entablature, pediment, steps), the
 * tower, belfry, urn stage, lantern and spire, the ground-floor windows
 * and the front door.
 * Detail model adds: arched window heads and cream surrounds, the
 * upper windows, the clock faces, belfry pilasters and louvres, the urns,
 * lantern openings, quoins on the tower.
 *
 * Left out: the rest of the campus (the parish buildings and the Atherton
 * Chapel, separate OSM ways), the lawns, trees and palms.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'hnl-central-union-church'
const ANCHOR: [number, number] = [21.299007, -157.833685]
const BEARING = 31.7

type P2 = [number, number]
type M = { stone: Part; trim: Part; roof: Part; glass: Part; dark: Part }

// The nave
const X0 = -10, X1 = 12, XC = 1, Y0 = -21, Y1 = 26
const CORNICE = 11.6, EAVE = 13.2, RIDGE = 18.2, INSET = 0.5
// The portico
const PX0 = -5.2, PX1 = 7.2, PY0 = -25.4, COL = 10.5, ENT = 12.2, PED = 15.3
// The steeple
const TX = 1.5, TY = -17, TW = 3.5, STONE = 22.5, TOP = 48.8

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
function walls(p: Part, P: P2[], z0: number, z1: number) {
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
}
/** Convex polygon cap. */
function cap(p: Part, P: P2[], z: number, up = true) { face(p, P.map(([x, y]) => [x, y, z] as V3), [0, 0, up ? 1 : -1]) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  const P = rect(x0, x1, y0, y1)
  walls(p, P, z0, z1); cap(p, P, z1); if (bottom) cap(p, P, z0, false)
}
const ngon = (cx: number, cy: number, r: number, n: number, rot = 0): P2[] =>
  Array.from({ length: n }, (_, i) => { const a = rot + (i / n) * Math.PI * 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as P2 })
function prism(p: Part, P: P2[], z0: number, z1: number, top = true) { walls(p, P, z0, z1); if (top) cap(p, P, z1) }
function pyramid(p: Part, P: P2[], z0: number, apex: V3) {
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length]
    const c: V3 = [(a[0] + b[0]) / 2 - apex[0], (a[1] + b[1]) / 2 - apex[1], 0]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], apex], [c[0], c[1], 0.3])
  }
}
/** A gabled roof over a rectangle, ridge along y, with eave overhang. */
function gable(m: M, x0: number, x1: number, y0: number, y1: number, ze: number, zr: number, ov: number) {
  const xc = (x0 + x1) / 2, a = x0 - ov, b = x1 + ov, drop = (ov * (zr - ze)) / (xc - x0), z = ze - drop
  face(m.roof, [[a, y0, z], [a, y1, z], [xc, y1, zr], [xc, y0, zr]], [-1, 0, 2])
  face(m.roof, [[b, y0, z], [xc, y0, zr], [xc, y1, zr], [b, y1, z]], [1, 0, 2])
  face(m.roof, [[a, y0, z], [xc, y0, zr], [b, y0, z]], [0, 0, -1])
  face(m.roof, [[a, y1, z], [b, y1, z], [xc, y1, zr]], [0, 0, -1])
}
/** A window (or door) on a wall facing n (axis-aligned), centred at u along the wall, arched head in detail. */
function opening(m: M, det: boolean, axis: 'x' | 'y', at: number, out: number, u: number, w: number, z0: number, z1: number, arch: boolean, part: Part = m.glass) {
  const d = out * 0.06
  const P = (s: number, z: number, e = 0): V3 => (axis === 'y' ? [u + s, at + d + out * e, z] : [at + d + out * e, u + s, z])
  const n: V3 = axis === 'y' ? [0, out, 0] : [out, 0, 0]
  const r = w / 2, spring = arch && det ? z1 - r : z1
  face(part, [P(-r, z0), P(r, z0), P(r, spring), P(-r, spring)], n)
  if (arch && det) {
    const k = 6
    for (let i = 0; i < k; i++) {
      const a0 = (Math.PI * i) / k, a1 = (Math.PI * (i + 1)) / k
      face(part, [P(0, spring), P(r * Math.cos(a0), spring + r * Math.sin(a0)), P(r * Math.cos(a1), spring + r * Math.sin(a1))], n)
    }
  }
  if (det) {
    // cream surround: sill and keystone / lintel
    face(m.trim, [P(-r - 0.25, z0 - 0.3, 0.02), P(r + 0.25, z0 - 0.3, 0.02), P(r + 0.25, z0, 0.02), P(-r - 0.25, z0, 0.02)], n)
    face(m.trim, [P(-0.25, z1 - 0.05, 0.02), P(0.25, z1 - 0.05, 0.02), P(0.3, z1 + 0.45, 0.02), P(-0.3, z1 + 0.45, 0.02)], n)
  }
}

function build(det: boolean): M {
  const m: M = { stone: new Part(), trim: new Part(), roof: new Part(), glass: new Part(), dark: new Part() }

  // ---- nave: stone walls to the cornice, a cream cornice, an attic set back, the roof
  walls(m.stone, rect(X0, X1, Y0, Y1), 0, CORNICE)
  box(m.trim, X0 - 0.35, X1 + 0.35, Y0 - 0.35, Y1 + 0.35, CORNICE, CORNICE + 0.6)
  const A = rect(X0 + INSET, X1 - INSET, Y0 + INSET, Y1 - INSET)
  walls(m.stone, A, CORNICE + 0.6, EAVE)
  walls(m.trim, rect(X0 + INSET - 0.3, X1 - INSET + 0.3, Y0 + INSET - 0.3, Y1 - INSET + 0.3), EAVE - 0.5, EAVE)
  cap(m.trim, rect(X0 + INSET - 0.3, X1 - INSET + 0.3, Y0 + INSET - 0.3, Y1 - INSET + 0.3), EAVE - 0.5, false)
  gable(m, X0 + INSET, X1 - INSET, Y0 + INSET - 0.3, Y1 - INSET + 0.3, EAVE, RIDGE, 0.3)
  // gable ends (front and back), stone with a cream raking edge
  for (const [y, s] of [[Y0 + INSET, -1], [Y1 - INSET, 1]] as const) {
    face(m.stone, [[X0 + INSET, y, EAVE], [X1 - INSET, y, EAVE], [XC, y, RIDGE]], [0, s, 0])
  }
  // a water table at the base
  walls(m.trim, rect(X0 - 0.12, X1 + 0.12, Y0 - 0.12, Y1 + 0.12), 0, 0.7)

  // ---- side windows: round-headed on the ground storey, small squares in the attic
  for (const [x, out] of [[X0, -1], [X1, 1]] as const) {
    for (let y = -9; y <= 23; y += 4.6) {
      opening(m, det, 'x', x, out, y, 2.0, 3.2, 7.8, true)
      if (det) opening(m, det, 'x', x, out, y, 1.4, 8.9, 10.6, false)
    }
  }
  // the front wall each side of the portico
  for (const u of [-8, 10]) opening(m, det, 'y', Y0, -1, u, 1.8, 1.8, 5.6, true)
  if (det) for (const u of [-8, 10]) opening(m, det, 'y', Y0, -1, u, 1.5, 6.9, 8.7, false)
  // the chancel end
  opening(m, det, 'y', Y1, 1, XC, 3.0, 4, 11, true)

  // ---- portico
  // the steps: the floor stands about 1.5 m over the lowest ground, at the back corner
  box(m.trim, PX0 - 0.8, PX1 + 0.8, PY0 - 1.6, Y0, 0, 1.6)
  box(m.trim, PX0 - 0.4, PX1 + 0.4, PY0 - 0.9, Y0, 1.6, 2.0)
  const cols = 4, cx0 = PX0 + 1.9, cx1 = PX1 - 1.9
  for (let i = 0; i < cols; i++) {
    const x = cx0 + ((cx1 - cx0) * i) / (cols - 1)
    prism(m.trim, ngon(x, PY0 + 0.6, 0.55, det ? 12 : 8), 2.0, COL)
    if (det) box(m.trim, x - 0.7, x + 0.7, PY0 - 0.1, PY0 + 1.3, COL - 0.4, COL)
  }
  for (const x of [PX0 + 0.5, PX1 - 0.5]) box(m.trim, x - 0.5, x + 0.5, PY0 + 0.1, PY0 + 1.1, 2.0, COL)
  // the entablature and pediment
  box(m.trim, PX0 - 0.3, PX1 + 0.3, PY0 - 0.2, Y0, COL, ENT)
  const pc = (PX0 + PX1) / 2
  face(m.trim, [[PX0 - 0.3, PY0 - 0.2, ENT], [PX1 + 0.3, PY0 - 0.2, ENT], [pc, PY0 - 0.2, PED]], [0, -1, 0])
  face(m.roof, [[PX0 - 0.6, PY0 - 0.5, ENT - 0.1], [pc, PY0 - 0.5, PED + 0.25], [pc, Y0, PED + 0.25], [PX0 - 0.6, Y0, ENT - 0.1]], [-1, 0, 2])
  face(m.roof, [[PX1 + 0.6, PY0 - 0.5, ENT - 0.1], [PX1 + 0.6, Y0, ENT - 0.1], [pc, Y0, PED + 0.25], [pc, PY0 - 0.5, PED + 0.25]], [1, 0, 2])
  face(m.trim, [[PX0 - 0.6, PY0 - 0.5, ENT - 0.1], [PX1 + 0.6, PY0 - 0.5, ENT - 0.1], [pc, PY0 - 0.5, PED + 0.25]], [0, -1, 0.01])
  if (det) {
    // tympanum set back with a stone face, the cornice line under it
    face(m.stone, [[PX0 + 0.6, PY0 - 0.25, ENT + 0.35], [PX1 - 0.6, PY0 - 0.25, ENT + 0.35], [pc, PY0 - 0.25, PED - 0.55]], [0, -1, 0])
    box(m.trim, PX0 - 0.45, PX1 + 0.45, PY0 - 0.35, PY0 + 0.2, ENT - 0.4, ENT)
  }
  // the door and windows under the portico
  opening(m, det, 'y', Y0, -1, pc, 2.4, 2.0, 6.0, true, m.dark)
  face(m.glass, [[pc - 0.9, Y0 - 0.08, 2.0], [pc + 0.9, Y0 - 0.08, 2.0], [pc + 0.9, Y0 - 0.08, 4.6], [pc - 0.9, Y0 - 0.08, 4.6]], [0, -1, 0])
  for (const u of [pc - 4, pc + 4]) {
    opening(m, det, 'y', Y0, -1, u, 1.4, 2.6, 4.8, false)
    opening(m, det, 'y', Y0, -1, u, 1.4, 6.6, 8.6, false)
  }

  // ---- tower: stone shaft, rising out of the roof
  const T = rect(TX - TW, TX + TW, TY - TW, TY + TW)
  walls(m.stone, T, EAVE - 1, STONE - 0.6)
  box(m.trim, TX - TW - 0.3, TX + TW + 0.3, TY - TW - 0.3, TY + TW + 0.3, STONE - 0.6, STONE)
  // clock faces
  for (const [nx, ny] of [[0, -1], [0, 1], [-1, 0], [1, 0]] as const) {
    const cz = STONE - 2.6, r = 1.1, P: V3[] = []
    for (let i = 0; i < (det ? 12 : 6); i++) {
      const a = (i / (det ? 12 : 6)) * Math.PI * 2, s = r * Math.cos(a), z = cz + r * Math.sin(a)
      P.push(ny ? [TX + s, TY + ny * (TW + 0.05), z] : [TX + nx * (TW + 0.05), TY + s, z])
    }
    face(m.trim, P, [nx, ny, 0])
    if (det) {
      // a pair of hands
      const o = (TW + 0.08)
      const q = (s: number, z: number): V3 => (ny ? [TX + s, TY + ny * o, z] : [TX + nx * o, TY + s, z])
      face(m.dark, [q(-0.05, cz), q(0.05, cz), q(0.05, cz + 0.8), q(-0.05, cz + 0.8)], [nx, ny, 0])
      face(m.dark, [q(0, cz - 0.05), q(0.6, cz - 0.05), q(0.6, cz + 0.05), q(0, cz + 0.05)], [nx, ny, 0])
    }
  }
  if (det) {
    // quoins on the tower corners above the roof
    for (const [cx, cy] of [[TX - TW, TY - TW], [TX + TW, TY - TW], [TX + TW, TY + TW], [TX - TW, TY + TW]]) {
      for (let z = EAVE + 4; z < STONE - 1; z += 1.2) {
        const sx = cx < TX ? 1 : -1, sy = cy < TY ? 1 : -1, w = (Math.round(z / 1.2) % 2) ? 0.9 : 0.55
        box(m.trim, Math.min(cx - sx * 0.04, cx + sx * w), Math.max(cx - sx * 0.04, cx + sx * w), Math.min(cy - sy * 0.04, cy + sy * w), Math.max(cy - sy * 0.04, cy + sy * w), z, z + 0.55)
      }
    }
  }

  // ---- belfry stage: cream, pilasters at the corners, an arched louvre each side
  const B = 3.0, BZ1 = 30
  box(m.trim, TX - B, TX + B, TY - B, TY + B, STONE, BZ1 - 0.6)
  box(m.trim, TX - B - 0.35, TX + B + 0.35, TY - B - 0.35, TY + B + 0.35, BZ1 - 0.6, BZ1)
  for (const [nx, ny] of [[0, -1], [0, 1], [-1, 0], [1, 0]] as const) {
    const at = ny ? TY + ny * B : TX + nx * B
    opening(m, det, ny ? 'y' : 'x', at, ny || nx, ny ? TX : TY, 1.6, STONE + 1.5, BZ1 - 1.6, true, m.dark)
    if (det) for (const s of [-1, 1]) {
      const u = (ny ? TX : TY) + s * (B - 0.35)
      if (ny) box(m.trim, u - 0.35, u + 0.35, at + (ny < 0 ? -0.25 : 0), at + (ny < 0 ? 0 : 0.25), STONE + 0.3, BZ1 - 0.6)
      else box(m.trim, at + (nx < 0 ? -0.25 : 0), at + (nx < 0 ? 0 : 0.25), u - 0.35, u + 0.35, STONE + 0.3, BZ1 - 0.6)
    }
  }

  // ---- urn stage
  const U = 2.3, UZ1 = 33
  box(m.trim, TX - U, TX + U, TY - U, TY + U, BZ1, UZ1 - 0.4)
  box(m.trim, TX - U - 0.25, TX + U + 0.25, TY - U - 0.25, TY + U + 0.25, UZ1 - 0.4, UZ1)
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const ux = TX + sx * (B - 0.2), uy = TY + sy * (B - 0.2)
    if (det) {
      prism(m.trim, ngon(ux, uy, 0.25, 6), BZ1, BZ1 + 0.4)
      prism(m.trim, ngon(ux, uy, 0.35, 6), BZ1 + 0.4, BZ1 + 1.0)
      pyramid(m.trim, ngon(ux, uy, 0.35, 6), BZ1 + 1.0, [ux, uy, BZ1 + 1.7])
    } else box(m.trim, ux - 0.3, ux + 0.3, uy - 0.3, uy + 0.3, BZ1, BZ1 + 1.4)
  }

  // ---- lantern: octagonal, with arched openings and a cornice
  const LR = 2.0, LZ1 = 38.5, rot = Math.PI / 8
  const L = ngon(TX, TY, LR, 8, rot)
  prism(m.trim, L, UZ1, LZ1 - 0.5, false)
  prism(m.trim, ngon(TX, TY, LR + 0.3, 8, rot), LZ1 - 0.5, LZ1)
  if (det) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + rot + Math.PI / 8, nx = Math.cos(a), ny = Math.sin(a), ap = LR * Math.cos(Math.PI / 8) + 0.04
      const tx = -ny, ty = nx, c = (s: number, z: number): V3 => [TX + nx * ap + tx * s, TY + ny * ap + ty * s, z]
      face(m.dark, [c(-0.4, UZ1 + 0.8), c(0.4, UZ1 + 0.8), c(0.4, LZ1 - 1.6), c(0, LZ1 - 1.2), c(-0.4, LZ1 - 1.6)], [nx, ny, 0])
    }
  }

  // ---- spire
  const S = ngon(TX, TY, 1.75, 8, rot)
  prism(m.trim, S, LZ1, LZ1 + 0.6, false)
  pyramid(m.trim, S, LZ1 + 0.6, [TX, TY, TOP - 0.6])
  prism(m.trim, ngon(TX, TY, 0.06, 4), TOP - 0.6, TOP)

  return m
}

const MAXH = TOP
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.stone, material: finish('basalt-grey', 0x7d7e7a) },
    { part: m.trim, material: finish('trim-cream', 0xe6dfcc) },
    { part: m.roof, material: finish('roof-grey', 0x8f908c) },
    { part: m.glass, material: PALETTE.window },
    { part: m.dark, material: finish('louvre-dark', 0x4a4844) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Central Union Church', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
