/**
 * Stadthaus, Leipzig (Hugo Licht, 1908-1912), with the bridge to the Neues Rathaus.
 * Run: bun generators/leipzig-stadthaus.ts (ONLY=low|detail, LOOSE=1 skips the budget, OPEN=1 skips closing).
 *
 * Frame while building: that of leipzig-neues-rathaus, so the two fit: metres from 12.372391
 * 51.336271, x along Lotterstrasse, y away from the Rathaus, bearing 340.4, heights above
 * 109.9 m above sea level. `place` moves it all to the anchor 12.372540 51.337041 and puts y = 0
 * where the map stands this model: GROUND above the Rathaus's own zero. The street lies 0.3 m
 * above y = 0 in the south-west, 2.9 m on the Burgplatz and about 1.4 m at the north end.
 *
 * Measured: outline and bridge, OpenStreetMap relation/277360 and way/41803565 (ODbL), which DOM1
 *   confirms; the bridge runs on to the Rathaus's wall as measured. Eaves, ridges, gables, turret, roof
 *   towers, vents, chimney, courtyard hall: LoD2, DOM1, DGM1 and DOP20,
 *   https://www.geodaten.sachsen.de/ (GeoSN, DL-DE-BY-2.0).
 * From photos (Wikimedia Commons): Chabe01, "Stadthaus - Leipzig (DED5) - 2025-11-25 - 1, 2, 4, 6, 7, 8.jpg"
 *   and "Bâtiment Connexion Neues Rathaus Stadthaus ... - 4.jpg" (CC BY-SA 4.0); Tuxyso, "Brücke Neues
 *   Rathaus Stadthaus Leipzig 2013.jpg" and "Neues Rathaus Leipzig von Panorama Tower 2013.jpg"
 *   (CC BY-SA 3.0); Krzysztof Golik, "Stadthaus in Leipzig (2).jpg" (CC BY-SA 4.0); Andreas Wolf 01,
 *   "Stadthaus mit Trias-Gebäude (links).jpg" (CC BY-SA 4.0); Frank Vincentz, "Leipzig - Burgplatz -
 *   Stadthaus 01 ies.jpg", "... Markgrafenstraße + Stadthaus 01 ies.jpg", "... Lotterstraße + Neues
 *   Rathaus + Stadthaus 02 ies.jpg" (CC BY-SA 3.0); Joachim Köhler, "Leipzig-Burgplatz-und-Neues-
 *   Rathaus-BlaueStunde-IMG 2954-8x5B-360x180G-PanoS-08-11-2024.jpg" (CC BY-SA 4.0). Storey heights
 *   are fitted to them.
 * Night: Köhler's photo shows only street lamps lighting the walls, so nothing here is floodlit.
 * Estimated: ornament depths, the middle string course (12.5-13.4 m by three photos, 12.8 here; the
 *   Rathaus's own is modelled at 11.6), the slopes on the courtyard side.
 * Invented: the courtyard windows and those of the north wing (detail model only).
 * Left out: most masks and reliefs, downpipes, window grilles, most of the ashlar joints, the gilding of
 *   the door grilles and finials (six materials), the strip of attic windows between two roof steps on
 *   the courtyard side of the west wing (seen in the Panorama Tower photo).
 * No mapped road runs over the bridge; Lotterstrasse (way/24596526, way/24596527) runs under its arch.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { PALETTE, finish } from './palette'
import { closed } from './close-backs'
import { kit, range, STONE, TRIM, TILE, COPPER, type XY, type Win } from './leipzig-neues-rathaus'

const GLASS = { ...PALETTE.window, color: 0x4e5963 }
const WOOD = finish('leipzig-red-oak', 0x6e3b2b) // portal doors and shop doors
const ANCHOR: XY = [38.32, 76.73]
/** Height of this model's y = 0 over the Rathaus's: both stand 0.3 m under the lowest ground at their own feet. */
export const GROUND = 0.8

// ===== Levels =====================================================================
const G0 = GROUND, Z1 = 12.8, EAVE = 25.6, KINK = 28.9, RIDGE = 36.9
/** Drawn street level along the fronts. */
const street = (x: number, y: number) => {
  if (x < -20) return 1.05
  if (y < 70) return x > 46 ? 3.75 : 1.4 + ((x + 24) * 2.2) / 70
  return Math.max(2.2, 3.75 - Math.max(0, y - 80) * 0.037)
}
type Bay = { c: number; k: 'h' | 'p'; no?: string; w?: number }

function build(detail: boolean) {
  const stone = new Part(), trim = new Part(), tile = new Part(), copper = new Part(), win = new Part(), wood = new Part()
  const K = kit(detail, stone, trim, tile, copper, win)
  const { poly, face, mould, cor, lathe, ring, faces, vent, urn, obelisk } = K
  type Face = ReturnType<typeof face>
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t

  // ===== Plan ====================================================================
  const W0: XY = [-22.0, 114.9], W1: XY = [-30.7, 69.4], I: XY = [-23.2, 67.6], S0: XY = [-23.2, 62.2], S1: XY = [49.7, 62.2], E1: XY = [49.7, 82.7], N1: XY = [16, 124.7], N2: XY = [7.7, 118.2]
  const west = face(W0, W1), south = face(S0, S1), east = face(S1, E1), north = face(E1, N1)
  const sx = (x: number) => x - S0[0], ey = (y: number) => y - S1[1]
  const GW = 5.85 // half a gable
  const gS = [-13.1, 3.3, 19.7, 36.1].map(sx), gE = ey(71.5), gN = [10.4, 27.2, 44], gW = [5.8, 22.3, 38.7]
  const at = (f: Face, s: number, d = 0): XY => { const q = f.P(s, 0, d); return [q[0], q[1]] }

  /** A rough ashlar course: its bevels catch the light. */
  const course = (f: Face, l: number, r: number, a: number, z: number, d = 0.22, b = 0.17) => {
    poly(stone, [f.P(l, a + b, d), f.P(r, a + b, d), f.P(r, z - b, d), f.P(l, z - b, d)], f.n)
    poly(stone, [f.P(l, z - b, d), f.P(r, z - b, d), f.P(r, z, 0), f.P(l, z, 0)], [f.n[0], f.n[1], 1])
    poly(stone, [f.P(l, a, 0), f.P(r, a, 0), f.P(r, a + b, d), f.P(l, a + b, d)], [f.n[0], f.n[1], -1])
    for (const [s, e] of [[l, -1], [r, 1]]) poly(stone, [f.P(s, a, 0), f.P(s, a + b, d), f.P(s, z - b, d), f.P(s, z, 0)], [f.u[0] * e, f.u[1] * e, 0])
  }

  // ===== Windows of a front =========================================================
  function front(f: Face, s0: number, s1: number, bays: Bay[], o: { shops?: boolean; flat?: (s: number) => boolean } = {}) {
    const gnd = (s: number) => { const q = f.P(s, 0); return street(q[0], q[1]) }
    if (!detail) {
      f.wall(stone, s0, s1, G0, EAVE - 0.1)
      for (const b of bays) {
        const w = b.w ?? 1.9, g = gnd(b.c), no = b.no ?? ''
        if (!no.includes('g')) f.pane(b.c, o.shops && b.k === 'p' ? 2.6 : 1.5, o.shops ? g + 0.2 : Math.max(3.4, g + 1.2), 6.6, 0)
        if (!no.includes('f')) f.pane(b.c, 1.9, 8.2, 11.4, 0)
        if (!no.includes('u')) f.block(win, b.c - w / 2, b.c + w / 2, 13.3, 24.5, 0, 0.12, 'lr'); else f.pane(b.c, w, 22.6, 24.5, 0)
      }
      for (const [a, z] of [[16.1, 18], [20.7, 22.6], [24.3, EAVE - 0.1]]) f.block(stone, s0, s1, a, z, 0, 0.22, 'tblr')
      return
    }
    f.grid(stone, s0, s1, G0, Z1 - 0.2, bays.map((b): Win[] => {
      const g = gnd(b.c), no = b.no ?? '', l: Win[] = []
      const shop = o.shops && b.k === 'p' || (o.shops && gN.some((c) => Math.abs(c - b.c) < 0.1))
      if (!no.includes('g')) l.push(o.shops ? (shop ? { c: b.c, w: 2.7, b: g + 0.12, t: 7, arch: true, frame: 0.2, dep: 0.5, v: 1 } : { c: b.c, w: 1.3, b: g + 0.1, t: 5.6, frame: 0.2, dep: 0.5, glass: wood }) : o.flat?.(b.c) ? { c: b.c, w: 1.9, b: 4.9, t: 6.6, v: 1, frame: 0.2, dep: 0.5 } : { c: b.c, w: 1.6, b: Math.max(3.4, g + 1.5), t: 6.5, arch: true, dep: 0.5, frame: 0.2 })
      if (!no.includes('f')) l.push(o.shops ? { c: b.c, w: 1.9, b: 8.9, t: 11.2, v: 1, frame: 0.2, dep: 0.45 } : { c: b.c, w: 2.1, b: 8.2, t: 11.5, arch: true, v: 1, h: 1, frame: 0.2, dep: 0.5 })
      if (no.includes('x')) l.push({ c: b.c, w: 4.3, b: 3.9, t: 8.3, arch: true, dep: 0.1, glass: new Part() }) // the way into the portal's porch
      return l
    }))
    f.grid(stone, s0, s1, Z1 - 0.2, EAVE - 0.3, bays.map((b): Win[] => {
      const w = b.w ?? 1.85, v = w > 2.5 ? 2 : 1, no = b.no ?? ''
      const C: Win[] = w > 2.5 ? [{ c: b.c, w, b: 22.7, t: 24.6, v: 1, frame: 0.2 }] : [{ c: b.c, w, b: 22.7, t: 24.6, v, frame: 0.2 }]
      return no.includes('u') ? C : [{ c: b.c, w, b: 13.2, t: 15.9, v, frame: 0.2 }, { c: b.c, w, b: 18, t: 20.7, v, h: 0, frame: 0.2 }, ...C]
    }))
    // rough courses on the piers of the base
    const cs = [...bays].sort((a, b) => a.c - b.c)
    range(cs.length + 1).forEach((i) => {
      const L = cs[i - 1], Q = cs[i], half = (b: Bay, up: boolean) => (b.no?.includes('x') ? 3.1 : b.no?.includes(up ? 'f' : 'g') ? 1.5 : up ? 1.4 : o.shops ? (b.k === 'p' || gN.some((c) => Math.abs(c - b.c) < 0.1) ? 1.65 : 0.95) : 1.2)
      for (const [a, z, up] of [[4.75, 5.45, 0], [5.8, 6.5, 0], [8.75, 9.45, 1], [9.85, 10.55, 1]]) {
        const l = L ? L.c + half(L, !!up) : s0 + 0.02, q = Q ? Q.c - half(Q, !!up) : s1 - 0.02
        if (q - l > 0.6) course(f, l, q, a, z)
      }
    })
    const gate = bays.find((b) => b.no?.includes('x')) // the band stops at the portal
    if (gate) { course(f, s0, gate.c - 3.1, 7, 7.75); course(f, gate.c + 3.1, s1, 7, 7.75) } else course(f, s0, s1, 7, 7.75)
    for (const b of bays) {
      const w = b.w ?? 1.85, no = b.no ?? ''
      if (!no.includes('f')) f.block(trim, b.c - 1.4, b.c + 1.4, 7.85, 8.15, 0, 0.3)
      if (no.includes('u')) continue
      f.block(trim, b.c - w / 2 - 0.12, b.c + w / 2 + 0.12, 17.72, 18, 0, 0.18) // sill
      f.block(trim, b.c - w / 2 + 0.15, b.c + w / 2 - 0.15, 16.4, 17.3, 0, 0.12, 'lrt')
      if (b.k === 'h') { // the curved hood on scrolls
        const h = w / 2 + 0.55, n = 5, up = range(n + 1).map((i): XY => { const t = 1 - (2 * i) / n; return [b.c + h * 0.72 * t, 21.35 + 0.72 * Math.cos((t * Math.PI) / 2)] }), lo = range(n + 1).map((i): XY => { const t = -1 + (2 * i) / n; return [b.c + h * 0.62 * t, 20.95 + 0.5 * Math.cos((t * Math.PI) / 2)] })
        const O: XY[] = [[b.c + h, 20.95], [b.c + h, 21.3], ...up, [b.c - h, 21.3], [b.c - h, 20.95]], N = [...lo]
        // front face as strips between the lower and the upper curve, then the rims
        const lower: XY[] = [[b.c - h, 20.95], ...N, [b.c + h, 20.95]], upper: XY[] = [[b.c - h, 21.3], ...[...up].reverse(), [b.c + h, 21.3]], D = 0.55
        for (const i of range(lower.length - 1)) {
          const [a, c, d, e] = [lower[i], lower[i + 1], upper[i + 1], upper[i]]
          poly(trim, [f.P(a[0], a[1], D), f.P(c[0], c[1], D), f.P(d[0], d[1], D), f.P(e[0], e[1], D)], f.n)
          poly(trim, [f.P(e[0], e[1], D), f.P(d[0], d[1], D), f.P(d[0], d[1], 0), f.P(e[0], e[1], 0)], UP)
          poly(trim, [f.P(a[0], a[1], D), f.P(c[0], c[1], D), f.P(c[0], c[1], 0), f.P(a[0], a[1], 0)], DOWN)
        }
        for (const [s, e] of [[b.c - h, -1], [b.c + h, 1]]) poly(trim, [f.P(s, 20.95, 0), f.P(s, 20.95, D), f.P(s, 21.3, D), f.P(s, 21.3, 0)], [f.u[0] * e, f.u[1] * e, 0])
        for (const e of [-1, 1]) f.block(trim, b.c + e * (h - 0.14) - 0.14, b.c + e * (h - 0.14) + 0.14, 20.2, 20.96, 0, 0.36, 'lrb')
        void O
      }
    }
  }
  /** Broad flat piers between the columns of hooded windows. */
  const piers = (f: Face, c: number) => { if (detail) for (const e of [-1, 1]) { f.block(stone, c + e * 2.05 - 0.62, c + e * 2.05 + 0.62, Z1, 21.9, 0, 0.2) } }

  // ===== The scrolled gables ==========================================================
  const PROF: XY[] = detail
    ? [[GW, 29.8], [GW + 0.1, 30.6], [5.45, 31.05], [4.75, 31.2], [4.0, 31.9], [3.35, 33], [2.95, 34.2], [2.6, 35.3], [2.1, 36.3], [1.35, 37.05], [0.5, 37.4]]
    : [[GW, 30.7], [4.6, 31.3], [3.3, 33.1], [2.6, 35.3], [1.35, 37.05], [0.5, 37.4]]
  function gable(f: Face, c: number, head: 'oval' | 'slits') {
    const D0 = -0.7, z0 = EAVE - 0.3
    if (!detail) {
      const q: XY[] = [[GW, z0], ...PROF]
      f.prism(stone, [...q.map(([a, z]): XY => [c + a, z]), ...[...q].reverse().map(([a, z]): XY => [c - a, z])], D0, 0, true, [c, 31])
      for (const e of [-1, 1]) f.pane(c + e * 2.45, 3.9, 26, 27.8)
      f.pane(c, 2.6, 30, 31.5); f.block(trim, c - 2, c + 2, 31.8, 32.6, 0, 0.35)
      const q2 = f.P(c, 0, -0.35); lathe(trim, q2[0], q2[1], [[0.5, 37.3], [0.55, 38], [0, 38.4]], 4)
      return
    }
    f.wall(stone, c - GW, c + GW, z0, 29.8, range(5).map((i) => ({ c: c + (i - 2) * 1.9, w: 1.1, b: 26.05, t: 27.85, frame: 0.18, h: 0 })))
    f.wall(stone, c - 2.4, c + 2.4, 29.8, 32.8, [-0.85, 0.85].map((x) => ({ c: c + x, w: 1, b: 30.1, t: 31.6, frame: 0.18 })))
    f.wall(stone, c - 2.4, c + 2.4, 32.8, 35.3, head === 'oval' ? [{ c, w: 1.5, b: 34.2, t: 35.1, oval: true, dep: 0.4, frame: 0.18, glass: copper }] : [-0.55, 0, 0.55].map((x) => ({ c: c + x, w: 0.3, b: 33.9, t: 35, dep: 0.4 })))
    for (const e of [-1, 1]) {
      const X = (s: number) => c + e * s
      for (const i of range(PROF.length - 1)) {
        const [a, za] = PROF[i], [b, zb] = PROF[i + 1], inn = zb <= 35.31 ? 2.4 : 0
        poly(stone, [f.P(X(inn), za), f.P(X(a), za), f.P(X(b), zb), f.P(X(inn), zb)], f.n)
        poly(stone, [f.P(X(0), za, D0), f.P(X(a), za, D0), f.P(X(b), zb, D0), f.P(X(0), zb, D0)], [-f.n[0], -f.n[1], 0])
        // the coping: a rim that stands proud of the face
        const l = Math.hypot(b - a, zb - za), nx = (zb - za) / l, nz = -(b - a) / l, k = 0.14, O = 0.12
        const N = (j: number): XY => { // mitred with the next piece
          const n1 = (u: XY, v: XY): XY => { const m = Math.hypot(v[0] - u[0], v[1] - u[1]); return [(v[1] - u[1]) / m, -(v[0] - u[0]) / m] }
          const A = n1(PROF[Math.max(0, j - 1)], PROF[Math.max(1, j)]), B = n1(PROF[Math.min(j, PROF.length - 2)], PROF[Math.min(j + 1, PROF.length - 1)]), q = Math.max(0.6, 1 + A[0] * B[0] + A[1] * B[1])
          return [(A[0] + B[0]) / q, (A[1] + B[1]) / q]
        }
        const Na = N(i), Nb = N(i + 1), oa: XY = [a + Na[0] * O, za + Na[1] * O], ob: XY = [b + Nb[0] * O, zb + Nb[1] * O], ia: XY = [a - Na[0] * 0.22, za - Na[1] * 0.22], ib: XY = [b - Nb[0] * 0.22, zb - Nb[1] * 0.22]
        poly(trim, [f.P(X(oa[0]), oa[1], D0 - 0.06), f.P(X(ob[0]), ob[1], D0 - 0.06), f.P(X(ob[0]), ob[1], k), f.P(X(oa[0]), oa[1], k)], [f.u[0] * e * nx, f.u[1] * e * nx, nz])
        poly(trim, [f.P(X(a), za, D0 - 0.06), f.P(X(b), zb, D0 - 0.06), f.P(X(ob[0]), ob[1], D0 - 0.06), f.P(X(oa[0]), oa[1], D0 - 0.06)], [-f.n[0], -f.n[1], 0])
        if (!i) for (const [q, d0, d1] of [[ia, 0, k], [[a, za], D0 - 0.06, 0]] as [XY, number, number][]) poly(trim, [f.P(X(q[0]), q[1], d0), f.P(X(oa[0]), oa[1], d0), f.P(X(oa[0]), oa[1], d1), f.P(X(q[0]), q[1], d1)], DOWN)
        poly(trim, [f.P(X(ia[0]), ia[1], k), f.P(X(ib[0]), ib[1], k), f.P(X(ob[0]), ob[1], k), f.P(X(oa[0]), oa[1], k)], f.n)
        poly(trim, [f.P(X(ia[0]), ia[1], 0), f.P(X(ib[0]), ib[1], 0), f.P(X(ib[0]), ib[1], k), f.P(X(ia[0]), ia[1], k)], [-f.u[0] * e * nx, -f.u[1] * e * nx, -nz])
      }
      poly(stone, [f.P(X(GW), z0, D0), f.P(X(GW), z0, 0), f.P(X(GW), 29.8, 0), f.P(X(GW), 29.8, D0)], [f.u[0] * e, f.u[1] * e, 0])
      f.prism(trim, range(6).map((i): XY => [X(3.55) + 0.42 * Math.sin((i * Math.PI) / 3), 30.6 + 0.62 * Math.cos((i * Math.PI) / 3)]), 0, 0.2, false) // cartouches
    }
    f.block(trim, c - 0.62, c + 0.62, 37.25, 37.53, D0 - 0.07, 0.2, 'lrtbk')
    // the window of two lights: pediment and curved balcony
    f.prism(trim, [[c - 1.95, 31.95], [c + 1.95, 31.95], [c + 1.95, 32.2], [c, 33.1], [c - 1.95, 32.2]], 0, 0.45, false)
    for (const e of [-1, 1]) f.block(trim, c + e * 1.62 - 0.14, c + e * 1.62 + 0.14, 29.7, 31.96, 0, 0.25, 'lr')
    const m = 5, bow = range(m + 1).map((i): [number, number] => { const t = -1 + (2 * i) / m; return [c + 1.75 * t, 0.15 + 0.6 * Math.cos((t * Math.PI) / 2)] })
    for (const i of range(m)) {
      const [a, da] = bow[i], [b, db] = bow[i + 1], M = (a + b) / 2 - c
      poly(trim, [f.P(a, 28.9, da * 0.8), f.P(b, 28.9, db * 0.8), f.P(b, 29.75, db), f.P(a, 29.75, da)], [f.n[0] + f.u[0] * M * 0.3, f.n[1] + f.u[1] * M * 0.3, 0])
      poly(trim, [f.P(a, 29.75, da), f.P(b, 29.75, db), f.P(b, 29.75, 0), f.P(a, 29.75, 0)], UP)
      poly(trim, [f.P(a, 28.9, da * 0.8), f.P(b, 28.9, db * 0.8), f.P(b, 28.6, 0), f.P(a, 28.6, 0)], DOWN)
    }
    for (const [s, i, e] of [[c - 1.75, 0, -1], [c + 1.75, m, 1]]) poly(trim, [f.P(s, 28.6, 0), f.P(s, 28.9, bow[i][1] * 0.8), f.P(s, 29.75, bow[i][1]), f.P(s, 29.75, 0)], [f.u[0] * e, f.u[1] * e, 0])
    const q = f.P(c, 0, -0.28); lathe(trim, q[0], q[1], [[0.42, 37.4], [0.34, 37.65], [0.5, 37.85], [0.5, 38.2], [0.3, 38.45], [0, 38.5]], 6)
  }
  /** The tiled roof behind a gable, and its cheeks beside the mansard. */
  const cross = (f: Face, c: number, run = 6.2) => {
    const zl = 29.7, zt = 36.75, back = 1.3 + ((zl - KINK) / (RIDGE - KINK)) * 4.9
    for (const e of [-1, 1]) {
      const s = c + e * GW
      poly(tile, [f.P(s, zl, -0.7), f.P(s, zl, -back), f.P(c, zt, -run), f.P(c, zt, -0.7)], [f.u[0] * e, f.u[1] * e, 0.8])
      poly(s < 0 ? stone : tile, [f.P(s, EAVE - 0.4, -0.7), f.P(s, zl, -0.7), f.P(s, zl, -back), f.P(s, KINK, -1.35), f.P(s, EAVE - 0.4, -1.35)], [f.u[0] * e, f.u[1] * e, 0])
    }
  }

  // ===== The four fronts ==============================================================
  const mod = (c: number, i: number): Bay[] => [{ c: c - 4.1, k: 'h' }, { c, k: 'h' }, { c: c + 4.1, k: 'h' }, ...(i ? [{ c: c + 8.2, k: 'p' } as Bay] : [])]
  const bS: Bay[] = [{ c: sx(-21.35), k: 'p' }, ...gS.flatMap((c, i) => mod(c, i < 3 ? 1 : 0)), { c: sx(43.5), k: 'h', no: 'g' }]
  bS.forEach((b) => { if (Math.abs(b.c - gS[3]) < 0.1) b.no = 'fu' })
  front(south, 0, south.w, bS, { flat: (s) => s > sx(27) })
  front(north, 0, north.w, [{ c: 2.3, k: 'p' }, ...gN.flatMap((c, i) => mod(c, i < 2 ? 1 : 0)), { c: 52, k: 'p' }], { shops: true })
  // along the west front the module runs the other way
  const bW: Bay[] = gW.flatMap((c, i): Bay[] => [...(i ? [{ c: c - 8.2, k: 'p' } as Bay] : []), { c: c - 4.1, k: 'h' }, { c, k: 'h', no: i ? '' : 'gf' }, { c: c + 4.1, k: 'h' }])
  front(west, 0, west.w, bW)
  for (const f of [face(W1, I), face(I, S0)]) f.wall(stone, 0, f.w, G0, EAVE - 0.1) // over the terrace
  const PC = ey(77.6) // the portal
  front(east, 0, east.w, [{ c: ey(67.7), k: 'h' }, { c: ey(71.9), k: 'h' }, { c: PC, k: 'h', no: 'gfx', w: 2.8 }], { flat: () => true })
  for (const c of gS) { if (c < sx(30)) piers(south, c); gable(south, c, 'slits'); cross(south, c) }
  for (const c of gN) { piers(north, c); gable(north, c, 'slits'); cross(north, c) }
  for (const c of gW) { piers(west, c); gable(west, c, 'oval'); cross(west, c) }
  gable(east, gE, 'oval'); cross(east, gE)
  { const q = east.P(gE + GW - 0.35, 0, -0.35); obelisk(q[0], q[1], detail ? 30.6 : 30.1, detail ? 3 : 3.5) }

  // ===== Roofs: a mansard between the gables, one ridge round the house ====================
  const chain: XY[] = [W0, W1, I, S0, S1, E1, N1]
  const seg = (...p: XY[]) => { // one stretch of eaves
    mould(tile, p, [[0.42, EAVE + 0.12], [-1.3, KINK]], false, false)
    if (detail) mould(copper, p, [[-0.02, EAVE - 0.3], [0.5, EAVE - 0.2], [0.55, EAVE + 0.15], [0.36, EAVE + 0.17], [-0.02, EAVE + 0.86]])
    else mould(copper, p, [[-0.02, EAVE - 0.35], [0.5, EAVE + 0.06], [-0.02, EAVE + 0.8]])
  }
  seg(at(west, gW[2] + GW), W1, I, S0, at(south, gS[0] - GW))
  for (const i of [0, 1, 2]) seg(at(south, gS[i] + GW), at(south, gS[i + 1] - GW))
  seg(at(south, gS[3] + GW), [45.7, 62.2]) // up to the turret, which stands in the corner
  seg(at(east, gE + GW), E1, at(north, gN[0] - GW))
  for (const i of [0, 1]) { seg(at(north, gN[i] + GW), at(north, gN[i + 1] - GW)); seg(at(west, gW[i] + GW), at(west, gW[i + 1] - GW)) }
  const B3: XY = [12, 110.2], B4: XY = [22.9, 98] // the back of the wing on Markgrafenstrasse
  seg(at(north, gN[2] + GW), N1, N2, B3, B4)
  /** A chain of corners moved out by d (in, when negative); `next` gives the direction after the last one. */
  const off = (d: number, pts = chain, next: XY | null = N2): XY[] => pts.map((p, i) => {
    const dir = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
    const A = i ? dir(pts[i - 1], p) : dir(p, pts[1]), B = i < pts.length - 1 ? dir(p, pts[i + 1]) : next ? dir(p, next) : A, nx = A[1] + B[1], ny = -A[0] - B[0], k = 2 / (nx * nx + ny * ny)
    return [p[0] + nx * k * d, p[1] + ny * k * d]
  })
  const Kk = off(-1.3), R = off(-6.2)
  R[6] = at(north, north.w - 5.6, -6.2)
  const V = (p: XY, z: number): V3 => [p[0], p[1], z]
  for (const i of range(chain.length - 1)) {
    const e = face(chain[i], chain[i + 1]).n
    poly(tile, [V(Kk[i], KINK), V(Kk[i + 1], KINK), V(R[i + 1], RIDGE), V(R[i], RIDGE)], [e[0] * 0.8, e[1] * 0.8, 1])
  }
  // the hipped end of the wing on Markgrafenstrasse
  const Kb = off(-1.3, [N1, N2, B3, B4], null)
  { const h = face(N1, N2); poly(tile, [V(Kk[6], KINK), V(Kb[1], KINK), V(R[6], RIDGE)], [h.n[0], h.n[1], 1]) }
  // courtyard side
  const CE = 27.6 // courtyard eaves
  const court: XY[] = [[-8.6, 75.2], [-3.7, 75.2], [-3.7, 78.2], [21.9, 78.2], [21.9, 75.2], [27, 75.2], [27, 82.5], [29.5, 82.5], [29.5, 90], [22.9, 98], [-12.6, 98], [-14.7, 89], [-10.7, 88.2], [-10.7, 82.5], [-8.6, 82.5]]
  const T1: XY = [-16.8, 82.85], T2: XY = [-14, 68.4], Wr = at(west, 31.5, -6.2), Pn = at(north, 12, -6.2), P1: XY = [33.9, 82.85], P0: XY = [33.9, 68.4]
  poly(tile, [V(R[1], RIDGE), V(R[2], RIDGE), V(T1, RIDGE), V(Wr, RIDGE)], UP)
  poly(tile, [V(R[2], RIDGE), V(R[3], RIDGE), V(T2, RIDGE), V(T1, RIDGE)], UP)
  poly(copper, [V(P0, RIDGE), V(R[4], RIDGE), V(R[5], RIDGE), V(Pn, RIDGE), V(P1, RIDGE)], UP)
  const back = (q: V3[], n: V3) => poly(tile, q, [n[0], n[1], 0.7])
  const e = 0.35
  back([V(T2, RIDGE), V(P0, RIDGE), V([27 - e, 75.2 + e], CE), V([-8.6 + e, 75.2 + e], CE)], [0, 1, 0]) // south wing
  back([V(T2, RIDGE), V([-8.6 + e, 75.2 + e], CE), V([-8.6 + e, 82.5 + e], CE), V(T1, RIDGE)], [1, 0, 0])
  // round the steps of the courtyard, corner by corner, with a soffit under the two small gablets
  for (const [a, b] of [[-10.7 + e, -8.6 + e], [27 - e, 29.5 - e]]) poly(trim, [[a, 82.5, CE], [b, 82.5, CE], [b, 82.5 + e, CE], [a, 82.5 + e, CE]], DOWN)
  back([V(T1, RIDGE), V([-8.6 + e, 82.5 + e], CE), V([-10.7 + e, 82.5 + e], CE)], [0, 1, 0]); back([V(T1, RIDGE), V([-10.7 + e, 82.5 + e], CE), V([-10.7 + e, 88.2 + e], CE)], [1, 0, 0])
  back([V(T1, RIDGE), V([-10.7 + e, 88.2 + e], CE), V([-14.7 + e, 89 + e], CE)], [0, 1, 0])
  back([V(Wr, RIDGE), V(T1, RIDGE), V([-14.7 + e, 89 + e], CE), V([-12.6 + e, 98], CE), V([-8.3, 113], CE), V(R[0], RIDGE)], [1, 0, 0])
  back([V(P0, RIDGE), V(P1, RIDGE), V([27 - e, 82.5 + e], CE), V([27 - e, 75.2 + e], CE)], [-1, 0, 0]) // east wing
  back([V(P1, RIDGE), V([27 - e, 82.5 + e], CE), V([29.5 - e, 82.5 + e], CE)], [0, 1, 0]); back([V(P1, RIDGE), V([29.5 - e, 82.5 + e], CE), V([29.5 - e, 90], CE)], [-1, 0, 0])
  back([V(P1, RIDGE), V([29.5 - e, 90], CE), V([22.9 - e, 98], CE), V(Pn, RIDGE)], [-1, -0.5, 0])
  back([V(R[6], RIDGE), V(Kb[1], KINK), V(Kb[2], KINK)], [-1, -0.5, 0])
  back([V(R[6], RIDGE), V(Kb[2], KINK), V(Kb[3], KINK), V(Pn, RIDGE)], [-1, -0.5, 0])
  back([V(Kb[3], KINK), V([22.9 - e, 98], CE), V(Pn, RIDGE)], [-1, -0.5, 0])
  // the stair hall in the middle of the south wing
  { const a: V3 = [-4.1, 78.6, CE], b: V3 = [22.3, 78.6, CE], c: V3 = [16.5, 72.6, RIDGE], d: V3 = [1.7, 72.6, RIDGE], a0: V3 = [-4.1, 74, CE], b0: V3 = [22.3, 74, CE], d0: V3 = [1.7, 68.4, RIDGE], c0: V3 = [16.5, 68.4, RIDGE]
    back([a, b, c, d], [0, 1, 0]); back([a0, a, d, d0], [-1, 0, 0]); back([b0, b, c, c0], [1, 0, 0]); poly(copper, [d0, c0, c, d], UP) }
  // courtyard walls, light plaster; the windows are invented
  faces(court).forEach((f0, i) => {
    const f = face(f0.b, f0.a), n = Math.max(1, Math.round(f.w / 4.4)), top = i === 9 ? 31.2 : i === 7 ? CE + 0.62 : CE + 0.3
    if (detail && f.w > 6) f.grid(trim, 0, f.w, G0, top, range(n).map((k) => [[17.6, 20.2], [22.6, 25]].map(([b, t]) => ({ c: ((k + 0.5) * f.w) / n, w: 1.6, b, t, dep: 0.25 }))))
    else f.wall(trim, 0, f.w, G0, top)
  })

  // ===== The north wing: flat dark roof, a small onion-capped tower, the round chimney ========
  {
    const p: XY[] = [[-15, 98], [27.7, 98], [15.9, 110.2], [-12.6, 110.2]], z = 31.2
    poly(copper, p.map((q) => V(q, z)), UP)
    // where the flat roof runs in under the slopes beside it
    for (const [a, b, y, n, zb] of [[22.9, 27.7, 98, -1, CE], [-12.6, -15, 98, -1, CE], [12, 15.9, 110.2, 1, EAVE]]) poly(stone, [[a, y, zb], [b, y, z], [a, y, z]], [0, n, 0])
    const nf = face(B3, [-12.6, 110.2])
    if (detail) nf.grid(stone, 0, nf.w, G0, z, range(5).map((k) => [[13.4, 15.8], [23, 25.4]].map(([b, t]) => ({ c: (k + 0.5) * 3.9, w: 1.7, b, t, dep: 0.3 })))); else nf.wall(stone, 0, nf.w, G0, z)
    lathe(trim, -4.7, 100.9, [[3.6, z - 0.1], [3.6, 32.6], [0, 32.6]], 4, Math.PI / 4, true)
    lathe(copper, -4.7, 100.9, detail ? [[2.3, 32.4], [3.6, 32.4], [3.95, 32.6], [3.95, 32.8], [2.6, 33], [2.75, 33.8], [2.4, 34.7], [1.4, 35.5], [0.5, 36.1], [0.12, 37], [0, 38]] : [[2.3, 32.4], [3.8, 32.8], [2.6, 33.2], [2.5, 34.6], [0.5, 36.1], [0, 38]], 8, Math.PI / 8, true)
    lathe(trim, 14.8, 105.5, [[1.3, z - 0.1], [1.3, 37.4], ...(detail ? [[1.65, 37.6], [1.65, 38.2]] as XY[] : []), [0, 38.2]], detail ? 12 : 6)
    // ends of the two wings against the neighbours
    const e1 = face([-8.6, 112.9], W0); e1.wall(stone, 0, e1.w, G0, CE)
    poly(stone, [e1.P(0, CE), e1.P(e1.w, EAVE), e1.P(e1.w, EAVE + 1.1), e1.P(e1.w - 1.2, KINK + 0.25), V(R[0], RIDGE + 0.2)], e1.n)
    poly(stone, [e1.P(0, CE), e1.P(0, CE + 0.34), V(R[0], RIDGE + 0.2)], e1.n)
    const e2 = face([-9.3, 110.2], [-8.6, 112.9]); e2.wall(stone, 0, e2.w, G0, CE + 0.34)
    const e3 = face(N1, N2); e3.wall(stone, 0, e3.w, G0, EAVE)
    const e4 = face(N2, B3); e4.wall(stone, 0, e4.w, G0, EAVE)
  }
  // the low hall in the courtyard
  { const h: XY[] = [[3.8, 84.2], [20.9, 84.2], [20.9, 92.1], [3.8, 92.1]]
    faces(h).forEach((f, i) => { f.wall(trim, 0, f.w, G0, 4.1); if (i % 2) poly(trim, [f.P(0, 4.1), f.P(f.w, 4.1), f.P(f.w / 2, 5.8)], f.n) })
    for (const [y, n] of [[84.2, -1], [92.1, 1]]) poly(copper, [[3.8, y, 4.1], [20.9, y, 4.1], [20.9, 88.15, 5.8], [3.8, 88.15, 5.8]], [0, n, 2]) }

  // ===== Dormers, vents, the two white roof towers ======================================
  const dorm = (f: Face, s: number, w = 2.7) => {
    f.wall(copper, s - w / 2, s + w / 2, EAVE, 28.75, detail ? [{ c: s, w: w - 0.5, b: 26.2, t: 28.3, v: 1, dep: 0.2 }] : [], -0.15)
    if (!detail) f.pane(s, w - 0.6, 26.2, 28.3, -0.15)
    for (const e of [-1, 1]) poly(trim, [f.P(s + (e * w) / 2, EAVE, -0.15), f.P(s + (e * w) / 2, 28.75, -0.15), f.P(s + (e * w) / 2, 29.6, -1.75), f.P(s + (e * w) / 2, KINK - 0.1, -1.25)], [f.u[0] * e, f.u[1] * e, 0])
    const l = w / 2 + 0.2, A = (e: number, d: number, z: number) => f.P(s + e * l, z, d), lip = 28.68
    poly(tile, [A(-1, 0.2, lip), A(1, 0.2, lip), A(1, -2.1, 29.95), A(-1, -2.1, 29.95)], UP)
    poly(copper, [A(-1, 0.2, lip - 0.2), A(1, 0.2, lip - 0.2), A(1, 0.2, lip), A(-1, 0.2, lip)], f.n)
    poly(copper, [A(-1, 0.2, lip - 0.2), A(1, 0.2, lip - 0.2), A(1, -0.2, lip - 0.2), A(-1, -0.2, lip - 0.2)], DOWN)
    if (!detail) poly(copper, [A(-1, -0.2, lip - 0.2), A(1, -0.2, lip - 0.2), A(1, -2.1, 29.95), A(-1, -2.1, 29.95)], DOWN)
    for (const e of [-1, 1]) poly(copper, [A(e, 0.2, lip - 0.2), A(e, 0.2, lip), A(e, -2.1, 29.95), A(e, -0.2, lip - 0.2)], [f.u[0] * e, f.u[1] * e, 0])
  }
  for (const i of [0, 1, 2]) dorm(south, gS[i] + 8.2)
  dorm(south, sx(-20.9), 2.2)
  dorm(north, 2.7, 2.4); dorm(north, gN[0] + 8.4); dorm(north, gN[1] + 8.4); dorm(north, 50.95, 1.9)
  for (const i of [0, 1]) dorm(west, gW[i] + 8.2)
  dorm(face(W1, I), 4.6, 2.2); dorm(face(I, S0), 1.9, 2)
  for (const [x, y, a] of [[-1, 68.6, 0], [24.6, 68.6, 0], [-18.4, 98.4, -0.19], [32.4, 94, -0.9], [22.3, 106.6, -0.9]]) { vent(x, y, RIDGE + 0.6, a); lathe(copper, x, y, [[1.05 * Math.SQRT2, RIDGE - 3], [1.05 * Math.SQRT2, RIDGE - 0.95]], 4, a + Math.PI / 4, true) }
  for (const [x, y] of [[-18.3, 74], [36.6, 71]]) {
    const c: XY[] = [[-2.75, -2.75], [2.75, -2.75], [2.75, 2.75], [-2.75, 2.75]].map(([a, b]): XY => [x + a, y + b])
    faces(c).forEach((f) => { const l = [-1.35, 0, 1.35].map((s) => ({ c: f.w / 2 + s, w: 0.8, b: 40.9, t: 41.6, dep: 0.3, glass: copper })); if (detail) f.wall(trim, 0, f.w, 33.5, 42.2, l); else { f.wall(trim, 0, f.w, 33.5, 42.2); f.pane(f.w / 2, 3.4, 40.9, 41.6, 0, copper) } })
    const q = Math.SQRT2
    lathe(copper, x, y, [[2.75 * q, 42], [3.2 * q, 42.1], [3.2 * q, 42.3]], 4, Math.PI / 4, true)
    lathe(tile, x, y, detail ? [[3.2 * q, 42.3], [2.3 * q, 43.15], [0.1, 46]] : [[3.2 * q, 42.3], [0.1, 45.8]], 4, Math.PI / 4, true)
    lathe(copper, x, y, detail ? [[0.25, 45.7], [0.08, 46.2], [0.07, 47], [0.24, 47.2], [0.24, 47.4], [0, 47.6]] : [[0.25, 45.6], [0, 47.6]], 4)
  }

  // ===== String courses =================================================================
  const TC: XY = [48.1, 63.8] // the corner turret
  {
    const run: XY[][] = [[W0, W1], [S0, [33.45, 62.2]], [[38.35, 62.2], S1, E1, N1, N2]]
    for (const p of run) { mould(trim, p, cor(Z1, detail ? 0.35 : 0.3, 0.6)); if (detail) mould(trim, p, [[0, 22.2], [0.16, 22.25], [0.16, 22.5], [0, 22.55]]) }
    if (detail) for (const [f, cs] of [[south, gS], [north, gN], [west, gW], [east, [gE]]] as [Face, number[]][]) for (const c of cs) mould(trim, [at(f, c - GW), at(f, c + GW)], [[0, 25.35], [0.2, 25.4], [0.2, 25.65], [0, 25.7]])
  }
  if (detail) for (const [f, bays] of [[south, bS], [west, bW]] as [Face, Bay[]][]) for (const b of bays) { // keystones over the arches of the base
    if (!(b.no ?? '').includes('f')) f.prism(stone, [[b.c - 0.28, 11.35], [b.c + 0.28, 11.35], [b.c + 0.42, 12.15], [b.c - 0.42, 12.15]], 0, 0.25, false)
    if (!(b.no ?? '').includes('g')) f.prism(stone, [[b.c - 0.25, 6.4], [b.c + 0.25, 6.4], [b.c + 0.38, 7.2], [b.c - 0.38, 7.2]], 0, 0.25, false)
  }

  // ===== The corner bay on Martin-Luther-Ring, with the open porch =========================
  {
    const a = face(W0, W1), n = a.n
    const top: XY = [W1[0] + n[0] * 0.5 - a.u[0] * 0.8, W1[1] + n[1] * 0.5 - a.u[1] * 0.8], b1: XY = [-31.9, 66], b2: XY = [-28.8, 61.65], b3: XY = [-22.9, 61.65]
    const pts: XY[] = [[top[0] - n[0] * 0.6, top[1] - n[1] * 0.6], top, b1, b2, b3, [-22.9, 62.3]], T = 21.9, g = 1.05
    const fs = pts.slice(0, -1).map((p, i) => face(p, pts[i + 1]))
    fs.forEach((f, i) => {
      if (i === 0 || i === 4) { f.wall(stone, 0, f.w, G0, T); return }
      const m = f.w / 2, mid = i === 2, w = mid ? 3.3 : 2.3
      if (!detail) {
        f.wall(stone, 0, f.w, G0, T, [{ c: m, w, b: g + 0.6, t: mid ? 6.1 : 5.4, arch: true, dep: 1.3, glass: copper }])
        f.block(win, m - (mid ? 1.15 : 0.75), m + (mid ? 1.15 : 0.75), 8.9, 12, 0, 0.12); f.pane(m, 1.7, 13.4, 16); f.pane(m, 1.7, 18, 20.6)
        return
      }
      f.wall(stone, 0, f.w, G0, 8.1, [{ c: m, w, b: g + 0.6, t: mid ? 6.1 : 5.4, arch: true, dep: mid ? 2.2 : 1.2, glass: copper, frame: 0.2 }])
      f.wall(stone, 0, f.w, 8.1, Z1, [{ c: m, w: mid ? 2.5 : 1.7, b: 8.7, t: 12, arch: true, v: 1, h: 1, frame: 0.2, dep: 0.5 }])
      f.wall(stone, 0, f.w, Z1, T, [{ c: m, w: 1.75, b: 13.3, t: 16, v: 1, h: 1, frame: 0.2 }].map((x) => x))
      f.block(win, m - 0.95, m + 0.95, 17.9, 20.8, 0.02, 0.08); f.block(trim, m - 1.12, m - 0.87, 17.75, 20.95, 0, 0.2); f.block(trim, m + 0.87, m + 1.12, 17.75, 20.95, 0, 0.2); f.block(trim, m - 0.87, m + 0.87, 20.7, 20.95, 0, 0.2, 'tb'); f.block(trim, m - 0.87, m + 0.87, 17.75, 18, 0, 0.2, 'tb'); f.block(trim, m - 0.07, m + 0.07, 18, 20.7, 0.08, 0.15, 'lr')
      if (mid) { f.block(wood, m - 0.55, m + 0.55, g + 0.6, 3.75, -2.2, -2.05, 'lrt'); }
      { // rough voussoirs over the arch, stepped, the middle one highest
        const R = w / 2, zc = (mid ? 6.1 : 5.4) - R, k = mid ? 1 : 0.8
        for (const [t0, t1, len] of [[-62, -39, 0.75], [-36, -14, 1], [-11, 11, 1.25], [14, 36, 1], [39, 62, 0.75]]) { const q = (t: number, r: number): XY => [m + r * Math.sin((t * Math.PI) / 180), zc + r * Math.cos((t * Math.PI) / 180)]; f.prism(trim, [q(t0, R + 0.06), q(t1, R + 0.06), q(t1 + 1, R + len * k), q(t0 - 1, R + len * k)], 0, 0.25, false) }
      }
      for (const s of [0.34, f.w - 0.34]) { f.block(stone, s - 0.32, s + 0.32, Z1, 21.1, 0, 0.18, 'lr'); f.block(trim, s - 0.38, s + 0.38, 20.6, 21.1, 0, 0.28) }
    })
    const line = pts.slice(0, 6)
    if (detail) mould(trim, line, cor(8.3, 0.3, 0.45))
    mould(trim, line, cor(Z1, 0.35, 0.6)); mould(trim, line, cor(T, 0.4, 0.6))
    for (const [p, q] of [[b1, -1], [b2, 1]] as [XY, number][]) { // the two stout columns
      lathe(stone, p[0], p[1], detail ? [[0.95, G0], [0.95, 1.6], [0.78, 1.75], [0.74, 4.1], [0.95, 4.2], [1.05, 4.6], [1.05, 4.95], [0, 5]] : [[0.8, G0], [0.8, 4.2], [1.05, 4.6], [0, 5]], detail ? 10 : 6); void q }
    poly(copper, [...pts.slice(1, 5), S0, I, W1].map((p) => V(p, T + 0.12)), UP)
    // balustrade
    fs.slice(1, 4).forEach((f) => {
      if (!detail) { f.block(trim, 0, f.w, T + 0.05, T + 1.15, -0.3, 0, 'tk'); return }
      f.block(trim, 0, f.w, T + 0.05, T + 0.3, -0.32, 0.05, 'tklr'); f.block(trim, 0, f.w, T + 0.9, T + 1.15, -0.32, 0.05, 'tbklr')
      for (const s of [0.35, f.w - 0.35]) f.block(trim, s - 0.4, s + 0.4, T + 0.3, T + 0.9, -0.3, 0.02, 'lrk')
      const k = Math.round((f.w - 1.5) / 0.42)
      for (const i of range(k)) { const s = 0.75 + ((i + 0.5) * (f.w - 1.5)) / k; f.block(trim, s - 0.1, s + 0.1, T + 0.3, T + 0.9, -0.24, -0.04, 'lrk') }
    })
  }

  // ===== The octagonal turret on the Burgplatz ============================================
  {
    const [x, y] = TC, a = Math.PI / 8, c8 = 1 / Math.cos(a), RR = 3.05
    const oct = (r: number, z0: number, z1: number, p = stone) => lathe(p, x, y, [[r * c8, z0], [r * c8, z1]], 8, a, true)
    const out = (f: Face) => { const m = f.P(f.w / 2, 0); return m[0] > 49.4 || m[1] < 62.6 }
    if (!detail) {
      oct(RR, G0, 32.3)
      lathe(trim, x, y, [[3.05 * c8, 11.4], [3.5 * c8, 12.9], [3.5 * c8, 16.4], [3.05 * c8, 17.4]], 8, a, true)
      lathe(trim, x, y, [[3.05 * c8, 24.4], [3.6 * c8, 28.2], [3.6 * c8, 29.9], [3 * c8, 29.9]], 8, a, true)
      lathe(copper, x, y, [[3 * c8, 31.9], [3.55 * c8, 32.35], [3 * c8, 32.9], [3 * c8, 34.1], [2.1 * c8, 35.4], [0.6, 36.4], [0, 39.1]], 8, a, true)
      faces(ring(x, y, 3.5 * c8, 8, a)).filter(out).forEach((f) => { f.pane(f.w / 2, 1.7, 13.4, 16, 0, copper) })
      faces(ring(x, y, 3.3 * c8, 8, a)).filter(out).forEach((f) => { f.pane(f.w / 2, 1.3, 25.5, 27.2, 0) })
      faces(ring(x, y, RR * c8, 8, a)).filter(out).forEach((f) => { f.pane(f.w / 2, 1.5, 30.55, 31.4, 0, copper) })
    } else {
      oct(RR + 0.12, G0, 11.9)
      for (const k of range(9)) lathe(stone, x, y, [[(RR + 0.12) * c8, 3.6 + k * 0.92], [(RR + 0.26) * c8, 3.68 + k * 0.92], [(RR + 0.26) * c8, 4.3 + k * 0.92], [(RR + 0.12) * c8, 4.38 + k * 0.92]], 8, a, true)
      lathe(trim, x, y, [[3.17 * c8, 11.3], [3.3 * c8, 11.7], [3.3 * c8, 12], [3.7 * c8, 12.6], [3.7 * c8, 13.1], [3.3 * c8, 13.2]], 8, a, true)
      oct(3.3, 13.1, 16.5)
      const cage = faces(ring(x, y, 3.3 * c8, 8, a)).filter(out)
      for (const f of cage) { // the oriel behind its iron basket, a small pediment on each side
        const m = f.w / 2
        f.block(copper, m - 0.75, m + 0.75, 13.7, 15.4, 0, 0.1, 'lr'); f.prism(copper, [[m - 0.75, 15.4], [m + 0.75, 15.4], [m + 0.5, 15.95], [m, 16.2], [m - 0.5, 15.95]], 0, 0.1, false)
        for (const s of range(5)) f.block(copper, m - 1.2 + s * 0.6 - 0.05, m - 1.2 + s * 0.6 + 0.05, 13.15, 16, 0.32, 0.42, 'lrtk')
        for (const z of [13.2, 14.1, 15, 15.75]) f.block(copper, -0.182, f.w + 0.182, z, z + 0.1, 0.3, 0.44, 'tbklr')
        f.prism(trim, [[-0.15, 16.35], [f.w + 0.15, 16.35], [f.w + 0.15, 16.6], [m, 17.5], [-0.15, 16.6]], -0.4, 0.4, true, [m, 16.5])
      }
      oct(RR, 16.4, 24.5)
      { const f = faces(ring(x, y, RR * c8, 8, a)).filter(out)[3]; f?.block(trim, f.w / 2 - 0.75, f.w / 2 + 0.75, 21.6, 22.9, 0, 0.3) }
      faces(ring(x, y, RR * c8, 8, a)).forEach((f) => {
        const m = f.w / 2; f.wall(stone, 0, f.w, 24.5, 28.2, out(f) ? [{ c: m, w: 1.3, b: 25.4, t: 27.5, arch: true, dep: 0.4, v: 1, frame: 0.18 }] : [])
        // brackets at the corners carry round arches and the balcony
        if (!out(f)) return
        for (const s of [0, f.w]) f.block(trim, s - 0.2, s + 0.2, 25.6, 27.9, 0, 0.5, 'lrb')
        for (const s of [0, f.w]) f.block(trim, s - 0.15, s + 0.15, 24.6, 25.6, 0, 0.25, 'lrb')
      })
      lathe(trim, x, y, [[3.05 * c8, 27.75], [3.6 * c8, 28], [3.7 * c8, 28.45], [3.7 * c8, 28.7], [2.85 * c8, 28.7]], 8, a, true)
      faces(ring(x, y, 2.85 * c8, 8, a)).forEach((f) => f.wall(stone, 0, f.w, 28.65, 32.2, out(f) ? [{ c: f.w / 2, w: 1.6, b: 30.6, t: 31.5, oval: true, dep: 0.45, glass: copper }] : []))
      lathe(trim, x, y, [[2.8 * c8, 31.75], [3 * c8, 31.8], [3.4 * c8, 32.3]], 8, a, true)
      for (const f of faces(ring(x, y, 3.6 * c8, 8, a)).filter(out)) {
        f.block(trim, 0, f.w, 29.65, 29.9, -0.3, 0.05, 'tbk')
        for (const s of [0.18, f.w - 0.18]) f.block(trim, s - 0.2, s + 0.2, 28.65, 29.7, -0.3, 0.05, 'lrk')
        for (const i of range(5)) f.block(trim, 0.55 + i * 0.47 - 0.09, 0.55 + i * 0.47 + 0.09, 28.65, 29.7, -0.22, -0.04, 'lrk')
      }
      lathe(copper, x, y, [[2.5 * c8, 32.2], [3.5 * c8, 32.28], [3.56 * c8, 32.55], [2.95 * c8, 32.85], [3.05 * c8, 33.6], [2.92 * c8, 34.4], [2.5 * c8, 35.1], [1.9, 35.65], [1.05, 36.1], [0.55, 36.6], [0.25, 37.3], [0.12, 38.4]], 16, a / 2, true)
      lathe(copper, x, y, [[0.12, 38.3], [0.32, 38.6], [0.32, 38.85], [0, 39.15]], 6)
    }
  }

  // ===== The portal on the Burgplatz =====================================================
  {
    const f = east, c = PC, D = 0.7, g = 3.8, B = -1.4 // B: the back of the porch, 2.1 m behind the front of the arch
    const curve: XY[] = [[2.25, 10.8], [1.9, 10.87], [1.65, 11.1], [1.42, 11.45], [1.05, 11.78], [0.55, 12], [0, 12.08]]
    const hood: XY[] = [...curve.map(([a, z]): XY => [c - a, z]), ...curve.slice(0, -1).reverse().map(([a, z]): XY => [c + a, z])]
    const cheeks = () => { for (const [s, e] of [[c - 3.1, -1], [c + 3.1, 1]]) poly(stone, [f.P(s, G0, 0), f.P(s, G0, D), f.P(s, 9.3, D), f.P(s, 9.3, 0)], [f.u[0] * e, f.u[1] * e, 0]) }
    if (!detail) {
      f.wall(stone, c - 3.1, c + 3.1, G0, 9.3, [{ c, w: 4.3, b: g + 0.1, t: 8.3, arch: true, dep: 0.6, glass: copper }], D); cheeks()
      f.block(trim, c - 3.4, c + 3.4, 9.3, 9.9, 0, D + 0.3)
      f.prism(stone, [[c - 2.6, 9.9], [c + 2.6, 9.9], [c + 2.25, 10.8], [c + 1.42, 11.45], [c, 12.08], [c - 1.42, 11.45], [c - 2.25, 10.8]], 0, 0.3, false, [c, 10.5])
      f.pane(c, 2.3, 10.2, 11.3, 0.3)
    } else {
      f.wall(stone, c - 3.1, c + 3.1, G0, 9.3, [{ c, w: 4.3, b: g + 0.1, t: 8.3, arch: true, dep: D, glass: new Part() }], D); cheeks()
      // the porch: dark, for the shade in it
      f.wall(copper, c - 2.15, c + 2.15, g + 0.1, 8.3, [{ c, w: 4.3, b: g + 0.1, t: 8.3, arch: true, dep: B * -1 - 0.1, glass: copper }], -0.1)
      for (const e of [-1, 1]) {
        f.block(stone, c + e * 2.65 - 0.42, c + e * 2.65 + 0.42, G0, 5.2, D, D + 0.25); f.block(stone, c + e * 2.65 - 0.34, c + e * 2.65 + 0.34, 5.2, 9.3, D, D + 0.17, 'lr'); f.block(stone, c + e * 2.65 - 0.46, c + e * 2.65 + 0.46, 8.1, 8.8, D, D + 0.32)
        const dc = c + e * 1.02, head = (r: number, z: number): XY[] => range(7).map((i): XY => [dc + r * Math.cos((i * Math.PI) / 6), z + r * 0.95 * Math.sin((i * Math.PI) / 6)])
        f.prism(stone, [[dc - 0.88, g + 0.1], [dc + 0.88, g + 0.1], ...head(0.88, 6.25)], B, B + 0.1, false, [dc, 5.5]) // the stone surround
        f.block(wood, dc - 0.7, dc + 0.7, g + 0.1, 6, B + 0.1, B + 0.2, 'lrt')
        f.prism(copper, head(0.68, 6.25), B + 0.1, B + 0.18, false, [dc, 6.5])
      }
      f.prism(stone, [[c - 0.55, 8.15], [c + 0.55, 8.15], [c + 0.75, 9.25], [c - 0.75, 9.25]], D, D + 0.2, false) // the eagle's keystone
      f.block(stone, c - 3.3, c + 3.3, 9.3, 9.55, 0, D + 0.3); f.block(trim, c - 3.5, c + 3.5, 9.55, 9.95, 0, D + 0.55)
      // the attic: an oval window under a hood that swings up between the two urn piers
      const A = 0.3
      f.wall(stone, c - 1.42, c + 1.42, 9.95, 11.45, [{ c, w: 2.35, b: 10.15, t: 11.3, oval: true, dep: 0.22, v: 2, h: 0, raised: true, frame: 0.13 }], A)
      f.prism(stone, hood.filter(([, z]) => z > 11.44), 0, A, false)
      for (const e of [-1, 1]) for (const i of range(3)) { const [a, za] = curve[i], [b, zb] = curve[i + 1]; poly(stone, [f.P(c + e * a, 9.95, A), f.P(c + e * b, 9.95, A), f.P(c + e * b, zb, A), f.P(c + e * a, za, A)], f.n) }
      const N = hood.map((_, i): XY => { const a = hood[Math.max(0, i - 1)], b = hood[Math.min(hood.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] })
      const off = (k: number): XY[] => hood.map(([a, z], i) => [a + N[i][0] * k, z + N[i][1] * k]), lo = off(-0.1), up = off(0.1), F = A + 0.32
      for (const i of range(hood.length - 1)) {
        const n = N[i], X = f.u[0] * (n[0] + N[i + 1][0]), Y = f.u[1] * (n[0] + N[i + 1][0]), Z = n[1] + N[i + 1][1]
        poly(trim, [f.P(...lo[i], F), f.P(...lo[i + 1], F), f.P(...up[i + 1], F), f.P(...up[i], F)], f.n)
        poly(trim, [f.P(...up[i], F), f.P(...up[i + 1], F), f.P(...up[i + 1], 0), f.P(...up[i], 0)], [X, Y, Z])
        poly(trim, [f.P(...lo[i], F), f.P(...lo[i + 1], F), f.P(...lo[i + 1], A), f.P(...lo[i], A)], [-X, -Y, -Z])
      }
      for (const e of [-1, 1]) { f.block(stone, c + e * 2.65 - 0.42, c + e * 2.65 + 0.42, 9.95, 11.2, 0, 0.8); f.block(trim, c + e * 2.65 - 0.48, c + e * 2.65 + 0.48, 11.2, 11.35, 0, 0.88); const q = f.P(c + e * 2.65, 0, 0.42); lathe(stone, q[0], q[1], [[0.24, 11.3], [0.42, 11.65], [0.42, 11.95], [0, 12.25]], 6) }
    }
  }
  // the copper canopy over the register office's door, on two curved brackets
  {
    const f = west, c = gW[0], z = 6.6, w = 3
    const q = (s: number, zz: number, d: number) => f.P(c + s, zz, d)
    if (detail) { f.block(trim, c - 1.5, c + 1.5, G0, 5.2, 0, 0.12); f.block(wood, c - 1.15, c + 1.15, 1.45, 4.4, 0.1, 0.2) } else f.pane(c, 2.2, 1.15, 4.4, 0, wood)
    f.block(copper, c - w, c + w, z - 0.35, z, 0, 4.3)
    poly(copper, [q(-w, z, 4.3), q(w, z, 4.3), q(w - 1.2, z + 0.75, 0), q(-w + 1.2, z + 0.75, 0)], [f.n[0], f.n[1], 2])
    for (const e of [-1, 1]) {
      poly(copper, [q(e * w, z, 4.3), q(e * w, z, 0), q(e * (w - 1.2), z + 0.75, 0)], [f.u[0] * e, f.u[1] * e, 1])
      const h = face(at(f, c + e * 2.35, 0), at(f, c + e * 2.35, 4)) // a bracket seen from its side
      h.prism(stone, [[-0.05, G0], [0.9, G0], [0.95, 3.2], [1.6, 4.9], [2.9, 5.9], [3.9, z - 0.2], [-0.05, z - 0.2]], -0.3, 0.3, true, [0.2, 5.6])
    }
    if (detail) { f.block(win, c - 1, c + 1, 8.2, 9.7, 0.02, 0.1, 'lrtb'); for (const s of [-1.12, 0, 1.12]) f.block(trim, c + s - 0.13, c + s + 0.13, 8, 9.9, 0, 0.22); f.block(trim, c - 1, c + 1, 9.7, 9.9, 0, 0.2); f.block(trim, c - 1.3, c + 1.3, 7.85, 8.05, 0, 0.3)
      const o = (r: number, i: number): XY => [c + r * Math.cos((i * Math.PI) / 5), 11.1 + r * Math.sin((i * Math.PI) / 5)]; f.prism(trim, range(10).map((i) => o(0.95, i)), 0, 0.2, false); f.prism(win, range(10).map((i) => o(0.68, i)), 0.2, 0.27, false) }
  }

  // ===== The bridge over Lotterstrasse ====================================================
  // Kept 6 cm off the Rathaus's wall (y 42.6). Two pairs of columns, a wide arch over the
  // street (11.3 m clear, crown 7.4 m over it) and a small one over each pavement.
  {
    const X0 = 33.5, X1 = 38.3, Y0 = 42.66, Y1 = 62.24, SP = 6.5, n = detail ? 14 : 8, k = detail ? 8 : 4
    const arch = (a: number, b: number, rise: number, m: number): XY[] => range(m + 1).map((i) => { const t = Math.PI - (Math.PI * i) / m; return [(a + b) / 2 + ((b - a) / 2) * Math.cos(t), SP + rise * Math.sin(t)] })
    const L = arch(43.25, 45.75, 1.25, k), M = arch(46.95, 58.25, 4.2, n), Q = arch(59.45, 61.95, 1.25, k)
    for (const side of [1, -1]) {
      const f = side > 0 ? face([X1, Y0], [X1, Y1]) : face([X0, Y1], [X0, Y0]), s = (y: number) => (side > 0 ? y - Y0 : Y1 - y)
      const W = f.w, U = 11.9
      const strip = (l: XY[], top: number) => l.slice(1).forEach((b, i) => { const a = l[i]; poly(stone, [f.P(s(a[0]), a[1]), f.P(s(b[0]), b[1]), f.P(s(b[0]), top), f.P(s(a[0]), top)], f.n) })
      strip(L, 8.9); strip(M, U); strip(Q, 8.9)
      for (const [a, b, z] of [[Y0, 43.25, G0], [61.95, Y1, G0]]) poly(stone, [f.P(s(a), z), f.P(s(b), z), f.P(s(b), 8.9), f.P(s(a), 8.9)], f.n)
      for (const [a, b] of [[45.75, 46.95], [58.25, 59.45]]) poly(stone, [f.P(s(a), SP), f.P(s(b), SP), f.P(s(b), 8.9), f.P(s(a), 8.9)], f.n)
      for (const [a, b, c] of [[Y0, 46.95, 44.65], [58.25, Y1, 60.6]]) {
        const l = Math.min(s(a), s(b)), r = Math.max(s(a), s(b))
        if (detail) f.wall(stone, l, r, 8.9, U, [{ c: s(c), w: 2.1, b: 9.35, t: 11.05, oval: true, dep: 0.45, v: 2, frame: 0.25, raised: true }])
        else { f.wall(stone, l, r, 8.9, U); f.pane(s(c), 1.9, 9.4, 11) }
      }
      // the storeys: side windows, the pilastered group of five, a row of five under the cornice
      const five = [-2, -1, 0, 1, 2].map((i) => s(52.45) + i * 1.72), sides = [s(44.55), s(60.5)], up = [s(44.5), s(49.05), s(52.45), s(55.9), s(60.5)]
      if (detail) {
        f.wall(stone, 0, W, U, 17, [...sides.map((c) => ({ c, w: 1.15, b: 13.05, t: 15.4, v: 1, h: 1, frame: 0.2 })), ...five.map((c) => ({ c, w: 1.1, b: 13.05, t: 15.4, v: 1, h: 1, frame: 0.15 }))])
        f.wall(stone, 0, W, 17, 19.7, up.map((c) => ({ c, w: 1.05, b: 17.6, t: 19, v: 1, frame: 0.2 })))
        const g5 = five[2]
        for (const c of [s(46.6), s(58.2)]) f.prism(trim, range(6).map((i): XY => [c + 0.17 * Math.sin((i * Math.PI) / 3), 18.75 + 0.24 * Math.cos((i * Math.PI) / 3)]), 0, 0.16, false) // two small heads between the upper windows
        for (const i of range(6)) { const c = g5 + (i - 2.5) * 1.72; f.block(trim, c - 0.22, c + 0.22, 13, 15.5, 0, 0.35, 'lr'); f.block(trim, c - 0.29, c + 0.29, 15.4, 15.85, 0, 0.45); f.block(trim, c - 0.27, c + 0.27, 12.3, 13, 0, 0.4) }
        f.block(trim, g5 - 4.9, g5 + 4.9, 15.85, 16.05, 0, 0.5); f.block(trim, g5 - 5.05, g5 + 5.05, 16.05, 16.3, 0, 0.7)
        for (const e of [-1, 1]) { // the two lions on their brackets; reliefs on the west side
          const c = g5 + e * 5.9
          if (side < 0) { f.block(trim, c - 0.65, c + 0.65, 14.6, 15.4, 0, 0.18); continue }
          f.block(trim, c - 0.65, c + 0.65, 14.15, 14.4, 0, 0.7); for (const t of [-0.45, 0.45]) f.block(trim, c + t - 0.13, c + t + 0.13, 13.75, 14.15, 0, 0.5, 'lrb')
          const h = -e, B = (p: XY[], d0: number, d1: number, m: XY) => f.prism(trim, p.map(([a, z]): XY => [c + h * a, 14.4 + z]), d0, d1, false, [c + h * m[0], 14.4 + m[1]])
          B([[-0.62, 0.5], [-0.35, 0.42], [0.15, 0.42], [0.4, 0.5], [0.45, 0.85], [0.1, 0.92], [-0.45, 0.88], [-0.66, 0.75]], 0, 0.5, [-0.1, 0.65])
          B([[0.22, 0.75], [0.45, 0.7], [0.72, 0.85], [0.74, 1.05], [0.6, 1.25], [0.35, 1.28], [0.17, 1.05]], 0, 0.6, [0.45, 1])
          for (const [x0, x1, d] of [[-0.62, -0.42, 0.45], [-0.36, -0.2, 0.28], [0.08, 0.24, 0.28], [0.36, 0.56, 0.5]]) f.block(trim, Math.min(c + h * x0, c + h * x1), Math.max(c + h * x0, c + h * x1), 14.4, 14.95, d - 0.22, d, 'lr')
        }
        // voussoirs of the street arch, and its keystone with the shield
        const Oo = arch(46.95 - 0.95, 58.25 + 0.95, 5.05, n)
        for (const i of range(n)) { const a = M[i], b = M[i + 1], o = Oo[i], p = Oo[i + 1], g = (u: XY, v: XY, t: number): XY => [lerp(u[0], v[0], t), lerp(u[1], v[1], t)], q = [g(a, b, 0.05), g(a, b, 0.95), g(o, p, 0.95), g(o, p, 0.05)]; f.prism(stone, q.map(([y, z]): XY => [s(y), z]), 0, 0.2, false) }
        f.prism(trim, [[s(52.6) - 0.6, 10.55], [s(52.6) + 0.6, 10.55], [s(52.6) + 0.85, 12.1], [s(52.6) - 0.85, 12.1]], 0, 0.42, false)
        for (const l of [arch(43.25 - 0.4, 45.75 + 0.4, 1.65, 6), arch(59.45 - 0.4, 61.95 + 0.2, 1.65, 6)]) f.prism(stone, [[s(lerp(l[0][0], l[6][0], 0.5)) - 0.22, 7.7], [s(lerp(l[0][0], l[6][0], 0.5)) + 0.22, 7.7], [s(lerp(l[0][0], l[6][0], 0.5)) + 0.35, 8.6], [s(lerp(l[0][0], l[6][0], 0.5)) - 0.35, 8.6]], 0, 0.22, false)
        f.block(trim, 0, W, 16.95, 17.2, 0, 0.18, 'tblr')
        for (const i of range(30)) f.block(trim, 0.3 + i * 0.65 - 0.14, 0.3 + i * 0.65 + 0.14, 19.35, 19.55, 0, 0.22, 'lrb')
      } else {
        f.wall(stone, 0, W, U, 19.7); for (const c of sides) f.pane(c, 1.15, 13.05, 15.4)
        f.pane(five[2], 8, 13.05, 15.4); f.block(trim, five[2] - 5, five[2] + 5, 15.8, 16.3, 0, 0.5)
        for (const i of [-1.5, -0.5, 0.5, 1.5]) f.block(trim, five[2] + i * 1.72 - 0.25, five[2] + i * 1.72 + 0.25, 13.05, 15.4, 0.1, 0.3, 'lr')
        for (const c of up) f.pane(c, 1.05, 17.6, 19)
      }
      f.block(trim, 0, W, Z1 - 0.45, Z1, 0, 0.3, 'tblr'); f.block(trim, 0, W, 19.55, 19.85, 0, detail ? 0.42 : 0.3, 'tblr')
      // the parapet with its small arches, broken by the shield of the city
      const mid = s(52.5), PT = 21.2
      if (detail) {
        for (const [a, b] of [[0, mid - 1.75], [mid + 1.75, W]]) {
          f.block(trim, a, b, 19.85, 20.1, -0.3, 0.05, 'tklr'); f.block(trim, a, b, 20.8, PT, -0.32, 0.08, 'tbklr')
          const m = 7, st = (b - a) / m
          for (const i of range(m + 1)) { const c = a + i * st, l = Math.max(a, c - 0.2), r = Math.min(b, c + 0.2); f.block(stone, l, r, 20.1, 20.8, -0.28, 0.02, 'lrk') }
          for (const i of range(m)) for (const e of [-1, 1]) { const c = a + (i + 0.5) * st, x = c + e * (st / 2 - 0.2); f.prism(stone, [[x, 20.82], [x, 20.45], [x - e * 0.12, 20.65], [x - e * 0.36, 20.82]], -0.28, 0.02, true) }
        }
        for (const e of [-1, 1]) f.block(trim, mid + e * 1.55 - 0.22, mid + e * 1.55 + 0.22, 19.85, 21.4, -0.4, 0.15, 'lrtk')
        const h: XY[] = [[1.35, 19.85], [1.35, 20.95], [0.85, 21.25], [0.55, 21.75], [0.42, 22.1]]
        f.prism(trim, [...h.map(([a, z]): XY => [mid + a, z]), ...[...h].reverse().map(([a, z]): XY => [mid - a, z])], -0.32, 0.05, true, [mid, 20.6])
        f.prism(stone, [[mid - 0.4, 21.1], [mid - 0.4, 20.5], [mid, 20.1], [mid + 0.4, 20.5], [mid + 0.4, 21.1]], 0.05, 0.25, false, [mid, 20.6])
        const q = f.P(mid, 0, -0.13); lathe(trim, q[0], q[1], [[0.25, 22.05], [0.42, 22.3], [0.42, 22.6], [0, 22.9]], 6)
      } else {
        f.block(trim, 0, W, 19.85, PT, -0.3, 0, 'tklr'); f.prism(trim, [[mid - 1.4, PT], [mid + 1.4, PT], [mid + 0.5, 22.2], [mid, 22.9], [mid - 0.5, 22.2]], -0.35, 0.05)
      }
    }
    // undersides, the sides of the wall piers, deck
    for (const [l, m] of [[L, 44.5], [M, 52.6], [Q, 60.7]] as [XY[], number][]) l.slice(1).forEach((b, i) => { const a = l[i]; poly(trim, [[X0, a[0], a[1]], [X1, a[0], a[1]], [X1, b[0], b[1]], [X0, b[0], b[1]]], [0, (m - (a[0] + b[0]) / 2) * 0.4, -1]) })
    for (const [y, d] of [[43.25, 1], [61.95, -1]]) poly(stone, [[X0, y, G0], [X1, y, G0], [X1, y, SP], [X0, y, SP]], [0, d, 0])
    for (const [a, b] of [[45.75, 46.95], [58.25, 59.45]]) {
      faces([[X0 - 0.1, a - 0.1], [X1 + 0.1, a - 0.1], [X1 + 0.1, b + 0.1], [X0 - 0.1, b + 0.1]]).forEach((f) => f.wall(trim, 0, f.w, 5.95, SP + 0.02))
      poly(trim, [[X0 - 0.1, a - 0.1, 5.95], [X1 + 0.1, a - 0.1, 5.95], [X1 + 0.1, b + 0.1, 5.95], [X0 - 0.1, b + 0.1, 5.95]], DOWN)
      poly(trim, [[X0 - 0.1, a - 0.1, SP + 0.02], [X1 + 0.1, a - 0.1, SP + 0.02], [X1 + 0.1, b + 0.1, SP + 0.02], [X0 - 0.1, b + 0.1, SP + 0.02]], UP)
      for (const x of [X0 + 0.62, X1 - 0.62]) {
        lathe(stone, x, (a + b) / 2, detail ? [[0.58, 4], [0.55, 5.9], [0.66, 5.97]] : [[0.58, 3.9], [0.58, 6]], detail ? 12 : 6)
        lathe(stone, x, (a + b) / 2, [[1.08, G0], [1.08, 3.95], [0, 4]], 4, Math.PI / 4, true)
      }
    }
    poly(copper, [[X0, Y0, PTOP], [X1, Y0, PTOP], [X1, Y1, PTOP], [X0, Y1, PTOP]], UP)
    poly(stone, [[X0, Y0, G0], [X1, Y0, G0], [X1, Y0, PTOP], [X0, Y0, PTOP]], [0, -1, 0])
  }
  void urn

  return [
    { part: stone, material: STONE }, { part: trim, material: TRIM }, { part: tile, material: TILE },
    { part: copper, material: COPPER }, { part: win, material: GLASS }, { part: wood, material: WOOD },
  ] as { part: Part; material: MaterialSpec }[]
}
const PTOP = 19.84

/** From the Rathaus's frame to this model's own anchor and ground. */
function place(parts: { part: Part; material: MaterialSpec }[]) {
  for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] -= ANCHOR[0]; part.pos[i + 1] = Math.max(0, part.pos[i + 1] - GROUND); part.pos[i + 2] += ANCHOR[1] }
  return parts
}

if (import.meta.main) for (const detail of [false, true]) {
  if (process.env.ONLY && (process.env.ONLY === 'low') === detail) continue
  const parts = place(build(detail)), done = process.env.OPEN ? parts : closed(parts, detail ? 1498 * 1000 : 245.5 * 1000)
  writeModel('Stadthaus, Leipzig', 'leipzig-stadthaus', done, { bearing: 340.4, osm: 'relation/277360', height: 46.9 }, detail ? 40000 : 8000, detail ? 'leipzig-stadthaus.detail' : 'leipzig-stadthaus')
}
