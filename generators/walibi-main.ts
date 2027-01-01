/**
 * Main Street · Shops & Hall of Fame at Walibi Holland. Run bun generators/walibi-main.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Static in both files. Facade details and colours are estimated.
 * The references below document the visible features.
 * The connected shops and Hall of Fame follow the mapped roofs. Older photographs inform the storefronts, which may have changed.
 * The plaza front of the Hall of Fame follows a 2015 view from above and the night photograph; its sign glows as it does there. The street end is an interpretation.
 * Open evidence
 * Hall of Fame Walibi Holland at night.jpg · TBloemink · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Hall_of_Fame_Walibi_Holland_at_night.jpg
 * Hollywood The Main Street Walibi World.jpg · Mezelf14 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Hollywood_The_Main_Street_Walibi_World.jpg
 * Walibi Holland view 2015.JPG · Steven Lek · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Walibi_Holland_view_2015.JPG
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)

 */
import { generate } from './walibi-kit'

generate('main', "Main Street · Shops & Hall of Fame", [391,-48], 0, {
  "type": "building",
  "style": "Main Street"
})
