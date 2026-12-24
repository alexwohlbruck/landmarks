/**
 * Mountain Rafting: Canyon, the outlook and weirs of the river rapids of
 * Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-mountain-rafting-canyon.ts
 * Writes models/heidepark-mountain-rafting-canyon.glb and
 * models/heidepark-mountain-rafting-canyon.detail.glb. The ride's station
 * group, 100 m east, is heidepark-mountain-rafting, whose helpers this uses.
 *
 * The timber ramp that winds round to a roofed outlook and on over the
 * river, and the two overflowing weirs under it that the rafts run between.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at the anchor. y = 0 is 69.5 m NHN, the lakes.
 *
 * Sources
 * - OpenStreetMap (ODbL): channel way/28393493, ramp way/28393491, outlook
 *   way/1211292058.
 * - LGLN (2017), DOM1 and DGM1, flown 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : the outlook's roof, deck and
 *   weir heights, and the ground.
 * - LGLN (2026), DOP20 aerial of 2026-05-02, and the one of 2024-09-06, CC BY
 *   4.0: the ramp's line, the weirs, and that all of it still stands.
 *
 * Photos (Wikimedia Commons), all evidence
 * - "Heide Park Resort , Soltau. - panoramio (40).jpg", "(41)", "(42)",
 *   "(57)", "(58)", Sami The Jaguar, CC BY 3.0, 26 June 2011: from the tower
 *   in the north.
 * - "Rapid River, Heide-Park, Soltau.jpg" and "Rapid River, Heide-Park.jpg",
 *   Pieter Kuiper, CC0, 2011: ramp, outlook and weirs from above; the
 *   curtains of water from a raft.
 * - "Mountain Rafting Heide-Park.jpg", Mxdot97, CC BY-SA 3.0, 2005: the ramp.
 *
 * Measured: roof, decks and weirs in plan and height.
 * Estimated: the number and place of the trestles; the rock's facets.
 * Left out: the river, lakes, rafts, boulders, planting. Stand apart: the
 * shelter way/129220889, which a paved path parts from the ramp, and the
 * north-west weir.
 */
import type { V3 } from './mesh'
import { mul, poly, slab, tube } from './heidepark-krake'
import { gable } from './heidepark-wildwasserbahn'
import { bridge, frame, post, rail, rock, save, stations, weir, type Parts } from './heidepark-mountain-rafting'

function outlook(P: Parts, fine: boolean) {
  const f = frame([-7.6, -195.6], [0.74, -0.67]), L = 4.9, W = 2.35, z = 72.5, OUT = -0.6
  /** Square a run's end to the outlook's edge. */
  const square = (st: ReturnType<typeof stations>, i: number) => { st[i].t = [f.u[0], f.u[1]]; st[i].n = [f.v[0], f.v[1]]; return st }
  // The ramp, off the paved path (its first 10 m lie on the bank), round to the roof, then straight over the river.
  const ramp: V3[] = [[17, -187.6, 72.6], [12.5, -185.4, 72.55], [8.6, -182.4, 72.5], [5.2, -179.4, 72.5], [1.6, -177.3, 72.5], [-3, -176.6, 72.5], [-7.4, -177.9, 72.5], [-10.8, -180.9, 72.5], [-12.5, -184.8, 72.5], [-12.7, -188.4, 72.5], [-12.4, -191, 72.5], f.q(-L, 0, 72.5)]
  const rs = stations(ramp, fine ? 2 : 4); bridge(P, square(rs, rs.length - 1), 2.7, fine, { base: 69.4, bay: 6, lamps: true, from: 10 })
  const straight: V3[] = [f.q(L, OUT, 72.5), [-0.6, -202.7, 72.5], [3.6, -206.9, 72.5], [8, -211.6, 72.5], [10.4, -215.4, 72.5]]
  bridge(P, square(stations(straight, fine ? 2 : 6), 0), 2.6, fine, { base: 69.4, bay: 5.5, lamps: true, to: fine ? 3 : 1 })
  // The roofed outlook: a wider deck, posts with braces, a plain gabled roof.
  slab(P.timber, f.q(0, 0, z - 0.225), mul(f.u, L), mul(f.v, W), [0, 0, 0.225], 'D'); poly(P.deck, [f.q(-L, -W, z), f.q(L, -W, z), f.q(L, W, z), f.q(-L, W, z)], [0, 0, 1])
  // The ends' railings, from the corner posts to those of the ramp and the bridge.
  for (const [u, c, h] of [[-L + 0.1, 0, 1.27], [L - 0.1, OUT, 1.22]]) for (const s of [1, -1]) rail(P, [f.q(u, s * W, z), f.q(u, c + s * h, z)], fine, true)
  gable(P.shingle, f.q(-5.5, 0, 76.55), f.q(5.5, 0, 76.55), [{ h: 3.05, dz: 1.3 }, { h: 3.05, dz: 1.3 }], 0.18, P.timber)
  for (const s of [1, -1]) {
    rail(P, [f.q(-L + 0.1, s * W, z), f.q(L - 0.1, s * W, z)], fine, true)
    for (const u of fine ? [-4.7, -1.6, 1.6, 4.7] : [-4.7, 0, 4.7]) { post(P, f, u, s * W, z - 0.4, 75.5); if (fine) for (const e of [1, -1]) if (Math.abs(u + e * 0.8) < 5) tube(P.timber, [f.q(u, s * W, 74.7), f.q(u + e * 0.8, s * W, 75.45)], [0.07, 0.07], 4) }
    for (const u of [-3.8, 0, 3.8]) { tube(P.timber, [f.q(u, 0, 69.4), f.q(u, s * W * 0.9, z - 0.35)], [0.15, 0.15], fine ? 5 : 3) }
  }
  if (fine) for (const u of [-4.7, -1.6, 1.6, 4.7]) slab(P.timber, f.q(u, 0, 75.45), mul(f.u, 0.1), mul(f.v, W), [0, 0, 0.1], 'bB')
}

function canyon(P: Parts, fine: boolean) {
  const T = 72.9
  weir(P, [[-16.2, -199, T], [-17.4, -204, T], [-17.4, -209, T], [-15.8, -215, T], [-14.2, -220, T], [-12.8, -225, T], [-11, -231, T]], 3.5, 69.2, [1, -1], fine, 0, 3)
  weir(P, [[-7.2, -202.5, T], [-7.9, -207, T], [-6.7, -212, T], [-5.1, -217, T], [-3.6, -221, T], [-2.5, -226, T], [-2.5, -231, T]], 3.5, 69.2, [1], fine, null, 7)
  // Rock along the east weir's river side, and at the ends of both.
  rock(P, [[-8.4, -201.6, 73.7], [-9.2, -206, 73.9], [-8.3, -211, 74], [-6.8, -215.6, 73.8], [-5.1, -220, 73.9], [-4, -225, 74.1], [-3.8, -231.5, 73.9]], 0.75, [72.7, 72.7], fine, 11)
  rock(P, [[-18.7, -198.6, 73.5], [-16.6, -197.6, 74.2], [-14.4, -198.2, 73.6]], 1.7, [69.2, 69.2], fine, 21)
  rock(P, [[-13.4, -231.2, 73.2], [-11, -232, 73.9], [-8.8, -231.6, 73.3]], 1.1, [69.2, 69.2], fine, 31)
  rock(P, [[-5, -232.4, 73.8], [-2.6, -232.4, 74.1], [-0.4, -231, 73.2]], 1.6, [69.2, 69.2], fine, 41)
  rock(P, [[-8.6, -200.6, 73.4], [-6, -201, 74], [-4.6, -203, 73.4]], 1.3, [69.2, 69.2], fine, 51)
  // The walls that hold the river above lake level on its way in.
  for (const c of [[[-9.4, -232.5, 71], [-10, -236, 71], [-12.6, -239.8, 71], [-16.6, -242.6, 71], [-22, -243.8, 71]], [[-3.8, -232.6, 71], [-4.6, -236.6, 71], [-7, -241, 71], [-11, -245.4, 71], [-15, -247.4, 71]]] as V3[][]) weir(P, c, 0.45, 69.2, [], fine, null, 1)
}

if (import.meta.main) for (const fine of [false, true]) save({ id: 'heidepark-mountain-rafting-canyon', name: 'Mountain Rafting: Canyon', anchor: [-4, -210], parts: [outlook, canyon] }, fine)
