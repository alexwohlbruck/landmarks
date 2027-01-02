/**
 * Condor at Walibi Holland. Run bun generators/walibi-condor.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 74.7 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * Clearance at the two close passes required local height adjustments of 0.35 m and 0.32 m. Immelmann exit timing and portal positions are estimates.
 * Station roof from AHN and the orthophoto. Statue placed from the orthophoto, about 5 m high by the people beside it. The entrance arch is placed by eye.
 * Open evidence
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A02).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A02).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A08).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A08).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A12).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A12).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A06).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A06).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A20).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A20).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A24).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A24).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A38).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A38).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A01).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A01).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A10).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A10).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A15).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A15).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A28).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A28).JPG
 * Biddinghuizen (Dronten) - Walibi Holland, Condor (A33).JPG · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Condor_(A33).JPG
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * Condor · published specifications · Roller Coaster DataBase · https://rcdb.com/770.htm
 * Look only · Condor rollover · Walibi Holland · https://www.walibi.nl/en/park/attractions/condor
 * Look only · Condor before repainting · Pretparken.be · https://www.pretparken.be/NL/Attractie/201/El%20Condor
 */
import { generate } from './walibi-kit'

generate('condor', "Condor", [106,46], 1.3, {
  "maker": "Vekoma",
  "ref": "https://rcdb.com/770.htm",
  "height": 31,
  "length": 662,
  "speed": 80,
  "inversions": 5,
  "cars": 8,
  "pitch": 2.15,
  "color": 15622964,
  "style": "Suspended looping coaster",
  "trackProfile": "Vekoma SLC · overhead tube and inverted U-shaped ties",
  "measured": 649.4,
  "peak": 31
})
