/**
 * Crazy River at Walibi Holland. Run bun generators/walibi-river.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 204.0 s. Timing and colours are estimated.
 * The references below document the visible features.
 * The table transfers, speed, four-log dispatch and enclosed sections approximate the ride. Water is confined to the channel.
 * Station: two gables, ridges 5.6 m and valley 3.5 m (AHN). Turntable sheds: ridges 13.0 and 8.9 m (AHN).
 * Open evidence
 * Crazy River 2026.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:Crazy_River_2026.jpg
 * Crazy River Walibi Holland 2.JPG · Steven Lek · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Crazy_River_Walibi_Holland_2.JPG
 * Walibi World - 2015 - panoramio (1).jpg · StevenL · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Walibi_World_-_2015_-_panoramio_(1).jpg
 * Walibi World - Crazy River 3.JPG · JZ85 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Walibi_World_-_Crazy_River_3.JPG
 * Walibi World - Crazy River 4.JPG · JZ85 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Walibi_World_-_Crazy_River_4.JPG
 * Walibi World - Crazy River lifthill.JPG · JZ85 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Walibi_World_-_Crazy_River_lifthill.JPG
 * Crazy-River.JPG · Nesjrien · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Crazy-River.JPG
 * Walibi World - Crazy River 1.JPG · JZ85 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Walibi_World_-_Crazy_River_1.JPG
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * Crazy River · Walibi Holland · https://www.walibi.nl/en/park/attractions/crazy-river
 * Crazy River mechanism · Looopings · https://www.looopings.nl/weblog/20411/Video-de-techniek-achter-waterbaan-Crazy-River-in-Walibi-Holland.html
 * Crazy River operating cycle · Walibi24 · https://walibi24.nl/parkinformatie/attracties/325-2/crazy-river/
 */
import { generate } from './walibi-kit'

generate('river', "Crazy River", [312,266], 1.65, {
  "type": "ride",
  "style": "Log flume",
  "maker": "Mack Rides",
  "ref": "https://www.walibi.nl/en/park/attractions/crazy-river",
  "peak": 16,
  "color": 2589590,
  "watercourse": 524,
  "drops": 3,
  "boats": 4
})
