/**
 * Neues Rathaus, Leipzig (Hugo Licht, 1899-1905): the town hall on the site of the Pleissenburg.
 * Run: bun generators/leipzig-neues-rathaus.ts (ONLY=low|detail, LOOSE=1 skips the budget, OPEN=1 skips closing).
 *
 * Frame: metres from the anchor 12.372391 51.336271, x along the south front, y into the
 * building, bearing 340.4. y = 0 is 109.9 m above sea level, the lowest courtyard. The street
 * lies above it: 0.5-1 m in the south-west, 2.4 m at the main steps, 3.7-4.8 m in the
 * east and north-east. Doors and windows start from the real street, walls run down to 0.
 *
 * Measured: plan, eaves, ridges, tower stages: LoD2, DOM1, DGM1 and DOP20,
 *   https://www.geodaten.sachsen.de/ (GeoSN, DL-DE-BY-2.0). They lie 1-3 m off the OSM
 *   outline (relation/277361, OpenStreetMap contributors, ODbL) at the same angle; the
 *   measured position is used.
 * Published but not used: a tower height of 114.7 m. DOM1 shows 108.9 m, LoD2 110.1 m and
 *   two photos 110.5-111.3 m above y = 0, so the vane ends at 111 m here.
 * From photos (Wikimedia Commons): Tuxyso, "Neues Rathaus Leipzig von Panorama Tower 2013.jpg",
 *   "... Süd-Fassade 2013.jpg", "... Süd-West-Fassade 2013.jpg" (CC BY-SA 3.0); Oktobersonne,
 *   "Neues RathausLeipzigFlankentürmedesSüdgiebelsvonobenL1040304.JPG" (CC BY-SA 4.0); Florian
 *   Koppe, "Neues Rathaus Leipzig, Rückseite.jpg" (CC BY-SA 3.0); Falk2, "J36 290 Rathausturm.jpg"
 *   (CC BY-SA 4.0); Frank Vincentz, "Leipzig - Burgplatz - Rathaus 01 ies.jpg" (CC BY-SA 3.0);
 *   Chabe01, "Neues Rathaus - Leipzig (DED5) - 2025-11-25 - 1.jpg" (CC BY-SA 4.0); Radler59,
 *   "Leipzig Neues Rathaus Giebel Uhr.jpg" (CC BY-SA 4.0); Timur Y, panoramio (137) and (138)
 *   (CC BY 3.0); DerHHO, "Neues Rathaus Leipzig bei Nacht.jpg" (CC BY-SA 3.0; floodlights, lit clock).
 * Raised: the floor of the main portal and its steps, to 5.3 m, as the map's terrain lies at 4.2-5 m there.
 * Estimated: storey heights and bay widths between measured eaves, all ornament, colours.
 * Invented: the courtyard windows (detail model only; one upper row), the time on the clock.
 * Not gold: the ball, vane and small knobs of the main tower are gilded and shine in the photos from the
 *   Panorama Tower and by Chabe01, but all six materials are taken (two stones, tiles, brown copper,
 *   glass, the lit blue of clock and sign), so they are drawn in the dark copper.
 * Glass: only real windows. Loggia, turret and lantern openings, gates and louvres are the dark copper.
 * Architect: Hugo Licht; architectural sculpture: Georg Wrba (https://de.wikipedia.org/wiki/Neues_Rathaus_(Leipzig)).
 * Left out: the
 *   masonry joints, reliefs and most figures, cellar windows except in the south-west, the second "Ratskeller" sign round the corner.
 * The bridge to the Stadthaus (way/41803565) is part of leipzig-stadthaus: it was built for that house.
 */
import { Part, type V3, type MaterialSpec, cross, sub } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { PALETTE, finish } from './palette'
import { closed } from './close-backs'

export type XY = [number, number]
/** An opening: centre, width, bottom, top; `v`, `h` its glazing bars (in the low model `h` says a stone band covers its top). */
export type Win = { c: number; w: number; b: number; t: number; arch?: boolean; oval?: boolean; dep?: number; v?: number; h?: number; frame?: number; raised?: boolean; glass?: Part }
export const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** The geometry kit, for one level of detail. The Stadthaus uses it too. */
export function kit(detail: boolean, stone: Part, trim: Part, tile: Part, copper: Part, win: Part) {
  const SEG = detail ? 4 : 3
  /** A flat polygon that faces along `n`. */
  function poly(p: Part, q: V3[], n: V3, smooth?: V3[]) {
    let c: V3 = [0, 0, 0]
    for (let i = 1; i + 1 < q.length; i++) { const k = cross(sub(q[i], q[0]), sub(q[i + 1], q[0])); c = [c[0] + k[0], c[1] + k[1], c[2] + k[2]] }
    const flip = c[0] * n[0] + c[1] * n[1] + c[2] * n[2] < 0
    const pts = flip ? [...q].reverse() : q, ns = smooth && (flip ? [...smooth].reverse() : smooth)
    for (let i = 1; i + 1 < pts.length; i++) {
      const k = cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))
      if (Math.hypot(...k) < 1e-6) continue
      p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, ns && [ns[0], ns[i], ns[i + 1]])
    }
  }
  /** A wall plane from a to b, seen from outside: s to the right, z up, d out of the wall. The inside is on the left of a -> b. */
  function face(a: XY, b: XY) {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / w, (b[1] - a[1]) / w], n: V3 = [u[1], -u[0], 0]
    const P = (s: number, z: number, d = 0): V3 => [a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d, z]
    const U: V3 = [u[0], u[1], 0], mU: V3 = [-u[0], -u[1], 0], mN: V3 = [-n[0], -n[1], 0]
    /** A box standing out of the plane: front, sides, top, underside; 'k' adds the back. */
    const block = (p: Part, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, f = 'lrtb') => {
      poly(p, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], n)
      if (f.includes('l')) poly(p, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], mU)
      if (f.includes('r')) poly(p, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], U)
      if (f.includes('t')) poly(p, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], [0, 0, 1])
      if (f.includes('b')) poly(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
      if (f.includes('k')) poly(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z1, d0), P(s0, z1, d0)], mN)
    }
    /** A flat shape with its rim, star-shaped about its first point or, with `mid`, about that. */
    const prism = (p: Part, q: XY[], d0: number, d1: number, back = true, mid?: XY) => {
      const area = q.reduce((t, x, i) => { const y = q[(i + 1) % q.length]; return t + x[0] * y[1] - y[0] * x[1] }, 0), o = area > 0 ? q : [...q].reverse()
      const c = mid ?? o[0]
      o.forEach((x, i) => {
        const y = o[(i + 1) % o.length]
        if (mid || (i > 0 && i < o.length - 1)) {
          poly(p, [P(c[0], c[1], d1), P(x[0], x[1], d1), P(y[0], y[1], d1)], n)
          if (back) poly(p, [P(c[0], c[1], d0), P(x[0], x[1], d0), P(y[0], y[1], d0)], mN)
        }
        const e: XY = [y[1] - x[1], -(y[0] - x[0])]
        poly(p, [P(x[0], x[1], d0), P(y[0], y[1], d0), P(y[0], y[1], d1), P(x[0], x[1], d1)], [U[0] * e[0], U[1] * e[0], e[1]])
      })
    }
    /** The outline of an opening, from the lower left corner to the right, up, and back over the head. */
    const outline = (o: Win, g = 0): XY[] => {
      const r = o.w / 2 + g, l = o.c - r, R = o.c + r, n = o.w > 3 && detail ? 10 : SEG
      if (o.oval) { const m = (o.b + o.t) / 2, h = (o.t - o.b) / 2 + g; return range(detail ? 10 : 6).map((i): XY => { const a = (2 * Math.PI * (i + 0.5)) / (detail ? 10 : 6) - Math.PI / 2; return [o.c + r * Math.cos(a), m + h * Math.sin(a)] }) }
      if (!o.arch) return [[l, o.b - g], [R, o.b - g], [R, o.t + g], [l, o.t + g]]
      const zs = o.t - o.w / 2
      return [[l, o.b - g], [R, o.b - g], ...range(n + 1).map((i): XY => { const a = (Math.PI * i) / n; return [o.c + r * Math.cos(a), zs + r * Math.sin(a)] })]
    }
    /** One band of wall with a row of openings, their reveals, set-back glass, raised frame and glazing cross. */
    const wall = (p: Part, s0: number, s1: number, z0: number, z1: number, wins: Win[] = [], d = 0) => {
      if (!detail && !wins.some((o) => o.arch)) { // far away: a plain wall with shallow boxes of glass
        poly(p, [P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d)], n)
        for (const o of wins) block(o.glass ?? win, o.c - o.w / 2, o.c + o.w / 2, o.b, o.t, d, d + 0.14, o.h ? 'lr' : 'lrt')
        return
      }
      let at = s0
      const q = (a: number, b: number, y0: number, y1: number) => { if (b - a > 1e-3 && y1 - y0 > 1e-3) poly(p, [P(a, y0, d), P(b, y0, d), P(b, y1, d), P(a, y1, d)], n) }
      for (const o of [...wins].sort((x, y) => x.c - y.c)) {
        const l = o.c - o.w / 2, r = o.c + o.w / 2, dep = o.dep ?? 0.35, g = outline(o), gl = o.glass ?? win
        q(at, l, z0, z1)
        at = r
        const seg = (list: XY[], top: boolean) => list.forEach((x, i) => { // between the outline and the band's edge
          const y = list[i + 1]; if (!y || Math.abs(x[0] - y[0]) < 1e-6) return
          const e = top ? z1 : z0
          poly(p, [P(x[0], x[1], d), P(y[0], y[1], d), P(y[0], e, d), P(x[0], e, d)], n)
        })
        if (o.oval) {
          const up = g.filter((x) => x[1] >= (o.b + o.t) / 2).sort((x, y) => x[0] - y[0]), dn = g.filter((x) => x[1] < (o.b + o.t) / 2).sort((x, y) => x[0] - y[0])
          const m = (o.b + o.t) / 2
          seg([[l, m], ...up, [r, m]], true); seg([[l, m], ...dn, [r, m]], false)
        } else { q(l, r, z0, o.b); if (o.arch) seg(g.slice(2), true); else q(l, r, o.t, z1) }
        const mid: XY = [o.c, (o.b + o.t) / 2], out = o.raised && o.frame && detail ? 0.13 : 0
        poly(gl, g.map((x) => P(x[0], x[1], d - dep)), n)
        /** Curved heads share their normals from one piece to the next: smooth, and a third smaller in the file. */
        const sm = (i: number, j: number): V3[] | undefined => {
          if (!o.oval && (!o.arch || i < 2 || j < 2)) return
          const zc = o.oval ? mid[1] : o.t - o.w / 2, N = (q: XY): V3 => { const X = o.c - q[0], Z = zc - q[1], l = Math.hypot(X, Z); return [(U[0] * X) / l, (U[1] * X) / l, Z / l] }
          const a = N(g[i]), b = N(g[j]); return [a, b, b, a]
        }
        g.forEach((x, i) => { // reveals
          const j = (i + 1) % g.length, y = g[j], m: XY = [mid[0] - (x[0] + y[0]) / 2, mid[1] - (x[1] + y[1]) / 2], e: XY = [y[1] - x[1], x[0] - y[0]], k = e[0] * m[0] + e[1] * m[1] > 0 ? 1 : -1
          if (Math.hypot(...e) < 1e-4) return
          poly(o.frame ? trim : p, [P(x[0], x[1], d - dep), P(y[0], y[1], d - dep), P(y[0], y[1], d + out), P(x[0], x[1], d + out)], [U[0] * e[0] * k, U[1] * e[0] * k, e[1] * k], sm(i, j))
        })
        if (o.raised && o.frame && detail) {
          const G = outline(o, o.frame)
          g.forEach((x, i) => {
            const j = (i + 1) % g.length, y = g[j], X = G[i], Y = G[j], e: XY = [Y[1] - X[1], X[0] - Y[0]]
            if (Math.hypot(...e) < 1e-4) return
            poly(trim, [P(x[0], x[1], d + out), P(y[0], y[1], d + out), P(Y[0], Y[1], d + out), P(X[0], X[1], d + out)], n)
            poly(trim, [P(X[0], X[1], d), P(Y[0], Y[1], d), P(Y[0], Y[1], d + out), P(X[0], X[1], d + out)], [U[0] * e[0], U[1] * e[0], e[1]])
          })
        }
        if (detail) {
          const D0 = d - dep, D1 = d - dep + 0.16, b = 0.09, zt = o.arch ? o.t - 0.02 : o.t
          for (const i of range(o.v ?? 0)) { const s = l + (o.w * (i + 1)) / ((o.v ?? 0) + 1); let top = zt; if (o.arch) { const x = s - o.c; top = o.t - o.w / 2 + Math.sqrt(Math.max(0, (o.w / 2) ** 2 - x * x)) } block(trim, s - b, s + b, o.b, top, D0, D1, 'lr') }
          for (const i of range(o.h ?? 0)) { const z = o.arch ? o.t - o.w / 2 : o.b + ((o.t - o.b) * (i + 1.25)) / ((o.h ?? 0) + 1); block(trim, l, r, z - b, z + b, D0, D1 + 0.02, 'tb') }
        }
      }
      q(at, s1, z0, z1)
    }
    /** A front of columns of windows: piers in one piece through all storeys, one spandrel between two windows. */
    const grid = (p: Part, s0: number, s1: number, z0: number, z1: number, cols: Win[][], d = 0) => {
      if (!detail && !cols.some((k) => k.some((o) => o.arch))) return wall(p, s0, s1, z0, z1, cols.flat(), d)
      const cs = cols.filter((k) => k.length).map((k) => ({ k: [...k].sort((x, y) => x.b - y.b), c: k[0].c, w: Math.max(...k.map((o) => o.w)) })).sort((x, y) => x.c - y.c)
      let at = s0
      for (const { k, c, w } of cs) {
        wall(p, at, c - w / 2, z0, z1, [], d); at = c + w / 2
        let z = z0
        for (const o of k) { wall(p, c - w / 2, at, z, o.t, [o], d); z = o.t }
        wall(p, c - w / 2, at, z, z1, [], d)
      }
      wall(p, at, s1, z0, z1, [], d)
    }
    /** Glass on the plain walls of the low model: a shallow box with closed sides. */
    const pane = (c: number, w: number, z0: number, z1: number, d = 0, p = win) => block(p, c - w / 2, c + w / 2, z0, z1, d, d + 0.12, 'lrt')
    return { a, b, w, u: U, n, P, block, prism, wall, grid, pane, outline }
  }
  type Face = ReturnType<typeof face>
  /** A moulding along a line of points (outside on the right), mitred; `prof` is [out, z] from the bottom up. */
  function mould(p: Part, pts: XY[], prof: XY[], loop = false, ends = true) {
    const m = pts.length, dir = (i: number, j: number): XY => { const l = Math.hypot(pts[j][0] - pts[i][0], pts[j][1] - pts[i][1]); return [(pts[j][0] - pts[i][0]) / l, (pts[j][1] - pts[i][1]) / l] }
    const off = pts.map((_, i): XY => {
      const e0 = i > 0 || loop ? dir((i + m - 1) % m, i) : null, e1 = i < m - 1 || loop ? dir(i, (i + 1) % m) : null, A = e0 ?? e1!, B = e1 ?? e0!
      const nx = A[1] + B[1], ny = -A[0] - B[0], k = 2 / (nx * nx + ny * ny)
      return [nx * k, ny * k]
    })
    const at = (i: number, [o, z]: XY): V3 => [pts[i][0] + off[i][0] * o, pts[i][1] + off[i][1] * o, z]
    for (let i = 0; i < (loop ? m : m - 1); i++) {
      const j = (i + 1) % m, e = dir(i, j)
      for (let k = 0; k + 1 < prof.length; k++) { const a = prof[k], b = prof[k + 1], h = b[1] - a[1], o = b[0] - a[0]; poly(p, [at(i, a), at(j, a), at(j, b), at(i, b)], [e[1] * h, -e[0] * h, -o]) }
    }
    if (ends && !loop) for (const [i, s] of [[0, -1], [m - 1, 1]]) { const e = i ? dir(m - 2, m - 1) : dir(0, 1); poly(p, prof.map((q) => at(i, q)), [e[0] * s, e[1] * s, 0]) }
  }
  /** A cornice: underside, face and weathered top. */
  const cor = (z: number, out: number, h: number): XY[] => (detail ? [[0, z - h], [out * 0.45, z - h * 0.75], [out, z - h * 0.35], [out, z], [0, z + 0.12]] : [[0, z - h], [out, z], [0, z + 0.05]])
  /** A turned form; smooth across `n` sides, or flat-sided with `flat`. */
  function lathe(p: Part, x: number, y: number, prof: XY[], n: number, turn = 0, flat = false) {
    const pt = (r: number, z: number, i: number): V3 => { const a = turn + (2 * Math.PI * i) / n; return [x + r * Math.cos(a), y + r * Math.sin(a), z] }
    for (let k = 0; k + 1 < prof.length; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], dz = z1 - z0, dr = r1 - r0, l = Math.hypot(dz, dr)
      if (l < 1e-6) continue
      const slope = (j: number): XY | null => { if (j < 0 || j + 2 > prof.length) return null; const a = prof[j + 1][1] - prof[j][1], b = prof[j + 1][0] - prof[j][0], m = Math.hypot(a, b); return [a / m, -b / m] }
      const own: XY = [dz / l, -dr / l], blend = (o: XY | null): XY => { if (!o || o[0] * own[0] + o[1] * own[1] < 0.6) return own; const v: XY = [own[0] + o[0], own[1] + o[1]], m = Math.hypot(...v); return [v[0] / m, v[1] / m] }
      const s0 = blend(slope(k - 1)), s1 = blend(slope(k + 1))
      for (let i = 0; i < n; i++) {
        const mid = turn + (2 * Math.PI * (i + 0.5)) / n, q = [pt(r0, z0, i), pt(r0, z0, i + 1), pt(r1, z1, i + 1), pt(r1, z1, i)]
        const N = (j: number, s: XY): V3 => { const a = turn + (2 * Math.PI * j) / n; return [Math.cos(a) * s[0], Math.sin(a) * s[0], s[1]] }
        const f: V3 = [Math.cos(mid) * own[0], Math.sin(mid) * own[0], own[1]]
        const ix = [0, 1, 2, 3].filter((h) => (h < 2 ? r0 : r1) > 1e-4 || h === 0 || h === 2), ns = [N(i, s0), N(i + 1, s0), N(i + 1, s1), N(i, s1)]
        poly(p, ix.map((h) => q[h]), f, flat ? undefined : ix.map((h) => ns[h]))
      }
    }
  }
  const ring = (x: number, y: number, r: number, n: number, turn = 0): XY[] => range(n).map((i) => [x + r * Math.cos(turn + (2 * Math.PI * i) / n), y + r * Math.sin(turn + (2 * Math.PI * i) / n)])
  const faces = (pts: XY[]) => pts.map((a, i) => face(a, pts[(i + 1) % pts.length]))
  /** A closed box in a local frame: origin, the direction of its s axis. */
  function roof(G: { o: XY; u: XY }, s0: number, s1: number, t0: number, t1: number, z0: number, z1: number, r0: number, r1: number, zr: number, h0: number, h1: number, p = tile, top = tile, end = trim) {
    // t runs to the left of s; eaves at t0 (height z0) and t1 (z1), ridge or flat top from r0 to r1; hips h0, h1 (0: upright gable)
    const P = (s: number, t: number, z: number): V3 => [G.o[0] + G.u[0] * s - G.u[1] * t, G.o[1] + G.u[1] * s + G.u[0] * t, z], up: V3 = [0, 0, 1], U: V3 = [G.u[0], G.u[1], 0], mU: V3 = [-G.u[0], -G.u[1], 0]
    poly(p, [P(s0, t0, z0), P(s1, t0, z0), P(s1 - h1, r0, zr), P(s0 + h0, r0, zr)], up)
    poly(p, [P(s0, t1, z1), P(s1, t1, z1), P(s1 - h1, r1, zr), P(s0 + h0, r1, zr)], up)
    if (r1 > r0) poly(top, [P(s0 + h0, r0, zr), P(s1 - h1, r0, zr), P(s1 - h1, r1, zr), P(s0 + h0, r1, zr)], up)
    poly(h0 ? p : end, [P(s0, t0, z0), P(s0, t1, z1), P(s0 + h0, r1, zr), P(s0 + h0, r0, zr)], h0 ? up : mU)
    poly(h1 ? p : end, [P(s1, t0, z0), P(s1, t1, z1), P(s1 - h1, r1, zr), P(s1 - h1, r0, zr)], h1 ? up : U)
  }
  /** A copper ridge ventilator with its cap. */
  function vent(x: number, y: number, z: number, a = 0, r = 1.05) {
    const t = a + Math.PI / 4, k = r * Math.SQRT2
    if (!detail) { lathe(copper, x, y, [[k, z - 1.6], [k, z + 1.8], [0, z + 3.2]], 4, t, true); return }
    lathe(copper, x, y, [[k, z - 1.6], [k, z + 0.7], [k * 0.86, z + 0.7], [k * 0.86, z + 1.7], [k * 1.2, z + 1.8], [k * 0.7, z + 2.8], [0, z + 3.9]], 4, t, true)
  }
  /** An urn or a ball on a foot. */
  const urn = (x: number, y: number, z: number, h = 1.5) => { if (detail) lathe(trim, x, y, [[0.2, z - 0.1], [0.48, z + h * 0.55], [0, z + h]], 5) }
  const obelisk = (x: number, y: number, z: number, h: number, a = 0) => {
    if (!detail) { lathe(stone, x, y, [[0.75, z - 0.2], [0, z + h * 0.95]], 4, a + Math.PI / 4, true); return }
    lathe(stone, x, y, [[0.75, z - 0.2], [0.72, z + h * 0.32], [0.45, z + h * 0.36], [0, z + h * 0.95]], 4, a + Math.PI / 4, true)
  }
  /** A standing figure. */
  const figure = (x: number, y: number, z: number, h: number) => {
    if (!detail) { lathe(stone, x, y, [[0.5, z - 0.1], [0.4, z + h * 0.8], [0, z + h]], 4); return }
    lathe(stone, x, y, [[0.55, z - 0.1], [0.38, z + h * 0.14], [0.42, z + h * 0.4], [0.3, z + h * 0.55], [0.44, z + h * 0.75], [0.14, z + h * 0.82], [0.2, z + h * 0.92], [0, z + h]], 6)
    lathe(stone, x + 0.35, y, [[0, z + h * 0.42], [0.13, z + h * 0.5], [0.13, z + h * 0.72], [0, z + h * 0.76]], 4)
  }
  /** Scroll between two storeys of a gable: s0 at the wall, reaching out by w (signed), h high. */
  function volute(f: Face, s0: number, w: number, z: number, h: number, d0: number, d1: number) {
    const n = detail ? 4 : 2
    f.prism(stone, [[s0, z], [s0 + w, z], [s0 + w, z + h * 0.16], ...range(n - 1).map((i): XY => { const t = (i + 1) / n; return [s0 + w * (1 - Math.sin((t * Math.PI) / 2)) * 0.96 + w * 0.02, z + h * (0.16 + 0.84 * (1 - Math.cos((t * Math.PI) / 2)))] }), [s0, z + h]], d0, d1, true, [s0, z])
  }
  type Tier = { h: number; z0: number; z1: number; wins?: Win[]; vol?: number; volH?: number; urns?: boolean; cor?: number }
  /** A Renaissance gable of storeys that step back, with scrolls, cornices and a curved head. */
  function gable(f: Face, c: number, tiers: Tier[], head: { h: number; z1: number; fin?: number; fig?: boolean }, d1 = 0.25, d0 = -0.9) {
    if (!detail) { // one silhouette with its thickness, and a pane per storey
      const R0 = tiers.flatMap((t): XY[] => { const v = t.volH ?? (t.z1 - t.z0) * 0.8; return t.vol ? [[t.h + t.vol, t.z0], ...(t === tiers[0] ? [[t.h + t.vol * 0.8, t.z0 + v * 0.4] as XY] : []), [t.h, t.z0 + v], [t.h, t.z1]] : [[t.h, t.z0], [t.h, t.z1]] })
      const z = tiers[tiers.length - 1].z1, H = head.z1 - z, side: XY[] = [...R0, [head.h * 0.35, z + H]]
      f.prism(stone, [...side.map(([a, b]): XY => [c + a, b]), ...[...side].reverse().map(([a, b]): XY => [c - a, b])], d0, d1, true, [c, tiers[0].z0])
      tiers.forEach((t) => { if (t.wins?.length) { const l = Math.min(...t.wins.map((w) => w.c - w.w / 2)), r = Math.max(...t.wins.map((w) => w.c + w.w / 2)), b = Math.min(...t.wins.map((w) => w.b)), h = Math.max(...t.wins.map((w) => w.t)); if (r - l > 4) for (const e of [-1, 1]) f.pane(c + (e * (r - l)) / 4 + (l + r) / 2, (r - l) / 2 - 0.9, b, h, d1); else f.pane(c + (l + r) / 2, r - l, b, h, d1) } })
      if (head.fig && head.fin) { const q = f.P(c, 0, -0.3); figure(q[0], q[1], head.z1, head.fin) }
      return
    }
    tiers.forEach((t, i) => {
      const s0 = c - t.h, s1 = c + t.h, top = t.z1
      f.wall(stone, s0, s1, t.z0, top, (t.wins ?? []).map((w) => ({ ...w, c: c + w.c })), d1)
      for (const [s, e] of [[s0, -1], [s1, 1]]) poly(stone, [f.P(s, t.z0, d0), f.P(s, t.z0, d1), f.P(s, top, d1), f.P(s, top, d0)], [f.u[0] * e, f.u[1] * e, 0])
      poly(stone, [f.P(s0, t.z0, d0), f.P(s1, t.z0, d0), f.P(s1, top + 0.02, d0), f.P(s0, top + 0.02, d0)], [-f.n[0], -f.n[1], 0])
      const wide = t.h
      const b = (s: number, d: number): XY => { const q = f.P(s, 0, d); return [q[0], q[1]] }
      mould(trim, [b(c - wide, d0 - 0.07), b(c - wide, d1), b(c + wide, d1), b(c + wide, d0 - 0.07)], [[0, top - 0.5], [t.cor ?? 0.4, top - 0.2], [t.cor ?? 0.4, top], [-0.1, top + 0.03]])
      poly(trim, [f.P(c - wide + 0.05, top + 0.02, d0), f.P(c + wide - 0.05, top + 0.02, d0), f.P(c + wide - 0.05, top + 0.02, d1 - 0.05), f.P(c - wide + 0.05, top + 0.02, d1 - 0.05)], [0, 0, 1])
      if (t.vol) for (const e of [-1, 1]) {
        volute(f, c + e * t.h, e * t.vol, t.z0, t.volH ?? (t.z1 - t.z0) * 0.8, d0 + 0.2, d1 - 0.04)
        if (t.urns && (detail || i === tiers.length - 1)) { const q = f.P(c + e * (t.h + t.vol - 0.4), 0, -0.25); urn(q[0], q[1], t.z0 + (t.volH ?? (t.z1 - t.z0) * 0.8) * 0.14, 1.7) }
      }
    })
    const last = tiers[tiers.length - 1], z = last.z1, H = head.z1 - z, r = head.h, n = 3
    const half = range(n + 1).map((i): XY => { const t = i / n; return [r * (1 - 0.62 * (0.5 - 0.5 * Math.cos(Math.PI * t))), z + H * (0.08 + 0.72 * t)] })
    f.prism(stone, [[c - r, z], [c + r, z], ...half.map(([a, b]): XY => [c + a, b]), [c + r * 0.2, z + H], [c - r * 0.2, z + H], ...[...half].reverse().map(([a, b]): XY => [c - a, b])], d0 + 0.2, d1, true, [c, z + H * 0.4])
    if (tiers.length > 1) f.prism(trim, range(10).map((i): XY => [c + r * 0.32 * Math.cos((i * Math.PI) / 5), z + H * 0.38 + r * 0.32 * Math.sin((i * Math.PI) / 5)]), d1, d1 + 0.18, false)
    if (head.fin) { const q = f.P(c, 0, -0.3); if (head.fig) figure(q[0], q[1], head.z1, head.fin); else urn(q[0], q[1], head.z1, head.fin) }
  }
  /** A stone dormer with a curved head; its roof runs back into the slope behind. */
  // how far gables and dormers stand forward: just past the edge of the tiles (0.4-0.45), on the cornice
  const FRONT = 0.5
  function dormer(f: Face, c: number, h: number, z0: number, z1: number, top: number, back: number, wins: Win[], fin = 1.4, fig = false) {
    if (!detail) {
      const q: XY[] = [[c - h, z0], [c + h, z0], [c + h, z1], [c + h * 0.25, top], [c - h * 0.25, top], [c - h, z1]], zr = z1 + (top - z1) * 0.55
      poly(stone, q.map(([a, b]) => f.P(a, b, FRONT)), f.n); f.pane(c, h > 3 ? h * 1.3 : wins[0].w, wins[0].b, wins[0].t, FRONT)
      poly(stone, q.slice(2).map(([a, b]) => f.P(a, b, FRONT)), [-f.n[0], -f.n[1], 0])
      for (const e of [-1, 1]) {
        poly(stone, [f.P(c + e * h, z0, FRONT), f.P(c + e * h, z0, -back), f.P(c + e * h, z1, -back), f.P(c + e * h, z1, FRONT)], [f.u[0] * e, f.u[1] * e, 0])
        poly(tile, [f.P(c + e * h, z1, FRONT), f.P(c + e * h, z1, -back), f.P(c, zr, -back - (zr - z1)), f.P(c, zr, FRONT)], [f.u[0] * e, f.u[1] * e, 1])
      }
      return
    }
    gable(f, c, [{ h, z0, z1, wins, cor: 0.25 }], { h: h * 0.82, z1: top, fin, fig }, FRONT, -0.7)
    const zr = z1 + (top - z1) * 0.55
    poly(stone, [f.P(c - h, z1 - 0.1, -0.6), f.P(c + h, z1 - 0.1, -0.6), f.P(c, zr, -0.6)], f.n)
    for (const e of [-1, 1]) {
      poly(stone, [f.P(c + e * h, z0, -0.6), f.P(c + e * h, z0, -back), f.P(c + e * h, z1 - 0.1, -back), f.P(c + e * h, z1 - 0.1, -0.6)], [f.u[0] * e, f.u[1] * e, 0])
      poly(tile, [f.P(c + e * h, z1 - 0.1, -0.6), f.P(c + e * h, z1 - 0.1, -back), f.P(c, zr, -back - (zr - z1)), f.P(c, zr, -0.6)], [f.u[0] * e, f.u[1] * e, 1])
    }
  }
  /** A flat dormer: a window box under a sloping tiled lid. */
  function shed(f: Face, c: number, w: number, z0: number, z1: number, back: number, set: number, zb: number, p = stone) {
    if (!detail) {
      f.wall(p, c - w / 2, c + w / 2, z0, z1, [], -set); f.pane(c, w - 0.8, z0 + 0.35, z1 - 0.35, -set)
      for (const e of [-1, 1]) poly(p, [f.P(c + (e * w) / 2, z0, -set), f.P(c + (e * w) / 2, z1, -set), f.P(c + (e * w) / 2, zb, -back)], [f.u[0] * e, f.u[1] * e, 0])
      poly(tile, [f.P(c - w / 2, z1, -set), f.P(c + w / 2, z1, -set), f.P(c + w / 2, zb, -back), f.P(c - w / 2, zb, -back)], [0, 0, 1])
      return
    }
    const zw = z1 + (0.3 * (zb + 0.15 - z1)) / (back - set + 0.3) // the roof's height over the wall
    f.wall(p, c - w / 2, c + w / 2, z0, zw, [{ c, w: w - 0.7, b: z0 + 0.35, t: z1 - 0.35, v: w > 3.7 ? 1 : 0, dep: 0.2 }], -set)
    for (const e of [-1, 1]) poly(p, [f.P(c + (e * w) / 2, z0, -set), f.P(c + (e * w) / 2, zw, -set), f.P(c + (e * w) / 2, zb + 0.15, -back), f.P(c + (e * w) / 2, z0, -back)], [f.u[0] * e, f.u[1] * e, 0])
    const l = w / 2 + 0.25, A = (e: number, d: number, z: number) => f.P(c + e * l, z, d)
    poly(tile, [A(-1, -set + 0.3, z1), A(1, -set + 0.3, z1), A(1, -back - 0.6, zw + ((zb + 0.15 - zw) * (back - set + 0.6)) / (back - set)), A(-1, -back - 0.6, zw + ((zb + 0.15 - zw) * (back - set + 0.6)) / (back - set))], [0, 0, 1])
    poly(tile, [A(-1, -set + 0.3, z1 - 0.18), A(1, -set + 0.3, z1 - 0.18), A(1, -set + 0.3, z1), A(-1, -set + 0.3, z1)], f.n)
    poly(tile, [A(-1, -set + 0.3, z1 - 0.18), A(1, -set + 0.3, z1 - 0.18), A(1, -set, z1 - 0.18), A(-1, -set, z1 - 0.18)], [0, 0, -1])
    for (const e of [-1, 1]) poly(tile, [A(e, -set + 0.3, z1 - 0.18), A(e, -set + 0.3, z1), A(e, -set, zw), A(e, -set, z1 - 0.18)], [f.u[0] * e, f.u[1] * e, 0])
  }
  /** A small dormer under a copper dome. */
  function domed(f: Face, c: number, h: number, z0: number, z1: number, back: number, d = 0) {
    const q = f.P(c, 0, d - h), a = Math.atan2(f.n[1], f.n[0])
    if (!detail) { lathe(stone, q[0], q[1], [[h * Math.SQRT2, z0], [h * Math.SQRT2, z1]], 4, a + Math.PI / 4, true); f.pane(c, h * 1.15, z0 + 0.8, z1 - 0.8, d); lathe(copper, q[0], q[1], [[h * 1.415, z1 - 0.02], [h * 1.2, z1 + h * 0.9], [0, z1 + h * 1.6]], 4, a + Math.PI / 4, true); return }
    f.wall(stone, c - h, c + h, z0, z1, [{ c, w: h * 1.15, b: z0 + 0.8, t: z1 - 0.8, v: 1, frame: 0.18 }], d)
    for (const e of [-1, 1]) poly(stone, [f.P(c + e * h, z0, d), f.P(c + e * h, z0, d - back), f.P(c + e * h, z1, d - back), f.P(c + e * h, z1, d)], [f.u[0] * e, f.u[1] * e, 0])
    poly(stone, [f.P(c - h, z0, d - back), f.P(c + h, z0, d - back), f.P(c + h, z1, d - back), f.P(c - h, z1, d - back)], [-f.n[0], -f.n[1], 0])
    const k = h * Math.SQRT2, D: XY[] = [[k, z1 - 0.25], [k * 1.14, z1 - 0.1], [k * 1.14, z1 + 0.1], [k * 0.98, z1 + h * 0.5], [k * 0.7, z1 + h], [k * 0.3, z1 + h * 1.25], [0.12, z1 + h * 1.5], [0, z1 + h * 2.05]]
    lathe(copper, q[0], q[1], D, 4, a + Math.PI / 4, true)
  }
  return { poly, face, mould, cor, lathe, ring, faces, roof, vent, urn, obelisk, figure, volute, gable, dormer, shed, domed }
}
type Kit = ReturnType<typeof kit>

export const STONE = finish('leipzig-shell-limestone', 0xd3c8b6)
export const TRIM = finish('leipzig-dressed-stone', 0xebe2d1)
export const TILE = finish('leipzig-red-tile', 0xc9694b)
export const COPPER = finish('leipzig-brown-copper', 0x5e5148)
const GLASS = { ...PALETTE.window, color: 0x4e5963 } // dark slate behind small leaded panes in the photos; the map adds the sky
const CLOCK = finish('neon-clock-blue', 0x2f58b8)

// ===== Levels (y = 0 is 109.9 m above sea level, the lowest courtyard) ============
const Z1 = 11.6 // top of the rusticated base
const EAVE = 29.6, EAVE_N = 31.6

function build(detail: boolean) {
  const stone = new Part(), trim = new Part(), tile = new Part(), copper = new Part(), win = new Part(), clock = new Part()
  const K: Kit = kit(detail, stone, trim, tile, copper, win)
  const { poly, face, mould, cor, lathe, ring, faces, roof, vent, urn, obelisk, figure, gable, dormer, shed, domed } = K
  type Face = ReturnType<typeof face>

  /**
   * The storeys of a front. Detail: cellar lights, round-arched base windows, cross
   * windows, tall cross windows, arched top windows. Low: base window and one panel over two storeys.
   */
  /** Low model: walls across the columns of glass, which leave a window per storey. They run into the next corner, `caps` closes a free end. */
  const bands = (f: Face, s0: number, s1: number, caps = '', zs: XY[] = [[9.9, 12.3], [15.3, 17.4], [21.3, 23.6]], top = 27) => [...zs, [top - 0.2, top + 0.9]].forEach(([a, b]) => f.block(stone, s0, s1, a, b, 0, 0.22, 'tb' + caps))
  function storeys(f: Face, s0: number, s1: number, bays: number[], o: { g?: number; eave?: number; w?: number; gates?: number[]; blind?: (s: number) => boolean; bare?: boolean; raised?: boolean; ends?: [number, number, string] } = {}) {
    const eave = o.eave ?? EAVE, w = o.w ?? 2.1, up = eave - EAVE, g = o.g ?? 2.5, gates = o.gates ?? [], fr = 0.2
    const base = (c: number): Win[] => gates.includes(c) ? [{ c, w: w + 0.7, b: g + 0.6, t: 9.6, arch: detail, dep: 0.8, glass: copper }] : [{ c, w, b: 6.2, t: 9.8, arch: !o.blind, frame: fr, dep: 0.45 }]
    if (detail) {
      f.grid(stone, s0, s1, 0, eave - 0.3, bays.map((c): Win[] => [
        ...(o.blind?.(c) ? [] : [...base(c), { c, w, b: 12.5, t: 15.3, v: o.blind ? 0 : 1, frame: fr }, { c, w, b: 17.4, t: 21.3, v: o.blind ? 0 : 1, h: o.bare ? 0 : 1, frame: fr, raised: o.raised }]),
        { c, w, b: 23.9 + up * 0.5, t: 27.3 + up * 0.6, arch: !o.bare, v: o.bare ? 0 : 1, frame: fr },
      ]))
      for (const i of range(bays.length - 1)) { // flat strips between the arched top windows
        const c = (bays[i] + bays[i + 1]) / 2, r = Math.min(0.55, (bays[i + 1] - bays[i] - w) / 2 - 0.4)
        if (r > 0.25 && !o.bare) f.block(stone, c - r, c + r, 22.7, eave - 0.8, 0, 0.18, 'lrb')
      }
    } else f.grid(stone, s0, s1, 0, eave - 0.3, bays.map((c): Win[] => (o.blind?.(c) ? [{ c, w, b: 24.2, t: 27 + up * 0.6, h: 1 }] : [...(gates.includes(c) ? base(c) : []), { c, w, b: gates.includes(c) ? 12 : 6.2, t: 27 + up * 0.6, h: 1 }])))
    if (!detail && o.raised) for (const c of bays) if (!gates.includes(c)) poly(win, [f.P(c - w / 2, 6.2), f.P(c + w / 2, 6.2), f.P(c + w / 2, 6.2, 0.14), f.P(c - w / 2, 6.2, 0.14)], [0, 0, -1]) // seen from the street
    if (!detail) bands(f, s0 - (o.ends?.[0] ?? 0), s1 + (o.ends?.[1] ?? 0), o.ends?.[2], undefined, 27 + up * 0.6)
  }
  const spread = (a: number, b: number, n: number) => range(n).map((i) => a + ((b - a) * (i + 0.5)) / n)

  // ===== Plan ====================================================================
  const A: XY = [-47.4, -44], C: XY = [66.2, -44], E: XY = [66.2, 21.7], F2: XY = [49.4, 21.7], G: XY = [49.4, 42.6], H: XY = [-33.4, 42.6], W0: XY = [-38.0, 37.2], W1: XY = [-65.1, -14.2]
  const south = face(A, [-7, -44]), southE = face([24, -44], C), east = face(C, E), ratskeller = face(E, F2), burg = face(F2, G), north = face(G, H), west = face(W0, W1), sw = face(W1, A)
  const sx = (x: number) => x - A[0], ex = (x: number) => x - 24, ey = (y: number) => y + 44, nx = (x: number) => 49.4 - x

  // ===== South front, wings ========================================================
  const left = [-28.2, -23.6, -18.8, -14.1, -9.9], right = [27.4, 31.5, 36.2, 41, 45.4]
  storeys(south, 0, south.w, [...[-43.2, -38.6, -34].map(sx), ...left.map(sx)], { g: 1.4, raised: true, ends: [0, 0, 'l'] })
  storeys(southE, 0, southE.w, [...right.map(ex), ...[52, 57.4, 62.8].map(ex)], { g: 3.1, raised: true, ends: [0, 0.22, ''] })
  // ===== East, Ratskeller, Burgplatz, north, west =================================
  const eb = [-38.9, -33.9, -28.3, -22.7, -17.2, -10.4, -3, 3.4, 9.8, 17.4]
  storeys(east, 0, east.w, eb.map(ey), { g: 3.8, ends: [0.22, 0, 'r'] })
  if (detail) for (const y of eb.slice(0, 4)) { const c = ey(y); for (const e of [-1, 1]) east.prism(trim, [[c, 28.6], [c + e * 1.75, 27.7], [c + e * 1.75, 27.95], [c, 28.9]], 0, 0.3, false) } // the pediments over four of the arches
  {
    const f = ratskeller, w = f.w, c = w / 2
    f.wall(stone, 0, w, 0, Z1 + 0.6, [{ c: c - 3.7, w: 5, b: 4.4, t: 10.9, arch: true, dep: 1.6 }, { c: c + 3.7, w: 5, b: 4.4, t: 10.9, arch: true, dep: 1.6 }])
    const row = [-5.2, -1.8, 1.8, 5.2].map((x, i) => ({ c: c + x, w: i % 3 ? 2.3 : 1.5, v: i % 3 ? 1 : 0, h: 1, frame: 0.2 }))
    if (detail) {
      f.grid(stone, 0, w, Z1 + 0.6, EAVE - 0.3, row.map((r) => [[13, 15.7], [18.3, 20.9], [24.3, 26.8]].map(([b, t]) => ({ ...r, b, t }))))
      for (const z of [16.4, 22]) f.block(trim, c - 6.6, c + 6.6, z - 0.25, z, 0, 0.22, 'lrtb')
    } else f.grid(stone, 0, w, Z1 + 0.6, EAVE - 0.3, row.map((r) => [{ ...r, b: 13, t: 26.8 }]))
    if (!detail) bands(f, 0, w, 'l', [[15.7, 18.2], [20.9, 24.3]], 26.8)
    if (detail) { // the lit sign in both arches, broken letters traced from the photo as strokes
      const L: Record<string, [number, XY[][]]> = {
        R: [0.95, [[[0.15, 0], [0.15, 1]], [[0.15, 0.95], [0.6, 1], [0.72, 0.8], [0.6, 0.55], [0.2, 0.5]], [[0.4, 0.5], [0.8, 0]]]],
        a: [0.7, [[[0.12, 0.6], [0.45, 0.68], [0.55, 0.55], [0.55, 0]], [[0.55, 0.35], [0.12, 0.3], [0.12, 0.08], [0.35, 0], [0.55, 0.12]]]],
        t: [0.5, [[[0.22, 0.95], [0.22, 0.1], [0.45, 0]], [[0, 0.65], [0.45, 0.65]]]],
        s: [0.6, [[[0.5, 0.6], [0.25, 0.68], [0.08, 0.52], [0.45, 0.25], [0.35, 0], [0.05, 0.08]]]],
        k: [0.62, [[[0.12, 0], [0.12, 1.05]], [[0.5, 0.68], [0.14, 0.38], [0.52, 0]]]],
        e: [0.62, [[[0.12, 0.32], [0.5, 0.45], [0.42, 0.66], [0.12, 0.55], [0.12, 0.12], [0.3, 0], [0.52, 0.1]]]],
        l: [0.32, [[[0.12, 1.05], [0.12, 0.1], [0.28, 0]]]],
        r: [0.48, [[[0.12, 0.68], [0.12, 0]], [[0.12, 0.5], [0.35, 0.68], [0.45, 0.56]]]],
      }
      {
        const cc = c - 3.7, word = [...'Ratskeller'], H0 = 1.0, tot = word.reduce((t, k) => t + L[k][0], 0) * 0.78
        let x = cc - tot / 2
        for (const k of word) {
          for (const line of L[k][1]) for (const i of range(line.length - 1)) {
            const a: XY = [x + line[i][0] * 0.78, 7.9 + line[i][1] * H0], b: XY = [x + line[i + 1][0] * 0.78, 7.9 + line[i + 1][1] * H0], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(-(b[1] - a[1]) / l) * 0.075, ((b[0] - a[0]) / l) * 0.075]
            f.prism(clock, [[a[0] - n[0], a[1] - n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], -0.5 + i * 0.004, -0.3 + i * 0.004, false)
          }
          x += L[k][0] * 0.78
        }
        f.block(copper, cc - 2.5, cc + 2.5, 7.68, 7.84, -0.55, -0.35, 'tbk')
      }
      for (const cc of [c - 3.7, c + 3.7]) f.block(trim, cc - 0.45, cc + 0.45, 10.7, 12, 0, 0.35)
      f.block(trim, c - 0.6, c + 0.6, 4.4, 5.3, 0, 0.35, 'lrt')
    }
  }
  {
    const f = burg, b = [3.6, 8.2, 12.4]
    if (detail) {
      f.grid(stone, 0, f.w, 0, 23.6, b.map((c, i): Win[] => [{ c, w: i ? 2 : 3.2, b: 6.4, t: 9.9, arch: true, v: 1, frame: 0.2, dep: 0.45 }, { c, w: i ? 1.9 : 2.9, b: 12.6, t: 15.6, v: 1, h: 1, frame: 0.2 }, { c, w: i ? 1.9 : 2.9, b: 17.8, t: 22, v: 1, h: 1, frame: 0.2, raised: true }]))
      f.wall(stone, 0, f.w, 23.6, EAVE_N, [2.9, 5.6, 8.3, 11, 13.6].map((c) => ({ c, w: 1.7, b: 25.6, t: 28.2, v: 1, h: 1, frame: 0.18 })))
    } else f.grid(stone, 0, f.w, 0, EAVE_N, b.map((c): Win[] => [{ c, w: 2.1, b: 6.4, t: 28, h: 1 }]))
    if (!detail) bands(f, 0, f.w, '', undefined, 28)
  }
  const nb = spread(nx(49.4 - 4.2), nx(-29.4), 18), bridge = (s: number) => s > 6.6 && s < 17
  storeys(north, 0, north.w, nb, { g: 3.9, eave: EAVE_N, w: 1.9, blind: bridge, bare: true })
  const wb = spread(4.6, 58.9 - 2, 13)
  storeys(west, 0, west.w, wb, { g: 1.6, eave: EAVE_N, w: 1.9, gates: [wb[7], wb[8]], bare: true, ends: [0, 0, 'r'] })
  if (!detail) for (const c of wb.filter((_, i) => i !== 7 && i !== 8)) poly(win, [west.P(c - 0.95, 6.2), west.P(c + 0.95, 6.2), west.P(c + 0.95, 6.2, 0.12), west.P(c - 0.95, 6.2, 0.12)], [0, 0, -1])
  if (detail) for (const i of [7, 8]) west.block(copper, wb[i] - 0.05, wb[i] + 0.05, 2.2, 9, -0.8, -0.7, 'lr')

  // ===== The front to the crossing in the south-west: lower eaves, two octagonal turrets, the lion gable
  {
    const f = sw, w = f.w, c = w / 2, T = 6.4, mid = [-6.75, -4.05, -1.35, 1.35, 4.05, 6.75].map((x) => c + x)
    const n5 = [-5.6, 0, 5.6].map((x) => c + x)
    const e = 25.6
    if (detail) {
      f.wall(stone, 0, w, 0, 4.6, n5.map((x) => ({ c: x, w: 1.9, b: 3.3, t: 4.4 })))
      f.grid(stone, 0, w, 4.6, e, mid.map((x): Win[] => [
        { c: x, w: 2, b: 6, t: 9.6, arch: true, v: 1, frame: 0.2, dep: 0.45 }, { c: x, w: 2, b: 12.2, t: 14.8, arch: true, v: 1, frame: 0.2 },
        { c: x, w: 2, b: 16.4, t: 19.6, v: 1, h: 1, frame: 0.18 }, { c: x, w: 2, b: 21.8, t: 24, v: 1, frame: 0.18 }]))
      f.block(trim, c - 7.8, c + 7.8, 20.4, 21.1, 0, 0.14)
      for (const i of range(5)) { const x = (mid[i] + mid[i + 1]) / 2; f.block(trim, x - 0.25, x + 0.25, 15.9, 24.9, 0, 0.2, 'lrb') }
    } else f.grid(stone, 0, w, 0, e, mid.map((x): Win[] => [{ c: x, w: 2, b: 6, t: 23.8, h: 1 }]))
    if (!detail) bands(f, 8.9, w - 8.9, '', [[9.6, 12.2], [14.8, 16.4], [19.6, 21.8]], 23.8)
    const P = (s: number, d: number): XY => { const q = f.P(s, 0, d); return [q[0], q[1]] }
    mould(trim, [P(0.4, 0), P(w - 0.4, 0)], cor(15.9, 0.35, 0.5))
    // the storey over the eaves between the turrets, then the lion's gable
    const z2 = 31.6, h2 = 6.6
    gable(f, c, [
      { h: h2, z0: e, z1: z2, vol: 1.8, volH: 3.4, wins: detail ? [-4.4, -1.5, 1.5, 4.4].map((x) => ({ c: x, w: 1.9, b: 26.6, t: 28.8, v: 1, frame: 0.15 })) : [-4.4, -1.5, 1.5, 4.4].map((x) => ({ c: x, w: 1.9, b: 26.6, t: 29.5 })) },
      { h: 2.9, z0: z2, z1: 38.4, vol: 2.4, volH: 2.6, urns: true, wins: [] },
    ], { h: 2.5, z1: 41 }, 0.25, -1.6)
    if (detail) {
      for (const x of [-4.4, -1.5, 1.5, 4.4]) { const q = (r: number): XY[] => range(8).map((i) => [c + x + 0.75 * r * Math.cos((i * Math.PI) / 4), 30.35 + 0.45 * r * Math.sin((i * Math.PI) / 4)]); f.prism(trim, q(1.4), 0.25, 0.36, false); f.prism(win, q(1), 0.36, 0.44, false) }
      f.block(trim, c - 1.1, c + 1.1, 32.8, 37.2, 0.25, 0.4)
    }
    // the lion, walking to the right
    const L = (s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) => f.block(stone, c + s0, c + s1, z0, z1, d0, d1, detail ? 'lrtbk' : 'lrk')
    f.block(trim, c - 1.7, c + 1.7, 40.6, 41.3, -1.2, 0.37, 'lrtbk')
    f.prism(stone, [[c - 1.7, 42.3], [c + 0.9, 42.2], [c + 1.2, 43.4], [c + 0.4, 43.7], [c - 1.4, 43.3]], -1, -0.1)
    f.prism(stone, range(detail ? 8 : 5).map((i): XY => [c + 1.25 + 0.75 * Math.cos((i * 2 * Math.PI) / (detail ? 8 : 5)), 43.65 + 0.75 * Math.sin((i * 2 * Math.PI) / (detail ? 8 : 5))]), -1.05, -0.05)
    for (const s of [-1.5, 0.6]) { if (!detail) { L(s, s + 0.6, 41.2, 42.5, -0.9, -0.2); continue } L(s, s + 0.5, 41.2, 42.5, -0.45, -0.1); L(s + 0.25, s + 0.75, 41.2, 42.5, -1, -0.65) }
    if (detail) { L(1.75, 2.25, 43.3, 43.8, -0.8, -0.3); f.prism(stone, [[c - 1.6, 43.2], [c - 2.1, 43.6], [c - 2.2, 44.2], [c - 2, 44.2], [c - 1.9, 43.7], [c - 1.5, 43.4]], -0.65, -0.45) }
    // turrets
    for (const s of [T, w - T]) {
      const q = f.P(s, 0, 0.5), a = Math.atan2(f.n[1], f.n[0]) + Math.PI / 8, R = 2.65
      faces(ring(q[0], q[1], R, 8, a)).forEach((g) => {
        const m = g.w / 2
        const front = g.n[0] * f.n[0] + g.n[1] * f.n[1]
        if (detail && front > 0.6) {
          g.grid(stone, 0, g.w, 0, 26.4, [[{ c: m, w: 0.95, b: 6.4, t: 9.2, dep: 0.25 }, { c: m, w: 0.95, b: 16.4, t: 19.6, dep: 0.25 }, { c: m, w: 0.95, b: 21.8, t: 24, dep: 0.25 }]])
        } else if (!detail) {
          if (front > -0.8) g.wall(stone, 0, g.w, 0, 31.4, front > 0.8 ? [{ c: m, w: 1.05, b: 28.2, t: 30.5, glass: copper }] : [])
          else g.wall(stone, 0, g.w, 25, 31.4)
          return
        } else if (front > -0.9) g.wall(stone, 0, g.w, 0, 26.4)
        g.wall(stone, 0, g.w, 26.4, 31.4, [{ c: m, w: 1.05, b: 28.2, t: 30.5, arch: detail && front > 0.2, dep: 0.4, glass: copper }])
        if (detail && front > 0.2) g.block(trim, 0.25, g.w - 0.25, 26.9, 27.7, 0, 0.12)
      })
      if (detail) mould(trim, ring(q[0], q[1], R, 8, a), cor(26.4, 0.25, 0.4), true)
      lathe(copper, q[0], q[1], detail ? [[R, 31.1], [R + 0.4, 31.3], [R + 0.4, 31.6], [R, 31.75], [R * 0.98, 32.5], [R * 0.84, 33.25], [R * 0.5, 33.85], [0.2, 34.1], [0.1, 35], [0, 37.1]] : [[R, 31.1], [R + 0.4, 31.5], [R * 0.93, 32.8], [0.2, 34.1], [0, 36.8]], 8, a, true)
      if (detail) lathe(copper, q[0], q[1], [[0, 36], [0.2, 36.2], [0, 36.4]], 5)
    }
  }

  // ===== String course over the base, eaves cornices ================================
  const strings: XY[][] = [[W0, W1, A, [-7, -44]], [[24, -44], C, E, F2, G, H]]
  const prof: XY[] = [[0, Z1 - 0.45], [0.32, Z1 - 0.2], [0, Z1 + 0.1]]
  if (detail) strings.forEach((p) => mould(trim, p, prof, false, false))
  const O = 0.6
  mould(trim, [A, [-7, -44]], cor(EAVE, O, 0.9)); mould(trim, [[24, -44], C, E, [49.3, 21.7]], cor(EAVE, O, 0.9)); mould(trim, [F2, [49.4, 42.2]], cor(EAVE_N, O, 0.9)); mould(trim, [[49, 42.6], H], cor(EAVE_N, O, 0.9)); mould(trim, [W0, W1], cor(EAVE_N, O, 0.9)); { const q = (s: number): XY => { const c = sw.P(s, 0); return [c[0], c[1]] }; mould(trim, [q(6.4), q(sw.w - 6.4)], cor(25.6, O, 0.8)) }

  // ===== Roofs ====================================================================
  const X = { o: [0, 0] as XY, u: [1, 0] as XY }, Y = { o: [0, 0] as XY, u: [0, 1] as XY }
  const gray = copper
  // south wing left and right; the right one runs into a flat top with rooflights
  roof(X, -47, -1, -44.4, -30, EAVE, EAVE, -37, -37, 37.6, 7, 0)
  roof(X, 20, 56, -44.4, -18.6, EAVE, 32.5, -37.2, -23.6, 37.3, 0, 0, tile, gray)
  // east wing: tiled outside, flat metal behind the ridge
  {
    const sec: XY[] = [[66.7, EAVE], [56.9, 39.6], [54.6, 37.2], [47, 37.2], [43.4, EAVE]], y0 = -43.6, y1 = 21.5
    sec.slice(1).forEach(([x, z], i) => { const [u, v] = sec[i]; poly(i === 2 ? gray : tile, [[u, y0, v], [u, y1, v], [x, y1, z], [x, y0, z]], [0, 0, 1]) })
    for (const [y, e] of [[y0, -1], [y1, 1]]) { poly(stone, [[66.7, y, EAVE], [56.9, y, 39.6], [54.6, y, 37.2], [43.4, y, EAVE]], [0, e, 0]); poly(stone, [[54.6, y, 37.2], [47, y, 37.2], [43.4, y, EAVE]], [0, e, 0]) }
  }
  // Burgplatz wing and the lantern over the crossing
  roof(X, 33.5, 57.3, 6.7, 20.1, EAVE, EAVE, 13.3, 13.3, 39.9, 6.6, 0)
  poly(gray, [[33.5, 19.9, EAVE], [49.4, 19.9, EAVE], [49.4, 26, EAVE], [33.5, 26, EAVE]], [0, 0, 1])
  roof(X, 4, 48.9, 25.2, 43.05, EAVE_N, EAVE_N, 33.7, 33.7, 39.9, 0, 0)
  roof(X, -33, 6, 30.7, 43.05, EAVE_N, EAVE_N, 36.4, 36.4, 36.8, 3, 0)
  { const x = 48.9; poly(trim, [[x, 21.7, 31.7], [49.4, 21.7, 31.7], [49.4, 42.6, 31.7], [x, 42.6, 31.7]], [0, 0, 1]); poly(stone, [[x, 21.7, 29.5], [x, 25.25, 29.5], [x, 25.25, 31.7], [x, 21.7, 31.7]], [-1, 0, 0]) } // the thickness of the Burgplatz front over the eaves
  poly(stone, [[33, 25.25, 29.5], [49.3, 25.25, 29.5], [49.3, 25.25, 31.7], [33, 25.25, 31.7]], [0, -1, 0])
  for (const q of [[[-12.1, 1.2], [-10, -4], [-7, -4], [-7, 3]], [[-5, 11.8], [1.9, 18.1], [2.5, 12], [0, 6.9], [-3.6, 4.9], [-5.5, 8]]]) poly(tile, q.map(([x, y]): V3 => [x, y, 30]), [0, 0, 1]) // valleys beside the slanting wing
  // west wing along its slanting front
  const WG = { o: W0, u: [west.u[0], west.u[1]] as XY }
  roof(WG, 2, 58, -0.45, 12.4, EAVE_N, EAVE_N, 6.3, 6.3, 37.2, 0, 7)
  { const q = (s: number, z: number): V3 => [W0[0] + WG.u[0] * s - WG.u[1] * 12.36, W0[1] + WG.u[1] * s + WG.u[0] * 12.36, z]; poly(stone, [q(41.4, 29.4), q(50, 29.4), q(50, 31.62), q(41.4, 31.62)], [-WG.u[1], WG.u[0], 0]) } // under its inner eaves where the lower south-west roof meets it
  // the crossing pyramid over the west wing, with its copper lantern
  {
    const q: XY[] = [[-38.4, 33.9], [-47.1, 18.2], [-29.5, 8.7], [-21.1, 24.6]], ap: XY = [-33.6, 21.2]
    const t = q.map(([x, y]): V3 => [ap[0] + (x - ap[0]) * 0.17, ap[1] + (y - ap[1]) * 0.17, 41.6])
    q.forEach((a, i) => { const b = q[(i + 1) % 4], m = [(a[0] + b[0]) / 2 - ap[0], (a[1] + b[1]) / 2 - ap[1]]; poly(tile, [[a[0], a[1], EAVE_N], [b[0], b[1], EAVE_N], t[(i + 1) % 4], t[i]], [m[0], m[1], 9]) })
    poly(tile, [[-21.1, 24.6, EAVE_N], [-22.4, 31.2, EAVE_N], [-33, 31.2, EAVE_N], [-38.4, 33.9, EAVE_N]], [0, 0, 1]) // the valley to the north wing
    for (const k of [[[-37.6, 13.1], [-29.5, 8.7], [-28.4, 10.4]], [[-23.5, 20.1], [-21.1, 24.6], [-22.4, 31.2], [-22.9, 31.2]]] as XY[][]) { poly(trim, k.map(([x, y]): V3 => [x, y, EAVE_N - 0.08]), [0, 0, -1]); poly(trim, k.map(([x, y]): V3 => [x, y, EAVE_N - 0.08]), [0, 0, 1]); if (detail) k.slice(0, 3).forEach((a, i) => { const b = k[(i + 1) % k.length], m = [k[0], k[1], k[2]].reduce((t, q) => [t[0] + q[0] / 3, t[1] + q[1] / 3], [0, 0]); poly(trim, [[a[0], a[1], EAVE_N - 0.08], [b[0], b[1], EAVE_N - 0.08], [b[0], b[1], EAVE_N], [a[0], a[1], EAVE_N]], [(a[0] + b[0]) / 2 - m[0], (a[1] + b[1]) / 2 - m[1], 0]) }) } // soffits where the pyramid's corners stand over the courts
    lantern(ap[0], ap[1], Math.atan2(west.n[1], west.n[0]), 2.35, 38.6, 44.8, 47.4, 50)
  }
  /** The square copper lanterns on the crossings: windows, a cushion dome, a gilt star. */
  function lantern(x: number, y: number, a: number, r: number, z0: number, z1: number, z2: number, tip: number) {
    const q = ring(x, y, r * Math.SQRT2, 4, a + Math.PI / 4)
    if (!detail) { lathe(copper, x, y, [[r * 1.414, z0], [r * 1.414, z1], [r * 1.6, z1 + 0.1], [r * 1.25, z1 + (z2 - z1) * 0.6], [0.3, z2], [0, tip]], 4, a + Math.PI / 4, true); return }
    faces(q).forEach((f) => f.wall(copper, 0, f.w, z0, z1, [f.w * 0.3, f.w * 0.7].map((c) => ({ c, w: 1.15, b: z1 - 2.2, t: z1 - 0.7, dep: 0.22 }))))
    const k = r * Math.SQRT2
    lathe(copper, x, y, [[k, z1 - 0.35], [k * 1.16, z1 - 0.15], [k * 1.16, z1 + 0.05], [k, z1 + (z2 - z1) * 0.4], [k * 0.75, z1 + (z2 - z1) * 0.85], [k * 0.3, z2], [0.12, z2 + 0.8], [0, tip]], 4, a + Math.PI / 4, true)
    if (detail) { for (const c of ring(x, y, k * 0.95, 4, a + Math.PI / 4)) lathe(copper, c[0], c[1], [[0.35, z1], [0, z1 + 2]], 4); lathe(trim, x, y, [[0, tip - 0.5], [0.42, tip], [0, tip + 0.5]], 5) }
  }
  lantern(40.9, 14.4, 0, 1.9, 34.8, 42.6, 44.7, 47.5)
  // hall roof between the two front towers, steeper and higher than the rest
  roof(Y, -48.6, -18.7, -20.6, 1.6, 35.2, 35.2, -9.4, -9.4, 48.9, 0, 0)
  for (const [x, e] of [[-1.6, -1], [20.6, 1]]) poly(stone, [[x, -48, 0], [x, -18.7, 0], [x, -18.7, 35.25], [x, -48, 35.25]], [e, 0, 0])
  poly(trim, [[-1.6, -18.7, 0], [20.6, -18.7, 0], [20.6, -18.7, 35.25], [-1.6, -18.7, 35.25]], [0, 1, 0])
  // the block west of the hall, and the link to the round tower with its rooflights
  roof(Y, -43.6, -18.7, 0.22, 10.4, 36.9, EAVE_N, 0.26, 6, 36.95, 6, 0, tile, gray, trim)
  poly(trim, [[-10.4, -18.72, 29.4], [-1.62, -18.72, 29.4], [-1.62, -18.72, 37], [-10.4, -18.72, 31.7]], [0, 1, 0])
  poly(trim, [[-10.4, -18.72, 29.4], [-9.9, -18.72, 29.4], [-9.9, -18.72, 32], [-10.4, -18.72, 31.7]], [0, -1, 0]) // its back, where it stands out over the court
  poly(stone, [[-10.4, -43.62, 29.4], [-0.22, -43.62, 29.4], [-0.22, -43.62, 36.9], [-10.4, -43.62, 31.6]], [0, -1, 0]); poly(trim, [[-10, -18.95, 29.9], [-10, -18.7, 29.9], [-10, -18.7, 31.75], [-10, -18.95, 31.75]], [-1, 0, 0])
  poly(trim, [[43.4, -18.9, 29.4], [43.4, -18.9, 32.76], [45.15, -18.9, 32.76]], [0, 1, 0]) // the south wing's inner eaves, higher than the east wing's
  poly(trim, [[-10, -30.1, 29.4], [-10, -30.1, 32.1], [-10, -32.4, 32.1], [-10, -32.4, 29.4]], [-1, 0, 0])
  lantern(-3.4, -25.6, 0, 2.3, 36.6, 40.2, 42.6, 45)
  roof(Y, -19.2, 7, -17.6, 10.4, EAVE, EAVE, -9.4, 1.8, 37.9, 0, 0, tile, gray)
  if (detail) for (const y of [-16.5, -12.6, -8.7, -4.8]) { lathe(copper, 1.1, y, [[2, 37.7], [2, 38.25]], 4, Math.PI / 4, true); lathe(win, 1.1, y, [[2.02, 38.24], [0, 38.9]], 4, Math.PI / 4, true) }
  if (detail) for (const i of range(6)) { const x = 23.5 + i * 3.5; lathe(copper, x, -26.5, [[1.75, 37.1], [1.75, 37.65]], 4, Math.PI / 4, true); lathe(win, x, -26.5, [[1.77, 37.64], [0, 38.2]], 4, Math.PI / 4, true) }
  // the slanting wing between the west crossing and the tower
  {
    const a: XY = [-30.2, 18.9], b: XY = [-3.5, 5.1], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    roof({ o: a, u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }, -7, l, -7.6, 5.7, EAVE, 31.62, 0, 0, 39.3, 0, 0, tile, tile, tile)
    const u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], q = (s: number, t: number, z: number): V3 => [a[0] + u[0] * s - u[1] * t, a[1] + u[1] * s + u[0] * t, z] // down to the valley by the tower
    poly(stone, [q(25.4, 5.7, 29.6), q(l, 5.7, 29.6), q(l, 5.7, 31.62), q(25.4, 5.7, 31.62)], [-u[1], u[0], 0]); poly(stone, [q(25.4, 5.2, 29.6), q(25.4, 5.7, 29.6), q(25.4, 5.7, 31.62), q(25.4, 5.2, 32.3)], [-u[0], -u[1], 0]); poly(stone, [q(l, -7.6, 29.6), q(l, 5.7, 29.6), q(l, 5.7, 31.62)], [u[0], u[1], 0])
  }
  poly(stone, [[1.6, 30.65, 29.5], [4, 30.65, 29.5], [4, 30.65, 31.65], [1.6, 30.65, 31.65]], [0, -1, 0])
  poly(stone, [[10, 25.25, 29.5], [13.1, 25.25, 29.5], [13.1, 25.25, 31.7], [10, 25.25, 31.7]], [0, -1, 0])
  poly(tile, [[-38, 37.2, EAVE_N], [-33.4, 42.6, EAVE_N], [-33, 42.6, EAVE_N], [-33, 31.2, EAVE_N], [-38.4, 33.9, EAVE_N], [-38.93, 35.43, EAVE_N]], [0, 0, 1]) // the corner behind the chamfer
  // the short wing between the tower and the north front
  roof(Y, 6, 34, -13, -1.6, EAVE, EAVE, -7.6, -7.6, 36.9, 0, 0, tile, tile, tile)
  // the south-west block: low eaves, a high ridge along the front, hipped into both wings
  {
    const V = (s: number, d: number, z: number) => sw.P(s, z, d), w = sw.w, up: V3 = [0, 0, 1]
    const rA = V(9.5, -11.5, 42.2), rB = V(w - 9.5, -11.5, 42.2)
    poly(trim, [[-31, -28.7, 29], [-31, -28.7, 30.85], [-31, -31.6, 30.7], [-31, -31.6, 29]], [1, 0, 0]) // under the eaves, over the south wing's inner slope
    // the front eaves lie low only between the turrets; the corner bays rise to the eaves of the wings
    // between the turrets the tiles start behind the gable storey, over a stone cornice
    const zb = 25.6 + (0.95 * 16.6) / 11.95; poly(tile, [V(6.4, -0.5, zb), V(w - 6.4, -0.5, zb), rB, rA], up)
    poly(stone, [V(6.4, -0.5, 25.5), V(w - 6.4, -0.5, 25.5), V(w - 6.4, -0.5, zb), V(6.4, -0.5, zb)], sw.n)
    sw.block(trim, 6.4, w - 6.4, 25.1, 25.65, -0.5, 0.45)
    poly(tile, [V(0, 0.45, EAVE_N), V(6.4, 0.45, EAVE_N), rA], up); poly(tile, [V(w - 6.4, 0.45, EAVE), V(w, 0.45, EAVE), rB], up)
    for (const [a, b, z] of [[0, 6.4, EAVE_N], [w - 6.4, w, EAVE]]) {
      sw.wall(stone, a, b, 25.5, z)
      const q = (s: number): XY => { const c = sw.P(s, 0); return [c[0], c[1]] }
      mould(trim, [q(a), q(b)], cor(z, 0.6, 0.9))
      const e = a ? a : b; poly(tile, [V(e, 0.45, 25.6), V(e, 0.45, z), a ? rB : rA], a ? [-sw.u[0], -sw.u[1], 0] : sw.u)
    }
    poly(tile, [[-44, -6.5, 30.8], [-31, -28.8, 30.8], rB, rA], up)
    poly(tile, [[-44, -6.5, 30.8], [-47.5, -4.867, 31.007], [-47.5, -4.5, 31.007], [-46.2, -5.1, 30.93]], up) // the sliver between these tiles and the court wall
    poly(tile, [V(0, 0.45, EAVE_N), rA, [-44, -6.5, 30.8], [-57.5, -0.2, EAVE_N], [-61, -6.4, EAVE_N]], up)
    poly(tile, [V(w, 0.45, EAVE), rB, [-31, -28.8, 30.8], [-31, -44.3, EAVE]], up)
  }
  // glazed-over court pavilion and the low link beside it
  roof(X, 24.6, 39.4, -17.2, -0.5, 5.7, 5.7, -11.9, -6, 7.8, 5, 4, gray, gray)
  faces([[24.8, -17], [39.4, -17], [39.4, -0.7], [24.8, -0.7]]).forEach((f) => f.wall(trim, 0, f.w, 0, 5.74, detail ? spread(0.8, f.w - 0.8, 3).map((c) => ({ c, w: 3, b: 2.2, t: 4.8 })) : []))
  faces([[39.4, -18.9], [43.6, -18.9], [43.6, 6.7], [39.4, 6.7]]).slice(3).forEach((f) => f.wall(trim, 0, f.w, 0, 6.6, detail ? spread(17, 25, 2).map((c) => ({ c, w: 1.6, b: 2.3, t: 5 })) : []))
  poly(gray, [[39.4, -18.9, 6.6], [43.6, -18.9, 6.6], [43.6, 6.7, 6.6], [39.4, 6.7, 6.6]], up3())
  function up3(): V3 { return [0, 0, 1] }

  // ===== Courtyards: plain white plaster with rows of windows ========================
  const courts: XY[][] = [
    [[17.4, 2.8], [17.4, -18.9], [43.5, -18.9], [43.5, 6.7], [33.5, 6.7], [33.5, 21.3], [34.8, 25.3], [13, 25.3], [13, 19]],
    [[-28.7, 10.2], [-36.8, 12.9], [-46.5, -5.2], [-44, -6.5], [-31, -28.8], [-31, -30.2], [-10, -30.2], [-10, -18.9], [-10, -4], [-12.1, 1.2]],
    [[-23.2, 21.2], [-5, 11.8], [1.8, 18], [1.8, 30.7], [-22.6, 30.7]],
  ]
  const tops = [[29.8, 32.75, 29.7, 29.6, 30, 29.6, 31.65, 29.6, 30], [31.6, 31.72, 31.62, 30.8, 30.8, 29.82, 32.05, 30, 30, 30.2], [32.15, 30, 29.82, 31.62, 31.58]] // each just under its roof
  courts.forEach((c, k) => {
    const pts = c, area = pts.reduce((t, a, i) => { const b = pts[(i + 1) % pts.length]; return t + a[0] * b[1] - b[0] * a[1] }, 0)
    const o = area > 0 ? [...pts].reverse() : pts // the open side is on the right
    o.forEach((a, i) => {
      const b = o[(i + 1) % o.length], f = face(a, b), n = detail && f.w > 6 ? Math.max(1, Math.floor(f.w / 12)) : 0, top = tops[k][area > 0 ? (2 * o.length - 2 - i) % o.length : i]
      const cs = spread(0.8, f.w - 0.8, n)
      if (!n) f.wall(trim, 0, f.w, 0, top)
      else f.grid(trim, 0, f.w, 0, top, cs.map((c) => [{ c, w: 2.2, b: 24.6, t: 27.6, dep: 0.25 }]))
    })
  })

  // ===== The great gables ==========================================================
  const W2 = (c: number, w: number, b: number, t: number, v = 1): Win => ({ c, w, b, t, v, frame: 0.18 })
  const big = (f: Face, c: number, z: number, ha: number, vol: number, hb: number, wa: number[], wb2: number[], fig: boolean, up = 0) => gable(f, c, [
    { h: ha, z0: z, z1: z + 5.4 + up, vol, volH: 4.4, wins: wa.map((x) => W2(x, 1.7, z + 1.2, z + 3.8)), urns: false },
    { h: hb, z0: z + 5.4 + up, z1: z + 9.9 + up, vol: ha - hb - 0.3, volH: 3.6, urns: true, wins: wb2.map((x) => W2(x, 1.6, z + 6.7 + up, z + 8.9 + up)) },
  ], { h: hb * 0.92, z1: z + 13.4 + up, fin: 2, fig }, 0.5)
  big(ratskeller, ratskeller.w / 2, EAVE, 6, 2.1, 3.6, [-4.4, -1.5, 1.5, 4.4], [-1.4, 1.4], false)
  big(burg, 11.1, EAVE_N, 5.7, 1.8, 3.5, [-4.1, -1.4, 1.4, 4.1], [-1.4, 1.4], false)
  big(east, ey(3.4), EAVE, 6.9, 2.2, 3.8, [-4.9, -1.65, 1.65, 4.9], [-1.5, 1.5], false, 0.5)
  big(north, nx(7.6), EAVE_N, 4.6, 1.4, 2.7, [-2.8, 0, 2.8], [0], false, -0.6)
  big(south, sx(-38.4), EAVE, 4.4, 1.6, 2.6, [-2.6, 0, 2.6], [0], true)
  big(west, 49.4, EAVE_N, 4.4, 1.6, 2.6, [-2.6, 0, 2.6], [0], true, -1.2)
  // roofs behind the gables that stand across a wing
  const cross2 = (f: Face, c: number, h: number, z: number, zr: number, back: number) => { poly(tile, [f.P(c - h, z, -back), f.P(c + h, z, -back), f.P(c, zr, -back + h * 0.8)], [-f.n[0], -f.n[1], 1]); for (const e of [-1, 1]) poly(tile, [f.P(c + e * h, z, -0.6), f.P(c + e * h, z, -back), f.P(c, zr, -back + h * 0.8), f.P(c, zr, -0.6)], [f.u[0] * e, f.u[1] * e, 1]) }
  cross2(east, ey(3.4), 9, EAVE, 39.6, 9.6)
  cross2(north, nx(7.6), 6, EAVE_N, 40, 9)
  cross2(south, sx(-38.4), 6, EAVE, 40.2, 13)
  cross2(west, 49.4, 6, EAVE_N, 40.2, 11)
  { // the clock gable
    const f = southE, c = ex(57.6), z = EAVE
    gable(f, c, [
      { h: 5.4, z0: z, z1: z + 4.3, vol: 2.2, volH: 3, wins: [W2(-3.4, 1.3, z + 0.7, z + 2.9, 0), W2(0, 2, z + 0.7, z + 2.9), W2(3.4, 1.3, z + 0.7, z + 2.9, 0)] },
      { h: 2.6, z0: z + 4.3, z1: z + 9.9, vol: 2.4, volH: 2.8, urns: true },
    ], { h: 2.4, z1: z + 12.3, fin: 2.4, fig: true }, 0.5)
    const zc = z + 7.6, r = 1.45, n = detail ? 18 : 8, d = 0.5, C2 = (q: number, k: number, m: number): XY => [c + q * Math.cos((2 * Math.PI * k) / m), zc + q * Math.sin((2 * Math.PI * k) / m)]
    if (detail) f.prism(trim, range(n).map((i) => C2(r + 0.18, i, n)), d, d + 0.14, false, [c, zc])
    f.prism(clock, range(n).map((i) => C2(r, i, n)), detail ? d + 0.14 : d, d + 0.22, false, [c, zc])
    if (detail) {
      const hand = (a: number, l0: number, l1: number, w: number, o: number) => { const u: XY = [Math.sin(a), Math.cos(a)], v: XY = [u[1], -u[0]], q = (l: number, s: number): XY => [c + u[0] * l + v[0] * s, zc + u[1] * l + v[1] * s]; f.prism(trim, [q(l0, -w), q(l1, -w), q(l1, w), q(l0, w)], d + 0.22, d + o + 0.08, false) }
      for (const i of range(12)) hand((i * Math.PI) / 6, 1.02, 1.32, i % 3 ? 0.045 : 0.075, 0.21)
      hand(0.32, -0.25, 0.78, 0.075, 0.26); hand(4.15, -0.3, 1.1, 0.055, 0.32)
      f.block(trim, c - 0.45, c + 0.45, zc + 1.75, zc + 2.15, d, d + 0.3)
      f.block(trim, c - 1.6, c + 1.6, z + 5.3, z + 5.55, d, d + 0.25)
    }
  }
  for (const [f, c, h] of [[southE, ex(57.6), 8.1], [south, sx(-38.4), 6.4], [east, ey(3.4), 9.4], [north, nx(7.6), 6.5], [west, 49.4, 6.5], [ratskeller, ratskeller.w / 2, 8.1]] as [Face, number, number][])
    for (const e of [-1, 1]) { const q = f.P(c + e * h, 0, -0.35); obelisk(q[0], q[1], f === north || f === west ? EAVE_N : EAVE, 5, Math.atan2(f.n[1], f.n[0])) }

  // ===== Dormers ===================================================================
  const dw = (x: number, z: number): Win => ({ c: x, w: 1.7, b: z + 1, t: z + 3.3, v: 1, frame: 0.18 })
  for (const x of [-23.6, -14.1]) dormer(south, sx(x), 2.2, EAVE, EAVE + 4.2, EAVE + 7.4, 5, [dw(0, EAVE)])
  for (const x of [31.5, 41]) dormer(southE, ex(x), 2.2, EAVE, EAVE + 4.2, EAVE + 7.4, 4.5, [dw(0, EAVE)])
  for (const [y, h, t] of [[-36.7, 3.8, 9.2], [-28.1, 2.3, 7.2], [-20, 3.8, 9.2]]) dormer(east, ey(y), h, EAVE, EAVE + 4.7, EAVE + t, 5, h > 3 ? [dw(-1.7, EAVE + 0.3), dw(1.7, EAVE + 0.3)] : [dw(0, EAVE + 0.3)], 1.6, h > 3)
  for (const s of [wb[3], wb[6]]) dormer(west, s, 2.7, EAVE_N, EAVE_N + 4, EAVE_N + 6.6, 4.75, [{ ...dw(0, EAVE_N), w: 2.8, v: 2 }])
  if (detail) for (const x of [-28.2, -18.8]) shed(south, sx(x), 2.8, EAVE + 0.2, EAVE + 2.8, 4.6, 0.5, EAVE + 4.6)
  if (detail) for (const x of [27.6, 36.2]) shed(southE, ex(x), 2.8, EAVE + 0.2, EAVE + 2.8, 4.6, 0.5, EAVE + 4.9)
  for (const s of [wb[1], wb[8]]) shed(west, s, 3.6, EAVE_N + 0.2, EAVE_N + 3, 5, 0.6, EAVE_N + 4.1)
  // the north front carries a stone attic storey west of its gable and single dormers east of it
  if (detail) for (const s of nb.slice(12, 17)) shed(north, s, 3.9, EAVE_N + 0.1, EAVE_N + 2.5, 4.6, 0.7, EAVE_N + 3.9)
  else shed(north, (nb[12] + nb[16]) / 2, nb[16] - nb[12] + 3.6, EAVE_N + 0.1, EAVE_N + 2.5, 4.6, 0.7, EAVE_N + 3.9)
  for (const s of detail ? [nb[2], nb[3], nb[4], nb[5]] : [nb[2], nb[4]]) shed(north, s, 2.6, EAVE_N + 0.2, EAVE_N + 2.8, 4.6, 0.7, EAVE_N + 4.2)
  for (const y of [-10.4, 17.2]) domed(east, ey(y), 1.55, EAVE, EAVE + 3.9, 4.6)
  for (const x of [15.7, -0.6]) domed(north, nx(x), 2.5, EAVE_N - 0.2, 34.6, 6)
  if (detail) { // shed dormers on the hall roof, towards the court and on the link
    const f = face([20.6, -44], [20.6, -19])
    for (const s of [4, 9.5, 15, 20.5]) shed(f, s, 3.1, 38, 40.6, 7.4, 2.4, 43.5, tile)
    const g = face([17.6, -19], [17.6, 5])
    for (const s of [6, 11, 16]) shed(g, s, 2.8, 30.6, 32.9, 5.2, 1.3, 34.6, tile)
  }

  // ===== Ridge ventilators, chimneys ===============================================
  const wa = Math.atan2(west.n[1], west.n[0]), swa = Math.atan2(sw.n[1], sw.n[0])
  for (const [x, y, z, a] of [[-17.6, 36.6, 37.1, 0], [-41.4, 16.6, 37.2, wa], [-49.6, 0.9, 37.2, wa], [-27.4, -37, 37.6, 0], [56.8, 13.5, 39.5, 0], [56.8, -9.9, 39.5, 0], [56.8, -28, 39.5, 0], [36, -37, 37.4, 0], [27, 33.7, 39.9, 0]].filter((_, i) => detail || i % 2 === 0) as [number, number, number, number][]) vent(x, y, z, a)
  for (const s of [11.6, sw.w - 11.6]) { const q = sw.P(s, 0, -11.5); vent(q[0], q[1], 42.2, swa, 1.2) }
  if (detail) for (const [x, y, z] of [[-21, -36.6, 38.8], [-14.5, -36.6, 38.8], [30, -36.2, 38.6], [44, -36.2, 38.6]]) { lathe(trim, x, y, [[0.75, z - 2.5], [0.75, z + 0.7]], 4, Math.PI / 4, true); lathe(tile, x, y, [[0.75, z + 0.6], [0.95, z + 0.72], [0, z + 1.5]], 4, Math.PI / 4, true) }

  // ===== Pavilion with the copper mansard, corner to the west ========================
  {
    const x = -33, y = 37.4, R = 6, a = wa + Math.PI / 8, z = 35.4
    faces(ring(x, y, R, 8, a)).forEach((f) => {
      const m = f.w / 2, out = f.n[1] > 0.2 || f.n[0] < -0.5
      if (!out) { f.wall(stone, 0, f.w, 29, z); return }
      const v = (w: number, b: number, t: number, arch = false): Win => ({ c: m, w, b, t, arch, v: 1, frame: 0.2 })
      if (detail) {
        f.grid(stone, 0, f.w, 0, 28.6, [[{ c: m, w: 2.2, b: 2.7, t: 4.8 }, v(2.2, 6.2, 9.8, true), v(2.2, 12.5, 15.3), v(2.2, 17.4, 21.3), v(2.2, 24.4, 26.4)]])
        f.wall(stone, 0, f.w, 28.6, z, [{ c: m, w: 3, b: 30, t: 33.4, dep: 0.8, glass: trim }])
      } else f.wall(stone, 0, f.w, 0, z, [v(2.2, 17.4, 21.3)])
    })
    if (detail) { mould(trim, ring(x, y, R, 8, a), prof, true); mould(trim, ring(x, y, R, 8, a), cor(28.8, 0.3, 0.4), true) }
    mould(trim, ring(x, y, R, 8, a), cor(z, 0.6, 1), true)
    lathe(copper, x, y, detail ? [[R + 0.55, z], [R * 0.97, z + 0.6], [R * 0.93, z + 1.8], [R * 0.78, z + 2.9], [R * 0.5, z + 3.9], [R * 0.36, z + 5], [R * 0.34, z + 5.4], [0, z + 5.5]] : [[R + 0.55, z], [R * 0.9, z + 2], [R * 0.4, z + 4.4], [0, z + 5.4]], 8, a, true)
    if (detail) for (const f of faces(ring(x, y, R * 0.93, 8, a))) if (f.n[1] > 0.2 || f.n[0] < -0.5) { f.wall(copper, f.w / 2 - 0.8, f.w / 2 + 0.8, z + 0.6, z + 2.2, [{ c: f.w / 2, w: 0.95, b: z + 0.95, t: z + 1.95, dep: 0.2 }], 0.35); f.block(copper, f.w / 2 - 0.8, f.w / 2 + 0.8, z + 2.2, z + 2.3, -1.2, 0.45); for (const e of [-0.8, 0.8]) poly(copper, [f.P(f.w / 2 + e, z + 0.6, 0.35), f.P(f.w / 2 + e, z + 2.2, 0.35), f.P(f.w / 2 + e, z + 2.2, -1.2), f.P(f.w / 2 + e, z + 0.6, -1.2)], [f.u[0] * e, f.u[1] * e, 0]) }
  }

  // ===== Corner turret at Burgplatz =================================================
  {
    const x = 48.2, y = 41.4, R = 2.9, a = Math.PI / 8
    faces(ring(x, y, R, 8, a)).forEach((f) => {
      const front = f.n[0] + f.n[1] > 0.3
      if (!front) { f.wall(stone, 0, f.w, f.n[0] + f.n[1] > -0.3 ? 0 : 28, 34.4); return }
      f.wall(stone, 0, f.w, 0, 34.4, !detail && f.n[0] < 0.1 ? [] : [{ c: f.w / 2, w: 1.1, b: 30.9, t: 33.1, dep: 0.25, frame: 0.15 }])
    })
    if (detail) mould(trim, ring(x, y, R, 8, a), prof, true)
    mould(trim, ring(x, y, R, 8, a), cor(29.6, 0.35, 0.8), true)
    lathe(copper, x, y, detail ? [[R, 34.1], [R + 0.45, 34.3], [R + 0.45, 34.6], [R, 35.2], [R * 0.98, 36.1], [R * 0.8, 37.1], [R * 0.4, 37.9], [0.25, 38.3], [0.1, 39.4], [0.05, 40.8], [0, 40.9]] : [[R, 34.1], [R + 0.45, 34.5], [R * 0.9, 36.4], [0.3, 38.1], [0, 40.6]], 8, a, true)
    if (detail) {
      lathe(trim, x, y, [[0, 39.8], [0.22, 40], [0, 40.2]], 5)
      // the oriel with its iron cage over the bridge's corner
      const R2 = R + 0.75, o = faces(ring(x, y, R2, 8, a)).filter((f) => f.n[0] + f.n[1] > 1.2)
      o.forEach((f) => { f.wall(stone, 0, f.w, Z1 + 0.4, 17, [{ c: f.w / 2, w: 1.5, b: 13, t: 16, arch: true, dep: 0.3, v: 1, h: 1, frame: 0.15 }]); f.prism(trim, [[0, 17], [f.w, 17], [f.w / 2, 18]], -0.7, 0.1) })
      const e0 = o[0], e1 = o[o.length - 1], q0 = e0.P(0, 0), q1 = e1.P(e1.w, 0)
      for (const [q, f, s] of [[q0, e0, 0], [q1, e1, 1]] as [V3, Face, number][]) { const m: XY = [x + (q[0] - x) * (R / R2), y + (q[1] - y) * (R / R2)]; poly(stone, [[q[0], q[1], Z1 + 0.4], [m[0], m[1], Z1 + 0.4], [m[0], m[1], 17], [q[0], q[1], 17]], [f.u[0] * (s ? 1 : -1), f.u[1] * (s ? 1 : -1), 0]); poly(stone, [[q[0], q[1], Z1 + 0.4], [m[0], m[1], Z1 + 0.4], [m[0], m[1], 17], [q[0], q[1], 17]], [f.u[0] * (s ? -1 : 1), f.u[1] * (s ? -1 : 1), 0]); const w: XY = [x + (q[0] - x) * ((R - 0.05) / R2), y + (q[1] - y) * ((R - 0.05) / R2)]; for (const e of [-1, 1]) { poly(stone, [[q[0], q[1], Z1 + 0.4], [w[0], w[1], Z1 + 0.4], [w[0], w[1], 9.8]], [f.u[0] * e, f.u[1] * e, 0]); poly(copper, [[q[0], q[1], 17], [w[0], w[1], 17], [w[0], w[1], 18]], [f.u[0] * e, f.u[1] * e, 0]) } } // the cheeks of the corbel and of the little roof
      o.forEach((f) => { const g0 = f.P(0, 0), g1 = f.P(f.w, 0), k = (q: V3, z: number, r: number): V3 => [x + (q[0] - x) * (r / R2), y + (q[1] - y) * (r / R2), z]; poly(stone, [k(g0, Z1 + 0.4, R2), k(g1, Z1 + 0.4, R2), k(g1, 9.8, R - 0.05), k(g0, 9.8, R - 0.05)], [f.n[0], f.n[1], -1]); poly(copper, [k(g0, 17, R2), k(g1, 17, R2), k(g1, 18, R - 0.05), k(g0, 18, R - 0.05)], [f.n[0], f.n[1], 1]) })
    }
  }

  // ===== The main front between the two towers =======================================
  {
    const x0 = -3.4, x1 = 20.8, y = -49.2, f = face([x0, y], [x1, y]), w = f.w, c = w / 2, five = [-8, -4, 0, 4, 8].map((q) => c + q)
    for (const [a, b] of [[[x0, -40], [x0, y]], [[x1, y], [x1, -40]]] as [XY, XY][]) face(a, b).wall(stone, 0, 9.2, 0, 31.8)
    const gates: Win[] = [-7.4, 0, 7.4].map((q) => ({ c: c + q, w: 3.4, b: 5.3, t: 9.9, arch: detail, dep: 1.6, glass: copper, frame: 0.35, raised: true }))
    f.wall(stone, 0, w, 0, Z1, gates)
    if (detail) {
      f.wall(stone, 0, w, Z1, 15.4, five.map((s) => ({ c: s, w: 2.4, b: 12.2, t: 14.7, v: 1, frame: 0.18 })))
      f.wall(stone, 0, w, 15.4, 25.6, five.map((s) => ({ c: s, w: 2.6, b: 16.1, t: 22.2, v: 1, h: 1, frame: 0.2, dep: 0.5 })))
      f.wall(stone, 0, w, 25.6, 31.2, five.map((s) => ({ c: s, w: 2.7, b: 27.2, t: 30, arch: true, v: 1, frame: 0.25, dep: 0.6 })))
      f.block(trim, c - 10.2, c + 10.2, 23.4, 24.2, 0, 0.75) // the canopy over the hall windows
      for (const q of [-10, -6, -2, 2, 6, 10]) { f.block(trim, c + q - 0.35, c + q + 0.35, 15.7, 23.4, 0, 0.4, 'lrb'); f.block(trim, c + q - 0.3, c + q + 0.3, 24.2, 24.9, 0.1, 0.65, 'lrtk') }
      f.block(trim, c - 10.4, c + 10.4, 15.2, 15.7, 0, 0.5)
      f.block(trim, c - 11.4, c + 11.4, 25.3, 25.6, 0, 0.2); f.block(trim, c - 11.4, c + 11.4, 26.5, 26.75, 0, 0.2)
      for (const q of [-3.7, 3.7]) { f.block(copper, c + q - 0.8, c + q + 0.8, 5.95, 7.9, 0, 0.12); f.block(trim, c + q - 1.15, c + q + 1.15, 7.9, 8.3, 0, 0.35); f.prism(trim, [[c + q - 1.15, 8.3], [c + q + 1.15, 8.3], [c + q, 9.2]], 0, 0.3, false); f.block(trim, c + q - 1.1, c + q + 1.1, 5.35, 5.9, 0, 0.3) }
      for (const q of [-7.4, 0, 7.4]) {
        f.block(trim, c + q - 0.45, c + q + 0.45, 9.4, 11, 0, 0.45)
        for (const i of range(3)) f.block(trim, c + q - 0.85 + i * 0.85 - 0.06, c + q - 0.85 + i * 0.85 + 0.06, 5.3, 8.1, -1.6, -1.45, 'lr') // the iron gates
        for (const z of [6.2, 8.1]) f.block(trim, c + q - 1.7, c + q + 1.7, z, z + 0.16, -1.6, -1.42, 'tb')
      }
    } else {
      f.grid(stone, 0, w, Z1, 31.2, five.map((s): Win[] => [{ c: s, w: 2.6, b: 12.4, t: 22.2 }, { c: s, w: 2.6, b: 27.2, t: 30 }]))
      f.block(trim, c - 10.2, c + 10.2, 23.2, 24.2, 0, 0.7)
    }
    mould(trim, [[x0, -47], [x0, y], [x1, y], [x1, -47]], prof, false, false)
    mould(trim, [[x0, -47], [x0, y], [x1, y], [x1, -47]], cor(31.8, 0.9, 1.1), false, false)
    poly(trim, [[x0, y, 31.8], [x1, y, 31.8], [x1, -47, 31.8], [x0, -47, 31.8]], [0, 0, 1])
    // steps: three risers of their own to each door, three across the whole front; dark risers, light treads
    if (detail) {
      const step = (s0: number, s1: number, z: number, d0: number, d1: number, low: number) => { f.block(stone, s0, s1, low, z - 0.05, d0, d1 - 0.04, 'lr'); f.block(trim, s0, s1, z - 0.05, z, d0, d1, 'lrtb') }
      for (const q of [-7.4, 0, 7.4]) range(3).forEach((i) => step(c + q - 2.3, c + q + 2.3, 5.3 - i * 0.14, i ? 0.05 + i * 0.35 : 0, 0.4 + i * 0.35, 4.8 - (i === 2 ? 0.05 : 0)))
      range(3).forEach((i) => step(c - 10.25, c + 10.25, 4.88 - i * 0.18, i ? 1.15 + i * 0.4 : 0, 1.55 + i * 0.4, i === 2 ? 0 : 4.45))
      for (const q of [-3.7, 3.7]) f.block(stone, c + q - 1.2, c + q + 1.2, 4.8, 5.36, 0, 0.75, 'lrt') // the pedestals of the two panels between them
    } else range(2).forEach((i) => f.block(trim, 1.6, w - 1.6, 0, 5.3 - i * 0.42, 0, 1.1 + i * 0.7, 'lrt'))
    if (detail) for (const e of [-1, 1]) { // the lions beside the steps
      const s = c + e * 11.1, b = (s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, o?: string) => f.block(stone, s + s0, s + s1, z0, z1, d0, d1, o)
      f.block(trim, s - 0.9, s + 0.9, 0, 5.5, 0, 2.6, 'lrt'); const q = f.P(s, 0, 1.2)
      lathe(stone, q[0], q[1], [[0.72, 5.5], [0.68, 6.4], [0.5, 7.6]], 8); lathe(stone, q[0], q[1] - 0.15, [[0.3, 7.2], [0.72, 7.7], [0.75, 8.3], [0.5, 8.8], [0, 8.95]], 8) // sitting, with a mane
      b(-0.26, 0.26, 7.75, 8.25, 1.9, 2.35); for (const k of [-0.36, 0.36]) b(k - 0.17, k + 0.17, 5.5, 7.1, 1.7, 2.1, 'lrtk')
    }
    // the gable over the main cornice
    gable(f, c, [
      { h: 9.9, z0: 31.8, z1: 36.6, vol: 1.9, volH: 3.6, urns: true, wins: [W2(-7.6, 1.2, 32.9, 34.7, 0), W2(-3.9, 2, 32.9, 35), W2(0, 2, 32.9, 35), W2(3.9, 2, 32.9, 35), W2(7.6, 1.2, 32.9, 34.7, 0)] },
      { h: 6.4, z0: 36.6, z1: 41.7, vol: 2.9, volH: 3.6, urns: true, wins: [-3.9, 3.9].map((x) => ({ c: x, w: 1.15, b: 38.4, t: 40.2, oval: true, frame: 0.2 })) },
      { h: 2.9, z0: 41.7, z1: 48, vol: 2.8, volH: 3.8, urns: true },
    ], { h: 2.8, z1: 50.8 }, 0.1, -1.4)
    if (detail) { // the city goddess: a colossal head with a mural crown, hair down to her shoulders, a child at each side
      const at = (s: number, d: number): XY => { const q = f.P(c + s, 0, d); return [q[0], q[1]] }, q = at(0, -0.55), F = Math.atan2(f.n[1], f.n[0])
      f.block(stone, c - 1.6, c + 1.6, 50.3, 51.05, -1.2, 0.1, 'lrtbk')
      f.prism(stone, [[c - 1.3, 51], [c + 1.3, 51], [c + 1.1, 51.7], [c + 0.95, 52.4], [c + 0.98, 53.1], [c - 0.98, 53.1], [c - 0.95, 52.4], [c - 1.1, 51.7]], -1.15, -0.4) // robe and hair
      const face1 = at(0, -0.4); lathe(trim, face1[0], face1[1], [[0.5, 51], [0.42, 51.35], [0.3, 51.45], [0.55, 51.8], [0.7, 52.3], [0.7, 52.8], [0.6, 53.15]], 8, F + Math.PI / 8)
      f.prism(trim, [[c - 0.13, 52.05], [c + 0.13, 52.05], [c, 52.6]], 0.2, 0.42, false) // nose
      lathe(stone, q[0], q[1], [[0, 53], [0.95, 53], [1.1, 53.1], [1, 53.5], [1.05, 53.65], [0, 53.7]], 8, F + Math.PI / 8)
      for (const k of range(5)) { const t = F + ((k - 2) * Math.PI) / 4, m: XY = [q[0] + 0.85 * Math.cos(t), q[1] + 0.85 * Math.sin(t)]; lathe(stone, m[0], m[1], [[0.24, 53.6], [0.24, 54.05], [0, 54.15]], 4, t + Math.PI / 4, true) }
      for (const e of [-1, 1]) { const b = at(e * 1.25, -0.45); lathe(stone, b[0], b[1], [[0.3, 51], [0.36, 51.6], [0.26, 52.3], [0.14, 52.4], [0.27, 52.65], [0.22, 52.95], [0, 53.05]], 5) }
    } else { const q = f.P(c, 0, -0.65); lathe(stone, q[0], q[1], [[1.04, 50.4], [0.7, 51.4], [1.1, 53.1], [1.1, 54.1], [0, 54.1]], 4, Math.PI / 4) }
    if (detail) { // coat of arms with the lion of Meissen and the pales of Landsberg, and the inscription's panel
      f.prism(copper, [[c, 41.9], [c + 1, 42.9], [c + 1, 45], [c, 45]], 0.1, 0.32, false); f.prism(trim, [[c, 41.9], [c, 45], [c - 1, 45], [c - 1, 42.9]], 0.1, 0.3, false)
      f.prism(copper, [[c - 0.75, 43], [c - 0.3, 42.8], [c - 0.2, 44.2], [c - 0.45, 44.7], [c - 0.8, 44.2]], 0.3, 0.42, false)
      f.block(trim, c + 0.42, c + 0.62, 42.6, 45, 0.32, 0.42, 'lrtb')
      f.block(trim, c - 1.4, c + 1.4, 45, 45.4, 0.1, 0.4); f.prism(trim, [[c - 0.9, 45.4], [c + 0.9, 45.4], [c + 0.6, 46.8], [c - 0.6, 46.8]], 0.1, 0.45, false)
      f.block(trim, c - 1.3, c + 1.3, 39, 40.4, 0.1, 0.26)
    }
  }
  // ===== The two front towers ======================================================
  for (const x of [-4.65, 22.05]) {
    const y = -44.9, r = 3.5, q: XY[] = [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]]
    faces(q).forEach((f, i) => {
      const m = f.w / 2, z = 45.8, side = (x < 9 ? 3 : 1) === i
      const v = (w: number, b: number, t: number, o: Partial<Win> = {}): Win => ({ c: m, w, b, t, frame: 0.18, ...o })
      if (i === 2) f.wall(stone, 0, f.w, 28, 41)
      else if (i === 0 || side) {
        f.grid(stone, 0, f.w, 0, 41, [detail ? [v(1.9, 6, 9.8, { arch: true, h: 0, v: 1 }), v(1.9, 12.2, 14.8, { v: 1 }), v(1.2, 17.6, 20.8), v(1.2, 24, 26.2), v(0.8, 35, 36.6, { h: 0 })] : [v(1.6, 12.2, 20.8)]])
      } else f.wall(stone, 0, f.w, 0, 41)
      f.wall(stone, 0, f.w, 41, z, detail ? [m - 0.95, m + 0.95].map((c) => ({ c, w: 1.4, b: 41.7, t: 44, v: 1, frame: 0.15 })) : [v(3.2, 41.7, 44)])
      if (detail) { for (const s of [0.45, f.w - 0.45]) f.block(trim, s - 0.4, s + 0.4, 41.2, 45.1, 0, 0.18, 'lrb'); if (i === 0 || side) f.block(trim, 0.4, f.w - 0.4, 15.6, 16.6, 0, 0.7) }
    })
    if (detail) { mould(trim, q, prof, true); mould(trim, q, cor(41, 0.25, 0.5), true) }
    mould(trim, q, cor(46, 0.5, 0.8), true)
    poly(trim, q.map(([a, b]): V3 => [a, b, detail ? 46.12 : 46.05]), [0, 0, 1])
    if (detail) faces(q.map(([a, b]): XY => [x + (a - x) * 1.04, y + (b - y) * 1.04])).forEach((f) => { f.block(trim, 0, f.w, 46.75, 47, -0.3, 0.05, 'lrtbk'); for (const s of spread(0, f.w, 3)) f.block(trim, s - 0.18, s + 0.18, 46, 46.75, -0.25, 0, 'lr') })
    const R = 2.95, a = Math.PI / 8
    faces(ring(x, y, R, 8, a)).forEach((f) => { if (detail) f.wall(stone, 0, f.w, 46, 52, [{ c: f.w / 2, w: 1.35, b: 49.4, t: 51.2, dep: 0.45, glass: copper }]); else { f.wall(stone, 0, f.w, 46, 49.5); f.wall(copper, 0, f.w, 49.5, 51.2); f.wall(stone, 0, f.w, 51.2, 52) } })
    if (detail) for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { // corner piers tied back to the octagon
      const px = x + i * 2.95, py = y + j * 2.95
      lathe(stone, px, py, [[0.7, 45.9], [0.7, 48.7], [0.85, 48.8], [0, 50.4]], 4, Math.PI / 4, true)
      if (detail) { const f = face([px, py], [x + i * 1.6, y + j * 1.6]); f.prism(stone, [[0, 47.6], [f.w, 49.4], [f.w, 50], [0, 48.6]], -0.2, 0.2) }
    }
    // a low rounded helmet, an open lantern on eight posts, a small bulb
    lathe(copper, x, y, detail ? [[R, 51.7], [R + 0.45, 51.9], [R + 0.45, 52.2], [2.8, 52.35], [2.7, 53.1], [2.35, 53.9], [1.75, 54.45], [1.25, 54.65], [0, 54.7]] : [[R, 51.7], [R + 0.45, 52.1], [2.3, 53.9], [0.9, 54.7]], 8, a, true)
    if (!detail) lathe(copper, x, y, [[1.05, 54.5], [1.05, 56.4], [1.65, 57.7], [0.3, 59.2], [0, 62]], 5, a, true)
    if (detail) {
      for (const c of ring(x, y, 1, 8, a)) lathe(copper, c[0], c[1], [[0.2, 54.5], [0.2, 56.6]], 4, Math.atan2(c[1] - y, c[0] - x) + Math.PI / 4, true)
      lathe(copper, x, y, [[0, 56.4], [1.25, 56.4], [1.4, 56.75], [1.2, 56.9], [1.55, 57.4], [1.65, 57.95], [1.45, 58.55], [0.9, 59], [0.25, 59.3], [0.1, 60.3], [0, 62.3]], 8, a, true); lathe(copper, x, y, [[0, 61.6], [0.4, 62], [0, 62.4]], 6)
    }
  }

  // ===== The Rathausturm, round, on the foot of the Pleissenburg's keep ================
  {
    const x = 9.4, y = 10.3, n = detail ? 28 : 12, T = Math.PI / n
    const R = 9.15
    lathe(trim, x, y, [[10.1, 0], [10.1, 35.2]], n, T) // the plastered foot
    lathe(stone, x, y, detail ? [[10.1, 34.4], [10.6, 35], [10.6, 36.3], [10.35, 36.3], [10.35, 35.3], [R, 35.3]] : [[10.1, 34.4], [10.6, 35.4], [R, 36]], n, T)
    lathe(stone, x, y, detail ? [[R, 35.2], [R, 64.6], [R + 0.2, 64.8], [R + 0.2, 65.2], [R + 0.4, 67.4], [R + 0.8, 68.9], [R + 0.8, 69.5], [R + 0.4, 69.6], [R + 0.4, 70.8]] : [[R, 35.9], [R, 65], [R + 0.5, 69.2], [R + 0.4, 76]], n, T)
    // the loggia: two arches between each pair of gablets
    const Q = 222 * (Math.PI / 180), r = R + 0.4
    if (detail) { lathe(copper, x, y, [[r - 1.8, 70.6], [r - 1.8, 78.4]], n / 2, T); lathe(trim, x, y, [[r + 0.02, 70.8], [r - 2.3, 70.8]], n, T) }
    range(4).forEach((k) => {
      if (!detail) {
        const a = Q + (k * Math.PI) / 2, at = (t: number, d: number, w: number) => { const u: XY = [-Math.sin(t), Math.cos(t)], o: XY = [x + d * Math.cos(t), y + d * Math.sin(t)]; return face([o[0] - (u[0] * w) / 2, o[1] - (u[1] * w) / 2], [o[0] + (u[0] * w) / 2, o[1] + (u[1] * w) / 2]) }
        for (const t of [0.53, 1.04]) at(a + t, r - 0.1, 2.9).pane(1.45, 2.9, 71, 74.2, 0.05, copper)
        const f = at(a, 10.35, 5.2), up: XY[] = [[0, 64.6], [5.2, 64.6], [5.2, 77], [4.2, 79.4], [2.6, 80.1], [1, 79.4], [0, 77]]
        f.prism(stone, up, -2.6, 0, false); poly(stone, [f.P(0, 64.6, 0), f.P(5.2, 64.6, 0), f.P(5.2, 61.8, -1.9), f.P(0, 61.8, -1.9)], [f.n[0], f.n[1], -1])
        f.pane(2.6, 1.6, 71.2, 74, 0, copper); f.block(trim, 0.7, 4.5, 69.3, 71.1, 0, 0.9)
        return
      }
      const a = Q + (k * Math.PI) / 2, g = 0.29, m = 4, at = (i: number): XY => { const t = a + g + ((Math.PI / 2 - 2 * g) * i) / m; return [x + r * Math.cos(t), y + r * Math.sin(t)] }
      for (const h of [0, 2]) { // each arch spans two flat pieces, so its crown lies on the fold
        const A2 = at(h), B2 = at(h + 2), M = at(h + 1), ww = Math.hypot(M[0] - A2[0], M[1] - A2[1]), rr = ww - 0.75, zs = 72.2, sg = 4
        for (const [p, q, e] of [[A2, M, 1], [M, B2, -1]] as [XY, XY, number][]) {
          const f = face(p, q), s = (t: number) => (e > 0 ? ww - t : t) // t: distance from the fold
          const arc = range(sg + 1).map((i): XY => { const u = (Math.PI / 2) * (i / sg); return [rr * Math.sin(u), zs + rr * Math.cos(u)] })
          poly(stone, [f.P(s(rr), 70.8), f.P(s(ww), 70.8), f.P(s(ww), 76), f.P(s(rr), 76)], f.n)
          for (const i of range(sg)) { const [t0, z0] = arc[i], [t1, z1] = arc[i + 1]; poly(stone, [f.P(s(t0), z0), f.P(s(t1), z1), f.P(s(t1), 76), f.P(s(t0), 76)], f.n); poly(trim, [f.P(s(t0), z0), f.P(s(t1), z1), f.P(s(t1), z1, -0.9), f.P(s(t0), z0, -0.9)], [f.u[0] * -e * -Math.sin((i / sg) * 1.57), f.u[1] * e * Math.sin((i / sg) * 1.57), -1]) }
          poly(trim, [f.P(s(rr), 70.8), f.P(s(rr), zs), f.P(s(rr), zs, -0.9), f.P(s(rr), 70.8, -0.9)], [f.u[0] * e, f.u[1] * e, 0])
          if (detail) f.block(trim, Math.min(s(rr + 0.02), s(ww)), Math.max(s(rr + 0.02), s(ww)), zs - 0.35, zs, 0, 0.2)
        }
      }
      // heavy eyelid windows under the loggia, one between two gablets
      const mid = a + Math.PI / 4, tp: XY = [x + R * Math.cos(mid), y + R * Math.sin(mid)], tu: XY = [-Math.sin(mid), Math.cos(mid)], f = face([tp[0] - tu[0] * 2, tp[1] - tu[1] * 2], [tp[0] + tu[0] * 2, tp[1] + tu[1] * 2])
      const eye = (q: number): XY[] => [[2 - q, 61.8], [2 + q, 61.8], ...range(6).map((i): XY => { const u = (Math.PI * i) / 5; return [2 + q * Math.cos(u), 61.8 + q * 0.95 * Math.sin(u)] })]
      f.prism(trim, eye(1.85), -0.7, 0.2, false, [2, 62.2]); f.prism(copper, eye(1.3), 0.2, 0.32, false, [2, 62.2])
      // stone balls under the string course
      if (detail) for (const b of [-0.2, 0.2]) { const t = mid + b, rb = R + 0.3; lathe(stone, x + rb * Math.cos(t), y + rb * Math.sin(t), [[0, 65.75], [0.5, 66.1], [0.5, 66.6], [0, 66.95]], 5) }
      // narrow slits up the shaft
      if (detail) for (const [t, z] of [[mid - 0.5, 43], [mid + 0.3, 53]]) { const p: XY = [x + (R - 0.02) * Math.cos(t), y + (R - 0.02) * Math.sin(t)], u: XY = [-Math.sin(t), Math.cos(t)], g2 = face([p[0] - u[0], p[1] - u[1]], [p[0] + u[0], p[1] + u[1]]); g2.block(trim, 0.5, 1.5, z - 0.2, z + 1.7, -0.3, 0.12); g2.block(win, 0.75, 1.25, z, z + 1.45, 0.1, 0.2) }
      // a gablet: corbelled out, balcony, window, round head with a round light
      const gu: XY = [-Math.sin(a), Math.cos(a)], hw = 2.6, D = 10.35, o: XY = [x + D * Math.cos(a), y + D * Math.sin(a)], gf = face([o[0] - gu[0] * hw, o[1] - gu[1] * hw], [o[0] + gu[0] * hw, o[1] + gu[1] * hw]), W = 2 * hw
      gf.wall(stone, 0, W, 64.6, 70.2); gf.wall(stone, 0, W, 70.2, 76.6, [{ c: hw, w: 1.5, b: 71.2, t: 74, dep: 0.7, glass: copper, frame: 0.25 }])
      for (const [s, e] of [[0, -1], [W, 1]]) poly(stone, [gf.P(s, 64.6, 0), gf.P(s, 76.6, 0), gf.P(s, 76.6, -3), gf.P(s, 64.6, -3)], [gf.u[0] * e, gf.u[1] * e, 0])
      poly(stone, [gf.P(0, 64.6, 0), gf.P(W, 64.6, 0), gf.P(W, 61.8, -2), gf.P(0, 61.8, -2)], [gf.n[0], gf.n[1], -1])
      for (const [s, e] of [[0, -1], [W, 1]]) poly(stone, [gf.P(s, 64.6, 0), gf.P(s, 61.8, -2), gf.P(s, 64.6, -3)], [gf.u[0] * e, gf.u[1] * e, 0])
      const hd = (q: number, z0: number): XY[] => range(7).map((i) => { const u = (Math.PI * i) / 6; return [hw + q * Math.cos(u), z0 + q * 0.98 * Math.sin(u)] })
      gf.prism(stone, [[-0.25, 76.6], [W + 0.25, 76.6], [W + 0.25, 77.2], ...hd(2.05, 78).slice(0), [-0.25, 77.2]], -3.2, 0.15, true, [hw, 78])
      const ho = 8, ro = (q: number, i: number): XY => [hw + q * Math.cos((2 * Math.PI * i) / ho), 78.3 + q * Math.sin((2 * Math.PI * i) / ho)]
      gf.prism(trim, range(ho).map((i) => ro(1.05, i)), 0.15, 0.36, false); gf.prism(copper, range(ho).map((i) => ro(0.72, i)), 0.36, 0.46, false)
      {
        gf.block(trim, -0.3, W + 0.3, 76.3, 76.7, -2, 0.35)
        gf.block(trim, 0.7, W - 0.7, 69.5, 70, 0, 0.95); gf.block(trim, 0.7, W - 0.7, 70.95, 71.15, 0.65, 0.95, 'lrtbk')
        for (const s of spread(0.7, W - 0.7, 6)) gf.block(trim, s - 0.12, s + 0.12, 70, 70.95, 0.7, 0.9, 'lrk')
        for (const s of spread(0.7, W - 0.7, 4)) gf.block(trim, s - 0.22, s + 0.22, 68.6, 69.5, 0, 0.75, 'lrb')
        for (const [s, z, d] of [[hw, 80.05, -0.5], [0.15, 77.25, -0.4], [W - 0.15, 77.25, -0.4]]) { const q = gf.P(s, 0, d); lathe(trim, q[0], q[1], [[0.1, z - 0.1], [0.32, z + 0.5], [0, z + 0.85]], 4) }
      }
    })
    lathe(trim, x, y, [[r, 75.4], [r + 0.55, 76.3], [r - 0.7, 76.45]], n, T)
    // copper: skirt and drum with windows, ribbed bell, narrow neck with a ring of openings, round bulb.
    // Radii and heights read off the photos from the Panorama Tower and the Martin-Luther-Ring.
    const m0 = detail ? 20 : 10
    if (detail) {
      lathe(copper, x, y, [[r + 0.35, 76.05], [r + 0.3, 76.4], [8.6, 77.3], [7.45, 79], [7.45, 82.2]], m0, T)
      lathe(copper, x, y, [[7.45, 82.1], [8.35, 82.3], [8.35, 82.65], [7.95, 83.4], [7.2, 85.5], [6.2, 86.8], [5.1, 87.6], [4.3, 88.5], [3.7, 89.8]], m0, T, true) // flat pieces, as the standing seams divide it
      lathe(copper, x, y, [[3.65, 89.75], [3.95, 89.85], [3.95, 90.35], [3.05, 90.45], [3.05, 91.95]], m0, T) // the openings are louvred, not glazed: deep dark recesses between posts
      for (const c of ring(x, y, 3.4, 10, T)) lathe(copper, c[0], c[1], [[0.5, 90.35], [0.5, 91.95]], 4, Math.atan2(c[1] - y, c[0] - x) + Math.PI / 4, true)
      lathe(copper, x, y, [[3, 91.85], [4.25, 92.05], [4.25, 92.6], [3.95, 92.85], [4.4, 93.9], [4.7, 95.1], [4.75, 96.1], [4.5, 97.3], [3.85, 98.4], [2.85, 99.25], [1.6, 99.85], [1.4, 100.4], [0.35, 101], [0.3, 102]], m0, T)
    } else lathe(copper, x, y, [[r + 0.35, 76.35], [7.45, 79], [7.45, 82.2], [8.35, 82.5], [7.2, 85.5], [4.4, 88.4], [3.55, 90], [3.55, 91.8], [4.25, 92.5], [4.75, 95.7], [3.7, 98.7], [0.29, 101.9]], m0, T)
    lathe(copper, x, y, detail ? [[0.3, 101.9], [0.8, 102.2], [1.02, 102.8], [0.8, 103.4], [0.3, 103.7], [0.45, 105], [0.14, 105.4], [0, 111]] : [[0.3, 101.9], [1, 102.8], [0.3, 103.7], [0, 111]], detail ? 8 : 4)
    if (detail) {
      const v = face([x - 1.2, y], [x + 2.2, y]); v.prism(copper, [[0, 107.2], [0.9, 107], [2.4, 106.8], [3.2, 107], [3.4, 107.5], [2.9, 108.1], [1.6, 108.2], [0.6, 108]], -0.07, 0.07, true, [1.7, 107.5]); lathe(copper, x, y, [[0, 110.6], [0.45, 111], [0, 111.4]], 6)
      for (const f of faces(ring(x, y, 7.5, 12, T))) { const m = f.w / 2; f.block(copper, m - 0.8, m + 0.8, 79.7, 81.7, -0.3, 0.12); f.block(win, m - 0.55, m + 0.55, 79.95, 81.45, 0.1, 0.18) }
      for (const k of range(4)) { const a = Q + (k * Math.PI) / 2 + Math.PI / 4, u: XY = [-Math.sin(a), Math.cos(a)], p: XY = [x + 4.55 * Math.cos(a), y + 4.55 * Math.sin(a)], f = face([p[0] - u[0], p[1] - u[1]], [p[0] + u[0], p[1] + u[1]]); f.prism(copper, range(6).map((i): XY => [1 + 0.75 * Math.cos((i * Math.PI) / 3), 96.7 + 0.75 * Math.sin((i * Math.PI) / 3)]), -1.6, 0.25, false); const g = f.P(1, 0, -0.3); lathe(trim, g[0], g[1], [[0.08, 97.3], [0.3, 97.9], [0, 98.25]], 5) }
    }
  }

  const flood = (p: V3, n: V3) => { const t = Math.hypot(p[0] - 9.4, p[1] - 10.3) < 13 && p[2] > 37 ? 0.6 : 0; const out = n[2] > 0.7 ? 0.1 : 1, sf = n[1] < -0.3 || (n[0] < -0.4 && p[0] < -30) || (n[0] > 0.5 && p[0] > 60) ? 0.5 : 0.2; return Math.max(t, sf) * out }
  return [
    { part: stone, material: { ...STONE, floodlight: flood } }, { part: trim, material: TRIM }, { part: tile, material: TILE },
    { part: copper, material: COPPER }, { part: win, material: GLASS }, { part: clock, material: CLOCK },
  ] as { part: Part; material: MaterialSpec }[]
}

if (import.meta.main) for (const detail of [false, true]) {
  if (process.env.ONLY && (process.env.ONLY === 'low') === detail) continue
  const parts = build(detail), done = process.env.OPEN ? parts : closed(parts, detail ? 1498 * 1000 : 241.2 * 1000)
  writeModel('Neues Rathaus, Leipzig', 'leipzig-neues-rathaus', done, { bearing: 340.4, osm: 'relation/277361', height: 111 }, detail ? 40000 : 8000, detail ? 'leipzig-neues-rathaus.detail' : 'leipzig-neues-rathaus')
}
