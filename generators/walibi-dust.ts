/**
 * Eat My Dust at Walibi Holland. Run bun generators/walibi-dust.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 36.4 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * The fitted peak is 10.6 m versus the published 11.8 m. The quad bikes are simplified. One licensed photograph is available.
 * Patchwork station roof from the orthophoto; its height and posts are estimated. A grey shed beside it is left out.
 * Open evidence
 * Eat My Dust.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:Eat_My_Dust.jpg
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * Eat My Dust · published specifications · Roller Coaster DataBase · https://rcdb.com/20546.htm
 */
import { generate } from './walibi-kit'

generate('dust', "Eat My Dust", [24,112], 0, {
  "maker": "Zamperla",
  "ref": "https://rcdb.com/20546.htm",
  "height": 11.8,
  "length": 200,
  "speed": 40,
  "inversions": 0,
  "cars": 7,
  "pitch": 1.7,
  "color": 11969912,
  "style": "Family coaster",
  "trackProfile": "Zamperla · twin rails with plate webs and a central beam",
  "measured": 194.1,
  "peak": 10.6
})
