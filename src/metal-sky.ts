/**
 * What bare metal reflects: a simple sky over pale ground, by day and at
 * night. Every renderer here (the offline preview, the website's 3D viewer
 * and its map) reflects this one, so a model's metal is judged the same in
 * each.
 *
 * Only materials with a glTF `metallicFactor` above 0 use it. Directions are
 * in glTF axes (+X east, +Y up, +Z south); colours are linear light.
 */
import { parseGlb } from './glb'

type RGB = [number, number, number]

const SKIES = {
  day: {
    zenith: [0.34, 0.46, 0.62], horizon: [0.84, 0.88, 0.92], ground: [0.67, 0.65, 0.61], under: [0.24, 0.235, 0.22],
    glow: [0.45, 0.41, 0.34], lights: [0, 0, 0],
  },
  // A dark sky and ground with the city's lights along the horizon, as night photos of polished steel show it.
  night: {
    zenith: [0.012, 0.018, 0.045], horizon: [0.05, 0.055, 0.09], ground: [0.06, 0.048, 0.04], under: [0.016, 0.015, 0.018],
    glow: [0, 0, 0], lights: [0.55, 0.37, 0.19],
  },
} satisfies Record<string, Record<string, RGB>>
/** Toward the sun: the offline renderer's, high in the south-west. */
const SUN = [-0.517, 0.776, 0.362]

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

/**
 * The light arriving from direction `d` (unit length). `roughness` spreads
 * the reflection as brushed metal does; leave it 0 for the sky itself.
 */
export function metalSky(d: readonly number[], night: boolean, roughness = 0): RGB {
  const s = night ? SKIES.night : SKIES.day
  const blur = roughness * roughness
  // Paler toward the horizon, and darker straight down, where the object shades its own ground.
  const up = Math.pow(clamp(d[1] * (1 - blur) + 0.5 * blur), 0.6), down = smoothstep(0, 1, clamp(-d[1] * (1 - blur) + 0.35 * blur))
  const edge = 0.02 + blur, sky = smoothstep(-edge, edge, d[1])
  const toSun = clamp(d[0] * SUN[0] + d[1] * SUN[1] + d[2] * SUN[2])
  const glow = Math.pow(toSun, 6 - 4 * blur) * (1 - 0.5 * blur) * sky
  const near = 0.09 / (0.09 + blur), lights = near * Math.exp(-Math.max(0, d[1]) * near / 0.09)
  return [0, 1, 2].map((i) => {
    const above = s.horizon[i] + (s.zenith[i] - s.horizon[i]) * up + s.lights[i] * lights
    const below = s.ground[i] + (s.under[i] - s.ground[i]) * down
    return Math.min(1, below + (above - below) * sky + s.glow[i] * glow)
  }) as RGB
}

/**
 * The colour of a metal surface that mirrors the sky: `color` tints what it
 * reflects, and near edge-on it whitens as real metal does. `n` is the unit
 * normal and `v` the unit direction to the camera, in glTF axes.
 */
export function metalColor(color: readonly number[], roughness: number, n: readonly number[], v: readonly number[], night: boolean): RGB {
  const facing = n[0] * v[0] + n[1] * v[1] + n[2] * v[2]
  const light = metalSky([0, 1, 2].map((i) => 2 * facing * n[i] - v[i]), night, roughness)
  const edge = Math.pow(1 - clamp(facing), 5) * (1 - roughness)
  return light.map((l, i) => l * (color[i] + (1 - color[i]) * edge)) as RGB
}

/** The sky as an equirectangular image: `width` × `width / 2` sRGB pixels, RGBA, top row straight up. */
export function skyPixels(width: number, night: boolean): Uint8ClampedArray<ArrayBuffer> {
  const height = width / 2, data = new Uint8ClampedArray(width * height * 4)
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    // three.js's equirectUv: u = atan(z, x) / 2π + 0.5.
    const phi = ((x + 0.5) / width - 0.5) * 2 * Math.PI, theta = ((y + 0.5) / height) * Math.PI
    const c = metalSky([Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta)], night)
    data.set([...c.map((l) => 255 * (l <= 0.0031308 ? l * 12.92 : 1.055 * Math.pow(l, 1 / 2.4) - 0.055)), 255], (y * width + x) * 4)
  }
  return data
}

/** How metallic a glTF material is. Left out, glTF means 1; a material with no PBR block here is plain. */
export const metalOf = (material: any): number => material?.pbrMetallicRoughness ? material.pbrMetallicRoughness.metallicFactor ?? 1 : 0

/** What is wrong with a model's metal and roughness values: glTF allows 0 to 1. */
export function metalProblems(glb: Uint8Array): string[] {
  const problems: string[] = []
  for (const m of parseGlb(glb).json.materials ?? [])
    for (const key of ['metallicFactor', 'roughnessFactor']) {
      const value = m.pbrMetallicRoughness?.[key]
      if (value !== undefined && !(typeof value === 'number' && value >= 0 && value <= 1)) problems.push(`"${m.name ?? ''}" has ${key} ${JSON.stringify(value)}, which must be from 0 to 1`)
    }
  return problems
}
