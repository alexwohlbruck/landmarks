/**
 * Uber Headquarters Building 4, San Francisco (1725 Third Street, the
 * "16th Street Tower"): the south office tower on Chase Center's block at
 * Mission Bay, on Third and 16th Streets. The eleven-storey block and its
 * five-storey wing in dark reflective glass with thin light floor lines,
 * smoothed curved corners, a colonnade at the base under a timber soffit, a
 * white coping, a grey penthouse and a timber band up the 16th St face by the
 * curved corner. In the detail model, mullions, every floor line and a timber
 * roof fascia. Original procedural geometry, CC0-1.0.
 *   bun generators/sf-uber-hq-building-4.ts
 * writes models/sf-uber-hq-building-4.glb (low) and
 * models/sf-uber-hq-building-4.detail.glb.
 *
 * Built with `sf-chase-center-kit.ts` in the block frame shared with
 * `sf-chase-center` (the arena), `sf-uber-hq-building-3` and
 * `sf-thrive-city`, and shifted to its own anchor, the centroid of its
 * outline (way/1410183655), so it lands where it stood when the block was
 * one model.
 *
 * Evidence (open sources only):
 * - OSM, fetched 2026-12: way/1410183655 (building:levels 11) with parts
 *   579646392 (wing) and 760209321 (tower).
 * - Heights: USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023), DSM minus 3.4 m
 *   (Terry François Blvd, NAVD88): roof 50.5 m, penthouse 55 m, wing 27.5 m.
 * - Published facts: the 1655/1725 Third St towers are 11 storeys.
 * - Photos (Wikimedia Commons): Christopher Michel "Chase Center - Warriors"
 *   (CC BY 2.0, aerial from the SSE); 9yz "Chase Center Thrive City & West
 *   Plaza - May 2025" (CC BY 4.0); Tony Wasserman "Chase Center - East Side"
 *   (CC BY-SA 2.0); Gregory Varnum "Chase Center - July 2019" 7576, 7904
 *   (CC BY-SA 4.0).
 * Estimates: floor height 4.2 m, the colonnade depth (2.5 m), the penthouse
 * plan, the timber band's width.
 * Placement: elevation 0: the map's own placement (y = 0 0.3 m under the
 *   lowest ground) puts z = 0 within 4 cm of the arena's grade (Terry François
 *   Blvd), so the tower needs no lift. Third St is about 0.6-1 m higher, so
 *   the colonnade's foot runs into the drawn ground there.
 * Materials (the kit's): window-2 for the dark glass; chase-white for floor
 *   lines, roofs, coping and mullions; metal for the timber; chase-grey for
 *   the colonnade and penthouse.
 * Doubts: the stepped loggias aren't modelled; the core-and-shell architect
 * is unconfirmed.
 */
import { ring, centroid, newParts, mats, save, officeTower, smooth, type Parts, type XY } from './sf-chase-center-kit'

/** The outline's centroid in the block frame: this model's anchor. */
export const ORIGIN: XY = centroid('1410183655')
/** See Placement above. */
const ELEVATION = 0

export function build(p: Parts, detail: boolean) {
  const k = detail ? 2 : 1
  officeTower(p, detail, smooth(ring('760209321'), k), smooth(ring('579646392'), k), 50.5, 27.5, [-104, -66.5, 22, 13], 55, { a: [-119.58, -82.73], b: [-76.41, -79.15], at: 0.2 }, p.dark)
}

if (import.meta.main) {
  const opts = { name: 'Uber Headquarters Building 4', origin: ORIGIN, elevation: ELEVATION, height: 55 }
  for (const detail of [false, true]) {
    const p = newParts()
    build(p, detail)
    if (detail) await save('sf-uber-hq-building-4.detail.glb', mats(p), { ...opts, maxTris: 40_000, maxBytes: 1_536_000 })
    else await save('sf-uber-hq-building-4.glb', mats(p), { ...opts, maxTris: 5000, maxBytes: 250_000 })
  }
}
