/**
 * Original procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-royal-hawaiian-mailani-tower.ts
 * writes models/hnl-royal-hawaiian-mailani-tower.glb and .detail.glb. The
 * kit (face, mats, write) lives in hnl-royal-hawaiian-hotel.ts.
 *
 * Mailani Tower (formerly the Royal Tower), the Royal Hawaiian's beach wing
 * (1969, 17 storeys). OSM way/146843467 (building=hotel, levels 16,
 * height 55, alt_name Mailani Tower). A deep curved slab on the Diamond
 * Head side of the pool, concave to the sea, with balconies the whole
 * length of both long faces (pink balustrade fronts on white slab edges),
 * white end walls, a deep white fascia round the flat roof, and a service
 * core rising at each end.
 *
 * Frame: anchor = area centroid of the OSM outline, -157.8282479,
 * 21.2771594; catalog bearing 41.0 (the chord runs at 131.0 / 311.0):
 * +x along the chord toward Diamond Head, +y mauka.
 *
 * Evidence: OSM outline, read in this frame: the mauka face an arc of
 * radius 59.0 m about (13.3, -46.0) from 76.8 to 137.5 degrees, the sea
 * face an arc of radius 39.2 m about (10.5, -44.6) from 68.5 to 136.9
 * degrees (both fit to the outline to 0.3 m), so the slab is 17-20 m deep
 * and 60 m long. Lidar HI_NOAAMauiOahu_2_B20 (2020), 1 m, agrees with the
 * outline to about 1 m: the roof 48.6 m above the pool deck inside a fascia
 * at 49.8; the Ewa core (x -22..-8 on the mauka side) 54.2 m, the Diamond
 * Head core (x 18..27) 53.6 m. Photos: Royal-hawaiian from beach.JPG
 * (moore, CC BY-SA 3.0): the concave sea face, a balcony on every floor
 * with pink fronts and white slab edges, the rounded balcony ends, the deep
 * white fascia, the white core at the Ewa end
 * https://commons.wikimedia.org/wiki/File:Royal-hawaiian_from_beach.JPG ;
 * Royal Hawaiian Resort.jpg (Daniel Ramirez, CC BY 2.0) and The Royal
 * Hawaiian Hotel, Waikiki.jpg (Seagerthomas, CC BY-SA 4.0), from the sea;
 * Royal Hawaiian Hotel.jpg (Janine, CC BY 2.0), the mauka face behind the
 * historic building. Estimated: 17 storeys of 2.6 m over a 4.6 m ground
 * floor (lidar roof and the photo's storey count); balconies 1.6 m deep
 * inside the outline; the ground floor recessed 2 m. Colours: balcony
 * fronts the hotel pink #ebb2a5 (1.1 m tall), slab edges, end walls,
 * the piers between every fourth bay and the roof canopy (1 m overhang)
 * white #f1eee8 (moore's photo). Rounded balcony ends are drawn square.
 * Doubts: the mauka face's balconies are drawn like the sea face's (one
 * distant photo); the cores are plain white boxes.
 */
import type { V3 } from './mesh'
import { type XY, cap, walls } from './chi-aon-center'
import { face, mats, write, type M } from './hnl-royal-hawaiian-hotel'

const T_ID = 'hnl-royal-hawaiian-mailani-tower'
const T_ANCHOR: [number, number] = [21.2771594, -157.8282479]
const T_BEARING = 41.0

function buildTower(det: boolean): M {
  const m = mats()
  const deg = Math.PI / 180
  const cn: XY = [13.3, -46.0], Rn = 59.0, cs: XY = [10.5, -44.6], Rs = 39.2
  const th = (t: number) => [(76.8 + t * (137.5 - 76.8)) * deg, (68.5 + t * (136.9 - 68.5)) * deg]
  /** A point at t (0 = Diamond Head end, 1 = Ewa end), u (0 = sea face, 1 = mauka face), inset d from that face. */
  const at = (t: number, u: number, d = 0): XY => {
    const [an, as] = th(t)
    const pn: XY = [cn[0] + (Rn - d) * Math.cos(an), cn[1] + (Rn - d) * Math.sin(an)]
    const ps: XY = [cs[0] + (Rs + d) * Math.cos(as), cs[1] + (Rs + d) * Math.sin(as)]
    return [ps[0] + (pn[0] - ps[0]) * u, ps[1] + (pn[1] - ps[1]) * u]
  }
  const v = (p: XY, z: number): V3 => [p[0], p[1], z]
  const n = det ? 20 : 12
  const H = 47.5, G = 4.6, FL = 2.6, BD = 1.6
  const TOPF = 49.8, ROOF = 48.6
  const outN = (a: XY, b: XY, sg: number): V3 => { const dx = b[0] - a[0], dy = b[1] - a[1]; return [sg * dy, -sg * dx, 0] }
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n
    // the two long faces: sea (u = 0, runs t0 -> t1 is Diamond Head -> Ewa, i.e. right to left seen from the sea)
    for (const [u, sg] of [[0, 1], [1, -1]] as const) {
      const w0 = at(t0, u, BD * (u === 0 ? 1 : 1)), w1 = at(t1, u, BD)
      const e0 = at(t0, u, 0), e1 = at(t1, u, 0)
      const nrm = outN(w0, w1, u === 0 ? -1 : 1)
      const nn = Math.hypot(nrm[0], nrm[1]); const nu: V3 = [nrm[0] / nn, nrm[1] / nn, 0]
      const off = (p: XY, o: number): XY => [p[0] + nu[0] * o, p[1] + nu[1] * o]
      // ground floor: recessed glass
      const g0 = at(t0, u, BD + 2.0), g1 = at(t1, u, BD + 2.0)
      face(m.win, [v(g0, 0), v(g1, 0), v(g1, G - 0.3), v(g0, G - 0.3)], nu)
      face(m.trim, [v(g0, G - 0.3), v(g1, G - 0.3), v(g1, G), v(g0, G)], nu)
      face(m.trim, [v(g0, G), v(g1, G), v(e1, G), v(e0, G)], [0, 0, -1])
      // the wall behind the balconies: glass doors, with white floor lines
      face(m.win, [v(w0, G), v(w1, G), v(w1, H), v(w0, H)], nu)
      void sg
      // balconies: a slab and a pink balustrade front on every floor
      for (let k = 0; k < 17; k++) {
        const z = G + k * FL
        const a0 = off(e0, 0), a1 = off(e1, 0)
        face(m.trim, [v(a0, z), v(a1, z), v(a1, z + 0.3), v(a0, z + 0.3)], nu)
        face(m.trim, [v(w0, z + 0.3), v(w1, z + 0.3), v(a1, z + 0.3), v(a0, z + 0.3)], [0, 0, 1])
        face(m.trim, [v(a0, z), v(a1, z), v(w1, z), v(w0, z)], [0, 0, -1])
        face(m.pink, [v(off(e0, 0.02), z + 0.3), v(off(e1, 0.02), z + 0.3), v(off(e1, 0.02), z + 1.4), v(off(e0, 0.02), z + 1.4)], nu)
        if (det) {
          face(m.pink, [v(off(e1, -0.12), z + 0.3), v(off(e0, -0.12), z + 0.3), v(off(e0, -0.12), z + 1.4), v(off(e1, -0.12), z + 1.4)], [-nu[0], -nu[1], 0])
          face(m.trim, [v(off(e0, 0.02), z + 1.4), v(off(e1, 0.02), z + 1.4), v(off(e1, -0.12), z + 1.4), v(off(e0, -0.12), z + 1.4)], [0, 0, 1])
        }
      }
      // white piers between the balcony bays (every fourth bay in the photos)
      if (i % (n / 4) === 0 && i > 0) {
        const pw = 0.35
        const c0 = at(t0, u, 0), c1 = at(t0, u, BD)
        const tv: XY = [e1[0] - e0[0], e1[1] - e0[1]]; const tl = Math.hypot(tv[0], tv[1]); const tu: XY = [tv[0] / tl * pw, tv[1] / tl * pw]
        const q = (p: XY, k: number, o: number): XY => [p[0] + tu[0] * k + nu[0] * o, p[1] + tu[1] * k + nu[1] * o]
        face(m.trim, [v(q(c0, -1, 0.1), G), v(q(c0, 1, 0.1), G), v(q(c0, 1, 0.1), H), v(q(c0, -1, 0.1), H)], nu)
        face(m.trim, [v(q(c1, -1, 0), G), v(q(c0, -1, 0.1), G), v(q(c0, -1, 0.1), H), v(q(c1, -1, 0), H)], [-tu[0], -tu[1], 0])
        face(m.trim, [v(q(c0, 1, 0.1), G), v(q(c1, 1, 0), G), v(q(c1, 1, 0), H), v(q(c0, 1, 0.1), H)], [tu[0], tu[1], 0])
      }
      // the thin white roof canopy, overhanging the balconies
      const f0 = off(e0, 1.0), f1 = off(e1, 1.0)
      face(m.trim, [v(f0, H), v(f1, H), v(f1, TOPF), v(f0, TOPF)], nu)
      face(m.trim, [v(f0, H), v(f1, H), v(w1, H), v(w0, H)], [0, 0, -1])
      face(m.trim, [v(f0, TOPF), v(f1, TOPF), v(at(t1, u, 0.4), TOPF), v(at(t0, u, 0.4), TOPF)], [0, 0, 1])
      face(m.trim, [v(at(t1, u, 0.4), ROOF), v(at(t0, u, 0.4), ROOF), v(at(t0, u, 0.4), TOPF), v(at(t1, u, 0.4), TOPF)], [-nu[0], -nu[1], 0])
    }
    // roof between the fascias
    face(m.roof, [v(at(t0, 0, 0.4), ROOF), v(at(t1, 0, 0.4), ROOF), v(at(t1, 1, 0.4), ROOF), v(at(t0, 1, 0.4), ROOF)], [0, 0, 1])
  }
  // end walls: white, with a slot of windows down the middle
  for (const [t, sg] of [[0, 1], [1, -1]] as const) {
    const a = at(t, 0, 0), b = at(t, 1, 0), ai = at(t, 0, BD), bi = at(t, 1, BD)
    const nu: V3 = (() => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [sg * dy / l, -sg * dx / l, 0] })()
    face(m.trim, [v(ai, 0), v(bi, 0), v(bi, H), v(ai, H)], nu)
    face(m.trim, [v(a, H), v(b, H), v(b, TOPF), v(a, TOPF)], nu)
    face(m.trim, [v(a, TOPF), v(b, TOPF), v(at(t, 1, 0.4), TOPF), v(at(t, 0, 0.4), TOPF)], [0, 0, 1])
    const mid = (p: XY, q: XY, k: number): XY => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]
    const s0 = mid(ai, bi, 0.42), s1 = mid(ai, bi, 0.58)
    const step = det ? 1 : 2
    for (let k = 0; k < 17; k += step) {
      const z0 = G + k * FL + 0.9, z1 = G + Math.min(17, k + step) * FL - 0.3
      face(m.win, [v([s0[0] + nu[0] * 0.05, s0[1] + nu[1] * 0.05], z0), v([s1[0] + nu[0] * 0.05, s1[1] + nu[1] * 0.05], z0), v([s1[0] + nu[0] * 0.05, s1[1] + nu[1] * 0.05], z1), v([s0[0] + nu[0] * 0.05, s0[1] + nu[1] * 0.05], z1)], nu)
    }
  }
  // the service cores
  for (const [t0, t1, u0, top] of [[0.62, 0.86, 0.45, 54.2], [0.0, 0.16, 0.45, 53.6]] as const) {
    const ring: XY[] = [at(t0, u0, 0.4), at(t1, u0, 0.4), at(t1, 1, 0.4), at(t0, 1, 0.4)]
    const r = ((ring[1][0] - ring[0][0]) * (ring[2][1] - ring[0][1]) - (ring[1][1] - ring[0][1]) * (ring[2][0] - ring[0][0])) > 0 ? ring : ring.slice().reverse()
    walls(m.trim, r, ROOF, top)
    cap(m.roof, r, top)
  }
  return m
}

// ---- write ----------------------------------------------------------------------

if (import.meta.main) {
  for (const det of [false, true]) write(T_ID, 'Mailani Tower, Royal Hawaiian', T_ANCHOR, T_BEARING, buildTower(det), det, 54.4, undefined, 0xf1eee8)
}
