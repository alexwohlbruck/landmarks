/**
 * Hell Gate Bridge, Randalls Island and Bronx viaduct (1917; Gustav
 * Lindenthal) — procedural, CC0-1.0, no textures. Low and detail models.
 * bun generators/nyc-hell-gate-bridge-bronx-viaduct.ts
 *
 * The northern half of the approach drawn in
 * nyc-hell-gate-bridge-wards-island-viaduct.ts, whose header has its sources,
 * measurements and doubts: the piers across Randalls Island, the Bronx Kill
 * spans, and the viaducts in Port Morris as far as East 138th Street.
 */
import { build } from './nyc-hell-gate-bridge-wards-island-viaduct'

if (import.meta.main) await build('bronx')
