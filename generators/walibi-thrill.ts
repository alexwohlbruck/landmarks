/**
 * YOY · Thrill at Walibi Holland. Run bun generators/walibi-thrill.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 69.2 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * The fitted course measures 693 m versus 655 m. The stall crosses Chill before the right-hand cutback. Roll timing is estimated.
 * The shared station and name sign are in the Chill model.
 * Open evidence
 * YOY Chill and Thrill.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Chill_and_Thrill.jpg
 * YOY Drop.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Drop.jpg
 * YOY Overview.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Overview.jpg
 * YOY Station.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Station.jpg
 * YOY Thrill inversion.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Thrill_inversion.jpg
 * YOY Inversion.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Inversion.jpg
 * Walibi-holland-yoy-thrill.jpg · WouterTermaat · CC0 1.0 · https://commons.wikimedia.org/wiki/File:Walibi-holland-yoy-thrill.jpg
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * YOY · Thrill · published specifications · Roller Coaster DataBase · https://rcdb.com/20669.htm
 * YOY · element order and duelling crossings · Themeparkfreaks · https://themeparkfreaks.eu/2025/04/uitgetest-yoy-walibi-holland/
 */
import { generate } from './walibi-kit'

generate('thrill', "YOY · Thrill", [151,-64], 1.8, {
  "maker": "Rocky Mountain Construction",
  "ref": "https://rcdb.com/20669.htm",
  "height": 29,
  "length": 655,
  "speed": 82,
  "inversions": 6,
  "cars": 8,
  "pitch": 1.58,
  "color": 5290578,
  "style": "Single rail",
  "trackProfile": "RMC Raptor · single box rail with running flanges",
  "measured": 692.9,
  "peak": 29.5
})
