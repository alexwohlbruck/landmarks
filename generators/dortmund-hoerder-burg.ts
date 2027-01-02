/**
 * Hörder Burg, Dortmund: the castle on Phoenix-See with its gateway link and the office building Hörder Burgstraße 18.
 *   bun generators/dortmund-hoerder-burg.ts  ->  models/dortmund-hoerder-burg.glb, models/dortmund-hoerder-burg.detail.glb
 *
 * Frame: x east, y north of a frame turned to bearing 334.6 (y runs along the castle from its south wing to the
 * tower), metres. Plan coordinates count from 7.50355, 51.49096; the GLB's origin is 7.50409, 51.49100, in the long
 * wing. y = 0 of the GLB is 93.95 m a.s.l., the lowest map terrain under the plan; the ground rises to the south and
 * the west end, so walls run plainly down to 0. Tower, link and no. 18 stand turned against the castle (see the Locs).
 *
 * What it is, from north to south: the old tower (box oriels, sundial, arched corbels, four corner turrets, steep metal
 * roof) with a crenellated stair bay and a pavilion with two stepped gables; the long wing with its row of little
 * gables and a modern metal roof storey; the great gabled bay with twin-spired corner oriels; a recessed link under a
 * glass box; the crenellated south wing. A low link over a gateway joins the tower to no. 18, the former steelworks
 * offices: stone base, red panels between tall white-barred windows, pilastered north front, half-round stair bay.
 *
 * Sources
 *  - OpenStreetMap way/80128403 (castle), way/80128402 (tower), way/34428335 (no. 18 with the link). ODbL.
 *  - DOM/DGM/DOP/LoD2 Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 *    https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Photos (all https://commons.wikimedia.org/wiki/File:<title>); cameras were fitted to the first eight:
 *    Dortmund,_Hörder_Burg_--_2018_--_1478.jpg and ..._1486.jpg (east) — Dietmar Rabich, CC BY-SA 4.0
 *    Hörder_Bach_und_Burg.jpg (north-east, March 2024) — Arnoldius, CC BY-SA 4.0
 *    Hörder_Burg_Admincon_2020.jpg (east), 2020-02-21_Hörder_Burg.jpg (inscription) — Alraunenstern, CC BY-SA 4.0
 *    Dortmund-HörderBurgAdminCon2020-1-Asio.jpg (courtyard) — Asio otus, CC BY-SA 3.0
 *    Dortmund_Hoerde_Hoerder_Burg_11.jpg (north-west) — J.-H. Janßen, CC BY-SA 4.0
 *    Dortmund_-_PO-Hörder_Burgplatz_-_Hörder_Burg_07, _11 and _16_ies.jpg, Dortmund_-_PO-Hörder_Burgstraße_-_Hörder_Burg_07_ies.jpg,
 *    Dortmund_-_PO-Hörder-Bach-Allee+Hörder_Burgplatz+Hörder_Burg_01_ies.jpg (2013, form only) — Frank Vincentz, CC BY-SA 3.0
 *    Dortmund-Hörde,_ehemalige_Hoesch-Verwaltung_Burg_Hörde_und_Erweiterungsbau_DmA0362_foto4_2017-06-05_14.18.jpg — Michielverbeek, CC BY-SA 4.0
 *    Burg_Hörde.jpg — Alexandra Fakiri, CC BY-SA 4.0; Denkmalnummer_A_0362_+_B_0021_Dortmund_-_Hörder_Burg_am_Phoenix-See_-_Richtung_Faßstraße.jpg — PfauM, CC BY-SA 4.0
 *    Night: Dortmund_Hörde_Burg_01.jpg and _02.jpg — Arnoldius; Hörder_Burg_bei_Nacht.jpg — Helfmann; Hörder_Burg_II.jpg — Oltobja, all 2012, CC BY-SA 3.0
 *  - Look-only: none used.
 *
 * Measured (LoD2, DOM, fitted photos): plan, storeys, eaves, ridges, gable steps, window axes, tower and turrets.
 * Colours: the cream and red paint of the photos from 2018 on; those of 2013 still show pinkish trim and a white no. 18.
 * Inscription "Auch kleine Wunden halte verbunden": photo of February 2020. "Haupt=Kasse" on the tower: March 2024.
 * Night: tower and north pavilion floodlit as in the 2012 photos, taken before the repainting; no newer one was found.
 * Estimated: the west gable wall of no. 18 (only its edge shows, in Dortmund_Hörde_Burg_01.jpg; drawn plain), its east front's red panels (the pattern of the
 * other sides), what trees and cars hide of its base, and the backs of the gables.
 * Fitted to the map's terrain, which lies above the real ground in the south and west: raised sills of the entrance
 * arch, the recessed link, the arches beside the great bay and the western base windows of no. 18; some red plinths
 * are flush with their wall.
 * Simplified: the scrollwork of no. 18 as plain cartouches; the gateway's square south opening as an arch.
 * Shared wall: the entrance bay in the south stands 0.25 m short with narrower feet, where the glass bridge way/607748206 docks.
 * Left out: that bridge and the hotel (their own buildings), rainwater pipes, lightning rods, railings, the steel sculpture.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen } from './lettering'
import { at, ext, faceAt, facing, plane, poly, rect, rim, saveModel, shift, strip, type Face, type XY } from './dortmund-reinoldikirche'
import { bar as rod } from './dortmund-opernhaus'

/** The anchor in plan coordinates. */
const OX = 35.72, OY = -12.03
const rad = (d: number) => (d * Math.PI) / 180

// ---- frames: the castle's own axes, and turned ones for the tower, no. 18 and the link --------------------------------
type Loc = { x: number; y: number; deg: number }
const CASTLE: Loc = { x: 0, y: 0, deg: 0 }, TOWER: Loc = { x: 37.2, y: 8.35, deg: -25.4 }, N18: Loc = { x: 0, y: 0, deg: -16.1 }, LINK: Loc = { x: 16.3, y: 2.3, deg: 5.1 }
const P = (L: Loc, x: number, y: number): XY => [L.x + x * Math.cos(rad(L.deg)) - y * Math.sin(rad(L.deg)), L.y + x * Math.sin(rad(L.deg)) + y * Math.cos(rad(L.deg))]
/** A wall plane of a frame: positions along it are given in the frame's own x (north, south) or y (east, west). */
type Wall = { f: Face; s: number }
const side = (L: Loc, k: 'E' | 'N' | 'W' | 'S', d: number): Wall => {
  const p = k === 'E' || k === 'W' ? P(L, d, 0) : P(L, 0, d)
  return { f: faceAt(p[0], p[1], L.deg + { E: 0, N: 90, W: 180, S: -90 }[k]), s: k === 'E' || k === 'S' ? 1 : -1 }
}
type Box4 = [number, number, number, number] // u0 u1 z0 z1
/** Openings of a wall; a gable collects whole outlines in `poly` instead of rectangular tiles. */
type Holes = Box4[] & { poly?: XY[][] }
const ord = (w: Wall, a: number, b: number): [number, number] => (w.s > 0 ? [Math.min(a, b), Math.max(a, b)] : [-Math.max(a, b), -Math.min(a, b)])

type Mats = { wall: Part; red: Part; tile: Part; metal: Part; win: Part; stone: Part }

export function build(D: boolean) {
  const M: Mats = { wall: new Part(), red: new Part(), tile: new Part(), metal: new Part(), win: new Part(), stone: new Part() }
  const { wall, red, tile, metal, win, stone } = M
  const ARC = D ? 3 : 2 // segments of a small arch, per half

  // ------------------------------------------------------------------------------------------------ solids
  const up3 = (p: XY, z: number): V3 => [p[0], p[1], z]
  /** Walls between two plan rings (counter-clockwise), with caps on request. */
  const loft = (m: Part, a: XY[], z0: number, b: XY[], z1: number, caps = '') => {
    m.loft([a.map((p: XY) => up3(p, z0)), b.map((p: XY) => up3(p, z1))])
    if (caps.includes('t')) m.cap(b.map((p: XY) => up3(p, z1)), true)
    if (caps.includes('b')) m.cap(a.map((p: XY) => up3(p, z0)), false)
  }
  const ring4 = (L: Loc, x0: number, x1: number, y0: number, y1: number): XY[] => [P(L, x0, y0), P(L, x1, y0), P(L, x1, y1), P(L, x0, y1)]
  const blk = (m: Part, L: Loc, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, caps = 'tb') => { const r = ring4(L, x0, x1, y0, y1); loft(m, r, z0, r, z1, caps) }
  /** Closes a volume level with its wall tops, under the roof. */
  const lid = (L: Loc, x0: number, x1: number, y0: number, y1: number, z: number, m = wall) => poly(m, ring4(L, x0, x1, y0, y1).map((p: XY) => up3(p, z)))
  /** A box on a wall; closed behind unless `open`. */
  const bx = (m: Part, w: Wall, a: number, b: number, z0: number, z1: number, d0: number, d1: number, open = false, skip: number[] = []) => {
    const [u0, u1] = ord(w, a, b)
    ext(m, w.f, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], u0, u1, open ? [3, ...skip] : skip)
  }
  const flat = (m: Part, w: Wall, a: number, b: number, z0: number, z1: number, d: number) => { const [u0, u1] = ord(w, a, b); poly(m, [at(w.f, u0, z0, d), at(w.f, u1, z0, d), at(w.f, u1, z1, d), at(w.f, u0, z1, d)]) }
  /** A wall with rectangular openings, drawn as whole rows. */
  const grid = (m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, holes: Box4[], d = 0) => {
    const cut = (v: number[], a: number, b: number) => [...new Set(v.filter((x: number) => x > a - 1e-6 && x < b + 1e-6).map((x: number) => Math.round(x * 1e4) / 1e4))].sort((p: number, q: number) => p - q)
    const us = cut([u0, u1, ...holes.flatMap((h: Box4) => [h[0], h[1]])], u0, u1), zs = cut([z0, z1, ...holes.flatMap((h: Box4) => [h[2], h[3]])], z0, z1)
    for (let j = 0; j + 1 < zs.length; j++) {
      const z = (zs[j] + zs[j + 1]) / 2, open = (i: number) => { const u = (us[i] + us[i + 1]) / 2; return holes.some((h: Box4) => u > h[0] && u < h[1] && z > h[2] && z < h[3]) }
      for (let i = 0; i + 1 < us.length;) {
        if (open(i)) { i++; continue }
        let k = i
        while (k + 2 < us.length && !open(k + 1)) k++
        poly(m, [at(f, us[i], zs[j], d), at(f, us[k + 1], zs[j], d), at(f, us[k + 1], zs[j + 1], d), at(f, us[i], zs[j + 1], d)])
        i = k + 1
      }
    }
  }
  const face = (m: Part, w: Wall, a: number, b: number, z0: number, z1: number, holes: Box4[] = []) => { const [u0, u1] = ord(w, a, b); grid(m, w.f, u0, u1, z0, z1, D ? holes : []) }

  // ------------------------------------------------------------------------------------------------ windows
  /** Circular arc through both springings and the crown, from right to left. */
  const arc = (c: number, hw: number, zs: number, zt: number, n: number, m = 2 * n): XY[] => {
    const r = zt - zs
    if (r < 0.02) return [[c + hw, zs], [c - hw, zs]]
    const R = (hw * hw + r * r) / (2 * r), a = Math.asin(Math.min(1, hw / R))
    return Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const t = a - (2 * a * i) / m; return [c + R * Math.sin(t), zt - R + R * Math.cos(t)] })
  }
  const arched = (c: number, hw: number, z0: number, zs: number, zt: number, n = ARC): XY[] => [[c - hw, z0], [c + hw, z0], ...arc(c, hw, zs, zt, n, n === 2 ? 3 : 2 * n)]
  const PD = 0.08, GL = -0.2 // surround proud of the wall, glass behind it
  /** A coloured surround of any outline with openings: in the detail model cut through the wall in a rectangular tile. */
  const surround = (w: Wall, H: Holes, out: XY[], ins: XY[][], back: Part = wall, frame: Part = red, pd = PD) => {
    const f = w.f
    if (!D && H.poly) { H.poly.push(out); plane(frame, f, out, 0, ins); for (const p of ins) plane(win, f, p, 0); return }
    if (!D) { plane(frame, f, out, 0.07); for (const p of ins) plane(win, f, p, 0.14); return }
    const us = out.map((p: XY) => p[0]), zs = out.map((p: XY) => p[1]), t: Box4 = [Math.min(...us) - 0.05, Math.max(...us) + 0.05, Math.min(...zs) - 0.05, Math.max(...zs) + 0.05]
    if (H.poly) H.poly.push(out)
    else { H.push(t); plane(back, f, rect(...t), 0, [out]) }
    plane(frame, f, out, pd, ins); if (pd) rim(frame, f, out, 0, pd)
    for (const p of ins) { rim(frame, f, p, GL, pd, true); plane(win, f, p, GL) }
  }
  const sill = (m: Part, f: Face, u0: number, u1: number, z: number, h = 0.18, d = 0.17) => { if (D) ext(m, f, [[0, z - h], [d, z - h], [0, z + 0.05]], u0, u1, [2]) }
  /** Bars in an opening: heavy mullions and transoms, in fractions of it. */
  const bars = (m: Part, f: Face, b: Box4, v: number[], h: number[], t = 0.08, top?: (u: number) => number) => {
    if (!D) return
    for (const k of v) { const u = b[0] + (b[1] - b[0]) * k; const zt = top ? top(u) : b[3]; if (t < 0.11) poly(m, rect(u - t / 2, u + t / 2, b[2], zt).map((q: XY) => at(f, q[0], q[1], GL + 0.07))); else ext(m, f, [[GL, b[2]], [GL + 0.12, b[2]], [GL + 0.12, zt], [GL, zt]], u - t / 2, u + t / 2, [0, 2, 3]) }
    for (const k of h) { const z = b[2] + (b[3] - b[2]) * k; if (t < 0.11) poly(m, rect(b[0], b[1], z - t / 2, z + t / 2).map((q: XY) => at(f, q[0], q[1], GL + 0.065))); else ext(m, f, [[GL, z - t / 2], [GL + 0.11, z - t / 2], [GL + 0.11, z + t / 2], [GL, z + t / 2]], b[0], b[1], [3], 'lr') }
  }
  /** A segmental label over a window. */
  const hood = (m: Part, f: Face, c: number, hw: number, z: number, r: number) => {
    if (!D) { poly(m, [[c - hw, z], [c + hw, z], [c + hw * 0.55, z + r * 0.9], [c - hw * 0.55, z + r * 0.9]].map(([u, v]: number[]) => at(f, u, v, 0.07))); return }
    const n = hw > 1.2 ? 5 : 3, o = arc(c, hw, z, z + r, 1, n), q = arc(c, hw - 0.2, z, z + r - 0.22, 1, n), d = 0.13
    for (let i = 0; i < n; i++) { poly(m, [at(f, ...o[i], 0), at(f, ...o[i + 1], 0), at(f, ...q[i + 1], d), at(f, ...q[i], d)]); poly(m, [at(f, ...q[i + 1], 0), at(f, ...q[i], 0), at(f, ...q[i], d), at(f, ...q[i + 1], d)]) }
    for (const i of [0, n]) facing(m, [at(f, ...o[i], 0), at(f, ...q[i], d), at(f, ...q[i], 0)], at(f, c, z - 9, 0))
  }
  /** n lights of width lw between red posts, in one surround; hoods over each light, over all, or none. */
  const group = (w: Wall, H: Holes, c0: number, n: number, lw: number, gap: number, z0: number, z1: number, hd: '' | 'each' | 'one' = '', o: { t?: number; row?: number } = {}) => {
    const c = c0 * w.s, W = n * lw + (n - 1) * gap, f = w.f, t = o.t ?? 0.26, L = Array.from({ length: n }, (_: unknown, i: number): Box4 => { const a = c - W / 2 + i * (lw + gap); return [a, a + lw, z0, z1] })
    const u0 = c - W / 2 - t, u1 = c + W / 2 + t, zb = z0 - 0.16, zt = z1 + 0.24
    if (!D && H.poly) {
      const out = rect(u0, u1, zb, zt); H.poly.push(out); plane(red, f, out, 0, L.map((l: Box4) => rect(...l))); for (const l of L) plane(win, f, rect(...l), 0)
    } else if (!D) {
      const top: XY[] = hd === 'each' && n === 1 ? [[c + W * 0.32, zt + 0.42], [c - W * 0.32, zt + 0.42]] : [] // the label joins the frame
      poly(red, [[u0, zb], [u1, zb], [u1, zt], ...top, [u0, zt]].map(([u, z]: number[]) => at(f, u, z, 0.07)))
      for (const l of L) flat(win, { f, s: 1 }, l[0], l[1], z0, z1, 0.14)
    } else {
      const rows: Box4[] = o.row ? L.flatMap((l: Box4): Box4[] => [[l[0], l[1], z0, o.row! - 0.09], [l[0], l[1], o.row! + 0.09, z1]]) : L
      H.push([u0, u1, zb, zt])
      plane(red, f, rect(u0, u1, zb, zt), 0, rows.map((l: Box4) => rect(...l)))
      ext(red, f, [[0, zb - 0.06], [0.18, zb - 0.06], [0, zb + 0.14]], u0 - 0.12, u1 + 0.12, [2])
      for (const l of rows) {
        const p = rect(...l); rim(red, f, p, GL, 0, true); poly(win, p.map((q: XY) => at(f, q[0], q[1], GL)))
        bars(metal, f, l, [0.5], o.row ? [] : [0.72], 0.07)
      }
    }
    if (hd === 'one') hood(red, f, c, W / 2 + 0.2, zt + 0.08, 0.5)
    if (hd === 'each' && (D || n > 1)) for (const l of L) hood(red, f, (l[0] + l[1]) / 2, lw / 2 + 0.22, zt + 0.06, 0.42)
  }
  /** Round-headed lights side by side under one stepped-out surround. */
  const lights = (w: Wall, H: Holes, cs: number[], hw: number, z0: number, zs: number, o: { back?: Part; t?: number; rise?: number } = {}) => {
    const c = cs.map((x: number) => x * w.s).sort((a: number, b: number) => a - b), t = o.t ?? 0.24, n = c.length, ro = hw + t, rise = o.rise ?? hw
    const out: XY[] = [[c[0] - ro, z0 - 0.16], [c[n - 1] + ro, z0 - 0.16]]
    for (let i = n - 1; i >= 0; i--) {
      const lo = i ? (c[i] + c[i - 1]) / 2 : -1e9, hi = i < n - 1 ? (c[i] + c[i + 1]) / 2 : 1e9
      const a = arc(c[i], ro, zs, zs + rise + t, 1, D ? 6 : 4).filter((p: XY) => p[0] > lo + 1e-3 && p[0] < hi - 1e-3)
      const zAt = (u: number) => { const r = rise + t, R = (ro * ro + r * r) / (2 * r); return zs + r - R + Math.sqrt(Math.max(0, R * R - (u - c[i]) ** 2)) }
      if (i < n - 1) out.push([hi, Math.max(zs, zAt(hi))])
      out.push(...a)
    }
    const ins = c.map((x: number) => arched(x, hw, z0, zs, zs + rise, D ? 3 : 2))
    surround(w, H, out, ins, o.back)
    for (const x of c) bars(metal, w.f, [x - hw, x + hw, z0, zs], [0.5], [1], 0.07, () => zs + rise - 0.02)
    sill(red, w.f, c[0] - ro - 0.08, c[n - 1] + ro + 0.08, z0 - 0.02)
  }
  /** A wide segmental-arched opening divided by red posts. */
  const wide = (w: Wall, H: Holes, c0: number, hw: number, z0: number, zs: number, zt: number, v: number[], h: number[], o: { t?: number; back?: Part; frame?: Part; bar?: Part; bt?: number; n?: number } = {}) => {
    const c = c0 * w.s, f = w.f, t = o.t ?? 0.28, bm = o.bar ?? red
    surround(w, H, arched(c, hw + t, z0 - 0.14, zs + 0.05, zt + t, o.n ?? ARC), [arched(c, hw, z0, zs, zt, o.n ?? ARC)], o.back, o.frame, 0)
    const r = zt - zs, R = r > 0.02 ? (hw * hw + r * r) / (2 * r) : 1e6, top = (u: number) => zt - R + Math.sqrt(Math.max(0, R * R - (u - c) ** 2)) - 0.01
    if (D) bars(bm, f, [c - hw, c + hw, z0, zs], v, h, o.bt ?? 0.16, top)
    else if (hw > 1.2) for (const k of v) { const u = c - hw + 2 * hw * k; poly(bm, [at(f, u - 0.1, z0, 0.21), at(f, u + 0.1, z0, 0.21), at(f, u + 0.1, zs, 0.21), at(f, u - 0.1, zs, 0.21)]) }
  }
  /** A round window. */
  const oculus = (w: Wall, H: Holes, c0: number, z: number, r: number, t = 0.26, back?: Part) => {
    const q = (k: number): XY[] => Array.from({ length: D ? 12 : 8 }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + 0.5)) / (D ? 12 : 8); return [c0 * w.s + k * Math.cos(a), z + k * Math.sin(a)] })
    surround(w, H, q(r + t), [q(r)], back)
  }
  /** A slit in a red frame. */
  const slit = (w: Wall, H: Holes, c0: number, z0: number, z1: number, hw = 0.17, t = 0.28) => {
    const c = c0 * w.s
    surround(w, H, rect(c - hw - t, c + hw + t, z0 - 0.22, z1 + 0.22), [rect(c - hw, c + hw, z0, z1)], wall, red, 0)
    if (D) ext(red, w.f, [[0, z0 - 0.3], [0.16, z0 - 0.3], [0.16, z0 - 0.12], [0, z0 - 0.04]], c - hw - t - 0.1, c + hw + t + 0.1, [3])
  }

  // ------------------------------------------------------------------------------------------------ dressings
  /** Red corner blocks: `a` and `b` run from the corner along the two walls. */
  const quoin = (c: XY, a: XY, b: XY, z0: number, z1: number, m = red) => {
    const box = (wa: number, wb: number, zl: number, zh: number, d: number) => {
      const q = (x: number, y: number): XY => [c[0] + a[0] * x + b[0] * y, c[1] + a[1] * x + b[1] * y]
      let r = [q(-d, -d), q(wa, -d), q(wa, wb), q(-d, wb)]
      if ((r[1][0] - r[0][0]) * (r[2][1] - r[0][1]) - (r[1][1] - r[0][1]) * (r[2][0] - r[0][0]) < 0) r = r.reverse()
      loft(m, r, zl, r, zh, 'tb')
    }
    if (!D) { // two strips meeting on the corner
      const q = (x: number, y: number, z: number): V3 => [c[0] + a[0] * x + b[0] * y, c[1] + a[1] * x + b[1] * y, z], g = 0.07
      facing(m, [q(-g, -g, z0), q(0.55, -g, z0), q(0.55, -g, z1), q(-g, -g, z1)], q(0, -99, z0)); facing(m, [q(-g, -g, z0), q(-g, 0.55, z0), q(-g, 0.55, z1), q(-g, -g, z1)], q(-99, 0, z0)); return
    }
    box(0.42, 0.42, z0, z1, 0.08)
const out = (d: XY, v: XY, z: number) => { // a tooth lies flat on the wall
      const q = (t: number, h: number): V3 => [c[0] + d[0] * t - v[0] * 0.05, c[1] + d[1] * t - v[1] * 0.05, h], k = [q(0.4, z), q(0.76, z), q(0.76, z + 0.47), q(0.4, z + 0.47)]
      facing(m, k, [k[0][0] - v[0] * 9, k[0][1] - v[1] * 9, z])
    }
    for (let z = z0 + 0.1; z + 0.47 < z1; z += 0.94) { out(a, b, z); out(b, a, z) }
  }
  /** A battered foot round a corner. */
  const foot = (c: XY, a: XY, b: XY, z: number, o: { out?: number; w0?: number; w1?: number } = {}, m = red) => {
    const r = (d: number, w: number): XY[] => { const q = (x: number, y: number): XY => [c[0] + a[0] * x + b[0] * y, c[1] + a[1] * x + b[1] * y], k = [q(-d, -d), q(w, -d), q(w, w), q(-d, w)]; return a[0] * b[1] - a[1] * b[0] < 0 ? k.reverse() : k }
    loft(m, r(o.out ?? 0.55, o.w0 ?? 1.3), 0, r(0.12, o.w1 ?? 0.75), z, 't')
  }
  /** A band whose lower edge is cut into round arches on little corbels. */
  const frieze = (w: Wall, a: number, b: number, zt: number, h = 0.95, pitch = 1.08, d = 0.16, m = red, under = false) => {
    const [u0, u1] = ord(w, a, b), f = w.f
    if (!D && under) return // the parapet above reaches down instead
    if (!D) { ext(m, f, [[0, zt - h * 0.62], [d, zt - h * 0.62], [d, zt], [0, zt]], u0, u1, [3]); return }
    const n = Math.max(1, Math.round((u1 - u0) / pitch)), p = (u1 - u0) / n, zb = zt - h, r = p * 0.37, e: XY[] = [[u0, zb]]
    for (let i = 0; i < n; i++) {
      const l = u0 + p * i, c = l + p / 2, zs = zb + 0.02, A: XY[] = [[c - r, zs], [c - r * 0.75, zs + r * 0.72], [c, zs + r * 1.05], [c + r * 0.75, zs + r * 0.72], [c + r, zs]], q = (x: XY) => at(f, x[0], x[1], d)
      poly(m, [q([l, zt]), q([l, zb]), q(A[0]), q(A[1]), q(A[2])]); poly(m, [q([l, zt]), q(A[2]), q([l + p, zt])]); poly(m, [q([l + p, zt]), q(A[2]), q(A[3]), q(A[4]), q([l + p, zb])])
      e.push(...A)
    }
    e.push([u1, zb])
    for (let j = 0; j + 1 < e.length; j++) poly(m, [at(f, ...e[j], 0), at(f, ...e[j + 1], 0), at(f, ...e[j + 1], d), at(f, ...e[j], d)])
    for (const [u, s] of [[u0, -1], [u1, 1]]) facing(m, [at(f, u, zb, 0), at(f, u, zt, 0), at(f, u, zt, d), at(f, u, zb, d)], at(f, u + s * 9, zt, 0))
    // the wall's top line of the band, seen from above where nothing stands on it
    poly(m, [at(f, u0, zt, d), at(f, u1, zt, d), at(f, u1, zt, 0), at(f, u0, zt, 0)])
  }
  /** A parapet of close-set sloping merlons on a band. */
  const crenel = (w: Wall, a: number, b: number, z0: number, z1: number, zt: number, d0 = -0.35, d1 = 0.34) => {
    const [u0, u1] = ord(w, a, b), f = w.f
    ext(red, f, [[d0, z0], [d1 - 0.08, D ? z0 : z0 - 0.6], [d1, z0 + 0.14], [d1, z1], [d0, z1]], u0, u1)
    const n = Math.max(1, Math.round((u1 - u0) / (D ? 0.9 : 5))), p = (u1 - u0) / n, g = D ? 0.17 : 0.4
    for (let i = 0; i < n; i++) ext(red, f, [[d0 + 0.05, z1 - 0.03], [d1, z1 - 0.03], [d1, z1 + (zt - z1) * 0.45], [d0 + 0.05, zt]], u0 + p * i + g / 2, u0 + p * (i + 1) - g / 2, [0])
  }
  /** A parapet under one long sloping coping. */
  const coped = (w: Wall, a: number, b: number, z0: number, z1: number, zt: number) => {
    const [u0, u1] = ord(w, a, b), n = D ? Math.max(1, Math.round((u1 - u0) / 2.5)) : 1, p = (u1 - u0) / n
    ext(red, w.f, [[-0.4, z0], [0.28, D ? z0 : z0 - 0.6], [0.36, z0 + 0.12], [0.36, z1], [-0.4, z1]], u0, u1)
    for (let i = 0; i < n; i++) ext(red, w.f, [[-0.45, z1 - 0.02], [0.44, z1 - 0.02], [0.44, z1 + 0.12], [-0.45, zt]], u0 + p * i + (D && i ? 0.04 : 0), u0 + p * (i + 1) - (D && i < n - 1 ? 0.04 : 0))
  }
  /** Outline of a stepped gable: half widths and heights from the top down, on its base. */
  const stepped = (c: number, lv: XY[], base: XY[]): XY[] => {
    const r: XY[] = [...base]
    for (let i = lv.length - 1; i >= 0; i--) r.push([lv[i][0], lv[i][1]], ...(i ? [[lv[i - 1][0], lv[i][1]] as XY] : []))
    const clean = r.filter((p: XY, i: number) => !i || Math.hypot(p[0] - r[i - 1][0], p[1] - r[i - 1][1]) > 1e-6)
    return [...clean.map(([h, z]: XY): XY => [c + h, z]), ...[...clean].reverse().map(([h, z]: XY): XY => [c - h, z])]
  }
  /** A red stepped gable `th` thick with a sunk pale field, whose openings `cut` draws. */
  const gable = (w: Wall, c0: number, lv: XY[], base: XY[], th: number, field: XY[] | null, cut?: (w: Wall, H: Holes) => void, d = 0, flush = false) => {
    const c = c0 * w.s, f = shift(w.f, 0, d), out = stepped(c, lv, base), zb = base[0][1]
    const fl = field ? field.map(([u, z]: XY): XY => [c + u, z]) : stepped(c, lv.map(([h, z]: XY): XY => [h - 0.42, z - 0.55]).filter(([h, z]: XY) => h > 0.12 && z > zb + 0.25), [[lv[lv.length - 1][0] - 0.42, zb]])
    const back: Face = { x: at(f, 0, 0, -th)[0], y: at(f, 0, 0, -th)[1], nx: -f.nx, ny: -f.ny }
    if (D) {
      // the field is the wall itself; red steps stand 8 cm before it
      const H: Holes = []; H.poly = []
      cut?.({ f, s: w.s }, H)
      plane(wall, f, fl, 0, [...H.map((h: Box4) => rect(...h)), ...H.poly])
      plane(red, f, out, 0.08, [fl]); rim(red, f, fl, 0, 0.08, true)
      for (let i = 0; i < out.length; i++) { const p = out[i], q = out[(i + 1) % out.length]; if (i === out.length - 1 || Math.abs(p[1] - q[1]) > 0.01) poly(red, [at(f, ...p, -th), at(f, ...q, -th), at(f, ...q, 0.08), at(f, ...p, 0.08)]) } // the treads lie under their copings
    } else {
      plane(red, f, out, 0); rim(red, f, out, -th, 0)
      const H: Holes = []; if (flush) H.poly = []
      cut?.({ f: shift(f, 0, 0.05), s: w.s }, H); plane(wall, f, fl, 0.05, H.poly ?? [])
    }
    plane(red, back, [...out].reverse().map(([u, z]: XY): XY => [-u, z]), 0)
    if (D) lv.forEach(([h, z]: XY, i: number) => { // sloping copings on every step
      const sec: XY[] = [[-th - 0.24, z - 0.14], [0.17, z - 0.14], [0.17, z - 0.02], [-th / 2, z + 0.2]]
      if (!i) { ext(red, f, sec, c - h - 0.07, c + h + 0.07); return }
      for (const s of [-1, 1]) { const x = c + s * (h + 0.07), y = c + s * (lv[i - 1][0] - 0.05); ext(red, f, sec, Math.min(x, y), Math.max(x, y)) }
    })
  }
  /** A pitched roof: eaves ring (S, E, N, W sides), ridge ends; closed below, `th` thick at the eaves. */
  const roof = (m: Part, L: Loc, x0: number, x1: number, y0: number, y1: number, ze: number, r0: [number, number], r1: [number, number], zr: number, along: 'x' | 'y', ends: Part | null = m, th = 0.16) => {
    if (!D && th < 0.2) ze -= th
    const c = ring4(L, x0, x1, y0, y1), A = up3(P(L, ...r0), zr), B = up3(P(L, ...r1), zr), e = c.map((p: XY) => up3(p, ze)), T: V3 = [...P(L, (x0 + x1) / 2, (y0 + y1) / 2), 999]
    const g = c.map((p: XY) => up3(p, ze - th))
    // ridge from A (west or south) to B
    const [S, E, N, W] = along === 'x' ? [[e[0], e[1], B, A], [e[1], e[2], B], [e[2], e[3], A, B], [e[3], e[0], A]] : [[e[0], e[1], A], [e[1], e[2], B, A], [e[2], e[3], B], [e[3], e[0], A, B]]
    const sides = along === 'x' ? [S, N] : [E, W], tips = along === 'x' ? [E, W] : [S, N]
    for (const q of sides) facing(m, q, T)
    for (const q of tips) { const mid = P(L, (x0 + x1) / 2, (y0 + y1) / 2), k: V3 = [q[0][0] + q[1][0] - mid[0], q[0][1] + q[1][1] - mid[1], 0]; if (ends) facing(ends, q, [k[0] * 5 - mid[0] * 4, k[1] * 5 - mid[1] * 4, 200]) }
    if (D || th > 0.2) { m.loft([g, e]); m.cap(g, false) } else m.cap(e, false)
  }
  /** A tiled dormer with a level window under a shallow lean-to roof; `f` stands in its front. */
  const shed = (f: Face, u: number, hw: number, z0: number, z1: number, deep: number, rise: number) => {
    ext(wall, f, [[-deep, z0 - 1.2], [0, z0 - 1.2], [0, z1], [-deep, z1 + rise]], u - hw, u + hw, D ? [0, 2, 3] : [0, 1, 2, 3])
    ext(tile, f, [[-deep, z1 + rise - 0.1], [0.3, z1 - 0.05], [0.3, z1 + 0.09], [-deep, z1 + rise + 0.06]], u - hw - 0.18, u + hw + 0.18, [3])
    const p = rect(u - hw + 0.18, u + hw - 0.18, z0 + 0.1, z1 - 0.14)
    if (D) { ext(win, f, [[0, z0 + 0.1], [0.07, z0 + 0.1], [0.07, z1 - 0.14], [0, z1 - 0.14]], u - hw + 0.18, u + hw - 0.18, [3]); for (const k of [-1, 0, 1]) ext(wall, f, [[0, z0 + 0.02], [0.14, z0 + 0.02], [0.14, z1 - 0.08], [0, z1 - 0.08]], u + k * (hw - 0.16) - 0.05, u + k * (hw - 0.16) + 0.05, [3]) } else { plane(wall, f, rect(u - hw, u + hw, z0 - 0.3, z1), 0, [p]); plane(win, f, p, 0) }
  }

  // ================================================================================================ the castle
  const log = (t: string) => { if (process.env.TRIS) console.log(t, Object.entries(M).map(([k, p]: [string, Part]) => `${k} ${p.triangles}`).join(' ')) }
  const Z = [[1.9, 4.1], [6.0, 8.3], [10.05, 12.35]] // glass of the three storeys
  const E = (x: number) => side(CASTLE, 'E', x), W = (x: number) => side(CASTLE, 'W', x), S = (y: number) => side(CASTLE, 'S', y), N = (y: number) => side(CASTLE, 'N', y)
  const plinth = (w: Wall, a: number, b: number, z = 1.45) => D ? bx(red, w, a, b, 0, z, 0, 0.13, true, [0]) : flat(red, w, a, b, 0, z, 0.07)
  const cl = 1.35
  /** A wall with its red foot in the same plane, where the map's ground stands above a projecting plinth. */
  const footed = (w: Wall, a: number, b: number, zp: number, z1: number, H: Box4[]) => { face(red, w, a, b, 0, zp, H); face(wall, w, a, b, zp, z1, H) }
  // ---- the long wing
  const wx = 30.8, ex = 49.1, ya = -26.6, yb = 2.8
  {
    const w = E(ex), H: Box4[] = []
    const cs = [-25.3, -22.97, -20.67, -17.3, -15.03, -11.4, -9.17, -6.2, -4.0, -1.0, 1.2]
    cs.forEach((c: number, i: number) => {
      if (i !== 7 && i !== 8) group(w, H, c, 1, cl, 0, Z[0][0], Z[0][1], 'each')
      group(w, H, c, 1, cl, 0, Z[1][0], Z[1][1], 'each'); group(w, H, c, 1, cl, 0, Z[2][0], Z[2][1])
    })
    group(w, H, -5.1, 3, 0.86, 0.2, Z[0][0], Z[0][1], 'one')
    face(wall, w, ya, yb + 0.4, 0, 14.5, H); plinth(w, ya, yb + 0.4)
    frieze(w, ya + 0.1, yb + 0.4, 14.5, 0.95, 1.08, 0.16, red, true); coped(w, ya - 0.05, yb + 0.45, 14.5, 14.72, 15.15)
    face(wall, N(yb + 0.4), 48, ex, 0, 14.5)
    // the corner pier before the north pavilion
    foot([ex, yb + 0.55], [-1, 0], [0, -1], 5.0, { w0: 1.1, w1: 0.6 }); if (D) quoin([ex, yb + 0.5], [-1, 0], [0, -1], 5, 14.5)
    lid(CASTLE, wx, ex, ya, yb + 0.6, 13.4)
    // two little stepped gables with round windows
    for (const y of [-15.96, -4.95]) gable(E(ex + 0.3 - (D ? 0 : 0.06)), y, [[0.55, 18.75], [1.45, 17.35], [2.2, 16.55], [3.1, 15.6]], [[3.1, D ? 14.6 : 14.95]], 0.45, null, (g: Wall, G: Holes) => oculus(g, G, y, 15.85, 0.36, 0.3))
  }
  {
    const w = W(wx), H: Box4[] = [], cw = 1.1
    const cs = [-1.37, -3.73, -6.03, -8.34, -11.06, -13.25, -15.44, -18.42, -21.13, -23.85]
    cs.forEach((c: number, i: number) => {
      if (i !== 3) group(w, H, c, 1, cw, 0, Z[0][0], Z[0][1], 'each')
      group(w, H, c, 1, cw, 0, Z[1][0], Z[1][1], 'each'); group(w, H, c, 1, cw, 0, Z[2][0], Z[2][1], i < 3 ? 'each' : '')
    })
    face(wall, w, ya, -16.5, 0, 13.4, H.filter((h: Box4) => h[0] > 16.5)); face(wall, w, -16.5, 3.4, 0, 13.4, H.filter((h: Box4) => h[0] < 16.5)); plinth(w, ya, 3.2)
    bx(red, w, ya, -16.7, 13.25, 13.6, -0.4, 0.2); coped(w, ya, -16.7, 13.6, 14.4, 14.9)
    if (D) bx(metal, w, -16.6, 1.2, 13.36, 13.56, -0.2, 0.42) // gutter
    // the stepped gable with its triple light
    gable(w, -3.5, [[0.75, 19.6], [1.55, 18.4], [2.45, 17.5], [3.35, 16.65], [4.2, 15.7], [5.0, 14.8]], [[5.0, 13.4]], 0.45, null, (g: Wall, G: Holes) => {
      const c = -3.5 * g.s, o: XY[] = [[c - 1.5, 14.95], [c + 1.5, 14.95], ...arc(c + 0.95, 0.55, 16.2, 16.75, D ? 4 : 2).filter((p: XY) => p[0] > c + 0.72), ...arc(c, 0.72, 16.75, 17.5, D ? 6 : 3), ...arc(c - 0.95, 0.55, 16.2, 16.75, D ? 4 : 2).filter((p: XY) => p[0] < c - 0.72)]
      surround(g, G, o, [arched(c, 0.4, 15.1, 16.75, 17.17, D ? 5 : 2), arched(c - 0.95, 0.3, 15.1, 16.1, 16.4, D ? 4 : 2), arched(c + 0.95, 0.3, 15.1, 16.1, 16.4, D ? 4 : 2)])
      sill(red, g.f, c - 1.6, c + 1.6, 15.02); bars(metal, g.f, [c - 0.4, c + 0.4, 15.1, 16.75], [], [0.6, 1], 0.07)
    }, 0.06)
    // the roof behind it: a steep tiled slope to the west, a low metal storey with a window band to the east
    const e0 = 30.4, z0 = 13.5, xr = 36.5, zr = 21.6, xm = 39.8, zm = 17.7, xe = 47.7, ze = 17.25, ys = -16.5, yn = 2.7, apex: V3 = [xr, 4.9, zr]
    const T: V3 = [30, -7, 400], t1 = P(TOWER, -3.4, -3.4), e1: V3 = [e0, yn, z0], e2: V3 = [t1[0] - 0.2, t1[1] + 0.1, z0]
    facing(tile, [[e0, ys, z0], e1, apex, [xr, ys, zr]], T); facing(tile, [e1, e2, apex], [0, 40, 200])
    facing(tile, [[e0, ys, z0], e1, [wx + 0.05, yn, z0], [wx + 0.05, ys, z0]], [30, -7, 0]) // the soffit
    facing(tile, [[e0, ys, z0], [wx + 0.05, ys, z0], [wx + 0.05, ys, z0 + 0.6]], [30, -99, 14])
    facing(tile, [[xr, ys, zr], apex, [xm, 4.9, zm], [xm, ys, zm]], [60, -7, 400])
    facing(metal, [[xm, ys, zm], [xm, yn, zm], [xe, yn, ze], [xe, ys, ze]], [44, -7, 400])
    facing(metal, [[xe, ys, 14.4], [xe, yn, 14.4], [xe, yn, ze], [xe, ys, ze]], [99, -7, 15])
    facing(metal, [[xe - 0.1, ys, 14.62], [ex, ys, 14.62], [ex, yb + 0.45, 14.62], [xe - 0.1, yb + 0.45, 14.62]], [48, 0, 99]) // gutter behind the parapet
    lid(CASTLE, 38.4, 40.6, yn - 0.1, 7, 17.66, metal) // the corner between tower and pavilion
    for (const [y0, y1] of [[-15.6, -10.8], [-10.2, -5.6], [-4.4, 2.2]]) { // the window band
      const f = E(xe)
      flat(win, f, y0, y1, 15.35, 16.85, 0.07)
      if (D) { const n = Math.round((y1 - y0) / 1.15); for (let i = 0; i <= n; i++) bx(metal, f, y0 + ((y1 - y0) * i) / n - 0.06, y0 + ((y1 - y0) * i) / n + 0.06, 15.3, 16.9, 0, 0.16, true); bx(metal, f, y0 - 0.1, y1 + 0.1, 16.85, 17.0, 0, 0.2, true) }
    }
    if (D) { bx(metal, E(xe), ys, yn, ze - 0.12, ze + 0.06, -0.3, 0.3); for (let x = xm + 0.5; x < xe - 0.2; x += 1.5) { const z = zm + ((ze - zm) * (x - xm)) / (xe - xm); blk(metal, CASTLE, x - 0.04, x + 0.04, ys, yn, z - 0.05, z + 0.09, 't') } } // standing seams
    for (const y of [-11.5, -14.92]) shed(W(31.35).f, -y, 0.98, 14.65, 15.7, 3.0, 1.35)
    if (D) { rod(tile, [xr, ys, zr], [xr, 4.5, zr], 0.26); rod(tile, [e0 + 0.1, yn, z0 + 0.1], [xr, 4.8, zr], 0.22) }
    // the firewall between the two roofs
    {
      const p: V3[] = [[e0 + 0.35, 0, 13.4], [ex - 0.35, 0, 13.4], [ex - 0.35, 0, 15.1], [ex - 1.2, 0, 17.65], [40.1, 0, 18.05], [xr, 0, 22.25], [e0 + 0.35, 0, 14.0]], q = (y: number) => p.map(([x, , z]: V3): V3 => [x, y, z])
      facing(wall, q(ys - 0.22), [38, -99, 16]); facing(wall, q(ys + 0.16), [38, 99, 16])
      for (let i = 1; i < 7; i++) { const a = q(ys - 0.22), b = q(ys + 0.16), j = (i + 1) % 7; facing(metal, [a[i], a[j], b[j], b[i]], [(p[i][0] + p[j][0]) / 2 + (i < 3 ? 99 : i === 6 ? -99 : 0), ys, 200]) }
      if (D) for (let i = 3; i < 6; i++) { const a = p[i], b = p[i + 1]; rod(metal, [a[0], ys - 0.03, a[2]], [b[0], ys - 0.03, b[2]], 0.5) }
    }
    // the lower roof towards the great gable
    facing(tile, [[37, ys, 18.25], [37, ya, 18.25], [49, ya, 14.62], [49, ys, 14.62]], [44, -20, 400]); facing(tile, [[37, ys, 18.25], [37, ya, 18.25], [34, ya, 14.4], [34, ys, 14.4]], [20, -20, 400])
    facing(metal, [[31, ys, 14.35], [31, ya, 14.35], [34.05, ya, 14.35], [34.05, ys, 14.35]], [32, -20, 99])
    shed(W(34.1).f, 21.1, 1.2, 14.95, 15.95, 1.8, 0.75)
  }

  log('before the great gabled bay')
  // ---- the great gabled bay across the building
  const gx0 = 28.15, gx1 = 51.85, gs = -36.4, gn = -26.6, gc = -31.5
  for (const k of ['E', 'W'] as const) {
    const w = k === 'E' ? E(gx1) : W(gx0), H: Box4[] = []
    wide(w, H, gc, 2.1, 1.75, 3.75, 4.5, [0.345, 0.655], [0.72], { bt: 0.2 })
    group(w, H, gc, 3, 1.25, 0.2, 6.05, 8.6, 'one'); group(w, H, gc, 3, 1.25, 0.2, 10.15, 12.75, 'one')
    face(wall, w, gs, gn, 0, 14.2, H); plinth(w, gs, gn)
    bx(red, w, gs - 0.1, gn + 0.1, 14.2, 14.42, -0.2, 0.17)
    // the field: arched panels rising in steps between little pendants
    const col: [number, number, number][] = [[2.72, 3.4, 20.35], [1.78, 2.55, 21.4], [0.84, 1.62, 22.5]], fr: XY[] = [[3.4, 14.42]], n = D ? 4 : 2
    for (const [a, b, z] of col) fr.push(...arc((a + b) / 2, (b - a) / 2, z - (b - a) / 2, z, n, D ? 6 : 3), ...(D ? [[a, z - (b - a) / 2 - 0.35] as XY, [a - 0.16, z - (b - a) / 2 - 0.35] as XY] : []))
    const top = arc(0, 0.62, 23.55, 24.17, n).slice(0, n + 1)
    const right = [...fr, ...top], fl: XY[] = [...right, ...right.slice(0, -1).reverse().map(([u, z]: XY): XY => [-u, z])]
    gable(w, gc, [[0.68, 25.75], [1.65, 24.65], [2.58, 23.55], [3.5, 22.45], [4.45, 21.43], [5.42, 20.4]], [[4.98, 14.42], [4.98, 17.0], [5.42, 17.5]], 0.6, fl.map(([u, z]: XY): XY => [u, z]), (g: Wall, G: Holes) => {
      for (const s of [-1, 1]) { lights(g, G, [gc + s * 0.85, gc + s * 1.98], 0.39, 14.75, 16.15); lights(g, G, [gc + s * 0.85, gc + s * 1.98], 0.39, 18.35, 19.4) }
      // the quatrefoil
      const c = gc * g.s, z = 21.1, q = rect(c - 0.6, c + 0.6, z - 0.62, z + 0.62)
      if (!D) plane(red, g.f, q, 0.07)
      else {
        const leaf: XY[] = Array.from({ length: 16 }, (_: unknown, i: number): XY => { const t = (2 * Math.PI * (i + 0.5)) / 16, r = 0.27 + 0.13 * Math.abs(Math.cos(2 * t)); return [c + r * Math.cos(t), z + r * Math.sin(t)] })
        surround(g, G, q, [leaf]); for (const [u, v] of [[-0.6, 0], [0.6, 0]]) ext(red, g.f, [[0, z - 0.17], [0.12, z - 0.17], [0.12, z + 0.17], [0, z + 0.17]], c + u - 0.14 + v, c + u + 0.14, [3])
      }
    }, 0, true)
    const ax: XY = k === 'E' ? [-1, 0] : [1, 0], x = k === 'E' ? gx1 : gx0
    foot([x, gn], ax, [0, -1], 5.0); quoin([x, gn], ax, [0, -1], 5.0, 14.2)
    if (k === 'E') { // the narrow return towards the long wing
      const R: Box4[] = [], r = N(gn); wide(r, R, 50.5, 0.38, 1.7, 3.3, 3.68, [], [0.6]); group(r, R, 50.5, 1, 0.75, 0, Z[1][0], Z[1][1], 'each', { t: 0.2 }); group(r, R, 50.5, 1, 0.75, 0, Z[2][0], Z[2][1], '', { t: 0.2 })
      footed(r, ex, gx1, 1.45, 14.6, R)
    } else face(wall, N(gn), gx0, wx, 0, 14.6)
    // the southern returns
    const r = S(gs), R: Box4[] = []
    if (k === 'E') { group(r, R, 47.2, 1, 1.1, 0, Z[1][0], Z[1][1], 'each'); group(r, R, 47.2, 1, 1.1, 0, Z[2][0], Z[2][1]); lights(r, R, [46.65, 47.75], 0.39, 14.9, 16.3); for (const c of [45.1, 47.4]) wide(r, R, c, 0.62, 1.9, 3.3, 3.9, [0.5], [0.6], { bt: 0.1 }); footed(r, 42.3, gx1, 1.45, 18.4, R) }
    else face(wall, r, gx0, 31.4, 0, 18.4)
  }
  {
    lid(CASTLE, gx0 + 0.5, gx1 - 0.5, gs, gn, 19.2)
    // upper side walls above the lower roofs, their friezes and the roof
    face(wall, N(gn), gx0 + 0.4, gx1 - 0.4, 14.2, 19.3); face(wall, S(gs), 31.2, 42.5, 14.2, 19.3); for (const [a, b] of [[gx0 + 0.4, 31.3], [42.3, gx1 - 0.4]]) face(wall, S(gs), a, b, 18.4, 19.3)
    for (const w of [N(gn), S(gs)]) { frieze(w, 42.4, gx1 - 0.55, 19.05, 0.95, 1.1, 0.15); bx(red, w, gx0 + 0.55, 42.4, 18.45, 19.05, 0, 0.15, true); bx(red, w, gx0 + 0.5, gx1 - 0.5, 19.05, 19.3, -0.2, 0.3); if (D) bx(metal, w, gx0 + 0.62, gx1 - 0.62, 19.3, 19.45, 0.05, 0.52) }
    roof(tile, CASTLE, gx0 + 0.55, gx1 - 0.55, gs - 0.42, gn + 0.42, 19.5, [gx0 + 0.55, gc], [gx1 - 0.55, gc], 24.95, 'x')
    if (D) {
      rod(tile, [gx0 + 0.6, gc, 24.95], [gx1 - 0.6, gc, 24.95], 0.26)
      // a dormer with two red arches in the north eaves, two skylights
      const f = N(gn + 0.1), H: Box4[] = []
      ext(wall, f.f, [[-2.2, 18.9], [0, 18.9], [0, 21.05], [-2.2, 22.15]], -46.6, -44.4, [0, 2, 3]); lights({ f: f.f, s: -1 }, H, [44.98, 46.02], 0.33, 19.4, 20.1, { t: 0.2 })
      ext(metal, f.f, [[-3.4, 22.75], [0.4, 20.95], [0.4, 21.08], [-3.4, 22.9]], -46.85, -44.15, [3])
    }
  }
  log('before the two corner oriels')
  // ---- the two corner oriels under twin steep roofs
  for (const m of [1, -1]) {
    const c: XY = m > 0 ? [gx1, gs] : [gx0, gs], q = (a: number, b: number): XY => [c[0] + m * a, c[1] + b]
    const rg = (k: number, o = 0): XY[] => { const r: XY[] = [q(-2.15 * k - o, 0.3), q(-2.15 * k - o, -1.2 * k - o), q(-0.75 * k - o * 0.4, -1.2 * k - o), q(1.35 * k + o, 1.1 * k + o * 0.4), q(1.35 * k + o, 2.5 * k + o), q(-0.3, 2.5 * k + o)]; return m > 0 ? r : r.reverse() }
    const foot0: XY[] = [q(-1.75, 0.3), q(-1.75, -0.95), q(-0.45, -1.35), q(1.2, 0.5), q(0.95, 1.9), q(-0.3, 1.9)], foot1: XY[] = [q(-0.75, 0.2), q(-0.75, -0.3), q(-0.45, -0.62), q(0.55, 0.42), q(0.35, 0.95), q(-0.2, 0.95)]
    loft(red, m > 0 ? foot0 : foot0.reverse(), 0, m > 0 ? foot1 : foot1.reverse(), 5.15)
    if (D) { loft(red, rg(0.38), 4.95, rg(0.74, 0.05), 5.75, 'b'); loft(red, rg(0.74, 0.05), 5.75, rg(0.74, 0.05), 5.95, 't') } else loft(red, rg(0.38), 4.95, rg(0.72), 5.95)
    loft(red, rg(0.72), 5.95, rg(0.72), 8.75)
    if (D) { loft(red, rg(0.72), 8.75, rg(1, 0.12), 9.35); loft(red, rg(1, 0.12), 9.35, rg(1, 0.12), 9.65, 't') } else loft(red, rg(0.72), 8.75, rg(1), 9.65)
    loft(red, rg(1), 9.65, rg(1), 14.15); if (D) loft(red, rg(1, 0.1), 13.05, rg(1, 0.1), 13.2, 'tb')
    // windows of the three free sides, on both levels
    for (const [k, z0, z1, hw] of [[1, 10.2, 12.45, 0.42], [0.72, 6.35, 8.4, 0.34]] as [number, number, number, number][]) {
      const r = rg(k), ed: [XY, XY, number][] = m > 0 ? [[r[1], r[2], hw * 0.62], [r[2], r[3], hw * 1.35], [r[3], r[4], hw * 0.62]] : [[r[1], r[2], hw * 0.62], [r[2], r[3], hw * 1.35], [r[3], r[4], hw * 0.62]]
      for (const [a, b, h] of ed) {
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]), f: Face = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l }
        if (D) { plane(win, f, rect(-h, h, z0, z1), 0.05); for (const s of [-1, 1]) ext(red, f, [[0, z0 - 0.1], [0.13, z0 - 0.1], [0.13, z1 + 0.12], [0, z1 + 0.12]], s * (h + 0.06) - 0.08, s * (h + 0.06) + 0.08, [3]); ext(red, f, [[0, z0 - 0.12], [0.17, z0 - 0.12], [0, z0 + 0.02]], -h - 0.2, h + 0.2, [2]); poly(metal, rect(-0.035, 0.035, z0, z1).map((p: XY) => at(f, p[0], p[1], 0.11))) }
        else plane(win, f, rect(-h, h, z0, z1), 0.07)
      }
    }
    // the roofs: one spire over each half, the gable's pier between them
    const o = 0.26, z = 14.15, half = q(0.34, -0.12)
    for (const [b, tip] of [[[q(-0.35, 0.05), half, q(1.35 + o, 1.1 + o * 0.4), q(1.35 + o, 2.5 + o), q(-0.35, 2.5 + o)], q(0.55, 1.5)], [[q(-0.05, 0.35), q(-2.15 - o, 0.35), q(-2.15 - o, -1.2 - o), q(-0.75 - o * 0.4, -1.2 - o), half], q(-1.15, -0.45)]] as [XY[], XY][]) {
      const g = b.map((p: XY) => up3(p, z)), mid = b.map((p: XY): V3 => [p[0] + (tip[0] - p[0]) * 0.52, p[1] + (tip[1] - p[1]) * 0.52, z + 1.2]), t: V3 = up3(tip, 17.15)
      for (let i = 0; i < g.length; i++) { const j = (i + 1) % g.length, out: V3 = [(g[i][0] + g[j][0]) * 5 - tip[0] * 9, (g[i][1] + g[j][1]) * 5 - tip[1] * 9, 60]; facing(tile, [g[i], g[j], mid[j], mid[i]], out); facing(tile, [mid[i], mid[j], t], out) }
      facing(tile, g, [tip[0], tip[1], 0])
      if (D) { blk(tile, { x: tip[0], y: tip[1], deg: 0 }, -0.09, 0.09, -0.09, 0.09, 16.85, 17.35, 't'); blk(red, { x: tip[0], y: tip[1], deg: 45 }, -0.15, 0.15, -0.15, 0.15, 17.3, 17.6) }
    }
  }
  log('before the recessed link')
  // ---- the recessed link with its glass box
  {
    const x0 = 31.2, x1 = 42.4, y0 = -42.6, y1 = gs
    for (const k of ['E', 'W'] as const) {
      const w = k === 'E' ? E(x1) : W(x0), H: Box4[] = [], cs = k === 'E' ? [-41.1, -38.6] : [-41.0, -38.3]
      for (const c of cs) { group(w, H, c, 1, 1.3, 0, Z[1][0], Z[1][1], 'each'); group(w, H, c, 1, 1.3, 0, Z[2][0], Z[2][1]) }
      if (k === 'E') for (const c of cs) wide(w, H, c, 0.68, 2.05, 3.45, 4.05, [0.5], [0.62], { bt: 0.1 })
      else { group(w, H, -38.3, 1, 1.25, 0, Z[0][0], Z[0][1], 'each'); group(w, H, -41, 1, 1.1, 0, 2.12, 3.95, 'each') }
      footed(w, y0 - 0.3, y1, 1.55, 13.35, H)
      if (D) bx(red, w, y0 - 0.2, y1, 13.3, 13.62, -0.3, 0.2); bx(metal, w, y0 - 0.2, y1, D ? 13.62 : 13.3, 14.5, -0.4, 0.1)
    }
    facing(metal, [[x0, y0 - 0.5, 14.45], [x1, y0 - 0.5, 14.45], [x1, y1, 14.45], [x0, y1, 14.45]], [36, -40, 99])
    lid(CASTLE, x0, x1, y0 - 0.3, y1, 13.35)
    const b: [number, number, number, number] = [31.75, 41.4, -42.7, -36.9]
    blk(metal, CASTLE, ...b, 14.4, 19.05)
    for (const [w, p, q] of [[W(b[0]), b[2], b[3]], [E(b[1]), b[2], b[3]], [S(b[2]), b[0], b[1]]] as [Wall, number, number][]) {
      flat(win, w, p + 0.2, q - 0.2, 14.75, 18.7, 0.07)
      if (D) { const n = Math.round((q - p) / 1.35); for (let i = 1; i < n; i++) bx(metal, w, p + ((q - p) * i) / n - 0.05, p + ((q - p) * i) / n + 0.05, 14.7, 18.75, 0, 0.16, true); for (const z of [15.7, 16.7, 17.7]) bx(metal, w, p + 0.1, q - 0.1, z - 0.04, z + 0.04, 0, 0.13, true) }
    }
  }
  log('before the south wing')
  // ---- the south wing
  {
    const x0 = 30.75, x1 = 48.9, y0 = -57.1, y1 = -42.6, cs = [-45.95, -49.95, -54.05], gp: XY[] = [[-44.95, -46.6], [-49.1, -50.75], [-53.2, -54.8]]
    for (const k of ['E', 'W'] as const) {
      const w = k === 'E' ? E(x1) : W(x0), H: Box4[] = []
      for (const c of cs) { group(w, H, c, 1, 1.35, 0, Z[1][0], Z[1][1], 'each'); group(w, H, c, 1, 1.35, 0, Z[2][0], Z[2][1]) }
      for (const [a, b] of gp) for (const c of [a, b]) group(w, H, c, 1, 1.1, 0, 2.0, Z[0][1], 'each', { t: 0.2 })
      footed(w, y0, y1, 1.85, 13.9, H)
      frieze(w, y0, y1, 13.9, 0.95, 1.08, 0.16, red, true); crenel(w, y0 - 0.3, y1 + 0.3, 13.9, 14.6, 15.5)
      gable(k === 'E' ? E(x1 + (D ? 0.44 : 0.31)) : W(x0 - (D ? 0.44 : 0.31)), -50, [[0.72, 19.2], [1.6, 17.85], [2.5, 16.8]], [[2.5, D ? 14.55 : 15.2]], 0.5, null, (g: Wall, G: Holes) => slit(g, G, -50, D ? 14.85 : 15.6, 16.5, 0.2, 0.2), 0, k === 'E')
      const ax: XY = k === 'E' ? [-1, 0] : [1, 0], x = k === 'E' ? x1 : x0
      for (const [y, b] of [[y0, [0, 1]], [y1, [0, -1]]] as [number, XY][]) { foot([x, y], ax, b, 5.2); quoin([x, y], ax, b, 5.2, 13.9) }
      const a = k === 'E' ? 44.5 : 31.1, b = k === 'E' ? 48.6 : 35 // the little roofs behind the side gables
      roof(tile, CASTLE, a, b, -52.3, -47.7, 15.6, [a, -50], [b, -50], 18.3, 'x')
    }
    const w = S(y0), H: Box4[] = []
    for (const c of [34.35, 45.5]) { for (const i of [1, 2]) for (const s of [-1, 1]) group(w, H, c + s * 0.98, 1, 1.12, 0, Z[i][0], Z[i][1], i === 1 ? 'each' : ''); for (const s of [-1, 1]) group(w, H, c + s * 0.98, 1, 1.12, 0, 2.0, Z[0][1], 'each', { t: 0.2 }) }
    footed(w, x0, x1, 1.85, 13.9, H)
    for (const [a, b] of [[x0 - 0.3, 36.95], [43.05, x1 + 0.3]]) { frieze(w, Math.max(a, x0), Math.min(b, x1), 13.9, 0.95, 1.08, 0.16, red, true); crenel(w, a, b, 13.9, 14.6, 15.5) }
    face(wall, N(y1), x0, x1, 0, 13.9); bx(red, N(y1), x0 - 0.3, x1 + 0.3, 13.9, 15.1, -0.35, 0.3)
    // the entrance bay
    const yv = -57.9, v = S(yv), G: Box4[] = [] // 0.25 m short, for the glass bridge that docks here
    wide(v, G, 40, 1.65, 2.05, 3.2, 3.95, [0.345, 0.655], [0.75], { bt: 0.18 })
    group(v, G, 40, 3, 0.86, 0.2, Z[1][0], Z[1][1], 'one', { row: 7.55 }); group(v, G, 40, 3, 0.86, 0.2, Z[2][0], Z[2][1], '', { row: 11.55 })
    face(wall, v, 37, 43, 0, 13.6, G); face(wall, W(37), yv, y0, 0, 13.6); face(wall, E(43), yv, y0, 0, 13.6); lid(CASTLE, 37, 43, yv, y0, 13.6)
    gable(v, 40, [[0.68, 19.75], [1.45, 18.55], [2.2, 17.55], [3.0, 16.55]], [[3.0, 13.6]], 0.55, null, (g: Wall, I: Holes) => group(g, I, 40, 2, 0.68, 0.24, 14.35, 15.85), 0, true)
    for (const [x, a] of [[37, [1, 0]], [43, [-1, 0]]] as [number, XY][]) { foot([x, yv], a, [0, 1], 4.9, { out: 0.3, w0: 1.15, w1: 0.6 }); quoin([x, yv], a, [0, 1], 4.9, 13.5) }
    // roofs: a hip behind the parapets, the entrance gable's own ridge
    roof(tile, CASTLE, x0 + 0.3, x1 - 0.3, y0 + 0.3, y1 - 0.3, 14.95, [38.4, -49.8], [42.2, -49.8], 21.35, 'x', tile, 0.5); lid(CASTLE, x0, x1, y0, y1, 13.8)
    roof(tile, CASTLE, 37.4, 42.6, yv + 0.5, -50.5, 15.9, [40, yv + 0.5], [40, -50.5], 18.75, 'y')
    if (D) { rod(tile, [38.4, -49.8, 21.35], [42.2, -49.8, 21.35], 0.26); for (const [x, y, r] of [[x0 + 0.5, y0 + 0.5, 38.4], [x1 - 0.5, y0 + 0.5, 42.2], [x1 - 0.5, y1 - 0.4, 42.2], [x0 + 0.5, y1 - 0.4, 38.4]]) rod(tile, [x, y, 15.0], [r, -49.8, 21.35], 0.22) }
    // the painted line under the eastern windows
    { const a = 43.35, b = 48.05; if (D) flat(stone, w, a, b, 4.86, 5.68, 0.07); if (D) { rim(stone, w.f, rect(a, b, 4.86, 5.68), 0, 0.07); write(tile, w.f, 'Auch kleine Wunden', a + 0.55, 5.32, 3.6, 0.26, 0.055, 0.06, 0.07); write(tile, w.f, 'halte verbunden', a + 0.75, 4.98, 3.0, 0.26, 0.055, 0.06, 0.07) } }
  }

  log('before the north pavilion')
  // ---- the north pavilion
  {
    const x0 = 40.2, x1 = 48.25, y0 = yb, y1 = 9.7, cy = 6.45
    const w = E(x1), H: Box4[] = [], n = N(y1), G: Box4[] = []
    for (const [q, K, c, d] of [[w, H, cy, 0.95], [n, G, 45.05, 0.98]] as [Wall, Box4[], number, number][]) {
      for (const s of [-1, 1]) for (const i of [0, 1, 2]) group(q, K, c + s * d, 1, 1.2, 0, Z[i][0], Z[i][1], 'each', { t: 0.2 })
      group(q, K, c, 3, 0.92, 0.2, 14.0, 16.3, 'one')
    }
    face(wall, w, y0, y1, 0, 18.7, H); face(wall, n, x0, x1, 0, 18.7, G); plinth(w, y0, y1); plinth(n, 41, x1)
    frieze(w, y0, y1, 18.45, 0.95, 1.05); bx(red, w, y0 - 0.1, y1 + 0.15, 18.45, 18.85, -0.3, 0.32)
    const lv: XY[] = [[0.6, 24.3], [1.25, 23.35], [1.9, 22.45], [2.6, 21.5], [3.25, 20.4]]
    face(wall, S(y0), x0, x1, 13.4, 18.7); face(wall, W(x0), y0, y1, 13.4, 18.6); lid(CASTLE, x0, x1, y0, y1, 18.6)
    gable(n, 45, lv, [[3.25, 18.7]], 0.5, null, (g: Wall, I: Holes) => { oculus(g, I, 45, 19.75, 0.5); slit(g, I, 45, 21.15, 22.2, 0.14, 0.18) })
    gable(S(y0), 45, lv, [[3.25, 18.7]], 0.5, null, (g: Wall, I: Holes) => { oculus(g, I, 45, 19.75, 0.5); slit(g, I, 45, 21.15, 22.2, 0.14, 0.18) })
    foot([x1, y1], [-1, 0], [0, -1], 5.0, { w0: 1.35, w1: 0.7 }); quoin([x1, y1], [-1, 0], [0, -1], 5, 18.7); if (D) quoin([x1, y0], [-1, 0], [0, 1], 15.4, 18.45)
    roof(tile, CASTLE, 41.4, x1 + 0.42, y0 + 0.45, y1 - 0.45, 18.95, [45, y0 + 0.45], [45, y1 - 0.45], 23.4, 'y')
    roof(tile, CASTLE, x0 - 0.5, 45, y0 + 0.75, y1 - 0.75, 19.6, [x0 - 0.5, 6.2], [45, 6.2], 23.3, 'x')
    if (D) rod(tile, [45, y0 + 0.5, 23.4], [45, y1 - 0.5, 23.4], 0.24)
  }

  // ================================================================================================ the tower
  {
    const L = TOWER, h = 3.4, q = 3.92, H: Record<string, Box4[]> = { E: [], N: [], W: [], S: [] }
    const T = (k: 'E' | 'N' | 'W' | 'S', d: number) => side(L, k, k === 'W' || k === 'S' ? -d : d)
    for (const k of ['E', 'N', 'W', 'S'] as const) {
      const w = T(k, h), u = T(k, q), U: Box4[] = [], up = k === 'E' || k === 'W'
      const free = k === 'N' || k === 'W', z0 = free ? 0 : 13
      if (k !== 'S') lights(w, H[k], [-0.62, 0.62], 0.45, 16.85, 18.75)
      for (const c of [-1.95, 0, 1.95]) slit(w, H[k], c, 21.85, 23.5, 0.18, 0.26)
      if (k === 'N') { wide(w, H.N, 0, 0.8, 7.75, 9.45, 9.95, [0.5], [0.62], { t: 0.3 }); wide(w, H.N, 0, 0.8, 3.9, 5.4, 5.9, [0.5], [0.62], { t: 0.3 }); wide(w, H.N, 0, 0.78, 0.75, 2.35, 2.75, [0.33, 0.67], [0.72], { t: 0.34, bar: metal, bt: 0.09 }) }
      if (k === 'W') { wide(w, H.W, 0, 0.85, 0.75, 2.4, 2.85, [0.33, 0.67], [0.72], { t: 0.3, bar: metal, bt: 0.09 }); wide(w, H.W, 0, 0.78, 4.4, 5.9, 6.4, [0.5], [0.6], { t: 0.22 }) }
      face(wall, w, -h, h, z0, 24.4, H[k])
      for (const c of up ? [-1.45, 0, 1.45] : [-0.72, 0.72]) slit(u, U, c, 25.5, 26.75, 0.17, 0.24)
      face(wall, u, -q, q, 24.35, 28.5, U)
      // machicolation: arches on corbels carry the upper storey
      if (D) {
        const n = 7, p = (2 * q) / n
        for (let i = 0; i <= n; i++) { const c = Math.max(-h + 0.1, Math.min(h - 0.1, -q + p * i)), f = w.f; if (i === 0 || i === n) continue; ext(red, f, [[0, 22.75], [0.12, 22.9], [q - h + 0.06, 24.05], [q - h + 0.06, 24.2], [0, 24.2]], c - 0.17, c + 0.17, [4]) }
        const f = u.f, e: XY[] = [[-q, 24.0]]
        for (let i = 0; i < n; i++) { const c = -q + p * (i + 0.5), r = p / 2 - 0.17; for (let j = 0; j <= 4; j += j % 4 ? 2 : j ? 4 : 1) e.push([c - r * Math.cos((Math.PI * j) / 4), 24.0 + r * 0.8 * Math.sin((Math.PI * j) / 4)]) }
        e.push([q, 24.0]); plane(red, f, [...e, [q, 24.62], [-q, 24.62]], 0.08)
        for (let i = 0; i + 1 < e.length; i++) poly(red, [at(f, ...e[i], h - q), at(f, ...e[i + 1], h - q), at(f, ...e[i + 1], 0.08), at(f, ...e[i], 0.08)])
        poly(red, [at(f, -q, 24.62, 0.08), at(f, q, 24.62, 0.08), at(f, q, 24.62, 0), at(f, -q, 24.62, 0)])
      }
      bx(red, u, -q - 0.12, q + 0.12, 28.45, 28.85, -0.3, 0.14)
    }
    if (!D) { loft(red, ring4(L, -h - 0.02, h + 0.02, -h - 0.02, h + 0.02), 23.55, ring4(L, -q - 0.08, q + 0.08, -q - 0.08, q + 0.08), 24.25); loft(red, ring4(L, -q - 0.08, q + 0.08, -q - 0.08, q + 0.08), 24.25, ring4(L, -q - 0.08, q + 0.08, -q - 0.08, q + 0.08), 24.6, 't') }
    if (D) for (const [x, y] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { // corner corbels
      const k = (o: number): XY[] => { const a = [x * (h - 0.2), x * o].sort((p: number, r: number) => p - r), b = [y * (h - 0.2), y * o].sort((p: number, r: number) => p - r); return ring4(L, a[0], a[1], b[0], b[1]) }
      loft(red, k(h + 0.09), 23, k(q + 0.09), 24.05); loft(red, k(q + 0.09), 24.05, k(q + 0.09), 24.63, 't')
    }
    lid(L, -h, h, -h, h, 24.4); lid(L, -q, q, -q, q, 28.5)
    const dir = (x: number, y: number): XY => { const a = P(L, x, y); return [a[0] - L.x, a[1] - L.y] }
    for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
      const a = dir(-sx, 0), b = dir(0, -sy), hi = sy < 0
      quoin(P(L, sx * h, sy * h), a, b, hi ? 13 : 6.6, 23.95); quoin(P(L, sx * q, sy * q), a, b, 24.6, 28.45)
      if (!hi) foot(P(L, sx * h, sy * h), a, b, 6.7, { out: 0.6, w0: 2.25, w1: 1.45 })
      // a corner turret on its corbel
      const o: Loc = { x: P(L, sx * 3.72, sy * 3.72)[0], y: P(L, sx * 3.72, sy * 3.72)[1], deg: L.deg + 22.5 }, oct = (r: number): XY[] => Array.from({ length: 8 }, (_: unknown, i: number): XY => P(o, r * Math.cos(rad(45 * i)), r * Math.sin(rad(45 * i))))
      if (!D) { loft(red, oct(0.72), 25.3, oct(1.1), 26.6, 'b'); loft(red, oct(1.1), 26.6, oct(1.3), 30.25) } else {
      loft(red, oct(0.72), 25.2, oct(0.78), 25.7, 'b'); loft(red, oct(0.78), 25.7, oct(1.14), 26.6)
      loft(red, oct(1.14), 26.6, oct(1.18), 28.65); loft(red, oct(1.18), 28.65, oct(1.04), 28.85); loft(red, oct(1.04), 28.85, oct(1.04), 30.3) }
      if (D) loft(metal, oct(1.4), 30.22, oct(1.4), 30.42, 'b')
      const e = oct(1.4), g = oct(1.02)
      if (!D) { const u = oct(1.3); for (let i = 0; i < 8; i++) poly(metal, [up3(u[i], 30.25), up3(u[(i + 1) % 8], 30.25), [o.x, o.y, 33.1]]) }
      else for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; poly(metal, [up3(e[i], 30.42), up3(e[j], 30.42), up3(g[j], 30.85), up3(g[i], 30.85)]); poly(metal, [up3(g[i], 30.85), up3(g[j], 30.85), [o.x, o.y, 33.1]]) }
      if (D) blk(metal, o, -0.05, 0.05, -0.05, 0.05, 32.9, 33.35, 't')
      const r = oct(1.04)
      for (let i = 0; i < 8; i++) { // little lights on the free sides
        const A = r[i], B = r[(i + 1) % 8], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, l = Math.hypot(B[0] - A[0], B[1] - A[1]), f: Face = { x: mx, y: my, nx: (B[1] - A[1]) / l, ny: -(B[0] - A[0]) / l }
        if (f.nx * (mx - L.x) + f.ny * (my - L.y) < 4.4) continue
        const c = oct(1.14)[i], d = oct(1.14)[(i + 1) % 8]
        if (!D) continue
        plane(win, f, arched(0, 0.17, 29.1, 29.75, 29.92, 2), 0.07)
        
        { const g2: Face = { x: (c[0] + d[0]) / 2, y: (c[1] + d[1]) / 2, nx: f.nx, ny: f.ny }; ext(red, g2, [[-0.45, 25.55], [0.02, 25.55], [0.14, 26.0], [0.14, 26.75], [-0.1, 26.9]], -0.47, -0.22, [4]) }
      }
    }
    // the steep roof, cut to a short ridge
    const e = ring4(L, -4.12, 4.12, -4.12, 4.12), k = ring4(L, -3.55, 3.55, -3.6, 3.6), A = up3(P(L, 0, -0.78), 37.85), B = up3(P(L, 0, 0.78), 37.85)
    loft(metal, e, 28.85, e, 29.02, 'b'); loft(metal, e, 29.02, k, 29.7)
    const v = k.map((p: XY) => up3(p, 29.7)), far = (x: number, y: number): V3 => up3(P(L, x, y), 60)
    facing(metal, [v[0], v[1], A], far(0, -99)); facing(metal, [v[1], v[2], B, A], far(99, 0)); facing(metal, [v[2], v[3], B], far(0, 99)); facing(metal, [v[3], v[0], A, B], far(-99, 0))
    if (D) {
      rod(metal, A, B, 0.2); for (const [p, r] of [[v[0], A], [v[1], A], [v[2], B], [v[3], B]] as [V3, V3][]) rod(metal, p, r, 0.14)
      for (const s of [-1, 1]) { // louvred hatches on the broad slopes
        const z = 34.3, x = 3.55 * (1 - (z - 29.7) / 8.15); blk(metal, L, Math.min(s * (x + 0.16), s * (x - 0.9)), Math.max(s * (x + 0.16), s * (x - 0.9)), -0.42, 0.42, z - 0.1, z + 0.75)
        const w = side(L, s > 0 ? 'E' : 'W', s * (x + 0.16)); for (let i = 0; i < 4; i++) bx(stone, w, -0.34, 0.34, z + 0.03 + i * 0.17, z + 0.11 + i * 0.17, 0, 0.06, true)
      }
    }
    // the box oriel to the north
    {
      const w = T('N', h), d = 0.95, a = -2.2, b = 2.3
      blk(red, L, a, b, h - 0.1, h + d, 11.45, 14.95, ''); loft(red, ring4(L, a + 0.35, b - 0.35, h - 0.1, h + 0.25), 10.65, ring4(L, a - 0.08, b + 0.08, h - 0.1, h + d + 0.08), 11.25, 'b'); blk(red, L, a - 0.08, b + 0.08, h - 0.1, h + d + 0.08, 11.25, 11.5); if (D) blk(red, L, a - 0.05, b + 0.05, h - 0.1, h + d + 0.06, 11.95, 12.1)
      const f = side(L, 'N', h + d)
      for (let i = 0; i < 4; i++) for (const [z0, z1] of [[12.2, 13.45], [13.62, 14.5]]) { const c = 0.05 + (i - 1.5) * 0.92; flat(win, f, c - 0.38, c + 0.38, z0, z1, 0.07); if (D) for (const s of [-1, 1]) bx(red, f, c + s * 0.42 - 0.045, c + s * 0.42 + 0.045, z0 - 0.05, z1 + 0.05, 0, 0.16, true) }
      if (D) for (const z of [12.12, 13.53, 14.58]) bx(red, f, -1.85, 1.95, z - 0.08, z + 0.08, 0, 0.15, true)
      const r = ring4(L, a - 0.25, b + 0.25, h - 0.05, h + d + 0.3).map((p: XY) => up3(p, 14.95)), t0 = up3(P(L, a + 0.35, h), 15.95), t1 = up3(P(L, b - 0.35, h), 15.95), o = far(0, 99)
      facing(tile, [r[3], r[2], t1, t0], o); facing(tile, [r[0], r[3], t0], far(-99, 9)); facing(tile, [r[1], r[2], t1], far(99, 9)); facing(tile, r, up3(P(L, 0, 4), 0)); void w
      const s = T('N', h); if (D) write(wall, s.f, 'Haupt=Kasse', -0.6, 0, 1.2, 0.17, 0.034, 0.06, 0, [1.79, 1.04])
    }
    // the smaller oriel to the west, riding on an arch, with the sundial above
    {
      const d = 0.95, a = -1.42, b = 1.42, w = side(L, 'W', -h - d), H2: Box4[] = []
      group(w, H2, 0, 2, 0.72, 0.2, 7.95, 9.95, '', { row: 9.15, t: 0.3 })
      if (D) face(red, w, a, b, 7.35, 10.9, H2); else face(red, w, a, b, 7.35, 10.9)
      for (const y of [a, b]) face(red, side(L, y < 0 ? 'S' : 'N', y), -h - d, -h, 7.35, 10.9)
      // the apron below: two cheeks and an arch
      const out: XY[] = [[-1.42, 7.35], [-1.42, 5.9], [-1.0, 5.1], ...arc(0, 1.0, 6.0, 6.85, D ? 5 : 3).reverse(), [1.0, 5.1], [1.42, 5.9], [1.42, 7.35]]
      const pl = out.reverse().filter((p: XY, i: number) => !i || Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1]) > 1e-6).reverse()
      plane(red, w.f, pl, 0); for (let i = 0; i < pl.length; i++) { const p = pl[i], r = pl[(i + 1) % pl.length]; if (p[1] > 7.3 && r[1] > 7.3) continue; poly(red, [at(w.f, ...p, 0), at(w.f, ...p, -d), at(w.f, ...r, -d), at(w.f, ...r, 0)]) }
      if (D) bx(red, w, a - 0.08, b + 0.08, 7.3, 7.48, -d, 0.09, true)
      const r = ring4(L, -h - d - 0.25, -h + 0.05, a - 0.25, b + 0.25).map((p: XY) => up3(p, 10.9)), t0 = up3(P(L, -h, a + 0.5), 12.7), t1 = up3(P(L, -h, b - 0.5), 12.7)
      facing(tile, [r[0], r[3], t1, t0], far(-99, 0)); facing(tile, [r[0], r[1], t0], far(-9, -99)); facing(tile, [r[3], r[2], t1], far(-9, 99)); facing(tile, r, up3(P(L, -4, 0), 0))
      const s = T('W', h), n = D ? 18 : 8, c = -0.1, z = 14.75
      const star: XY[] = Array.from({ length: 2 * n }, (_: unknown, i: number): XY => { const t = (Math.PI * i) / n, r2 = i % 2 ? 0.62 : 1.18; return [c + r2 * Math.cos(t), z + r2 * Math.sin(t)] })
      if (D) {
        plane(red, s.f, star, 0.1); rim(red, s.f, star, 0, 0.1)
        const dome = (r1: number, d1: number, r2: number, d2: number) => { for (let i = 0; i < 12; i++) { const p = (r3: number, j: number): XY => [c + r3 * Math.cos((Math.PI * j) / 6), z + r3 * Math.sin((Math.PI * j) / 6)]; poly(red, [at(s.f, ...p(r1, i), d1), at(s.f, ...p(r1, i + 1), d1), at(s.f, ...p(r2, i + 1), d2), at(s.f, ...p(r2, i), d2)]) } }
        dome(0.42, 0.1, 0.34, 0.24); dome(0.34, 0.24, 0.01, 0.3); ext(red, s.f, [[0.2, z - 0.1], [0.38, z - 0.1], [0.3, z + 0.12], [0.2, z + 0.12]], c - 0.04, c + 0.04, [3])
      } else plane(red, s.f, star, 0.07)
      // the scroll with the hours
      const sc = (r3: number, t: number): XY => [c + r3 * Math.sin(t), z + r3 * -Math.cos(t)], m = D ? 8 : 4, t0a = -0.95, o1: XY[] = [], o2: XY[] = []
      for (let i = 0; i <= m; i++) { const t = t0a + (1.9 * i) / m; o1.push(sc(1.95, t)); o2.push(sc(1.4, t)) }
      const sp = [...o1, ...o2.reverse()]; plane(red, s.f, sp, D ? 0.1 : 0.07); if (D) rim(red, s.f, sp, 0, 0.1)
      if (D) [...'2345678'].forEach((g: string, i: number) => { const t = -0.75 + i * 0.25, o0 = sc(1.68, t), pen = new Pen(); glyph(pen, g, 0); for (const l of pen.paths) strip(wall, s.f, l.map(([u, v]: number[]): XY => { const x = (u - 0.3) * 0.26, y = (v - 0.5) * 0.3; return [o0[0] + x * Math.cos(t) - y * Math.sin(t), o0[1] + x * Math.sin(t) + y * Math.cos(t)] }), 0.055, 0.15, 0.15) })
    }
    // the medieval rubble buttress
    { const b = ring4(L, -5.75, -3.3, -3.7, -1.75), t = ring4(L, -3.9, -3.3, -3.55, -1.85); loft(stone, b, 0, t, 6.3, 't') }
  }

  log('before the crenellated stair bay')
  // ---- the crenellated stair bay between tower and long wing
  {
    const L = TOWER, x = -4.25, y0 = -7.7, y1 = -3.35, w = side(L, 'W', x), H: Box4[] = [], c = -5.75
    const base: Box4[] = []
    wide(w, base, c, 0.92, 0.55, 2.6, 3.15, [0.33, 0.67], [0.78], { t: 0.2, back: red, bar: metal, bt: 0.1 })
    wide(w, base, c, 0.95, 4.25, 6.2, 6.85, [0.33, 0.67], [0.5, 1], { t: 0.2, back: red, bt: 0.13 })
    lights(w, H, [c - 0.6, c + 0.6], 0.42, 8.45, 9.75); oculus(w, H, c, 11.15, 0.36, 0.24)
    face(red, w, y0, y1, 0, 7.45, base); face(wall, w, y0, y1, 7.45, 13.3, H); if (D) bx(red, w, y0 - 0.06, y1, 7.42, 7.6, 0, 0.1, true)
    if (D) for (const s of [-1, 0, 1]) { const f = shift(w.f, c * w.s + s * 0.62, 0); ext(stone, f, [[0, 3.68], [0.16, 3.72], [0.16, 3.94], [0, 3.98]], -0.16, 0.16, [3]) }
    const cr = P(L, x, y0), S1 = side(L, 'S', y0)
    face(red, S1, x, x + 1.6, 0, 7.45); face(wall, S1, x, x + 1.6, 7.45, 13.3)
    { const N1 = side(L, 'N', y1); face(red, N1, x, -3.2, 0, 7.45); face(wall, N1, x, -3.2, 7.45, 13.3) }
    const q = (a: number, b: number): XY => { const p = P(L, a, b); return [p[0] - L.x, p[1] - L.y] }
    quoin(cr, q(1, 0), q(0, 1), 7.6, 12); if (D) quoin(P(L, x, y1 + 0.05), q(1, 0), q(0, -1), 7.6, 12.6)
    frieze(w, y0 + 0.9, y1 + 0.08, 13.15, 0.95, 1.1, 0.16, red, true)
    // the parapet; at the corner it is carried out on a corbel
    crenel(w, y0 + 1.0, y1 + 0.08, 13.1, 14.35, 15.1); const a = 0.62
    loft(red, ring4(L, x - 0.1, x + 1.2, y0 - 0.1, y0 + 1.2), 11.3, ring4(L, x - a, x + 1.3, y0 - a, y0 + 1.3), 12.75, 'b'); blk(red, L, x - a, x + 1.3, y0 - a, y0 + 1.3, 12.75, 14.35); if (D) blk(red, L, x - a - 0.07, x + 1.37, y0 - a - 0.07, y0 + 1.37, 12.95, 13.1)
    for (const [i, j] of D ? [[0, 0], [1, 0], [0, 1]] : [[0, 0]]) blk(red, L, x - a + i * 1.05, x - a + 0.85 + i * 1.05, y0 - a + j * 1.05, y0 - a + 0.85 + j * 1.05, 14.32, 15.1, 't')
    facing(metal, [P(L, x, y0), P(L, x, y1), P(L, -3.3, y1), P(L, -2, y0)].map((p: XY) => up3(p, 14.0)), [30, 5, 99])
    // the dormer in the hip above it
    const f = side(L, 'W', -3.55).f; if (D) shed(f, 5.6, 0.9, 14.6, 15.75, 2.2, 0.9)
  }

  log('before 18')
  // ================================================================================================ no. 18
  {
    const L = N18, xw = -26.7, xe = 15.1, xj = 2.4, ys = -11.2, ysp = -12.1, yn = 5.2, ynp = 6.4, base = 3.6, zc = 13.5
    const g = (k: 'E' | 'N' | 'W' | 'S', d: number) => side(L, k, d)
    /** A tall window with white bars; drawn into red or pale wall. */
    const pane = (w: Wall, H: Holes, c0: number, hw: number, z0: number, z1: number, v: number[], h: number[], mid = true, back: Part = wall) => {
      const c = c0 * w.s, f = w.f, b: Box4 = [c - hw, c + hw, z0, z1]; void back
      if (!D) { plane(win, f, rect(...b), 0.07); return }
      H.push(b); rim(wall, f, rect(...b), GL, 0, true); poly(win, rect(...b).map((q: XY) => at(f, q[0], q[1], GL)))
      bars(wall, f, b, v, h, 0.06); if (mid) bars(wall, f, b, [0.5], z1 - z0 > 1.6 ? [0.5] : [], 0.1099)
      if (z1 - z0 > 1.2) sill(wall, f, b[0] - 0.12, b[1] + 0.12, z0 - 0.03, 0.17, 0.2)
    }
    /** A sunk red panel. */
    const niche = (w: Wall, H: Holes, a: number, b: number, z0: number, z1: number, flush = false) => { const [u0, u1] = ord(w, a, b); if (!D) { poly(red, rect(u0, u1, z0, z1).map((q: XY) => at(w.f, q[0], q[1], 0.07))); return } const d = flush ? 0 : -0.13; H.push([u0, u1, z0, z1]); if (!flush) rim(wall, w.f, rect(u0, u1, z0, z1), d, 0, true); poly(red, rect(u0, u1, z0, z1).map((q: XY) => at(w.f, q[0], q[1], d))) }
    const V4 = [0.25, 0.75], H4 = [0.25, 0.75]
    /** One long front: main storeys, attic, base, cornices. */
    const front = (w: Wall, a: number, b: number, cs: number[], hw: number, o: { attic?: boolean; nb?: number; ends?: boolean; low?: number[] } = {}) => {
      const H: Box4[] = [], G: Box4[] = [], nb = o.nb ?? 1.22, s = [...cs].sort((p: number, q: number) => p - q), lo = Math.min(a, b), hi = Math.max(a, b)
      for (const c of s) {
        pane(w, H, c, hw, 4.95, 7.7, V4, H4); pane(w, H, c, hw, 9.6, 11.95, V4, H4)
        if (o.attic !== false) pane(w, H, c, hw * 0.97, 14.0, 14.95, hw > 0.8 ? V4 : [], [0.5])
        if (D) { bx(wall, w, c - hw - 0.14, c + hw + 0.14, 8.95, 9.2, 0, 0.12, true) }
      }
      const edges = [lo + (o.ends === false ? 0 : 0.35) - nb, ...s, hi - (o.ends === false ? 0 : 0.35) + nb]
      for (let i = 0; i + 1 < edges.length; i++) { const p = edges[i] + nb, q = edges[i + 1] - nb; if (q - p > 0.3) { niche(w, H, p, q, 3.95, 12.35); if (o.attic !== false && q - p > 0.3) niche(w, H, Math.max(p - 0.1, lo + 0.2), Math.min(q + 0.1, hi - 0.2), 14.0, 14.95, true) } }
      face(wall, w, a, b, base, 15.5, H)
      for (const c of o.low ?? s) pane(w, G, c, Math.min(hw, 0.72), c < -14 ? 1.75 : 1.35, 2.95, [], [0.55], true)
      face(stone, w, a, b, 0, base, G); if (D) { bx(stone, w, a, b, base - 0.12, base + 0.1, 0, 0.12, true); bx(stone, w, a, b, 3.15, 3.25, 0, 0.06, true) }
      if (D) bx(wall, w, a, b, 12.6, 12.78, 0, 0.12, true)
      const [u0, u1] = ord(w, a, b); ext(wall, w.f, [[0, zc - 0.35], [0.14, zc - 0.3], [0.38, zc - 0.05], [0.38, zc + 0.08], [0, zc + 0.24]], u0, u1, [4])
    }
    const W7 = [-23.86, -19.81, -15.76, -11.71, -7.66, -3.61, 0.44]
    front(g('S', ys), xw, xj, W7.filter((x: number) => x !== -11.71), 0.95)
    front(g('N', yn), xw, xj, W7, 0.95)
    front(g('S', ysp), xj, xe, [5.05, 8.95, 12.85], 0.98)
    front(g('E', xe), ysp, ynp, [-6.3, -3.2, -0.1], 0.62, { nb: 0.95, low: [-9.5] })
    face(wall, g('W', xw), ys, yn, base, 15.5); face(stone, g('W', xw), ys, yn, 0, base)
    face(wall, g('W', xj), ysp, ys, base, 15.5); face(stone, g('W', xj), ysp, ys, 0, base); face(red, g('W', xj), yn, ynp, base, 15.5); face(stone, g('W', xj), yn, ynp, 0, base)
    { const a = up3(P(L, xw, ys), 15.4), b = up3(P(L, xw, yn), 15.4), t = up3(P(L, xw, -2.95), 21.95); facing(wall, [a, b, t], up3(P(L, -99, 0), 18)); for (const [p, q2] of [[[xw, ys], [-2, -9]], [[xw, yn], [2, 9]]] as XY[][]) void [p, q2] } // the plain west gable
    // the north projection: four pilasters under an entablature and a segmental pediment
    {
      const w = g('N', ynp), H: Box4[] = [], G: Box4[] = [], cs = [4.72, 8.55, 12.38], ps = [3.02, 6.65, 10.45, 14.42], pw = 0.62
      for (const c of cs) {
        pane(w, H, c, 0.98, 4.95, 7.75, V4, H4); pane(w, H, c, 0.98, 9.65, 12.15, V4, H4); pane(w, G, c, 0.72, 1.35, 2.95, [], [0.55])
        if (D) for (const s of [-1, 1]) niche(w, H, c + s * 1.3, c + s * 1.13, 3.95, 12.4)
        if (D) { // the ornament panels between the storeys, as plain cartouches
          bx(wall, w, c - 1.05, c + 1.05, 9.32, 9.5, 0, 0.16, true); const k = c * w.s
          const p: XY[] = arched(k, 0.72, 8.15, 8.85, 9.3); plane(wall, w.f, p, 0.09); rim(wall, w.f, p, 0, 0.09)
        }
      }
      face(wall, w, xj, xe, base, 13.38, H); face(red, w, xj, xe, 13.38, 15.5); face(stone, w, xj, xe, 0, base, G); if (D) bx(stone, w, xj, xe, base - 0.12, base + 0.1, 0, 0.12, true)
      for (const p of ps) {
        bx(wall, w, p - pw, p + pw, base + 0.1, 12.35, 0, 0.3, true); if (D) bx(wall, w, p - pw - 0.09, p + pw + 0.09, 12.3, 12.6, 0, 0.4, true)
      }
      bx(wall, w, xj, xe, 12.6, 13.1, 0, 0.32, true); bx(wall, w, xj - 0.15, xe + 0.15, 13.1, 13.4, -0.2, 0.6)
      const c = ((xj + xe) / 2) * w.s, o = arched(c, 6.4, 13.38, 13.42, 15.35, D ? 8 : 4), i0 = arched(c, 5.3, 13.6, 13.62, 14.82, D ? 8 : 4)
      plane(wall, w.f, o, 0.5, [i0]); rim(wall, w.f, o, -0.1, 0.5); rim(wall, w.f, i0, 0.24, 0.5, true); plane(wall, w.f, i0, 0.24)
      if (D) {
for (let i = -2; i <= 2; i++) { const u = c + i * 1.75, h = 0.62 - 0.11 * Math.abs(i), p = arched(u, 0.72, 13.72, 13.75 + h * 0.4, 13.75 + h); plane(wall, w.f, p, 0.34); rim(wall, w.f, p, 0.24, 0.34) }
        bx(wall, w, xj, xe, 12.94, 13.1, 0.3, 0.46, true)
      }
      for (const [k, x] of [['W', xj - 0.0]] as ['W', number][]) void [k, x]
    }
    // the half-round stair bay
    {
      const cx = -11.71, cy = ys + 0.35, r = 2.4, n = D ? 7 : 5, o = P(L, cx, cy), q = (k: number, rr: number): XY => { const a = rad(L.deg - 180 + (180 * k) / n); return [o[0] + rr * Math.cos(a), o[1] + rr * Math.sin(a)] }
      for (let i = 0; i < n; i++) {
        const a = q(i, r), b = q(i + 1, r), l = Math.hypot(b[0] - a[0], b[1] - a[1]), f: Face = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l }, w: Wall = { f, s: 1 }, h = l / 2, H: Box4[] = []
        const glass = i > 0 && i < n - 1
        if (glass) { pane(w, H, 0, h - 0.17, 3.95, 12.1, [], [0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875], false); if (D) pane(w, H, 0, h - 0.2, 14.0, 14.95, [], [], false) }
        face(wall, w, -h, h, base, 15.55, H); face(stone, w, -h, h, 0, base)
        ext(wall, f, [[-0.1, zc - 0.35], [0.3, zc - 0.1], [0.3, zc + 0.08], [-0.1, zc + 0.24]], -h - 0.13, h + 0.13, [3], ''); if (D && glass) bx(wall, w, -h - 0.06, -h + 0.06, 3.95, 12.1, 0, 0.13, true)
      }
      const t = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => q(i, r + 0.18)); loft(metal, t, 15.44, t, 15.78, 'tb')
    }
    lid(L, xw, xj, ys, yn, 15.5); lid(L, xj, xe, ysp, ynp, 15.5)
    // roofs: a long gabled one, and the hipped cross wing at the east end
    roof(tile, L, xw - 0.12, 8.9, ys - 0.5, yn + 0.5, 15.65, [xw - 0.12, -2.95], [8.9, -2.95], 22.05, 'x', null)
    roof(tile, L, xj - 0.35, xe + 0.5, ysp - 0.5, ynp + 0.5, 15.65, [8.9, -5.9], [8.9, 0.35], 22.1, 'y')
    { const z = D ? 15.65 : 15.49, a = up3(P(L, xw - 0.12, ys - 0.5), z), b = up3(P(L, xw - 0.12, yn + 0.5), z), t = up3(P(L, xw - 0.12, -2.95), 22.05); facing(wall, [a, b, t], up3(P(L, -99, 0), 18)) }
    if (D) {
      rod(tile, up3(P(L, xw, -2.95), 22.05), up3(P(L, 8.9, -2.95), 22.05), 0.26); rod(tile, up3(P(L, 8.9, -5.9), 22.1), up3(P(L, 8.9, 0.35), 22.1), 0.26)
      for (const [x, y, z] of [[xj - 0.3, ysp - 0.45, -5.9], [xe + 0.45, ysp - 0.45, -5.9], [xe + 0.45, ynp + 0.45, 0.35], [xj - 0.3, ynp + 0.45, 0.35]]) rod(tile, up3(P(L, x, y), 15.7), up3(P(L, 8.9, z), 22.1), 0.22)
      for (const [k, d, a, b] of [['S', ys - 0.5, xw, xj - 0.4], ['N', yn + 0.5, xw, xj - 0.4], ['S', ysp - 0.5, xj - 0.3, xe + 0.5], ['N', ynp + 0.5, xj - 0.3, xe + 0.5], ['E', xe + 0.5, ysp - 0.5, ynp + 0.5]] as ['S' | 'N' | 'E', number, number, number][]) bx(metal, g(k, d), a, b, 15.44, 15.62, 0, 0.15) // gutters
    }
    // rooflights along both slopes
    const sky = (m2: 'S' | 'N' | 'E', x: number, z: number) => {
      const sl = m2 === 'E' ? 6.45 / 6.7 : 6.4 / 8.65, d = (22.05 - z) / sl, w = m2 === 'E' ? 8.9 + d : m2 === 'S' ? -2.95 - d : -2.95 + d, k = 1 / Math.hypot(1, sl), f = g(m2, w).f, u = x * g(m2, w).s, t = (a: number, b: number, e: number): V3 => at(f, u + a, z + b * sl * k + e * k, -b * k + e * sl * k), hw = 0.36, hh = 0.55
      const o = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]]
      poly(metal, o.map(([a, b]: number[]) => t(a * 1.2, b * 1.13, 0.1))); poly(win, o.map(([a, b]: number[]) => t(a, b, 0.17)))
      o.forEach(([a, b]: number[], i: number) => { const [a2, b2] = o[(i + 1) % 4]; poly(metal, [t(a * 1.2, b * 1.13, -0.1), t(a2 * 1.2, b2 * 1.13, -0.1), t(a2 * 1.2, b2 * 1.13, 0.1), t(a * 1.2, b * 1.13, 0.1)]); poly(win, [t(a, b, 0.1), t(a2, b2, 0.1), t(a2, b2, 0.17), t(a, b, 0.17)]) })
    }
    if (D) for (const x of [-24.2, -20.2, -15.5, -12, -8, -4, 0]) { sky('S', x, 18.2); sky('N', x, 18.2) }
    if (D) for (const y of [-6.3, 0.8]) sky('E', y, 18.6)
    // the low wing along the east wall
    {
      const x1 = 18.6, y0 = -7.8, y1 = 4.9, z1 = 6.75, w = g('E', x1), s = g('S', y0), H: Box4[] = [], G: Box4[] = [], I: Box4[] = [], J: Box4[] = []
      if (!D) flat(win, w, -6.7, 0.5, 5.35, 6.4, 0.07); else for (let i = 0; i < 6; i++) pane(w, H, -6.3 + i * 1.28, 0.4, 5.35, 6.4, [], [0.5], true); for (let i = 0; i < 3; i++) pane(w, G, -5.7 + i * 2.5, 0.95, 1.35, 3.0, [0.25, 0.75], [0.6], true)
      if (D) pane(s, I, 16.85, 0.5, 5.35, 6.4, [], [0.5]); pane(s, J, 16.85, 1.2, 1.35, 3.0, [0.25, 0.75], [0.6])
      face(wall, w, y0, y1, 3.6, z1, H); face(wall, w, y0, y1, 0, 3.6, G); face(wall, s, xe - 0.16, x1, 3.6, z1, I); face(wall, s, xe - 0.16, x1, 0, 3.6, J)
      if (D) for (const [f, a, b] of [[w, y0, y1], [s, xe, x1]] as [Wall, number, number][]) bx(wall, f, a, b, 4.95, 5.1, 0, 0.1, true)
      const e = ring4(L, xe - 0.16, x1 + 0.35, y0 - 0.35, y1).map((p: XY) => up3(p, z1)), t0 = up3(P(L, xe - 0.16, y0 + 2.6), 9.0), t1 = up3(P(L, xe - 0.16, y1), 9.0), top = up3(P(L, 40, 0), 90)
      facing(tile, [e[1], e[2], t1, t0], top); facing(tile, [e[0], e[1], t0], up3(P(L, 15, -40), 60)); m4(tile, e, 0.24)
    }
  }
  log('before link')
  function m4(m: Part, e: V3[], th = 0.14) { const g = e.map((p: V3): V3 => [p[0], p[1], p[2] - th]); if (D) { m.loft([g, e]); m.cap(g, false) } else m.cap(e, false) }

  // ================================================================================================ the link with its gateway
  {
    const L = LINK, len = 13.75, dp = 3.95, z1 = 6.85, st = 3.9, gc0 = 7.8, gw = 2.1
    for (const k of ['N', 'S'] as const) {
      const w = side(L, k, k === 'N' ? 0 : -dp), a0 = k === 'N' ? -1.2 : 1.8, a1 = k === 'N' ? len + 0.4 : len + 0.9, H: Box4[] = [], m = k === 'N' ? stone : wall
      const n = k === 'N' ? 11 : 7
      if (!D) flat(win, w, k === 'N' ? 0.4 : 5, k === 'N' ? 12.9 : 13.1, 5.4, 6.45, 0.07) // one band
      for (let i = 0; D && i < n; i++) { const c = k === 'N' ? 0.75 + i * 1.18 : 5.4 + i * 1.22; const b: Box4 = [c * w.s - 0.38, c * w.s + 0.38, 5.4, 6.45]; if (D) { H.push(b); rim(wall, w.f, rect(...b), GL, 0, true); poly(win, rect(...b).map((q: XY) => at(w.f, q[0], q[1], GL))); bars(wall, w.f, b, [0.5], [0.5], 0.06) } else plane(win, w.f, rect(...b), 0.07); if (D && k === 'N' && i) { const [u0, u1] = ord(w, c - 0.74, c - 0.44); poly(red, rect(u0, u1, 5.34, 6.5).map((q: XY) => at(w.f, q[0], q[1], 0.06))); rim(red, w.f, rect(u0, u1, 5.34, 6.5), 0, 0.06) } }
      face(wall, w, a0, a1, st, z1, H); if (D) bx(wall, w, a0, a1, 5.0, 5.15, 0, 0.1, true); if (D) bx(wall, w, a0, a1, 6.6, 6.85, 0, 0.18, true)
      // the lower wall with the gateway
      const c = gc0 * w.s, op = arched(c, gw, 0, 1.9, 3.35, D ? 7 : 4), [u0, u1] = ord(w, a0, a1), extra: XY[][] = []
      if (k === 'N') for (const [x, h2, zl, zh] of [[len - 1.75, 0.45, 1.3, 2.9], [2.9, 0.55, 0.0, 2.6]]) { const p = rect(x * w.s - h2, x * w.s + h2, zl, zh); if (D) { extra.push(p); rim(stone, w.f, p, GL, 0, true); plane(zl ? win : red, w.f, p, GL); if (zl) bars(wall, w.f, [p[0][0], p[1][0], zl, zh], [0.5], [0.6], 0.07) } else plane(zl ? win : red, w.f, p, 0.07) }
      else { const p = rect((len - 1.2) * w.s - 0.55, (len - 1.2) * w.s + 0.55, 1.2, 2.95); if (D) { extra.push(p); rim(wall, w.f, p, GL, 0, true); plane(win, w.f, p, GL); bars(wall, w.f, [p[0][0], p[1][0], 1.2, 2.95], [0.5], [0.6], 0.07) } else plane(win, w.f, p, 0.07) }
      plane(m, w.f, rect(u0, u1, 0, st), 0, [op, ...extra])
      if (k === 'N') { // dressed surround and the label over it
        const o = arched(c, gw + 0.5, 0, 2.0, 3.75, D ? 7 : 4), q = [...op.slice(2)], r = [...o.slice(2)]
        for (let i = 0; i + 1 < q.length; i++) { poly(stone, [at(w.f, ...r[i], 0.1), at(w.f, ...r[i + 1], 0.1), at(w.f, ...q[i + 1], 0.1), at(w.f, ...q[i], 0.1)]); poly(stone, [at(w.f, ...r[i], 0), at(w.f, ...r[i + 1], 0), at(w.f, ...r[i + 1], 0.1), at(w.f, ...r[i], 0.1)]); poly(stone, [at(w.f, ...q[i + 1], 0), at(w.f, ...q[i], 0), at(w.f, ...q[i], 0.1), at(w.f, ...q[i + 1], 0.1)]) }
        for (const s of [-1, 1]) ext(stone, w.f, [[0, 0], [0.1, 0], [0.1, 1.95], [0, 1.95]], Math.min(c + s * gw, c + s * (gw + 0.5)), Math.max(c + s * gw, c + s * (gw + 0.5)), [3])
        bx(stone, w, gc0 - 2.75, gc0 + 2.75, 3.72, 4.25, 0, 0.18, true)
        if (D) { bx(stone, w, a0, gc0 - 2.75, st - 0.1, st + 0.06, 0, 0.08, true); bx(stone, w, gc0 + 2.75, a1, st - 0.1, st + 0.06, 0, 0.08, true) }
      }
      // the passage: jambs and vault, from each front to the middle
      if (k === 'N') { const back = side(L, 'S', -dp).f; op.forEach((p: XY, i: number) => { const q = op[(i + 1) % op.length]; if (i === 0) return; facing(wall, [at(w.f, ...p, 0), at(w.f, ...q, 0), at(back, -q[0], q[1], 0), at(back, -p[0], p[1], 0)], up3(P(L, gc0, -dp / 2), 1.2)) }) }
    }
    const r = roofRing(L, -1.2, len + 1.2, -dp - 0.35, 0.35), t0 = up3(P(L, -1.2, -1.95), 9.0), t1 = up3(P(L, len + 1.2, -1.95), 9.0)
    facing(tile, [r[0], r[1], t1, t0], up3(P(L, 6, -60), 90)); facing(tile, [r[3], r[2], t1, t0], up3(P(L, 6, 60), 90)); m4(tile, r)
    if (D) rod(tile, t0, t1, 0.24)
  }
  function roofRing(L: Loc, x0: number, x1: number, y0: number, y1: number): V3[] { return ring4(L, x0, x1, y0, y1).map((p: XY) => up3(p, D ? 6.95 : 6.84)) }

  return M
}

// ---- a plain rounded sans for the two inscriptions and the sundial's hours: unit = cap height, x-height 0.68
const o = (c: number, z: number, r: number, h: number, a0: number, a1: number, n = 5): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = rad(a0 + ((a1 - a0) * i) / n); return [c + r * Math.cos(a), z + h * Math.sin(a)] })
const X = 0.68, B = 0.34
const G: Record<string, [number, XY[][]]> = {
  A: [0.7, [[[0, 0], [0.35, 1], [0.7, 0]], [[0.12, 0.33], [0.58, 0.33]]]], H: [0.62, [[[0, 0], [0, 1]], [[0.62, 0], [0.62, 1]], [[0, 0.5], [0.62, 0.5]]]], K: [0.6, [[[0, 0], [0, 1]], [[0.58, 1], [0, 0.42]], [[0.2, 0.6], [0.6, 0]]]],
  W: [0.95, [[[0, 1], [0.24, 0], [0.475, 0.85], [0.71, 0], [0.95, 1]]]],
  a: [0.5, [o(0.25, B, 0.25, B, 0, 360, 7), [[0.5, X], [0.5, 0]]]], b: [0.5, [[[0, 1], [0, 0]], o(0.25, B, 0.25, B, 0, 360, 7)]], c: [0.42, [o(0.25, B, 0.25, B, 50, 310)]], d: [0.5, [[[0.5, 1], [0.5, 0]], o(0.25, B, 0.25, B, 0, 360, 7)]],
  e: [0.5, [[[0, B], ...o(0.25, B, 0.25, B, 0, 310)]]], h: [0.46, [[[0, 1], [0, 0]], [...o(0.23, 0.44, 0.23, 0.24, 180, 0, 4), [0.46, 0]]]], i: [0.08, [[[0.04, X], [0.04, 0]], [[0.04, 0.88], [0.04, 0.97]]]], k: [0.42, [[[0, 1], [0, 0]], [[0.4, X], [0, 0.25]], [[0.14, 0.38], [0.42, 0]]]],
  l: [0.08, [[[0.04, 1], [0.04, 0]]]], n: [0.46, [[[0, X], [0, 0]], [...o(0.23, 0.44, 0.23, 0.24, 180, 0, 4), [0.46, 0]]]], p: [0.5, [[[0, X], [0, -0.3]], o(0.25, B, 0.25, B, 0, 360, 7)]], r: [0.3, [[[0, X], [0, 0]], o(0.2, 0.44, 0.2, 0.24, 180, 60, 4)]],
  s: [0.4, [[[0.38, 0.58], [0.2, X], [0.03, 0.55], [0.06, 0.4], [0.36, 0.27], [0.38, 0.12], [0.2, 0], [0, 0.1]]]], t: [0.34, [[[0.14, 0.9], [0.14, 0.1], [0.32, 0]], [[0, X], [0.32, X]]]], u: [0.46, [[[0, X], ...o(0.23, 0.24, 0.23, 0.24, 180, 360, 5)], [[0.46, X], [0.46, 0]]]], v: [0.46, [[[0, X], [0.23, 0], [0.46, X]]]], '=': [0.45, [[[0, 0.3], [0.45, 0.3]], [[0, 0.55], [0.45, 0.55]]]],
  2: [0.6, [[...o(0.3, 0.7, 0.28, 0.3, 170, -40, 5), [0, 0], [0.6, 0]]]], 3: [0.6, [[...o(0.28, 0.75, 0.27, 0.25, 150, -90, 5)], [...o(0.28, 0.26, 0.31, 0.26, 90, -150, 5)]]], 4: [0.62, [[[0.45, 0], [0.45, 1], [0, 0.3], [0.62, 0.3]]]], 5: [0.6, [[[0.55, 1], [0.1, 1], [0.06, 0.55], ...o(0.28, 0.32, 0.31, 0.32, 110, -150, 6)]]],
  6: [0.6, [[[0.5, 1], [0.15, 0.6], ...o(0.3, 0.3, 0.29, 0.3, 160, 500, 8)]]], 7: [0.6, [[[0, 1], [0.6, 1], [0.2, 0]]]], 8: [0.6, [o(0.3, 0.75, 0.24, 0.24, -90, 270, 7), o(0.3, 0.26, 0.29, 0.26, 90, 450, 7)]],
}
function glyph(pen: Pen, c: string, x: number) { for (const l of G[c][1]) l.forEach(([u, v]: XY, i: number) => (i ? pen.lineTo([x + u, v]) : pen.moveTo([x + u, v]))); return G[c][0] }
/** A line of text on a face from u0, `width` wide, `cap` high, standing on z at depth `d0`; `bend` sets it on an arch round (0, bend[0]). */
function write(m: Part, f: Face, text: string, u0: number, z: number, width: number, cap: number, stroke: number, depth: number, d0 = 0.06, bend?: XY) {
  const pen = new Pen(); let x = 0
  for (const c of text) { if (c === ' ') { x += 0.42; continue } x += glyph(pen, c, x) + 0.17 }
  const k = width / (x - 0.17); for (const l of pen.paths) strip(m, f, l.map(([u, v]: number[]): XY => { if (!bend) return [u0 + u * k, z + v * cap]; const r = bend[1] + v * cap, a = (u0 + u * k) / (bend[1] + cap / 2); return [r * Math.sin(a), bend[0] + r * Math.cos(a)] }), stroke, d0 + depth, d0 + depth)
}

/** The tower, its stair bay and the pavilion beside it are floodlit from below. */
const flood = (p: V3, n: V3) => {
  const x = p[0] + OX, y = p[1] + OY, t = P({ x: 0, y: 0, deg: -TOWER.deg }, x - TOWER.x, y - TOWER.y)
  const turned = Math.max(Math.abs(n[0]), Math.abs(n[1])) < 0.9995 // not the castle's own walls
  const on = (turned && Math.abs(t[0]) < 5.6 && t[1] > -4.7 && t[1] < 5.6) || (turned && t[0] > -5.2 && t[0] < -2.4 && t[1] > -8.6 && t[1] < -3 && (n[0] < -0.5 || p[2] > 11)) || (x > 40 && x < 49 && y > 2.7 && y < 10.6 && n[1] > -0.5)
  return on ? Math.max(0, 1 - Math.max(0, n[2])) * Math.max(0.35, 0.85 - 0.014 * p[2]) : 0
}
if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(`dortmund-hoerder-burg${D ? '.detail' : ''}`, 'dortmund-hoerder-burg', [
    [m.wall, { ...finish('burg-render', 0xf0e4d8), floodlight: flood }], [m.red, { ...finish('burg-oxide-red', 0xa35249), floodlight: flood }], [m.tile, finish('burg-dark-tile', 0x4d4b4a)],
    [m.metal, finish('burg-zinc', 0x77838c)], [m.win, PALETTE.window], [m.stone, finish('burg-ashlar', 0xa99e8a)],
  ] as [Part, MaterialSpec][], OX, OY)
}
