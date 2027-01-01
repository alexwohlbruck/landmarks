/**
 * Main Street · Entrance arch at Walibi Holland. Run bun generators/walibi-gate.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Static in both files. Facade details and colours are estimated.
 * The references below document the visible features.
 * The arch and crown follow a 2026 photograph. The ticket canopy is outside this model.
 * Wings: barrel roof 5.1 m and canopy 2.9 m (AHN). W and WALiBi traced from the 2026 photograph.
 * Open evidence
 * Entree Walibi Holland.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:Entree_Walibi_Holland.jpg
 * Walibi Holland - Maingate.jpg · SGeerlings · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Walibi_Holland_-_Maingate.jpg
 * Walibi Holland entrance.JPG · Christophe95 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Walibi_Holland_entrance.JPG
 * Walibi Holland Maingate.jpg · SGeerlings · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Walibi_Holland_Maingate.jpg
 * Walibi Holland entrance 2016.jpg · Naranjon · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Walibi_Holland_entrance_2016.jpg
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)

 */
import { generate } from './walibi-kit'

generate('gate', "Main Street · Entrance arch", [444,-87], 0, {
  "type": "landmark",
  "style": "Main Street"
})
