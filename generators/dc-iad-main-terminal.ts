/**
 * Washington Dulles International Airport (IAD): the Main Terminal, Eero
 * Saarinen's 1962 hall under a concrete roof hung between two rows of
 * outward-leaning pylons, extended at both ends in 1996 to its full 32
 * bays, with the 1962 Saarinen control tower on its airside block —
 * procedural, CC0-1.0, no textures.
 *
 *   bun generators/dc-iad-main-terminal.ts
 *
 * Writes models/dc-iad-main-terminal.glb (low) and .detail.glb (finer roof
 * curve and scallops, the mullion grid of the glass walls, the pylon heads'
 * light slots, the tower's stacked cab rings). Also a small Dulles kit
 * (extruded sections, leaning pylons, glazed bays, writer) that
 * dc-iad-concourses-a-b and dc-iad-control-tower import; importing this file
 * builds nothing.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 0.6 (the
 * hall's long axis runs 90.6/270.6: x along the hall, +y to the landside).
 * Anchor = centroid of the OSM outline way/22739577 (-77.4477964,
 * 38.9528980).
 *
 * y = 0 is the lowest ground under the footprint: the apron south of the
 * tower block, 87.96 m NAVD88 (lidar ground). The landside departures plaza
 * stands on a fill 4.4 m higher (lidar ground 92.4, Mapterhorn agrees), so
 * the landside walls run down into it. Every height below is lidar above
 * that datum.
 *
 * Identity (photos): one long hall, 392 m by 66 m, under a roof that sags in
 * a catenary from a high landside eave (24.4 m) to a low middle (12.8) and
 * rises again to a lower airside eave (17.6); 32 tapered concrete pylons a
 * side, 12.2 m apart, leaning outward, their heads carrying the eave beams;
 * dark glass walls leaning out between them, each topped by a concrete
 * scallop where the roof soffit curves down to meet the glass; the roof's
 * ends overhang the glazed end walls by 7 m and show the sag in section.
 * Pale warm concrete; a near-white roof. On the airside, the 1962 tower: a
 * flared shaft carrying two crossed slab tiers, a dark glazed cab and a
 * white radome.
 *
 * Evidence
 * - OSM: way/22739577 (Main Terminal outline, levels 2, roof:shape
 *   skillion, roof:colour white); way/1286460034 (the roof, building:part);
 *   way/1061170694 (IAD Arrivals Entrances, the lower-level strip under the
 *   departures drive); 64 concrete pylon parts way/1286460035-098 (32 a
 *   side, 12.2 m apart, each mapped as its leaning plan: 1.1 m wide, 11 m
 *   deep); 48 glass parts way/1287516322-398 (the sloped skylights over the
 *   tunnel level on the apron); way/61120922 (the airside block under the
 *   tower) with the tower parts way/1112600051-055 (heights 47 to 58.8);
 *   way/61120913 (Z Gates, the low pier east of the tower block).
 * - Lidar: USGS 3DEP VA_NorthernVA_1_B22 (2022), 1 m grid, read in this
 *   frame: roof section (the same at every x from -190 to 190) eave lip 24.4
 *   at y 16-17, 22.9 at y 15, 21.1 at 12, 18.9 at 6, 16.7 at 0, 14.4 at -9,
 *   13.4 at -15, 12.8 at -24/-27 (lowest), 13.6 at -36, 15.0 at -42, airside
 *   lip 17.6 at y -49; roof ends x -195.5 and 196.3; pylon heads 24.6;
 *   departures plaza 4.4, hall floor 4.6-4.8; airside gallery roof 9.3
 *   (x -128..128) and 4.8; tower block roof 7.9, glass link 8.8, Z Gates 6.5;
 *   tower tiers 39.3 and 44.0, cab roof 52.8-53.6, radome top 59.8.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Dulles_Terminal_-_1.jpg, APK, CC BY-SA 4.0 (the landside front,
 *     panorama: pylons, scallops, glass, eave);
 *   2014-04-05-Washington-Dulles-International-Airport.jpg and
 *     2014-04-05-Washington-Dulles-International-Airport-Eero-Saarinen.jpg,
 *     Gunnar Klack, CC BY-SA 4.0 (the east end from the north-east: the roof
 *     section, the end overhang, the pylons' lean);
 *   Washington_Dulles_International_Airport.jpg, Joe Ravi, CC BY-SA 3.0
 *     (the landside from the north-east, above);
 *   Dulles_Airport_Terminal.jpg, JetBlastBWI, public domain (the same side);
 *   Airport_Washington_Dulles_03.jpg and _05.jpg, Burkhard Mücke,
 *     CC BY-SA 4.0 (the airside from the south: the scalloped airside eave
 *     and the tower);
 *   Dulles_Airport_tower_2008.jpg, Jérôme, CC BY-SA 3.0 (the tower);
 *   Washington_Dulles_International_Airport_at_Dusk.jpg, Joe Ravi,
 *     CC BY-SA 3.0 (night: the glass walls lit, the tower cab lit);
 *   Dulles_Terminal_-_5.jpg, APK, CC BY-SA 4.0 (inside: the glass walls
 *     lean outward).
 *   USGS NAIP for the plan and the roof colour.
 * - Published: 1962, Eero Saarinen and Associates; extended 1996 (SOM) to
 *   the original design's full length (Wikipedia, "Washington Dulles
 *   International Airport"). The model follows OSM and lidar: 392 m.
 *
 * Estimated: pylon sections (2.4 m wide at the base widening to 3.4 at the
 *   head, 3.0 m deep at the base to 5.6 at the head, rising 1.9 m through the
 *   eave; photos apk1 and Klack, against the 12.2 m bay), the eave lip
 *   sweeping up and out 0.9 m past the edge beam (Klack), the glass plane following the pylons' lean
 *   (photos and the interior view), the scallop sag (5.4 m landside, 4.8
 *   airside: the glass rises nearly to the eave at each pylon, from the
 *   landside panorama and Klack's end view), the end walls on the last pylon
 *   line, the tower shaft's flare (photos; lidar sees only the tiers), roof
 *   thickness 0.9 m with edge beams 2.4 m deep.
 * Left out: mobile lounges and buses parked at the airside (vehicles in the
 *   lidar), the departures drive's railings, the canopies on the arrivals
 *   curb, signage.
 * Doubts: the International Arrivals Building (way/61113895) adjoins the
 *   west end; it is a separate, low (5 m) building and is not drawn here.
 *   The outline's north strip y 34-57 is the arrivals curb (lidar ground);
 *   nothing is drawn there. The airside block's south parts are seen only
 *   from above.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { walls, cap, clean, area, triangulate, lathe, type XY } from './clt-terminal'
import { writeModel } from './la-lax-tom-bradley-terminal'

export type { XY }

// ---------------------------------------------------------------------------
// The Dulles kit

export const IAD = {
  /** Saarinen's pale warm concrete: pylons, beams, walls. */
  concrete: finish('iad-concrete', 0xcdc4b3),
  /** The roof's upper surface and flat roofs: near-white membrane (NAIP). */
  roof: finish('iad-roof', 0xe6e3dc),
  /** The glass walls: dark grey-green tinted glass, pulled light. */
  window: windowVariant(2, 0x4e5d66),
  /** Mullions, the tower cab's dark bands. */
  dark: finish('iad-dark', 0x4a4f54),
  /** Skylights and glass links: structural glass, stays dark at night. */
  glass: PALETTE.glass,
  /** The departures drive on its deck: grey paving. */
  paving: finish('iad-paving', 0xaeaea9),
}

export type Parts = { concrete: Part; roof: Part; win: Part; dark: Part; glass: Part; paving: Part }
export const newParts = (): Parts => ({ concrete: new Part(), roof: new Part(), win: new Part(), dark: new Part(), glass: new Part(), paving: new Part() })
export const materials = (P: Parts, m: Partial<Record<keyof Parts, MaterialSpec>> = {}) => [
  { part: P.concrete, material: m.concrete ?? IAD.concrete },
  { part: P.roof, material: m.roof ?? IAD.roof },
  { part: P.win, material: m.win ?? IAD.window },
  { part: P.dark, material: m.dark ?? IAD.dark },
  { part: P.glass, material: m.glass ?? IAD.glass },
  { part: P.paving, material: m.paving ?? IAD.paving },
]

/** A box: walls to `wall`, top to `top`, optional bottom. */
export function solid(wall: Part, top: Part | null, ring0: XY[], z0: number, z1: number, bottom = false) {
  const r = clean(ring0, 0.2)
  if (r.length < 3) return r
  walls(wall, r, z0, z1)
  if (top) cap(top, r, z1)
  if (bottom) cap(wall, r, z0, false)
  return r
}

/**
 * A section in the y-z plane extruded along x from x0 to x1: `prof` is a
 * closed polygon (y, z) counter-clockwise seen from +x. The side faces go
 * to `side(i)` (edge i, from prof[i] to prof[i+1]); the two end caps to
 * `ends`.
 */
export function extrudeX(prof: XY[], x0: number, x1: number, side: (i: number) => Part, ends: Part | null) {
  const n = prof.length
  for (let i = 0; i < n; i++) {
    const a = prof[i], b = prof[(i + 1) % n]
    side(i).quad([x1, a[0], a[1]], [x0, a[0], a[1]], [x0, b[0], b[1]], [x1, b[0], b[1]])
  }
  if (!ends) return
  const r = area(prof) > 0 ? prof : prof.slice().reverse()
  for (const [a, b, c] of triangulate(r)) {
    ends.tri([x1, r[a][0], r[a][1]], [x1, r[b][0], r[b][1]], [x1, r[c][0], r[c][1]])
    ends.tri([x0, r[a][0], r[a][1]], [x0, r[c][0], r[c][1]], [x0, r[b][0], r[b][1]])
  }
}

/** A flat polygon in a vertical plane x = x0, (y, z) points; facing +x or -x. */
export function wallX(p: Part, x0: number, poly: XY[], east: boolean) {
  const r = area(poly) > 0 ? poly : poly.slice().reverse()
  for (const [a, b, c] of triangulate(r)) {
    const A: V3 = [x0, r[a][0], r[a][1]], B: V3 = [x0, r[b][0], r[b][1]], C: V3 = [x0, r[c][0], r[c][1]]
    if (east) p.tri(A, B, C); else p.tri(A, C, B)
  }
}

/**
 * A tapered, leaning pylon: a quadrilateral section (wx along x, dy along
 * y) at the base, centred on (x, yb, zb), moving to (x, yt, zt) with its
 * head section, all faces out. Bevelled corners when `bevel` > 0.
 */
export function pylon(p: Part, x: number, yb: number, zb: number, yt: number, zt: number, base: [number, number], head: [number, number], bevel = 0) {
  const ring = (y: number, z: number, [wx, dy]: [number, number]): V3[] => {
    const hx = wx / 2, hy = dy / 2
    if (bevel <= 0) return [[x - hx, y - hy, z], [x + hx, y - hy, z], [x + hx, y + hy, z], [x - hx, y + hy, z]]
    const b = Math.min(bevel, hx * 0.45, hy * 0.45)
    return [[x - hx + b, y - hy, z], [x + hx - b, y - hy, z], [x + hx, y - hy + b, z], [x + hx, y + hy - b, z], [x + hx - b, y + hy, z], [x - hx + b, y + hy, z], [x - hx, y + hy - b, z], [x - hx, y - hy + b, z]]
  }
  const r0 = ring(yb, zb, base), r1 = ring(yt, zt, head)
  p.loft([r0, r1])
  p.cap(r1, true)
}

/** Vertical bars along a polyline of (x, y) at heights bottom(s)..top(s), `out` toward -side. */
export function bars(p: Part, a: V3, b: V3, top: (t: number) => number, n: number, w: number, n2: XY) {
  for (let i = 1; i < n; i++) {
    const t = i / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z0 = a[2], z1 = top(t)
    const ux = (b[0] - a[0]), uy = (b[1] - a[1]), L = Math.hypot(ux, uy) || 1, h = w / 2
    const ex = (ux / L) * h, ey = (uy / L) * h
    p.quad([x - ex + n2[0], y - ey + n2[1], z0], [x + ex + n2[0], y + ey + n2[1], z0], [x + ex + n2[0], y + ey + n2[1], z1], [x - ex + n2[0], y - ey + n2[1], z1])
  }
}

export { writeModel }

// ---------------------------------------------------------------------------
// The Main Terminal

export const ANCHOR = { lng: -77.4477964, lat: 38.952898 }
export const BEARING = 0.6

/** Roof top surface across the hall (y, z), from the lidar (airside lip to landside lip). */
const ROOF_TOP: XY[] = [[-46.6, 15.3], [-45, 15.2], [-42, 15.0], [-39, 14.2], [-36, 13.6], [-33, 13.3], [-30, 13.0], [-27, 12.85], [-24, 12.8], [-21, 12.9], [-18, 13.1], [-15, 13.4], [-12, 13.8], [-9, 14.4], [-6, 15.0], [-3, 15.8], [0, 16.7], [3, 17.7], [6, 18.9], [9, 20.0], [12, 21.1], [14, 22.2], [15.4, 23.1]]
const ROOF_T = 0.9
const X0 = -195.5, X1 = 196.3
/** Pylon x positions (OSM, both rows identical within 0.2 m). */
const PX = [-189.35, -177.15, -165.0, -152.75, -140.7, -128.45, -116.3, -104.15, -91.9, -79.8, -67.55, -55.4, -43.2, -30.95, -18.9, -6.65, 5.45, 17.6, 29.9, 41.95, 54.2, 66.35, 78.5, 90.7, 102.75, 115.0, 127.25, 139.4, 151.65, 163.75, 176.05, 188.2]

const roofZ = (y: number) => {
  const T = ROOF_TOP
  if (y <= T[0][0]) return T[0][1]
  for (let i = 0; i < T.length - 1; i++) if (y <= T[i + 1][0]) { const t = (y - T[i][0]) / (T[i + 1][0] - T[i][0]); return T[i][1] + (T[i + 1][1] - T[i][1]) * t }
  return T.at(-1)![1]
}

/** Landside: floor, pylon line from base (y, z) to head (y, z), eave beam. */
const L = { floor: 4.6, yb: 7.4, yt: 15.7, zt: 24.4, beamIn: 15.4, beamOut: 17.2, beamBot: 22.1, glassTop: 21.7, sag: 5.4, hood: 22.1 }
/** Airside. */
const S = { floor: 4.7, yb: -39.4, yt: -46.9, zt: 17.6, beamIn: -46.6, beamOut: -49.6, beamBot: 14.4, glassTop: 14.0, sag: 4.8, hood: 14.3 }
const glY = (side: typeof L, z: number) => side.yb + ((side.yt - side.yb) * (z - side.floor)) / (side.zt - side.floor)

function roof(P: Parts, detail: boolean) {
  // the slab: top surface (white) and soffit (concrete), with the edge beams
  const top = detail ? ROOF_TOP : ROOF_TOP.filter((_, i) => i % 2 === 0 || i === ROOF_TOP.length - 1)
  const prof: XY[] = [
    [S.beamOut, S.beamBot], [S.beamIn, S.beamBot], [S.beamIn, roofZ(S.beamIn) - ROOF_T],
    ...top.slice(1, -1).map(([y, z]) => [y, z - ROOF_T] as XY),
    [L.beamIn, roofZ(L.beamIn) - ROOF_T], [L.beamIn + 1.0, L.beamBot], [L.beamOut + 0.9, L.beamBot + 1.1], [L.beamOut + 0.9, L.zt + 0.7], [L.beamIn, L.zt], [L.beamIn, roofZ(L.beamIn)],
    ...top.slice(1, -1).reverse(),
    [S.beamIn, roofZ(S.beamIn)], [S.beamIn, S.zt], [S.beamOut, S.zt],
  ]
  // faces: the upper surface of the roof proper is the near-white membrane;
  // beams, soffit and ends are concrete
  const nTopStart = 3 + (top.length - 2) + 5
  extrudeX(prof, X0, X1, (i) => (i >= nTopStart && i < nTopStart + (top.length - 2) + 1 ? P.roof : P.concrete), P.concrete)
}

/** One side's pylons, glass bays, scallops and end posts. */
function side(P: Parts, s: typeof L, land: boolean, detail: boolean) {
  const sign = land ? 1 : -1
  // the pylons are what the photos show first: fat, tapering out to a deep head
  // that leans past the glass and rises through the eave (apk1, Klack)
  const depthB = land ? 3.0 : 2.6, depthT = land ? 5.6 : 4.6, rise = land ? 1.9 : 1.5
  for (const x of PX) {
    pylon(P.concrete, x, s.yb, s.floor, s.yt + sign * 0.2, s.zt + rise, [2.4, depthB], [3.4, depthT], detail ? 0.3 : 0)
    if (detail) {
      // the light slot where the pylon passes the roof edge: a bright gap on each side of the head
      const yc = s.yt + sign * 0.2, z0 = s.zt - 2.6, z1 = s.zt - 0.4
      for (const e of [-1, 1]) {
        const xx = x + e * 1.72, y0 = yc - 1.2, y1 = yc + 1.2
        if (e > 0) P.glass.quad([xx, y0, z0], [xx, y1, z0], [xx, y1, z1], [xx, y0, z1])
        else P.glass.quad([xx, y1, z0], [xx, y0, z0], [xx, y0, z1], [xx, y1, z1])
      }
    }
  }
  // glass bays between pylons
  const nu = detail ? 10 : 6
  for (let k = 0; k < PX.length - 1; k++) {
    const xa = PX[k] + 1.3, xb = PX[k + 1] - 1.3
    const zTop = (u: number) => s.glassTop - s.sag * Math.pow(Math.max(0, 1 - (2 * u - 1) ** 2), land ? 0.6 : 0.5)
    for (let i = 0; i < nu; i++) {
      const u0 = i / nu, u1 = (i + 1) / nu
      const xa0 = xa + (xb - xa) * u0, xa1 = xa + (xb - xa) * u1
      const z0 = zTop(u0), z1 = zTop(u1)
      const A: V3 = [xa0, glY(s, s.floor), s.floor], B: V3 = [xa1, glY(s, s.floor), s.floor]
      const C: V3 = [xa1, glY(s, z1), z1], D: V3 = [xa0, glY(s, z0), z0]
      const H1: V3 = [xa1, glY(s, s.hood), s.hood], H0: V3 = [xa0, glY(s, s.hood), s.hood]
      if (!land) { P.win.quad(A, B, C, D); P.concrete.quad(D, C, H1, H0) } else { P.win.quad(B, A, D, C); P.concrete.quad(C, D, H0, H1) }
    }
    if (detail) {
      // mullions: dark bars every ~2.4 m, a transom at door height
      const n = Math.round((xb - xa) / 2.4)
      for (let i = 1; i < n; i++) {
        const u = i / n, x = xa + (xb - xa) * u, zt = zTop(u)
        const o = sign * 0.1
        const q = (z: number, dx: number): V3 => [x + dx, glY(s, z) + o, z]
        if (!land) P.dark.quad(q(s.floor, -0.09), q(s.floor, 0.09), q(zt, 0.09), q(zt, -0.09))
        else P.dark.quad(q(s.floor, 0.09), q(s.floor, -0.09), q(zt, -0.09), q(zt, 0.09))
      }
      const zt0 = s.floor + 3.2, zt1 = s.floor + 3.5, o = sign * 0.1
      const q = (x: number, z: number): V3 => [x, glY(s, z) + o, z]
      if (!land) P.dark.quad(q(xa, zt0), q(xb, zt0), q(xb, zt1), q(xa, zt1))
      else P.dark.quad(q(xb, zt0), q(xa, zt0), q(xa, zt1), q(xb, zt1))
    }
  }
}

/** The glazed end walls under the roof's overhang, on the last pylon lines. */
function ends(P: Parts, detail: boolean) {
  const n = detail ? 12 : 6
  const under: XY[] = []
  for (let i = 0; i <= n; i++) { const y = glY(L, L.hood) - ((glY(L, L.hood) - glY(S, S.hood)) * i) / n; under.push([y, Math.min(roofZ(y) - ROOF_T, i === 0 ? L.hood : i === n ? S.hood : 99)]) }
  const poly: XY[] = [[glY(S, S.floor), S.floor], [glY(L, L.floor), L.floor], ...under]
  for (const [x, east] of [[PX.at(-1)! + 0.8, true], [PX[0] - 0.8, false]] as [number, boolean][]) {
    wallX(P.win, x, poly, east)
    if (detail) for (let k = 1; k < 14; k++) {
      const y = glY(S, S.floor) + ((glY(L, L.floor) - glY(S, S.floor)) * k) / 14, zt = roofZ(y) - ROOF_T - 0.05, dx = east ? 0.1 : -0.1
      if (east) P.dark.quad([x + dx, y - 0.09, S.floor], [x + dx, y + 0.09, S.floor], [x + dx, y + 0.09, zt], [x + dx, y - 0.09, zt])
      else P.dark.quad([x + dx, y + 0.09, S.floor], [x + dx, y - 0.09, S.floor], [x + dx, y - 0.09, zt], [x + dx, y + 0.09, zt])
    }
  }
}

/** Window bands along a->b (outside to the right of a->b for a ccw ring). */
export function band(p: Part, a: XY, b: XY, z0: number, z1: number, o: { bay?: number; gap?: number; out?: number } = {}) {
  const bay = o.bay ?? 12, gap = o.gap ?? 1.2, out = o.out ?? 0.06
  const Ln = Math.hypot(b[0] - a[0], b[1] - a[1]); if (Ln < 3) return
  const u: XY = [(b[0] - a[0]) / Ln, (b[1] - a[1]) / Ln], nn: XY = [u[1], -u[0]]
  const k = Math.max(1, Math.round((Ln - 1.6 + gap) / (bay + gap))), w = (Ln - 1.6 - (k - 1) * gap) / k
  for (let q = 0; q < k; q++) {
    const s0 = 0.8 + q * (w + gap), s1 = s0 + w
    const Pt = (s: number, z: number): V3 => [a[0] + u[0] * s + nn[0] * out, a[1] + u[1] * s + nn[1] * out, z]
    p.quad(Pt(s0, z0), Pt(s1, z0), Pt(s1, z1), Pt(s0, z1))
  }
}

const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** OSM way/61120922 (the airside block under the tower) in this frame. */
const TOWER_BLOCK: XY[] = [[-44.8, -122.1], [-44.3, -158.4], [-15.8, -158.4], [-15.8, -140.1], [15.9, -140.2], [15.9, -136.1], [30.7, -136.3], [30.7, -107.1], [18.1, -107.0], [18.0, -57.2], [-18.5, -57.1], [-18.7, -124.5], [-23.5, -124.4], [-23.5, -122.2]]
/** OSM way/61120913 (Z Gates). */
const ZGATES: XY[] = [[179.6, -105.5], [179.5, -120.0], [40.5, -119.4], [40.5, -118.2], [30.7, -118.2], [30.7, -106.6], [40.5, -106.5], [40.5, -105.4]]
/** The glass skylight parts on the apron (OSM way/1287516322-398), as drawn: tapered wedges. */
const SKYLIGHTS: XY[][] = [[[-143.3, -65.8], [-144.3, -65.8], [-146.4, -89.4], [-141.3, -89.4]], [[-137.1, -65.8], [-138.1, -65.8], [-140.2, -89.4], [-135.1, -89.4]], [[-131.0, -65.9], [-131.9, -65.9], [-134.0, -89.4], [-128.9, -89.4]], [[-124.9, -65.9], [-125.9, -65.9], [-128.0, -89.5], [-122.9, -89.5]], [[-118.9, -66.0], [-119.9, -66.0], [-122.0, -89.5], [-116.8, -89.5]], [[-112.8, -65.9], [-113.8, -66.0], [-115.9, -89.5], [-110.8, -89.5]], [[-106.7, -65.8], [-107.7, -65.8], [-109.8, -89.4], [-104.7, -89.4]], [[-100.5, -65.9], [-101.5, -65.9], [-103.6, -89.5], [-98.5, -89.5]], [[-94.4, -65.9], [-95.4, -65.9], [-97.5, -89.5], [-92.4, -89.4]], [[-146.7, -57.1], [-145.1, -63.3], [-142.5, -63.3], [-140.8, -57.1]], [[-140.6, -57.2], [-138.9, -63.4], [-136.3, -63.4], [-134.7, -57.2]], [[-134.4, -57.2], [-132.8, -63.3], [-130.2, -63.4], [-128.5, -57.2]], [[-128.3, -57.3], [-126.7, -63.5], [-124.1, -63.5], [-122.4, -57.3]], [[-122.2, -57.2], [-120.6, -63.4], [-118.0, -63.4], [-116.3, -57.2]], [[-116.2, -57.1], [-114.6, -63.2], [-112.0, -63.3], [-110.3, -57.1]], [[-110.1, -57.1], [-108.5, -63.3], [-105.9, -63.3], [-104.2, -57.1]], [[-104.0, -57.2], [-102.4, -63.4], [-99.7, -63.4], [-98.1, -57.2]], [[-97.8, -57.2], [-96.2, -63.4], [-93.5, -63.4], [-91.9, -57.2]], [[94.1, -65.8], [93.1, -65.8], [91.0, -89.4], [96.1, -89.4]], [[100.3, -65.8], [99.3, -65.8], [97.2, -89.4], [102.3, -89.4]], [[106.4, -65.9], [105.5, -65.9], [103.4, -89.4], [108.5, -89.4]], [[112.5, -65.9], [111.5, -65.9], [109.4, -89.5], [114.5, -89.5]], [[118.5, -66.0], [117.5, -66.0], [115.4, -89.5], [120.5, -89.5]], [[124.6, -66.0], [123.6, -66.0], [121.5, -89.5], [126.6, -89.5]], [[130.7, -65.8], [129.7, -65.9], [127.6, -89.4], [132.7, -89.4]], [[136.9, -65.9], [135.9, -65.9], [133.8, -89.5], [138.9, -89.5]], [[143.0, -65.9], [142.0, -65.9], [139.9, -89.5], [145.0, -89.5]], [[139.6, -57.2], [141.2, -63.4], [143.8, -63.4], [145.5, -57.2]], [[133.4, -57.2], [135.0, -63.4], [137.7, -63.4], [139.3, -57.2]], [[127.3, -57.2], [128.9, -63.3], [131.5, -63.4], [133.2, -57.2]], [[121.2, -57.1], [122.8, -63.3], [125.4, -63.3], [127.1, -57.1]], [[115.2, -57.2], [116.8, -63.4], [119.4, -63.4], [121.1, -57.2]], [[109.1, -57.3], [110.7, -63.5], [113.3, -63.5], [115.0, -57.3]], [[103.0, -57.2], [104.6, -63.4], [107.2, -63.4], [108.9, -57.2]], [[96.8, -57.3], [98.4, -63.4], [101.1, -63.4], [102.7, -57.3]], [[90.7, -57.1], [92.3, -63.3], [94.9, -63.3], [96.6, -57.1]], [[21.3, -65.9], [20.3, -65.9], [18.2, -89.5], [23.3, -89.5]], [[27.5, -65.9], [26.5, -65.9], [24.4, -89.5], [29.5, -89.5]], [[33.7, -66.0], [32.7, -66.0], [30.6, -89.5], [35.7, -89.5]], [[30.2, -57.3], [31.8, -63.5], [34.4, -63.5], [36.1, -57.3]], [[24.1, -57.4], [25.7, -63.5], [28.3, -63.6], [29.9, -57.4]], [[17.9, -57.2], [19.5, -63.4], [22.1, -63.4], [23.8, -57.3]], [[-33.7, -65.8], [-34.7, -65.8], [-36.8, -89.4], [-31.7, -89.4]], [[-27.5, -65.8], [-28.5, -65.8], [-30.6, -89.4], [-25.5, -89.4]], [[-21.4, -65.9], [-22.4, -65.9], [-24.5, -89.5], [-19.4, -89.5]], [[-24.9, -57.2], [-23.3, -63.4], [-20.6, -63.4], [-19.0, -57.2]], [[-31.0, -57.3], [-29.4, -63.4], [-26.8, -63.5], [-25.1, -57.3]], [[-37.2, -57.2], [-35.6, -63.3], [-32.9, -63.4], [-31.3, -57.2]]]

/** A square frustum ring set: half-widths h at heights z, centred on (cx, cy). */
function sq(cx: number, cy: number, hx: number, hy: number, z: number): V3[] {
  return [[cx - hx, cy - hy, z], [cx + hx, cy - hy, z], [cx + hx, cy + hy, z], [cx - hx, cy + hy, z]]
}

/**
 * One slab tier of the 1962 tower: a sloped underside, a dark band with its
 * windows, a flat top. Half-widths hx, hy; from z0 to z1.
 */
function tier(P: Parts, cx: number, cy: number, hx: number, hy: number, z0: number, z1: number) {
  const k = 1.6
  P.dark.loft([sq(cx, cy, hx - k, hy - k, z0), sq(cx, cy, hx, hy, z0 + 1.1)])
  P.dark.cap(sq(cx, cy, hx - k, hy - k, z0), false)
  P.dark.loft([sq(cx, cy, hx, hy, z0 + 1.1), sq(cx, cy, hx, hy, z1)])
  P.dark.cap(sq(cx, cy, hx, hy, z1), true)
  const w0 = z1 - 1.9, w1 = z1 - 0.6
  const r = sq(cx, cy, hx + 0.06, hy + 0.06, 0)
  for (let i = 0; i < 4; i++) {
    const a = r[i], b = r[(i + 1) % 4]
    band(P.win, [a[0], a[1]], [b[0], b[1]], w0, w1, { bay: 30, gap: 0.6, out: 0.02 })
  }
}

/** The 1962 tower on the airside block: flared shaft, two crossed slab tiers, cab, radome. */
function oldTower(P: Parts, detail: boolean) {
  const cx = -0.6, cy = -101.2, base = 7.9
  // the shaft: square, straight-sided, then flaring hard under the tiers (photos),
  // ending flush with tier 1's underside
  const seg = detail ? 8 : 4
  const rings: V3[][] = [sq(cx, cy, 4.0, 4.0, base), sq(cx, cy, 4.3, 4.3, 25)]
  for (let i = 1; i <= seg; i++) { const t = i / seg, h = 4.3 + 2.1 * t ** 2.4; rings.push(sq(cx, cy, h, h, 25 + 9.6 * t)) }
  P.concrete.loft(rings)
  // tier 1, long in y (lidar 16 x 24.5); tier 2 crossed, long in x (24 x 17)
  tier(P, cx, cy - 0.5, 8, 12.25, 34.6, 39.3)
  tier(P, cx, cy - 1.2, 12, 8.5, 39.3, 44.0)
  // the cab: a dark stem, the glazed cab leaning out, its dark roof
  solid(P.dark, P.dark, sq(cx, cy, 5.4, 5.4, 0).map(([x, y]) => [x, y] as XY), 44.0, 46.3)
  P.win.loft([sq(cx, cy, 5.0, 5.0, 46.3), sq(cx, cy, 5.9, 5.9, 52.3)])
  P.dark.loft([sq(cx, cy, 6.6, 6.6, 52.3), sq(cx, cy, 6.6, 6.6, 52.8), sq(cx, cy, 4.2, 4.2, 53.6)])
  P.dark.cap(sq(cx, cy, 6.6, 6.6, 52.3), false)
  P.dark.cap(sq(cx, cy, 4.2, 4.2, 53.6), true)
  // the radome on its pedestal
  solid(P.dark, null, sq(cx, cy, 1.6, 1.6, 0).map(([x, y]) => [x, y] as XY), 53.6, 55.0)
  const n = detail ? 10 : 6, R = 2.9, zc = 56.9
  const prof: XY[] = Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + (Math.PI * i) / n; return [Math.max(0.0001, R * Math.cos(a)), zc + R * Math.sin(a)] as XY })
  prof[0] = [0.0001, zc - R]; prof[n] = [0.0001, zc + R]
  lathe(P.roof, cx, cy, prof, detail ? 16 : 10)
}

export function build(detail: boolean) {
  const P = newParts()
  // --- the podium under the hall (lower level) and the departures deck in front
  solid(P.concrete, P.roof, rect(X0, -57.1, X1, L.beamIn - 2), 0, S.floor)
  const deck = rect(-196.6, L.beamIn - 2, 193.9, 33.4)
  solid(P.concrete, P.paving, deck, 0, 4.4)
  // the arrivals entrances along the lower curb (north face of the deck)
  band(P.win, [193.9, 33.4], [-196.6, 33.4], 1.4, 3.9, { bay: detail ? 9 : 18, gap: 2.0 })
  // the airside gallery (lidar 9.3 over x -128..128, else 4.8), windows on its face
  solid(P.concrete, P.roof, rect(-128, -57.1, 128, -49.8), 4.8, 9.3)
  band(P.win, [-128, -57.1], [128, -57.1], 5.6, 8.6, { bay: detail ? 8 : 16, gap: 1.4 })
  band(P.win, [X0, -57.1], [-128, -57.1], 1.2, 4.0, { bay: detail ? 8 : 16, gap: 1.4 })
  band(P.win, [128, -57.1], [X1, -57.1], 1.2, 4.0, { bay: detail ? 8 : 16, gap: 1.4 })
  band(P.win, [-128, -57.1], [128, -57.1], 1.2, 4.0, { bay: detail ? 8 : 16, gap: 1.4 })
  // --- the hall
  roof(P, detail)
  side(P, L, true, detail)
  side(P, S, false, detail)
  ends(P, detail)
  // --- the tower block, its glass link to the hall, Z Gates
  solid(P.concrete, P.roof, TOWER_BLOCK, 0, 7.9)
  const tb = clean(TOWER_BLOCK, 0.2)
  for (let i = 0; i < tb.length; i++) { const a = tb[i], b = tb[(i + 1) % tb.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 9 && !(Math.abs(a[1] + 57.15) < 0.3 && Math.abs(b[1] + 57.15) < 0.3)) band(P.win, a, b, 1.2, 6.6, { bay: detail ? 7 : 12, gap: 1.4 }) }
  solid(P.glass, P.glass, rect(-9.5, -89.5, 10.5, -57.1), 7.9, 8.8)
  solid(P.concrete, P.roof, ZGATES, 0, 6.5)
  const zg = clean(ZGATES, 0.2)
  for (let i = 0; i < zg.length; i++) { const a = zg[i], b = zg[(i + 1) % zg.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 9) band(P.win, a, b, 1.4, 5.4, { bay: detail ? 7 : 13, gap: 1.4 }) }
  oldTower(P, detail)
  // --- the sloped skylights on the apron
  for (const s of SKYLIGHTS) { const r = clean(s, 0.05); walls(P.glass, r, 0, 2.8); cap(P.glass, r, 2.8) }
  return materials(P)
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 59.8 }
  await writeModel('dc-iad-main-terminal.glb', 'Washington Dulles International Airport Main Terminal', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('dc-iad-main-terminal.detail.glb', 'Washington Dulles International Airport Main Terminal', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
