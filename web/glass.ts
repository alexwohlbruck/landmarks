/** The reflection in windows and glazing on the website, day only: the one the offline renderer draws (src/glass-reflection.ts). */
import { Mesh, MeshStandardMaterial, type Object3D } from 'three'
import { GLASS_GLSL, isGlazing } from '../src/glass-reflection'

const glazed = new WeakSet<MeshStandardMaterial>()

/** Make the glazing under an object reflect. Everything is worked out in the model's own metres, so it needs no texture and no lights. */
export function glaze(root: Object3D) {
  root.traverse(object => {
    if (!(object instanceof Mesh)) return
    for (const material of [object.material].flat()) {
      // A night model is unlit, so it is never a MeshStandardMaterial; its windows glow instead.
      if (!(material instanceof MeshStandardMaterial) || material.metalness > 0 || !isGlazing(material.name) || glazed.has(material)) continue
      glazed.add(material)
      material.onBeforeCompile = shader => {
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec3 vGlassP, vGlassN, vGlassEye;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlassP = transformed; vGlassN = objectNormal; vGlassEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;')
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', `#include <common>\nvarying vec3 vGlassP, vGlassN, vGlassEye;\n${GLASS_GLSL}`)
          .replace('#include <opaque_fragment>', 'outgoingLight = glassColor(outgoingLight, vGlassP, normalize(vGlassN), normalize(vGlassEye - vGlassP));\n#include <opaque_fragment>')
      }
      material.customProgramCacheKey = () => 'glazing'
      material.needsUpdate = true
    }
  })
}
