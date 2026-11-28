/**
 * La Géode (Adrien Fainsilber and Gérard Chamayou, 1985), Parc de la
 * Villette — procedural, CC0-1.0, no textures. bun generators/paris-la-geode.ts
 *
 * Frame: bearing 0. Anchor: the area centroid of way/64040790, lng
 * 2.3886565, lat 48.8945682.
 *
 * Covers and replaces: way/64040790 only (building=yes, height 36,
 * roof:shape dome, roof:material mirror). OSM maps no footbridge or other
 * part with it; the Cité des sciences stands apart and is not touched. The
 * pool round it is ground (water) and not modelled.
 *
 * Evidence
 * - OSM (measured): the outline, a circle 37.2 m across; height 36.
 * - Published (fr.wikipedia, "La Géode"): a 36 m sphere of 6,433 polished
 *   stainless-steel triangles, standing in a pool.
 * - Photos (Wikimedia Commons):
 *   · "Paris Parc de la Villette La Géode 01.jpg", Zairon, CC BY-SA 4.0 —
 *     from across the canal: the mirror sphere, pale silver, bright at the
 *     top where it reflects the sky, darker below where it reflects the
 *     lawn, its foot hidden in the sunken pool.
 *     https://commons.wikimedia.org/wiki/File:Paris_Parc_de_la_Villette_La_G%C3%A9ode_01.jpg
 *   · "Géode@ La Villette @ Paris (23708204562).jpg", Guilhem Vellut,
 *     CC BY 2.0 — the sphere over the pool beside the Cité.
 *     https://commons.wikimedia.org/wiki/File:G%C3%A9ode@_La_Villette_@_Paris_(23708204562).jpg
 * - Drawn: a geodesic icosphere (frequency 4, 320 flat facets about 6 m
 *   across) of radius 18, on a short pedestal (estimated 0.5 m, 5 m across)
 *   at the pool's floor, y = 0; the steel one pale silver-blue (#c3cfda; a
 *   two-tone split at the equator was tried and read as a zig-zag seam, so
 *   the map's light does the darkening below), as one bold low-poly form instead of the 6,433 real triangles.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { save } from './dc-white-house'

const steel = new Part(), base = new Part()
const R = 18, PED = 0.5, C: V3 = [0, 0, PED + R]
const norm = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l] }

// Icosahedron, subdivided at frequency 4 and pushed out to the sphere.
const t = (1 + Math.sqrt(5)) / 2
const V: V3[] = ([[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]] as V3[]).map(norm)
const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]]
const N = 4 // subdivisions per edge: 20 × 16 = 320 facets
for (const [ia, ib, ic] of F) {
  const A = V[ia], B = V[ib], Cc = V[ic]
  const P = (i: number, j: number): V3 => {
    const k = N - i - j
    return norm([(A[0] * k + B[0] * i + Cc[0] * j) / N, (A[1] * k + B[1] * i + Cc[1] * j) / N, (A[2] * k + B[2] * i + Cc[2] * j) / N])
  }
  const W = (p: V3): V3 => [C[0] + p[0] * R, C[1] + p[1] * R, C[2] + p[2] * R] // icosahedron's "y" is our z: swap below
  const S = (p: V3): V3 => W([p[0], p[2], p[1]])
  const emit = (a: V3, b: V3, c: V3) => {
    // winding: outward-facing as seen from outside (the swap mirrors, so reverse)
    steel.tri(S(a), S(c), S(b))
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < N - i; j++) {
    emit(P(i, j), P(i + 1, j), P(i, j + 1))
    if (i + j < N - 1) emit(P(i + 1, j), P(i + 1, j + 1), P(i, j + 1))
  }
}

// The pedestal under the sphere's foot.
{
  const n = 12, r = 2.5
  const ring = (z: number): V3[] => Array.from({ length: n }, (_, k) => [r * Math.cos((2 * Math.PI * k) / n), r * Math.sin((2 * Math.PI * k) / n), z] as V3)
  base.loft([ring(0), ring(PED + 0.4)])
}

console.log({ steel: steel.triangles, base: base.triangles })
if (import.meta.main) await save('paris-la-geode', 'La Géode', [
  { part: steel, material: finish('geode-steel', 0xc3cfda, 0.25) },
  { part: base, material: finish('geode-base', 0xb9bcbd) },
], { bearing: 0, osm: 'way/64040790', footprint: [37.2, 37.2], height: PED + 2 * R })
