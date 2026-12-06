/**
 * Neal S. Blaisdell Arena, 777 Ward Avenue, Honolulu (Merrill, Simms &
 * Roehrig, 1964) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-blaisdell-arena.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 0 (model +y north).
 * Anchor = the centre of the roof, from the lidar: -157.851361, 21.298933.
 *
 * What makes it recognisable: a round arena under a shallow, lobed
 * concrete dome whose star-shaped, faceted rim cantilevers far out over
 * the concourse like a saucer; the underside slopes back in to a recessed
 * two-level concourse with a rust-red balcony band and orange posts, and
 * the rim is carried on a ring of big tapered concrete piers that lean out
 * to meet the soffit. A low glass pavilion on a lava-stone base sits under
 * the rim on the south-east, beside the pond.
 *
 * Evidence (the Blaisdell Center is being renovated; this is the arena as
 * photographed 2010-2022 and as scanned by the 2012 lidar)
 * - OSM: the outline way/63058429 (roof:shape dome, height 9, which is the
 *   rim soffit at best), a star of about 17 points round 50 m; the
 *   pavilion way/1466345791 shares its south-east edge. Both are used,
 *   moved about 6 m east onto the lidar (the OSM outline sits west of the
 *   roof, as elsewhere in Honolulu) and scaled 1.03 about the centre to the
 *   lidar rim.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 0.5 m grid. Ground
 *   about 1 m over ground_min. Above ground, by radius from the centre:
 *   27 m at the centre with a ring lantern to about 30 m at 3-7 m out;
 *   26.6 m at 10 m, 25 m at 20 m, 22.5 m at 30 m, 19 m at 40 m, 16.6 m at
 *   45 m, 15 m at 48 m, 12.6 m at 51 m, the rim at about 52 m. The spread
 *   round each ring is under a metre, so the lobes are shallow. The
 *   pavilion 4-5 m.
 * - Estimated from the photos (a1 against the lidar heights): the rim
 *   fascia 1.4 m deep; the soffit sloping in to the concourse wall at 0.73
 *   of the rim radius and 7.4 m up; the red balcony band at 3.8-4.8 m; the
 *   piers about 2.8 m wide at the ground widening to about 7 m where they meet
 *   the soffit; one pier under each point of the star.
 * - Colours from the photos: off-white dome and rim, cream concrete
 *   piers, soffit and walls, a rust-red band, orange posts, grey lava
 *   stone.
 *
 * Photos (all evidence):
 *  - Blaisdell Arena - Honolulu 10-Feb-2010.jpg, Robert.Allen, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Arena_-_Honolulu_10-Feb-2010.jpg
 *  - Blaisdell Arena, Ward Avenue and Kapiolani Boulevard, Kakaako,
 *    Honolulu, HI.jpg, w_lemay, CC BY-SA 2.0 (10 May 2022)
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Arena,_Ward_Avenue_and_Kapiolani_Boulevard,_Kakaako,_Honolulu,_HI.jpg
 *  - ... HI - 52262963892.jpg, w_lemay, CC BY-SA 2.0 (13 May 2022)
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Arena,_Ward_Avenue_and_Kapiolani_Boulevard,_Kakaako,_Honolulu,_HI_-_52262963892.jpg
 *  - ... HI - 52263946348.jpg, w_lemay, CC BY-SA 2.0 (13 May 2022)
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Arena,_Ward_Avenue_and_Kapiolani_Boulevard,_Kakaako,_Honolulu,_HI_-_52263946348.jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0; the drawn terrain is flat here.
 *
 * Low model: the lobed dome and its lantern, the rim fascia, the faceted
 * soffit, the concourse wall with its doors and red balcony
 * band, the ring of tapered piers, the pavilion.
 * Detail model adds: orange posts round the concourse, ribs along the
 * dome's creases, the lantern's glazing, the pavilion's mullions and stone
 * base.
 *
 * Left out: the pond and its fountain, the trees, the parking.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'hnl-blaisdell-arena'
const ANCHOR: [number, number] = [21.298933, -157.851361]
const BEARING = 0

type P2 = [number, number]
// OSM way/63058429 in metres from the OSM point, re-centred on its centroid
// and scaled to the lidar rim; the pavilion way/1466345791 the same way.
const C0: P2 = [-2.8, -1.9], S = 1.03
const tf = ([x, y]: P2): P2 => [(x - C0[0]) * S, (y - C0[1]) * S]
const RIM: P2[] = ([[-7.2, 49.8], [-15.2, 45.4], [-25.0, 44.3], [-31.9, 37.4], [-41.7, 32.1], [-45.0, 22.2], [-51.1, 15.0], [-51.7, 5.1], [-53.6, -4.3], [-50.6, -14.6], [-48.6, -24.8], [-41.4, -31.7], [-36.9, -41.1], [-27.2, -44.4], [-19.4, -50.5], [-9.9, -49.9], [1.7, -53.3], [10.1, -49.4], [20.9, -48.0], [28.4, -39.7], [29.5, -39.0], [36.5, -34.5], [39.6, -25.9], [45.4, -18.7], [45.7, -9.6], [46.6, -5.6], [48.2, 1.2], [44.3, 10.6], [43.7, 20.0], [36.0, 28.0], [30.9, 36.3], [22.3, 41.0], [14.0, 46.8], [4.8, 46.5], [3.4, 46.5]] as P2[]).map(tf)
const PAV: P2[] = ([[46.6, -5.6], [55.7, -6.9], [53.6, -14.7], [52.4, -19.5], [58.5, -22.6], [48.5, -39.7], [45.8, -38.1], [42.8, -36.2], [39.2, -40.8], [34.3, -45.3], [29.5, -39.0], [36.5, -34.5], [39.6, -25.9], [45.4, -18.7], [45.7, -9.6]] as P2[]).map(tf)

// the dome profile by fraction of the rim radius (lidar)
const PROF: [number, number][] = [[0.15, 26.9], [0.3, 26.1], [0.45, 24.8], [0.6, 22.8], [0.72, 20.8], [0.82, 18.6], [0.9, 16.4], [0.96, 14.4], [1, 13.0]]
const FASCIA = 11.6, WALLS = 0.73, WALLZ = 7.4, LANT = 0.13

type M = { dome: Part; conc: Part; red: Part; glass: Part; orange: Part; stone: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const area = (P: P2[]) => P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y }, 0) / 2
const ccw = (P: P2[]) => (area(P) < 0 ? [...P].reverse() : P)
const norm = ([x, y]: P2): P2 => { const l = Math.hypot(x, y) || 1; return [x / l, y / l] }
function offset(P: P2[], d: number): P2[] {
  const n = P.length
  return P.map((p, i) => {
    const a = P[(i - 1 + n) % n], b = P[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: P2 = [e1[1], -e1[0]], n2: P2 = [e2[1], -e2[0]]
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), c = m[0] * n1[0] + m[1] * n1[1]
    return [p[0] + (m[0] * d) / Math.max(c, 0.35), p[1] + (m[1] * d) / Math.max(c, 0.35)]
  })
}
function walls(p: Part, P: P2[], z0: number, z1: number, inward = false) {
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], s = inward ? -1 : 1
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [s * (b[1] - a[1]), s * (a[0] - b[0]), 0])
  }
}
function cap(p: Part, P: P2[], z: number, up = true) {
  const Q = ccw(P), idx = Q.map((_, i) => i), tris: number[][] = []
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const i0 = idx[(i - 1 + idx.length) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length]
      if (cross(Q[i0], Q[i1], Q[i2]) <= 1e-9) continue
      let ok = true
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue
        if (cross(Q[i0], Q[i1], Q[j]) >= 0 && cross(Q[i1], Q[i2], Q[j]) >= 0 && cross(Q[i2], Q[i0], Q[j]) >= 0) { ok = false; break }
      }
      if (!ok) continue
      tris.push([i0, i1, i2]); idx.splice(i, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx)
  for (const t of tris) face(p, t.map((i) => [Q[i][0], Q[i][1], z] as V3), [0, 0, up ? 1 : -1])
}
/** A rectangular member from a to b, w wide, h deep (no end caps). */
function beam(p: Part, a: V3, b: V3, w: number, h: number) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]), t = d.map((v) => v / L)
  const sl = Math.hypot(t[1], t[0]), s = sl < 1e-6 ? [1, 0, 0] : [t[1] / sl, -t[0] / sl, 0]
  const u = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]]
  const at = (q: V3, i: number, j: number): V3 => [q[0] + (s[0] * i * w + u[0] * j * h) / 2, q[1] + (s[1] * i * w + u[1] * j * h) / 2, q[2] + (s[2] * i * w + u[2] * j * h) / 2]
  for (const [i0, j0, i1, j1, n] of [[-1, 1, 1, 1, u], [1, 1, 1, -1, s], [1, -1, -1, -1, u.map((v) => -v)], [-1, -1, -1, 1, s.map((v) => -v)]] as [number, number, number, number, number[]][])
    face(p, [at(a, i0, j0), at(a, i1, j1), at(b, i1, j1), at(b, i0, j0)], n as V3)
}

const prof = (f: number) => {
  for (let i = 1; i < PROF.length; i++) if (f <= PROF[i][0]) { const [a, ha] = PROF[i - 1], [b, hb] = PROF[i]; return ha + ((hb - ha) * (f - a)) / (b - a) }
  return PROF[PROF.length - 1][1]
}

function build(det: boolean): M {
  const m: M = { dome: new Part(), conc: new Part(), red: new Part(), glass: new Part(), orange: new Part(), stone: new Part() }
  const R = ccw(RIM), n = R.length
  const rad = R.map(([x, y]) => Math.hypot(x, y))
  // +1 at the star's points, -1 at its notches
  const pt = R.map((_, i) => Math.max(-1, Math.min(1, (rad[i] - (rad[(i - 1 + n) % n] + rad[(i + 1) % n]) / 2) / 2)))
  const at = (i: number, f: number): P2 => [R[i][0] * f, R[i][1] * f]
  const h = (i: number, f: number) => prof(f) + 0.8 * pt[i] * Math.sin(Math.PI * Math.min(1, (f - 0.15) / 0.85))

  // ---- the lobed dome: rings from the lantern out to the rim
  const F = PROF.map(([f]) => f)
  for (let k = 0; k + 1 < F.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, f0 = F[k], f1 = F[k + 1]
    const A: V3 = [...at(i, f0), h(i, f0)], B: V3 = [...at(j, f0), h(j, f0)], C: V3 = [...at(j, f1), h(j, f1)], D: V3 = [...at(i, f1), h(i, f1)]
    face(m.dome, [A, B, C], [0, 0, 1]); face(m.dome, [A, C, D], [0, 0, 1])
  }
  // the lantern: a low drum and its cap, and the roof inside it
  const L = R.map((_, i) => at(i, LANT))
  walls(m.dome, L, 26.4, 29.8)
  cap(m.dome, L, 29.8)
  {
    const L2 = R.map((_, i) => at(i, F[0]))
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      face(m.dome, [[...L[i], 26.6], [...L[j], 26.6], [...L2[j], h(j, F[0])], [...L2[i], h(i, F[0])]], [0, 0, 1])
    }
  }
  if (det) {
    for (let z = 27.2; z < 29.4; z += 1.1) walls(m.glass, offset(L, 0.03), z, z + 0.6)
    // ribs along the creases between the lobes
    for (let i = 0; i < n; i++) if (pt[i] < -0.2) for (let k = 0; k + 1 < F.length; k++)
      beam(m.dome, [...at(i, F[k]), h(i, F[k]) + 0.15], [...at(i, F[k + 1]), h(i, F[k + 1]) + 0.15], 0.6, 0.3)
  }

  // ---- the rim fascia and the faceted soffit
  walls(m.dome, R, FASCIA, 13.0)
  const W = R.map((_, i) => at(i, WALLS))
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    face(m.conc, [[...R[i], FASCIA], [...R[j], FASCIA], [...W[j], WALLZ], [...W[i], WALLZ]], [0, 0, -1])
  }
  // ---- the concourse: glazed lower storey, red balcony band, upper wall
  walls(m.conc, W, 0, WALLZ + 0.2)
  // doors and openings in the shadowed lower storey
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = W[i], b = W[j], o = norm([b[1] - a[1], a[0] - b[0]]), Ln = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (Ln < 5) continue
    const e = norm([b[0] - a[0], b[1] - a[1]]), c: P2 = [(a[0] + b[0]) / 2 + o[0] * 0.04, (a[1] + b[1]) / 2 + o[1] * 0.04], hw = Math.min(2.2, Ln * 0.2)
    face(m.glass, [[c[0] - e[0] * hw, c[1] - e[1] * hw, 0], [c[0] + e[0] * hw, c[1] + e[1] * hw, 0], [c[0] + e[0] * hw, c[1] + e[1] * hw, 2.7], [c[0] - e[0] * hw, c[1] - e[1] * hw, 2.7]], [o[0], o[1], 0])
    if (det) face(m.glass, [[c[0] - e[0] * hw, c[1] - e[1] * hw, 5.4], [c[0] + e[0] * hw, c[1] + e[1] * hw, 5.4], [c[0] + e[0] * hw, c[1] + e[1] * hw, 7.0], [c[0] - e[0] * hw, c[1] - e[1] * hw, 7.0]], [o[0], o[1], 0])
  }
  {
    const B = offset(W, 1.4)
    walls(m.red, B, 3.8, 4.8)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      face(m.conc, [[...W[i], 4.8], [...W[j], 4.8], [...B[j], 4.8], [...B[i], 4.8]], [0, 0, 1])
      face(m.conc, [[...W[i], 3.8], [...W[j], 3.8], [...B[j], 3.8], [...B[i], 3.8]], [0, 0, -1])
    }
    if (det) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = offset(W, 1.1)[i], b = offset(W, 1.1)[j] // posts 0.1 inside the band
      for (const t of [0.25, 0.75]) {
        const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
        walls(m.orange, [[x - 0.2, y - 0.2], [x + 0.2, y - 0.2], [x + 0.2, y + 0.2], [x - 0.2, y + 0.2]], 0, soffitZ(0.75))
      }
    }
  }
  // ---- the tapered piers, one under each point of the star
  function soffitZ(f: number) { return WALLZ + ((FASCIA - WALLZ) * (f - WALLS)) / (1 - WALLS) }
  for (let i = 0; i < n; i++) {
    if (pt[i] < 0.3) continue
    const u = norm(R[i]), t: P2 = [-u[1], u[0]]
    const q = (f: number, w: number, z: number): V3 => [R[i][0] * 0 + u[0] * rad[i] * f + t[0] * w, u[1] * rad[i] * f + t[1] * w, z]
    const f0 = 0.78, f1 = 0.82, g0 = 0.83, g1 = 0.96, b = 1.4, w = 3.6
    const z0 = soffitZ(g0) + 0.3, z1 = soffitZ(g1) + 0.3
    const P = [q(f0, -b, 0), q(f1, -b, 0), q(f1, b, 0), q(f0, b, 0)]
    const T = [q(g0, -w, z0), q(g1, -w, z1), q(g1, w, z1), q(g0, w, z0)]
    const cx = u[0] * rad[i] * 0.87, cy = u[1] * rad[i] * 0.87
    for (let k = 0; k < 4; k++) {
      const k2 = (k + 1) % 4, mx = (P[k][0] + P[k2][0] + T[k][0] + T[k2][0]) / 4, my = (P[k][1] + P[k2][1] + T[k][1] + T[k2][1]) / 4
      face(m.conc, [P[k], P[k2], T[k2], T[k]], [mx - cx, my - cy, 0])
    }
  }

  // ---- the pavilion under the south-east rim: lava-stone base, glass, a flat roof
  {
    const Q = ccw(PAV)
    walls(m.stone, Q, 0, 1.2)
    walls(m.glass, Q, 1.2, 3.9)
    walls(m.dome, offset(Q, 0.3), 3.9, 4.6)
    cap(m.dome, offset(Q, 0.3), 4.6)
    cap(m.dome, offset(Q, 0.3), 3.9, false)
    if (det) for (let i = 0; i < Q.length; i++) {
      const a = Q[i], b = Q[(i + 1) % Q.length], Ln = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(Ln / 2.4)), o = norm([b[1] - a[1], a[0] - b[0]]), e = norm([b[0] - a[0], b[1] - a[1]])
      for (let s = 1; s < k; s++) {
        const x = a[0] + ((b[0] - a[0]) * s) / k + o[0] * 0.04, y = a[1] + ((b[1] - a[1]) * s) / k + o[1] * 0.04
        face(m.dome, [[x - e[0] * 0.07, y - e[1] * 0.07, 1.2], [x + e[0] * 0.07, y + e[1] * 0.07, 1.2], [x + e[0] * 0.07, y + e[1] * 0.07, 3.9], [x - e[0] * 0.07, y - e[1] * 0.07, 3.9]], [o[0], o[1], 0])
      }
    }
  }
  return m
}

const MAXH = 29.8
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.dome, material: finish('dome-white', 0xeeebe2) },
    { part: m.conc, material: finish('concrete-cream', 0xdcd4c2) },
    { part: m.red, material: finish('band-red', 0xa34a36) },
    { part: m.glass, material: PALETTE.window },
    { part: m.orange, material: finish('post-orange', 0xd0913a) },
    { part: m.stone, material: finish('lava-stone', 0x8c857a) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Neal S. Blaisdell Arena', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
