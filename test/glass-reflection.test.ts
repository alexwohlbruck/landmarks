import { expect, test } from 'bun:test'
import { GLASS, GLASS_GLSL, glassColor, isGlazing } from '../src/glass-reflection'

const glass = [0.1, 0.18, 0.25], south = [0, 0, 1], eye = [0, 0.3, 0.954]

test('knows glazing by its material name', () => {
  expect(['window', 'window-2', 'glass', 'glass-3'].every(isGlazing)).toBe(true)
  expect(['windowsill', 'neon-glass', 'stone', undefined].some(isGlazing)).toBe(false)
})

test('a flat wall reflects something different from pane to pane', () => {
  const seen = [0, 20, 40, 60, 80, 100].flatMap(y => [-30, 0, 30].map(x => glassColor(glass, [x, y, 20], south, eye)))
  const light = seen.map(c => c[0] + c[1] + c[2])
  expect(Math.max(...light) - Math.min(...light)).toBeGreaterThan(0.25)
  for (const c of seen.flat()) { expect(c).toBeGreaterThanOrEqual(0); expect(c).toBeLessThanOrEqual(1) }
})

test('the reflection moves with the eye', () => {
  const moved = [10, 30, 50, 70].flatMap(y => [-30, 0, 30].map(x => {
    const a = glassColor(glass, [x, y, 20], south, eye), b = glassColor(glass, [x, y, 20], south, [0.6, 0.3, 0.742])
    return Math.hypot(...a.map((v, i) => v - b[i]))
  }))
  expect(Math.max(...moved)).toBeGreaterThan(0.1)
})

test('glass keeps its own colour, more so face on than edge-on', () => {
  const tint = (v: number[]) => { const [r, b] = [glassColor([0.4, 0.05, 0.05], [0, 60, 0], south, v), glassColor([0.05, 0.05, 0.4], [0, 60, 0], south, v)]; return r[0] - b[0] }
  expect(tint([0, 0, 1])).toBeGreaterThan(0.1)
  expect(tint([0, 0, 1])).toBeGreaterThan(tint([0.98, 0, 0.199]))
})

/** Runs the GLSL as JavaScript, so that the shader and `glassColor` cannot drift apart. */
test('the shader draws what glassColor does', () => {
  type V = number[]
  const each = (f: (...a: number[]) => number) => (...a: (V | number)[]) => { const n = a.find(Array.isArray) as V | undefined; return n ? n.map((_, i) => f(...a.map(v => (Array.isArray(v) ? v[i] : v)))) : f(...(a as number[])) }
  const step = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
  const lib = { sin: Math.sin, tanh: Math.tanh, atan: Math.atan2, pow: Math.pow, abs: Math.abs, clamp: (v: number, a: number, b: number) => Math.max(a, Math.min(b, v)), smoothstep: step,
    add: each((a, b) => a + b), sub: each((a, b) => a - b), mul: each((a, b) => a * b), mix: each((a, b, t) => a + (b - a) * t), least: each((a, b) => Math.min(a, b)), dot: (a: V, b: V) => a.reduce((s, v, i) => s + v * b[i], 0), unit: (a: V) => a.map(v => v / Math.hypot(...a)) }
  // The few lines that work on vectors, checked here against the text of the shader and evaluated by hand.
  const has = (line: string) => expect(GLASS_GLSL.replace(/\s+/g, ' ')).toContain(line)
  has('vec3 r = 2.0 * nv * n - v;'); has('vec3(r.x, r.y < 0.0 ? -r.y * 0.35 : r.y, r.z)'); has('p * vec3(1.6, 0.9, 1.6)')
  const fn = (name: string, args: string) => { const m = GLASS_GLSL.match(new RegExp(`float ${name}\\([^)]*\\) \\{([\\s\\S]*?)\\n\\}`))!; return new Function(...Object.keys(lib), `return (${args}) => {${m[1].replace(/float /g, 'const ')}}`)(...Object.values(lib)) }
  const cloud = fn('glassCloud', 'a, y'), line = fn('glassSkyline', 'a')
  const number = (re: RegExp) => Number(GLASS_GLSL.match(re)![1])
  const reach = number(/from \* ([\d.]+)/), depth = number(/base \* ([\d.]+)/), [, k0, k1, power] = GLASS_GLSL.match(/float k = ([\d.]+) \+ ([\d.]+) \* pow\(1\.0 - facing, ([\d.]+)\)/)!.map(Number)
  expect([reach, depth, k0, k1, power]).toEqual([GLASS.reach, GLASS.depth, GLASS.facing, GLASS.edge, GLASS.power])
  for (const v of [eye, [0.6, 0.5, 0.6245], [-0.7, 0.1, 0.7071]]) for (const p of [[0, 5, 20], [25, 60, 20], [-40, 140, 20]]) {
    const nv = lib.dot(south, v), r = [0, 1, 2].map(i => 2 * nv * south[i] - v[i]), d = lib.unit([r[0] * reach + p[0] * 1.6, (r[1] < 0 ? -r[1] * 0.35 : r[1]) * reach + p[1] * 0.9, r[2] * reach + p[2] * 1.6])
    const a = Math.atan2(d[2], d[0]), up = Math.max(0, d[1]), c = cloud(a, up) * (1 - step(0.5, 0.95, up)) * 0.9, city = 1 - step(-0.02, 0.025, d[1] - line(a)), k = k0 + k1 * (1 - Math.abs(nv)) ** power
    const glint = GLASS.glint * Math.max(0, lib.dot(lib.unit(r), GLASS.sun as unknown as V)) ** GLASS.gloss
    const want = [0, 1, 2].map(i => { let e = GLASS.horizon[i] + (GLASS.zenith[i] - GLASS.horizon[i]) * up ** 0.55; e += (GLASS.cloud[i] - e) * c; e += (GLASS.city[i] - e) * city * 0.85; const b = glass[i]; return Math.min(1, b * depth + (e * (0.75 + 0.25 * Math.min(1, b * 3)) - b * depth) * k + glint) })
    glassColor(glass, p, south, v).forEach((x, i) => expect(x).toBeCloseTo(want[i], 6))
  }
})
