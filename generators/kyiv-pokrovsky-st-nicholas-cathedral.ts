/**
 * St. Nicholas Cathedral of the Pokrovsky Convent, Kyiv (1896-1911): Russian Revival, pale green plaster and white stucco,
 * rows of kokoshnik gables, three tented porches, fifteen gilded onion domes. Coarse and detail model from one set of
 * measures; lathes, planes, crosses and the writer come from the two other Kyiv cathedral generators.
 *
 * Frame: origin on the axis of the main dome, 30.4936997 E 50.4585767 N, bearing 4.7. In the code +x runs to the apse,
 * +y to the north front, and z = 0 is the real yard on the west, south and east sides. LIFT is added at the end.
 *
 * LIFT 5.6: the yard is level in the photos and the garden before the north front lies about 2.7 m lower, but the map's
 * ground (Mapterhorn) climbs about 9 m across the plan from north-west to south-east. With this lift the ground in the east
 * and south-east reaches about 3 to 4 m above the yard, just under the sills of the lowest windows; on the west a plain granite
 * footing of 3 to 3.5 m shows, up to 5 m at the north-west corner, and none on the south and east. Stairs run on down to it.
 *
 * Published: 64.0 m to the tip of the main cross, plan 53.25 x 38.34 m (Ukrainian Wikipedia), which the photos confirm.
 * Measured: cameras fitted to seven photos that share the dome axes (about 5 px left over at 1920 px), scaled by the OSM
 * outline (ODbL); all domes, cornices, windows and porches are read from them, good to about 0.3 m.
 * Estimated: how far the north terrace stands out (the two photos meet at a flat angle), its height to about 0.5 m, and the
 * depth of reliefs. The middle of the south front is only photographed at a slant: it repeats the north front's upper
 * walls; its porch is walled up as the photos show. The middle arch of each seven-arch row is hidden in every photo and
 * is drawn as a window.
 * Simplified: kokoshniks have one recess instead of three steps, no shingle and foil seams. Left out: gutters, ladders, window
 * grilles downstairs, railings, lettering, the painted garden walls and the smaller churches of the convent.
 * State: 29 June 2026, whole, without scaffolding. No night photo was found, so nothing is floodlit and the panes are dark.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  - Покровський жіночий монастир (Київ).jpg, Liliia2022, CC BY-SA 4.0 (2026: newest state, south-west)
 *  - Monaster Opieki Matki Bożej w Kijowie (Panorama).jpg, Posterrr, CC BY-SA 4.0 (2019, south-west: main source)
 *  - Покровський жіночий монастир УПЦ (Київ).jpg, Posterrr, CC BY-SA 4.0 (2019, north front)
 *  - Миколаївський собор Покровського монастиря P1700664.jpg, Pokrovsky Monastery (Kiev) P1700673.jpg, Posterrr, CC BY-SA 4.0
 *  - Nikolaev Cathedral of the Intercession Monastery 01.jpg to 04.jpg, Vi Ko, CC BY-SA 4.0 (2021, apse and south-west)
 *  - Pokrovsky Monastery (Kiev) St. Nicholas Cathedral.jpg, Tatyana, CC BY 2.0 (2009, domes)
 *  - Покровський монастир. Миколаївський собор. 1896—1911 рр.jpg, Іван Биков, CC BY-SA 4.0 (2012, domes from the east)
 *  - Покровський монастир (Київ).jpg, Revontulet, CC BY-SA 4.0 (2016, north-east)
 *  - 9.Київ Покровський монастир.jpg, Neovitaha777, CC BY-SA 4.0 (2012, north terrace)
 *  - Покровський монастир, Миколаївський собор.jpg, Бабенко Наталія, CC BY-SA 3.0 (2012, west porch)
 *  - Покровський жіночий монастир 06.jpg, Ljudmila.tch, CC BY-SA 4.0 (2015, north porch from below)
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { blocker, closeUp } from './close-backs'
import { block, box, curve, domeCross, lathe, mould, ngon, on, plane, plate, raise, save, thin, type Plane } from './kyiv-saint-sophia-cathedral'
import { arc, band as fullBand, dir, girdle, head, sheet, shift, soft, type Light, type P2 } from './kyiv-st-volodymyrs-cathedral'

const LIFT = 5.6
const GREEN = finish('plaster-green', 0xbcd3a2), WHITE = finish('stucco-white', 0xf2f2ec), SLATE = finish('roof-slate', 0x454a50, 0.75)
const GOLD = finish('gold-leaf', 0xe6b23e, 0.26, 1), BROWN = finish('cladding-brown', 0x4a332c, 0.8), FOOT = finish('footing-granite', 0xa9a79f)
const GLASS = { name: 'glass', color: 0x46525a, roughness: 0.3 }
const WOOD = finish('door-wood', 0x6a4126), ICON = finish('icon-blue', 0x3f7fa0, 0.7), ROBE = finish('icon-red', 0xa8412f, 0.7), PAVE = finish('steps-granite', 0x8d8c88)

const H = Math.PI / 2
/** Faces of a building that is a mirror of itself: u = 0 on the axis. `s` is the side of the compass the face looks to. */
const PY = (s: number, y: number, x = 0): Plane => ({ o: [x, s * y, 0], u: [-s, 0, 0], n: [0, s, 0] })
const PX = (s: number, x: number, y = 0): Plane => ({ o: [s * x, y, 0], u: [0, s, 0], n: [s, 0, 0] })

/** Drops every triangle no one can see from outside: backs of columns in the wall, wall behind ornament. Returns how many. */
export function cull(parts: { part: Part; material: MaterialSpec }[], keen = false): number {
  const all = parts.flatMap((p) => p.part.pos), P = Float64Array.from(all), hit = blocker(P, 1e-6, 1201), dirs: V3[] = []
  for (let i = 0; i < 240; i++) { const y = 1 - (2 * i + 1) / 240, r = Math.sqrt(1 - y * y), a = i * 2.39996; dirs.push([r * Math.cos(a), y, r * Math.sin(a)]) }
  const W = [[0.34, 0.33], [0.9, 0.05], [0.05, 0.9], [0.05, 0.05], [0.47, 0.47], [0.47, 0.06], [0.06, 0.47], [0.2, 0.6], [0.6, 0.2], [0.2, 0.2]], grid = (m: number) => Array.from({ length: (m * (m + 1)) / 2 }, (_, i) => { const a = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2), b = i - (a * (a + 1)) / 2; return [(b + 0.33) / m, (m - 1 - a + 0.33) / m] }), many = grid(10), grid6 = grid(6), dense = keen ? [...many, ...grid(27)] : many
  /** Whether a ray reaches the sky, or ground that lies under open sky. */
  const open = (o: number[], D: V3, t: number, d: number) => { const far = D[1] < 0 ? o[1] / -D[1] : 400; return !hit(o[0], o[1], o[2], D[0], D[1], D[2], 1e-4, far, t, d) && (D[1] >= 0 || !hit(o[0] + D[0] * far, 0.01, o[2] + D[2] * far, 0.03, 1, 0.02, 1e-4, 400, -1, 1200)) }
  if (keen) for (let i = 0; i < 960; i++) { const y = 1 - (2 * i + 1) / 960, r = Math.sqrt(1 - y * y), a = i * 2.39996 + 1; dirs.push([r * Math.cos(a), y, r * Math.sin(a)]) } // small faces in narrow gaps get a closer look
  let t = 0, gone = 0
  for (const { part: p } of parts) {
    const pos: number[] = [], nrm: number[] = [], uv: number[] = []
    for (let i = 0; i < p.pos.length; i += 9, t++) {
      const v = p.pos.slice(i, i + 9), e = [v[3] - v[0], v[4] - v[1], v[5] - v[2]], f = [v[6] - v[0], v[7] - v[1], v[8] - v[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n)
      let seen = false
      if (l > 1e-7) for (const [a, b] of l > 0.6 ? [...W, ...(l > 3 ? dense : many)] : keen ? [...W, ...grid6] : W) { const o = [0, 1, 2].map((k) => v[k] + e[k] * a + f[k] * b + (n[k] / l) * 0.004); for (let d = 0; d < (l > 0.6 ? 240 : dirs.length) && !seen; d++) { const D = dirs[d]; if ((D[0] * n[0] + D[1] * n[1] + D[2] * n[2]) / l > 0.04 && open(o, D, t, d)) seen = true } if (seen) break }
      if (!seen) { gone++; continue }
      pos.push(...v); nrm.push(...p.nrm.slice(i, i + 9)); uv.push(...p.uv.slice((i / 9) * 6, (i / 9) * 6 + 6))
    }
    p.pos = pos; p.nrm = nrm; p.uv = uv
  }
  return gone
}

/** Closes the open sides and backs that look largest from outside, until the file has `maxBytes`: the writer's own closing goes by area and would fill the file with hidden ones. */
export function closeSeen(parts: { part: Part; material: MaterialSpec }[], maxBytes: number, least = 0.004, floor = 0): number[] {
  const used = parts.filter((p) => p.part.triangles), copy = used.map(({ part, material }) => { const c = new Part(); c.pos = [...part.pos]; c.nrm = [...part.nrm]; c.uv = [...part.uv]; return { part: c, material } })
  closeUp(copy)
  const hit = blocker(Float64Array.from(used.flatMap((p) => p.part.pos)), 1e-6, 400), dirs: V3[] = [], found: { size: number; m: number; i: number }[] = []
  for (let i = 0; i < 400; i++) { const y = 1 - (2 * i + 1) / 400, r = Math.sqrt(1 - y * y), a = i * 2.39996; if (y > -0.45) dirs.push([r * Math.cos(a), y, r * Math.sin(a)]) }
  const spots = Array.from({ length: 21 }, (_, i) => { const a = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2), b = i - (a * (a + 1)) / 2; return [(b + 0.33) / 6, (5 - a + 0.33) / 6] })
  const key = (v: number[]) => [0, 1, 2].map((k) => Math.round((v[k] + v[k + 3] + v[k + 6]) * 200)).join()
  /** The largest area this face shows in any direction. */
  const shows = (v: number[], ds: number[], at: number[][]) => {
    const e = [v[3] - v[0], v[4] - v[1], v[5] - v[2]], f = [v[6] - v[0], v[7] - v[1], v[8] - v[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n)
    let size = 0
    if (l > 1e-7) for (const d of ds) {
      const D = dirs[d], c = (D[0] * n[0] + D[1] * n[1] + D[2] * n[2]) / l; if (c < 0.03 || (c * l) / 2 <= size) continue
      let k = 0; for (const [a, b] of at) { const o = [0, 1, 2].map((j) => v[j] + e[j] * a + f[j] * b + (n[j] / l) * 0.004); if (o[1] < 0.15) continue; const far = D[1] < 0 ? o[1] / -D[1] : 300; if (!hit(o[0], o[1], o[2], D[0], D[1], D[2], 1e-4, far, -1, d) && (D[1] >= 0 || !hit(o[0] + D[0] * far, 0.01, o[2] + D[2] * far, 0.03, 1, 0.02, 1e-4, 400, -1, 399))) k++ }
      size = Math.max(size, (c * l * k) / 2 / at.length)
    }
    return size
  }
  const every = dirs.map((_, d) => d), some = every.filter((d) => d % 5 === 0), few = spots.filter((_, i) => i % 3 === 0)
  copy.forEach(({ part: q }, m) => {
    const n0 = used[m].part.pos.length, have = new Set<string>()
    for (let i = n0; i < q.pos.length; i += 9) { const v = q.pos.slice(i, i + 9), size = shows(v, every, spots); have.add(key(v)); if (size >= least) found.push({ size, m, i }) }
    for (let i = 0; i < n0; i += 9) { // backs the writer's search, with its few directions, does not find
      const v = q.pos.slice(i, i + 9), b = [v[0], v[1], v[2], v[6], v[7], v[8], v[3], v[4], v[5]], area = Math.hypot((v[4] - v[1]) * (v[8] - v[2]) - (v[5] - v[2]) * (v[7] - v[1]), (v[5] - v[2]) * (v[6] - v[0]) - (v[3] - v[0]) * (v[8] - v[2]), (v[3] - v[0]) * (v[7] - v[1]) - (v[4] - v[1]) * (v[6] - v[0])) / 2
      if (area < 0.1 || have.has(key(v))) continue
      const size = shows(b, some, few); if (size < least * 2) continue
      found.push({ size, m, i: q.pos.length }); const nn = q.nrm.slice(i, i + 9).map((x) => -x), u = q.uv.slice((i / 9) * 6, (i / 9) * 6 + 6)
      q.pos.push(...b); q.nrm.push(nn[0], nn[1], nn[2], nn[6], nn[7], nn[8], nn[3], nn[4], nn[5]); q.uv.push(u[0], u[1], u[4], u[5], u[2], u[3])
    }
  })
  // a face that lies right behind one that is there already closes nothing
  const P = used.flatMap((p) => p.part.pos), cross = (v: number[], i: number) => { const e = [v[i + 3] - v[i], v[i + 4] - v[i + 1], v[i + 5] - v[i + 2]], f = [v[i + 6] - v[i], v[i + 7] - v[i + 1], v[i + 8] - v[i + 2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1; return n.map((x) => x / l) }, N = Array.from({ length: P.length / 9 }, (_, t) => cross(P, t * 9))
  const there = (v: number[]) => { const n = cross(v, 0), c = [0, 1, 2].map((k) => (v[k] + v[k + 3] + v[k + 6]) / 3); return N.some((q, t) => { if (q[0] * n[0] + q[1] * n[1] + q[2] * n[2] < 0.99) return false; const i = t * 9, d = [0, 1, 2].map((k) => c[k] - P[i + k]); if (Math.abs(d[0] * q[0] + d[1] * q[1] + d[2] * q[2]) > 0.02) return false; return [0, 3, 6].every((a) => { const b = (a + 3) % 9, e = [0, 1, 2].map((k) => P[i + b + k] - P[i + a + k]), g = [0, 1, 2].map((k) => c[k] - P[i + a + k]); return (e[1] * g[2] - e[2] * g[1]) * q[0] + (e[2] * g[0] - e[0] * g[2]) * q[1] + (e[0] * g[1] - e[1] * g[0]) * q[2] >= 0 }) }) }
  const real = found.filter(({ m, i }) => { const v = copy[m].part.pos.slice(i, i + 9); return !(v[1] < floor && cross(v, 0)[1] > 0.5) && !there(v) }); // under `floor` no level plugs: the ground covers them
  found.length = 0; found.push(...real)
  found.sort((a, b) => b.size - a.size)
  { const seen = new Set<string>(), once = found.filter(({ m, i }) => { const v = copy[m].part.pos.slice(i, i + 9), k = key(v) + cross(v, 0).map((x) => Math.round(x * 20)).join(); return !seen.has(k) && !!seen.add(k) }); found.length = 0; found.push(...once) } // the same plug in two materials would flicker
  const room = Math.max(0, Math.floor((maxBytes - writeGlb('size', used).length) / 50)), take = found.slice(0, room)
  for (const { m, i } of take) { const a = used[m].part, b = copy[m].part; a.pos.push(...b.pos.slice(i, i + 9)); a.nrm.push(...b.nrm.slice(i, i + 9)); a.uv.push(...b.uv.slice((i / 9) * 6, (i / 9) * 6 + 6)) }
  return [take.length, found.length, take.at(-1)?.size ?? 0]
}

export function cathedral(fine: boolean) {
  const G = new Part(), W = new Part(), S = new Part(), AU = new Part(), BR = new Part(), F = new Part()
  const GL = fine ? new Part() : S, WD = fine ? new Part() : BR, IC = fine ? new Part() : S, RO = fine ? new Part() : BR, PV = fine ? new Part() : F
  const seg = fine ? 4 : 3
  const sides = [1, -1]

  // ===== ornament =====
  /** A raised band; low: only its face, close to the wall. `d1` under 0.4 is flat work and gets no inner edge. */
  const band = (p: Part, P: Plane, out: P2[], inn: P2[], d0: number, d1: number, _ends = true) => {
    if (fine && d1 - d0 >= 0.4) { fullBand(p, P, out, inn, d0, d1, false); return }
    const d = fine ? d1 : Math.min(d1, 0.15); for (let i = 0; i < out.length - 1; i++) { p.quad(on(P, ...inn[i], d), on(P, ...inn[i + 1], d), on(P, ...out[i + 1], d), on(P, ...out[i], d)); if (fine) soft(p, [on(P, ...out[i], d), on(P, ...out[i + 1], d), on(P, ...out[i + 1], d0), on(P, ...out[i], d0)], [up(P, out, i), up(P, out, i + 1), up(P, out, i + 1), up(P, out, i)]); if (fine && d1 - d0 > 0.13) p.quad(on(P, ...inn[i], d0), on(P, ...inn[i + 1], d0), on(P, ...inn[i + 1], d), on(P, ...inn[i], d)) }
  }
  /** The normal of a line in a wall's plane at its point i: curved edges shade round. */
  const up = (P: Plane, l: P2[], i: number): V3 => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)]; return dir(P, a[1] - b[1], b[0] - a[0], 0) }
  const archRing = (p: Part, P: Plane, c: number, z: number, r0: number, r1: number, foot: number, d0: number, d1: number, n: number) => { const f = (r: number): P2[] => (foot < z - 0.01 ? [[c - r, foot], ...arc(c, z, r, n), [c + r, foot]] : arc(c, z, r, n)); band(p, P, f(r1), f(r0), d0, d1) }
  /** The undersides of a ring's two feet. */
  const feet = (P: Plane, c: number, z: number, r0: number, r1: number, d0: number, d1: number) => { if (fine) for (const [a, b] of [[c - r1, c - r0], [c + r0, c + r1]]) W.quad(on(P, a, z, d0), on(P, b, z, d0), on(P, b, z, d1), on(P, a, z, d1)) }
  /** The black sheet over an arch: its edge only. */
  const lead = (P: Plane, l: P2[], d: number, inn: P2[]) => { if (fine) for (let i = 0; i < l.length - 1; i++) { S.quad(on(P, ...inn[i], d), on(P, ...inn[i + 1], d), on(P, ...l[i + 1], d), on(P, ...l[i], d)); soft(S, [on(P, ...l[i], d), on(P, ...l[i + 1], d), on(P, ...l[i + 1], 0), on(P, ...l[i], 0)], [up(P, l, i), up(P, l, i + 1), up(P, l, i + 1), up(P, l, i)])} }
  /** A turned baluster, standing a little in front of its wall. */
  const baluster = (P: Plane, u: number, z0: number, z1: number, r: number, d = r * 0.75, n = 4, short = false) => {
    const q = on(P, u, 0, d), h = z1 - z0, k = (t: number) => z0 + h * t
    lathe(W, [q[0], q[1]], fine ? short ? [[r * 1.1, k(0.05)], [r * 0.62, k(0.72)], [r * 1.1, z1]] : [[r, z0], [r * 1.12, k(0.34)], [r * 0.62, k(0.72)], [r * 1.1, z1]] : [[r, z0], [r * 1.1, k(0.35)], [r * 0.65, k(0.75)], [r * 1.1, z1]], fine ? n : 4, true)
  }
  const pillar = (P: Plane, u: number, z0: number, z1: number, r: number, d = r * 0.6) => { const q = on(P, u, 0, d); lathe(W, [q[0], q[1]], [[r, z0], [r, z1]], 4, true) }
  /** The corner stacks: column pairs in two tiers with a band of lozenges between. `us`: their places. */
  const stack = (P: Plane, us: number[], z = 13.6, h = 3.9) => {
    const a = Math.min(...us) - 0.42, b = Math.max(...us) + 0.42, m0 = z + h * 0.4, m1 = z + h * 0.6
    if (!fine) { for (const [x, y] of [[a + 0.1, (a + b) / 2 - 0.12], [(a + b) / 2 + 0.12, b - 0.1]]) W.quad(on(P, x, z, 0.08), on(P, y, z, 0.08), on(P, y, z + h, 0.08), on(P, x, z + h, 0.08)); if (b > 18.5) { const u = b - 0.1; W.quad(on(P, u, z, 0.08), on(P, u, z, 0), on(P, u, z + h, 0), on(P, u, z + h, 0.08)) } else if (a < -18.5) { const u = a + 0.1; W.quad(on(P, u, z, 0), on(P, u, z, 0.08), on(P, u, z + h, 0.08), on(P, u, z + h, 0)) } return }
    block(W, P, a - 0.05, b + 0.05, z - 0.25, z, 0, 0.62); block(W, P, a, b, m0, m1, 0, 0.56); block(W, P, a - 0.05, b + 0.05, z + h, z + h + 0.25, 0, 0.62)
    for (const u of us) { pillar(P, u, z, m0, 0.34, 0.2); pillar(P, u, m1, z + h, 0.34, 0.2); const c = (m0 + m1) / 2, r = (m1 - m0) * 0.4, t = on(P, u, c, 0.74), q = [[r, 0], [0, r], [-r, 0], [0, -r]].map(([x, y]) => on(P, u + x, c + y, 0.56)); q.forEach((e, i) => soft(W, [e, q[(i + 1) % 4], t], [0, 1, 2].map((j) => dir(P, j === 2 ? 0 : [1, 0, -1, 0][(i + j) % 4], j === 2 ? 0 : [0, 1, 0, -1][(i + j) % 4], 1)))) }
  }
  /** The teeth under a cornice. */
  const teeth = (P: Plane, a: number, b: number, z: number, h = 0.35, d = 0.14, step = 1.45, p = W) => {
    if (!fine) return
    const n = Math.max(1, Math.round((b - a) / step)), s = (b - a) / n
    for (let i = 0; i < n; i++) { const u = a + s * (i + 0.5), k = s * 0.33, A = (v: number) => on(P, u - k, v, 0), B = (v: number) => on(P, u + k, v, 0), C = (v: number) => on(P, u, v, d * 1.2), l = z - h; p.quad(A(l), C(l), C(z), A(z)); p.quad(C(l), B(l), B(z), C(z)); p.tri(A(l), B(l), C(l)) }
  }
  /** The stepped line of bricks over the upper windows. */
  const crenel = (P: Plane, c: number, w: number, z: number) => {
    if (!fine) return
    const n = Math.max(3, Math.round(w / 0.8)) | 1, s = w / n
    for (let i = 0; i < n; i++) { const u = c - w / 2 + s * i, a = z + (i % 2 ? 0.34 : 0); W.quad(on(P, u, a, 0.065), on(P, u + s, a, 0.065), on(P, u + s, a + 0.2, 0.065), on(P, u, a + 0.2, 0.065)) }
  }
  /** A kokoshnik: a pointed half-round gable with a round niche, its own small roof running back `b`. */
  const kok = (P: Plane, u: number, z: number, r: number, b = 0.9, lite = false, roof = S) => {
    const n = fine && r > 1.1 ? 6 : 4, top = arc(u, z, r, n).map(([x, y], i) => [x, i === n / 2 ? y + r * 0.2 : y] as P2)
    if (!fine) { const q = [[u - r, z], [u + r, z], [u + r * 0.5, z + r * 1.05], [u - r * 0.5, z + r * 1.05]].map(([x, y]) => on(P, x, y)) as [V3, V3, V3, V3]; W.quad(...q); S.quad(q[1], q[0], q[3], q[2]); return }
    const a = arc(u, z, r * (lite ? 0.66 : 0.72), n), D = -r * 0.3
    const o = top, m = on(P, u, z + r * 0.15, D), nn = a.map(([x, y]) => dir(P, u - x, z - y, r * 1.6))
    for (let i = 0; i < n; i++) {
      if (!lite) W.quad(on(P, ...a[i]), on(P, ...a[i + 1]), on(P, ...top[i + 1]), on(P, ...top[i])); else if (i) { W.tri(on(P, ...top[0]), on(P, ...top[i + 1]), on(P, ...top[i])); G.tri(on(P, ...a[0], 0.06), on(P, ...a[i + 1], 0.06), on(P, ...a[i], 0.06)) }
      if (!lite) soft(G, [m, on(P, ...a[i + 1]), on(P, ...a[i])], [P.n, nn[i + 1], nn[i]])
      soft(roof, [on(P, ...o[i], 0), on(P, ...o[i + 1], 0), on(P, ...o[i + 1], -b), on(P, ...o[i], -b)], [up(P, o, i), up(P, o, i + 1), up(P, o, i + 1), up(P, o, i)])
    }
    if (!lite) soft(G, [m, on(P, ...a[0]), on(P, ...a[n])], [P.n, nn[0], nn[n]])
  }
  const koks = (P: Plane, a: number, b: number, z: number, n: number, back?: number) => { if (!fine && n > 4) n -= 2; const s = (b - a) / n; for (let i = 0; i < n; i++) kok(P, a + s * (i + 0.5), z, s * 0.48, back ?? s * 0.77 + 0.45, s < 2)
    // the last ones run back past a hip of the roof, so their back ends show
    if (fine) for (const i of [0, n - 1]) { const u = a + s * (i + 0.5), r = s * 0.48, m = r > 1.1 ? 6 : 4, t = arc(u, z, r, m).map(([x, y], j) => on(P, x, j === m / 2 ? y + r * 0.2 : y, -(back ?? s * 0.77 + 0.45))); for (let j = 1; j < m; j++) S.tri(t[0], t[j], t[j + 1]) }
  }
  /** Square white coffers up a corner pier. */
  const coffers = (P: Plane, u: number, z0: number, z1: number, n: number, k = 0.42) => {
    if (!fine) return
    for (let i = 0; i < n; i++) {
      const c = z0 + ((z1 - z0) * (i + 0.5)) / n, sq = (r: number, d: number) => [[-r, -r], [r, -r], [r, r], [-r, r]].map(([x, y]) => on(P, u + x, c + y, d)), A = sq(k, 0.06), C = sq(k - 0.17, 0)
      const m = on(P, u, c, -0.04); for (let j = 0; j < 4; j++) W.tri(A[j], A[(j + 1) % 4], m); hold(W, (o) => { for (let j = 0; j < 4; j++) o.tri(A[(j + 1) % 4], A[j], m) }) // its back shows past the edge
    }
  }
  /** A sheet of wall with its windows; low: panes on a plain wall. */
  const pane = (P: Plane, a: number, b: number, z0: number, z1: number, L: Light[]) => {
    if (fine) { sheet(G, P, [[a, z1], [b, z1]], z0, L.map((l) => ({ depth: 0.34, fill: GL, rev: W, bars: W, ...l })), { seg: 4 }); return }
    G.quad(on(P, a, z0), on(P, b, z0), on(P, b, z1), on(P, a, z1)); for (const l of L) { const e = l.w / 2; (l.fill ?? GL).quad(on(P, l.u - e, l.sill, 0.08), on(P, l.u + e, l.sill, 0.08), on(P, l.u + e * 0.7, l.top, 0.08), on(P, l.u - e * 0.7, l.top, 0.08)) }
  }
  const twinL = (c: number, g = 1): Light[] => [-g, g].map((k) => ({ u: c + k, w: 0.98, sill: 4.55, top: 7.75, bars: undefined }))
  /** A capital under an arch: no top, the arch stands on it. */
  const cap = (P: Plane, u: number, w: number, z0: number, z1: number, d: number, top = false) => { if (top) W.quad(on(P, u - w, z1, d), on(P, u + w, z1, d), on(P, u + w, z1, 0), on(P, u - w, z1, 0)); block(W, P, u - w, u + w, z0, z1, 0, d, false); W.quad(on(P, u - w, z0, 0), on(P, u + w, z0, 0), on(P, u + w, z0, d), on(P, u - w, z0, d)) }
  /** What surrounds a pair of ground-floor windows: double arch on balusters, a toothed sill on brackets. */
  const twinO = (P: Plane, c: number, g = 1, one = false) => {
    const cs = one ? [0] : [-g, g], cols = one ? [-1, 1] : [-2 * g, 0, 2 * g], R = one ? 1.15 : g * 1.16
    for (const k of cs) { if (one) { band(W, P, ogee(c, 7.26, R, 0.4, 6), arc(c, 7.26, 0.68, 6), 0, 0.24); lead(P, ogee(c, 7.26, R + 0.08, 0.46, 6), 0.24, ogee(c, 7.26, R, 0.4, 6)) } else { if (!fine) archRing(W, P, c + k, 7.26, 0.6, R, 7.26, 0, 0.24, seg); else { const al = Math.acos(Math.min(0.99, g / (R + 0.08))), q = (r: number) => Array.from({ length: 5 }, (_, i) => { const a = k > 0 ? Math.PI - al - ((Math.PI - al) * i) / 4 : Math.PI - ((Math.PI - al) * i) / 4; return [c + k + r * Math.cos(a), 7.26 + r * Math.sin(a)] as P2 }), f = (r: number, e: number): P2[] => k > 0 ? [[c + k - e, 7.26], ...q(r)] : [...q(r), [c + k + e, 7.26]]; lead(P, q(R + 0.08), 0.24, q(R)); band(W, P, f(R, g), f(0.72, 0.72), 0, 0.24) } } }
    if (!fine) return
    for (const k of cols) { if (fine) baluster(P, c + k, 4.45, 6.95, 0.27, 0.27); if (fine) { cap(P, c + k, 0.34, 6.93, 7.26, 0.56, true) } }
    const a = c + cols[0] - 0.35, b = c + cols[cols.length - 1] + 0.35
    block(W, P, a, b, 4.02, 4.42, 0, 0.5); teeth(P, a, b, 4.02, 0.3, 0.2, 1.2)
    if (fine) { block(S, P, a, b, 4.42, 4.48, 0, 0.58); block(W, P, c - 0.3, c + 0.3, 3.35, 4.02, 0, 0.44) }
  }
  const hoodL = (c: number): Light => ({ u: c, w: 1.0, sill: 13, top: 15.5, fr: fine ? [0.16, 0.12] : undefined })
  /** An upper window between columns under a pair of small kokoshniks. */
  const hoodO = (P: Plane, c: number) => {
    for (const m of sides) { if (fine) { pillar(P, c + m * 1.0, 13.05, 16.2, 0.22, 0.2); block(W, P, c + m * 1.0 - 0.28, c + m * 1.0 + 0.28, 12.4, 13.05, 0, 0.46) } }
    if (!fine) { band(W, P, [[c - 1.3, 12.5], [c - 1.3, 17], [c, 18.2], [c + 1.3, 17], [c + 1.3, 12.5]], [[c - 0.7, 12.5], [c - 0.7, 15.4], [c, 15.9], [c + 0.7, 15.4], [c + 0.7, 12.5]], 0, 0.09); return }
    block(W, P, c - 1.35, c + 1.35, 16.2, 16.65, 0, 0.5)
    plate(W, P, [[c - 0.55, 17], [c + 0.55, 17], [c, 18.15]], 0, 0.28); for (const m of sides) kok(shift(P, 0, 0.3), c + m * 0.58, 16.66, 0.56, 0.3, true)
    crenel(P, c, 3.6, 18.1)
  }
  /** A tall window under an ogee hood on two balusters, as on the towers. */
  const ogee = (c: number, z: number, r: number, tip: number, n: number): P2[] => arc(c, z, r, n).map(([u, v], i) => [u, v + (i === n / 2 ? tip : Math.abs(i - n / 2) === 1 ? tip * 0.18 : 0)] as P2)
  const ogeeO = (P: Plane, c: number, z0: number, zs: number, r: number) => {
    const n = fine ? 8 : 4; band(W, P, ogee(c, zs, r, r * 0.35, n), arc(c, zs, r * 0.62, n), 0, 0.3); if (fine) lead(P, ogee(c, zs, r * 1.07, r * 0.42, n), 0.3, ogee(c, zs, r, r * 0.35, n))
    if (fine) for (const m of sides) { baluster(P, c + m * r * 0.82, z0, zs - 0.25, 0.24); cap(P, c + m * r * 0.82, 0.33, zs - 0.27, zs, 0.55, true) }
  }
  /** A great arch with a twin window. `z` springing, `r` outer radius. */
  const greatL = (c: number, z: number, top: number, sill: number): Light[] => [-0.72, 0.72].map((k) => ({ u: c + k, w: 1.1, sill, top }))
  const great = (P: Plane, c: number, z: number, r: number, foot: number, top: number, rose = false) => {
    archRing(W, P, c, z, r - 0.55, r, foot, 0, 0.3, fine ? 8 : 4); if (!fine) return
    lead(P, arc(c, z, r + 0.09, 8), 0.3, arc(c, z, r, 8))
    for (let i = 0; i < 7; i++) { const a = (Math.PI * (i + 0.5)) / 7, q = (x: number, y: number) => [c + (r - 0.62 + x) * Math.cos(a) - y * Math.sin(a), z + (r - 0.62 + x) * Math.sin(a) + y * Math.cos(a)] as P2; const A = q(-0.16, -0.14), B = q(0.1, -0.14), C = q(0.1, 0.14), E = q(-0.16, 0.14); W.quad(on(P, ...A, 0.2), on(P, ...B, 0.2), on(P, ...C, 0.2), on(P, ...E, 0.2)); W.quad(on(P, ...E, 0), on(P, ...A, 0), on(P, ...A, 0.2), on(P, ...E, 0.2)) }
    for (const k of [-0.72, 0.72]) archRing(W, P, c + k, top - 0.55, 0.55, 0.72, top - 0.55, 0, 0.18, 4)
    if (rose) lathe2(P, c, top + 0.62, [[0.42, 0.02], [0.42, 0.16], [0.26, 0.2], [0.2, 0.1], [0, 0.1]], W, 7)
  }
  /** A small turned solid on a wall, its axis pointing out. */
  const lathe2 = (P: Plane, u: number, z: number, prof: P2[], p: Part, n: number) => { for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, q = (k: number, t: number) => on(P, u + prof[k][0] * Math.cos(t), z + prof[k][0] * Math.sin(t), prof[k][1]); for (let k = 0; k < prof.length - 1; k++) { p.tri(q(k, a), q(k, b), q(k + 1, b)); if (prof[k + 1][0] > 1e-4) p.tri(q(k, a), q(k + 1, b), q(k + 1, a)) } } }
  /** A row of arches on stout balusters. `lit`: which ones hold a window. */
  const arcade = (P: Plane, us: number[], z0: number, zs: number, r: number, lit: number[]) => {
    const s = us[1] - us[0]
    for (const [i, u] of us.entries()) {
      if (!fine) { archRing(W, P, u, zs, r * 0.8, s * 0.49, zs, 0, 0.3, 2); if (lit.includes(i)) sheet(S, shift(P, 0, 0.08), head({ u, w: r * 1.5, sill: z0 + 0.3, top: zs + r * 0.7 }, 3), z0 + 0.3, []); continue }
      archRing(W, P, u, zs, r, s * 0.497, zs, 0, 0.38, 4)
    }
    for (let i = 0; i <= us.length; i++) { const u = us[0] + s * (i - 0.5), w = s / 2 - r; if (!fine) { W.quad(on(P, u - w * 0.7, z0, 0.09), on(P, u + w * 0.7, z0, 0.09), on(P, u + w * 0.7, zs, 0.09), on(P, u - w * 0.7, zs, 0.09)); continue } baluster(P, u, z0, zs - 0.35, w * 0.72, w * 0.55, 4, true); cap(P, u, w, zs - 0.37, zs, 0.62, true) }
  }

  /** Plugs that show only as slivers: the culling would drop them, so they come after it. */
  const late: (() => void)[] = []
  const hold = (p: Part, draw: (q: Part) => void) => { const q = new Part(); draw(q); late.push(() => { p.pos.push(...q.pos.map((v, i) => (i % 3 === 1 ? v + LIFT : v))); p.nrm.push(...q.nrm); p.uv.push(...q.uv) }) }

  // ===== domes =====
  /** An onion on its collar: `pr` [r, z] from the collar up to the ball. */
  const onion = (at: P2, pr: P2[], ball: number, br: number, tip: number, yaw = H, big = false) => {
    const k = thin(curve(pr, 3), fine ? (big ? 11 : 5) : big ? 6 : 4); if (!fine && big) k.unshift([k[0][0] * 0.76, k[0][1]]); if (fine) k.push([0, k[k.length - 1][1] + 0.03]); lathe(AU, at, k, fine ? (big ? 18 : ball > 40 ? 10 : 8) : big ? 11 : 6, true); if (!fine) { const w = br * 0.32, h = tip - ball, P: Plane = { o: [at[0], at[1], 0], u: [Math.cos(yaw), Math.sin(yaw), 0], n: [Math.sin(yaw), -Math.cos(yaw), 0] }, z = tip - h * 0.34, e = h * 0.25; lathe(AU, at, [[br * 1.2, ball - br], [0, tip]], 3); AU.quad(on(P, -e, z - w), on(P, e, z - w), on(P, e, z + w), on(P, -e, z + w)); AU.quad(on(P, e, z - w), on(P, -e, z - w), on(P, -e, z + w), on(P, e, z + w)) } else domeCross(AU, at, ball, tip, br, { yaw, fine: fine && (br > 0.33 || br < 0.25), span: 0.5 })
  }
  /** A drum: moulded collar, `n` arches on colonnettes, foot. */
  const drum = (at: P2, r: number, z0: number, zc: number, zn: number, eave: number, ze: number, n: number) => {
    const big = eave > 2.5
    const t = Math.PI / n
    if (!fine) { lathe(G, at, [[r, z0 - (big ? 1.6 : 0)], [r, zn]], 6, true); lathe(W, at, [[r, zn - 0.2], [eave, ze + 0.1]], 6, true); return }
    lathe(G, at, [[r, z0 - (big ? 1.6 : 0)], [r, zn]], n, true); const h = ze - zn
    lathe(W, at, r < 1.2 ? [[r * 0.9, zn - h * 0.2], [r + (eave - r) * 0.5, zn + h * 0.3], [eave, zn + h * 0.75], [eave, ze + 0.1], [eave * 0.9, ze + 0.12]] : [[r * 0.9, zn - h * 0.2], [r * 1.07, zn + h * 0.15], [r + (eave - r) * 0.5, zn + h * 0.4], [r + (eave - r) * 0.5, zn + h * 0.6], [eave, zn + h * 0.75], [eave, ze + 0.1], [eave * 0.9, ze + 0.12]], big ? 16 : 10, true)
    const zs = zc - r * 0.3, rr = r * 1.06, w = rr * Math.sin(t)
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n, P: Plane = { o: [at[0] + rr * Math.cos(t) * Math.cos(a), at[1] + rr * Math.cos(t) * Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }
      archRing(W, P, 0, zs, w * 0.66, w * 0.99, zs, -r * 0.06, Math.min(0.1, r * 0.1), big ? 3 : 2); feet(P, 0, zs, w * 0.66, w * 0.99, -r * 0.06, Math.min(0.1, r * 0.1))
      const b = a + t, c: P2 = [at[0] + rr * 1.02 * Math.cos(b), at[1] + rr * 1.02 * Math.sin(b)], k = Math.min(0.2, r * 0.085)
      lathe(W, c, r > 1.2 ? [[k, z0 - r * 0.1], [k * 1.15, zs], [0, zs + 0.05]] : [[k, z0 - 1.0], [k * 0.5, zs + 0.15]], 3, true)
    }
    if (r > 1.2) lathe(W, at, [[r, z0 - r * 0.3], [r * 1.2, z0 - r * 0.1], [r, z0 + 0.02]], 8, true)
  }
  /** A ring of kokoshniks on an eight-sided cornice. */
  const crown = (at: P2, r: number, z: number, n: number, back: number, scale = 0.95) => { if (!fine && r < 4) return; for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, c = r * Math.cos(Math.PI / n), P: Plane = { o: [at[0] + c * Math.cos(a), at[1] + c * Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }; kok(P, 0, z, r * Math.sin(Math.PI / n) * scale, back, true) } }

  // main dome
  lathe(S, [0, 0], fine ? [[5.1, 36.4], [4.95, 37.6], [4.95, 39.1], [4.2, 39.6]] : [[5, 36.4], [4.95, 39.5]], 8)
  if (fine) lathe(W, [0, 0], [[4.98, 39.1], [5.1, 39.3], [5.1, 39.5], [4, 39.7]], 8)
  crown([0, 0], 4.95, 39.5, 8, 1.6, 1); lathe(S, [0, 0], [[fine ? 4 : 4.95, 39.5], [fine ? 3.3 : 2.8, 42.2]], 8); drum([0, 0], 3.3, 42.5, 45.2, 46.2, 4.0, 48.0, fine ? 12 : 8)
  onion([0, 0], [[3.95, 47.6], [4.8, 48.4], [5.34, 49.6], [5.5, 50.9], [5.26, 52.1], [4.35, 53.7], [2.9, 55.2], [1.8, 56.2], [1.05, 57.3], [0.45, 58.6], [0.22, 60.1]], 60.35, 0.42, 64.1, H, true)
  // over the west door, and over the sanctuary
  const mid = (x: number, k: number, dz: number, foot: number) => {
    const z = (v: number) => 44.95 + dz - (44.95 - v) * k, at: P2 = [x, 0]
    lathe(G, at, fine ? [[2.5 * k, foot], [2.5 * k, z(26.9)]] : [[2.5 * k, foot], [2.5 * k, z(26.9)], [1.8 * k, z(27)]], 8); if (fine) lathe(W, at, [[2.5 * k, z(26.7)], [2.75 * k, z(27)], [2.75 * k, z(27.3)], [2, z(27.5)]], fine ? 12 : 8, true)
    drum(at, 2.14 * k, z(28.4), z(31), z(32.1), 2.95 * k, z(33.9), 8)
    onion(at, ([[2.85, 33.9], [3.4, 34.9], [3.61, 35.6], [3.52, 36.3], [3.07, 37.2], [2.06, 38.5], [1.04, 39.5], [0.5, 40.2], [0.22, 41]] as P2[]).map(([r, v]) => [r * k, z(v)] as P2), z(41.15), 0.4 * k, 44.95 + dz)
  }
  mid(-21.1, 1, 0, 23.4); mid(15.65, 0.9, 3, 29)
  crown([15.65, 0], 2.7, 31.1, 8, 0.8, 1); if (fine) lathe(W, [15.65, 0], [[2.45, 30.4], [2.75, 30.8], [2.75, 31.1], [2, 31.3]], 8)
  for (const x of sides) for (const y of sides) {
    { // on the roof of the cube
      const a: P2 = [x * 8.1, y * 8.1]
      for (const [z, r, n] of [[29.9, 2.5, 4], [32.1, 2.05, 8]]) { if (n === 4) for (const P of [PX(x, 8.1 + 2, y * 8.1), PY(y, 8.1 + 2, x * 8.1), PX(-x, -(8.1 - 2), y * 8.1), PY(-y, -(8.1 - 2), x * 8.1)]) { const Q = P; if (fine) for (const m of sides) kok(Q, m * 0.95, z, 0.92, 0.9, true) } else crown(a, r, z, n, 0.9, 1) }
      box(S, a[0] - 1.9, a[0] + 1.9, a[1] - 1.9, a[1] + 1.9, 29, 30.9); lathe(W, a, fine ? [[1.9, 30.8], [2.12, 31.8], [2.12, 32.1], [1.2, 32.9]] : [[2.1, 30.8], [1.1, 33]], fine ? 8 : 6)
      drum(a, 1.12, 33.9, 35.9, 36.8, 1.5, 37.9, 8); lathe(G, a, [[1.12, 32.4], [1.12, 34]], fine ? 8 : 6)
      onion(a, [[1.45, 37.7], [1.96, 38.6], [2.08, 39.2], [1.87, 39.9], [1.27, 40.8], [0.45, 41.7], [0.16, 42.7]], 42.9, 0.32, 46)
    }
    { // on the corner blocks
      const a: P2 = [x * 13.9, y * 13.9]
      lathe(W, a, fine ? [[1.55, 24.6], [1.68, 26.75], [1.98, 26.95], [1.98, 27.3], [1.1, 27.4]] : [[1.55, 24.6], [1.95, 27.5]], fine ? 8 : 6); crown(a, 1.95, 27.33, 8, 0.78, 1); lathe(G, a, fine ? [[1.15, 27.3], [1.15, 28.35]] : [[1.95, 27.5], [1.15, 28.35]], fine ? 8 : 6)
      drum(a, 1.15, 28.3, 30, 30.6, 1.6, 31.4, 8)
      onion(a, [[1.55, 31.2], [1.9, 31.7], [2.09, 32.2], [1.76, 33.1], [1.12, 33.8], [0.42, 34.5], [0.16, 35.4]], 35.6, 0.3, 38.7)
    }
  }

  // ===== lower storey =====
  /** The plan of the ground floor, counter-clockwise from the middle of the south side; `s` mirrors it. */
  const E1: P2[] = [[10, 19.1], [19.1, 19.1], [19.1, 12.4], [22.2, 12.4], [22.2, 6.2], [27.6, 6.2]], W1: P2[] = [[10, 19.1], [19.1, 19.1], [19.1, 12.6], [20.1, 12.6], [20.1, 10.9], [24.8, 10.9]]
  const run = (e: P2[], x: number): P2[] => { const a = e.map(([p, q]) => [x * p, -x * q] as P2); return [...a, ...[...e].reverse().map(([p, q]) => [x * p, x * q] as P2)] } // both halves of one end, counter-clockwise
  const east = run(E1, 1), west = run(W1, -1), all: P2[] = [[0, -18.3], [10, -18.3], ...east, [10, 18.3], [-10, 18.3], ...west, [-10, -18.3], [0, -18.3]]
  // the map's ground covers the ledge of the base round the apse, so there it is steep
  const ground = (l: P2[], o: number) => { girdle(F, l, [[fine ? o - 0.07 : o, -LIFT], [fine ? o - 0.07 : o, 0]]); girdle(S, l, fine ? [[o - 0.07, 0], [o - 0.07, 1.28], [o, 1.3], [o, 2.6], [0, 2.95]] : [[o, 0], [o, 2.6], [0, 2.9]]) }
  all.splice(1, 0, [4.6, -18.3]); const nE = 1, nF = all.findIndex(([x, y]) => x === 19.1 && y === 12.4)
  ground(all.slice(0, nE + 1), 0.34); ground(all.slice(nE, nF + 1), 0.12); ground(all.slice(nF), 0.34)
  const CORN: P2[] = fine ? [[0, 9.1], [0.14, 10], [0.3, 10.2], [0.62, 10.95], [0.62, 11.35]] : [[0, 9.15], [0.12, 10.1], [0.62, 11.35]]
  const closeS = (l: P2[]): P2[] => [[l[0][0], Math.sign(l[0][1]) * 14.6], ...l, [l[l.length - 1][0], Math.sign(l[l.length - 1][1]) * 14.6]]
  const [eA, eB] = [east.slice(0, 6), east.slice(6)], nib = (y: number): P2[] => [[27.6, y], [27, y]]
  for (const l of [[closeS(east)[0], ...eA, ...nib(-4.7)], [...nib(4.7).reverse(), ...eB, closeS(east).at(-1)!], closeS(west)]) { girdle(W, l, CORN); girdle(S, l, fine ? [[0.7, 11.35], [0.7, 11.5], [0, 11.75]] : [[0.62, 11.35], [0, 11.75]]) }
  const G0 = 2.7, G1 = 9.15
  const plain = (a: P2, b: P2, z0: number, z1: number, p = G) => p.quad([...a, z0] as V3, [...b, z0] as V3, [...b, z1] as V3, [...a, z1] as V3)
  /** The stacked brown courses of a corner. */
  const slabs = (x: number, y: number) => {
    const n = fine ? 5 : 2, z0 = 4.2, z1 = 10.25, o: P2[] = []
    for (let i = 0; i < n; i++) { const a = z0 + ((z1 - z0) * i) / n, h = (z1 - z0) / n, e = 0.56 - (0.1 * i) / n; if (fine) o.push([Math.max(0.16, e - 0.4), a], [e, a + h * 0.45], [e, a + h * 0.62]); else o.push([0.16, a], [e, a + h * 0.55]) }
    o.push([0.16, z1])
    const q = ([[18.4, 16.95], [19.1, 16.95], [19.1, 19.1], [16.95, 19.1], [16.95, 18.4]] as P2[]).map(([p, r]) => [x * p, y * r] as P2); girdle(BR, x * y > 0 ? q : q.reverse(), o)
    const f = ([[10.1, 19.1], [19.1, 19.1], [19.1, 12.62]] as P2[]).map(([p, r]) => [x * p, y * r] as P2), skew = x < 0 && y < 0 ? ([[-19.1, -16.3], [-19.1, -19.1], [-10.1, -19.1]] as P2[]) : x * y > 0 ? f.reverse() : f
    const sk: P2[] = x > 0 && y < 0 ? [[0.1, 2.7], ...(fine ? [[0.36, 2.7]] as P2[] : []), [0.5, 4.02], [0, 4.2]] : fine ? [[0.1, 2.7], [0.36, 2.7], [1.0, 2.86], [1.0, 3.02], [0.5, 3.4], [0.85, 3.55], [0.85, 3.7], [0.3, 4.1], [0, 4.2]] : [[0.1, 2.7], [1.0, 2.9], [0, 4.2]]; girdle(BR, skew, sk)
    for (const e of [0, 1]) { const a = skew[e ? 2 : 0], m = skew[1], t = [a[0] - m[0], a[1] - m[1]], k = Math.hypot(t[0], t[1]), n = e ? [-t[1] / k, t[0] / k] : [t[1] / k, -t[0] / k], n2 = [e ? -n[0] : -n[0], e ? -n[1] : -n[1]], q = (o: number, z: number): V3 => [a[0] + n2[0] * o, a[1] + n2[1] * o, z]; for (let i = 0; i < sk.length - 1; i++) { const [A, B, C, D] = [q(0, sk[i][1]), q(sk[i][0], sk[i][1]), q(sk[i + 1][0], sk[i + 1][1]), q(0, sk[i + 1][1])]; e ? BR.quad(B, A, D, C) : BR.quad(A, B, C, D) } } // closed ends
  }
  for (const s of sides) { // north and south
    const P = PY(s, 19.1), A = PY(s, 18.3)
    for (const m of sides) {
      pane(P, m > 0 ? 10 : -19.1, m > 0 ? 19.1 : -10, G0, G1, twinL(m * 14.1, 0.98)); twinO(P, m * 14.1, 0.98); teeth(P, m > 0 ? 10 : -19.1, m > 0 ? 19.1 : -10, 9.14)
      plain([-m * s * 10, s * (m > 0 ? 18.3 : 19.1)], [-m * s * 10, s * (m > 0 ? 19.1 : 18.3)], G0, 11)
      // the low side aisle between the blocks
      const a = m > 0 ? 4.4 : -10, b = m > 0 ? 10 : -4.4, L: Light[] = [6.1, 8.55].map((u) => ({ u: m * u, w: 1.3, sill: 4.2, top: 6.8 }))
      pane(A, a, b, G0, 8.4, L); for (const l of L) { archRing(W, A, l.u, l.top - 0.65, 0.68, 1.1, l.top - 0.65, 0, 0.2, seg); if (fine) block(W, A, l.u - 0.9, l.u + 0.9, 3.95, 4.15, 0, 0.3) }
      teeth(A, a, b, 7.55, 0.25)
    }
    pane(A, -4.4, 4.4, G0, 8.4, [{ u: 0, w: 2.3, sill: 2.7, top: 6.6, fill: WD, bars: undefined }]); archRing(W, A, 0, 5.45, 1.16, 1.5, 2.75, 0, 0.18, seg)
    const ln = ([[10, 18.3], [-10, 18.3]] as P2[]).map(([x, y]) => [x * s, y * s] as P2)
    girdle(W, ln, [[0, 7.5], [0.12, 7.54], [0.12, 7.9], [0.5, 8.3], [0.5, 8.55]]); girdle(S, ln, [[0.5, 8.55], [0.56, 8.58], [0.56, 8.66], [-3.8, 10.5]])
    for (const x of sides) slabs(x, s)
  }
  // east and west ends of the corner blocks
  const ends = (P: Plane, e: number, m: number, door = false) => { const a = m > 0 ? e : -19.1, b = m > 0 ? 19.1 : -e; pane(P, a, b, G0, G1, twinL(m * 15, 0.98)); twinO(P, m * 15, 0.98); teeth(P, a, b, 9.14); if (door) return }
  for (const m of sides) {
    ends(PX(1, 19.1), 12.4, m); ends(PX(-1, 19.1), 12.6, m)
    // eastern annexes
    const A = PX(1, 22.2); pane(A, m > 0 ? 6.2 : -12.4, m > 0 ? 12.4 : -6.2, G0, G1, twinL(m * 8.5, 0.95)); twinO(A, m * 8.5, 0.95); teeth(A, m > 0 ? 6.2 : -12.4, m > 0 ? 12.4 : -6.2, 9.14)
    if (fine) { block(G, A, m > 0 ? 10.85 : -12.4, m > 0 ? 12.4 : -10.85, 2.9, 9.5, 0, 0.25); coffers(shift(A, 0, 0.25), m * 11.6, 3.2, 9.2, 4) }
    const B = PY(m, 12.4); { const c = -m * 20.65; pane(B, Math.min(-m * 19.1, -m * 22.2), Math.max(-m * 19.1, -m * 22.2), G0, G1, []); coffers(B, c - m * 0.7, 3.2, 9.2, 4) }
    // the sanctuary's sides
    const C = PY(m, 6.2), c = -m * 24.3; pane(C, Math.min(-m * 22.2, -m * 27.6), Math.max(-m * 22.2, -m * 27.6), G0, G1, [{ u: c, w: 1.05, sill: 4.55, top: 7.75, fr: fine ? [0.12, 0.1] : undefined }]); twinO(C, c, 1, true); coffers(C, -m * 26.75, 3.2, 9.2, 4)
    // western annexes, and the wall with the main door between them
    if (m > 0) { const Q = PX(-1, 24.8); pane(Q, -4, 4, G0, 11, [{ u: 0, w: 2.3, sill: 2.7, top: 6.6, fill: WD, bars: undefined }]); archRing(W, Q, 0, 5.45, 1.16, 1.5, 2.75, 0, 0.18, seg) }
    const D = PX(-1, 24.8); pane(D, m > 0 ? 4 : -10.9, m > 0 ? 10.9 : -4, G0, G1, twinL(m * 7, 0.95)); twinO(D, m * 7, 0.95); teeth(D, m > 0 ? 4 : -10.9, m > 0 ? 10.9 : -4, 9.14)
    if (fine) { block(G, D, m > 0 ? 9.5 : -10.9, m > 0 ? 10.9 : -9.5, 2.9, 9.5, 0, 0.2); coffers(shift(D, 0, 0.2), m * 10.2, 3.2, 9.2, 4) }
    const K = PY(m, 10.9), k = m * 22.1; pane(K, Math.min(m * 20.1, m * 24.8), Math.max(m * 20.1, m * 24.8), G0, G1, [{ u: k, w: 1.05, sill: 4.55, top: 7.75, fr: fine ? [0.12, 0.1] : undefined }]); twinO(K, k, 1, true); coffers(K, m * 24.15, 3.2, 9.2, 4)
    teeth(K, Math.min(m * 20.1, m * 24.8), Math.max(m * 20.1, m * 24.8), 9.14)
    const T = PX(-1, 20.1); pane(T, m > 0 ? 10.9 : -12.6, m > 0 ? 12.6 : -10.9, G0, G1, []); coffers(T, m * 11.75, 3.2, 9.2, 4, 0.36)
    const J = PY(m, 12.6); G.quad(on(J, m > 0 ? 19.1 : -20.1, G0), on(J, m > 0 ? 20.1 : -19.1, G0), on(J, m > 0 ? 20.1 : -19.1, 21), on(J, m > 0 ? 19.1 : -20.1, 21))
    // roofs of the annexes
    const q = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => { const v: V3[] = [[x0, m * y0, z0], [x1, m * y0, z1], [x1, m * y1, z1], [x0, m * y1, z0]]; m * (x1 - x0) > 0 ? S.quad(v[0], v[1], v[2], v[3]) : S.quad(v[3], v[2], v[1], v[0]) }
    q(22.3, 11.5, 5.5, 12.5, 11.74, 11.74); q(-24.9, -19, 4.5, 11, 11.74, 11.74); q(-20.2, -19, 11, 12.7, 11.74, 11.74)
  }
  { // the sanctuary's front
    const P = PX(1, 27.6), X = 27.6
    pane(P, -6.2, 6.2, G0, 11.4, [{ u: 0, w: 1.35, sill: 5.7, top: 9.1, fill: WD, depth: 0.45, bars: undefined }])
    if (fine) { plate(RO, P, [[-0.32, 6.2], [0.32, 6.2], [0.3, 7.7], [-0.3, 7.7]], -0.45, -0.38); lathe2(P, 0, 8.05, [[0.26, -0.45], [0.26, -0.37], [0, -0.37]], W, 8) }
    archRing(W, P, 0, 9, 0.85, 1.25, 8.9, 0, 0.35, seg * 2); archRing(W, P, 0, 9, 1.55, 2.0, 8.9, 0, 0.55, seg * 2); feet(P, 0, 8.9, 0.85, 1.25, 0, 0.35); feet(P, 0, 8.9, 1.55, 2.0, 0, 0.55); if (fine) band(S, P, arc(0, 9, 2.1, 12), arc(0, 9, 1.93, 12), 0, 0.8, false)
    for (const m of sides) { baluster(P, m * 1.5, 5.75, 8.5, 0.5, 0.45, 10); block(W, P, m * 1.5 - 0.55, m * 1.5 + 0.55, 8.5, 8.92, 0, 0.95); block(G, P, m * 1.5 - 0.6, m * 1.5 + 0.6, 4.75, 5.75, 0, 1.0); block(W, P, m * 1.5 - 0.65, m * 1.5 + 0.65, 3.6, 4.75, 0, fine ? 0.7 : 0.5) }
    block(W, P, -4.7, 4.7, 4.3, 4.7, 0, 0.35); teeth(P, -4.7, 4.7, 4.3, 0.35, 0.22, 0.72)
    for (const m of sides) { block(G, P, m * 5.5 - 0.8, m * 5.5 + 0.8, 2.6, 9.4, 0, 0.3); coffers(shift(P, 0, 0.3), m * 5.5, 3.2, 9.2, 4) }
    // the three-lobed gable with its ogee tip, and the roof behind it
    const half = (k: number): P2[] => [[6.2, 11.4], [6.05, 12.6], [5.55, 13.7], [4.75, 14.5], [3.95, 14.9], [3.55, 15.9], [2.8, 16.8], [1.8, 17.4], [0.9, 17.85], [0, 18.6]].map(([u, z], i) => [u * (1 - k * 0.13), 11.4 + (z - 11.4) * (1 - k * 0.13) - (i === 9 ? k * 0.12 : 0)] as P2)
    const full = (k: number): P2[] => { const h = half(k); return [...h.map(([u, z]) => [-u, z] as P2), ...h.slice(0, -1).reverse()] }
    const o = fine ? full(0) : full(0).filter((_, i) => [0, 2, 4, 6, 9, 12, 14, 16, 18].includes(i)), pick = (k: number) => fine ? full(k) : full(k).filter((_, i) => [0, 2, 4, 6, 9, 12, 14, 16, 18].includes(i))
    sheet(G, P, o, 11.3, []); band(W, P, o, pick(1), 0, 0.45); if (fine) { band(W, P, pick(1), pick(1.5), 0, 0.3); band(W, P, pick(2.6), pick(3.2), 0, 0.22) }
    { const o = pick(-0.12), E = fine ? 0.45 : 0.15; for (let i = 0; i < o.length - 1; i++) S.quad([X + E, ...o[i]] as V3, [X + E, ...o[i + 1]] as V3, [18, ...o[i + 1]] as V3, [18, ...o[i]] as V3); const q = pick(0); for (let i = 0; i < o.length - 1; i++) S.quad([X + E, ...q[i]] as V3, [X + E, ...q[i + 1]] as V3, [X + E, ...o[i + 1]] as V3, [X + E, ...o[i]] as V3) }
    late.push(() => { for (const m of sides) { const v = ([[5.55, 11.4], [6.29, 11.4], [fine ? 6.14 : 5.97, 12.6], [5.6, 13.74]] as P2[]).map(([y, z]) => [18, m * y, z + LIFT] as V3); m > 0 ? S.quad(v[3], v[2], v[1], v[0]) : S.quad(v[0], v[1], v[2], v[3]) } }) // the roof's back end beside the tower
    const at: P2 = [24.3, 0]
    lathe(S, at, [[1.5, 16.5], [1.5, 18.4], [1.15, 18.9]], fine ? 12 : 8, true); lathe(W, at, [[1.12, 18.8], [1.35, 18.95], [1.35, 19.3], [1.05, 19.5]], fine ? 12 : 8, true); lathe(G, at, [[1.05, 19.4], [1.05, 21.6]], fine ? 12 : 8, true); lathe(W, at, [[1.05, 21.4], [1.2, 21.6], [1.35, 21.8], [1.35, 22.25], [0.6, 22.4]], fine ? 12 : 8, true)
    onion(at, [[1.25, 22.1], [1.8, 22.7], [2.0, 23.4], [1.8, 24.1], [1.2, 24.8], [0.45, 25.3], [0.18, 25.9]], 26.1, 0.32, 28.6)
  }

  // ===== upper storey =====
  const U0 = 11.6, half2 = (x: number, l: P2[]) => run(l, x)
  const eu = half2(1, [[0, 14.6], [10, 14.6], [10, 19.1], [19.1, 19.1], [19.1, 10], [11.6, 10], [11.6, 5.6], [21.4, 5.6]]), wu = half2(-1, [[0, 14.6], [10, 14.6], [10, 19.1], [19.1, 19.1], [19.1, 12.6], [20.1, 12.6], [20.1, 4.8], [25.7, 4.8]])
  const TOP: P2[] = fine ? [[0, 20], [0.14, 20.55], [0.62, 21.1], [0.62, 21.4]] : [[0, 19.95], [0.62, 21.1], [0.62, 21.4]]
  for (const l of [eu, wu]) { girdle(W, l, TOP); girdle(S, l, fine ? [[0.7, 21.38], [0.7, 21.52], [-0.3, 21.7]] : [[0.62, 21.4], [-0.3, 21.7]]); girdle(W, l, fine ? [[0, 19.05], [0.2, 19.15], [0, 19.6]] : [[0.09, 19.05], [0.09, 19.5]]) }
  for (const l of [[[10, 14.6], [10, 19.1], [19.1, 19.1], [19.1, 10], [11.6, 10]], [[10, 14.6], [10, 19.1], [19.1, 19.1], [19.1, 12.6]].map(([a, b]) => [-a, b])] as P2[][]) for (const s of sides) { if (!fine) continue; const q = l.map(([a, b]) => [a, s * b] as P2), ccw = (l[0][0] > 0) === (s > 0) ? [...q].reverse() : q; girdle(W, ccw, fine ? [[0, 12.1], [0.22, 12.16], [0.22, 12.45], [0.12, 12.5], [0.12, 12.72], [0, 12.8]] : [[0.09, 12.1], [0.09, 12.7]]) }
  for (const s of sides) {
    const P = PY(s, 19.1), A = PY(s, 14.6)
    for (const m of sides) {
      pane(P, m > 0 ? 10 : -19.1, m > 0 ? 19.1 : -10, U0, 20.2, [hoodL(m * 14.55)]); hoodO(P, m * 14.55); stack(P, [m * 10.55, m * 11.5]); stack(P, [m * 17.6, m * 18.55])
      koks(shift(P, 0, 0.3), m > 0 ? 9.8 : -19.5, m > 0 ? 19.5 : -9.8, 21.52, 6)
      // the block's face to the recess
      const I = PX(-m, -10), y = s * -m; pane(I, Math.min(y * 14.6, y * 19.1), Math.max(y * 14.6, y * 19.1), 8.4, 20.2, [])
      if (fine) koks(shift(I, 0, 0.3), Math.min(y * 14.9, y * 19.4), Math.max(y * 14.9, y * 19.4), 21.52, 3)
      great(A, m * 5.6, 15.1, 2.6, 12, 15.2, true)
    }
    pane(A, -10, 10, 10, 20.2, sides.flatMap((m) => greatL(m * 5.6, 15.1, 15.2, 12.2)))
    { const z = 21.48, a: V3[] = [[-10.5, s * 14.9, z], [10.5, s * 14.9, z], [10.5, s * 11.5, z + 0.7], [-10.5, s * 11.5, z + 0.7]]; s < 0 ? S.quad(a[0], a[1], a[2], a[3]) : S.quad(a[1], a[0], a[3], a[2]) }
  }
  for (const m of sides) {
    { // east side of the blocks, and their face to the sanctuary tower
      const P = PX(1, 19.1); pane(P, m > 0 ? 10 : -19.1, m > 0 ? 19.1 : -10, U0, 20.2, [hoodL(m * 14.75)]); hoodO(P, m * 14.75); stack(P, [m * 10.55, m * 11.5]); stack(P, [m * 17.6, m * 18.55]); koks(shift(P, 0, 0.3), m > 0 ? 9.8 : -19.5, m > 0 ? 19.5 : -9.8, 21.52, 6)
      const I = PY(-m, -10), a = m * 11.6, b = m * 19.1; pane(I, Math.min(a, b), Math.max(a, b), 11.4, 20.2, [])
      const C = PX(1, 11.6); pane(C, m > 0 ? 5.6 : -10, m > 0 ? 10 : -5.6, 11.4, 20.2, []); crenel(C, m * 7.8, 3.4, 18.1)
    }
    { // west
      const P = PX(-1, 19.1); pane(P, m > 0 ? 12.6 : -19.1, m > 0 ? 19.1 : -12.6, U0, 20.2, [hoodL(m * 15)]); hoodO(P, m * 15); stack(P, [m * 17.6, m * 18.55]); koks(shift(P, 0, 0.3), m > 0 ? 12.6 : -19.5, m > 0 ? 19.5 : -12.6, 21.52, 4)
      const A = PX(-1, 20.1); pane(A, m > 0 ? 4.8 : -12.6, m > 0 ? 12.6 : -4.8, U0, 20.2, greatL(m * 7.6, 16.1, 16.3, 12.8)); great(A, m * 7.6, 16.1, 2.7, 12.6, 16.3); stack(A, [m * 11.05, m * 12.0])
    }
    // west tower's sides, sanctuary tower's sides
    const T = PY(m, 4.8), c = m * 22.5; pane(T, Math.min(m * 20.1, m * 25.7), Math.max(m * 20.1, m * 25.7), U0, 20.2, [{ u: c, w: 1.3, sill: 12.4, top: 15.5 }]); ogeeO(T, c, 12.5, 14.95, 1.35); crenel(T, c, 3.2, 17.9); coffers(T, m * 25.05, 12.2, 18.9, 5, 0.36)
    const V = PY(m, 5.6); pane(V, Math.min(-m * 11.6, -m * 21.4), Math.max(-m * 11.6, -m * 21.4), 11.4, 20.2, []); crenel(V, -m * 17, 6.2, 18.1); stack(V, [-m * 20.8])
  }
  { // west tower's front
    const P = PX(-1, 25.7); pane(P, -4.8, 4.8, U0, 20.2, [{ u: 0, w: 1.5, sill: 12.4, top: 15.5 }]); ogeeO(P, 0, 12.5, 14.95, 1.5); crenel(P, 0, 3.6, 17.9); for (const m of sides) coffers(P, m * 4.1, 12.2, 18.9, 5, 0.36)
    const E = PX(1, 21.4); pane(E, -5.6, 5.6, 11.4, 20.2, []); for (const m of sides) { stack(E, [m * 4.05, m * 5.0]); crenel(E, m * 2.2, 3, 18.1) }
  }

  // ===== above the main cornice =====
  const roof = (p: Part, a: [number, number, number, number], z0: number, c: P2, r: number, z1: number) => { const A: V3[] = [[a[0], a[2], z0], [a[1], a[2], z0], [a[1], a[3], z0], [a[0], a[3], z0]], B: V3[] = [[c[0] - r, c[1] - r, z1], [c[0] + r, c[1] - r, z1], [c[0] + r, c[1] + r, z1], [c[0] - r, c[1] + r, z1]]; for (let i = 0; i < 4; i++) p.quad(A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]) }
  for (const x of sides) for (const y of sides) { const a = x > 0 ? 10.1 : 11.2; roof(S, [Math.min(x * 10.1, x * 19), Math.max(x * 10.1, x * 19), Math.min(y * a, y * 19), Math.max(y * a, y * 19)], 21.68, [x * 13.9, y * 13.9], 0.95, 26.3) }
  const ring = (x0: number, x1: number, y: number): P2[] => [[x0, -y], [x1, -y], [x1, y], [x0, y]]
  const closeR = (r: P2[], st: P2[], p: Part) => mould(p, r as [number, number][], st as [number, number][])
  const upper = (x0: number, x1: number, y: number, z0: number, zc: number, z1: number) => { const r = ring(x0, x1, y); closeR(r, [[0, z0], [0, zc]], G); closeR(r, fine ? [[0, zc], [0.16, zc + 0.05], [0.16, zc + 0.7], [0.3, zc + 0.9], [0.62, z1 - 0.35], [0.62, z1]] : [[0, zc], [0.16, zc + 0.05], [0.62, z1 - 0.35], [0.62, z1]], W); closeR(r, [[0.62, z1], [0.68, z1 + 0.02], [0.68, z1 + 0.1], [-0.4, z1 + 0.3]], S) }
  // the cube
  upper(-11.6, 11.6, 11.6, 21, 26.3, 28.4)
  for (const s of sides) {
    const P = PY(s, 11.6), us = [-3, -2, -1, 0, 1, 2, 3].map((k) => k * 2.48); arcade(P, us, 22.3, 24.5, 0.82, [2, 3, 4]); if (fine) for (const k of [2, 3, 4]) sheet(GL, shift(P, 0, 0.07), head({ u: us[k], w: 1.05, sill: 22.6, top: 24.95 }, 6), 22.6, [])
    if (fine) for (const k of [-3, -2, -1, 0, 1, 2, 3]) crenel(P, k * 2.48, 1.9, 25.75)
    koks(shift(P, 0, 0.35), -11.95, 11.95, 28.5, 10)
    const Q = PX(s, 11.6); koks(shift(Q, 0, 0.35), -11.95, 11.95, 28.5, 10); if (s > 0) for (const m of sides) arcade(Q, m > 0 ? [7.1, 9.58] : [-9.58, -7.1], 22.3, 24.5, 0.82, [])
  }
  roof(S, [-11.6, 11.6, -11.6, 11.6], 28.6, [0, 0], 3.2, 38.1)
  // west tower's top
  closeR(ring(-25.7, -16.5, 4.8), [[0, 21], [0, 22.7]], G); closeR(ring(-25.7, -16.5, 4.8), fine ? [[0, 22.6], [0.2, 22.7], [0.5, 23.1], [0.5, 23.4]] : [[0, 22.6], [0.5, 23.1], [0.5, 23.4]], W); closeR(ring(-25.7, -16.5, 4.8), [[0.5, 23.4], [0.56, 23.42], [0.56, 23.5], [-0.4, 23.6]], S)
  for (const [P, c] of [[PX(-1, 25.7), 0], [PY(1, 4.8), 21.1], [PY(-1, 4.8), -21.1], [PX(1, -16.5), 0]] as [Plane, number][]) { koks(shift(P, 0, 0.2), c - 4.75, c + 4.75, 23.5, 3); if (fine && c === 0 || fine) for (let i = -2; i <= 2; i++) { const u = c + i * 1.75; coffers(P, u, 21.62, 22.58, 1, 0.42) } }
  roof(S, [-25.6, -16.6, -4.7, 4.7], 23.55, [-21.1, 0], 1.6, 26.8)
  // west roof behind the tower
  for (const m of sides) { const v: V3[] = [[-20.1, 0, 21.5], [-11.5, 0, 23.2], [-11.5, m * 12.6, 23.2], [-20.1, m * 12.6, 21.5]]; m > 0 ? S.quad(v[0], v[1], v[2], v[3]) : S.quad(v[3], v[2], v[1], v[0]) }
  // sanctuary tower's top
  upper(11, 21.4, 5.6, 21, 25.7, 27.6)
  { const E = PX(1, 21.4); if (fine) arcade(E, [-2.85, -0.95, 0.95, 2.85], 22, 24.3, 0.66, []); for (const m of sides) { stack(E, [m * 4.45, m * 5.15], 22.1, 3.4); const V = PY(m, 5.6), us = [13.1, 15, 16.9, 18.8].map((x) => -m * x).sort((a, b) => a - b); if (fine) arcade(V, us, 22, 24.3, 0.66, [1, 2]); if (fine) for (const k of [1, 2]) sheet(GL, shift(V, 0, 0.07), head({ u: us[k], w: 0.85, sill: 22.3, top: 24.65 }, 6), 22.3, []); stack(V, [-m * 20.75], 22.1, 3.4); koks(shift(V, 0, 0.35), Math.min(-m * 11.9, -m * 21.75), Math.max(-m * 11.9, -m * 21.75), 27.7, 5) }
    koks(shift(E, 0, 0.35), -5.95, 5.95, 27.7, 6); roof(S, [11, 21.4, -5.6, 5.6], 27.8, [15.65, 0], 1.4, 31) }

  // ===== the porches =====
  /** `O` its frame: u across, d outward from the wall behind; `open`: the pillars stand free; `floor`: the base under it. */
  const porch = (O: Plane, D: number, kind: 'west' | 'north' | 'south') => {
    const hw = 4.3, C = on(O, 0, 0, D / 2 + 0.1), at: P2 = [C[0], C[1]], yaw = Math.abs(O.n[1]) > 0.5 ? 0 : H
    const side = (m: number): Plane => { const a = on(O, m * hw, 0, m > 0 ? D : 0), b = on(O, m * hw, 0, m > 0 ? 0 : D); return plane(a, b) }
    const P = shift(O, 0, D), faces: [Plane, number, number][] = [[P, 0, hw], [side(1), D / 2, D / 2], [side(-1), D / 2, D / 2]]
    const q = (u: number, d: number): P2 => { const v = on(O, u, 0, d); return [v[0], v[1]] }, line = (e: number): P2[] => [q(-hw - e, 0), q(-hw - e, D + e), q(hw + e, D + e), q(hw + e, 0)]
    girdle(F, line(fine ? 0.28 : 0.35), [[0, -LIFT], [0, fine ? 0.02 : 0]]); girdle(S, line(0.35), fine ? [[-0.07, 0.02], [-0.07, 1.28], [0, 1.3], [0, 2.5], [0.08, 2.55], [0.08, 2.65]] : [[0, 0], [0, 2.65]])
    { const a = line(fine ? 0.43 : 0.35).map(([x, y]) => [x, y, 2.65] as V3); PV.quad(a[0], a[1], a[2], a[3]) }
    const ps: P2[] = [[-hw + 0.75, D - 0.75], [hw - 0.75, D - 0.75], [-hw + 0.75, 0.75], [hw - 0.75, 0.75]]
    for (const [u, d] of ps) {
      const c = q(u, d), sq = (r: number): P2[] => [[c[0] - r, c[1] - r], [c[0] + r, c[1] - r], [c[0] + r, c[1] + r], [c[0] - r, c[1] + r]]
      if (!fine && d < 1) { if (kind !== 'south') closeR(sq(0.65), [[0, 2.65], [0, 7.05]], W); continue }
      if (!fine) void 0; else
      closeR(sq(0.82), [[0, 2.65], [0, 3.45], [-0.3, 3.5]], G)
      lathe(W, c, fine ? [[0.76, 3.45], [0.64, 3.98], [0.78, 4.45], [0.52, 5.15], [0.62, 5.3], [0.8, 5.95]] : [[0.8, 2.65], [0.55, 5.2], [0.8, 6]], fine ? 6 : 5, true)
      closeR(sq(0.72), fine ? [[-0.3, 5.5], [0, 5.9], [0, 6.25], [0.42, 6.9], [0.42, 7.05], [-0.3, 7.1]] : [[-0.3, 5.8], [0.4, 6.7], [-0.1, 7.07]], W)
    }
    for (const [i, [Q, c, h]] of faces.entries()) {
      // the wall on the caps, three small arches cut into its foot
      const op = [-1.15, 0, 1.15].map((k) => ({ u: c + k, w: 0.94, sill: 7.05, top: 8.4, depth: fine ? 0.7 : 0.3, rev: W })) as Light[], walled = kind === 'south'
      const arch = (r: number, rise: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, j) => { const a = Math.PI * (1 - j / n); return [c + r * Math.cos(a), 7.1 + rise * Math.sin(a)] as P2 }), n = fine ? 8 : 4
      if (fine) sheet(G, Q, [[c - h, 11.2], [c + h, 11.2]], 7.05, op, { seg: 4 })
      else G.quad(on(Q, c - h, 7.05), on(Q, c + h, 7.05), on(Q, c + h, 11.2), on(Q, c - h, 11.2))
      band(W, Q, arch(h - 0.25, 2.9, n), arch(h - 0.6, 2.58, n), 0, 0.22); if (fine) { lead(Q, arch(h - 0.17, 2.98, n), 0.22, arch(h - 0.25, 2.9, n)); band(W, Q, arch(h - 1.2, 2.1, n), arch(h - 1.6, 1.78, n), 0, 0.1); for (const k of [-1.15, 0, 1.15]) archRing(W, Q, c + k, 7.93, 0.47, 0.575, 7.93, 0, 0.14, 4)
        for (let j = 0; j < 5; j++) { const a = (Math.PI * (j + 0.5)) / 5, f = (k: number, t: number): P2 => [c + (h - 0.6 - k) * Math.cos(a + t), 7.1 + (2.58 - k) * Math.sin(a + t)], A = f(0, 0.04), B = f(0, -0.04), C = f(0.2, -0.04), E = f(0.2, 0.04); W.quad(on(Q, ...A, 0.14), on(Q, ...E, 0.14), on(Q, ...C, 0.14), on(Q, ...B, 0.14)); W.quad(on(Q, ...E, 0), on(Q, ...C, 0), on(Q, ...C, 0.14), on(Q, ...E, 0.14)) } }
      if (!fine) S.quad(on(Q, c - 1.6, 7.05, 0.08), on(Q, c + 1.6, 7.05, 0.08), on(Q, c + 1.35, 8.35, 0.08), on(Q, c - 1.35, 8.35, 0.08)), S.quad(on(Q, c - 1.6, 7.05, 0), on(Q, c + 1.6, 7.05, 0), on(Q, c + 1.6, 7.05, 0.08), on(Q, c - 1.6, 7.05, 0.08)); else for (const k of [-0.575, 0.575]) { block(W, Q, c + k - 0.24, c + k + 0.24, 6.5, 7.06, -0.82, 0.12); if (kind !== 'south') W.quad(on(Q, c + k + 0.24, 6.5, -0.82), on(Q, c + k - 0.24, 6.5, -0.82), on(Q, c + k - 0.24, 7.06, -0.82), on(Q, c + k + 0.24, 7.06, -0.82)) }
      if (walled) { // the south porch is walled up
        const K = shift(Q, 0, -0.5); pane(K, c - h + 0.5, c + h - 0.5, 2.65, fine ? 11.1 : 8.5, []); if (fine) archRing(W, K, c, 6.1, 0.3, 0.45, 4.3, 0, 0.1, 6)
      } else if (fine) { for (const m of sides) { const a = m > 0 ? 1.62 : 0.05 - h, b = m > 0 ? h - 0.05 : -1.62; W.quad(on(Q, c + a, 7.05, -0.7), on(Q, c + b, 7.05, -0.7), on(Q, c + b, 7.05, 0), on(Q, c + a, 7.05, 0)) } const K = shift(Q, 0, -0.7), V: Plane = { o: K.o, u: [-K.u[0], -K.u[1], 0], n: [-K.n[0], -K.n[1], 0] }; hold(G, (q) => sheet(q, V, [[-c - h + 0.05, 11.1], [-c + h - 0.05, 11.1]], 7.05, [-1.15, 0, 1.15].map((k) => ({ u: -c + k, w: 0.94, sill: 7.05, top: 8.4, depth: 0 })), { seg: 4 })) }
      // parapet with small blind arches; the west front is open to its stairs
      if ((fine || kind === 'south') && !(kind === 'west' && i === 0) && !(kind === 'north' && i === 0)) { block(G, Q, c - h + 1.5, c + h - 1.5, 2.65, 3.75, -0.5, -0.15); if (kind !== 'south') G.quad(on(Q, c + h - 1.5, 2.65, -0.5), on(Q, c - h + 1.5, 2.65, -0.5), on(Q, c - h + 1.5, 3.75, -0.5), on(Q, c + h - 1.5, 3.75, -0.5)); if (fine) { const N = 5, s = (2 * h - 3.4) / N; for (let j = 0; j < N; j++) { const u = c - h + 1.7 + s * (j + 0.5); for (const k of [-0.36, 0, 0.36]) W.quad(on(Q, u + k - 0.05, 2.85, -0.09), on(Q, u + k + 0.05, 2.85, -0.09), on(Q, u + k + 0.05, 3.35, -0.09), on(Q, u + k - 0.05, 3.35, -0.09)); W.quad(on(Q, u - 0.41, 3.35, -0.09), on(Q, u + 0.41, 3.35, -0.09), on(Q, u + 0.3, 3.55, -0.09), on(Q, u - 0.3, 3.55, -0.09)) } } }
      // eaves: hanging board, ogee gablet, round icon
      const g: P2[] = ([[2.12, 10.55], [2.12, 11.2], [1.85, 11.85], [1.35, 12.3], [0.75, 12.62], [0.3, 13.0], [0, 13.6]] as P2[]), gl = (k: number, dz: number): P2[] => [...g.map(([u, z]) => [c - u * k, z + dz] as P2), ...g.slice(0, -1).reverse().map(([u, z]) => [c + u * k, z + dz] as P2)], gg = (k: number, dz: number) => { const a = gl(k, dz); return fine ? a : a.filter((_, j) => j % 3 === 0) }
      const e = h + 0.95, Z = shift(Q, 0, 0.95)
      if (!fine) late.push(() => { const t = (u: number, d: number) => on(Z, c + u, 10.6 + LIFT, d); BR.quad(t(-2.15, -0.97), t(2.15, -0.97), t(2.15, 0), t(-2.15, 0)) }) // soffit of the gablet
      else late.push(() => { for (const m of sides) { const o = 2.12 * 1.05, n = 2.12 * 0.72, zn = 10.05, [a, za, b, zb] = m > 0 ? [n, zn, o, 10.69] : [-o, 10.69, -n, zn], t = (u: number, z: number, d: number) => on(Z, c + u, z + LIFT, d); BR.quad(t(a, za, -0.9), t(b, zb, -0.9), t(b, zb, 0.1), t(a, za, 0.1)) } }) // feet of the gablet
      if (!fine) G.tri(on(Z, c - 1.6, 10.6), on(Z, c + 1.6, 10.6), on(Z, c, 13.2)); if (fine) plate(G, Q, [[c - 1.5, 11.1], [c + 1.5, 11.1], [c + 1.25, 11.9], [c, 12.7], [c - 1.25, 11.9]], -0.3, 0)
      band(BR, Z, gg(1.05, 0.14), gg(fine ? 0.72 : 0.5, fine ? -0.5 : -0.7), -0.9, 0.1)
      { const o = fine ? gg(1.09, 0.2).slice(1, -1) : gg(1.05, 0.14); const q = gg(1.05, 0.14).slice(1, -1); for (let j = 0; fine && j < o.length - 1; j++) S.quad(on(Z, ...q[j], 0.1), on(Z, ...q[j + 1], 0.1), on(Z, ...o[j + 1], 0.1), on(Z, ...o[j], 0.1)); for (let j = 0; j < o.length - 1; j++) S.quad(on(Z, ...o[j], 0.1), on(Z, ...o[j + 1], 0.1), on(Z, o[j + 1][0], o[j + 1][1], -3.2), on(Z, o[j][0], o[j][1], -3.2)) }
      for (const m of sides) { const back = (i === 1 && m > 0) || (i === 2 && m < 0), E = back ? h : e, w = fine ? 2.05 : 1.85, a = m > 0 ? c + w : c - E, b = m > 0 ? c + E : c - w; block(BR, Z, a, b, 10.6, fine ? 11.35 : 11.45, -0.1, 0, false); BR.quad(on(Z, a, 11.15, -0.95), on(Z, b, 11.15, -0.95), on(Z, b, 11.15, -0.05), on(Z, a, 11.15, -0.05)); BR.quad(on(Z, b, 10.6, -0.1), on(Z, a, 10.6, -0.1), on(Z, a, 11.15, -0.1), on(Z, b, 11.15, -0.1)); if (fine) block(S, Z, m < 0 && !back ? a - 0.17 : a, m > 0 && !back ? b + 0.17 : b, 11.25, 11.45, -0.1, 0.17); if (fine) { const N = Math.round((b - a) / 0.5), s = (b - a) / N; for (let j = 0; j < N; j++) { const u = a + s * j; for (const d of [0, 1]) { const t = [on(Z, u, 10.6, 0), on(Z, u + s / 2, 10.36, 0), on(Z, u + s, 10.6, 0)] as [V3, V3, V3]; d ? BR.tri(t[2], t[1], t[0]) : BR.tri(...t) } } } }
      if (fine) { const M = lathe2; M(Q, c, 10.9, [[0.88, 0], [0.88, 0.2], [0.58, 0.1]], W, 8); M(Q, c, 10.9, [[0.6, 0.1], [0, 0.1]], IC, 8); plate(RO, Q, [[c - 0.3, 10.42], [c + 0.3, 10.42], [c + 0.17, 11.1], [c - 0.17, 11.1]], 0.1, 0.17); block(W, Q, c - 0.13, c + 0.13, 11.1, 11.36, 0.1, 0.18) }
      else W.quad(on(Z, c - 0.6, 11.25, 0.08), on(Z, c, 10.65, 0.08), on(Z, c + 0.6, 11.25, 0.08), on(Z, c, 11.85, 0.08))
    }
    if (kind !== 'west') for (const [a, b] of [[hw - 0.3, hw + 1], [-hw - 1, -hw + 0.3]]) { const q = [on(O, b, 10.62, -0.07), on(O, a, 10.62, -0.07), on(O, a, 11.52, -0.07), on(O, b, 11.52, -0.07)] as const; BR.quad(q[0], q[1], q[2], q[3]); BR.quad(q[1], q[0], q[3], q[2]); if (fine) S.quad(on(O, a, 11.5, -0.07), on(O, b, 11.5, -0.07), on(O, b, 11.47, 0.03), on(O, a, 11.47, 0.03)), S.quad(on(O, b, 11.5, -0.07), on(O, a, 11.5, -0.07), on(O, a, 11.47, 0.03), on(O, b, 11.47, 0.03)) } // ends of the eaves
    if (kind !== 'west') G.quad(on(O, hw, 8.4), on(O, -hw, 8.4), on(O, -hw, 11.5), on(O, hw, 11.5)) // its back over the aisle's roof
    // eave slab, tent, its little drum and bulb
    const e = line(0.95), u = (z: number) => e.map(([x, y]) => [x, y, z] as V3); { const a = line(0).map(([x, y]) => [x, y, fine ? 11.1 : 7.07] as V3); const c = (z: number) => G.quad(...([3, 2, 1, 0].map((i) => [a[i][0], a[i][1], a[i][2] + z]) as [V3, V3, V3, V3])); if (fine && kind === 'south') late.push(() => { c(LIFT); for (const m of sides) { const a = m * 4.05 - 0.3, b = a + 0.6; G.quad(on(O, a, 2.6 + LIFT, 0.03), on(O, b, 2.6 + LIFT, 0.03), on(O, b, 11.1 + LIFT, 0.03), on(O, a, 11.1 + LIFT, 0.03)) } }); else c(0) }
    const t = ngon(at, 3.0, 8, 12.5, 0), b = u(11.45); b.forEach((_, i) => { if (i === 3) return; const a = b[i], c = b[i + 1]; const mid: V3 = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, 0], out = Math.atan2(mid[1] - at[1], mid[0] - at[0]), k = ((Math.round(out / (Math.PI / 4)) % 8) + 8) % 8, L = t[k], R = t[(k + 1) % 8], Lp = t[(k + 7) % 8]; { const w: P2 = [(c[0] - a[0]), (c[1] - a[1])], l = Math.hypot(...w), m = (k: number): V3 => [(a[0] + c[0]) / 2 + (w[0] / l) * k, (a[1] + c[1]) / 2 + (w[1] / l) * k, a[2]]; const g = fine ? 1.6 : 1.2; S.tri(a, m(-g), L); S.tri(m(g), c, R) } S.tri(a, L, Lp); if (i === 2) S.tri(c, t[(k + 2) % 8], R) })
    { const a = b[0], c = b[3], back = Math.atan2(-O.n[1], -O.n[0]), k = ((Math.round(back / (Math.PI / 4)) % 8) + 8) % 8; S.quad(c, a, t[(k + 1) % 8], t[k]) }
    lathe(S, at, fine ? [[3.0, 12.5], [2.0, 14.4], [1.0, 16.6], [0.8, 16.9]] : [[3, 12.5], [0.95, 16.7]], 8); lathe(W, at, fine ? [[0.95, 16.6], [0.98, 16.9], [0.78, 17.05]] : [[0.95, 16.6], [0.72, 17.9]], 6); if (fine) lathe(G, at, [[0.72, 16.9], [0.72, 17.9]], 8)
    lathe(W, at, fine ? [[0.72, 17.7], [0.95, 17.9], [0.98, 18.15], [1.3, 18.45], [1.36, 18.8], [0.7, 18.95]] : [[0.72, 17.7], [1.28, 18.6], [0.7, 19.1]], fine ? 8 : 6); if (fine) crown(at, 1.25, 18.8, 8, 0.56, 1)
    lathe(G, at, [[0.66, 18.8], [0.66, 20.2]], fine ? 8 : 6, true); lathe(W, at, fine ? [[0.66, 20], [0.98, 20.6], [0.98, 20.95], [0.5, 21.05]] : [[0.66, 20], [0.98, 20.9]], fine ? 10 : 6, true)
    onion(at, [[0.92, 20.9], [1.28, 21.35], [1.4, 21.9], [1.22, 22.5], [0.8, 23.1], [0.36, 23.8], [0.13, 24.6]], 24.75, 0.24, 27.2, yaw)
    if (kind === 'west') { // stairs on the front and round the south corner; they go on down over the map's ground
      const n = fine ? 11 : 2, z0 = 2.5, lo = -LIFT; for (let i = 0; i < n; i++) { const z = z0 - ((z0 - lo - 1.8) * i) / (n - 1), a = D + 0.35 + i * (fine ? 0.46 : 2.5); const A = on(O, -3.2, 0, a), B = on(O, 3.2, 0, a + (fine ? 0.46 : 2.5)); box(PV, Math.min(A[0], B[0]), Math.max(A[0], B[0]), Math.min(A[1], B[1]), Math.max(A[1], B[1]), lo, z, 'z-x+') }
    }
  }
  porch(PX(-1, 24.8), 7, 'west'); porch(PY(1, 18.3), 6.9, 'north'); porch(PY(-1, 18.3), 6.9, 'south')

  // ===== the small door on the south-west corner =====
  { const P = PX(-1, 19.1), c = 14.6 // u runs to the south
    const d = shift(P, 0, 0.45); const at2 = (u: number, z: number, e: number) => on(d, u, z, e)
    block(W, d, c - 1.5, c + 1.5, -LIFT, 3.4, 0, 1.0); plate(WD, d, [[c - 0.68, 0.15], ...arc(c, 2.6, 0.68, seg * 2), [c + 0.68, 0.15]] as P2[], 1.0, 1.08)
    const n = fine ? 10 : 4, o = ogee(c, 3.0, 1.95, 0.7, n), i = arc(c, 3.0, 1.1, n); band(W, d, o, i, 0, 1.5); for (let k = 0; k < n; k++) { const q = ogee(c, 3.0, 2.07, 0.78, n); S.quad(at2(...q[k], 1.6), at2(...q[k + 1], 1.6), at2(...q[k + 1], -0.45), at2(...q[k], -0.45)); S.quad(at2(...q[k + 1], 1.6), at2(...q[k], 1.6), at2(...q[k], -0.45), at2(...q[k + 1], -0.45)); S.quad(at2(...o[k], 1.5), at2(...o[k + 1], 1.5), at2(...q[k + 1], 1.6), at2(...q[k], 1.6)) }
    if (fine) for (const m of sides) { baluster(d, c + m * 1.45, 0.5, 2.75, 0.42, 1.05, 8); block(W, d, c + m * 1.45 - 0.5, c + m * 1.45 + 0.5, 2.7, 3.02, 0.5, 1.55); block(S, d, c + m * 1.45 - 0.5, c + m * 1.45 + 0.5, -LIFT, 0.5, 0.4, 1.55) }
    if (fine) for (let i = 0; i < 5; i++) block(PV, d, c - 1, c + 1, -LIFT, 0.05 - i * 0.28, 1.0 + i * 0.32, 1.32 + (i + 0) * 0.32)
  }

  // ===== the lower church's front on the north side: a bowed terrace wall, stairs along it =====
  { const y = (x: number) => 31.4 - 2.9 * (x / 7.6) ** 2, n = fine ? 12 : 4, f: P2[] = Array.from({ length: n + 1 }, (_, i) => { const x = 7.6 - (15.2 * i) / n; return [x, y(x)] as P2 }), ln: P2[] = [[7.6, 18.3], ...f, [-7.6, 18.3]], B = -2.7
    if (!fine) { girdle(G, ln, [[0, -LIFT], [0, 2.1]]); girdle(W, ln, [[0.09, 1], [0.09, 1.35]]); girdle(W, ln, [[0, 2.1], [0.2, 2.5], [-0.3, 2.56], [-0.3, 1.4]]) } else {
    girdle(G, ln, [[0.1, -LIFT], [0.1, B + 0.1]]); girdle(S, ln, [[0.1, B + 0.1], [0.1, B + 0.45], [0, B + 0.7]])
    girdle(G, ln, [[0, -2], [0, 1]]); girdle(W, ln, [[0, 1], [0.18, 1.08], [0.18, 1.3], [0, 1.4]]); girdle(G, ln, [[0, 1.35], [0, 2.2]]); girdle(W, ln, [[0, 2.15], [0.2, 2.25], [0.2, 2.5], [-0.3, 2.56], [-0.3, 1.4]]) }
    for (let i = 0; i < ln.length - 1; i++) { const a = ln[i], b = ln[i + 1]; PV.tri([0, 18.2, 1.45], [a[0], a[1] - 0.1, 1.45], [b[0], b[1] - 0.1, 1.45]) }
    if (fine) for (let i = 0; i < 4; i++) box(PV, -2.6, 2.6, 25.4, 26.9 - i * 0.35, 1.45, 1.75 + i * 0.3, 'z-y-')
    const P = PY(1, 31.55)
    { const q = shift(P, 0, -0.25); plate(W, q, [[-2.3, 2.2], [2.3, 2.2], [2.3, 2.5], [0, 3.3], [-2.3, 2.5]], 0, 0.5); W.quad(on(q, 2.3, 2.2), on(q, -2.3, 2.2), on(q, -2.3, 2.5), on(q, 2.3, 2.5)); W.tri(on(q, 2.3, 2.5), on(q, -2.3, 2.5), on(q, 0, 3.3)); block(G, q, -2.1, 2.1, 1.35, 2.28, 0, 0.36); if (fine) { for (const k of [-1.3, 0, 1.3]) block(W, q, k - 0.5, k + 0.5, 1.55, 2, 0.36, 0.44); block(WD, q, -0.3, 0.3, 2.2, 2.85, 0.5, 0.6); block(IC, q, -0.2, 0.2, 2.3, 2.75, 0.6, 0.67) } }
    { // door with its ogee surround on two balusters; steps go on down to the map's ground
      const k = fine ? 10 : 6; G.quad(on(P, -2.2, -2.1, 0.06), on(P, 2.2, -2.1, 0.06), on(P, 2.2, 1.05, 0.06), on(P, -2.2, 1.05, 0.06)); G.quad(on(P, -2.2, 1.05, 0.06), on(P, 2.2, 1.05, 0.06), on(P, 2.2, 1.05, -0.5), on(P, -2.2, 1.05, -0.5)); G.quad(on(P, 2.2, -2.1, 0.06), on(P, 2.2, -2.1, -0.5), on(P, 2.2, 1.05, -0.5), on(P, 2.2, 1.05, 0.06)); G.quad(on(P, -2.2, -2.1, -0.5), on(P, -2.2, -2.1, 0.06), on(P, -2.2, 1.05, 0.06), on(P, -2.2, 1.05, -0.5)); plate(WD, P, [[-0.95, -2.65], ...arc(0, -0.9, 0.95, seg * 2), [0.95, -2.65]] as P2[], 0.05, 0.22)
      band(W, P, ogee(0, -0.85, 1.65, 0.45, k), arc(0, -0.85, 1.0, k), 0, 0.55); if (fine) for (const m of sides) { baluster(P, m * 1.3, -2.6, -1.1, 0.34, 0.32, 8); block(W, P, m * 1.3 - 0.42, m * 1.3 + 0.42, -1.12, -0.82, 0, 0.72); block(W, P, m * 1.3 - 0.42, m * 1.3 + 0.42, -LIFT, -2.6, 0, 0.72) }
      if (fine) { for (const x of [-0.48, 0, 0.48]) block(AU, P, x - 0.03, x + 0.03, -2.6, -0.35, 0.22, 0.28); for (const z of [-2.1, -1.5, -0.95]) block(AU, P, -0.88, 0.88, z - 0.03, z + 0.03, 0.22, 0.28) }
      const c = fine ? 6 : 2; for (let i = 0; i < c; i++) { const z = -2.65 - ((LIFT - 2.65 - 1.9) * i) / (c - 1); box(PV, -2.3, 2.3, 31.5, 32.4 + (i * 2.4) / c, -LIFT, z, 'z-y-') }
    }
    for (const m of sides) {
      const T = (x: number): Plane => { const k = (5.8 * x) / 57.76, l = Math.hypot(1, k); return { o: [x, y(x), 0], u: [-1 / l, k / l, 0], n: [k / l, 1 / l, 0] } }, A = T(m * 4.5), C = T(m * 2.9)
      if (fine) { block(W, A, -0.45, 0.45, -2, 2.6, -0.1, 0.3); plate(W, A, [[-0.5, 2.5], [0.5, 2.5], [0.5, 2.9], [0, 3.35], [-0.5, 2.9]], -0.3, 0.35); W.quad(on(A, 0.5, 2.5, -0.3), on(A, -0.5, 2.5, -0.3), on(A, -0.5, 2.9, -0.3), on(A, 0.5, 2.9, -0.3)); W.tri(on(A, 0.5, 2.9, -0.3), on(A, -0.5, 2.9, -0.3), on(A, 0, 3.35, -0.3)); block(G, A, -0.14, 0.14, 1.55, 2.1, 0.3, 0.37) } else { block(W, A, -0.45, 0.45, 2, 3.1, -0.3, 0.25); W.quad(on(A, 0.45, 2, -0.3), on(A, -0.45, 2, -0.3), on(A, -0.45, 3.1, -0.3), on(A, 0.45, 3.1, -0.3)) }
      if (fine) { pane(shift(C, 0, 0.1), -0.45, 0.45, -1.9, 0.4, []); for (const k of [-1.3, -0.85, -0.4]) { lathe2(C, 0, k, [[0.24, 0.1], [0.24, 0.24], [0.17, 0.24], [0.17, 0.15], [0, 0.15]], W, 8); lathe2(C, 0, k, [[0.165, 0.215], [0, 0.215]], GL, 8) } for (const e of sides) pillar(C, e * 0.6, -1.9, 0.35, 0.12, 0.14); block(W, C, -0.8, 0.8, 0.35, 0.6, 0, 0.3); block(W, C, -0.8, 0.8, -2.1, -1.9, 0, 0.3); for (const e of sides) kok(shift(C, 0, 0.22), e * 0.34, 0.6, 0.33, 0.25) } else W.quad(on(C, -0.7, -2, 0.07), on(C, 0.7, -2, 0.07), on(C, 0.7, 0.8, 0.07), on(C, -0.7, 0.8, 0.07))
      // the flight: from the yard by the corner block down to the middle, behind a stepped wall
      const N = fine ? 9 : 2, xa = 11.6, xb = 3.0, za = fine ? 0.1 : -0.1, zb = -2.7
      for (let i = 0; i < N; i++) { const x0 = xa - ((xa - xb) * i) / N, x1 = xa - ((xa - xb) * (i + 1)) / N, z = za - ((za - zb) * i) / N; box(PV, Math.min(m * x0, m * x1), Math.max(m * x0, m * x1), 28, 33, fine && i < N - 1 ? z - 0.42 : -LIFT, z, 'z-y-' + (m > 0 ? 'x+' : 'x-')) }
      box(PV, Math.min(m * 7.6, m * 13), Math.max(m * 7.6, m * 13), 18.3, 31.3, -LIFT, 0.1, 'z-y-' + (m > 0 ? 'x+' : 'x-'))
      box(PV, Math.min(m * 11.6, m * 12.7), Math.max(m * 11.6, m * 12.7), 31.3, 33, -LIFT, 0.1, 'z-y-y+' + (m > 0 ? 'x+' : 'x-')) // the landing's corner at the head of the flight
      const M = fine ? 5 : 3; for (let i = 0; i < M; i++) { const x0 = 13 - (10.2 * i) / M, x1 = 13 - (10.2 * (i + 1)) / M, z = 1.5 - (3.1 * i) / (M - 1), a = Math.min(m * x0, m * x1), b = Math.max(m * x0, m * x1); box(G, a, b, 33, 33.5, -LIFT, z, 'z-'); if (fine) box(W, a - 0.06, b + 0.06, 32.9, 33.6, z, z + 0.16) }
      box(G, Math.min(m * 12.5, m * 13), Math.max(m * 12.5, m * 13), 19.1, 33, -LIFT, 1.5, 'z-'); box(W, Math.min(m * 12.4, m * 13.1), Math.max(m * 12.4, m * 13.1), 19.1, 33, 1.5, 1.66, 'y+')
    }
  }

  const parts: { part: Part; material: MaterialSpec }[] = [{ part: G, material: GREEN }, { part: W, material: WHITE }, { part: S, material: SLATE }, { part: AU, material: GOLD }, { part: BR, material: BROWN }, { part: F, material: FOOT }]
  if (fine) parts.push({ part: GL, material: GLASS }, { part: WD, material: WOOD }, { part: IC, material: ICON }, { part: RO, material: ROBE }, { part: PV, material: PAVE })
  raise(parts.map((p) => p.part), LIFT)
  const gone = cull(parts, true)
  for (const f of late) f()
  // plugs that only show as slivers, so the culling would drop them: behind the west cornice, and under the west roof's edges
  if (fine) for (const m of sides) {
    const z = LIFT, a = m > 0 ? 4.8 : -12.6, b = a + 7.8, y = m * 12.55, q: V3[] = [[-20, y, 20.5 + z], [-11.6, y, 20.5 + z], [-11.6, y, 23.15 + z], [-20, y, 21.5 + z]]
    S.quad([-19.7, b, 11.8 + z], [-19.7, a, 11.8 + z], [-19.7, a, 21.55 + z], [-19.7, b, 21.55 + z]); m < 0 ? S.quad(q[0], q[1], q[2], q[3]) : S.quad(q[1], q[0], q[3], q[2])
  }
  if (process.env.RAW) console.log('hidden', gone)
  { const c = closeSeen(parts, fine ? 1.5645e6 : 252000, 0.004, LIFT + 3); if (process.env.RAW) console.log('closed', c) }
  return parts
}

if (import.meta.main) for (const fine of process.env.ONLY ? [process.env.ONLY === "detail"] : [false, true]) {
  const p = cathedral(fine); if (process.env.RAW) console.log(fine, p.map((x) => `${x.material.name} ${x.part.triangles}`).join(', '), p.reduce((s, x) => s + x.part.triangles, 0))
  if (!process.env.COUNT) save('kyiv-pokrovsky-st-nicholas-cathedral', 'St. Nicholas Cathedral, Pokrovsky Convent', p, fine)
}
