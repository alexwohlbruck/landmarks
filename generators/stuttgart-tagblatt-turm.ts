/**
 * Tagblatt-Turm, Stuttgart (Ernst Otto Osswald, 1924-28), with the two street
 * wings built with it, Eberhardstrasse 61 A and Torstrasse 27.
 *
 *   bun generators/stuttgart-tagblatt-turm.ts
 *     -> models/stuttgart-tagblatt-turm.glb and .detail.glb
 *
 * Frame: anchor 9.1762630, 48.7728925; model north is the Eberhardstrasse
 * front, bearing 26.5. `u` runs along the street (model east), `v` toward it.
 * Heights `h` are metres above 250.4 m a.s.l. (the level the survey was read
 * from); LIFT turns them into y. The lowest map terrain under the footprint is 250.2 m,
 * at the Torstrasse end, and the map stands y = 0 0.3 m under it. The street climbs about 1.3 m
 * from there to the tower, and the shopfronts and doors climb with it.
 *
 * One building: the tower and both wings share walls, floor levels and one
 * continuous front, and the photo caption of 2017 below names them as one
 * complex. The tower (OSM way/108689300) has four flat tiers: the
 * street block, the higher middle, the highest block at the rear west corner,
 * and the low hook with its own window bands on the south-east.
 *
 * Sources
 * - OSM (ODbL): ways 108689300, 325066059, 325066052: plan, 61 m, 18 storeys.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 *   (surface 2016, updated 2023). LoD2 draws the stepped roofs as slopes: not used
 *   for them, only for the bend in the west wall.
 * - Wikipedia (de) "Tagblatt-Turm": 61 m, 18 storeys, the contour lighting.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "20190225 Stuttgart, Tagblattturm.jpg", Zinnmann, CC BY-SA 3.0 (east, from afar)
 *   "20170509 Stuttgart - Eberhardstraße 61, 61 A, Torstraße 27.jpg", Zinnmann, CC BY-SA 4.0
 *   "Tagblatt-Turm Stuttgart.JPG", MSeses, CC BY-SA 3.0 (east, from afar)
 *   "Stuttgart - Tagblatt-Turm (1).jpg", "(4)", "(5)", Fred Romero, CC BY 2.0 (street, west)
 *   "Tagblattturm in Stuttgart.jpg", Der hawo, CC BY-SA 4.0 (west)
 *   "Tagblatt-Turm in Stuttgart.jpg", BohunkaNika, CC BY-SA 4.0 (street front from below)
 *   "Tagblatt-Turm mit Mond.jpg", "Tagblatt-Turm bei Nacht.jpg", BohunkaNika, CC BY-SA 4.0 (night, 2016)
 *   "Landappbw 96114 1821 Geschäftshaus Tagblatt-Turm Stuttgart.jpg", Martin Hahn, CC0
 *   "Tagblatt.jpg", Roykoch, CC BY-SA 3.0 (west wall square on, 1944)
 *   "Stuttgart City from TV Tower.JPG", Zonk43, public domain (rear, from afar)
 *   "Tagblatt-Turm Stuttgart.tif", Walt.cleanhard, CC BY-SA 4.0 (rear, 1969)
 *
 * Measured: plan (OSM), every roof level (DOM1), street levels (DGM1 and the
 * map terrain). Storey pitch 3.42 m, windows, ledges, balconies and the stag
 * scaled from the photos against those levels. Published: 61 m from the
 * tower's own street. Estimated: depth of the recessed entrance (1.8 m),
 * window recesses, parapet thickness, the rear windows and the walkway behind
 * (two distant photos), wing window levels (one photo, +-0.4 m).
 * The wings' rear edges stop up to 0.7 m inside the OSM outline, to stay
 * clear of the neighbour way/325066066.
 * Plain because no photo shows it: the courtyard side of the wings, the west
 * wall below the balconies (a neighbour stands against it).
 *
 * Night: the 2016 photos show thin white contour lines and the lit stag, so
 * both glow. The tubes of 1928 went in the 1960s; these are their successors.
 * Lines are drawn only on the edges those photos show (street edge and west).
 * Left out: the TAGBLATT letters and roof advert (gone), tenants' signs, the
 * scaffold sheet on the west wall and the truss over the entrance.
 * Window bands are drawn storey by storey in the low model too: the stack of
 * ribbons is what this building is.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
const LIFT = 0.52, FOOT = -LIFT

function build(detail: boolean) {
  const wall = new Part(), dark = new Part(), glass = new Part(), trim = new Part(), line = new Part(), stag = new Part()
  const P = (p: P2, h: number): V3 => [p[0], p[1], h + LIFT]
  const at = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  /** Outward normal of a run walked with the building on its left. */
  const out = (a: P2, b: P2): P2 => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }

  /** An upright face from a to b, seen from the right of the walk. */
  const face = (p: Part, a: P2, b: P2, h0: number, h1: number) => { if (h1 - h0 > 1e-4) p.quad(P(a, h0), P(b, h0), P(b, h1), P(a, h1)) }

  /** The path moved outward by d, corners mitred. */
  const offset = (path: P2[], d: number, closed = false): P2[] => path.map((p, i) => {
    const n = path.length
    const prev = i > 0 ? path[i - 1] : closed ? path[n - 1] : null, next = i < n - 1 ? path[i + 1] : closed ? path[0] : null
    const a = prev ? out(prev, p) : null, b = next ? out(p, next) : null
    if (!a || !b) { const m = (a ?? b)!; return [p[0] + m[0] * d, p[1] + m[1] * d] }
    const k = 1 + a[0] * b[0] + a[1] * b[1]
    return [p[0] + (a[0] + b[0]) * d / k, p[1] + (a[1] + b[1]) * d / k]
  })

  /** Flat polygon at h, ear-clipped, facing up or down. Corners counter-clockwise. */
  const flat = (p: Part, poly: P2[], h: number, up = true) => {
    const q = poly.map((c) => c), cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (q.length > 2) {
      let cut = false
      for (let i = 0; i < q.length; i++) {
        const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length], turn = cr(a, b, c)
        if (turn < -1e-9) continue
        if (turn > 1e-9 && q.some((s) => s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0)) continue
        if (turn > 1e-9) { if (up) p.tri(P(a, h), P(b, h), P(c, h)); else p.tri(P(a, h), P(c, h), P(b, h)) }
        q.splice(i, 1); cut = true; break
      }
      if (!cut) throw new Error('flat: not a simple polygon')
    }
  }

  /** A band along a path between two offsets and two heights: ledges, copings, parapets, rails. */
  const band = (p: Part, path: P2[], d1: number, d0: number, h0: number, h1: number, o: { closed?: boolean; top?: boolean; bottom?: boolean; inner?: boolean; ends?: boolean } = {}) => {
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

  /** A box standing off a wall run a-b: s0..s1 along it, d0..d1 out from it. */
  const block = (p: Part, a: P2, b: P2, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, back = false) => {
    const l = dist(a, b), n = out(a, b), c = (s: number, d: number): P2 => { const q = at(a, b, s / l); return [q[0] + n[0] * d, q[1] + n[1] * d] }
    const k = [c(s0, d1), c(s1, d1), c(s1, d0), c(s0, d0)]
    face(p, k[0], k[1], h0, h1); face(p, k[1], k[2], h0, h1); face(p, k[3], k[0], h0, h1)
    if (back) face(p, k[2], k[3], h0, h1)
    p.quad(P(k[0], h1), P(k[1], h1), P(k[2], h1), P(k[3], h1))
    p.quad(P(k[3], h0), P(k[2], h0), P(k[1], h0), P(k[0], h0))
  }

  type Hole = { s: number; w: number; h0: number; h1: number; kind?: 'sash' | 'wing' | 'door' | 'shop' | 'block' | 'plain'; bars?: number }
  /** A wall run with its windows: cut in and framed (detail), or flat panels on it (low). */
  const facade = (a: P2, b: P2, h0: number, h1: number, holes: Hole[] = []) => {
    const l = dist(a, b), n = out(a, b)
    const c = (s: number, d = 0): P2 => { const q = at(a, b, s / l); return [q[0] + n[0] * d, q[1] + n[1] * d] }
    if (!detail) {
      face(wall, a, b, h0, h1)
      for (const o of holes) if (o.kind === 'shop' && o.h1 < 5) face(dark, c(o.s - o.w / 2, 0.06), c(o.s + o.w / 2, 0.06), o.h1 - 0.85, o.h1)
      for (const o of holes) face(o.kind === 'block' || o.kind === 'door' ? dark : glass, c(o.s - o.w / 2, 0.06), c(o.s + o.w / 2, 0.06), o.h0, o.kind === 'shop' && o.h1 < 5 ? o.h1 - 0.85 : o.h1)
      for (const o of holes) if (o.kind === 'wing') for (const [x0, x1, y0, y1] of [[-0.15, 0, 0, 0.15], [o.w, o.w + 0.15, 0, 0.15], [0, o.w, o.h1 - o.h0, 0.15]])
        face(trim, c(o.s - o.w / 2 + x0, 0.06), c(o.s - o.w / 2 + x1, 0.06), o.h0 + y0, o.h1 + y1)
      return
    }
    // the wall round the openings: rows between sill and head levels, cells merged along each
    const hs = [...new Set([h0, h1, ...holes.flatMap((o) => [o.h0, o.h1])])].sort((x, y) => x - y)
    for (let i = 0; i < hs.length - 1; i++) {
      const row = holes.filter((o) => o.h0 <= hs[i] + 1e-6 && o.h1 >= hs[i + 1] - 1e-6).sort((x, y) => x.s - y.s)
      let s = 0
      for (const o of row) { face(wall, c(s), c(o.s - o.w / 2), hs[i], hs[i + 1]); s = o.s + o.w / 2 }
      face(wall, c(s), b, hs[i], hs[i + 1])
    }
    for (const o of holes) {
      const kind = o.kind ?? 'sash', D = kind === 'block' ? 0.08 : kind === 'shop' ? 0.35 : 0.22, s0 = o.s - o.w / 2, s1 = o.s + o.w / 2
      const rim = kind === 'wing' ? trim : wall
      face(rim, c(s0), c(s0, -D), o.h0, o.h1); face(rim, c(s1, -D), c(s1), o.h0, o.h1)
      rim.quad(P(c(s0), o.h0), P(c(s1), o.h0), P(c(s1, -D), o.h0), P(c(s0, -D), o.h0))
      rim.quad(P(c(s0, -D), o.h1), P(c(s1, -D), o.h1), P(c(s1), o.h1), P(c(s0), o.h1))
      face(kind === 'block' ? trim : kind === 'door' ? dark : glass, c(s0, -D), c(s1, -D), o.h0, o.h1)
      if (kind === 'shop' && o.h1 < 5) block(dark, a, b, s0, s1, -D, -0.12, o.h1 - 0.85, o.h1)
      const bar = (x0: number, x1: number, y0: number, y1: number) => block(dark, a, b, x0, x1, -D, -D + 0.08, y0, y1)
      if (kind === 'sash') bar(s0, s1, (o.h0 + o.h1) / 2 - 0.05, (o.h0 + o.h1) / 2 + 0.05)
      if (o.bars) for (let k = 1; k <= o.bars; k++) { const x = s0 + o.w * k / (o.bars + 1); bar(x - 0.05, x + 0.05, o.h0, kind === 'sash' ? (o.h0 + o.h1) / 2 - 0.05 : o.h1); if (kind === 'sash') bar(x - 0.05, x + 0.05, (o.h0 + o.h1) / 2 + 0.05, o.h1) }
      if (kind === 'block') for (const y of [0.33, 0.67]) block(dark, a, b, s0, s1, -D, -D + 0.07, o.h0 + (o.h1 - o.h0) * y - 0.03, o.h0 + (o.h1 - o.h0) * y + 0.03)
      if (kind === 'wing') { // the pale painted surround of the street windows
        block(trim, a, b, s0 - 0.11, s0, 0, 0.07, o.h0, o.h1 + 0.11); block(trim, a, b, s1, s1 + 0.11, 0, 0.07, o.h0, o.h1 + 0.11)
        block(trim, a, b, s0, s1, 0, 0.07, o.h1, o.h1 + 0.11)
      }
      if (kind === 'sash' || kind === 'wing') block(dark, a, b, s0 - 0.12, s1 + 0.12, 0, 0.13, o.h0 - 0.14, o.h0)
    }
  }

  /** Parapet and dark coping along a run; the wall below ends at the deck. */
  const parapet = (path: P2[], deck: number, top: number, o: { closed?: boolean; t?: number; lip?: number } = {}) => {
    const t = o.t ?? 0.3
    band(wall, path, 0, -t, deck, top - 0.16, { closed: o.closed, bottom: false, top: false })
    band(dark, path, o.lip ?? 0.12, -t - 0.06, top - 0.16, top, { closed: o.closed })
  }

  /** Continuous window band wrapping a corner: glass and dark piers set back behind the spandrels. */
  const ribbon = (path: P2[], h0: number, h1: number, panes: number[], sash = true) => {
    const D = 0.26, back = offset(path, -D), n = path.length
    for (let i = 0; i < n - 1; i++) {
      const a = back[i], b = back[i + 1], l = dist(a, b)
      face(glass, a, b, h0, h1)
      if (!panes[i]) continue
      const N = panes[i], w = 0.34, x0 = i ? 0 : 0.05
      for (let k = 0; k <= N; k++) {
                const end = k === 0 || k === N, x = x0 + (l - x0) * k / N, s0 = k === 0 ? (i ? 0 : 0.08) : k === N ? l - w : x - w / 2, s1 = k === 0 ? w : k === N ? (i < n - 2 ? l : l - 0.08) : x + w / 2 // clear of the jambs, which lie in the neighbouring walls' planes
        if (detail) block(dark, a, b, s0, s1, 0, end ? D - 0.06 : D - 0.09, h0, h1)
        else { const c = (s: number): P2 => { const q = at(a, b, s / l), m = out(a, b); return [q[0] + m[0] * 0.08, q[1] + m[1] * 0.08] }; face(dark, c(s0), c(s1), h0, h1) }
      }
      if (detail && sash) {
        const m = (h0 + h1) / 2
        for (let k = 0; k < N; k++) block(dark, a, b, x0 + (l - x0) * k / N + w * (k ? 0.5 : 0.9), x0 + (l - x0) * (k + 1) / N - w * (k < N - 1 ? 0.5 : 1), 0, 0.08, m - 0.05, m + 0.05)
      }
    }
    for (let i = 0; i < n - 1; i++) { // sill shelf and soffit
      wall.quad(P(path[i], h0), P(path[i + 1], h0), P(back[i + 1], h0), P(back[i], h0))
      wall.quad(P(back[i], h1), P(back[i + 1], h1), P(path[i + 1], h1), P(path[i], h1))
    }
    face(wall, path[0], back[0], h0, h1); face(wall, back[n - 1], path[n - 1], h0, h1)
    if (detail) band(dark, path, 0.12, 0, h0 - 0.16, h0, { inner: false })
  }

  // ---- the tower -------------------------------------------------------
  const PITCH = 3.42, C0 = 48.55
  const sill = (k: number) => C0 - PITCH * k - 0.68, head = (k: number) => C0 - PITCH * k + 0.62
  // corners, walked with the building on the left (counter-clockwise from above)
  const RW: P2 = [-5.4, -9.4], RC: P2 = [0.3, -9.37], RM: P2 = [6.7, -9.35], RE: P2 = [8.8, -9.3]
  const HE: P2 = [8.8, -1.4], HN: P2 = [6.7, -1.2], IN: P2 = [5.1, -1.0], SE: P2 = [4.7, 6.1]
  const FE: P2 = [4.6, 7.7], FW: P2 = [-3.8, 7.7], SW: P2 = [-3.9, 6.1], KW: P2 = [-5.4, -5.9]
  const onE = (v: number): P2 => at(IN, SE, (v + 1) / 7.1), onW = (v: number): P2 => at(SW, KW, (6.1 - v) / 12)
  const slabs = [50.15, 46.73, 43.31, 39.89, 36.47, 33.05]
  const E15 = onE(1.5), W15 = onW(1.5), WC = onW(-1.2), CE: P2 = [0.3, -1.2]
  const CROWN = 53.4, OUT = 8.15, sOnW = (v: number) => (6.1 - v) / 12 * dist(SW, KW)

  // street block: twelve window bands round the corner strip, on an oriel over the entrance
  const strip: P2[] = [SE, FE, FW, SW]
  for (let k = -1; k < 12; k++) {
    const h0 = k < 0 ? 51.2 : sill(k), h1 = k < 0 ? CROWN : head(k), below = k === 11 ? 8.1 : head(k + 1)
    ribbon(strip, h0, h1, [1, k < 0 ? 4 : 5, 1], k >= 0)
    for (let i = 0; i < 3; i++) face(wall, strip[i], strip[i + 1], below, h0)
  }
  flat(wall, [SW, SE, FE, FW], 8.1, false)
  // crown band: flush with the side walls, out over the street front
  const crown: P2[] = [E15, SE, [4.62, OUT], [-3.8, OUT], SW, W15]
  band(wall, crown, 0, -0.3, CROWN, 54.9, { bottom: false, top: false, ends: false })
  band(dark, crown, 0.12, -0.36, 54.9, 55.06)
  flat(wall, [SW, SE, [4.62, OUT], [-3.8, OUT]], CROWN, false)
  flat(dark, [W15, E15, SE, [4.62, OUT], [-3.8, OUT], SW], 54.05)

  // entrance recessed under the oriel
  const G = 1.1 // street at the tower
  facade(SE, SW, FOOT, 8.1, detail
    ? [{ s: 4.3, w: 6.4, h0: G + 4.5, h1: 7.75, kind: 'shop', bars: 8 }, { s: 4.3, w: 6.4, h0: G, h1: G + 3.3, kind: 'shop', bars: 5 }]
    : [{ s: 4.3, w: 6.4, h0: G + 4.5, h1: 7.75 }, { s: 4.3, w: 6.4, h0: G, h1: G + 3.3 }])
  block(dark, SE, SW, 1.0, 7.6, 0, 0.18, G + 3.4, G + 4.35)
  for (const [a, b] of [[0.05, 0.6], [8.0, 8.55]] as P2[]) block(wall, SE, SW, a, b, 0, 0.45, FOOT, 8.1)

  // east wall over the wing, up to the crown; then the step up to the middle tier
  const single = (k: number): Hole => ({ s: 3.0, w: 1.8, h0: sill(k), h1: head(k), kind: 'sash' })
  facade(IN, SE, FOOT, CROWN, [{ s: 4.25, w: 4.3, h0: 51.25, h1: 53.1, kind: 'sash', bars: 1 }, ...[0, 1, 2, 3, 4, 5, 6].map(single)])
  face(wall, IN, E15, CROWN, 58.6)
  // step faces over the lower roofs
  facade(E15, W15, 54.05, 58.6, [{ s: 2.4, w: 2.5, h0: 54.9, h1: 57.1, kind: 'sash', bars: 2 }, { s: 5.1, w: 1.5, h0: 54.2, h1: 56.4, kind: 'door' }])
  facade(CE, WC, 58.6, 62.0, [{ s: 0.9, w: 0.75, h0: 60.2, h1: 60.7, kind: 'plain' }, { s: 2.0, w: 0.75, h0: 60.2, h1: 60.7, kind: 'plain' }, { s: 3.1, w: 0.75, h0: 60.2, h1: 60.7, kind: 'plain' }, { s: 4.3, w: 1.0, h0: 60.1, h1: 61.3, kind: 'plain' }])
  facade(RC, CE, 58.6, 62.0, [{ s: 4.0, w: 0.95, h0: 58.7, h1: 60.8, kind: 'door' }])
  // hook: seven bands, the ledge at its top
  const hook: P2[] = [RE, HE, HN]
  for (let k = 0; k < 7; k++) {
    ribbon(hook, sill(k), head(k), [5, 1])
    const below = k === 6 ? 23.6 : head(k + 1)
    face(wall, RE, HE, below, sill(k)); face(wall, HE, HN, below, sill(k))
  }
  for (const [a, b] of [[RE, HE], [HE, HN]] as [P2, P2][]) face(wall, a, b, head(0), 50.08)
  face(wall, HN, IN, 23.6, 58.6)
  facade(RM, HN, 50.08, 58.6, [{ s: 4.05, w: 3.1, h0: 55.05, h1: 57.0, kind: 'sash', bars: 1 }, { s: 4.05, w: 3.1, h0: 51.2, h1: 53.2, kind: 'plain', bars: 3 }])
  parapet([RE, HE, HN], 50.08, 50.95, { lip: 0.14 })
  flat(dark, [RM, RE, HE, HN], 50.08)
  // rear
  const rows = [0, 1, 2, 3, 4, 5, 6, 7, 8]
  facade(RW, RC, FOOT, 62.0, [...rows.map((k): Hole => ({ s: 3.1, w: 0.95, h0: sill(k), h1: head(k), kind: 'sash' })), { s: 3.1, w: 0.95, h0: 51.3, h1: 52.8, kind: 'sash' }, { s: 3.1, w: 0.95, h0: 55.2, h1: 56.7, kind: 'sash' }])
  facade(RC, RM, FOOT, 58.6, [...rows.map((k): Hole => ({ s: 1.9, w: 2.0, h0: sill(k), h1: head(k), kind: 'sash' })), { s: 2.8, w: 3.1, h0: 51.2, h1: 53.1, kind: 'sash', bars: 1 }, { s: 2.8, w: 3.1, h0: 55.05, h1: 57.0, kind: 'sash', bars: 1 }])
  face(wall, RM, RE, FOOT, 50.15)

  // west wall: rooms, balcony doors, glass bricks
  facade(SW, KW, FOOT, CROWN, [
    { s: sOnW(3.65), w: 3.6, h0: 51.25, h1: 53.1, kind: 'sash', bars: 1 },
    ...[0, 1, 2, 3, 4, 5, 6].map((k): Hole => ({ s: sOnW(0.5), w: 1.9, h0: sill(k), h1: head(k), kind: 'sash' })),
    { s: sOnW(0.5), w: 2.1, h0: sill(7), h1: head(7) + 0.2, kind: 'block' },
    ...slabs.map((h): Hole => ({ s: sOnW(-3.1), w: 1.0, h0: h, h1: h + 2.1, kind: 'plain' })),
    ...[5, 6].map((k): Hole => ({ s: sOnW(-3.1), w: 0.95, h0: sill(k), h1: head(k), kind: 'sash' })),
    { s: sOnW(-3.1), w: 1.0, h0: sill(7), h1: head(7) + 0.2, kind: 'block' },
  ])
  face(wall, W15, WC, CROWN, 58.6)
  facade(WC, KW, CROWN, 62.0, [{ s: 1.9, w: 0.95, h0: 54.6, h1: 55.4, kind: 'plain' }])
  face(wall, KW, RW, FOOT, 62.0)
  // middle and top parapets and decks
  parapet([RC, RM, HN, IN, E15, W15, WC], 58.6, 59.55)
  flat(dark, [WC, CE, RC, RM, HN, IN, E15, W15], 58.6)
  parapet([RW, RC, CE, WC, KW], 62.0, 62.5, { closed: true })
  flat(dark, [RW, RC, CE, WC, KW], 62.0)
  // mast
  block(dark, RC, CE, 6.6, detail ? 6.76 : 6.8, 0.25, detail ? 0.41 : 0.45, 58.6, 69.6, true)
  if (detail) { // ladders: east face of the top block, south-east face of the middle one
    for (let h = 26; h < 61.8; h += 0.7) if (!slabs.some((q) => h > q - 0.35 && h < q + 0.05)) block(dark, RW, RC, 0.45, 0.85, 0, 0.16, h, h + 0.06)
    for (const [a, b, s, h0, h1] of [[RC, CE, 5.4, 58.7, 62.9], [RM, HN, 7.45, 50.2, 60.0]] as [P2, P2, number, number, number][]) {
      for (const d of [-0.22, 0.22]) block(dark, a, b, s + d - 0.03, s + d + 0.03, 0.22, 0.28, h0, h1, true)
      for (let h = h0 + 0.35; h < h1; h += 0.6) block(dark, a, b, s - 0.19, s + 0.19, 0, 0.27, h, h + 0.05)
    }
  }

  // ---- balconies ---------------------------------------------------------
  const B0 = onW(-2.0), B1 = at(KW, RW, 0.69), R1: P2 = [-3.2, -9.39], REND: P2 = [8.8, -9.3]
  slabs.forEach((h, i) => {
    const wrap = i === 0 ? REND : i === 5 ? R1 : null, W = 1.05
    const path: P2[] = wrap ? [B0, KW, RW, wrap] : [B0, KW, B1]
    band(wall, path, W, 0, h - 0.24, h, { inner: false })
    // solid end screen at the street end, rails round the rest
    block(wall, B0, KW, -0.07, 0.14, 0, W, h, h + 1.07)
    const fence: P2[] = i === 0 ? [B0, KW, RW, [8.0, -9.33]] : path, rail = offset(fence, W - 0.1)
    if (detail) {
      for (const r of [0.28, 0.52, 0.76, 1.0]) band(dark, fence, W - 0.06, W - 0.12, h + r - 0.05, h + r)
      for (let k = 0; k < rail.length - 1; k++) {
        const l = dist(rail[k], rail[k + 1]), n = Math.max(1, Math.round(l / 1.6))
        for (let j = k ? 0 : 1; j < n; j++) { const s = Math.min(l - 0.035, Math.max(0.035, l * j / n)); block(dark, rail[k], rail[k + 1], s - 0.035, s + 0.035, -0.035, 0.035, h, h + 1.0, true) }
      }
      // beams under the slab
      const l0 = dist(B0, KW), lw = dist(KW, RW)
      block(wall, B0, KW, l0 * 0.62, l0 * 0.62 + 0.24, 0, 0.9, h - 0.5, h - 0.24)
      if (wrap) block(wall, KW, RW, lw - 0.6, lw - 0.36, 0, 0.9, h - 0.5, h - 0.24)
    } else band(dark, fence, W - 0.04, W - 0.12, h + 0.55, h + 0.95)
    if (!wrap) block(wall, KW, B1, dist(KW, B1) - 0.08, dist(KW, B1) + 0.07, 0, W, h, h + 1.07)
    else if (i === 0) block(wall, RC, REND, dist(RC, REND) - 1.2, dist(RC, REND) + 0.2, 0, W + 0.02, h - 0.3, h + 1.07, true)
    else block(wall, RW, R1, 2.1, dist(RW, R1) + 0.07, 0, W, h, h + 1.07)
  })

  // ---- the stag ------------------------------------------------------------
  // traced from "Tagblatt-Turm mit Mond.jpg", in pixels of the panel (65..1085 x 70..825)
  const S0 = onW(-4.0), n0 = out(SW, KW), sa: P2 = [S0[0] + n0[0] * 0.42, S0[1] + n0[1] * 0.42], sb: P2 = [-5.4 - 0.5, -7.95]
  const SL = dist(sa, sb)
  block(wall, sa, sb, 0, SL, -0.5, 0, 55.9, 59.1)
  block(dark, sa, sb, -0.1, SL + 0.1, -0.5, 0.2, 59.1, 59.28)
  for (const s of [0.15, SL - 0.9]) block(wall, sa, sb, s, s + 0.75, -0.5, -0.1, 55.55, 55.9)
  const px = detail
    ? [[222, 200], [240, 185], [415, 185], [440, 165], [462, 120], [488, 120], [497, 195], [540, 185], [570, 160], [585, 122], [605, 122], [615, 200], [655, 190], [682, 160], [692, 125], [713, 125], [722, 208], [875, 213], [875, 245], [425, 240], [422, 375], [800, 400], [812, 440], [797, 452], [822, 545], [890, 555], [910, 590], [975, 715], [1022, 712], [1058, 770], [960, 765], [855, 615], [730, 608], [655, 525], [365, 550], [318, 555], [165, 612], [355, 605], [405, 655], [110, 657], [97, 625], [220, 508], [198, 437], [290, 270]]
    : [[215, 190], [430, 180], [462, 120], [492, 120], [500, 190], [582, 122], [610, 122], [620, 195], [690, 125], [718, 125], [725, 200], [875, 205], [875, 250], [425, 245], [422, 375], [800, 400], [825, 545], [900, 555], [985, 712], [1058, 770], [955, 765], [850, 615], [730, 608], [655, 525], [318, 555], [170, 610], [355, 600], [405, 660], [100, 660], [97, 620], [220, 508], [198, 437], [290, 270]]
  const sp = (q: number[], d: number): V3 => { const s = (q[0] - 65) / 1020 * SL, m = out(sa, sb), c = at(sa, sb, s / SL); return [c[0] + m[0] * d, c[1] + m[1] * d, 59.1 - (q[1] - 70) / 755 * 3.2 + LIFT] }
  { // front face, ear-clipped in the panel's plane, and its edge
    const q = [...px], cr = (a: number[], b: number[], c: number[]) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (q.length > 2) {
      const i = q.findIndex((b, k) => { const a = q[(k + q.length - 1) % q.length], c = q[(k + 1) % q.length]; return cr(a, b, c) > 0 && !q.some((s) => s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0) })
      if (i < 0) throw new Error('stag')
      stag.tri(sp(q[(i + 1) % q.length], 0.22), sp(q[i], 0.22), sp(q[(i + q.length - 1) % q.length], 0.22))
      q.splice(i, 1)
    }
    px.forEach((a, i) => { const b = px[(i + 1) % px.length]; dark.quad(sp(b, 0), sp(a, 0), sp(a, 0.22), sp(b, 0.22)) })
  }

  // ---- contour lights ----------------------------------------------------------
  const T = detail ? 0.1 : 0.14
  /** A vertical tube on the corner c, standing off along the two walls' mean normal. */
  const tube = (a: P2, b: P2, s: number, h0: number, h1: number) => block(line, a, b, s, s + T, 0, T, h0, h1)
  tube(SW, KW, 0.12, 8.2, CROWN - T)
  // under the crown band, along the street and back to the step
  const under = (path: P2[], h: number, d: number) => band(line, path, d + T, d, h - T, h, {})
  under([[4.62, OUT], [-3.8, OUT], SW, W15], CROWN + 0.16, 0)
  const lw15 = dist(SW, W15), lwc = dist(SW, WC), lk = dist(KW, RW)
  tube(SW, KW, lw15 + 0.05, CROWN + 0.16, 59.39 - T); tube(SW, KW, lwc + 0.05, 59.55, 62.34 - T)
  under([E15, W15, WC], 59.39, 0)
  under([CE, WC, KW, RW], 62.34, 0)
  for (const [h0, h1] of [[24, 32.81], [33.05, 49.91], [50.15, 62.34 - T]]) tube(KW, RW, lk - T - 0.02, h0, h1)

  // ---- the street wings ------------------------------------------------------------
  const A: P2 = [4.7, 5.9], J: P2 = [17.4, 4.2], Z: P2 = [38.1, -1.0]
  const inA = (d: number): [P2, P2] => { const n = out(J, A); return [[J[0] - n[0] * d, J[1] - n[1] * d], [A[0] - n[0] * d, A[1] - n[1] * d]] }
  const LA = dist(J, A), LZ = dist(Z, J)
  const grd = (u: number) => Math.max(-0.15, 0.85 - (u - 6) * 0.034) // street level along the front
  // Eberhardstrasse 61 A: street wall and two set-back storeys
  const bays = [2.35, 6.55, 10.75], lv: P2[] = [[6.25, 8.2], [9.75, 11.8], [13.25, 15.25], [16.7, 18.55]]
  facade(J, A, FOOT, 19.2, [
    ...bays.flatMap((s) => lv.map(([h0, h1]): Hole => ({ s, w: 1.9, h0, h1, kind: 'wing', bars: 2 }))),
    ...[2.2, 6.4, 10.6].map((s): Hole => ({ s, w: 3.3, h0: grd(17.4 - s) + 0.35, h1: 4.7, kind: 'shop', bars: 1 })),
  ])
  parapet([J, A], 19.2, 19.95, { lip: 0.15 })
  const [J1, A1] = inA(1.7), [J2, A2] = inA(3.1)
  flat(dark, [A1, J1, J, A], 19.2)
  facade(J1, A1, 19.2, 22.2, [2.6, 6.2, 9.8].map((s): Hole => ({ s, w: 2.6, h0: 20.0, h1: 21.5, kind: 'plain', bars: 2 })))
  parapet([J1, A1], 22.2, 22.8)
  flat(dark, [A2, J2, J1, A1], 22.2)
  facade(J2, A2, 22.2, 24.5, [3.0, 8.4].map((s): Hole => ({ s, w: 2.3, h0: 22.9, h1: 24.05, kind: 'plain', bars: 2 })))
  const X: P2 = [17.05, -10.9], Y: P2 = [8.45, -10.9]
  face(wall, J1, J, 15.6, 19.2); face(wall, J2, J1, 15.6, 22.2)
  const flank: Hole[] = [1.2, 4.6, 8.0, 11.2].map((s) => ({ s, w: 0.95, h0: 22.3, h1: 23.6, kind: 'plain' }))
  face(wall, X, J2, FOOT, 15.6); facade(X, J2, 15.6, 24.5, flank)
  face(wall, Y, X, 21.6, 24.5)
  face(wall, [8.8, -9.3], Y, FOOT, 24.5)
  parapet([Y, X, J2, A2], 24.5, 24.9)
  flat(dark, [[8.8, -9.3], Y, X, J2, A2, IN, HN, HE], 24.5)
  // lower rear part of 61 A
  const r0: P2[] = [[8.4, -13.1], [18.6, -13.1], [18.6, -10.9], [17.0, -8.4], [16.95, -10.9], [8.45, -10.9]]
  face(wall, r0[0], r0[1], FOOT, 21.6); face(wall, r0[1], [18.6, -8.4], FOOT, 21.6); face(wall, [18.6, -8.4], [17.0, -8.4], FOOT, 21.6); face(wall, Y, r0[0], FOOT, 21.6)
  flat(dark, [r0[0], r0[1], [18.6, -8.4], [17.0, -8.4], X, Y], 21.6)
  band(dark, [Y, r0[0], r0[1], [18.6, -8.4]], 0.1, -0.2, 21.6, 21.8)
  // small roof house in the corner of the tower
  const box: P2[] = [[7.0, -1.23], [7.0, 2.3], [4.93, 2.3]]
  face(wall, box[0], box[1], 24.5, 26.7); face(wall, box[1], box[2], 24.5, 26.7)
  band(dark, [box[0], box[1], box[2]], 0.1, -0.2, 26.7, 26.85); flat(dark, [IN, box[0], box[1], box[2]], 26.78)

  // Torstrasse 27: street wall, attic behind a narrow ledge, set-back top storey
  const inZ = (d: number): [P2, P2] => { const n = out(Z, J); return [[Z[0] - n[0] * d, Z[1] - n[1] * d], [J[0] - n[0] * d, J[1] - n[1] * d]] }
  const wb = [3.0, 7.1, 11.2, 15.3, 19.0].map((s) => s - 0.35)
  facade(Z, J, FOOT, 15.95, [
    ...wb.flatMap((s) => lv.slice(1, 3).map(([h0, h1]): Hole => ({ s, w: 1.95, h0, h1, kind: 'wing', bars: 2 }))),
    ...wb.map((s, i): Hole => ({ s, w: i > 0 && i < 4 ? 2.95 : 1.95, h0: 6.1, h1: 8.25, kind: 'wing', bars: i > 0 && i < 4 ? 4 : 2 })),
    ...wb.slice(0, 4).map((s): Hole => ({ s, w: 3.1, h0: grd(38.1 - s) + 0.3, h1: 4.2, kind: 'shop', bars: 1 })),
    { s: 19.0, w: 2.6, h0: grd(19.7) + 0.14, h1: 3.9, kind: 'shop', bars: 1 },
  ])
  parapet([Z, J], 15.95, 16.6, { lip: 0.15 })
  const J1b = inZ(1.1)[1], J2b = inZ(3.1)[1]
  const ZR: P2 = [37.3, -12.0], EN = (d: number): P2 => at(Z, ZR, d / dist(Z, ZR))
  flat(dark, [J1b, EN(1.13), Z, J], 15.95)
  facade(EN(1.13), J1b, 15.95, 18.35, wb.map((s): Hole => ({ s: s - 0.2, w: 2.0, h0: 16.85, h1: 18.0, kind: 'plain', bars: 2 })))
  const top: P2[] = [[17.1, -6.0], [24.6, -6.0], [25.6, -7.3], [33.6, -8.6], at(Z, J, 0.2), J2b]
  { const n = out(Z, J), t = at(Z, J, 0.2); top[4] = [t[0] - n[0] * 3.1, t[1] - n[1] * 3.1] }
  facade(top[4], top[5], 18.35, 20.75, [2.4, 6.0, 9.6, 13.2].map((s): Hole => ({ s, w: 3.0, h0: 19.0, h1: 20.1, kind: 'plain', bars: 3 })))
  for (let i = 0; i < 4; i++) face(wall, top[i], top[i + 1], i === 0 ? FOOT : 18.35, 20.75)
  band(dark, [...top], 0.14, -0.2, 20.75, 20.95, { closed: false })
  flat(dark, top, 20.8)
  const C1: P2 = [24.4, -6.0], C2: P2 = [24.4, -11.8]
  face(wall, ZR, Z, FOOT, 15.95); face(wall, ZR, EN(1.13), 15.95, 18.35)
  face(wall, C2, ZR, FOOT, 18.35); face(wall, C1, C2, FOOT, 18.35)
  band(dark, [C1, C2, ZR, EN(1.13), J1b], 0.12, -0.24, 18.35, 18.62)
  flat(dark, [[17.1, -6.0], C1, C2, ZR, EN(1.13), J1b], 18.35)
  // low rear stair block
  const q: P2[] = [[24.6, -16.0], [31.0, -15.8], [31.1, -11.9], [24.6, -11.8]]
  for (let i = 0; i < 4; i++) if (i !== 2) face(wall, q[i], q[(i + 1) % 4], FOOT, 15.5)
  flat(dark, q, 15.5)
  // string course over the shops, and the canopy at the theatre entrance
  band(dark, [Z, J, A], 0.12, 0, 5.62, 5.84, { inner: false })
  block(dark, Z, J, 17.0, LZ - 0.4, 0, 2.2, 4.0, 4.35)
  if (detail) { // rainwater pipes at the joints
    block(dark, J, A, LA - 0.34, LA - 0.2, 0, 0.13, 0.9, 19.7); block(dark, J, A, 0.2, 0.34, 0, 0.13, 0.7, 19.7)
    block(dark, IN, SE, dist(IN, SE) - 0.16, dist(IN, SE) - 0.04, 0, 0.12, 20.0, 54.8)
    block(dark, SW, KW, 0.3, 0.42, 0, 0.12, 8.2, 53.3)
  }

  return writeGlb('stuttgart-tagblatt-turm', [
    { part: wall, material: finish('tagblatt-concrete', 0xcfcabd) },
    { part: dark, material: finish('tagblatt-ledge', 0x918e88) },
    { part: trim, material: finish('trim', 0xece6d8) },
    { part: glass, material: PALETTE.window },
    { part: line, material: finish('neon-contour', 0xdcdad0) },
    { part: stag, material: finish('neon-stag', 0xf2e0b4) },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-tagblatt-turm${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
