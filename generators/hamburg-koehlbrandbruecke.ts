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
 * 0). The roadway the model is built to is MEASURED: LGV Hamburg's surface
 * model DOM1 (1 m, 2022, heights over NHN), read across both carriageways and
 * fitted along 15 m either way, in table ROAD; the same survey is in
 * catalog/roadways/hamburg-koehlbrandbruecke.json, which holds the map's decks
 * to it:
 * - crest 58.5 m at midspan, 54.5 m at the pylons, 50.5 m at the river
 *   bridge's ends. Check: the published 53 m clearance over MThw (about 2.1 m
 *   above the datum) + the 3.52 m girder come to 58.6 m;
 * - Waltershof ramp: a steady 4.0 % (published maximum 4 %) down to 8.8 m at
 *   its end, where it lands;
 * - Neuhof ramp: 4 % down to 31 m at s = 2050, easing to 0.6 % at s = 2750
 *   (17 m) and 15.2 m at the end of the 30 main spans (s = 3068), nearly level to
 *   about 13.5 m at s = 3320, then 2.6 % down to 6.6 m at the end.
 * The last 100 m, where the carriageways part around a gap, are the mean of
 * both, read by hand. The road's crossfall in the ramps' curves (up to 0.25 m
 * from the middle to an edge) is left out: the deck is level across.
 *
 * Sources:
 * - OSM (ODbL): the outline way/536703976 (man_made=bridge, wikidata
 *   Q520613), the carriageways (centreline tables), no building or tower
 *   mapped inside it.
 * - LGV Hamburg DOM1 surface model 2022 (1 m; Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0): the roadway's height.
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
 *   (Neuhof main ramp), 6.0 x 2.2 m (ramp bridge); slab bridge on
 *   the same columns every 25 m, and over the last 50 m, where its underside
 *   is under 2 m over the ground, a continuous landing wall; 8.4 x 4.4 m at the river bridge's ends; span lengths as published, scaled a few tenths of a percent to the drawn line;
 * - the deck widens to the carriageways' spread at the Neuhof end.
 * - Colours: the pylons' sky blue, the concrete's warm grey, the steel
 *   girder's grey-blue, from the photos, pulled to the palette's lightness.
 *
 * Doubts:
 * - The slab bridge's columns and the landing wall under its last 50 m stand
 *   in for whatever really carries it there (no photo shows it clearly).
 * - Over the last 100 m the real deck is two slabs with 4-7 m of open air
 *   between them; the model fills the gap.
 * - The girders' depths are published, not measured: a surface model sees only
 *   the deck's top. The depths over the two landings are estimated.
 * - The map's terrain has a hump under the Waltershof ramp's first 150 m
 *   (8.5-10.5 m; the surface model reads 5.5 m beside the deck), so the girder
 *   there sinks into it and its first piers do not show.
 * - The DOM1 reads the pylons' tops at 133.5 and 134.0 m, but a 1 m grid can
 *   miss the prongs' tips; the published 135 m over MThw is kept.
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
// (s = 3610), in this frame, in metres as the map scales a model at its anchor
// (planFrame, src/roadways.ts): the midline of the two one-way carriageways of
// OSM (eastbound 689900174 … 18574279, westbound 37125876 … 26037499),
// smoothed over 30 m. G0/GL/GR: the map's ground (Mapterhorn) under the line
// and 12 m to its left and right, metres above its water (the Köhlbrand
// reads 0). GAP: how far apart the carriageways' centre lines run.
// ROAD: the roadway's height over NHN (DOM1 2022), the mean of both carriageways.
const ROAD = [
  8.84,9.15,9.47,9.8,10.16,10.51,10.88,11.28,11.68,12.08,12.49,12.89,13.3,13.69,14.09,14.5,14.91,15.3,15.71,16.12,16.53,16.92,17.31,17.71,
  18.11,18.5,18.9,19.3,19.7,20.11,20.52,20.92,21.32,21.7,22.1,22.49,22.89,23.3,23.7,24.09,24.49,24.9,25.31,25.72,26.11,26.5,26.91,27.32,
  27.73,28.14,28.53,28.92,29.32,29.71,30.12,30.54,30.94,31.34,31.73,32.13,32.53,32.93,33.33,33.73,34.12,34.52,34.93,35.33,35.73,36.13,36.54,36.93,
  37.32,37.73,38.13,38.53,38.93,39.34,39.75,40.16,40.56,40.95,41.35,41.77,42.16,42.55,42.96,43.35,43.75,44.15,44.56,44.96,45.36,45.76,46.17,46.56,
  46.96,47.36,47.78,48.18,48.55,48.93,49.34,49.74,50.13,50.54,50.94,51.34,51.74,52.14,52.55,52.95,53.35,53.73,54.13,54.53,54.93,55.34,55.75,56.15,
  56.53,56.86,57.18,57.46,57.71,57.93,58.12,58.27,58.39,58.47,58.53,58.54,58.5,58.42,58.31,58.17,58.01,57.81,57.58,57.33,57.05,56.74,56.39,56,
  55.6,55.2,54.79,54.39,53.99,53.6,53.21,52.81,52.42,52.02,51.62,51.22,50.79,50.36,49.95,49.52,49.1,48.72,48.34,47.95,47.55,47.14,46.72,46.31,
  45.92,45.52,45.13,44.73,44.34,43.94,43.54,43.14,42.73,42.33,41.93,41.53,41.13,40.72,40.32,39.92,39.53,39.13,38.72,38.32,37.93,37.54,37.14,36.74,
  36.34,35.95,35.55,35.15,34.74,34.34,33.94,33.55,33.14,32.74,32.35,31.96,31.59,31.21,30.83,30.45,30.09,29.74,29.39,29.03,28.68,28.34,28.02,27.69,
  27.36,27.04,26.73,26.42,26.1,25.8,25.51,25.23,24.96,24.69,24.42,24.16,23.89,23.62,23.35,23.07,22.81,22.6,22.42,22.22,21.99,21.77,21.54,21.33,
  21.12,20.91,20.72,20.53,20.37,20.19,20.02,19.84,19.68,19.53,19.39,19.23,19.08,18.94,18.82,18.69,18.56,18.43,18.32,18.22,18.12,18.02,17.93,17.84,
  17.78,17.7,17.62,17.55,17.5,17.44,17.39,17.32,17.25,17.21,17.15,17.09,17.02,16.97,16.91,16.84,16.78,16.71,16.65,16.59,16.54,16.48,16.41,16.35,
  16.3,16.24,16.18,16.12,16.07,16.01,15.96,15.91,15.85,15.79,15.71,15.65,15.58,15.52,15.46,15.41,15.36,15.31,15.24,15.18,15.12,15.06,15,14.94,
  14.9,14.86,14.81,14.74,14.65,14.56,14.51,14.49,14.45,14.37,14.29,14.22,14.16,14.1,14.03,13.96,13.9,13.86,13.8,13.69,13.59,13.46,13.32,13.18,
  13.03,12.85,12.65,12.43,12.19,11.94,11.66,11.38,11.14,10.89,10.61,10.35,10.09,9.81,9.56,9.31,9,8.75,8.49,8.21,7.95,7.65,7.38,7.1,
  6.87,6.62,
]
const CX = [
  609.6,614.5,619.5,623.4,627.3,630.3,633.1,634.9,636.7,637.5,638.2,637.9,637.3,636,634.2,631.9,628.9,625.5,621.6,617,612.3,606.6,600.7,594,
  587.1,579.8,572.2,564.3,556.2,547.9,539.4,530.5,521.6,512.4,503.3,494,484.7,475.4,466,456.5,447.1,437.6,428.1,418.6,409.2,399.7,390.2,380.7,
  371.3,361.8,352.3,342.8,333.3,323.9,314.4,304.9,295.4,285.9,276.5,267,257.6,248.2,238.8,229.6,220.3,211.2,202,193.1,184.2,175.5,166.9,158.5,
  150.2,142,134.2,126.3,118.8,111.4,104.2,97.2,90.4,83.9,77.5,71.4,65.5,59.8,54.4,49.2,44.3,39.6,35.1,31,27.1,23.4,20.1,16.9,
  14.1,11.6,9.3,7.3,5.7,4.3,3.2,2.2,1.5,0.9,0.6,0.4,0.4,0.4,0.4,0.3,0.3,0.3,0.2,0.2,0.2,0.1,0.1,0.1,
  0,0,0,-0.1,-0.1,-0.1,-0.2,-0.2,-0.2,-0.3,-0.3,-0.3,-0.4,-0.4,-0.4,-0.5,-0.5,-0.5,-0.6,-0.6,-0.7,-0.7,-0.7,-0.7,
  -0.8,-0.8,-0.8,-0.9,-0.9,-0.9,-0.9,-0.9,-0.8,-0.8,-0.8,-0.6,-0.3,0.2,0.5,1,1.5,2,2.6,3.3,4,4.8,5.7,6.7,
  7.6,8.6,9.5,10.6,11.7,12.9,14.2,15.6,16.9,18.5,20,21.6,23.3,24.8,26.4,28,29.6,31.2,32.8,34.4,35.9,37.6,39.1,40.7,
  42.3,43.9,45.5,47.1,48.7,50.2,51.9,53.4,55,56.6,58.2,59.8,61.4,63,64.6,66.1,67.8,69.3,70.9,72.5,74.1,75.7,77.3,78.9,
  80.5,82.1,83.7,85.2,86.9,88.4,90,91.6,93.2,94.8,96.4,98,99.6,101.1,102.7,104.3,105.9,107.5,109.1,110.7,112.3,113.9,115.4,117.1,
  118.6,120.2,121.8,123.4,125,126.6,128.2,129.7,131.4,132.9,134.5,136.1,137.7,139.3,140.9,142.5,144.1,145.6,147.3,148.8,150.4,152,153.6,155.2,
  156.8,158.4,160,161.6,163.1,164.7,166.3,167.9,169.5,171.1,172.7,174.3,175.8,177.5,179,180.6,182.2,183.8,185.4,187,188.6,190.2,191.8,193.3,
  194.9,196.5,198.1,199.7,201.3,202.9,204.5,206.1,207.7,209.3,211,212.6,214.2,215.8,217.5,219.3,221,222.8,224.5,226.3,228.1,229.9,231.7,233.5,
  235.3,237.1,238.8,240.8,242.4,244.4,246.3,248.5,250.6,252.7,254.7,256.4,257.6,258.2,258.3,257.9,257,255.6,253.7,251.2,248.4,245,241.2,236.9,
  232.3,227.1,221.5,215.4,209.1,202.2,195.1,187.6,179.8,171.8,163.7,155.5,147.1,138.5,129.6,120.6,111.4,102.2,92.7,83.1,73.4,63.6,53.7,43.8,
  33.9,23.9,
]
const CY = [
  -950.9,-942.2,-933.5,-924.3,-915.1,-905.6,-896,-886.1,-876.3,-866.3,-856.4,-846.4,-836.4,-826.5,-816.6,-806.9,-797.3,-787.9,-778.7,-769.8,-761.1,-752.8,-744.8,-737.3,
  -730.1,-723.3,-716.8,-710.6,-704.7,-699.2,-694,-689.3,-684.7,-680.8,-676.8,-673.1,-669.4,-665.8,-662.3,-659,-655.8,-652.6,-649.4,-646.2,-643,-639.9,-636.6,-633.5,
  -630.3,-627.1,-623.9,-620.7,-617.5,-614.3,-611.1,-608,-604.7,-601.6,-598.4,-595.1,-591.9,-588.4,-585,-581.1,-577.4,-573.2,-569.2,-564.8,-560.3,-555.2,-550.2,-544.7,
  -539.1,-533.4,-527.2,-521.1,-514.4,-507.7,-500.7,-493.6,-486.3,-478.7,-471,-463.1,-455,-446.8,-438.4,-429.8,-421.1,-412.3,-403.3,-394.2,-385,-375.7,-366.3,-356.8,
  -347.2,-337.5,-327.8,-318,-308.1,-298.2,-288.3,-278.3,-268.4,-258.4,-248.4,-238.4,-228.4,-218.4,-208.4,-198.4,-188.4,-178.4,-168.4,-158.4,-148.4,-138.4,-128.4,-118.4,
  -108.4,-98.4,-88.4,-78.4,-68.4,-58.4,-48.4,-38.4,-28.4,-18.4,-8.4,1.6,11.6,21.6,31.6,41.6,51.6,61.6,71.6,81.6,91.6,101.6,111.6,121.6,
  131.6,141.6,151.6,161.6,171.6,181.6,191.6,201.6,211.6,221.6,231.6,241.6,251.6,261.6,271.6,281.6,291.6,301.5,311.5,321.5,331.5,341.4,351.4,361.4,
  371.3,381.3,391.2,401.2,411.1,421,431,440.9,450.8,460.6,470.5,480.4,490.3,500.1,510,519.9,529.7,539.6,549.5,559.4,569.2,579.1,589,598.9,
  608.7,618.6,628.5,638.3,648.2,658.1,668,677.8,687.7,697.6,707.5,717.3,727.2,737.1,746.9,756.8,766.7,776.6,786.4,796.3,806.2,816.1,825.9,835.8,
  845.7,855.5,865.4,875.3,885.2,895,904.9,914.8,924.7,934.5,944.4,954.3,964.1,974,983.9,993.8,1003.6,1013.5,1023.4,1033.3,1043.1,1053,1062.9,1072.7,
  1082.6,1092.5,1102.4,1112.2,1122.1,1132,1141.9,1151.7,1161.6,1171.5,1181.4,1191.2,1201.1,1211,1220.8,1230.7,1240.6,1250.5,1260.3,1270.2,1280.1,1289.9,1299.8,1309.7,
  1319.6,1329.4,1339.3,1349.2,1359.1,1368.9,1378.8,1388.7,1398.6,1408.4,1418.3,1428.2,1438,1447.9,1457.8,1467.7,1477.5,1487.4,1497.3,1507.2,1517,1526.9,1536.8,1546.6,
  1556.5,1566.4,1576.3,1586.1,1596,1605.9,1615.8,1625.6,1635.5,1645.4,1655.2,1665.1,1675,1684.8,1694.7,1704.5,1714.4,1724.2,1734.1,1743.9,1753.8,1763.6,1773.4,1783.3,
  1793.1,1802.9,1812.8,1822.6,1832.4,1842.3,1852.1,1861.8,1871.6,1881.4,1891.2,1901,1911,1920.9,1930.9,1940.9,1950.9,1960.8,1970.6,1980.3,1989.9,1999.3,2008.6,2017.6,
  2026.4,2035,2043.3,2051.2,2059,2066.2,2073.3,2079.8,2086.1,2092.1,2098,2103.7,2109.2,2114.2,2118.8,2123.2,2127.1,2131.1,2134,2137,2139.2,2141.3,2143,2144.1,
  2145.1,2146,
]
const G0 = [
  8.6,8.5,8.4,8.2,8.2,8.4,8.7,9.3,9.8,10.3,10.5,10.5,10.6,10.7,10.6,10.1,9.5,9.2,9.4,10,11,11.9,12.5,12.7,
  12.9,12.8,12.6,12.2,12,11.7,11.3,10.4,9.2,8.1,7.3,6.8,6.5,6.4,6.7,7.3,8.2,9.1,9.7,9.9,9.6,8.9,7.6,5.7,
  3.7,1.9,0.9,0.4,0.2,0.1,0,0,0,0,0,0,0,0.1,0.1,0,0,0,0.1,0.2,0.4,0.6,0.9,1,
  1.2,1.4,1.5,1.4,1.3,1.2,1.1,1.1,1.1,0.9,0.6,0.2,-0.1,-0.3,-0.4,-0.3,0.1,0.8,1.5,2.2,2.9,3.5,4.1,4.8,
  5.3,5.8,6.3,6.8,7.4,8,8.6,9.1,9.2,8.7,8,7.4,7.1,6.6,5.7,4.3,2.9,1.8,1,0.5,0.2,0,0,0,
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.1,0.4,
  1,1.8,3,4.2,5.4,6.3,6.9,7.2,7.5,7.7,7.9,8.1,8.2,8.2,8.2,8.1,8.1,8.1,8.2,8.5,9.1,9.6,9.7,9.4,
  8.9,8.4,8.1,7.7,6.9,6,5.2,4.6,4.3,4.1,4,3.9,3.9,3.9,3.9,3.6,3.2,2.7,2.1,1.6,1.3,1,0.7,0.3,
  0,-0.2,-0.1,0,0.1,0.2,0.3,0.5,0.8,1.1,1.4,1.9,2.5,3.3,4.4,5.5,6.7,7.9,9.1,9.8,10.4,10.6,10.6,10.7,
  10.9,11.2,11.6,11.9,12,11.9,11.6,11.1,10.6,10.3,10.2,10.3,10.4,10.3,10.3,10.3,10.3,10.4,10.7,11,11.5,12,12.4,12.3,
  11.5,10.2,9.2,8.6,8.7,9.2,9.9,10.5,10.8,10.6,10.3,9.9,9.9,10,10.3,10.3,10,9.7,9.5,9.6,9.7,9.8,10,10.1,
  10,9.9,9.6,9.2,8.9,8.8,8.8,8.9,9,9.1,9.2,9.1,9,8.9,8.9,9.1,9.3,9.6,9.7,9.8,9.9,10,10.3,10.4,
  10.5,10.5,10.6,10.6,10.5,10.2,9.7,9.3,9.1,9.2,9.4,9.7,9.8,9.7,9.5,9.2,9,9.1,9.3,9.7,9.8,9.9,9.8,9.7,
  9.6,9.7,9.9,9.6,8.8,7.9,7.2,6.5,6,5.7,5.6,5.6,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.4,5.3,5.3,
  5.4,5.3,5.4,5.4,5.4,5.4,5.4,5.3,5.3,5.4,5.5,5.4,5.4,5.4,5.3,5.2,5.4,5.3,5.1,4.9,4.8,4.5,4.4,5.3,
  4.2,4.5,
]
const GL = [
  8.3,8.3,8.3,8.2,8.2,8.3,8.6,9,9.5,10,10.3,10.5,10.6,10.5,10.2,9.8,9.4,9.2,9.3,9.8,10.4,11,11.5,11.9,
  12.2,12.4,12.5,12.5,12.4,12.2,11.7,10.8,9.8,8.7,7.9,7.3,7,7,7.2,7.7,8.2,8.7,8.8,8.6,8,7.1,5.8,4.1,
  2.5,1.3,0.5,0.2,0.1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.1,0.2,0.4,0.5,0.6,
  0.7,0.9,1,1.1,1.1,1,1,1.1,1.3,1.2,1.1,0.8,0.4,0,-0.2,-0.3,0,0.7,1.4,2.1,2.7,3.4,4,4.7,
  5.2,5.7,6.1,6.5,7,7.7,8.3,8.7,8.6,7.9,6.9,6,5.3,4.6,3.7,2.5,1.4,0.7,0.3,0.2,0.1,0,0,0,
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2,0.6,
  1.3,2.4,3.5,4.9,6.1,7,7.6,7.9,8.1,8.3,8.5,8.5,8.5,8.5,8.3,8.1,7.9,7.8,7.9,8.2,8.9,9.5,9.7,9.4,
  8.9,8.6,8.5,8.3,7.8,7.1,6.3,5.8,5.4,5.2,4.9,4.7,4.7,4.8,4.9,4.8,4.4,3.7,3,2.4,1.9,1.7,1.5,1.5,
  1.4,1.3,1.4,1.3,1.3,1.3,1.3,1.5,1.7,2,2.2,2.6,3.1,3.8,4.7,5.7,6.7,7.6,8.5,9.2,9.7,9.9,10,10,
  10.1,10.3,10.5,10.8,11.2,11.3,11.3,11,10.6,10.2,9.9,9.8,9.8,9.8,9.9,10,10.1,10.2,10.2,10.3,10.7,11.2,11.7,11.8,
  11.1,10,9,8.4,8.4,8.8,9.4,10.1,10.5,10.5,10.2,9.8,9.6,9.7,9.7,9.6,9.4,9.2,9.2,9.2,9.4,9.5,9.7,9.8,
  9.8,9.8,9.6,9.3,9,8.7,8.6,8.7,8.8,9.1,9.2,9.3,9.3,9.1,9,9.1,9.2,9.4,9.6,9.8,9.9,10.1,10.1,10.1,
  10,10.1,10.3,10.5,10.5,10.2,9.8,9.4,9.2,9.3,9.5,9.8,10.1,10.2,10.1,9.9,9.8,9.8,9.9,10,10.1,10.2,10.2,10,
  9.9,9.9,9.9,9.4,8.5,7.6,6.8,6.1,5.7,5.6,5.7,5.9,5.7,5.5,5.5,5.5,5.4,5.4,5.4,5.4,5.4,5.4,5.3,5.3,
  5.3,5.2,5.2,5.3,5.3,5.3,5.3,5.2,5.2,5.3,5.8,5.5,5.4,5.4,5.4,5.4,5.3,5.3,5.2,5.1,5,5,5,5.2,
  5,5.1,
]
const GR = [
  8.4,8.3,8,7.8,7.7,7.9,8.4,9,9.6,10,10.1,10.1,10.3,10.5,10.4,9.8,9.1,8.5,8.6,9.3,10.7,12.1,13,13.3,
  13.1,12.6,11.8,11.1,10.6,10.3,9.8,9,7.9,7,6.5,6.1,6,6,6.3,7.2,8.3,9.5,10.5,11.1,11.3,10.9,9.9,8,
  5.6,3.4,1.9,1.1,0.7,0.4,0.1,0,0,0,0.1,0.1,0.1,0.2,0.2,0.2,0.1,0.2,0.3,0.4,0.6,0.8,1.1,1.3,
  1.6,1.7,1.7,1.6,1.4,1.3,1.3,1.2,1,0.7,0.2,-0.2,-0.4,-0.4,-0.3,0,0.5,1.1,1.8,2.5,3.2,3.8,4.3,4.9,
  5.4,6,6.5,7.1,7.6,8.1,8.7,9.2,9.4,9.2,8.9,8.7,8.5,8.1,7.3,6,4.6,3.2,2,1,0.3,0.1,0,0,
  0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.3,
  0.7,1.4,2.3,3.4,4.5,5.5,6.2,6.6,7,7.3,7.5,7.7,7.8,7.8,7.9,8,8.2,8.3,8.4,8.5,8.8,9.1,9.3,9.1,
  8.6,8.2,7.7,7,6.1,5.3,4.5,4,3.8,3.8,3.7,3.6,3.6,3.6,3.5,3.3,3.1,2.7,2.3,1.9,1.6,1.3,1,0.6,
  0.3,0.2,0.2,0.2,0.2,0.2,0.4,0.6,0.9,1.3,1.8,2.3,2.8,3.5,4.4,5.5,6.8,8,9.2,9.9,10.3,10.4,10.4,10.6,
  10.9,11.2,11.5,11.5,11.4,11,10.6,10.1,9.7,9.5,9.6,9.7,9.7,9.7,9.6,9.7,9.9,10.2,10.6,11,11.3,11.5,11.5,11.2,
  10.5,9.5,8.7,8.3,8.4,8.8,9.4,9.8,10,9.9,9.6,9.3,9.2,9.5,9.8,9.8,9.6,9.4,9.3,9.3,9.4,9.4,9.3,9.2,
  9,8.8,8.5,8.3,8.2,8.3,8.4,8.5,8.5,8.5,8.4,8.3,8.1,8.1,8.3,8.5,8.8,9,9.1,9.1,9.1,9.3,9.6,9.9,
  10,9.8,9.7,9.6,9.5,9.3,9,8.7,8.5,8.6,8.7,8.8,8.8,8.6,8.3,8,7.9,8,8.2,8.4,8.5,8.5,8.5,8.5,
  8.7,8.9,9,9,8.5,7.8,7.2,6.7,6.2,5.8,5.8,5.8,5.8,5.7,5.7,5.6,5.6,5.6,5.6,5.7,5.6,5.3,5.4,5.5,
  5.5,5.5,5.6,5.7,5.6,5.6,5.6,5.6,5.4,5.4,5.4,5.4,5.4,5.3,5.3,5.3,5.3,5.4,5.3,5.2,5.1,5.2,5.1,5.1,
  5.1,5.9,
]
const GAP = [
  9.9,9.3,8.8,8.4,8.1,7.8,7.7,7.7,7.7,7.7,7.8,7.9,7.9,8,8,7.9,7.9,7.9,7.9,7.9,7.8,7.8,8.1,8,
  8.1,8.4,8.6,8.7,8.8,8.7,8.6,8.4,8.1,7.8,7.9,8,8.1,8.1,8,7.9,7.8,7.8,7.8,7.7,7.7,7.6,7.6,7.6,
  7.5,7.5,7.4,7.4,7.4,7.3,7.3,7.3,7.2,7.2,7.1,7.2,7.3,7.4,7.5,7.7,7.8,8,8.1,8.3,8.3,8.4,8.3,8.3,
  8.2,8.2,8,8.1,8.1,8,8.1,8,8,8,7.9,7.9,7.9,7.9,7.8,7.8,7.7,7.7,7.7,7.6,7.5,7.5,7.4,7.4,
  7.4,7.3,7.2,7.3,7.3,7.2,7.1,7.1,7.1,7,7.2,7,7,7,7,7,7,7,7,6.9,6.9,6.9,6.9,6.9,
  6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.9,6.8,6.8,6.8,6.8,6.8,6.8,
  6.8,6.8,6.8,6.8,6.8,6.8,6.9,7.1,7.2,7.3,7.4,7.4,7.2,6.9,6.7,6.7,6.7,6.7,6.8,6.8,6.9,6.9,7,7.1,
  7.2,7.2,7.2,7.1,7,7,7,6.9,7,7,7,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.1,7.2,
  7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.2,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,
  7.3,7.3,7.3,7.3,7.3,7.3,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.4,7.5,
  7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.5,7.6,7.6,7.6,7.6,7.6,7.6,7.6,7.6,7.6,
  7.6,7.6,7.6,7.6,7.6,7.6,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.7,7.8,
  7.8,7.8,7.8,7.8,7.8,7.8,7.8,7.9,7.9,8,8.1,8.1,8.2,8.3,8.5,8.7,9,9.2,9.4,9.7,10.1,10.5,10.8,11.2,
  11.6,12,12.3,12.7,13,13.3,13,12.2,11.4,10.6,9.9,9.5,9.2,9,8.9,8.9,8.9,9.1,9.2,9.4,9.5,9.6,9.8,10,
  10.1,10.2,10.4,10.4,10.3,10.3,10.3,10.3,10.1,10.6,11.2,11.6,12.1,12.7,13.3,13.8,14.2,15,15.5,16.4,16.9,17.1,17,16.9,
  16.6,16.5,
]

// ---- The centreline ------------------------------------------------------------

const STEP = 10                       // the tables above are 10 m apart along s
const S_END = (CX.length - 1) * STEP  // 3610 m
const S_MID = 1308.4                  // midspan (where the line crosses y = 0)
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

// ---- The roadway profile (measured; see the header) -------------------------------

const road = (s: number) => lerpArr(ROAD, s)
/** Depth of the girder below the roadway. */
function depth(s: number): number {
  if (s >= S_W && s <= S_E) return 3.52                       // steel box, river bridge
  if (s < S_W) return s < 120 ? 1.2 + (3.55 - 1.2) * s / 120 : 3.55   // Waltershof ramp, shallower over the abutment
  if (s < 3068) return 3.0                                     // Neuhof main ramp
  if (s < 3460) return 2.0 - 0.8 * (s - 3068) / 392           // the twelve-span ramp bridge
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
const SLAB_START = 3460
/** From here on the deck's underside is under 2 m over the ground: the landing wall carries it. */
const LANDING = 3560
const westPiers: number[] = [], eastPiers: number[] = []
{
  const kw = S_W / WEST_SPANS.reduce((a, b) => a + b, 0)
  let s = S_W
  for (const L of WEST_SPANS.slice(0, -1)) { s -= L * kw; westPiers.push(s) }
  const ke = (SLAB_START - S_E) / EAST_SPANS.reduce((a, b) => a + b, 0)
  s = S_E
  for (const L of EAST_SPANS) { s += L * ke; eastPiers.push(s) }
  for (s += 25; s < LANDING; s += 25) eastPiers.push(s)   // the slab bridge
}

/**
 * Over the last 50 m the deck's underside is less than 2 m over the ground
 * (the ramp landing): a continuous wall from the ground into the slab, in blocks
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
  // Where the map's ground reaches the roadway the foot still goes a metre into it.
  const top = road(s) - 0.35, foot = (x: number, y: number) => Math.min(ground(x, y), top - 1)
  footedLoft(p, foot, [{ plan, z: 'ground' }, { plan, z: top }], seg)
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
  for (const s of eastPiers.filter((t) => t < LANDING)) s < 3068 ? pier(concrete, s, 7.0, 3.2, seg, 0.5) : pier(concrete, s, 6.0, 2.2, seg)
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
