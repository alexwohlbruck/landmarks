/**
 * Fernsehturm Stuttgart (Fritz Leonhardt, 1954-56), Jahnstrasse 120, with the
 * single-storey foot building that wraps its base.
 *
 *   bun generators/stuttgart-fernsehturm.ts
 *     -> models/stuttgart-fernsehturm.glb and .detail.glb
 *
 * Frame: anchor 9.19017, 48.75576 (the shaft's axis, centre of the OSM
 * outline), bearing 0. y = 0 is 481.70 m a.s.l., 0.3 m under the lowest map
 * terrain below the footprint (the far end of the north-east wing). The tower's
 * own zero is the ground at its door, 483.0 m (LIFT = 1.3 m), so the tip is at
 * y = 217.9 although the tower is 216.61 m high.
 *
 * One building: the foot building (OSM way/203951634) shares the shaft's wall
 * and holds the entrance lobby. Its wings meet above ground.
 *
 * Published
 * - Wikipedia (de) "Fernsehturm Stuttgart" (Wikidata Q14058): 216.61 m since
 *   1965; shaft 10.80 m across at the foot, 5.04 m under the basket, curved
 *   taper, top at 160.94 m; four basket storeys, the lower three leaning out
 *   9 degrees; 18 columns; upper deck 3 m over the lower; three revolving xenon
 *   lamps; red and white lattice mast.
 * - "Stuttgarter Fernsehturm.svg", Maxxl2, CC BY-SA 4.0: section with floor
 *   levels and diameters (135.80/5.04, 138.19/12.00, 141.35/13.10, 144.13/13.98,
 *   147.04/14.80, 149.95, 152.80/9.56, 159.59/5.04).
 * Measured
 * - Shaft widths between foot and basket, window sills and heads, mast bands,
 *   its step at 190-192 m, fence and platform heights: scaled off two distant,
 *   nearly level photos ("Summer 2013 01", "September 2011") and the 2023 one,
 *   +-0.3 m. The lattice ends at 214.4 m; a thin rod carries on to 216.61 m.
 * - 36 flat panels round the basket (panel width in "Turmkorb" 2006), every
 *   second one split at a column (1957 interiors).
 * - Foot building: plan OSM and LoD2, ridges and eaves LoD2 turned into a.s.l.
 *   and checked against DOM1: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de.
 *   The orthophoto shows it being re-roofed (bare boards): the finished dark
 *   roof and white fascias are from the October 2025 photo.
 * Estimated: mast member sizes (drawn thicker than real), number and place of
 *   the dipoles, whip antennas and ventilation holes, the beacon housings'
 *   size, the dishes' bearings (+-20 degrees), pane pitch of the foot building,
 *   the lobby door's place, wall thicknesses.
 * Plain because no photo shows it: the north and east walls of the foot
 *   building and both rear wings.
 * Left out: the covered path and awnings south of the foot building (seen only
 *   from above, during the works), flags, parasols, the 2005 light at the rim.
 *
 * Night: photos of 2005 and 2010 show lit basket windows, white revolving
 * beacons (glazed `window` here) and red lights at the tip, the mast's step and in two
 * rings on the shaft, at 54.5 m and 102 m (scaled from the 2005 photo).
 *
 * Photos, all commons.wikimedia.org/wiki/File:...
 *   "Stuttgarter Fernsehturm Oktober 2025.jpg", Pablodbds, CC0 (west-south-west)
 *   "Stuttgarter Fernsehturm19082025 1.png", Zavijava2, CC BY-SA 3.0 (west-south-west)
 *   "Stuttgart, televida turo, 62.jpeg", Renardo la vulpo, CC0 (2023, level, afar)
 *   "Fernsehturm Stuttgart Turmkorb.jpg", Wladyslaw, CC BY-SA 3.0 (2006)
 *   "Fernsehturm Stuttgart amk.jpg", AngMoKio, CC BY-SA 3.0 (2009)
 *   "Stuttgart Fernsehturm 02.jpg", Andreas Praefcke, CC BY 3.0 (2008)
 *   "Fernsehturm Stuttgart Summer 2013 01.jpg", Julian Herzog, CC BY 4.0 (from the city)
 *   "Stuttgarter Fernsehturm September 2011.JPG", 4028mdk09, CC BY-SA 3.0
 *   "Fernsehturm-stuttgart by-night.jpg", Josh von Staudach, CC BY-SA 2.5 (2005)
 *   "Stuttgart TV tower at night.jpg", pjt56, CC BY 3.0 (2010)
 *   "StuttgartTVTowerLights-pjt.jpg", Pjt56, CC BY-SA 4.0 (a beacon)
 *   "Stuttgart, Degerloch- Restaurant Fernsehturm ... W 134 Nr. 038494c / 038494e",
 *   Willy Pragher, CC BY 4.0 (1957, window posts from inside)
 * Look-only, nothing taken from it: "Massangaben fernsehturm stuttgart zur
 * modellumsetzung.jpg" (free use, not an accepted licence).
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, cross, len, sub, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'

const ID = 'stuttgart-fernsehturm', NAME = 'Fernsehturm Stuttgart'
type P2 = [number, number]
const TAU = Math.PI * 2, RAD = Math.PI / 180
/** y = 0 is this level a.s.l.: 0.3 m under the lowest map terrain below the footprint. */
const BASE = 481.7
/** The tower's own zero, the ground at its door: 483.0 m a.s.l. */
const LIFT = 483.0 - BASE

function build(detail: boolean) {
  const concrete = new Part(), white = new Part(), dark = new Part(), red = new Part(), glass = new Part(), lamp = new Part()

  // ---- helpers -------------------------------------------------------------
  const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
  const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
  /** The point at compass bearing `deg`, `r` out from the axis, `z` above the tower's zero. */
  const at = (deg: number, r: number, z: number): V3 => [Math.sin(deg * RAD) * r, Math.cos(deg * RAD) * r, z + LIFT]

  /** A turned surface: `prof` runs [radius, height] with the outside on its right going up; `n` sides, facets or smooth. */
  const lathe = (prof: P2[], part: (k: number) => Part | null, n: number, smooth: boolean, turn = 0) => {
    for (let k = 0; k < prof.length - 1; k++) {
      const p = part(k), [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
      if (!p) continue
      const l = Math.hypot(r1 - r0, z1 - z0), nr = (z1 - z0) / l, nz = (r0 - r1) / l
      for (let i = 0; i < n; i++) {
        const a = ((i / n) * 360 + turn), b = (((i + 1) / n) * 360 + turn)
        const A = at(b, r0, z0), B = at(a, r0, z0), C = at(a, r1, z1), D = at(b, r1, z1)
        const nm = (d: number): V3 => [Math.sin(d * RAD) * nr, Math.cos(d * RAD) * nr, nz]
        const f = (P: V3, Q: V3, R: V3, ns: V3[]) => { if (len(cross(sub(Q, P), sub(R, P))) > 1e-7) p.tri(P, Q, R, undefined, undefined, undefined, smooth ? ns : undefined) }
        f(A, B, C, [nm(b), nm(a), nm(a)]); f(A, C, D, [nm(b), nm(a), nm(b)])
      }
    }
  }

  /** A closed bar from a to b, `w` wide and `t` deep (square when only w is given). */
  const bar = (p: Part, a: V3, b: V3, w: number, t = w, up?: V3) => {
    const d = unit(sub(b, a))
    const ref: V3 = up ?? (Math.abs(d[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1])
    const u = unit(cross(ref, d)), v = cross(d, u)
    const ring = (c: V3): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).map(([i, j]) => add(add(c, u, (i * w) / 2), v, (j * t) / 2))
    const A = ring(a), B = ring(b)
    p.loft([A, B]); p.cap(B, true); p.cap(A, false)
  }
  /** A small round drum from a to b. */
  const drum = (p: Part, a: V3, b: V3, ra: number, rb: number, n: number, face?: Part) => {
    const d = unit(sub(b, a)), u = unit(cross(Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], d)), v = cross(d, u)
    const ring = (c: V3, r: number): V3[] => Array.from({ length: n }, (_, i) => add(add(c, u, r * Math.cos((i / n) * TAU)), v, r * Math.sin((i / n) * TAU)))
    const A = ring(a, ra), B = ring(b, rb)
    p.loft([A, B]); (face ?? p).cap(B, true); p.cap(A, false)
  }
  const bead = (p: Part, c: V3, s: number) => {
    const e: V3[] = [[c[0] + s, c[1], c[2]], [c[0], c[1] + s, c[2]], [c[0] - s, c[1], c[2]], [c[0], c[1] - s, c[2]]]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.tri(e[i], e[j], [c[0], c[1], c[2] + s]); p.tri(e[j], e[i], [c[0], c[1], c[2] - s]) }
  }

  // ---- the shaft -------------------------------------------------------------
  // 10.80 m across at the foot, 5.04 m under the basket, the curve between them
  // fitted to widths read off two distant photos
  const SEAT = 135.8
  const shaft = (z: number) => { const t = Math.max(0, SEAT - z); return (5.04 + 0.0248 * t + 1.295e-4 * t * t) / 2 }
  const N = detail ? 48 : 28
  {
    const steps = detail ? 12 : 7, prof: P2[] = [[shaft(0), -LIFT]]
    for (let k = 0; k <= steps; k++) prof.push([shaft((SEAT * k) / steps), (SEAT * k) / steps])
    prof.push([2.52, 136.6])
    lathe(prof, () => concrete, N, true)
    lathe([[0, -LIFT], [shaft(0), -LIFT]], () => concrete, N, false)
  }

  // ---- the basket: 36 flat panels round, four window bands ----------------------
  const F = 36
  const R = (z: number) => {
    const t: P2[] = [[137.7, 5.92], [138.19, 6.0], [141.35, 6.55], [144.13, 6.99], [147.04, 7.4], [160, 7.4]]
    const i = Math.max(0, t.findIndex((q) => q[0] > z) - 1)
    return t[i][1] + ((t[i + 1][1] - t[i][1]) * (z - t[i][0])) / (t[i + 1][0] - t[i][0])
  }
  const wins: P2[] = [[139.35, 140.5], [142.1, 143.35], [144.75, 146.45], [147.75, 149.35]]
  {
    const IN = detail ? 0.14 : 0.1, prof: P2[] = [], mat: Part[] = []
    const go = (r: number, z: number, m: Part) => { if (prof.length) mat.push(m); prof.push([r, z]) }
    // underside: the seating cone, a flat step, the rounded lip of the cladding
    go(2.5, SEAT, dark); go(3.35, 136.18, dark); go(3.45, 136.42, dark)
    go(5.0, 137.2, dark); go(5.1, 137.45, dark); go(5.62, 137.5, dark)
    go(5.84, 137.55, white); go(5.97, 137.8, white)
    for (const [a, b] of wins) {
      if (a > 147.04) go(R(147.04), 147.04, white)
      go(R(a), a, white); go(R(a) - IN, a + 0.02, white)
      go(R(b) - IN, b - 0.02, glass); go(R(b), b, white)
    }
    go(7.4, 150.75, white); go(7.28, 151.1, white); go(7.05, 151.28, white); go(6.85, 151.28, white); go(6.85, 149.95, white)
    go(2.4, 149.95, concrete)
    lathe(prof, (k) => mat[k], F, false)
    if (detail) wins.forEach(([a, b]) => {
      // the cleaning rail along the cladding under each band, then posts at the
      // panel joints, every second panel split at its middle
      const q = R(a - 0.12) + 0.1
      lathe([[q - 0.13, a - 0.13], [q - 0.03, a - 0.13], [q - 0.03, a - 0.08], [q - 0.13, a - 0.08]], () => dark, F, false)
      for (let i = 0; i < F; i++) for (const h of i % 2 ? [0, 0.5] : [0]) {
        const d = ((i + h) / F) * 360, k = h ? Math.cos(Math.PI / F) : 1, side: V3 = [Math.cos(d * RAD), -Math.sin(d * RAD), 0], w = 0.045
        const lo = at(d, (R(a) - IN) * k + 0.07, a), hi = at(d, (R(b) - IN) * k + 0.07, b), li = at(d, (R(a) - IN) * k - 0.05, a), hi2 = at(d, (R(b) - IN) * k - 0.05, b)
        const L = (p: V3) => add(p, side, -w), Q = (p: V3) => add(p, side, w)
        dark.quad(Q(lo), L(lo), L(hi), Q(hi)); dark.quad(L(lo), L(li), L(hi2), L(hi)); dark.quad(Q(li), Q(lo), Q(hi), Q(hi2))
      }
    })
  }

  // ---- the decks and the head ------------------------------------------------
  const hn = detail ? 36 : 24
  lathe([[2.52, 149.9], [2.52, 159.3], [2.34, 160.15], [1.75, 160.94], [0, 160.94]], () => concrete, hn, true)
  // upper deck
  lathe([[2.4, 152.62], [4.78, 152.62], [4.78, 152.84], [2.4, 152.84]], () => concrete, hn, false)
  // beacon platform
  lathe([[2.4, 155.42], [3.95, 155.42], [3.95, 155.68], [2.4, 155.68]], () => dark, hn, false)
  const ringRail = (p: Part, r: number, z: number, t: number, n: number) => lathe([[r - t / 2, z - t], [r + t / 2, z - t], [r + t / 2, z], [r - t / 2, z], [r - t / 2, z - t]], () => p, n, false)
  if (detail) {
    // the tall fence on the parapet, its tips bent inward
    const n = 72
    for (let i = 0; i < n; i++) {
      const d = (i / n) * 360, big = i % 6 === 0, w = big ? 0.09 : 0.055
      bar(concrete, at(d, 6.95, 151.24), at(d, 6.95, 153.1), w)
      bar(concrete, at(d, 6.95, 153.06), at(d, 6.72, 153.6), w)
    }
    ringRail(concrete, 6.95, 153.12, 0.09, F); ringRail(concrete, 6.95, 151.75, 0.07, F)
    // upper deck: close-set bars
    for (let i = 0; i < 60; i++) bar(white, at(i * 6, 4.66, 152.8), at(i * 6, 4.66, 153.95), 0.07)
    ringRail(white, 4.66, 154.02, 0.1, F)
    // beacon platform rail
    for (let i = 0; i < 18; i++) bar(dark, at(i * 20, 3.85, 155.62), at(i * 20, 3.85, 156.7), 0.07)
    ringRail(dark, 3.85, 156.74, 0.08, hn); ringRail(dark, 3.85, 156.25, 0.06, hn)
    // brackets under it and the cable ring round the head
    for (let i = 0; i < 9; i++) bar(dark, at(i * 40, 2.45, 154.6), at(i * 40, 3.7, 155.5), 0.12)
    lathe([[2.45, 158.0], [2.72, 158.0], [2.72, 158.18], [2.45, 158.18]], () => dark, hn, false)
    for (let i = 0; i < 9; i++) bar(white, at(i * 40 + 12, 2.68, 156.9), at(i * 40 + 12, 2.68, 158.05), 0.32, 0.2, at(i * 40 + 12, 1, -LIFT))
    // the spiral stair from the lower to the upper deck
    for (let i = 0; i < 11; i++) {
      const d = 60 + i * 9, z = 149.95 + (i + 1) * 0.225
      bar(dark, at(d, 2.45, z), at(d, 3.45, z), 0.5, 0.08)
    }
  } else {
    for (let i = 0; i < 18; i++) bar(concrete, at(i * 20, 6.95, 151.24), at(i * 20, 6.95, 153.45), 0.14)
    ringRail(concrete, 6.95, 153.5, 0.2, 24)
    lathe([[4.7, 152.8], [4.7, 153.95], [4.5, 153.95], [4.5, 152.8]], () => white, 24, false)
  }
  // three revolving beacons
  for (const d of [40, 160, 280]) {
    const n = detail ? 12 : 8, r = 3.25
    drum(dark, at(d, r, 155.6), at(d, r, 156.2), 0.62, 0.62, n)
    drum(glass, at(d, r, 156.15), at(d, r, 157.25), 0.55, 0.55, n)
    drum(white, at(d, r, 157.2), at(d, r, 157.45), 0.72, 0.6, n)
  }

  // ---- the mast -------------------------------------------------------------------
  // a square lattice, one face to the car park (bearing 246)
  const FACE = 246, Z0 = 160.94, STEP0 = 190.3, STEP1 = 192.2, TOP = 214.4
  const LO = detail ? 1.15 : 1.0, HI = detail ? 0.68 : 0.62
  const half = (z: number) => z <= STEP0 ? LO : z >= STEP1 ? HI : LO + ((HI - LO) * (z - STEP0)) / (STEP1 - STEP0)
  const cuts = [Z0, 163.8, 169.1, 173.6, 178.4, 183.6, 188.4, 193.9, 198.6, 205.2, 210.7, TOP]
  const paint = (k: number) => (k % 2 ? white : red)
  const corner = (z: number, i: number, k = 1): V3 => at(FACE + 45 + i * 90, half(z) * Math.SQRT2 * k, z)
  if (detail) {
    const lv: { z: number; p: Part }[] = []
    for (let k = 0; k < cuts.length - 1; k++) {
      const a = cuts[k], b = cuts[k + 1], n = Math.max(1, Math.round((b - a) / (a < 190 ? 1.75 : 1.35)))
      for (let j = 0; j < n; j++) lv.push({ z: a + ((b - a) * j) / n, p: paint(k) })
    }
    const split = lv.flatMap((l, i) => {
      const z1 = lv[i + 1]?.z ?? TOP
      return [STEP0, STEP1].some((s) => s > l.z + 0.3 && s < z1 - 0.3) ? [l, { z: [STEP0, STEP1].find((s) => s > l.z + 0.3 && s < z1 - 0.3)!, p: l.p }] : [l]
    })
    // legs run unbroken through every band and only change colour with it
    split.forEach((l, i) => {
      const z0 = l.z, z1 = split[i + 1]?.z ?? TOP, big = z0 < STEP0 - 0.1, w = big ? 0.44 : 0.36, br = big ? 0.24 : 0.2
      for (let c = 0; c < 4; c++) {
        const d = (c + 1) % 4
        bar(l.p, corner(z0, c), corner(z1, c), w, w, at(FACE, 1, -LIFT))
        bar(l.p, corner(z0 + 0.13, c), corner(z0 + 0.13, d), br)
        bar(l.p, corner(z0 + 0.3, c, 0.97), corner(z1 - 0.16, d, 0.97), br)
        bar(l.p, corner(z0 + 0.3, d, 1.03), corner(z1 - 0.16, c, 1.03), br)
      }
    })
    for (let c = 0; c < 4; c++) bar(red, corner(TOP - 0.1, c), corner(TOP - 0.1, (c + 1) % 4), 0.18)
    bar(red, corner(TOP - 0.1, 0, 0.98), corner(TOP - 0.1, 2, 0.98), 0.14)
    // ladder and feeder cables up the middle
    for (let k = 0; k < cuts.length - 1; k++) bar(paint(k), [0, 0, cuts[k] + LIFT], [0, 0, Math.min(213.6, cuts[k + 1]) + LIFT], 0.4, 0.3, at(FACE, 1, -LIFT))
    // dipoles standing off the four faces below the step, panels round the upper part
    for (let i = 0; i < 10; i++) {
      const z = 165.2 + i * 2.55, band = paint(cuts.findIndex((c) => c > z) - 1), off = i > 4 && i < 9 ? 1.05 : 0.75
      for (let c = 0; c < 4; c++) {
        const d = FACE + c * 90, q = add(at(d, LO + off, z), at(d + 90, 1, -LIFT), c % 2 ? 0.6 : -0.6), s = add(at(d, LO - 0.05, z), at(d + 90, 1, -LIFT), c % 2 ? 0.6 : -0.6)
        bar(band, s, q, 0.08); bar(band, add(q, [0, 0, -0.8]), add(q, [0, 0, 0.8]), 0.09)
      }
    }
    for (let i = 0; i < 9; i++) {
      const z = 198.9 + i * 1.5
      const band = paint(cuts.findIndex((c) => c > z) - 1)
      for (let c = 0; c < 4; c++) { const d = FACE + c * 90, m = at(d, HI + 0.28, z), e = at(d + 90, 0.72, -LIFT); bar(band, add(m, e, -1), add(m, e), 0.1, 0.14); if (i % 2 === 0) bar(band, at(d, HI, z), at(d, HI + 0.3, z), 0.1) }
    }
    bar(white, at(336, 1.5, 196.2), at(336, 1.5, 201.6), 0.42, 0.24, at(336, 1, -LIFT))
    for (const z of [197, 200.8]) bar(white, at(336, HI, z), at(336, 1.45, z), 0.12)
    // yagi arm on the south-east side
    bar(white, at(156, LO - 0.05, 163.3), at(156, 4.4, 163.3), 0.1)
    for (const r of [2.1, 2.7, 3.3, 3.9]) { const m = at(156, r, 163.3); bar(white, add(m, [0, 0, -0.55]), add(m, [0, 0, 0.55]), 0.06) }
  } else {
    const S = [...cuts, STEP0, STEP1].sort((a, b) => a - b)
    const sq = (z: number) => [3, 2, 1, 0].map((c) => corner(z, c))
    for (let i = 0; i < S.length - 1; i++) { let k = 0; while (cuts[k + 1] < S[i] + 1e-6) k++; paint(k).loft([sq(S[i]), sq(S[i + 1])]) }
    red.cap(sq(TOP), true)
  }
  bar(white, [0, 0, TOP - 0.2 + LIFT], [0, 0, 216.61 + LIFT], detail ? 0.1 : 0.22)

  // dishes at the mast's foot
  for (const [d, r, z, rad, aim] of [[340, 2.75, 161.75, 1.0, 330], [200, 3.0, 161.6, 0.95, 215]] as number[][]) {
    const c = at(d, r, z), f = at(aim, 1, -LIFT), n = detail ? 16 : 10
    drum(white, add(c, f, -0.45), add(c, f, 0.35), rad * 0.9, rad, n)
    bar(dark, at(d, 1.3, z - 1.1), add(c, f, -0.4), 0.2)
    bar(dark, at(d, 1.3, z), add(c, f, -0.4), 0.16)
  }

  // ---- obstruction lights: tip, mast step, two rings on the shaft -----------------
  const bs = detail ? 0.3 : 0.42
  for (const z of [54.5, 102]) for (let i = 0; i < 6; i++) {
    const d = FACE + 30 + i * 60, r = shaft(z)
    bar(dark, at(d, r - 0.1, z - 0.12), at(d, r + 0.32, z - 0.12), 0.16)
    bead(lamp, at(d, r + 0.24, z + bs * 0.75), bs)
  }
  for (const c of [0, 2]) { bead(lamp, corner(TOP, c), bs); bead(lamp, add(corner(192.4, c, 1.05), [0, 0, 0]), bs) }
  if (detail) {
    // round ventilation holes up the shaft, and the whip antennas under the basket
    for (let k = 0; k < 13; k++) for (const [d, o] of [[212, 0], [32, 5]]) {
      const z = 12 + k * 10 + o * 0.6; if (z > 132) continue
      const r = shaft(z), c = at(d, r + 0.04, z), e: V3 = [Math.cos(d * RAD), -Math.sin(d * RAD), 0]
      const ring = Array.from({ length: 8 }, (_, i) => add(add(c, e, 0.24 * Math.cos((i / 8) * TAU)), [0, 0, 0.24 * Math.sin((i / 8) * TAU)]))
      dark.cap(ring.reverse(), true)
    }
    for (const d of [20, 110, 205, 290]) { bar(white, at(d, 4.4, 133.2), at(d, 4.4, 137.0), 0.09); bar(white, at(d, 4.05, 134.6), at(d, 4.75, 134.6), 0.06) }
  }

  // ---- the foot building -------------------------------------------------------------
  type Frame = { o: P2; a: P2 }
  const map = (f: Frame, u: number, v: number, asl: number): V3 => [f.o[0] + f.a[0] * u - f.a[1] * v, f.o[1] + f.a[1] * u + f.a[0] * v, asl - BASE]
  const frame = (o: P2, to: P2): Frame => { const l = Math.hypot(to[0] - o[0], to[1] - o[1]); return { o, a: [(to[0] - o[0]) / l, (to[1] - o[1]) / l] } }
  /** Ear-clipped triangles of a counter-clockwise polygon. */
  const ears = (poly: P2[]): [P2, P2, P2][] => {
    const q = [...poly], out: [P2, P2, P2][] = [], cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (q.length > 2) {
      let cut = false
      for (let i = 0; i < q.length && !cut; i++) {
        const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length], t = cr(a, b, c)
        if (t < -1e-9) continue
        if (t > 1e-9 && q.some((s) => s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0)) continue
        if (t > 1e-9) out.push([a, b, c])
        q.splice(i, 1); cut = true
      }
      if (!cut) throw new Error('ears')
    }
    return out
  }
  const clip = (poly: P2[], side: number): P2[] => {
    const out: P2[] = []
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length], a = p[1] * side, b = q[1] * side
      if (a >= 0) out.push(p)
      if (a * b < 0) out.push([p[0] + ((q[0] - p[0]) * a) / (a - b), 0])
    })
    return out.filter((p, i) => { const q = out[(i + 1) % out.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 })
  }
  /** The polygon moved in by d (right angles only is enough here). */
  const inset = (poly: P2[], d: number): P2[] => poly.map((p, i) => {
    const a = poly[(i + poly.length - 1) % poly.length], b = poly[(i + 1) % poly.length]
    const n = (s: P2, t: P2): P2 => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]); return [-(t[1] - s[1]) / l, (t[0] - s[0]) / l] }
    const m = n(a, p), k = n(p, b), c = 1 + m[0] * k[0] + m[1] * k[1]
    return [p[0] + ((m[0] + k[0]) * d) / c, p[1] + ((m[1] + k[1]) * d) / c]
  })
  /**
   * A low roof slab on walls. Plan in a frame whose u axis is the ridge; the roof
   * falls by sn / ss per metre to either side. The walls stand `eave` in from its edge.
   */
  const wing = (f: Frame, plan: P2[], ridge: number, sn: number, ss: number, eave: number, top: Part, wallPart: Part = white) => {
    const h = (v: number) => ridge - (v > 0 ? v * sn : -v * ss), T = 0.32
    const withRidge = (poly: P2[]) => poly.flatMap((p, i) => { const q = poly[(i + 1) % poly.length]; return p[1] * q[1] < -1e-9 ? [p, [p[0] + ((q[0] - p[0]) * p[1]) / (p[1] - q[1]), 0] as P2] : [p] })
    const sides = sn === 0 && ss === 0 ? [plan] : [clip(plan, 1), clip(plan, -1)].filter((s) => s.length > 2)
    for (const s of sides) for (const [a, b, c] of ears(s)) {
      top.tri(map(f, ...a, h(a[1])), map(f, ...b, h(b[1])), map(f, ...c, h(c[1])))
      white.tri(map(f, ...a, h(a[1]) - T), map(f, ...c, h(c[1]) - T), map(f, ...b, h(b[1]) - T))
    }
    const edge = withRidge(plan)
    edge.forEach((p, i) => { const q = edge[(i + 1) % edge.length]; white.quad(map(f, ...p, h(p[1]) - T), map(f, ...q, h(q[1]) - T), map(f, ...q, h(q[1])), map(f, ...p, h(p[1]))) })
    const wall = withRidge(inset(plan, eave))
    wall.forEach((p, i) => { const q = wall[(i + 1) % wall.length]; wallPart.quad(map(f, ...p, BASE), map(f, ...q, BASE), map(f, ...q, h(q[1]) - T), map(f, ...p, h(p[1]) - T)) })
    for (const [a, b, c] of ears(inset(plan, eave))) concrete.tri(map(f, ...a, BASE), map(f, ...c, BASE), map(f, ...b, BASE))
    return { h: (v: number) => h(v) - T, wall: inset(plan, eave) }
  }
  /** Glazing on a wall run p-q: white posts between panes from sill to under the roof. */
  const glaze = (f: Frame, p: P2, q: P2, sill: number, head: (v: number) => number, pitch: number, transom: number | null, door = -1) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d: P2 = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = Math.max(1, Math.round(l / (detail ? pitch : pitch * 2.5))), w = detail ? 0.16 : 0.3
    const c = (s: number, o: number): P2 => [p[0] + d[0] * s + d[1] * o, p[1] + d[1] * s - d[0] * o]
    const pane = (m: Part, s0: number, s1: number, o: number, z0: number, z1: ((v: number) => number) | number) => {
      const a = c(s0, o), b = c(s1, o), t = (x: P2) => typeof z1 === 'number' ? z1 : z1(x[1])
      m.quad(map(f, ...a, z0), map(f, ...b, z0), map(f, ...b, t(b)), map(f, ...a, t(a)))
    }
    for (let i = 0; i < n; i++) {
      const s0 = (l * i) / n + w / 2, s1 = (l * (i + 1)) / n - w / 2
      if (i === door) pane(dark, s0, s1, 0.06, 483.05, 485.2)
      else if (transom && detail) { pane(glass, s0, s1, 0.06, sill, transom - 0.07); pane(glass, s0, s1, 0.06, transom + 0.07, head) }
      else pane(glass, s0, s1, 0.06, sill, head)
    }
    if (detail) for (let i = 0; i <= n; i++) {
      const s = Math.min(l - w / 2, Math.max(w / 2, (l * i) / n)), a = c(s, 0.02), b = c(s, 0.2)
      const z = Math.min(head(a[1]), head(b[1]))
      bar(white, map(f, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 482.6), map(f, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z + 0.05), w, 0.18, sub(map(f, d[0], d[1], 0), map(f, 0, 0, 0)))
    }
  }
  const W = frame([-34.18, 2.02], [-11.64, 5.06])
  // restaurant: one shallow gable, longer to both sides at its west end
  const west = wing(W, [[-0.8, -10.1], [9.6, -10.1], [9.6, -7.62], [22.74, -7.62], [22.74, 8.04], [7.5, 8.04], [7.5, 15.55], [-0.8, 15.55]], 488.09, 0.187, 0.191, 0.5, dark)
  // the glazed veranda on its west front
  const ver = wing(W, [[-9.4, -5.5], [-0.35, -5.5], [-0.35, 6.9], [-9.4, 6.9]], 487.45, 0.23, 0.23, 0.35, white)
  const G = 483.15
  glaze(W, ver.wall[0], [-0.35, ver.wall[0][1]], G, (v) => ver.h(v) - 0.12, 1.45, 485.0)
  glaze(W, [ver.wall[3][0], 0], ver.wall[0], G, (v) => ver.h(v) - 0.12, 1.3, 485.0)
  glaze(W, ver.wall[3], [ver.wall[3][0], 0], G, (v) => ver.h(v) - 0.12, 1.3, 485.0)
  glaze(W, [-0.3, ver.wall[3][1]], ver.wall[3], G, (v) => ver.h(v) - 0.12, 1.45, 485.0)
  // south front, and the west end beside the veranda
  glaze(W, [west.wall[0][0], ver.wall[0][1] - 0.1], west.wall[0], G, (v) => west.h(v) - 0.15, 1.3, null)
  glaze(W, west.wall[0], west.wall[1], G, () => west.h(west.wall[0][1]) - 0.15, 1.4, null)
  glaze(W, [west.wall[2][0] + 0.4, west.wall[2][1]], west.wall[3], G, () => west.h(west.wall[2][1]) - 0.15, 1.4, null)
  // flat link with the lobby, round the tower's foot
  const flat: Frame = { o: [0, 0], a: [1, 0] }
  const link = wing(flat, [[-11.3, -0.75], [-4.4, -0.15], [2.4, 3.2], [5.0, 7.9], [-1.0, 16.9], [-5.2, 15.3], [-12.9, 12.75]], 486.3, 0, 0, 0.3, dark)
  glaze(flat, [-10.6, link.wall[0][1] + 0.02], [-5.6, link.wall[0][1] + 0.45], G, () => 485.85, 1.25, null, 2)
  // north wing and the long transmitter wing
  wing(frame([-1.7, 16.62], [-8.1, 32.06]), [[-0.4, -3.84], [16.7, -3.84], [16.7, 3.84], [-0.4, 3.84]], 487.61, 0.21, 0.21, 0.35, dark)
  wing(frame([1.8, 12.52], [44.32, 41.42]), [[-0.4, -5.53], [51.4, -5.53], [51.4, 10.2], [27.2, 10.2], [27.2, 5.94], [-0.4, 5.94]], 487.95, 0.2, 0.183, 0.45, dark)

  const mats: [Part, MaterialSpec][] = [
    [concrete, finish('fst-concrete', 0xd9d3c8)], [white, finish('fst-white-cladding', 0xdfe3e6)], [dark, finish('fst-dark-metal', 0x5e625f)],
    [red, finish('fst-signal-red', 0xcb4c35)], [glass, finish('window', 0x506271, 0.35)], [lamp, finish('neon-obstruction-red', 0xd9432f)],
  ]
  const file = `models/${ID}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, writeGlb(NAME, mats.map(([part, material]) => ({ part, material })), { name: NAME }))
  console.log(file, mats.reduce((s, [p]) => s + p.triangles, 0))
}
build(false); build(true)
