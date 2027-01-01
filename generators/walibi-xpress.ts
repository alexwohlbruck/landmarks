/**
 * Xpress: Platform 13 at Walibi Holland. Run bun generators/walibi-xpress.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 123.8 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * Two half-loops enclose a full corkscrew. The track inside the launch building is inferred.
 * Station outline from OSM and the orthophoto. No open photo shows its walls.
 * Open evidence
 * Xpress Platform 13 rollercoaster 2015.JPG · Steven Lek · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Xpress_Platform_13_rollercoaster_2015.JPG
 * Xpress Platform 13 rollercoaster.JPG · Steven Lek · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Xpress_Platform_13_rollercoaster.JPG
 * Xpress Walibi Holland from path to entrance.jpg · TBloemink · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Xpress_Walibi_Holland_from_path_to_entrance.jpg
 * Walibi World - Xpress overview cropped.JPG · JZ85 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Walibi_World_-_Xpress_overview_cropped.JPG
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * Xpress: Platform 13 · published specifications · Roller Coaster DataBase · https://rcdb.com/769.htm
 */
import { generate } from './walibi-kit'

generate('xpress', "Xpress: Platform 13", [301,-67], 2, {
  "maker": "Vekoma",
  "ref": "https://rcdb.com/769.htm",
  "height": 25.8,
  "length": 996,
  "speed": 90,
  "inversions": 3,
  "cars": 6,
  "pitch": 3.15,
  "color": 4409686,
  "style": "LSM launch",
  "trackProfile": "Vekoma LSM · tubular spine and raised rail seats",
  "measured": 1002.8,
  "peak": 24.8
})
