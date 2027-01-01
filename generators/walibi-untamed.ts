/**
 * UNTAMED at Walibi Holland. Run bun generators/walibi-untamed.ts
 * Plan from OSM, rail and roof heights from AHN6, alignment checked on PDOK.
 * Detail loop lasts 92.0 s. Timing and colours are estimated.
 * One empty train. Unseen car details follow simplified manufacturer layouts. Hidden profiles and supports are estimates.
 * Timber frames follow Hurler spacing. Actual footings, the overbank reinforcement and infill differ.
 * Station gable 7.6 to 9.6 m over the ground and the brake roof, NAP 7.8 m, from AHN. The bell gallows are placed by eye from A052.
 * Open evidence
 * Walibi Holland Untamed first drop.jpg · Laurensvanheerde · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Walibi_Holland_Untamed_first_drop.jpg
 * Biddinghuizen (Dronten) - Walibi Holland, Untamed (A005).jpg · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Untamed_(A005).jpg
 * Biddinghuizen (Dronten) - Walibi Holland, Untamed (A012).jpg · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Untamed_(A012).jpg
 * Biddinghuizen (Dronten) - Walibi Holland, Untamed (A055).jpg · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Untamed_(A055).jpg
 * Biddinghuizen (Dronten) - Walibi Holland, Untamed (A042).jpg · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Untamed_(A042).jpg
 * Walibi Holland Untamed 2.jpg · Laurensvanheerde · CC BY-SA 4.0 · https://commons.wikimedia.org/wiki/File:Walibi_Holland_Untamed_2.jpg
 * Hurler · timber frame spacing and simplified bracing · Alex Wohlbruck and contributors · CC0 1.0 · https://github.com/alexwohlbruck/landmarks/blob/6090cd7fd59f5cc99b9d8477ec16609a3da2b0d0/generators/carowinds-hurler.ts
 * Biddinghuizen (Dronten) - Walibi Holland, Untamed (A010).jpg · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Untamed_(A010).jpg
 * Biddinghuizen (Dronten) - Walibi Holland, Untamed (A048).jpg · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Untamed_(A048).jpg
 * Biddinghuizen (Dronten) - Walibi Holland, Untamed (A052).jpg · Jérémy-Günther-Heinz Jähnick · CC BY-SA 3.0 · https://commons.wikimedia.org/wiki/File:Biddinghuizen_(Dronten)_-_Walibi_Holland,_Untamed_(A052).jpg
 * Mapterhorn · local foundation levels · Mapterhorn contributors · https://mapterhorn.com/attribution/
 * AHN6 · 2026 lidar, tiles 180000_494000 and 180000_495000 · Actueel Hoogtebestand Nederland · CC BY 4.0 · https://www.ahn.nl/dataroom
 * 2026 orthophoto · 8 cm RGB · Beeldmateriaal / PDOK · CC BY · https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities
 * Flevoland · track and building geometry · OpenStreetMap contributors · ODbL 1.0 · https://download.geofabrik.de/europe/netherlands/flevoland.html
 * Published facts and look-only references (no photographic reuse)
 * UNTAMED · published specifications · Roller Coaster DataBase · https://rcdb.com/16047.htm
 * Look only · Building UNTAMED · Walibi Holland · https://www.walibi.nl/nl/park/attracties/untamed/making
 * Look only · Reinforcing the overbank · Looopings · https://www.looopings.nl/weblog/18469/Fotos-Walibi-Holland-verstevigt-constructie-van-hybrid-coaster-Untamed.html
 */
import { generate } from './walibi-kit'

generate('untamed', "UNTAMED", [14,352], 1.45, {
  "maker": "Rocky Mountain Construction",
  "ref": "https://rcdb.com/16047.htm",
  "height": 36.5,
  "length": 1085,
  "speed": 92,
  "inversions": 4,
  "cars": 6,
  "pitch": 2.95,
  "color": 13330736,
  "style": "Hybrid IBox",
  "trackProfile": "RMC IBox · paired rectangular rails on timber bents",
  "measured": 1072.4,
  "peak": 36.5
})
