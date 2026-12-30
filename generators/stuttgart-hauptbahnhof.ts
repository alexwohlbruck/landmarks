/**
 * Stuttgart Hauptbahnhof, the Bonatzbau (Paul Bonatz and Friedrich Eugen
 * Scholer, 1914-28): the reception building without its two side wings.
 *
 * Shows the building as it stands in 2026, without scaffolding, cranes, site
 * huts, the blue pipes and the white walkway. Frame: x along the street front
 * (compass 121.2), y (north) to the old platforms.
 *
 * Sources (OpenStreetMap contributors, ODbL: ways 334574350, 27153443,
 * 80504032, 80504034, 80504035, 167511046, 3937059, 80592710), and:
 * - "DOM1, DGM1, LoD2, DOP20", LGL-BW (2026), www.lgl-bw.de (Datenlizenz Deutschland - Namensnennung - Version 2.0)
 * - "120261124 104429 Stuttgart Hbf Stuttgart 21", Roy Zuo (CC BY-SA 4.0)
 * - "120261124 104040 Stuttgart Hbf Stuttgart 21", Roy Zuo (CC BY-SA 4.0)
 * - "S21 Panorama 2026-04 a", Mussklprozz (CC BY-SA 4.0)
 * - "S21 Bahnhofsturm 2026-04", Mussklprozz (CC BY-SA 4.0)
 * - "Stuttgart 21 construction site with crane 2026", Mike is Michi (CC BY-SA 4.0)
 * - "2021-09-30-Stuttgart-Hauptbahnhof-2", Gunnar Klack (CC BY-SA 4.0)
 * - "2021-10-01-Stuttgart-Hauptbahnhof", Gunnar Klack (CC BY-SA 4.0)
 * - "2021-09-30-Stuttgart-Hauptbahnhof-1", Gunnar Klack (CC BY-SA 4.0)
 * - "2008-05-13-Bonatzbau-Hauptbahnhof-Stuttgart-1", Gunnar Klack (CC BY-SA 4.0)
 * - "2023-05-06 Stuttgart 23 03", Bärbel Miemietz (CC BY-SA 4.0)
 * - "S21 Tage der offenen Baustelle April 2023 76", C.Suthorn (CC BY-SA 4.0)
 * - "Baustelle der neuen Bahnhofshalle (März 2023)", JanDragon (CC BY-SA 4.0)
 * - "Old entrance building of Stuttgart main station 2022-09-23 01", Leonhard Lenz (CC0)
 * - "Landappbw 1217733 1823 Bahnhofsturm Stuttgart", Klemens Maier (CC0)
 * - "S21 Tage der offenen Baustelle April 2023 20", C.Suthorn (CC BY-SA 4.0)
 * - "Hauptbahnhof, 25th September 2021", Dino Echo (CC BY-SA 4.0)
 * - "Baden-Württemberg Stuttgart 03", Calips (CC BY-SA 3.0)
 * - "Bonatzbau Stuttgart", MSeses (CC BY-SA 4.0)
 * - "Stuttgart Hauptbahnhof (Juli 2025)", Olga Ernst (CC BY-SA 4.0)
 * - "Stuttgart. Eugensplatz Stuttgart main railway statio", Fred Romero from Paris, France (CC BY 2.0)
 * - "Stuttgart21 Panorama 2022-11a", Mussklprozz (CC BY-SA 4.0)
 * - "Stuttgart - Stuttgart21 - Baustelle - 2019-01-04 15-14-52", Photographs by Radosław Drożdżewski (User:Zwiadowca21) (CC BY-SA 4.0)
 * - "Stuttgart Hbf. Frontalansicht an der Schillerstrasse - LABW - Staatsarchiv Ludwigsburg )PL 723 DK 136-55)", Landesarchiv Baden-Württemberg, Staatsarchiv Ludwigsburg (CC BY 4.0)
 *
 * Measured: plan (OSM and DOP20), heights of the tower, the two booking halls,
 * the concourse roof, the colonnade wall and the corner blocks (DOM1).
 * From photos: window rows, arches, the eight half-round windows of the north
 * wall, the clock and balconies, the winged wheel, the canopy.
 * Estimated: 26 bays in the long front (18 counted, the rest from the pitch),
 * the height of the inner block rebuilt behind it (DOM1 is older; its outline
 * and light courts are on DOP20), window sizes, the depth of the arcade.
 * Invented: the glazed wall inside the portal of the small hall, the wall
 * behind the piers under scaffolding, the shape of the two flat skylights.
 *
 * The rotating Mercedes star is left off: photos show it up to January 2020
 * and none from September 2021 to November 2026 does (the last one is blurred). The clock, last seen in
 * 2023, stays. The north wall was bare brick in April 2026; it may yet get a
 * facing, and its doors to the new square are left out because the map's
 * terrain there is still the building pit, 4 to 5 m below the real deck.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
/** Heights are metres above 200 m a.s.l.; BASE is the level of y = 0. */
const BASE = 38.1

function build(detail: boolean) {
  const wall = new Part(), pale = new Part(), brick = new Part(), dark = new Part(), glass = new Part(), red = new Part()
  const P = (p: P2, h: number): V3 => [p[0], p[1], h - BASE]
  const at = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  /** Outward normal of a run walked with the building on its left. */
  const out = (a: P2, b: P2): P2 => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const street = (u: number) => 42.95 - u * 0.0068
  const face = (p: Part, a: P2, b: P2, h0: number, h1: number) => { if (h1 - h0 > 1e-4 && dist(a, b) > 1e-4) p.quad(P(a, h0), P(b, h0), P(b, h1), P(a, h1)) }
  /** Point on the run a-b: s along it, d out from it. */
  const on = (a: P2, b: P2) => { const l = dist(a, b), n = out(a, b); return (s: number, d = 0): P2 => { const q = at(a, b, s / l); return [q[0] + n[0] * d, q[1] + n[1] * d] } }
  const flat = (p: Part, u0: number, v0: number, u1: number, v1: number, h: number, up = true) => {
    const q: V3[] = [P([u0, v0], h), P([u1, v0], h), P([u1, v1], h), P([u0, v1], h)]
    if (up) p.quad(q[0], q[1], q[2], q[3]); else p.quad(q[3], q[2], q[1], q[0])
  }
  const offset = (path: P2[], d: number, closed = false): P2[] => path.map((p, i) => {
    const n = path.length
    const prev = i > 0 ? path[i - 1] : closed ? path[n - 1] : null, next = i < n - 1 ? path[i + 1] : closed ? path[0] : null
    const a = prev ? out(prev, p) : null, b = next ? out(p, next) : null
    if (!a || !b) { const m = (a ?? b)!; return [p[0] + m[0] * d, p[1] + m[1] * d] }
    const k = 1 + a[0] * b[0] + a[1] * b[1]
    return [p[0] + (a[0] + b[0]) * d / k, p[1] + (a[1] + b[1]) * d / k]
  })
  type BandOpt = { closed?: boolean; top?: boolean; bottom?: boolean; inner?: boolean; ends?: boolean }
  const band = (p: Part, path: P2[], d1: number, d0: number, h0: number, h1: number, o: BandOpt = {}) => {
    const A = offset(path, d1, o.closed), B = offset(path, d0, o.closed), n = path.length, m = o.closed ? n : n - 1
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % n
      face(p, A[i], A[j], h0, h1)
      if (o.inner !== false) face(p, B[j], B[i], h0, h1)
      if (o.top !== false) p.quad(P(A[i], h1), P(A[j], h1), P(B[j], h1), P(B[i], h1))
      if (o.bottom !== false) p.quad(P(B[i], h0), P(B[j], h0), P(A[j], h0), P(A[i], h0))
    }
    if (!o.closed && o.ends !== false) { face(p, B[0], A[0], h0, h1); face(p, A[n - 1], B[n - 1], h0, h1) }
  }
  const block = (p: Part, a: P2, b: P2, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, back = false) => {
    const c = on(a, b), k = [c(s0, d1), c(s1, d1), c(s1, d0), c(s0, d0)]
    face(p, k[0], k[1], h0, h1); face(p, k[1], k[2], h0, h1); face(p, k[3], k[0], h0, h1)
    if (back) face(p, k[2], k[3], h0, h1)
    p.quad(P(k[0], h1), P(k[1], h1), P(k[2], h1), P(k[3], h1))
    p.quad(P(k[3], h0), P(k[2], h0), P(k[1], h0), P(k[0], h0))
  }

  // ---- openings --------------------------------------------------------
  /** Rows of an opening, bottom to top: glass with n upright bars and m cross bars, or stone. */
  type Row = { h0: number; h1: number; bars?: number; cross?: number; stone?: boolean; medal?: boolean }
  type Hole = { s: number; w: number; rows: Row[]; d?: number; frame?: Part; sill?: boolean; mat?: Part }
  const win = (s: number, w: number, h0: number, h1: number, bars = 1, cross = 1): Hole => ({ s, w, rows: [{ h0, h1, bars, cross }], sill: true })
  const facade = (mat: Part, a: P2, b: P2, h0: number, h1: number, holes: Hole[] = []) => {
    const c = on(a, b), l = dist(a, b)
    if (!detail) {
      face(mat, a, b, h0, h1)
      for (const o of holes) for (const r of o.rows) if (!r.stone) face(o.mat ?? glass, c(o.s - o.w / 2, 0.058), c(o.s + o.w / 2, 0.058), r.h0, r.h1)
      return
    }
    const lo = (o: Hole) => o.rows[0].h0, hi = (o: Hole) => o.rows[o.rows.length - 1].h1
    const hs = [...new Set([h0, h1, ...holes.flatMap((o: Hole) => [lo(o), hi(o)])])].sort((x: number, y: number) => x - y)
    for (let i = 0; i < hs.length - 1; i++) {
      const row = holes.filter((o: Hole) => lo(o) <= hs[i] + 1e-6 && hi(o) >= hs[i + 1] - 1e-6).sort((x: Hole, y: Hole) => x.s - y.s)
      let s = 0
      for (const o of row) { face(mat, c(s), c(o.s - o.w / 2), hs[i], hs[i + 1]); s = o.s + o.w / 2 }
      face(mat, c(s), c(l), hs[i], hs[i + 1])
    }
    for (const o of holes) {
      const D = o.d ?? 0.32, s0 = o.s - o.w / 2, s1 = o.s + o.w / 2, y0 = lo(o), y1 = hi(o), fr = o.frame ?? pale
      face(mat, c(s0), c(s0, -D), y0, y1); face(mat, c(s1, -D), c(s1), y0, y1)
      mat.quad(P(c(s0), y0), P(c(s1), y0), P(c(s1, -D), y0), P(c(s0, -D), y0))
      mat.quad(P(c(s0, -D), y1), P(c(s1, -D), y1), P(c(s1), y1), P(c(s0), y1))
      for (const r of o.rows) {
        face(r.stone ? wall : o.mat ?? glass, c(s0, -D), c(s1, -D), r.h0, r.h1)
        if (r.stone) { if (r.medal) disc(pale, a, b, o.s, (r.h0 + r.h1) / 2, 0.36, -D, -D + 0.1, 10); continue }
        const n = r.bars ?? 0, m = r.cross ?? 0, t = 0.055, F = -D + 0.08, G = -D + 0.06, B = 0.09
        // border: front and inner edge; uprights and cross bars: front and two flanks
        face(fr, c(s0, F), c(s0 + B, F), r.h0, r.h1); face(fr, c(s0 + B, F), c(s0 + B, -D), r.h0, r.h1)
        face(fr, c(s1 - B, F), c(s1, F), r.h0, r.h1); face(fr, c(s1 - B, -D), c(s1 - B, F), r.h0, r.h1)
        const lie = (x0: number, x1: number, z0: number, z1: number, d: number, up = true, dn = true) => {
          face(fr, c(x0, d), c(x1, d), z0, z1)
          if (up) fr.quad(P(c(x0, d), z1), P(c(x1, d), z1), P(c(x1, -D), z1), P(c(x0, -D), z1))
          if (dn) fr.quad(P(c(x0, -D), z0), P(c(x1, -D), z0), P(c(x1, d), z0), P(c(x0, d), z0))
        }
        lie(s0 + B, s1 - B, r.h0, r.h0 + B, G, true, false); lie(s0 + B, s1 - B, r.h1 - B, r.h1, G, false, true)
        for (let k = 1; k <= n; k++) { const x = s0 + o.w * k / (n + 1); face(fr, c(x - t, F), c(x + t, F), r.h0, r.h1); face(fr, c(x - t, -D), c(x - t, F), r.h0, r.h1); face(fr, c(x + t, F), c(x + t, -D), r.h0, r.h1) }
        for (let q = 1; q <= m; q++) { const y = r.h0 + (r.h1 - r.h0) * q / (m + 1); lie(s0 + B, s1 - B, y - 0.045, y + 0.045, G) }
      }
      if (o.sill) block(pale, a, b, s0 - 0.12, s1 + 0.12, 0, 0.12, y0 - 0.16, y0)
    }
  }
  /** A disc standing off a wall run, facing out. */
  function disc(p: Part, a: P2, b: P2, s: number, h: number, r: number, d0: number, d1: number, n: number, r0 = 0) {
    const c = on(a, b), q = (k: number, R: number, d: number) => { const t = k / n * 2 * Math.PI; return P(c(s + Math.cos(t) * R, d), h + Math.sin(t) * R) }
    for (let k = 0; k < n; k++) {
      if (r0) p.quad(q(k, r0, d1), q(k, r, d1), q(k + 1, r, d1), q(k + 1, r0, d1)); else p.tri(P(c(s, d1), h), q(k, r, d1), q(k + 1, r, d1))
      p.quad(q(k, r, d0), q(k + 1, r, d0), q(k + 1, r, d1), q(k, r, d1))
    }
  }

  type Arch = { s: number; r: number; spring: number; sill: number; depth: number; fins?: number; finW?: number; finD?: number; cross?: number; ring?: number; glass?: boolean; segs?: number; bars?: Part }
  /** A wall run with one round arch cut through it, its reveal, and the glass wall behind with upright fins. */
  const archWall = (mat: Part, a: P2, b: P2, h0: number, h1: number, o: Arch) => {
    const c = on(a, b), l = dist(a, b), n = o.segs ?? (detail ? 24 : 14), s0 = o.s - o.r, s1 = o.s + o.r
    face(mat, c(0), c(s0), h0, h1); face(mat, c(s1), c(l), h0, h1)
    face(mat, c(s0), c(s1), h0, o.sill)
    const pt = (k: number): P2 => { const t = Math.PI - Math.PI * k / n; return [o.s + Math.cos(t) * o.r, o.spring + Math.sin(t) * o.r] }
    const D = -o.depth
    for (let k = 0; k < n; k++) {
      const p = pt(k), q = pt(k + 1)
      mat.quad(P(c(p[0]), p[1]), P(c(q[0]), q[1]), P(c(q[0]), h1), P(c(p[0]), h1))
      mat.quad(P(c(p[0]), p[1]), P(c(p[0], D), p[1]), P(c(q[0], D), q[1]), P(c(q[0]), q[1]))
      if (o.glass !== false) glass.tri(P(c(o.s, D), o.spring), P(c(q[0], D), q[1]), P(c(p[0], D), p[1]))
    }
    face(mat, c(s0), c(s0, D), o.sill, o.spring); face(mat, c(s1, D), c(s1), o.sill, o.spring)
    mat.quad(P(c(s0), o.sill), P(c(s1), o.sill), P(c(s1, D), o.sill), P(c(s0, D), o.sill))
    if (o.glass !== false) face(glass, c(s0, D), c(s1, D), o.sill, o.spring)
    const fp = o.bars ?? pale, f = o.fins ?? 0, w = o.finW ?? 0.22, fd = o.finD ?? 0.5
    const top = (x: number) => o.spring + Math.sqrt(Math.max(0, o.r * o.r - x * x))
    for (let k = 1; k <= f; k++) {
      const x = -o.r + 2 * o.r * k / (f + 1), x0 = x - w / 2, x1 = x + w / 2, sv = on(a, b)
      const A = sv(o.s + x0, D), B = sv(o.s + x1, D), E = sv(o.s + x0, D + fd), F = sv(o.s + x1, D + fd), t0 = top(x0), t1 = top(x1)
      fp.quad(P(E, o.sill), P(F, o.sill), P(F, t1), P(E, t0))
      fp.quad(P(A, o.sill), P(E, o.sill), P(E, t0), P(A, t0))
      fp.quad(P(F, o.sill), P(B, o.sill), P(B, t1), P(F, t1))
    }
    for (let j = 1; j <= (o.cross ?? 0); j++) { // thin transoms between the fins
      const y = o.sill + (o.spring + o.r - o.sill) * j / ((o.cross ?? 0) + 1), half = y < o.spring ? o.r : Math.sqrt(o.r * o.r - (y - o.spring) ** 2)
      const x0 = o.s - half + 0.03, x1 = o.s + half - 0.03, d = D + 0.08
      face(dark, c(x0, d), c(x1, d), y - 0.05, y + 0.05)
      dark.quad(P(c(x0, d), y + 0.05), P(c(x1, d), y + 0.05), P(c(x1, D), y + 0.05), P(c(x0, D), y + 0.05))
      dark.quad(P(c(x0, D), y - 0.05), P(c(x1, D), y - 0.05), P(c(x1, d), y - 0.05), P(c(x0, d), y - 0.05))
    }
    if (o.ring) { // the ring of voussoirs, a little proud
      const R = o.r + o.ring, m = detail ? 27 : n
      const ring = (k: number, rr: number, d: number) => { const t = Math.PI - Math.PI * k / m; return P(c(o.s + Math.cos(t) * rr, d), o.spring + Math.sin(t) * rr) }
      for (let k = 0; k < m; k++) { // every other stone stands further out, so the joints read
        const e = detail && k % 2 ? 0.24 : 0.12, R1 = detail && k % 2 ? R + 0.18 : R
        pale.quad(ring(k, o.r, e), ring(k + 1, o.r, e), ring(k + 1, R1, e), ring(k, R1, e))
        pale.quad(ring(k, R1, e), ring(k + 1, R1, e), ring(k + 1, R1, 0), ring(k, R1, 0))
        pale.quad(ring(k + 1, o.r, e), ring(k, o.r, e), ring(k, o.r, 0), ring(k + 1, o.r, 0))
        if (detail || !k) pale.quad(ring(k, o.r, 0), ring(k, o.r, e), ring(k, R1, e), ring(k, R1, 0))
        if (detail || k === m - 1) pale.quad(ring(k + 1, o.r, e), ring(k + 1, o.r, 0), ring(k + 1, R1, 0), ring(k + 1, R1, e))
      }
    }
  }

  /** Parapet: the inside of the wall above the deck, a string course under it and the coping. */
  const crown = (path: P2[], deck: number, top: number, closed = false, t = 0.55) => {
    band(wall, path, 0, -t, deck, top - 0.3, { closed, top: false, bottom: false })
    band(pale, path, 0.14, -t - 0.08, top - 0.3, top, { closed })
    if (detail) band(pale, path, 0.16, 0, top - 1.25, top - 1.0, { closed, inner: false })
  }
  /** The relieving fan of upright stones over a flat opening (detail only). */
  const fan = (a: P2, b: P2, s: number, w: number, h: number, H = 1.15) => {
    if (!detail) return
    const c = on(a, b), e = 0.09, k = 0.3
    const q = (x: number, y: number, d: number) => P(c(s + x, d), y)
    const p: [number, number][] = [[-w / 2, h], [w / 2, h], [w / 2 + k, h + H], [-w / 2 - k, h + H]]
    pale.quad(q(p[0][0], p[0][1], e), q(p[1][0], p[1][1], e), q(p[2][0], p[2][1], e), q(p[3][0], p[3][1], e))
    for (let i = 0; i < 4; i++) { const m = p[i], n = p[(i + 1) % 4]; pale.quad(q(m[0], m[1], 0), q(n[0], n[1], 0), q(n[0], n[1], e), q(m[0], m[1], e)) }
  }

  // ---- the great booking hall ------------------------------------------------
  const G0 = 39.4, G1 = 64.1, GS = -38.3, GN = 13.2, GT = 68.6, GD = 67.9, gc = (G0 + G1) / 2, sg = street(gc)
  const gSW: P2 = [G0, GS], gSE: P2 = [G1, GS], gNE: P2 = [G1, GN], gNW: P2 = [G0, GN]
  const SILL = 48.9
  { // street front: the arch above, three doors below the canopy
    const l = G1 - G0
    archWall(wall, gSW, gSE, SILL - 0.2, GT - 0.3, { s: l / 2, r: 5.5, spring: 59.7, sill: SILL, depth: detail ? 2.0 : 1.6, fins: detail ? 14 : 6, finW: detail ? 0.15 : 0.26, finD: detail ? 0.42 : 0.3, cross: detail ? 9 : 0, ring: 1.35 })
    facade(wall, gSW, gSE, 0 + BASE, SILL - 0.2, [-3.55, 0, 3.55].map((x: number): Hole => ({ s: l / 2 + x, w: 2.6, rows: [{ h0: sg, h1: sg + 3.0, bars: 1, cross: 0 }, { h0: sg + 3.0, h1: sg + 4.1, bars: 3, cross: 0 }], d: 1.1 })))
    // canopy: a thin tapering metal roof on four posts
    const cv = on(gSW, gSE), x0 = l / 2 - 9.7, x1 = l / 2 + 9.7, D = 4.6, z = sg + 4.75
    const e = [cv(x0, 0), cv(x0, D), cv(x1, D), cv(x1, 0)], i0 = cv(x0 + 1.4, 0), i1 = cv(x1 - 1.4, 0)
    dark.quad(P(e[0], z), P(e[3], z), P(e[2], z), P(e[1], z))
    for (const [m, n] of [[e[0], e[1]], [e[1], e[2]], [e[2], e[3]]] as [P2, P2][]) dark.quad(P(m, z), P(n, z), P(n, z + 0.32), P(m, z + 0.32))
    dark.quad(P(e[1], z + 0.32), P(e[2], z + 0.32), P(i1, z + 0.85), P(i0, z + 0.85))
    dark.tri(P(e[0], z + 0.32), P(e[1], z + 0.32), P(i0, z + 0.85)); dark.tri(P(e[2], z + 0.32), P(e[3], z + 0.32), P(i1, z + 0.85))
    for (const x of [x0 + 0.5, l / 2 - 5.4, l / 2 + 5.4, x1 - 0.8]) block(dark, gSW, gSE, x, x + 0.3, D - 0.75, D - 0.45, BASE, z, true)
    if (detail) { // seams on the roof
      for (let k = 1; k < 14; k++) { const x = x0 + 1.6 + (x1 - x0 - 3.2) * k / 14, p = cv(x - 0.05, D), q = cv(x + 0.05, D), r = cv(x + 0.05, 0), t = cv(x - 0.05, 0); dark.quad(P(p, z + 0.38), P(q, z + 0.38), P(r, z + 0.91), P(t, z + 0.91)); dark.quad(P(q, z + 0.3), P(r, z + 0.83), P(r, z + 0.91), P(q, z + 0.38)); dark.quad(P(t, z + 0.83), P(p, z + 0.3), P(p, z + 0.38), P(t, z + 0.91)); dark.quad(P(p, z + 0.3), P(q, z + 0.3), P(q, z + 0.38), P(p, z + 0.38)) }
    }
    // red company sign on the glass
    const s = l / 2, d = -(detail ? 2.0 : 1.6) + 0.65
    block(pale, gSW, gSE, s - 0.95, s + 0.95, d - 0.2, d + 0.06, 55.4, 56.9, true)
    block(red, gSW, gSE, s - 0.82, s + 0.82, d + 0.06, d + 0.14, 55.53, 56.77)
    if (detail) for (const [x0, x1, y0, y1] of [[-0.6, -0.48, -0.36, 0.36], [-0.48, -0.2, 0.25, 0.36], [-0.48, -0.2, -0.36, -0.25], [-0.2, -0.08, -0.25, 0.25], [0.1, 0.22, -0.36, 0.36], [0.22, 0.5, 0.25, 0.36], [0.22, 0.5, -0.36, -0.25], [0.22, 0.5, -0.055, 0.055], [0.5, 0.62, 0.055, 0.25], [0.5, 0.62, -0.25, -0.055]]) block(pale, gSW, gSE, s + x0, s + x1, d + 0.14, d + 0.2, 56.15 + y0, 56.15 + y1)
    // winged wheel over the keystone
    disc(pale, gSW, gSE, s, 66.95, 0.55, 0, 0.5, detail ? 14 : 8)
    for (const g of [-1, 1]) {
      const w: [number, number][] = [[0.4, 66.85], [0.9, 66.7], [1.5, 67.0], [1.75, 67.35], [0.9, 67.3], [0.4, 67.2]], q = w.map(([x, y]: [number, number]): [number, number] => [s + g * x, y]); if (g < 0) q.reverse()
      for (let k = 1; k < q.length - 1; k++) pale.tri(P(cv(q[0][0], 0.35), q[0][1]), P(cv(q[k][0], 0.35), q[k][1]), P(cv(q[k + 1][0], 0.35), q[k + 1][1]))
      q.forEach((m: [number, number], k: number) => { const n = q[(k + 1) % q.length]; pale.quad(P(cv(m[0], 0), m[1]), P(cv(n[0], 0), n[1]), P(cv(n[0], 0.35), n[1]), P(cv(m[0], 0.35), m[1])) })
    }
  }
  const sideV = [-29.4, -25.3, -21.2, -17.1, -13.0, -8.9, -4.7, -0.5, 3.6]
  const side = (toS: (v: number) => number): Hole[] => sideV.map((v: number): Hole => ({ s: toS(v), w: 1.7, rows: [{ h0: 60.8, h1: 64.1, bars: 1, cross: 0 }], d: 0.45, frame: wall }))
  facade(wall, gSE, gNE, 46.5, GT - 0.3, side((v: number) => v - GS)); facade(wall, gNW, gSW, 46.5, GT - 0.3, side((v: number) => GN - v))
  face(wall, gSE, [G1, -35.6], BASE, 46.5); face(wall, [G0, -35.6], gSW, BASE, 46.5)
  face(wall, gNE, gNW, 64, GT - 0.3)
  crown([gSW, gSE, gNE, gNW], GD, GT, true); flat(dark, G0 + 0.5, GS + 0.5, G1 - 0.5, GN - 0.5, GD)
  if (detail) for (let k = 1; k < 12; k++) { const v = GS + 0.6 + (GN - GS - 1.2) * k / 12; block(dark, [G0 + 0.7, v], [G1 - 0.7, v], 0, G1 - G0 - 1.4, -0.06, 0.06, GD, GD + 0.09, true) }

  const T0 = 70.9, T1 = 86.0, TS = 17.4, TN = 32.4, TT = 98.3

  // ---- the concourse at the platform heads ---------------------------------------
  const K0 = -97.7, K1 = 72.7, KS = 12.0, KN = 36.9, KE = 64.4, KR = 67.6, kv = 24.6, OV = 0.7
  const roofAt = (v: number) => KE + 0.45 + (KR - KE) * (1 - Math.abs(v - kv) / 12.4)
  { // roof: two slopes with an overhang, thick at the eaves
    const e = roofAt(KN + OV) , e2 = roofAt(KS - OV), a = K0 + 0.5, S = KS - OV, N = KN + OV
    dark.quad(P([a, S], e2), P([K1, S], e2), P([K1, kv], KR + 0.45), P([a, kv], KR + 0.45))
    dark.quad(P([a, kv], KR + 0.45), P([K1, kv], KR + 0.45), P([K1, N], e), P([a, N], e))
    for (const [m, n, y] of [[[a, S], [K1, S], e2], [[K1, N], [a, N], e]] as [P2, P2, number][]) face(dark, m, n, y - 0.4, y)
    for (const [p, q] of [[S, KS], [KN, N]] as P2[]) { // sloping soffit of the overhang and its west end
      const y0 = roofAt(p), y1 = roofAt(q)
      dark.quad(P([a, q], y1 - 0.4), P([K1, q], y1 - 0.4), P([K1, p], y0 - 0.4), P([a, p], y0 - 0.4))
      dark.quad(P([a, q], y1 - 0.4), P([a, p], y0 - 0.4), P([a, p], y0), P([a, q], y1))
    }
    // east end over the tower's neighbours
    for (const [v0, v1] of [[S, 17.4], [32.4, N]] as P2[]) dark.quad(P([K1, v0], roofAt(v0) - 0.4), P([K1, v1], roofAt(v1) - 0.4), P([K1, v1], roofAt(v1)), P([K1, v0], roofAt(v0)))
    if (detail) for (let k = 1; k < 34; k++) { // seams
      const u = a + (K1 - 2 - a) * k / 34, w = 0.05, up = 0.09
      for (const [v0, v1] of [[S, kv], [kv, N]] as P2[]) { const y0 = roofAt(v0), y1 = roofAt(v1); dark.quad(P([u - w, v0], y0 + up), P([u + w, v0], y0 + up), P([u + w, v1], y1 + up), P([u - w, v1], y1 + up)); dark.quad(P([u + w, v0], y0 - 0.03), P([u + w, v1], y1 - 0.03), P([u + w, v1], y1 + up), P([u + w, v0], y0 + up)); dark.quad(P([u - w, v1], y1 - 0.03), P([u - w, v0], y0 - 0.03), P([u - w, v0], y0 + up), P([u - w, v1], y1 + up)) }
    }
  }
  const EAVE = roofAt(KN) + 0.02 // walls run up to the roof's underside
  // north wall: bare brick, eight half-round windows
  const LU = (k: number) => 63.8 - 20.8 * k, LR = 4.75, LS = 58.7
  const lun = (from: P2, to: P2, cs: number[], h0: number, dark2 = false) => {
    const l = dist(from, to), c = on(from, to); let x = 0
    cs.forEach((s: number, i: number) => {
      const e = i < cs.length - 1 ? (s + cs[i + 1]) / 2 : l
      archWall(brick, c(x), c(e), h0, EAVE - 0.42, { s: s - x, r: LR, spring: LS, sill: LS - 0.25, depth: 0.7, fins: detail && !dark2 ? 11 : 5, finW: detail ? 0.15 : 0.3, finD: 0.2, cross: detail && !dark2 ? 3 : 0, segs: detail && !dark2 ? 20 : 12, bars: dark })
      if (detail && !dark2) block(dark, c(x), c(e), 0.1, 0.24, 0, 0.14, 48, EAVE - 0.4)
      x = e
    })
  }
  lun([K1, KN], [K0 + 0.55, KN], [0, 1, 2, 3, 4, 5, 6, 7].map((k: number) => K1 - LU(k)), BASE)
  if (detail) for (let u = K0 + 2.4; u < K1 - 0.6; u += 3.47) block(dark, [u + 0.2, KN], [u, KN], 0, 0.2, 0, OV - 0.08, EAVE - 0.75, EAVE - 0.42) // rafter ends
  // south wall over the inner block, the same windows
  { const a: P2 = [-70.3, KS], b: P2 = [G0, KS]; lun(a, b, [6, 5, 4, 3, 2].map((k: number) => LU(k) + 70.3), 46.5, true) }
  face(brick, [K0 + 0.55, KS], [-90, KS], 46.5, EAVE - 0.42); face(brick, [-90, KS], [-70.3, KS], 62.3, EAVE - 0.42)
  face(wall, [G1, KS + 0.6], [K1, KS + 0.6], 46.5, EAVE - 0.42)
  flat(dark, G1, KS, K1, KS + 0.6, EAVE - 0.42, false)
  // the bits of the east end beside the tower
  for (const [v0, v1, h] of [[TN, KN, BASE], [KS + 0.6, TS, 59.5]]) wall.quad(P([K1, v0], h), P([K1, v1], h), P([K1, v1], roofAt(v1) - 0.4), P([K1, v0], roofAt(v0) - 0.4))
  // west gable: stone, its tall round window and clock
  {
    const a: P2 = [K0, KN], b: P2 = [K0, KS], c = on(a, b), l = KN - KS, top = KE + 0.1, W: P2 = [K0, 17.2]
    archWall(wall, a, W, BASE, top, { s: KN - kv, r: 5.9, spring: 56.4, sill: 47.6, depth: detail ? 1.4 : 1.2, fins: detail ? 9 : 5, finW: detail ? 0.24 : 0.4, finD: 0.55, cross: detail ? 7 : 0, ring: 1.1 })
    face(wall, W, b, 61, top)
    const pk = KR + 0.95, ed = KE + 0.9, t = 0.55
    const up = [P(c(0), top), P(c(l), top), P(c(l), ed), P(c(l / 2 - 0.15), pk), P(c(0), ed)] as V3[]
    for (let k = 1; k < 4; k++) wall.tri(up[0], up[k], up[k + 1])
    const bk = [P(c(0, -t), top), P(c(l, -t), top), P(c(l, -t), ed), P(c(l / 2 - 0.15, -t), pk), P(c(0, -t), ed)] as V3[]
    for (let k = 1; k < 4; k++) wall.tri(bk[0], bk[k + 1], bk[k])
    for (let k = 2; k < 4; k++) { // coping
      const p = up[k], q = up[k + 1], r = bk[k + 1], s = bk[k], z = (v: V3, d: number): V3 => [v[0], v[1], v[2] + d], o1 = (v: V3): V3 => [v[0] - 0.12, v[1], v[2]], o2 = (v: V3): V3 => [v[0] + 0.1, v[1], v[2]]
      const A = o1(p), B = o1(q), C = o2(r), D = o2(s)
      pale.quad(z(A, 0.3), z(D, 0.3), z(C, 0.3), z(B, 0.3)); pale.quad(A, z(A, 0.3), z(B, 0.3), B); pale.quad(C, z(C, 0.3), z(D, 0.3), D); pale.quad(A, B, C, D)
    }
    const cp = (q: V3, r: V3, s: number) => { const A: V3 = [q[0] - 0.12, q[1], q[2]], B: V3 = [r[0] + 0.1, r[1], r[2]], z = (v: V3): V3 => [v[0], v[1], v[2] + 0.3]; if (s > 0) pale.quad(B, A, z(A), z(B)); else pale.quad(A, B, z(B), z(A)) }
    cp(up[4], bk[4], 1); cp(up[2], bk[2], -1)
    face(wall, c(0, -t), c(0), BASE, ed); face(wall, c(l), c(l, -t), 46.5, ed)
    disc(pale, a, b, l / 2 - 0.15, 65.2, 1.0, 0, 0.16, detail ? 20 : 12)
    if (detail) { disc(dark, a, b, l / 2 - 0.15, 65.2, 0.74, 0.16, 0.22, 16); block(pale, a, b, l / 2 - 0.2, l / 2 - 0.1, 0.22, 0.3, 65.2, 65.85); block(pale, a, b, l / 2 - 0.1, l / 2 + 0.38, 0.22, 0.3, 65.15, 65.25) }
    // brick where the north wing was cut away
    block(brick, a, b, -0.02, 4.0, 0, 0.1, BASE, 57.6)
  }

  // ---- the tower ---------------------------------------------------------------
  const tS: [P2, P2] = [[T0, TS], [T1, TS]], tE: [P2, P2] = [[T1, TS], [T1, TN]], tN: [P2, P2] = [[T1, TN], [T0, TN]], tW: [P2, P2] = [[T0, TN], [T0, TS]]
  const five = (s: number, h0: number, h1: number, w: number, pitch: number, d = 0.4): Hole[] => [-2, -1, 0, 1, 2].map((k: number): Hole => ({ s: s + k * pitch, w, rows: [{ h0, h1, bars: 0, cross: h1 - h0 > 3 ? 2 : 0 }], d, frame: dark }))
  const tier = [86.9, 81.0, 75.05, 69.1, 63.15, 57.2]
  const towerFace = ([a, b]: [P2, P2], foot: number, rows: number[], extra: Hole[] = []) => {
    const m = dist(a, b) / 2
    const L = dist(a, b), cc = on(a, b), e = detail ? 4 : 0, shift = (o: Hole): Hole => ({ ...o, s: o.s - e })
    facade(wall, cc(e), cc(L - e), foot, TT - 0.25, [...five(m, 91.9, 96.3, 0.68, 0.92, 0.6), ...rows.flatMap((h: number) => five(m, h - 1.6, h, detail ? 0.56 : 0.66, 1.05)), ...extra].map(shift))
    if (detail) for (const x of [0, L - 4]) facade(wall, cc(x), cc(x + 4), foot, TT - 0.25, Array.from({ length: 17 }, (_: unknown, k: number) => 95.9 - 2.95 * k).filter((h: number) => h > foot + 1).map((h: number): Hole => ({ s: x ? 1.3 : 2.7, w: 0.26, rows: [{ h0: h - 0.7, h1: h, stone: true }], d: 0.35 })))
    // balcony on corbels with its railing
    block(pale, a, b, m - 3.1, m + 3.1, 0, 1.1, 90.75, 91.05)
    if (detail) {
      for (let k = 0; k < 9; k++) { const s = m - 2.85 + 5.7 * k / 8; block(wall, a, b, s - 0.17, s + 0.17, 0, 0.85, 90.1, 90.75) }
      const c = on(a, b), rail: P2[] = [c(m - 3.0), c(m - 3.0, 1.0), c(m + 3.0, 1.0), c(m + 3.0)]
      band(dark, rail, 0.04, -0.04, 91.98, 92.08); band(dark, rail, 0.03, -0.03, 91.15, 91.22)
      for (let k = 0; k <= 20; k++) block(dark, a, b, m - 3.02 + 5.96 * k / 20, m - 2.94 + 5.96 * k / 20, 0.96, 1.04, 91.05, 91.98, true)
      for (const s of [m - 3.02, m + 2.94]) for (const d of [0.3, 0.63]) block(dark, a, b, s, s + 0.08, d, d + 0.08, 91.05, 91.98, true)
    } else { block(pale, a, b, m - 2.8, m + 2.8, 0, 0.7, 90.2, 90.75); block(dark, a, b, m - 3.0, m + 3.0, 0.85, 1.0, 91.05, 92.0, true) }
    // relieving arches over the window rows
    if (detail) for (const h of rows) {
      const c = on(a, b), n = 10, r0 = 2.75, r1 = 3.6, y = h - 1.1, e = 0.16
      const q = (k: number, r: number, d: number) => { const t = Math.PI * (0.06 + 0.88 * k / n); return P(c(m - Math.cos(t) * r, d), y + Math.sin(t) * r) }
      if (y + r1 > 89.9 && extra.length) continue
      for (let k = 0; k < n; k++) { wall.quad(q(k, r0, e), q(k + 1, r0, e), q(k + 1, r1, e), q(k, r1, e)); wall.quad(q(k, r1, e), q(k + 1, r1, e), q(k + 1, r1, 0), q(k, r1, 0)); wall.quad(q(k + 1, r0, e), q(k, r0, e), q(k, r0, 0), q(k + 1, r0, 0)) }
      wall.quad(q(0, r0, 0), q(0, r0, e), q(0, r1, e), q(0, r1, 0)); wall.quad(q(n, r0, e), q(n, r0, 0), q(n, r1, 0), q(n, r1, e))
    }
  }
  const mE = (TN - TS) / 2, dE = street(86)
  towerFace(tS, 59.5, [81.0, 75.05, 69.1])
  face(wall, [84.4, TS], tS[1], BASE, 59.5)
  towerFace(tE, BASE, tier, [{ s: mE, w: 5.4, rows: [{ h0: 48.6, h1: 54.7, bars: 4, cross: 4 }], d: 0.6 }, { s: mE, w: 4.4, rows: [{ h0: dE, h1: dE + 3.6, bars: 1, cross: 0 }], d: 1.2, frame: dark }])
  towerFace(tN, BASE, tier.slice(0, 5)); towerFace(tW, 64, [86.9, 81.0, 75.05])
  block(brick, tN[0], tN[1], 5.0, T1 - T0, 0, 0.1, BASE, 58.6)
  { // cornice, the notched top storey, railing
    const ring: P2[] = [tS[0], tS[1], tN[0], tN[1]], n = 3.4, t = 1.35
    band(pale, ring, 0.32, -0.6, TT - 0.25, TT + 0.05, { closed: true, inner: false })
    flat(dark, T0 + 0.6, TS + 0.6, T1 - 0.6, TN - 0.6, TT + 0.05)
    const x0 = T0 + 0.1, x1 = T1 - 0.1, y0 = TS + 0.1, y1 = TN - 0.1
    const cross: P2[] = [[x0 + n, y0], [x1 - n, y0], [x1 - n, y0 + n], [x1, y0 + n], [x1, y1 - n], [x1 - n, y1 - n], [x1 - n, y1], [x0 + n, y1], [x0 + n, y1 - n], [x0, y1 - n], [x0, y0 + n], [x0 + n, y0 + n]]
    band(wall, cross, 0, -0.5, TT + 0.05, TT + t - 0.2, { closed: true, top: false, bottom: false })
    band(pale, cross, 0.1, -0.6, TT + t - 0.2, TT + t, { closed: true })
    const y = TT + 0.6
    flat(dark, x0 + n + 0.4, y0 + 0.4, x1 - n - 0.4, y1 - 0.4, y); flat(dark, x0 + 0.4, y0 + n + 0.4, x0 + n + 0.4, y1 - n - 0.4, y); flat(dark, x1 - n - 0.4, y0 + n + 0.4, x1 - 0.4, y1 - n - 0.4, y)
    if (detail) {
      const rl = offset(cross, -0.3, true)
      band(dark, rl, 0.04, -0.04, TT + t + 0.95, TT + t + 1.03, { closed: true }); band(dark, rl, 0.03, -0.03, TT + t + 0.5, TT + t + 0.56, { closed: true })
      rl.forEach((p: P2, i: number) => { const q = rl[(i + 1) % rl.length], l = dist(p, q), k = Math.max(1, Math.round(l / 1.9)); for (let j = 0; j < k; j++) { const s = l * j / k; block(dark, p, q, s - 0.04, s + 0.04, -0.04, 0.04, TT + t, TT + t + 1.0, true) } })
    }
  }
  { // clock on the street face
    const [a, b] = tS, m = 7.55, h = 86.7, N = detail ? 32 : 16
    disc(pale, a, b, m, h, 2.65, 0, 0.12, N, detail ? 2.0 : 0); if (detail) disc(red, a, b, m, h, 2.0, 0, 0.12, N, 0.95); else disc(red, a, b, m, h, 2.0, 0.12, 0.2, 14)
    disc(dark, a, b, m, h, detail ? 0.95 : 0.95, detail ? 0 : 0.2, detail ? 0.2 : 0.28, detail ? 20 : 10)
    const c = on(a, b), hand = (t: number, r0: number, r1: number, w: number, d0: number, d1: number, p: Part) => {
      const x = Math.sin(t), y = Math.cos(t), q = (r: number, s: number, d: number) => P(c(m + x * r + y * s, d), h + y * r - x * s)
      p.quad(q(r0, -w, d1), q(r0, w, d1), q(r1, w, d1), q(r1, -w, d1)); p.quad(q(r0, w, d0), q(r1, w, d0), q(r1, w, d1), q(r0, w, d1)); p.quad(q(r1, -w, d0), q(r0, -w, d0), q(r0, -w, d1), q(r1, -w, d1)); p.quad(q(r1, w, d0), q(r1, -w, d0), q(r1, -w, d1), q(r1, w, d1)); p.quad(q(r0, -w, d0), q(r0, w, d0), q(r0, w, d1), q(r0, -w, d1))
    }
    if (detail) for (let k = 0; k < 12; k++) { hand(k * Math.PI / 6, 1.25, 1.85, k % 3 ? 0.07 : 0.11, 0.12, 0.2, pale); hand(k * Math.PI / 6, 2.15, 2.52, 0.09, 0.12, 0.2, dark) }
    hand(1.75 * Math.PI / 6 * 1, -0.35, 1.5, detail ? 0.13 : 0.18, detail ? 0.2 : 0.28, detail ? 0.28 : 0.36, pale); hand(-1.6, -0.4, 2.2, detail ? 0.1 : 0.14, detail ? 0.28 : 0.36, detail ? 0.36 : 0.44, pale)
  }

  // ---- the small booking hall, its open portal --------------------------------------
  const H0 = -90, H1 = -70.3, HS = -29.8, HT = 63.6
  {
    const a: P2 = [H0, HS], b: P2 = [H1, HS], l = H1 - H0, m = l / 2, s = 43.9, D = 9, r = 4.2, sp = 56.9
    const col = (x: number): Hole => ({ s: x, w: 0.95, rows: [], sill: true })
    const cells = [59.9, 56.5, 53.1, 49.7, 46.4]
    const sides = (from: number, to: number) => { const c = on(a, b); facade(wall, c(from), c(to), BASE, HT - 0.3, cells.map((h: number): Hole => ({ ...col((from < 1 ? 0.62 : 0.38) * (to - from)), rows: [{ h0: h - 1.35, h1: h, bars: 1, cross: 0 }] }))) }
    sides(0, m - r - 1.3); sides(m + r + 1.3, l)
    const c = on(a, b)
    archWall(wall, c(m - r - 1.3), c(m + r + 1.3), BASE, HT - 0.3, { s: r + 1.3, r, spring: sp, sill: s, depth: D, glass: false, ring: 1.2 })
    // back of the portal: doors, a wall, the great window above
    const A = c(m - r, -D), B = c(m + r, -D)
    archWall(wall, A, B, s, sp + r + 0.02, { s: r, r: r - 0.7, spring: sp, sill: s + 4.6, depth: 0.5, fins: detail ? 7 : 3, finW: 0.22, finD: 0.3, cross: detail ? 5 : 0 })
    facade(wall, on(A, B)(0, 0.36), on(A, B)(2 * r, 0.36), s, s + 4.3, [-2.6, 0, 2.6].map((x: number): Hole => ({ s: r + x, w: 1.9, rows: [{ h0: s, h1: s + 3.1, bars: 1, cross: 1 }], d: 0.24 })))
    block(pale, A, B, 0, 2 * r, 0, 0.5, s + 4.3, s + 4.6)
    face(wall, b, [H1, KS], BASE, HT - 0.3); face(wall, [H0, KS], [H0, -21], 46.5, HT - 0.3); face(wall, [H0, -26.1], a, BASE, HT - 0.3); face(wall, [H0, -21], [H0, -26.1], 60.8, HT - 0.3)
    face(wall, [H1, KS], [H0, KS], 63, HT - 0.3)
    crown([a, b, [H1, KS], [H0, KS]], 62.6, HT, true); flat(dark, H0 + 0.5, HS + 0.5, H1 - 0.5, KS - 0.5, 62.6)
    // skylight seen on the orthophoto
    block(glass, [-85, -5], [-79, -5], 0, 6, -7, 0, 62.6, 63.2, true)
  }

  // ---- the hotel block at the north-west corner ----------------------------------------
  {
    const W0 = -106.4, W1 = -97.4, S = -26.1, N = 17.2, T = 61.9, sw = street(-100), a: P2 = [W0, S], b: P2 = [H0, S]
    const rows = [60.3, 56.9, 53.3, 49.8]
    const grid = (n: number, l: number, m0: number): Hole[] => Array.from({ length: n }, (_: unknown, k: number) => m0 + (l - 2 * m0) * k / (n - 1)).flatMap((s: number): Hole[] => [...rows.map((h: number) => win(s, 1.35, h - 1.75, h)), { s, w: 1.7, rows: [{ h0: sw + 1.0, h1: sw + 3.3, bars: 1, cross: 0 }], sill: true }])
    facade(wall, a, b, BASE, T - 0.3, grid(4, H0 - W0, 2.4)); facade(wall, [W0, N], a, BASE, T - 0.3, grid(11, N - S, 2.6))
    facade(wall, [K0, N], [W0, N], BASE, T - 0.3, grid(2, K0 - W0, 2.4))
    face(wall, [W1, -21], [W1, KS], 46.5, 60.9); face(wall, [H0, -21], [W1, -21], 46.5, 60.9)
    face(wall, [W1, KS], [W1, N], 60.9, T - 0.3)
    crown([[K0, N], [W0, N], a, b], 60.9, T)
    band(wall, [[H0, -21], [W1, -21], [W1, KS]], 0, -0.3, 60.9, T, { ends: false, bottom: false })
    flat(dark, W0 + 0.5, S + 0.5, W1, N, 60.9); flat(dark, W1, S + 0.5, H0, -21, 60.9)
    flat(dark, W1, -21, H0, KS, 46.5)
  }

  // ---- the long front: 25 square piers, attic storey, inner block ------------------------
  const C0 = H1, C1 = 31.7, CV = -26.2, N = 26, pitch = (C1 - C0) / N, LIN = 54.0, AT = 60.0, RV = -21.6
  {
    const a: P2 = [C0, CV], b: P2 = [C1, CV], c = on(a, b)
    facade(wall, a, b, LIN, AT - 0.3, Array.from({ length: N }, (_: unknown, k: number) => win(pitch * (k + 0.5), 1.15, 55.6, 57.2)))
    for (let k = 0; k < N; k++) fan(a, b, pitch * (k + 0.5), pitch - 1.35, LIN + 0.06, 1.2)
    crown([a, b], 58.7, AT)
    flat(wall, C0, CV - 0, C1, RV, LIN, false); flat(dark, C0, CV + 0.5, C1, RV, 58.7)
    for (let k = 1; k < N; k++) { // piers
      const s = pitch * k, w = 0.65
      block(pale, a, b, s - w, s + w, -1.25, -0.05, BASE, LIN - (detail ? 0.45 : 0), true)
      if (detail) block(pale, a, b, s - w - 0.1, s + w + 0.1, -1.35, 0.05, LIN - 0.45, LIN, true)
    }
    // the wall at the back of the arcade
    const g = street(-19), rh = Array.from({ length: N }, (_: unknown, k: number): Hole => ({ s: pitch * (k + 0.5), w: 2.1, rows: [{ h0: g + 0.15, h1: g + 3.0, bars: 1, cross: 0 }, { h0: g + 3.0, h1: g + 3.8, stone: true }, { h0: g + 3.8, h1: 52.6, bars: 2, cross: 5 }], d: 0.35 }))
    facade(wall, [C0, RV], [C1, RV], BASE, LIN, rh)
    void c
  }
  {
    const x0 = -67, x1 = 30, S = RV, Nn = 9, T = 60.6, D = 59.8, ring: P2[] = [[x0, S], [x1, S], [x1, Nn], [x0, Nn]]
    face(wall, [C0, S], [C1, S], LIN, 58.7)
    face(wall, ring[0], ring[1], 58.7, T - 0.3); face(wall, ring[2], ring[3], 46.5, T - 0.3)
    // the ends start behind the window niches of the arcade wall
    face(wall, [x1, S + 0.5], ring[2], 46.5, 58.7); face(wall, ring[3], [x0, S + 0.5], 46.5, 58.7); face(wall, ring[1], ring[2], 58.7, T - 0.3); face(wall, ring[3], ring[0], 58.7, T - 0.3)
    crown(ring, D, T, true)
    // the wells round it: back faces of the arcade storey and low floors
    for (const [m, n] of [[x0, C0], [C1, x1]]) { face(wall, [m, S + 0.5], [n, S + 0.5], 46.5, 58.7); flat(dark, Math.min(m, n), S, Math.max(m, n), S + 0.5, 58.7) }
    face(wall, [C1, S], [C1, S + 0.5], 46.5, 58.7)
    flat(dark, C0, S + 0.5, x0, KS, 46.5); flat(dark, x1, S + 0.5, C1, KS, 46.5); flat(dark, C1, S, G0, KS, 46.5); flat(dark, x0, Nn, x1, KS, 46.5)
    // roof with its two long light courts
    const L0 = -13.2, L1 = -9.2, courts: P2[] = [[-63, -37], [-32, 27]]
    flat(dark, x0 + 0.5, S + 0.5, x1 - 0.5, L0, D); flat(dark, x0 + 0.5, L1, x1 - 0.5, Nn - 0.5, D)
    let x = x0 + 0.5
    for (const [p, q] of courts) {
      flat(dark, x, L0, p, L1, D); x = q
      face(wall, [p, L0], [p, L1], 53, D); face(wall, [p, L1], [q, L1], 53, D); face(wall, [q, L1], [q, L0], 53, D); face(wall, [q, L0], [p, L0], 53, D)
      flat(dark, p, L0, q, L1, 53)
      band(pale, [[p, L0], [q, L0], [q, L1], [p, L1]], 0.35, 0, D, D + 0.35, { closed: true, bottom: false })
    }
    flat(dark, x, L0, x1 - 0.5, L1, D)
  }

  // ---- the two pavilions beside the hall and the east wing --------------------------------
  /** The tall two-storey recess with its stone panel and the barred window below. */
  const bay = (s: number, u: number): Hole[] => { const g = street(u); return [{ s, w: 1.75, rows: [{ h0: 48.3, h1: 50.9, bars: 1, cross: 2 }, { h0: 50.9, h1: 52.6, stone: true, medal: true }, { h0: 52.6, h1: 55.1, bars: 1, cross: 2 }], d: 0.55 }, { s, w: 1.5, rows: [{ h0: g + 1.0, h1: g + 3.4, bars: 2, cross: 2 }], d: 0.4, frame: dark }] }
  const PT = 60.6, PB = -35.6
  {
    const a: P2 = [C1, PB], b: P2 = [G0, PB], q: P2 = [C1, RV]
    facade(wall, a, b, BASE, PT - 0.3, bay((G0 - C1) / 2 + 0.2, 35)); facade(wall, [C1, CV], a, BASE, PT - 0.3, [...bay(2.6, 31), ...bay(6.6, 31)])
    fan(a, b, (G0 - C1) / 2 + 0.2, 1.9, 55.3); for (const s of [2.6, 6.6]) fan([C1, CV], a, s, 1.9, 55.3)
    face(wall, q, [C1, CV], BASE, PT - 0.3); face(wall, [G0, RV], q, 46.5, PT - 0.3)
    crown([[G0, RV], q, a, b], 59.8, PT); flat(dark, C1 + 0.5, PB + 0.5, G0, RV - 0.5, 59.8)
  }
  {
    const E0 = 70.3, E1 = 84.4, ES = -26.05, EN = TS, ET = 60.95, ED = 60.1
    const a: P2 = [G1, PB], b: P2 = [E0, PB], q: P2 = [E0, ES], r: P2 = [E1, ES], t: P2 = [E1, EN], M = -21.6
    facade(wall, a, b, BASE, PT - 0.3, bay((E0 - G1) / 2, 67)); facade(wall, b, q, BASE, PT - 0.3, [...bay(3.1, 70), ...bay(7.0, 70)])
    fan(a, b, (E0 - G1) / 2, 1.9, 55.3); for (const s of [3.1, 7.0]) fan(b, q, s, 1.9, 55.3)
    face(wall, [E0, M], [G1, M], 46.5, PT - 0.3)
    crown([a, b, [E0, M], [G1, M]], 59.8, PT); flat(dark, G1, PB + 0.5, E0 - 0.5, M - 0.5, 59.8)
    const upper = (s: number) => win(s, 1.05, 57.0, 58.5)
    const s3 = [2.7, 6.9, 11.1], e11 = Array.from({ length: 11 }, (_: unknown, k: number) => 2.6 + 3.86 * k)
    facade(wall, q, r, BASE, ET - 0.3, s3.flatMap((s: number) => [...bay(s, 77), upper(s)]))
    facade(wall, r, t, BASE, ET - 0.3, e11.flatMap((s: number) => [...bay(s, 86), upper(s)]))
    for (const s of s3) fan(q, r, s, 1.9, 55.2, 0.95); for (const s of e11) fan(r, t, s, 1.9, 55.2, 0.95)
    face(wall, [E0, KS + 0.6], [E0, M], 46.5, ET - 0.3); face(wall, [E0, M], q, 59.8, ET - 0.3)
    crown([[E0, KS + 0.6], q, r, t], ED, ET); flat(dark, E0 + 0.5, ES + 0.5, E1 - 0.5, EN, ED)
    flat(dark, G1, M, E0, KS + 0.6, 46.5)
    block(glass, [73, -3], [78, -3], 0, 5, -5, 0, ED, ED + 0.7, true)
  }

  return writeGlb('stuttgart-hauptbahnhof', [
    { part: wall, material: finish('bonatz-limestone', 0xc3b397) },
    { part: pale, material: finish('trim', 0xcfc2a8) },
    { part: brick, material: finish('bare-brick', 0x946c5b) },
    { part: dark, material: finish('roof', 0x767d82) },
    { part: glass, material: PALETTE.window },
    { part: red, material: finish('clock-red', 0xb0452f) },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-hauptbahnhof${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
