/**
 * Lost Gravity at Walibi Holland. Run bun generators/walibi-lost.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 75.6 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * The hairpin above Crazy River is level across the rails. Colour boundaries and station cladding are approximate.
 * Open evidence
 * Eingang von Lost Gravity mit Thematisierung.jpg · Fuerst Fred · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Eingang_von_Lost_Gravity_mit_Thematisierung.jpg
 * Inversion mit fahrendem Zug.jpg · Fuerst Fred · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Inversion_mit_fahrendem_Zug.jpg
 * Lost Gravity (Walibi Holland) 1.jpg · Martin Lewison · CC BY 4.0 · https://commons.wikimedia.org/wiki/File:Lost_Gravity_(Walibi_Holland)_1.jpg
 * Panoramaansicht Lost Gravity.jpg · Fuerst Fred · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Panoramaansicht_Lost_Gravity.jpg
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * Lost Gravity · published specifications · Roller Coaster DataBase · https://rcdb.com/12315.htm
 */
import { generate } from './walibi-kit'

generate('lost', "Lost Gravity", [422,267], 0, {
  "maker": "Mack Rides",
  "ref": "https://rcdb.com/12315.htm",
  "height": 32,
  "length": 680,
  "speed": 87,
  "inversions": 2,
  "cars": 1,
  "pitch": 3.8,
  "color": 16104742,
  "style": "BigDipper",
  "trackProfile": "Mack BigDipper · triangular lattice with alternating black and yellow sections",
  "measured": 676,
  "peak": 32.2
})
