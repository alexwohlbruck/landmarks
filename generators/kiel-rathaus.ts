/**
 * Kieler Rathaus, Kiel, Germany. Hermann Billing, 1907-1911.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-rathaus.glb and
 * models/kiel-rathaus.detail.glb. The wall, window and solid helpers in `Kit`
 * are shared with kiel-opernhaus.ts.
 *
 * Frame: bearing 227.2, so the front on the Rathausplatz faces local -y (true north-east) and +x runs
 * north-west along it. Authored with the origin at 10.13297, 54.32235 (OX, OY move it to the outline's
 * centroid). Heights are above the lowest ground at the front, 2.4 m above sea level.
 *
 * Sources
 * - LoD2, DGM1 and DOP20, GeoBasis-DE/LVermGeo SH, CC-BY-4.0, https://www.schleswig-holstein.de/LVERMGEOSH/ :
 *   measured. Outline, every eave and ridge, the courtyards, the hall in the middle one and the tower's
 *   storeys (terrace 50.0, parapet 68.5, top 102.8 above LoD2's zero). The hill behind rises 7 to 9 m.
 * - OpenStreetMap relation 1982060 and its building parts, ODbL-1.0, https://www.openstreetmap.org/relation/1982060 :
 *   the outline and the stair turret beside the tower (32 m). Its 50 m tower part is only the brick shaft.
 * - Wikipedia "Kieler Rathaus", CC-BY-SA-4.0, https://de.wikipedia.org/wiki/Kieler_Rathaus : published. Built
 *   1907-1911 by Hermann Billing, tower 106 m on a base of about 14 m, viewing platform at 67 m.
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>), for facades, colours and night:
 *   "Ayuntamiento, Kiel, Alemania, 2019-09-10, DD 44.jpg" Diego Delso, CC BY-SA 4.0;
 *   "Kieler-Rathaus-msu-2020-9-8983.jpg", "Rathausplatz-Kiel-msu-5593-.jpg", "Rathaus-Kiel-msu-2021-209-5245.jpg"
 *   Matthias Suessen, CC BY-SA 4.0; "2019-09-11 Luftbildaufnahmen Kieler Foerde Hiroshima Park Sonnenaufgang-02.jpg"
 *   Ichwarsnur, CC BY-SA 4.0; "Rathausturm (01) (24038177904).jpg", "Rathaus (04) (45258515872).jpg",
 *   "Rathausstrasse (12) (53677343598).jpg", "Rathausstrasse (15) (53677579910).jpg", "Treppenstrasse (21)
 *   (53333612009).jpg" (spelled with a sharp s) Ruediger Stehn, CC BY-SA 2.0; "Kieler Rathausturm.jpg" Chrender,
 *   CC BY-SA 3.0; "Kiel Landtagsprojekt Schleswig-Holstein by-RaBoe-216.jpg" and "-218.jpg" Ra Boe / Wikipedia, CC BY-SA 3.0 de.
 *
 * Measured from the photos against LoD2: window rows and axes of the front, portico, clocks, the storeys of the tower.
 * Estimated: windows of the courtyards and of the back on the hill, the hall's walls, depths of all relief.
 * Doubts: the published 106 m fits the top above sea level, not above the square (LoD2 105.0 m a.s.l., photo
 * resection 101 to 104 m above the square), so the golden egg ends at 103.6 m here. The clock faces look golden in
 * 2013 and 2019 and dull in 2020: gilding that mirrors the sky, so they are gold.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { PALETTE, finish } from './palette'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'

export type P2 = [number, number]
/**
 * An opening in a wall. `rise` makes the head an arc that high (a semicircle at half the width).
 * `back` is what closes it `depth` behind the wall, null for a passage. `bars` draws the sash window's
 * white frame in the opening: [vertical bars, heights of the cross bars as shares], `frame` its edges too.
 * The low model sets the glass flush in the wall, cut out of it, unless `cut` asks for the deep opening.
 */
export type Hole = { u0: number; u1: number; z0: number; z1: number; rise?: number; seg?: number; depth?: number; back?: string | null; reveal?: string; bars?: [number, number[]]; bar?: string; frame?: boolean; cut?: boolean }

export class Kit {
  parts = new Map<string, Part>()
  constructor(public ox: number, public oy: number, public detail: boolean) {}
  part(m: string) { let p = this.parts.get(m); if (!p) this.parts.set(m, (p = new Part())); return p }
  private at = (p: V3): V3 => [p[0] - this.ox, p[1] - this.oy, p[2]]
  tri(m: string, a: V3, b: V3, c: V3) { this.part(m).tri(this.at(a), this.at(b), this.at(c)) }
  /** A convex polygon, counter-clockwise from its outside. */
  poly(m: string, p: V3[]) { for (let i = 1; i + 1 < p.length; i++) this.tri(m, p[0], p[i], p[i + 1]) }
  quad(m: string, a: V3, b: V3, c: V3, d: V3) { this.tri(m, a, b, c); this.tri(m, a, c, d) }
  /** The sides between closed rings, counter-clockwise from above, and a cap on the last. */
  loft(m: string, rings: V3[][], cap = true, foot = false) {
    for (let k = 0; k + 1 < rings.length; k++) rings[k].forEach((a, i) => {
      const j = (i + 1) % rings[k].length, b = rings[k][j], c = rings[k + 1][j], d = rings[k + 1][i]
      if (Math.hypot(c[0] - d[0], c[1] - d[1], c[2] - d[2]) < 1e-6) this.tri(m, a, b, c); else this.quad(m, a, b, c, d)
    })
    if (cap) this.poly(m, rings[rings.length - 1])
    if (foot) this.poly(m, [...rings[0]].reverse())
  }
  /** A box; `skip` leaves out sides that are never seen: any of 'lrfbtu' (left, right, front -y, back, top, under). */
  box(m: string, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
    const s = (c: string) => !skip.includes(c)
    if (s('f')) this.quad(m, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
    if (s('b')) this.quad(m, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
    if (s('l')) this.quad(m, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
    if (s('r')) this.quad(m, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
    if (s('t')) this.quad(m, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
    if (s('u')) this.quad(m, [x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0])
  }
  /** A turned solid about an upright axis: [radius, height] from the bottom up. */
  lathe(m: string, cx: number, cy: number, prof: P2[], n = 8, turn = 0.5) {
    const ring = ([r, z]: P2): V3[] => Array.from({ length: n }, (_, i) => { const a = ((i + turn) / n) * 2 * Math.PI; return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] })
    this.loft(m, prof.map(ring))
  }
  face(a: P2, b: P2) { return new Face(this, a, b) }
}

/** An upright wall from a to b with its outside on the right-hand side: u along it, d out of it. */
export class Face {
  L: number; ux: number; uy: number
  constructor(public k: Kit, public a: P2, public b: P2) {
    this.L = Math.hypot(b[0] - a[0], b[1] - a[1]); this.ux = (b[0] - a[0]) / this.L; this.uy = (b[1] - a[1]) / this.L
  }
  at(u: number, z: number, d = 0): V3 { return [this.a[0] + this.ux * u + this.uy * d, this.a[1] + this.uy * u - this.ux * d, z] }
  /** A flat rectangle at depth d. */
  rect(m: string, u0: number, u1: number, z0: number, z1: number, d = 0) { this.k.quad(m, this.at(u0, z0, d), this.at(u1, z0, d), this.at(u1, z1, d), this.at(u0, z1, d)) }
  /** A block standing on the wall from depth d0 to d1; `skip` any of 'lrtub' (b = back). */
  block(m: string, u0: number, u1: number, z0: number, z1: number, d1: number, d0 = 0, skip = 'b') {
    const q = (a: V3, b: V3, c: V3, d: V3) => this.k.quad(m, a, b, c, d), P = (u: number, z: number, d: number) => this.at(u, z, d), s = (c: string) => !skip.includes(c)
    q(P(u0, z0, d1), P(u1, z0, d1), P(u1, z1, d1), P(u0, z1, d1))
    if (s('t')) q(P(u0, z1, d1), P(u1, z1, d1), P(u1, z1, d0), P(u0, z1, d0))
    if (s('u')) q(P(u0, z0, d0), P(u1, z0, d0), P(u1, z0, d1), P(u0, z0, d1))
    if (s('l')) q(P(u0, z0, d0), P(u0, z0, d1), P(u0, z1, d1), P(u0, z1, d0))
    if (s('r')) q(P(u1, z0, d1), P(u1, z0, d0), P(u1, z1, d0), P(u1, z1, d1))
    if (s('b')) q(P(u1, z0, d0), P(u0, z0, d0), P(u0, z1, d0), P(u1, z1, d0))
  }
  /** A flat shape [u, z] (counter-clockwise from outside) raised from the wall to depth d1. */
  slab(m: string, pts: P2[], d1: number, d0 = 0) {
    this.k.poly(m, pts.map(([u, z]) => this.at(u, z, d1)))
    pts.forEach(([u, z], i) => { const [v, w] = pts[(i + 1) % pts.length]; this.k.quad(m, this.at(u, z, d0), this.at(v, w, d0), this.at(v, w, d1), this.at(u, z, d1)) })
  }
  /** A shield or roundel: a low cone of n sides on an oval foot, `d0` where it starts and `d1` its point. */
  boss(m: string, u: number, z: number, ru: number, rz: number, d1: number, d0 = 0, n = 8) {
    const p = (i: number) => this.at(u + ru * Math.cos((i / n) * 2 * Math.PI), z + rz * Math.sin((i / n) * 2 * Math.PI), d0)
    for (let i = 0; i < n; i++) this.k.tri(m, p(i), p(i + 1), this.at(u, z, d1))
  }
  /** A raised arch band around a head: centre u, springing z, inner and outer radius. */
  arch(m: string, u: number, z: number, r0: number, r1: number, d1: number, n: number) {
    const p = (r: number, i: number, d: number) => this.at(u + r * Math.cos((i / n) * Math.PI), z + r * Math.sin((i / n) * Math.PI), d)
    for (let i = 0; i < n; i++) {
      this.k.quad(m, p(r0, i, d1), p(r1, i, d1), p(r1, i + 1, d1), p(r0, i + 1, d1))
      this.k.quad(m, p(r1, i, d1), p(r1, i, 0), p(r1, i + 1, 0), p(r1, i + 1, d1))
    }
    this.k.quad(m, p(r0, 0, 0), p(r1, 0, 0), p(r1, 0, d1), p(r0, 0, d1))
    this.k.quad(m, p(r1, n, 0), p(r0, n, 0), p(r0, n, d1), p(r1, n, d1))
  }
  /** The wall itself with real openings cut in it. */
  wall(m: string, u0: number, u1: number, z0: number, z1: number, holes: Hole[] = [], d = 0) {
    const zs = [...new Set([z0, z1, ...holes.flatMap((h) => [h.z0, h.z1])].map((z) => Math.min(z1, Math.max(z0, z))))].sort((a, b) => a - b)
    let run: { key: string; iv: P2[]; z: number } | null = null
    const flush = (z: number) => { if (run) for (const [a, b] of run.iv) this.rect(m, a, b, run.z, z, d); run = null }
    for (let i = 0; i + 1 < zs.length; i++) {
      const c = (zs[i] + zs[i + 1]) / 2, iv: P2[] = []; let u = u0
      for (const h of holes.filter((h) => h.z0 < c && h.z1 > c).sort((a, b) => a.u0 - b.u0)) { if (h.u0 > u + 1e-6) iv.push([u, h.u0]); u = Math.max(u, h.u1) }
      if (u < u1 - 1e-6) iv.push([u, u1])
      const key = iv.map((q) => q.join()).join('|')
      if (!run || (run as { key: string }).key !== key) { flush(zs[i]); run = { key, iv, z: zs[i] } }
    }
    flush(z1)
    for (const h of holes) this.hole(m, h, d)
  }
  private hole(m: string, h: Hole, d: number) {
    const dep = !this.k.detail && !h.cut && (h.back === undefined || h.back === 'window') ? 0 : h.depth ?? 0.25, zt = h.z1 - (h.rise ?? 0), c = (h.u0 + h.u1) / 2, w = (h.u1 - h.u0) / 2, P = (p: P2, e: number) => this.at(p[0], p[1], d - e)
    const head: P2[] = [[h.u1, zt]]
    if (h.rise) {
      const R = (w * w + h.rise * h.rise) / (2 * h.rise), a0 = Math.asin(Math.min(1, w / R)), n = h.seg ?? (this.k.detail ? 8 : 4)
      const half = h.rise > w ? Math.PI - a0 : a0
      for (let i = 1; i < n; i++) { const a = half - (2 * half * i) / n; head.push([c + R * Math.sin(a), h.z1 - R + R * Math.cos(a)]) }
      head.push([h.u0, zt])
      // the wall over the arc
      const mid = n >> 1
      for (let i = 0; i < n; i++) this.k.tri(m, P(i < mid ? [h.u1, h.z1] : [h.u0, h.z1], 0), P(head[i + 1], 0), P(head[i], 0))
      this.k.tri(m, P([h.u1, h.z1], 0), P([h.u0, h.z1], 0), P(head[mid], 0))
    } else head.push([h.u0, h.z1])
    const out: P2[] = [[h.u0, h.z0], [h.u1, h.z0], ...head]
    if (dep) out.forEach((p, i) => { const q = out[(i + 1) % out.length]; this.k.quad(h.reveal ?? m, P(p, 0), P(q, 0), P(q, dep), P(p, dep)) })
    if (h.back !== null) this.k.poly(h.back ?? 'window', out.map((p) => P(p, dep)))
    if (!h.bars || !this.k.detail) return
    const [nv, cross] = h.bars, mat = h.bar ?? 'trim', t = 0.09, g = -dep + d, H = h.z1 - h.z0, W = h.u1 - h.u0
    const top = (u: number) => { if (!h.rise) return h.z1; const R = (w * w + h.rise * h.rise) / (2 * h.rise); return h.z1 - R + Math.sqrt(Math.max(0, R * R - (u - c) ** 2)) }
    const bar = (a: number, b: number, z0: number, z1: number, s: string) => this.block(mat, a, b, z0, z1, g + 0.09, g, s)
    if (!h.rise && h.frame) { bar(h.u0, h.u0 + t, h.z0, h.z1, 'btul'); bar(h.u1 - t, h.u1, h.z0, h.z1, 'btur'); bar(h.u0 + t, h.u1 - t, h.z1 - t, h.z1, 'btlr'); bar(h.u0 + t, h.u1 - t, h.z0, h.z0 + t, 'bulr') }
    for (let i = 1; i <= nv; i++) { const u = h.u0 + (W * i) / (nv + 1); bar(u - t / 2, u + t / 2, h.z0, Math.min(top(u - t / 2), top(u + t / 2)), 'btu') }
    for (const f of cross) { const z = h.z0 + H * f; bar(h.u0, h.u1, z - t / 2, z + t / 2, 'blr') }
  }
}

export function write(id: string, title: string, k: Kit, mats: Record<string, MaterialSpec>, maxTris: number, maxBytes: number) {
  const parts = [...k.parts].map(([m, part]) => { if (!mats[m]) throw new Error(`no material ${m}`); return { part, material: mats[m] } }).filter((p) => p.part.triangles)
  const count = () => parts.reduce((n, p) => n + p.part.triangles, 0), n0 = count()
  closeUp(parts, roomFor(n0, maxTris, writeGlb(title, parts).length, maxBytes))
  const glb = writeGlb(title, parts, { license: 'CC0-1.0', note: 'original procedural geometry' }), dir = join(import.meta.dir, '../models')
  mkdirSync(dir, { recursive: true }); const file = join(dir, `${id}${k.detail ? '.detail' : ''}.glb`)
  writeFileSync(file, glb); console.log(file, count(), 'triangles,', n0, 'before closing,', glb.length, 'bytes,', parts.length, 'materials')
}

// ------------------------------------------------------------------ the Rathaus
// Authored in the LoD2 frame turned to the front: x along the front (to the north-west), y back from the square.
const OX = 13.3, OY = 15.8
const TX = 29, TY = 20.4 // the tower's axis
const RIDGE = 25.85, EAVE = 17.1

const floodlight = (p: V3, n: V3) => {
  const x = p[0] + OX, y = p[1] + OY
  if (Math.abs(x - TX) > 7.6 || Math.abs(y - TY) > 7.6 || p[2] < 26 || p[2] > 76.4) return 0
  const up = p[2] < 48 ? 0.55 + (0.35 * (p[2] - 26)) / 22 : p[2] < 73 ? 1 : 0.6
  return n[2] > 0.7 ? up * 0.3 : up
}
const MATS: Record<string, MaterialSpec> = {
  brick: { ...finish('kiel-brick', 0xa9634f), floodlight },
  stone: { ...finish('kiel-sandstone', 0xdccdb0), floodlight },
  roof: finish('kiel-brown-roof', 0x5f5552),
  patina: { ...PALETTE.patina, color: 0x639a88, floodlight },
  window: PALETTE.window,
  gold: { ...finish('kiel-gold', 0xdcb052, 0.5), floodlight },
}

function build(detail: boolean) {
  const k = new Kit(OX, OY, detail), T = 'stone'
  type Rows = [number, number][]
  /** Sash windows: one opening each, at centres `us`, for every row. Low model: `merge` neighbours into one panel. */
  const sash = (us: number[], w: number, rows: Rows, v = 1, merge = 1, lowRows = rows, frame = false): Hole[] => (detail ? rows : lowRows).flatMap(([z0, z1]) => {
    if (detail || merge < 2) return us.map((u) => ({ u0: u - w / 2, u1: u + w / 2, z0, z1, depth: 0.3, bars: [Math.abs(v), v > 0 ? [z1 - z0 > 2 ? 0.62 : 0.55] : []] as [number, number[]], bar: T, frame }))
    const out: Hole[] = []
    for (let i = 0; i < us.length; i += merge) { const g = us.slice(i, i + merge); out.push({ u0: g[0] - w / 2, u1: g[g.length - 1] + w / 2, z0, z1, depth: 0.3 }) }
    return out
  })
  const arches = (us: number[], r: number, z0: number, top: number, seg?: number): Hole[] => us.map((u) => ({ u0: u - r, u1: u + r, z0, z1: top, rise: r, seg: detail ? seg : undefined, depth: 0.35, bars: [1, seg && r < 1.1 ? [] : [0.45]] as [number, number[]], bar: T }))
  /** Cornice under an eave: from the wall out to `over`, its top hidden by the roof that starts at its edge. */
  const cornice = (f: ReturnType<Kit['face']>, z: number, h = 0.7, over = 0.5, u0 = -0.5, u1 = f.L + 0.5, m = T) => {
    if (detail) { f.block(m, u0 + over * 0.5, u1 - over * 0.5, z - h, z - h * 0.5, over * 0.5, 0, 'bt'); f.block(m, u0, u1, z - h * 0.5, z, over, 0, 'b'); f.block('patina', u0 + 0.07, u1 - 0.07, z - 0.13, z + 0.07, over + 0.1, over - 0.1, 'b') } else f.block(m, u0, u1, z - h, z, over, 0, 'bt')
  }
  const string = (f: ReturnType<Kit['face']>, z: number, u0 = 0, u1 = f.L, h = 0.28, d = 0.14) => f.block(T, u0, u1, z - h / 2, z + h / 2, detail ? d : Math.max(d, 0.2), 0, detail ? 'b' : 'blr')
  /** A dormer with a hipped roof on a wall: centre u, half width, the main roof rising `slope` from the eave `over` out. */
  const dormer = (f: ReturnType<Kit['face']>, u: number, half: number, n: number, brickFoot: boolean, w: number, rise = 2.6, slope = 1.389) => {
    const z0 = EAVE - 0.02, z1 = 20.25, back = (z: number) => 0.5 - (z - EAVE) / slope, o = 0.3, zp = z1 + rise
    const us = Array.from({ length: n }, (_, i) => u + (i - (n - 1) / 2) * ((2 * half - 0.5) / n))
    f.wall(T, u - half, u + half, z0, z1, detail ? sash(us, w, [[18.25, 19.6]], -1) : [{ u0: us[0] - w / 2, u1: us[n - 1] + w / 2, z0: 18.25, z1: 19.6, depth: 0.25 }], 0.08)
    if (detail && brickFoot) f.block('brick', u - half - 0.02, u + half + 0.02, z0, 17.95, 0.2, 0.08)
    for (const s of [-1, 1]) { const a = f.at(u + s * half, z0, 0.08), b = f.at(u + s * half, z0, back(z1)), c = f.at(u + s * half, z1, back(z1)), e = f.at(u + s * half, z1, 0.08); s < 0 ? k.quad(T, b, a, e, c) : k.quad(T, a, b, c, e) }
    // eave slab, then the hip
    const bz = back(z1 + 0.3) - 0.3
    f.block(T, u - half - o, u + half + o, z1 - 0.12, z1 + 0.2, 0.08 + o, bz, 'bt')
    const L = f.at(u - half - o, z1 + 0.2, 0.08 + o), R = f.at(u + half + o, z1 + 0.2, 0.08 + o), pk = f.at(u, zp, -1.7), bk = f.at(u, zp, back(zp) - 0.2), bl = f.at(u - half - o, z1 + 0.2, bz), br = f.at(u + half + o, z1 + 0.2, bz)
    k.tri('roof', L, R, pk); k.quad('roof', R, br, bk, pk); k.quad('roof', bl, L, pk, bk)
  }
  const roof = (...p: V3[]) => k.poly('roof', p)

  // ---- front wing north-west of the middle block (x 16 to 90), with the entrance bay
  const Y = -8.5, fr = k.face([15.9, Y], [90.3, Y]), G = [42.3, 52.4, 62.4, 72.3, 82.1], U = (x: number) => x - 15.9
  const four = (c: number) => [-3.37, -1.12, 1.12, 3.37].map((o) => U(c + o))
  const frWin = G.flatMap(four), ROWS: Rows = [[5.5, 7.95], [9.95, 12.3], [14.2, 16.2]]
  const passage: Hole = { u0: U(86.5), u1: U(89.3), z0: 1.5, z1: 4.1, rise: 1.4, depth: detail ? 11.4 : 1.2, back: detail ? null : 'roof' }
  fr.wall('brick', U(23.7), fr.L, 0, EAVE - 0.4, [...sash(frWin, 1.2, ROWS, 1, 2), ...arches(G.flatMap((c) => [U(c - 1.9), U(c + 1.9)]), 1.15, 1.4, 3.4, detail ? 6 : undefined), passage])
  for (const z of [5.3, 8.3, 9.7, 12.6, 14.0]) if (detail || z === 5.3 || z === 12.6) string(fr, z, U(35.9), fr.L - 0.07)
  G.forEach((c) => dormer(fr, U(c), 3.2, 4, true, 1.0))
  // the link next to the middle block: stone below, brick above
  const lk = [U(18.95), U(20.95)]
  fr.wall(T, 0, U(23.7), 0, 9.6, [...sash(lk, 1.2, [ROWS[0]], 1, 2), ...arches([U(21.4)], 1.0, 1.05, 2.95), ...(detail ? [{ u0: U(17.6), u1: U(18.9), z0: 1, z1: 3, rise: 0.65, depth: 0.8, back: 'roof' } as Hole] : [])])
  fr.wall('brick', 0, U(23.7), 9.6, EAVE - 0.4, sash(lk, 1.2, ROWS.slice(1), 1, 2))
  if (detail) { const s = (a: number, b: number, c: number, d: number) => fr.block(T, U(a), U(b), c, d, 0.1); s(18.0, 18.34, 9.6, 12.7); s(21.56, 21.9, 9.6, 12.7); s(18.0, 21.9, 12.7, 13.0); string(fr, 9.6, 0, U(23.7)); string(fr, 5.3, 0, U(23.7)) }
  cornice(fr, EAVE, 0.7, 0.5, 0, U(23.7)); cornice(fr, EAVE, 0.7, 0.5, U(35.8), fr.L + 0.5)
  // entrance bay: stone, with its own hipped roof
  const bay = k.face([23.6, -8.9], [35.9, -8.9]), bz = 20.75
  bay.wall(T, 0, bay.L, 8, EAVE - 0.4, sash([1.95, 4.75, 7.55, 10.35], 1.5, [[9.95, 12.3], [14.1, 16.25]], 1))
  const attic = Array.from({ length: 8 }, (_, i) => 1.32 + i * 1.38)
  bay.wall(T, 0, bay.L, EAVE - 0.4, bz - 0.4, detail ? sash(attic, 0.8, [[18.2, 19.5]]) : [{ u0: 0.92, u1: 5.86, z0: 18.2, z1: 19.5, depth: 0.25 }, { u0: 6.44, u1: 11.38, z0: 18.2, z1: 19.5, depth: 0.25 }])
  for (const x of [23.6, 35.9]) { const s = x < 30; const p: V3[] = [[x, Y + 0.05, 8], [x, -8.9, 8], [x, -8.9, bz - 0.2], [x, -5, bz - 0.2], [x, -5, 17], [x, Y + 0.05, 17]]; k.poly(T, s ? p : [...p].reverse()) }
  k.box(T, 23.1, 36.4, -9.4, -5.6, bz - 0.5, bz)
  roof([23.1, -9.4, bz], [36.4, -9.4, bz], [29.4, -6.3, RIDGE + 0.1]); roof([36.4, -9.4, bz], [36.4, -5.6, bz], [29.4, -2.4, RIDGE + 0.1], [29.4, -6.3, RIDGE + 0.1]); roof([23.1, -5.6, bz], [23.1, -9.4, bz], [29.4, -6.3, RIDGE + 0.1], [29.4, -2.4, RIDGE + 0.1])
  bay.block(T, -0.12, bay.L + 0.12, EAVE - 0.7, EAVE + 0.16, 0.42)
  if (detail) { for (const u of [1.95, 4.75, 7.55, 10.35]) bay.slab(T, [[u - 0.65, 13.5], [u - 0.4, 12.75], [u + 0.4, 12.75], [u + 0.65, 13.5], [u + 0.4, 13.75], [u - 0.4, 13.75]], 0.16); string(bay, 12.5, 0, bay.L, 0.2, 0.1); string(bay, 17.9, 0, bay.L, 0.16, 0.1); attic.slice(1).forEach((u) => bay.block(T, u - 0.96, u - 0.42, 18.1, 19.75, 0.12)) }
  // roof of the front wing
  roof([15.9, -9, EAVE], [90.8, -9, EAVE], [84.4, -2.7, RIDGE], [15.9, -2.7, RIDGE])
  roof([90.8, -9, EAVE], [90.8, 3.2, EAVE], [85.6, 0.7, 23.6], [84.4, -2.7, RIDGE])
  roof([90.8, 3.2, EAVE], [80, 3.2, EAVE], [80, 0.7, 23.6], [85.6, 0.7, 23.6])
  roof([84.4, -2.7, RIDGE], [85.6, 0.7, 23.6], [77, 0.7, 23.6], [77, -2.7, RIDGE])
  roof([84.4, -2.75, RIDGE], [69, 0.7, 20.55], [16.1, 0.7, 20.55], [16.1, -2.75, RIDGE])
  roof([72, 0.7, 20.55], [72, 3.3, 20.35], [16.1, 3.3, 20.35], [16.1, 0.7, 20.55])
  const nw = k.face([90.3, Y], [90.3, 2.9]); nw.wall('brick', 0, nw.L, 0, EAVE - 0.4); cornice(nw, EAVE)
  const nwb = k.face([90.3, 2.9], [84.9, 2.9]); nwb.wall('brick', 0, nwb.L, 0, EAVE - 0.4, [{ u0: 1.0, u1: 3.8, z0: 1.5, z1: 4.1, rise: 1.4, depth: 0, back: detail ? null : 'roof', seg: detail ? 8 : 4 }]); cornice(nwb, EAVE, 0.7, 0.3, 0, nwb.L)

  // ---- the portico
  const P0 = -15.8, pf = k.face([23, P0], [36.3, P0]), PL = pf.L, sc = PL / 13.7
  const wide = [2.8, 6.75, 10.7].map((u) => u * sc), slot = [1.0, 4.78, 8.72, 12.7].map((u) => u * sc)
  const tall = (u: number, w: number, z0 = 3.5, front = true): Hole => ({ u0: u - w / 2, u1: u + w / 2, z0, z1: 7.6, depth: 0.55, bars: w > 1 ? [2, [0.3, 0.65]] : undefined, bar: T, cut: z0 < 9 && front })
  const side = (f: ReturnType<Kit['face']>) => f.wall(T, 0, f.L, 3.3, 9.1, detail ? [tall(1.1, 0.6), tall(3.45, 1.7), tall(5.8, 0.6)] : [tall(3.45, 1.7, 3.5, false)])
  pf.wall(T, 0, PL, 3.3, 9.1, [...wide.map((u, i) => tall(u, 1.75, i === 1 ? 4.6 : 3.5)), ...slot.map((u) => tall(u, 0.62))])
  const pl = k.face([23, -8.8], [23, P0]), pr = k.face([36.3, P0], [36.3, -8.8]); side(pl); side(pr)
  const door: Hole = { u0: PL / 2 - 0.85, u1: PL / 2 + 0.85, z0: 1.6, z1: 4.0, depth: 0.7, back: 'roof' }
  // the socle stands a little forward of the piers
  const so = k.face([22.6, P0 - 0.35], [36.7, P0 - 0.35]), so0 = so.L / 2
  so.wall(T, 0, so.L, 0, 3.3, [{ ...door, u0: so0 - 0.85, u1: so0 + 0.85, z1: 3.3, depth: 1.05, back: null }])
  pf.block(T, PL / 2 - 1.35, PL / 2 - 0.85, 3.3, 4.35, 0.35); pf.block(T, PL / 2 + 0.85, PL / 2 + 1.35, 3.3, 4.35, 0.35); pf.block(T, PL / 2 - 1.35, PL / 2 + 1.35, 3.95, 4.35, 0.42)
  pf.rect('roof', PL / 2 - 0.86, PL / 2 + 0.86, 1.6, 3.96, 0.08)
  for (const [a, b, f] of [[22.6, 23, 0], [36.3, 36.7, 1]] as const) { const p: V3[] = f ? [[b, P0 - 0.35, 0], [b, -8.8, 0], [b, -8.8, 3.3], [b, P0 - 0.35, 3.3]] : [[a, -8.8, 0], [a, P0 - 0.35, 0], [a, P0 - 0.35, 3.3], [a, -8.8, 3.3]]; k.poly(T, p); k.box(T, a, b, P0 - 0.35, -8.8, 3.2, 3.3, 'fblru') }
  k.box(T, 22.6, 36.7, P0 - 0.35, P0, 3.2, 3.3, 'fblru')
  k.box(T, 22.75, 36.55, P0 - 0.25, -8.7, 9.0, 9.45, 'b')
  // steps and their flanking blocks
  const cx = 23 + PL / 2
  for (let i = 0, n = detail ? 5 : 2; i < n; i++) k.box(T, cx - 1.4 - (detail && i === 0 ? 0.6 : 0), cx + 1.4 + (detail && i === 0 ? 0.6 : 0), P0 - 0.36 - 0.36 * (5 - (i * 5) / n), P0 - 0.3, 0, 0.95 + (0.65 * (i + 1)) / n, 'bu')
  for (const s of [-1, 1]) { const a = cx + s * 1.4, b = cx + s * 2.5; k.box(T, Math.min(a, b), Math.max(a, b), P0 - 1.15, P0 - 0.3, 0, 3.1, 'bu') }
  if (detail) {
    const strips = [0.2, 1.62, 3.98, 5.52, 7.98, 9.5, 11.88, 13.5]
    for (const u of strips) pf.block(T, u * sc - 0.17, u * sc + 0.17, 3.3, 9.0, 0.16)
    for (const u of wide) { pf.block(T, u - 0.72, u + 0.72, 8.0, 8.75, 0.1) }
    for (const f of [pl, pr]) for (const u of [0.2, 1.95, 4.95, 6.75]) f.block(T, u - 0.17, u + 0.17, 3.3, 9.0, 0.16)
    pf.slab(T, [[PL / 2 - 1.0, 4.35], [PL / 2 + 1.0, 4.35], [PL / 2 + 0.95, 4.75], [PL / 2 + 0.5, 5.1], [PL / 2 - 0.5, 5.1], [PL / 2 - 0.95, 4.75]], 0.4)
    // side entrance towards the square's south-east
    const e = k.face([22.6, -8.8], [22.6, P0 - 0.35]); e.block(T, 4.6, 6.2, 0.4, 3.15, 0.25); e.block('roof', 4.85, 5.95, 1.55, 3.0, 0.32, 0.25)
    for (let i = 0; i < 3; i++) e.block(T, 4.2, 6.6, 0, 1.55 - i * 0.2, 0.9 + i * 0.35, 0, 'bu')
  }

  // ---- the middle block
  const M0 = -10.5, MC = -11.4, xL = -24.6, xR = 16.1, C0 = -15.5, C1 = 7.1, MZ = 23.3
  const mf = k.face([C0, MC], [C1, MC]), cs = [0, 1, 2, 3, 4].map((i) => mf.L / 2 + (i - 2) * 4.2), r = 1.17
  const mrow = (us: number[], w: number, z0: number, z1: number, v: number, cr: number[]): Hole[] => us.map((u) => ({ u0: u - w / 2, u1: u + w / 2, z0, z1, depth: 0.35, bars: [v, cr] as [number, number[]], bar: T, frame: w > 2.3 }))
  const sideH = (us: number[]): Hole[] => [...arches(us, r, 0.9, 2.95), ...mrow(us, 2.2, 4.95, 7.75, 2, [0.62]), ...(detail ? [...mrow(us, 2.2, 9.7, 12.2, 1, [0.6]), ...mrow(us, 2.2, 13.7, 15.7, 1, [0.6])] : mrow(us, 2.2, 9.7, 15.7, 1, [])), ...mrow(us, 2.2, 18.1, 20, 1, [0.6])]
  mf.wall(T, 0, mf.L, 0, MZ - 0.5, [...arches(cs, r, 0.9, 2.95), ...mrow(cs, 2.65, 4.95, 7.75, 2, [0.62]), ...mrow(cs, 2.65, 10.3, 15.7, 2, [0.33, 0.66]), ...mrow(cs, 2.65, 18.1, 20, 3, [0.5])])
  const m1 = k.face([xL, M0], [C0, M0]), m2 = k.face([C1, M0], [xR, M0]), u1 = [2.75, 6.6], u2 = [2.5, 6.35]
  m1.wall(T, 0, m1.L, 0, MZ - 0.5, sideH(u1)); m2.wall(T, 0, m2.L, 0, MZ - 0.5, sideH(u2))
  k.box(T, C0, C1, MC, M0 + 0.3, 0, MZ, 'ftu')
  // pilasters
  for (let i = 0; i < 6; i++) { const u = mf.L / 2 + (i - 2.5) * 4.2; mf.block(T, u - 0.55, u + 0.55, 9.4, 20.7, 0.3, 0, 'bu'); if (detail) mf.block(T, u - 0.7, u + 0.7, 20.05, 20.75, 0.45) }
  for (const [f, us] of [[m1, [0.78, 4.68, 8.5]], [m2, [0.6, 4.42, 8.3]]] as const) for (const u of us) { f.block(T, u - 0.5, u + 0.5, 9.3, 20.4, 0.2, 0, 'bu'); if (detail) f.block(T, u - 0.6, u + 0.6, 20.1, 20.45, 0.3) }
  // string courses, balcony, cornice, parapet with its six urns
  for (const [f, d] of [[mf, 0.2], [m1, 0.16], [m2, 0.16]] as const) { string(f, 4.7, 0, f.L, 0.24, d); string(f, 9.15, 0, f.L, 0.4, d + (f === mf ? 0.25 : 0.12)) }
  k.box(T, xL - 0.55, xR + 0.55, M0 - 0.55, 9.7, MZ - 0.55, MZ)
  mf.block(T, -0.45, mf.L + 0.45, MZ - 0.6, MZ + 0.05, 0.5, -1.4)
  k.box(T, C0 + 0.1, C1 - 0.1, MC, MC + 1, MZ, 24.75, 'u')
  for (let i = 0; i < 6; i++) {
    const x = -4.2 + (i - 2.5) * 4.2 * 0.995 + (i === 0 ? -0.05 : i === 5 ? 0.05 : 0); k.box(T, x - 0.6, x + 0.6, MC - 0.12, MC + 1.1, MZ + 0.04, 25.05, 'u')
    detail ? k.lathe(T, x, MC + 0.5, [[0.36, 25.0], [0.6, 25.6], [0.62, 26.2], [0.44, 26.6], [0.12, 27.1]], 7) : k.lathe(T, x, MC + 0.5, [[0.5, 25.0], [0.8, 26.1], [0.15, 27.1]], 4)
  }
  roof([xL - 0.55, M0 - 0.55, MZ], [xR + 0.55, M0 - 0.55, MZ], [8.9, -0.9, 36.85], [-17, -0.9, 36.85]); roof([xR + 0.55, 9.7, MZ], [xL - 0.55, 9.7, MZ], [-17, -0.9, 36.85], [8.9, -0.9, 36.85])
  roof([xR + 0.55, M0 - 0.55, MZ], [xR + 0.55, 9.7, MZ], [8.9, -0.9, 36.85]); roof([xL - 0.55, 9.7, MZ], [xL - 0.55, M0 - 0.55, MZ], [-17, -0.9, 36.85])
  for (const x of [-17, 8.9]) k.lathe('patina', x, -0.9, detail ? [[0.12, 36.7], [0.12, 37.1], [0.3, 37.35], [0.3, 37.55], [0.08, 37.85]] : [[0.3, 36.7], [0.34, 37.4], [0.05, 37.9]], detail ? 8 : 5)
  // its sides, stone at the front and brick behind, and the back over the courtyard
  for (const [a, b] of [[[xR, M0], [xR, 9.15]], [[xL, 9.15], [xL, M0]]] as [P2, P2][]) { const f = k.face(a, b), s = a[0] === xR; f.wall(T, s ? 0 : f.L - 2.2, s ? 2.2 : f.L, 0, MZ - 0.5); f.wall('brick', s ? 2.2 : 0, s ? f.L : f.L - 2.2, 0, MZ - 0.5) }
  const mb = k.face([xR, 9.15], [xL, 9.15]), mbu = [2.2, 5.0, 28.6, 31.4]
  mb.wall('brick', 0, mb.L, 0, MZ - 0.5, [...sash(mbu, 1.5, [[5.3, 7.8], [9.7, 12.2], [13.7, 15.7]], 0, 2, [[5.3, 15.7]]), ...sash([2.2, 5, 8, 11.2, 14.4, 17.6, 20.8, 24, 28.6, 31.4], 1.5, [[18.4, 20.2]], 0, 5)])
  if (detail) {
    for (const [f, us] of [[mf, cs], [m1, u1], [m2, u2]] as const) for (const u of us) {
      f.arch(T, u, 2.95 - r, r + 0.12, r + 0.42, 0.12, 8)
      if (f === mf) {
        f.block(T, u - 0.8, u + 0.8, 9.35, 11.0, 0.45, 0, 'bu'); f.block('window', u - 0.38, u + 0.38, 9.6, 10.6, 0.52, 0.45); f.block(T, u - 0.95, u + 0.95, 10.95, 11.15, 0.6)
        f.boss(T, u, 16.9, 1.05, 0.95, 0.42, 0, 10)
      } else for (const [z0, z1] of [[16.05, 17.75], [12.45, 13.4]]) { f.block(T, u - 0.95, u + 0.95, z0, z1, 0.09); f.boss(T, u, (z0 + z1) / 2, 0.55, (z1 - z0) * 0.36, 0.3, 0.09) }
    }
    for (const f of [mf, m1, m2]) { const n = Math.round(f.L / 1.15); for (let i = 0; i < n; i++) f.block(T, ((i + 0.25) * f.L) / n, ((i + 0.75) * f.L) / n, MZ - 0.85, MZ - 0.55, 0.28, 0, 'bt') }
    // MCMVII - MCMXI in gold, traced from the Suessen photo: thin sharp capitals 0.85 m high
    const pen = new Pen(); let x = 0
    const glyph: Record<string, () => number> = {
      M: () => { pen.moveTo([x, 0]).lineTo([x + 0.1, 1]).lineTo([x + 0.45, 0.05]).lineTo([x + 0.8, 1]).lineTo([x + 0.9, 0]); return 0.9 },
      C: () => { pen.moveTo([x + 0.78, 0.84]).cubicTo([x + 0.5, 1.12], [x, 1.0], [x, 0.5], 4).cubicTo([x, 0], [x + 0.5, -0.12], [x + 0.78, 0.16], 4); return 0.78 },
      V: () => { pen.moveTo([x, 1]).lineTo([x + 0.36, 0]).lineTo([x + 0.72, 1]); return 0.72 },
      I: () => { pen.moveTo([x + 0.05, 0]).lineTo([x + 0.05, 1]); return 0.1 },
      X: () => { pen.moveTo([x, 0]).lineTo([x + 0.66, 1]); pen.moveTo([x, 1]).lineTo([x + 0.66, 0]); return 0.66 },
      '-': () => { pen.moveTo([x, 0.5]).lineTo([x + 0.5, 0.5]); return 0.5 },
    }
    for (const ch of 'MCMVII-MCMXI') x += glyph[ch]() + 0.2
    const s = 7.3 / x
    strokes(k.part('gold'), pen.paths, { width: 0.15, depth: 0.12, place: (u: number, v: number, w: number) => { const p = mf.at(mf.L / 2 - 3.65 + u * s, 21.25 + v * 0.85, w); return [p[0] - OX, p[1] - OY, p[2]] as V3 } })
  }

  // ---- front wing south-east of it, behind the arcade
  const xA = -57.7, fl = k.face([xA, -4.7], [xL, -4.7]), trip = [-54.6, -52.4, -50.2, -46.6, -44.5, -42.3, -38.8, -36.7, -34.5, -32.4, -29, -26.9], V = (x: number) => x - xA
  const lowU = (us: number[], w: number, rows: Rows) => detail ? sash(us, w, rows) : rows.flatMap(([z0, z1]) => [[0, 2], [3, 5], [6, 7], [8, 9], [10, 11]].map(([a, b]) => ({ u0: us[a] - w / 2, u1: us[b] + w / 2, z0, z1, depth: 0.3 })))
  if (detail) fl.wall('roof', 0, fl.L, 0, 4.2, arches([-26.5, -30.15, -33.8, -37.4].map((x) => V(x)), 1.0, 1.0, 2.9)) // always in the walk's shade
  fl.wall('brick', 0, fl.L, detail ? 4.2 : 8.8, EAVE - 0.4, [...lowU(trip.map(V), 1.1, [[10.0, 12.2], [14.1, 16.3]])])
  string(fl, 12.5); string(fl, 13.95); cornice(fl, EAVE, 0.7, 0.5, -0.5, fl.L)
  ;[-49.7, -43.1, -36.2, -29.6].forEach((x) => dormer(fl, V(x), 2.05, 2, false, 1.1, 2.5))
  const ar = k.face([xA, -7.4], [xL, -7.4]), ac = Array.from({ length: 9 }, (_, i) => V(-26.5 - 3.65 * i)), lo3 = [-55.4, ...trip.slice(1)]
  ar.wall('brick', 0, ar.L, 0, 8.4, [...lowU(lo3.map(V), 1.15, [[5.35, 8.05]]), ...ac.map((u) => ({ u0: u - 1.25, u1: u + 1.25, z0: 0, z1: 3.55, rise: 1.25, depth: detail ? 0.8 : 1.6, back: detail ? null : 'roof', seg: detail ? 10 : 3 }))])
  string(ar, 5.15); string(ar, 8.45, -0.15, ar.L, 0.35, 0.2)
  ar.block(T, 0, ar.L, 8.6, 9.95, 0, -0.35, ''); k.box('roof', xA, xL, -7.1, -4.6, 8.85, 9.0, 'lru')
  k.face([xA, -4.7], [xA, -7.4]).wall('brick', 0, 2.7, 0, 8.6, detail ? [{ u0: 0.6, u1: 1.85, z0: 0.3, z1: 3.3, rise: 0.62, depth: 0.5, back: null }] : []); k.box(T, xA, xA + 0.35, -7.4, -4.7, 8.6, 9.95, 'fbu')
  const piers = [...ac.map((u) => u + 1.825), ac[8] - 1.825]
  for (const u of piers) ar.block(T, Math.max(0, u - 0.575), Math.min(ar.L, u + 0.575), 0, 2.7, 0.1, 0, 'bu')
  if (detail) {
    k.box('roof', xA + 0.02, xL, -6.62, -4.72, 4.0, 4.1, 'fblrt') // the walk's ceiling
    k.face([xL, -6.6], [xA, -6.6]).wall('brick', 0, ar.L, 0, 4.1, ac.map((u) => ({ u0: ar.L - u - 1.25, u1: ar.L - u + 1.25, z0: 0, z1: 3.55, rise: 1.25, depth: 0, back: null, seg: 10 })))
    k.face([xA + 0.5, -7.4], [xA + 0.5, -4.7]).wall('brick', 0, 2.7, 0, 4.1, [{ u0: 0.85, u1: 2.1, z0: 0.3, z1: 3.3, rise: 0.62, depth: 0, back: null }])
    for (const u of piers.slice(1, 9)) ar.boss(T, u, 2.3, 0.38, 0.38, 0.3, 0.1)
    for (const x of [-57.2, -50.2, -41.7, -33.4]) { const u = V(x); ar.block(T, u - 0.5, u + 0.5, 8.6, 10.15, 0.12, -0.45, ''); const p = ar.at(u, 0, -0.17); k.lathe(T, p[0], p[1], [[0.2, 10.1], [0.33, 10.4], [0.3, 10.75], [0.08, 11.0]], 6) }
    for (let i = 0; i < 13; i++) { const u = 1.6 + i * 2.5; if (Math.min(...[-50.2, -41.7, -33.4].map((x) => Math.abs(V(x) - u))) > 0.75) ar.boss(T, u, 9.4, 0.3, 0.3, 0.16, 0, 6) }
  }

  // ---- south-east end wing, along the Treppenstrasse
  const B: P2 = [-60.2, 41.2], se = k.face(B, [xA, -4.7]), dy = [32.4, 24.8, 17.1, 9.6, 1.8], S = (y: number) => (B[1] - y) * (se.L / 45.9)
  const seU = dy.flatMap((y) => [-2.1, 0, 2.1].map((o) => S(y) + o))
  se.wall('brick', 0, se.L, 0, EAVE - 0.4, [...sash(seU, 1.15, [[5.4, 8.0], [9.95, 12.3], [14.1, 16.3]], -1, 3, [[5.4, 8.0], [9.95, 16.3]]), ...arches(dy.slice(2).flatMap((y) => [S(y) - 1.7, S(y) + 1.7]), 1.05, 1.0, 3.2, 6).filter((_, i) => detail || i % 2 === 0)])
  string(se, 5.2); string(se, 12.55); if (detail) { string(se, 9.75); string(se, 13.95); string(se, 8.25) }
  cornice(se, EAVE, 0.7, 0.5, 0); dy.forEach((y) => dormer(se, S(y), 2.3, 3, false, 0.95, 2.5, 1.33))
  const eo: V3 = [-58.25, -5.2, EAVE], er: V3 = [-60.76, 41.22, EAVE], ra: V3 = [-51.7, 1.4, RIDGE], rb: V3 = [-54, 41.22, RIDGE]
  roof(eo, ra, rb, er); roof(eo, [xL, -5.2, EAVE], [xL, 1.4, RIDGE], ra)
  roof(ra, [-48.9, 7.5, 20.6], [-50.4, 41.22, 20.6], rb); roof([-48.9, 7.5, 20.6], [-46.5, 7.5, 20.45], [-47.65, 41.22, 20.45], [-50.4, 41.22, 20.6])
  k.poly('brick', [[-47.7, 41.2, 0], [-60.2, 41.2, 0], [-60.2, 41.2, EAVE - 0.3], [-60.76, 41.2, EAVE], [-54, 41.2, RIDGE], [-50.4, 41.2, 20.6], [-47.7, 41.2, 20.45]])
  roof([xL, 1.4, RIDGE], [xL, 7.5, 20.6], [-48.9, 7.5, 20.6], ra); roof([-48.9, 7.5, 20.6], [xL, 7.5, 20.6], [xL, 9.6, 20.45], [-31.7, 9.6, 20.45], [-31.7, 12.6, 20.45], [-48.9, 12.6, 20.45])
  // west courtyard
  const court = (pts: P2[], z1: number, rows: Rows, step = 5.6, w = 1.3) => { for (let i = 0; i + 1 < pts.length; i++) { const f = k.face(pts[i], pts[i + 1]), n = Math.floor((f.L - 1.2) / step), us = Array.from({ length: n }, (_, j) => f.L / 2 + (j - (n - 1) / 2) * step); f.wall('brick', 0, f.L, 0, z1, detail ? sash(us.flatMap((u) => [u - 1, u + 1]), w, rows.slice(1), 0) : sash(us.filter((_, j) => j % 2 === 0 || n < 3).flatMap((u) => [u - 1, u + 1]), w, rows, 1, 2, rows.slice(-1))); f.block(T, -0.25, f.L + 0.25, z1 - 0.35, z1, 0.25, 0, detail ? 'b' : 'bu') } }
  const CR: Rows = [[2.0, 4.2], [6.2, 8.4], [10.2, 12.4], [14.2, 16.3]]
  court([[-25, 9.4], [-31.7, 9.4], [-31.7, 12.4], [-46.7, 12.4], [-47.9, 28.6], [-25, 28.6]], 20.42, CR)

  // ---- cross wing between the west and middle courtyards, running back to the hill
  const cxw = -19.6
  const we = k.face([-14.4, 9.15], [-14.4, 30.4]), ww = k.face([-25, 28.6], [-25, 9.15])
  for (const f of [we, ww]) { f.wall('brick', 0, f.L, 0, 21.0, sash([3, 5.2, 8.4, 10.6, 13.8, 16], 1.3, CR.slice(1), 0, 3, [[6.2, 16.3]])); f.block(T, 0, f.L, 20.75, 21.2, 0.4) }
  k.poly('roof', [[-14, 9.1, 21.2], [-14, 31, 21.2], [cxw, 35.3, RIDGE], [cxw, 9.1, RIDGE]]); k.poly('roof', [[cxw, 9.1, RIDGE], [cxw, 33.4, RIDGE], [-25.4, 28, 21.2], [-25.4, 9.1, 21.2]]); k.quad('brick', [-25.4, 9.1, 20.75], [-24.5, 9.1, 20.75], [-24.5, 9.1, 21.9], [-25.4, 9.1, 21.2]); k.tri('roof', [-26, 28.36, 20.4], [-25.4, 28, 20.42], [-25.4, 28, 21.2])
  // its hipped end on the hill
  const w1 = k.face([-14.2, 41.2], [-14.2, 50.5]), w2 = k.face([-14.2, 50.5], [-25, 50.5]), w3 = k.face([-25, 50.5], [-25, 39.5]), HR: Rows = [[11.4, 13.4], [15.4, 17.4]]
  for (const f of [w1, w2, w3]) { f.wall('brick', 0, f.L, 0, 21.6, sash([f.L / 2 - 2.6, f.L / 2, f.L / 2 + 2.6], 1.3, HR, 0, 3, [[11.4, 17.4]])); cornice(f, 22, 0.6, 0.45, -0.45, f.L + 0.45) }
  roof([-13.75, 50.95, 22], [-25.45, 50.95, 22], [cxw, 45, RIDGE]); roof([-13.75, 38.9, 22], [-13.75, 50.95, 22], [cxw, 45, RIDGE], [cxw, 35.3, RIDGE]); roof([-25.45, 50.95, 22], [-25.45, 36, 22], [cxw, 33.4, RIDGE], [cxw, 45, RIDGE])
  // the lift head on its ridge next to the middle block
  k.box('brick', -22.7, -16.8, 9.6, 13.1, 20, 27.8, 'tu'); k.box(T, -22.95, -16.55, 9.4, 13.35, 27.6, 27.95); k.loft('roof', [[[-22.95, 9.4, 27.95], [-16.55, 9.4, 27.95], [-16.55, 13.35, 27.95], [-22.95, 13.35, 27.95]], [[-19.8, 11.35, 29], [-19.7, 11.35, 29], [-19.7, 11.4, 29], [-19.8, 11.4, 29]]])

  // ---- rear wing: raised rear wall under a shallow lean-to, copper gutter strip over the courtyards
  const rearU = (x0: number, x1: number, step: number) => { const n = Math.floor((x1 - x0) / step); return Array.from({ length: n }, (_, i) => (x1 - x0) / 2 + (i - (n - 1) / 2) * step).flatMap((u) => [u - 1, u + 1]) }
  const RR: Rows = [[6.4, 8.6], [10.4, 12.6], [14.4, 16.6], [18.6, 20.6]]
  const re = k.face([64.8, 41.2], [-17, 41.2]); re.wall('brick', 0, re.L, 0, 23.1, sash(rearU(0, re.L, 7.8), 1.25, RR.slice(1), 0, 2, [[10.4, 16.6], [18.6, 20.6]])); cornice(re, 23.35, 0.5, 0.35, 0, re.L)
  roof([64.9, 41.55, 23.35], [-17, 41.55, 23.35], [-17, 38.8, 23.75], [64.9, 38.8, 23.75]); roof([64.9, 38.8, 23.75], [-19.6, 38.8, 23.75], [-19.6, 35.3, RIDGE], [75.5, 35.3, RIDGE], [72.3, 38.8, 23.75])
  const rw = k.face([-22, 39.5], [-47.8, 39.5]); rw.wall('brick', 0, rw.L, 0, 23.2, sash(rearU(0, rw.L, 5.2), 1.25, RR.slice(1), 0, 2, [[10.4, 16.6], [18.6, 20.6]])); cornice(rw, 23.45, 0.5, 0.35, 0, rw.L + 0.1)
  roof([-22, 39.85, 23.45], [-47.92, 39.85, 23.45], [-47.92, 36.8, 23.85], [-22, 36.8, 23.85]); k.quad('roof', [-47.8, 36.8, 20.2], [-52, 36.8, 20.2], [-51.9, 36.8, 23.85], [-47.8, 36.8, 23.85]); roof([-22, 36.8, 23.85], [-51.9, 36.8, 23.85], [-54, 33.4, RIDGE], [-19.6, 33.4, RIDGE]); roof([-19.6, 33.4, RIDGE], [-54, 33.4, RIDGE], [-50, 28.36, 20.4], [-26, 28.36, 20.4], [-25.4, 28, 21.2])
  k.quad('brick', [-47.7, 39.4, 0], [-47.7, 41.2, 0], [-47.7, 41.2, 20.45], [-47.7, 39.4, 20.45]) // the end wing stands a little further back
  k.poly('brick', [[-47.8, 39.5, 20.2], [-47.8, 33.6, 20.2], [-47.8, 36.8, 23.85], [-47.8, 39.8, 23.46]])
  const ri = (x0: number, x1: number) => { const f = k.face([x0, 30.4], [x1, 30.4]); f.wall('brick', 0, f.L, 0, 20.9, sash(rearU(0, f.L, detail ? 5.8 : 11.5), 1.3, CR.slice(1), 0, 2, CR.slice(3))); f.block(T, 0.08, f.L - 0.08, 20.6, 20.95, 0.2); k.box('patina', x0, x1 + 0.5, 30, 31.7, 20.95, 21.25, 'b') }
  ri(-14.4, 23.5); ri(34.4, 72.2)
  roof([-14, 31, 21.2], [-13, 31.6, 21.25], [72.6, 31.6, 21.25], [75.5, 35.3, RIDGE], [-19.6, 35.3, RIDGE])

  // ---- north-west wing, skewed, up the side of the church
  const ne = k.face([84.9, 2.9], [82.3, 42.8]), neg = Array.from({ length: 8 }, (_, i) => 4.2 + i * 4.5), neU = neg.flatMap((u) => [u - 1, u + 1])
  ne.wall('brick', 0, ne.L, 0, 21, [...sash(neU, 1.25, [[5.5, 8.1], [9.95, 12.4], [14.1, 16.3], [18.2, 20]], 0, 2, [[5.5, 8.1], [9.95, 16.3], [18.2, 20]]), ...arches(neg.slice(0, 6).flatMap((u) => [u - 1.1, u + 1.1]).filter((_, i) => detail || i % 4 === 0), 0.8, 1.6, 3.5, 6)])
  for (const z of [5.3, 12.6, 16.5]) string(ne, z); if (detail) for (const z of [8.3, 9.75, 13.95, 18]) string(ne, z)
  ne.rect('brick', -2.4, 0, 16.8, 21); cornice(ne, 21.4, 0.6, 0.45, -2.4, ne.L + 0.45)
  const nb = k.face([82.3, 42.8], [64.8, 42.8]); nb.wall('brick', 0, nb.L, 0, 21, sash(rearU(0, nb.L, 5.2), 1.25, RR.slice(1), 0, 2, [[10.4, 16.6], [18.6, 20.6]])); cornice(nb, 21.4, 0.6, 0.45, -0.45, nb.L + 0.1)
  roof([85.52, 0.5, 21.4], [82.75, 43.25, 21.4], [75.5, 35.3, RIDGE], [77.7, -2.7, RIDGE]); roof([82.75, 43.25, 21.4], [64.8, 43.25, 21.4], [64.8, 35.3, RIDGE], [75.5, 35.3, RIDGE])
  k.poly('brick', [[64.8, 42.8, 0], [64.8, 41, 0], [64.8, 41, 22.66], [64.8, 43.2, 21.43]]) // the step in the rear wall
  k.poly('brick', [[64.8, 38.2, 21.9], [64.8, 41.2, 21.9], [64.8, 41.2, 23.4], [64.8, 38.8, 23.74]])
  roof([77.7, -2.7, RIDGE], [75.5, 35.3, RIDGE], [72.6, 31.6, 21.25], [71.8, 30.4, 20.6], [71.8, 20.35, 20.6], [68.6, 20.35, 20.6], [68.6, 0.7, 20.6])
  court([[72, 30.6], [72, 20.1], [69, 20.1], [69, 3]], 20.6, CR)

  // ---- courtyard side of the front wing and the wing that carries the tower
  court([[69, 3], [39, 3]], 20.4, CR); k.box('brick', 39.0, 48.6, 2.9, 9.3, 0, 13.0, 'ftu'); k.box('roof', 38.9, 48.8, 2.9, 9.5, 12.9, 13.2, 'f')
  court([[22.4, 9.1], [15.9, 9.1]], 17.3, CR.slice(0, 3)); k.box('roof', 16, 22.6, 2, 9.5, 17.25, 17.55, 'f'); k.quad('brick', [16.1, 3.1, 17.4], [16.1, 3, 17.4], [16.1, 3, 20.3], [16.1, 3.1, 20.3]); k.face([22.5, 3.1], [16, 3.1]).rect('brick', 0, 6.5, 17.4, 20.35)
  court([[39, 3], [39, 13.4], [36, 13.4]], 20.4, CR); court([[22.4, 13.4], [22.4, 9.1]], 20.9, CR); k.quad('brick', [22.4, 9.1, 17.4], [22.4, 3, 17.4], [22.4, 3, 20.9], [22.4, 9.1, 20.9])
  roof([29.3, -2.7, RIDGE], [39.15, 0.7, 20.45], [39.15, 13.5, 20.45], [29.3, 13.5, RIDGE]); roof([29.3, 13.5, RIDGE], [22.1, 13.5, 21], [22.1, 1, 21], [29.3, -2.7, RIDGE])
  court([[34.5, 27.3], [34.5, 30.5]], 20.6, []); court([[23.4, 30.5], [23.4, 27.3]], 20.6, [])
  roof([29.3, 27, RIDGE], [34.8, 27, 20.6], [34.8, 32, 20.6], [29.3, 35.3, RIDGE]); roof([29.3, 35.3, RIDGE], [23.1, 32, 20.6], [23.1, 27, 20.6], [29.3, 27, RIDGE])
  // stair turret beside the tower
  k.lathe('brick', 38.5, 16.4, [[2, 0], [2, 31]], detail ? 10 : 6); k.lathe('roof', 38.5, 16.4, detail ? [[2, 30.8], [2.25, 30.8], [2.25, 31.3], [0.3, 32]] : [[2.25, 30.8], [2.25, 31.5]], detail ? 10 : 6)

  // ---- the round council hall in the middle courtyard
  const oval = (o: number, z: number, n = detail ? 20 : 7): V3[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [4 + (7.6 + o) * Math.cos(a), 20 + (9.2 + o) * Math.sin(a) * 1.0, z] })
  k.loft(T, [oval(0, 0), oval(0, 8.9)], false); k.box(T, -1.1, 9.4, 26, 30.5, 0, 8.9, 'fbtu'); k.box('patina', -1.3, 9.6, 26, 30.6, 8.9, 9.5, 'fbu')
  k.loft('patina', [oval(0, 8.9), oval(0.35, 8.95), oval(0.35, 9.35), oval(-3.2, 10.7)])
  if (detail) for (let i = 0; i < 5; i++) k.box('roof', 1.0 + i * 1.35, 1.75 + i * 1.35, 17.5, 21.8, 10.6, 10.95, 'u'); else k.box('roof', 1.0, 7.2, 17.5, 21.8, 10.6, 10.95, 'u')
  const aps: V3[] = [[10.5, 9, 0], [9.6, 12.4, 0], [6.9, 13.8, 0], [4, 14, 0], [1.1, 13.5, 0], [-1.4, 12.2, 0], [-2.4, 9, 0]], up = (z: number): V3[] => aps.map((p) => [p[0], p[1], z])
  k.loft('brick', [up(8), up(17.4)], false); if (!detail) k.loft('patina', [up(17.4), aps.map((p) => [4 + (p[0] - 4) * 0.6, 9 + (p[1] - 9) * 0.55, 18.5] as V3)]); else k.loft('patina', [up(17.4), aps.map((p) => [4 + (p[0] - 4) * 1.05, 9 + (p[1] - 9) * 1.08, 17.4] as V3), aps.map((p) => [4 + (p[0] - 4) * 1.05, 9 + (p[1] - 9) * 1.08, 17.75] as V3), aps.map((p) => [4 + (p[0] - 4) * 0.6, 9 + (p[1] - 9) * 0.55, 18.5] as V3)])

  tower(k)
  return k
}

/** The tower: a brick shaft with four golden clocks, the pilaster storey, a brick storey, the copper cushion and the spire. */
function tower(k: Kit) {
  const { detail } = k, T = 'stone'
  // square rings; the corners are cut by c
  const sq = (h: number, z: number, c = 0): V3[] => (c ? [[-h + c, -h], [h - c, -h], [h, -h + c], [h, h - c], [h - c, h], [-h + c, h], [-h, h - c], [-h, -h + c]] : [[-h, -h], [h, -h], [h, h], [-h, h]]).map(([x, y]) => [TX + x, TY + y, z] as V3)
  const side = (h: number) => [0, 1, 2, 3].map((i) => { const p = ([x, y]: P2): P2 => { for (let j = 0; j < i; j++) [x, y] = [-y, x]; return [TX + x, TY + y] }; return k.face(p([-h, -h]), p([h, -h])) })
  const S = side(7)
  S.forEach((f, i) => {
    const holes: Hole[] = (detail ? [40.2, 36, 31.8] : [40.2, 36]).flatMap((z) => [-1.15, 1.15].map((o) => ({ u0: 7 + o - 0.5, u1: 7 + o + 0.5, z0: z - 0.95, z1: z + 0.75, rise: detail ? 0.5 : undefined, seg: 6, depth: 0.45 })))
    f.wall('brick', 0, 14, i % 2 ? 0 : 0, 48.2, holes)
    if (detail) {
      for (const z of [40.2, 36, 31.8]) for (const o of [-1.15, 1.15]) f.block(T, 7 + o - 0.72, 7 + o + 0.72, z - 1.15, z - 0.95, 0.18)
      for (const u of [0.42, 0.86, 13.14, 13.58]) f.block('brick', u - 0.12, u + 0.12, 21, 48.2, 0.1, 0, 'bu') // the ribs at the corners
    }
    // clock
    const n = detail ? 16 : 8, cz = 46.1, ring = (r: number, j: number, d: number) => f.at(7 + r * Math.cos((j / n) * 6.28318), cz + r * Math.sin((j / n) * 6.28318), d)
    f.block('gold', 4.55, 9.45, 43.4, 48.2, 0.12); f.block(T, 4.4, 9.6, 43.15, 43.42, 0.3)
    const annulus = (r0: number, r1: number) => { for (let j = 0; j < n; j++) { k.quad('roof', ring(r0, j, 0.24), ring(r1, j, 0.24), ring(r1, j + 1, 0.24), ring(r0, j + 1, 0.24)); k.quad('roof', ring(r1, j, 0.24), ring(r1, j, 0.12), ring(r1, j + 1, 0.12), ring(r1, j + 1, 0.24)); k.quad('roof', ring(r0, j + 1, 0.12), ring(r0, j, 0.12), ring(r0, j, 0.24), ring(r0, j + 1, 0.24));  } }
    const bar = (a: number, r0: number, r1: number, w: number, d: number) => { const c = Math.cos(a), s = Math.sin(a); f.slab('roof', [[r0 * c + w * s, r0 * s - w * c], [r1 * c + w * s, r1 * s - w * c], [r1 * c - w * s, r1 * s + w * c], [r0 * c - w * s, r0 * s + w * c]].map(([u, z]) => [7 + u, cz + z] as P2), d, 0.12) }
    if (detail) { annulus(1.94, 2.12); for (let j = 0; j < 12; j++) bar((j / 12) * 6.28318, 1.46, 1.92, 0.11, 0.24); bar(2.5, -0.35, 1.15, 0.13, 0.33); bar(0.25, -0.4, 1.75, 0.08, 0.42) }
    else { annulus(1.7, 2.15); bar(2.5, -0.3, 1.2, 0.16, 0.34); bar(0.25, -0.3, 1.6, 0.13, 0.46) }
  })
  // main cornice, balustrade and corner figures
  k.loft(T, [sq(7.0, 48.1), sq(7.14, 48.2), sq(7.14, 49.2), sq(7.5, 49.65), sq(7.5, 50.15), sq(6.9, 50.3), sq(6.9, 51.4)], false)
  k.loft(T, detail ? [sq(6.9, 51.4), sq(6.55, 51.4), sq(6.55, 50.3), sq(5, 50.3)] : [sq(6.9, 51.4), sq(6.9, 52.6), sq(6.5, 52.6), sq(6.5, 50.4), sq(5, 50.4)], false)
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    const a = TX + x * 6.2, b = TY + y * 6.2; k.box(T, a - 0.72, a + 0.72, b - 0.72, b + 0.72, 50.4, 53, 'u')
    detail ? k.lathe(T, a, b, [[0.62, 53], [0.58, 54.0], [0.4, 54.4], [0.46, 54.7], [0.06, 55.6]], 7) : k.lathe(T, a, b, [[0.62, 53], [0.06, 55.5]], 4)
  }
  if (detail) for (const f of side(6.9)) { f.block(T, 1.3, 12.5, 52.35, 52.75, 0.16, -0.4, ''); for (let j = 0; j < 6; j++) { const u = 2.0 + j * 1.96; f.block(T, u - 0.28, u + 0.28, 51.4, 52.35, 0.12, -0.4, 'tu'); if (j < 5) f.block(T, u + 0.88, u + 1.08, 51.4, 52.35, -0.05, -0.3, 'tu') } for (let j = 0; j < 7; j++) f.block(T, 1.9 + j * 1.68 - 0.17, 1.9 + j * 1.68 + 0.17, 50.45, 50.85, 0.18) }
  // pilaster storey: brick set back between stone piers
  for (const f of side(4.95)) {
    const us = [-3.18, 0, 3.18].map((o) => 4.95 + o)
    f.wall('brick', 0, 9.9, 50.3, 65.4, detail ? us.flatMap((u) => [{ u0: u - 0.42, u1: u + 0.42, z0: 64.1, z1: 65.05, depth: 0.25, bars: [1, [0.5]] as [number, number[]], bar: T }, ...[61, 57].map((z) => ({ u0: u - 0.13, u1: u + 0.13, z0: z - 0.3, z1: z + 0.3, depth: 0.25, back: 'roof' }))]) : [])
    for (const o of [-1.59, 1.59]) { const u = 4.95 + o; f.block(T, u - 0.74, u + 0.74, 50.3, 64.7, 0.6, 0, 'bu'); if (detail) f.block(T, u - 0.86, u + 0.86, 64.6, 65.4, 0.72, 0, 'b') }
    // louvred openings at its foot
    if (detail) for (const u of us) { f.block(T, u - (detail ? 0.95 : 0.84), u + (detail ? 0.95 : 0.84), 50.3, 54.1, 0.35, 0, 'bu'); if (detail) { f.block(T, u - 1.05, u + 1.05, 54.05, 54.35, 0.5); f.block('roof', u - 0.55, u + 0.55, 52.6, 53.7, 0.42, 0.35); f.block(T, u - 0.55, u + 0.55, 53.07, 53.23, 0.52, 0.42) } }
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) { const a = TX + x * 4.78, b = TY + y * 4.78; k.box(T, a - 0.78, a + 0.78, b - 0.78, b + 0.78, 50.3, 65.0, 'tu'); if (detail) k.box(T, a - 0.92, a + 0.92, b - 0.92, b + 0.92, 64.6, 65.4, 't') }
  k.loft(T, [sq(4.9, 65.3), sq(5.62, 65.3), sq(5.62, 67.6), sq(5.75, 67.7), sq(5.75, 68.1), sq(4.8, 68.1)], false)
  // brick storey
  for (const f of side(4.85)) {
    f.wall('brick', 0, 9.7, 68.0, 72.95, detail ? [...[-1.15, 0, 1.15].map((o) => ({ u0: 4.85 + o - 0.28, u1: 4.85 + o + 0.28, z0: 71.4, z1: 72.2, depth: 0.22, bars: [1, []] as [number, number[]], bar: T })), { u0: 4.35, u1: 5.35, z0: 68.2, z1: 69.7, rise: 0.5, depth: 0.3 }] : [{ u0: 3.4, u1: 6.3, z0: 71.4, z1: 72.2, depth: 0.22 }])
    if (detail) for (const z of [69.0, 70.4, 71.8]) for (const [a, b] of [[-0.1, 1.9], [7.8, 9.8]]) f.block(T, a, b, z - 0.25, z + 0.25, 0.1, 0, a < 0 ? 'bl' : 'br')
  }
  k.loft(T, [sq(4.8, 72.9), sq(5.12, 73.1), sq(5.12, 73.5), sq(4.6, 73.5)], false)
  // copper cushion with its oculi, flared foot
  const c = 0.55
  k.loft('patina', (detail ? [[4.8, 73.45], [4.45, 73.75], [4.35, 74.2], [4.5, 74.8], [4.56, 75.4], [4.45, 76.0], [4.15, 76.45], [3.75, 76.65]] : [[4.8, 73.45], [4.38, 74.0], [4.55, 75.3], [3.75, 76.65]]).map(([h, z]) => sq(h, z, detail ? c : 0)), true)
  if (detail) for (const f of side(4.46)) for (const o of [-1.65, -0.55, 0.55, 1.65]) { f.slab('roof', Array.from({ length: 6 }, (_, j) => [4.46 + o + 0.26 * Math.sin((j / 6) * -6.2832), 75.5 + 0.38 * Math.cos((j / 6) * 6.2832)] as P2), 0.14, -0.15) }
  // spire with its flared foot, hatches and the golden egg
  const SP: P2[] = [[3.88, 76.6], [3.88, 76.8], [3.38, 77.6], [0.14, 101.5]]
  k.loft('roof', SP.map(([h, z]) => sq(h, z)), true, true)
  for (const f of side(0)) void f
  if (detail) for (const z of [79.4, 85.2, 91]) { const h = 3.38 - ((z - 77.6) / 23.9) * 3.24; for (const f of side(h)) { f.block('patina', h - 0.22, h + 0.22, z, z + 0.6, 0.18, -0.12) } }
  if (detail) for (const [z0, z1] of [[80.2, 84.9], [86, 90.7]]) { const h = (z: number) => 3.38 - ((z - 77.6) / 23.9) * 3.24; for (const f of side(0.001)) f.k.quad('patina', f.at(-0.15, z0, h(z0) + 0.07), f.at(0.15, z0, h(z0) + 0.07), f.at(0.15, z1, h(z1) + 0.07), f.at(-0.15, z1, h(z1) + 0.07)) }
  k.lathe('patina', TX, TY, [[0.2, 101.3], [0.2, 102.1]], 6)
  k.lathe('gold', TX, TY, detail ? [[0.12, 102.0], [0.42, 102.25], [0.56, 102.7], [0.5, 103.1], [0.3, 103.4], [0.05, 103.55]] : [[0.2, 101.9], [0.62, 102.6], [0.45, 103.2], [0.05, 103.55]], detail ? 12 : 6)
}

if (import.meta.main) {
  write('kiel-rathaus', 'Kieler Rathaus', build(false), MATS, 6500, 249500)
  write('kiel-rathaus', 'Kieler Rathaus', build(true), MATS, 39900, 1490000)
}
