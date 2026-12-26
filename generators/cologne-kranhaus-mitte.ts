/**
 * Kranhaus Mitte (offices), Rheinauhafen, Köln: original procedural geometry, CC0-1.0.
 * models/cologne-kranhaus-mitte.glb (+ .detail.glb); bun generators/cologne-kranhaus-mitte.ts
 * The building code, sources, measurements and doubts are in cologne-kranhaus-kit.ts.
 */
import { write, type Spec } from './cologne-kranhaus-kit'

export const SPEC: Spec = {
  kind: 'mitte', title: 'Kranhaus Mitte (KranhausPLUS)',
  eave: 59, top: 62.8, band: 40.8, under: 37.3, floor: 3.6,
  pent: [-31.2, 22.7, 11.9], well: [-15.8, 11.7, 5.4], strip: -12.9, plaza: 1.55, lift: 5.66,
  plant: [
    [-27, 3, 2.2, 0.8, 1.2, 'm'], [-26.8, -2.4, 2.4, 0.7, 1.2, 'm'], [-24.4, -3.4, 0.7, 1.4, 1.2, 'm'], [-28.4, 0.8, 0.6, 0.6, 0.5, 'g'], [-25.6, -3, 0.5, 0.5, 0.6, 'g'],
    [-12, -7.7, 1.1, 0.9, 0.4, 'g'], [13, -10.1, 1.1, 0.9, 0.4, 'g'], [19.8, 10.2, 0.9, 1.1, 0.5, 'g'], [17, 10.2, 0.9, 1.2, 0.6, 'd'], [17.8, -10.2, 0.9, 1.2, 0.6, 'd'],
    [13.8, 2, 0.6, 0.6, 0.5, 'g'], [21, 1.3, 0.6, 0.6, 0.5, 'g'],
  ],
  vents: [[-23.6, 4.4, 0.55, 2.2], [-23.6, 2.2, 0.55, 2.4], [-21.4, 3, 0.55, 2], [-21.4, 1, 0.55, 2.4], [-23.4, 0.2, 0.55, 2], [-21.6, -3.8, 0.5, 2], [16.5, 3.7, 0.55, 2.7], [16.6, -4, 0.55, 2.2]],
}
if (import.meta.main) await write('cologne-kranhaus-mitte', SPEC)
