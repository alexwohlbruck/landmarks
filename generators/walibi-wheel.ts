/**
 * La Grande Roue at Walibi Holland. Run bun generators/walibi-wheel.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 105.0 s. Timing and colours are estimated.
 * The references below document the visible features.
 * The boarding plinth, colours of individual cabins and 105-second cycle are approximations.
 * The wheel is unchanged from the first version apart from its catalog entry.
 * Open evidence
 * La Grande Roue Walibi Holland 2018.jpg · Laurensvanheerde · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:La_Grande_Roue_Walibi_Holland_2018.jpg
 * La Grande Roue Walibi Holland.JPG · Steven Lek · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:La_Grande_Roue_Walibi_Holland.JPG
 * Ferris wheel, Walibi (8132164498).jpg · Alias 0591 from the Netherlands · CC BY 2.0 · https://commons.wikimedia.org/wiki/File:Ferris_wheel,_Walibi_(8132164498).jpg
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * La Grande Roue · Walibi Holland · https://www.walibi.nl/nl/park/attracties/la-grande-roue
 * La Grande Roue maintenance and manufacturer · Looopings · https://www.looopings.nl/weblog/3187/Bizar-gezicht-Walibi-Holland-breekt-reuzenrad-af-voor-onderhoudsbeurt.html
 */
import { generate } from './walibi-kit'

generate('wheel', "La Grande Roue", [284,129], 0.7, {
  "type": "ride",
  "style": "Ferris wheel",
  "maker": "Vekoma",
  "height": 45,
  "peak": 45,
  "color": 1472446,
  "ref": "https://www.walibi.nl/nl/park/attracties/la-grande-roue",
  "cabins": 40
})
