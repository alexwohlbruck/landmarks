/**
 * Seattle–Tacoma International Airport (SEA): the Main Terminal, mapped in
 * OSM as one building with its four concourses (A, B, C, D) and the 2005
 * Central Terminal glass hall — procedural, CC0-1.0, no textures.
 *
 *   bun generators/sea-seatac-central-terminal.ts
 *
 * Writes models/sea-seatac-central-terminal.glb (low) and .detail.glb (every
 * jet-bridge leg with its rotunda and cab, the hall's mullions, finer window
 * bays).
 *
 * One model: OSM maps the landside spine, the Central Terminal and
 * Concourses A to D as one outline (way/23772634). The North and South
 * Satellites (way/23772636, way/23772637) stand apart on the airfield, joined
 * only by the underground train, and are not drawn. The International
 * Arrivals Facility east of Concourse A is sea-seatac-international-arrivals-
 * facility.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = centroid of
 * way/23772634 (-122.301432, 47.443158). y = 0 is the lowest ground under the
 * outline, 114.9 m NAVD88 (lidar ground on the south apron); the apron rises
 * about 3 m to the north and the landside drives stand 7-9 m up, so the walls
 * there run down into the ground. Every height is lidar above that datum.
 *
 * Identity (aerials, photos): a long white terminal curving like a C along
 * the parking garage, its roof stepping up in a 20 m band of clerestory down
 * the middle; on the airfield side the Central Terminal's half-round wall of
 * dark glass under a white roof edge; the tall white office block with its
 * curved glass end where Concourse A leaves the spine; four long white
 * concourses with teal-green window bands and pale jet bridges.
 *
 * Evidence
 * - OSM: way/23772634 (Main Terminal, building=transportation, 2 levels),
 *   way/939575460 (ground-level gates of Concourse C), way/1166065552 and
 *   way/1166065553 (low terminal buildings off the C connector),
 *   way/1167138987 (building=roof: the raised band along Concourse A's
 *   airside face), way/1166103696, way/1167169467, way/1167133006-008 (small
 *   buildings against the outline, 7 m, estimated), 46 aeroway=jet_bridge
 *   ways.
 * - Lidar: USGS 3DEP WA_KingCo_1_2021, 1 m grids, read in this frame:
 *   spine, by distance in from the landside face: 0-23 m at 16.9, 23-43 m at
 *   22.4 (the clerestory band), 43-57 m at 16.9, the same all along the
 *   curve; Central Terminal 24-27 (median 25.0, ridges 29.6); office block
 *   40.1 median (equipment to 44.6); Concourse C 13-15 with its north block
 *   19-21; D 15-17, its end 18-19; B 10-12; A 13-15, its south block 13-17;
 *   C connector 12; the B connector 12-16.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Sea-Tac_Airport_Terminals_A_and_B_Aerial_(53275357898).jpg, formulanone,
 *     CC BY-SA 2.0 (B and A from the west, above: white walls, teal-green
 *     window bands, B's sawtooth roof lights, the office block, pale jet
 *     bridges);
 *   Sea-Tac_Airport_South_Satellite_Terminal_Aerial_(53275547945).jpg,
 *     formulanone, CC BY-SA 2.0, and Sea-Tac_Airport_International_Terminal_
 *     (South_Satellite)_aerial_view,_2016.jpg, SounderBruce, CC BY-SA 4.0
 *     (Concourse A and the spine beyond, from the south-west);
 *   CurvedTerminalGlassSEA_(39642897161).jpg, formulanone, CC BY-SA 2.0
 *     (the Central Terminal's curved dark glass wall and white roof edge);
 *   SeaTac_Airport_02.jpg, Joe Mabel, CC BY-SA 3.0, and SeaTacAerial.jpg,
 *     Bernstea, CC BY-SA 4.0 (the whole terminal from above);
 *   SeaTacTerminalMain.jpg, Minnaert, CC BY-SA 3.0 (inside the Central
 *     Terminal: the glass wall facing the airfield).
 *   Seattle–Tacoma_International_Airport,_Washington,_October_7,_2023.jpg,
 *     USGS, public domain (orthophoto: plan, white roofs, the office's blue
 *     glass end).
 * Estimated: window bands (gate level 5.5-9.5 m, from the aerial photos),
 *   the landside glazing, the clerestory glazing on the raised band, the
 *   jet-bridge floor (5.5 m), the low buildings' heights (6 m).
 * Doubts: no open close-up of the landside face (it faces the garage);
 *   B's sawtooth roof lights are left out; the lidar (2021) predates the
 *   C-concourse work since; OSM's outline dates from Yahoo imagery in places.
 */
import { Part, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { walls, cap, clean, area, type XY } from './clt-terminal'
import { clipBox, orient, writeModel } from './la-lax-tom-bradley-terminal'
import { wallBridges } from './airport-jet-bridge'
import { band } from './dc-iad-main-terminal'

export const ANCHOR = { lng: -122.301432, lat: 47.443158 }
export const BEARING = 0

/** way/23772634, the Main Terminal outline, in this frame (counter-clockwise). */
const MAIN: XY[] = [[181.7, 345.4], [173.0, 354.3], [155.8, 371.4], [151.5, 375.7], [147.8, 371.9], [138.0, 362.3], [127.7, 352.2], [130.0, 350.1], [128.4, 348.6], [117.8, 338.2], [110.8, 331.4], [107.9, 328.4], [94.8, 315.6], [87.4, 308.2], [82.2, 303.0], [80.0, 300.9], [73.1, 294.3], [75.8, 291.5], [72.2, 287.7], [69.7, 290.0], [68.7, 289.0], [64.3, 284.6], [66.5, 282.5], [51.6, 267.9], [42.9, 259.2], [32.3, 248.8], [23.4, 240.3], [19.7, 236.6], [16.6, 233.4], [10.9, 227.7], [3.7, 220.6], [1.4, 218.5], [-30.1, 187.2], [-44.3, 173.5], [-49.6, 168.1], [-61.1, 179.6], [-77.2, 164.1], [-69.9, 156.6], [-72.0, 154.5], [-73.9, 152.7], [-76.0, 150.6], [-110.0, 185.4], [-105.8, 204.8], [-123.2, 208.5], [-123.5, 207.1], [-136.3, 210.3], [-151.8, 195.1], [-156.2, 199.5], [-165.0, 189.7], [-167.3, 191.9], [-169.3, 193.9], [-173.1, 197.9], [-173.3, 221.5], [-170.3, 221.6], [-170.0, 240.8], [-169.9, 247.1], [-170.0, 256.7], [-169.8, 273.9], [-169.8, 277.7], [-173.5, 277.8], [-173.4, 282.1], [-163.5, 282.0], [-161.1, 282.0], [-161.0, 315.1], [-157.5, 315.1], [-157.5, 316.2], [-157.5, 321.6], [-160.9, 321.6], [-160.9, 323.1], [-157.6, 323.1], [-157.4, 328.6], [-157.3, 329.6], [-160.8, 329.7], [-160.6, 350.5], [-163.0, 350.7], [-163.0, 353.9], [-164.3, 353.7], [-169.7, 353.8], [-169.5, 350.6], [-173.4, 350.6], [-173.5, 354.5], [-192.1, 354.6], [-192.2, 350.9], [-193.4, 350.9], [-201.0, 350.9], [-203.7, 350.9], [-203.7, 354.6], [-216.4, 354.8], [-216.5, 350.5], [-216.6, 322.8], [-216.6, 311.3], [-216.8, 296.5], [-216.9, 294.8], [-203.6, 294.7], [-193.4, 294.4], [-193.6, 289.5], [-196.6, 289.5], [-196.6, 282.9], [-193.1, 282.8], [-193.2, 278.0], [-200.5, 277.9], [-200.5, 276.9], [-200.6, 269.6], [-200.8, 246.3], [-193.2, 246.1], [-193.2, 241.4], [-197.3, 241.3], [-197.3, 234.4], [-193.4, 234.3], [-193.4, 229.4], [-197.1, 229.3], [-197.1, 216.0], [-193.5, 215.9], [-193.4, 210.6], [-196.9, 210.6], [-196.9, 192.0], [-197.8, 192.0], [-197.7, 185.7], [-193.1, 185.6], [-190.9, 183.6], [-193.5, 181.1], [-183.6, 170.5], [-180.3, 173.6], [-175.8, 168.8], [-138.7, 131.9], [-127.6, 120.5], [-142.6, 105.6], [-139.4, 102.4], [-146.0, 94.8], [-151.4, 86.3], [-155.6, 77.1], [-156.1, 75.4], [-158.4, 67.4], [-159.8, 57.5], [-159.8, 47.4], [-158.4, 37.5], [-155.6, 27.8], [-151.4, 18.6], [-146.0, 10.2], [-140.2, 3.3], [-145.3, -1.0], [-126.9, -19.4], [-122.2, -24.0], [-113.9, -32.1], [-117.6, -36.0], [-119.9, -33.7], [-121.2, -34.8], [-125.6, -39.1], [-123.3, -41.5], [-126.1, -44.2], [-128.7, -41.5], [-158.0, -70.6], [-186.1, -98.2], [-183.6, -100.8], [-184.7, -101.8], [-186.2, -103.3], [-188.6, -101.0], [-193.7, -105.9], [-191.4, -108.3], [-192.7, -109.2], [-192.6, -110.3], [-192.7, -126.6], [-193.3, -126.9], [-193.3, -129.5], [-192.3, -130.3], [-191.1, -130.3], [-191.1, -129.6], [-188.5, -129.6], [-188.5, -132.3], [-192.2, -132.3], [-192.2, -133.8], [-192.2, -139.3], [-188.7, -139.3], [-188.7, -146.2], [-192.3, -146.3], [-192.3, -148.6], [-192.8, -178.1], [-188.7, -178.1], [-188.8, -184.6], [-192.3, -184.6], [-192.4, -189.5], [-192.4, -191.1], [-188.9, -191.2], [-189.0, -194.9], [-196.3, -194.9], [-196.4, -200.0], [-196.4, -203.5], [-196.4, -208.6], [-194.8, -208.6], [-194.9, -222.5], [-195.0, -226.8], [-195.0, -228.6], [-195.0, -230.5], [-195.0, -232.0], [-197.9, -232.0], [-197.9, -232.7], [-198.0, -238.4], [-195.0, -238.4], [-195.1, -244.1], [-198.0, -244.1], [-198.1, -250.1], [-196.4, -250.1], [-195.0, -250.1], [-195.1, -255.7], [-185.3, -255.8], [-185.3, -259.3], [-184.0, -259.3], [-173.9, -259.4], [-173.9, -255.9], [-166.4, -255.9], [-166.3, -250.8], [-163.3, -250.8], [-163.3, -249.6], [-163.2, -244.5], [-166.2, -244.5], [-166.2, -238.7], [-162.7, -238.7], [-162.7, -233.0], [-162.7, -232.2], [-166.1, -232.2], [-166.0, -208.5], [-163.5, -208.5], [-163.6, -196.7], [-163.5, -190.4], [-159.0, -190.4], [-159.0, -187.9], [-158.8, -165.8], [-158.8, -164.5], [-158.7, -154.2], [-158.7, -144.6], [-158.6, -134.8], [-158.5, -128.7], [-158.5, -121.9], [-161.0, -121.9], [-167.3, -121.9], [-167.1, -113.1], [-151.9, -98.1], [-146.4, -103.4], [-139.4, -96.4], [-133.4, -102.8], [-121.1, -90.7], [-109.0, -102.4], [-89.9, -83.5], [-84.8, -88.7], [-81.4, -85.2], [-77.0, -89.7], [-64.1, -76.8], [-68.6, -72.6], [-64.6, -68.7], [-66.6, -66.6], [-63.1, -63.2], [-61.7, -62.0], [-55.9, -67.8], [-57.2, -69.2], [-55.6, -70.7], [-23.3, -102.6], [14.3, -139.8], [22.5, -148.1], [123.1, -250.1], [137.5, -236.6], [143.2, -242.3], [141.7, -243.6], [258.3, -361.2], [259.9, -359.8], [265.7, -365.4], [265.4, -373.7], [263.4, -373.8], [263.1, -418.9], [258.2, -420.4], [258.2, -429.1], [258.0, -433.3], [258.0, -437.3], [257.8, -454.1], [257.9, -455.7], [253.2, -455.6], [253.0, -502.3], [255.5, -502.2], [258.0, -502.3], [257.5, -520.9], [260.6, -520.9], [289.0, -521.0], [293.5, -521.0], [293.5, -520.2], [293.5, -505.9], [293.6, -501.8], [293.6, -495.9], [293.6, -493.5], [307.5, -493.6], [307.7, -457.0], [311.8, -456.9], [311.9, -446.4], [292.1, -446.1], [292.9, -366.1], [290.5, -366.1], [282.5, -348.4], [292.4, -338.1], [283.2, -328.7], [254.5, -299.6], [249.9, -304.0], [245.0, -308.9], [206.7, -270.5], [208.0, -269.4], [200.6, -262.0], [199.4, -263.3], [155.5, -218.4], [144.7, -207.8], [130.8, -194.0], [128.8, -191.9], [126.6, -193.8], [123.8, -190.5], [126.7, -188.8], [129.0, -186.6], [129.5, -186.0], [131.0, -183.9], [132.2, -182.3], [135.4, -175.9], [135.4, -170.6], [133.8, -164.2], [129.8, -152.6], [122.0, -138.4], [113.4, -126.5], [112.3, -125.4], [110.3, -123.1], [104.0, -116.9], [105.6, -115.1], [108.0, -112.6], [94.0, -98.0], [88.9, -92.7], [73.3, -76.6], [65.7, -68.7], [49.3, -52.8], [42.0, -45.7], [33.9, -37.8], [28.9, -32.5], [19.5, -22.8], [13.3, -16.5], [-4.1, 1.2], [-9.3, 6.5], [-15.0, 13.6], [-19.2, 20.3], [-23.4, 30.0], [-26.0, 40.2], [-26.8, 50.8], [-26.0, 61.3], [-24.0, 69.3], [-23.5, 71.6], [-22.0, 75.1], [-19.3, 81.4], [-15.0, 88.3], [-9.3, 94.2], [0.7, 103.9], [11.8, 114.8], [14.5, 117.5], [27.7, 130.6], [30.8, 133.9], [42.5, 145.5], [54.8, 157.8], [62.1, 165.1], [67.5, 170.5], [73.0, 175.8], [74.6, 177.3], [76.9, 179.5], [81.0, 183.5], [78.1, 186.3], [60.7, 204.2], [82.3, 225.5], [83.2, 226.4], [69.5, 240.4], [58.6, 230.0], [54.5, 234.0], [38.7, 218.3], [38.4, 220.1], [95.6, 279.4], [108.1, 266.7], [100.3, 257.3], [91.5, 246.9], [84.5, 238.2], [95.2, 224.2], [111.2, 234.8], [140.0, 257.3], [174.9, 283.5], [194.7, 298.6], [178.6, 314.9], [158.6, 301.4], [129.2, 281.6], [112.8, 270.7], [112.3, 271.3], [112.1, 270.9], [108.9, 275.3], [109.5, 276.0], [106.5, 280.0], [106.0, 279.2], [100.1, 285.1], [101.5, 286.5], [97.4, 290.7], [113.0, 306.7], [117.7, 302.1], [138.4, 322.5], [142.5, 318.4], [147.2, 323.0], [151.6, 327.1], [159.9, 318.7], [167.7, 326.3], [170.4, 329.0], [174.6, 325.0], [180.1, 330.5], [183.0, 333.4], [188.4, 338.6]]
/** way/939575460 (ground-level gates, Concourse C), way/1166065552 and way/1166065553 (low passenger buildings off the C connector). */
const CGATES: XY[] = [[-200.5, 276.9], [-201.4, 276.9], [-201.4, 281.9], [-206.1, 281.9], [-206.0, 277.5], [-206.8, 277.5], [-206.8, 280.7], [-209.3, 280.7], [-209.2, 294.3], [-224.1, 294.4], [-224.1, 296.6], [-216.8, 296.5], [-216.6, 311.3], [-216.6, 322.8], [-216.5, 350.5], [-221.0, 350.5], [-221.0, 353.7], [-223.8, 353.7], [-223.5, 383.6], [-218.1, 383.5], [-218.1, 388.8], [-218.5, 391.0], [-219.8, 392.7], [-221.5, 394.0], [-223.9, 394.5], [-225.9, 394.1], [-228.0, 392.8], [-229.2, 391.1], [-229.7, 388.9], [-230.8, 290.0], [-213.8, 289.9], [-213.8, 259.1], [-215.8, 259.1], [-216.1, 226.1], [-217.1, 224.6], [-217.5, 223.1], [-217.6, 221.5], [-217.2, 219.8], [-216.4, 218.4], [-215.2, 217.3], [-213.6, 216.7], [-211.8, 216.4], [-210.2, 216.7], [-208.7, 217.4], [-207.3, 218.7], [-206.7, 219.7], [-206.1, 221.5], [-206.1, 223.2], [-206.6, 224.7], [-207.4, 226.1], [-207.4, 228.8], [-209.7, 228.8], [-209.6, 229.9], [-201.9, 229.8], [-201.7, 269.6], [-200.6, 269.6]]
const LOW1: XY[] = [[-166.0, 146.1], [-168.4, 143.8], [-163.7, 139.1], [-164.1, 138.8], [-151.1, 125.9], [-148.7, 128.3], [-145.5, 125.1], [-138.7, 131.9], [-175.8, 168.8], [-182.3, 162.4]]
const LOW2: XY[] = [[-168.4, 143.8], [-169.6, 145.1], [-222.0, 93.6], [-223.9, 93.2], [-225.5, 92.4], [-226.5, 91.4], [-227.4, 89.7], [-227.6, 88.3], [-227.6, 86.6], [-227.0, 85.3], [-226.1, 83.8], [-224.8, 82.8], [-223.3, 82.3], [-221.5, 82.1], [-219.7, 82.5], [-218.2, 83.4], [-216.9, 84.7], [-216.3, 86.1], [-216.2, 87.7], [-164.1, 138.8], [-163.7, 139.1]]
/** aeroway=jet_bridge ways touching the outline (46). */
const JB: XY[][] = [[[-201.0, 350.9], [-200.6, 370.4], [-209.0, 382.3]], [[289.0, -521.0], [293.4, -558.8]], [[260.6, -520.9], [257.0, -550.2]], [[235.7, -466.0], [250.3, -454.2]], [[226.3, -514.9], [250.4, -503.9]], [[80.8, -212.8], [86.5, -238.5]], [[-23.3, -102.6], [-29.9, -123.2]], [[-55.6, -70.7], [-55.7, -94.3]], [[-54.5, 190.2], [-45.1, 174.4], [-44.3, 173.5]], [[-17.6, 221.6], [2.6, 221.4], [3.7, 220.6]], [[31.9, 255.9], [48.6, 270.7], [51.6, 267.9]], [[40.4, 284.5], [58.7, 288.6], [68.3, 289.5], [68.7, 289.0]], [[60.2, 318.0], [80.0, 300.9]], [[104.9, 361.3], [128.4, 348.6]], [[132.3, 380.7], [147.8, 371.9]], [[178.8, 371.0], [173.8, 355.2], [173.0, 354.3]], [[195.8, 324.0], [193.9, 322.3], [183.0, 333.4]], [[-214.4, -275.6], [-196.3, -251.1], [-196.4, -250.1]], [[-185.4, -262.0], [-185.4, -278.8]], [[-163.3, -249.6], [-162.0, -249.5], [-153.6, -270.0]], [[-162.7, -233.0], [-161.4, -232.9], [-144.2, -244.1]], [[-197.9, -232.7], [-199.3, -232.7], [-222.1, -241.8]], [[-159.0, -187.9], [-157.2, -187.8], [-157.1, -207.6]], [[-192.4, -189.5], [-193.1, -189.5], [-214.4, -200.7]], [[-221.8, -162.1], [-195.5, -148.7]], [[-158.8, -165.8], [-157.0, -165.8], [-137.6, -160.1]], [[-157.1, -120.7], [-137.8, -117.6]], [[-208.4, -90.6], [-193.4, -109.8], [-192.6, -110.3]], [[-186.8, -59.5], [-158.0, -70.6]], [[-151.1, -29.6], [-122.4, -33.8], [-121.2, -34.8]], [[-153.4, 367.0], [-164.3, 353.7]], [[-157.4, 328.6], [-155.2, 328.7], [-132.4, 339.0]], [[-157.5, 316.2], [-155.6, 316.3], [-139.8, 312.2]], [[-163.5, 282.0], [-163.4, 266.2], [-161.2, 266.2]], [[-167.3, 191.9], [-166.4, 193.1], [-170.3, 211.0]], [[-193.4, 350.9], [-193.3, 370.4]], [[-201.6, -84.6], [-184.7, -101.8]], [[-202.7, -120.9], [-192.2, -133.8]], [[-195.5, -148.7], [-192.3, -148.6]], [[-253.9, -234.8], [-230.1, -235.0], [-213.0, -228.6], [-195.0, -228.6]], [[-184.0, -259.3], [-185.4, -262.0]], [[-161.0, -121.9], [-161.0, -120.6], [-157.1, -120.7]], [[250.3, -454.2], [257.8, -454.1]], [[250.4, -503.9], [255.5, -503.8], [255.5, -502.2]], [[-170.3, 211.0], [-158.4, 226.8]], [[165.9, 381.6], [155.8, 371.4]]]

/** way/1167138987 (building=roof): the raised glazed band along Concourse A's airside face (lidar 18-20). */
const AFACE: XY[] = [[263.4, -373.8], [263.2, -366.0], [258.3, -361.2], [141.7, -243.6], [143.2, -242.3], [137.5, -236.6], [123.1, -250.1], [22.5, -148.1], [19.0, -151.6], [14.9, -155.6], [45.9, -186.7], [49.9, -183.0], [50.9, -184.1], [123.1, -257.0], [136.3, -244.3], [137.4, -245.6], [138.2, -246.5], [135.1, -249.6], [161.6, -276.8], [165.1, -273.5], [166.2, -274.5], [176.6, -285.0], [208.2, -316.9], [208.8, -317.6], [205.4, -321.1], [232.1, -348.0], [235.4, -344.9], [236.6, -346.2], [258.5, -368.2], [258.2, -420.4], [263.1, -418.9]]
/** Small buildings against the outline: way/1166103696 (by B), way/1167169467 (A's root), way/1167133006-008 (A's south end). */
const SMALL: XY[][] = [[[300.0, -524.2], [303.2, -524.3], [303.3, -511.3], [300.1, -511.3]], [[295.2, -520.2], [295.2, -524.1], [300.0, -524.2], [300.1, -511.3], [300.2, -500.9], [298.2, -500.9], [295.5, -500.8]], [[-157.6, -128.7], [-158.5, -128.7], [-158.6, -134.8], [-157.6, -134.8], [-157.5, -139.5], [-153.0, -139.5], [-153.0, -134.0], [-155.2, -134.0], [-155.1, -129.4], [-153.0, -129.4], [-153.1, -123.7], [-157.6, -123.7]], [[14.3, -139.8], [10.5, -143.2], [18.2, -150.8], [19.0, -151.6], [22.5, -148.1]], [[293.6, -501.8], [293.5, -520.2], [295.2, -520.2], [295.5, -500.8], [298.2, -500.9], [298.1, -495.9], [293.6, -495.9]]]

/** Sea-Tac's materials, shared with the IAF. */
export const SEA = {
  wall: finish('sea-wall', 0xe6e5e0),
  roof: finish('sea-roof', 0xc9cccd),
  window: windowVariant(1, 0x456a6e),
  glass: windowVariant(2, 0x34495a),
  bridge: finish('sea-jet-bridge', 0x9aa1a6, 0.5),
  trim: finish('sea-trim', 0xf6f4ee),
}

/** Clip a ring to a convex counter-clockwise polygon. */
export function clipConvex(ring: XY[], poly: XY[]): XY[] {
  let r = ring
  for (let i = 0; i < poly.length && r.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length]
    const side = (p: XY) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
    const out: XY[] = []
    for (let k = 0; k < r.length; k++) {
      const p = r[k], q = r[(k + 1) % r.length], sp = side(p), sq = side(q)
      if (sp >= 0) out.push(p)
      if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]) }
    }
    r = out
  }
  return clean(r, 0.3)
}

/** Offset a polyline to its left by d (miter joins). */
export function offset(line: XY[], d: number): XY[] {
  return line.map((p, i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)]
    const tx = b[0] - a[0], ty = b[1] - a[1], L = Math.hypot(tx, ty) || 1
    return [p[0] - (ty / L) * d, p[1] + (tx / L) * d] as XY
  })
}

/** Resample a polyline every ~`step` metres. */
export function resample(line: XY[], step: number): XY[] {
  const out: XY[] = [line[0]]
  let carry = 0
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    let s = step - carry
    while (s < L) { out.push([a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L]); s += step }
    carry = L - (s - step)
  }
  out.push(line.at(-1)!)
  return out
}

/** Window bands on every edge of a ring longer than `min`, except where `skip` says. */
export function glaze(p: Part, r: XY[], z0: number, z1: number, bay: number, min = 8, skip: (a: XY, b: XY) => boolean = () => false) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < min || skip(a, b)) continue
    band(p, a, b, z0, z1, { bay, gap: 1.2 })
  }
}

/** A raised mass: walls from z0 to z1, roof cap, a pale coping band at the top. */
function mass(P: Parts, r0: XY[], z0: number, z1: number, coping = false) {
  const r = clean(area(r0) < 0 ? r0.slice().reverse() : r0, 0.3)
  if (r.length < 3 || Math.abs(area(r)) < 20) return r
  walls(P.wall, r, z0, coping ? z1 - 0.7 : z1)
  if (coping) walls(P.trim, r, z1 - 0.7, z1)
  cap(P.roof, r, z1)
  return r
}

type Parts = { wall: Part; roof: Part; win: Part; glass: Part; bridge: Part; trim: Part }

const BASE = 11.0
/** The landside face (MAIN[323..362]): the spine is laid out by distance in from it. */
const CURVE = MAIN.slice(323, 363)
/** Office block over the start of Concourse A (lidar > 30 m, traced). */
const OFFICE: XY[] = [[38, -112], [56, -112], [107, -165], [107, -192], [96, -188], [83, -181], [71, -172], [59, -159], [50, -145], [43, -131], [39, -120]]
/** The Central Terminal: the outline's round west face (MAIN[126..140]) closed by its east side (lidar > 23.5 m). */
const HALL: XY[] = [...MAIN.slice(126, 141), [-113, -26], [-98, -11], [-74, 25], [-74, 55], [-100, 100], [-120, 121]]

export function build(detail: boolean) {
  const P: Parts = { wall: new Part(), roof: new Part(), win: new Part(), glass: new Part(), bridge: new Part(), trim: new Part() }
  const main = clean(MAIN, 0.3)
  const onCurve = (a: XY, b: XY) => [a, b].every((p) => CURVE.some((c) => Math.hypot(c[0] - p[0], c[1] - p[1]) < 0.6))
  // --- the base: the whole outline to the concourse roof level (B, the connectors)
  walls(P.wall, main, 0, BASE)
  cap(P.roof, main, BASE)
  // gate-level window bands all round; the landside face gets the tall glazing below
  glaze(P.win, main, 5.4, 9.4, detail ? 7 : 26, 10, onCurve)
  // --- raised parts of the concourses (lidar)
  const zones: [XY[], number][] = [
    [clipBox(main, -235, 168, -150, 400), 14.2], // C
    [clipBox(main, -213, 284, -164, 352), 19.2], // C, north block
    [clipBox(main, -205, 229, -166, 243), 19.0], // C, the cross block
    [clipConvex(main, [[-5, 212], [85, 172], [262, 340], [168, 445]]), 16.2], // D
    [clipConvex(main, [[100, 300], [150, 262], [240, 350], [180, 420]]), 18.6], // D, end block
    [clipBox(main, -186, 105, -40, 215), 12.4], // C connector
    [clipBox(main, -112, 138, -62, 188), 17.0], // C connector, the block at the spine
    [clipBox(main, -190, -110, -60, -24), 13.6], // B connector
    [clipConvex(main, [[-60, -95], [20, -175], [340, -430], [340, -540], [240, -540], [-120, -200]]), 14.4], // A
    [clipBox(main, 250, -530, 320, -362), 16.4], // A, south block
  ]
  for (const [r, z] of zones) {
    const m = mass(P, r, BASE, z)
    if (z - BASE > 3) glaze(P.win, m, BASE + 0.8, z - 1.4, detail ? 6 : 26, 12)
  }
  // --- the spine: three bands following the landside curve
  const C = resample(CURVE, detail ? 4 : 8)
  const ribbon = (d0: number, d1: number) => [...offset(C, d0), ...offset(C, d1).reverse()] as XY[]
  const r1 = mass(P, ribbon(0, 23), BASE, 16.9, true)
  const r2 = mass(P, ribbon(23, 43), BASE, 22.4, true)
  mass(P, ribbon(43, 57), BASE, 16.9, true)
  // the departures face: tall glazing from the drive (7 m) to the roof
  const face = offset(C, -0.06)
  for (let i = 0; i < face.length - 1; i++) band(P.win, face[i + 1], face[i], 7.6, 15.6, { bay: 40, gap: 0, out: 0 })
  // clerestory windows on both long sides of the raised band, on its own
  // (cleaned) wall edges so no pane stands off the wall
  const e0 = offset(C, 23), e1 = offset(C, 43), ends = [e0[0], e0.at(-1)!, e1[0], e1.at(-1)!]
  const atEnd = (q: XY) => ends.some((e) => Math.hypot(q[0] - e[0], q[1] - e[1]) < 1)
  for (let i = 0; i < r2.length; i++) {
    const a = r2[i], b = r2[(i + 1) % r2.length]
    if (atEnd(a) && atEnd(b)) continue
    band(P.win, a, b, 17.6, 21.2, { bay: 40, gap: 0, out: 0.06 })
  }
  void r1
  // --- the Central Terminal: dark glass on its round face, white roof edge
  const hall = clean(HALL, 0.3)
  walls(P.wall, hall, BASE, 23.6)
  walls(P.trim, hall, 23.6, 25.4)
  cap(P.roof, hall, 25.4)
  for (let i = 0; i < 14; i++) {
    const a = MAIN[126 + i], b = MAIN[127 + i]
    band(P.glass, a, b, 2.4, 23.6, { bay: 60, gap: 0, out: 0.08 })
    if (detail) for (let k = 1; k < 3; k++) { const t = k / 3, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, ux = (b[0] - a[0]), uy = (b[1] - a[1]), L = Math.hypot(ux, uy), nx = uy / L * 0.12, ny = -ux / L * 0.12, hx = ux / L * 0.15, hy = uy / L * 0.15; P.trim.quad([x - hx + nx, y - hy + ny, 2.4], [x + hx + nx, y + hy + ny, 2.4], [x + hx + nx, y + hy + ny, 23.6], [x - hx + nx, y - hy + ny, 23.6]) }
  }
  // --- the office block: white, window bands all round (photo)
  const off = clean(OFFICE, 0.2)
  walls(P.wall, off, BASE, 39.2)
  walls(P.trim, off, 39.2, 40.2)
  cap(P.roof, off, 40.2)
  for (let i = 0; i < off.length; i++) {
    const a = off[i], b = off[(i + 1) % off.length]
    for (let z = 13; z < 38; z += 4.2) band(P.win, a, b, z, z + 2.2, { bay: detail ? 8 : 60, gap: detail ? 1 : 0 })
  }
  // B: the row of sawtooth roof lights across the pier (photo), glazed on their north faces
  for (let k = 0; k < 10; k++) {
    const y0 = -246 + k * 11.5, y1 = y0 + 6.5, x0 = -187, x1 = -167, z = BASE, h = 3.4
    P.trim.quad([x1, y0, z], [x1, y1, z + h], [x0, y1, z + h], [x0, y0, z])
    P.glass.quad([x0, y1, z], [x0, y1, z + h], [x1, y1, z + h], [x1, y1, z])
    P.trim.tri([x0, y0, z], [x0, y1, z + h], [x0, y1, z])
    P.trim.tri([x1, y0, z], [x1, y1, z], [x1, y1, z + h])
  }
  // rooftop plant on the office (lidar to 44.6)
  mass(P, [[62, -140], [80, -140], [90, -158], [74, -164]], 40.2, 43.6)
  // --- the low buildings
  for (const [r0, z] of [[CGATES, 6.6], [LOW1, 6.2], [LOW2, 6.2]] as [XY[], number][]) {
    const r = mass(P, r0, 0, z)
    glaze(P.win, r, 2.2, z - 1.6, detail ? 6 : 12, 8)
  }
  // the raised band along A's airside face (way/1167138987, lidar 18-20): white, a teal glass band
  const af = mass(P, AFACE, 0, 18.4, true)
  glaze(P.win, af, 12.2, 16.8, detail ? 6 : 30, 12)
  for (const r0 of SMALL) mass(P, r0, 0, 7.0)
  // --- jet bridges, floor at the gate level
  wallBridges(P.bridge, orient(JB, [MAIN, CGATES]), [MAIN, CGATES], 5.4, detail)
  return [
    { part: P.wall, material: SEA.wall },
    { part: P.roof, material: SEA.roof },
    { part: P.win, material: SEA.window },
    { part: P.glass, material: SEA.glass },
    { part: P.bridge, material: SEA.bridge },
    { part: P.trim, material: SEA.trim },
  ]
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 43.6 }
  await writeModel('sea-seatac-central-terminal.glb', 'Seattle–Tacoma International Airport Main Terminal', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('sea-seatac-central-terminal.detail.glb', 'Seattle–Tacoma International Airport Main Terminal', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
