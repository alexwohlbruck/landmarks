/**
 * Main Street · Globe fountain at Walibi Holland. Run bun generators/walibi-globe.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Static in both files. Facade details and colours are estimated.
 * The references below document the visible features.
 * The fountain jets are static. The globe omits the continents.
 * Letters traced from the 2026 photograph, laid round the globe.
 * Open evidence
 * Entree Walibi Holland.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:Entree_Walibi_Holland.jpg
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)

 */
import { generate } from './walibi-kit'

generate('globe', "Main Street · Globe fountain", [445,-108], 0, {
  "type": "fountain",
  "style": "Main Street"
})
