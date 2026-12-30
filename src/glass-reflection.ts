/**
 * What glass reflects by day: a sky with soft clouds over a low skyline.
 *
 * Flat glass seen from far away mirrors a single point of the sky, so a tower
 * drawn with a plain reflection is one flat colour and reads as painted. Here
 * the surroundings stand at a finite distance (`REACH`), so the reflection
 * shifts across a facade: skyline low down, haze and then sky above it, with
 * clouds drifting over the panes, and all of it moving as the camera does.
 *
 * Every renderer here uses this one: the offline preview through
 * `glassColor`, the 3D viewer and the website's map through `GLASS_GLSL`, the
 * same function for a shader. Change both together; test/glass-reflection
 * keeps their constants in step. Positions are metres in the model's own
 * frame and directions glTF axes (+Y up); colours are linear light.
 */
type Vec = readonly number[]

/** Opaque or translucent glazing, by material name: `window`, `window-2`, `glass`, `glass-3`. */
export const isGlazing = (name: string | undefined) => /^(window|glass)(-|$)/.test(name ?? '')

export const GLASS = {
  /** Metres to what is reflected. */
  reach: 120,
  /** How much is reflected face on, and how much more edge-on, by `power`. */
  facing: 0.4, edge: 0.5, power: 2.5,
  /** What is left of the glass's own colour under the reflection. */
  depth: 0.72,
  /** The sun's glint: strength and tightness. */
  glint: 0.5, gloss: 90,
  zenith: [0.1, 0.25, 0.55], horizon: [0.62, 0.76, 0.88], cloud: [1, 1, 0.98], city: [0.035, 0.055, 0.085],
  sun: [-0.517, 0.776, 0.362],
} as const

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const smoothstep = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: Vec) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** Soft waves instead of noise: cheap in a shader, and free of seams and grain. */
const cloudiness = (a: number, y: number) => {
  const w = Math.sin(a * 3 + 1.3 * Math.sin(y * 7 + a) + 0.7) * 0.5 + Math.sin(a * 7.3 - y * 9 + 2.1) * 0.3 + Math.sin(a * 13.7 + y * 21) * 0.2
  return smoothstep(0.12, 0.5, w)
}
/** The height of the skyline round the horizon: broad blocks with softened tops. */
const skyline = (a: number) => 0.16 + 0.05 * Math.sin(a * 5.1 + 0.4) + 0.07 * Math.tanh(6 * Math.sin(a * 11 + 1.9)) + 0.045 * Math.tanh(8 * Math.sin(a * 23.7))

/** The surroundings in direction `d`. */
export function surroundings(d: Vec): number[] {
  const a = Math.atan2(d[2], d[0]), up = clamp(d[1]), clouds = cloudiness(a, up) * (1 - smoothstep(0.5, 0.95, up)) * 0.9, city = 1 - smoothstep(-0.02, 0.025, d[1] - skyline(a))
  return [0, 1, 2].map((i) => {
    const sky = mix(mix(GLASS.horizon[i], GLASS.zenith[i], Math.pow(up, 0.55)), GLASS.cloud[i], clouds)
    return mix(sky, GLASS.city[i], city * 0.85)
  })
}

/** Glass at `p` metres from the model's origin: `base` is its own shaded colour, `n` the unit normal, `v` the unit direction to the eye. */
export function glassColor(base: Vec, p: Vec, n: Vec, v: Vec): number[] {
  const facing = clamp(Math.abs(dot(n, v))), side = dot(n, v) < 0 ? -1 : 1
  const r = [0, 1, 2].map((i) => 2 * dot(n, v) * n[i] - v[i])
  // Seen from above, a wall mirrors the street; half of that is turned up to the sky, which is what one looks for in glass.
  const from = [r[0], r[1] < 0 ? -r[1] * 0.35 : r[1], r[2]], d = unit([0, 1, 2].map((i) => from[i] * GLASS.reach + p[i] * (i === 1 ? 0.9 : 1.6)))
  const env = surroundings(d), k = GLASS.facing + GLASS.edge * Math.pow(1 - facing, GLASS.power)
  const glint = GLASS.glint * Math.pow(clamp(dot(unit(r), GLASS.sun) * side), GLASS.gloss)
  return [0, 1, 2].map((i) => Math.min(1, mix(base[i] * GLASS.depth, env[i] * (0.75 + 0.25 * Math.min(1, base[i] * 3)), k) + glint))
}

const vec = (c: Vec) => `vec3(${c.map((v) => v.toFixed(4)).join(', ')})`, num = (v: number) => v.toFixed(4)
/** `glassColor` for a shader: `vec3 glassColor(vec3 base, vec3 p, vec3 n, vec3 v)`. */
export const GLASS_GLSL = /* glsl */ `
float glassCloud(float a, float y) {
  float w = sin(a * 3.0 + 1.3 * sin(y * 7.0 + a) + 0.7) * 0.5 + sin(a * 7.3 - y * 9.0 + 2.1) * 0.3 + sin(a * 13.7 + y * 21.0) * 0.2;
  return smoothstep(0.12, 0.5, w);
}
float glassSkyline(float a) {
  return 0.16 + 0.05 * sin(a * 5.1 + 0.4) + 0.07 * tanh(6.0 * sin(a * 11.0 + 1.9)) + 0.045 * tanh(8.0 * sin(a * 23.7));
}
vec3 glassColor(vec3 base, vec3 p, vec3 n, vec3 v) {
  float nv = dot(n, v), facing = clamp(abs(nv), 0.0, 1.0);
  vec3 r = 2.0 * nv * n - v;
  vec3 from = vec3(r.x, r.y < 0.0 ? -r.y * 0.35 : r.y, r.z);
  vec3 d = normalize(from * ${num(GLASS.reach)} + p * vec3(1.6, 0.9, 1.6));
  float a = atan(d.z, d.x), up = clamp(d.y, 0.0, 1.0);
  float clouds = glassCloud(a, up) * (1.0 - smoothstep(0.5, 0.95, up)) * 0.9;
  float city = 1.0 - smoothstep(-0.02, 0.025, d.y - glassSkyline(a));
  vec3 env = mix(mix(${vec(GLASS.horizon)}, ${vec(GLASS.zenith)}, pow(up, 0.55)), ${vec(GLASS.cloud)}, clouds);
  env = mix(env, ${vec(GLASS.city)}, city * 0.85);
  float k = ${num(GLASS.facing)} + ${num(GLASS.edge)} * pow(1.0 - facing, ${num(GLASS.power)});
  float glint = ${num(GLASS.glint)} * pow(clamp(dot(normalize(r), ${vec(GLASS.sun)}) * (nv < 0.0 ? -1.0 : 1.0), 0.0, 1.0), ${num(GLASS.gloss)});
  return min(vec3(1.0), mix(base * ${num(GLASS.depth)}, env * (0.75 + 0.25 * min(vec3(1.0), base * 3.0)), k) + glint);
}
`
