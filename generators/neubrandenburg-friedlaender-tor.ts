/**
 * Friedländer Tor, Neubrandenburg: one of the town's four brick Gothic gates,
 * the whole complex in one model. From the town (-x) to the
 * field (+x): the main gate with its stair turret, the gate lane
 * between two arcaded walls, the two half-timbered houses built against them
 * (the gate café on the north-west side, the registry office on the south-east
 * side) and the outer gate. The round Zingel in front stands apart and is not
 * part of it. De.wikipedia dates the gate to the first half of the 14th century,
 * its town side and stair turret to the third quarter of the 15th, and calls it
 * the most completely preserved of the four:
 * https://de.wikipedia.org/wiki/Friedl%C3%A4nder_Tor
 *
 * This file also holds the brick Gothic kit (faces, pointed arch rows, sunk
 * niches, ribs, courses, gablets) that other Neubrandenburg gates import.
 *
 * Frame: +x the field side (street bearing 68.4 degrees), +y the north-west
 * side, placed with bearing 338.4. y = 0 is the lowest map terrain under the
 * footprint; the street lies GM, GL and GV above it at the three parts.
 *
 * Evidence
 *  - OpenStreetMap (ODbL): ways 110658118, 252602835, 252602836, 39810650,
 *    896299097, 896299098, for the plan.
 *  - (c) GeoBasis-DE/M-V: DOM1 surface model, DGM1 terrain, DOP orthophoto,
 *    for ridge and eaves heights, roof shapes and the depth of the outer gate.
 *  - Measured section and reconstruction drawing of 1903, Wikimedia Commons,
 *    public domain: heights of the main gate (passage 5.2 m, eaves 11.6,
 *    ledge 12.4, ridge 18.9, pinnacle tips about 24.4), of the lane walls
 *    (3.9) and of the outer gate (passage 6.35, eaves 9.95, ridge 12.4).
 *  - Photographs on Wikimedia Commons: Horst-schlaemma (2009, public domain),
 *    Botaurus (2007, public domain), Tilman2007 (2007, CC BY-SA 3.0),
 *    Anaconda74 (2018, CC0). Titles and links are in the catalog entry.
 *
 * Estimated from the photographs: widths of niches and windows, profiles,
 * depth of relief, the stair turret's roof, the timber framing of the houses.
 * Invented: the outer gate's north-west end gable as a mirror of the
 * south-east one, the parts of the houses' rear walls no photo shows, and the
 * exact number of niches behind the houses.
 *
 * OSM draws the outer gate 7 m deep; the surface model, the orthophoto and the
 * section all give about 4.3 m, which is what stands here.
 *
 * Six materials: the backs of blind niches and all tiled roofs are a darker
 * brick, so that relief and roofs stand apart from the walls on a map; the
 * green shutters and doors share the timber colour.
 */
import { closeBacks } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { carpenter } from './neubrandenburg-timber'
import { PALETTE, finish } from './palette'

export type XY = [number, number]
export type Mat = { part: Part; material: MaterialSpec }

// ---------------------------------------------------------------------------
// Kit

export const nz = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / l, v[1] / l, v[2] / l]
}
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const sb = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]

/** A flat convex polygon, fanned from its first point, facing `n`. */
export function poly(p: Part, pts: V3[], n?: V3) {
  const m = n ?? nz(crs(sb(pts[1], pts[0]), sb(pts[2], pts[0])))
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[0], b = pts[i], c = pts[i + 1]
    const g = crs(sb(b, a), sb(c, a))
    if (Math.hypot(g[0], g[1], g[2]) < 1e-9) continue
    p.tri(a, b, c, [0, 0], [0, 0], [0, 0], [m, m, m])
  }
}

/** Extrude a convex ring (counter-clockwise from above) between two heights. */
export function prism(p: Part, ring: XY[], z0: number, z1: number, top = true, bottom = false) {
  const k = ring.length
  for (let i = 0; i < k; i++) {
    const a = ring[i], b = ring[(i + 1) % k]
    const n: V3 = nz([b[1] - a[1], a[0] - b[0], 0])
    poly(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], n)
  }
  if (top) poly(p, ring.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (bottom) poly(p, [...ring].reverse().map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}

/** Loft between rings of equal length (counter-clockwise from above), flat faces. */
export function loft(p: Part, rings: V3[][]) {
  const k = rings[0].length
  for (let r = 0; r < rings.length - 1; r++)
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k
      const a = rings[r][i], b = rings[r][j], c = rings[r + 1][j], d = rings[r + 1][i]
      const top = Math.hypot(c[0] - d[0], c[1] - d[1], c[2] - d[2]) < 1e-6
      const n = top ? nz(crs(sb(b, a), sb(c, a))) : nz(crs(sb(b, a), sb(d, a)))
      if (top) poly(p, [a, b, c], n)
      else if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1e-6) poly(p, [a, c, d], nz(crs(sb(c, a), sb(d, a))))
      else poly(p, [a, b, c, d], n)
    }
}

export const T8 = Math.tan(Math.PI / 8)
export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A rectangle about (cx, cy) with chamfered corners, counter-clockwise, 8 points. */
export function chamfered(cx: number, cy: number, hx: number, hy: number, c: number): XY[] {
  return [
    [cx + hx, cy - hy + c], [cx + hx, cy + hy - c], [cx + hx - c, cy + hy], [cx - hx + c, cy + hy],
    [cx - hx, cy + hy - c], [cx - hx, cy - hy + c], [cx - hx + c, cy - hy], [cx + hx - c, cy - hy],
  ]
}
export const octagon = (cx: number, cy: number, a: number) => chamfered(cx, cy, a, a, a * (1 - T8))
export const at = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])

/** A wall face: a point on it at the street (heights on the face count from there), its outward normal; u runs to the right seen from outside. */
export type Face = { o: V3; U: V3; n: V3 }
export const faceAt = (cx: number, cy: number, nx: number, ny: number, z = 0): Face => ({ o: [cx, cy, z], U: [-ny, nx, 0], n: [nx, ny, 0] })
export const fp = (f: Face, u: number, z: number, off = 0): V3 => [f.o[0] + f.U[0] * u + f.n[0] * off, f.o[1] + f.U[1] * u + f.n[1] * off, f.o[2] + z]
const dirOn = (f: Face, du: number, dz: number, dn = 0): V3 => nz([f.U[0] * du + f.n[0] * dn, f.U[1] * du + f.n[1] * dn, dz])

/** A convex flat panel on a face, `off` in front of it. */
export function panel(p: Part, f: Face, pts: XY[], off: number) {
  poly(p, pts.map(([u, z]) => fp(f, u, z, off)), f.n)
}

/** A row profile: [uLeft, uRight, z] from bottom to top; any shape whose every level is one interval. */
export type Rows = [number, number, number][]

/** The front of a row profile, flat on a face. */
export function band(p: Part, f: Face, rows: Rows, off: number) {
  for (let i = 0; i + 1 < rows.length; i++) {
    const [a0, b0, z0] = rows[i], [a1, b1, z1] = rows[i + 1]
    poly(p, [fp(f, a0, z0, off), fp(f, b0, z0, off), fp(f, b1, z1, off), fp(f, a1, z1, off)], f.n)
  }
}

/** A row profile extruded from `d0` to `d1` in front of a face: front, sides, top (and bottom). */
export function bandSlab(p: Part, f: Face, rows: Rows, d0: number, d1: number, bottom = false) {
  band(p, f, rows, d1)
  for (let i = 0; i + 1 < rows.length; i++) {
    const [a0, b0, z0] = rows[i], [a1, b1, z1] = rows[i + 1]
    // right edge: outward (dz, -du); left edge: (-dz, du) with du along the edge
    if (Math.hypot(b1 - b0, z1 - z0) > 1e-6) {
      const n = dirOn(f, z1 - z0, -(b1 - b0))
      poly(p, [fp(f, b0, z0, d1), fp(f, b0, z0, d0), fp(f, b1, z1, d0), fp(f, b1, z1, d1)], n)
    }
    if (Math.hypot(a1 - a0, z1 - z0) > 1e-6) {
      const n = dirOn(f, -(z1 - z0), a1 - a0)
      poly(p, [fp(f, a0, z0, d0), fp(f, a0, z0, d1), fp(f, a1, z1, d1), fp(f, a1, z1, d0)], n)
    }
  }
  const [ta, tb, tz] = rows[rows.length - 1]
  if (tb - ta > 1e-6) poly(p, [fp(f, ta, tz, d1), fp(f, tb, tz, d1), fp(f, tb, tz, d0), fp(f, ta, tz, d0)], [0, 0, 1])
  if (bottom) {
    const [ba, bb, bz] = rows[0]
    poly(p, [fp(f, ba, bz, d0), fp(f, bb, bz, d0), fp(f, bb, bz, d1), fp(f, ba, bz, d1)], [0, 0, -1])
  }
}

/** The back of a row profile at `d` in front of a face, looking into the wall. */
export function backBand(p: Part, f: Face, rows: Rows, d: number) {
  const g: Face = { o: [f.o[0] + f.n[0] * d, f.o[1] + f.n[1] * d, f.o[2]], U: [-f.U[0], -f.U[1], 0], n: [-f.n[0], -f.n[1], 0] }
  band(p, g, rows.map(([a, b, z]) => [-b, -a, z] as [number, number, number]), 0)
}

/** A box standing proud of a face, u0..u1, z0..z1, from d0 to d1. */
export function faceBox(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d1: number, d0 = -0.05, bottom = true) {
  bandSlab(p, f, [[u0, u1, z0], [u0, u1, z1]], d0, d1, bottom)
}

/**
 * An arch as rows: jambs from z0, springing at zs, k = 0.5 round, k = 1
 * equilateral pointed. Centred on uc with half-width hw.
 */
export function archRows(uc: number, hw: number, z0: number, zs: number, k = 0.5, seg = 8): Rows {
  const rows: Rows = [[uc - hw, uc + hw, z0], [uc - hw, uc + hw, zs]]
  const R = k * 2 * hw
  const cr = hw - R // centre of the right half's arc, relative to uc
  const tmax = Math.acos(Math.max(-1, Math.min(1, -cr / R)))
  for (let i = 1; i <= seg; i++) {
    const t = (tmax * i) / seg
    const u = Math.max(0, cr + R * Math.cos(t))
    rows.push([uc - u, uc + u, zs + R * Math.sin(t)])
  }
  return rows
}

/** Rows of a straight-sided (stepped or sloped) outline from points [halfWidth, z]. */
export const symRows = (uc: number, pts: XY[]): Rows => pts.map(([h, z]) => [uc - h, uc + h, z])

/** A rectangle of wall u0..u1, z0..z1 with an arch-shaped hole (rows centred, inside it). */
export function wallWithHole(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, hole: Rows, off = 0) {
  const [ha, hb] = [hole[0][0], hole[0][1]]
  panel(p, f, [[u0, z0], [ha, z0], [ha, z1], [u0, z1]], off)
  panel(p, f, [[hb, z0], [u1, z0], [u1, z1], [hb, z1]], off)
  for (let i = 0; i + 1 < hole.length; i++) {
    const [a0, b0, y0] = hole[i], [a1, b1, y1] = hole[i + 1]
    if (Math.abs(b1 - b0) > 1e-6) panel(p, f, [[b1, y1], [b0, y0], [b0, z1], [b1, z1]].reverse() as XY[], off)
    if (Math.abs(a1 - a0) > 1e-6) panel(p, f, [[a0, y0], [a1, y1], [a1, z1], [a0, z1]].reverse() as XY[], off)
  }
  // the strip over the apex
  const [ta, tb, tz] = hole[hole.length - 1]
  if (tb - ta > 1e-6) panel(p, f, [[ta, tz], [tb, tz], [tb, z1], [ta, z1]], off)
}

/** The intrados of an arch-shaped hole, from d0 to d1 off the face (d1 < d0 runs into the wall). */
export function tunnel(p: Part, f: Face, hole: Rows, d0: number, d1: number) {
  for (let i = 0; i + 1 < hole.length; i++) {
    const [a0, b0, z0] = hole[i], [a1, b1, z1] = hole[i + 1]
    const uc = (a0 + b0) / 2
    // right side: normal into the passage (-dz, du); left mirrored
    if (Math.hypot(b1 - b0, z1 - z0) > 1e-6) {
      const n = dirOn(f, -(z1 - z0), b1 - b0)
      poly(p, [fp(f, b0, z0, d0), fp(f, b1, z1, d0), fp(f, b1, z1, d1), fp(f, b0, z0, d1)], n)
    }
    if (Math.hypot(a1 - a0, z1 - z0) > 1e-6) {
      // left side: normal into the passage (dz, -du), so the vault's left half faces down
      const n = dirOn(f, z1 - z0, -(a1 - a0))
      poly(p, [fp(f, a0, z0, d0), fp(f, a1, z1, d0), fp(f, a1, z1, d1), fp(f, a0, z0, d1)], n)
    }
  }
  const [ta, tb, tz] = hole[hole.length - 1]
  if (tb - ta > 1e-6) poly(p, [fp(f, ta, tz, d0), fp(f, tb, tz, d0), fp(f, tb, tz, d1), fp(f, ta, tz, d1)], [0, 0, -1])
}

/** A ring between two concentric arch outlines (an arch's voussoir band), flat at `off`, from the springing up. */
export function archRing(p: Part, f: Face, uc: number, hwIn: number, hwOut: number, z0: number, zs: number, k: number, seg: number, off: number) {
  const o = archRows(uc, hwOut, z0, zs, k, seg), i = archRows(uc, hwIn, z0, zs, k, seg)
  for (let r = 0; r + 1 < o.length; r++) {
    for (const side of [0, 1] as const) {
      const a = [o[r][side], o[r][2]] as XY, b = [o[r + 1][side], o[r + 1][2]] as XY
      const c = [i[r + 1][side], i[r + 1][2]] as XY, d = [i[r][side], i[r][2]] as XY
      if (r === 0) continue // the jambs are drawn by the caller when wanted
      panel(p, f, side ? [d, a, b, c] : [a, d, c, b], off)
    }
  }
}

/** A small faceted ball. */
export function ball(p: Part, x: number, y: number, z: number, r: number, n: number) {
  const rings: V3[][] = []
  const m = Math.max(3, Math.round(n / 2))
  for (let i = 1; i < m; i++) {
    const t = -Math.PI / 2 + (Math.PI * i) / m
    const rr = r * Math.cos(t), zz = z + r * Math.sin(t)
    rings.push(Array.from({ length: n }, (_, k) => [x + rr * Math.cos((2 * Math.PI * k) / n), y + rr * Math.sin((2 * Math.PI * k) / n), zz] as V3))
  }
  loft(p, rings)
  const bot: V3 = [x, y, z - r], top: V3 = [x, y, z + r]
  for (let k = 0; k < n; k++) {
    const j = (k + 1) % n
    poly(p, [rings[0][j], rings[0][k], bot])
    poly(p, [rings[rings.length - 1][k], rings[rings.length - 1][j], top])
  }
}

/** The edges of a row profile between `d0` and `d1` in front of a face: sides, steps and top, no front or back. */
export function rim(p: Part, f: Face, rows: Rows, d0: number, d1: number) {
  const q = new Part()
  bandSlab(q, f, rows, d0, d1)
  // bandSlab draws its front first; copy what follows it
  const front = new Part()
  band(front, f, rows, d1)
  p.pos.push(...q.pos.slice(front.pos.length))
  p.nrm.push(...q.nrm.slice(front.nrm.length))
  p.uv.push(...q.uv.slice(front.uv.length))
}

/** A round hole or panel as rows. */
export function discRows(uc: number, zc: number, r: number, n: number): Rows {
  const rows: Rows = []
  for (let i = 0; i <= n; i++) {
    const t = -Math.PI / 2 + (Math.PI * i) / n
    const h = i === 0 || i === n ? 0 : r * Math.cos(t)
    rows.push([uc - h, uc + h, zc + r * Math.sin(t)])
  }
  return rows
}

/** An opening under a segmental arch: jambs to zs, then a flat arc rising by `rise`. */
export function segRows(uc: number, hw: number, z0: number, zs: number, rise: number, seg: number): Rows {
  const R = (hw * hw + rise * rise) / (2 * rise), tm = Math.asin(Math.min(1, hw / R))
  const rows: Rows = [[uc - hw, uc + hw, z0], [uc - hw, uc + hw, zs]]
  for (let i = 1; i <= seg; i++) {
    const t = tm * (1 - i / seg), u = R * Math.sin(t)
    rows.push([uc - u, uc + u, zs + rise - R + R * Math.cos(t)])
  }
  return rows
}

/** An arch outline `w` outside `archRows(uc, hw, z0, zs, k)`, the same distance all along the arch. */
export function archOut(uc: number, hw: number, w: number, z0: number, zs: number, k: number, seg: number): Rows {
  const R = k * 2 * hw, cr = hw - R, Q = R + w
  const tm = Math.acos(Math.max(-1, Math.min(1, -cr / Q)))
  const rows: Rows = [[uc - hw - w, uc + hw + w, z0], [uc - hw - w, uc + hw + w, zs]]
  for (let i = 1; i <= seg; i++) {
    const u = i === seg ? 0 : Math.max(0, cr + Q * Math.cos((tm * i) / seg))
    rows.push([uc - u, uc + u, zs + Q * Math.sin((tm * i) / seg)])
  }
  return rows
}

/** A flat wall of any row outline with any number of row-shaped holes (which may run past the outline's top or foot). */
export function holedWall(p: Part, f: Face, outline: Rows, holes: Rows[], off = 0) {
  const lo = outline[0][2], hi = outline[outline.length - 1][2]
  const cuts = [...outline, ...holes.flat()].map((r) => r[2]).filter((z) => z >= lo && z <= hi).sort((a, b) => a - b)
  const zs = cuts.filter((z, i) => i === 0 || z - cuts[i - 1] > 1e-6)
  const span = (rows: Rows, m: number, z: number): XY | null => {
    for (let i = 0; i + 1 < rows.length; i++) {
      const [a0, b0, y0] = rows[i], [a1, b1, y1] = rows[i + 1]
      if (y1 - y0 < 1e-6 || m < y0 || m > y1) continue
      const t = Math.max(0, Math.min(1, (z - y0) / (y1 - y0)))
      return [a0 + (a1 - a0) * t, b0 + (b1 - b0) * t]
    }
    return null
  }
  const open: [number, XY, number, XY][] = [] // pieces: foot height, left and right there, head height, left and right
  for (let i = 0; i + 1 < zs.length; i++) {
    const z0 = zs[i], z1 = zs[i + 1], m = (z0 + z1) / 2
    const o0 = span(outline, m, z0)!, o1 = span(outline, m, z1)!
    const cut = holes.map((h) => [span(h, m, z0), span(h, m, z1)] as const).filter((c) => c[0] && c[1]) as [XY, XY][]
    cut.sort((a, b) => a[0][0] + a[1][0] - b[0][0] - b[1][0])
    let l0 = o0[0], l1 = o1[0]
    for (const [c0, c1] of [...cut, [[o0[1], 0], [o1[1], 0]] as [XY, XY]]) {
      if (c0[0] - l0 > 1e-6 || c1[0] - l1 > 1e-6) {
        // grow the piece below when both its edges run straight on
        const slope = (z: number, a: number, b: number) => (b - a) / (z1 - z)
        const k = open.findIndex((q) => Math.abs(q[2] - z0) < 1e-9 && Math.abs(q[3][0] - l0) < 1e-6 && Math.abs(q[3][1] - c0[0]) < 1e-6
          && Math.abs((q[3][0] - q[1][0]) / (q[2] - q[0]) - slope(z0, l0, l1)) < 1e-6 && Math.abs((q[3][1] - q[1][1]) / (q[2] - q[0]) - slope(z0, c0[0], c1[0])) < 1e-6)
        if (k >= 0) { open[k][2] = z1; open[k][3] = [l1, c1[0]] }
        else open.push([z0, [l0, c0[0]], z1, [l1, c1[0]]])
      }
      l0 = c0[1]; l1 = c1[1]
    }
  }
  for (const [z0, a, z1, b] of open) panel(p, f, [[a[0], z0], [a[1], z0], [b[1], z1], [b[0], z1]], off)
}

/** The sides and sill of a niche, from d0 in to d1; `rise` slopes the sill up towards the back. */
export function niche(p: Part, f: Face, hole: Rows, d0: number, d1: number, rise = 0) {
  tunnel(p, f, hole, d0, d1)
  const [a, b, z] = hole[0]
  if (b - a > 1e-6) poly(p, [fp(f, a, z, d0), fp(f, b, z, d0), fp(f, b, z + rise, d1), fp(f, a, z + rise, d1)], nz([f.n[0] * rise, f.n[1] * rise, d0 - d1]))
}

/** A raised rib of constant width round an arch (from its springing, or from `foot` when given), d0 to d1 off a face. */
export function archRib(p: Part, f: Face, uc: number, hw: number, w: number, zs: number, k: number, seg: number, d0: number, d1: number, foot?: number) {
  const skip = foot === undefined ? 1 : 0
  const inn = archRows(uc, hw, foot ?? zs, zs, k, seg).slice(skip), out = archOut(uc, hw, w, foot ?? zs, zs, k, seg).slice(skip)
  for (const s of [0, 1] as const) ribStrip(p, f, inn.map((r) => [r[s], r[2]]), out.map((r) => [r[s], r[2]]), d0, d1)
}

/** A raised ring round a disc. */
export function discRib(p: Part, f: Face, uc: number, zc: number, r: number, w: number, n: number, d0: number, d1: number) {
  const c = (q: number): XY[] => Array.from({ length: n + 1 }, (_, i) => [uc + q * Math.cos((2 * Math.PI * i) / n), zc + q * Math.sin((2 * Math.PI * i) / n)])
  ribStrip(p, f, c(r), c(r + w), d0, d1, true)
}

/** A strip between two polylines of equal length, raised from d0 to d1: front, both edges, open ends capped. */
export function ribStrip(p: Part, f: Face, inn: XY[], out: XY[], d0: number, d1: number, closed = false) {
  const side = (a: XY, b: XY, away: XY) => {
    let n = dirOn(f, b[1] - a[1], -(b[0] - a[0]))
    const m: XY = [(a[0] + b[0]) / 2 - away[0], (a[1] + b[1]) / 2 - away[1]]
    const g = (n[0] * f.U[0] + n[1] * f.U[1]) * m[0] + n[2] * m[1]
    if (g < 0) n = [-n[0], -n[1], -n[2]]
    poly(p, [fp(f, a[0], a[1], d0), fp(f, b[0], b[1], d0), fp(f, b[0], b[1], d1), fp(f, a[0], a[1], d1)], n)
  }
  for (let i = 0; i + 1 < inn.length; i++) {
    panel(p, f, [inn[i], out[i], out[i + 1], inn[i + 1]], d1)
    side(out[i], out[i + 1], inn[i])
    side(inn[i], inn[i + 1], out[i])
  }
  if (closed) return
  const e = inn.length - 1
  side(inn[0], out[0], inn[1])
  if (Math.hypot(inn[e][0] - out[e][0], 0) > 1e-6) side(inn[e], out[e], inn[e - 1])
}

/** A convex outline raised from d0 to d1 off a face: front and edges. */
export function raised(p: Part, f: Face, pts: XY[], d0: number, d1: number) {
  const c: XY = [pts.reduce((t, q) => t + q[0], 0) / pts.length, pts.reduce((t, q) => t + q[1], 0) / pts.length]
  panel(p, f, pts, d1)
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    let n = dirOn(f, b[1] - a[1], -(b[0] - a[0]))
    if (((n[0] * f.U[0] + n[1] * f.U[1]) * ((a[0] + b[0]) / 2 - c[0])) + n[2] * ((a[1] + b[1]) / 2 - c[1]) < 0) n = [-n[0], -n[1], -n[2]]
    poly(p, [fp(f, a[0], a[1], d0), fp(f, b[0], b[1], d0), fp(f, b[0], b[1], d1), fp(f, a[0], a[1], d1)], n)
  }
}

/**
 * A string course with a weathered top: soffit at z0, front `d` proud up to z1, sloping back to `di` at zt.
 * m0/m1 mitre an end round the building's corner (the end then runs out as far as the course stands proud).
 */
export function course(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, zt: number, d: number, m0 = false, m1 = false, di = 0) {
  const L = (o: number) => (m0 ? u0 - o : u0), R = (o: number) => (m1 ? u1 + o : u1)
  const base = Math.min(0, di)
  poly(p, [fp(f, L(base), z0, base), fp(f, R(base), z0, base), fp(f, R(d), z0, d), fp(f, L(d), z0, d)], [0, 0, -1])
  poly(p, [fp(f, L(d), z0, d), fp(f, R(d), z0, d), fp(f, R(d), z1, d), fp(f, L(d), z1, d)], f.n)
  poly(p, [fp(f, L(d), z1, d), fp(f, R(d), z1, d), fp(f, R(di), zt, di), fp(f, L(di), zt, di)], nz([f.n[0] * (zt - z1), f.n[1] * (zt - z1), d - di]))
  for (const [on, u, s] of [[!m0, u0, -1], [!m1, u1, 1]] as [boolean, number, number][])
    if (on) poly(p, [fp(f, u, z0, base), fp(f, u, z0, d), fp(f, u, z1, d), fp(f, u, zt, di)], dirOn(f, s, 0))
}

/** A box on a face closed on all six sides. */
export function closedBox(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d1: number, d0: number) {
  faceBox(p, f, u0, u1, z0, z1, d1, d0)
  backBand(p, f, [[u0, u1, z0], [u0, u1, z1]], d0)
}

/** Check budgets and write a GLB to models/. */
export async function writeModel(name: string, file: string, parts: Mat[], maxTris: number, maxBytes: number, source: string) {
  const used = parts.filter(({ part }) => part.triangles)
  if (file.endsWith('.detail.glb')) closeBacks(used, 1500) // where the back of a face shows
  const tris = used.reduce((t, { part }) => t + part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', source, frame: 'Y up, -Z north, +X east, metres; origin at ground anchor' })
  if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  console.log(`models/${file}: ${tris} triangles, ${glb.length} bytes (${used.map((l) => `${l.material.name} ${l.part.triangles}`).join(', ')})`)
}


// ---------------------------------------------------------------------------
// More kit for the Neubrandenburg gates

export const box = (u0: number, u1: number, z0: number, z1: number): Rows => [[u0, u1, z0], [u0, u1, z1]]

/** Cut `hole` from d0 to d1 (inward negative): its sides in `side`, its back in `back`. */
export function sink(f: Face, hole: Rows, d0: number, d1: number, side: Part, back: Part | null, rise = 0) {
  niche(side, f, hole, d0, d1, rise)
  if (back) band(back, f, hole, d1)
}

/** A flat convex polygon with a vertical thickness: top, underside and every edge. Points counter-clockwise from above. */
export function plate(p: Part, pts: V3[], t: number) {
  const n = pts.length
  const area = pts.reduce((s, a, i) => s + a[0] * pts[(i + 1) % n][1] - a[1] * pts[(i + 1) % n][0], 0)
  const top = area < 0 ? [...pts].reverse() : pts
  const low = top.map(([x, y, z]): V3 => [x, y, z - t])
  poly(p, top)
  poly(p, [...low].reverse())
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    poly(p, [low[i], low[j], top[j], top[i]])
  }
}

/** A beam of half-timbering on a face: a bar of width w between two points, raised. */
export function beam(p: Part, f: Face, a: XY, b: XY, w: number, d = 0.07) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), z = ((b[0] - a[0]) / l) * (w / 2)
  raised(p, f, [[a[0] - x, a[1] - z], [b[0] - x, b[1] - z], [b[0] + x, b[1] + z], [a[0] + x, a[1] + z]], 0, d)
}

/** An openwork rosette: a sunk dark disc with a ring of brick petals standing in it. */
export function rosette(brick: Part, dark: Part, f: Face, u: number, z: number, r: number, d0: number, depth: number, petals: number) {
  niche(brick, f, discRows(u, z, r, 8), d0, d0 - depth)
  band(dark, f, discRows(u, z, r, 8), d0 - depth)
  for (let i = 0; i < petals; i++) {
    const t = (2 * Math.PI * i) / petals + Math.PI / petals, c = Math.cos(t), s = Math.sin(t), w = r * 0.13
    raised(brick, f, [[u - s * w, z + c * w], [u + c * r - s * w, z + s * r + c * w], [u + c * r + s * w, z + s * r - c * w], [u + s * w, z - c * w]], d0 - depth, d0 - depth * 0.35)
  }
}

/** A lattice of brick diamonds in a tall sunk panel (the openwork of the pinnacles). */
export function lattice(brick: Part, dark: Part, f: Face, hole: Rows, n: number, depth: number) {
  sink(f, hole, 0, -depth, brick, dark)
  const [a, b, z0] = hole[0], z1 = hole[1][2], h = (z1 - z0) / n, w = 0.045
  for (let i = 0; i < n; i++) for (const s of [0, 1]) {
    const p: XY = [s ? b : a, z0 + i * h], q: XY = [s ? a : b, z0 + (i + 1) * h]
    raised(brick, f, [[p[0], p[1]], [p[0], p[1] + w * 2], [q[0], q[1]], [q[0], q[1] - w * 2]], -depth, -depth * (s ? 0.3 : 0.35))
  }
}

/** A regular polygon ring, counter-clockwise; `turn` in steps of one corner. */
export const ngon = (cx: number, cy: number, r: number, n: number, turn = 0.5): XY[] =>
  Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * (i + turn)) / n), cy + r * Math.sin((2 * Math.PI * (i + turn)) / n)] as XY)

/** Small flower finial on a spire: stem, collar, bud. */
export function finial(p: Part, x: number, y: number, z: number, h: number, r: number, D: boolean) {
  const ring = (q: number, t: number) => at(ngon(x, y, q, D ? 6 : 4), t)
  if (D) loft(p, [ring(r * 0.45, z - 0.1), ring(r * 0.4, z + h * 0.3), ring(r, z + h * 0.42), ring(r * 0.45, z + h * 0.55), ring(r * 0.5, z + h * 0.72), ring(r * 1.1, z + h * 0.88), ring(0, z + h)])
  else loft(p, [ring(r, z - 0.1), ring(0, z + h)])
}

// ---------------------------------------------------------------------------
// The Friedländer Tor. x along the street, towards the field; y across it.

/** Street level on the map's terrain above y = 0: at the main gate, along the lane, at the outer gate. */
const GM = 0.8, GL = 0.68, GV = 0.55

/** The outer gate's flat pointed arch, read off Tilman2007's 015. */
const FLAT: XY[] = [[1, 0], [0.97, 0.123], [0.912, 0.262], [0.825, 0.4], [0.709, 0.538], [0.556, 0.681], [0.391, 0.804], [0.2, 0.912], [0, 1]]
const flatArch = (hw: number, z0: number, zs: number, apex: number, D: boolean): Rows =>
  [[-hw, hw, z0] as [number, number, number], ...FLAT.filter((_, i) => D || i % 2 === 0).map(([u, v]): [number, number, number] => [-u * hw, u * hw, zs + v * (apex - zs)])]

export function build(detail: boolean): Mat[] {
  const brick = new Part(), white = new Part(), dark = new Part(), win = new Part(), deep = new Part(), stone = new Part()
  const D = detail, small = D ? 4 : 1

  /** A wall with everything cut in it: holes listed as they are sunk. */
  const wall = (p: Part, f: Face, outline: Rows, holes: Rows[], off = 0) => holedWall(p, f, outline, holes, off)

  for (const part of [mainGate, lane, northHouse, southHouse, outerGate]) part()

  // ------------------------------------------------------------------ main gate
  function mainGate() {
    const X0 = -30.1, X1 = -22.1, YC = -0.3, H = 4.95, XC = (X0 + X1) / 2, L = (X1 - X0) / 2
    const T = faceAt(X0, YC, -1, 0, GM), F = faceAt(X1, YC, 1, 0, GM), N = faceAt(XC, YC + H, 0, 1, GM), S = faceAt(XC, YC - H, 0, -1, GM)
    const EAVE = 11.6, LEDGE = 12.4, RIDGE = 18.7, TB = 1.3, TF = 0.7
    const pass = archRows(0, 2.1, -GM, 2.3, 0.75, D ? 9 : 4)

    // --- passage: jambs and pointed vault, higher in the middle
    const inner = archRows(0, 2.45, -GM, 2.8, 0.8, D ? 9 : 4)
    if (D) {
      tunnel(brick, T, pass, 0, -1.5)
      tunnel(brick, F, pass, 0, -1.5)
      tunnel(brick, T, inner, -1.5, -(2 * L - 1.5))
      const a: Face = faceAt(X0 + 1.5, YC, 1, 0, GM), b: Face = faceAt(X1 - 1.5, YC, -1, 0, GM)
      wall(brick, a, inner, [pass])
      wall(brick, b, inner, [pass])
    } else tunnel(brick, T, pass, 0, -2 * L)

    // --- town side: frieze, seven blind arches, frieze, ledge
    {
      const holes: Rows[] = [pass]
      for (let i = -3; i <= 3; i++) {
        const u = i * 1.325 + 0.04, lit = Math.abs(i) < 3
        const out = segRows(u, 0.5, 6.75, 11.38, 0.36, small), inn = segRows(u, 0.34, 6.75, 11.12, 0.3, small)
        if (D) {
          holes.push(out)
          niche(brick, T, out, 0, -0.14)
          wall(brick, T, out, [inn], -0.14)
          niche(brick, T, inn, -0.14, -0.3, 0.1)
          const slit = segRows(u + 0.02, 0.17, 9.75, 10.98, 0.12, 2)
          wall(deep, T, inn, lit ? [slit] : [], -0.3)
          if (lit) sink(T, slit, -0.3, -0.45, brick, win)
        } else {
          const one = segRows(u, 0.43, 6.75, 11.3, 0.34, 2)
          holes.push(one)
          sink(T, one, 0, -0.25, brick, deep)
          if (lit) band(win, T, box(u - 0.17, u + 0.17, 9.75, 11.0), -0.18)
        }
      }
      // the two friezes: brick teeth standing over a dark recess
      const frieze = (z0: number, z1: number, u0: number, u1: number) => {
        if (!D) return
        const h = box(u0, u1, z0, z1)
        holes.push(h)
        sink(T, h, 0, -0.12, brick, deep)
        const n = Math.round((u1 - u0) / 0.36), w = (u1 - u0) / n
        for (let i = 0; i < n; i++) {
          const a = u0 + i * w
          raised(brick, T, [[a, z1], [a + w * 0.3, z0 + 0.04], [a + w * 0.7, z0 + 0.04], [a + w, z1]], -0.12, -0.01)
        }
      }
      frieze(6.08, 6.42, -4.6, 4.75)
      frieze(11.95, 12.22, -4.55, 4.55)
      wall(brick, T, box(-H, H, -GM, LEDGE), holes)
      course(brick, T, -H, H, 6.5, 6.58, 6.7, 0.07)
      course(brick, T, -H, H, 12.2, 12.32, LEDGE, 0.12)
      if (D) archRib(brick, T, 0, 2.1, 0.36, 2.3, 0.75, 9, 0, 0.06)
      for (const s of [-1, 1]) faceBox(stone, T, s < 0 ? -H - 0.07 : 2.1, s < 0 ? -2.1 : H + 0.01, -GM, 1.4, 0.07, 0, false)
    }
    // the wall head the gable stands on
    poly(brick, [[X0, YC - H, GM + LEDGE], [X0 + TB, YC - H, GM + LEDGE], [X0 + TB, YC + H, GM + LEDGE], [X0, YC + H, GM + LEDGE]], [0, 0, 1])
    poly(brick, [[X0 + TB, YC - H, GM + EAVE - 0.2], [X0 + TB, YC + H, GM + EAVE - 0.2], [X0 + TB, YC + H, GM + LEDGE], [X0 + TB, YC - H, GM + LEDGE]], [1, 0, 0])

    // --- town gable: four octagonal pinnacles, three gabled bays between them
    const AP = 0.65 // apothem
    const pinnacle = (u: number, zE: number) => {
      const x = X0 + 0.12 + AP, y = YC - u, R = AP / Math.cos(Math.PI / 8), z0 = GM + LEDGE, z = GM + zE
      const ring = ngon(x, y, R, 8), over = ngon(x, y, D ? R + 0.1 : R, 8)
      prism(D ? deep : brick, ring, z0, z, false)
      if (D) loft(brick, [at(ring, z - 0.1), at(over, z)])
      const tip: V3 = [x, y, z + 2.0]
      for (let i = 0; i < 8; i++) {
        const a = over[i], b = over[(i + 1) % 8], c = over[(i + 2) % 8]
        const mid = (p: XY, q: XY, k: number, h: number): V3 => [x + ((p[0] + q[0]) / 2 - x) * k, y + ((p[1] + q[1]) / 2 - y) * k, z + h]
        const A: V3 = [a[0], a[1], z], Bq: V3 = [b[0], b[1], z]
        if (D) {
          // an upright gablet on every side, its little roof running back into the spire
          const m = mid(a, b, 0.97, 0.9), back = mid(a, b, 0.5, 0.9)
          poly(brick, [A, Bq, m])
          poly(brick, [Bq, back, m])
          poly(brick, [A, m, back])
          const q = (p: XY): V3 => [x + (p[0] - x) * 0.86, y + (p[1] - y) * 0.86, z]
          poly(brick, [q(a), q(b), tip])
        } else {
          const m = mid(a, b, 0.62, 1.2), k = mid(b, c, 0.62, 1.2)
          poly(brick, [A, Bq, m])
          poly(brick, [Bq, tip, m])
          poly(brick, [Bq, k, tip])
        }
      }
      if (D) for (let i = 0; i < 8; i++) {
        // round shafts on the corners, a small dark lancet under each gablet
        const [vx, vy] = ring[i]
        prism(brick, ngon(vx, vy, 0.13, 6, 0), z0, z - 0.06, false)
        const a = ring[i], b = ring[(i + 1) % 8], nx = (a[0] + b[0]) / 2 - x, ny = (a[1] + b[1]) / 2 - y, l = Math.hypot(nx, ny)
        const f = faceAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, nx / l, ny / l, 0)
        bandSlab(dark, f, archRows(0, 0.12, z - 0.6, z - 0.28, 0.9, 2), -0.02, 0.06, true)
      }
      finial(stone, x, y, z + 1.92, 0.75, 0.14, D)
    }
    for (const s of [-1, 1]) { pinnacle(s * 4.03, 17.9); pinnacle(s * 1.33, 21.5) }
    const B = faceAt(X0 + 0.5, YC, -1, 0, GM), BT = 0.6 // the bays' wall
    const bay = (uc: number, hw: number, zS: number, zA: number, through: Rows[], blind: Rows[], lit: Rows[]) => {
      const rows: Rows = [[uc - hw, uc + hw, LEDGE], [uc - hw, uc + hw, zS], [uc, uc, zA]]
      wall(brick, B, rows, [...through, ...blind, ...lit])
      const back: Rows[] = through.map((r) => r.map(([a, b, z]): [number, number, number] => [-b, -a, z]))
      wall(brick, faceAt(X0 + 0.5 + BT, YC, 1, 0, GM), rows.map(([a, b, z]): [number, number, number] => [-b, -a, z]), back)
      rim(brick, B, rows.slice(1), -BT, 0)
      for (const r of through) niche(brick, B, r, 0, -BT)
      for (const r of blind) sink(B, r, 0, -0.14, brick, deep)
      for (const r of lit) sink(B, r, 0, -0.2, brick, win)
      if (D) {
        // crockets up the gable's edges and a flower on top
        for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
          const t = 0.2 + i * 0.28, u = uc + s * hw * (1 - t), z = zS + (zA - zS) * t
          closedBox(brick, B, u - 0.07 + s * 0.05, u + 0.07 + s * 0.05, z - 0.03, z + 0.15, 0.05, -0.2)
        }
        closedBox(brick, B, uc - 0.12, uc + 0.12, zA - 0.08, zA + 0.14, 0.05, -0.2)
        // moulded edge of the gablet
        for (const s of [-1, 1]) raised(brick, B, [[uc + s * (hw - 0.02), zS], [uc, zA - 0.02], [uc, zA - 0.2], [uc + s * (hw - 0.02), zS - 0.16]], 0, 0.07)
      }
    }
    {
      const lan = (u: number, z0: number, zt: number, hw = 0.16): Rows => archRows(u, hw, z0, zt - 0.22, 0.8, D ? 3 : 2)
      bay(0, 0.75, 20.6, 21.95, [lan(-0.28, 19.05, 20.1, 0.18), lan(0.28, 19.05, 20.1, 0.18), ...(D ? [discRows(0, 20.72, 0.18, 6)] : [])], [],
        [lan(-0.28, 14.85, 15.96), lan(0.28, 14.85, 15.96), lan(-0.28, 12.6, 13.85), lan(0.28, 12.6, 13.85)])
      for (const s of [-1, 1]) bay(s * 2.68, 0.76, 16.9, 18.05, [lan(s * 2.94, 15.05, 16.45, 0.17), ...(D ? [discRows(s * 2.68, 17.1, 0.18, 6)] : [])],
        D ? [archRows(s * 2.42, 0.17, 12.7, 16.2, 0.8, 3)] : [], [lan(s * 2.94, 12.62, 13.6)])
      if (D) {
        for (const u of [-0.68, 0, 0.68]) faceBox(brick, B, u - 0.06, u + 0.06, LEDGE, u ? 20.5 : 20.35, 0.1, 0)
        for (const s of [-1, 1]) for (const d of [2.0, 2.68, 3.36]) faceBox(brick, B, s * d - 0.06, s * d + 0.06, LEDGE, 16.8, 0.1, 0)
      }
    }

    // the roof's end behind the bays, so nothing looks into the loft between the pinnacles
    poly(brick, [[-28.95, YC + 4.45, GM + LEDGE], [-28.95, YC - 4.45, GM + LEDGE], [-28.95, YC, GM + RIDGE - 0.2]], [-1, 0, 0])

    // --- side walls, eaves, roof
    for (const f of [N, S]) {
      const town = f === N ? 1 : -1 // u of the town end
      wall(brick, f, box(-L, L, -GM, EAVE), [])
      band(brick, f, town > 0 ? box(L - TB, L, EAVE, LEDGE) : box(-L, -L + TB, EAVE, LEDGE), 0)
      course(brick, f, town > 0 ? -L : -L + TB, town > 0 ? L - TB : L, 11.2, 11.45, 11.6, 0.12)
      faceBox(stone, f, -L - (town > 0 ? 0 : 0.07), L + (town > 0 ? 0.07 : 0), -GM, 1.4, 0.07, 0, false)
    }
    const rx0 = X0 + 0.95, rx1 = X1 - TF + 0.05, ye = H + 0.3
    for (const s of [-1, 1]) plate(deep, [[rx0, YC + s * ye, GM + 11.45], [rx1, YC + s * ye, GM + 11.45], [rx1, YC, GM + RIDGE], [rx0, YC, GM + RIDGE]], 0.22)
    if (D) ridge(rx0, rx1, YC, GM + RIDGE)

    // --- field side: stepped gable with seven white blind niches, two buttresses
    {
      const st: XY[] = [[4.95, 14.85], [3.47, 16.9], [2.36, 18.55], [1.0, 20.1]]
      const rows: Rows = [[-H, H, -GM], [-H, H, st[0][1]]]
      for (let i = 1; i < st.length; i++) rows.push([-st[i][0], st[i][0], st[i - 1][1]], [-st[i][0], st[i][0], st[i][1]])
      const holes: Rows[] = [pass]
      const nich: [number, number, number][] = [[0, 0.52, 19.5], [1.56, 0.48, 18.0], [2.88, 0.27, 16.4], [3.87, 0.26, 14.4]]
      for (const [u0, hw, top] of nich) for (const s of u0 ? [-1, 1] : [1]) {
        const u = s * u0, k = 0.72, rise = 2 * hw * Math.sqrt(k * k - (k - 0.5) ** 2)
        const h = archRows(u, hw, 10.15, top - rise, k, D ? 6 : 3)
        holes.push(h)
        const b = -0.28, lit: [Rows, Part][] = []
        if (u0 < 2) lit.push([archRows(u, 0.24, 10.42, 11.2, 0.75, small), win])
        if (!u0) lit.push([archRows(u, 0.34, 12.7, 14.1, 0.7, small), win], [segRows(u, 0.3, 16.35, 17.7, 0.15, small), dark])
        if (D) {
          niche(brick, F, h, 0, b, 0.12)
          wall(white, F, h, lit.map((q) => q[0]), b)
          for (const [r, p] of lit) {
            sink(F, r, b, b - 0.16, brick, p)
            faceBox(brick, F, r[0][0] - 0.05, r[0][1] + 0.05, r[0][2] - 0.1, r[0][2], b + 0.1, b)
          }
          archRib(brick, F, u, hw, 0.12, top - rise, k, 6, 0, 0.05)
        } else {
          sink(F, h, 0, b, brick, white)
          for (const [r, p] of lit) band(p, F, r, b + 0.07)
        }
      }
      // lower stage: small blind lancets and the central niche with its window
      for (const s of [-1, 1]) for (const u of [1.45, 2.05]) {
        const h = archRows(s * u, 0.17, 6.07, 9.05, 0.9, small)
        holes.push(h)
        sink(F, h, 0, -0.16, brick, deep)
      }
      const mid: Rows = [[-0.56, 0.56, 6.07], [-0.56, 0.56, 8.4], [-0.46, 0.46, 8.7], [-0.27, 0.27, 8.82], [-0.27, 0.27, 9.05], [0, 0, 9.4]]
      holes.push(mid)
      niche(brick, F, mid, 0, -0.18)
      const w = archRows(0, 0.31, 7.0, 8.1, 0.55, small)
      wall(deep, F, mid, D ? [w] : [], -0.18)
      if (D) sink(F, w, -0.18, -0.34, brick, win)
      else band(win, F, w, -0.11)
      wall(brick, F, rows, holes)
      if (D) archRib(brick, F, 0, 2.1, 0.36, 2.3, 0.75, 9, 0, 0.06)
      course(brick, F, -2.5, 2.5, 9.72, 9.8, 10.12, 0.14)
      // gable: edges, back, tiled copings
      const up: Rows = [[-H, H, EAVE], ...rows.slice(1)]
      rim(brick, F, up, -TF, 0)
      backBand(brick, F, [[-H, H, EAVE - 0.3], ...rows.slice(1)], -TF)
      for (const s of [-1, 1]) {
        st.forEach(([o, z], i) => {
          const a = i < 3 ? st[i + 1][0] : 0
          if (i < 3 || s > 0) closedBox(brick, F, i < 3 ? (s > 0 ? a : -o - 0.07) : -o - 0.07, i < 3 ? (s > 0 ? o + 0.07 : -a) : o + 0.07, z - 0.04, z + 0.12, 0.09, -TF - 0.08)
        })
      }
      // buttresses with tiled weatherings
      for (const s of [-1, 1]) {
        const u0 = s > 0 ? 2.5 : -3.9, u1 = u0 + 1.4, d = 1.7
        bandSlab(brick, F, box(u0, u1, -GM, 8.5), 0, d)
        const P = (u: number, q: number, z: number) => fp(F, u, z, q)
        poly(brick, [P(u0 - 0.07, d + 0.12, 8.42), P(u1 + 0.07, d + 0.12, 8.42), P(u1 + 0.07, 0, 10.1), P(u0 - 0.07, 0, 10.1)])
        poly(brick, [P(u0 - 0.07, 0, 8.3), P(u1 + 0.07, 0, 8.3), P(u1 + 0.07, d + 0.12, 8.3), P(u0 - 0.07, d + 0.12, 8.3)])
        poly(brick, [P(u0 - 0.07, d + 0.12, 8.3), P(u1 + 0.07, d + 0.12, 8.3), P(u1 + 0.07, d + 0.12, 8.42), P(u0 - 0.07, d + 0.12, 8.42)])
        poly(brick, [P(u1 + 0.07, d + 0.12, 8.3), P(u1 + 0.07, 0, 8.3), P(u1 + 0.07, 0, 10.1), P(u1 + 0.07, d + 0.12, 8.42)])
        poly(brick, [P(u0 - 0.07, 0, 8.3), P(u0 - 0.07, d + 0.12, 8.3), P(u0 - 0.07, d + 0.12, 8.42), P(u0 - 0.07, 0, 10.1)])
        faceBox(stone, F, u0 - 0.07, u1 + 0.07, -GM, 1.4, d + 0.07, 0, false)
      }
    }

    // --- stair turret on the south side: half an octagon under a brick spire
    {
      const y = YC - H + 0.05
      const ring: XY[] = [[X0, y], [X0, y - 1.35], [X0 + 0.75, y - 2.1], [X0 + 1.8, y - 2.1], [X0 + 2.55, y - 1.35], [X0 + 2.55, y]]
      const z1 = GM + 8.6, tip: V3 = [X0 + 1.25, y - 0.6, GM + 12.35]
      const door = segRows(0, 0.48, 0.3, 3.0, 0.3, small), f = faceAt(X0, y - 0.72, -1, 0, GM)
      for (let i = 0; i < 5; i++) {
        const a = ring[i], b = ring[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, ny = (a[0] - b[0]) / l
        const g = faceAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, nx, ny, GM)
        const holes: Rows[] = i === 0 ? [door.map(([p, q, z]): [number, number, number] => [p + 0.05, q + 0.05, z])] : []
        if (!D && i % 2) for (const z of [3.6, 7.0]) band(dark, g, box(-0.12, 0.12, z, z + 0.9), 0.06)
        if (D && i % 2) holes.push(box(-0.09, 0.09, 3.6, 4.5), box(-0.09, 0.09, 7.0, 7.8))
        wall(brick, g, box(-l / 2, l / 2, -GM, 8.6), holes)
        holes.forEach((h) => sink(g, h, 0, -0.16, brick, dark))
        if (i > 0) faceBox(stone, g, -l / 2 - 0.03, l / 2 + 0.03, -GM, 1.0, 0.07, 0, false)
        if (D) course(brick, g, -l / 2, l / 2, 8.38, 8.48, 8.6, 0.1, i > 0, i < 4)
      }
      const eave = ring.map(([x, q], i): V3 => {
        const o: XY = [[-0.12, 0], [-0.12, -0.05], [-0.05, -0.12], [0.05, -0.12], [0.12, -0.05], [0.12, 0]][i] as XY
        return [x + o[0], q + o[1], z1]
      })
      for (let i = 0; i < 6; i++) poly(brick, [eave[i], eave[(i + 1) % 6], tip])
      poly(brick, [...eave].reverse().map(([x, q, z]): V3 => [x, q, z - 0.001]), [0, 0, -1])
      finial(stone, tip[0], tip[1], tip[2] - 0.12, 0.85, 0.13, D)
      if (D) for (let i = 1; i < 5; i++) for (let k = 0; k < 8; k++) {
        const t = 0.04 + k * 0.112, e = eave[i], x = e[0] + (tip[0] - e[0]) * t, q = e[1] + (tip[1] - e[1]) * t, z = e[2] + (tip[2] - e[2]) * t
        prism(brick, ngon(x, q, 0.12, 4, 0), z - 0.1, z + 0.14, true, true)
      }
    }
  }

  /** A row of ridge tiles along x. */
  function ridge(x0: number, x1: number, y: number, z: number) {
    for (const s of [-1, 1]) poly(deep, [[x0, y + s * 0.16, z - 0.12], [x1, y + s * 0.16, z - 0.12], [x1, y, z + 0.09], [x0, y, z + 0.09]], nz([0, s * 0.2, 0.16]))
    poly(deep, [[x0, y - 0.16, z - 0.12], [x0, y + 0.16, z - 0.12], [x0, y, z + 0.09]], [-1, 0, 0])
    poly(deep, [[x1, y - 0.16, z - 0.12], [x1, y + 0.16, z - 0.12], [x1, y, z + 0.09]], [1, 0, 0])
  }

  // ------------------------------------------------------------------ lane walls
  function lane() {
    const X0 = -22.1, X1 = 24.9
    for (const s of [1, -1]) {
      const yi = s > 0 ? 3.5 : -4.38, yo = yi + s * 1.05, xc = (X0 + X1) / 2, h = (X1 - X0) / 2
      const f = faceAt(xc, yi, 0, -s, GL), g = faceAt(xc, yo, 0, s, GL)
      const uu = (x: number) => (x - xc) * (s > 0 ? 1 : -1)
      const holes: Rows[] = []
      // blind arcade, in the lengths the photos show it
      const last = s > 0 ? 12.4 : 14.0, pitch = 1.64
      for (let x = -20.9; x <= last; x += pitch) {
        const a = archRows(uu(x), 0.54, D ? 0.4 : -GL, x < -8 ? 1.9 : 1.5, 0.78, D ? 5 : 1)
        holes.push(a)
        if (D) niche(brick, f, a, 0, -0.36)
        else tunnel(brick, f, a, 0, -0.36)
        const n = Math.round((x + 20.9) / pitch), slit = box(uu(x) - 0.08, uu(x) + 0.08, 1.15, 1.75)
        if (D && n % 2) { wall(deep, f, a, [slit], -0.36); sink(f, slit, -0.36, -0.5, brick, dark) }
        else band(deep, f, a, -0.36)
      }
      // openings of the two houses in the lane wall: a window and a door with dark shutters, a window
      const doors: number[] = s > 0 ? [18.2] : [20.2], wins: number[] = s > 0 ? [15.6, 20.6] : [17.4]
      for (const x of doors) {
        const u = uu(x), d = box(u - 0.48, u + 0.48, 0.3, 2.35)
        holes.push(d)
        sink(f, d, 0, -0.2, brick, dark)
        if (D) {
          faceBox(white, f, u - 0.34, u + 0.34, 1.35, 2.15, -0.13, -0.2)
          faceBox(stone, f, u - 1.0, u + 1.0, -0.3, 0.2, 0.95, 0)
          faceBox(stone, f, u - 0.75, u + 0.75, 0.2, 0.36, 0.6, 0)
        } else faceBox(stone, f, u - 0.85, u + 0.85, -0.3, 0.36, 0.6, 0)
      }
      for (const x of wins) {
        const u = uu(x), q = box(u - 0.55, u + 0.55, 0.95, 2.5)
        holes.push(q)
        sink(f, q, 0, -0.14, brick, win)
        if (D) {
          for (const v of [-0.5, -0.18, 0.18, 0.5]) faceBox(white, f, u + v - 0.035, u + v + 0.035, 0.95, 2.5, -0.07, -0.14)
          for (const z of [0.98, 1.72, 2.46]) faceBox(white, f, u - 0.55, u + 0.55, z - 0.035, z + 0.035, -0.065, -0.14)
        }
        for (const t of [-1, 1]) {
          faceBox(dark, f, t < 0 ? u - 1.1 : u + 0.58, t < 0 ? u - 0.58 : u + 1.1, 0.92, 2.53, 0.08, 0)
          if (D) for (const z of [1.15, 1.8]) faceBox(dark, f, u + t * 0.84 - 0.18, u + t * 0.84 + 0.18, z, z + 0.55, 0.12, 0.08)
        }
      }
      if (D && s > 0) {
        // the memorial tablet to Captain Pflug between two niches
        faceBox(white, f, uu(-6.14) - 0.3, uu(-6.14) + 0.3, 1.95, 2.85, 0.12, 0)
      }
      wall(brick, f, box(-h, h, -GL, 3.35), holes)
      // outer face: plain, with the loopholes of the parapet
      const open: Rows[] = []
      if (D) for (let x = -20.9 + pitch; x <= (s > 0 ? 1 : -2); x += pitch * 2) open.push(box(-uu(x) - 0.08, -uu(x) + 0.08, 1.15, 1.75))
      wall(brick, g, box(-h, h, -GL, 3.35), open)
      for (const q of open) sink(g, q, 0, -0.2, brick, dark)
      // saddle of tiles
      const y0 = Math.min(yi, yo) - 0.08, y1 = Math.max(yi, yo) + 0.08, ym = (y0 + y1) / 2
      const cap = (a: number, b: number) => {
        const z = GL + 3.3, t = GL + 3.42, r = GL + 3.78
        poly(brick, [[a, y0, z], [a, y1, z], [b, y1, z], [b, y0, z]], [0, 0, -1])
        poly(brick, [[a, y0, z], [b, y0, z], [b, y0, t], [a, y0, t]], [0, -1, 0])
        poly(brick, [[b, y1, z], [a, y1, z], [a, y1, t], [b, y1, t]], [0, 1, 0])
        poly(brick, [[a, y0, t], [b, y0, t], [b, ym, r], [a, ym, r]])
        poly(brick, [[b, y1, t], [a, y1, t], [a, ym, r], [b, ym, r]])
        poly(brick, [[a, y1, z], [a, y0, z], [a, y0, t], [a, ym, r], [a, y1, t]], [-1, 0, 0])
        poly(brick, [[b, y0, z], [b, y1, z], [b, y1, t], [b, ym, r], [b, y0, t]], [1, 0, 0])
      }
      cap(X0, X1)
      for (const [x, n] of [[X0, -1], [X1, 1]]) {
        const e: V3[] = [[x, Math.min(yi, yo), 0], [x, Math.max(yi, yo), 0], [x, Math.max(yi, yo), GL + 3.35], [x, Math.min(yi, yo), GL + 3.35]]
        poly(brick, n > 0 ? e : [...e].reverse(), [n, 0, 0])
      }
      // the wall climbs to the outer gate's pier
      const a = X1 - 2.5, zt = GL + 3.3
      const pr: V3[] = [[a, yi, zt], [X1, yi, zt], [X1, yi, GL + 5.6]]
      const pb = pr.map(([x, , z]): V3 => [x, yo, z])
      poly(brick, s > 0 ? pr : [...pr].reverse(), [0, -s, 0])
      poly(brick, s > 0 ? [...pb].reverse() : pb, [0, s, 0])
      plate(deep, [[a - 0.05, y0 - 0.05, zt + 0.1], [X1, y0 - 0.05, GL + 5.72], [X1, y1 + 0.05, GL + 5.72], [a - 0.05, y1 + 0.05, zt + 0.1]], 0.16)
    }
  }

  // ------------------------------------------------------------------ the two houses
  type P2 = [number, number] // y, z above the street
  /** A roof slope between two heights, from x0 to x1. */
  function slope(x0: number, x1: number, a: P2, b: P2, t = 0.2) {
    plate(deep, [[x0, a[0], GL + a[1]], [x1, a[0], GL + a[1]], [x1, b[0], GL + b[1]], [x0, b[0], GL + b[1]]], t)
  }
  /** Half-timbering on a long side from corner to corner: rails and end posts lap round the corners, over the gables' own. */
  function frame(f: Face, u0: number, u1: number, rails: number[], posts: [number, number, number][], braces: [XY, XY][], w: number) {
    u0 -= 0.07; u1 += 0.07
    for (const z of rails) faceBox(dark, f, u0, u1, z - w / 2, z + w / 2, 0.07, 0, D)
    for (const [u, a, b] of posts) faceBox(dark, f, u - w / 2, u + w / 2, a, b, 0.075, 0, false)
    for (const [a, b] of braces) beam(dark, f, a, b, w * 0.9, 0.065)
  }
  function shutterWindow(f: Face, u: number, z0: number, hw: number, h: number, shut: boolean) {
    if (shut) { faceBox(dark, f, u - hw, u + hw, z0, z0 + h, 0.12, 0); return }
    if (!D) { faceBox(win, f, u - hw, u + hw, z0, z0 + h, 0.07, 0); return }
    faceBox(white, f, u - hw - 0.06, u + hw + 0.06, z0 - 0.06, z0 + h + 0.06, 0.14, 0)
    faceBox(win, f, u - hw, u + hw, z0, z0 + h, 0.2, 0.14)
    if (D) { faceBox(white, f, u - 0.03, u + 0.03, z0, z0 + h, 0.27, 0.2); faceBox(white, f, u - hw, u + hw, z0 + h * 0.5 - 0.03, z0 + h * 0.5 + 0.03, 0.26, 0.2) }
  }

  /** Closes a house's two ends over the lane wall's head, up into the roof: an outline (y, z) counter-clockwise from the east. */
  function wallHead(X0: number, X1: number, o: XY[]) {
    if (!D) return
    const end = (x: number) => o.map(([y, z]): V3 => [x, y, GL + z])
    poly(brick, end(X1), [1, 0, 0])
    poly(brick, end(X0).reverse(), [-1, 0, 0])
  }

  function northHouse() {
    const X0 = 2, X1 = 22.2, XA = 16, YN = 9.4, YA = 12.0, YS = 3.98
    const R: P2 = [6.2, 7.45], S0: P2 = [2.25, 2.85], S1: P2 = [3.1, 3.75], N1: P2 = [9.6, 3.65], N0: P2 = [10.1, 3.25], A1: P2 = [12.3, 2.45]
    const ov = 0.22, hipZ = 5.2, hip = 2.2
    const ks = (R[1] - S1[1]) / (R[0] - S1[0]), kn = (R[1] - N1[1]) / (N1[0] - R[0])
    const ys = R[0] - (R[1] - hipZ) / ks, yn = R[0] + (R[1] - hipZ) / kn
    const x0 = X0 - ov, x1 = X1 + ov, V = (x: number, y: number, z: number): V3 => [x, y, GL + z]
    slope(x0, x1, S0, S1)
    plate(deep, [V(x0, S1[0], S1[1]), V(x1, S1[0], S1[1]), V(x1, R[0], R[1]), V(x0 + hip, R[0], R[1]), V(x0, ys, hipZ)], 0.2)
    plate(deep, [V(x0, N1[0], N1[1]), V(x1, N1[0], N1[1]), V(x1, R[0], R[1]), V(x0 + hip, R[0], R[1]), V(x0, yn, hipZ)], 0.2)
    plate(deep, [V(x0, ys, hipZ), V(x0, yn, hipZ), V(x0 + hip, R[0], R[1])], 0.2)
    slope(x0, XA, N1, N0)
    slope(XA - ov, x1, [N1[0] - 0.05, N1[1] + 0.02], A1)
    prism(brick, rect(X0, X1, 3.5, 3.98), GL + 3.3, GL + 4.1) // the lane wall carried up to the rafters
    wallHead(X0, X1, [[3.52, 4.05], [3.98, 4.05], [3.98, 4.66], [3.52, 4.12]])
    if (D) ridge(x0 + hip, x1, R[0], GL + R[1])
    // eaves board under the wide overhang over the lane
    if (D) plate(white, [V(x0 + 0.1, S0[0] + 0.1, 2.62), V(x1 - 0.1, S0[0] + 0.1, 2.62), V(x1 - 0.1, 3.55, 3.2), V(x0 + 0.1, 3.55, 3.2)], 0.06)
    // walls: rows on faces looking east and west, kept just under the roof
    const u = 0.12 // how far the wall head stays under the tiles
    const gable = (east: boolean) => {
      const f = faceAt(east ? X1 : X0, 0, east ? 1 : -1, 0, GL), m = (a: number, b: number, z: number): [number, number, number] => (east ? [a, b, z] : [-b, -a, z])
      const zN = N1[1] - u
      const yAt = (z: number) => R[0] - (R[1] - u - z) / ks, nAt = (z: number) => R[0] + (R[1] - u - z) / kn
      const rows: Rows = [m(YS, YN, -GL), m(YS, YN, zN), m(YS, nAt(4.55), 4.55)]
      if (east) rows.push(m(R[0], R[0], R[1] - u)); else rows.push(m(yAt(hipZ - 0.1), nAt(hipZ - 0.1), hipZ - 0.1))
      band(white, f, rows, 0)
      // low part under the catslide
      if (east) poly(white, [[X1, YN, 0], [X1, YA, 0], [X1, YA, GL + 2.5], [X1, YN, GL + N1[1] - u]], [1, 0, 0])
      const U = (y: number) => (east ? y : -y)
      const W = D ? 0.2 : 0.24
      faceBox(stone, f, east ? YS : -YN, east ? YA : -YS, -GL, 0.3, 0.12, 0, false)
      const at3 = (y: number, z: number, d: number): V3 => [(east ? X1 : X0) + (east ? d : -d), y, GL + z], top = R[1] - u
      if (east) {
        // as on Tilman2007's 014: a beam at the eaves, two long braces, rafters under the tiles
        const c = carpenter(dark, { at: at3, flip: false, outline: [[YS, 0.3], [10.6, 0.3], [R[0] + (top - 2.4) / kn, 2.4], [R[0], top], [YS, top - ks * (R[0] - YS)]] }, W, D)
        const a = carpenter(dark, { at: at3, flip: false, outline: [[YN, 0.3], [YA, 0.3], [YA, 2.5], [YN, zN]] }, W, D)
        c.rail(0.42, YS, 10.2); a.rail(0.42, 10.2, YA); c.rail(1.02, YS, 10.2); a.rail(1.02, 10.2, YA)
        c.rail(1.93, 9, 10.2); a.rail(1.93, 10.2, YA); c.rail(2.8, YS, 10.25)
        c.rail(4.3, YS, YN); if (D) c.rail(5.1, YS, YN)
        if (D) { c.rail(3.3, YS, 8.05); c.rail(3.3, 9, 10.2) }
        c.post(4.6, 0.3, 2.8); c.post(6.2, 0.3, top); c.post(8.6, 0.3, 2.8); c.post(8.05, 2.8, 4.3); c.post(9.0, 2.8, 4.3); a.post(10.15, 0.3, 2.9)
        if (D) a.post(11.05, 0.3, 3.5)
        a.corner(YA, 1, 0.3, 2.5)
        c.brace([9.93, 2.8], [8.95, 0.42]); a.brace([11.25, 1.93], [11.85, 0.42])
        c.rafter([YS, top - ks * (R[0] - YS)], [R[0], top]); c.rafter([R[0], top], [10.12, top - kn * (10.12 - R[0])]); a.rafter([YN, zN], [YA + 0.04, 2.5 - 0.018])
        shutterWindow(f, 8.08, 1.16, 0.36, 0.95, false)
        faceBox(dark, f, 8.52, 9.0, 1.1, 2.18, 0.13, 0)
        shutterWindow(f, 7.62, 3.42, 0.27, 0.72, false)
      } else {
        const c = carpenter(dark, { at: at3, flip: true, outline: [[YS, 0.3], [YN, 0.3], [YN, zN], [nAt(hipZ - 0.1), hipZ - 0.1], [yAt(hipZ - 0.1), hipZ - 0.1], [YS, top - ks * (R[0] - YS)]] }, W, D)
        for (const z of [0.42, 2.95]) c.rail(z, YS, YN)
        if (D) c.rail(1.75, 7.8, YN)
        c.rail(hipZ - 0.1 - W / 2, YS, YN)
        for (const y of [4.6, 6.2, 7.8]) c.post(y, 0.3, 5.2)
        c.corner(YN, 1, 0.3, zN - 0.04)
        c.brace([9.2, 0.42], [7.85, 2.95])
        c.rafter([nAt(hipZ - 0.1), hipZ - 0.1], [YN, zN], W * 1.6); c.rafter([YS, top - ks * (R[0] - YS)], [yAt(hipZ - 0.1), hipZ - 0.1])
        shutterWindow(f, U(7.0), 3.5, 0.35, 0.9, false)
        shutterWindow(f, U(7.0), 1.1, 0.45, 1.2, false)
      }
    }
    gable(true); gable(false)
    // north wall and the low annex
    const n1 = faceAt((X0 + XA) / 2, YN, 0, 1, GL), n2 = faceAt((XA + X1) / 2, YA, 0, 1, GL), w1 = faceAt(XA, (YN + YA) / 2, -1, 0, GL)
    const a = (XA - X0) / 2, b = (X1 - XA) / 2, c = (YA - YN) / 2
    band(white, n1, box(-a, a, -GL, 3.72), 0)
    band(white, n2, box(-b, b, -GL, 2.4), 0)
    poly(white, [[XA, YA, 0], [XA, YN, 0], [XA, YN, GL + 3.75], [XA, YA, GL + 2.5]], [-1, 0, 0])
    faceBox(stone, n1, -a, a, -GL, 0.3, 0.12, 0, false)
    faceBox(stone, n2, -b, b, -GL, 0.3, 0.12, 0, false)
    faceBox(stone, w1, -c, c, -GL, 0.3, 0.12, 0, false)
    const W = D ? 0.2 : 0.24
    const np = D ? 8 : 4, posts = (h: number, k: number, top: number): [number, number, number][] => Array.from({ length: k + 1 }, (_, i): [number, number, number] => [-h - 0.075 + W / 2 + ((2 * h + 0.15 - W) * i) / k, 0.45 - W / 2, top])
    frame(n1, -a, a, D ? [0.45, 1.9, 3.4] : [0.45, 3.4], posts(a, np, 3.35), [[[-a + 0.2, 0.45], [-a + 1.55, 3.4]], [[a - 0.2, 0.45], [a - 1.55, 3.4]]], W)
    frame(n2, -b, b, [0.45, 2.2], posts(b, 3, 2.2), [], W)
    for (const q of [-4.4, -0.9, 2.6]) shutterWindow(n1, q, 1.0, 0.42, 1.1, false)
    shutterWindow(n2, 0, 1.0, 0.42, 0.95, false)
    // chimney on the ridge, two shed dormers on the north slope
    const cx = 8.3
    prism(brick, rect(cx - 0.4, cx + 0.4, R[0] - 0.35, R[0] + 0.35), GL + 6.6, GL + 8.5)
    if (D) prism(brick, rect(cx - 0.47, cx + 0.47, R[0] - 0.42, R[0] + 0.42), GL + 8.28, GL + 8.42, true, true)
    for (const x of [7.4, 12.3]) {
      const y = 8.55, zt = 6.25, f = faceAt(x, y, 0, 1, GL), zb = R[1] - kn * (y - R[0])
      band(dark, f, box(-0.75, 0.75, zb - 0.15, zt - 0.35), 0)
      faceBox(win, f, -0.45, 0.45, zb + 0.15, zt - 0.55, 0.07, 0)
      for (const s of [-1, 1]) {
        const pts: V3[] = [V(x + s * 0.75, y, zb - 0.15), V(x + s * 0.75, y, zt - 0.35), V(x + s * 0.75, R[0] + (R[1] - zt) / kn - 0.3, zt)]
        poly(dark, s > 0 ? pts : [...pts].reverse(), [s, 0, 0])
      }
      plate(deep, [V(x - 0.9, y + 0.25, zt - 0.32), V(x + 0.9, y + 0.25, zt - 0.32), V(x + 0.9, 6.95, zt + 0.32), V(x - 0.9, 6.95, zt + 0.32)], 0.14)
    }
  }

  function southHouse() {
    const X0 = 14.8, X1 = 22.2, XL = -1.3, YN = -4.9, YS = -12.3, YL = -10.0
    const R: P2 = [-7.8, 8.2], N1: P2 = [-4.0, 3.65], N0: P2 = [-3.1, 2.8], S1: P2 = [-11.7, 3.65], S0: P2 = [-12.75, 2.65]
    const ov = 0.22, x0 = X0 - ov, x1 = X1 + ov, V = (x: number, y: number, z: number): V3 => [x, y, GL + z]
    slope(x0, x1, N0, N1); slope(x0, x1, N1, R); slope(x0, x1, S1, R); slope(x0, x1, S0, S1)
    prism(brick, rect(X0, X1, -4.9, -4.38), GL + 3.3, GL + 4.05)
    wallHead(X0, X1, [[-4.9, 4], [-4.42, 4], [-4.42, 4.03], [-4.9, 4.6]])
    if (D) ridge(x0, x1, R[0], GL + R[1])
    if (D) plate(white, [V(x0 + 0.1, N0[0] - 0.1, 2.57), V(x1 - 0.1, N0[0] - 0.1, 2.57), V(x1 - 0.1, -4.5, 3.15), V(x0 + 0.1, -4.5, 3.15)], 0.06)
    const kn = (R[1] - N1[1]) / (N1[0] - R[0]), ks = (R[1] - S1[1]) / (R[0] - S1[0]), u = 0.12, W = D ? 0.2 : 0.24
    for (const east of [true, false]) {
      const f = faceAt(east ? X1 : X0, 0, east ? 1 : -1, 0, GL), m = (a: number, b: number, z: number): [number, number, number] => (east ? [a, b, z] : [-b, -a, z])
      const sAt = (z: number) => R[0] - (R[1] - u - z) / ks, nAt = (z: number) => R[0] + (R[1] - u - z) / kn
      band(white, f, [m(YS, YN, -GL), m(YS, YN, 2.85), m(sAt(3.53), YN, 3.53), m(sAt(4.6), YN, 4.6), m(R[0], R[0], R[1] - u)], 0)
      const U = (y: number) => (east ? y : -y)
      if (east) {
        faceBox(stone, f, YS, YN, -GL, 0.22, 0.12, 0, false)
        // the gable to the field (Botaurus 04): sill, rails, a post under the ridge, two windows on each floor, rafters
        const c = carpenter(dark, { at: (y, z, d) => [X1 + d, y, GL + z], flip: false, outline: [[YS, 0.2], [YN, 0.2], [YN, 4.6], [R[0], R[1] - u], [YS, R[1] - u - ks * (R[0] - YS)]] }, W, D)
        c.rail(0.4, YS, YN); c.rail(1.28, YS, YN); c.rail(3.62, YS, YN); c.rail(4.85, YS, YN); c.rail(6.05, YS, YN)
        if (D) { c.rail(2.36, YS, YN); c.rail(7.05, YS, YN) }
        c.post(-9.7, 0.3, 9); c.post(-8.3, 0.3, 3.62); c.post(R[0], 3.62, 9); c.post(-6.1, 0.3, 9)
        c.corner(YS, -1, 0.4 - W / 2, 2.84)
        c.brace([-11.75, 3.55], [-11.15, 2.36]); c.brace([-10.5, 1.28], [-10.2, 0.4])
        c.rafter([YS, R[1] - u - ks * (R[0] - YS)], [R[0], R[1] - u]); c.rafter([R[0], R[1] - u], [YN, R[1] - u - kn * (YN - R[0])])
        for (const y of [-10.1, -9.3]) shutterWindow(f, y, 1.5, 0.22, 0.7, false)
        for (const [a, b] of [[-11.15, -10.44], [-8.96, -8.25]]) faceBox(dark, f, a, b, 1.42, 2.28, 0.12, 0)
        for (const y of [-8.2, -7.4]) shutterWindow(f, y, 5.02, 0.22, 0.85, false)
      } else {
        const c = carpenter(dark, { at: (y, z, d) => [X0 - d, y, GL + z], flip: true, outline: [[YS, 0.2], [YN, 0.2], [YN, 4.6], [R[0], R[1] - u], [YS, R[1] - u - ks * (R[0] - YS)]] }, W, D)
        c.rail(4.35, YS, YN); c.rail(6, YS, YN)
        c.post(R[0], 4.35, 9); c.post(-6.2, 4.35, 6); c.post(-9.4, 4.35, 6.1)
        c.rafter([YS, R[1] - u - ks * (R[0] - YS)], [R[0], R[1] - u]); c.rafter([R[0], R[1] - u], [YN, R[1] - u - kn * (YN - R[0])])
        // the strip beside the low range
        c.corner(YS, -1, 0.4 - W / 2, 2.84); c.rail(0.4, YS, YL); c.rail(2.74, YS, YL + 0.9); if (D) c.rail(1.75, YS, YL)
        if (D) shutterWindow(f, U(-7.0), 4.65, 0.35, 0.9, false)
      }
    }
    const s = faceAt((X0 + X1) / 2, YS, 0, -1, GL), h = (X1 - X0) / 2
    band(white, s, box(-h, h, -GL, 2.9), 0)
    faceBox(stone, s, -h, h, -GL, 0.22, 0.12, 0, false)
    const n = D ? 6 : 4
    frame(s, -h, h, [0.4, 1.75, 2.7], Array.from({ length: n + 1 }, (_, i): [number, number, number] => [-h - 0.075 + W / 2 + ((2 * h + 0.15 - W) * i) / n, 0.4 - W / 2, 2.7]), [], W)
    for (const q of [-2.1, 1.5]) shutterWindow(s, q, 0.65, 0.45, 1.0, true)
    prism(brick, rect(17.4, 18.1, R[0] - 0.35, R[0] + 0.35), GL + 7.2, GL + 9.1)
    // the low white range against the wall, under one lean-to roof
    const hi: P2 = [-4.75, 4.2], lo: P2 = [-10.35, 2.35]
    slope(XL - ov, X0 + 0.1, lo, hi)
    const zW = (y: number) => lo[1] + ((y - lo[0]) / (hi[0] - lo[0])) * (hi[1] - lo[1]) - u
    const l = faceAt((XL + X0) / 2, YL, 0, -1, GL), k = (X0 - XL) / 2
    band(white, l, box(-k, k, -GL, zW(YL)), 0)
    poly(white, [[XL, -5.3, 0], [XL, YL, 0], [XL, YL, GL + zW(YL)], [XL, -5.3, GL + zW(-5.3)]], [-1, 0, 0])
    // the tiny strip of wall between the saddle and the roof's head
    prism(deep, rect(XL - ov, X0, hi[0] - 0.1, hi[0]), GL + 3.6, GL + 4.12)
    const floor = -0.35 // the yard behind lies a little lower
    for (const q of [-6.8, -4.9, -0.6, 2.2, 6.4]) {
      faceBox(dark, l, q - 0.36, q + 0.36, floor + 0.9, floor + 2.15, 0.08, 0)
      faceBox(win, l, q - 0.24, q + 0.24, floor + 1.02, floor + 2.03, 0.15, 0.08)
    }
    for (const q of [-3.0, 4.5]) faceBox(dark, l, q - 0.45, q + 0.45, floor, floor + 2.1, 0.09, 0)
  }

  // ------------------------------------------------------------------ outer gate
  function outerGate() {
    const XT = 24.9, XF = 28.4, YC = -1.6, L = 6.85, XC = (XT + XF) / 2, B = 0.75, EAVE = 9.9, RIDGE = 12.35, TH = 0.6, FOOT = 0.35 // low stone foot over the street
    const F = faceAt(XF, YC, 1, 0, GV), T = faceAt(XT, YC, -1, 0, GV)
    const SPR = 3.75, ap = { hw: 3.2, top: 6.35 }, ai = { hw: 2.85, top: 5.95 }
    const out = flatArch(ap.hw, -GV, SPR, ap.top, D), inn = flatArch(ai.hw, -GV, SPR - 0.1, ai.top, D)
    // passage: brick jambs, plastered vault in two orders
    const tun = (f: Face, r: Rows, d0: number, d1: number) => {
      const [a, b, z] = r[0], zs = r[1][2]
      poly(brick, [fp(f, b, z, d0), fp(f, b, zs, d0), fp(f, b, zs, d1), fp(f, b, z, d1)], [-f.U[0], -f.U[1], 0])
      poly(brick, [fp(f, a, z, d1), fp(f, a, zs, d1), fp(f, a, zs, d0), fp(f, a, z, d0)], [f.U[0], f.U[1], 0])
      tunnel(white, f, r.slice(1), d0, d1)
    }
    tun(F, out, 0, -1.0)
    tun(F, inn, -1.0, -(XF - XT))
    wall(brick, F, box(-ap.hw, ap.hw, -GV, SPR), [inn], -1.0)
    wall(white, F, out.slice(1), [inn], -1.0)

    // --- field side
    const holes: Rows[] = [out]
    /** A round-headed recess with a pair of pointed lights: glazed over white panels, or blind. */
    const pair = (u: number, hw: number, lw: number, glazed: boolean) => {
      const k = D ? 5 : 2, o = segRows(u, hw + 0.12, 7.2, 8.75, 0.62, k), r = segRows(u, hw, 7.2, 8.75, 0.52, k)
      const lights = [-1, 1].map((s) => archRows(u + s * (lw + 0.09), lw, 7.24, glazed ? 8.6 : 8.45, 0.85, D ? 4 : 1))
      holes.push(D ? o : r)
      if (D) {
        niche(brick, F, o, 0, -0.1)
        wall(brick, F, o, [r], -0.1)
      }
      const a = D ? -0.1 : 0, b = a - 0.14, c = b - 0.16
      niche(brick, F, r, a, b)
      wall(brick, F, r, lights, b)
      for (const q of lights) {
        niche(brick, F, q, b, c)
        if (!glazed) { band(white, F, q, c); continue }
        band(white, F, box(q[0][0], q[0][1], 7.24, 7.72), c)
        band(win, F, [[q[0][0], q[0][1], 7.72], ...q.slice(1)], c)
        if (D) faceBox(brick, F, q[0][0], q[0][1], 7.68, 7.76, c + 0.1, c)
      }
    }
    for (const u of [-2.03, 0, 2.03]) pair(u, 0.64, 0.24, true)
    for (const s of [-1, 1]) pair(s * 5.55, 0.66, 0.27, false)
    const slit = box(-5.75, -5.5, 2.85, 3.65)
    holes.push(slit)
    sink(F, slit, 0, -0.2, brick, dark)
    wall(brick, F, box(-L, L, -GV, EAVE), holes)
    // the arch ring: a band of voussoirs under a darker hood
    if (D) for (const g of [0, 1] as const) {
      const side = (q: XY[]): XY[] => (g ? q : q.map(([u, z]): XY => [-u, z]))
      ribStrip(brick, F, out.slice(1).map((r): XY => [r[g], r[2]]), side(archWide(out, 0.42)), 0, 0.07)
      ribStrip(deep, F, side(archWide(out, 0.42)), side(archWide(out, 0.54)), 0, 0.1)
    }
    // string course on dentils, broken by the buttresses; drip ledge on the piers; cornice
    const runs: XY[] = [[-L, -4.55], [-3.35, 3.35], [4.55, L]]
    for (const [a, b] of runs) {
      course(brick, F, a, b, 7.02, 7.1, 7.18, 0.12, a === -L, b === L)
      course(brick, F, a, b, 9.55, 9.75, 9.85, 0.12)
      if (D) {
        const n = Math.round((b - a) / 0.24)
        for (let i = 0; i < n; i++) faceBox(brick, F, a + (i + 0.28) * ((b - a) / n), a + (i + 0.72) * ((b - a) / n), 6.88, 7.02, 0.09, 0)
      }
    }
    for (const s of [-1, 1]) {
      const a = s < 0 ? -L : 4.55, b = s < 0 ? -4.55 : L
      if (D) course(brick, F, a, b, 5.5, 5.56, 5.66, 0.06, s < 0, s > 0)
      faceBox(stone, F, s < 0 ? -L - 0.07 : ap.hw, s < 0 ? -ap.hw : L + 0.07, -GV, FOOT, 0.07, 0, false)
    }
    // the two buttresses: openwork niche, little gable with its own saddle roof
    for (const s of [-1, 1]) {
      const uc = s * 3.95, w = 0.6, G = faceAt(XF + B, YC + uc, 1, 0, GV), sh = 10.3, top = 11.75
      const nh = archRows(0, 0.42, 7.35, 9.2, 0.95, small), hs: Rows[] = [nh]
      niche(brick, G, nh, 0, -0.15)
      const lts = [-1, 1].map((t) => archRows(t * 0.19, 0.14, 7.42, 8.55, 0.8, small))
      const ro = discRows(0, 9.18, 0.27, D ? 8 : 6)
      wall(deep, G, nh, [...lts, ro], -0.15)
      for (const q of lts) sink(G, q, -0.15, -0.32, brick, dark)
      if (D) rosette(brick, dark, G, 0, 9.18, 0.27, -0.15, 0.16, 4)
      else sink(G, ro, -0.15, -0.3, brick, dark)
      const eyes = [-1, 1].map((t) => archRows(t * 0.2, 0.14, 10.42, 10.72, 0.9, small))
      if (D) hs.push(...eyes)
      const rows: Rows = [[-w, w, -GV], [-w, w, sh], [0, 0, top - 0.1]]
      wall(brick, G, rows, hs)
      for (const q of eyes) D ? sink(G, q, 0, -0.15, brick, dark) : band(dark, G, q, 0.06)
      if (D) for (const q of eyes) beam2(G, q)
      rim(brick, G, rows.slice(0, 2), -B, 0)
      // saddle roof running back into the main roof
      const back = (z: number) => XF + 0.2 - ((z - EAVE) * (XF + 0.2 - XC)) / (RIDGE - EAVE) - 0.25
      for (const t of [-1, 1]) {
        const y = YC + uc + t * (w + 0.1), xf = XF + B + 0.1
        plate(deep, [[xf, y, GV + sh - 0.12], [xf, YC + uc, GV + top], [back(top), YC + uc, GV + top], [back(sh), y, GV + sh - 0.12]], 0.14)
        // cheeks between the eaves and the little roof
        const yc = YC + uc + t * w
        const ck: V3[] = [[XF + 0.02, yc, GV + EAVE - 0.4], [XF + 0.02, yc, GV + sh - 0.05], [back(sh), yc, GV + sh - 0.05], [back(sh), yc, GV + EAVE - 0.4]]
        poly(brick, t > 0 ? [...ck] : [...ck].reverse(), [0, t, 0])
      }
      course(brick, G, -w, w, 7.08, 7.18, 7.3, 0.1, true, true)
      course(brick, G, -w, w, 10.12, 10.2, 10.3, 0.08, true, true)
      if (D) {
        for (let i = 0; i < 5; i++) faceBox(brick, G, -0.52 + i * 0.23, -0.4 + i * 0.23, 6.94, 7.08, 0.08, 0)
        // stone foot, sloping stub against the pier and the guard stones
        const u0 = s < 0 ? -5.35 : 4.55, u1 = s < 0 ? -4.55 : 5.35
        const P = (u: number, q: number, z: number) => fp(F, u, z, q)
        for (const [p, r] of [[u0, u1]] as XY[]) {
          const hiU = s < 0 ? r : p, loU = s < 0 ? p : r
          const tri: V3[] = [P(loU, B - 0.14, 0.9), P(hiU, B - 0.14, 0.9), P(hiU, B - 0.14, 2.0)]
          poly(brick, s < 0 ? tri : [...tri].reverse(), F.n)
          const q4: V3[] = [P(loU, B - 0.14, 0.9), P(hiU, B - 0.14, 2.0), P(hiU, 0, 2.0), P(loU, 0, 0.9)]
          poly(brick, s < 0 ? q4 : [...q4].reverse())
          faceBox(brick, F, p, r, -GV, 0.9, B - 0.14, 0, false)
          faceBox(stone, F, p - 0.07, r + 0.07, -GV, FOOT, B - 0.07, 0)
        }
        prism(stone, rect(XF + B - 0.15, XF + B + 0.3, YC + s * 5.25 - 0.22, YC + s * 5.25 + 0.22), 0, GV + 0.6)
      }
      faceBox(stone, G, -w - 0.07, w + 0.07, -GV, FOOT, 0.07, -B, false)
    }

    // --- town side: plain, five slits over the arch
    const th: Rows[] = [inn]
    for (const u of [-4.4, -2.5, -0.4, 1.9, 4.0]) {
      const q = box(u - 0.1, u + 0.1, 7.3, 8.0)
      if (!D) { band(dark, T, q, 0.06); continue }
      th.push(q)
      sink(T, q, 0, -0.2, brick, dark)
    }
    wall(brick, T, box(-L, L, -GV, EAVE), th)
    course(brick, T, -L, L, 9.55, 9.75, 9.85, 0.12)
    for (const s of [-1, 1]) faceBox(stone, T, s < 0 ? -L - 0.07 : ai.hw, s < 0 ? -ai.hw : L + 0.07, -GV, FOOT, 0.07, 0, false)
    if (D) for (const s of [0, 1] as const) ribStrip(brick, T, inn.slice(1).map((r): XY => [r[s], r[2]]), archWide(inn, 0.36).map(([u, z]): XY => [s ? u : -u, z]), 0, 0.06)

    // --- roof between the two end gables
    const r0 = YC - L + TH - 0.05, r1 = YC + L - TH + 0.05
    for (const s of [-1, 1]) {
      const xe = XC + s * ((XF - XT) / 2 + 0.2)
      plate(deep, [[xe, r0, GV + EAVE - 0.05], [xe, r1, GV + EAVE - 0.05], [XC, r1, GV + RIDGE], [XC, r0, GV + RIDGE]], 0.2)
    }
    if (D) for (const s of [-1, 1]) poly(deep, [[XC + s * 0.15, r0, GV + RIDGE - 0.12], [XC + s * 0.15, r1, GV + RIDGE - 0.12], [XC, r1, GV + RIDGE + 0.09], [XC, r0, GV + RIDGE + 0.09]].slice() as V3[], nz([s * 0.2, 0, 0.15]))

    // --- end gables with their great blind niche and three pinnacles each
    const hw = (XF - XT) / 2
    for (const s of [-1, 1]) {
      const E = faceAt(XC, YC + s * L, 0, s, GV)
      const rows: Rows = [[-hw, hw, -GV], [-hw, hw, 10.2], [-0.3, 0.3, 12.75]]
      const nh = archRows(0, 1.05, 7.4, 9.9, 0.85, D ? 7 : 4), b = -0.22
      wall(brick, E, rows, [nh])
      sink(E, nh, 0, b, brick, white)
      bandSlab(brick, E, box(-0.08, 0.08, 7.4, 10.1), b, b + 0.14)
      for (const t of [-1, 1]) archRib(brick, E, t * 0.53, 0.4, 0.11, 9.55, 0.85, D ? 4 : 2, b, b + 0.14)
      if (D) discRib(brick, E, 0, 10.6, 0.26, 0.1, 12, b, b + 0.14)
      rim(brick, E, rows.slice(1), -TH, 0)
      backBand(brick, E, [[-hw, hw, EAVE - 0.3], ...rows.slice(1)], -TH)
      course(brick, E, -hw, hw, 7.02, 7.1, 7.18, 0.12, s > 0, s < 0)
      faceBox(stone, E, -hw - 0.07, hw + 0.07, -GV, FOOT, 0.07, 0, false)
      // pinnacles
      const pin = (x: number, z0: number, z1: number, tip: number, faces: XY[]) => {
        const q = 0.32, y = YC + s * (L - q)
        const ring = rect(x - q, x + q, y - q, y + q), sides: XY[] = [[1, 0], [0, 1], [-1, 0], [0, -1]]
        for (const [nx, ny] of sides) {
          const f = faceAt(x + nx * q, y + ny * q, nx, ny, GV), open = faces.slice(0, D ? 2 : 1).some((g) => g[0] === nx && g[1] === ny)
          const h = box(-0.17, 0.17, Math.max(z0, 10.25) + 0.05, z1 - 0.15)
          holedWall(brick, f, box(-q, q, z0, z1), open ? [h] : [])
          if (open) D ? lattice(brick, dark, f, h, 5, 0.1) : sink(f, h, 0, -0.1, brick, dark)
        }
        const o = rect(x - q - 0.06, x + q + 0.06, y - q - 0.06, y + q + 0.06)
        poly(brick, [...o].reverse().map(([a, c]): V3 => [a, c, GV + z1]), [0, 0, -1])
        for (let i = 0; i < 4; i++) poly(brick, [[o[i][0], o[i][1], GV + z1], [o[(i + 1) % 4][0], o[(i + 1) % 4][1], GV + z1], [x, y, GV + tip]])
        if (D) finial(stone, x, y, GV + tip - 0.12, 0.24, 0.07, false)
      }
      pin(XF - 0.32, 9.9, 12.1, 13.3, [[1, 0], [0, s]])
      pin(XT + 0.32, 9.9, 12.1, 13.3, [[-1, 0], [0, s]])
      pin(XC, 12.3, 12.95, 14.1, [])
    }
  }
  /** Points `w` outside the right half of an arch, from its springing up. */
  function archWide(r: Rows, w: number): XY[] {
    const q = r.slice(1).map((v): XY => [v[1], v[2]])
    return q.map(([u, z], i): XY => {
      if (i === q.length - 1) return [0, z + w * 1.15]
      const a = q[Math.max(0, i - 1)], b = q[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [u + ((b[1] - a[1]) / l) * w, z - ((b[0] - a[0]) / l) * w]
    })
  }
  /** A cross of brick in one of the little gables' eyes. */
  function beam2(f: Face, q: Rows) {
    const [a, b, z] = q[0], m = (a + b) / 2
    faceBox(brick, f, m - 0.03, m + 0.03, z, z + 0.42, -0.05, -0.15)
    faceBox(brick, f, a, b, z + 0.2, z + 0.26, -0.055, -0.15)
  }

  return [
    { part: brick, material: finish('neubrandenburg-brick', 0xa96f5a) },
    { part: white, material: finish('neubrandenburg-plaster', 0xeee6d8) },
    { part: dark, material: finish('neubrandenburg-timber', 0x5d4c44) },
    { part: win, material: PALETTE.window },
    { part: deep, material: finish('neubrandenburg-brick-recess', 0x8f5b4a) },
    { part: stone, material: finish('neubrandenburg-fieldstone', 0xa79d90) },
  ]
}

if (import.meta.main) {
  await writeModel('Friedländer Tor, Neubrandenburg', 'neubrandenburg-friedlaender-tor.glb', build(false), 8000, 250_000, 'generators/neubrandenburg-friedlaender-tor.ts')
  await writeModel('Friedländer Tor, Neubrandenburg', 'neubrandenburg-friedlaender-tor.detail.glb', build(true), 40_000, 1_500_000, 'generators/neubrandenburg-friedlaender-tor.ts')
}
