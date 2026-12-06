/**
 * Waikīkī War Memorial Natatorium, Kalākaua Avenue, Honolulu (Lewis P.
 * Hobart, 1927; a memorial to the people of Hawaiʻi who served in the First
 * World War; NRHP 80001282) — original procedural geometry, CC0-1.0, no
 * textures.
 * bun generators/hnl-waikiki-natatorium.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 347: model +y runs along
 * the pool's long side, about NNW; +x faces the street (Kalākaua Avenue,
 * ENE). Anchor = the centroid of the OSM area way/1111853143,
 * -157.8222433, 21.2645118, roughly the middle of the pool.
 *
 * What makes it recognisable: a long, low, cream Beaux-Arts bleacher
 * building on the street, its face an arcade of deep green-glazed arches between
 * urn-topped piers, broken in the middle by the monumental entrance arch
 * that rises well above it with its attic, a cartouche and two eagles; on
 * the sea side the stepped concrete bleachers fall to a narrow deck, and a
 * plain concrete wall-and-deck ring encloses the 100 m saltwater pool out
 * in the sea.
 *
 * Evidence
 * - OSM: area way/1111853143 (the whole memorial), pool way/277781251
 *   (natural=water, disused swimming pool), the two bleacher buildings
 *   way/277781253 and way/277781258, the outer retaining wall
 *   way/1111853151.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 0.5 m grid, read in
 *   the model frame with tools/lidar_frame.py. Above ground_min (about the
 *   water): deck ring 1.6 m, about 7 m wide on the sea sides, 4.5 m on the
 *   bleacher side; the outer parapet 2.3-2.5 m; the pool x -33..3.5,
 *   y -53..50; the bleachers rising from 1.8 m at x 8 to 6.7 m at x 18.8;
 *   the street parapet 7.7-7.9 m, its face at x 19.8; the street 1.4 m;
 *   the arch block x 16.5..20.6, y -6..2, its crest 12.1-12.8 m; urn tops
 *   9.1-9.3 m on the piers at y 49, 41, 19, 12, 5, -8, -16 and -51; the
 *   building ends at y 49.5 and -53; an open court x 8..16.5 behind the
 *   arch at street level.
 * - Published: pool 100 m by 40 m (Wikipedia, NRHP form).
 * - Estimated from the photos against those heights: the arch opening
 *   4.4 m wide, springing at 6.0 m, crown 8.2 m; attic cornice 10.2-10.8 m,
 *   attic to 11.5 m, cartouche and eagles to 12.9 m; the arcade of 8 + 7
 *   recessed arches 3.0-3.2 m wide, 1.1 m deep, springing 4.75 m, crown
 *   6.25-6.35 m, 4.2-4.6 m apart, glazed in green; flagpoles about 11 m
 *   over the coping; three tall windows beside each side of the arch block.
 * - Colours from the photos: cream render, darker cream in the arch
 *   recesses, green window grilles, weathered grey concrete deck, a dark
 *   stained sea wall, black iron gates.
 *
 * Photos (all evidence):
 *  - Bleachers--Waikiki Natatorium War Memorial near Kaimana Beach-sunny.jpg,
 *    Waikiki Natatorium, CC BY 2.0 (bleachers and arch from the pool)
 *    https://commons.wikimedia.org/wiki/File:Bleachers--Waikiki_Natatorium_War_Memorial_near_Kaimana_Beach-sunny.jpg
 *  - Waikiki Natatorium War Memorial, Kalakaua Avenue, Waikiki, Honolulu,
 *    HI - 52268212556.jpg and 52267247057.jpg, w_lemay, CC BY-SA 2.0
 *    (the street front)
 *    https://commons.wikimedia.org/wiki/File:Waikiki_Natatorium_War_Memorial,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52268212556.jpg
 *  - War Memorial Natatorium 3.jpg, Gerald Watanabe, CC BY-SA 4.0 (from
 *    the sea to the south)
 *    https://commons.wikimedia.org/wiki/File:War_Memorial_Natatorium_3.jpg
 *  - War Memorial Natatorium 2.jpg, Gerald Watanabe, CC BY-SA 4.0 (the arch)
 *    https://commons.wikimedia.org/wiki/File:War_Memorial_Natatorium_2.jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0. The drawn terrain (Mapterhorn z15) is a gentle ramp from
 * the sea up to the street, about 1.1 m across the footprint, so y = 0
 * lands near the water at the outer west wall. The deck ring and the sea
 * walls are solid down to y = 0 — they stand in the sea on their own; the
 * water is not modelled (the map draws it).
 *
 * Low model: deck ring with its stained sea wall and parapet, both
 * bleacher sections as real steps, end walls, the street wall with its
 * recessed arcade, green glazing, piers, pavilions and urns, the arch block with its
 * opening, gate, attic, cartouche and eagles, the court floor.
 * Detail model adds: cornices, the inscription panel, pilasters and
 * medallions on the arch block, window mullions, gate bars, bleacher
 * stair rails, the deck edge kerb, arcade mullions and transoms, the tall
 * flagpoles on the street face.
 *
 * Left out: the fences and signs, light poles, the beach and the pool water.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { lathe } from './chi-aon-center'

const ID = 'hnl-waikiki-natatorium'
const ANCHOR: [number, number] = [21.2645118, -157.8222433]
const BEARING = 347

const DECK = 1.6, STREET = 1.4
const PX0 = -33, PX1 = 3.5, PY0 = -53, PY1 = 50 // pool water
const OX0 = -40.5, OY0 = -61, OY1 = 57.5 // outer edges of the deck ring
const BX0 = 8.2, BX1 = 18.8, FX = 19.8 // bleachers foot, top, street face
const TOP = 6.7, PAR = 7.7
const NY0 = 5.6, NY1 = 49.5, SY0 = -53, SY1 = -9.6 // bleacher sections
const AXF = 20.6, AXB = 16.5, AYC = -2, AYA = -6, AYB = 2 // arch block
const AW = 2.2, AS = 6.0, AT = 10.8

type M = { cream: Part; shade: Part; deck: Part; stain: Part; glass: Part; iron: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** Box; skip is a string of faces to leave out: b(ottom) t(op) w e s n. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** An arch-headed panel on a plane x = const facing +x (or -x with dir -1). */
function archPanel(p: Part, x: number, yc: number, w: number, z0: number, zs: number, seg: number, dir = 1) {
  const r = w / 2, pts: V3[] = [[x, yc + r, z0]]
  for (let i = 0; i <= seg; i++) {
    const a = (Math.PI * i) / seg
    pts.push([x, yc + r * Math.cos(a), zs + r * Math.sin(a)])
  }
  pts.push([x, yc - r, z0])
  face(p, pts, [dir, 0, 0])
}
function urn(p: Part, x: number, y: number, z: number, seg: number, k = 1.2) {
  box(p, x - 0.32 * k, x + 0.32 * k, y - 0.32 * k, y + 0.32 * k, z, z + 0.25 * k)
  const prof: [number, number][] = [[0.22, 0.25], [0.14, 0.35], [0.3, 0.6], [0.4, 0.8], [0.3, 1.0], [0.34, 1.04], [0.12, 1.15], [0.01, 1.25]]
  lathe(p, x, y, prof.map(([r, h]) => [r * k, z + h * k] as [number, number]), seg)
}

function build(det: boolean): M {
  const m: M = { cream: new Part(), shade: new Part(), deck: new Part(), stain: new Part(), glass: new Part(), iron: new Part() }
  const useg = det ? 10 : 6, aseg = det ? 10 : 5

  // ---- deck ring: a stained sea wall to 0.9 m, the deck slab to 1.6 m
  const ring: [number, number, number, number][] = [
    [OX0, PX0, OY0, OY1], // west
    [PX0, FX, PY1, OY1], // north
    [PX0, FX, OY0, PY0], // south
    [PX1, BX0, PY0, PY1], // bleacher side
  ]
  for (const [x0, x1, y0, y1] of ring) {
    box(m.stain, x0, x1, y0, y1, 0, 0.9, 'bt')
    box(m.deck, x0, x1, y0, y1, 0.9, DECK)
  }
  // outer parapet on the three sea sides
  box(m.deck, OX0, OX0 + 0.8, OY0, OY1, DECK, 2.4)
  box(m.deck, OX0, 14, OY1 - 0.8, OY1, DECK, 2.4)
  box(m.deck, OX0, 14, OY0, OY0 + 0.8, DECK, 2.4)
  if (det) {
    // a low kerb round the pool edge
    box(m.deck, PX0 - 0.3, PX0, PY0, PY1, DECK, 1.8, 'b')
    box(m.deck, PX1, PX1 + 0.3, PY0, PY1, DECK, 1.8, 'b')
    box(m.deck, PX0, PX1, PY1, PY1 + 0.3, DECK, 1.8, 'b')
    box(m.deck, PX0, PX1, PY0 - 0.3, PY0, DECK, 1.8, 'b')
  }
  // the court behind the arch, at street level, and the passage floor
  box(m.deck, BX0, AXB, SY1, NY0, 0, STREET, 'b')
  box(m.deck, AXB, AXF, AYC - AW, AYC + AW, 0, STREET, 'b')

  // ---- the two bleacher sections
  const N = 10, T = (BX1 - BX0) / N, R = (TOP - DECK) / N
  for (const [y0, y1] of [[NY0, NY1], [SY0, SY1]]) {
    for (let k = 0; k < N; k++) {
      const x = BX0 + k * T, za = DECK + k * R, zb = za + R
      face(m.shade, [[x, y0, za], [x, y1, za], [x, y1, zb], [x, y0, zb]], [-1, 0, 0])
      face(m.cream, [[x, y0, zb], [x + T, y0, zb], [x + T, y1, zb], [x, y1, zb]], [0, 0, 1])
    }
    // the street wall with its parapet walk
    box(m.cream, BX1, FX, y0, y1, 0, PAR, 'bwsne')
    face(m.cream, [[BX1, y0, TOP], [BX1, y1, TOP], [BX1, y1, PAR], [BX1, y0, PAR]], [-1, 0, 0])
    // end walls with a sloping top
    for (const [ya, yb, dn] of [[y0 - 0.4, y0 + 0.06, -1], [y1 - 0.06, y1 + 0.4, 1]] as const) { // inner faces 0.06 into the stand, off the deck and court faces
      const prof: [number, number][] = [[BX0 - 0.4, 0], [FX, 0], [FX, PAR + 0.1], [BX1, PAR + 0.1], [BX0 - 0.4, DECK + 0.9]]
      const P = (y: number) => prof.map(([x, z]) => [x, y, z] as V3)
      face(m.cream, P(dn > 0 ? yb : ya), [0, dn, 0])
      face(m.cream, P(dn > 0 ? ya : yb), [0, -dn, 0])
      for (let i = 1; i < prof.length; i++) {
        const [xa, za] = prof[i], [xb2, zb2] = prof[(i + 1) % prof.length]
        const nx = -(zb2 - za), nz = xb2 - xa
        face(m.cream, [[xa, ya, za], [xb2, ya, zb2], [xb2, yb, zb2], [xa, yb, za]], [nx, 0, nz].map((v) => -v) as V3)
      }
    }
    // cornice on the street face
    box(m.cream, FX, FX + 0.2, y0, y1, PAR - 0.45, PAR - 0.15, 'b')
    if (det) box(m.cream, FX, FX + 0.12, y0, y1, STREET, STREET + 0.5, 'bt')
  }
  if (det) {
    // stair handrails up the court walls and the end walls
    for (const y of [NY0 + 0.6, SY1 - 0.6, NY1 - 0.6, SY0 + 0.6]) {
      const A: V3 = [BX0 + 0.3, y, DECK + 0.9], B: V3 = [BX1 - 0.2, y, TOP + 0.9]
      face(m.iron, [A, B, [B[0], y, B[2] + 0.06], [A[0], y, A[2] + 0.06]], [0, 1, 0])
      face(m.iron, [A, B, [B[0], y, B[2] + 0.06], [A[0], y, A[2] + 0.06]], [0, -1, 0])
    }
  }

  // ---- the street face: an arcade of deep arches between plain piers,
  // tall windows by the arch block, projecting piers and pavilions, urns
  const fx = FX + 0.07, ZS = 4.75, D = 1.1
  const tallWins = (ya: number) => {
    for (let i = 0; i < 3; i++) {
      const y = ya + 0.9 + i * 1.6
      face(m.glass, [[fx, y, 2.6], [fx, y + 0.9, 2.6], [fx, y + 0.9, 6.3], [fx, y, 6.3]], [1, 0, 0])
      if (det) for (const z of [3.5, 4.5, 5.5]) box(m.cream, fx, fx + 0.06, y, y + 0.9, z, z + 0.06, 'bw')
    }
  }
  /** One recessed arch: spandrel, reveals, soffit, a shaded back wall glazed in green. */
  const recess = (yc: number, w: number) => {
    const r = w / 2, xb = FX - D
    face(m.cream, [[FX, yc - r, 0], [FX, yc + r, 0], [FX, yc + r, STREET], [FX, yc - r, STREET]], [1, 0, 0])
    face(m.shade, [[xb, yc - r, STREET], [FX, yc - r, STREET], [FX, yc + r, STREET], [xb, yc + r, STREET]], [0, 0, 1])
    for (const s of [-1, 1]) face(m.shade, [[xb, yc + s * r, STREET], [FX, yc + s * r, STREET], [FX, yc + s * r, ZS], [xb, yc + s * r, ZS]], [0, -s, 0])
    for (let i = 0; i < aseg; i++) {
      const a0 = (Math.PI * i) / aseg, a1 = (Math.PI * (i + 1)) / aseg
      const ya = yc + r * Math.cos(a0), za = ZS + r * Math.sin(a0), yb = yc + r * Math.cos(a1), zb = ZS + r * Math.sin(a1)
      face(m.cream, [[FX, ya, za], [FX, yb, zb], [FX, yb, PAR], [FX, ya, PAR]], [1, 0, 0])
      face(m.shade, [[xb, ya, za], [FX, ya, za], [FX, yb, zb], [xb, yb, zb]], [0, yc - (ya + yb) / 2, ZS - (za + zb) / 2])
    }
    archPanel(m.shade, xb, yc, w, STREET, ZS, aseg)
    archPanel(m.glass, xb + 0.07, yc, w - 0.3, STREET + 0.15, ZS, aseg)
    if (det) {
      // mullions and a transom over the doors
      box(m.cream, xb + 0.07, xb + 0.13, yc - r + 0.15, yc + r - 0.15, 3.6, 3.68, 'bw')
      for (const dy of [-0.5, 0, 0.5]) box(m.cream, xb + 0.07, xb + 0.13, yc + dy * (w - 0.4) / 1.5 - 0.03, yc + dy * (w - 0.4) / 1.5 + 0.03, STREET + 0.15, ZS + (dy === 0 ? r - 0.2 : r * 0.8), 'bw')
    }
  }
  /** The street face of a section: plain wall with arches cut into it. */
  const facade = (y0: number, y1: number, a0: number, a1: number, n: number, w: number) => {
    const pitch = (a1 - a0) / n, cs: number[] = []
    for (let i = 0; i < n; i++) cs.push(a0 + pitch * (i + 0.5))
    let y = y0
    for (const c of [...cs, y1 + w / 2]) {
      const e = Math.min(c - w / 2, y1)
      if (e > y) face(m.cream, [[FX, y, 0], [FX, e, 0], [FX, e, PAR], [FX, y, PAR]], [1, 0, 0])
      y = c + w / 2
    }
    for (const c of cs) recess(c, w)
  }
  const pier = (yc: number, w: number, withUrn = true) => {
    box(m.cream, FX, FX + 0.35, yc - w / 2, yc + w / 2, 0, PAR + 0.3, 'bw')
    if (withUrn) urn(m.cream, FX - 0.5, yc, PAR + 0.3, useg)
  }
  // north section: 8 arches
  facade(NY0, NY1, 12.6, 46.2, 8, 3.0)
  tallWins(NY0)
  pier(12.1, 1.0)
  pier(21.0, 0.8)
  pier(42.0, 0.8)
  box(m.cream, FX, FX + 0.4, 46.2, NY1, 0, PAR + 0.3, 'bw')
  for (const y of [47.0, 48.4]) face(m.glass, [[FX + 0.47, y, 2.6], [FX + 0.47, y + 0.7, 2.6], [FX + 0.47, y + 0.7, 6.3], [FX + 0.47, y, 6.3]], [1, 0, 0])
  urn(m.cream, FX - 0.5, 48.6, PAR + 0.3, useg)
  // south section: 7 arches
  facade(SY0, SY1, -48.5, -16.6, 7, 3.2)
  tallWins(SY1 - 5.6)
  pier(-16.1, 1.0)
  box(m.cream, FX, FX + 0.4, SY0, -48.5, 0, PAR + 0.3, 'bw')
  for (const y of [-51.6, -50.2]) face(m.glass, [[FX + 0.47, y, 2.6], [FX + 0.47, y + 0.7, 2.6], [FX + 0.47, y + 0.7, 6.3], [FX + 0.47, y, 6.3]], [1, 0, 0])
  urn(m.cream, FX - 0.5, -51.0, PAR + 0.3, useg)
  if (det) {
    // the tall flagpoles bracketed to the street face
    for (const y of [12.1, 21.0, 42.0, -16.1, -32.5]) {
      box(m.iron, FX + 0.35, FX + 0.75, y - 0.2, y + 0.2, PAR - 1.6, PAR - 1.2, 'b')
      lathe(m.iron, FX + 0.55, y, [[0.1, PAR - 2.0], [0.07, PAR + 10.5], [0.12, PAR + 10.6], [0.01, PAR + 10.8]], 6)
    }
  }

  // ---- pylons flanking the arch block, with urns
  for (const [y0, y1] of [[AYB, NY0], [SY1, AYA]]) {
    box(m.cream, AXB + 0.5, AXF - 0.2, y0, y1, 0, 8.0)
    box(m.cream, AXB + 0.3, AXF, y0 - 0.1, y1 + 0.1, 7.6, 8.0, 'b')
    urn(m.cream, (AXB + AXF) / 2, (y0 + y1) / 2, 8.0, useg, 1.5)
    if (det) {
      // round medallion and a lamp bracket on the court side
      const yc = (y0 + y1) / 2
      const pts: V3[] = []
      for (let i = 0; i < 10; i++) { const a = (2 * Math.PI * i) / 10; pts.push([AXF - 0.18, yc + 0.5 * Math.cos(a), 6.6 + 0.5 * Math.sin(a)]) }
      face(m.shade, pts, [1, 0, 0])
      const pb: V3[] = pts.map(([, y, z]) => [AXB + 0.48, y, z])
      face(m.shade, pb, [-1, 0, 0])
    }
  }

  // ---- the arch block
  const yl = AYC - AW, yr = AYC + AW
  box(m.cream, AXB, AXF, AYA, yl, 0, AT, 'bn')
  box(m.cream, AXB, AXF, yr, AYB, 0, AT, 'bs')
  // inner faces of the piers below the springing
  face(m.cream, [[AXB, yl, STREET], [AXF, yl, STREET], [AXF, yl, AS], [AXB, yl, AS]], [0, 1, 0])
  face(m.cream, [[AXB, yr, STREET], [AXF, yr, STREET], [AXF, yr, AS], [AXB, yr, AS]], [0, -1, 0])
  // spandrels front and back, the soffit, the top
  const as = det ? 14 : 7
  for (let i = 0; i < as; i++) {
    const a0 = (Math.PI * i) / as, a1 = (Math.PI * (i + 1)) / as
    const y0 = AYC + AW * Math.cos(a0), z0 = AS + AW * Math.sin(a0)
    const y1 = AYC + AW * Math.cos(a1), z1 = AS + AW * Math.sin(a1)
    for (const [x, d] of [[AXF, 1], [AXB, -1]] as const) face(m.cream, [[x, y0, z0], [x, y1, z1], [x, y1, AT], [x, y0, AT]], [d, 0, 0])
    face(m.shade, [[AXB, y0, z0], [AXF, y0, z0], [AXF, y1, z1], [AXB, y1, z1]], [0, -(y0 + y1) / 2 + AYC, -((z0 + z1) / 2 - AS)])
  }
  face(m.cream, [[AXB, yl, AT], [AXF, yl, AT], [AXF, yr, AT], [AXB, yr, AT]], [0, 0, 1])
  // the gate in the opening, seen from both sides
  {
    const gx = (AXB + AXF) / 2
    for (const d of [1, -1]) archPanel(m.iron, gx + d * 0.01, AYC, 2 * AW, STREET, AS, as, d)
  }
  // cornice, attic, cartouche, eagles
  box(m.cream, AXB - 0.25, AXF + 0.25, AYA - 0.25, AYB + 0.25, AT - 0.6, AT, 'b')
  box(m.cream, AXB + 0.3, AXF - 0.3, AYA + 0.2, AYB - 0.2, AT, AT + 0.7, 'b')
  {
    // the cartouche: a block with a rounded top
    const y0 = AYC - 1.6, y1 = AYC + 1.6, z0 = AT + 0.7, x0 = AXB + 0.6, x1 = AXF - 0.6
    box(m.cream, x0, x1, y0, y1, z0, z0 + 0.9, 'bt')
    const n = det ? 8 : 4
    for (let i = 0; i < n; i++) {
      const a0 = (Math.PI * i) / n, a1 = (Math.PI * (i + 1)) / n
      const P = (a: number, x: number): V3 => [x, AYC + 1.6 * Math.cos(a), z0 + 0.9 + 0.7 * Math.sin(a)]
      face(m.cream, [P(a0, x0), P(a0, x1), P(a1, x1), P(a1, x0)], [0, Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2)])
      for (const [x, d] of [[x0, -1], [x1, 1]] as const) face(m.cream, [[x, AYC, z0 + 0.9], P(a0, x), P(a1, x)], [d, 0, 0])
    }
  }
  for (const s of [-1, 1]) {
    // an eagle: a body with its wings raised outward
    const yc = AYC + s * 2.75, z0 = AT + 0.7
    box(m.cream, AXB + 0.8, AXF - 0.8, yc - 0.6, yc + 0.6, z0, z0 + 0.9, 'b')
    const wy = yc + s * 0.6, wo = yc + s * 1.75
    const x0 = AXB + 0.6, x1 = AXF - 0.6
    const prof: [number, number][] = [[wy, z0 + 0.2], [wo, z0 + 1.55], [wy, z0 + 1.3]]
    for (const [x, d] of [[x0, -1], [x1, 1]] as const) face(m.cream, prof.map(([y, z]) => [x, y, z] as V3), [d, 0, 0])
    for (let i = 0; i < 3; i++) {
      const [ya, za] = prof[i], [yb, zb] = prof[(i + 1) % 3]
      const ny = -(zb - za) * s, nz = (yb - ya) * s
      face(m.cream, [[x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb]], [0, ny, nz])
    }
    lathe(m.cream, (AXB + AXF) / 2, yc - s * 0.15, [[0.4, z0 + 0.9], [0.32, z0 + 1.35], [0.01, z0 + 1.6]], det ? 8 : 5)
  }
  if (det) {
    // inscription panel, pilasters, keystone
    box(m.shade, AXF, AXF + 0.04, AYC - 2.2, AYC + 2.2, 9.0, 9.6, 'bw')
    box(m.shade, AXB - 0.04, AXB, AYC - 2.2, AYC + 2.2, 9.0, 9.6, 'be')
    for (const y of [AYA + 0.3, yl - 0.5, yr + 0.5, AYB - 0.3]) {
      box(m.cream, AXF, AXF + 0.18, y - 0.3, y + 0.3, STREET, AT - 0.6, 'bw')
      box(m.cream, AXB - 0.18, AXB, y - 0.3, y + 0.3, STREET, AT - 0.6, 'be')
    }
    box(m.cream, AXF, AXF + 0.2, AYC - 0.35, AYC + 0.35, AS + AW - 0.3, AS + AW + 0.6, 'bw')
    box(m.cream, AXB - 0.2, AXB, AYC - 0.35, AYC + 0.35, AS + AW - 0.3, AS + AW + 0.6, 'be')
    // gate bars, both sides
    const gx = (AXB + AXF) / 2
    for (let i = 1; i < 11; i++) {
      const y = yl + (2 * AW * i) / 11
      box(m.iron, gx - 0.06, gx + 0.06, y - 0.03, y + 0.03, STREET, AS + Math.sqrt(Math.max(0, AW * AW - (y - AYC) ** 2)) - 0.05, 'bt')
    }
  }
  return m
}

const MAXH = AT + 0.7 + 1.6
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.cream, material: finish('render-cream', 0xf9e1bd) },
    { part: m.shade, material: finish('render-shade', 0xd9b289) },
    { part: m.deck, material: finish('deck-concrete', 0xb2aa98) },
    { part: m.stain, material: finish('seawall-stain', 0x6d695f) },
    { part: m.glass, material: windowVariant(1, 0x4c6f58) },
    { part: m.iron, material: finish('gate-iron', 0x2c302f) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Waikīkī War Memorial Natatorium', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
