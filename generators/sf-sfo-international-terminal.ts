/**
 * San Francisco International Airport (SFO): the International Terminal
 * main hall (Skidmore, Owings & Merrill, Craig Hartman; opened 2000) — the
 * departures hall under its three-winged roof, standing on the levels that
 * bridge the airport access roadway — procedural, CC0-1.0, no textures.
 *
 *   bun generators/sf-sfo-international-terminal.ts
 *
 * Writes models/sf-sfo-international-terminal.glb (low) and .detail.glb
 * (finer roof, the eye trusses' webs, every cantilever rib, mullions). Also
 * the SFO International kit (colours, bars, the boarding-area pier builder)
 * that sf-sfo-boarding-area-a.ts and sf-sfo-boarding-area-g.ts import;
 * importing this file builds nothing.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 343 (the
 * hall's long axis). Anchor = centroid of the OSM outline relation/14273628
 * (-122.3892268, 37.6156214). y = 0 is the ground under the hall (the
 * arrivals road level, about 2 m NAVD88; lidar ground is flat across the
 * site, within 0.5 m).
 *
 * Identity (photos): a long glass hall facing the departures curb (west)
 * under a roof in three wings — each rises in a long arch along the hall
 * and meets the next in a valley — cantilevered 12 m over the curb, with a
 * white "eye" truss under each wing's overhang springing from tall white
 * columns at the valleys; a dark curb canopy along the glass wall; five
 * lens skylights on the middle wing; the hall bridges the roadway that runs
 * under its middle; AirTrain stations at both ends (left to the map).
 *
 * Evidence
 * - OSM: relation/14273628 (International Terminal Main Hall, h40) and its
 *   parts: way/1164607724 (hall, 19-41), way/1164607723 (east block,
 *   19-32), way/1164338942 and way/1164338943 (towers, 19-38),
 *   relation/15730417 and relation/15730418 (ground floor at the ends,
 *   0-7: the middle 114 m is open, the roadway under the hall),
 *   relation/15731158 (7-13), relation/15731516 (13-19), relation/15731156
 *   and relation/15731157 (bridges to the domestic garage, 8-14).
 *   Not modelled: way/1164338944 and way/1164338950 (the AirTrain stations
 *   in the end strips, 13-26) and way/221663595 (the BART/AirTrain station
 *   west of the hall), as asked, and the outline's lobes west of x = -68.5
 *   at both ends (the station connections, which way/221663595 touches); the five curb shelters way/1295095138-142
 *   (building=roof) stand on the departures viaduct outside the outline and
 *   are left to the map; way/1164612754/1164612755 (h15) stand inside the
 *   Domestic Garage (relation/2920181), 100 m east, and are not part of the
 *   hall.
 * - Lidar: USGS 3DEP ARRA-CA_GoldenGate_2010 (2010 flight; the hall is
 *   from 2000), 1 m grid, heights above the ground (-30.0 m in the
 *   dataset's ellipsoid datum): the roof is level across the hall and
 *   arches along it in three wings — crests 40.1 (y = 62), 39.8 (y = -2),
 *   40.1 (y = -68), valleys 36.0 (y = 26) and 35.8 (y = -30), ends 34.0
 *   (y = 123) and 33.8 (y = -132) — sampled every 8 m in the table below;
 *   the roof runs from x = -61.5 (the eave over the curb) to x = 3.4; the
 *   east band (x 3-15) 34.3; the east block 30.8; its two towers 36.9;
 *   the east level (x 32-70) 18.2; the departures viaduct deck 13.3; the
 *   AirTrain stations' roofs 25.9.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   San_Francisco_International_Airport_-_April_2018_(0337).jpg, Gregory
 *     Varnum, CC BY-SA 4.0 (the curb front: the wings, the eye trusses on
 *     their columns, the glass wall, the canopy);
 *   SFO_international_terminal.jpg, Håkan Dahlström, CC BY 2.0 (the curb
 *     front at night, the trusses lit);
 *   SFO_IT_(35656942334).jpg, Elizabeth K. Joseph, CC BY 2.0 (the curb
 *     front from the south-west);
 *   Aerial_view_of_San_Francisco_International_Airport_dllu.jpg and
 *     Aerial_view_of_San_Francisco_International_Airport_station,_April_2018.jpg,
 *     Daniel L. Lu, CC BY-SA 4.0 (from the west, above: the three wings,
 *     the lens skylights, the boarding areas either side);
 *   Emirates_Airbus_A-380_taxiing,_SFO_International_terminal_(28749098875).jpg,
 *     Bill Abbott, CC BY-SA 2.0 (the roof from the east, far off);
 *   SFO_INTERNATIONAL_TERMINAL_8-9_-_panoramio.jpg, Masrur Odinaev,
 *     CC BY-SA 3.0 (inside: the trusses under the roof).
 *   USGS NAIP for the plan, the skylights and the roof colours.
 * - Colours: roof metal grey with darker seams at the valleys (NAIP and
 *   the aerial), the glass wall pale blue-grey (curb photos), podium light
 *   grey concrete and panel, trusses and columns white, canopy and soffit
 *   dark grey.
 *
 * Measured (OSM): the five curb columns, the round notches in
 *   relation/15731516 at y = 68.2, 31.6, -2.0, -35.5, -72.3.
 * Estimated: the eye trusses' shape (each springs from the column tops at
 *   27 m and meets the roof between them; the bottom chord sags a third of
 *   the way), the eave line at the curb edge (it sweeps down to 30.5 m over each column top and arches to 2 m over the lidar crest line between them, from the curb photos; the lidar shows the edge pulled back at the columns), the soffit's depth (3.2 m at the eave),
 *   the canopy level (19 m, a storey over the 13.3 m deck), the five
 *   skylights' size (NAIP: 8 x 36 m), the underpass columns (a 20 m grid),
 *   the window bands.
 * Doubts: the east side, toward the domestic garage loop, is seen only from
 *   above; drawn plain. The lidar is from 2010; nothing on the hall has
 *   changed since in the photos (2017-2018) or NAIP.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { clean, cap, walls, area, lathe, clip, inset, type XY } from './clt-terminal'
import { surface, box, panelRow, mullions, bandRow, len2, jetBridges, orient } from './la-lax-tom-bradley-terminal'

export type { XY }

// ---------------------------------------------------------------------------
// The SFO International kit (shared with the boarding areas)

export const SFO = {
  /** The roofs' metal grey (the aerials, NAIP). */
  roof: finish('sfo-intl-roof-metal', 0xa3a9ae),
  /** Wall panels: light grey metal and concrete. */
  wall: finish('sfo-intl-wall', 0xc8c8c4),
  /** The glass walls: pale blue-grey, lit at night. */
  window: windowVariant(2, 0x9bb3c1),
  /** Soffits, canopies, roof seams, drum bases: dark grey. */
  flat: finish('sfo-intl-flat', 0x7c8389),
  /** White steel: trusses, columns, fascias. Floodlit at night. */
  trim: finish('sfo-intl-white', 0xf7f6f2) as MaterialSpec,
  /** Jet bridges: silver. */
  metal: finish('sfo-intl-jet-bridge', 0xb3b9be, 0.6),
  /** Skylights: glass, stays dark. */
  glass: { ...PALETTE.glass, color: 0x8fb0bf } as MaterialSpec,
}

export type Parts = { roof: Part; wall: Part; win: Part; flat: Part; trim: Part; x: Part }
export const newParts = (): Parts => ({ roof: new Part(), wall: new Part(), win: new Part(), flat: new Part(), trim: new Part(), x: new Part() })
export const materials = (P: Parts, sixth: MaterialSpec, trim: MaterialSpec = SFO.trim): Array<{ part: Part; material: MaterialSpec }> => [
  { part: P.roof, material: SFO.roof },
  { part: P.wall, material: SFO.wall },
  { part: P.win, material: SFO.window },
  { part: P.flat, material: SFO.flat },
  { part: P.trim, material: trim },
  { part: P.x, material: sixth },
]

const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }

/**
 * A straight bar from a to b, `w` across: a square prism (seg 4) or a round
 * tube (seg 8), open ended (ends meet other bars or the roof).
 */
export function bar(p: Part, a: V3, b: V3, w: number, seg = 4) {
  const d = nrm(sub3(b, a))
  const ref: V3 = Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const e1 = nrm(crs(d, ref)), e2 = crs(d, e1), r = w / 2
  const off = seg === 4 ? Math.PI / 4 : 0
  const ring = (c: V3) => Array.from({ length: seg }, (_, k) => {
    const t = off + (2 * Math.PI * k) / seg, c0 = Math.cos(t), s0 = Math.sin(t)
    const n: V3 = [e1[0] * c0 + e2[0] * s0, e1[1] * c0 + e2[1] * s0, e1[2] * c0 + e2[2] * s0]
    return { p: [c[0] + n[0] * r, c[1] + n[1] * r, c[2] + n[2] * r] as V3, n }
  })
  const A = ring(a), B = ring(b)
  for (let k = 0; k < seg; k++) {
    const j = (k + 1) % seg
    if (seg === 4) p.quad(A[k].p, A[j].p, B[j].p, B[k].p)
    else {
      p.tri(A[k].p, A[j].p, B[j].p, undefined, undefined, undefined, [A[k].n, A[j].n, B[j].n])
      p.tri(A[k].p, B[j].p, B[k].p, undefined, undefined, undefined, [A[k].n, B[j].n, B[k].n])
    }
  }
}
/** A polyline of bars. */
export function chord(p: Part, pts: V3[], w: number, seg = 4) { for (let i = 0; i < pts.length - 1; i++) bar(p, pts[i], pts[i + 1], w, seg) }

/** Linear interpolation in a [t, value] table sorted by t (either order). */
export function table(T: [number, number][]) {
  const S = T.slice().sort((a, b) => a[0] - b[0])
  return (t: number) => {
    if (t <= S[0][0]) return S[0][1]
    for (let i = 0; i < S.length - 1; i++) if (t <= S[i + 1][0]) { const [a, va] = S[i], [b, vb] = S[i + 1]; return va + ((vb - va) * (t - a)) / (b - a) }
    return S[S.length - 1][1]
  }
}

/** A flat-topped box on a ring, with window panels on its long sides. */
export function glazedBox(P: Parts, ring: XY[], z0: number, z1: number, o: { g0: number; g1: number; bay: number; min?: number; top?: boolean; skip?: (a: XY, b: XY) => boolean; detail: boolean }) {
  const r = box(P.wall, o.top === false ? null : P.roof, ring, z0, z1)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (len2(a, b) < (o.min ?? 8) || o.skip?.(a, b)) continue
    panelRow(P.win, a, b, o.g0, o.g1, { bay: o.bay, gap: 1.2, end: 0.9 })
    if (o.detail) mullions(P.trim, a, b, o.g0, o.g1, 2.4, 0.14, 0.1)
  }
  return r
}

export { jetBridges, orient, len2, panelRow, mullions, bandRow, box, surface }

/**
 * A boarding-area pier (the A and G concourses, SOM 2000), in the pier's
 * own frame (pier along y, x across, the hall end at low y): a long pier
 * of pale grey metal panel with grouped holdroom windows, its flat roof
 * behind a raised fascia, three oval drums with gently domed roofs over the
 * holdrooms, low jet-bridge service boxes along its sides, a white head
 * block toward the hall with glass bands and rooftop plant, jet bridges at
 * the apron.
 */
export type Pier = {
  /** The OSM outline, counter-clockwise. */
  ring: XY[]
  /** The pier body's sides. */
  x0: number; x1: number
  /** The head is where a*x + b*y <= c (clt-terminal clip convention). */
  head: [number, number, number]
  /** Body roof, fascia top, service boxes, head roof. */
  eave: number; fascia: number; pod: number; headZ: number
  /** Oval drums over the holdrooms: centre y, half-length, half-width, roof height. */
  drums: { y: number; hl: number; hw: number; z: number }[]
  /** Rooftop plant boxes [x0, y0, x1, y1, z] (on the body or the head). */
  plant: [number, number, number, number, number][]
  jet: XY[][]
  jetZ: number
}

export function pier(P: Parts, S: Pier, detail: boolean) {
  const { x0, x1, eave, fascia } = S
  const xm = (x0 + x1) / 2
  const [ha, hb, hc] = S.head
  const bodyAll = clean(clip(S.ring, -ha, -hb, -hc), 0.3)
  // the jet-bridge service boxes: the outline's bumps past the body's sides
  const pods = [...podRuns(bodyAll, (p) => p[0] < x0 - 0.8, x0), ...podRuns(bodyAll, (p) => p[0] > x1 + 0.8, x1)]
  for (const pod of pods) {
    const r = box(P.wall, P.flat, pod, 0, S.pod)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      if (len2(a, b) < 5 || (Math.abs(a[0] - x0) < 0.9 && Math.abs(b[0] - x0) < 0.9) || (Math.abs(a[0] - x1) < 0.9 && Math.abs(b[0] - x1) < 0.9)) continue
      panelRow(P.win, a, b, 5.0, S.pod - 1.4, { bay: 6, gap: 1.2, end: 0.8 })
    }
  }
  // the body: walls to the fascia, flat roof at the eave inside it
  const br = clean(clipBand(bodyAll, x0, x1, -1e4, 1e4), 0.3)
  walls(P.wall, br, 0, fascia)
  const inner = inset(br, 1.0)
  walls(P.wall, inner.slice().reverse(), eave, fascia)
  topRing(P.trim, br, inner, fascia)
  cap(P.roof, inner, eave)
  for (let i = 0; i < br.length; i++) {
    const a = br[i], b = br[(i + 1) % br.length], L = len2(a, b)
    if (L < 6) continue
    // holdroom glass: a tall block of broad panels under each drum (the
    // photos' dark-green walls), small windows between, the apron level plain
    const along = Math.abs(b[0] - a[0]) < 1.5
    const lerpY = (y: number): XY => { const t = (y - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t, y] }
    const ylo = Math.min(a[1], b[1]), yhi = Math.max(a[1], b[1])
    const blocks = along ? S.drums.map((d) => [Math.max(ylo, d.y - d.hl * 0.72), Math.min(yhi, d.y + d.hl * 0.72)]).filter(([u, v]) => v - u > 8) : []
    const seg = (u: number, v: number): [XY, XY] => (b[1] > a[1] ? [lerpY(u), lerpY(v)] : [lerpY(v), lerpY(u)])
    for (const [u, v] of blocks) {
      const [A, B] = seg(u, v)
      panelRow(P.win, A, B, 6.6, eave - 1.8, { bay: detail ? 4.5 : 7.5, gap: 0.9, end: 0.4 })
      if (detail) mullions(P.trim, A, B, 6.6, eave - 1.8, 1.5, 0.12, 0.1)
    }
    // between the blocks (and on short or slanted walls): a band of smaller windows
    const gaps: [number, number][] = []
    if (along) { let y = ylo; for (const [u, v] of blocks.sort((m, n) => m[0] - n[0])) { if (u - y > 10) gaps.push([y, u - 2]); y = v + 2 } if (yhi - y > 10) gaps.push([y, yhi]) }
    if (along) for (const [u, v] of gaps) { const [A, B] = seg(u, v); panelRow(P.win, A, B, 9.4, 13.6, { bay: detail ? 3 : 5, gap: 5, end: 2.5 }) }
    else panelRow(P.win, a, b, 9.4, 13.6, { bay: detail ? 3 : 5, gap: 4, end: 2 })
    bandRow(P.trim, a, b, fascia - 0.9, fascia, 0.08)
  }
  // the oval drums
  for (const d of S.drums) drum(P, xm, d.y, d.hw, d.hl, eave, d.z, detail)
  // rooftop plant (grey boxes with white tops)
  for (const [a, b, c, d, z] of S.plant) { box(P.wall, P.flat, [[a, b], [c, b], [c, d], [a, d]], eave - 0.5, z); bandRow(P.flat, [a, b], [c, b], z - 1.2, z - 0.4, 0.05); bandRow(P.flat, [c, d], [a, d], z - 1.2, z - 0.4, 0.05) }
  // the head block: white, two glass bands, its roof inside a fascia
  const hr = clean(clip(S.ring, ha, hb, hc), 0.3)
  walls(P.trim, hr, 0, S.headZ)
  const hi = inset(hr, 1.0)
  walls(P.trim, hi.slice().reverse(), S.headZ - 1.2, S.headZ)
  topRing(P.trim, hr, hi, S.headZ)
  cap(P.roof, hi, S.headZ - 1.2)
  for (let i = 0; i < hr.length; i++) {
    const a = hr[i], b = hr[(i + 1) % hr.length], L = len2(a, b)
    if (L < 8) continue
    // two glass bands in big panels with broad white piers, and a dark recessed base
    panelRow(P.win, a, b, 6.4, 15.6, { bay: detail ? 7 : 15, gap: 2.0, end: 2.0 })
    panelRow(P.win, a, b, 18.6, S.headZ - 2.4, { bay: detail ? 7 : 15, gap: 2.0, end: 2.0 })
    bandRow(P.flat, a, b, 0, 3.2, 0.06)
    bandRow(P.flat, a, b, 16.6, 17.6, 0.06)
    if (detail) { mullions(P.trim, a, b, 6.4, 15.6, 2.4, 0.12, 0.1); mullions(P.trim, a, b, 18.6, S.headZ - 2.4, 2.4, 0.12, 0.1) }
  }
  jetBridges(P.x, S.jet, S.jetZ, detail, 4.2, 4.2)
  // low model: the cab box at the aircraft end and its wheeled post (the detail model draws its own)
  if (!detail) for (const l of S.jet) {
    const L = l.slice(1).reduce((t, q, i) => t + len2(l[i], q), 0)
    if (L > 50 || L < 4) continue
    const a = l.at(-2)!, b = l.at(-1)!, Lb = len2(a, b), u: XY = [(b[0] - a[0]) / Lb, (b[1] - a[1]) / Lb], n: XY = [-u[1], u[0]]
    const c: XY = [b[0] - u[0] * 2.4, b[1] - u[1] * 2.4], h = 3.0
    const cab: XY[] = [[c[0] - u[0] * h - n[0] * h, c[1] - u[1] * h - n[1] * h], [c[0] + u[0] * h - n[0] * h, c[1] + u[1] * h - n[1] * h], [c[0] + u[0] * h + n[0] * h, c[1] + u[1] * h + n[1] * h], [c[0] - u[0] * h + n[0] * h, c[1] - u[1] * h + n[1] * h]]
    box(P.x, P.x, area(cab) > 0 ? cab : cab.reverse(), S.jetZ - 0.5, S.jetZ + 4.8)
    const p: XY = [b[0] - u[0] * 7, b[1] - u[1] * 7]
    walls(P.flat, [[p[0] - 0.7, p[1] - 0.7], [p[0] + 0.7, p[1] - 0.7], [p[0] + 0.7, p[1] + 0.7], [p[0] - 0.7, p[1] + 0.7]], 0, S.jetZ)
  }
}

/** An oval drum: walls from the roof up to z, a band, a gently domed top. */
function drum(P: Parts, cx: number, cy: number, hw: number, hl: number, z0: number, z: number, detail: boolean) {
  const na = detail ? 32 : 20, nr = detail ? 4 : 3, rise = 2.2
  const at = (k: number, s = 1): XY => { const t = (2 * Math.PI * k) / na; return [cx + hw * s * Math.cos(t), cy + hl * s * Math.sin(t)] }
  for (let k = 0; k < na; k++) {
    const a = at(k), b = at(k + 1)
    P.wall.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z], [a[0], a[1], z])
    // the seam band round the drum (photo: a dark line at mid-height) and the white rim
    const o = 0.06, n = (q: XY): XY => { const dx = q[0] - cx, dy = q[1] - cy, l = Math.hypot(dx / hw, dy / hl) || 1; return [cx + dx * (1 + o / (l * Math.min(hw, hl))), cy + dy * (1 + o / (l * Math.min(hw, hl)))] }
    const A = n(a), B = n(b), zm = (z0 + z) / 2
    P.flat.quad([A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z0 + 1.6], [A[0], A[1], z0 + 1.6])
    P.flat.quad([A[0], A[1], zm + 0.4], [B[0], B[1], zm + 0.4], [B[0], B[1], zm + 0.9], [A[0], A[1], zm + 0.9])
    P.trim.quad([A[0], A[1], z - 0.6], [B[0], B[1], z - 0.6], [B[0], B[1], z], [A[0], A[1], z])
  }
  surface(P.wall, (u, v) => {
    const k = Math.round(u * na), s = Math.cos((Math.PI / 2) * v), q = at(k, Math.max(s, 1e-3))
    return [q[0], q[1], z + rise * Math.sin((Math.PI / 2) * v)]
  }, na, nr)
}

/** The flat top of a parapet between a ring and its inset (same vertex count), facing up. */
function topRing(p: Part, outer: XY[], inner: XY[], z: number) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    p.quad([outer[i][0], outer[i][1], z], [outer[j][0], outer[j][1], z], [inner[j][0], inner[j][1], z], [inner[i][0], inner[i][1], z])
  }
}

/** The part of a ring with x0 <= x <= x1 and y0 <= y <= y1. */
function clipBand(r: XY[], x0: number, x1: number, y0: number, y1: number): XY[] {
  const clip1 = (ring: XY[], k: 0 | 1, v: number, keepLess: boolean): XY[] => {
    const out: XY[] = []
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      const ina = keepLess ? a[k] <= v : a[k] >= v, inb = keepLess ? b[k] <= v : b[k] >= v
      if (ina) out.push(a)
      if (ina !== inb) { const t = (v - a[k]) / (b[k] - a[k]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
    }
    return out
  }
  return clip1(clip1(clip1(clip1(r, 0, x0, false), 0, x1, true), 1, y0, false), 1, y1, true)
}

/** The runs of a ring on the `keep` side of x = xc, each closed along the line. */
function podRuns(ring: XY[], keep: (p: XY) => boolean, xc: number): XY[][] {
  const n = ring.length, out: XY[][] = []
  const start = ring.findIndex((p) => !keep(p))
  if (start < 0) return []
  let cur: XY[] | null = null
  const cut = (a: XY, b: XY): XY => { const t = (xc - a[0]) / (b[0] - a[0]); return [xc, a[1] + (b[1] - a[1]) * t] }
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n, j = (i + 1) % n, a = ring[i], b = ring[j]
    if (keep(a) && cur) cur.push(a)
    if (keep(a) !== keep(b)) {
      const c = cut(a, b)
      if (!keep(a)) cur = [c]
      else if (cur) { cur.push(c); if (Math.abs(area(cur)) >= 6) out.push(cur); cur = null }
    }
  }
  return out
}

/** Write a GLB under a triangle and byte budget. */
export async function writeModel(file: string, name: string, parts: Array<{ part: Part; material: MaterialSpec }>, o: { bearing: number; height: number; maxTris: number; maxBytes: number }) {
  const used = parts.filter(({ part }) => part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: o.bearing, elevation: 0, height: o.height })
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes, ${used.length} materials`)
  if (triangles > o.maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (glb.length > o.maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}

// ---------------------------------------------------------------------------
// The main hall

export const ANCHOR = { lng: -122.3892268, lat: 37.6156214 }
export const BEARING = 343

/** OSM outlines in this frame (counter-clockwise); relation/15731516 without its notches round the curb columns. */
const OSM: Record<string, XY[]> = {
  'relation/14273628': [[66.8,108.0],[66.9,112.4],[130.4,112.6],[130.4,114.1],[130.4,116.1],[130.4,118.0],[130.4,120.0],[130.4,122.0],[130.4,123.0],[67.0,122.8],[67.1,127.1],[67.1,129.1],[-53.7,128.7],[-68.4,128.6],[-68.4,135.5],[-68.4,136.9],[-75.4,136.8],[-75.4,132.3],[-75.4,127.7],[-75.4,123.0],[-75.4,121.9],[-75.4,118.4],[-75.3,113.9],[-75.3,112.7],[-75.3,110.6],[-75.3,108.4],[-74.7,108.5],[-71.4,108.5],[-68.3,108.5],[-68.4,107.7],[-61.5,107.7],[-60.7,107.7],[-60.0,54.0],[-60.0,49.1],[-59.9,-57.8],[-59.8,-109.7],[-55.3,-109.6],[-55.3,-111.6],[-55.3,-116.7],[-59.8,-116.7],[-72.7,-116.6],[-72.7,-117.1],[-72.8,-128.1],[-59.8,-128.2],[-59.9,-130.1],[-55.4,-130.1],[-55.4,-132.7],[67.7,-132.4],[67.7,-130.4],[67.7,-125.8],[72.1,-125.8],[99.0,-125.8],[111.8,-125.8],[111.8,-116.0],[97.4,-116.0],[72.0,-116.0],[67.7,-116.0],[67.7,-111.4],[67.7,-108.7],[69.0,-108.7],[63.7,-97.6],[58.7,-85.3],[54.6,-73.0],[53.7,-70.4],[52.5,-65.9],[50.2,-57.3],[49.6,-55.0],[47.4,-44.6],[45.9,-37.2],[45.4,-32.5],[44.0,-19.6],[43.6,-10.9],[43.3,-2.1],[43.5,8.9],[43.8,13.0],[43.9,16.5],[45.0,26.1],[45.9,34.7],[47.4,41.6],[49.8,53.1],[52.3,62.8],[53.4,66.9],[54.3,70.0],[57.9,81.7],[63.3,95.3],[67.7,105.4],[66.8,105.3]],
  'relation/15730417': [[-61.5,107.7],[-61.9,104.3],[-62.0,103.2],[-62.5,99.0],[-62.8,95.8],[-63.7,83.5],[-62.7,83.5],[-60.2,83.5],[-57.8,83.5],[-56.8,83.5],[-56.9,57.2],[-56.9,55.4],[-53.2,55.4],[-53.2,57.3],[-51.2,57.2],[-49.2,57.2],[-49.3,55.4],[1.7,55.7],[1.7,55.3],[25.9,55.4],[27.9,55.6],[30.4,56.1],[32.6,56.8],[34.9,57.7],[38.7,59.3],[41.2,60.5],[45.4,63.1],[44.7,63.9],[45.9,64.8],[46.7,65.4],[47.5,66.0],[48.2,66.6],[49.5,67.5],[50.2,66.7],[52.0,68.2],[54.3,70.0],[57.9,81.7],[63.3,95.3],[67.7,105.4],[66.8,105.3],[66.8,108.0],[66.9,112.4],[67.0,122.8],[67.1,127.1],[67.1,129.1],[-53.7,128.7],[-68.4,128.6],[-68.4,135.5],[-68.4,136.9],[-75.4,136.8],[-75.4,132.3],[-75.4,127.7],[-75.4,123.0],[-75.4,121.9],[-72.1,121.9],[-72.1,120.8],[-72.1,119.4],[-72.1,118.0],[-72.1,113.9],[-75.3,113.9],[-75.3,112.7],[-75.3,110.6],[-75.3,108.4],[-75.3,107.6],[-68.4,107.7]],
  'relation/15730418': [[67.7,-125.6],[67.7,-124.3],[67.7,-117.5],[67.7,-116.3],[67.7,-116.0],[67.7,-111.4],[67.7,-108.7],[69.0,-108.7],[63.7,-97.6],[58.7,-85.3],[54.6,-73.0],[50.2,-69.6],[49.6,-70.4],[48.3,-69.4],[47.5,-68.8],[46.8,-68.3],[46.0,-67.7],[44.8,-66.8],[45.4,-66.0],[42.5,-64.2],[39.8,-62.8],[35.6,-60.9],[33.2,-60.0],[30.3,-59.2],[28.6,-58.7],[26.5,-58.6],[1.7,-58.7],[1.7,-59.1],[-49.2,-59.3],[-49.2,-61.0],[-51.2,-61.1],[-53.2,-61.1],[-53.2,-59.3],[-57.0,-59.3],[-57.0,-61.2],[-57.0,-69.4],[-56.8,-87.8],[-63.9,-87.9],[-63.5,-92.4],[-62.5,-104.5],[-62.1,-108.2],[-62.1,-108.4],[-62.0,-109.7],[-59.8,-109.7],[-55.3,-109.6],[-55.3,-111.6],[-55.3,-116.7],[-59.8,-116.7],[-72.7,-116.6],[-72.7,-117.1],[-72.7,-119.5],[-72.7,-121.9],[-72.8,-125.5],[-72.8,-128.1],[-59.8,-128.2],[-59.9,-130.1],[-55.4,-130.1],[-55.4,-132.7],[67.7,-132.4],[67.7,-130.4],[67.7,-125.8]],
  'relation/15731158': [[-53.7,128.7],[-68.4,128.6],[-68.4,135.5],[-68.4,136.9],[-75.4,136.8],[-75.4,132.3],[-75.4,127.7],[-75.4,123.0],[-75.4,121.9],[-75.4,118.4],[-75.3,113.9],[-75.3,112.7],[-75.3,110.6],[-75.3,108.4],[-75.3,107.6],[-68.4,107.7],[-61.5,107.7],[-61.9,104.3],[-62.0,103.2],[-62.5,99.0],[-62.8,95.8],[-63.7,83.5],[-64.5,68.3],[-66.1,40.8],[-66.4,30.5],[-67.3,-1.6],[-66.4,-35.1],[-66.2,-44.7],[-64.8,-71.8],[-63.9,-87.9],[-63.5,-92.4],[-62.5,-104.5],[-62.1,-108.2],[-62.1,-108.4],[-62.0,-109.7],[-59.8,-109.7],[-55.3,-109.6],[-55.3,-111.6],[-55.3,-116.7],[-59.8,-116.7],[-72.7,-116.6],[-72.7,-117.1],[-72.7,-119.5],[-72.7,-121.9],[-72.8,-125.5],[-72.8,-128.1],[-59.8,-128.2],[-59.9,-130.1],[-55.4,-130.1],[-55.4,-132.7],[67.7,-132.4],[67.7,-130.4],[67.7,-125.8],[67.7,-125.6],[67.7,-124.3],[67.7,-117.5],[67.7,-116.3],[67.7,-116.0],[67.7,-111.4],[67.7,-108.7],[69.0,-108.7],[63.7,-97.6],[58.7,-85.3],[54.6,-73.0],[53.7,-70.4],[52.5,-65.9],[50.2,-57.3],[49.6,-55.0],[47.4,-44.6],[45.9,-37.2],[45.4,-32.5],[44.0,-19.6],[43.6,-10.9],[43.3,-2.1],[43.5,8.9],[43.8,13.0],[43.9,16.5],[45.0,26.1],[45.9,34.7],[47.4,41.6],[49.8,53.1],[52.3,62.8],[53.4,66.9],[54.3,70.0],[57.9,81.7],[63.3,95.3],[67.7,105.4],[66.8,105.3],[66.8,108.0],[66.9,112.4],[67.0,122.8],[67.1,127.1],[67.1,129.1]],
  'relation/15731156': [[66.9,112.4],[130.4,112.6],[130.4,114.1],[130.4,116.1],[130.4,118.0],[130.4,120.0],[130.4,122.0],[130.4,123.0],[67.0,122.8]],
  'relation/15731157': [[67.7,-116.3],[67.7,-117.5],[67.7,-124.3],[67.7,-125.6],[67.7,-125.8],[72.1,-125.8],[99.0,-125.8],[111.8,-125.8],[111.8,-116.0],[97.4,-116.0],[72.0,-116.0],[67.7,-116.0]],
  'way/1164607724': [[-49.4,71.3],[-49.4,65.2],[-49.3,34.6],[-49.3,28.5],[-49.2,1.0],[-49.2,-5.1],[-49.1,-32.6],[-49.1,-38.7],[-49.0,-69.4],[-49.0,-75.4],[-48.9,-109.8],[2.8,-109.6],[2.4,105.8],[-49.5,105.7]],
  'way/1164607723': [[2.8,-109.6],[17.7,-109.6],[32.2,-109.6],[32.1,-76.1],[26.1,-76.2],[26.1,-68.3],[32.1,-68.3],[31.9,64.5],[25.9,64.5],[25.9,72.3],[32.0,72.3],[31.9,105.8],[17.5,105.8],[2.4,105.8]],
  'way/1164338942': [[25.9,64.5],[31.9,64.5],[39.1,64.5],[39.1,72.4],[32.0,72.3],[25.9,72.3]],
  'way/1164338943': [[26.1,-76.2],[32.1,-76.1],[39.4,-76.1],[39.3,-68.3],[32.1,-68.3],[26.1,-68.3]],
  'relation/15731516': [[-72.8,-125.5],[-55.4,-125.7],[-55.4,-130.1],[-55.4,-132.7],[67.7,-132.4],[67.7,-130.4],[67.7,-125.8],[67.7,-125.6],[67.7,-124.3],[67.7,-117.5],[67.7,-116.3],[67.7,-116.0],[67.7,-111.4],[67.7,-108.7],[69.0,-108.7],[63.7,-97.6],[58.7,-85.3],[54.6,-73.0],[53.7,-70.4],[52.5,-65.9],[50.2,-57.3],[49.6,-55.0],[47.4,-44.6],[45.9,-37.2],[45.4,-32.5],[44.0,-19.6],[43.6,-10.9],[43.3,-2.1],[43.5,8.9],[43.8,13.0],[43.9,16.5],[45.0,26.1],[45.9,34.7],[47.4,41.6],[49.8,53.1],[52.3,62.8],[53.4,66.9],[54.3,70.0],[57.9,81.7],[63.3,95.3],[67.7,105.4],[66.8,105.3],[66.8,108.0],[66.9,112.4],[67.0,122.8],[67.1,127.1],[67.1,129.1],[-53.7,128.7],[-68.4,128.6],[-68.4,135.5],[-68.4,136.9],[-75.4,136.8],[-75.4,132.3],[-75.4,127.7],[-75.4,123.0],[-75.4,121.9],[-75.4,118.4],[-75.3,113.9],[-75.3,112.7],[-75.3,110.6],[-75.3,108.4],[-74.7,108.5],[-71.4,108.5],[-68.3,108.5],[-67.2,108.5],[-49.5,108.5],[-49.5,105.7],[-49.4,71.3],[-49.4,65.2],[-49.2,57.2],[-49.3,55.4],[-49.3,34.6],[-49.3,28.5],[-49.2,1.0],[-49.2,-5.1],[-49.1,-32.6],[-49.1,-38.7],[-49.2,-59.3],[-49.2,-61.0],[-49.0,-69.4],[-49.0,-75.4],[-48.9,-109.8],[-49.1,-111.7],[-55.3,-111.6],[-55.3,-116.7],[-59.8,-116.7],[-72.7,-116.6],[-72.7,-117.1],[-72.7,-119.5],[-72.7,-121.9]],
}
const LEVEL13 = OSM['relation/15731516']
/** The outline's lobes west of x = -68.5 at both ends are the AirTrain/BART station connections; left out, as asked. */
const noStation = (r: XY[]) => clean(clip(r, -1, 0, 68.5), 0.2)

/** The roof's crest line along the hall (lidar, y -> height), three wings. */
const ROOF = table([[123, 34.0], [114, 35.1], [106, 36.2], [98, 37.2], [90, 38.1], [82, 39.0], [74, 39.7], [66, 40.0], [62, 40.1], [54, 39.9], [46, 39.3], [38, 38.3], [30, 36.8], [26, 36.0], [22, 36.7], [18, 37.5], [10, 38.7], [2, 39.6], [-2, 39.8], [-6, 39.7], [-14, 39.0], [-22, 37.6], [-30, 35.8], [-38, 37.3], [-46, 38.6], [-54, 39.5], [-62, 40.0], [-68, 40.1], [-78, 39.7], [-86, 39.1], [-94, 38.3], [-102, 37.5], [-110, 36.5], [-118, 35.4], [-126, 34.4], [-132, 33.8]])
const YN = 123, YS = -132, XF = -61.5, XW = -49.5, XB = 3.4, T = 1.8
/** The curb columns (the round notches in relation/15731516): the eave sweeps down to each. */
const COLS = [68.2, 31.6, -2.0, -35.5, -72.3]
/** The eye trusses, north to south, between the columns and out to the roof's ends. */
const EYES: [number, number][] = [[YN - 6, 68.2], [68.2, 31.6], [31.6, -2.0], [-2.0, -35.5], [-35.5, -72.3], [-72.3, YS + 6]]
const COL_TOP = 27, XCOL = -54.4
/**
 * The eave line along the curb edge (x = XF): it sweeps down to 3.5 m over
 * each column top and arches up between them to 2 m over the roof's crest
 * line (the photos' scalloped wings); at the hall's ends it lifts to the
 * roof end. The lidar's crest line holds over the hall itself (x >= XW).
 */
const KNOTS: [number, number][] = [[YN, ROOF(YN) + 0.5], ...COLS.map((c) => [c, COL_TOP + 3.5] as [number, number]), [YS, ROOF(YS) + 0.5]]
function eave(y: number) {
  for (let i = 0; i < KNOTS.length - 1; i++) {
    const [ya, za] = KNOTS[i], [yb, zb] = KNOTS[i + 1]
    if (y <= ya && y >= yb) {
      const t = (ya - y) / (ya - yb), base = za + (zb - za) * t, ym = (ya + yb) / 2
      const lift = ROOF(ym) + 2 - (za + zb) / 2
      return base + lift * Math.pow(Math.sin(Math.PI * t), 0.55)
    }
  }
  return ROOF(y)
}
/** 0 over the hall, 1 at the eave. */
const sOut = (x: number) => Math.max(0, Math.min(1, (XW + 2 - x) / (XW + 2 - XF)))
const zTop = (x: number, y: number) => ROOF(y) + (eave(y) - ROOF(y)) * Math.pow(sOut(x), 1.3)
/** Roof thickness: 1.8 m over the hall, 3.2 m at the eave (a deep dark soffit seen from the curb). */
const thick = (x: number) => T + 1.4 * sOut(x)
const under = (x: number, y: number) => zTop(x, y) - thick(x)

function roof(P: Parts, detail: boolean) {
  const xs = [XF, XF + 1.5, XF + 3.5, XF + 6.5, XF + 9.5, XW, -36, -18, XB]
  const nv = detail ? 160 : 56
  const Y = (v: number) => YN + (YS - YN) * v
  // the top (y runs south with v, so flip u to keep it facing up), the dark
  // underside, the white eave fascia
  surface(P.roof, (u, v) => { const x = xs[Math.round((1 - u) * (xs.length - 1))], y = Y(v); return [x, y, zTop(x, y)] }, xs.length - 1, nv)
  surface(P.flat, (u, v) => { const x = xs[Math.round(u * (xs.length - 1))], y = Y(v); return [x, y, under(x, y)] }, xs.length - 1, nv, false)
  for (let j = 0; j < nv; j++) {
    const ya = Y(j / nv), yb = Y((j + 1) / nv)
    P.trim.quad([XF, yb, under(XF, yb)], [XF, ya, under(XF, ya)], [XF, ya, zTop(XF, ya)], [XF, yb, zTop(XF, yb)])
    P.roof.quad([XB, ya, 34.3], [XB, yb, 34.3], [XB, yb, zTop(XB, yb)], [XB, ya, zTop(XB, ya)])
  }
  for (const [y, north] of [[YN, true], [YS, false]] as [number, boolean][]) {
    for (let i = 0; i < xs.length - 1; i++) {
      const xa = xs[i], xb = xs[i + 1]
      const q: V3[] = [[xa, y, under(xa, y)], [xb, y, under(xb, y)], [xb, y, zTop(xb, y)], [xa, y, zTop(xa, y)]]
      if (north) P.trim.quad(q[1], q[0], q[3], q[2]); else P.trim.quad(q[0], q[1], q[2], q[3])
    }
  }
  // the creases: dark seams across the roof at the two valleys between the
  // wings (lidar) and lighter ones over the other columns
  for (const [yc, w] of [[26, 2.6], [-30, 2.6], [68.2, 1.2], [-2, 1.2], [-72.3, 1.2]] as [number, number][]) {
    for (let i = 0; i < xs.length - 1; i++) {
      const xa = xs[i], xb = xs[i + 1], y0 = yc - w / 2, y1 = yc + w / 2
      P.flat.quad([xa, y1, zTop(xa, y1) + 0.08], [xa, y0, zTop(xa, y0) + 0.08], [xb, y0, zTop(xb, y0) + 0.08], [xb, y1, zTop(xb, y1) + 0.08])
    }
  }
  // the five lens skylights on the middle wing (NAIP), glass
  const n = 5, w = (XB - XW - 6) / n
  for (let k = 0; k < n; k++) {
    const cx = XW + 3 + w * (k + 0.5), cy = -2, hw = w * 0.36, hl = 19, na = detail ? 20 : 12
    const pts = Array.from({ length: na }, (_, i) => { const t = (2 * Math.PI * i) / na; return [cx + hw * Math.cos(t), cy + hl * Math.sin(t)] as XY })
    const c: V3 = [cx, cy, zTop(cx, cy) + 0.9]
    for (let i = 0; i < na; i++) {
      const a = pts[i], b = pts[(i + 1) % na]
      P.x.tri([a[0], a[1], zTop(a[0], a[1]) + 0.12], [b[0], b[1], zTop(b[0], b[1]) + 0.12], c)
    }
  }
  if (detail) {
    // standing seams along the hall, every 6 m across (NAIP's stripes)
    for (let x = XW + 3; x < XB - 1; x += 6) {
      for (let j = 0; j < nv; j += 1) { const ya = Y(j / nv), yb = Y((j + 1) / nv); P.flat.quad([x - 0.15, ya, zTop(x, ya) + 0.05], [x + 0.15, ya, zTop(x, ya) + 0.05], [x + 0.15, yb, zTop(x, yb) + 0.05], [x - 0.15, yb, zTop(x, yb) + 0.05]) }
    }
  }
}

/**
 * The eye truss between two columns under the overhang, in the plane
 * x = xp: both chords spring from the column tops (or, at the hall's ends,
 * from under the roof end); the top chord rises to the soffit, the bottom
 * chord a little under half as far. A white plate fills the lens so it
 * reads as the bold white shape it is from the curb; chords and struts
 * stand proud of it.
 */
function eye(P: Parts, yA: number, yB: number, xp: number, detail: boolean) {
  const zA = COLS.includes(yA) ? COL_TOP : under(xp, yA) - 0.4, zB = COLS.includes(yB) ? COL_TOP : under(xp, yB) - 0.4
  const n = detail ? 32 : 10
  const Y = (t: number) => yA + (yB - yA) * t
  const base = (t: number) => zA + (zB - zA) * t
  const soff = (t: number) => under(xp, Y(t)) - 0.5
  const top = (t: number) => base(t) + (soff(t) - base(t)) * Math.pow(Math.sin(Math.PI * t), 0.4)
  const bot = (t: number) => base(t) + 0.42 * (top(t) - base(t))
  const w = detail ? 1.0 : 1.5, seg = detail ? 8 : 4
  const T0: V3[] = [], B0: V3[] = []
  for (let i = 0; i <= n; i++) { const t = i / n; T0.push([xp, Y(t), top(t)]); B0.push([xp, Y(t), bot(t)]) }
  chord(P.trim, T0, w, seg); chord(P.trim, B0, w, seg)
  // the plate: both faces
  for (let i = 0; i < n; i++) {
    const a = T0[i], b = T0[i + 1], c = B0[i + 1], d = B0[i]
    for (const [o, f] of [[-0.15, -1], [0.15, 1]] as [number, number][]) {
      const q = [a, b, c, d].map((p) => [p[0] + o, p[1], p[2]] as V3)
      // face -x (toward the curb) or +x
      const nrmX = (q[1][1] - q[0][1]) * (q[3][2] - q[0][2]) - (q[1][2] - q[0][2]) * (q[3][1] - q[0][1])
      if ((nrmX < 0) === (f < 0)) P.trim.quad(q[0], q[1], q[2], q[3]); else P.trim.quad(q[0], q[3], q[2], q[1])
    }
  }
  const ns = detail ? 14 : 4
  for (let i = 1; i < ns; i++) {
    const t = i / ns
    bar(P.trim, [xp - 0.4, Y(t), bot(t)], [xp - 0.4, Y(t), top(t)], w * 0.6, seg)
    if (detail) { const t2 = (i + 0.5) / ns; bar(P.trim, [xp - 0.4, Y(t), bot(t)], [xp - 0.4, Y(t2), top(t2)], w * 0.45, 4) }
  }
  // the ties from the bottom chord back to the glass wall
  const ties = detail ? [0.3, 0.5, 0.7] : [0.5]
  for (const t of ties) bar(P.trim, [xp, Y(t), bot(t)], [XW, Y(t), bot(t) + 1.5], detail ? 0.5 : 0.8, seg)
}

export function build(detail: boolean) {
  const P = newParts()
  const O = OSM
  // --- the ground floor at both ends (0-7); the roadway runs under the middle
  for (const id of ['relation/15730417', 'relation/15730418']) glazedBox(P, noStation(O[id]), 0, 7, { g0: 1.0, g1: 5.8, bay: detail ? 7 : 12, min: 14, top: false, detail })
  // --- 7-13: the floor over the roadway (and the departures deck west of the glass wall)
  const l7 = box(P.wall, P.roof, noStation(O['relation/15731158']), 7, 13)
  cap(P.flat, l7, 7, false)
  // underpass columns on a 20 m grid
  for (let x = -40; x <= 40; x += detail ? 20 : 40) for (let y = -50; y <= 50; y += 20) {
    if (detail) lathe(P.wall, x, y, [[0.9, 0], [0.9, 7]], 8)
    else walls(P.wall, [[x - 0.8, y - 0.8], [x + 0.8, y - 0.8], [x + 0.8, y + 0.8], [x - 0.8, y + 0.8]], 0, 7)
  }
  // --- 13-19: the departures level, glazed under the canopy
  glazedBox(P, noStation(LEVEL13), 13, 19, { g0: 13.6, g1: 18.2, bay: detail ? 6 : 10, min: 10, detail })
  // --- the bridges to the domestic garage (8-14)
  for (const id of ['relation/15731156', 'relation/15731157']) glazedBox(P, O[id], 8, 14, { g0: 8.8, g1: 13.2, bay: detail ? 5 : 9, min: 6, detail })
  // --- the east block (19-30.8), its raised band (34.3) and two towers (36.9)
  glazedBox(P, O['way/1164607723'], 19, 30.8, { g0: 20, g1: 29.6, bay: detail ? 7 : 12, min: 12, skip: (a, b) => Math.abs(a[0] - 2.6) < 1 && Math.abs(b[0] - 2.6) < 1, detail })
  glazedBox(P, [[2.6, -109.6], [15.4, -109.6], [15.4, 105.8], [2.6, 105.8]], 30.8, 34.3, { g0: 31.4, g1: 33.6, bay: 10, min: 14, skip: (a, b) => Math.abs(a[0] - 2.6) < 1 && Math.abs(b[0] - 2.6) < 1, detail })
  for (const id of ['way/1164338942', 'way/1164338943']) box(P.wall, P.roof, O[id], 19, 36.9)
  // --- the hall: the glass wall (west), the ends, the east clerestory
  const nv = detail ? 48 : 24
  const yN = 105.7, yS = -109.8
  for (let j = 0; j < nv; j++) {
    const ya = yN + ((yS - yN) * j) / nv, yb = yN + ((yS - yN) * (j + 1)) / nv
    P.wall.quad([XW, ya, 19], [XW, yb, 19], [XW, yb, under(XW, yb)], [XW, ya, under(XW, ya)])
    P.wall.quad([XB - 0.6, yb, 34.3], [XB - 0.6, ya, 34.3], [XB - 0.6, ya, under(XB, ya)], [XB - 0.6, yb, under(XB, yb)])
  }
  // glass: the tall curb wall in big grouped panels (pale blue-grey), the
  // east clerestory over the band
  const bay = detail ? 6.2 : 12.4
  const nb = Math.round((yN - yS) / bay)
  for (let k = 0; k < nb; k++) {
    const y0 = yN - k * ((yN - yS) / nb) - 0.5, y1 = yN - (k + 1) * ((yN - yS) / nb) + 0.5
    const o = -0.07
    P.win.quad([XW + o, y0, 20.6], [XW + o, y1, 20.6], [XW + o, y1, under(XW, y1) - 0.7], [XW + o, y0, under(XW, y0) - 0.7])
    const top = Math.min(under(XB, y0), under(XB, y1)) - 1.0
    P.win.quad([XB - 0.6 + 0.07, y1, 34.9], [XB - 0.6 + 0.07, y0, 34.9], [XB - 0.6 + 0.07, y0, top], [XB - 0.6 + 0.07, y1, top])
  }
  if (detail) { mullions(P.trim, [XW, yN], [XW, yS], 20.6, 33, 3.1, 0.16, 0.12); for (const z of [26, 31]) bandRow(P.trim, [XW, yN], [XW, yS], z, z + 0.25, 0.1) }
  // the ends over the AirTrain stations: glass above the station roofs (26)
  for (const [y, north] of [[yN, true], [yS, false]] as [number, boolean][]) {
    const xs = [XW, -36, -23, -10, XB - 0.6]
    for (let i = 0; i < xs.length - 1; i++) {
      const xa = xs[i], xb = xs[i + 1]
      const q: V3[] = [[xa, y, 19], [xb, y, 19], [xb, y, under(xb, y)], [xa, y, under(xa, y)]]
      if (north) P.wall.quad(q[1], q[0], q[3], q[2]); else P.wall.quad(q[0], q[1], q[2], q[3])
    }
    const s = north ? 1 : -1
    panelRow(P.win, north ? [XB - 1, y] : [XW, y], north ? [XW, y] : [XB - 1, y], 26.6, Math.min(under(XW, y), under(XB, y)) - 1, { bay: 12, gap: 1.2, end: 1.0, out: 0.07 })
    void s
  }
  roof(P, detail)
  // --- the curb front: the dark canopy band at 19 m, the five white columns, the eye trusses
  const cy0 = -108, cy1 = 104
  box(P.flat, P.flat, [[XF + 1.0, cy0], [XW, cy0], [XW, cy1], [XF + 1.0, cy1]], 18.8, 20.4)
  cap(P.flat, [[XF + 1.0, cy0], [XW, cy0], [XW, cy1], [XF + 1.0, cy1]], 18.8, false)
  for (let y = cy0 + 6; y < cy1; y += detail ? 9 : 18) {
    if (detail) lathe(P.trim, XF + 1.8, y, [[0.2, 13.3], [0.2, 18.8]], 6)
    else walls(P.trim, [[XF + 1.5, y - 0.25], [XF + 2.1, y - 0.25], [XF + 2.1, y + 0.25], [XF + 1.5, y + 0.25]], 13.3, 18.8)
  }
  for (const v of COLS) lathe(P.trim, XCOL, v, [[2.2, 13.3], [2.0, COL_TOP - 2.5], [2.7, COL_TOP]], detail ? 16 : 10)
  for (const [a, b] of EYES) eye(P, a, b, XCOL, detail)
  // cantilever ribs under the soffit (detail)
  if (detail) for (let y = YN - 3; y > YS + 2; y -= 4.5) bar(P.trim, [XW, y, under(XW, y) - 1.6], [XF + 0.3, y, under(XF, y) - 0.1], 0.45, 4)
  // rooftop plant on the east level and the east block (lidar 22 m blocks, NAIP), and the east skylight strip
  for (const [a, b, c, d, z] of [[36, 50, 46, 82, 22.2], [36, -88, 46, -60, 22.2], [18, -52, 28, -20, 33.4], [18, 8, 28, 40, 33.4], [18, 70, 26, 92, 33.0], [18, -100, 26, -80, 33.0]] as [number, number, number, number, number][]) {
    box(P.wall, P.flat, [[a, b], [c, b], [c, d], [a, d]], z > 30 ? 30.8 : 19, z)
    if (detail) panelRow(P.flat, [a, b], [c, b], (z > 30 ? 30.8 : 19) + 0.6, z - 0.6, { bay: 1.2, gap: 0.8, end: 0.4, out: 0.06 })
  }
  for (const [y0, y1] of [[-46, -8], [4, 40]]) {
    P.x.quad([33.5, y0, 19.15], [41, y0, 19.15], [41, y1, 19.15], [33.5, y1, 19.15])
  }
  // the white trusses are floodlit at night (Dahlström's night photo); the faces looking up barely
  return materials(P, SFO.glass, { ...SFO.trim, floodlight: (_p: V3, n: V3) => (n[2] > 0.8 ? 0.15 : 0.8) })
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 41.6 }
  await writeModel('sf-sfo-international-terminal.glb', 'SFO International Terminal', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('sf-sfo-international-terminal.detail.glb', 'SFO International Terminal', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
