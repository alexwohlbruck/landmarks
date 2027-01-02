/**
 * St Michael's Golden-Domed Cathedral, Kyiv: the church of 1108-13 in its Ukrainian Baroque coat, blown up in 1937 and
 * rebuilt in 1997-99. Seven gilded domes over sky-blue walls with white columns, painted gables and flying buttresses.
 * Coarse and detail model from one set of measures; dome and wall helpers from kyiv-saint-sophia-cathedral.ts.
 *
 * Frame: origin at the centroid of the OSM outline, 30.5227706 E 50.4557128 N. The apses look to compass 46.3 degrees,
 * so bearing is 316.3 and in the code +x runs to the apses, +y to the north-west side ("north"), -x to the bell tower.
 * Heights in the code are over the yard on the north side; LIFT is added at the end.
 *
 * LIFT 4.8: the ground the map draws under the model (Mapterhorn, tools/terrain.ts check) falls from 3.3 to 4.8 m over
 * y = 0 on the north side to 0 to 1 m on the south side, depending on how the site is placed. The yard is set at the north side's ground, so no paving
 * is buried there. The real church does stand on a granite terrace with steps on the south and west, though not as high.
 * Here it is a plain granite foot, bare below the yard's level: 4 to 5 m on the south, 1 to 4.5 m on the west front, 1.5
 * to 3 m at the apses, up to 1 m on the north.
 *
 * Measured from photos: cameras fitted to eight of them (3 to 9 px left over at 1920 px) that share the dome axes and the
 * cornices, with the plan scale from OSM; front heights from a distant frontal photo. People in the yard come out 1.58 to
 * 1.77 m tall. Main cross tip 47.4 m, its ball 44.2, main drum's eave 28.6, corner domes' crosses 33.4, side domes' 33.0,
 * core cornice 18.4, transepts 16, aisles 13.4, west towers 13.1 with gables to 20.5 m.
 * Published, and not followed: 39 m for the cathedral and 4.2 m for its central cross (English Wikipedia, after Klos 2019).
 * No photo fits 39 m; without its cross and ball the measured church is 44 m, to the foot of the main bulb 38 m.
 * Plan: OSM way/27830307 and its parts (ODbL); OSM's part heights were not used.
 * Estimated: reliefs and reveals (0.05 to 0.4 m), the inside faces of the buttress arches, the porch's depth. Invented: the
 * drawing of the stucco, whose many-coloured flowers and saints are reduced to rosettes and robed figures. The aisles'
 * walls between the buttresses are hardly seen in photos; their windows follow those of the west bays.
 * Left out: the diamond tiles of the domes, plaques, floodlights, railings round the drums, the bronze statue of St Andrew
 * by the south-west buttress, the loose steps of the yard.
 *
 * Night: walls and gold are floodlit and the windows are dark (night photo of 2020), so the panes are named glass.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  - 80-391-9007 Kyiv St.Michael's Golden-Domed Monastery RB 18.jpg, Rbrechko, CC BY-SA 4.0 (2017, west front: main source)
 *  - Михайлівський Золотоверхий монастир (вид згори).jpg, Chernenko Kateryna, CC BY-SA 4.0 (2019, from the bell tower)
 *  - Михайлівський Золотоверхий монастир з висоти.jpg, Ryzhkov Oleksandr, CC BY-SA 4.0 (2022, from the air, east)
 *  - Михайлівський Золотоверхий монастир, вид згори.jpg, Катерина Байдужа, CC BY-SA 4.0 (2019)
 *  - Комплекс споруд Михайлівського Золотоверхого монастиря (Київ) 01.jpg, Valchuk Taisiia, CC BY-SA 4.0 (2025, present state)
 *  - Комплекс споруд Михайлівського Золотоверхого монастиря 4.jpg, 5.jpg, Качанов Сергій, CC BY-SA 4.0 (2019, south)
 *  - St. Michael's Monastery Kyiv.jpg, Mattias Hill, CC BY-SA 4.0 (2019, north-west)
 *  - St. Michael's Golden-Domed Monastery, Kiev (43351336712).jpg, Andrew Milligan sumo, CC BY 2.0 (2018)
 *  - St. Michael's Monastery - Facade (Kiev, 2007) 01.jpg, Godot13, CC BY-SA 4.0
 *  - Kiev - St. Michael's Cathedral 06.jpg, 14.jpg, Paweł Szubert, CC BY-SA 3.0 (2013, apses)
 *  - Михайлівський золотоверхий монастир осінньої ночі.jpg, Wavemeart, CC BY-SA 4.0 (2020, night)
 * Architect of the rebuilding: https://uk.wikipedia.org/wiki/Лосицький_Юрій_Георгійович
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { baroqueDome, block, box, domeCross, hipRoof, lathe, mould, on, plane, plate, raise, thin, wall, type DomePaint, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 4.8 // the yard over y = 0, for the slope in the map's ground (see the header)
const WALL = finish('plaster-blue', 0x86b2ea), TRIM = finish('plaster-trim', 0xfbf8f2), ROOF = finish('roof-charcoal', 0x57555b, 0.7)
const GOLD = finish('gold-leaf', 0xe3b04a, 0.26, 1), GRANITE = finish('granite-grey', 0x9a9797), BRICK = finish('old-brick', 0xc99f86, 0.9)
const RED = finish('ornament-red', 0xc8523f), GREEN = finish('ornament-green', 0x4b8f7a), ICON = finish('icon-ochre', 0xe8c477), BAR = finish('sash-brown', 0x7a4d40), DOOR = finish('door-bronze', 0x96684a)

type P2 = [number, number]
type Rect = [number, number, number, number]
const rad = (d: number) => (d * Math.PI) / 180

/** A simple polygon cut into counter-clockwise triangles. */
function ears(poly: P2[]): [P2, P2, P2][] {
  const ar = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), out: [P2, P2, P2][] = []
  let q = [...poly]
  if (q.reduce((s, a, i) => s + a[0] * q[(i + 1) % q.length][1] - q[(i + 1) % q.length][0] * a[1], 0) < 0) q.reverse()
  while (q.length > 3) {
    let k = q.findIndex((b, i) => { const a = q[(i + q.length - 1) % q.length], c = q[(i + 1) % q.length]; return ar(a, b, c) > 1e-9 && !q.some((t) => t !== a && t !== b && t !== c && ar(a, b, t) > -1e-9 && ar(b, c, t) > -1e-9 && ar(c, a, t) > -1e-9) })
    if (k < 0) k = 0
    out.push([q[(k + q.length - 1) % q.length], q[k], q[(k + 1) % q.length]]); q = q.filter((_, i) => i !== k)
  }
  return [...out, q as [P2, P2, P2]]
}

export function cathedral(fine: boolean) {
  const W = new Part(), T = new Part(), R = new Part(), AU = new Part(), GL = new Part(), G = new Part()
  const BR = fine ? new Part() : G, OR = new Part(), OG = new Part(), IC = new Part(), SB = new Part(), DR = fine ? new Part() : R
  const bar = fine ? SB : undefined

  const face = (ax: 'x' | 'y', val: number, out: 1 | -1, c0: number, c1: number) => {
    const fwd = ax === 'x' ? out > 0 : out < 0, a = fwd ? c0 : c1, b = fwd ? c1 : c0
    return { P: ax === 'x' ? plane([val, a, 0], [val, b, 0]) : plane([a, val, 0], [b, val, 0]), w: c1 - c0, at: (c: number) => (fwd ? c - c0 : c1 - c) }
  }
  const shift = (P: Plane, u: number, d = 0): Plane => ({ ...P, o: on(P, u, 0, d) })
  const flip = (P: Plane): Plane => ({ o: P.o, u: [-P.u[0], -P.u[1], 0], n: [-P.n[0], -P.n[1], 0] })
  /** A plate closed at the back too; u is measured from the plane's own foot, symmetric shapes only need one list. */
  const slab = (p: Part, P: Plane, poly: P2[], d0: number, d1: number, side: Part = p) => { plate(p, P, poly, d0, d1, side); for (const [a, b, c] of ears(poly)) p.tri(on(P, ...a, d0), on(P, ...c, d0), on(P, ...b, d0)) }
  const mirror = (half: P2[]): P2[] => [...half, ...[...half].reverse().map(([u, z]) => [-u, z] as P2)]
  const rect = (P: Plane, u0: number, u1: number, d0: number, d1: number): Rect => { const a = on(P, u0, 0, d0), b = on(P, u1, 0, d1); return [Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1])] }
  const ring = (r: Rect): P2[] => [[r[0], r[2]], [r[1], r[2]], [r[1], r[3]], [r[0], r[3]]]
  const grow = (r: Rect, e: number): Rect => [r[0] - e, r[1] + e, r[2] - e, r[3] + e]
  const hip = (p: Part, a: Rect, z0: number, b: Rect, z1: number, th = 0.12, top = true) => hipRoof(p, a, z0, b, z1, fine ? th : 0, top)
  /** A box on a plane with every side but the back. */
  const blk = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, ends = true) => { if (!fine && !ends && d1 < 0.2) p.quad(on(P, u0, z0, 0.07), on(P, u1, z0, 0.07), on(P, u1, z1, 0.07), on(P, u0, z1, 0.07)); else block(p, P, u0, u1, z0, z1, d0, d1, ends) }

  // ---- small ornament: low stars that stand on the wall and close against it
  const star = (p: Part, P: Plane, u: number, z: number, r: number, k: number, d: number, turn = Math.PI / 2, inner = 0.87, sq = 1) => {
    const c = on(P, u, z, d), q = Array.from({ length: k * 2 }, (_, i) => { const a = turn + (i * Math.PI) / k, s = i % 2 ? r * inner : r; return { v: on(P, u + s * Math.cos(a), z + s * sq * Math.sin(a), 0.01), m: [P.n[0] * 0.7 + P.u[0] * 0.7 * Math.cos(a), P.n[1] * 0.7 + P.u[1] * 0.7 * Math.cos(a), 0.7 * Math.sin(a)] as V3 } })
    q.forEach((a, i) => { const b = q[(i + 1) % q.length]; p.tri(c, a.v, b.v, undefined, undefined, undefined, [P.n, a.m, b.m]) }) // softly rounded
  }
  /** A stucco flower: red petals, green leaves to both sides, gold heart. */
  const flower = (P: Plane, u: number, z: number, r: number) => { if (!fine) return; star(OG, P, u, z - r * 0.1, r * 1.25, 4, 0.1, 0, 0.35, 0.75); star(OR, P, u, z, r * 0.9, 6, 0.17); star(AU, P, u, z, r * 0.4, 2, 0.22, Math.PI / 2, 0.8) }
  const shell = (P: Plane, u: number, z: number, w: number) => { if (fine) plate(AU, P, [[u - w, z], [u + w, z], [u + w * 0.8, z + w * 0.45], [u + w * 0.35, z + w * 0.5], [u, z + w * 0.85], [u - w * 0.35, z + w * 0.5], [u - w * 0.8, z + w * 0.45]], 0, 0.16) }
  const arch = (u: number, w: number, z0: number, z1: number, n = 4): P2[] => [[u - w / 2, z0], [u + w / 2, z0], ...Array.from({ length: n + 1 }, (_, i) => { const a = (i * Math.PI) / n; return [u + (w / 2) * Math.cos(a), z1 - w / 2 + (w / 2) * Math.sin(a)] as P2 })]
  /** A painted saint in a white frame: ochre ground, a robed figure. */
  const icon = (P: Plane, u: number, w: number, z0: number, z1: number, robe: Part = OR, d = 0) => {
    if (!fine) { AU.quad(on(P, u - w / 2, z0, d + 0.08), on(P, u + w / 2, z0, d + 0.08), on(P, u + w / 2, z1, d + 0.08), on(P, u - w / 2, z1, d + 0.08)); return }
    if (w < 0.7) { plate(IC, P, arch(u, w, z0, z1), d, d + 0.08); plate(robe, P, [[u - w * 0.26, z0 + 0.02], [u + w * 0.26, z0 + 0.02], [u + w * 0.1, z0 + (z1 - z0) * 0.62], [u - w * 0.1, z0 + (z1 - z0) * 0.62]], d + 0.08, d + 0.14); star(AU, shift(P, 0, d + 0.075), u, z0 + (z1 - z0) * 0.72, w * 0.17, 3, 0.08, 0, 0.9); return }
    const h = z1 - z0; plate(T, P, arch(u, w + 0.24, z0 - 0.12, z1 + 0.12), d, d + 0.07); plate(IC, P, arch(u, w, z0, z1), d + 0.07, d + 0.13)
    plate(robe, P, [[u - w * 0.24, z0 + 0.02], [u + w * 0.24, z0 + 0.02], [u + w * 0.2, z0 + h * 0.6], [u + w * 0.08, z0 + h * 0.7], [u - w * 0.08, z0 + h * 0.7], [u - w * 0.2, z0 + h * 0.6]], d + 0.13, d + 0.19)
    star(AU, { ...P, o: on(P, 0, 0, d + 0.125) }, u, z0 + h * 0.79, w * 0.15, 4, 0.08, 0, 0.85)
  }
  /** The gilded sun on its rod. */
  const sun = (at: P2, z: number, c: number, r: number, P: Plane) => {
    const Q: Plane = { o: [at[0], at[1], 0], u: P.u, n: P.n }, B = flip(Q)
    for (const q of [Q, B]) { if (!fine) AU.quad(on(q, -0.05, z), on(q, 0.05, z), on(q, 0.05, c - r * 0.3), on(q, -0.05, c - r * 0.3)); else if (q === Q) blk(AU, q, -0.035, 0.035, z, c - r * 0.3, -0.035, 0.035, false); if (fine) star(AU, q, 0, c, r, 8, 0.08, Math.PI / 2, 0.6); else { const m = r * 0.75; AU.quad(on(q, 0, c - m), on(q, m, c), on(q, 0, c + m), on(q, -m, c)) } }
    if (fine) AU.quad(on(B, -0.035, z, 0.035), on(B, 0.035, z, 0.035), on(B, 0.035, c - r * 0.3, 0.035), on(B, -0.035, c - r * 0.3, 0.035))
  }
  /** A white column with a gilded Corinthian capital. */
  const column = (at: P2, z0: number, z1: number, r: number, cap: number) => {
    const n = fine ? 8 : 4, c = z1 - cap
    lathe(T, at, fine ? [[r * 1.25, z0], [r, z0 + 0.2], [r * 0.87, c]] : [[r, z0], [r * 0.88, c]], n, true)
    lathe(AU, at, fine ? [[r * 0.86, c - 0.05], [r * 1.28, c + cap * 0.42], [r * 1.0, c + cap * 0.46], [r * 1.2, z1]] : [[r * 0.9, c], [r * 1.2, z1]], fine ? 6 : 4, true, Math.PI / (fine ? 6 : 4))
  }
  /** Rows of raised blue blocks on a white ground, their joints showing white; `skip` are openings to go round. */
  const rustic = (P: Plane, u0: number, u1: number, z0: number, z1: number, len: number, skip: Rect[] = []) => {
    if (!fine) return
    const bg = (a: number, b: number, c: number, d: number) => T.quad(on(P, a, c, 0.07), on(P, b, c, 0.07), on(P, b, d, 0.07), on(P, a, d, 0.07))
    let zz = z0
    for (const k of skip) { bg(u0, u1, zz, k[2]); bg(u0, k[0], k[2], k[3]); bg(k[1], u1, k[2], k[3]); zz = k[3] }
    bg(u0, u1, zz, z1)
    const rows = Math.round((z1 - z0) / (len > 1.5 ? 0.6 : 0.5)), h = (z1 - z0) / rows, g = 0.035
    for (let i = 0; i < rows; i++) {
      const a = z0 + i * h, b = a + h, cut = [u0]
      for (let u = u0 + len * (i % 2 ? 0.5 : 1); u < u1 - 0.2; u += len) cut.push(u)
      cut.push(u1)
      for (let j = 0; j + 1 < cut.length; j++) {
        let bits: P2[] = [[cut[j], cut[j + 1]]]
        for (const s of skip) if (b > s[2] && a < s[3]) bits = bits.flatMap(([l, r]) => (r <= s[0] || l >= s[1] ? [[l, r]] : [[l, s[0]], [s[1], r]]) as P2[])
        for (const [l, r] of bits) if (len > 1.5) { const p = (z: number, d: number, e: number) => on(P, e ? r : l, z, d); W.quad(p(a + g, 0.15, 0), p(a + g, 0.15, 1), p(b - g, 0.15, 1), p(b - g, 0.15, 0)); T.quad(p(b - g, 0.15, 0), p(b - g, 0.15, 1), p(b - g, 0.07, 1), p(b - g, 0.07, 0)); } else if (r - l > 0.12) { const x0 = l + g, x1 = r - g, y0 = a + g, y1 = b - g, c = (u: number, z: number, d: number) => on(P, u, z, d); W.quad(c(x0, y0, 0.15), c(x1, y0, 0.15), c(x1, y1, 0.15), c(x0, y1, 0.15)); W.quad(c(x0, y1, 0.15), c(x1, y1, 0.15), c(x1, y1, 0.07), c(x0, y1, 0.07)); W.quad(c(x0, y0, 0.07), c(x0, y0, 0.15), c(x0, y1, 0.15), c(x0, y1, 0.07)); W.quad(c(x1, y0, 0.15), c(x1, y0, 0.07), c(x1, y1, 0.07), c(x1, y1, 0.15)) }
      }
    }
  }
  const win = (u: number, w: number, sill: number, top: number, o: Partial<Hole> = {}): Hole => ({ u, w, sill, top, fill: GL, depth: 0.28, frame: fine ? { w: 0.26, out: 0.1, part: T } : undefined, bars: bar && { v: 1, h: 2, part: bar }, ...o })
  /** Low build: a pane on a white surround, each 7 cm in front of the last, so that neither flickers. */
  const pane = (P: Plane, h: Hole, e = 0.26) => {
    if (fine) return
    const f = (p: Part, w: number, z0: number, z1: number, d: number) => { const q = [[-w, z0], [w, z0], [w, z1 - w * 0.8], [0, z1], [-w, z1 - w * 0.8]].map(([a, z]) => on(P, h.u + a, z, d)); p.quad(q[0], q[1], q[2], q[4]); p.tri(q[4], q[2], q[3]) }
    f(T, h.w / 2 + e, h.sill - 0.12, h.top + e, 0.07); f(GL, h.w / 2, h.sill, h.top, 0.14)
  }
  /** What stands round the great windows: colonnettes, a hooded gable with dark little roofs, a flower under it. */
  const hood = (P: Plane, u: number, sill: number, zb: number, rich = true) => {
    const k: P2[] = [[-1.2, zb], [1.2, zb], [1.2, zb + 0.25], [0.3, zb + 1.05], [0.3, zb + 1.3], [-0.3, zb + 1.3], [-0.3, zb + 1.05], [-1.2, zb + 0.25]], q = k.map(([a, z]) => [u + a, z] as P2)
    if (!fine) { plate(T, P, [[u - 1.2, zb], [u + 1.2, zb], [u, zb + 1.35]], 0, 0.2); for (const s of [-1, 1]) T.quad(on(P, u + s * 0.93 - 0.13, sill, 0.1), on(P, u + s * 0.93 + 0.13, sill, 0.1), on(P, u + s * 0.93 + 0.13, zb, 0.1), on(P, u + s * 0.93 - 0.13, zb, 0.1)); return }
    plate(T, P, q, 0, 0.16)
    for (const s of [-1, 1]) { // raking moulding, corner roofs, colonnettes
      const m: P2[] = [[u + s * 1.25, zb + 0.22], [u + s * 0.3, zb + 1.06], [u + s * 0.3, zb + 0.82], [u + s * 1.0, zb + 0.2]]
      if (rich) plate(T, P, m, 0.16, 0.28)
      plate(R, P, [[u + s * 0.86, zb + 0.24], [u + s * 1.42, zb + 0.24], [u + s * 1.14, zb + 0.62]], 0, 0.36)
      lathe(T, on(P, u + s * 0.93, 0, 0.13).slice(0, 2) as P2, [[0.02, sill - 0.5], [0.19, sill - 0.12], [0.11, zb - 0.3], [0.17, zb - 0.02], [0, zb]], 4, true, Math.PI / 4)
    }
    plate(R, P, [[u - 0.42, zb + 1.28], [u + 0.42, zb + 1.28], [u, zb + 1.62]], 0, 0.34)
    blk(T, P, u - 0.72, u + 0.72, sill - 0.16, sill, 0, 0.2)
    flower(P, u, zb - 0.42, 0.42)
  }

  // ---- the domes. Main one twelve-sided, six smaller ones on eight-sided drums, sixteen gores
  const M: DomePaint = { wall: W, trim: T, roof: AU, gold: AU, window: GL, dark: fine ? IC : T, bar }
  const main: P2 = [2.9, 0]
  baroqueDome(M, { at: main, sides: 12, drum: { r: 5.2, z0: 18.6, z1: 28.6, window: fine ? { w: 1, sill: 22.4, top: 25.1, bars: [1, 3], frame: 0.4 } : undefined }, domeMat: 'gold',
    dome: !fine ? [[5.5, 28.63], [4, 29.4], [4.05, 31.1], [2.75, 33.2], [1.3, 35.4]] : [[5.55, 28.63], [4.3, 29.02], [3.85, 29.75], [4.07, 31.0], [3.55, 32.5], [2.6, 33.4], [1.72, 34.15], [1.3, 35.4]],
    lantern: { r: 1.2, z0: 35.5, z1: 37.85, eave: 1.98, n: 12 }, cap: [[1.42, 38.0], [0.96, 38.7], [1.3, 39.6], [1.33, 40.2], [0.9, 40.95], [0.35, 41.7], [0.17, 42.5], [0.08, 43.95]] }, fine)
  if (fine) lathe(IC, main, [[1.09, 35.35], [1.09, 37.35]], 12, true)
  if (!fine) domeCross(AU, main, 44.16, 47.43, 0.28, { fine, span: 0.75 })
  else { // ball, post, arms with knobs, rays round the crossing
    lathe(AU, main, [[0, 43.88], [0.2, 43.96], [0.28, 44.16], [0.2, 44.36], [0, 44.44]], 8, true); box(AU, 2.82, 2.98, -0.08, 0.08, 44.3, 47.43, 'z-'); box(AU, 2.82, 2.98, -1.23, 1.23, 46.24, 46.4)
    for (const [y, h] of [[-1.23, 46.32], [1.23, 46.32], [0, 47.35]]) lathe(AU, [2.9, y], [[0, h - 0.2], [0.2, h], [0, h + 0.2]], 4, true)
    for (const e of [-1, 1]) star(AU, { o: [2.9 - e * 0.01, 0, 0], u: [0, -e, 0], n: [e, 0, 0] }, 0, 46.32, 0.85, 8, 0.14, Math.PI / 8, 0.22)
  }
  lathe(T, main, fine ? [[5.2, 26.95], [5.3, 27.08], [5.26, 27.3], [5.26, 28.12], [5.52, 28.62]] : [[5.24, 27], [5.4, 28.62]], 12)
  for (let i = 0; i < 12; i++) {
    const a = rad(30 * i), sd = 2 * 5.2 * Math.sin(rad(15)), c = 5.2 * Math.cos(rad(15)), Q: Plane = { o: [2.9 + c * Math.cos(a), c * Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }
    pane(Q, { u: 0, w: 1, sill: 22.4, top: 25.1 }, 0.4); if (!fine) continue
    for (const [j, u] of [-sd / 3, 0, sd / 3].entries()) star((i + j) % 2 ? OR : OG, shift(Q, 0, 0.055), u, 27.71, 0.29, 4, 0.1, 0.4, 0.85)
    star(OR, Q, 0, 25.72, 0.36, 6, 0.16); star(OR, Q, 0, 26.6, 0.3, 4, 0.1, 0, 0.5, 0.7); star(OG, Q, 0, 26.2, 0.17, 4, 0.08)
    blk(T, Q, -0.98, 0.98, 22.12, 22.32, 0, 0.24)
  }
  /** The smaller domes' cross: ball, post, arms with knobs, a little star at the crossing. */
  const cross = (at: P2, z: number, top: number) => {
    if (!fine) { // a three-sided post and a flat arm, to be seen from afar
      lathe(AU, at, [[0.08, z - 0.15], [0.08, top]], 3, true); const m = top - 0.72
      for (const n of [-1, 1]) { const P: Plane = { o: [at[0], at[1], 0], u: [0, -n, 0], n: [n, 0, 0] }; AU.quad(on(P, -0.65, m - 0.08), on(P, 0.65, m - 0.08), on(P, 0.65, m + 0.08), on(P, -0.65, m + 0.08)) }
      return
    }
    lathe(AU, at, [[0, z - 0.17], [0.17, z], [0, z + 0.17]], 6, true); const a = 0.05, m = top - 0.72
    box(AU, at[0] - a, at[0] + a, at[1] - a, at[1] + a, z, top, 'z-'); box(AU, at[0] - a, at[0] + a, at[1] - 0.62, at[1] + 0.62, m - a, m + a)
    for (const [y, h] of [[-0.62, m], [0.62, m], [0, top]]) lathe(AU, [at[0], at[1] + y], [[0, h - 0.11], [0.11, h], [0, h + 0.11]], 4, true)
    for (const n of [-1, 1]) star(AU, { o: [at[0], at[1], 0], u: [0, -n, 0], n: [n, 0, 0] }, 0, m, 0.26, 4, 0.09, Math.PI / 4)
  }
  const helmet = (at: P2, dz: number, order: boolean, z0: number) => {
    const z = (v: number) => v + dz
    baroqueDome(fine || !order ? M : { ...M, wall: T }, { at, sides: 8, drum: { r: 3.1, z0, z1: z(23.48), window: fine ? { w: 0.78, sill: z(19.8), top: z(21.75), bars: [1, 1], frame: 0.32 } : undefined }, domeMat: 'gold', dome: fine ? [[3.42, z(23.48)], [2.98, z(23.72)]] : [[3.31, z(23.45)], [2.78, z(25)], [1.62, z(26.56)]] }, fine)
    const body: P2[] = [[2.98, z(23.6)], [2.9, z(24.35)], [2.45, z(25.65)], [1.62, z(26.56)]]
    if (fine) lathe(AU, at, body, 16)
    lathe(AU, at, fine ? [[1.6, z(26.5)], [1.88, z(26.68)], [1.2, z(27.05)], [0.84, z(27.65)], [0.92, z(28.2)]] : [[1.5, z(26.5)], [0.85, z(27.7)]], fine ? 12 : 5, true)
    lathe(AU, at, fine ? [[0.92, z(28.2)], [1.32, z(28.6)], [1.18, z(29.2)], [0.36, z(29.98)], [0.15, z(30.5)], [0.05, z(31.25)]] : [[0.85, z(27.7)], [1.33, z(28.7)], [0.33, z(29.98)], [0.05, z(31.25)]], fine ? 12 : 5, true)
    cross(at, z(31.31), z(33.41))
    lathe(T, at, fine ? [[3.1, z(22.55)], [3.22, z(22.65)], [3.22, z(22.95)], [3.4, z(23.47)]] : [[3.13, z(22.6)], [3.3, z(23.4)], [3.02, z(23.52)]], 8)
    for (let i = 0; i < 8; i++) {
      const a = rad(45 * i), sd = 2 * 3.1 * Math.sin(rad(22.5)), c = 3.1 * Math.cos(rad(22.5)), Q: Plane = { o: [at[0] + c * Math.cos(a), at[1] + c * Math.sin(a), 0], u: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }
      if (order && fine) for (const s of [-1, 1]) { const u0 = s < 0 ? -sd / 2 - 0.054 : sd / 2 - 0.42; blk(T, Q, u0, u0 + 0.474, z0, z(22.6), 0, 0.13, false) }
      if (order && !fine) { const w = sd / 2 - 0.42; W.quad(on(Q, -w, z0, 0.07), on(Q, w, z0, 0.07), on(Q, w, z(22.6), 0.07), on(Q, -w, z(22.6), 0.07)); GL.quad(on(Q, -0.42, z(19.8), 0.14), on(Q, 0.42, z(19.8), 0.14), on(Q, 0.42, z(21.75), 0.14), on(Q, -0.42, z(21.75), 0.14)) }
      if (!order && (fine || Math.sin(a) * at[1] > -2)) pane(Q, { u: 0, w: 0.78, sill: z(19.8), top: z(21.75) })
      if (fine) { star(OG, Q, 0, z(22.28), 0.4, 4, 0.12, 0, 0.4, 0.6); star(OR, Q, 0, z(22.2), 0.27, 4, 0.2) }
    }
  }
  for (const s of [-1, 1]) { helmet([-9.8, s * 6.76], 0, true, 18.3); helmet([10, s * 6.76], 0, true, 18.3); helmet([2.94, s * 14.6], -0.42, false, 18.3) }

  // ---- the tall core with its cornice and low roof
  const CORE: Rect = [-13.4, 14, -10.2, 10.2]
  box(W, ...CORE, 1, 17.4, 'z-z+x-')
  const corn = (r: Rect, z0: number, z1: number, o: number) => { const h = z1 - z0; mould(T, ring(r), fine ? [[0, z0], [0.12, z0 + 0.05], [0.12, z0 + h * 0.35], [o * 0.5, z0 + h * 0.45], [o * 0.5, z0 + h * 0.7], [o, z0 + h * 0.85], [o, z1]] : [[0.07, z0], [o, z1]]) }
  corn(CORE, 17.2, 18.4, 0.7)
  hip(R, grow(CORE, 0.8), 18.4, [-3, 8.8, -5, 5], 19.7, 0.08)

  // ---- aisles, transepts with their dark domes, north and south alike
  const BY = 20.7, TX0 = -1.7, TX1 = 8.3
  for (const s of [-1, 1] as const) {
    const y = (v: number) => s * v, span = (a: number, b: number): P2 => (s < 0 ? [-b, -a] : [a, b])
    const L = face('y', y(BY), s, -13.4, TX0), aisle: Rect = [-13.4, TX0, ...span(10.2, BY)], tran: Rect = [TX0, TX1, ...span(10.2, BY)]
    // long wall: a hooded window between every two buttresses
    const w1 = win(L.at(-9.25), 1.05, 6.9, 9.25, { head: 'flat', frame: undefined }), w2 = win(L.at(-3.65), 1.05, 6.9, 9.25, { head: 'flat', frame: undefined })
    wall(W, L.P, 0, L.w, 1, 12.4, fine ? [w1, w2] : [], fine); if (fine) { hood(L.P, w1.u, 6.9, 10.05, false); hood(L.P, w2.u, 6.9, 10.05, false) }
    const TF = face('y', y(BY), s, TX0, TX1), w3 = win(TF.at(3), 1.05, 6.9, 9.25, { head: 'flat', frame: undefined })
    wall(W, TF.P, 0, TF.w, 1, 15.2, fine ? [w3] : [], fine); if (fine) hood(TF.P, w3.u, 6.9, 10.05, false)
    for (const [x, o] of [[TX0, -1], [TX1, 1]] as const) { const F = face('x', x, o, ...span(10.2, BY)); wall(W, F.P, 0, F.w, 11, 15.2, [], fine); const u = F.at(y(BY)), a = Math.min(u, F.at(y(BY - 1.3))); blk(T, F.P, a, a + 1.3, 13, 15.1, 0, 0.12, false) }
    for (const x of [TX0, TX1 - 1.3]) { const u = Math.min(TF.at(x), TF.at(x + 1.3)); blk(T, TF.P, u, u + 1.3, 11.4, 15.1, 0, 0.12, false) }
    corn(aisle, 12.25, 13.4, 0.6); corn(tran, 15, 16, 0.62)
    const q = (p: Part, a: V3, b: V3, c: V3, d: V3) => (s < 0 ? p.quad(a, b, c, d) : p.quad(b, a, d, c))
    { const a = Math.min(y(10.2), y(21.3)), b = Math.max(y(10.2), y(21.3)); T.quad([-14, a, 13.39], [-13.4, a, 13.39], [-13.4, b, 13.39], [-14, b, 13.39]); q(T, [-14, y(21.4), 13.4], [-1.1, y(21.4), 13.4], [-1.1, y(20.6), 13.39], [-13.4, y(20.6), 13.39]); if (fine) q(T, [-14.12, y(21.28), 13.4], [-1.7, y(21.28), 13.4], [-1.7, y(21.4), 13.4], [-14.12, y(21.4), 13.4]); { q(R, [-13.4, y(10.15), 17.7], [-14.12, y(10.15), 17.7], [-14.12, y(10.15), 17.98], [-13.4, y(10.15), 17.98]); q(R, [-14.12, y(10.2), 17.98], [-14.12, y(10.15), 17.98], [-14.12, y(10.15), 17.7], [-14.12, y(10.2), 17.7]); q(T, [TX0, y(21.4), 13.4], [TX0, y(20.6), 13.4], [TX0, y(20.6), 13.9], [TX0, y(21.4), 13.6]) } } // lids of the west and side cornice
    hip(R, grow(tran, 0.7), 16, [2.94 - 4.6, 2.94 + 4.6, ...span(10.3, 19.4)], 16.45, 0.08)
    const n = fine ? 16 : 8; lathe(R, [2.94, y(14.6)], fine ? [[5.15, 16.1], [5, 16.7], [4.65, 17.45], [4.1, 18.1], [3.4, 18.62], [3, 18.8]] : [[5.1, 16.1], [4.65, 17.4], [3, 18.8]], n, true)
    lathe(T, [2.94, y(14.6)], fine ? [[3.35, 18.6], [3.3, 18.85], [3.08, 18.95]] : [[3.35, 18.6], [3.08, 18.95]], 8)
    // the aisle roof leans on the core; its raking west gable has a quatrefoil
    const A: V3 = [-14.12, y(21.4), 13.4], B: V3 = [TX0, y(21.4), 13.4], C: V3 = [TX0, y(10.2), 17.75], D: V3 = [-14.12, y(10.2), 17.75], up = (v: V3, e: number): V3 => [v[0], v[1], v[2] + e]
    q(R, up(A, 0.2), up(B, 0.2), up(C, 0.2), up(D, 0.2)); q(R, A, B, up(B, 0.2), up(A, 0.2)); q(R, up(A, 0.2), up(D, 0.2), D, A); q(R, B, A, D, C)
    { const e: V3 = [TX0, y(17.6), 14.8], g: V3 = [TX0, y(10.2), 14.8], t: V3 = [TX0, y(17.6), 15.07]; q(R, e, g, up(C, 0.2), t) } // its east end, over the transept's cornice
    if (fine) for (let i = 1; i < 9; i++) { const x = -13.95 + (i * 12.2) / 9; for (const e of [-1, 1]) { const a: V3 = [x + e * 0.05, A[1], 13.6], b: V3 = [x + e * 0.05, C[1], 17.95], c: V3 = [x, C[1], 18.04], d: V3 = [x, A[1], 13.61]; e < 0 ? q(R, a, d, c, b) : q(R, d, a, b, c) } }
    const WG = face('x', -13.4, -1, ...span(10.2, BY)), top = (u: number) => 17.8 - Math.abs(u - WG.at(y(10.2))) * (4.35 / 11.2)
    { // blue field first, then white raking band and end pilaster
      const a = WG.at(y(10.2)), b = WG.at(y(BY)), g = a < b ? 1 : -1, qf = WG.at(y(12.9))
      const lo = Math.min(a, b), hi = Math.max(a, b)
      wall(W, WG.P, lo, hi, 13.3, top, fine ? [{ u: qf, w: 0.95, sill: 13.75, top: 14.7, head: 'oval', fill: GL, depth: 0.25, frame: { w: 0.24, out: 0.13, part: T } }] : [{ u: qf, w: 0.95, sill: 13.75, top: 14.7, head: 'oval', fill: GL }], fine)
      const zt = (d: number, e: number) => 17.8 - d * (4.35 / 11.2) - e
      plate(T, WG.P, [[a, zt(0, 0)], [a + g * 10.5, zt(10.5, 0)], [a + g * 10.5, zt(10.5, 0.32)], [a, zt(0, 0.75)]], 0, 0.32)
      plate(T, WG.P, [[a, zt(0, 0.7)], [a + g * 1, zt(1, 0.7)], [a + g * 1, 13.4], [a, 13.4]], 0, 0.12)
      if (fine) for (const [du, dz] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) star(T, WG.P, qf + du * 0.66, 14.22 + dz * 0.66, 0.24, 4, 0.2, 0, 0.8)
    }
    if (fine) { const F1 = face('x', -13.4, -1, ...span(19.6, BY - 0.08)), F2 = face('y', y(BY), s, -13.35, -12.3); blk(T, F1.P, 0, F1.w, 1.02, 5.2, 0, 0.08, false); blk(T, F2.P, 0, F2.w, 1.02, 5.2, 0, 0.08, false) } // white corner seen through the arches
    // the side bay of the west front: three hooded windows over a bronze door with its icon
    const SF = face('x', -13.4, -1, ...span(10.8, BY)), hs = [12.05, 14.7, 17.35].map((v) => win(SF.at(y(v)), 1.05, 6.9, 9.25, { head: 'flat', frame: undefined }))
    if (fine) { wall(W, SF.P, 0, SF.w, 0.5, 6.4, [win(SF.at(y(15)), 1.4, 0.51, 3.7, { fill: DR, bars: undefined, frame: { w: 0.25, out: 0.12, part: T } })], true); wall(W, SF.P, 0, SF.w, 6.4, 12.4, hs, true) }
    else wall(W, SF.P, 0, SF.w, 0.5, 12.4, [...hs, { u: SF.at(y(15)), w: 1.5, sill: 0.6, top: 3.7, fill: DR }], false)
    for (const h of hs) hood(SF.P, h.u, 6.9, 10.05)
    if (fine) {
      const u = SF.at(y(15)), P = SF.P
      star(AU, P, u, 4.0, 0.24, 6, 0.2); blk(T, P, u - 1.95, u + 1.95, 4.28, 4.5, 0, 0.55); icon(P, u, 0.95, 4.72, 6.25, OR); flower(P, u, 6.5, 0.26)
      for (const e of [-1, 1]) { const c = on(P, u + e * 1.6, 0, 0.35).slice(0, 2) as P2; lathe(T, c, [[0.26, 0.5], [0.26, 0.75], [0.17, 0.85], [0.15, 4], [0.27, 4.28]], 8, true); lathe(OG, c, [[0.12, 4.5], [0.28, 4.8], [0.3, 5.05], [0.12, 5.15]], 8, true); lathe(OR, c, [[0.12, 5.1], [0.25, 5.35], [0.16, 5.65], [0.02, 5.8]], 6, true) }
    }
  }

  // ---- buttresses: a wall with half an arch cut through it, ending in a pier with two columns, a painted
  //      gablet, a gilded pyramid and a sun
  const buttress = (foot: P2, dir: P2) => { // foot on the wall's face
    const t = 1.25, o: V3 = [foot[0], foot[1], 0], P: Plane = { o, u: [dir[0], dir[1], 0], n: [dir[1], -dir[0], 0] }, B = flip(P), S = 5.58, len = 4.2, RT = (v: number) => 11.96 - (v * 2.55) / len
    const n = fine ? 6 : 2, a1 = Math.acos((S - 3) / S), pts: P2[] = Array.from({ length: n + 1 }, (_, i) => { const a = a1 * (1 - i / n); return [3 - S + S * Math.cos(a), S * Math.sin(a)] })
    pts.push([len, 0])
    for (let i = 0; i <= n; i++) {
      const [a, za] = pts[i], [b, zb] = pts[i + 1]
      for (const s of [1, -1]) { const q: V3[] = [on(P, a, za, s * t), on(P, b, i === n ? 0 : zb, s * t), on(P, b, RT(b), s * t), on(P, a, RT(a), s * t)]; if (i === n) q[0] = on(P, a, 0, s * t); s > 0 ? W.quad(q[0], q[1], q[2], q[3]) : W.quad(q[1], q[0], q[3], q[2]) }
      if (i < n) T.quad(on(P, a, za, -t), on(P, b, zb, -t), on(P, b, zb, t), on(P, a, za, t))
    }
    if (fine) for (const Q of [P, B]) { const e = Q === P ? 1 : -1; const u0 = e > 0 ? 3 : -len, u1 = e > 0 ? len : -3; blk(G, Q, u0, u1, 0, 0.95, t, t + 0.12) }
    { // roof slab
      const w = t + 0.15, h = 0.18, zz = (v: number) => RT(v) - 0.02, f = (d: number, v: number, e: number) => on(P, v, zz(v) + e, d)
      R.quad(f(w, 0, h), f(w, len, h), f(-w, len, h), f(-w, 0, h)); R.quad(f(w, 0, 0), f(w, len, 0), f(w, len, h), f(w, 0, h)); R.quad(f(-w, len, 0), f(-w, 0, 0), f(-w, 0, h), f(-w, len, h)); if (fine) R.quad(f(-w, 0, 0), f(-w, len, 0), f(w, len, 0), f(w, 0, 0))
      if (fine) for (const s of [1, -1]) { const e = t + 0.1, m = (v: number, h: number, d: number) => on(P, v, RT(v) - h, s * d), q = [m(0, 0.32, e), m(len, 0.32, e), m(len, 0, e), m(0, 0, e)], b = [m(0, 0.32, t), m(len, 0.32, t), q[1], q[0]]; for (const k of [q, b]) s > 0 ? T.quad(k[0], k[1], k[2], k[3]) : T.quad(k[1], k[0], k[3], k[2]); lathe(R, on(P, len - 0.36, 0, s * (t + 0.21)).slice(0, 2) as P2, [[0.09, 1.25], [0.09, RT(len) - 0.3], [0.2, RT(len)], [0, RT(len)]], 3, true) }
    }
    // the pier; F looks outward, u from its middle
    const F: Plane = { o: on(P, 5.6, 0), u: [-dir[1], dir[0], 0], n: [dir[0], dir[1], 0] }, D = -1.5
    const all = (p: Part, h: number, z0: number, z1: number, d0: number, d1: number, tp = true, bt = false) => { const r = rect(F, -h, h, d0, d1); box(p, ...r, z0, z1, (tp ? '' : 'z+') + (bt ? '' : 'z-')) }
    all(G, 1.93, -0.05, 1.3, D - 0.1, 0.8)
    all(W, 1.3, 1.3, fine ? 9.6 : 9.7, D, 0, fine)
    if (fine) { for (const e of [-1, 1]) { const q = rect(F, e * 0.92 - 0.72, e * 0.92 + 0.72, -0.05, 0.74), g = grow(q, -0.12); mould(R, ring(q), [[0, 1.3], [-0.12, 1.6]]); box(T, ...g, 1.6, 2.45, 'z-z+'); box(R, ...q, 2.45, 2.58) } }
    else all(T, 1.62, 1.3, 2.5, D - 0.08, 0.72)
    for (const e of [-1, 1]) column(on(F, e * 0.92, 0, 0.22).slice(0, 2) as P2, fine ? 2.58 : 2.5, 9, 0.42, 0.85)
    if (fine) rustic(F, -0.45, 0.45, 1.6, 9, 2)
    const en = rect(F, -1.5, 1.5, D - 0.08, 0.7); if (fine) box(T, ...en, 9, 9.35, 'z+'); else box(T, ...en, 9, 9.72); if (fine) hip(R, grow(en, 0.2), 9.35, grow(en, -0.35), 9.75, 0.06)
    const pr: P2[] = [[1.18, fine ? 9.7 : 9.66], [0.98, 10.1], [0.76, 10.75], [0.62, 11.6]], K = shift(F, 0, 0.45), kd = -1.7
    const gab = fine ? mirror(pr) : ([[-1.18, 9.7], [1.18, 9.7], [0.62, 11.6], [-0.62, 11.6]] as P2[]); for (const [a, b, c] of ears(gab)) { W.tri(on(K, ...a, 0), on(K, ...b, 0), on(K, ...c, 0)); const w = (v: P2): P2 => [v[0] + Math.sign(v[0]) * 0.05, v[1]]; R.tri(on(K, ...w(a), kd), on(K, ...w(c), kd), on(K, ...w(b), kd)) }
    const pp = fine ? pr : [pr[0], pr[3]]
    for (let i = 0; i + 1 < pp.length; i++) for (const e of [-1, 1]) { const [a, za] = pp[i], [b, zb] = pp[i + 1], o1 = fine ? 0.1 : 0, q: V3[] = [on(K, e * (a + 0.05), za, o1), on(K, e * (a + 0.05), za, kd), on(K, e * (b + 0.05), zb, kd), on(K, e * (b + 0.05), zb, o1)]; e > 0 ? R.quad(q[0], q[1], q[2], q[3]) : R.quad(q[1], q[0], q[3], q[2]); if (fine) { const r: V3[] = [on(K, e * (a - 0.1), za, o1), on(K, e * (b - 0.1), zb, o1)]; e > 0 ? R.quad(r[0], q[0], q[3], r[1]) : R.quad(q[0], r[0], r[1], q[3]); e > 0 ? R.quad(on(K, a - 0.1, za, 0), r[0], r[1], on(K, b - 0.1, zb, 0)) : R.quad(r[0], on(K, -a + 0.1, za, 0), on(K, -b + 0.1, zb, 0), r[1]) } }
    R.quad(on(K, -0.67, 11.6, 0), on(K, 0.67, 11.6, 0), on(K, 0.67, 11.6, kd), on(K, -0.67, 11.6, kd)); if (fine) for (const u of [-0.67, 0.52]) R.quad(on(K, u, 11.6, 0.1), on(K, u + 0.15, 11.6, 0.1), on(K, u + 0.15, 11.6, 0), on(K, u, 11.6, 0))
    if (fine) { icon(K, 0, 0.62, 9.95, 10.95, OG); star(OR, K, 0, 11.3, 0.22, 6, 0.12); for (const e of [-1, 1]) { star(OR, K, e * 0.62, 10.35, 0.24, 4, 0.1, rad(60 * e)); star(OG, K, e * 0.5, 10.85, 0.18, 4, 0.1, rad(45)) } }
    const m = on(F, 0, 0, 0.45 + kd / 2), sq = (h: number): Rect => [m[0] - h, m[0] + h, m[1] - h, m[1] + h]
    fine && hip(T, sq(0.62), 11.55, sq(0.76), 11.75, 0.02); fine ? hip(AU, sq(0.76), 11.75, sq(0.02), 13.45, 0.05, false) : lathe(AU, [m[0], m[1]], [[0.6, 11.55], [1.05, 11.7], [0, 13.45]], 4)
    if (fine) sun([m[0], m[1]], 13.35, 14.35, 0.4, F)
  }
  for (const s of [-1, 1]) { for (const x of [-12.15, -6.4, -0.95, 6.92]) buttress([x, s * BY], [0, s]); buttress([-13.4, s * 19.45], [-1, 0]) }

  // ---- the two west towers
  const urn = (at: P2, z: number) => { if (!fine) { lathe(AU, at, [[0.42, z], [0, z + 1.15]], 4, true); return }
    lathe(AU, at, fine ? [[0.2, z], [0.46, z + 0.2], [0.4, z + 0.45], [0.18, z + 0.62]] : [[0.2, z], [0.42, z + 0.3], [0.1, z + 0.62]], fine ? 6 : 4, true); fine && hip(T, [at[0] - 0.22, at[0] + 0.22, at[1] - 0.22, at[1] + 0.22], z + 0.6, [at[0] - 0.3, at[0] + 0.3, at[1] - 0.3, at[1] + 0.3], z + 0.85, 0.04); hip(AU, [at[0] - 0.36, at[0] + 0.36, at[1] - 0.36, at[1] + 0.36], z + 0.85, [at[0], at[0], at[1], at[1]], z + 1.2, 0.03, false) }
  for (const s of [-1, 1] as const) {
    const XF = -20.6, c = s * 7.25, h = 3.55, tw: Rect = [XF, -13.4, c - h, c + h]
    const F: Plane = { o: [XF, c, 0], u: [0, -1, 0], n: [-1, 0, 0] }, cy = [-2.97, -1.55, 1.55, 2.97]
    box(G, XF - 0.75, -13.4, c - h - 0.2, c + h + 0.2, -0.05, 1.3, 'z-x+')
    if (fine) hip(R, [XF - 0.6, -13.4, c - h - 0.1, c + h + 0.1], 1.3, [XF - 0.02, -13.4, c - h, c + h], 1.55, 0.06, false)
    const wl = win(0, 1.15, 3.7, 5.6, { head: 'low', frame: { w: 0.14, out: 0.2, part: SB }, bars: bar && { v: 1, h: 2, part: bar } }), ws = win(0, 0.75, 7.05, 7.95, { head: 'low', frame: { w: 0.12, out: 0.2, part: SB }, bars: bar && { v: 1, h: 2, part: bar } }), wu = win(0, 0.75, 9.95, 11.35)
    if (fine) { wall(W, F, -h, h, 1.3, 6.4, [wl], true); wall(W, F, -h, h, 6.4, 9.2, [ws], true); wall(W, F, -h, h, 9.2, 12, [wu], true); rustic(F, -1.1, 1.1, 1.6, 9.15, 0.74, [[-0.73, 0.73, 3.62, 5.78], [-0.52, 0.52, 6.98, 8.1]]); for (const e of [-1, 1]) rustic(shift(F, e * 2.26), -0.27, 0.27, 1.6, 9.15, 2) }
    else { wall(W, F, -h, h, 1.3, 12, [{ u: 0, w: 1.2, sill: 3.7, top: 5.6, head: 'flat', fill: GL }, { u: 0, w: 0.8, sill: 7, top: 8, head: 'flat', fill: GL }], false); pane(F, wu) }
    for (const u of cy) {
      const at = on(F, u, 0, 0.2).slice(0, 2) as P2
      if (fine) { const q = rect(F, u - 0.62, u + 0.62, 0, 0.68), g = grow(q, -0.12); box(T, ...g, 1.35, 2.35, 'z-z+'); box(R, ...q, 2.35, 2.48) } else blk(T, F, u - 0.5, u + 0.5, 1.3, 2.45, 0, 0.6, false)
      column(at, 2.46, 9.15, 0.42, 0.85)
      blk(T, F, u - 0.44, u + 0.44, fine ? 9.5 : 9.15, 12, 0, 0.16, false)
    }
    // string course, broken forward over the columns
    if (fine) { blk(T, F, -h - 0.02, h + 0.02, 9.15, 9.38, 0, 0.4); for (const u of cy) blk(T, F, u - 0.55, u + 0.55, 9.16, 9.42, 0, 0.72); blk(T, F, -h - 0.02, h + 0.02, 9.38, 9.52, 0, 0.55) } else blk(T, F, -h, h, 9.15, 9.5, 0, 0.6)
    if (fine) { star(AU, F, 0, 11.75, 0.25, 6, 0.18); for (const [u, z] of [[-0.72, 10.25], [0.72, 10.25], [-0.72, 11.1], [0.72, 11.1]]) { star(OG, F, u, z, 0.22, 3, 0.1, u > 0 ? 0 : Math.PI); star(OR, F, u, z, 0.14, 4, 0.15) } }
    // side walls with their arched window, frieze and cornice round three sides
    for (const o of [-1, 1] as const) {
      const S = face('y', c + o * h, o, XF, -13.4), w = win(S.at(-16.9), 0.75, 9.8, 11.3)
      wall(W, S.P, 0, S.w, 0.9, 12, fine ? [w] : [], fine); pane(S.P, w)
      if (fine) { for (let i = 0; i < 11; i++) star(i % 2 ? OG : OR, shift(S.P, 0, 0.1), S.at(-20.2 + i * 0.63), 12.02, 0.15, 4, 0.09, 0, 0.8); star(AU, S.P, w.u, 11.75, 0.25, 6, 0.18); for (const e of [-1, 1]) for (const z of [10.1, 11]) star(OR, S.P, w.u + e * 0.72, z, 0.2, 3, 0.12, e > 0 ? 0 : Math.PI); lathe(R, [XF + 0.35, c + o * (h + 0.12)], [[0.09, 1.3], [0.09, 12.9]], 5, true) }
      blk(T, S.P, 0, S.w, 11.8, 12.25, 0, 0.1, false)
    }
    blk(T, F, -h, h, 11.8, 12.25, 0, 0.16)
    if (fine) for (let i = 0; i < 11; i++) star(i % 2 ? OG : OR, shift(F, 0, 0.16), (i - 5) * 0.64, 12.02, 0.17, 4, 0.09, 0, 0.8)
    mould(T, [[XF, c - h], [-13.3, c - h], [-13.3, c + h], [XF, c + h]], fine ? [[0.1, 12.2], [0.15, 12.55], [0.4, 12.62], [0.45, 13], [0.2, 13.12]] : [[0.07, 12.2], [0.45, 13.1]])
    { const e = fine ? 0.265 : 0.45; R.cap([[XF - e, c - h - e, 13.09], [-13.35, c - h - e, 13.09], [-13.35, c + h + e, 13.09], [XF - e, c + h + e, 13.09]], true) }
    // the swept dark roof behind the gable
    { const k = fine ? 8 : 4, z = (t: number) => 13.05 + 2.1 * Math.pow(Math.cos((t * Math.PI) / 2), 0.75), yy = (t: number) => c + t * (h + 0.35), x0 = XF + 0.5, x1 = -13.4
      for (let i = 0; i < k; i++) { const a = -1 + (2 * i) / k, b = -1 + (2 * (i + 1)) / k; R.quad([x0, yy(a), z(a)], [x1, yy(a), z(a)], [x1, yy(b), z(b)], [x0, yy(b), z(b)]); W.tri([x0, yy(b), 13.05], [x0, yy(a), 13.05], [x0, yy(a), z(a)]); if (z(b) > 13.06) W.tri([x0, yy(b), 13.05], [x0, yy(a), z(a)], [x0, yy(b), z(b)]) }
      if (fine) for (let j = 1; j < 3; j++) { const x = x0 + ((x1 - x0) * j) / 3; for (let i = 0; i < k; i++) { const a = -1 + (2 * i) / k, b = -1 + (2 * (i + 1)) / k; for (const e of [-1, 1]) { const q: V3[] = [[x + e * 0.05, yy(a), z(a)], [x + e * 0.05, yy(b), z(b)], [x, yy(b), z(b) + 0.09], [x, yy(a), z(a) + 0.09]]; e > 0 ? R.quad(q[0], q[1], q[2], q[3]) : R.quad(q[1], q[0], q[3], q[2]) } } } }
    // the gable: a pedestal, an aedicule with a saint, scrolled wings, corner posts with urns
    const K = shift(F, 0, 0.05), th = -0.6
    slab(W, K, [[-h, 13], [h, 13], [h, 13.95], [-h, 13.95]], th, 0)
    if (fine) { blk(T, K, -h - 0.05, h + 0.05, 13.8, 13.98, 0, 0.18); blk(T, K, -h - 0.05, h + 0.05, 13.02, 13.2, 0, 0.12); for (const u of cy) blk(T, K, u * (Math.abs(u) < 2 ? 0.85 : 1) - 0.42, u * (Math.abs(u) < 2 ? 0.85 : 1) + 0.42, 13.05, 13.98, 0, 0.28) }
    const wing: P2[] = [[0.9, 13.9], [2.85, 13.9], [2.8, 14.75], [2.45, 14.85], [2.05, 15.35], [1.85, 16], [1.5, 16.15], [0.9, 16.15]]
    const wg = fine ? wing : [wing[0], wing[1], wing[3], wing[6], wing[7]]
    slab(W, K, wg, th, 0, T); slab(W, K, wg.map(([u, z]) => [-u, z] as P2), th, 0, T)
    slab(T, K, [[-1.75, 13.9], [1.75, 13.9], [1.75, 17.3], [-1.75, 17.3]], th - 0.05, 0.08)
    slab(T, K, fine ? mirror([[0.62, 17.3], [0.5, 18.2], [0.62, 19.2], [0.4, 19.35]]) : [[-0.55, 17.3], [0.55, 17.3], [0.55, 19.3], [-0.55, 19.3]], th, 0.05)
    { const q = rect(K, -0.72, 0.72, th - 0.1, 0.2), m: Rect = [(q[0] + q[1]) / 2, (q[0] + q[1]) / 2, c, c]; fine && hip(T, grow(q, -0.12), 19.25, q, 19.5, 0.02); hip(AU, q, 19.5, m, 19.95, 0.03, false); sun([m[0], c], 19.85, 20.5, 0.4, F) }
    for (const e of [-1, 1]) { // side pilasters of the aedicule, gilded capitals, turrets
      const u = e * 1.38, q = rect(K, u - 0.34, u + 0.34, th - 0.05, 0.3), g = (d: number) => grow(q, d)
      box(T, ...q, 13.98, 16.05, 'z-'); lathe(AU, [(q[0] + q[1]) / 2, (q[2] + q[3]) / 2], fine ? [[0.42, 16], [0.55, 16.1], [0.5, 16.2], [0.68, 16.6], [0.56, 16.7], [0.78, 17.15], [0.3, 17.27]] : [[0.45, 16], [0.8, 17.25]], fine ? 8 : 4, false, Math.PI / 4)
      hip(R, g(0.22), 17.25, g(0.02), 17.5, 0.05); box(T, ...g(-0.02), 17.4, 18.65, 'z-z+'); fine && hip(T, g(0), 18.6, g(0.16), 18.8, 0.02); hip(AU, g(0.18), 18.8, [(q[0] + q[1]) / 2, (q[0] + q[1]) / 2, (q[2] + q[3]) / 2, (q[2] + q[3]) / 2], 19.2, 0.03, false)
      const p: P2 = [(q[0] + q[1]) / 2, (q[2] + q[3]) / 2]; if (fine) sun(p, 19.1, 19.75, 0.34, F)
      if (fine) { const Q = shift(K, 0, 0.3); star(OR, Q, u, 18.1, 0.26, 4, 0.1, 0, 0.6, 1.4); star(OG, Q, u, 18.1, 0.13, 4, 0.16); for (let i = 0; i < 4; i++) star(i % 2 ? OG : OR, Q, u, 14.45 + i * 0.42, 0.2, 4, 0.09, Math.PI / 2, 0.5, 1.1) }
      // scroll wing icon and corner post
      if (fine) { plate(IC, K, [[e * 1.8, 14.12], [e * 2.62, 14.12], [e * 2.3, 14.8], [e * 1.85, 15.5]], 0, 0.08); star(OR, shift(K, 0, 0.075), e * 2.05, 14.55, 0.3, 4, 0.09, rad(100), 0.6) }
      const r = rect(K, e * 3.12 - 0.42, e * 3.12 + 0.42, th, 0.24), z: P2 = [(r[0] + r[1]) / 2, (r[2] + r[3]) / 2]
      if (fine) lathe(T, z, [[0.6, 13.9], [0.6, 14.05], [0.42, 14.2], [0.62, 14.7], [0.5, 15], [0.62, 15.1], [0, 15.15]], 8, false, Math.PI / 4); else box(T, ...grow(r, -0.05), 13.95, 15.1, 'z-')
      urn(z, 15.05); if (fine) sun(z, 16.15, 17.2, 0.36, F)
      if (fine) slab(T, K, Array.from({ length: 8 }, (_, i) => [e * 3.62 + 0.34 * Math.cos((i * Math.PI) / 4), 13.75 + 0.42 * Math.sin((i * Math.PI) / 4)] as P2), -0.3, 0.12)
    }
    icon(shift(K, 0, 0.08), 0, 0.95, 14.25, 16.2, s > 0 ? OR : OG)
    if (fine) { const Q = shift(K, 0, 0.05); star(AU, Q, 0, 18.85, 0.4, 6, 0.16); star(T, Q, 0, 18.2, 0.4, 8, 0.1, 0, 0.9); star(AU, Q, 0, 18.2, 0.24, 6, 0.16, 0, 0.9); flower(Q, 0, 17.2, 0.4); flower(Q, 0, 17.65, 0.28) }
  }

  // ---- the recessed middle of the west front
  {
    const F: Plane = { o: [-13.4, 0, 0], u: [0, -1, 0], n: [-1, 0, 0] }, three = [-2.25, 0, 2.25].map((u) => win(u, 0.98, 10.65, 13.9, { bars: bar && { v: 1, h: 3, part: bar } })), up = win(0, 0.95, 15.15, 17.05)
    const low = [win(-2.95, 0.72, 4.4, 6.4, { frame: { w: 0.18, out: 0.1, part: T } }), win(0, 0.8, 5, 6.5), win(2.95, 0.72, 4.4, 6.4, { frame: { w: 0.18, out: 0.1, part: T } })]
    if (fine) { wall(W, F, -3.7, 3.7, 0.5, 9, low, true); wall(W, F, -3.7, 3.7, 9, 14.8, three, true); wall(W, F, -10.2, 10.2, 13, 14.8, [], true); wall(W, F, -10.2, 10.2, 14.8, 17.4, [up], true) }
    else { wall(W, F, -10.2, 10.2, 0.5, 17.4, [], false); for (const h of [low[0], low[2], ...three, up]) pane(F, h) }
    for (const h of three) shell(F, h.u, 14.32, 0.68)
    if (fine) { star(AU, F, 0, 17.02 + 0.45, 0.3, 6, 0.2); for (const e of [-1, 1]) flower(F, e * 2.95, 6.85, 0.26) }
    for (const e of [-1, 1]) { blk(T, F, e * 4.05 - 0.65, e * 4.05 + 0.65, 9, 17.3, 0, 0.16, false); blk(T, F, e * 9.3 - 0.9, e * 9.3 + 0.9, 13, 17.3, 0, 0.16, fine) }
    // porch
    const px = 2.35, X = -15.8, PF = shift(F, 0, 2.4), hole: Hole = { u: 0, w: 2.4, sill: 0.57, top: 4.6, depth: 0.35, fill: fine ? undefined : DR }
    wall(T, PF, -px, px, 0.5, 5, fine ? [{ ...hole, depth: 0.4 }] : [hole], fine, 6)
    for (const e of [-1, 1] as const) { const S = face('y', e * px, e, X, -13.4); wall(T, S.P, 0, S.w, 0.5, 5, [], fine) }
    if (fine) { box(DR, -14.35, -14.2, -1.6, 1.6, 0.5, 4.8, 'z-z+'); T.quad([X + 0.4, 1.2, 0.5], [X + 0.4, 1.9, 0.5], [X + 0.4, 1.9, 4.8], [X + 0.4, 1.2, 4.8]); T.quad([X + 0.4, -1.9, 0.5], [X + 0.4, -1.2, 0.5], [X + 0.4, -1.2, 4.8], [X + 0.4, -1.9, 4.8]); for (const e of [-1, 1]) for (let i = 0; i < 7; i++) blk(W, PF, e * 1.86 - 0.24, e * 1.86 + 0.24, 0.8 + i * 0.54, 1.27 + i * 0.54, 0, 0.09)
      W.quad([-14.35, -1.6, 0.5], [X + 0.4, -1.6, 0.5], [X + 0.4, -1.6, 4.8], [-14.35, -1.6, 4.8]); W.quad([X + 0.4, 1.6, 0.5], [-14.35, 1.6, 0.5], [-14.35, 1.6, 4.8], [X + 0.4, 1.6, 4.8]); W.quad([X + 0.4, 1.6, 4.8], [-14.35, 1.6, 4.8], [-14.35, -1.6, 4.8], [X + 0.4, -1.6, 4.8]); }
    G.quad([X, px, 5], [X, -px, 5], [-13.4, -px, 5], [-13.4, px, 5])
    plate(T, PF, [[-2.5, 4.95], [2.5, 4.95], [2.5, 5.1], [0, 5.8], [-2.5, 5.1]], -0.15, 0.25)
    for (const e of [-1, 1]) { const q = [on(PF, e * 2.6, 5.08, 0.32), on(PF, 0, 5.82, 0.32), on(PF, 0, 5.82, -0.4), on(PF, e * 2.6, 5.08, -0.4)] as V3[]; const dn = (v: V3): V3 => [v[0], v[1], v[2] - 0.02], u2 = q.map((v) => [v[0], v[1], v[2] + 0.12] as V3); e > 0 ? R.quad(u2[1], u2[0], u2[3], u2[2]) : R.quad(u2[0], u2[1], u2[2], u2[3]); e > 0 ? R.quad(dn(q[1]), dn(q[0]), u2[0], u2[1]) : R.quad(dn(q[0]), dn(q[1]), u2[1], u2[0]); { const l = q.map(dn), g = [[l[0], l[3], u2[3], u2[0]], l]; for (const k of g) e > 0 ? R.quad(k[0], k[1], k[2], k[3]) : R.quad(k[3], k[2], k[1], k[0]) } }
    for (const e of [-1, 1]) { const at: P2 = [X + 0.45, e * 1.68]; lathe(T, at, [[0.48, 5], [0.42, 6.75]], fine ? 12 : 6, true); if (fine) lathe(AU, at, [[0.42, 6.7], [0.5, 6.78], [0.5, 6.9], [0.6, 7.05]], 12, true); box(AU, at[0] - 0.47, at[0] + 0.47, at[1] - 0.47, at[1] + 0.47, fine ? 6.98 : 6.75, 7.15, 'z-') }
    const en: Rect = [X - 0.1, -13.4, -2.3, 2.3]; box(T, ...en, 7.12, 7.5, 'z+x+'); mould(T, ring(en), [[0.05, 7.5], [0.3, 7.85]]); hip(R, [X - 0.5, -13.35, -2.7, 2.7], 7.85, [X + 0.9, -13.35, -0.6, 0.6], 9.1, 0.08); if (fine) lathe(R, [X + 1.15, 0], [[0.3, 9.05], [0.3, 9.25], [0.1, 9.35]], 4, false, Math.PI / 4)
    domeCross(AU, [X + 1.15, 0], 9.55, 10.75, 0.28, { fine, span: 0.8 })
    // the high gable over the cornice: three storeys of ornament, spires and the archangel
    const K = shift(F, 0, 0.3), th = -0.7
    hip(R, [-14.15, -12.7, -10.6, 10.6], 18.4, [-13.9, -12.9, -10, 10], 18.75, 0.06)
    const b1: P2[] = fine ? mirror([[5.5, 18.6], [5.25, 19.6], [4.75, 20.1], [4.95, 21.2], [4.6, 21.85], [4, 22], [3.4, 22.3]]) : mirror([[5.5, 18.6], [4.9, 21.5], [3.3, 22.3]])
    slab(W, K, b1, th, 0, T)
    if (fine) { for (let i = 0; i < 6; i++) { const q = mirror([[5.5, 18.6], [5.25, 19.6], [4.75, 20.1], [4.95, 21.2], [4.6, 21.85], [4, 22], [3.4, 22.3]]).slice(0, 7), n = q.map(([u, z]) => [u - 0.3, z - 0.12] as P2); for (const e of [-1, 1]) plate(T, K, [q[i], q[i + 1], n[i + 1], n[i]].map(([u, z]) => [e * u, z] as P2), 0, 0.14) } for (const e of [-1, 1]) plate(T, K, Array.from({ length: 8 }, (_, i) => [e * 5.15 + 0.4 * Math.cos((i * Math.PI) / 4), 19.45 + 0.4 * Math.sin((i * Math.PI) / 4)] as P2), 0, 0.2) }
    slab(T, K, [[-3.4, 22.25], [3.4, 22.25], [3.55, 22.6], [-3.55, 22.6]], th - 0.15, 0.4)
    icon(K, 0, 0.95, 19.4, 21.4, OG); for (const e of [-1, 1]) icon(K, e * 3.93, 0.8, 19.3, 21.2, e > 0 ? OR : OG)
    for (const e of [-1, 1]) {
      blk(T, K, e * 1.5 - 0.38, e * 1.5 + 0.38, 18.7, 22.25, 0, 0.3); if (fine) { blk(T, K, e * 2.9 - 0.36, e * 2.9 + 0.36, 18.7, 19.1, 0, 0.3); for (let i = 0; i < 6; i++) { star(i % 2 ? OG : OR, K, e * 2.9, 19.4 + i * 0.5, 0.36, 6, 0.12, i); star(i % 2 ? OR : OG, K, e * 0.88, 19.2 + i * 0.42, 0.22, 4, 0.11) } for (let i = 0; i < 3; i++) star(i % 2 ? OG : OR, K, e * 2.2, 19.2 + i * 0.5, 0.3, 6, 0.12, i); }
      // spire posts
      const q = rect(K, e * 2.8 - 0.42, e * 2.8 + 0.42, th, 0.2), m: P2 = [(q[0] + q[1]) / 2, (q[2] + q[3]) / 2]
      box(T, ...q, 22.6, 23.4, 'z-z+'); flower(shift(K, 0, 0.2), e * 2.8, 23, 0.26); hip(AU, grow(q, 0.18), 23.4, [m[0], m[0], m[1], m[1]].map((v, i) => v + (i % 2 ? 0.08 : -0.08)) as Rect, 24.3, 0.05); lathe(AU, m, [[0.1, 24.25], [0.03, 25]], 5, true); if (fine) lathe(AU, m, [[0.01, 24.95], [0.09, 25.05], [0.01, 25.15]], 6, true); sun(m, 25, 26.15, 0.42, F)
    }
    if (fine) star(AU, K, 0, 21.95, 0.5, 6, 0.22)
    slab(T, K, [[-2.1, 22.6], [2.1, 22.6], [1.9, 23.85], [-1.9, 23.85]], th, 0.1)
    const bow: P2[] = Array.from({ length: fine ? 9 : 5 }, (_, i) => { const t = (i * Math.PI) / ((fine ? 9 : 5) - 1); return [2.1 * Math.cos(t), 23.8 + 0.95 * Math.sin(t)] as P2 })
    slab(T, K, bow, th - 0.05, 0.3, R)
    icon(shift(K, 0, 0.1), 0, 1.1, 22.8, 24.1, OG); if (fine) { const Q = shift(K, 0, 0.1); for (const e of [-1, 1]) { flower(Q, e * 1.4, 23.45, 0.32); star(OR, Q, e * 1.4, 22.95, 0.3, 6, 0.12); star(AU, Q, e * 0.78, 23.2, 0.26, 6, 0.18); star(AU, Q, e * 0.72, 23.9, 0.26, 6, 0.3) } star(AU, shift(K, 0, 0.3), 0, 24.42, 0.34, 6, 0.14) }
    // Archangel Michael, gilded
    const a: P2 = [on(K, 0, 0, -0.2)[0], 0], n = fine ? 8 : 4
    lathe(AU, a, fine ? [[0.36, 24.7], [0.42, 24.8], [0.3, 25.2], [0.26, 25.6], [0.34, 26], [0.12, 26.22]] : [[0.4, 24.7], [0.28, 25.6], [0.1, 26.22]], n, true); lathe(AU, a, [[0.02, 26.15], [0.17, 26.35], [0.02, 26.58]], n, true)
    for (const e of [-1, 1]) slab(AU, shift(K, 0, -0.3), fine ? [[e * 0.12, 25.6], [e * 0.45, 25.1], [e * 0.8, 25.4], [e * 1, 26.2], [e * 0.88, 26.75], [e * 0.5, 26.45], [e * 0.16, 26.1]] : [[e * 0.1, 25.4], [e * 0.6, 25.6], [e * 0.95, 26.8]], -0.08, 0.02)
    if (fine) { slab(AU, shift(K, 0, 0.05), [[-0.3, 25.85], [-0.42, 25.8], [-0.62, 26.6], [-0.56, 27.1], [-0.5, 26.6]], -0.05, 0.03); blk(AU, shift(K, 0, 0), 0.2, 0.42, 25.3, 25.95, -0.1, 0.12) }
  }

  // ---- the apses: two broad round ones outside, two narrow ones, the tall middle one
  type Bay = { holes: Hole[]; extra?: (P: Plane, u: number) => void; foot?: Part }
  const apse = (c: P2, r: number, br: number[], back: number, bay: (mid: number) => Bay, ze: number, h: number, over: number, apex: V3, bulge: number) => {
    const pt = (a: number, e = 0): P2 => [c[0] + (r + e) * Math.cos(rad(a)), c[1] + (r + e) * Math.sin(rad(a))], n = br.length - 1
    const ringA = (e: number): P2[] => [[back, pt(br[0], e)[1]], ...br.map((a) => pt(a, e)), [back, pt(br[n], e)[1]]], R3 = (e: number, z: number): V3[] => ringA(e).map(([a, b]) => [a, b, z])
    G.loft(fine ? [R3(0.12, -LIFT), R3(0.12, 0.35), R3(0, 0.42)] : [R3(0, -LIFT), R3(0, 0.4)])
    for (let i = 0; i < n; i++) {
      const p = pt(br[i]), q = pt(br[i + 1]), P = plane([...p, 0], [...q, 0]), sd = Math.hypot(q[0] - p[0], q[1] - p[1]), b = bay((br[i] + br[i + 1]) / 2), z1 = ze - h * 0.6
      const hs = b.holes.map((x) => ({ ...x, u: sd / 2 })).sort((a, b) => a.sill - b.sill), z0 = b.foot && b.foot !== W ? 1.55 : 0.4
      if (z0 > 1) wall(b.foot!, shift(P, 0, 0), 0, sd, 0.4, z0, [], fine)
      if (fine && hs.length > 1) { wall(W, P, 0, sd, z0, 9.5, [hs[0]], true); wall(W, P, 0, sd, 9.5, z1, [hs[1]], true) } else wall(W, P, 0, sd, z0, z1, hs, fine)
      b.extra?.(P, sd / 2)
    }
    for (const [a, b] of [[ringA(0)[0], pt(br[0])], [pt(br[n]), ringA(0)[n + 2]]]) W.quad([...a, 0.4], [...b, 0.4], [...b, ze - h + 0.04], [...a, ze - h + 0.04])
    T.loft(fine ? [R3(0, ze - h), R3(0.12, ze - h + 0.05), R3(0.12, ze - h * 0.6), R3(over * 0.55, ze - h * 0.45), R3(over, ze)] : [R3(0, ze - h), R3(over, ze)])
    const e0 = R3(over, ze), prof: P2[] = fine ? [[1, 0], [0.8, 0.2 + bulge * 0.16], [0.55, 0.45 + bulge * 0.25], [0.28, 0.72 + bulge * 0.18], [0, 1]] : [[1, 0], [0.55, 0.45 + bulge * 0.25], [0, 1]]
    if (fine) R.loft([e0, e0.map(([x, y, z]) => [x, y, z + 0.1] as V3)])
    const lv = prof.map(([f, t]) => e0.map((q) => [apex[0] + (q[0] - apex[0]) * f, apex[1] + (q[1] - apex[1]) * f, ze + (fine ? 0.1 : 0) + (apex[2] - ze - 0.1) * t] as V3))
    for (let j = 0; j + 1 < lv.length; j++) for (let i = 0; i + 1 < e0.length; i++) { const [A, B, C, D] = [lv[j][i], lv[j][i + 1], lv[j + 1][i + 1], lv[j + 1][i]]; j + 2 === lv.length ? R.tri(A, B, C) : R.quad(A, B, C, D) }
  }
  for (const s of [-1, 1]) { const q = [[21.2, 12.9], [21.2, 13], [20.6, 13.65], [20.6, 12]].map(([a, z]) => [8.22, s * a, z] as V3); T.quad(q[0], q[1], q[2], q[3]); T.quad(q[3], q[2], q[1], q[0]) } // the outer apses' eaves end at the transept
  const aw = (sill: number, top: number, w = 1): Hole => win(0, w, sill, top, { frame: fine ? { w: 0.32, out: 0.12, part: T } : undefined, bars: bar && { v: 1, h: 3, part: bar } })
  const crown = (P: Plane, u: number, z: number) => { if (!fine) return; flower(P, u, z, 0.32); star(OR, P, u, z + 0.62, 0.22, 4, 0.1); star(OG, P, u, z + 0.95, 0.12, 4, 0.08) }
  for (const s of [-1, 1]) {
    const bn = [-62, -46, -30.3, -5.7, 4.7, 29.3, 39.7, 64.3, 77, 90], sm = (b: number[]) => (s > 0 ? b : b.map((v) => -v).reverse())
    apse([10.9, s * 14.8], 5.9, fine ? sm(bn) : sm([-62, -30.3, -5.7, 4.7, 29.3, 39.7, 64.3, 90]), s > 0 ? 8.3 : 8.3, (m) => { const v = m * s, is = [-18, 17, 52].some((a) => Math.abs(a - v) < 2); return { holes: is ? [win(0, 0.95, 6, 8.9, { head: 'flat', frame: undefined, bars: bar && { v: 1, h: 3, part: bar } })] : [], extra: is ? (P, u) => hood(P, u, 6, 9.75) : undefined } }, 12.9, 1.1, 0.5, [8.25, s * 10.2, 16.3], 0.35)
    apse([14.5, s * 7.1], 3.1, [-90, -54, -18, 18, 54, 90], 13.5, (m) => ({ holes: fine && Math.abs(m) < 1 ? [aw(3.5, 6.5)] : [], extra: Math.abs(m) < 1 ? (P, u) => { crown(P, u, 7.15); pane(P, { u, w: 1, sill: 3.5, top: 6.5 }) } : undefined, foot: s < 0 && Math.abs(m) < 40 ? BR : W }), 15.2, 1.0, 0.45, [14, s * 7.1, 17.35], 1)
  }
  apse([13.9, 0], 4.9, [-90, -65, -40.5, -13.5, 13.5, 40.5, 65, 90], 13.5, (m) => { const is = Math.abs(m) < 41 && Math.abs(m) !== 0 ? Math.abs(Math.abs(m) - 27) < 1 : m === 0; return { holes: is && !fine ? (m === 0 ? [{ u: 0, w: 1.05, sill: 11, top: 13.7, fill: AU }] : []) : is ? (m === 0 ? [aw(3.5, 6.5), { u: 0, w: 1.05, sill: 11, top: 13.7, fill: IC, depth: 0.2, frame: { w: 0.3, out: 0.12, part: T } }] : [aw(3.5, 6.5)]) : [], extra: is ? (P, u) => { crown(P, u, 7.15); pane(P, { u, w: 1, sill: 3.5, top: 6.5 }); if (m === 0 && fine) { plate(OR, P, [[u - 0.26, 11.05], [u + 0.26, 11.05], [u + 0.22, 12.4], [u + 0.08, 12.7], [u - 0.08, 12.7], [u - 0.22, 12.4]], -0.2, -0.1); star(AU, shift(P, 0, -0.2), u, 12.95, 0.2, 6, 0.1, 0, 0.9) } } : undefined, foot: Math.abs(m) < 60 ? BR : W } }, 16.4, 1.1, 0.5, [11.6, 0, 19.55], 0.9)

  // ---- granite: the terrace the church stands on (real steps south and west) and the wall's foot
  for (const s of [-1, 1]) { const y0 = Math.min(s * 10, s * 27.1), y1 = Math.max(s * 10, s * 27.1); box(G, -14.1, 8.9, y0, y1, -LIFT, 0, 'z-'); const a = Math.min(s * 3.5, s * 21.4), b = Math.max(s * 3.5, s * 21.4); box(G, -21.35, -14.1, a, b, -LIFT, 0, 'z-x+') }
  box(G, -17.2, -14.1, -3.5, 3.5, -LIFT, 0.5, 'z-x+'); if (fine) for (let i = 1; i < 3; i++) box(G, -17.2 - i * 0.4, -17.2 - (i - 1) * 0.4, -3.5, 3.5, -LIFT, 0.5 - i * 0.17, 'z-x+')
  for (const s of [-1, 1]) { const L = face('y', s * BY, s as 1 | -1, -13.4, TX1); blk(G, L.P, 0, L.w, 0, 1, 0, 0.1); const y0 = Math.min(s * 10.8, s * 20.8), y1 = Math.max(s * 10.8, s * 20.8); box(G, -14.1, -13.4, y0, y1, 0, 0.5, 'z-x+') }

  raise([...new Set([W, T, R, AU, GL, G, BR, OR, OG, IC, SB, DR])], LIFT)
  const wash = (k: number) => (_p: V3, n: V3) => (n[2] < -0.5 ? k * 0.5 : k * (1 - 0.45 * Math.max(0, n[2])))
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: W, material: { ...WALL, floodlight: wash(0.75) } }, { part: T, material: { ...TRIM, floodlight: wash(0.75) } }, { part: R, material: ROOF }, { part: AU, material: { ...GOLD, floodlight: wash(0.8) } },
    { part: GL, material: { ...PALETTE.window, name: 'glass' } }, { part: G, material: { ...GRANITE, floodlight: wash(0.3) } },
  ]
  if (fine) list.push({ part: BR, material: BRICK }, { part: OR, material: { ...RED, floodlight: wash(0.6) } }, { part: OG, material: { ...GREEN, floodlight: wash(0.6) } }, { part: IC, material: { ...ICON, floodlight: wash(0.6) } }, { part: SB, material: BAR }, { part: DR, material: DOOR })
  return list
}

// The solids above are closed as they are built and use the whole byte budget, so there is no closing pass at the end
// (closeUp takes minutes here and finds no room); the hole and flicker checks were run on both files instead.
if (import.meta.main) for (const fine of [false, true]) {
  const parts = cathedral(fine), glb = writeGlb("St Michael's Golden-Domed Cathedral", parts)
  writeFileSync(join(import.meta.dir, `../models/kyiv-st-michaels-cathedral${fine ? '.detail' : ''}.glb`), glb)
  console.log(`${fine ? 'detail' : 'low'}: ${parts.reduce((s, p) => s + p.part.triangles, 0)} triangles, ${(glb.length / 1000).toFixed(0)} KB, ${parts.length} materials`)
}
