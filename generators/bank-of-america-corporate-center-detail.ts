/**
 * Bank of America Corporate Center (1992, Cesar Pelli), Charlotte, close-up
 * model: original procedural geometry, CC0-1.0.
 * Run: bun generators/bank-of-america-corporate-center-detail.ts
 *
 * Same frame, placement, plan and tier heights as
 * `bank-of-america-corporate-center.ts`, which gives their sources. What it
 * adds, from the photographs listed there and a night view from the air:
 * - every window pair on every floor, set back between granite piers: eight
 *   pairs to a slab, glassier corners with slim bars;
 * - the silver rods where they really are: hanging three floors down each
 *   setback and rising past its edge;
 * - the crown's storeys behind their rods, in two alternating heights;
 * - the rose-granite foot with its colonnade, tall windows, the row of small
 *   square windows above them and two string courses;
 * - at night, the uplights on each setback and the white crown.
 * Estimated: window sizes, the rods' spacing, the foot's bays.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bays, Face, faces, post, rect, rim, inset, shell, turn, turned, unit, writeCloser, type Rect, type XY } from './closer-kit'

const granite = new Part(), rose = new Part(), window = new Part(), silver = new Part(), steel = new Part()
const roof = new Part(), column = new Part(), entrance = new Part()

const W = 12.6, BOW = 0.8, CH = 0.5, BAYS = 8, FLOOR = 3.9
type Kind = 'slab' | 'trim' | 'return' | 'core' | 'notch'
type Tier = { z0: number; z1: number; P: number; c: number; n: number }
const tiers: Tier[] = [
  { z0: 42, z1: 161, P: 24.6, c: 20.7, n: 3.4 },
  { z0: 161, z1: 177, P: 24.6, c: 19.2, n: 3.0 },
  { z0: 177, z1: 208, P: 22.3, c: 18.0, n: 2.6 },
  { z0: 208, z1: 224, P: 19.5, c: 17.6, n: 2.2 },
]
const spin = ([x, y]: XY, s: number): XY => { for (let k = 0; k < s; k++) [x, y] = [-y, x]; return [x, y] }

/** One tier's plan, counter-clockwise, as named runs of walls. */
function outline({ P, c, n }: Tier): { pts: XY[]; kind: Kind }[] {
  const y = (x: number) => -(P - BOW * (x / W) ** 2), w = W - CH
  const face = Array.from({ length: BAYS + 1 }, (_, k): XY => { const x = -w + 2 * w * k / BAYS; return [x, y(x)] })
  const end: XY = [W, y(W) + CH], next: XY = [P - BOW - CH, -W]
  const side: { pts: XY[]; kind: Kind }[] = [
    { pts: face, kind: 'slab' }, { pts: [face[BAYS], end], kind: 'trim' },
    { pts: [end, [W, -c]], kind: 'return' }, { pts: [[W, -c], [c - n, -c]], kind: 'core' },
    { pts: [[c - n, -c], [c - n, -c + n], [c, -c + n]], kind: 'notch' },
    { pts: [[c, -c + n], [c, -W]], kind: 'core' }, { pts: [[c, -W], next], kind: 'return' },
    { pts: [next, spin(face[0], 1)], kind: 'trim' },
  ]
  return [0, 1, 2, 3].flatMap((s) => side.map((r) => ({ kind: r.kind, pts: r.pts.map((p) => spin(p, s)) })))
}

tiers.forEach((t, i) => {
  const next = tiers[i + 1], floors = Math.round((t.z1 - t.z0) / FLOOR), runs = outline(t)
  for (const { pts, kind } of runs) for (let k = 0; k + 1 < pts.length; k++) {
    const f = new Face(pts[k], pts[k + 1])
    if (kind === 'trim') { f.wall(granite, { s0: 0, s1: f.length, z0: t.z0, z1: t.z1 }); continue }
    const o = { z0: t.z0, z1: t.z1, floors, band: 1.55, under: false }
    if (kind === 'slab') bays(f, granite, window, { ...o, bays: 1, pier: 1.05, lights: 2, bar: 0.32 })
    else if (kind === 'notch') bays(f, granite, window, { ...o, bays: 1, pier: 0.3, band: 0.8, lights: 2, bar: 0.18, depth: 0.2 })
    else if (f.length > 1.2) bays(f, granite, window, { ...o, bays: Math.max(1, Math.round(f.length / 3)), pier: 0.8, lights: kind === 'core' ? 2 : 1, bar: 0.3 })
    // Rods down the top floors of a face that stops here.
    if ((kind === 'slab' && next?.P !== t.P) || kind === 'core') {
      const per = kind === 'core' ? 3 : next ? 1 : 2
      for (let j = 0; j < per; j++) {
        const p = f.at((j + (kind === 'slab' ? 0 : 0.5)) / per * f.length, 0)
        post(silver, [p[0], p[1]], [f.n[0], f.n[1]], t.z1 - (kind === 'slab' ? 11.5 : 4), t.z1 + (j % 2 || (kind === 'slab' && k % 2) ? 1.6 : 2.6), 0.36, 0.42, 0.3)
      }
    }
  }
  // Terrace behind a low edge.
  const ring = runs.flatMap((r) => r.pts.slice(0, -1)), n: V3 = [0, 0, 1]
  ring.forEach((a, k) => { const b = ring[(k + 1) % ring.length]; roof.tri([0, 0, t.z1], [...a, t.z1], [...b, t.z1], undefined, undefined, undefined, [n, n, n]) })
})

// ---------------------------------------------------------- foot, 0 to 42 m
{
  const H = 24.4, FOOT = 12, ring = rect(-H, -H, H, H), L = 2 * H
  for (const f of faces(ring)) {
    bays(f, granite, window, { z0: FOOT + 0.7, z1: 42, floors: 8, bays: 16, pier: 1.05, band: 1.55, lights: 2, bar: 0.32 })
    const colonnade: Rect = { s0: L / 2 - 9.5, s1: L / 2 + 9.5, z0: 0, z1: 8.1 }
    const tall = [5.2, 11].flatMap((s) => [s, L - s]).map((s): Rect => ({ s0: s - 1.9, s1: s + 1.9, z0: 1.1, z1: 7.6 }))
    const small = Array.from({ length: 14 }, (_, i): Rect => { const s = L / 2 + (i - 6.5) * 3.3; return { s0: s - 0.65, s1: s + 0.65, z0: 9.6, z1: 10.9 } })
    f.wall(rose, { s0: 0, s1: L, z0: 0, z1: FOOT }, [colonnade, ...tall, ...small])
    for (const r of small) f.opening(rose, window, r, 0.4)
    for (const r of tall) { f.opening(rose, window, r, 0.7); f.uprights(silver, r, 2, 0.18, -0.7, -0.5); f.levels(silver, r, 3, 0.18, -0.7, -0.5) }
    f.opening(rose, window, colonnade, 3.2)
    const lobby = { ...colonnade, z1: 8.1 }
    f.uprights(silver, lobby, 10, 0.16, -3.2, -3)
    f.levels(silver, lobby, 3, 0.18, -3.2, -3)
    f.panel(entrance, { s0: L / 2 - 3.6, s1: L / 2 + 3.6, z0: 0, z1: 2.7 }, -2.95)
    for (let i = 0; i < 4; i++) {
      const p = f.at(L / 2 + (i - 1.5) * 5.4, 0, -0.9)
      turned(column, [p[0], p[1]], [turn(0.7, 0, 1, 0), turn(0.7, 8.1, 1, 0)], 16)
    }
    f.block(rose, { s0: -0.25, s1: L + 0.25, z0: 8.5, z1: 8.95 }, 0, 0.25)
    f.block(rose, { s0: -0.35, s1: L + 0.35, z0: FOOT, z1: FOOT + 0.7 }, 0, 0.35)
  }
  const n: V3 = [0, 0, 1]
  roof.quad([-H, -H, 42], [H, -H, 42], [H, H, 42], [-H, H, 42])
  shell(granite, ring, ring, 42, 42.6); rim(granite, ring, inset(ring, 0.4), 42.6); shell(granite, inset(ring, 0.4), inset(ring, 0.4), 42, 42.6, true)
}

// ------------------------------------------------------------------- crown
/** A squared circle, |x|^e + |y|^e = r^e. */
const round = (r: number, a: number, e: number): XY => {
  const c = Math.cos(a), s = Math.sin(a), k = r / (Math.abs(c) ** e + Math.abs(s) ** e) ** (1 / e)
  return [k * c, k * s]
}
/** A stage: storeys of pale glass between white bands, behind close-set rods. */
function stage(r: number, z0: number, z1: number, e: number, rods: number, rise: number, storey: number) {
  const segs = 48, ring = Array.from({ length: segs }, (_, i) => round(r, i / segs * 2 * Math.PI, e)), n = Math.max(1, Math.round((z1 - z0) / storey)), up = (z1 - z0) / n
  for (let k = 0; k < n; k++) {
    const z = z0 + k * up
    shell(steel, ring, ring, z, z + up * 0.72)
    shell(silver, inset(ring, -0.1), inset(ring, -0.1), z + up * 0.72, z + up)
  }
  rim(silver, inset(ring, -0.1), inset(ring, 0.6), z1)
  const inner = inset(ring, 0.6), upn: V3 = [0, 0, 1]
  inner.forEach((a, k) => { const b = inner[(k + 1) % segs]; roof.tri([0, 0, z1 - 0.05], [...a, z1 - 0.05], [...b, z1 - 0.05], undefined, undefined, undefined, [upn, upn, upn]) })
  for (let i = 0; i < rods; i++) {
    const a = (i + 0.5) / rods * 2 * Math.PI, p = round(r + 0.1, a, e)
    const m = unit(Math.sign(p[0]) * Math.abs(p[0]) ** (e - 1), Math.sign(p[1]) * Math.abs(p[1]) ** (e - 1))
    post(silver, p, m, z0 - 0.4, z1 + (i % 2 ? rise : rise * 0.55), 0.34, 0.5, 0.35)
  }
}
stage(17.3, 224, 235, 3, 88, 2.6, 3.7)
stage(14.4, 235, 240.6, 2.4, 72, 3.2, 2.8)
stage(12.4, 240.6, 246, 2, 60, 3.2, 2.7)
stage(10.3, 246, 251, 2, 48, 3.2, 2.5)
stage(7.6, 251, 255.6, 2, 36, 3, 2.3)
stage(5.0, 255.6, 260.4, 2, 26, 3.2, 2.4)

// At night the setbacks are lit from below and the crown is white.
const uplit = ([, , z]: V3, n: V3) => n[2] > 0.7 ? 0 : [[161, 0.35], [177, 0.8], [208, 0.8]].reduce((f, [at, k]) => z >= at - 0.1 ? Math.max(f, k * Math.max(0, 1 - (z - at) / 26)) : f, 0)
await writeCloser('bank-of-america-corporate-center', 'Bank of America Corporate Center', [
  { part: granite, material: { ...finish('boa-granite', 0xe2d3c6), floodlight: uplit } },
  { part: rose, material: finish('boa-rose-granite', 0xb99a90) },
  { part: window, material: PALETTE.window },
  { part: silver, material: { ...finish('boa-silver', 0xf6f8f9, 0.4), floodlight: ([, , z]: V3) => z > 223 ? 1 : z > 160 ? 0.6 : 0 } },
  { part: steel, material: { ...PALETTE.glass, color: 0x9fb2c0, floodlight: () => 0.7 } },
  { part: roof, material: PALETTE.roof },
  { part: column, material: finish('dark-green-granite', 0x46524d) },
  { part: entrance, material: { ...PALETTE.window, name: 'entrance' } },
], { bearing: 48.8, elevation: 0, height: 264 })
