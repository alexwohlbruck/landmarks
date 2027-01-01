/**
 * Drako at Walibi Holland. Run bun generators/walibi-drako.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 50.7 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * The first turn is level. The short posts and braces are estimates.
 * Yellow rails on brown posts from photos of August 2024. The entrance barn is in neither OSM nor the surface outline: plan from the orthophoto, heights from AHN, front from A01 and A02.
 * Open evidence
 * Biddinghuizen (Dronten) - Walibi Holland, Drako (A02).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Drako_(A02).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Drako (A06).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Drako_(A06).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Drako (A09).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Drako_(A09).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Drako (A01).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Drako_(A01).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Drako (A03).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Drako_(A03).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Drako (A04).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Drako_(A04).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Drako (A05).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Drako_(A05).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Drako (A07).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Drako_(A07).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Drako (A08).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Drako_(A08).JPG
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * Drako · published specifications · Roller Coaster DataBase · https://rcdb.com/774.htm
 */
import { generate } from './walibi-kit'

generate('drako', "Drako", [511,336], 0, {
  "maker": "Zierer",
  "ref": "https://rcdb.com/774.htm",
  "height": 6,
  "length": 199,
  "speed": 32,
  "inversions": 0,
  "cars": 13,
  "pitch": 1.25,
  "color": 12800827,
  "style": "Tivoli",
  "trackProfile": "Zierer Tivoli · narrow twin rails with ladder ties",
  "measured": 196.6,
  "peak": 6.3
})
