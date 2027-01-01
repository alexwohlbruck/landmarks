/**
 * Speed of Sound at Walibi Holland. Run bun generators/walibi-speed.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 78.5 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * The track uses the Flying Cobras Boomerang survey. The December 2026 repaint was in progress. Paint boundaries are estimates. Low groups six track colours into four.
 * Station roof from AHN; its walls are estimated. The gate of loudspeakers, guitar and drums is from photos of 2011 and 2013 and placed by eye; whether the 2026 repaint keeps it is unknown.
 * Open evidence
 * Speed of Sound (Walibi Holland).JPG · Christophe95 · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Speed_of_Sound_(Walibi_Holland).JPG
 * Speed of Sound Walibi Holland looping.jpg · TBloemink · CC BY 3.0 · https://commons.wikimedia.org/wiki/File:Speed_of_Sound_Walibi_Holland_looping.jpg
 * Speed of Sound Walibi Holland overview.JPG · TBloemink · CC BY 3.0 · https://commons.wikimedia.org/wiki/File:Speed_of_Sound_Walibi_Holland_overview.JPG
 * Speed of Sound Walibi Holland 3.jpg · TBloemink · CC BY 3.0 · https://commons.wikimedia.org/wiki/File:Speed_of_Sound_Walibi_Holland_3.jpg
 * The Flying Cobras · Boomerang rail and support survey · Alex Wohlbruck and contributors · CC0 1.0 · https://github.com/alexwohlbruck/landmarks/blob/6090cd7fd59f5cc99b9d8477ec16609a3da2b0d0/generators/carowinds-flying-cobras.ts
 * Speed of Sound Walibi Holland sign.JPG · TBloemink · CC BY 3.0 · https://commons.wikimedia.org/wiki/File:Speed_of_Sound_Walibi_Holland_sign.JPG
 * Speed of Sound Walibi Holland 4.jpeg · TBloemink · CC BY 3.0 · https://commons.wikimedia.org/wiki/File:Speed_of_Sound_Walibi_Holland_4.jpeg
 * Walibi Holland Speed of Sound.jpg · Rémih · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Walibi_Holland_Speed_of_Sound.jpg
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * Speed of Sound · published specifications · Roller Coaster DataBase · https://rcdb.com/773.htm
 * December 2026 repaint · published palette and work in progress · Looopings · https://www.looopings.nl/weblog/35327/Achtbaan-Speed-of-Sound-in-Walibi-Holland-krijgt-alle-kleuren-van-de-regenboog.html
 */
import { generate } from './walibi-kit'

generate('speed', "Speed of Sound", [551,63], 0, {
  "maker": "Vekoma",
  "ref": "https://rcdb.com/773.htm",
  "height": 35.5,
  "length": 285,
  "speed": 75.6,
  "inversions": 3,
  "cars": 7,
  "pitch": 2.65,
  "color": 16081967,
  "style": "Boomerang",
  "trackProfile": "Vekoma Boomerang · tubular spine, U-shaped ties and spike stringers",
  "measured": 283.9,
  "peak": 36.5
})
