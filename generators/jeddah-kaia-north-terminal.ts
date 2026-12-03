/**
 * King Abdulaziz International Airport, Jeddah: the North Terminal — the
 * low sand-coloured hall with a row of arched glazed entrances and a
 * scalloped roof of hanging shells over a clerestory, procedural,
 * CC0-1.0, no textures.
 *
 *   bun generators/jeddah-kaia-north-terminal.ts
 *
 * Writes models/jeddah-kaia-north-terminal.glb (low) and .detail.glb.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 339.8 (the
 * airport grid; the outline's long sides run 69.8/249.8). Model +y
 * (339.8, NNW) is the landside, the kerb and car parks; -y the apron.
 * Anchor = centroid of OSM way/41399788: 39.1437932, 21.6875453.
 * y = 0 is the kerb; the site is flat (Mapterhorn here is only z12, a
 * surface model; see the Hajj Terminal's header).
 *
 * Identity (photos): a long, low, pale sand wall along the kerb with a
 * row of wide round-headed glazed entrances; above it a band of
 * clerestory glass under a deep roof edge that sags in a catenary between
 * sharp peaks, bay after bay, like a row of hanging shells.
 *
 * Evidence
 * - OSM: way/41399788 (KAIA Airport - North Terminal, aeroway=terminal,
 *   building=yes, no height or levels): a 245 x 119 m block with a 25 x
 *   25 m annex on the west end and a 26 x 13 m notch at the south-east
 *   corner. No jet bridges or building parts mapped. way/1471638875, the
 *   88 x 14 m block north-west of it across the kerb road, is a separate
 *   building and is not drawn or replaced.
 * - Photos (Wikimedia Commons, EVIDENCE): King_Abdulaziz_International_Airport_-_North_Terminal_1.jpg,
 *   _3.jpg and _4.jpg, Tahir mq, CC BY-SA 4.0 (the kerb front at night,
 *   from the car park: the arches, the wall, the clerestory and the
 *   scalloped roof edge; 3 is square-on); _2.jpg (inside: the arcade of
 *   round arches, flat ceilings).
 * - Numbers, photo-scaled against cars at the kerb (estimated): wall 8 m;
 *   the roof edge's peaks 13.2 m, its sags down to 8.5 m, fascia 1.0 m
 *   deep; nine roof bays (27.2 m) along the 245 m front and thirteen
 *   entrances (18.8 m centres, 14.4 m wide, springing at 1.8 m, crown
 *   4.6 m), from the count of bays and arches in photos 3 and 4.
 * - Colours: wall warm pale sand (night photos under sodium light; no
 *   daylight photo found), roof edge a darker sand-brown (it reads dark
 *   against the lit wall), glass slate.
 * Not evidenced: the airside facade, the ends and the roof seen from
 *   above. The roof is drawn as the kerb's scalloped profile carried
 *   straight through to the apron side, the airside face as the kerb's
 *   wall and clerestory without the arches, with a glazed ground-floor
 *   band. The south-east notch is not cut (the roof runs over it).
 * Doubts: every number is photo-scaled from night photos of one side; no
 *   licensed daylight or aerial photo of this terminal was found
 *   (Commons, Openverse; "KAAirport-NT.JPG" is the Hajj Terminal's
 *   interior, not this one). A plain model; it should be checked against
 *   a daylight photo when one turns up.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { walls, cap, type XY } from './clt-terminal'
import { writeModel, panelRow, box } from './la-lax-tom-bradley-terminal'

export const BEARING = 339.8
export const ANCHOR = { lng: 39.1437932, lat: 21.6875453 }

const X0 = -118.3, X1 = 126.4, YS = -60.4, YN = 58.4
const NB = 9, BW = (X1 - X0) / NB
const WALL = 8, PEAK = 13.2, LOW = 8.5, FASCIA = 1.0
const NA = 13, AW = 14.4, SPRING = 1.8, CROWN = 4.6

/** A flat convex polygon wound to face `n`. */
export function face(p: Part, pts: V3[], n: V3) {
  const a = pts[0], b = pts[1], c = pts[2]
  const g = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
  const q = g[0] * n[0] + g[1] * n[1] + g[2] * n[2] >= 0 ? pts : pts.slice().reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}

/** The roof's top at x: sharp peaks at the bay lines, a catenary sag between. */
const roofZ = (x: number) => {
  const u = ((x - X0) / BW) % 1
  const t = Math.min(Math.max(u, 0), 1)
  return PEAK - (PEAK - LOW) * Math.pow(Math.sin(Math.PI * t), 0.75)
}

export function build(detail: boolean) {
  const P = { roof: new Part(), wall: new Part(), win: new Part(), trim: new Part() }
  const nu = detail ? 14 : 6
  const xsamp: number[] = []
  for (let b = 0; b < NB; b++) for (let k = 0; k < nu; k++) xsamp.push(X0 + BW * (b + k / nu))
  xsamp.push(X1)
  // --- roof: hanging shells across the depth, smooth along each bay
  const nrm = (x: number): V3 => {
    const h = 0.05, dz = (roofZ(Math.min(X1, x + h)) - roofZ(Math.max(X0, x - h))) / (2 * h)
    const l = Math.hypot(dz, 1); return [-dz / l, 0, 1 / l]
  }
  for (let i = 0; i < xsamp.length - 1; i++) {
    const xa = xsamp[i], xb = xsamp[i + 1]
    // at a peak the slope flips: give each side its own normal there
    const za = roofZ(xa + 1e-6), zb = i === xsamp.length - 2 ? roofZ(X1 - 1e-6) : (Math.abs(((xb - X0) / BW) % 1) < 1e-6 ? PEAK : roofZ(xb))
    const na = nrm(xa + 0.06), nb = nrm(xb - 0.06)
    const A: V3 = [xa, YS - 1.5, za], B: V3 = [xb, YS - 1.5, zb], C: V3 = [xb, YN + 1.5, zb], D: V3 = [xa, YN + 1.5, za]
    P.roof.tri(A, B, C, undefined, undefined, undefined, [na, nb, nb])
    P.roof.tri(A, C, D, undefined, undefined, undefined, [na, nb, na])
    // the deep roof edge (fascia) on both long sides, its soffit back to the wall, and the wall below
    for (const [y, out] of [[YS - 1.5, -1], [YN + 1.5, 1]] as [number, number][]) {
      const yw = y - out * 1.5
      face(P.roof, [[xa, y, za - FASCIA], [xb, y, zb - FASCIA], [xb, y, zb], [xa, y, za]], [0, out, 0])
      face(P.roof, [[xa, y, za - FASCIA], [xb, y, zb - FASCIA], [xb, yw, zb - FASCIA], [xa, yw, za - FASCIA]], [0, 0, -1])
      face(P.wall, [[xa, yw, 0], [xb, yw, 0], [xb, yw, zb - FASCIA], [xa, yw, za - FASCIA]], [0, out, 0])
    }
  }
  // the ends: wall up to the roof profile
  for (const [x, out] of [[X0, -1], [X1, 1]] as [number, number][]) {
    const z = roofZ(out < 0 ? X0 + 1e-6 : X1 - 1e-6)
    face(P.wall, [[x, YS, 0], [x, YN, 0], [x, YN, z - FASCIA], [x, YS, z - FASCIA]], [out, 0, 0])
    face(P.roof, [[x, YS - 1.5, z - FASCIA], [x, YN + 1.5, z - FASCIA], [x, YN + 1.5, z], [x, YS - 1.5, z]], [out, 0, 0])
  }
  // --- the clerestory: glass from the wall top to the fascia, one panel a half-bay, piers at peaks and sags
  for (const [y, out] of [[YS, -1], [YN, 1]] as [number, number][]) {
    for (let b = 0; b < NB; b++) for (let h = 0; h < 2; h++) {
      const x0 = X0 + BW * (b + h / 2) + (h === 0 ? 1.0 : 0.5), x1 = X0 + BW * (b + (h + 1) / 2) - (h === 0 ? 0.5 : 1.0)
      const n = detail ? 6 : 3
      for (let k = 0; k < n; k++) {
        const xa = x0 + ((x1 - x0) * k) / n, xb = x0 + ((x1 - x0) * (k + 1)) / n
        const ta = roofZ(xa) - FASCIA - 0.25, tb = roofZ(xb) - FASCIA - 0.25
        if (ta < WALL + 0.4 && tb < WALL + 0.4) continue
        const yy = y + out * 0.06
        face(P.win, [[xa, yy, WALL + 0.2], [xb, yy, WALL + 0.2], [xb, yy, Math.max(WALL + 0.2, tb)], [xa, yy, Math.max(WALL + 0.2, ta)]], [0, out, 0])
      }
    }
    // a pale band at the wall top
    const yy = y + out * 0.1
    face(P.trim, [[X0, yy, WALL - 0.6], [X1, yy, WALL - 0.6], [X1, yy, WALL + 0.2], [X0, yy, WALL + 0.2]], [0, out, 0])
  }
  // --- the kerb front's arched entrances (landside, +y), glazed
  const arch = (xc: number, y: number, out: number) => {
    const half = AW / 2, rise = CROWN - SPRING
    const R = (half * half + rise * rise) / (2 * rise), zc = CROWN - R
    const seg = detail ? 12 : 6
    const pts: XY[] = [[xc + half, 0]]
    const a0 = Math.asin(half / R)
    for (let k = 0; k <= seg; k++) { const t = -a0 + (2 * a0 * k) / seg; pts.push([xc + R * Math.sin(-t), Math.max(SPRING, zc + R * Math.cos(t))]) }
    pts.push([xc - half, 0])
    // pts run right to left over the top; fan from the foot's middle
    const yy = y + out * 0.06, base: V3 = [xc, yy, 0]
    const P3 = (p: XY): V3 => [p[0], yy, p[1]]
    for (let k = 0; k < pts.length - 1; k++) {
      const A = P3(pts[k]), B = P3(pts[k + 1])
      face(P.win, [base, A, B], [0, out, 0])
    }
    if (detail) {
      // door leaves and the transom bar
      const d0 = xc - 3, d1 = xc + 3
      const q = (x0: number, x1: number, z0: number, z1: number, part: Part) => {
        face(part, [[x0, y + out * 0.1, z0], [x1, y + out * 0.1, z0], [x1, y + out * 0.1, z1], [x0, y + out * 0.1, z1]], [0, out, 0])
      }
      q(d0, d1, 0, 2.6, P.trim)
      q(xc - half + 0.3, xc + half - 0.3, SPRING - 0.1, SPRING + 0.1, P.trim)
    }
  }
  for (let k = 0; k < NA; k++) arch(X0 + (X1 - X0) * (k + 0.5) / NA, YN, 1)
  // --- airside: a glazed ground-floor band
  panelRow(P.win, [X1, YS], [X0, YS], 1.2, 5.6, { bay: detail ? 8 : 16, gap: 1.6, end: 3 })
  // --- the west annex (flat roof at the wall top)
  const annex: XY[] = [[-143.3, 22.3], [-118.3, 22.2], [-118.2, 47.2], [-143.2, 47.3]]
  const r = box(P.wall, P.trim, annex, 0, WALL)
  panelRow(P.win, r[3], r[0], 1.2, 5.6, { bay: 10, gap: 1.4, end: 2 })
  const out: Array<{ part: Part; material: MaterialSpec }> = [
    { part: P.roof, material: finish('jed-nt-roof', 0xc9b391) },
    { part: P.wall, material: { ...finish('jed-nt-wall', 0xe6d7bc), floodlight: (p, n) => (n[2] > 0.5 ? 0 : p[2] < WALL ? 0.55 : 0.2) } },
    { part: P.win, material: PALETTE.window },
    { part: P.trim, material: PALETTE.trim },
  ]
  return out
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: PEAK }
  await writeModel('jeddah-kaia-north-terminal.glb', 'KAIA North Terminal', build(false), { ...o, maxTris: 5000, maxBytes: 250_000 })
  await writeModel('jeddah-kaia-north-terminal.detail.glb', 'KAIA North Terminal', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
