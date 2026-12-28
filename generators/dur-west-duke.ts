/**
 * West Duke Building, Duke University East Campus, Durham, North Carolina
 * (1911) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/dur-west-duke.ts writes both levels, with `twin` from
 * dur-east-duke.ts, whose header holds the frame, the evidence and the doubts
 * for both buildings.
 *
 * Its own: way/625121112, bearing 1.6, origin 36.004975, -78.915383; the porch
 * on the east end; ground that falls about 2.5 m from the porch to the
 * north-west corner, so its basement stands clear with tall windows there;
 * two roof vents and a white plant box. The string course is 5.5 m over the
 * lowest ground, which fits the map's coarse terrain at the four sides to
 * about 0.8 m.
 */
import { twin, type Twin } from './dur-east-duke'

const WEST_DUKE: Twin = { id: 'dur-west-duke', name: 'West Duke Building', G: 5.5, porch: 1, foot: { south: (x) => (x > 0 ? -1.75 : -3.35), west: -3.35, east: -1.75, north: -3.27 }, stair: -2.6, vents: [[-11.2, 1.2], [11.0, 1.2]], box: [7.2, 1.7], stack: [-13.4, 1.4] }
if (import.meta.main) { await twin(false, WEST_DUKE); await twin(true, WEST_DUKE) }
