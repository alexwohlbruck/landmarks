/**
 * Piratenarena, Heide Park, Soltau: procedural, CC0-1.0.
 * bun generators/heidepark-piratenarena.ts
 * Writes models/heidepark-piratenarena.glb and its .detail.glb.
 *
 * The open-air arena of the park's pirate shows, before that its sea lion and
 * alligator arena: a fan of fourteen seat rows inside a brick rim, a wooden
 * stage, a tavern set under pantiles with a gallery and a lower tavern roof,
 * a pirate ship run aground at its side, a steel mast with crow's nest and
 * cage, the backstage hall behind, and two shingled pavilions against that
 * hall. All of it touches, so it is one model. There is no tent or other
 * roof over the seats.
 *
 * Seats: the 2026 and 2024 aerials, unrolled round the fan's centre, both
 * show fourteen rows 0.855 m apart, from 11.35 m to 22.5 m out, and aisles
 * at 84, 125 and 167 degrees (anticlockwise from east). The detail model has
 * those rows as benches; the low model pairs them into seven steps.
 *
 * Frame: x east, y north, z up, metres; bearing 0; park frame about
 * 53.0244 N, 9.8785 E; origin at ANCHOR; height 0 is 75.4 m NHN, just under
 * the stage. The set is drawn in its own frame: u along its front towards the
 * north-east, v towards the audience, from the west corner of
 * way/129229958, and heights in m NHN.
 *
 * Sources
 * - OpenStreetMap (ODbL): backstage way/129229958, seats way/1191781143.
 * - LGLN (2017), DOM1 and DGM1, 2017-03-22, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com : every roof, the stage, the
 *   ship's deck, cabin and mast, both masts' tops, the slope of the seats.
 * - LGLN (2026 and 2024), DOP20 aerials, CC BY 4.0: all parts still there in
 *   May 2026, roof outlines, the backstage roof's pale grey.
 * - "Heide Park Resort , Soltau. - panoramio (3).jpg" and "(82).jpg", Sami The
 *   Jaguar, CC BY 3.0, June 2011: the whole front, ship, masts, pavilions.
 * - de.wikipedia.org, "Heide Park Resort": shows and former uses. It lists
 *   other shows in the arena for 2026, but no pirate show.
 *
 * Measured: plan and heights of roofs, stage and masts. Estimated: window and
 * post places, the ship's hull below deck, the pavilions' lower parts, the
 * backstage hall's walls, which no photo shows.
 * Stage and seats are drawn about 0.5 m too high, so the map's coarser ground
 * does not cover them.
 * Doubts: set dressing is from 2011 and may have changed; the north-east
 * pavilion is half under trees, its size is from 2017 heights.
 * The rows' ends, by the ship and past 80 degrees, lie under trees or in shade:
 * they follow OSM and even spacing, and a fourth aisle there would be missed.
 * The block of blue chairs of 2011 is not to be seen in 2026.
 * Left out: single chairs, chain posts, barrels, puppets, nets, the cannon, plants.
 */
import { add, mul, poly, slab, toLonLat, tube, unit, type P2 } from './heidepark-krake'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'

const D = 75.4, O: P2 = [-148.7, 33.8], E: V3 = [0.8054, 0.5927, 0], N: V3 = [-0.5927, 0.8054, 0]
const ANCHOR: P2 = [O[0] + E[0] * 12 - N[0] * 3, O[1] + E[1] * 12 - N[1] * 3]
const L = (u: number, v: number, z: number): V3 => [O[0] + E[0] * u + N[0] * v - ANCHOR[0], O[1] + E[1] * u + N[1] * v - ANCHOR[1], z - D]
const dir = (u: number, v: number, z = 0): V3 => [E[0] * u + N[0] * v, E[1] * u + N[1] * v, z]
const TILE = finish('pantile-red', 0xb8745a), PLASTER = finish('aged-plaster', 0xc3b99f), PLANK = finish('weathered-plank', 0x8c7c67), DARK = finish('dark-shingle', 0x5d534b), RED = finish('ship-red', 0x8c463b), WINDOW = finish('window-dark', 0x5a636b)
const GROUND = 75.4, STAGE = 76.3

function build(fine: boolean) {
  const P = { tile: new Part(), plaster: new Part(), plank: new Part(), dark: new Part(), red: new Part(), window: new Part() }
  /** An upright or level box in the set's frame. */
  const box = (p: Part, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, skip = '') => slab(p, L((u0 + u1) / 2, (v0 + v1) / 2, (z0 + z1) / 2), mul(E, (u1 - u0) / 2), mul(N, (v1 - v0) / 2), [0, 0, (z1 - z0) / 2], skip)
  const post = (p: Part, u: number, v: number, z0: number, z1: number, r = 0.11) => box(p, u - r, u + r, v - r, v + r, z0, z1)
  /** A sloping roof slab: back edge (v0, z0) to front edge (v1, z1), with a pale fascia. */
  const roof = (p: Part, edge: Part, u0: number, u1: number, v0: number, z0: number, v1: number, z1: number, t = 0.2) => {
    const q = [L(u0, v0, z0), L(u1, v0, z0), L(u1, v1, z1), L(u0, v1, z1)], T: V3 = [0, 0, -t]
    poly(p, q, [0, 0, 1]); poly(edge, q.map((x) => add(x, T)), [0, 0, -1])
    const o = [mul(N, -1), E, N, mul(E, -1)]
    q.forEach((a, i) => { const b = q[(i + 1) % 4]; poly(edge, [a, b, add(b, T), add(a, T)], o[i]) })
    // Pantile rolls.
    if (fine && p === P.tile) for (let u = u0 + 0.2; u < u1; u += 0.36) { const a = L(u, v0 - 0.03, z0 + 0.02), b = L(u, v1 + 0.03, z1 + 0.02); slab(p, mul(add(a, b), 0.5), mul(sub(b, a), 0.5), mul(E, 0.08), [0, 0, 0.06], 'd') }
  }

  // ---- stage: a round apron cut off along the set
  {
    const c: P2 = [13.17, 3.22], r = 9.4, n = fine ? 40 : 20, a0 = -0.42, a1 = Math.PI + 0.42, top: V3[] = [], pt = (i: number, z: number) => { const a = a0 + ((a1 - a0) * i) / n; return L(c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z) }
    for (let i = 0; i <= n; i++) top.push(pt(i, STAGE))
    poly(P.plank, top, [0, 0, 1])
    for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * (i + 0.5)) / n; poly(P.plaster, [pt(i, GROUND), pt(i + 1, GROUND), pt(i + 1, STAGE), pt(i, STAGE)], dir(Math.cos(a), Math.sin(a))) }
    if (fine) for (let v = 3.2; v < 12.4; v += 0.75) { const h = Math.sqrt(Math.max(0, r * r - (v - c[1]) ** 2)) - 0.1; if (h > 0.6) box(P.plaster, c[0] - h, c[0] + h, v - 0.015, v + 0.015, STAGE, STAGE + 0.03, 'd') }
  }

  // ---- seats: paved steps with benches, three aisles, and the brick rim
  {
    const C: P2 = [-140, 43.9], q = (rr: number, deg: number, z: number): V3 => { const a = (deg * Math.PI) / 180; return [C[0] + rr * Math.cos(a) - ANCHOR[0], C[1] + rr * Math.sin(a) - ANCHOR[1], z - D] }
    const out = (deg: number): V3 => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180), 0], side = (deg: number, k: number): V3 => { const o = out(deg); return [-o[1] * k, o[0] * k, 0] }
    const FROM = 30.5, seg = fine ? 5 : 8, row = (k: number) => 11.35 + 0.855 * k, level = (k: number) => 76.1 + 0.16 * k, RIM = 23
    // The ship and its rocks cut the inner rows short.
    const to = (rr: number) => (rr < 15.5 ? 198 : 208)
    const cut = (a: number, b: number) => { const n = Math.max(1, Math.ceil((b - a) / seg)); return Array.from({ length: n }, (_, i) => [a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n]) }
    /** The runs of a ring between the aisles, each `half` m clear of an aisle's middle. */
    const runs = (rr: number, half: number, end: number) => { const mid = [84.3, 125.2, 166 + (rr - 11) * 0.14], w = (half / rr) * (180 / Math.PI), e = [FROM, ...mid.flatMap((m) => [m - w, m + w]), end]; return [0, 2, 4, 6].map((i) => [e[i], e[i + 1]]) }
    /** A step: riser down into the ground, tread, and closed ends. */
    const step = (r0: number, r1: number, z: number, end: number) => {
      for (const [a, b] of cut(FROM, end)) { poly(P.plaster, [q(r0, a, z), q(r0, b, z), q(r1, b, z), q(r1, a, z)], [0, 0, 1]); poly(P.plaster, [q(r0, a, GROUND), q(r0, b, GROUND), q(r0, b, z), q(r0, a, z)], mul(out((a + b) / 2), -1)) }
      for (const [a, k] of [[FROM, -1], [end, 1]]) poly(P.plaster, [q(r0, a, GROUND), q(r1, a, GROUND), q(r1, a, z), q(r0, a, z)], side(a, k))
    }
    step(9, row(0) - 0.8, 75.95, 198)
    /** A bench of the given profile (distance out, height over the tread), front to back. */
    const bench = (prof: P2[], rr: number, z: number, end: number) => { for (const [a0, a1] of runs(rr, 0.68, end)) {
      for (const [a, b] of cut(a0, a1)) prof.slice(1).forEach((v, i) => { const u = prof[i], m = out((a + b) / 2), dz = v[1] - u[1], dr = v[0] - u[0]; poly(P.dark, [q(rr + u[0], a, z + u[1]), q(rr + u[0], b, z + u[1]), q(rr + v[0], b, z + v[1]), q(rr + v[0], a, z + v[1])], [-m[0] * dz, -m[1] * dz, dr]) })
      for (const [a, k] of [[a0, -1], [a1, 1]]) poly(P.dark, [prof[prof.length - 1], ...prof.slice(0, -1)].map(([d, h]) => q(rr + d, a, z + h)), side(a, k))
    } }
    const last = (k: number, r1: number) => (k === 13 ? RIM + 0.4 : r1)
    if (fine) for (let k = 0; k < 14; k++) { const r1 = row(k); step(r1 - 0.8, last(k, r1 + 0.055), level(k), to(r1)); bench([[-0.48, 0], [-0.5, 0.42], [-0.12, 0.4], [-0.02, 0.8], [0.04, 0.8], [0, 0]], r1, level(k), to(r1)) }
    else for (let k = 0; k < 14; k += 2) { const r1 = row(k + 1); step(row(k) - 0.8, last(k + 1, r1 + 0.055), level(k + 1), to(r1)); bench([[-0.85, 0], [-0.85, 0.45], [0, 0.55], [0, 0]], r1, level(k + 1), to(r1)) }
    // Outer face under the rim, down into the ground.
    for (const [a, b] of cut(FROM, 208)) poly(P.plaster, [q(RIM + 0.4, a, GROUND), q(RIM + 0.4, b, GROUND), q(RIM + 0.4, b, level(13)), q(RIM + 0.4, a, level(13))], out((a + b) / 2))
    // Brick rim, its ends rounded down to the ground at the aisles.
    const z = level(13), R = 0.78, deg = (m: number) => (m / RIM) * (180 / Math.PI), n = fine ? 6 : 3
    runs(RIM, 1.25, 208).forEach(([a0, a1], i) => {
      const pts: [number, number][] = [], round = (a: number, k: number) => Array.from({ length: n + 1 }, (_, j) => { const t = (j / n) * (Math.PI / 2); return [a + k * deg(R * (1 - Math.cos(t))), R * Math.sin(t)] as [number, number] })
      if (i > 0) pts.push(...round(a0, 1)); else pts.push([a0, R])
      const a2 = i > 0 ? a0 + deg(R) : a0, b2 = i < 3 ? a1 - deg(R) : a1; for (const [, b] of cut(a2, b2)) pts.push([b, R])
      if (i < 3) pts.push(...round(a1, -1).reverse().slice(1))
      pts.slice(1).forEach(([b, hb], j) => { const [a, ha] = pts[j], m = out((a + b) / 2), t = side((a + b) / 2, 1), sl = (hb - ha) / Math.max(0.01, ((b - a) * Math.PI * RIM) / 180)
        for (const [rr, k] of [[RIM, -1], [RIM + 0.4, 1]]) poly(P.tile, [q(rr, a, z), q(rr, b, z), q(rr, b, z + hb), q(rr, a, z + ha)], mul(m, k))
        poly(P.tile, [q(RIM, a, z + ha), q(RIM, b, z + hb), q(RIM + 0.4, b, z + hb), q(RIM + 0.4, a, z + ha)], [-t[0] * sl, -t[1] * sl, 1])
        // Coping, proud of the wall.
        if (fine) for (const [rr, k] of [[RIM - 0.05, -1], [RIM + 0.45, 1]]) { const lo = (h: number) => Math.max(0, h - 0.16); poly(P.tile, [q(rr, a, z + lo(ha)), q(rr, b, z + lo(hb)), q(rr, b, z + hb + 0.02), q(rr, a, z + ha + 0.02)], mul(m, k)); poly(P.tile, [q(rr, a, z + ha + 0.02), q(rr, b, z + hb + 0.02), q(RIM + 0.2, b, z + hb + 0.03), q(RIM + 0.2, a, z + ha + 0.03)], [-t[0] * sl, -t[1] * sl, 1]) }
      })
      for (const [a, k, on] of [[a0, -1, i === 0], [a1, 1, i === 3]] as [number, number, boolean][]) if (on) poly(P.tile, [q(RIM, a, z), q(RIM + 0.4, a, z), q(RIM + 0.4, a, z + R), q(RIM, a, z + R)], side(a, k))
    })
  }

  // ---- tavern set: one roof plane falling to the stage, its eaves in three steps
  {
    const zAt = (v: number) => 82.45 - (v + 4.7) * 0.195
    for (const [u0, u1, v] of [[7.6, 10.5, 1.8], [10.5, 17.9, 2.7], [17.9, 22.9, -0.2]]) roof(P.tile, P.plank, u0, u1, -4.7, zAt(-4.7), v, zAt(v))
    const F = [[7.9, 10.5, 1.0], [10.5, 17.9, -0.7], [17.9, 22.6, -0.7]]
    for (const [u0, u1, v] of F) poly(P.plaster, [L(u0, v, GROUND), L(u1, v, GROUND), L(u1, v, zAt(v)), L(u0, v, zAt(v))], N)
    poly(P.plaster, [L(10.5, 1, GROUND), L(10.5, -0.7, GROUND), L(10.5, -0.7, zAt(-0.7)), L(10.5, 1, zAt(1))], E)
    for (const [u, v, s] of [[7.9, 1, -1], [22.6, -0.7, 1]]) poly(P.plaster, [L(u, v, GROUND), L(u, -4.5, GROUND), L(u, -4.5, zAt(-4.5)), L(u, v, zAt(v))], mul(E, s))
    poly(P.plaster, [L(7.9, -4.5, GROUND), L(22.6, -4.5, GROUND), L(22.6, -4.5, 82.4), L(7.9, -4.5, 82.4)], mul(N, -1))
    /** Window or door on a wall facing the stage. */
    const hole = (u: number, v: number, z: number, w: number, h: number, shut = true) => {
      box(P.window, u - w / 2, u + w / 2, v, v + 0.05, z - h / 2, z + h / 2)
      for (const s of shut ? [-1, 1] : []) box(P.plank, u + s * (w * 0.5 + 0.32) - 0.27, u + s * (w * 0.5 + 0.32) + 0.27, v, v + 0.09, z - h / 2 - 0.05, z + h / 2 + 0.05)
      if (fine) { for (const x of [-w / 6, w / 6]) box(P.plaster, u + x - 0.03, u + x + 0.03, v + 0.04, v + 0.08, z - h / 2, z + h / 2); for (const y of [-h / 6, h / 6]) box(P.plaster, u - w / 2, u + w / 2, v + 0.04, v + 0.08, z + y - 0.03, z + y + 0.03) }
    }
    hole(18.9, -0.7, 80.1, 1, 1); hole(12.2, -0.7, 80, 0.9, 1.1); hole(9.2, 1, 80, 0.8, 1); hole(13.6, -0.7, 77, 1, 1.1)
    box(P.dark, 18.75, 19.35, -0.7, -0.6, 78.5, 79.4)
    // The patch of bare stone in a dark frame.
    for (const [u0, u1, z0, z1] of [[19.9, 22.2, 81, 81.2], [22, 22.2, 78.6, 81], [19.9, 20.1, 78.6, 81]]) box(P.dark, u0, u1, -0.7, -0.58, z0, z1)
    // Weathered boards, doors to the gallery and below it.
    box(P.plank, 14.3, 15.2, -0.7, -0.6, 78.45, 80.7); box(P.plank, 15.9, 16.9, -0.7, -0.6, GROUND, 77.9); box(P.plank, 10.9, 11.9, -0.7, -0.6, GROUND, 77.8)
    if (fine) for (const [u0, u1, z] of [[15.9, 17.4, 79.4], [16.2, 17.6, 78.9], [20.4, 21.6, 79.9], [20.2, 21.2, 79.3], [16, 17.2, 80.6]]) for (let k = 0; k < 3; k++) box(P.plank, u0 + k * 0.1, u1 - k * 0.07, -0.7, -0.63, z + k * 0.17, z + k * 0.17 + 0.13)
    // Gallery on posts, with hanging board screens and a rail at its south-west end.
    box(P.plank, 7.84, 17.9, -0.7, 2.45, 78.25, 78.45)
    for (const u of [17.75, 15.6, 13.4, 11.9, 9.6, 8]) post(P.plank, u, 2.3, GROUND, u > 10.5 ? zAt(2.7) - 0.1 : 79.6)
    for (const [u0, u1, z0, z1] of [[15.2, 16.1, 77.4, 81], [13.4, 14.2, 77.4, 79.9]]) {
      if (fine) for (let z = z0, k = 0; z < z1; z += 0.25, k++) box(P.plank, u0 - 0.06 * (k % 2), u1 + 0.05 * (k % 3), 2.42, 2.5 + 0.03 * (k % 2), z, z + 0.21)
      else box(P.plank, u0, u1, 2.42, 2.52, z0, z1)
    }
    box(P.plank, 7.9, 10.4, 2.25, 2.33, 79.45, 79.57)
    if (fine) { box(P.plank, 7.9, 10.4, 2.26, 2.32, 78.95, 79.05); for (const u of [16.6, 14.6, 12.6]) box(P.plank, u - 0.07, u + 0.07, -0.7, 2.3, 78.05, 78.25); for (const u of [17.75, 13.4, 11.9]) tube(P.plank, [L(u, 2.3, 80), L(u - 0.8, 2.3, 80.85)], [0.07, 0.07], 5) }
    // Chimney, flues, skylights.
    box(P.plaster, 15.2, 16.1, -1.5, -0.7, 81.3, 82.75); box(P.plaster, 15.05, 16.25, -1.65, -0.55, 82.75, 82.95)
    if (fine) { for (const u of [19.2, 12.6]) box(P.dark, u - 0.13, u + 0.13, -2.4, -2.1, zAt(-2.2), zAt(-2.2) + 0.45) }
    roof(P.dark, P.dark, 10.1, 14.8, -2.2, zAt(-2.2) + 0.1, -1.6, zAt(-1.6) + 0.1, 0.12); roof(P.dark, P.dark, 14.9, 15.7, 0, zAt(0) + 0.1, 0.9, zAt(0.9) + 0.1, 0.12)
    // The tavern under its own low roof.
    roof(P.tile, P.plank, 17.9, 22.9, -0.7, 78.65, 2.9, 77.95)
    poly(P.plaster, [L(18.1, 2.3, GROUND), L(22.5, 2.3, GROUND), L(22.5, 2.3, 78), L(18.1, 2.3, 78)], N)
    for (const [u, s] of [[18.1, -1], [22.5, 1]]) poly(P.plaster, [L(u, 2.3, GROUND), L(u, -0.7, GROUND), L(u, -0.7, 78.5), L(u, 2.3, 78)], mul(E, s))
    hole(21.4, 2.3, 76.9, 0.9, 0.9); hole(18.75, 2.3, 76.9, 0.7, 0.9, false); box(P.plank, 19.6, 20.5, 2.3, 2.4, STAGE, 77.75)
    for (const u of [22.6, 18]) post(P.plank, u, 2.7, GROUND, 77.95, 0.09)
    if (fine) { box(P.plank, 19.4, 20.4, 2.85, 2.93, 77.9, 78.2); for (const z of [76.2, 77.3]) box(P.dark, 19.62, 20.3, 2.4, 2.44, z, z + 0.07) }
  }

  // ---- steel mast before the gallery: cage, furled sail, crow's nest
  {
    const m = (z: number, u = 10.35, v = 2.75) => L(u, v, z), k = fine ? 10 : 6
    tube(P.red, [m(STAGE), m(86.6)], [0.2, 0.15], k, true); for (const s of [0, 0.35]) tube(P.red, [m(86.4, 10.35 - s), m(87.8 - s, 10.35 - s)], [0.05, 0.05], 4, true)
    const ring = (z: number, r: number, u = 10.35, v = 2.75, n = 8) => Array.from({ length: n }, (_, i) => L(u + r * Math.cos(((i + 0.5) / n) * 2 * Math.PI), v + r * Math.sin(((i + 0.5) / n) * 2 * Math.PI), z))
    const F0 = ring(85.5, 0.75), F1 = ring(85.7, 0.95), F2 = ring(86.9, 1.05), F3 = ring(86.3, 1)
    poly(P.red, F1, [0, 0, 1]); poly(P.red, F0, [0, 0, -1])
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, o = sub(add(F1[i], F1[j]), mul(m(85.7), 2)); poly(P.red, [F0[i], F0[j], F1[j], F1[i]], o); tube(P.red, [F2[i], F2[j]], [0.045, 0.045], 4); tube(P.red, [F1[i], F2[i]], [0.04, 0.04], 4); if (fine) tube(P.red, [F3[i], F3[j]], [0.035, 0.035], 4) }
    // Boom, brace and the hanging cage with its skirt of furled sail.
    tube(P.red, [m(84.9), m(86.1, 8.6, 3.5)], [0.09, 0.07], 5); tube(P.red, [m(83.6), m(85.6, 9.3, 3.2)], [0.07, 0.07], 5)
    const n = fine ? 14 : 8, C0 = ring(82.2, 0.95, 11.35, 2.95, n), C1 = ring(84.5, 0.95, 11.35, 2.95, n), ap = L(11.35, 2.95, 85.1)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; tube(P.dark, [C0[i], C1[i]], [0.035, 0.035], 3); tube(P.dark, [C1[i], C1[j]], [0.05, 0.05], 3); tube(P.dark, [C0[i], C0[j]], [0.05, 0.05], 3); if (fine) tube(P.dark, [C1[i], ap], [0.03, 0.03], 3) }
    tube(P.dark, [ap, L(10.4, 2.8, 85.4)], [0.04, 0.04], 4)
    const S = [ring(82.15, 1.15, 11.2, 2.95, 8), ring(81.75, 1.2, 11.2, 2.95, 8), ring(81.45, 0.7, 11.2, 2.95, 8)]
    poly(P.red, S[0], [0, 0, 1]); poly(P.red, S[2], [0, 0, -1]); for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) poly(P.red, [S[j][i], S[j][(i + 1) % 8], S[j + 1][(i + 1) % 8], S[j + 1][i]], sub(add(S[j][i], S[j][(i + 1) % 8]), mul(L(11.2, 2.95, 82), 2)))
  }

  // ---- pirate ship: stern against the set, bow to the west
  {
    const A: P2 = [7.4, 2.15], B: P2 = [0.3, 4.7], len = Math.hypot(B[0] - A[0], B[1] - A[1]), t: P2 = [(B[0] - A[0]) / len, (B[1] - A[1]) / len], n: P2 = [t[1], -t[0]]
    const S = (s: number, w: number, z: number) => L(A[0] + t[0] * s + n[0] * w, A[1] + t[1] * s + n[1] * w, z), T = dir(t[0], t[1]), X = dir(n[0], n[1])
    // Stations from stern to stem: distance, half width, top of the bulwark.
    const st: [number, number, number][] = [[0, 1.45, 78.25], [2, 1.65, 78.1], [4, 1.7, 78.1], [5.6, 1.5, 78.3], [7, 0.95, 78.6], [len, 0, 78.95]]
    const lv = (h: number): [number, number][] => [[0.4, GROUND], [0.82, 76.35], [1, 77.35], [0.97, h]]
    st.slice(1).forEach((b, i) => { const a = st[i]; for (const w of [1, -1]) for (let j = 0; j < 3; j++) {
      const p = j === 1 ? P.plaster : P.red, q = (c: typeof a, k: number) => { const [f, z] = lv(c[2])[k]; return S(c[0] - (k === 0 && c[0] > 6 ? 0.9 : k === 1 && c[0] > 7.5 ? 0.35 : 0), w * c[1] * f, z) }
      poly(p, [q(a, j), q(b, j), q(b, j + 1), q(a, j + 1)], add(mul(X, w), mul(T, 0.05))) } })
    poly(P.red, [S(0, -0.6, GROUND), S(0, 0.6, GROUND), S(0, 1.2, 76.35), S(0, 1.45, 77.35), S(0, 1.4, 78.25), S(0, -1.4, 78.25), S(0, -1.45, 77.35), S(0, -1.2, 76.35)], mul(T, -1))
    poly(P.red, [S(0.02, -1.4, 77.7), S(0.02, 1.4, 77.7), S(0.02, 1.4, 78.25), S(0.02, -1.4, 78.25)], T)
    poly(P.plank, [...st.map(([s, w]) => S(s, w * 0.95, 77.75)), ...[...st].reverse().map(([s, w]) => S(s, -w * 0.95, 77.75))], [0, 0, 1])
    // Rails: the inside of the bulwark and its cap.
    st.slice(1).forEach((b, i) => { const a = st[i]; for (const w of [1, -1]) { poly(P.red, [S(a[0], w * a[1] * 0.95, 77.75), S(b[0], w * b[1] * 0.95, 77.75), S(b[0], w * b[1] * 0.95, b[2]), S(a[0], w * a[1] * 0.95, a[2])], mul(X, -w)); tube(P.red, [S(a[0], w * a[1], a[2]), S(b[0], w * b[1], b[2])], [0.08, 0.08], 4); if (fine) tube(P.plank, [S(a[0], w * (a[1] + 0.02), 77.35), S(b[0], w * (b[1] + 0.02), 77.35)], [0.06, 0.06], 4) } })
    // Gun ports.
    for (const w of [1, -1]) for (const s of [1.4, 3.2, 4.8]) { const hw = s < 4.5 ? 1.68 : 1.6; slab(P.dark, S(s, w * hw * 0.955, 76.95), mul(T, 0.24), mul(X, 0.08), [0, 0, 0.22]); if (fine) { slab(P.red, S(s, w * (hw + 0.12), 77.27), mul(T, 0.28), mul(X, 0.2), [0, 0, 0.03]); tube(P.dark, [S(s, w * hw * 0.9, 76.93), S(s, w * (hw + 0.35), 76.95)], [0.11, 0.09], 7, true) } }
    // Cabin with its overhanging roof, and a lower house behind it.
    slab(P.red, S(5.1, 0, 78.95), mul(T, 1), mul(X, 0.95), [0, 0, 1.2]); slab(P.red, S(5.1, 0, 80.25), mul(T, 1.15), mul(X, 1.1), [0, 0, 0.1]); slab(P.plank, S(4.6, 0.3, 80.7), mul(T, 0.2), mul(X, 0.2), [0, 0, 0.4])
    for (const w of [1, -1]) for (const s of [4.7, 5.5]) slab(P.plank, S(s, w * 0.96, 79.3), mul(T, 0.22), mul(X, 0.04), [0, 0, 0.45])
    if (fine) for (const w of [1, -1]) for (const s of [4.15, 5.1, 6.05]) slab(P.red, S(s, w * 0.97, 79), mul(T, 0.06), mul(X, 0.05), [0, 0, 1.1])
    // Mast with its basket and leaning gaff, flag, bowsprit, shrouds.
    const mast = (z: number) => S(6.4, 0, z); tube(P.red, [mast(77.8), mast(86.2)], [0.19, 0.13], fine ? 10 : 6); tube(P.red, [mast(86), S(7.9, -0.3, 87.6), S(9.4, -0.6, 88.3)], [0.13, 0.11, 0.05], fine ? 8 : 5)
    const f0 = S(8.5, -0.42, 87.8), f1 = S(9.4, -0.6, 88.25), q = [f1, f0, S(8.95, -0.5, 86.4), S(9.75, -0.7, 86.3)]; poly(P.dark, q, X); poly(P.dark, q, mul(X, -1))
    const nk = fine ? 8 : 5, bk = (z: number, r: number, i: number) => { const a = (i / nk) * 2 * Math.PI; return add(S(6.95, 0, z), dir(r * Math.cos(a), r * Math.sin(a))) }
    for (let i = 0; i < nk; i++) { tube(P.red, [bk(84.1, 0.32, i), bk(85.1, 0.45, i)], [0.05, 0.05], 3); tube(P.red, [bk(85.1, 0.45, i), bk(85.1, 0.45, i + 1)], [0.05, 0.05], 3) }
    poly(P.red, Array.from({ length: nk }, (_, i) => bk(84.1, 0.34, i)), [0, 0, -1]); poly(P.red, Array.from({ length: nk }, (_, i) => bk(84.12, 0.34, i)), [0, 0, 1]); tube(P.red, [mast(83), S(7.6, 0, 84.7)], [0.07, 0.05], 4)
    tube(P.red, [S(6.9, 0, 78.4), S(len + 3.2, 0, 80.1)], [0.17, 0.08], fine ? 8 : 5); tube(P.plank, [S(len - 0.4, 0, 77.6), S(len + 1.8, 0, 79.1)], [0.12, 0.06], 4)
    const ropes: [V3, V3][] = [[mast(85.8), S(len + 3, 0, 80.05)], ...(fine ? [[mast(85.6), S(len + 1, 0, 79.2)], [mast(85.4), S(4.6, 1.6, 78.15)], [mast(85.4), S(5.6, 1.45, 78.3)], [mast(85.4), S(4.6, -1.6, 78.15)], [mast(85.4), S(5.6, -1.45, 78.3)]] as [V3, V3][] : [])]
    for (const [a, b] of ropes) tube(P.plank, [a, b], [0.03, 0.03], 3)
  }
  // Boarded shed with double doors between ship and set.
  box(P.plank, 2.2, 7.9, -2.9, 0.1, GROUND, 78.2); roof(P.plaster, P.plank, 2, 7.9, -2.9, 78.6, 0.3, 78.2, 0.16)
  if (fine) for (let u = 5.2; u < 7.9; u += 0.3) box(P.dark, u, u + 0.03, 0.1, 0.13, STAGE, 78)

  // ---- backstage hall: pale felt in two shallow falls to a gutter
  {
    const u0 = 1.8, u1 = 20.6, zs: [number, number][] = [[-2.9, 79.5], [-11, 78.4], [-17, 78.75]]
    zs.slice(1).forEach((b, i) => { const a = zs[i], cut = i === 0
      // The set's back wall stands on the front of this roof.
      poly(P.plaster, cut ? [L(u0, -2.9, 79.5), L(7.9, -2.9, 79.5), L(7.9, -4.5, 79.28), L(u1, -4.5, 79.28), L(u1, b[0], b[1]), L(u0, b[0], b[1])] : [L(u0, a[0], a[1]), L(u1, a[0], a[1]), L(u1, b[0], b[1]), L(u0, b[0], b[1])], [0, 0, 1])
      for (const [u, s] of [[u0, -1], [u1, 1]]) { poly(P.plank, [L(u, a[0], GROUND), L(u, b[0], GROUND), L(u, b[0], b[1]), L(u, a[0], a[1])], mul(E, s)); if (fine) { const m = mul(add(L(u, a[0], a[1]), L(u, b[0], b[1])), 0.5); slab(P.plank, m, mul(sub(L(u, b[0], b[1]), L(u, a[0], a[1])), 0.5), mul(E, 0.12), [0, 0, 0.1]) } } })
    poly(P.plank, [L(u0, -17, GROUND), L(u1, -17, GROUND), L(u1, -17, 78.75), L(u0, -17, 78.75)], mul(N, -1)); poly(P.plank, [L(u0, -2.9, GROUND), L(7.9, -2.9, GROUND), L(7.9, -2.9, 79.5), L(u0, -2.9, 79.5)], N)
    if (fine) for (let u = 3.9; u < 20.5; u += 2.1) { const a = L(u, u < 7.9 ? -2.9 : -4.5, u < 7.9 ? 79.52 : 79.3), b = L(u, -11, 78.42), c = L(u, -17, 78.77); for (const [x, y] of [[a, b], [b, c]]) slab(P.plaster, mul(add(x, y), 0.5), mul(sub(y, x), 0.5), mul(E, 0.05), [0, 0, 0.03], 'd') }
  }
  /** Timber fence from a to b. */
  const fence = (a: P2, b: P2, z: number) => {
    const p0 = L(a[0], a[1], z), p1 = L(b[0], b[1], z), h = mul(sub(p1, p0), 0.5), m = mul(add(p0, p1), 0.5), len = Math.hypot(...h) * 2, t = unit(h), o = cross(t, [0, 0, 1])
    for (const k of [0.2, 0.95]) slab(P.dark, add(m, [0, 0, k]), h, mul(o, 0.05), [0, 0, 0.06])
    const c = Math.max(1, Math.round(len / (fine ? 0.35 : 1.8))); for (let i = 0; i <= c; i++) slab(P.dark, add(add(p0, mul(t, (len * i) / c)), [0, 0, 0.5]), mul(t, fine && i % 5 ? 0.05 : 0.08), mul(o, 0.05), [0, 0, 0.5])
  }
  fence([2, -3], [7.8, -3], 79.5)
  // Rock-like wall from the tavern to the north-east, with the terrace fence on top.
  box(P.plaster, 22.6, 27.2, -4.7, -4.2, GROUND, 78.4); fence([22.9, -4.45], [27.1, -4.45], 78.4)

  // ---- pavilions with swept shingle roofs
  /** Swept roof over a rectangle, rising to one or two points along u. */
  const swept = (c: P2, hw: P2, eave: number, top: number, tips: number[]) => {
    const prof: [number, number][] = [[1, 0], [0.62, 0.22], [0.3, 0.55], [0.03, 1]], parts = tips.length
    tips.forEach((tip, j) => {
      const w = hw[0] / parts, m = c[0] + tip, R = (k: number) => { const [f, h] = prof[k], z = eave + (top - eave) * h; return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => L(m + a * w * f, c[1] + b * hw[1] * f, z)) }
      for (let k = 0; k < 3; k++) { const a = R(k), b = R(k + 1); for (let i = 0; i < 4; i++) { const o = add(sub(add(a[i], a[(i + 1) % 4]), mul(L(m, c[1], 0), 2)), [0, 0, 0]); poly(P.dark, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], [o[0], o[1], 4]) } }
      poly(P.dark, R(0), [0, 0, -1]); tube(P.dark, [L(m, c[1], top - 0.1), L(m, c[1], top + 0.9)], [0.12, 0.02], 5)
      if (fine) for (let i = 0; i < 4; i++) tube(P.dark, [0, 1, 2, 3].map((k) => add(R(k)[i], [0, 0, 0.03])), [0.08, 0.08, 0.08, 0.05], 4)
      // Pointed dormers to the front and the back.
      for (const s of [1, -1]) { const v = c[1] + s * hw[1] * 0.68, z = eave + (top - eave) * 0.18, q = [L(m - 0.55, v, z), L(m + 0.55, v, z), L(m, v, z + 1.5)], r = L(m, c[1] + s * hw[1] * 0.22, z + 1.5); poly(P.window, [L(m - 0.33, v + s * 0.05, z + 0.12), L(m + 0.33, v + s * 0.05, z + 0.12), L(m, v + s * 0.05, z + 1.1)], mul(N, s)); poly(P.plank, q, mul(N, s)); poly(P.dark, [q[0], q[2], r], add(mul(E, -1), [0, 0, 0.6])); poly(P.dark, [q[1], q[2], r], add(E, [0, 0, 0.6])) }
    })
    if (fine) for (const s of [1, -1]) { box(P.plank, c[0] - hw[0], c[0] + hw[0], c[1] + s * hw[1] - 0.04, c[1] + s * hw[1] + 0.04, eave - 0.2, eave); box(P.plank, c[0] + s * hw[0] - 0.04, c[0] + s * hw[0] + 0.04, c[1] - hw[1], c[1] + hw[1], eave - 0.2, eave) }
  }
  {
    // South-west: a timbered room on posts, on a base beside the hall.
    const c: P2 = [-0.6, -4.7]
    swept(c, [3.3, 3.3], 82.7, 87.2, [0])
    box(P.red, c[0] - 2.2, c[0] + 2.2, c[1] - 2.2, c[1] + 2.2, 81, 82.9); box(P.dark, c[0] - 2.4, c[0] + 2.4, c[1] - 2.4, c[1] + 2.4, 80.75, 81)
    box(P.plank, c[0] - 2.6, c[0] + 2.6, c[1] - 2.6, c[1] + 2.6, 76.2, 78.8)
    for (const [a, b] of [[E, N], [N, E], [mul(E, -1), N], [mul(N, -1), E]]) {
      const F = (x: number, z: number, d = 0.04) => add(add(L(c[0], c[1], z), mul(a, 2.2 + d)), mul(b, x))
      for (const x of [-2.1, -0.75, 0.75, 2.1]) slab(P.dark, F(x, 81.95), mul(b, 0.1), mul(a, 0.05), [0, 0, 0.95])
      for (const x of [-1.4, 0, 1.4]) { slab(P.window, F(x, 82.1), mul(b, 0.42), mul(a, 0.05), [0, 0, 0.36]); if (fine) { slab(P.plaster, F(x, 82.1, 0.09), mul(b, 0.03), mul(a, 0.03), [0, 0, 0.36]); slab(P.plaster, F(x, 82.1, 0.09), mul(b, 0.42), mul(a, 0.03), [0, 0, 0.03]) } }
      if (fine) for (const x of [-1.4, 0, 1.4]) for (const s of [1, -1]) { const p = F(x - s * 0.55, 81.08), q = F(x + s * 0.55, 81.68); slab(P.dark, mul(add(p, q), 0.5), mul(sub(q, p), 0.5), mul(a, 0.04), [0, 0, 0.06]) }
      // Posts, braced into arches.
      const k = F(2.05, 0); for (const x of [-2.05]) { const f = [k[0] + b[0] * (x - 2.05), k[1] + b[1] * (x - 2.05)]; slab(P.dark, [f[0], f[1], 79.8 - D], mul(b, 0.14), mul(a, 0.14), [0, 0, 1.05]) }
      for (const s of [1, -1]) tube(P.dark, [F(s * 2, 79.7, -0.1), F(s * 1.6, 80.4, -0.1), F(s * 0.8, 80.8, -0.1)], [0.1, 0.1, 0.1], 4)
    }
    fence([c[0] - 2.5, c[1] + 2.5], [c[0] + 2.4, c[1] + 2.5], 78.8); fence([c[0] - 2.5, c[1] - 2.5], [c[0] - 2.5, c[1] + 2.5], 78.8)
  }
  {
    // North-east: open, with a pair of points.
    const c: P2 = [23.4, -7.9]
    swept(c, [2.8, 2.7], 81.1, 84.4, [-1.4, 1.4]); box(P.plank, 20.6, 26, -10.4, -4.7, GROUND, 78.4)
    for (const u of [21.1, 23.4, 25.7]) for (const v of [-10, -5.8]) { post(P.dark, u, v, 78.4, 81.1, 0.14); if (u !== 23.4 || fine) for (const s of u < 23 ? [1] : u > 24 ? [-1] : [1, -1]) tube(P.dark, [L(u, v, 80.2), L(u + s * 0.8, v, 80.95)], [0.09, 0.09], 4) }
  }
  return P
}

for (const fine of [false, true]) {
  const P = build(fine), M: [Part, Swatch][] = [[P.tile, TILE], [P.plaster, PLASTER], [P.plank, PLANK], [P.dark, DARK], [P.red, RED], [P.window, WINDOW]]
  const out = new URL(`../models/heidepark-piratenarena${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, writeGlb('Piratenarena', M.map(([part, material]) => ({ part, material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 12.9 }))
}
console.log('anchor', toLonLat(ANCHOR).map((v) => v.toFixed(7)).join(', '))
