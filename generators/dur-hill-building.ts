/**
 * Hill Building (now the 21c Museum Hotel; earlier CCB and SunTrust), 111
 * North Corcoran Street, Durham, North Carolina. Shreve, Lamb & Harmon with
 * George Watts Carr, 1935-37. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-hill-building.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * x runs along Parrish Street, y along Corcoran Street (bearing 15.2), z up.
 * z = 0 is the lowest ground, the west end of the Main Street front; the
 * Corcoran Street pavement is G = 1.4 m higher (USGS 3DEP bare earth).
 *
 * HEIGHTS (no lidar covers Durham). Two sources agree on the top:
 *   published: 202 ft / 61.6 m, 17 floors (CTBUH,
 *     https://www.skyscrapercenter.com/building/hill-building/12086, cited by
 *     Wikipedia's list of tallest buildings in North Carolina);
 *   camera fit: 61.6 +/- 0.5 m above the Corcoran Street pavement, solved
 *     from six photos together with the corners of the OSM outline.
 *   From the same fit, each +/- 0.5 m: arms 49.6, corner blocks 43.4, wing
 *   24.8, low fronts 10.8, band 6.8, storey pitch 3.2, all window heads.
 * PLAN: OSM way/30841396 for the street fronts; setbacks and the tower's
 *   length (23.1) and width (17.5) from the fit, +/- 0.3 m, checked against
 *   NC OneMap orthophotos of 2012-15, 2016-19 and the latest year.
 * PUBLISHED, Downtown Durham Historic District, additional documentation (C.
 *   de Miranda, 2012), https://files.nc.gov/ncdcr/nr/DH1692ad.pdf: stepped
 *   tower, six- and three-storey sections on Main Street, two storeys on
 *   Parrish Street, creased metal spandrels, peaked limestone caps, polished
 *   granite round the show windows, two doors and three windows in the
 *   tower's Corcoran Street base.
 * ESTIMATED: the west faces are mirrored from the east (photos show only
 *   their upper halves); the roof behind the low fronts (z 6.4), its chillers
 *   and the roof plant are from aerials, heights by eye; the show windows
 *   behind the Corcoran Street trees.
 * LEFT OUT: flags, the restaurant's hanging sign, the penguin sculptures (they
 *   move), glazing bars, the carved ropes on the spandrels.
 *
 * NIGHT: a 2022 photo shows uplights washing the piers of the top stage, its
 *   windows purple, and everything below unlit but for a few rooms; one of
 *   2026 shows the north side below the crown unlit too. So only those piers'
 *   faces are floodlit, fading upwards. The purple is left out, as it may
 *   change. (In 2003 the crown was floodlit under a CCB sign, now gone.)
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   DiscoA340, CC BY-SA 4.0: 21c_Museum_Hotel_Durham_(April_2023)_5.jpg, _6,
 *     _7, _8; 21c_Museum_Hotel_Durham_at_Night.jpg
 *   Willthacheerleader18, CC0: CCB_Plaza.jpg (night, 2026)
 *   Warren LeMay, CC0: Hill_Building,_Durham,_NC_(...).jpg and
 *     Hill_Building_and_One_City_Center,_Durham,_NC_(...).jpg, 2019; the
 *     catalog lists each one used
 *   James Willamor, CC BY-SA 3.0: Hill_Building_Durham.jpg (the crown)
 *   Alexisrael, CC BY-SA 3.0: Hill_Building_Durham_2.JPG
 *   Ildar Sagdejev, CC BY-SA 4.0: 2003-11-22_Durham_night_skyline.jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type XY = [number, number]
export type Hole = { s: number; w: number; z0: number; z1: number; depth: number; sheet: string; items?: [number, number, string][]; openTop?: boolean }

/**
 * Named parts, one per material, and the walls and roofs that fill them.
 * `dur-first-national-bank.ts` builds with this kit too.
 */
export class Kit {
  parts: Record<string, Part> = {}
  constructor(public swatches: Record<string, MaterialSpec>, public main: string, public detail: boolean) {
    for (const k in swatches) this.parts[k] = new Part()
  }
  wall(a: XY, b: XY) { return new Wall(this, a, b) }
  /** The walls of a ring given counter-clockwise from above. */
  ring(r: XY[]) { return r.map((a, i) => this.wall(a, r[(i + 1) % r.length])) }
  /** A flat polygon facing up, by ear clipping. */
  lid(r: XY[], z: number, mat: string) {
    const left = r.map((p) => p)
    const area = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (left.length > 2) {
      const n = left.length
      const i = left.findIndex((b, k) => {
        const a = left[(k + n - 1) % n], c = left[(k + 1) % n]
        return area(a, b, c) > 1e-9 && !left.some((p) => p !== a && p !== b && p !== c && area(a, b, p) >= 0 && area(b, c, p) >= 0 && area(c, a, p) >= 0)
      })
      if (i < 0) { const k = left.findIndex((b, j) => Math.abs(area(left[(j + n - 1) % n], b, left[(j + 1) % n])) < 1e-9); if (k < 0) throw new Error('bad ring'); left.splice(k, 1); continue }
      const a = left[(i + n - 1) % n], b = left[i], c = left[(i + 1) % n]
      this.parts[mat].tri([...a, z] as V3, [...b, z] as V3, [...c, z] as V3)
      left.splice(i, 1)
    }
  }
  /** The ring moved in by t (out when negative). */
  inset(r: XY[], t: number): XY[] {
    const n = r.length
    return r.map((p, i) => {
      const a = r[(i + n - 1) % n], c = r[(i + 1) % n]
      const l1 = Math.hypot(p[0] - a[0], p[1] - a[1]), l2 = Math.hypot(c[0] - p[0], c[1] - p[1])
      const u: XY = [(p[0] - a[0]) / l1, (p[1] - a[1]) / l1], v: XY = [(c[0] - p[0]) / l2, (c[1] - p[1]) / l2]
      const d = 1 + u[0] * v[0] + u[1] * v[1]
      return [p[0] + t * (-u[1] - v[1]) / d, p[1] + t * (u[0] + v[0]) / d]
    })
  }
  /** A parapet's bevelled lip and inner face, and the roof inside it. */
  roof(r: XY[], top: number, deck: number, t = 0.4, mat = 'roof', bevel = 0.15, lip = this.main) {
    const at = (q: XY[], z: number) => q.map(([x, y]) => [x, y, z] as V3)
    const i = this.inset(r, t)
    this.parts[lip].loft([at(r, top - bevel), at(this.inset(r, bevel), top), at(i, top), at(i, deck)])
    this.lid(i, deck, mat)
  }
  /** A plain box, its bottom left out unless asked for. */
  box(r: XY[], z0: number, z1: number, mat: string, top = mat, under = false) {
    const at = (z: number) => r.map(([x, y]) => [x, y, z] as V3)
    this.parts[mat].loft([at(z0), at(z1)])
    this.lid(r, z1, top)
    if (under) this.parts[mat].cap(at(z0), false)
  }
  /** Projecting courses round a ring: [out, z] steps, closed back to the wall. */
  course(r: XY[], steps: [number, number][], mat = this.main) {
    this.parts[mat].loft(steps.map(([o, z]) => (o ? this.inset(r, -o) : r).map(([x, y]) => [x, y, z] as V3)))
  }
  write(name: string, file: string, dx: number, dy: number, extras: Record<string, unknown> = {}) {
    for (const p of Object.values(this.parts)) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= dx; p.pos[i + 2] += dy }
    const glb = writeGlb(name, Object.entries(this.swatches).map(([k, material]) => ({ part: this.parts[k], material })), extras)
    return Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
      .then(() => console.log(file, Object.values(this.parts).reduce((n, p) => n + p.triangles, 0), 'triangles', glb.length, 'bytes'))
  }
}

/** A wall from a to b, outside on the right hand: (along, up, out). */
export class Wall {
  L: number; u: XY; n: XY
  constructor(public k: Kit, public a: XY, public b: XY) {
    this.L = Math.hypot(b[0] - a[0], b[1] - a[1])
    this.u = [(b[0] - a[0]) / this.L, (b[1] - a[1]) / this.L]
    this.n = [this.u[1], -this.u[0]]
  }
  p(s: number, z: number, d = 0): V3 { return [this.a[0] + this.u[0] * s + this.n[0] * d, this.a[1] + this.u[1] * s + this.n[1] * d, z] }
  /** The same wall moved out by d. */
  out(d: number) { const m = (p: XY): XY => [p[0] + this.n[0] * d, p[1] + this.n[1] * d]; return new Wall(this.k, m(this.a), m(this.b)) }
  rect(m: string, s0: number, s1: number, z0: number, z1: number, d = 0) {
    if (s1 - s0 < 1e-6 || z1 - z0 < 1e-6) return
    this.k.parts[m].quad(this.p(s0, z0, d), this.p(s1, z0, d), this.p(s1, z1, d), this.p(s0, z1, d))
  }
  level(m: string, s0: number, s1: number, z: number, d0: number, d1: number, up = true) {
    const q = [this.p(s0, z, d1), this.p(s1, z, d1), this.p(s1, z, d0), this.p(s0, z, d0)] as const
    if (up) this.k.parts[m].quad(q[0], q[1], q[2], q[3]); else this.k.parts[m].quad(q[3], q[2], q[1], q[0])
  }
  /** A cross panel between two depths, facing along +s or -s. */
  cross(m: string, s: number, z0: number, z1: number, d0: number, d1: number, forward: boolean) {
    const q = [this.p(s, z0, d1), this.p(s, z0, d0), this.p(s, z1, d0), this.p(s, z1, d1)] as const
    if (forward) this.k.parts[m].quad(q[0], q[1], q[2], q[3]); else this.k.parts[m].quad(q[3], q[2], q[1], q[0])
  }
  /** The wall seen from behind. */
  behind(m: string, s0: number, s1: number, z0: number, z1: number, d = 0) {
    this.k.parts[m].quad(this.p(s1, z0, d), this.p(s0, z0, d), this.p(s0, z1, d), this.p(s1, z1, d))
  }
  /** A block standing out from depth d0 to d1; `under` closes its bottom. */
  block(m: string, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, under = false) {
    this.rect(m, s0, s1, z0, z1, d1)
    this.level(m, s0, s1, z1, d0, d1)
    this.cross(m, s0, z0, z1, d0, d1, false); this.cross(m, s1, z0, z1, d0, d1, true)
    if (under) this.level(m, s0, s1, z0, d0, d1, false)
  }
  /** Wall with recesses cut into it, between s0 and s1. */
  face(s0: number, s1: number, z0: number, z1: number, holes: Hole[] = [], m = this.k.main) {
    const cuts = [...new Set([z0, z1, ...holes.flatMap((h) => [h.z0, h.z1])])].filter((z) => z >= z0 && z <= z1).sort((a, b) => a - b)
    const rows: { z0: number; z1: number; key: string; inside: Hole[] }[] = []
    for (let i = 0; i < cuts.length - 1; i++) {
      const inside = holes.filter((h) => h.z0 <= cuts[i] + 1e-6 && h.z1 >= cuts[i + 1] - 1e-6).sort((a, b) => a.s - b.s)
      const key = inside.map((h) => `${h.s},${h.w}`).join(), last = rows.at(-1)
      if (last?.key === key) last.z1 = cuts[i + 1]; else rows.push({ z0: cuts[i], z1: cuts[i + 1], key, inside })
    }
    for (const r of rows) {
      let at = s0
      for (const h of r.inside) { this.rect(m, at, h.s - h.w / 2, r.z0, r.z1); at = h.s + h.w / 2 }
      this.rect(m, at, s1, r.z0, r.z1)
    }
    for (const h of holes) {
      const a = h.s - h.w / 2, b = h.s + h.w / 2
      this.rect(h.sheet, a, b, h.z0, h.z1, -h.depth)
      for (const [lo, hi, mat] of h.items ?? []) this.rect(mat, a, b, lo, hi, -h.depth + 0.04)
      this.cross(m, a, h.z0, h.z1, -h.depth, 0, true); this.cross(m, b, h.z0, h.z1, -h.depth, 0, false)
      this.level(m, a, b, h.z0, -h.depth, 0)
      if (!h.openTop) this.level(m, a, b, h.z1, -h.depth, 0, false)
    }
  }
}

const G = 1.4
/** Window heads of storeys 3 to 15 above the Corcoran Street pavement. */
const HEADS = [8.99, 12.34, 15.57, 18.94, 22.14, 25.31, 28.4, 31.51, 34.71, 37.81, 40.95, 44.11, 47.24].map((z) => z + G)
const WIN = 1.92
const BAND = 6.8 + G, LOW = 10.8 + G, WING = 24.8 + G, BLOCK = 43.4 + G, ARM = 49.6 + G, CAP = 59.6 + G, TOP = 61.6 + G
const CX = 6.65, CY = 17.25, HX = 8.75, HY = 11.55
/** The top stage, and the arms that step out of it on each side. */
const TX = 6.0, TY = 7.45, AX = 5.8, AY = 7.3, CORNER = 4.3, SET = 0.25

/** The anchor, the outline's centroid, in the frame above. */
const ANCHOR: XY = [0.99, 3.62]
/** Uplights on the fronts of the top stage's piers (see NIGHT). */
const crownLit = (p: V3, n: V3) => {
  const dx = Math.abs(p[0] + ANCHOR[0] - CX), dy = Math.abs(p[1] + ANCHOR[1] - CY)
  const front = (Math.abs(n[0]) > 0.9 && Math.abs(dx - TX) < 0.02 && dy < TY) || (Math.abs(n[1]) > 0.9 && Math.abs(dy - TY) < 0.02 && dx < TX)
  return front && p[2] > BLOCK - 1 && p[2] < CAP + 0.1 ? 0.85 - (0.6 * Math.max(0, p[2] - BLOCK)) / (CAP - BLOCK) : 0
}

function build(detail: boolean) {
  const k = new Kit({
    stone: { ...finish('hill-limestone', 0xe8dac2), floodlight: crownLit },
    spandrel: finish('grey-green-metal', 0xa9b7b6),
    window: PALETTE.window,
    granite: finish('black-granite', 0x4a4f57, 0.5),
    roof: finish('pale-roof', 0xd3d6d5),
    entrance: PALETTE.entrance,
  }, 'stone', detail)

  /** A bay: a recessed strip of metal, its windows on storeys lo to hi. */
  const strip = (s: number, w: number, lo: number, hi: number): Hole => {
    const items: [number, number, string][] = []
    // The low model joins the storeys in pairs, from the top down.
    for (let i = hi; i >= lo; i -= detail ? 1 : 2) items.push([HEADS[detail ? i : Math.max(lo, i - 1)] - WIN, HEADS[i], 'window'])
    return { s, w, z0: HEADS[lo] - WIN, z1: HEADS[hi], depth: 0.35, sheet: 'spandrel', items }
  }
  /** Creases on the spandrels, two to a panel. */
  const creases = (w: Wall, h: Hole, lo: number, hi: number) => {
    if (!detail) return
    for (let i = lo; i < hi; i++) for (const o of [-0.17, 0.17]) {
      const s = h.s + o * h.w
      w.block('spandrel', s - 0.05, s + 0.05, HEADS[i], HEADS[i + 1] - WIN, -h.depth, -h.depth + 0.08)
    }
  }
  /** Fluted panel over a bay, from its top window to a peak on the parapet. */
  const flutes = (w: Wall, s: number, width: number, z0: number, z1: number) => {
    if (!detail) return
    for (const o of [-1 / 3, 0, 1 / 3]) w.block('stone', s + o * width - 0.1, s + o * width + 0.1, z0 + 0.12, z1, 0, 0.1, true)
    const a = s - width / 2 - 0.1, b = s + width / 2 + 0.1, p = k.parts.stone, d = -0.4, e = 0.1, h = 0.28
    p.tri(w.p(a, z1, e), w.p(b, z1, e), w.p(s, z1 + h, e)); p.tri(w.p(b, z1, d), w.p(a, z1, d), w.p(s, z1 + h, d))
    p.quad(w.p(a, z1, d), w.p(a, z1, e), w.p(s, z1 + h, e), w.p(s, z1 + h, d))
    p.quad(w.p(b, z1, e), w.p(b, z1, d), w.p(s, z1 + h, d), w.p(s, z1 + h, e))
    w.level('stone', a, b, z1, 0, e, false)
  }
  const rect = (cx: number, cy: number, hx: number, hy: number): XY[] => [[cx - hx, cy - hy], [cx + hx, cy - hy], [cx + hx, cy + hy], [cx - hx, cy + hy]]
  const ends = [-3.25, 0, 3.25], pairs = [-4.35, 0, 4.35].flatMap((c) => [c - 0.88, c + 0.88])

  // ---- Tower: corner blocks, and between them the bays of the taller cross
  const shaft = k.ring(rect(CX, CY, HX, HY)) // south, east, north, west
  shaft.forEach((w, side) => {
    const m = w.L / 2, long = side % 2 === 1, back = side === 0 || side === 3
    const lo = side === 0 ? 6 : side === 3 ? 1 : 0
    const z0 = side === 0 ? WING - 1 : side === 3 ? 6.4 : BAND
    const cw = long ? 0.95 : 1.2, co = long ? 9.15 : 6.6
    const blocks = [-co, co].map((o) => strip(m + o, cw, lo, 10))
    w.face(0, CORNER, z0, BLOCK - 0.15, [blocks[0]])
    w.face(w.L - CORNER, w.L, z0, BLOCK - 0.15, [blocks[1]])
    // Beside the narrower wing the south corners run down to the band.
    if (side === 0) { w.rect('stone', 0, 0.4, 6.4, z0); w.rect('stone', w.L - 0.3, w.L, BAND - 0.35, z0) }
    const mid = w.out(-SET), half = long ? AY : AX
    const bays = (long ? pairs : ends).map((o) => strip(m + o, long ? 0.95 : 1.35, lo, 12))
    mid.face(CORNER, w.L - CORNER, z0, ARM - 0.15, bays)
    // The arm is wider than the gap between the blocks.
    for (const [a, b] of [[m - half, CORNER], [w.L - CORNER, m + half]]) mid.rect('stone', a, b, BLOCK - 1, ARM - 0.15)
    w.cross('stone', CORNER, z0, BLOCK, -SET, 0, true); w.cross('stone', w.L - CORNER, z0, BLOCK, -SET, 0, false)
    for (const b of blocks) { creases(w, b, lo, 10); flutes(w, b.s, cw, HEADS[10], BLOCK) }
    for (const b of bays) { creases(mid, b, lo, 12); flutes(mid, b.s, b.w, HEADS[12], ARM) }
    // Grooves either side of the middle bays.
    if (detail && !back) for (const s of [CORNER - 0.35, w.L - CORNER + 0.35]) w.block('stone', s - 0.09, s + 0.09, z0, BLOCK - 0.15, 0, 0.09)
  })
  // Corner terraces inside the blocks' parapets.
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const xs = [CX + sx * (HX - CORNER), CX + sx * HX].sort((a, b) => a - b), ys = [CY + sy * (HY - CORNER), CY + sy * HY].sort((a, b) => a - b)
    k.roof([[xs[0], ys[0]], [xs[1], ys[0]], [xs[1], ys[1]], [xs[0], ys[1]]], BLOCK, BLOCK - 0.8)
  }
  // The arms' returns, one window wide, and their roofs.
  for (const [ring, sides] of [
    [rect(CX, CY + (TY + HY - SET) / 2, AX, (HY - SET - TY) / 2), [1, 3]], [rect(CX, CY - (TY + HY - SET) / 2, AX, (HY - SET - TY) / 2), [1, 3]],
    [rect(CX + (TX + HX - SET) / 2, CY, (HX - SET - TX) / 2, AY), [0, 2]], [rect(CX - (TX + HX - SET) / 2, CY, (HX - SET - TX) / 2, AY), [0, 2]],
  ] as [XY[], number[]][]) {
    const walls = k.ring(ring)
    for (const i of sides) {
      const w = walls[i], h: Hole = { s: w.L / 2, w: 1.1, z0: BLOCK - 0.6, z1: HEADS[12], depth: 0.25, sheet: 'spandrel', items: [[HEADS[12] - WIN, HEADS[12], 'window']] }
      w.face(0, w.L, BLOCK - 0.8, ARM - 0.15, [h])
      flutes(w, h.s, h.w, HEADS[12], ARM)
    }
    k.roof(ring, ARM, ARM - 0.8)
  }
  // ---- The top stage: tall piers, a plain wall behind their caps, a crest
  k.ring(rect(CX, CY, TX, TY)).forEach((w, side) => {
    const long = side % 2 === 1, m = w.L / 2, c = 0.45, up = CAP - 0.35
    const holes = (long ? pairs : [-3.15, 0, 3.15]).map((o): Hole => ({
      s: m + o, w: long ? 0.95 : 1.25, z0: ARM - 0.8, z1: up, depth: 0.35, sheet: 'stone', openTop: true,
      items: [[ARM - 0.8, 57.55 + G, 'spandrel']],
    }))
    w.face(c, w.L - c, BLOCK - 0.8, up, holes)
    for (const h of holes) {
      for (const z of [51.95, 55.6]) w.rect('window', h.s - h.w / 2, h.s + h.w / 2, z + G, z + G + 1.95, -h.depth + 0.08)
      if (detail) for (const o of [-0.25, 0.25]) w.block('stone', h.s + o * h.w - 0.08, h.s + o * h.w + 0.08, 57.7 + G, up + 0.2, -h.depth, -0.12)
    }
    // Piers end in low caps of their own, each a little proud of the wall.
    let at = c
    for (const h of [...holes, null]) {
      const to = h ? h.s - h.w / 2 : w.L - c
      w.block('stone', at, to, up, to - at > 1.2 ? CAP : CAP - 0.2, -0.35, 0)
      if (h) { at = h.s + h.w / 2; w.level('stone', h.s - h.w / 2, h.s + h.w / 2, up, -0.35, 0) }
    }
  })
  {
    // The stepped corners run up unbroken to the crest.
    const r = rect(CX, CY, TX, TY), c = 0.45
    const inner = rect(CX, CY, TX - 0.35, TY - 0.35)
    k.ring(inner).forEach((w) => w.rect('stone', 0, w.L, CAP - 0.35, TOP - 0.5))
    const walls = k.ring(r)
    walls.forEach((w, i) => {
      const next = walls[(i + 1) % 4], z0 = BLOCK - 0.8, p = k.parts.stone
      const line = [w.p(w.L - c, z0), w.p(w.L - c, z0, -0.2), next.p(c, z0, -0.2), next.p(c, z0)]
      for (let j = 0; j < 3; j++) { const [a, b] = [line[j], line[j + 1]]; p.quad(a, b, [b[0], b[1], CAP - 0.35], [a[0], a[1], CAP - 0.35]) }
      p.tri([line[0][0], line[0][1], CAP - 0.35], [line[1][0], line[1][1], CAP - 0.35], w.p(w.L - c, CAP - 0.35, -0.35))
      p.tri([line[2][0], line[2][1], CAP - 0.35], [line[3][0], line[3][1], CAP - 0.35], next.p(c, CAP - 0.35, -0.35))
      p.quad([line[1][0], line[1][1], CAP - 0.35], [line[2][0], line[2][1], CAP - 0.35], next.p(c, CAP - 0.35, -0.35), w.p(w.L - c, CAP - 0.35, -0.35))
    })
    const crest = rect(CX, CY, TX - 0.25, TY - 0.25)
    k.course(inner, [[0, TOP - 0.5], [0.1, TOP - 0.5], [0.1, TOP - 0.15]])
    k.roof(crest, TOP, TOP - 1.2)
    if (detail) for (const w of k.ring(crest)) {
      const n = Math.round(w.L / 0.75)
      for (let i = 0; i < n; i++) w.block('stone', (i + 0.2) * w.L / n, (i + 0.8) * w.L / n, TOP - 0.5, TOP - 0.05, 0, 0.09, true)
    }
    k.box(rect(CX - 0.4, CY - 0.5, 2.1, 1.9), TOP - 1.2, TOP + 0.6, 'stone', 'roof')
    if (detail) for (const x of [-2.4, 0, 2.4]) k.box(rect(CX + x, CY - 4.6, 0.8, 1), TOP - 1.2, TOP - 0.1, 'spandrel')
  }

  // ---- Six-storey wing with its three-sided front on Main Street
  const wingRing: XY[] = [[-1.7, 5.7], [-1.7, -21.6], [3.9, -23.7], [9.7, -23.7], [15.1, -21.6], [15.1, 5.7]]
  const wing = k.ring(wingRing)
  const centres = [-16.9, -12.25, -7.6, -2.95, 1.7]
  const side = [-20.15, ...centres.flatMap((c) => [c - 1.02, c + 1.02])]
  wing.slice(0, 5).forEach((w, i) => {
    const facet = i > 0 && i < 4, lo = i === 0 ? 1 : 0
    const at = facet ? [w.L / 2 - 1, w.L / 2 + 1] : side.map((v) => (i === 0 ? 5.7 - v : v + 21.6))
    const holes = at.map((s, j) => strip(s, facet ? 1.35 : 1.25, lo, 4))
    w.face(0, w.L, i === 0 ? 6.4 : BAND, WING - 0.15, holes)
    for (const h of holes) creases(w, h, lo, 4)
  })
  // The deck runs in under the tower's south wall, so no kerb shows there.
  k.roof(wingRing.map(([x, y]): XY => [x, y > 0 ? 6.5 : y]), WING, WING - 1)
  for (const [x, y, hx, hy, h] of [[8, -16, 1.4, 1.2, 1.6], [4.5, -15, 0.6, 1.1, 0.9], [6.5, -1.5, 1.6, 3.4, 1.2]]) k.box(rect(x, y, hx, hy), WING - 1, WING - 1 + h, 'spandrel')

  // ---- Street level under the tower and the wing
  const base: XY[] = [[-1.85, -21.65], [3.9, -23.85], [9.75, -23.85], [15.25, -21.7], [15.25, 5.6], [15.55, 5.6], [15.55, 28.95], [-2.1, 28.95]]
  const front = base.slice(0, 7).map((a, i) => k.wall(a, base[i + 1]))
  /** Glazing in a black granite surround; `door` puts leaves in its foot. */
  const show = (s: number, w: number, z1: number, z0: number, door = false, rim = 0.42): Hole[] => [{ s, w, z0, z1, depth: 0.3, sheet: 'granite', items: [] }].map((h) => ({ ...h, rim, door }) as Hole)
  const glaze = (w: Wall, h: Hole & { rim?: number; door?: boolean }) => {
    const r = h.rim ?? 0.4, a = h.s - h.w / 2 + r, b = h.s + h.w / 2 - r, sill = h.z0 + (h.door ? 0 : 0.1), d = -h.depth + 0.04
    const split = h.door ? h.z0 + 2.7 : sill
    if (h.door) w.rect('entrance', a, b, sill, split, d)
    w.rect('window', a, b, split, h.z1 - r, d)
    if (h.door || detail) w.block('spandrel', a, b, h.z0 + (h.door ? 2.65 : 2.3), h.z0 + (h.door ? 2.8 : 2.45), d, d + 0.12, true)
    if (detail) {
      const n = Math.max(1, Math.round((b - a) / 1.15))
      for (let i = 1; i < n; i++) { const s = a + (i * (b - a)) / n; w.block('spandrel', s - 0.05, s + 0.05, sill, h.z1 - r, d, d + 0.1) }
    }
    // The granite stands a little proud of the limestone round the opening.
    for (const s of [h.s - h.w / 2, h.s + h.w / 2 - 0.2]) w.block('granite', s, s + 0.2, h.z0, h.z1, -h.depth, 0.06)
    w.block('granite', h.s - h.w / 2 + 0.2, h.s + h.w / 2 - 0.2, h.z1 - 0.2, h.z1, -h.depth, 0.06, true)
  }
  const open = (w: Wall, holes: Hole[], z1 = BAND - 0.35, foot = G) => {
    w.face(0, w.L, 0, z1, holes)
    for (const h of holes) glaze(w, h)
    // Polished granite plinth between the openings.
    let at = 0
    for (const h of [...holes].sort((a, b) => a.s - b.s).concat({ s: w.L + 0.0001, w: 0 } as Hole)) {
      if (h.s - h.w / 2 - at > 0.05) w.block('granite', at, h.s - h.w / 2, 0, foot + 0.75, 0, 0.07)
      at = h.s + h.w / 2
      if (h.w && (h as { door?: boolean }).door) w.rect('granite', h.s - h.w / 2, h.s + h.w / 2, 0, h.z0, 0.03)
      else if (h.w) w.block('granite', h.s - h.w / 2, h.s + h.w / 2, 0, h.z0, 0, 0.07)
    }
  }
  const HEAD = 4.8 + G
  open(front[0], show(front[0].L / 2, 3.7, HEAD, 1.15))
  open(front[1], show(front[1].L / 2, 4.1, HEAD, 1.15, true, 0.55))
  open(front[2], show(front[2].L / 2, 3.7, HEAD, G + 0.4))
  open(front[3], [-17.2, -7.2, 1.6].flatMap((v) => show(v + 21.7, 4.2, HEAD, G + 0.4)))
  open(front[5], [
    ...[8.6, 17.25, 25.9].flatMap((v) => show(v - 5.6, 1.35, 3.9 + G, G + 0.4, false, 0.2)),
    ...[12.9, 21.6].flatMap((v) => show(v - 5.6, 3.1, HEAD, G, true, 0.5)),
  ])
  front[4].rect('stone', 0, front[4].L, 0, BAND - 0.35)
  // The hotel's canopy over the southern door.
  front[5].block('spandrel', 5.4, 9.2, 2.85 + G, 3.15 + G, 0.06, 1.7, true)

  // ---- Low fronts on Parrish Street and Main Street, and the court behind
  const annexX = -13.9, party = k.wall([annexX, 28.95], [annexX, -17.25])
  const north = k.wall([15.55, 28.95], [annexX, 28.95])
  const module = [13.25, 9.9, 6.6, 3.3, 0, -3.35, -6.75]
  open(north, [
    ...module.map((u): Hole => ({ s: 15.55 - u, w: 1.95, z0: 0.5 + G, z1: 3.95 + G, depth: 0.3, sheet: 'granite' })),
    { s: 15.55 + 10.1, w: 1.95, z0: 0.6, z1: 3.95 + G, depth: 0.3, sheet: 'granite', door: true } as Hole,
  ], BAND - 0.35, 1.05)
  const annexRing: XY[] = [[-2.1, 28.75], [annexX, 28.75], [annexX, 17], [-2.1, 17]]
  const annex = k.ring(annexRing)
  annex[0].face(0, annex[0].L, BAND, LOW - 0.15, [-3.45, -6.8, -10.15, -12.75].map((u): Hole => ({ s: -2.1 - u, w: u < -12 ? 0.9 : 1.2, z0: 6.99 + G, z1: HEADS[0], depth: 0.25, sheet: 'window' })))
  annex[2].rect('stone', 0, annex[2].L, 6.4, LOW - 0.15)
  k.roof(annexRing, LOW, LOW - 0.7)
  const mainRing: XY[] = [[annexX, -17.25], [-1.7, -21.6], [-1.7, -9], [annexX, -9]]
  const main = k.ring(mainRing)
  const bays = [2.0, 5.1, 8.15, 11.15].map((s): Hole => ({
    s, w: 1.55, z0: 3.55 + G, z1: HEADS[0], depth: 0.3, sheet: 'spandrel',
    items: [[HEADS[0] - 2, HEADS[0], 'window']],
  }))
  main[0].face(0, main[0].L, 2.95 + G, LOW - 0.15, bays)
  if (detail) for (const h of bays) {
    for (const o of [-0.17, 0.17]) main[0].block('spandrel', h.s + o * h.w - 0.05, h.s + o * h.w + 0.05, 5.3 + G, HEADS[0] - 2, -h.depth, -h.depth + 0.08)
    main[0].block('spandrel', h.s - h.w / 2, h.s + h.w / 2, 5 + G, 5.25 + G, -h.depth, -h.depth + 0.12, true)
  }
  if (detail) for (const s of [3.55, 6.62, 9.65]) for (const o of [-0.14, 0.14]) main[0].block('stone', s + o - 0.06, s + o + 0.06, 3.4 + G, LOW - 0.15, 0, 0.07)
  main[2].rect('stone', 0, main[2].L, 6.4, LOW - 0.15)
  k.roof(mainRing, LOW, LOW - 0.7)
  // Shopfront: glass between granite piers under a fluted metal cornice.
  main[0].rect('granite', 0, main[0].L, 0, 2.95 + G)
  for (const [a, b] of [[0.6, 4.2], [5.4, 8], [9.2, 12.4]]) main[0].rect('window', a, b, 0.9, 2.2 + G, 0.05)
  for (const s of [4.8, 8.6]) main[0].rect('entrance', s - 0.5, s + 0.5, 0.45, 3.1, 0.05)
  main[0].block('spandrel', 0, main[0].L, 2.5 + G, 3.15 + G, 0, 0.3, true)
  if (detail) for (const z of [2.68, 2.9]) main[0].block('spandrel', 0, main[0].L, z + G, z + G + 0.1, 0.3, 0.38, true)
  if (detail) for (const w of [main[0], annex[0]]) {
    const n = Math.round(w.L / 0.75)
    for (let i = 0; i < n; i++) w.block('stone', (i + 0.2) * w.L / n, (i + 0.8) * w.L / n, LOW - 0.55, LOW - 0.12, 0, 0.08, true)
  }
  // Party wall with the Trust Building, stepping down between the two fronts.
  party.rect('stone', 0, 0.2, 0, BAND - 0.35); party.rect('stone', 0.2, 11.95, 0, LOW - 0.15); party.rect('stone', 11.95, 37.95, 0, 6.4); party.rect('stone', 37.95, party.L, 0, LOW - 0.15)
  k.lid([[annexX, -9], [-1.7, -9], [-1.7, 5.7], [-2.1, 5.7], [-2.1, 17], [annexX, 17]], 6.4, 'roof')
  k.box(rect(-11, 3, 1.6, 6.5), 6.4, 8.2, 'spandrel'); k.box(rect(-5.5, 10, 1.3, 3), 6.4, 8, 'spandrel')

  // The band that divides the base from the shafts, weathered on top.
  const band = [[0, BAND - 0.35], [0.14, BAND - 0.3], [0.14, BAND - 0.12], [-0.3, BAND + 0.04]]
  const run = [...front.slice(0, 6), north]
  run.forEach((_, i) => ledge(k, run, i, band))
  return k
}

/** A course along an open run of walls, mitred where they meet. */
export function ledge(k: Kit, run: Wall[], i: number, prof: number[][], mat = k.main) {
  const w = run[i], miter = (a: Wall | undefined, b: Wall | undefined, d: number): number => {
    if (!a || !b) return 0
    const c = a.u[0] * b.u[0] + a.u[1] * b.u[1], x = a.u[0] * b.u[1] - a.u[1] * b.u[0]
    return (d * x) / (1 + c)
  }
  for (let j = 0; j + 1 < prof.length; j++) {
    const [d0, z0] = prof[j], [d1, z1] = prof[j + 1]
    const s = (d: number) => -miter(run[i - 1], w, d), e = (d: number) => w.L + miter(w, run[i + 1], d)
    k.parts[mat].quad(w.p(s(d0), z0, d0), w.p(e(d0), z0, d0), w.p(e(d1), z1, d1), w.p(s(d1), z1, d1))
  }
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('dur-hill-building', `dur-hill-building${detail ? '.detail' : ''}.glb`, ...ANCHOR)
}
