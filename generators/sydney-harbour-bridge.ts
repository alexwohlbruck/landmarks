/**
 * Sydney Harbour Bridge (1932; J. J. C. Bradfield, Dorman Long & Co.,
 * Ralph Freeman; pylons by Thomas S. Tait) — procedural, CC0-1.0, no
 * textures.
 * bun generators/sydney-harbour-bridge.ts
 *
 * One model for the whole bridge inside its OSM `man_made=bridge` outline
 * (relation/3178788, three rings): the two-hinged steel arch with its real
 * truss, the hangers and the hung deck, the four granite pylons on their
 * abutments, the five steel deck-truss approach spans on each side
 * on their paired piers, and the masonry approaches past them to the ends of
 * the outline (Argyle Street in the south, the Milsons Point curve in the
 * north). The roadways (Bradfield Highway, Cahill Expressway lanes) are the
 * map's: nothing here draws a road surface. The model owns the railway bed
 * with its two tracks, the cycleway (west) and the footway (east).
 *
 * Frame: x across the bridge (east +), y along it (toward Milsons Point,
 * NNE), z up, metres; origin at mid-span on the water, the midpoint of the
 * two pylon pairs' OSM centroids. Placed at bearing 27.67°, the line between
 * those centroids (OSM ways 382401361 and 156584774, 563.4 m apart).
 *
 * Every body is a closed solid with one-sided faces, so nothing is
 * see-through from any side. The deck carries a floor 0.4 m under the map's
 * roadway; it is the top of the deck's body, not a road surface.
 *
 * Two levels of detail from one description:
 * - low (≤ 6,500 triangles): the arch with every panel's chords, verticals
 *   and diagonals as solid members, single hangers, top struts; pylons with
 *   their archways, balconies and pale top stage; approach trusses as chords
 *   and diagonals; the masonry approaches with their arches.
 * - detail (≤ 40,000): the same plus paired hangers, top and bottom lateral
 *   X-bracing, sway frames, the approach trusses' verticals, cross frames
 *   and walkway brackets, cross girders and stringers, railings with posts,
 *   the rails and the portals over them, two road sign gantries, the pylons'
 *   slits, louvres, tablets, quoins and blind portals, the masonry's cornice
 *   and piers, the two flags, lamp posts and the lights along the top chords.
 *
 * Sources:
 * - OSM (© OpenStreetMap contributors, ODbL): relation/3178788 (the outline;
 *   rings way/205149952 main span, way/1101416214 south approach,
 *   way/1218239429 north approach); pylon outlines way/382401361 (south) and
 *   way/156584774 (north), each 60 x 28.2 m, with parts way/1169740767,
 *   way/1169740768 (bases, height 89) and the four upper pylons
 *   way/142518160/161/162/163 (10.3-10.9 m across, 25 m along, min_height 59,
 *   height 89), centred 20.5 m either side of the axis; the north approach's
 *   paired piers (building=transportation) way/156584791, 156584815,
 *   156584782, 156584811, 156584795, 156584800, 156584787, 156584805 and its
 *   abutment way/156584778, which fix the five north spans and their curve
 *   to the west. The deck's layout across (cycleway, two rail tracks,
 *   roadways, Cahill lanes, footway) from the OSM ways on it.
 * - Published (Wikipedia "Sydney Harbour Bridge"; NSW State Heritage
 *   Register "Sydney Harbour Bridge, approaches and viaducts"; Engineers
 *   Australia heritage pages): arch span 503 m; top of the arch 134 m above
 *   mean sea level; two 28-panel arch trusses in vertical planes 30 m apart
 *   centre to centre; truss depth 18 m at the crown (60 ft) and 57 m at the
 *   hinges (188 ft); deck 48.8 m wide (originally a 57 ft roadway, two
 *   tracks either side and two 10 ft footways); clearance 49 m at mid-span;
 *   pylons 89 m above the water, concrete faced with granite, each pierced
 *   by an archway through which the outer track and the footway pass; five
 *   approach spans each side, pairs of parallel-chord six-panel steel
 *   trusses on paired granite-faced piers; 1,149 m overall with the
 *   approaches.
 * - Photos (Wikimedia Commons; EVIDENCE):
 *   "Sydney (AU), Harbour Bridge -- 2019 -- 2179" (Dietmar Rabich,
 *   CC BY-SA 4.0; the whole span side-on from the west: chord shapes, panel
 *   rhythm, deck line and pylons, measured below);
 *   "Sydney (AU), Harbour Bridge -- 2019 -- 2975" (Dietmar Rabich,
 *   CC BY-SA 4.0; side-on from the east);
 *   "Sydney (AU), Harbour Bridge -- 2019 -- 2190" (Dietmar Rabich,
 *   CC BY-SA 4.0; the south-east pylon side-on, its side archway and
 *   balcony, the batter and top stage, the approach trusses and piers);
 *   "Sydney (AU), Harbour Bridge -- 2019 -- 2113" (Dietmar Rabich,
 *   CC BY-SA 4.0; the south-east pylon from below: granite grey over the
 *   honey sandstone abutment, the end-face archway);
 *   "Sydney (AU), Harbour Bridge -- 2019 -- 2114" (Dietmar Rabich,
 *   CC BY-SA 4.0; the truss and deck from below, lateral bracing);
 *   "Sydney (AU), Harbour Bridge -- 2019 -- 2881" (Dietmar Rabich,
 *   CC BY-SA 4.0; aerial from the south-east, plan and north curve);
 *   "Sydney Harbour Bridge 01" (Bernard Gagnon, CC BY-SA 3.0; hangers in
 *   pairs, deck girders);
 *   "Sydney Harbour Bridge seen from the observatory" (Ymblanter,
 *   CC BY-SA 4.0; end view from the south-west: pylon pairs, archways,
 *   trusses' spacing, the masonry south approach);
 *   "Sydney Harbour Bridge hinge" (Martinvl, CC BY-SA 4.0; the bearing on
 *   its sandstone abutment, steel colour in flat light);
 *   "The Sydney Harbour Bridge from Milsons Point September 2024" (Servite
 *   et contribuere, CC0; the north-west pylon, end archway, side niche);
 *   "Sydney Harbour Bridge during day" (thinkrorbot, public domain; pylon
 *   pair from the south-east);
 *   "Sydney Harbour Bridge from Circular Quay" (JJ Harrison, CC BY-SA 3.0;
 *   night: floodlit pylons, lit arch, lamps along the top chord and deck);
 *   "Southern approach to Sydney Harbour Bridge from the water, 1929" and
 *   "Southern approach to the Sydney Harbour Bridge, 1931" (Powerhouse
 *   Museum, public domain; the south approach spans and the parapeted
 *   masonry approach);
 *   "Sydney Harbour Bridge Transverse Archways through Pylon Tower" (1931,
 *   Photographic Collection from Australia, CC BY 2.0; the crossing
 *   archways inside a pylon).
 *   Also, for the 2026 rework: "Sydney Harbour Bridge (Ank Kumar Infosys)
 *   02" (Ank Kumar, CC BY-SA 4.0), "AUS Sydney, Central Business District,
 *   Sydney Harbour Bridge 004", "013", "028" and "029" (-wuppertaler,
 *   CC BY 4.0), "Sydney Harbour Bridge 5 (30051463184)" (Tony Hisgett,
 *   CC BY 2.0), "The Sydney Harbour Bridge (16428807247)" and "(16448688820)"
 *   (Jorge Láscar, CC BY 2.0), "2017-03-01 Sydney Harbour Bridge" (Maksym
 *   Kozlenko, CC BY-SA 4.0), "Sydney Harbour Bridge, New South Wales
 *   (483402) (9443046726)" (Robert Linsdell, CC BY 2.0) and "Sydney Harbour
 *   Bridge - massive arch from close to north sid" (public domain): pylon
 *   faces, abutments, portals and steelwork; "Sydney Harbour Bridge
 *   Bradfield Highway" (Jason Tong, CC BY-SA 2.0), "On Sydney Harbour Bridge
 *   - panoramio" (Lobster1, CC BY-SA 3.0) and "Sydney Harbour Bridge Arch
 *   from Pylon" (Reubentg, CC BY-SA 3.0): the deck and the end portals;
 *   "In the Argyle Cut below the Sydney Harbour Bridge approach" (Dicklyon,
 *   CC BY-SA 4.0), "Former Sydney Harbour Bridge Tram Argyle Cut Overbridge"
 *   (Hpeterswald, CC BY-SA 3.0), "Argyle Cut - The Rocks, Sydney, NSW
 *   (7889969492)" (sv1ambo, CC BY 2.0) and "Argyle Street Arch, 1931
 *   (5737931965)" (Photographic Collection from Australia, CC BY 2.0): the
 *   Argyle Street vault and the south approach's walls.
 * - Measured from "2019 -- 2190" (camera fitted to the pylon's and piers'
 *   known points, 2 px rms of 3840) and, across the bridge, from the
 *   observatory photo: the pylons' half-sizes (across x along): plinth
 *   8.3 x 14.1 to 16 m up, shaft 7.5 x 13.2 tapering to 6.1 x 11.3 at 73.8,
 *   top stage 5.6 x 10.65 to 4.95 x 10.0 at 81.6, pale courses to 86, block
 *   3.0 x 7.6 to 89. The shaft is wider across than OSM's upper parts
 *   (10.3-10.9 m), which the observatory photo shows are too slim. Archways:
 *   end faces 7.6 m wide, crown 62.7; side faces 5.5 m wide, crown 61.7,
 *   sill 53.2 on the balcony. The south approach's first two pier pairs
 *   stand as far out as the north's (OSM maps none).
 * - Measured from "2019 -- 2179" (scale from the arch span, corrected for
 *   perspective by the pylons' published height): top chord's top 134 m at
 *   the crown, 131.8 at ±44 m, 126 at ±83, 117 at ±123, 103.6 at ±164,
 *   85.6 at ±207, a kink at the second panel point from each end, 75.2 m at
 *   the end posts; bottom chord centre 114 at the crown, 104.5 at ±64, 91 at
 *   ±104, 73.5 at ±144, 52 at ±180, down to the hinge pins at 7.5 m; the
 *   deck's railing about 51 m at the pylons and 58.5 at mid-span.
 * - Estimated: the roadway profile (57.0 m at mid-span, a crest curve over
 *   ±150 m, then a 2.5 % fall, 51.5 m at the pylons, 44.2 at the south
 *   approach's end post, 38 m at the south end) from the photo above and
 *   the published clearance; the deck's structure 6.5 m deep over the main
 *   span (7.6 at its cross girders) and 1.3 m over the approach trusses
 *   (9.5 m deep); the south approach's two outer pier pairs, evenly on to
 *   where OSM's retaining walls start (y -583.6); the masonry's piers about
 *   every 32 m; the Argyle Street vault's rise; flags 9 x 4.5 m; the
 *   portals over the tracks every 40 m or so; member sizes (chords
 *   3.0-3.4 m wide, verticals 2.0 m, diagonals 1.6 m, hangers 0.8 m) drawn
 *   a little heavy so they read.
 * - Colour: the steel reads mid to dark grey (#8f949b lit, #7b7e82 shade on
 *   "hinge", darker against the sky on "2179"); drawn #73777c. Granite warm
 *   grey (#d2b189 and #bba286 in low sun on "2190", #d4ccc2 at noon on
 *   "2113"); drawn #cabda6 for pylons, abutments and piers. The dressed
 *   bands, top courses, balcony and the rendered approach walls are paler;
 *   drawn #ddd2be. Flags plain blue, after the two ensigns on the 2019
 *   photos.
 * - Ground: the map's Mapterhorn terrain (z12 only here) every 20 m in this
 *   frame, less its water reading (1.5 m above the table's lowest), in
 *   `GROUND`. Pylons, abutments, piers and the masonry walls stand on it
 *   vertex by vertex. z12 smears buildings into bumps, so the land heights
 *   are rough.
 *
 * Night (JJ Harrison's photo): the pylons and abutments are floodlit warm;
 * the arch steel is washed from below, brightest above the deck; lamps
 * (`lamp`) run along the top chords and both deck edges.
 *
 * Doubts: the deck's heights are estimated (no lidar here and no `ele` on
 * the OSM roads); the south approach's two outer pier pairs are spaced
 * evenly, and only its first two masonry bays show in a photo; no photo
 * shows the north approach's masonry walls, so they are plain. The flags
 * change: other photos show the Australian flag beside the Aboriginal flag.
 * The truss diagonals are one per panel sloping down toward mid-span
 * (Pratt), as they read from a distance, not the real double-plane lacing.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { footedLoft, type LoftRing, groundAt, chamferedRect, type GroundGrid } from './bridge-kit'
import { quadOut, hexa } from './nyc-george-washington-bridge'

// ---- Small vector helpers --------------------------------------------------------

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
type P2 = [number, number]

// ---- Ground ------------------------------------------------------------------------

// Mapterhorn z12 under the bridge, metres above the harbour, every 20 m in
// this frame: rows along y from y0, columns across x from x0.
const GROUND: GroundGrid = { y0: -880, x0: -200, step: 20, z: [
  [20.5, 21.8, 23.2, 26.8, 29.2, 32.7, 34.1, 34.5, 33.6, 33.2, 31.5, 29.2, 28, 27.2, 26.5],
  [20.5, 21.1, 21.2, 22, 22.5, 24.7, 27, 29.7, 31.7, 32.6, 30.8, 28.7, 27.3, 26.4, 24.8],
  [19.8, 21, 21.4, 21.5, 21.4, 21.1, 20.7, 22.1, 25.3, 28.5, 27.8, 27.4, 26.2, 25.1, 21.5],
  [16.9, 19.1, 20.3, 21.1, 21, 21, 20.5, 19.9, 19.6, 19.5, 20.1, 20.9, 21.9, 22.5, 16.4],
  [13.4, 14.9, 17.4, 19.5, 20.3, 20.6, 21, 21.4, 24.2, 24.3, 21.2, 18.1, 18.8, 15.6, 13.9],
  [12.1, 12.4, 14, 17.8, 18.9, 20.1, 20.9, 22.2, 26.3, 27.4, 25.6, 23.7, 24.4, 18.8, 12.8],
  [11.5, 11.7, 12.5, 13.9, 17, 18.9, 20.3, 21.4, 26.2, 28.2, 27.4, 26.3, 25.6, 20.4, 12.7],
  [8.3, 11.1, 12.1, 13.7, 16.2, 18.2, 19.7, 21, 25.4, 28.2, 28, 27, 25.4, 21.5, 13.5],
  [5.9, 10, 10.6, 12.8, 15.8, 17.7, 19.4, 20.7, 24.3, 28.1, 27.6, 26.7, 25.7, 22.9, 17.1],
  [3, 8.6, 10, 11.8, 15.1, 17.2, 18.8, 20.6, 24, 27.9, 27.5, 26.4, 25.9, 25.7, 23],
  [0.9, 4.1, 8.8, 10.2, 14.2, 17.1, 18.7, 19.9, 22.8, 26.8, 26.6, 25.8, 25.1, 26.1, 24.8],
  [0.5, 1.3, 6.1, 9.4, 12.6, 16.6, 18.4, 19.2, 22, 25.1, 25.2, 24.8, 24.8, 25.1, 22.3],
  [0.5, 0.5, 3.1, 8.2, 10.7, 15.8, 18.2, 19.1, 21.1, 23.9, 24.2, 24, 23.9, 23.7, 20],
  [0.6, 0.6, 1.7, 6.7, 9.3, 14.6, 18.1, 19, 20.7, 22.9, 23.4, 23.1, 23.2, 22, 13.8],
  [0.9, 0.7, 0.7, 3.7, 7.7, 13.1, 17.7, 18.9, 20, 21.8, 22, 22.3, 21.6, 17.4, 11.7],
  [1.2, 1.1, 0.7, 2.1, 5.9, 10.6, 16.4, 18.6, 19.4, 20.4, 21.1, 21.5, 19.3, 14.8, 11.4],
  [1.5, 1, 0.5, 1.2, 3.7, 5.9, 13.4, 17.7, 18.6, 19.2, 19.9, 19.8, 16.1, 12.4, 9.8],
  [1.2, 0.4, 0.5, 0.7, 1.3, 4.1, 11.7, 17.6, 17.4, 16.5, 16.5, 15.4, 12.8, 8.6, 5.5],
  [1.1, 0.3, 0.2, 0.6, 1.3, 3, 11.8, 17, 17.3, 16.4, 14.8, 11.6, 6.6, 3.8, 3.5],
  [1.1, 0.9, 0.7, 0.9, 1.1, 3, 11.2, 16.2, 17.4, 16.7, 13.7, 8.5, 3.1, 2.5, 2.6],
  [1.3, 1, 1.3, 1.1, 1, 2.2, 12.8, 15.2, 17, 16.6, 12.9, 6.8, 2.7, 1.7, 1],
  [1.5, 1.5, 1.5, 1.4, 0.9, 2.6, 11.2, 14.3, 16.7, 16.7, 12.2, 4.3, 1.8, 1.3, 0.6],
  [1.5, 1.4, 1.1, 0.6, 0.3, 0.8, 8.5, 14.3, 16, 16.4, 12.2, 4.5, 2, 0.6, 0],
  [1, 0.9, 0.4, 0.4, 0.4, 0.5, 4.6, 11.3, 13.6, 16.3, 12.8, 5.6, 1.7, 0.7, 0],
  [1, 0.4, 0.1, 0.5, 0.9, 1, 1.1, 2.5, 11.4, 16.2, 15.7, 10.8, 2.9, 1.1, 0.4],
  [0.4, 0.2, 0.5, 0.7, 1.3, 1.2, 1, 2.4, 13, 16, 15.6, 14.1, 9.6, 3.5, 1],
  [0.2, 0.5, 0, 0, 1.1, 1.4, 1, 5, 13.1, 15.8, 15, 14.3, 11.8, 7.4, 2.1],
  [0.7, 1, 0.4, 0, 0.8, 1.2, 1.2, 5.7, 13.1, 15, 14.4, 13.4, 11, 8, 4.3],
  [0.4, 1, 1, 1.1, 1.3, 1.1, 1.7, 8.4, 12.1, 12.8, 12.2, 11.4, 9.4, 6.7, 3.9],
  [0.2, 0.8, 1, 1.5, 1.5, 1, 3, 8.5, 9.7, 10.3, 9.9, 8.8, 7.2, 4.6, 2.1],
  [0, 0.1, 1.1, 1.3, 1.2, 1, 3.6, 7, 7.7, 8.3, 7.4, 5.9, 4.1, 1.8, 0.7],
  [0, 0, 0.3, 1.3, 1, 1, 2, 3.8, 4.1, 4.9, 4.4, 2.7, 1, 0.4, 0.1],
  [0, 0, 0, 0.4, 0.7, 0.9, 0.7, 0.9, 1, 1.3, 1.3, 0.8, 0.5, 0.1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0.1, 0.2, 0.5, 0.5, 0.5, 0.5, 0.1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0.1, 0.5, 0.5, 0.5, 0.5, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0.4, 0.5, 0.7, 0.7, 0.1, 0.2],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0.4, 0.5, 0.9, 1, 1, 0.5],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0.4, 0.5, 0.7, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0.2, 0.5, 0.5, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0.2, 0.5, 0.5, 0.9, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0.1, 0.5, 0.5, 0.7, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.5, 0.5, 0.5, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.3, 0.5, 0.7, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.5, 0.6, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.2, 0.5, 0.8],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.1, 0.5, 0.4],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.5, 0.2],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.4, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.3, 0.1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.2, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.3, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.2, 0.1, 0.3, 0.2],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.4, 0.5, 0.5, 1, 0.5],
  [0, 0, 0, 0, 0, 0, 0, 0.7, 1.3, 1.4, 1.6, 1.4, 1, 0.6, 0],
  [0, 0, 0, 0, 0, 1, 2, 2.9, 3.8, 4.2, 3.9, 3.7, 2.3, 0.4, 0],
  [0.1, 0.7, 1.6, 1.6, 1.8, 1.9, 2.4, 3.5, 5.8, 6.3, 5.8, 4.5, 2.1, 0, 0],
  [2, 2, 2.2, 2.4, 2.7, 4.3, 5.9, 7.1, 7.9, 7.8, 6.7, 5.1, 1.5, 0, 0],
  [5.6, 6.1, 6, 6.9, 8.1, 10.2, 11.2, 11.1, 10, 9, 8, 6.1, 2.4, 0, 0],
  [9.1, 10.4, 10.6, 11.3, 11.8, 12.4, 12.9, 12.6, 11.2, 10.3, 9.4, 8.4, 5.3, 0.9, 0],
  [12.8, 14.1, 13.3, 11.1, 9.8, 15, 14.6, 13.6, 12.3, 11.6, 10.8, 9.8, 8.5, 4.1, 0.6],
  [20, 17.8, 16.9, 12.8, 9.6, 14.4, 15.9, 14.5, 13.4, 12.8, 12.1, 10.9, 9.8, 8, 5],
  [21.3, 20.2, 19.5, 18.6, 18, 17.8, 16.8, 15.3, 14.5, 13.9, 12.9, 11.7, 10.1, 9.2, 7.4],
  [22.7, 22.3, 21.2, 20.7, 20, 19.1, 17.7, 16.3, 15.6, 15, 13.9, 12.5, 11.4, 11, 9.7],
  [23, 22.9, 23.1, 22.5, 21.5, 20.2, 18.6, 17.6, 16.7, 16.1, 14.8, 13.5, 13.3, 13.3, 13.2],
  [23.6, 24.5, 24.3, 23.8, 22.9, 21.4, 20, 19.1, 18.3, 17.3, 16.2, 15.2, 15.3, 15.3, 15],
  [24.7, 26.1, 25.5, 24.9, 24.2, 22.8, 21.3, 20.4, 19.5, 18.6, 17.7, 17.4, 17.3, 17.6, 18.6],
  [27.7, 27.7, 27.7, 26.1, 25.4, 24.1, 22.2, 21.7, 20.9, 19.7, 18.9, 19.3, 20, 20.9, 23.3],
  [29, 29.6, 30.1, 28.4, 26.7, 24.9, 23.3, 23.2, 22.3, 21.3, 21.3, 22.4, 23.9, 25.6, 26.6],
  [29.9, 30.4, 30.5, 30.6, 28.9, 26.6, 25.4, 24.9, 24, 24.4, 25.2, 25.9, 26.6, 27.5, 28.5],
  [30.6, 30.6, 30.8, 31, 30, 28.4, 27, 26.7, 26.2, 26.3, 27.2, 27.9, 28.8, 29.1, 30.9],
  [31.2, 31, 31.6, 31.3, 30.8, 29.6, 29.1, 30.2, 28.5, 28, 28.8, 29.6, 30.8, 32.6, 35.3],
  [31.6, 31.9, 31.7, 31.5, 31.5, 30.5, 30.5, 31, 30.5, 30, 30.4, 31.6, 33.6, 36.3, 38.4],
  [31.5, 31.5, 31.6, 31.5, 31.4, 31.1, 31, 31, 31.4, 31.7, 32.1, 32.9, 34.9, 37.4, 39.1],
  [31.9, 31.1, 31, 31, 31, 30.9, 30.9, 31.1, 31.8, 32.6, 33.7, 34.1, 34.7, 35, 36.7],
] }
const ground = (x: number, y: number) => groundAt(GROUND, x, y)

/** A `footedLoft` with its underside in the ground closed too. */
function footed(p: Part, g: typeof ground, rings: LoftRing[], seg: number) {
  footedLoft(p, g, rings, seg)
  // The same split edges as the foot's, fanned from the middle.
  const plan = rings[0].plan, n = plan.length, b: V3[] = []
  for (let e = 0; e < n; e++) {
    const k = Math.max(1, ...rings.map(({ plan: q }) => Math.ceil(Math.hypot(q[(e + 1) % n][0] - q[e][0], q[(e + 1) % n][1] - q[e][1]) / seg)))
    for (let j = 0; j < k; j++) {
      const t = j / k, x = plan[e][0] + (plan[(e + 1) % n][0] - plan[e][0]) * t, y = plan[e][1] + (plan[(e + 1) % n][1] - plan[e][1]) * t
      b.push([x, y, g(x, y)])
    }
  }
  const c = mul(b.reduce((u, v) => add(u, v), [0, 0, 0] as V3), 1 / b.length)
  for (let i = 0; i < b.length; i++) p.tri(c, b[(i + 1) % b.length], b[i])
}

// ---- The roadway profile -------------------------------------------------------------

/** The roadway's height at |s| metres along the bridge from mid-span (estimated; see header). */
function road(s: number): number {
  const a = Math.abs(s), C = 150, G = 0.025, R0 = 57.0
  if (a <= C) return R0 - (G * a * a) / (2 * C)
  return R0 - (G * C) / 2 - G * (a - C)
}

// ---- The plan: one path from the south end to the north end ----------------------------

/**
 * A station on the bridge's centre line: plan point, the unit vector across
 * (east-ish) scaled for a mitred joint, and s, the signed distance from
 * mid-span along the line.
 */
type Station = { p: P2; e: P2; s: number }

/** Stations along a polyline of [x, y] points (south to north), every `step` metres or less. */
function pathStations(pts: P2[], s0: number, step: number): Station[] {
  const out: Station[] = []
  let s = s0
  const dirs = pts.slice(1).map((b, i) => {
    const a = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return { u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] as P2, l }
  })
  const across = (u: P2): P2 => [u[1], -u[0]]
  for (let k = 0; k < dirs.length; k++) {
    const { u, l } = dirs[k], a = pts[k]
    const n = Math.max(1, Math.ceil(l / step))
    for (let i = k === 0 ? 0 : 1; i <= n; i++) {
      const t = i / n
      let e = across(u)
      if (i === n && k < dirs.length - 1) {
        // A mitred joint: the bisector, lengthened so the width holds.
        const e2 = across(dirs[k + 1].u), m: P2 = [e[0] + e2[0], e[1] + e2[1]]
        const ml = Math.hypot(...m), c = (m[0] * e[0] + m[1] * e[1]) / ml
        e = [m[0] / ml / c, m[1] / ml / c]
      }
      out.push({ p: [a[0] + (pts[k + 1][0] - a[0]) * t, a[1] + (pts[k + 1][1] - a[1]) * t], e, s: s + l * t })
    }
    s += l
  }
  return out
}
const at = (st: Station, c: number, z: number): V3 => [st.p[0] + st.e[0] * c, st.p[1] + st.e[1] * c, z]

// The pylons' faces at deck level (measured; OSM's outline has 270 and 295).
const PY = 281.6                 // pylon centres, |y| (OSM)
const PYH = 12.2                 // pylon half-length along the bridge at the deck
const PY_OUT = PY + PYH          // 293.8, where the approach spans start
const PY_IN = PY - PYH           // 269.4
const PX = 20.5                  // pylon centres, |x| (OSM)

// North approach: the pylon face, the four OSM pier pairs, the abutment.
const NORTH_PIERS: P2[] = [[0, PY_OUT], [-4.3, 346.5], [-15.0, 399.5], [-32.7, 451.5], [-56.0, 500.5], [-80.0, 539.0]]
const NORTH_END: P2[] = [[-80.0, 539.0], [-106.0, 577.0], [-134.0, 609.0]]
// South approach: the first two pier pairs measured on "2190", as far apart as
// the north's; the rest evenly on to where OSM's retaining walls start.
const S_WALL = -583.6
const SOUTH_PIERS: P2[] = [[0, S_WALL], [0, -522], [0, -461], [0, -399.5], [0, -346.5], [0, -PY_OUT]]
const SOUTH_Y = -835.0

const len2 = (pts: P2[]) => pts.slice(1).reduce((t, b, i) => t + Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]), 0)
const S_NORTH_ABUT = PY_OUT + len2(NORTH_PIERS)

// ---- Members ----------------------------------------------------------------------

/** Four smooth-shaded sides through two matching corner loops, with each corner's normal pointing out along its diagonal. */
function tubeQuads(p: Part, sa: V3[], sb: V3[], na: V3[], nb: V3[]) {
  for (let k = 0; k < 4; k++) {
    const j = (k + 1) % 4
    p.tri(sa[k], sa[j], sb[j], undefined, undefined, undefined, [na[k], na[j], nb[j]])
    p.tri(sa[k], sb[j], sb[k], undefined, undefined, undefined, [na[k], nb[j], nb[k]])
  }
}
const CORNERS = [[-1, -1], [1, -1], [1, 1], [-1, 1]]

/**
 * A straight member from a to b, w wide along `across` and t deep square to
 * it: four smooth-shaded sides (it reads as a slightly rounded bar and its
 * corners share vertices), open at the ends, which butt into joints.
 */
function member(p: Part, a: V3, b: V3, w: number, t: number, across: V3 = [1, 0, 0], caps = false, tri = false) {
  const d = nrm(sub(b, a))
  const A = nrm(sub(across, mul(d, dot(across, d))))
  const B = crs(d, A)
  if (tri) {
    // A three-sided bar for the low model's thinnest members.
    const ang = [90, 210, 330].map((g) => (g * Math.PI) / 180)
    const ns = ang.map((g) => nrm(add(mul(A, Math.cos(g)), mul(B, Math.sin(g)))))
    const sec = (o: V3) => ang.map((g) => add(o, add(mul(A, (Math.cos(g) * w) / 1.5), mul(B, (Math.sin(g) * t) / 1.5))))
    const sa = sec(a), sb = sec(b)
    for (let k = 0; k < 3; k++) {
      const j = (k + 1) % 3
      p.tri(sa[k], sa[j], sb[j], undefined, undefined, undefined, [ns[k], ns[j], ns[j]])
      p.tri(sa[k], sb[j], sb[k], undefined, undefined, undefined, [ns[k], ns[j], ns[k]])
    }
    return
  }
  const ns = CORNERS.map(([u, v]) => nrm(add(mul(A, u), mul(B, v))))
  const sec = (o: V3) => CORNERS.map(([u, v]) => add(o, add(mul(A, (u * w) / 2), mul(B, (v * t) / 2))))
  const sa = sec(a), sb = sec(b)
  tubeQuads(p, sa, sb, ns, ns)
  if (caps) { const mid = mul(add(a, b), 0.5); quadOut(p, sa, mid); quadOut(p, sb, mid) }
}

/** A chord swept through points in the plane x = const: w across x, t deep, sections square to the averaged tangent. */
function chord(p: Part, pts: V3[], w: number, t: number) {
  const secs = pts.map((o, i) => {
    const d = nrm(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]))
    const A: V3 = [1, 0, 0], B = crs(d, A)
    return {
      pts: CORNERS.map(([u, v]) => add(o, add(mul(A, (u * w) / 2), mul(B, (v * t) / 2)))),
      ns: CORNERS.map(([u, v]) => nrm(add(mul(A, u), mul(B, v)))),
    }
  })
  for (let i = 0; i < pts.length - 1; i++) tubeQuads(p, secs[i].pts, secs[i + 1].pts, secs[i].ns, secs[i + 1].ns)
  quadOut(p, secs[0].pts, pts[1]); quadOut(p, secs[secs.length - 1].pts, pts[pts.length - 2])
}

/** A light: a smooth octahedron, round enough to read as a point. */
function lampAt(p: Part, c: V3, r: number, tetra = false) {
  if (tetra) {
    const v = ([[0, 0, 1], [0.943, 0, -0.333], [-0.471, 0.816, -0.333], [-0.471, -0.816, -0.333]] as V3[])
    for (const [i, j, l] of [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]]) p.tri(add(c, mul(v[i], r)), add(c, mul(v[j], r)), add(c, mul(v[l], r)), undefined, undefined, undefined, [v[i], v[j], v[l]])
    return
  }
  const ax: V3[] = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]]
  const up: V3 = [0, 0, 1], dn: V3 = [0, 0, -1]
  for (let i = 0; i < 4; i++) {
    const a = ax[i], b = ax[(i + 1) % 4]
    p.tri(add(c, mul(a, r)), add(c, mul(b, r)), add(c, mul(up, r)), undefined, undefined, undefined, [a, b, up])
    p.tri(add(c, mul(b, r)), add(c, mul(a, r)), add(c, mul(dn, r)), undefined, undefined, undefined, [b, a, dn])
  }
}

/** A box given by its eight corners: a bottom loop and the matching top loop. */
function block(p: Part, lo: V3[], hi: V3[]) { hexa(p, lo, hi) }

// ---- The arch ----------------------------------------------------------------------

const HALF = 252          // hinge pins, |y|
const PANEL = (2 * HALF) / 28
const TX = 15             // truss planes, |x| (30 m centre to centre, published)
const HINGE_Z = 7.5

/** Monotone cubic through [x, y] knots (Fritsch–Carlson), level at the first and held flat outside. */
function spline(k: P2[]): (x: number) => number {
  const n = k.length, d = k.slice(1).map((b, i) => (b[1] - k[i][1]) / (b[0] - k[i][0]))
  const m = k.map((_, i) => (i === 0 ? 0 : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2))
  return (x) => {
    if (x <= k[0][0]) return k[0][1]
    if (x >= k[n - 1][0]) return k[n - 1][1]
    let i = 0
    while (x > k[i + 1][0]) i++
    const h = k[i + 1][0] - k[i][0], t = (x - k[i][0]) / h
    return (2 * t ** 3 - 3 * t ** 2 + 1) * k[i][1] + (t ** 3 - 2 * t ** 2 + t) * h * m[i] + (-2 * t ** 3 + 3 * t ** 2) * k[i + 1][1] + (t ** 3 - t ** 2) * h * m[i + 1]
  }
}

// Top chord's top: a parabola to the kink at the second panel point from each
// end, then straight to the end post (measured; see header).
const TOP_A = (134 - 85.6) / 207 ** 2
const KINK = HALF - 2 * PANEL
const topTop = (y: number) => {
  const a = Math.abs(y)
  if (a <= KINK) return 134 - TOP_A * a * a
  const zk = 134 - TOP_A * KINK * KINK
  return zk + ((75.2 - zk) * (a - KINK)) / (HALF - KINK)
}
const TOP_D = 3.2, BOT_D = 4.4
const zt = (y: number) => topTop(y) - TOP_D / 2
const zbSpline = spline([[0, 114], [64, 104.5], [104, 91], [144, 73.5], [180, 52], [HALF, HINGE_Z]])
const zb = (y: number) => zbSpline(Math.abs(y))

/** Deck soffit and girder heights over the main span. */
const MAIN_DEPTH = 6.5
const soffit = (y: number) => road(y) - MAIN_DEPTH

type Kit = { steel: Part; granite: Part; pale: Part; deck: Part; lamp: Part; flag: Part }
const kit = (): Kit => ({ steel: new Part(), granite: new Part(), pale: new Part(), deck: new Part(), lamp: new Part(), flag: new Part() })

function arch(k: Kit, d: boolean) {
  const ys = Array.from({ length: 29 }, (_, i) => -HALF + i * PANEL)
  for (const x of [-TX, TX]) {
    // Chords, straight between panel points.
    chord(k.steel, ys.map((y) => [x, y, zt(y)] as V3), 3.0, TOP_D)
    chord(k.steel, ys.map((y) => [x, y, zb(y)] as V3), 3.4, BOT_D)
    // End posts, from the pins to the top chord, and the verticals between.
    // Every member runs on into the chord it meets, so no open end shows.
    for (const y of ys) {
      const end = Math.abs(Math.abs(y) - HALF) < 1
      if (end) member(k.steel, [x, y, HINGE_Z - 1], [x, y, topTop(y) - 0.2], 3.6, 4.0, [1, 0, 0], true)
      else member(k.steel, [x, y, zb(y)], [x, y, zt(y)], 2.0, 2.8, [1, 0, 0], false, !d)
    }
    // One diagonal per panel, from the top chord at its outer end down to
    // the bottom chord at its inner end (Pratt).
    for (let i = 0; i < 28; i++) {
      const [ya, yb] = ys[i] < 0 ? [ys[i], ys[i + 1]] : [ys[i + 1], ys[i]]
      member(k.steel, [x, ya, zt(ya)], [x, yb, zb(yb)], 1.6, 1.6, [1, 0, 0], false, !d)
    }
    // Hangers where the bottom chord is above the deck: in pairs in the detail.
    for (const y of ys) {
      const top = zb(y), bot = road(y) - 1.0
      if (top - BOT_D / 2 - bot < 2.5) continue
      if (d) for (const dy of [-0.85, 0.85]) member(k.steel, [x, y + dy, top], [x, y + dy, bot], 0.8, 0.8)
      else member(k.steel, [x, y, top], [x, y, bot], 1.3, 1.5, [1, 0, 0], false, true)
    }
  }
  // Bracing between the trusses: struts at every panel point along the top
  // chords, and along the bottom chords where they are clear of the deck.
  const IN = TX - 0.6
  for (const y of ys) {
    const end = Math.abs(y) > HALF - 1
    if (!end) member(k.steel, [-IN, y, zt(y) - 0.4], [IN, y, zt(y) - 0.4], 1.2, 1.6, [0, 1, 0], false, !d)
    if (!d || end) continue
    if (zb(y) - road(y) > 7) member(k.steel, [-IN, y, zb(y)], [IN, y, zb(y)], 1.3, 1.8, [0, 1, 0])
    else if (zt(y) - road(y) > 14) {
      // A portal strut above the traffic where the bottom chord dips below the deck.
      const zp = Math.max(road(y) + 9, zt(y) - 6)
      member(k.steel, [-IN, y, zp], [IN, y, zp], 1.2, 1.6, [0, 1, 0])
    }
  }
  // The end portals: a deep solid beam between the end posts on two knees.
  for (const sy of [-1, 1]) {
    const y = sy * HALF, z1 = topTop(y) - 0.6, z0 = z1 - 4.2
    const bar = (z: number): V3[] => [[-TX, y - 1.1, z], [TX, y - 1.1, z], [TX, y + 1.1, z], [-TX, y + 1.1, z]]
    block(k.steel, bar(z0), bar(z1))
    for (const sx of [-1, 1]) member(k.steel, [sx * (TX - 0.5), y, z0 - 6.5], [sx * (TX - 8), y, z0 + 0.8], 1.4, 1.5, [0, 1, 0])
  }
  // Lights along the top chords' outer edges.
  const step = d ? PANEL / 2 : 3 * PANEL
  for (const x of [-TX, TX]) for (let y = -HALF + step / 2; y < HALF; y += step)
    lampAt(k.lamp, [x + Math.sign(x) * 1.55, y, topTop(y) + 0.3], d ? 0.6 : 0.8, !d)
  if (!d) return
  for (let i = 0; i < 28; i++) {
    const ya = ys[i], yb = ys[i + 1]
    // Top lateral X in every panel; its two bars cross at different levels.
    member(k.steel, [-IN, ya, zt(ya) - 0.2], [IN, yb, zt(yb) - 0.2], 1.0, 0.9, [0, 0, 1])
    member(k.steel, [IN, ya, zt(ya) - 0.6], [-IN, yb, zt(yb) - 0.6], 1.0, 0.9, [0, 0, 1])
    // Bottom lateral X where both ends are clear of the deck.
    if (zb(ya) - road(ya) > 7 && zb(yb) - road(yb) > 7) {
      member(k.steel, [-IN, ya, zb(ya)], [IN, yb, zb(yb)], 0.8, 0.8, [0, 0, 1])
      member(k.steel, [IN, ya, zb(ya) - 0.3], [-IN, yb, zb(yb) - 0.3], 0.8, 0.8, [0, 0, 1])
    }
  }
  // Sway frames: an X between the chords across the bridge, where both are
  // above the traffic.
  for (const y of ys) {
    if (zb(y) - road(y) > 7) {
      member(k.steel, [-IN, y, zt(y) - 1.0], [IN, y, zb(y) + 1.0], 0.8, 0.9, [0, 1, 0])
      member(k.steel, [IN, y, zt(y) - 1.0], [-IN, y, zb(y) + 1.0], 0.8, 0.9, [0, 1, 0])
    }
  }
  // Bearings: a steel shoe under each pin.
  for (const x of [-TX, TX]) for (const s of [-1, 1]) {
    const y = s * HALF
    block(k.steel, [[x - 2.6, y - 2.6, 6.8], [x + 2.6, y - 2.6, 6.8], [x + 2.6, y + 2.6, 6.8], [x - 2.6, y + 2.6, 6.8]],
      [[x - 2.0, y - 2.2, HINGE_Z + 0.8], [x + 2.0, y - 2.2, HINGE_Z + 0.8], [x + 2.0, y + 2.2, HINGE_Z + 0.8], [x - 2.0, y + 2.2, HINGE_Z + 0.8]])
  }
  flags(k)
}

/** The two flags on the arch's crown, one over each truss, flying to the east: slightly waved solid sheets on their poles. */
function flags(k: Kit) {
  const L = 9.0, H = 4.5, N = 4, T = 0.12
  for (const x of [-TX, TX]) {
    const y = -9, z0 = topTop(y), z1 = 151
    member(k.steel, [x, y, z0 - 0.5], [x, y, z1], 0.35, 0.35, [1, 0, 0], true)
    const wave = (t: number) => 0.7 * Math.sin(t * 2 * Math.PI) * t
    const at4 = (i: number): V3[] => {
      const t = i / N, px = x + 0.15 + t * L, py = y + wave(t), drop = 0.5 * t
      return [[px, py - T, z1 - 0.3 - H - drop], [px, py + T, z1 - 0.3 - H - drop], [px, py + T, z1 - 0.3 - drop], [px, py - T, z1 - 0.3 - drop]]
    }
    for (let i = 0; i < N; i++) hexa(k.flag, at4(i), at4(i + 1), { capA: i === 0, capB: i === N - 1 })
  }
}

// ---- The deck ------------------------------------------------------------------------

// Across the deck, from the OSM ways on it: cycleway (west), railway bed with
// two tracks either side of the west truss, roadways (the map's), footway (east).
const EDGE = 24.4
const CYCLE: P2 = [-23.8, -20.6]
const RAIL: P2 = [-20.6, -9.0]
const TRACKS = [-17.6, -11.8]
const FOOT: P2 = [20.6, 23.8]

/** The deck plate's top, below the map's roadway: a closed floor the roadway rests on, never a road surface. */
const PLATE = 0.4

type DeckOpts = {
  /** Soffit depth below the road. */
  depth: number
  /** Half-width of the body, of its flat soffit, and the depth of its outer edge. */
  half: number; flat: number; lip: number
  /** Edge girders and railings on both sides. */
  edges: boolean
  capA: boolean; capB: boolean
}

/**
 * The deck along a run of stations: a closed body (soffit, sloping flanks,
 * edges and a plate 0.4 m under the roadway), the edge girders with their
 * railings, and the walking and railway surfaces; never the roadways.
 */
function deck(k: Kit, d: boolean, sts: Station[], o: DeckOpts) {
  // The body's section, counter-clockwise seen from the south.
  const sec: P2[] = o.flat < o.half
    ? [[-o.half, -o.lip], [-o.flat, -o.depth], [o.flat, -o.depth], [o.half, -o.lip], [o.half, -PLATE], [-o.half, -PLATE]]
    : [[-o.half, -o.depth], [o.half, -o.depth], [o.half, -PLATE], [-o.half, -PLATE]]
  const ring = (S: Station) => sec.map(([c, z]) => at(S, c, road(S.s) + z))
  const sweep = (p: Part, A: V3[], B: V3[], capA: boolean, capB: boolean) => {
    const n = A.length
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.quad(A[i], A[j], B[j], B[i]) }
    if (capA) for (let i = 1; i < n - 1; i++) p.tri(A[0], A[i + 1], A[i])
    if (capB) for (let i = 1; i < n - 1; i++) p.tri(B[0], B[i], B[i + 1])
  }
  const bar = (p: Part, A: Station, B: Station, c0: number, c1: number, z0: number, z1: number, first: boolean, last: boolean) => {
    const q = (S: Station): V3[] => [at(S, c0, road(S.s) + z0), at(S, c1, road(S.s) + z0), at(S, c1, road(S.s) + z1), at(S, c0, road(S.s) + z1)]
    sweep(p, q(A).reverse(), q(B).reverse(), first, last)
  }
  for (let i = 0; i < sts.length - 1; i++) {
    const A = sts[i], B = sts[i + 1], first = i === 0, last = i === sts.length - 2
    sweep(k.steel, ring(A).reverse(), ring(B).reverse(), first && o.capA, last && o.capB)
    if (o.edges) for (const sg of [-1, 1]) {
      // Edge girders: a kerb on the body (the low model's railing is the band itself).
      const c0 = sg < 0 ? -EDGE : EDGE - 0.6
      if (!d) {
        const q = (S: Station): V3[] => [[c0, -PLATE - 0.3], [c0 + 0.6, -PLATE - 0.3], [c0 + 0.6, 2], [c0, 2]].map(([c, z]) => at(S, c, road(S.s) + z))
        hexa(k.steel, q(A), q(B), { capA: first, capB: last, skip: [0] })
        continue
      }
      bar(k.steel, A, B, c0, c0 + 0.6, -PLATE - 0.3, 0.95, first, last)
      // Railing: a top rail and a mid rail on posts.
      const c = sg * (EDGE - 0.3)
      for (const zr of [2.2, 1.55]) member(k.steel, at(A, c, road(A.s) + zr), at(B, c, road(B.s) + zr), 0.16, 0.16, [0, 0, 1], first || last)
      const L = Math.hypot(B.p[0] - A.p[0], B.p[1] - A.p[1]), n = Math.max(1, Math.round(L / 6))
      for (let j = 0; j < n; j++) {
        const t = j / n, S: Station = { p: [A.p[0] + (B.p[0] - A.p[0]) * t, A.p[1] + (B.p[1] - A.p[1]) * t], e: A.e, s: A.s + (B.s - A.s) * t }
        const r = road(S.s)
        member(k.steel, at(S, c, r + 0.9), at(S, c, r + 2.2), 0.15, 0.15)
      }
    }
    surfaces(k, d, A, B, first && o.capA, last && o.capB, bar)
  }
}

/** The low model's walking and railway surfaces: their tops only, over the closed plate. */
const top = (p: Part, A: Station, B: Station, c0: number, c1: number, dz: number) =>
  p.quad(at(A, c0, road(A.s) + dz), at(A, c1, road(A.s) + dz), at(B, c1, road(B.s) + dz), at(B, c0, road(B.s) + dz))
type Bar = (p: Part, A: Station, B: Station, c0: number, c1: number, z0: number, z1: number, first: boolean, last: boolean) => void
/** The walkways and the railway bed, standing on the plate, with the rails in the detail. */
function surfaces(k: Kit, d: boolean, A: Station, B: Station, first: boolean, last: boolean, bar: Bar) {
  for (const [c0, c1, dz] of [[CYCLE[0], CYCLE[1], 0.15], [RAIL[0], RAIL[1], 0.3], [FOOT[0], FOOT[1], 0.15]] as [number, number, number][])
    if (d) bar(k.deck, A, B, c0, c1, -PLATE, dz, first, last)
    else top(k.deck, A, B, c0, c1, dz)
  if (!d) return
  for (const c of TRACKS) for (const dc of [-0.72, 0.72]) bar(k.steel, A, B, c + dc - 0.07, c + dc + 0.07, 0.3, 0.5, first, last)
  // The fence between the cycleway and the railway.
  bar(k.steel, A, B, CYCLE[1] - 0.06, CYCLE[1] + 0.06, 0.3, 1.5, first, last)
}

/** Lamp standards along both edges of a run, every `step` metres. */
function lamps(k: Kit, d: boolean, sts: Station[], step: number) {
  let next = sts[0].s + step / 2
  for (let i = 0; i < sts.length - 1; i++) {
    const A = sts[i], B = sts[i + 1]
    while (next < B.s) {
      const t = (next - A.s) / (B.s - A.s)
      const S: Station = { p: [A.p[0] + (B.p[0] - A.p[0]) * t, A.p[1] + (B.p[1] - A.p[1]) * t], e: A.e, s: next }
      const r = road(next)
      for (const sg of [-1, 1]) {
        if (d) member(k.steel, at(S, sg * (EDGE - 0.4), r + 1.3), at(S, sg * (EDGE - 0.4), r + 7.5), 0.25, 0.25)
        lampAt(k.lamp, at(S, sg * (EDGE - 1.0), r + 7.6), d ? 0.6 : 0.8, !d)
      }
      next += step
    }
  }
}

// ---- Main span deck ------------------------------------------------------------------

function mainDeck(k: Kit, d: boolean) {
  const ys: number[] = [-PY_IN, PY_IN]
  for (let y = -HALF; y < HALF + 0.1; y += d ? PANEL : 4 * PANEL) ys.push(y)
  ys.sort((a, b) => a - b)
  const st = (y: number): Station => ({ p: [0, y], e: [1, 0], s: y })
  const sts = ys.map(st)
  deck(k, d, sts, { depth: MAIN_DEPTH, half: EDGE, flat: TX + 2, lip: 2.4, edges: true, capA: true, capB: true })
  // Between the pylons it narrows to the roadways, resting on the abutment;
  // the walkways and tracks run on through the archways on the pylons' floors.
  for (const s of [-1, 1]) {
    const run = (s < 0 ? [-PY_OUT, -PY_IN] : [PY_IN, PY_OUT]).map(st)
    deck(k, d, run, { depth: MAIN_DEPTH, half: PX - 6.0, flat: PX - 6.0, lip: 0, edges: false, capA: true, capB: true })
  }
  lamps(k, d, sts, d ? 24 : 96)
  if (!d) return
  // Cross girders at every panel point, stringers between them and the
  // brackets carrying the walkways outside the trusses.
  for (let i = 0; i <= 28; i++) {
    const y = -HALF + i * PANEL, r = road(y)
    const bar = (hx: number, z: number): V3[] => [[-hx, y - 0.5, z], [hx, y - 0.5, z], [hx, y + 0.5, z], [-hx, y + 0.5, z]]
    block(k.steel, bar(TX + 1.8, r - MAIN_DEPTH - 1.1), bar(TX + 1.8, r - MAIN_DEPTH + 0.2))
    for (const sg of [-1, 1]) member(k.steel, [sg * (TX + 1), y, r - MAIN_DEPTH - 0.4], [sg * (EDGE - 0.6), y, r - 2.5], 0.7, 0.9, [0, 1, 0], true)
    if (i < 28) for (const x of [-8, 0, 8]) {
      const yb = y + PANEL
      const q = (v: number): V3[] => [[x - 0.3, v, road(v) - MAIN_DEPTH - 0.8], [x + 0.3, v, road(v) - MAIN_DEPTH - 0.8], [x + 0.3, v, road(v) - MAIN_DEPTH + 0.1], [x - 0.3, v, road(v) - MAIN_DEPTH + 0.1]]
      hexa(k.steel, q(y), q(yb), { capA: false, capB: false })
    }
  }
}

// ---- Pylons and abutments --------------------------------------------------------------

/** A plan rectangle about (cx, cy), half-sizes hx, hy, chamfer r, at height z: CCW from above. */
const rect = (cx: number, cy: number, hx: number, hy: number, r: number, z: number): V3[] =>
  chamferedRect(cx - hx, cx + hx, cy - hy, cy + hy, r).map(([x, y]) => [x, y, z] as V3)

/** A solid lofted through rings (CCW from above, matching corners), capped on top and, if asked, below. */
function loft(p: Part, rings: V3[][], capBottom = false) {
  const n = rings[0].length
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, A = rings[r], B = rings[r + 1]
    p.quad(A[i], A[j], B[j], B[i])
  }
  const top = rings[rings.length - 1]
  for (let i = 1; i < n - 1; i++) p.tri(top[0], top[i], top[i + 1])
  if (capBottom) { const b = rings[0]; for (let i = 1; i < n - 1; i++) p.tri(b[0], b[i + 1], b[i]) }
}

/** A plan ring: chamfered in the detail, plain in the low model. */
const ringAt = (d: boolean, cx: number, cy: number, hx: number, hy: number, z: number, r = 0.3): V3[] =>
  d ? rect(cx, cy, hx, hy, r, z) : [[cx - hx, cy - hy, z], [cx + hx, cy - hy, z], [cx + hx, cy + hy, z], [cx - hx, cy + hy, z]]
const planOf = (r: V3[]) => r.map(([x, y]) => [x, y] as [number, number])

const ARCH_W = 3.8        // end-face archway half-width (measured, 7.6 m)
const ARCH_Z = 62.7       // its crown
const SIDE_W = 2.75       // side-face archway half-width (measured, 5.5 m)
const SIDE_Z = 61.7       // its crown
const SILL = 53.2         // the balcony's top, the outer side archway's sill

function pylon(k: Kit, d: boolean, cx: number, cy: number) {
  const g = ground
  const floor = road(cy) - PLATE           // the archways' floor, under the deck's surfaces
  const zBand = ARCH_Z + 1.3
  // Half-sizes: battered from the plinth to the shoulder (measured).
  const Z1 = 73.8, HX0 = 7.5, HY0 = 13.2, HX1 = 6.1, HY1 = 11.3, Z0 = 16.0
  const hx = (z: number) => HX0 + ((HX1 - HX0) * (z - Z0)) / (Z1 - Z0)
  const hy = (z: number) => HY0 + ((HY1 - HY0) * (z - Z0)) / (Z1 - Z0)
  const R = (a: number, b: number, z: number, r = 0.3) => ringAt(d, cx, cy, a, b, z, r)
  // Plinth and lower shaft, standing on the ground.
  const P = planOf(R(HX0 + 0.8, HY0 + 0.9, 0, 0.4))
  footed(k.granite, g, [
    { plan: P, z: 'ground' }, { plan: P, z: Z0 - 0.7 },
    { plan: planOf(R(HX0, HY0, 0)), z: Z0 },
    { plan: planOf(R(hx(floor), hy(floor), 0)), z: floor },
  ], d ? 4 : 40)
  // The archway storey: four corner piers round the two crossing archways,
  // each with a band of paler stone at the springing.
  for (const ax of [-1, 1]) for (const ay of [-1, 1]) {
    const loop = (z: number, o = 0, i = 0): V3[] => {
      const X = [ax * (ARCH_W + i), ax * (hx(z) + o)].sort((a, b) => a - b), Y = [ay * (SIDE_W + i), ay * (hy(z) + o)].sort((a, b) => a - b)
      return [[cx + X[0], cy + Y[0], z], [cx + X[1], cy + Y[0], z], [cx + X[1], cy + Y[1], z], [cx + X[0], cy + Y[1], z]]
    }
    hexa(k.granite, loop(floor), loop(zBand), { capA: false, capB: false })
    hexa(k.pale, loop(56.9, 0.12, 0.1), loop(58.8, 0.12, 0.1), { skip: [ax > 0 ? 3 : 1, ay > 0 ? 0 : 2] }) // not the two sides inside the pier
  }
  // Arch heads: the masonry over each archway, a real semicircular soffit.
  const seg = d ? 12 : 6
  const head = (alongY: boolean, w: number, crown: number) => {
    const spring = crown - w
    const half = alongY ? hy(zBand) : hx(zBand)
    for (let i = 0; i < seg; i++) {
      const ta = Math.PI - (Math.PI * i) / seg, tb = Math.PI - (Math.PI * (i + 1)) / seg
      const pa = [w * Math.cos(ta), spring + w * Math.sin(ta)], pb = [w * Math.cos(tb), spring + w * Math.sin(tb)]
      const face = (z: number) => (alongY ? hy(z) : hx(z))
      const F = (a: number, z: number, sg: number): V3 => (alongY ? [cx + a, cy + sg * face(z), z] : [cx + sg * face(z), cy + a, z])
      const q = (sg: number): V3[] => [F(pa[0], pa[1], sg), F(pb[0], pb[1], sg), F(pb[0], zBand, sg), F(pa[0], zBand, sg)]
      // The outermost strips are closed at the side: the crossing archway looks onto them.
      hexa(k.granite, q(-1), q(1), { skip: [...(i < seg - 1 ? [1] : []), 2, ...(i > 0 ? [3] : [])] })
      if (!d) continue
      // The archivolt, a moulded ring standing 0.25 m proud of each face.
      const wo = w + (alongY ? 0.9 : 1.2)
      const oa = [wo * Math.cos(ta), spring + wo * Math.sin(ta)], ob = [wo * Math.cos(tb), spring + wo * Math.sin(tb)]
      const G = (a: number, z: number, sg: number, n: number): V3 => (alongY ? [cx + a, cy + sg * (face(z) + n), z] : [cx + sg * (face(z) + n), cy + a, z])
      for (const sg of [-1, 1]) {
        const c = (n: number): V3[] => [G(pa[0], pa[1], sg, n), G(pb[0], pb[1], sg, n), G(ob[0], ob[1], sg, n), G(oa[0], oa[1], sg, n)]
        hexa(k.granite, c(-0.1), c(0.25), { capA: false, skip: [...(i > 0 ? [3] : []), ...(i < seg - 1 ? [1] : [])] })
      }
    }
  }
  head(true, ARCH_W, ARCH_Z)
  head(false, SIDE_W, SIDE_Z)
  // The upper shaft, its sloped shoulder and the stepped top stage.
  loft(k.granite, [R(hx(zBand), hy(zBand), zBand), R(HX1, HY1, Z1), R(5.6, 10.65, 75.0), R(4.95, 10.0, 81.6)])
  // The top courses in paler stone, and the plain block over them.
  loft(k.pale, [R(5.1, 10.15, 81.5), R(5.1, 10.15, 82.1, 0.3), R(4.9, 9.85, 82.4), R(4.35, 9.0, 86.0)], true)
  loft(k.granite, [R(3.0, 7.6, 85.9, 0.2), R(3.0, 7.6, 89.0, 0.2)])

  // ---- The side faces: a = along the bridge, n = out from the battered face.
  for (const sx of [-1, 1]) {
    const outer = sx === Math.sign(cx)
    const S = (a: number, z: number, n: number): V3 => [cx + sx * (hx(z) + n), cy + a, z]
    const box = (p: Part, a0: number, a1: number, z0: number, z1: number, n0: number, n1: number) =>
      hexa(p, [S(a0, z0, n0), S(a1, z0, n0), S(a1, z0, n1), S(a0, z0, n1)], [S(a0, z1, n0), S(a1, z1, n0), S(a1, z1, n1), S(a0, z1, n1)])
    // The raised middle bay over the archway, standing up past the shoulder.
    if (d) box(k.granite, -5.3, 5.3, 63.4, 77.5, -2.0, 0.35)
    else if (outer) box(k.granite, -5.3, 5.3, 63.4, 77.5, -2.0, 0.5)
    if (outer) {
      // The balcony, its sill closing the archway, and the tablet under it.
      box(k.pale, -5.4, 5.4, 50.5, SILL, -1.2, 1.6)
      if (d) {
        box(k.pale, -3.0, 3.0, 44.7, 50.6, -0.1, 0.15)
        for (const a of [-4.2, 4.2]) box(k.pale, a - 0.8, a + 0.8, 48.4, 50.6, -0.1, 1.2)
      }
    }
    if (!d) continue
    for (const a of [-4.7, 4.7]) box(k.granite, a - 0.6, a + 0.6, outer ? SILL - 0.1 : floor, 63.5, -0.1, 0.35)
    // Paler quoins up both edges of the face.
    for (const sa of [-1, 1]) {
      const q = (z: number, n: number): V3[] => [S(sa * (hy(z) - 1.5), z, n), S(sa * (hy(z) - 1.0), z, n)]
      for (const [za, zb] of [[Z0 + 0.1, 56.8], [58.9, Z1 - 0.1]]) {
        const [a0, a1] = q(za, 0.14), [b0, b1] = q(zb, 0.14), [c0, c1] = q(za, -0.1), [e0, e1] = q(zb, -0.1)
        hexa(k.pale, [c0, c1, a1, a0], [e0, e1, b1, b0])
      }
    }
    // Slits and the louvred opening near the top: dark flush panels.
    const dark = (a0: number, a1: number, z0: number, z1: number, n: number) =>
      quadOut(k.steel, [S(a0, z0, n), S(a1, z0, n), S(a1, z1, n), S(a0, z1, n)], [cx, cy, z0])
    dark(-0.4, 0.4, 66.9, 73.1, 0.42)
    if (outer) for (const a of [-1.55, 1.55]) dark(a - 0.35, a + 0.35, 36.4, 42.1, 0.07)
    // The louvre is on the top stage, behind the middle bay's head.
    const T = (z: number) => 5.6 + ((4.95 - 5.6) * (z - 75)) / 6.6
    quadOut(k.steel, ([[-2.7, 78.0], [2.7, 78.0], [2.7, 79.2], [-2.7, 79.2]] as P2[]).map(([a, z]) => [cx + sx * (T(z) + 0.07), cy + a, z] as V3), [cx, cy, 78])
    // The blind portal at the foot of the outer face.
    if (outer) {
      for (const sa of [-1, 1]) box(k.pale, sa > 0 ? 4.0 : -5.6, sa > 0 ? 5.6 : -4.0, Z0 - 0.6, 22.4, -0.1, 0.55)
      box(k.pale, -5.6, 5.6, 20.6, 22.4, -0.1, 0.6)
    }
  }
  if (d) for (const sy of [-1, 1]) {
    // The slit over each end archway.
    const E = (a: number, z: number): V3 => [cx + a, cy + sy * (hy(z) + 0.07), z]
    quadOut(k.steel, [E(-0.4, 66.9), E(0.4, 66.9), E(0.4, 72.6), E(-0.4, 72.6)], [cx, cy, 70])
  }
}

/** The abutment under each pylon pair: the bearings' seat, and the tall battered mass between the pylons that carries the deck. */
function abutment(k: Kit, d: boolean, s: number) {
  const seg = d ? 4 : 40
  const box = (p: Part, x0: number, x1: number, lo: [number, number], hi: [number, number], top: number, r = 0.4) => {
    const plan = ([a, b]: [number, number]) => {
      const y0 = Math.min(s * a, s * b), y1 = Math.max(s * a, s * b)
      return planOf(ringAt(d, (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, 0, r))
    }
    footed(p, ground, [{ plan: plan(lo), z: 'ground' }, { plan: plan(hi), z: top }], seg)
  }
  // The seat in front, and the plinth the pylons stand on.
  box(k.granite, -28, 28, [HALF - 9, PY_IN + 1], [HALF - 9, PY_IN + 1], 7.0)
  const under = road(PY_IN) - MAIN_DEPTH - 0.06
  // The mass between the pylons, up to the deck.
  const X = PX - 6.3
  box(k.granite, -X, X, [PY_IN - 4, PY_OUT], [PY_IN - 4, PY_OUT], Math.min(under, road(PY_OUT) - MAIN_DEPTH - 0.06))
  // Its river face: a battered buttress beside each pylon and a lower,
  // further one between them (measured on "2179").
  for (const sx of [-1, 1]) box(k.granite, sx > 0 ? 8.5 : -X, sx > 0 ? X : -8.5, [256.5, PY_IN - 3], [264.0, PY_IN - 3], under - 0.3)
  box(k.granite, -8.4, 8.4, [253.5, PY_IN - 3], [259.5, PY_IN - 3], 40.5)
  // The block on the land side that the first approach span bears on.
  const bear = road(PY_OUT) - APP_DEPTH - 0.6 - TRUSS_D - 0.75
  box(k.granite, -17.6, 17.6, [PY_OUT - 2, PY_OUT + 6], [PY_OUT - 2, PY_OUT + 6], bear - 1.4)
  const cap = (z: number) => ringAt(d, 0, s * (PY_OUT + 2.25), 18.0, 4.15, z)
  loft(k.pale, [cap(bear - 1.6), cap(bear)], true)
}

// ---- Approach spans --------------------------------------------------------------------

const TRUSS_D = 9.5         // approach truss depth, chord centres
const APP_DEPTH = 1.3       // the approach deck's soffit below the road

/** One deck-truss span from A to B (south to north), its s at A and B. */
function approachSpan(k: Kit, d: boolean, A: P2, B: P2, sA: number, sB: number) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u: P2 = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], e: P2 = [u[1], -u[0]]
  const P = (l: number, c: number, z: number): V3 => [A[0] + u[0] * l + e[0] * c, A[1] + u[1] * l + e[1] * c, z]
  const r = (l: number) => road(sA + ((sB - sA) * l) / L)
  const top = (l: number) => r(l) - APP_DEPTH - 0.6, bot = (l: number) => top(l) - TRUSS_D
  const ls = Array.from({ length: 7 }, (_, j) => 0.7 + (j * (L - 1.4)) / 6)
  const across: V3 = [e[0], e[1], 0]
  // The chords run on past the end posts and are closed.
  const o = d ? 0.5 : 1.0, l0 = ls[0] - o, l1 = ls[6] + o
  for (const c of [-TX, TX]) {
    member(k.steel, P(l0, c, top(l0)), P(l1, c, top(l1)), 1.4, 1.3, across, d)
    member(k.steel, P(l0, c, bot(l0)), P(l1, c, bot(l1)), 1.4, 1.4, across, d || A[1] > 0) // the curve opens the joints' ends
    for (let j = 0; j < 6; j++) {
      const [la, lb] = [ls[j], ls[j + 1]]
      // Warren: diagonals alternate up and down.
      const [p0, p1] = j % 2 === 0 ? [P(la, c, bot(la)), P(lb, c, top(lb))] : [P(la, c, top(la)), P(lb, c, bot(lb))]
      member(k.steel, p0, p1, 1.0, 1.0, across, false, !d)
    }
    for (let j = 0; j <= 6; j++) if (d)
      member(k.steel, P(ls[j], c, bot(ls[j])), P(ls[j], c, top(ls[j])), 0.9, 0.9, across)
  }
  if (!d) return
  const T = TX - 0.3
  for (let j = 0; j <= 6; j++) {
    const l = ls[j]
    // Cross frames between the two trusses.
    member(k.steel, P(l, -T, bot(l)), P(l, T, bot(l)), 0.7, 0.9, [u[0], u[1], 0])
    member(k.steel, P(l, -T, bot(l) + 0.5), P(l, T, top(l) - 0.3), 0.6, 0.6, [u[0], u[1], 0])
    member(k.steel, P(l, T, bot(l) + 0.5), P(l, -T, top(l) - 0.3), 0.6, 0.6, [u[0], u[1], 0])
  }
  // Brackets carrying the walkways outside the trusses, two to a panel.
  for (let j = 0; j < 12; j++) for (const sg of [-1, 1]) {
    const l = ls[0] + ((j + 0.5) * (L - 1.4)) / 12
    member(k.steel, P(l, sg * (TX + 0.3), top(l) - 1.6), P(l, sg * (EDGE - 0.5), r(l) - APP_DEPTH + 0.1), 0.45, 0.9, [u[0], u[1], 0], true)
  }
}

/** A pier pair at a joint between spans: tapered granite shafts with paler caps. */
function pierPair(k: Kit, d: boolean, c: P2, e: P2, top: number) {
  const u: P2 = [-e[1], e[0]]
  for (const sg of [-1, 1]) {
    const q: P2 = [c[0] + e[0] * sg * TX, c[1] + e[1] * sg * TX]
    const plan = (h: number): [number, number][] => planOf(ringAt(d, 0, 0, h, h, 0)).map(([a, b]) =>
      [q[0] + e[0] * a + u[0] * b, q[1] + e[1] * a + u[1] * b] as [number, number])
    footed(k.granite, ground, [{ plan: plan(3.6), z: 'ground' }, { plan: plan(2.6), z: d ? top - 1.6 : top }], d ? 4 : 40)
    if (!d) continue
    const ring = (h: number, z: number): V3[] => plan(h).map(([x, y]) => [x, y, z])
    loft(k.pale, [ring(3.0, top - 2.0), ring(3.0, top)], true)
  }
}

function approaches(k: Kit, d: boolean) {
  type Span = { A: P2; B: P2; sA: number; sB: number }
  const spansOf = (pts: P2[], s0: number): Span[] => {
    let s = s0
    return pts.slice(1).map((B, i) => { const A = pts[i], sA = s; s += Math.hypot(B[0] - A[0], B[1] - A[1]); return { A, B, sA, sB: s } })
  }
  // North: five spans along the OSM piers, curving west. South: straight.
  const sides = [spansOf(NORTH_PIERS, PY_OUT), spansOf(SOUTH_PIERS, S_WALL)]
  for (const spans of sides) {
    for (const sp of spans) approachSpan(k, d, sp.A, sp.B, sp.sA, sp.sB)
    // Pier pairs at the four interior joints, square to the bisector.
    for (let i = 0; i < spans.length - 1; i++) {
      const a = spans[i], b = spans[i + 1], la = a.sB - a.sA, lb = b.sB - b.sA
      const m: P2 = [(a.B[0] - a.A[0]) / la + (b.B[0] - b.A[0]) / lb, (a.B[1] - a.A[1]) / la + (b.B[1] - b.A[1]) / lb], ml = Math.hypot(...m)
      pierPair(k, d, a.B, [m[1] / ml, -m[0] / ml], road(a.sB) - APP_DEPTH - 0.6 - TRUSS_D - 0.75)
    }
  }
  // The deck over the approach spans, closed against the pylons.
  const north = pathStations(NORTH_PIERS, PY_OUT, d ? 18 : 60), south = pathStations(SOUTH_PIERS, S_WALL, d ? 28 : 62)
  for (const [run, capA, capB] of [[north, true, false], [south, false, true]] as [Station[], boolean, boolean][]) {
    deck(k, d, run, { depth: APP_DEPTH, half: EDGE, flat: EDGE, lip: 0, edges: true, capA, capB })
    if (d) { lamps(k, d, run, 36); railGantries(k, run) }
  }
  if (!d) return
  // The two road sign gantries OSM maps on the south approach.
  for (const [y, c0, c1] of [[-414, -8.4, 17.6], [-627.3, -8.4, 19.6]]) portal(k, { p: [0, y], e: [1, 0], s: y }, c0, c1, 7.2, 1.4)
}

/** A portal across the deck at a station: two posts and a beam. */
function portal(k: Kit, S: Station, c0: number, c1: number, h: number, deep: number) {
  const r = road(S.s), u: V3 = [-S.e[1], S.e[0], 0]
  for (const c of [c0, c1]) member(k.steel, at(S, c, r - PLATE - 0.1), at(S, c, r + h), 0.45, 0.45)
  member(k.steel, at(S, c0 - 0.3, r + h), at(S, c1 + 0.3, r + h), 0.5, deep, u, true)
}

/** The portals over the two tracks that carry the overhead wires, about every 40 m along a run. */
function railGantries(k: Kit, run: Station[]) {
  const n = Math.round((run[run.length - 1].s - run[0].s) / 40), L = (run[run.length - 1].s - run[0].s) / n
  for (let j = 0; j < n; j++) {
    const s = run[0].s + (j + 0.5) * L, i = run.findIndex((b, q) => q > 0 && b.s >= s), A = run[i - 1], B = run[i], t = (s - A.s) / (B.s - A.s)
    const du: P2 = [B.p[0] - A.p[0], B.p[1] - A.p[1]], l = Math.hypot(...du)
    portal(k, { p: [A.p[0] + du[0] * t, A.p[1] + du[1] * t], e: [du[1] / l, -du[0] / l], s }, RAIL[0] + 0.5, RAIL[1] - 0.5, 6.6, 0.8)
  }
}

// ---- Masonry approaches ---------------------------------------------------------------

/** A stretch of the approach whose walls are opened by an arch: right through for a street, or a blind recess. */
type Arch = { mid: number; half: number; rise: number; crown: number; through: boolean }

/**
 * The masonry approach along a run (its wall half-width `W`): a closed body
 * from the ground to just under the roadway, faced by walls with arches, a
 * cornice and a parapet with piers, and the model's own surfaces on top.
 */
function masonry(k: Kit, d: boolean, sts: Station[], long: Station[], W: number, arches: Arch[], piers: number[], far: 'first' | 'last') {
  const DEEP = 1.6                   // the facing, and a blind arch's recess
  const g = (S: Station, c: number) => { const q = at(S, c, 0); return ground(q[0], q[1]) }
  const inArch = (m: number) => arches.find((a) => Math.abs(m - a.mid) < a.half)
  const arcZ = (a: Arch, s: number) => a.crown - a.rise + a.rise * Math.sqrt(Math.max(0, 1 - ((s - a.mid) / a.half) ** 2))
  /** A closed piece between two stations, from its own feet up to the plate. */
  const piece = (p: Part, A: Station, B: Station, c0: number, c1: number, lo: number[], hi: number[], caps: boolean[], skip: number[] = []) =>
    hexa(p, [at(A, c0, lo[0]), at(A, c1, lo[1]), at(A, c1, hi[0]), at(A, c0, hi[0])],
      [at(B, c0, lo[2]), at(B, c1, lo[3]), at(B, c1, hi[1]), at(B, c0, hi[1])], { capA: caps[0], capB: caps[1], skip })
  for (let i = 0; i < sts.length - 1; i++) {
    const A = sts[i], B = sts[i + 1], first = i === 0, last = i === sts.length - 2
    const hi = [road(A.s) - PLATE, road(B.s) - PLATE], m = (A.s + B.s) / 2, a = inArch(m)
    const kind = (j: number) => (sts[j] && sts[j + 1] ? inArch((sts[j].s + sts[j + 1].s) / 2) : undefined)
    const caps = [first ? true : kind(i - 1) !== a, last ? true : kind(i + 1) !== a]
    const feet = (c0: number, c1: number) => [g(A, c0), g(A, c1), g(B, c0), g(B, c1)]
    const arc = a ? [arcZ(a, A.s), arcZ(a, A.s), arcZ(a, B.s), arcZ(a, B.s)] : []
    const w = W - DEEP, under = [2]   // the floor below is the body's top
    if (a?.through) piece(k.pale, A, B, -W, W, arc, hi, caps, under)
    else {
      if (!a) piece(k.pale, A, B, -W, W, feet(-W, W), hi, caps, under)
      else {
        // The recess's back wall, a shade darker than the facing, in one piece.
        if (caps[0]) {
          const E = sts.find((S) => S.s > a.mid + a.half - 0.01)!
          piece(k.granite, A, E, -w, w, [g(A, -w), g(A, w), g(E, -w), g(E, w)], [hi[0], road(E.s) - PLATE], [false, false], under)
        }
        for (const sg of [-1, 1]) piece(k.pale, A, B, sg < 0 ? -W : w, sg < 0 ? -w : W, arc, hi, [false, false], [sg < 0 ? 1 : 3, 2])
      }
    }
  }
  for (let i = 0; i < long.length - 1; i++) {
    const A = long[i], B = long[i + 1], first = i === 0, last = i === long.length - 2
    const f0 = first && far === 'first', l0 = last && far === 'last'
    // The floor between the parapets, the same dark plate as the bridge's.
    k.steel.quad(...([[A, -1], [A, 1], [B, 1], [B, -1]] as [Station, number][]).map(([S, sg]) => at(S, sg * (W - 0.7), road(S.s) - PLATE)) as [V3, V3, V3, V3])
    // Parapet, and in the detail the cornice under it.
    for (const sg of [-1, 1]) {
      const band = (x0: number, x1: number, z0: number, z1: number) => {
        const [c0, c1] = [sg * x0, sg * x1].sort((p, q) => p - q), ra = road(A.s), rb = road(B.s)
        piece(k.pale, A, B, c0, c1, [ra + z0, ra + z0, rb + z0, rb + z0], [ra + z1, rb + z1], [first, last])
      }
      band(W - 0.7, W + 0.05, -PLATE - 0.1, 1.2)
      if (d) band(W - 0.1, W + 0.6, -1.7, -0.9)
    }
    const bar: Bar = (p, A, B, c0, c1, z0, z1, f, l) => {
      const s = (S: Station): V3[] => [at(S, c0, road(S.s) + z0), at(S, c1, road(S.s) + z0), at(S, c1, road(S.s) + z1), at(S, c0, road(S.s) + z1)]
      hexa(p, s(A), s(B), { capA: f, capB: l })
    }
    const lim = W - 0.75
    for (const [c0, c1, dz] of [[-lim, CYCLE[1], 0.15], [RAIL[0], RAIL[1], 0.3], [FOOT[0], lim, 0.15]] as [number, number, number][])
      if (d) bar(k.deck, A, B, c0, c1, -PLATE, dz, f0, l0)
      else top(k.deck, A, B, c0, c1, dz)
    if (d) for (const c of TRACKS) for (const dc of [-0.72, 0.72]) bar(k.steel, A, B, c + dc - 0.07, c + dc + 0.07, 0.3, 0.5, f0, l0)
  }
  // Piers on the walls, rising through the parapet.
  for (const s of piers) {
    const i = Math.max(1, sts.findIndex((b) => b.s >= s)), A = sts[i - 1], B = sts[i], t = (s - A.s) / (B.s - A.s)
    const du: P2 = [B.p[0] - A.p[0], B.p[1] - A.p[1]], l = Math.hypot(...du)
    const S: Station = { p: [A.p[0] + du[0] * t, A.p[1] + du[1] * t], e: [du[1] / l, -du[0] / l], s }, u: P2 = [du[0] / l, du[1] / l]
    const big = s === piers[0], hw = big ? 4.0 : 2.0, r = road(s)
    for (const sg of [-1, 1]) {
      const plan = (o: number): [number, number][] => planOf(ringAt(d, 0, 0, 0.9 + o, hw + o, 0, 0.2)).map(([a, b]) => {
        const q = at(S, sg * (W - 0.1) + a, 0)
        return [q[0] + u[0] * b, q[1] + u[1] * b]
      })
      if (!d) { footed(k.pale, ground, [{ plan: plan(0.2), z: 'ground' }, { plan: plan(0.2), z: r + (big ? 3.2 : 1.6) }], 60); continue }
      footed(k.pale, ground, [{ plan: plan(0), z: 'ground' }, { plan: plan(0), z: r - 1.8 }, { plan: plan(0.35), z: r - 1.6 }, { plan: plan(0.35), z: r - 0.8 },
        { plan: plan(0), z: r - 0.7 }, { plan: plan(0), z: r + (big ? 3.2 : 1.6) }], d ? 4 : 60)
    }
  }
}

function masonryRuns(k: Kit, d: boolean) {
  // South: from OSM's retaining walls to the end of the outline. Piers about
  // every 32 m; the first two bays' arches show in the observatory photo,
  // Argyle Street passes right through (OSM's "Argyle Cut").
  const piers = [S_WALL - 4, ...[1, 2, 3, 4, 5, 6].map((i) => S_WALL - 4 - 32 * i)]
  const blind = (i: number): Arch => {
    const mid = (piers[i] + piers[i + 1]) / 2
    return { mid, half: 9.3, rise: 9.3, crown: road(mid) - 4.6, through: false }
  }
  const argyle: Arch = { mid: -815.4, half: 13.4, rise: 8.0, crown: road(815.4) - 4.0, through: true }
  const arches = [blind(0), blind(1), argyle]
  const ys = new Set<number>([SOUTH_Y, S_WALL])
  for (let y = SOUTH_Y; y < S_WALL; y += d ? 20 : 70) if (!arches.some((a) => Math.abs(y - a.mid) < a.half + 2)) ys.add(y)
  for (const a of arches) {
    const n = d ? 12 : 6
    // Even angles round the arch, so its haunches stay round.
    for (let j = 0; j <= n; j++) ys.add(a.mid - a.half * Math.cos((Math.PI * j) / n))
  }
  const south = [...ys].sort((a, b) => a - b).map((y): Station => ({ p: [0, y], e: [1, 0], s: y }))
  const long = pathStations([[0, SOUTH_Y], [0, S_WALL]], SOUTH_Y, d ? 84 : 300)
  masonry(k, d, south, long, EDGE, arches, d ? piers : piers.slice(0, 1), 'first')
  if (d) lamps(k, d, long, 36)
  // North: along OSM's outline round the Milsons Point curve; no photo shows
  // its walls, so they are the plain wall, cornice and parapet.
  const north = pathStations(NORTH_END, S_NORTH_ABUT, d ? 12 : 24)
  const sN = north[0].s, len = north[north.length - 1].s - sN
  masonry(k, d, north, north, EDGE, [], d ? [sN + 4, sN + len / 3, sN + (2 * len) / 3] : [sN + 4], 'last')
  if (d) lamps(k, d, north, 36)
}

// ---- Build ------------------------------------------------------------------------------

function build(d: boolean): Kit {
  const k = kit()
  arch(k, d)
  mainDeck(k, d)
  for (const s of [-1, 1]) {
    abutment(k, d, s)
    for (const x of [-PX, PX]) pylon(k, d, x, s * PY)
  }
  approaches(k, d)
  masonryRuns(k, d)
  return k
}

// Night: the pylons and abutments are floodlit; the arch is washed from the
// deck, brightest above it; the approach steel and masonry only faintly.
const stoneLit = (p: V3, n: V3) => (Math.abs(p[1]) < PY_OUT + 2 ? 1 : 0.25) * (n[2] > 0.7 ? 0.45 : 1.0) * (p[2] < 3 ? 0.5 : 1)
const steelLit = (p: V3, n: V3) => {
  if (Math.abs(p[1]) > HALF + 3) return 0.15
  if (p[2] < soffit(p[1]) - 0.5) return 0.3
  return (n[2] > 0.7 ? 0.55 : 0.9) * (0.75 + (0.25 * Math.min(1, (p[2] - 50) / 80)))
}

const STEEL = { ...finish('bridge-grey', 0x73777c), floodlight: steelLit }
const GRANITE = { ...finish('moruya-granite', 0xcabda6), floodlight: stoneLit }
const PALE = { ...finish('pale-granite', 0xddd2be), floodlight: stoneLit }
const DECK = finish('deck-grey', 0x9c9a95)
const LAMP = { name: 'lamp', color: 0x6d7075 }
const FLAG = { ...finish('flag-blue', 0x3d5488), floodlight: () => 0.8 }

const parts = (k: Kit) => [
  { part: k.steel, material: STEEL },
  { part: k.granite, material: GRANITE },
  { part: k.pale, material: PALE },
  { part: k.deck, material: DECK },
  { part: k.lamp, material: LAMP },
  ...(k.flag.triangles ? [{ part: k.flag, material: FLAG }] : []),
]

const extras = {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at mid-span on the water',
  bearing: 27.67, elevation: 0, hinges: [-HALF, HALF], trussPlanes: [-TX, TX],
  roadwayMidspan: road(0), roadwayAtPylons: road(PY), roadwaySouthAbutment: road(S_WALL),
  roadwayNorthAbutment: road(S_NORTH_ABUT), roadwaySouthEnd: road(835),
}

if (import.meta.main) {
  for (const [file, d, maxTris, maxBytes] of [
    ['sydney-harbour-bridge.glb', false, 6500, 250 * 1024],
    ['sydney-harbour-bridge.detail.glb', true, 40000, 1536 * 1024],
  ] as const) {
    const k = build(d)
    const l = parts(k)
    let tris = 0
    for (const { part } of l) tris += part.triangles
    const glb = writeGlb('Sydney Harbour Bridge', l, extras)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`)
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  }
}
