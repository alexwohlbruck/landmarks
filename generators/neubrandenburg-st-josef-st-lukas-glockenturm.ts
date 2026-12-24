/**
 * Bell tower of St. Josef - St. Lukas, Neubrandenburg, Germany: a free-standing
 * campanile of upright slabs, a grey concrete spine with a tall gilt cross at
 * its west end and two yellow clinker slabs across it, their tops cut on the
 * slant, with brown louvred belfries and a stair glazed from top to bottom
 * between them.
 *
 *   bun generators/neubrandenburg-st-josef-st-lukas-glockenturm.ts
 *
 * Frame: x along the concrete spine to the east-north-east, y to the
 * north-north-west, z up, metres; bearing 335.1; anchor 53.554434, 13.275057,
 * the centroid of OSM way 466740565. z = 0 is the lowest ground at its foot.
 * The brick, the concrete and the helpers come from the church's generator,
 * neubrandenburg-st-josef-st-lukas.ts; the church stands 8 m away.
 *
 * Sources
 * - OpenStreetMap (ODbL): position and bearing (way 466740565).
 * - (c) GeoBasis-DE/M-V, DOM1 surface model and 20 cm orthophoto DOP
 *   (geodaten-mv.de WCS/WMS).
 * - Wikimedia Commons:
 *   "NB-Kath.-Kirche- St.-Josef - St.-Lukas-04-09-2009-039.jpg", Botaurus,
 *     public domain, 2009 (from the south-south-west)
 *   "Kath-NB.jpg", Tnemtsoni, CC BY-SA 3.0, 2018 (from the west-north-west,
 *     from the Konzertkirche tower; the foot is hidden by trees)
 * - de.wikipedia.org/wiki/St._Josef_-_St._Lukas: free-standing, 28 m high; four
 *   bells of 1991; Dietrich Otto and Erhard Russow, 1977-1980.
 *
 * Measured: every slab, slant, louvre and pane, by solving both photos'
 * cameras together, scaled so that the cross ends at the published 28 m; the
 * brick tops then come out within 0.7 m of DOM1 (23.8 m).
 * The slabs come out at 4.2 by 5.2 m, also on the DOP; OSM draws 6.2 by 5.2 m.
 * Estimated: colours, slab thickness (0.45 m), depth of frames.
 * Not shown by any photo: the east side, left as a plain slab, and the foot
 * of the north side; no door is visible, so none is drawn. The bells cannot be
 * seen behind the louvres. Left out: the lightning conductor.
 */
import { Part, type V3 } from './mesh'
import { CONCRETE, FRAME, prism, save, YELLOW_BRICK, type Layers, type P2 } from './neubrandenburg-st-josef-st-lukas'
import { finish } from './palette'

function build(detail: boolean): Layers {
  const brick = new Part(), conc = new Part(), frame = new Part(), louvre = new Part(), glass = new Part(), gold = new Part()
  /** u along the spine from its west end, v across it to the south-south-east. */
  const P = (u: number, v: number): P2 => [u - 2.07, 1.52 - v]
  const box = (p: Part, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number) =>
    prism(p, [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], z0, z1, { bottom: true })
  /** A slab with a profile [along, z] in its own plane, from w0 to w1 across it. */
  const slab = (p: Part, prof: P2[], w0: number, w1: number, at: (a: number, w: number, z: number) => V3) => {
    const n = prof.length, f = (w: number) => prof.map(([a, z]) => at(a, w, z))
    const A = f(w0), B = f(w1), mid = prof.reduce((s, q) => [s[0] + q[0] / n, s[1] + q[1] / n], [0, 0]), c = at(mid[0], (w0 + w1) / 2, mid[1])
    const face = (q: V3[]) => { // wound to look away from the middle
      const [a, b, d] = [q[0], q[1], q[q.length - 1]], e = [0, 1, 2].map((k) => b[k] - a[k]), g = [0, 1, 2].map((k) => d[k] - a[k])
      const m = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]]
      const s = [0, 1, 2].reduce((t, k) => t + m[k] * (q.reduce((x, y) => x + y[k], 0) / q.length - c[k]), 0), r = s > 0 ? q : [...q].reverse()
      for (let i = 1; i < r.length - 1; i++) p.tri(r[0], r[i], r[i + 1])
    }
    face(A); face(B)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; face([A[i], A[j], B[j], B[i]]) }
  }
  const across = (v: number, u: number, z: number): V3 => [...P(u, v), z] // a clinker slab: along v
  const along = (u: number, v: number, z: number): V3 => [...P(u, v), z] // the spine: along u
  /** Dark metal coping over a run of top points. */
  const coping = (top: P2[], w0: number, w1: number, at: typeof across) => {
    const o = 0.06
    for (let i = 0; i < top.length - 1; i++) { const [a, z] = top[i], [b, y] = top[i + 1]; slab(frame, [[a, z - 0.05], [b, y - 0.05], [b, y + 0.1], [a, z + 0.1]], w0 - o, w1 + o, at) }
  }
  const TH = 0.35, A0 = 0.78, A1 = 1.23, B0 = 3.7, B1 = 4.15

  // ------------------------------------------------------------ concrete spine
  const crown = (u: number) => (u < 0.9 ? 25.4 : 25.4 - ((u - 0.9) * 2.5) / (B0 - 0.9))
  if (detail) { // cast in lifts of 1.44 m, with dark joints
    const lift = 1.44, g = 0.035
    let z = 0
    slab(frame, [[0.05, 0], [B0, 0], [B0, crown(B0) - 0.1], [0.9, 25.25], [0.05, 25.25]], 0.05, TH - 0.05, along)
    for (; z + lift < 22.4; z += lift) slab(conc, [[0, z ? z + g : 0], [B0 + 0.02, z ? z + g : 0], [B0 + 0.02, z + lift - g], [0, z + lift - g]], 0, TH, along)
    const uAt = (h: number) => 0.9 + ((25.4 - h) * (B0 - 0.9)) / 2.5
    for (; z < 25.3; z += lift) {
      const a = z + g, b = Math.min(25.4, z + lift - g), q: P2[] = [[0, a], [Math.min(B0 + 0.02, uAt(a)), a]]
      if (uAt(a) > B0) q.push([B0 + 0.02, crown(B0)])
      q.push([uAt(b), b], [0, b])
      slab(conc, q, 0, TH, along)
    }
  } else slab(conc, [[0, 0], [B0 + 0.02, 0], [B0 + 0.02, crown(B0)], [0.9, 25.4], [0, 25.4]], 0, TH, along)
  coping([[-0.05, 25.4], [0.9, 25.4], [B0, crown(B0)]], 0, TH, along)

  // ------------------------------------------------------------ clinker slabs
  // west slab, south of the spine, with its pair of louvred openings
  const topA = (v: number) => (v < 2.12 ? 22.95 + ((v - TH) * 1.55) / (2.12 - TH) : 24.5)
  {
    const cuts = [TH - 0.02, 0.65, 1.25, 1.49, 2.09, 2.12, 3.28], z0 = 16.2, z1 = 18.45, d = 0.2
    const f = (v: number, z: number, w = 0): V3 => [...P(A0 + w, v), z]
    for (let i = 0; i < cuts.length - 1; i++) {
      const a = cuts[i], b = cuts[i + 1], open = i === 1 || i === 3
      if (!open) { brick.quad(f(a, 0), f(b, 0), f(b, topA(b)), f(a, topA(a))); continue }
      brick.quad(f(a, 0), f(b, 0), f(b, z0), f(a, z0))
      brick.quad(f(a, z1), f(b, z1), f(b, topA(b)), f(a, topA(a)))
      const c: P2[] = [[a, z0], [b, z0], [b, z1], [a, z1]]
      c.forEach(([v, z], k) => { const [q, r] = c[(k + 1) % 4]; brick.quad(f(v, z), f(q, r), f(q, r, d), f(v, z, d)) })
      louvre.quad(f(a, z0, d), f(b, z0, d), f(b, z1, d), f(a, z1, d))
      const t = 0.07
      box(frame, A0 + 0.04, A0 + d + 0.02, a, a + t, z0, z1); box(frame, A0 + 0.04, A0 + d + 0.02, b - t, b, z0, z1)
      if (detail) for (let k = 0; k < 9; k++) blind(frame, z0 + 0.12 + k * 0.25, (w, z) => [...P(A0 + 0.05 + w, a + t), z], (w, z) => [...P(A0 + 0.05 + w, b - t), z])
    }
    // back, south end
    const e = (v: number, z: number): V3 => [...P(A1, v), z]
    for (const [a, b] of [[TH - 0.02, 2.12], [2.12, 3.28]]) brick.quad(e(b, 0), e(a, 0), e(a, topA(a)), e(b, topA(b)))
    brick.quad(f(3.28, 0), e(3.28, 0), e(3.28, topA(3.28)), f(3.28, topA(3.28)))
    coping([[TH, topA(TH)], [2.12, 24.5], [3.33, 24.5]], A0, A1, across)
  }
  // its short counterpart north of the spine
  slab(brick, [[-1, 0], [0.02, 0], [0.02, 22.6], [-1, 21.7]], A0, A1, across)
  coping([[-1.05, 21.7], [0, 22.6]], A0, A1, across)
  // east slab, one piece past the end of the spine
  slab(brick, [[-1.05, 0], [4.1, 0], [4.1, 18.35], [TH, 22.95], [-1.05, 22.95]], B0, B1, across)
  coping([[-1.1, 22.95], [TH, 22.95], [4.15, 18.35]], B0, B1, across)

  // ------------------------------------------------------- belfries and stair
  /** One slat: a blade tilted down and out, between two ends. */
  function blind(p: Part, z: number, l: (w: number, z: number) => V3, r: (w: number, z: number) => V3) {
    const q: P2[] = [[0, z - 0.03], [0.11, z + 0.08], [0.11, z + 0.12], [0, z + 0.01]]
    for (let i = 0; i < 3; i++) { const k = (i + 3) % 4, j = (k + 1) % 4; p.quad(l(...q[j]), r(...q[j]), r(...q[k]), l(...q[k])) }
    p.quad(l(...q[3]), r(...q[3]), r(...q[2]), l(...q[2]))
  }
  /** A louvred box between the slabs. `out` runs outward from the spine. */
  const belfry = (south: boolean, front: number, back: number, foot: number, z0: number, z1: number, posts: number[]) => {
    const V = (o: number) => (south ? o : -o), wall = south ? TH : 0, L = A1 - 0.02, R = B0 + 0.02
    // body: skirt drawn in at the bottom, front, sloping lid up to the spine
    const prof: P2[] = [[wall - 0.02, foot], [back, foot], [front, foot + 0.35], [front, z1 + 0.35], [wall - 0.02, z1 + 1.15]]
    slab(frame, prof, L, R, (a, u, z) => [...P(u, V(a)), z])
    // dark field with slats, set behind a frame of posts
    const o0 = front, o1 = front + 0.05, F = front + 0.17
    const strip = (p: Part, a: number, b: number, c: number, d: number, za: number, zb: number) => { const v = [V(c), V(d)].sort((x, y) => x - y); box(p, a, b, v[0], v[1], za, zb) }
    strip(louvre, A1, B0, o0 - 0.02, o1, z0, z1)
    for (const [a, b] of [[A1, A1 + 0.07], [B0 - 0.07, B0]]) strip(frame, a, b, o0, F, z0, z1)
    const edges = [A1 + 0.07, ...posts, B0 - 0.07], m = (z0 + z1) / 2, h = 0.05
    strip(frame, A1, B0, o0, F, z0 - 0.12, z0); strip(frame, A1, B0, o0, F, z1, z1 + 0.12)
    for (const u of posts) strip(frame, u - h, u + h, o0, F, z0, z1)
    for (let i = 0; i < edges.length - 1; i++) {
      const a = edges[i] + (i ? h : 0), b = edges[i + 1] - (i < edges.length - 2 ? h : 0)
      strip(frame, a, b, o0, F, m - h, m + h)
      if (!detail) continue
      for (const lo of [z0, m]) for (let k = 0; k < 6; k++) {
        const z = lo + 0.12 + (k * (m - z0 - 0.2)) / 6, y = (w: number) => V(F - 0.01 - w)
        blind(frame, z, (w, q) => [...P(south ? a : b, y(w)), q], (w, q) => [...P(south ? b : a, y(w)), q])
      }
    }
  }
  belfry(true, 2.5, 2.2, 15.05, 16.0, 19.5, [2.25, 3.05])
  belfry(false, 0.6, 0.3, 14.65, 15.75, 19.3, [2.95])
  // stair glazing on the south side
  {
    const v = 2.2, q = (u: number, z: number, w = 0): V3 => [...P(u, v + w), z], post = 3.08
    glass.quad(q(A1, 0), q(B0, 0), q(B0, 15.1), q(A1, 15.1))
    const put = (u0: number, u1: number, z0: number, z1: number) => box(frame, u0, u1, v - 0.05, v + 0.12, z0, z1)
    const bands = [0.2, 3.1, 6.12, 9.18, 12.2]
    bands.forEach((z, i) => {
      put(A1, B0, z - 0.2, z + 0.2)
      const t = i < 4 ? bands[i + 1] - 0.2 : 15.1
      put(post - 0.06, post + 0.06, z + 0.2, t); put(A1, A1 + 0.09, z + 0.2, t); put(B0 - 0.09, B0, z + 0.2, t)
      const s = z + 1.4, r = i % 2 ? z + 0.85 : z + 2.1
      put(A1 + 0.09, post - 0.06, s - 0.05, s + 0.05)
      if (r < t) put(post + 0.06, B0 - 0.09, r - 0.05, r + 0.05)
    })
  }

  // ---------------------------------------------------------- cross and lamp
  const t = detail ? 0.075 : 0.11, u = -0.3, v = 0.17
  box(gold, u - t, u + t, v - t, v + t, 23.4, 28)
  box(gold, u - t, u + t, -1.1, v - t, 26.85 - t, 26.85 + t); box(gold, u - t, u + t, v + t, 1.44, 26.85 - t, 26.85 + t)
  for (const z of [23.9, 25]) box(gold, u + t, 0.02, v - 0.05, v + 0.05, z - 0.05, z + 0.05)
  if (detail) for (const w of [0.05, 0.29]) box(gold, -0.14, -0.08, w - 0.03, w + 0.03, 19.4, w < 0.1 ? 23.7 : 26.6)
  if (detail) for (const z of [21, 22.5]) box(gold, -0.09, 0.02, 0.04, 0.3, z - 0.03, z + 0.03)
  slab(conc, [[0.02, 18.55], [-0.12, 18.55], [-0.5, 18.95], [-0.5, 19.5], [0.02, 19.5]], -0.12, 0.47, along)

  return [
    { part: brick, material: YELLOW_BRICK },
    { part: conc, material: CONCRETE },
    { part: frame, material: FRAME },
    { part: louvre, material: finish('louvre-dark', 0x3d3432) },
    { part: glass, material: finish('window', 0x7d857f, 0.35) },
    { part: gold, material: finish('gilt', 0xdcb64e, 0.5) },
  ]
}

if (import.meta.main) save('neubrandenburg-st-josef-st-lukas-glockenturm', 'Glockenturm St. Josef - St. Lukas, Neubrandenburg', build)
