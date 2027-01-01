/**
 * A flagpole with a plain cloth, 9 m tall.
 *
 *   bun generators/flagpole.ts [out.glb]
 *
 * A generic model: maps stand it wherever their data has a flagpole and hang
 * the flag named there on it. The cloth here is that of a flag nobody knows,
 * light grey with a darker hem. The sizes are those of the map engine that draws
 * it: a stone foot 1 m across, a tapering steel pole, a ball on top, and 3.45 m²
 * of cloth moved by a little wind.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const SIDES = 12
const ring = (radius: number, z: number): V3[] =>
  Array.from({ length: SIDES }, (_, i) => { const a = (i / SIDES) * 2 * Math.PI; return [radius * Math.cos(a), radius * Math.sin(a), z] })

const foot = new Part()
foot.loft([ring(0.5, 0), ring(0.5, 0.18), ring(0.3, 0.26)])
foot.cap(ring(0.3, 0.26), true)

const pole = new Part()
pole.loft([ring(0.11, 0.2), ring(0.06, 8.8)])

const ball = new Part()
const BALL = 0.12
ball.loft([-60, -25, 25, 60].map(d => ring(BALL * Math.cos((d * Math.PI) / 180), 8.88 + BALL * Math.sin((d * Math.PI) / 180))))
ball.cap(ring(BALL * 0.5, 8.88 + BALL * 0.866), true)
ball.cap(ring(BALL * 0.5, 8.88 - BALL * 0.866), false)

const RATIO = 2.3 / 1.5
const HIGH = Math.sqrt(3.45 / RATIO)
const HEM = 0.055
const STEPS = 10
const at = (t: number, up: number): V3 => [0.06 + HIGH * RATIO * t, 0.2 * Math.sin(t * 5.2) * t, 8.7 - HIGH * (1 - up) - 0.18 * t * t]
const cloth = new Part()
const hem = new Part()
/** Both sides of a piece, from `t0` to `t1` along and `u0` to `u1` up the cloth. */
const piece = (part: Part, t0: number, t1: number, u0: number, u1: number) => {
  part.quad(at(t0, u0), at(t1, u0), at(t1, u1), at(t0, u1))
  part.quad(at(t1, u0), at(t0, u0), at(t0, u1), at(t1, u1))
}
const end = 1 - HEM / RATIO
for (let i = 0; i < STEPS; i++) {
  const [from, to] = [i / STEPS, (i + 1) / STEPS]
  piece(cloth, from, Math.min(to, end), HEM, 1 - HEM)
  piece(hem, from, to, 0, HEM)
  piece(hem, from, to, 1 - HEM, 1)
}
piece(hem, end, 1, HEM, 1 - HEM)

const out = process.argv[2] ?? `${import.meta.dir}/../models/flagpole.glb`
await Bun.write(out, writeGlb('flagpole', [
  { part: foot, material: PALETTE.stone },
  { part: pole, material: finish('steel', 0xb3babf) },
  { part: ball, material: finish('gilt', 0xfac733) },
  { part: cloth, material: finish('cloth', 0xbdbfc2) },
  { part: hem, material: finish('hem', 0x8f9499) },
]))
