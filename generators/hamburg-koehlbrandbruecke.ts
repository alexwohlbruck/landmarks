/**
 * Köhlbrandbrücke (1974; Paul Boué, Egon Jux), the cable-stayed harbour
 * bridge over the Köhlbrand in Hamburg — procedural, CC0-1.0.
 * bun generators/hamburg-koehlbrandbruecke.ts
 *
 * The whole bridge as one placement, 3.6 km along its OSM man_made=bridge
 * outline (way/536703976): the Waltershof ramp's S-curve (prestressed
 * concrete box, 19 spans), the river bridge (steel box girder on 88 stays
 * from two blue A-shaped steel pylons on 37 m concrete piers, spans 97.5 +
 * 325 + 97.5 m), and the long Neuhof ramp (30 spans, then a 12-span ramp
 * bridge and a slab bridge where it curves north to land). Writes a low
 * model (pylons, girders, piers, four stays a fan and each fan as a faint
 * translucent sheet, lamp beads) and a detail model (all 88 stays, a box
 * section with webs and cantilevers, square parapets, road lamps on posts, the
 * pylons' red warning lights), which a map draws from detailZoom 16 up.
 *
 * Frame: x across the bridge (+x to the right going east), y along the main
 * span toward Neuhof, z up, metres; origin at midspan on the water. Placed at
 * bearing 101.54, the line between the two pylons. The ramps leave that line
 * and follow OSM's carriageways (tables below).
 *
 * The map owns the roadways: nothing is drawn at road level. The girder's
 * closed top lies 0.3 m under the roadway between the parapets (so its box
 * is a closed solid without a road surface), the parapets stand 1.0 m above
 * it, and every member is a closed solid.
 *
 * Height. z = 0 is the Köhlbrand's water as the map's terrain draws it
 * (Mapterhorn reads 0 on the river; readings a few tenths below are held at
 * 0). The roadway the model is built to, ESTIMATED (no lidar or survey for
 * the deck is open; LGV's DGM1 is bare earth):
 * - crest 60.5 m at midspan: 53 m clearance over MThw (Wikipedia) + MThw
 *   about 2.1 m above the water datum + the 3.52 m girder + surfacing;
 *   a crest curve of radius 2125 m to the 4 % grades over 170 m;
 * - 55.9 m at the pylons. Check: Dirtsc's "Ansicht Neuhof 01" scales the
 *   deck at 53.7 m and the pier top at 37.4 m against the published 135 m
 *   pylon (+2.1 m) and 37 m piers; "Hamburg 2024 2" gives 53 m;
 * - Waltershof ramp: a steady 3.7 % down to 13.5 m at its end (published
 *   maximum 4 %; ground there 8.5 m);
 * - Neuhof ramp: 4 % down to about 20 m at s = 2360, nearly level (0.36 %)
 *   to the end of the 30 main spans at s = 3063 (HP L4324 shows this part
 *   as a low viaduct about 10 m over the port ground), 2.6 % down the
 *   twelve-span ramp bridge to 7.3 m at s = 3455, and 6.7 m at the end; the
 *   grade breaks rounded over 160 m.
 * OSM has no height or ele on the bridge, so the map guesses its roadway from
 * the ground; until ele tags are added (docs/bridge-heights.md) the map's
 * roadway will not sit on this model's girders.
 *
 * Sources:
 * - OSM (ODbL): the outline way/536703976 (man_made=bridge, wikidata
 *   Q520613), the carriageways (centreline tables), no building or tower
 *   mapped inside it.
 * - LGV Hamburg orthophoto 2024 (DOP, 20 cm; Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0): the pylons' plan
 *   positions (their crossbeams, 324.5 m apart against the published 325 m),
 *   the anchor and bearing, the deck's plan along the whole outline.
 * - Mapterhorn terrain (as the map draws it): the ground under every pier and
 *   abutment, tables G0/GL/GR.
 * - Published (de.wikipedia "Köhlbrandbrücke"): total 3618 m; river bridge
 *   520 m, spans 97.5/325/97.5 m, steel single-cell box 3.52 m deep, deck
 *   17.2-17.6 m wide; 88 stays in fans; steel pylons on 37 m reinforced
 *   concrete piers, 135 m above MThw; clearance 53 m over MThw; Waltershof
 *   ramp 1048 m, 19 spans 8 x 70, 60, 2 x 50, 7 x 42, 34 m, box 3.55 m;
 *   Neuhof ramp 2050 m: main ramp 30 spans (35, 27 x 50, 55, 60 m), box
 *   3.0 m, max grade 4 %, a twelve-span ramp bridge (25.6-36.5 m, 2.0 m
 *   deep) and a 153.5 m slab bridge; opened 1974.
 * - Photos (Wikimedia Commons, all evidence):
 *   - "Köhlbrandbrücke Ansicht Neuhof 01.jpg", Dirtsc, CC BY-SA 4.0: the
 *     west pylon from the NE on the river; deck/pier/pylon heights, the
 *     S-curve's tall piers.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B6hlbrandbr%C3%BCcke_Ansicht_Neuhof_01.jpg
 *   - "Köhlbrandbrücke Ostpylon.jpg", Dirtsc, CC BY-SA 3.0: the east pylon
 *     from the NW: the knee and crossbeam about 5 m under the girder, the
 *     legs meeting at about 105 m, the notched top, stay anchorages from
 *     about 107 to 124 m, the side span's outer stays drawn together over the
 *     end pier; single lamps on posts on both parapets.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B6hlbrandbr%C3%BCcke_Ostpylon.jpg
 *   - "2013-06-08 Projekt Heißlufftballon DSCF7590.jpg" and "...DSCF7600.jpg",
 *     Martina Nolte, CC BY-SA 3.0 de: aerials; the A in the cross-bridge
 *     plane with the legs well outside the deck, the two stay planes from the
 *     shaft to the deck edges, the tapered piers, the ramps' blade piers,
 *     the ramps' double road lamps on posts in the median.
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Flufftballon_DSCF7590.jpg
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Flufftballon_DSCF7600.jpg
 *   - "Köhlbrandbrücke (Hamburg).1.phb.ajb.jpg" and ".3.phb.ajb.jpg",
 *     Ajepbah, CC BY-SA 3.0 de: both pylons from above, pier taper.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B6hlbrandbr%C3%BCcke_(Hamburg).3.phb.ajb.jpg
 *   - "Hamburg 2024 2.jpg", Berlinschneid, CC BY-SA 4.0: the east pylon from
 *     the water, its lower V and the Neuhof ramp's piers.
 *     https://commons.wikimedia.org/wiki/File:Hamburg_2024_2.jpg
 *   - "HP L4324.JPG", Alchemist-hp, CC BY-SA 3.0: the Neuhof ramp's low
 *     eastern part.  https://commons.wikimedia.org/wiki/File:HP_L4324.JPG
 *   - "Phb dt 8043 Breslauer Str.jpg", Dirtsc, CC BY-SA 3.0: the Neuhof end.
 *     https://commons.wikimedia.org/wiki/File:Phb_dt_8043_Breslauer_Str.jpg
 *   - "Köhlbrandbrücke-Nacht-(Hamburg)-msu-2021-4815.jpg", Matthias Süßen,
 *     CC BY-SA 4.0: at night only the road lamps are lit, each visibly on its post,
 *     opposite each other on both parapets of the river bridge, about 8 m over
 *     the deck and about 27 m apart; the pylons stay dark but for small red warning
 *     lights at the top and halfway up the legs.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B6hlbrandbr%C3%BCcke-Nacht-(Hamburg)-msu-2021-4815.jpg
 *
 * Estimated from the photos, scaled by the published heights:
 * - pylon: concrete pier 19 x 12 m at its foot tapering to 16 x 9 m at 37 m;
 *   steel legs 3.2 x 4.6 m, one mitred member each, from a sill on the pier
 *   top (+-5.6 m) out to +-12.8 m at a knee 7 m under the roadway, a crossbeam
 *   there with two bearing blocks under the girder, then in to meet at 103.5 m
 *   and run into the shaft's faces at 108 m; a 4.6 m square shaft to 133.5 m and two prongs to 137.5 m (the notched top);
 * - stays: 11 a fan, anchored on the shaft from 107 to 124 m, landing
 *   inside the parapets from 14 to 150 m out on the main span and 13 to 96 m on
 *   the side spans, the last two close together over the end pier; drawn 0.42 m thick in the detail model (real ones up to
 *   0.10 m), 0.75 m in the low one;
 * - approach piers: single columns 7.5 x 3.6 m (Waltershof), 7.0 x 3.2 m
 *   (Neuhof main ramp), 6.0 x 2.2 m (ramp bridge); over the last 170 m,
 *   where the deck is under 1.5 m over the ground, a continuous landing
 *   wall; 8.4 x 4.4 m at the river bridge's ends; span lengths as published, scaled a few tenths of a percent to the drawn line;
 * - the deck widens to the carriageways' spread at the Neuhof end.
 * - Colours: the pylons' sky blue, the concrete's warm grey, the steel
 *   girder's grey-blue, from the photos, pulled to the palette's lightness.
 *
 * Doubts:
 * - The landing wall under the last 170 m stands in for whatever really
 *   carries the slab bridge there (no photo shows it clearly).
 * - The roadway profile on the ramps is estimated (above); the Neuhof ramp
 *   most of all. The map's own roadway has no OSM heights to follow.
 * - The stays' count per fan follows the published 88; their spacing on the
 *   shaft and the deck is read from photos, not drawings.
 * - The A's legs are drawn straight; the real legs bend slightly at the
 *   deck. Bearings, expansion joints, gantries and the inspection travellers
 *   are not drawn.
 * - The Breslauer Straße and Neuhöfer Damm ramp viaducts at the Neuhof end
 *   are separate structures and not drawn; where the outline grazes them the
 *   map may lose their piers.
 *
 * Night. Every light stands on something: in the detail model on an 8 m post
 * with an arm (single lamps on both parapets of the river bridge, double ones
 * in the ramps' median, every 27 m), and the posts carry a floodlight share as
 * lit by their own lamps, so they still show after dark. The low model has no
 * bytes left for posts: its lamps are a light line set into the parapets' tops.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { bead, face, footedLoft, merged, stations, type LoftRing } from './bridge-kit'
import { beam, countParts, one } from './sf-golden-gate-bridge'
import { finish } from './palette'

// ---- Evidence tables -----------------------------------------------------------
//
// The centreline every 10 m from the Waltershof end (s = 0) to the Neuhof end
// (s = 3600), in this frame: the midline of the two one-way carriageways of
// OSM (eastbound 689900174 … 18574279, westbound 37125876 … 26037499),
// smoothed over 30 m. G0/GL/GR: the map's ground (Mapterhorn) under the line
// and 12 m to its left and right, metres above its water (the Köhlbrand
// reads 0). GAP: how far apart the carriageways' centre lines run.
const CX = [
  607.8,612.7,617.3,621.3,624.9,627.9,630.4,632.3,633.8,634.6,635,634.7,633.9,632.5,630.6,628.2,625.1,621.6,617.6,613,608,602.3,596.2,589.6,
  582.6,575.2,567.6,559.7,551.6,543.2,534.6,525.8,516.8,507.7,498.5,489.2,479.9,470.6,461.2,451.8,442.3,432.8,423.4,413.9,404.4,395,385.5,376,
  366.6,357.1,347.6,338.2,328.7,319.2,309.8,300.3,290.8,281.4,271.9,262.4,253,243.7,234.4,225.1,215.9,206.8,197.8,188.8,180.1,171.4,162.9,154.6,
  146.4,138.3,130.5,122.8,115.4,108.1,101,94.1,87.5,81,74.8,68.8,63,57.5,52.2,47.2,42.4,37.8,33.5,29.5,25.7,22.2,19,16,
  13.3,10.9,8.8,7,5.4,4.1,3.1,2.3,1.6,1.2,0.9,0.8,0.7,0.7,0.6,0.6,0.5,0.5,0.4,0.4,0.3,0.3,0.2,0.2,
  0.1,0.1,0.1,0,0,-0.1,-0.1,-0.2,-0.2,-0.3,-0.3,-0.4,-0.4,-0.5,-0.5,-0.6,-0.6,-0.7,-0.7,-0.7,-0.8,-0.8,-0.9,-0.9,
  -1,-1,-1.1,-1.1,-1.1,-1.1,-1.1,-1.1,-1.1,-1.1,-1,-0.8,-0.4,0,0.4,0.9,1.4,1.9,2.5,3.2,4,4.8,5.7,6.6,
  7.5,8.5,9.5,10.6,11.7,12.9,14.2,15.6,17,18.6,20.1,21.7,23.2,24.8,26.4,27.9,29.5,31.1,32.7,34.2,35.8,37.4,38.9,40.5,
  42.1,43.6,45.2,46.8,48.3,49.9,51.5,53,54.6,56.2,57.8,59.3,60.9,62.5,64,65.6,67.2,68.7,70.3,71.9,73.4,75,76.6,78.1,
  79.7,81.3,82.8,84.4,86,87.5,89.1,90.7,92.2,93.8,95.4,97,98.5,100.1,101.7,103.2,104.8,106.4,107.9,109.5,111.1,112.6,114.2,115.8,
  117.3,118.9,120.5,122,123.6,125.2,126.8,128.3,129.9,131.4,133,134.6,136.2,137.7,139.3,140.9,142.4,144,145.6,147.1,148.7,150.3,151.8,153.4,
  155,156.5,158.1,159.7,161.2,162.8,164.4,165.9,167.5,169.1,170.7,172.2,173.8,175.4,176.9,178.5,180.1,181.6,183.2,184.8,186.3,187.9,189.5,191,
  192.6,194.2,195.8,197.3,198.9,200.5,202.1,203.7,205.2,206.8,208.4,210,211.6,213.3,215,216.7,218.4,220.2,221.9,223.6,225.4,227.2,229,230.8,
  232.6,234.3,236.1,237.9,239.7,241.7,243.7,245.8,247.8,249.8,251.6,252.9,253.8,254.1,253.8,253.1,251.8,250.1,247.8,245.1,242,238.3,234.2,229.7,
  224.7,219.3,213.4,207.2,200.5,193.5,186.2,178.5,170.6,162.6,154.4,146.1,137.6,128.8,119.8,110.7,101.5,92.1,82.5,72.9,63.1,53.2,43.3,33.4,
  23.4,
]
const CY = [
  -949.9,-941.2,-932.3,-923.2,-913.8,-904.3,-894.6,-884.8,-874.9,-864.9,-854.9,-844.9,-835,-825.1,-815.3,-805.6,-796,-786.7,-777.5,-768.6,-760,-751.7,-743.9,-736.4,
  -729.2,-722.4,-716,-709.8,-704,-698.5,-693.4,-688.7,-684.3,-680.3,-676.4,-672.6,-668.9,-665.3,-661.8,-658.5,-655.3,-652.1,-648.9,-645.6,-642.4,-639.2,-636,-632.8,
  -629.5,-626.3,-623.1,-619.9,-616.7,-613.4,-610.2,-607,-603.8,-600.6,-597.3,-594,-590.6,-587.1,-583.5,-579.7,-575.8,-571.6,-567.4,-562.9,-558.1,-553.1,-547.8,-542.3,
  -536.6,-530.6,-524.4,-518,-511.3,-504.5,-497.4,-490.1,-482.7,-475,-467.2,-459.2,-451,-442.7,-434.2,-425.6,-416.8,-407.9,-398.9,-389.7,-380.5,-371.1,-361.6,-352.1,
  -342.5,-332.8,-323,-313.2,-303.3,-293.4,-283.4,-273.4,-263.5,-253.5,-243.5,-233.5,-223.5,-213.5,-203.5,-193.5,-183.5,-173.5,-163.5,-153.5,-143.5,-133.5,-123.5,-113.5,
  -103.5,-93.5,-83.5,-73.5,-63.5,-53.5,-43.5,-33.5,-23.5,-13.5,-3.5,6.5,16.5,26.5,36.5,46.5,56.5,66.5,76.5,86.5,96.5,106.5,116.5,126.5,
  136.5,146.5,156.5,166.5,176.5,186.5,196.5,206.5,216.5,226.5,236.5,246.5,256.5,266.5,276.5,286.5,296.5,306.4,316.4,326.4,336.4,346.3,356.3,366.3,
  376.2,386.2,396.1,406.1,416,425.9,435.8,445.7,455.6,465.5,475.4,485.3,495.1,505,514.9,524.8,534.7,544.5,554.4,564.3,574.2,584,593.9,603.8,
  613.7,623.5,633.4,643.3,653.2,663,672.9,682.8,692.7,702.5,712.4,722.3,732.2,742.1,751.9,761.8,771.7,781.6,791.4,801.3,811.2,821.1,830.9,840.8,
  850.7,860.6,870.5,880.3,890.2,900.1,910,919.8,929.7,939.6,949.5,959.3,969.2,979.1,989,998.8,1008.7,1018.6,1028.5,1038.3,1048.2,1058.1,1068,1077.8,
  1087.7,1097.6,1107.5,1117.4,1127.2,1137.1,1147,1156.9,1166.7,1176.6,1186.5,1196.4,1206.2,1216.1,1226,1235.9,1245.8,1255.6,1265.5,1275.4,1285.2,1295.1,1305,1314.9,
  1324.8,1334.6,1344.5,1354.4,1364.3,1374.1,1384,1393.9,1403.8,1413.6,1423.5,1433.4,1443.3,1453.2,1463,1472.9,1482.8,1492.7,1502.5,1512.4,1522.3,1532.2,1542,1551.9,
  1561.8,1571.7,1581.5,1591.4,1601.3,1611.2,1621,1630.9,1640.8,1650.7,1660.5,1670.4,1680.3,1690.1,1700,1709.8,1719.7,1729.5,1739.4,1749.2,1759.1,1768.9,1778.8,1788.6,
  1798.4,1808.3,1818.1,1828,1837.8,1847.6,1857.4,1867.2,1877,1886.8,1896.6,1906.5,1916.5,1926.5,1936.5,1946.4,1956.3,1966.2,1975.9,1985.6,1995,2004.4,2013.5,2022.4,
  2031.1,2039.5,2047.6,2055.4,2062.8,2070,2076.7,2083.1,2089.3,2095.2,2101,2106.6,2111.8,2116.6,2121,2125.2,2129,2132.4,2135.4,2137.9,2140,2141.8,2143.1,2144.2,
  2145.2,
]
const G0 = [
  8.6,8.5,8.4,8.3,8.3,8.4,8.8,9.3,9.9,10.3,10.5,10.6,10.6,10.6,10.4,9.9,9.4,9.2,9.6,10.3,11.2,11.9,12.4,12.7,
  12.8,12.7,12.5,12.2,12.1,11.8,11.1,10,8.8,7.8,7.1,6.7,6.5,6.5,7,7.7,8.6,9.4,9.8,9.7,9.2,8.2,6.6,4.6,
  2.7,1.3,0.6,0.3,0.1,0.1,0,0,0,0,0,0,0,0.1,0,0,0,0.1,0.1,0.2,0.5,0.7,0.9,1.1,
  1.3,1.4,1.5,1.4,1.2,1.1,1.1,1.1,1,0.8,0.4,0.1,-0.2,-0.4,-0.4,-0.2,0.4,1.1,1.9,2.6,3.2,3.8,4.5,5,
  5.5,6.1,6.6,7.1,7.7,8.3,8.9,9.2,9,8.4,7.7,7.3,7,6.3,5.1,3.6,2.3,1.4,0.7,0.3,0.1,0,0,0,
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2,0.6,
  1.4,2.4,3.6,4.8,5.9,6.7,7.1,7.4,7.6,7.8,8.1,8.1,8.2,8.2,8.1,8.1,8.1,8.1,8.3,8.8,9.3,9.8,9.6,9.2,
  8.7,8.3,7.9,7.4,6.5,5.6,4.9,4.5,4.2,4.1,4,4,4,4,3.9,3.5,3,2.4,1.9,1.4,1.1,0.9,0.6,0.2,
  -0.1,-0.1,0,0.1,0.2,0.3,0.5,0.7,1,1.3,1.6,2.2,2.9,3.8,4.9,6.1,7.3,8.5,9.4,10.1,10.5,10.6,10.6,10.7,
  11,11.3,11.7,11.9,12,11.8,11.4,10.9,10.5,10.2,10.2,10.3,10.4,10.3,10.2,10.3,10.4,10.5,10.8,11.2,11.7,12.2,12.4,12,
  10.9,9.7,8.8,8.6,8.9,9.5,10.2,10.7,10.8,10.5,10.2,9.9,9.9,10.1,10.2,10.1,9.8,9.6,9.5,9.6,9.8,9.9,10.1,10.1,
  10.1,9.9,9.5,9.2,8.9,8.8,8.8,9,9.1,9.2,9.2,9.2,9,9,9,9.2,9.4,9.7,9.9,9.9,10,10.2,10.4,10.4,
  10.5,10.6,10.7,10.7,10.5,10.1,9.6,9.2,9.2,9.4,9.7,9.9,10,9.9,9.6,9.3,9.3,9.4,9.7,10,10.1,10.1,10,9.9,
  9.8,9.9,9.9,9.3,8.3,7.5,6.8,6.1,5.8,5.6,5.7,5.6,5.5,5.5,5.5,5.5,5.4,5.5,5.5,5.5,5.4,5.3,5.3,5.3,
  5.3,5.3,5.4,5.4,5.4,5.3,5.2,5.2,5.4,5.6,5.5,5.4,5.4,5.2,5.2,5.4,5.2,5,4.9,4.8,4.5,4.4,5.3,4.3,
  4.5,
]
const GL = [
  8.2,8.2,8.1,8.1,8.2,8.3,8.5,8.8,9.4,9.9,10.2,10.4,10.4,10.3,10,9.6,9.1,9,9.2,9.8,10.4,10.9,11.4,11.8,
  12.1,12.3,12.4,12.4,12.3,11.9,11.3,10.3,9.3,8.3,7.6,7.2,7,7.1,7.5,8,8.5,8.7,8.6,8.3,7.5,6.4,4.9,3.3,
  1.8,0.8,0.3,0.1,0.1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.1,0.2,0.4,0.6,0.7,
  0.8,1,1.1,1.1,1.1,1,1.1,1.1,1.2,1.2,1,0.6,0.2,-0.1,-0.3,-0.2,0.3,1,1.7,2.4,3,3.7,4.3,5,
  5.5,5.9,6.3,6.8,7.4,8,8.6,8.8,8.4,7.5,6.5,5.7,5,4.3,3.2,2,1,0.5,0.2,0.1,0,0,0,0,
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.1,0.3,0.9,
  1.8,2.9,4.2,5.5,6.6,7.4,7.8,8,8.2,8.4,8.5,8.5,8.5,8.4,8.2,8,7.8,7.8,8,8.5,9.2,9.6,9.6,9.1,
  8.8,8.6,8.4,8.1,7.5,6.7,6.1,5.7,5.4,5.1,4.8,4.7,4.8,5,5,4.7,4.2,3.5,2.8,2.2,1.9,1.7,1.6,1.6,
  1.5,1.5,1.5,1.5,1.4,1.4,1.6,1.8,2,2.2,2.5,2.9,3.5,4.3,5.2,6.1,7.1,8,8.8,9.3,9.7,9.8,9.8,9.9,
  10,10.2,10.4,10.8,11.1,11.2,11.1,10.8,10.3,9.9,9.7,9.7,9.7,9.7,9.8,9.9,10.1,10.1,10.1,10.3,10.7,11.2,11.6,11.3,
  10.4,9.3,8.5,8.3,8.4,9,9.6,10.2,10.4,10.2,9.9,9.6,9.5,9.5,9.5,9.3,9.2,9.1,9.1,9.2,9.3,9.4,9.6,9.6,
  9.6,9.6,9.3,9.1,8.8,8.6,8.5,8.6,8.8,9,9.2,9.2,9.1,9,9,9,9.1,9.3,9.5,9.8,9.8,9.9,9.9,9.8,
  9.8,10,10.2,10.3,10.2,9.9,9.4,9.2,9.2,9.3,9.6,9.9,10.1,10.1,10.1,9.9,9.8,9.8,9.9,9.9,10,10,10,9.8,
  9.7,9.8,9.6,8.8,7.8,7.1,6.3,5.7,5.6,5.6,5.8,5.9,5.6,5.5,5.6,5.5,5.4,5.4,5.4,5.4,5.4,5.3,5.2,5.2,
  5.2,5.2,5.3,5.3,5.2,5.2,5.2,5.2,5.2,5.8,5.5,5.4,5.4,5.4,5.4,5.3,5.3,5.3,5.2,5.2,5.2,5.2,5.2,5.1,
  5.1,
]
const GR = [
  8.5,8.3,8.1,7.9,7.9,8.1,8.5,9.2,9.8,10.2,10.3,10.3,10.4,10.6,10.4,9.8,9.1,8.7,8.9,9.9,11.3,12.4,13.1,13.2,
  13,12.4,11.8,11.1,10.8,10.4,9.7,8.7,7.6,6.9,6.4,6.1,6,6.1,6.6,7.7,8.9,10.1,10.8,11.1,11,10.4,8.9,6.8,
  4.4,2.5,1.4,0.8,0.5,0.2,0.1,0,0,0,0.1,0.1,0.2,0.2,0.2,0.1,0.1,0.2,0.3,0.5,0.7,1,1.2,1.5,
  1.6,1.7,1.6,1.5,1.3,1.2,1.2,1.1,0.9,0.5,0,-0.3,-0.4,-0.4,-0.2,0.2,0.8,1.5,2.2,2.8,3.5,4,4.6,5.2,
  5.7,6.2,6.8,7.3,7.8,8.4,8.9,9.3,9.3,9.1,8.8,8.6,8.4,7.8,6.7,5.3,3.9,2.7,1.5,0.6,0.2,0,0,0,
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.1,0.4,
  1,1.8,2.9,4,5,5.8,6.4,6.8,7.2,7.4,7.6,7.8,7.8,7.9,8,8.1,8.2,8.3,8.4,8.6,9,9.3,9.3,8.9,
  8.4,8,7.3,6.6,5.7,4.9,4.3,3.9,3.8,3.7,3.6,3.6,3.6,3.5,3.4,3.2,2.9,2.5,2.1,1.7,1.4,1.1,0.8,0.3,
  0.1,0.1,0.1,0.1,0.1,0.2,0.4,0.7,1.1,1.5,1.9,2.4,3,3.9,4.9,6.1,7.4,8.6,9.6,10.2,10.4,10.4,10.6,10.8,
  11.1,11.5,11.7,11.6,11.4,11,10.5,10,9.7,9.7,9.8,9.9,9.9,9.8,9.8,9.9,10.1,10.4,10.8,11.2,11.5,11.7,11.7,11.2,
  10.3,9.2,8.5,8.4,8.7,9.2,9.8,10.2,10.2,9.9,9.6,9.4,9.5,9.8,10,9.9,9.6,9.4,9.4,9.4,9.5,9.6,9.5,9.4,
  9.2,9,8.7,8.5,8.4,8.5,8.6,8.7,8.7,8.7,8.6,8.4,8.3,8.4,8.5,8.8,9.1,9.2,9.3,9.3,9.4,9.7,10,10.2,
  10.2,10.1,10,9.9,9.7,9.4,9,8.8,8.8,8.9,9,9.1,9,8.8,8.6,8.3,8.2,8.4,8.7,8.9,8.9,8.9,8.9,8.9,
  9.1,9.3,9.4,9,8.3,7.5,6.9,6.4,5.9,5.6,5.7,5.5,5.5,5.5,5.6,5.5,5.6,5.5,5.6,5.5,5.4,5.2,5.4,5.4,
  5.4,5.4,5.5,5.4,5.5,5.5,5.4,5.4,5.4,5.4,5.4,5.4,5.3,5.2,5.2,5.3,5.4,5.4,5.2,5.1,5.1,5.1,5.1,5.1,
  5.9,
]
const GAP = [
  9.8,9.2,8.7,8.3,8.1,7.8,7.6,7.6,7.6,7.7,7.8,7.9,7.9,7.9,7.9,7.8,7.9,7.9,7.9,7.8,7.8,7.9,8.1,8,
  8.1,8.4,8.6,8.7,8.7,8.7,8.5,8.3,8,7.8,7.9,8,8,8,8,7.9,7.8,7.8,7.7,7.7,7.7,7.6,7.6,7.5,
  7.5,7.5,7.4,7.4,7.3,7.3,7.3,7.2,7.2,7.1,7.1,7.2,7.3,7.4,7.6,7.7,7.8,8,8.2,8.2,8.3,8.3,8.3,8.2,
  8.2,8.1,8.1,8,8.1,7.9,8,8,7.9,7.9,7.9,7.8,7.8,7.8,7.8,7.7,7.7,7.6,7.6,7.6,7.4,7.4,7.4,7.3,
  7.2,7.3,7.3,7.2,7.2,7.1,7.1,7.1,7,7.1,7,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,
  6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8,
  6.8,6.8,6.8,6.8,6.8,6.8,7,7.1,7.2,7.3,7.4,7.3,7,6.8,6.6,6.7,6.7,6.7,6.8,6.8,6.9,6.9,7,7.1,
  7.2,7.1,7.1,7,6.9,7,6.9,6.9,7,7,7,7,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,
  7.1,7.1,7.1,7.1,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.3,7.3,7.3,
  7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,
  7.4,7.4,7.4,7.4,7.4,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.6,7.6,7.6,
  7.6,7.6,7.6,7.6,7.6,7.6,7.6,7.6,7.6,7.6,7.6,7.6,7.6,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,
  7.7,7.7,7.7,7.7,7.7,7.8,7.8,7.9,7.9,8,8.1,8.1,8.2,8.3,8.6,8.8,9.1,9.3,9.5,9.9,10.3,10.6,11,11.4,
  11.7,12.1,12.5,12.8,13.1,13.2,12.4,11.7,10.9,10,9.6,9.3,9.1,8.9,8.8,8.8,8.9,9.1,9.2,9.3,9.5,9.7,9.9,10,
  10.1,10.2,10.2,10.2,10.3,10.3,10.2,10.1,10.4,11,11.4,11.9,12.5,13.1,13.6,14.1,14.7,15.3,16.2,16.7,17.1,16.9,16.9,16.6,
  16.5,
]

// ---- The centreline ------------------------------------------------------------

const STEP = 10                       // the tables above are 10 m apart along s
const S_END = (CX.length - 1) * STEP  // 3600 m
const S_MID = 1303.4                  // midspan (where the line crosses y = 0)
const S_W = S_MID - 260, S_E = S_MID + 260   // ends of the river bridge (97.5 + 325 + 97.5 m)
const PYLON = 162.5                   // half the main span

type St = { x: number; y: number; tx: number; ty: number; nx: number; ny: number }
/** Position, unit tangent and unit right-hand normal of the centreline at s. */
function at(s: number): St {
  const f = Math.min(Math.max(s / STEP, 0), CX.length - 1.0001), i = Math.floor(f), t = f - i
  const x = CX[i] + (CX[i + 1] - CX[i]) * t, y = CY[i] + (CY[i + 1] - CY[i]) * t
  const a = Math.max(i - 1, 0), b = Math.min(i + 2, CX.length - 1)
  let tx = CX[b] - CX[a], ty = CY[b] - CY[a]
  const L = Math.hypot(tx, ty); tx /= L; ty /= L
  return { x, y, tx, ty, nx: ty, ny: -tx }
}
const lerpArr = (A: number[], s: number) => {
  const f = Math.min(Math.max(s / STEP, 0), A.length - 1.0001), i = Math.floor(f)
  return A[i] + (A[i + 1] - A[i]) * (f - i)
}
/** Half the deck's width: 17.6 m, wider where the two carriageways spread at the Neuhof end. */
const halfWidth = (s: number) => Math.max(8.8, lerpArr(GAP, s) / 2 + 4.6)

/** The map's ground (Mapterhorn, metres above its water) at a point of the frame. */
function ground(x: number, y: number): number {
  let best = Infinity, bi = 0
  for (let i = 0; i < CX.length; i++) { const d = (CX[i] - x) ** 2 + (CY[i] - y) ** 2; if (d < best) { best = d; bi = i } }
  const st = at(bi * STEP)
  const along = (x - st.x) * st.tx + (y - st.y) * st.ty
  const s = Math.min(Math.max(bi * STEP + along, 0), S_END)
  const p = at(s), d = (x - p.x) * p.nx + (y - p.y) * p.ny
  const g0 = lerpArr(G0, s), gl = lerpArr(GL, s), gr = lerpArr(GR, s)
  const k = Math.min(Math.abs(d) / 12, 1)
  // never below the water (the DEM reads a few tenths under it in places)
  return Math.max(0, d < 0 ? g0 + (gl - g0) * k : g0 + (gr - g0) * k)
}

// ---- The roadway profile (estimated; see the header) ------------------------------

const CREST = 60.5, R_CREST = 2125, CREST_HALF = 85      // crest vertical curve over the river bridge
const W_GRADE = (CREST - CREST_HALF ** 2 / (2 * R_CREST) - 13.5) / (S_MID - CREST_HALF)   // 3.7 %, landing 13.5 m at the west end
/** Grade (rise per metre toward +s) on the Neuhof side, before smoothing. */
const eastGrade = (s: number) => s < 2358 ? -0.04 : s < 3063 ? -0.0036 : s < 3455 ? -0.026 : -0.004
const EAST: number[] = []   // road height every metre from the crest's east end
{
  const s0 = S_MID + CREST_HALF, z0 = CREST - CREST_HALF ** 2 / (2 * R_CREST)
  let z = z0
  for (let s = s0; s <= S_END + 1; s++) {
    EAST.push(z)
    // grade smoothed over 160 m so the breaks become vertical curves
    let g = 0
    for (let k = -80; k <= 80; k += 10) g += eastGrade(Math.max(s + k, s0 + 1) )
    g /= 17
    if (s - s0 < 80) g = -0.04 + (g + 0.04) * ((s - s0) / 80) ** 2
    z += g
  }
}
function road(s: number): number {
  const u = s - S_MID
  if (Math.abs(u) <= CREST_HALF) return CREST - u * u / (2 * R_CREST)
  const z1 = CREST - CREST_HALF ** 2 / (2 * R_CREST)
  if (u < 0) return z1 - W_GRADE * (-u - CREST_HALF)
  const f = u - CREST_HALF, i = Math.min(Math.floor(f), EAST.length - 2)
  return EAST[i] + (EAST[i + 1] - EAST[i]) * (f - i)
}
/** Depth of the girder below the roadway. */
function depth(s: number): number {
  if (s >= S_W && s <= S_E) return 3.52                       // steel box, river bridge
  if (s < S_W) return s < 80 ? 1.6 + (3.55 - 1.6) * s / 80 : 3.55   // Waltershof ramp, shallower over the abutment
  if (s < 3063) return 3.0                                     // Neuhof main ramp
  if (s < 3455) return 2.0 - 0.8 * (s - 3063) / 392           // the twelve-span ramp bridge
  return 1.2                                                   // the slab bridge at the Neuhof end
}

// ---- Parts ------------------------------------------------------------------------

const steelGirder = new Part()   // river bridge: steel box girder
const concrete = new Part()      // approach girders, piers, abutments, the pylons' piers
const blue = new Part()          // the steel pylons
const stays = new Part()         // detail: every stay
const lowStays = new Part()      // low: four stays per fan
const veil = new Part()          // low: the fans as translucent sheets
const lampsLow = new Part(), lampsDetail = new Part(), posts = new Part()
const aviation = new Part()      // detail: the pylons' red warning lights

const P = (st: St, d: number, z: number): V3 => [st.x + st.nx * d, st.y + st.ny * d, z]

/**
 * The deck structure swept along the centreline from s0 to s1: a closed
 * section (d across, h up from the roadway), CCW with d to the right. The
 * floor between the parapets lies 0.3 m under the map's roadway, so the
 * box is closed without drawing a road surface.
 */
function sweep(p: Part, s0: number, s1: number, step: number, section: (s: number) => [number, number][]) {
  const ss = stations(s0, s1, step)
  const ring = (s: number) => { const st = at(s), z = road(s); return { st, pts: section(s).map(([d, h]) => P(st, d, z + h)), sec: section(s) } }
  const rings = ss.map(ring)
  for (let k = 0; k + 1 < rings.length; k++) {
    const A = rings[k], B = rings[k + 1], n = A.pts.length
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const ed = A.sec[j][0] - A.sec[i][0], eh = A.sec[j][1] - A.sec[i][1], L = Math.hypot(ed, eh)
      const od = eh / L, oh = -ed / L   // outward normal of a CCW edge
      const st = A.st, nrm: V3 = [st.nx * od, st.ny * od, oh]
      face(p, A.pts[i], A.pts[j], B.pts[j], B.pts[i], nrm)
    }
  }
  // End caps: fans of triangles, wound to face back along -s and on along +s.
  for (const [R, sign] of [[rings[0], -1], [rings[rings.length - 1], 1]] as const) {
    const n: V3 = [R.st.tx * sign, R.st.ty * sign, 0]
    const poly = R.sec
    // ear-free cap: the section is a box with two parapet notches; split into convex pieces
    for (const piece of capPieces(poly)) for (let i = 1; i + 1 < piece.length; i++) {
      const a = R.pts[piece[0]], b = R.pts[piece[i]], c = R.pts[piece[i + 1]]
      const g = cross(sub(b, a), sub(c, a))
      if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] >= 0) p.tri(a, b, c); else p.tri(a, c, b)
    }
  }
}

/**
 * Convex pieces of a section, as index lists: everything below the floor
 * (one convex fan from the floor's two corners) and each parapet as its
 * own quad.
 */
let capPieces: (poly: [number, number][]) => number[][]

/** Low section: bottom, a slanted underside to the fascia, the fascia, a wedge parapet. */
function lowSection(s: number): [number, number][] {
  const hw = halfWidth(s), D = depth(s), b = Math.min(4.6, hw - 3)
  return [[-b, -D], [b, -D], [hw, -0.7], [hw, 1.0], [hw - 0.5, -0.3], [-(hw - 0.5), -0.3], [-hw, 1.0], [-hw, -0.7]]
}
/** Detail section: the box's webs and the cantilevers apart, a square parapet. */
function detailSection(s: number): [number, number][] {
  const hw = halfWidth(s), D = depth(s), b = Math.min(4.2, hw - 3.6), w = b + 0.9
  return [[-b, -D], [b, -D], [w, -Math.min(1.1, D - 0.3)], [hw, -0.55], [hw, 1.0], [hw - 0.45, 1.0], [hw - 0.45, -0.3],
    [-(hw - 0.45), -0.3], [-(hw - 0.45), 1.0], [-hw, 1.0], [-hw, -0.55], [-w, -Math.min(1.1, D - 0.3)]]
}
capPieces = (poly) => {
  const n = poly.length
  if (n === 8) return [[0, 1, 2, 4, 5, 7], [2, 3, 4], [5, 6, 7]]
  return [[0, 1, 2, 3, 6, 7, 10, 11], [3, 4, 5, 6], [7, 8, 9, 10]]
}

// ---- Piers --------------------------------------------------------------------------

/** Span lengths outward from the river bridge, scaled to the drawn line (Wikipedia, "Köhlbrandbrücke"). */
const WEST_SPANS = [...Array(8).fill(70), 60, 50, 50, ...Array(7).fill(42), 34]
const EAST_SPANS = [60, 55, ...Array(27).fill(50), 35, 35, 35, 35, 36.5, 36, 36, 36.4, 29.5, 30, 25.6, 26.5, 30]
/** Where the twelve-span ramp bridge ends and the slab bridge begins. */
const SLAB_START = 3455
/** From here on the deck is under 1.5 m over the ground: the landing wall carries it. */
const LANDING = 3430
const westPiers: number[] = [], eastPiers: number[] = []
{
  const kw = S_W / WEST_SPANS.reduce((a, b) => a + b, 0)
  let s = S_W
  for (const L of WEST_SPANS.slice(0, -1)) { s -= L * kw; westPiers.push(s) }
  const ke = (SLAB_START - S_E) / EAST_SPANS.reduce((a, b) => a + b, 0)
  s = S_E
  for (const L of EAST_SPANS) { s += L * ke; eastPiers.push(s) }
}

/**
 * Over the last 170 m the deck is less than 1.5 m over the ground (the ramp
 * landing): a continuous wall from the ground into the slab, in blocks
 * of about 12 m that follow the curve, so no stretch of deck hangs just over
 * the ground.
 */
function landingWall(p: Part, seg: number) {
  const n = Math.ceil((S_END - LANDING) / 12)
  for (let i = 0; i < n; i++) {
    const s0 = LANDING + (S_END - LANDING) * i / n, s1 = LANDING + (S_END - LANDING) * (i + 1) / n
    const a = at(s0), b = at(s1), W = 3.8
    const plan: [number, number][] = [
      [a.x - a.nx * W, a.y - a.ny * W], [a.x + a.nx * W, a.y + a.ny * W],
      [b.x + b.nx * W, b.y + b.ny * W], [b.x - b.nx * W, b.y - b.ny * W]]
    // wind CCW from above
    const area = plan.reduce((t, [x, y], k) => { const [X, Y] = plan[(k + 1) % 4]; return t + x * Y - X * y }, 0)
    if (area < 0) plan.reverse()
    const top = Math.min(road(s0) - depth(s0), road(s1) - depth(s1)) + 0.3
    footedLoft(p, footGround, [{ plan, z: 'ground' }, { plan, z: top }], seg)
  }
}

/** A column under the girder at s: plan `across` x `along`, from the ground into the girder's underside. */
function pier(p: Part, s: number, across: number, along: number, seg: number, taper = 0) {
  const st = at(s), top = road(s) - depth(s) + 0.3
  const corner = (a: number, b: number): [number, number] => [st.x + st.nx * a + st.tx * b, st.y + st.ny * a + st.ty * b]
  const rect = (A: number, B: number) => [corner(-A, -B), corner(A, -B), corner(A, B), corner(-A, B)]
  const plan = rect(across / 2, along / 2)
  const g = Math.min(...plan.map(([x, y]) => ground(x, y)))
  if (top - g < 0.05) return  // even a short block, so the girder never hangs just over the ground
  const rings: LoftRing[] = [{ plan: rect(across / 2 + taper, along / 2 + taper / 2), z: 'ground' }, { plan, z: top }]
  footedLoft(p, footGround, rings, seg)
}
/** The ground for a foot: the lowest reading within 4 m, so no corner stands over a dip the 10 m tables miss. */
const footGround = (x: number, y: number) =>
  Math.min(ground(x, y), ground(x + 4, y), ground(x - 4, y), ground(x, y + 4), ground(x, y - 4))

/** A convex solid between two matching rings, every face wound away from its centroid. */
function convexSolid(p: Part, A: V3[], B: V3[]) {
  const all = [...A, ...B], c: V3 = [0, 1, 2].map((k) => all.reduce((s, q) => s + q[k], 0) / all.length) as V3
  const tri = (a: V3, b: V3, d: V3) => {
    const g = cross(sub(b, a), sub(d, a)), m = sub([(a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3, (a[2] + b[2] + d[2]) / 3], c)
    if (g[0] * m[0] + g[1] * m[1] + g[2] * m[2] >= 0) p.tri(a, b, d); else p.tri(a, d, b)
  }
  const n = A.length
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(A[i], A[j], B[j]); tri(A[i], B[j], B[i]) }
  for (let i = 1; i + 1 < n; i++) { tri(A[0], A[i], A[i + 1]); tri(B[0], B[i], B[i + 1]) }
}

// ---- Pylons -----------------------------------------------------------------------------

const PIER_TOP = 37        // the concrete piers (published: 37 m)
const MERGE = 105, SHAFT_TOP = 133.5, TOP = 137.5   // legs meet; shaft; prongs (published 135 m over MThw, +2.1 m)
const FOOT_X = 5.6, KNEE_X = 12.8                   // leg centres at the pier top and at the knee under the deck
const LEG_A = 3.2, LEG_B = 4.6                      // leg section: across x along
const SHAFT = 4.6, JOIN = 108                       // the legs' outer faces run into the shaft's at JOIN

/** One pylon at s. Returns where a stay leaves the shaft on side `side` at height z. */
function pylon(s: number, detail: boolean) {
  const st = at(s), C = one(blue), K = one(concrete)
  const at3 = (d: number, z: number, b = 0): V3 => [st.x + st.nx * d + st.tx * b, st.y + st.ny * d + st.ty * b, z]
  const along: V3 = [st.tx, st.ty, 0]
  // The concrete pier, tapering, its foot on the ground (the shore).
  const corner = (a: number, b: number): [number, number] => [st.x + st.nx * a + st.tx * b, st.y + st.ny * a + st.ty * b]
  const rect = (A: number, B: number) => [corner(-A, -B), corner(A, -B), corner(A, B), corner(-A, B)]
  footedLoft(concrete, ground, [{ plan: rect(9.5, 6.0), z: 'ground' }, { plan: rect(8.0, 4.5), z: PIER_TOP }], detail ? 2.5 : 5)
  // The knee and its crossbeam stand about 6 m under the roadway (photos);
  // the girder rests on two bearing blocks on the crossbeam.
  const kneeZ = road(s) - 5.4
  // Each leg as one mitred member: its foot, the knee, and the taper into the shaft's own faces.
  const kz = kneeZ - 1.6, HB = LEG_B / 2, HA = LEG_A / 2
  for (const sd of [-1, 1]) {
    const solid = (poly: [number, number][]) => convexSolid(blue, poly.map(([d, z]) => at3(sd * d, z, -HB)), poly.map(([d, z]) => at3(sd * d, z, HB)))
    solid([[FOOT_X - HA, PIER_TOP - 0.4], [FOOT_X + HA, PIER_TOP - 0.4], [KNEE_X + HA, kz], [KNEE_X - HA, kz]])
    solid([[KNEE_X - HA, kz], [KNEE_X + HA, kz], [SHAFT / 2, JOIN], [0, JOIN], [0, MERGE - 1.5]])
  }
  // The steel sill the legs stand on, across the pier's top.
  beam(C, at3(-FOOT_X - 1.9, PIER_TOP + 0.35), at3(FOOT_X + 1.9, PIER_TOP + 0.35), 0.9, LEG_B + 0.6, along)
  // Crossbeam under the girder, between the knees.
  beam(C, at3(-KNEE_X + 0.6, kneeZ - 1.3), at3(KNEE_X - 0.6, kneeZ - 1.3), 2.4, LEG_B - 0.6, along)
  for (const sd of [-1, 1]) beam(C, at3(sd * 3.2, kneeZ - 0.3), at3(sd * 3.2, road(s) - depth(s) + 0.3), 1.6, 2.4, along)
  // The shaft above the legs, and the two prongs of its notched top.
  beam(C, at3(0, JOIN), at3(0, SHAFT_TOP), SHAFT, SHAFT, along)
  for (const b of [-1, 1]) {
    const prof = (d: number): V3[] => [at3(d, SHAFT_TOP - 0.3, b * 0.7), at3(d, SHAFT_TOP - 0.3, b * 2.3), at3(d, TOP, b * 2.3), at3(d, SHAFT_TOP + 1.2, b * 0.7)]
    convexSolid(blue, prof(-SHAFT / 2), prof(SHAFT / 2))
  }
  // The red warning lights of the night photo, set into the prongs' tips and the legs' outer faces.
  if (detail) for (const sd of [-1, 1]) {
    bead(aviation, at3(sd * 1.6, TOP, sd * 2.1), 0.5)
    const zl = 81, f = (zl - kz) / (JOIN - kz)
    bead(aviation, at3(sd * (KNEE_X + HA + (SHAFT / 2 - KNEE_X - HA) * f), zl), 0.5)
  }
  return (side: number, z: number): V3 => at3(side * (SHAFT / 2 - 0.4), z)
}

// ---- Stays ----------------------------------------------------------------------------------

const N_STAYS = 11, Z_LOW = 107, Z_HIGH = 124       // 88 stays: 2 pylons x 2 planes x 2 sides x 11
/** Where the stays land, metres from the pylon: evenly on the main span, drawn together over the end pier on the side span. */
const MAIN_LANDS = Array.from({ length: N_STAYS }, (_, k) => 14 + 13.6 * k)
const SIDE_LANDS = [13, 21, 29, 37, 45.5, 54, 63, 72, 81, 92.5, 96]
const STAY_D = 8.6                                   // stays land at the deck's edges, inside the parapets
function stayFans(anchor: (side: number, z: number) => V3, sp: number, detail: boolean) {
  const toMid = Math.sign(S_MID - sp)
  for (const side of [-1, 1])
    for (const [dir, lands] of [[toMid, MAIN_LANDS], [-toMid, SIDE_LANDS]] as [number, number[]][]) {
      const line: [V3, V3][] = []
      for (let k = 0; k < N_STAYS; k++) {
        const z = Z_LOW + ((Z_HIGH - Z_LOW) * k) / (N_STAYS - 1)
        const s = sp + dir * lands[k]
        const st = at(s)
        line.push([anchor(side, z), P(st, side * STAY_D, road(s) + 0.6)])
      }
      if (detail) for (const [a, b] of line) beam(one(stays), a, b, 0.42, 0.42, [0, 0, 1], 3)
      else {
        for (const k of [0, 4, 7, 10]) beam(one(lowStays), line[k][0], line[k][1], 0.75, 0.75, [0, 0, 1], 3)
        for (let k = 0; k + 1 < N_STAYS; k++) { const [t0, d0] = line[k], [t1, d1] = line[k + 1]; veil.tri(t0, d0, d1); veil.tri(t0, d1, t1) }
      }
    }
}

// ---- Lamps -------------------------------------------------------------------------------------

/**
 * The road lamps (aerial DSCF7600 and the night photo): on the river bridge
 * single lamps on posts on both parapets, opposite each other; on the ramps
 * double lamps on posts in the median. Every head sits on its post's arm and
 * every post stands in the parapet or in the deck's floor. The low model has
 * no room for posts: its beads are a light line set into the parapets' tops.
 */
const POST_H = 8, POST_W = 0.36, LAMP_GAP = 27
function lamps(detail: boolean) {
  if (!detail) {
    for (const side of [-1, 1])
      for (let s = 20 + (side > 0 ? 36 : 0); s < S_END - 20; s += 72) bead(lampsLow, P(at(s), side * (halfWidth(s) - 0.05), road(s) + 1.1), 0.6, true)
    return
  }
  const mast = (st: St, d: number, z0: number, zr: number, heads: number[]) => {
    const along: V3 = [st.tx, st.ty, 0], top = zr + POST_H
    beam(one(posts), P(st, d, z0), P(st, d, top), POST_W, POST_W, along)
    // one straight arm, rising a little, through the post's top to its head(s)
    const a = Math.min(0, ...heads), b = Math.max(0, ...heads)
    beam(one(posts), P(st, d + a, top - 0.12), P(st, d + b, top - 0.12), 0.24, 0.3, along)
    for (const h of heads) bead(lampsDetail, P(st, d + h, top - 0.2), 0.45)
  }
  const n = Math.round((S_E - S_W) / LAMP_GAP), gap = (S_E - S_W) / n
  for (let i = 0; i < n; i++) {
    const s = S_W + gap * (i + 0.5), st = at(s), hw = halfWidth(s), z = road(s)
    for (const side of [-1, 1]) mast(st, side * (hw - 0.22), z + 0.7, z, [-side * 1.5])
  }
  for (const [s0, s1] of [[12, S_W], [S_E, S_END - 12]]) {
    const m = Math.round((s1 - s0) / LAMP_GAP)
    for (let i = 0; i < m; i++) {
      const s = s0 + ((s1 - s0) * (i + 0.5)) / m
      mast(at(s), 0, road(s) - 0.5, road(s), [-1.7, 1.7])
    }
  }
}
/** Night: each post is lit by its own lamp, brightest at the top, so the heads never seem to hang in the air. */
const postLight = ([x, y, z]: V3) => {
  let best = Infinity, s = 0
  for (let i = 0; i < CX.length; i++) { const d = (CX[i] - x) ** 2 + (CY[i] - y) ** 2; if (d < best) { best = d; s = i * STEP } }
  const st = at(s), h = z - road(s + (x - st.x) * st.tx + (y - st.y) * st.ty)
  return h > 1.5 ? 0.85 : 0
}

// ---- Abutments ----------------------------------------------------------------------------------

function abutment(p: Part, s: number, sign: number, seg: number) {
  const st = at(s), hw = halfWidth(s)
  const corner = (a: number, b: number): [number, number] => [st.x + st.nx * a + st.tx * b, st.y + st.ny * a + st.ty * b]
  const b0 = sign > 0 ? -0.5 : -3.5, b1 = sign > 0 ? 3.5 : 0.5
  const plan = [corner(-hw, b0), corner(hw, b0), corner(hw, b1), corner(-hw, b1)]
  footedLoft(p, ground, [{ plan, z: 'ground' }, { plan, z: road(s) - 0.35 }], seg)
}

// ---- Build ---------------------------------------------------------------------------------------

function build(detail: boolean) {
  for (const p of [steelGirder, concrete, blue, stays, lowStays, veil, lampsLow, lampsDetail, posts, aviation]) { p.pos.length = 0; p.nrm.length = 0; p.uv.length = 0 }
  const sec = detail ? detailSection : lowSection
  const curved = detail ? 6 : 20, straight = detail ? 12 : 45
  // Waltershof ramp (S-curve), river bridge, Neuhof ramp (curving north at its end)
  sweep(concrete, 0, S_W, curved, sec)
  sweep(steelGirder, S_W, S_E, straight, sec)
  sweep(concrete, S_E, 3000, straight, sec)
  sweep(concrete, 3000, S_END, curved, sec)
  const seg = detail ? 2.5 : 6
  for (const s of westPiers) pier(concrete, s, 7.5, 3.6, seg, 0.6)
  for (const s of eastPiers.filter((t) => t < LANDING)) s < 3063 ? pier(concrete, s, 7.0, 3.2, seg, 0.5) : pier(concrete, s, 6.0, 2.2, seg)
  for (const s of [S_W, S_E]) pier(concrete, s, 8.4, 4.4, seg, 0.8)
  abutment(concrete, 0, -1, seg)
  abutment(concrete, S_END, 1, seg)
  landingWall(concrete, seg)
  for (const sp of [S_MID - PYLON, S_MID + PYLON]) stayFans(pylon(sp, detail), sp, detail)
  lamps(detail)
}

const BLUE = finish('pylon-blue', 0x4f88b8, 0.6)
const CONCRETE = finish('concrete', 0xcdc6b8)
const STEEL = finish('girder-steel', 0x8a96a3, 0.6)
const STAY = finish('stay-steel', 0x5e6670, 0.5)
const VEIL = { ...finish('stay-fan', 0x5e6670, 0.5), opacity: 0.18, doubleSided: true }
const LAMP = finish('lamp', 0x8c9196, 0.6)
const AVIATION = finish('neon-aviation', 0xc8342c)

const extras = {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at midspan, on the water',
  bearing: 101.54, elevation: 0,
  roadwayMidspan: +road(S_MID).toFixed(2), roadwayAtPylons: +road(S_MID + PYLON).toFixed(2),
  roadwayWestEnd: +road(0).toFixed(2), roadwayEastEnd: +road(S_END).toFixed(2),
}

const out: [string, number, number][] = []
for (const detail of [false, true]) {
  build(detail)
  const list = detail
    ? [{ part: merged(blue), material: BLUE }, { part: merged(concrete), material: CONCRETE }, { part: merged(steelGirder, posts), material: { ...STEEL, floodlight: postLight } },
      { part: merged(stays), material: STAY }, { part: merged(lampsDetail), material: LAMP }, { part: merged(aviation), material: AVIATION }]
    : [{ part: merged(blue), material: BLUE }, { part: merged(concrete), material: CONCRETE }, { part: merged(steelGirder), material: STEEL },
      { part: merged(lowStays), material: STAY }, { part: merged(veil), material: VEIL }, { part: merged(lampsLow), material: LAMP }]
  const file = detail ? 'hamburg-koehlbrandbruecke.detail.glb' : 'hamburg-koehlbrandbruecke.glb'
  const [maxTris, maxBytes] = detail ? [40000, 1536 * 1024] : [6500, 250 * 1024]
  const tris = countParts(list)
  const glb = writeGlb('Köhlbrandbrücke', list, extras)
  if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
  if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  out.push([file, tris, glb.length])
}
for (const [f, t, b] of out) console.log(`${f}: ${t} triangles, ${b} bytes`)
console.log(`roadway: midspan ${road(S_MID).toFixed(1)}, pylons ${road(S_MID - PYLON).toFixed(1)}/${road(S_MID + PYLON).toFixed(1)}, river-bridge ends ${road(S_W).toFixed(1)}/${road(S_E).toFixed(1)}, ends ${road(0).toFixed(1)}/${road(S_END).toFixed(1)}`)
