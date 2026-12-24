/**
 * Kranhaus Nord (Pandion Vista), the residential one, Rheinauhafen, Köln: original procedural geometry, CC0-1.0.
 * models/cologne-kranhaus-nord.glb (+ .detail.glb); bun generators/cologne-kranhaus-nord.ts
 * The building code, sources, measurements and doubts are in cologne-kranhaus-kit.ts.
 */
import { write, type Spec } from './cologne-kranhaus-kit'

export const SPEC: Spec = {
  kind: 'nord', title: 'Kranhaus Nord (Pandion Vista)',
  eave: 59.9, top: 63.2, band: 40.1, under: 37.25, floor: 3.1,
  pent: [-29.5, 23.1, 13.2], well: [-18.3, 10.5, 3.4], strip: -18.3, plaza: 1.55, lift: 5.59,
  // read off the orthophoto and the surface model
  plant: [
    [20.9, 0.2, 2, 2.9, 1.75, 'd'], [-24.6, 4.2, 1.5, 1.8, 1.75, 'm'], [-24.4, -4.6, 1.5, 1.9, 1.75, 'm'], [-27, 7.6, 0.9, 1.9, 1.1, 'm'], [-27, -6.6, 0.9, 1.9, 1.1, 'm'],
    [-21.5, 10.4, 3.4, 0.7, 1.5, 'm'], [-21.5, -10.4, 3.4, 0.7, 1.5, 'm'], [-2.7, 10.9, 15.4, 0.3, 0.8, 'm'], [-2.7, -10.9, 15.4, 0.3, 0.8, 'm'], [12, 0, 0.3, 11.2, 0.8, 'm'],
    [17, 5.7, 4.7, 0.25, 0.6, 'm'], [17, -5.7, 4.7, 0.25, 0.6, 'm'], [15.2, -1, 0.85, 0.85, 0.5, 'g'], [-28, 1.5, 0.8, 0.8, 0.5, 'g'], [0.3, 7.6, 1.4, 0.6, 0.5, 'm'], [-12, -7.8, 1.8, 0.7, 0.5, 'm'],
  ],
  vents: [],
}
if (import.meta.main) await write('cologne-kranhaus-nord', SPEC)
