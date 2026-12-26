/**
 * Dämonen Gruft, Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-daemonen-gruft.ts
 * Writes models/heidepark-daemonen-gruft.glb and its .detail.glb.
 *
 * The round half-timbered house between the lift and the corkscrew of Flug
 * der Dämonen: twelve steep gables set in a ring like a star, slate with
 * swept eaves, round an octagonal brick and timber tower with a pointed
 * roof. OSM's node "Dämonen Gruft" (a walk-through) stands in it. It is a
 * freestanding building no track passes over, so it is a model of its own
 * and not part of heidepark-flug-der-daemonen.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at the middle of the tower. Height 0 is
 * 72.2 m NHN, the ground at the south-east; the north side stands in a bank
 * up to 78.9 m, level with its eaves.
 *
 * Sources
 * - OpenStreetMap (ODbL): way/129220886, the outline.
 * - LGLN (2017), DOM1 and DGM1, 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : the twelve ridges' bearings
 *   and their level (81.5 m NHN), valleys, tower and its roof, the wall.
 * - LGLN (2026), DOP20 aerial, 2026-05-02, CC BY 4.0: the star of ridges.
 * - "Flug der Dämonen (28380547421).jpg", Martin Lewison, CC BY-SA 2.0, 2016,
 *   Wikimedia Commons: gable framing, twin arched windows, brick, slate,
 *   ridge tiles, tower, rubble wall. The only photo of it, from the south.
 *
 * Estimated: the framing of the gables that no photo shows (all like the
 * photographed one), the finial.
 * Left out: the ride's notice board on the wall, the lamp, trees.
 */
import { add, mul, poly, slab, toLonLat, tube, unit, type P2 } from './heidepark-krake'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'

const SLATE = finish('gruft-slate', 0x5b6265), TIMBER = finish('gruft-timber', 0x544a45), BRICK = finish('gruft-brick', 0x8c6356), STONE = finish('rubble-stone', 0xa39d90), WINDOW = finish('window-lead', 0x8b979c)
/** Middle of the tower in the park frame, and the datum in m NHN. */
const C: P2 = [76.9, 196.6], D = 72.2
/** Bearings of the ridges, degrees anticlockwise from east, read off the height model. */
const RIDGES = [23, 54, 85, 117, 147, 177, 206, 234, 262, 290, 318, 350]
const pol = (r: number, a: number, z: number): V3 => [Math.cos(a) * r, Math.sin(a) * r, z - D]
const rad = (d: number) => (d * Math.PI) / 180

/** A thin board, seen from both sides. */
const both = (p: Part, q: V3[], o: V3) => { poly(p, q, o); poly(p, q, mul(o, -1)) }

function build(fine: boolean) {
  const P = { slate: new Part(), timber: new Part(), brick: new Part(), stone: new Part(), window: new Part() }
  const n = RIDGES.length, valley = RIDGES.map((a, i) => rad((a + RIDGES[(i + 1) % n] + (i === n - 1 ? 360 : 0)) / 2))
  const RIDGE = 81.5, EAVE = 78.5, END = 12.7
  RIDGES.forEach((deg, i) => {
    const a = rad(deg), out: V3 = [Math.cos(a), Math.sin(a), 0], left: V3 = [-out[1], out[0], 0]
    const v0 = valley[(i + n - 1) % n], v1 = valley[i]
    const inner = pol(4.0, a, RIDGE + 0.35), tip = pol(END, a, RIDGE)
    for (const [v, sg] of [[v0, -1], [v1, 1]] as [number, number][]) {
      const lo = pol(12.15, v, EAVE), hub = pol(4.3, v, RIDGE - 0.1), e = add(lo, mul(out, END - (lo[0] * out[0] + lo[1] * out[1]))), half = Math.abs(e[0] * left[0] + e[1] * left[1])
      // Swept eaves: steep under the ridge, flatter at the foot.
      const mid = add(pol(END, a, RIDGE - 1.95), mul(left, sg * half * 0.5)), up = add([0, 0, 1], mul(left, sg * 0.8))
      poly(P.slate, [inner, tip, mid], up); poly(P.slate, [inner, mid, hub], up)
      poly(P.slate, [hub, mid, e], up); poly(P.slate, [hub, e, lo], up)
      // Verge boards, and the soffit behind them.
      const dn: V3 = [0, 0, -0.32]
      for (const [p, q] of [[tip, mid], [mid, e]]) { both(P.timber, [p, q, add(q, dn), add(p, dn)], out); both(P.slate, [add(p, dn), add(q, dn), add(add(q, dn), mul(out, -0.9)), add(add(p, dn), mul(out, -0.9))], [0, 0, -1]) }
      if (fine) tube(P.slate, [add(tip, [0, 0, 0.05]), add(mid, [0, 0, 0.05]), add(e, [0, 0, 0.05])], [0.17, 0.17, 0.17], 5, 'both')
      // Gable wall: brick over a slate-hung foot.
      const w = (p: V3, k = 1): V3 => add(add([p[0], p[1], p[2]], mul(out, -0.75)), mul(left, -sg * (1 - k) * half))
      const base = (p: V3): V3 => [p[0], p[1], 0], c0 = w(pol(END, a, RIDGE - 0.3)), m0 = w(add(mid, dn)), e0 = w(add(e, dn), 0.94), foot = pol(END - 0.75, a, EAVE - 0.3)
      poly(P.brick, [c0, m0, e0, foot], out)
      poly(P.slate, [foot, e0, base(e0), base(foot)], out)
      const wr = mul([Math.cos(v), Math.sin(v), 0], 11.3), side: V3 = [wr[0], wr[1], e0[2]]
      poly(P.slate, [e0, side, base(side), base(e0)], mul(left, sg))
    }
    if (fine) tube(P.slate, [add(inner, [0, 0, 0.06]), add(tip, [0, 0, 0.06])], [0.17, 0.17], 5, true)
    // Framing and the pair of arched windows.
    const F = (u: number, z: number, d = 0.06): V3 => add(add(pol(END - 0.75, a, z), mul(left, u)), mul(out, d))
    const bar = (u0: number, z0: number, u1: number, z1: number, w = 0.11) => { const p = F(u0, z0), q = F(u1, z1), t = sub(q, p), k = mul(t, 0.5); slab(P.timber, mul(add(p, q), 0.5), k, mul(cross(unit(t), out), w), mul(out, 0.07), fine ? '' : 'd') }
    bar(-2.75, EAVE - 0.2, 2.75, EAVE - 0.2, 0.15)
    for (const u of [-1.15, 1.15]) bar(u, EAVE - 0.2, u, 79.85)
    bar(-1.2, 79.8, 1.2, 79.8)
    if (fine) { bar(0, EAVE - 0.2, 0, 81.1); bar(-1.9, EAVE - 0.2, -1.9, 79.0, 0.08); bar(1.9, EAVE - 0.2, 1.9, 79.0, 0.08); bar(-0.75, 79.85, 0, 80.9, 0.08); bar(0.75, 79.85, 0, 80.9, 0.08); bar(-1.8, 79.05, -1.15, 79.05, 0.08); bar(1.8, 79.05, 1.15, 79.05, 0.08) }
    for (const u of [-0.55, 0.55]) {
      const m = fine ? 6 : 3, q: V3[] = [F(u - 0.4, 78.6, 0.105), F(u + 0.4, 78.6, 0.105)]
      for (let k = 0; k <= m; k++) q.push(F(u + 0.4 * Math.cos((k / m) * Math.PI), 79.3 + 0.38 * Math.sin((k / m) * Math.PI), 0.105))
      poly(P.window, q, out)
      if (fine) { bar(u, 78.6, u, 79.65, 0.035); bar(u - 0.38, 79.05, u + 0.38, 79.05, 0.035) }
    }
  })
  // Close the valley between each pair of verges.
  RIDGES.forEach((deg, i) => {
    const v = valley[i], lo = pol(12.15, v, EAVE), end = (d: number) => { const o: V3 = [Math.cos(rad(d)), Math.sin(rad(d)), 0]; return add(lo, mul(o, END - (lo[0] * o[0] + lo[1] * o[1]))) }
    both(P.slate, [lo, end(deg), end(RIDGES[(i + 1) % n])], [0, 0, 1])
    // The wall head runs on round the corner, up into the soffit, so no light shows past the post.
    const o: V3 = [Math.cos(v), Math.sin(v), 0], side: V3 = [-o[1], o[0], 0], dn: V3 = [0, 0, -0.3]
    tube(P.slate, [pol(12, v, EAVE - 0.9), pol(12, v, EAVE - 0.02)], [0.42, 0.42], 6, true)
    const e0 = add(end(deg), dn), e1 = add(end(RIDGES[(i + 1) % n]), dn), h0 = add(pol(11.75, v, EAVE), mul(side, -1.5)), h1 = add(pol(11.75, v, EAVE), mul(side, 1.5))
    both(P.slate, [e0, add(lo, dn), e1, add(h1, dn), add(h0, dn)], [0, 0, -1])
    both(P.slate, [add(h0, [0, 0, -0.75]), add(h1, [0, 0, -0.75]), add(h1, [0, 0, 0.25]), add(h0, [0, 0, 0.25])], o)
  })
  // The slate skirt between the gables and the tower.
  for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * Math.PI, b = ((i + 1) / 24) * 2 * Math.PI; poly(P.slate, [pol(5.2, a, 81.3), pol(5.2, b, 81.3), pol(3.4, b, 82.5), pol(3.4, a, 82.5)], [Math.cos(a), Math.sin(a), 1]) }
  // Tower: eight sides of brick panels in timber, windows, and the pointed roof.
  const A = (i: number) => ((i + 0.5) / 8) * 2 * Math.PI, R = 3.75, z0 = 81.7, z1 = 84.5
  for (let i = 0; i < 8; i++) {
    const a = pol(R, A(i), 0), b = pol(R, A(i + 1), 0), t = unit(sub(b, a)), o: V3 = [t[1], -t[0], 0], L = Math.hypot(...sub(b, a)), at = (u: number, z: number, d = 0): V3 => add(add([a[0], a[1], z - D], mul(t, u)), mul(o, d))
    poly(P.brick, [at(0, z0), at(L, z0), at(L, z1), at(0, z1)], o)
    slab(P.timber, at(0, (z0 + z1) / 2), [0.17, 0, 0], [0, 0.17, 0], [0, 0, (z1 - z0) / 2], 'dD')
    for (const z of fine ? [82.55, 83.05, 84.25] : [82.6, 84.25]) slab(P.timber, at(L / 2, z, 0.02), mul(t, L / 2), mul(o, 0.07), [0, 0, 0.11])
    if (fine) for (const u of [L * 0.25, L * 0.75]) slab(P.timber, at(u, 83.4, 0.02), mul(t, 0.09), mul(o, 0.07), [0, 0, 0.85])
    const m = fine ? 6 : 3, q: V3[] = [at(L / 2 - 0.45, 83.1, 0.07), at(L / 2 + 0.45, 83.1, 0.07)]
    for (let k = 0; k <= m; k++) q.push(at(L / 2 + 0.45 * Math.cos((k / m) * Math.PI), 83.6 + 0.4 * Math.sin((k / m) * Math.PI), 0.07))
    poly(P.window, q, o)
    if (fine) { slab(P.timber, at(L / 2, 83.55, 0.1), mul(t, 0.035), mul(o, 0.04), [0, 0, 0.42]); slab(P.timber, at(L / 2, 83.5, 0.1), mul(t, 0.45), mul(o, 0.04), [0, 0, 0.035]) }
    const prof: P2[] = [[4.75, 84.2], [3.7, 85.25], [0.12, 89.9]], n0: V3 = add(mul(o, 1), [0, 0, 0.8])
    for (let j = 0; j < 2; j++) poly(P.slate, [pol(prof[j][0], A(i), prof[j][1]), pol(prof[j][0], A(i + 1), prof[j][1]), pol(prof[j + 1][0], A(i + 1), prof[j + 1][1]), pol(prof[j + 1][0], A(i), prof[j + 1][1])], n0)
    poly(P.timber, [pol(4.75, A(i), 84.2), pol(4.75, A(i + 1), 84.2), pol(4.75, A(i + 1), 83.95), pol(4.75, A(i), 83.95)], o)
    poly(P.timber, [pol(4.75, A(i), 83.95), pol(4.75, A(i + 1), 83.95), pol(R, A(i + 1), 83.95), pol(R, A(i), 83.95)], [0, 0, -1])
    if (fine) tube(P.slate, prof.map(([r, z]) => pol(r, A(i), z + 0.05)), [0.17, 0.17, 0.1], 5, 'both')
  }
  tube(P.slate, [[0, 0, 89.7 - D], [0, 0, 90.3 - D]], [0.2, 0.02], 5)
  // The rubble wall round the south side, with its coping.
  const N = fine ? 26 : 14, a0 = rad(205), a1 = rad(353)
  for (let i = 0; i < N; i++) {
    const a = a0 + ((a1 - a0) * i) / N, b = a0 + ((a1 - a0) * (i + 1)) / N, zt = 76.3, o: V3 = [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0]
    poly(P.stone, [pol(14.3, a, D), pol(14.3, b, D), pol(14.3, b, zt), pol(14.3, a, zt)], o); poly(P.stone, [pol(13.8, a, D), pol(13.8, b, D), pol(13.8, b, zt), pol(13.8, a, zt)], mul(o, -1))
    const q = (r: number, x: number, z: number) => pol(r, x, z)
    poly(P.slate, [q(14.45, a, zt + 0.15), q(14.45, b, zt + 0.15), q(13.65, b, zt + 0.15), q(13.65, a, zt + 0.15)], [0, 0, 1]); poly(P.slate, [q(14.45, a, zt), q(14.45, b, zt), q(14.45, b, zt + 0.15), q(14.45, a, zt + 0.15)], o); poly(P.slate, [q(13.65, a, zt), q(13.65, b, zt), q(13.65, b, zt + 0.15), q(13.65, a, zt + 0.15)], mul(o, -1))
  }
  // The coping's underside and ends.
  for (let i = 0; i < N; i++) { const a = a0 + ((a1 - a0) * i) / N, b = a0 + ((a1 - a0) * (i + 1)) / N; poly(P.slate, [pol(14.45, a, 76.3), pol(14.45, b, 76.3), pol(13.65, b, 76.3), pol(13.65, a, 76.3)], [0, 0, -1]) }
  for (const a of [a0, a1]) poly(P.slate, [pol(13.65, a, 76.3), pol(14.45, a, 76.3), pol(14.45, a, 76.45), pol(13.65, a, 76.45)], a === a0 ? [Math.sin(a), -Math.cos(a), 0] : [-Math.sin(a), Math.cos(a), 0])
  for (const a of [a0, a1]) poly(P.stone, [pol(13.8, a, D), pol(14.3, a, D), pol(14.3, a, 76.3), pol(13.8, a, 76.3)], a === a0 ? [Math.sin(a), -Math.cos(a), 0] : [-Math.sin(a), Math.cos(a), 0])
  return P
}

for (const fine of [false, true]) {
  const P = build(fine), M: [Part, Swatch][] = [[P.slate, SLATE], [P.timber, TIMBER], [P.brick, BRICK], [P.stone, STONE], [P.window, WINDOW]]
  const out = new URL(`../models/heidepark-daemonen-gruft${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, writeGlb('Dämonen Gruft', M.map(([part, material]) => ({ part, material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 18.1 }))
}
console.log('anchor', toLonLat(C).map((v) => v.toFixed(7)).join(', '))
