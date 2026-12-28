/**
 * Joseph Winston Monument, Guilford Courthouse National Military Park,
 * Greensboro (base 1893, first the Holt Monument; statue dedicated July 4,
 * 1895; Orlo Epps, designer) — procedural, CC0-1.0, no textures.
 * bun generators/gso-winston-monument.ts
 *
 * Map frame: x = model east, y = model north, z up, metres. The front (the
 * "In memory" tablet, and the way Winston faces) is model -y; bearing 90 turns
 * it to the west. The anchor is the centre of the square base.
 *
 * Evidence
 * - OSM node/6407724352 (historic=monument): a point, no outline, so
 *   `replaces` is empty.
 * - NC OneMap orthophotos 2012-15 and 2016-19 (NC OneMap terms: free and
 *   unrestricted use): the base is 0.5 m west and 1.8 m north of that node, its
 *   sides true to the compass within a few degrees.
 *   https://services.nconemap.gov/secure/rest/services/Imagery
 * - Published: 15 ft high, base 5 ft 6 in wide, Mount Airy granite, bronze
 *   plaques, a "composition metal" statue by the W. H. Mullins Company
 *   (Commemorative Landscapes of North Carolina,
 *   https://docsouth.unc.edu/commland/monument/125/).
 * - Photos: MarmadukePercy, 2010 (CC BY-SA 3.0), front and right corner;
 *   Upstateherd, 2015 (CC BY-SA 4.0), the front; apm-wa on Mapillary
 *   1735573717937710 (CC BY-SA 4.0), the front from further off. Links are in
 *   the catalog's `references`.
 *
 * Measured: the three cameras and the base's courses were solved together,
 * scaled by the published width and height, good to about 0.03 m. Head, hands
 * and sword were triangulated from the same photos, within 0.05 m.
 *
 * Ground: the map seats a model 0.3 m into its terrain, which would hide most
 * of the 0.41 m bottom course, so the stone runs 0.3 m below the path (constant
 * F); every height here is measured from the path. `elevation` stays 0.
 *
 * Which way it faces: DocSouth says east, but also puts the "North Carolina
 * troops" tablet on the west, and in every photo that tablet is under his
 * chest. The paths behind him in the photos match the aerial only for a camera
 * to the west. It is built facing west.
 *
 * Estimated: his back and the tablets on the north and east faces, which no
 * photo shows square on (DocSouth records tablets on all four sides); they
 * repeat the front's. The tablets' text is too small for either model. The
 * metal is dark and patinated, so it is not `metal` (STYLE.md).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { TAU, smooth, solid, ellipsoid } from './nyc-columbus-monument'
import { box, limb, save } from './gso-greene-monument'

const ID = 'gso-winston-monument'
const ANCHOR = { lng: -79.839648, lat: 36.130313 }, BEARING = 90
/** Depth of the foundation: the path is this far above the model's y = 0. */
const F = 0.3

type Mat = { granite: Part; rough: Part; bronze: Part; tablet: Part }

/** A quarry-faced panel standing `d` proud of a face at distance `y`, on all four sides. */
function panels(p: Part, half: number, z0: number, z1: number, y: number, d: number, inset = 0.03) {
  for (let k = 0; k < 4; k++) {
    const c = [1, 0, -1, 0][k], s = [0, 1, 0, -1][k]
    const at = (u: number, w: number, z: number): V3 => [u * c + w * s, u * s - w * c, z]
    const o = [at(-half, y, z0), at(half, y, z0), at(half, y, z1), at(-half, y, z1)]
    const i = [at(-half + inset, y + d, z0 + inset), at(half - inset, y + d, z0 + inset), at(half - inset, y + d, z1 - inset), at(-half + inset, y + d, z1 - inset)]
    for (let j = 0; j < 4; j++) { const n = (j + 1) % 4; p.quad(o[j], o[n], i[n], i[j]) }
    p.quad(i[0], i[1], i[2], i[3])
  }
}

function pedestal(m: Mat, det: boolean) {
  const g = m.granite, bev = det ? 0.02 : 0
  const sq = (h: number, z: number): V3[] => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]]
  const block = (h: number, z0: number, z1: number) => box(g, -h, h, -h, h, z0, z1, bev)
  block(0.833, -F, 0.408)
  block(0.671, 0.408, 0.783)
  block(0.493, 0.783, 1.8)
  // The cap: a swelling moulding under a square-edged slab.
  const cove: [number, number][] = det ? [[0.5, 1.79], [0.55, 1.8], [0.588, 1.835], [0.606, 1.88], [0.61, 1.94]] : [[0.5, 1.79], [0.585, 1.83], [0.61, 1.94]]
  g.loft([...cove, [0.641, 1.94] as [number, number], [0.641, 2.022] as [number, number]].map(([h, z]) => sq(h, z)))
  g.cap(sq(0.641, 2.022), true)
  g.cap(sq(0.5, 1.79), false)
  g.loft([sq(0.494, 2.022), sq(0.494, 2.19), sq(0.42, 2.255)])
  g.cap(sq(0.42, 2.255), true)
  if (det) {
    panels(m.rough, 0.77, 0.04, 0.34, 0.833, 0.045)
    panels(m.rough, 0.61, 0.46, 0.72, 0.671, 0.04)
    panels(m.rough, 0.44, 0.84, 1.74, 0.493, 0.02)
    panels(m.rough, 0.45, 2.05, 2.16, 0.494, 0.025, 0.02)
  }
  panels(m.tablet, 0.25, 0.92, 1.55, 0.493, 0.04, 0.012)
  box(m.bronze, -0.332, 0.332, -0.332, 0.332, 2.25, 2.468, det ? 0.012 : 0)
}

function winston(b: Part, det: boolean) {
  const n = det ? 12 : 8, L = det ? 8 : 5, side: V3 = [0, 1, 0]
  smooth(b, (q) => {
    // Boots and breeches: the right foot forward, the left turned out behind.
    limb(q, [[-0.07, 0.02, 2.47, 0.06, 0.07], [-0.07, 0.01, 2.62, 0.06, 0.065], [-0.07, 0.01, 2.85, 0.085, 0.09], [-0.065, -0.01, 3.0, 0.09, 0.09], [-0.05, -0.02, 3.12, 0.095, 0.1], [-0.02, -0.04, 3.4, 0.13, 0.14], [0.02, -0.05, 3.6, 0.13, 0.14]], L)
    limb(q, [[0.11, 0.24, 2.47, 0.06, 0.07], [0.11, 0.24, 2.62, 0.06, 0.065], [0.11, 0.21, 2.85, 0.085, 0.09], [0.11, 0.16, 3.0, 0.09, 0.09], [0.11, 0.11, 3.12, 0.095, 0.1], [0.11, -0.01, 3.4, 0.13, 0.14], [0.08, -0.04, 3.6, 0.13, 0.14]], L)
    limb(q, [[-0.07, 0.08, 2.51, 0.055, 0.045], [-0.075, -0.06, 2.515, 0.06, 0.05], [-0.08, -0.2, 2.495, 0.04, 0.025]], L)
    limb(q, [[0.09, 0.29, 2.51, 0.055, 0.045], [0.14, 0.18, 2.515, 0.06, 0.05], [0.21, 0.07, 2.495, 0.04, 0.025]], L)
    if (det) for (const [x, y] of [[-0.066, 0], [0.11, 0.165]]) limb(q, [[x, y, 2.94, 0.1], [x, y, 3.0, 0.115], [x, y, 3.02, 0.095]], L)
    // Trunk, neck, head.
    limb(q, [[0.04, -0.04, 3.44, 0.17, 0.16], [0.05, -0.06, 3.62, 0.175, 0.155], [0.05, -0.07, 3.72, 0.165, 0.14], [0.05, -0.07, 3.93, 0.2, 0.155], [0.05, -0.06, 4.08, 0.215, 0.13], [0.06, -0.07, 4.17, 0.13, 0.09], [0.09, -0.09, 4.24, 0.07, 0.075]], n)
    ellipsoid(q, [0.1, -0.11, 4.33], [0.085, 0.105, 0.12], L + 1, det ? 6 : 4)
    // He looks to his left, along the pointing arm: a nose and brow give the turn.
    const F1: V3 = [Math.sin(0.8), -Math.cos(0.8), 0], at = (f: number, l: number, z: number): V3 => [0.1 + f * F1[0] - l * F1[1], -0.11 + f * F1[1] + l * F1[0], z]
    if (det) ellipsoid(q, at(0.1, 0, 4.325), [0.02, 0.02, 0.032], 6, 4)
    // The cocked hat: a low crown inside a brim turned up on three sides, the lowest corner at the back.
    const N = det ? 18 : 9, ring = (r: number, z: number, corner = 0, dip = 0): V3[] => Array.from({ length: N }, (_, i) => {
      const t = (i * TAU) / N, k = Math.max(0, Math.cos(1.5 * ((t % (TAU / 3)) - TAU / 6))) ** 3, R = r + corner * k
      return at(R * Math.cos(t), R * Math.sin(t), z - dip * k * (Math.cos(t) < -0.6 ? 1 : 0.1))
    })
    solid(q, [ring(0.095, 4.385), ring(0.116, 4.395, 0.025), ring(0.13, 4.495, 0.055, 0.075), ring(0.115, 4.495, 0.045, 0.075), ring(0.1, 4.46), ring(0.09, 4.52), ring(0.05, 4.55)])
    // The coat: skirts hanging behind and to the sides, open in front.
    const K = det ? 10 : 6, arc = (z: number, a: number, c: number, open: number): V3[] => {
      const P = (r: number, i: number): V3 => { const t = -Math.PI / 2 + open + ((TAU - 2 * open) * i) / K; return [0.04 + (a + r) * Math.cos(t), -0.02 + (c + r) * Math.sin(t), z] }
      return [...Array.from({ length: K + 1 }, (_, i) => P(0, i)), ...Array.from({ length: K + 1 }, (_, i) => P(-0.035, K - i))]
    }
    const coat = [arc(3.13, 0.27, 0.3, 1.85), arc(3.45, 0.235, 0.24, 1.45), arc(3.7, 0.2, 0.18, 0.8), arc(3.95, 0.22, 0.18, 0.45), arc(4.08, 0.215, 0.14, 0.4), arc(4.16, 0.14, 0.09, 0.4)]
    q.loft(coat)
    for (const [r, up] of [[coat[0], false], [coat[5], true]] as [V3[], boolean][]) for (let i = 0; i < K; i++) {
      const [a, c, d, e] = [r[i], r[i + 1], r[2 * K - i], r[2 * K + 1 - i]]
      if (up) q.quad(a, c, d, e); else q.quad(e, d, c, a)
    }
    // The left arm thrown forward, pointing; the right low, sword forward.
    limb(q, [[0.2, -0.05, 4.1, 0.085], [0.29, -0.13, 4.12, 0.085], [0.39, -0.36, 4.15, 0.07], [0.49, -0.6, 4.19, 0.06], [0.51, -0.66, 4.2, 0.04]], L, [0, 0, 1])
    limb(q, [[0.505, -0.64, 4.2, 0.045, 0.035], [0.53, -0.73, 4.215, 0.05, 0.035], [0.535, -0.79, 4.23, 0.03, 0.02]], L, [0, 0, 1])
    if (det) for (const d of [-0.02, 0.025]) limb(q, [[0.535 + d, -0.76, 4.225, 0.018], [0.54 + d * 1.4, -0.84, 4.25, 0.013]], 5, [0, 0, 1])
    limb(q, [[-0.12, -0.05, 4.1, 0.085], [-0.2, -0.04, 4.02, 0.085], [-0.29, 0.0, 3.8, 0.075], [-0.33, -0.05, 3.56, 0.062], [-0.335, -0.07, 3.49, 0.045], [-0.34, -0.09, 3.41, 0.04]], L, side)
    limb(q, [[-0.32, 0.02, 3.47, 0.022], [-0.35, -0.15, 3.44, 0.022], [-0.4, -0.56, 3.35, det ? 0.018 : 0.025], [-0.45, -0.97, 3.27, 0.006]], det ? 5 : 4)
    limb(q, [[0.26, 0.08, 3.6, 0.025], [0.22, 0.15, 3.1, 0.022], [0.18, 0.22, 2.66, 0.015]], det ? 5 : 4) // scabbard
    if (det) {
      // Sash across the chest, belt, its knot, and the epaulettes.
      limb(q, [[-0.1, -0.14, 4.12, 0.035, 0.02], [0.02, -0.225, 3.95, 0.035, 0.02], [0.14, -0.215, 3.78, 0.035, 0.02], [0.24, -0.1, 3.58, 0.035, 0.02]], 6)
      limb(q, [[0.05, -0.07, 3.64, 0.185, 0.16], [0.05, -0.07, 3.72, 0.175, 0.15]], n)
      limb(q, [[-0.06, -0.21, 3.7, 0.03], [-0.07, -0.24, 3.55, 0.03, 0.02], [-0.08, -0.22, 3.33, 0.045, 0.02]], 5)
      for (const x of [-0.15, 0.23]) ellipsoid(q, [x, -0.05, 4.15], [0.085, 0.075, 0.035], 8, 4)
    }
  }, 55)
}

if (import.meta.main) for (const det of [false, true]) {
  const m: Mat = { granite: new Part(), rough: new Part(), bronze: new Part(), tablet: new Part() }
  pedestal(m, det)
  winston(m.bronze, det)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += F
  save(ID, 'Joseph Winston Monument', det, [
    { part: m.granite, material: finish('winston-granite', 0xd8d6cf) },
    { part: m.rough, material: finish('winston-rough-granite', 0xcbc9c1, 0.95) },
    { part: m.bronze, material: finish('winston-bronze', 0x50493f, 0.6) },
    { part: m.tablet, material: finish('winston-tablet', 0x4d4b48, 0.6) },
  ], { bearing: BEARING, anchor: ANCHOR })
}
