/** The sky and ground that bare metal reflects on the website: the one the offline renderer uses (src/metal-sky.ts). */
import type { ModelViewerElement } from '@google/model-viewer'
import { DataTexture, EquirectangularReflectionMapping, LinearFilter, Mesh, MeshStandardMaterial, SRGBColorSpace, type Object3D, type Texture } from 'three'
import { skyPixels } from '../src/metal-sky'
import { glaze } from './glass'

const WIDTH = 512

/** The bare-metal materials under an object. */
export function metalsIn(root: Object3D): MeshStandardMaterial[] {
  const found = new Set<MeshStandardMaterial>()
  root.traverse(object => {
    if (!(object instanceof Mesh)) return
    for (const material of [object.material].flat()) if (material instanceof MeshStandardMaterial && material.metalness > 0) found.add(material)
  })
  return [...found]
}

const skies = new Map<boolean, Texture>()
/**
 * Give the metal of the model a 3D preview has just loaded its sky, and by day
 * its glazing the reflection in web/glass.ts. Only the
 * metal: an `environment-image` would light the matte parts blue as well.
 * model-viewer has no public way to its three.js scene, so if a later version
 * moves it, metal falls back to reflecting the viewer's neutral light.
 */
export function reflectSky(viewer: ModelViewerElement, night: boolean) {
  const key = Object.getOwnPropertySymbols(viewer).find(symbol => symbol.description === 'scene')
  const scene = key && (viewer as unknown as Record<symbol, Object3D & { queueRender?: () => void }>)[key]
  if (!scene) return
  if (!night) glaze(scene)
  for (const material of metalsIn(scene)) {
    if (!skies.has(night)) skies.set(night, skyTexture(night))
    material.envMap = skies.get(night)!
    material.needsUpdate = true
  }
  scene.queueRender?.()
}

/** The sky as a three.js texture, for the map's own renderer. */
export function skyTexture(night: boolean): DataTexture {
  const texture = new DataTexture(skyPixels(WIDTH, night), WIDTH, WIDTH / 2)
  // Its first row is straight up, where three.js reads the last one.
  const rows = texture.image.data as Uint8ClampedArray, row = WIDTH * 4
  for (let y = 0; y < WIDTH / 4; y++) {
    const top = rows.slice(y * row, (y + 1) * row), other = (WIDTH / 2 - 1 - y) * row
    rows.copyWithin(y * row, other, other + row)
    rows.set(top, other)
  }
  texture.mapping = EquirectangularReflectionMapping
  texture.colorSpace = SRGBColorSpace
  texture.minFilter = texture.magFilter = LinearFilter
  texture.needsUpdate = true
  return texture
}
