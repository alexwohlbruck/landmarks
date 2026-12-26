/**
 * Kranhaus Süd (offices), Rheinauhafen, Köln: original procedural geometry, CC0-1.0.
 * models/cologne-kranhaus-sued.glb (+ .detail.glb); bun generators/cologne-kranhaus-sued.ts
 * The building code, sources, measurements and doubts are in cologne-kranhaus-kit.ts.
 */
import { write, type Spec } from './cologne-kranhaus-kit'

export const SPEC: Spec = {
  kind: 'sued', title: 'Kranhaus Süd (Kranhaus 1)',
  eave: 59, top: 63.2, band: 40.8, under: 37.3, floor: 3.6,
  pent: [-31.2, 23.3, 11.7], well: [-17.3, 12, 5.7], strip: -12.9, plaza: 1.55, lift: 5.54,
  plant: [
    [-29.4, 8, 0.8, 0.9, 1.1, 'm'], [-25.3, 2.7, 0.9, 0.9, 1.5, 'g'], [-29.6, 1, 0.8, 0.8, 0.8, 'g'], [-27.8, 0, 0.7, 0.7, 1.4, 'm'], [-22.5, 6.2, 0.5, 1, 1, 'm'], [-22, -3.7, 0.5, 0.5, 0.4, 'g'], [-29.5, -8, 0.7, 0.9, 1.1, 'm'],
    [-3, 10.3, 0.7, 0.7, 0.7, 'm'], [-3.2, 7.1, 0.9, 1.1, 1.2, 'm'], [9.8, 8, 0.6, 1, 0.6, 'g'], [5.5, -7.3, 0.6, 0.6, 0.5, 'g'], [8, -10.7, 0.7, 0.6, 0.9, 'm'], [10.2, -10.8, 0.5, 0.5, 0.7, 'm'],
    [14.7, 0.7, 0.9, 0.9, 0.8, 'g'], [20, 5.9, 1.1, 0.7, 1.1, 'm'], [20.2, 1.2, 1, 1, 1.8, 'g'], [19.6, -7, 0.8, 1, 1.1, 'm'], [13.5, 3.3, 0.4, 0.4, 0.5, 'm'], [14, -3.7, 0.4, 0.4, 0.5, 'm'],
  ],
  vents: [],
}
if (import.meta.main) await write('cologne-kranhaus-sued', SPEC)
