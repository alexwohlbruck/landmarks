/**
 * YOY · Chill at Walibi Holland. Run bun generators/walibi-chill.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 68.3 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * The fitted course measures 699 m versus the published 655 m. The shared station sits in the Chill model.
 * The station is newer than AHN: outline from OSM, heights scaled from YOY Station.jpg. The name sign stands where the orthophoto shows it, traced from YOY logo.jpg.
 * Open evidence
 * YOY Chill and Thrill.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Chill_and_Thrill.jpg
 * YOY Drop.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Drop.jpg
 * YOY Overview.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Overview.jpg
 * YOY Station.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Station.jpg
 * YOY Thrill inversion.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_Thrill_inversion.jpg
 * YOY logo.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_logo.jpg
 * YOY 2025.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:YOY_2025.jpg
 * Walibi-holland-yoy-chill.jpg · WouterTermaat · CC0 1.0 · https://commons.wikimedia.org/wiki/File:Walibi-holland-yoy-chill.jpg
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * YOY · Chill · published specifications · Roller Coaster DataBase · https://rcdb.com/20669.htm
 */
import { generate } from './walibi-kit'

generate('chill', "YOY · Chill", [146,-64], 1.8, {
  "maker": "Rocky Mountain Construction",
  "ref": "https://rcdb.com/20669.htm",
  "height": 29,
  "length": 655,
  "speed": 80,
  "inversions": 0,
  "cars": 8,
  "pitch": 1.58,
  "color": 2131929,
  "style": "Single rail",
  "trackProfile": "RMC Raptor · single box rail with running flanges",
  "measured": 699.1,
  "peak": 29.5
})
