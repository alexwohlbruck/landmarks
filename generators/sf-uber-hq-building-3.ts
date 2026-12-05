/**
 * Uber Headquarters Building 3, San Francisco (1655 Third Street, the
 * "South Street Tower"): the north office tower on Chase Center's block at
 * Mission Bay, on Third and South Streets. The eleven-storey block and its
 * five-storey wing in green-grey glass with deep dark spandrels, a colonnade
 * at the base under a timber soffit, a white coping and a grey penthouse;
 * the low retail parts toward the arena. In the detail model, white vertical
 * fins every 3 m and every floor line. Original procedural geometry, CC0-1.0.
 *   bun generators/sf-uber-hq-building-3.ts
 * writes models/sf-uber-hq-building-3.glb (low) and
 * models/sf-uber-hq-building-3.detail.glb.
 *
 * Built with `sf-chase-center-kit.ts` in the block frame shared with
 * `sf-chase-center` (the arena), `sf-uber-hq-building-4` and
 * `sf-thrive-city`, and shifted to its own anchor, the centroid of its
 * outline (way/1410182008), so it lands where it stood when the block was
 * one model.
 *
 * Evidence (open sources only):
 * - OSM, fetched 2026-12: way/1410182008 (building:levels 12) with parts
 *   723344417 (wing), 760209334 (tower), 760209331/332/333 (low retail).
 * - Heights: USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023), DSM minus 3.4 m
 *   (Terry François Blvd, NAVD88): roof 49 m, penthouse 54.5 m, wing 27.5 m.
 * - Published facts: the 1655/1725 Third St towers are 11 storeys.
 * - Photos (Wikimedia Commons): 9yz "Chase Center Thrive City & West Plaza -
 *   May 2025" and "UCSF-Chase Center Station - May 2025 Aerial (1)" (CC BY
 *   4.0); Dale Cruse "Chase Center San Francisco" (CC BY 2.0); Gregory
 *   Varnum "Chase Center - July 2019" 7561, 7605, 7753 (CC BY-SA 4.0).
 * Estimates: floor height 4.2 m, the colonnade depth (2.5 m), the penthouse
 * plan, the fin spacing.
 * Placement: elevation 0: the map's own placement (y = 0 0.3 m under the
 *   lowest ground) puts z = 0 within 4 cm of the arena's grade (Terry François
 *   Blvd), so the tower needs no lift. Third St is about 0.6 m higher, so the
 *   colonnade's foot runs into the drawn ground there.
 * Materials (the kit's): window for the green-grey glass; chase-grey for
 *   spandrels, cladding and the penthouse; chase-white for roofs, coping and
 *   fins; metal for the timber soffit.
 * Doubts: the core-and-shell architect is unconfirmed; the glass reads a
 * little light against the photos.
 */
import { ring, centroid, newParts, mats, save, officeTower, retailBlock, prism, PODIUM_TOP, type Parts, type XY } from './sf-chase-center-kit'

/** The outline's centroid in the block frame: this model's anchor. */
export const ORIGIN: XY = centroid('1410182008')
/** See Placement above. */
const ELEVATION = 0

export function build(p: Parts, detail: boolean) {
  officeTower(p, detail, ring('760209334'), ring('723344417'), 49, 27.5, [-90, 84, 21, 11.5], 54.5, null, p.glass)
  // the low retail parts toward the arena: a two-storey block, one at terrace height, a sliver on Third St
  retailBlock(p, ring('760209332'), 13, true)
  retailBlock(p, ring('760209331'), PODIUM_TOP, false)
  prism(p.grey, ring('760209333'), 0, 9.5, p.white)
}

if (import.meta.main) {
  const opts = { name: 'Uber Headquarters Building 3', origin: ORIGIN, elevation: ELEVATION, height: 54.5 }
  for (const detail of [false, true]) {
    const p = newParts()
    build(p, detail)
    if (detail) await save('sf-uber-hq-building-3.detail.glb', mats(p), { ...opts, maxTris: 40_000, maxBytes: 1_536_000 })
    else await save('sf-uber-hq-building-3.glb', mats(p), { ...opts, maxTris: 5000, maxBytes: 250_000 })
  }
}
