/**
 * Goliath at Walibi Holland. Run bun generators/walibi-goliath.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 98.0 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * The final bank is estimated at 60° from speed and curvature. Tower positions are estimates. Overlap flags way 279642008, but neither mesh intersects its footprint. The four-chord truss ends after two-thirds of the first vertical fall.
 * Station roof 5.9 m over the ground (AHN); its wave, maroon band and flared posts from Goliath station.JPG. The name sign stands where the orthophoto shows it; letters traced from Goliath logo 2026.jpg, floodlit as in Goliath at night.JPG.
 * Open evidence
 * Goliath logo 2026.jpg · Thijslandsmeer · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:Goliath_logo_2026.jpg
 * Goliath station.JPG · Christophe95 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Goliath_station.JPG
 * Walibi Holland Goliath.jpg · Rémih · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Walibi_Holland_Goliath.jpg
 * Goliath at Walibi Holland (27853711494).jpg · Martin Lewison · CC BY-SA 2.0 · https://commons.wikimedia.org/wiki/File:Goliath_at_Walibi_Holland_(27853711494).jpg
 * Goliath (Walibi Holland).JPG · Christophe95 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Goliath_(Walibi_Holland).JPG
 * Goliath at night.JPG · TBloemink · CC BY 3.0 · https://commons.wikimedia.org/wiki/File:Goliath_at_night.JPG
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * Goliath · published specifications · Roller Coaster DataBase · https://rcdb.com/1565.htm
 */
import { generate } from './walibi-kit'

generate('goliath', "Goliath", [68,-154], 1.15, {
  "maker": "Intamin",
  "ref": "https://rcdb.com/1565.htm",
  "height": 46.8,
  "length": 1214,
  "speed": 106,
  "inversions": 0,
  "cars": 8,
  "pitch": 2.65,
  "color": 3427486,
  "style": "Mega coaster",
  "trackProfile": "Intamin Mega · box truss from lift start to two-thirds down the first drop, triangular truss elsewhere",
  "measured": 1248.5,
  "peak": 46.8
})
