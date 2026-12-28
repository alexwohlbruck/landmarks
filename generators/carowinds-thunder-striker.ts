/**
 * Thunder Striker (Intimidator until 2023), Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-thunder-striker.ts
 * Writes models/carowinds-thunder-striker.glb and models/carowinds-thunder-striker.detail.glb.
 *
 * Bolliger & Mabillard hyper coaster, opened 27 March 2010. The track is not
 * built from a list of elements but from its measured centreline (ROWS), so
 * plan, height and bank are the real ones.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Park frame and helpers from
 * ./carowinds-fury-325.ts; model origin at ANCHOR; heights in the data are
 * NAVD88 metres, DATUM is the model's y = 0.
 *
 * Sources
 * - USGS 3DEP lidar, public domain. USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019
 *   (17 returns per m2) holds the lift, the drop, the brakes, the helix, the
 *   station and the hammerhead. It ends at a tile edge: nothing east of x 341
 *   and south of y -177. The hills there come from SC_YorkCo_2011 (2 returns
 *   per m2), whose ground agrees with the other to 6 cm.
 * - NC OneMap orthoimagery (latest), NC OneMap terms: free and unrestricted
 *   use: footings, roofs, colours.
 * - OpenStreetMap (ODbL): order and direction of the track, the train barn's
 *   outline (way/241556397).
 * - Published (RCDB 8588, Wikipedia "Thunder Striker"): 232 ft (70.7 m) high, a
 *   211 ft (64.3 m) drop at 74 degrees, 5,316 ft (1,620 m) long, 75 mph.
 *
 * Photos (Wikimedia Commons, category "Thunder Striker")
 * - ThrillZing, October 2024, CC BY 4.0: "Thunder Striker's lift hill rising
 *   from the station with a train on the hills", "Thunder Striker's red hills
 *   and a train from the station area", "Thunder Striker's 232-foot lift hill
 *   and first drop from the parking lot", "Thunder Striker's full red layout
 *   from the parking lot, Fury 325 at the right", "A Thunder Striker train
 *   cresting a red airtime hill above the parking lot", "A Thunder Striker
 *   train over a turn above the gray supports in late-afternoon light".
 * - "Thunder Striker entrance.jpg", Therguy10, CC BY-SA 4.0, July 2025: the
 *   sign as it stands today.
 * - "Intimidator (Carowinds) 1.jpg", Jeremy Thompson, CC BY 2.0, 2023: queue.
 * - "Intimidator sign and lift hill.jpg", "Intimidator entrance plaza.jpg",
 *   "Intimidator train passing over queue.jpg", Martin Lewison, CC BY-SA 2.0,
 *   2012: station roof, sails and the concrete queue tunnel. The old name's
 *   sign and livery in them are not used.
 * - "Intimidator 0613 (7470270940).jpg", mliu92, CC BY-SA 2.0, 2012: the
 *   supports from above.
 *
 * Measured: the rail tops every 4 m (about 0.15 m; 0.3 m on the thin 2011
 * returns), the bank, most legs and their feet, the station roof, the transfer
 * frame. Drawn length 1,602 m against 1,620 published, steepest 72 degrees.
 * Estimated: the box spine's depth (1.35 m, from the photos and the other B&M
 * hyper beside it); columns straight under the track where the lidar is thin,
 * set on footings read off the aerial; second legs at 350 and 940, of which
 * only the footings show; the low pedestals' exact places; the rails
 * inside the station; the barn's walls, which no photo shows; the size of the
 * new sign, scaled from its posts.
 *
 * Sign: lettered in its real letterforms, although STYLE.md keeps lettering for
 * famous signs: this rework letters each ride's own name sign. Left out: its
 * turquoise trim, the dust behind the car, fences, planting, the lift's safety
 * net and the queue's railings.
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the ride's trains,
 * eight cars of four, runs the measured track, empty. Its speed is the energy
 * check's; lift, station and brakes are paced by estimate, and so is how much
 * the mid-course brakes take. Frame 0 has it standing in the station. Its form is
 * from "A Thunder Striker train heading out of the station toward the lift",
 * "A Thunder Striker train starting up the red lift hill" and "A Thunder
 * Striker train climbing the red hill with more hills beyond", ThrillZing,
 * October 2024, CC BY 4.0, and "Intimidator (Carowinds) 2.jpg", Jeremy
 * Thompson, CC BY 2.0, 2023.
 *
 * Night: red lights run up the lift (Carowinds Connection, December 2016; Love
 * 2 Travel With Kids, March 2013; look-only, no licensed night photo), drawn as
 * beads every 5 m; their real spacing is not known. The sign's letters are
 * translucent channel letters and are taken to be lit.
 */
import { Part, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, catwalk, clearOf, dot, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { boxTrack, broadTrack, cutout, measured, report, toPark } from './carowinds-fury-325'

/** The anchor in the lidar's frame. The catalog places it 0.75 m west and 1.5 m north of this: the lidar lies that far from the state aerials and OSM (see ./carowinds-fury-325.ts). What was read off an aerial is moved into the lidar's frame. */
const ANCHOR = toPark([-80.9390471, 35.1012365])
/** How far the legs run on under their ground: the map's terrain is smoother than the lidar's. */
const SUNK = 0.4
/** The lowest foot, outside the hammerhead. */
const DATUM = 191.8 - SUNK
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z: number): V3 => sub([x, y, z], O)

// The rail tops, every 4 m from the lift's crest in the direction of travel: x, y, z, bank.
const ROWS = [
  376.58,-79.58,265.32,0, 378.68,-82.78,264.79,0, 380.66,-85.73,263.2,0, 382.52,-88.24,260.77,0, 384.22,-90.36,257.8,0, 385.67,-92.22,254.53,0,
  386.87,-93.9,251.07,0, 387.9,-95.41,247.49,0, 388.82,-96.74,243.81,0, 389.67,-97.9,240.07,0, 390.45,-98.93,236.27,0, 391.17,-99.92,232.46,0,
  391.87,-100.95,228.66,0, 392.66,-102.12,224.95,0, 393.63,-103.51,221.37,0, 394.85,-105.2,218,0, 396.27,-107.19,214.88,0, 397.86,-109.48,212.04,0,
  399.58,-112.03,209.53,0, 401.42,-114.8,207.35,0, 403.39,-117.71,205.5,0, 405.5,-120.71,203.96,0, 407.71,-123.78,202.72,0, 409.96,-126.93,201.76,0,
  412.22,-130.14,201.08,0, 414.51,-133.37,200.64,0, 416.86,-136.59,200.41,0, 419.19,-139.84,200.35,0, 421.41,-143.16,200.46,0,
  423.59,-146.49,200.77,0, 425.82,-149.75,201.33,0, 428.09,-152.91,202.19,0, 430.32,-155.98,203.39,0, 432.45,-158.97,204.94,0,
  434.43,-161.86,206.82,-1, 436.3,-164.59,209.05,-2, 438.04,-167.1,211.59,-2, 439.62,-169.37,214.45,-3, 441.04,-171.4,217.56,-4,
  442.31,-173.22,220.87,-4, 443.46,-174.92,224.3,-3, 444.55,-176.65,227.74,-3, 445.77,-178.46,231.1,-2, 447.22,-180.34,234.33,0,
  448.8,-182.37,237.42,3, 450.38,-184.62,240.35,4, 451.98,-187.11,243.07,2, 453.76,-189.78,245.5,1, 455.76,-192.62,247.54,1, 457.93,-195.65,249.07,-3,
  460.22,-198.83,250.03,-18, 462.62,-202.04,250.43,-44, 465.02,-205.2,250.31,-72, 467.08,-208.37,249.61,-94, 468.48,-211.59,248.27,-105,
  469.01,-214.78,246.45,-109, 468.58,-217.74,244.28,-111, 467.32,-220.3,241.83,-110, 465.54,-222.32,239.12,-104, 463.52,-223.76,236.19,-89,
  461.34,-224.68,233.1,-70, 458.99,-225.25,229.98,-51, 456.51,-225.58,226.89,-31, 453.94,-225.71,223.84,-13, 451.27,-225.77,220.88,-1,
  448.48,-225.89,218.02,5, 445.53,-226.03,215.33,12, 442.42,-226.21,212.88,22, 439.15,-226.56,210.67,34, 435.84,-227.19,208.56,43,
  432.57,-228.03,206.47,45, 429.29,-229.03,204.46,44, 425.99,-230.25,202.64,44, 422.71,-231.78,201.08,45, 419.49,-233.65,199.74,47,
  416.38,-235.77,198.5,47, 413.4,-238.09,197.31,42, 410.57,-240.66,196.26,29, 407.86,-243.46,195.54,16, 405.22,-246.41,195.23,7,
  402.63,-249.44,195.27,3, 400.09,-252.5,195.62,1, 397.64,-255.58,196.28,0, 395.3,-258.65,197.25,0, 393.05,-261.67,198.56,0, 390.86,-264.56,200.21,0,
  388.74,-267.31,202.16,0, 386.75,-269.91,204.42,0, 384.94,-272.33,207,0, 383.32,-274.53,209.89,0, 381.87,-276.54,213.02,0, 380.52,-278.42,216.27,0,
  379.22,-280.21,219.58,0, 377.92,-281.93,222.94,0, 376.52,-283.69,226.25,0, 374.98,-285.62,229.41,0, 373.3,-287.74,232.4,0, 371.55,-290.03,235.19,0,
  369.66,-292.51,237.74,0, 367.59,-295.2,239.92,0, 365.37,-298.13,241.57,0, 363.03,-301.25,242.56,0, 360.62,-304.46,242.74,0, 358.23,-307.62,242.08,0,
  355.93,-310.62,240.67,0, 353.77,-313.38,238.68,0, 351.79,-315.92,236.26,0, 349.99,-318.28,233.55,0, 348.34,-320.5,230.62,0, 346.8,-322.52,227.52,0,
  345.39,-324.35,224.24,0, 344.12,-326.08,220.85,0, 342.92,-327.76,217.41,0, 341.66,-329.43,214.01,0, 340.29,-331.17,210.69,0, 338.8,-333.11,207.55,0,
  337.17,-335.3,204.67,0, 335.37,-337.76,202.11,0, 333.41,-340.42,199.9,0, 331.3,-343.25,198.04,0, 329.08,-346.2,196.54,0, 326.76,-349.23,195.4,0,
  324.35,-352.32,194.64,0, 321.92,-355.45,194.23,0, 319.51,-358.62,194.15,0, 317.1,-361.79,194.34,0, 314.69,-364.95,194.75,0, 312.3,-368.09,195.35,0,
  309.92,-371.21,196.11,0, 307.56,-374.31,197,0, 305.22,-377.38,198.02,1, 302.9,-380.43,199.16,2, 300.61,-383.46,200.41,3, 298.35,-386.44,201.81,2,
  296.11,-389.33,203.41,-7, 293.87,-392.13,205.17,-23, 291.69,-394.93,206.99,-41, 289.54,-397.7,208.82,-53, 287.17,-400.3,210.6,-62,
  284.48,-402.57,212.37,-66, 281.63,-404.51,214.3,-65, 278.7,-406.16,216.36,-57, 275.59,-407.59,218.36,-41, 272.37,-408.9,220.3,-16,
  269.17,-410.18,222.31,13, 266.12,-411.55,224.44,41, 263.29,-413.19,226.6,64, 260.8,-415.23,228.68,80, 258.77,-417.73,230.56,90,
  257.4,-420.72,232.16,95, 256.78,-424.12,233.34,97, 257,-427.64,234.01,97, 258.23,-430.76,234.22,97, 260.59,-433.04,234.09,96,
  263.76,-434.36,233.52,95, 267.13,-434.75,232.39,94, 270.27,-434.23,230.71,92, 272.97,-432.89,228.64,89, 275.15,-430.97,226.28,83,
  276.78,-428.66,223.71,74, 277.84,-426.09,221.01,60, 278.48,-423.33,218.28,41, 278.94,-420.42,215.59,16, 279.37,-417.4,213.01,-13,
  279.76,-414.29,210.54,-39, 280.14,-411.14,208.18,-56, 280.76,-407.97,205.93,-64, 281.81,-404.85,203.77,-63, 283.32,-401.84,201.73,-52,
  285.1,-398.88,199.82,-33, 287.02,-395.91,198.03,-14, 289.09,-392.91,196.46,-2, 291.36,-389.87,195.27,1, 293.74,-386.78,194.51,0,
  296.15,-383.62,194.15,0, 298.58,-380.46,194.16,0, 301.03,-377.35,194.57,0, 303.45,-374.29,195.38,0, 305.78,-371.29,196.58,0,
  307.99,-368.39,198.18,0, 310.07,-365.64,200.16,0, 312.01,-363.08,202.52,0, 313.77,-360.75,205.22,0, 315.35,-358.63,208.2,0, 316.85,-356.67,211.34,0,
  318.34,-354.76,214.52,0, 319.87,-352.78,217.65,0, 321.49,-350.63,220.63,0, 323.23,-348.31,223.41,0, 325.13,-345.79,225.92,0, 327.2,-343.08,228.05,0,
  329.46,-340.17,229.67,0, 331.85,-337.08,230.62,0, 334.28,-333.88,230.75,0, 336.64,-330.7,230.04,0, 338.84,-327.65,228.6,0, 340.86,-324.81,226.58,0,
  342.76,-322.22,224.15,0, 344.56,-319.87,221.44,0, 346.22,-317.71,218.49,0, 347.74,-315.71,215.36,0, 349.16,-313.8,212.14,0, 350.59,-311.88,208.93,0,
  352.13,-309.85,205.87,0, 353.87,-307.63,203.05,0, 355.78,-305.16,200.59,0, 357.85,-302.45,198.53,0, 360.05,-299.55,196.92,0,
  362.36,-296.51,195.78,0, 364.74,-293.39,195.1,0, 367.16,-290.23,194.88,0, 369.58,-287.09,195.12,0, 371.95,-284,195.86,0, 374.26,-281.02,197.09,0,
  376.47,-278.18,198.79,0, 378.52,-275.51,200.91,0, 380.39,-273.07,203.42,0, 382.1,-270.85,206.26,0, 383.68,-268.79,209.29,0, 385.19,-266.76,212.4,0,
  386.75,-264.65,215.44,0, 388.44,-262.4,218.3,0, 390.29,-259.96,220.91,0, 392.26,-257.29,223.2,0, 394.37,-254.4,225.06,0, 396.69,-251.36,226.34,0,
  399.18,-248.24,226.86,0, 401.68,-245.11,226.56,0, 404.02,-242.02,225.47,0, 406.17,-239.08,223.73,0, 408.18,-236.38,221.52,0,
  410.08,-233.95,218.94,0, 411.84,-231.71,216.1,0, 413.46,-229.6,213.11,0, 415.05,-227.52,210.07,0, 416.69,-225.37,207.15,0, 418.47,-223.02,204.49,0,
  420.39,-220.47,202.12,0, 422.45,-217.76,200.05,0, 424.63,-214.92,198.32,0, 426.9,-211.97,196.95,0, 429.27,-208.93,195.93,0, 431.7,-205.85,195.28,0,
  434.12,-202.72,195.08,2, 436.35,-199.47,195.39,8, 438.25,-196.1,196.15,20, 439.89,-192.67,197.18,33, 441.41,-189.28,198.42,42,
  442.72,-185.98,199.97,50, 443.63,-182.68,201.81,55, 444.11,-179.37,203.86,58, 444.27,-176.13,206.09,60, 444.1,-173.02,208.51,61,
  443.49,-170.01,210.99,53, 442.53,-166.96,213.39,35, 441.49,-163.78,215.62,16, 440.52,-160.45,217.69,4, 439.59,-156.99,219.53,0,
  438.63,-153.35,220.92,0, 437.64,-149.56,221.72,0, 436.64,-145.68,222,0, 435.63,-141.8,221.99,0, 434.59,-137.93,221.9,0, 433.54,-134.07,221.79,0,
  432.49,-130.21,221.64,0, 431.44,-126.36,221.48,0, 430.39,-122.5,221.34,0, 429.34,-118.63,221.2,0, 428.27,-114.77,220.94,0, 427.19,-110.96,220.34,0,
  426.14,-107.29,219.14,0, 425.18,-103.85,217.31,0, 424.31,-100.68,214.99,0, 423.51,-97.75,212.37,0, 422.74,-94.92,209.63,0, 421.97,-91.99,207.02,0,
  421.12,-88.82,204.8,0, 420.16,-85.35,203.18,0, 419.13,-81.63,202.3,0, 418.09,-77.82,202.24,0, 417.07,-74.07,202.99,0, 416.1,-70.55,204.49,0,
  415.23,-67.29,206.58,0, 414.42,-64.22,209.02,0, 413.6,-61.18,211.52,0, 412.73,-58.01,213.82,0, 411.81,-54.61,215.75,-1, 410.86,-50.97,217.18,-7,
  409.81,-47.17,218.07,-24, 408.62,-43.33,218.34,-48, 407.5,-39.57,217.96,-70, 406.87,-35.9,217,-83, 406.95,-32.36,215.68,-90,
  407.65,-28.99,214.13,-89, 408.96,-25.92,212.37,-81, 410.93,-23.34,210.4,-73, 413.51,-21.37,208.33,-67, 416.56,-19.94,206.34,-63,
  419.89,-19.04,204.48,-59, 423.38,-18.79,202.76,-56, 426.92,-19.26,201.25,-56, 430.42,-20.4,200.11,-57, 433.78,-22.17,199.41,-58,
  436.87,-24.48,199.18,-57, 439.57,-27.26,199.39,-55, 441.74,-30.41,200.01,-54, 443.27,-33.9,200.88,-55, 444.07,-37.62,201.83,-61,
  444.21,-41.4,202.86,-66, 443.74,-45.07,204.09,-68, 442.69,-48.54,205.46,-66, 441.02,-51.73,206.86,-64, 438.71,-54.47,208.23,-63,
  435.83,-56.56,209.56,-62, 432.51,-57.8,210.84,-62, 428.98,-58.04,212.06,-63, 425.5,-57.24,213.19,-66, 422.28,-55.48,214.16,-65,
  419.35,-52.99,214.81,-55, 416.52,-50.18,214.9,-34, 413.64,-47.42,214.35,-14, 410.75,-44.84,213.22,-3, 407.98,-42.46,211.54,0,
  405.39,-40.21,209.45,0, 402.89,-37.98,207.23,0, 400.35,-35.64,205.26,0, 397.64,-33.11,203.9,0, 394.79,-30.46,203.41,0, 391.93,-27.84,203.9,0,
  389.19,-25.37,205.28,0, 386.63,-23.05,207.28,0, 384.13,-20.79,209.48,0, 381.54,-18.45,211.48,0, 378.78,-15.96,212.98,0, 375.86,-13.34,213.76,0,
  372.89,-10.65,213.79,0, 369.95,-7.96,213.26,0, 367.04,-5.3,212.48,0, 364.15,-2.64,211.68,0, 361.26,0.03,210.92,0, 358.35,2.69,210.2,1,
  355.41,5.28,209.47,1, 352.42,7.81,208.67,0, 349.42,10.31,207.82,0, 346.45,12.85,207.01,0, 343.53,15.45,206.22,0, 340.63,18.1,205.43,0,
  337.73,20.75,204.67,0, 334.82,23.41,204.04,0, 331.9,26.07,203.63,0, 328.98,28.73,203.37,0, 326.04,31.41,203.14,0, 323.08,34.1,202.91,0,
  320.13,36.8,202.68,0, 317.19,39.52,202.48,0, 314.28,42.29,202.31,0, 311.21,45.08,202.11,0, 307.64,47.5,201.86,0, 303.4,48.65,201.57,0,
  299.14,47.63,201.33,0, 296.19,44.49,201.13,0, 295.44,40.29,200.93,0, 296.63,36.17,200.69,0, 298.78,32.56,200.45,0, 301.12,29.26,200.27,0,
  303.42,25.99,200.16,0, 305.66,22.69,200.09,0, 307.9,19.37,199.99,0, 310.13,16.05,199.9,0, 312.37,12.74,199.83,0, 314.61,9.42,199.77,0,
  316.85,6.1,199.71,0, 319.09,2.79,199.64,0, 321.36,-0.52,199.56,0, 323.64,-3.82,199.48,0, 325.91,-7.08,199.61,0, 328.08,-10.19,200.35,0,
  330.07,-13.03,201.99,0, 331.89,-15.64,204.34,0, 333.64,-18.14,206.95,0, 335.38,-20.63,209.57,0, 337.14,-23.14,212.14,0, 338.9,-25.66,214.7,0,
  340.66,-28.18,217.26,0, 342.42,-30.69,219.83,0, 344.18,-33.21,222.39,0, 345.94,-35.73,224.95,0, 347.7,-38.24,227.52,0, 349.46,-40.76,230.08,0,
  351.23,-43.28,232.64,0, 352.99,-45.8,235.2,0, 354.75,-48.32,237.78,0, 356.51,-50.83,240.36,0, 358.25,-53.33,242.95,0, 359.99,-55.8,245.52,0,
  361.73,-58.29,248.06,0, 363.49,-60.8,250.6,0, 365.24,-63.32,253.17,0, 366.99,-65.82,255.77,0, 368.72,-68.3,258.39,0, 370.49,-70.82,260.96,0,
  372.37,-73.49,263.2,0, 374.42,-76.43,264.75,0,
]

/** Every support: the frame it carries, its height, the ground straight under the spine if a column stands there, and the feet of its leaning legs with their ground. */
const SUPPORTS: { s: number; h: number; under: number; feet: V3[] }[] = [
  { s: 1507, h: 6, under: 0, feet: [[324.9 - O[0], -10.3 - O[1], 195.7]] },
  { s: 1527, h: 18, under: 196, feet: [[342.2 - O[0], -23 - O[1], 196.1]] },
  { s: 1554, h: 35, under: 195.9, feet: [[361.6 - O[0], -35 - O[1], 195.9]] },
  { s: 1582, h: 53, under: 196, feet: [[379 - O[0], -48.4 - O[1], 195.9]] },
  { s: 1608, h: 69, under: 196, feet: [[395.6 - O[0], -61.6 - O[1], 195.9]] },
  { s: 25, h: 54, under: 196, feet: [[402.3 - O[0], -81.5 - O[1], 195.9]] },
  { s: 50, h: 31, under: 196, feet: [[400.4 - O[0], -95.2 - O[1], 196]] },
  { s: 66, h: 18, under: 195.8, feet: [] },
  { s: 79, h: 10, under: 195.8, feet: [[405.8 - O[0], -115 - O[1], 195.8]] },
  { s: 98, h: 5, under: 195.6, feet: [] },
  { s: 108, h: 4, under: 195.9, feet: [] },
  { s: 117, h: 5, under: 195.9, feet: [] },
  { s: 126, h: 7, under: 195.4, feet: [[426.4 - O[0], -156.5 - O[1], 196.1]] },
  { s: 141, h: 14, under: 195.2, feet: [] },
  { s: 156, h: 27, under: 0, feet: [[451.8 - O[0], -168.7 - O[1], 193.6], [438.9 - O[0], -176.9 - O[1], 193.8]] },
  { s: 173, h: 42, under: 193.6, feet: [[457.3 - O[0], -175.9 - O[1], 193.5]] },
  { s: 194, h: 55, under: 193.4, feet: [[442.5 - O[0], -204.9 - O[1], 193.4]] },
  { s: 216, h: 56, under: 0, feet: [[456.2 - O[0], -214.9 - O[1], 193], [474.7 - O[0], -209.6 - O[1], 192.8]] },
  { s: 235, h: 44, under: 0, feet: [[467.7 - O[0], -231.1 - O[1], 192.8], [457.5 - O[0], -213.6 - O[1], 192.9]] },
  { s: 253, h: 30, under: 193, feet: [[455.3 - O[0], -215 - O[1], 193.1]] },
  { s: 269, h: 19, under: 193.3, feet: [[442.5 - O[0], -217.6 - O[1], 193.4]] },
  { s: 281, h: 13, under: 193.3, feet: [[431.2 - O[0], -222.6 - O[1], 193.5]] },
  { s: 293, h: 7, under: 193.4, feet: [] },
  { s: 305, h: 4, under: 193.4, feet: [] },
  { s: 341, h: 7, under: 193.6, feet: [] },
  { s: 350, h: 12, under: 193.6, feet: [[389.4 - O[0], -274.3 - O[1], 193.5]] },
  { s: 364, h: 23, under: 193.5, feet: [] },
  { s: 388, h: 42, under: 193.2, feet: [[380.2 - O[0], -296 - O[1], 193.3]] },
  { s: 407, h: 50, under: 192.9, feet: [] },
  { s: 428, h: 41, under: 192.7, feet: [[358.5 - O[0], -323.6 - O[1], 192.7]] },
  { s: 451, h: 22, under: 192.6, feet: [] },
  { s: 466, h: 11, under: 192.6, feet: [[339.2 - O[0], -338.6 - O[1], 192.5]] },
  { s: 476, h: 6, under: 192.5, feet: [] },
  { s: 518, h: 5, under: 192.4, feet: [] },
  { s: 538, h: 12, under: 192.4, feet: [[299.2 - O[0], -394 - O[1], 192.2]] },
  { s: 554, h: 19, under: 192.3, feet: [[293.5 - O[0], -409 - O[1], 192.1]] },
  { s: 566, h: 25, under: 192.3, feet: [[274.4 - O[0], -401.1 - O[1], 192.7]] },
  { s: 580, h: 31, under: 192.9, feet: [[268.4 - O[0], -418.7 - O[1], 192.5]] },
  { s: 592, h: 37, under: 193.5, feet: [[255.7 - O[0], -416.6 - O[1], 193.9]] },
  { s: 605, h: 42, under: 0, feet: [[270.1 - O[0], -421.9 - O[1], 192.2], [251.2 - O[0], -430.6 - O[1], 192.8]] },
  { s: 618, h: 41, under: 0, feet: [[264.8 - O[0], -445.1 - O[1], 191.9], [268.2 - O[0], -423.4 - O[1], 192.3]] },
  { s: 634, h: 33, under: 0, feet: [[282.2 - O[0], -436 - O[1], 191.8], [269.3 - O[0], -423.1 - O[1], 192.2]] },
  { s: 652, h: 21, under: 192.1, feet: [[269.4 - O[0], -420.9 - O[1], 192.4]] },
  { s: 667, h: 12, under: 192.3, feet: [[274.4 - O[0], -402.8 - O[1], 192.7]] },
  { s: 680, h: 6, under: 192.4, feet: [] },
  { s: 714, h: 5, under: 192.6, feet: [[309.3 - O[0], -370.6 - O[1], 192.5]] },
  { s: 731, h: 15, under: 192.5, feet: [] },
  { s: 753, h: 31, under: 192.6, feet: [[331.6 - O[0], -354 - O[1], 192.4]] },
  { s: 772, h: 38, under: 192.6, feet: [] },
  { s: 790, h: 30, under: 192.7, feet: [[350.7 - O[0], -327.6 - O[1], 192.6]] },
  { s: 810, h: 15, under: 192.8, feet: [] },
  { s: 826, h: 5, under: 193, feet: [] },
  { s: 857, h: 6, under: 193.5, feet: [] },
  { s: 869, h: 13, under: 193.6, feet: [] },
  { s: 884, h: 25, under: 193.6, feet: [] },
  { s: 904, h: 33, under: 193.6, feet: [[407.6 - O[0], -254.8 - O[1], 193.6]] },
  { s: 926, h: 24, under: 193.5, feet: [] },
  { s: 940, h: 14, under: 193.5, feet: [[422.7 - O[0], -230.8 - O[1], 193.4]] },
  { s: 955, h: 5, under: 193.5, feet: [] },
  { s: 991, h: 6, under: 193.5, feet: [] },
  { s: 1006, h: 14, under: 0, feet: [[452.6 - O[0], -173.8 - O[1], 193.6]] },
  { s: 1028, h: 24, under: 195.3, feet: [[450.6 - O[0], -154.2 - O[1], 194.8]] },
  { s: 1044, h: 27, under: 195.4, feet: [[431.4 - O[0], -126.9 - O[1], 195.9]] },
  { s: 1062, h: 26, under: 195.7, feet: [] },
  { s: 1076, h: 25, under: 195.8, feet: [] },
  { s: 1095, h: 14, under: 195.9, feet: [[428.8 - O[0], -94.2 - O[1], 196]] },
  { s: 1107, h: 8, under: 195.9, feet: [[421.6 - O[0], -89.8 - O[1], 195.9]] },
  { s: 1119, h: 7, under: 196, feet: [] },
  { s: 1130, h: 12, under: 195.9, feet: [[422.7 - O[0], -63.4 - O[1], 195.9]] },
  { s: 1149, h: 21, under: 196, feet: [[421.8 - O[0], -46.5 - O[1], 195.9]] },
  { s: 1168, h: 20, under: 195.8, feet: [[415.5 - O[0], -34.6 - O[1], 195.9]] },
  { s: 1183, h: 13, under: 195.9, feet: [[408.7 - O[0], -14.7 - O[1], 195.8]] },
  { s: 1195, h: 7, under: 196.1, feet: [[422.9 - O[0], -13.4 - O[1], 195.9]] },
  { s: 1218, h: 4, under: 195.9, feet: [] },
  { s: 1232, h: 7, under: 195.7, feet: [[441.6 - O[0], -41 - O[1], 195.9]] },
  { s: 1244, h: 10, under: 196.9, feet: [[437.5 - O[0], -49.5 - O[1], 197.3]] },
  { s: 1257, h: 14, under: 197.4, feet: [[433.5 - O[0], -66.7 - O[1], 197.4]] },
  { s: 1268, h: 18, under: 196, feet: [[416.8 - O[0], -63.4 - O[1], 195.9]] },
  { s: 1279, h: 19, under: 195.9, feet: [[421.4 - O[0], -46.4 - O[1], 195.9]] },
  { s: 1288, h: 16, under: 195.9, feet: [[414.5 - O[0], -35 - O[1], 195.9]] },
  { s: 1303, h: 8, under: 195.9, feet: [[403.5 - O[0], -28.2 - O[1], 195.8]] },
  { s: 1331, h: 17, under: 196, feet: [] },
  { s: 1347, h: 17, under: 195.9, feet: [[363.9 - O[0], -10.2 - O[1], 196]] },
  { s: 1363, h: 14, under: 195.9, feet: [] },
  { s: 1377, h: 11, under: 195.9, feet: [[343.8 - O[0], 10.8 - O[1], 196]] },
  { s: 1390, h: 8, under: 195.9, feet: [] },
  { s: 1402, h: 8, under: 195.7, feet: [[326.6 - O[0], 26.3 - O[1], 195.9]] },
  { s: 1413, h: 7, under: 195.6, feet: [] },
  { s: 1425, h: 7, under: 195.6, feet: [[312.1 - O[0], 48.2 - O[1], 195.4]] },
  { s: 1439, h: 6, under: 195.4, feet: [[295.8 - O[0], 50.7 - O[1], 195]] },
  { s: 1447, h: 5, under: 195.6, feet: [] },
]
/** The red pedestals under the track where it runs low: frame, ground. Their places are read off the aerial and the photos. */
const PEDESTALS: P2[] = [[322, 193.5], [332, 193.6], [486, 192.5], [498, 192.4], [510, 192.4], [689, 192.4], [703, 192.5], [836, 193.5], [846, 193.3], [966, 193.7], [976, 193.6], [983, 193.5]]

const RED = finish('striker-red', 0xd9463e), GREY = finish('striker-grey', 0xc0c8d2), DARK = finish('striker-charcoal', 0x4a4f57), WHITE = finish('striker-white', 0xe9e9e4), YELLOW = finish('neon-striker-yellow', 0xf6b44c), LIGHT = finish('neon-striker-red', 0xd8463f)
type Parts = Record<'red' | 'grey' | 'dark' | 'white' | 'yellow' | 'light', Part>
const MATS: [keyof Parts, Swatch][] = [['red', RED], ['grey', GREY], ['dark', DARK], ['white', WHITE], ['yellow', YELLOW], ['light', LIGHT]]
const parts = (): Parts => ({ red: new Part(), grey: new Part(), dark: new Part(), white: new Part(), yellow: new Part(), light: new Part() })
/** Supports whose ground the map draws lower still: their legs run on by this much more. */
const DEEP: Record<number, number> = { 117: 0.4, 126: 0.7, 141: 0.4, 1028: 0.4, 1218: 0.4, 1244: 0.3, 689: 0.9 }
const Z: V3 = [0, 0, 1], DEPTH = 1.35
const on = (f: TrackFrame, l: number, u: number): V3 => add(f.p, add(mul(f.left, l), mul(f.up, u)))

function supports(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 1.3, hi: 1.9, w: 1.5, depth: DEPTH }), sides = fine ? 8 : 4, bold = fine ? 0 : 0.3, met: string[] = []
  const footing = (x: number, y: number, g: number, r: number) => {
    const s = r * 1.7, ring: P2[] = [[x - s, y - s], [x + s, y - s], [x + s, y + s], [x - s, y + s]], z = g - DATUM
    walls(P.white, ring, z - 0.4, z + 0.25); poly(P.white, ring.map(([a, b]) => [a, b, z + 0.25] as V3), Z)
  }
  const leg = (s: number, x: number, y: number, g: number, H: V3, r: number, own = s) => {
    const foot: V3 = [x, y, g - DATUM - SUNK - (DEEP[s] ?? 0)]
    if (!free([foot, H], r, own, 9)) met.push(`${s} (${(x + O[0]).toFixed(1)}, ${(y + O[1]).toFixed(1)})`)
    tube(P.grey, [foot, H], [r + bold, r + bold], sides)
    if (!fine) return
    footing(x, y, g, r)
    const d = sub(H, foot), L = Math.hypot(...d), u = mul(d, 1 / L)
    for (let z = 13; z < L - 7; z += 15) tube(P.grey, [add(foot, mul(u, z)), add(foot, mul(u, z + 0.3))], [r * 1.28, r * 1.28], sides, 'both')
  }
  for (const q of SUPPORTS) {
    const f = F[q.s], r = 0.3 + 0.0036 * q.h, T = on(f, 0, -(DEPTH - 0.2))
    // The red bracket under the spine, and the legs meeting at its foot.
    const H = on(f, 0, -(DEPTH + (fine && q.h > 6 ? 0.55 : 0)))
    if (fine && q.h > 6) { const a = mul(f.t, 1.05), b = mul(f.left, 0.42), c = mul(f.t, 0.5); for (const sg of [1, -1]) { poly(P.red, [add(add(T, a), mul(b, sg)), add(sub(T, a), mul(b, sg)), add(sub(H, c), mul(b, sg)), add(add(H, c), mul(b, sg))], mul(f.left, sg)); poly(P.red, [add(add(T, mul(a, sg)), b), sub(add(T, mul(a, sg)), b), sub(add(H, mul(c, sg)), b), add(add(H, mul(c, sg)), b)], mul(f.t, sg)) } poly(P.red, [add(add(H, c), b), sub(add(H, c), b), sub(sub(H, c), b), add(sub(H, c), b)], mul(f.up, -1)) }
    if (q.under) leg(q.s, H[0], H[1], q.under, H, r)
    for (const [x, y, g] of q.feet) {
      // On its side the track is held from outside: the inner leg meets the outer one just under its head.
      const foot: V3 = [x, y, g - DATUM - SUNK], o = q.feet[1], out: V3 = o ? [o[0], o[1], o[2] - DATUM] : foot, J = [0, 1.2, 2, 3].map((k) => add(H, mul(unit(sub(out, H)), k)))
      leg(q.s, x, y, g, J.find((h) => free([foot, h], r, q.s, 9)) ?? H, r)
    }
  }
  // The pipe portal the lift's foot rests on.
  { const f = F[1504], a: V3 = M(330.4, -8.2, 0), b: V3 = M(325, -11.7, 0), z = f.p[2] - DEPTH - 0.35, A: V3 = [a[0], a[1], z], B: V3 = [b[0], b[1], z]
    tube(P.grey, [A, B], [0.42 + bold / 2, 0.42 + bold / 2], sides, 'both')
    for (const q of [A, B]) { tube(P.grey, [[q[0], q[1], 195.7 - DATUM - SUNK], [q[0], q[1], z + 0.4]], [0.42 + bold / 2, 0.42 + bold / 2], sides, true); if (fine) footing(q[0], q[1], 195.7, 0.42) } }
  // The portal over the service road, under the valley of the return.
  { const z = on(F[1316], 0, -DEPTH)[2] - 0.4, A: V3 = [386 - O[0], -28.9 - O[1], z], B: V3 = [392.4 - O[0], -22.4 - O[1], z], g = 195.9 - DATUM - SUNK, w = 0.42 + bold / 2, low: V3 = [396 - O[0], -18.8 - O[1], g]
    tube(P.grey, [sub(A, mul(unit(sub(B, A)), 0.9)), B, low], [w, w, w], sides, 'both'); tube(P.grey, [[A[0], A[1], g], A], [w, w], sides); tube(P.grey, [[385.9 - O[0], -24.5 - O[1], g], add(A, mul(sub(B, A), 0.3))], [0.32 + bold / 2, 0.32 + bold / 2], sides)
    if (fine) for (const [x, y] of [[386, -28.9], [385.9, -24.5], [396, -18.8]]) footing(x - O[0], y - O[1], 195.9, 0.42)
    if (!free([A, B, low], 0.42, 1316, 12)) met.push('road portal') }
  // The low pedestals in the valleys.
  for (const [s, g] of PEDESTALS) {
    const f = F[s], c = on(f, 0, -DEPTH + 0.05), a = unit([f.t[0], f.t[1], 0]), b: V3 = [-a[1], a[0], 0], z = g - DATUM - SUNK - (DEEP[s] ?? 0)
    slab(P.red, [c[0], c[1], (c[2] + z) / 2], mul(a, 0.6), mul(b, 0.42), [0, 0, (c[2] - z) / 2], 'dD')
  }
  // The strut that runs up under the lift, and its hangers.
  { const a = M(331.6, -15, 201.2), b = M(378.6, -82.1, 260.2)
    tube(P.grey, [a, b], [0.2 + bold / 2, 0.2 + bold / 2], fine ? 5 : 3)
    if (!free([a, b], 0.2, 1560, 200)) met.push('lift strut')
    for (const s of fine ? [1541, 1568, 1595, 5] : []) { const h = on(F[s], 0, -DEPTH), k = Math.hypot(h[0] - a[0], h[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]); tube(P.grey, [h, add(a, mul(sub(b, a), Math.min(1, k)))], [0.12, 0.12], 4) } }
  if (met.length) console.log('in the train\'s way:', met.join(' | '))
}

/** Handrail posts and two bars along a line. */
function rail(p: Part, pts: V3[], every = 2.6) {
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1], k = Math.max(1, Math.round(Math.hypot(...sub(b, a)) / every))
    for (const h of [0.55, 1.1]) tube(p, [add(a, [0, 0, h]), add(b, [0, 0, h])], [0.05, 0.05], 3)
    for (let j = i ? 1 : 0; j <= k; j++) { const c = add(a, mul(sub(b, a), j / k)); tube(p, [c, add(c, [0, 0, 1.1])], [0.05, 0.05], 3) }
  }
}

function station(P: Parts, F: TrackFrame[], fine: boolean) {
  // Along the ride (u, from the roof's north-west end), across it (v, to the north-east), height.
  const e = unit([11.8, -17.05, 0]), n: V3 = [-e[1], e[0], 0], S = (u: number, v: number, z: number): V3 => add(M(302.8, 17.05, z), add(mul(e, u), mul(n, v)))
  const box = (p: Part, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, skip = '') => slab(p, S((u0 + u1) / 2, (v0 + v1) / 2, (z0 + z1) / 2), mul(e, (u1 - u0) / 2), mul(n, (v1 - v0) / 2), [0, 0, (z1 - z0) / 2], skip)
  const L = 27, V0 = -1.4, V1 = 13.6, R = 5.8, ridge = 206.6, t = 0.35, G = 195.7, FLOOR = 199.75, zAt = (v: number) => ridge - Math.abs(v - R) * 0.475
  // ---- the red roof: one ridge, a louvred monitor on its south-west side, and the lower wing over the stairs.
  const roof = (u0: number, u1: number, a: number, b: number) => {
    const q = [S(u0, a, zAt(a)), S(u1, a, zAt(a)), S(u1, b, zAt(b)), S(u0, b, zAt(b))], d = (c: V3) => add(c, [0, 0, -t])
    poly(P.red, q, Z); poly(P.dark, q.map(d), [0, 0, -1])
  }
  roof(0, L, V0, R); roof(0, L, R, V1); roof(20.4, 26.2, -5, V0)
  const edge = (a: V3, b: V3, o: V3) => poly(P.red, [a, b, add(b, [0, 0, -t]), add(a, [0, 0, -t])], o)
  const E = (u: number, v: number) => S(u, v, zAt(v)), se = mul(n, -1)
  edge(E(0, V1), E(L, V1), n); edge(E(0, V0), E(20.4, V0), se); edge(E(26.2, V0), E(L, V0), se); edge(E(20.4, -5), E(26.2, -5), se)
  edge(E(20.4, -5), E(20.4, V0), mul(e, -1)); edge(E(26.2, -5), E(26.2, V0), e)
  for (const [u, o] of [[0, mul(e, -1)], [L, e]] as [number, V3][]) { edge(E(u, V0), E(u, R), o); edge(E(u, R), E(u, V1), o) }
  { const a = 2, b = 20.4, v0 = 3.6, v1 = 6.2, top = 207.3, z0 = zAt(v0) - 0.05, z1 = zAt(v1) - 0.05, q = [S(a, v0, top - 0.25), S(b, v0, top - 0.25), S(b, v1, top), S(a, v1, top)]
    poly(P.red, q, Z); poly(P.red, [S(a, v0, z0), S(b, v0, z0), q[1], q[0]], se); poly(P.red, [S(a, v1, z1), S(b, v1, z1), q[2], q[3]], n)
    poly(P.red, [S(a, v0, z0), S(a, v1, z1), q[3], q[0]], mul(e, -1)); poly(P.red, [S(b, v0, z0), S(b, v1, z1), q[2], q[1]], e)
    const k = fine ? 6 : 1; for (let i = 0; i < k; i++) { const w = (b - a) / k; poly(P.dark, [[i * w + 0.35, z0 + 0.35], [(i + 1) * w - 0.35, z0 + 0.35], [(i + 1) * w - 0.35, top - 0.5], [i * w + 0.35, top - 0.5]].map(([u, z]) => S(a + u, v0 - 0.04, z)), se) } }
  for (const v of [0.2, 12]) for (const u of fine ? [0.8, 7, 13.2, 19.4, 25.8] : [0.8, 25.8]) tube(P.grey, [S(u, v, FLOOR - 0.1), S(u, v, zAt(v) - t + 0.05)], [0.25, 0.25], 4)
  for (const u of [20.8, 25.8]) tube(P.grey, [S(u, -4.6, G - 0.4), S(u, -4.6, zAt(-4.6) - t)], [0.2, 0.2], 4)
  if (fine) for (const u of [0.8, 7, 13.2, 19.4, 25.8]) for (const [a, b] of [[0.2, R], [12, R]]) { const c = (v: number) => S(u, v, zAt(v) - t - 0.2); slab(P.grey, mul(add(c(a), c(b)), 0.5), mul(sub(c(b), c(a)), 0.5), mul(e, 0.12), [0, 0, 0.18], 'aAD') }
  // ---- the platforms either side of the track, on corrugated grey rooms.
  const mid = F[1482].p, tv = dot(sub(mid, S(0, 0, DATUM)), n)
  for (const [a, b] of [[-0.8, tv - 1.15], [tv + 1.15, 13]]) { box(P.grey, 0.2, L - 0.4, a, b, G - 0.7, FLOOR - 0.35, 'dD'); box(P.red, 0, L - 0.2, a - 0.15 * Number(a < 0), b, FLOOR - 0.35, FLOOR - 0.05); poly(P.grey, [S(0, a, FLOOR), S(L - 0.2, a, FLOOR), S(L - 0.2, b, FLOOR), S(0, b, FLOOR)], Z) }
  for (const [a, b] of fine ? [[3, 4.4], [9, 11.4], [16, 17.4]] : [[8, 12]]) poly(P.dark, [S(a, -0.84, G - 0.6), S(b, -0.84, G - 0.6), S(b, -0.84, G + 2.4), S(a, -0.84, G + 2.4)], se)
  if (fine) {
    // The rails end 1.6 m from the track: the outer seats reach 1.32.
    rail(P.red, [S(0.1, tv - 1.6, FLOOR), S(0.1, -0.8, FLOOR), S(20.4, -0.8, FLOOR)]); rail(P.red, [S(26.6, -0.8, FLOOR), S(26.7, tv - 1.6, FLOOR)]); rail(P.red, [S(0.1, tv + 1.6, FLOOR), S(0.1, 12.9, FLOOR), S(26.7, 12.9, FLOOR), S(26.7, tv + 1.6, FLOOR)])
    // The stairs under the wing, two flights; the lower one's foot runs on 0.3 m into the map's ground.
    const flight = (u0: number, u1: number, v: number, z0: number, z1: number) => { const N = Math.round((z0 - z1) / 0.23); for (let i = 0; i < N; i++) { const k = (i + 0.5) / N; slab(P.grey, S(u0 + (u1 - u0) * k, v, z0 + (z1 - z0) * k), mul(e, 0.17), mul(n, 0.9), [0, 0, 0.06], 'aAbB') } for (const w of [-0.95, 0.95]) { const a = S(u0, v + w, z0), b = S(u1, v + w, z1); slab(P.red, mul(add(a, b), 0.5), mul(sub(b, a), 0.5), mul(n, 0.05), [0, 0, 0.2], 'aA'); rail(P.red, [a, b]) } }
    box(P.grey, 24.4, 26.2, -4.6, -0.8, FLOOR - 0.2, FLOOR); flight(24.4, 20.6, -1.9, FLOOR, 197.7); box(P.grey, 18.8, 20.6, -4.6, -0.9, 197.5, 197.7); flight(20.6, 25.7, -3.8, 197.7, G - 0.7)
  }
  // ---- the concrete tunnel that takes the queue under the track.
  { const f = F[1457], a = unit([f.t[0], f.t[1], 0]), b: V3 = [-a[1], a[0], 0], c: V3 = [f.p[0], f.p[1], 0], top = f.p[2] - DEPTH - 0.1, z0 = 195.1 - DATUM - SUNK, W = 2.7, D = 2.3
    slab(P.white, add(c, [0, 0, (top + z0) / 2]), mul(a, W), mul(b, D), [0, 0, (top - z0) / 2], 'd')
    for (const s of [1, -1]) {
      const g = (l: number, z: number) => add(add(c, mul(a, l)), add(mul(b, s * (D + 0.04)), [0, 0, z])), z1 = 194.8 - DATUM, z2 = 197.9 - DATUM
      poly(P.dark, [g(-1.5, z1), g(1.5, z1), g(1.5, z2), g(-1.5, z2)], mul(b, s))
      // The buttress walls sloping away along the track.
      for (const k of [1, -1]) { const q = (l: number, w: number, z: number) => add(add(c, mul(a, k * l)), add(mul(b, s * (D - w)), [0, 0, z])), A = [q(W, 0, z0), q(W + 2.6, 0, z0), q(W, 0, top - 0.3)], B = [q(W, 0.4, z0), q(W + 2.6, 0.4, z0), q(W, 0.4, top - 0.3)]; poly(P.white, A, mul(b, s)); poly(P.white, B, mul(b, -s)); poly(P.white, [A[1], A[2], B[2], B[1]], add(a, Z).map((x, i) => (i < 2 ? x * k : x)) as V3) }
    } }
  // ---- the train barn (way/241556397) and the transfer frame that reaches it.
  { const ring = [[334.9, 36.9], [353.6, 19.8], [351.7, 17.8], [368.3, 2.5], [365.4, -0.7], [330.1, 31.7]].map(([x, y]) => { const c = M(x, y, 0); return [c[0], c[1]] as P2 }), g = G - DATUM - 0.7, z = 206.65 - DATUM
    walls(P.grey, ring, g, z - 0.7); walls(P.white, ring, z - 0.7, z)
    poly(P.white, [ring[0], ring[1], ring[2], ring[5]].map((c) => [...c, z] as V3), Z); poly(P.white, [ring[2], ring[3], ring[4], ring[5]].map((c) => [...c, z] as V3), Z)
    // The two doorways on the transfer side.
    const a: V3 = [...ring[5], 0], b: V3 = [...ring[0], 0], d = sub(b, a), o = unit([-d[1], d[0], 0]), at = (k: number, h: number) => add(add(a, mul(d, k)), add(mul(o, 0.04), [0, 0, h]))
    poly(P.dark, [at(0.12, 200.3 - DATUM), at(0.88, 200.3 - DATUM), at(0.88, 205 - DATUM), at(0.12, 205 - DATUM)], o)
    const N = [[313.9, 44.8], [319, 50.4], [320.6, 38.6], [325.6, 43.9], [327.1, 32.7], [332.2, 38]].map(([x, y]) => M(x, y, 200.4)), bar = (i: number, j: number, r = 0.22) => tube(P.white, [N[i], N[j]], [r, r], 4)
    for (const [i, j] of fine ? [[0, 1], [2, 3], [4, 5], [1, 3], [3, 5], [2, 4], [2, 5], [3, 4]] : [[0, 1], [2, 3], [4, 5], [1, 5]]) bar(i, j, fine ? 0.2 : 0.35)
    for (const i of fine ? [0, 1, 2, 3, 4, 5] : [1, 5]) tube(P.white, [[N[i][0], N[i][1], 194.8 - DATUM - SUNK], N[i]], [0.2, 0.2], 4) }
  // ---- the queue's sails: two rows of three, each hoisted at its corner to the plaza.
  { const d = unit([0.6, -0.8, 0]), w: V3 = [-d[1], d[0], 0]
    for (const [x, y] of [[281, 36.5], [275.2, 27]]) for (let i = 0; i < 3; i++) {
      const c = (l: number, k: number, z: number) => add(M(x, y, z), add(mul(d, i * 5 + l), mul(w, k)))
      const A = c(0, -0.4, 200.9), B = c(4.7, 0, 198.7), C = c(4.7, 4.6, 198.6), D = c(0.3, 4.6, 199.3)
      for (const T of [[A, B, C], [A, C, D]]) { poly(P.white, T, Z); poly(P.dark, T.map((q) => add(q, [0, 0, -0.06])), [0, 0, -1]) }
      for (const q of fine ? [A, B, C, D] : [A, C]) tube(P.white, [[q[0], q[1], 195.9 - DATUM - SUNK], q], [0.12, 0.12], 4)
    } }
}

/** The sign over the queue's mouth, traced from Therguy10's photo of 2025; pixels of its 1,533 px wide copy. */
function sign(P: Parts, fine: boolean) {
  const r = unit([0.247, -0.969, 0]), o: V3 = [r[1], -r[0], 0], c = M(271.33, 25.58, DATUM), at = (u: number, v: number, w: number): V3 => add(add(c, mul(r, u)), add(mul(o, w), [0, 0, v - DATUM]))
  // The photo stands to the left of the sign: its right half is drawn out again.
  const K = 262, one = (x: number, y: number): Pt => [(x + (x > 480 ? (x - 480) ** 2 / 1700 : 0) - 500) / K, 199 + (655 - y) / K], px = (a: number[][]) => a.map(([x, y]) => one(x, y))
  cutout(P.red, px([[-10, 178], [300, 163], [715, 250], [905, 335], [912, 380], [880, 550], [500, 657], [60, 530], [-10, 480]]), at, 0.16, -0.16)
  cutout(P.dark, px([[85, 212], [240, 215], [300, 232], [500, 246], [700, 270], [890, 296], [893, 395], [868, 412], [852, 540], [740, 545], [570, 548], [528, 612], [505, 545], [165, 560], [150, 540], [175, 390], [85, 385]]), at, 0.26, 0.14)
  // The black racing car above the name.
  cutout(P.dark, px([[300, 240], [305, 180], [360, 165], [440, 130], [515, 145], [560, 152], [700, 190], [732, 215], [728, 270], [500, 246]]), at, 0.24, -0.1)
  if (fine) { cutout(P.white, px([[375, 168], [440, 138], [438, 165]]), at, 0.27); cutout(P.white, px([[448, 137], [508, 152], [450, 162]]), at, 0.27); for (const [x, y] of [[548, 172], [562, 177], [702, 214], [716, 219]]) cutout(P.white, px([[x - 7, y - 9], [x + 7, y - 7], [x + 7, y + 9], [x - 7, y + 8]]), at, 0.27) }
  const pen = new Pen(), m = (x: number, y: number) => { pen.moveTo(one(x, y)); return k }, l = (x: number, y: number) => { pen.lineTo(one(x, y)); return k }, q = (a: number, b: number, x: number, y: number) => { pen.quadTo(one(a, b), one(x, y), fine ? 4 : 2); return k }, k = { l, q }
  // THUNDER
  m(103, 241).l(224, 246); m(168, 244).l(134, 370); m(250, 252).l(224, 372); m(345, 260).l(315, 375); m(238, 312).l(330, 318)
  m(394, 262).l(380, 330).q(370, 376, 412, 378).q(450, 378, 460, 340).l(476, 268); m(512, 385).l(533, 275).l(588, 385).l(602, 284)
  m(655, 288).l(634, 380).l(655, 381).q(695, 380, 704, 335).q(710, 292, 672, 288).l(655, 288); m(792, 297).l(745, 294).l(730, 384).l(784, 388); m(738, 338).l(782, 341)
  m(806, 390).l(822, 302).l(845, 304).q(872, 308, 862, 335).q(852, 356, 815, 350); m(842, 352).l(868, 392)
  // STRIKER, its first I a bolt of lightning
  m(284, 412).q(222, 402, 216, 435).q(216, 455, 244, 468).q(272, 486, 254, 512).q(232, 535, 184, 528); m(300, 414).l(402, 419); m(354, 417).l(324, 530)
  m(410, 530).l(440, 416).l(468, 417).q(506, 422, 496, 450).q(484, 480, 430, 474); m(464, 478).l(504, 530); m(604, 418).l(584, 530); m(666, 418).l(598, 478); m(620, 466).l(662, 524)
  m(754, 421).l(714, 419).l(697, 520).l(746, 522); m(706, 469).l(748, 471); m(775, 522).l(790, 425).l(815, 427).q(844, 433, 834, 458).q(820, 480, 782, 476); m(806, 480).l(838, 522)
  strokes(P.yellow, pen.paths, { width: 0.118, depth: 0.12, place: (u, v, w) => at(u, v, w + 0.26), flat: !fine })
  cutout(P.yellow, px([[542, 368], [574, 410], [556, 455], [572, 455], [528, 588], [534, 500], [519, 498]]), at, 0.38, fine ? 0.26 : undefined)
  for (const u of [-1.32, 1.32]) {
    const b = at(u, 195.8 - SUNK, 0), t = at(u, 199.6, -0.1)
    slab(P.grey, mul(add([b[0], b[1], b[2]], [b[0], b[1], t[2]]), 0.5), mul(r, 0.13), mul(o, 0.13), [0, 0, (t[2] - b[2]) / 2], 'dD')
    if (fine) tube(P.grey, [b, [b[0], b[1], 197.1 - DATUM]], [0.24, 0.24], 8, true)
  }
}

/**
 * The train: eight black cars of four seats, the outer two set back, red along
 * the deck's edges; a stock car's bonnet on the first. x forward, y left, z up
 * from the rails.
 */
function trainCars(): CarParts[] {
  const make = (nose: boolean): CarParts => {
    const dark = new Part(), red = new Part(), grey = new Part()
    slab(dark, [0, 0, 0.42], [0.92, 0, 0], [0, 0.66, 0], [0, 0, 0.12])
    for (const s of [1, -1]) {
      slab(grey, [-0.45, s * 0.86, 0.02], [0.36, 0, 0], [0, 0.1, 0], [0, 0, 0.26], s > 0 ? 'b' : 'B')
      slab(dark, [-0.25, s * 0.96, 0.5], [0.62, 0, 0], [0, 0.3, 0], [0, 0, 0.05], s > 0 ? 'b' : 'B')
      slab(red, [-0.25, s * 1.28, 0.5], [0.62, 0, 0], [0, 0.03, 0], [0, 0, 0.07], s > 0 ? 'b' : 'B')
      for (const [x, y] of [[0.42, 0.32], [-0.2, 0.96]]) {
        slab(dark, [x, s * y, 0.8], [0.27, 0, 0.04], [0, 0.23, 0], [0, 0, 0.13], 'd')
        slab(dark, [x - 0.36, s * y, 1.36], [0.09, 0, 0.02], [0, 0.25, 0], [-0.15, 0, 0.55], 'd')
      }
    }
    if (nose) {
      slab(dark, [1.32, 0, 0.62], [0.42, 0, 0], [0, 0.95, 0], [0, 0, 0.27])
      slab(dark, [1.25, 0, 1.01], [0.42, 0, -0.09], [0, 0.84, 0], [-0.06, 0, 0.13], 'd')
      slab(red, [1.24, 0, 1.15], [0.3, 0, -0.065], [0, 0.5, 0], [0, 0, 0.015], 'd')
      slab(red, [1.75, 0, 0.47], [0.02, 0, 0], [0, 0.93, 0], [0, 0, 0.05], 'a')
    }
    return [{ part: dark, material: DARK }, { part: red, material: RED }, { part: grey, material: GREY }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 8 }, (_, i) => (i ? rest : first))
}

if (import.meta.main) {
  const F = measured(ROWS, O), N = F.length, span = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => F[(a + i) % N])
  report(F, 0, 1385, [0.009, 0.0003])
  const build = (fine: boolean) => {
    const P = parts()
    if (fine) boxTrack(P.red, P.red, F, { gauge: 1.5, r: 0.12, sides: 4, top: 0.27, depth: DEPTH, width: 0.9, tie: 3 })
    else broadTrack(P.red, P.red, F, { W: 3.4, keel: 1.9, depth: 2, deg: 13 })
    supports(P, F, fine)
    // The stair up the right of the lift, round the crest; the walkways on the right of the mid-course brakes and the left of the final ones.
    const walk = (a: number, b: number, s: number, p = P.dark) => catwalk(p, span(a, b), { off: fine ? 1 : 1.72, w: fine ? 0.95 : 1.1, dz: 0.05, sides: [s], rail: fine ? P.red : undefined })
    walk(1508, N + 10, -1); walk(1041, 1084, -1, P.red); walk(1368, 1450, 1, P.red)
    if (fine) {
      // The arms of the safety net on the lift's left, and the mast on its crest.
      for (let s = 1512; s < N; s += 5) { const f = F[s], a = on(f, 0.75, -0.3), b = on(f, 2.5, 0.25); tube(P.red, [a, b], [0.08, 0.08], 3) }
      tube(P.red, [on(F[2], -1.9, 0), on(F[2], -1.9, 3.6)], [0.07, 0.07], 4, true)
    }
    // The lights up both sides of the lift.
    for (let s = 1512; s < N + 4; s += 5) for (const sg of [1, -1]) { const f = F[s % N], b = fine ? 0.2 : 0.32, c = on(f, sg * (fine ? 0.62 : 1.45), fine ? -0.45 : -0.9); for (const v of [1, -1]) for (const k of [1, -1]) poly(P.light, [add(c, mul(f.t, k * 2 * b)), add(c, mul(f.up, v * b)), add(c, mul(f.left, sg * b * 1.4))], add(add(mul(f.left, sg), mul(f.up, v)), mul(f.t, k * 0.5))) }
    // The spiral stair up to the mid-course brakes, set just clear of their walkway.
    { const f = F[1062], c = on(f, -3.15, 0), z0 = 195.7 - DATUM, z1 = F[1062].p[2] + 0.1, K = fine ? 72 : 0, p = (i: number, rr: number): V3 => { const a = (i / 12) * 2 * Math.PI; return [c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr, z0 + (i / 72) * (z1 - z0)] }
      tube(P.grey, [[c[0], c[1], z0 - SUNK], [c[0], c[1], z1]], [fine ? 0.16 : 0.5, fine ? 0.16 : 0.5], 4, true)
      for (let i = 0; i < K; i++) { const q = [p(i, 0.15), p(i, 1.15), p(i + 1, 1.15), p(i + 1, 0.15)]; poly(P.grey, q, Z); poly(P.grey, q.map((x) => add(x, [0, 0, -0.05])), [0, 0, -1]); if (i % 2 === 0) tube(P.grey, [add(p(i, 1.15), [0, 0, 1]), add(p(i + 2, 1.15), [0, 0, 1])], [0.05, 0.05], 3) }
      if (fine) slab(P.red, [...(on(f, -2.5, 0).slice(0, 2) as P2), z1 - 0.05], mul(f.left, 0.65), mul(f.t, 0.8), [0, 0, 0.08]) }
    station(P, F, fine); sign(P, fine)
    for (const [k] of MATS) for (let i = 1; i < P[k].pos.length; i += 3) P[k].pos[i] = Math.max(0, P[k].pos[i])
    return P
  }
  for (const fine of [false, true]) {
    const P = build(fine), out = new URL(`../models/carowinds-thunder-striker${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    // The lift's motor takes hold at its foot; the mid-course brakes on the hammerhead's way back only trim.
    const run = fine ? train(F, trainCars(), { start: F[1482].s, lift: F[1500].s, crest: F[0].s, brake: F[1385].s, creep: 3, chain: 4.5, losses: [0.009, 0.0003], dwell: 10, drives: [{ from: F[1044].s, to: F[1080].s, speed: 18 }] }, { pitch: 1.95, base: 1.2, off: 0.05, twist: 1.5 }) : undefined
    if (run) console.log(run.report)
    const glb = writeGlb('Thunder Striker', MATS.map(([k, material]) => ({ part: P[k], material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 71, trackLength: 1620 }, run)
    await Bun.write(out, glb)
    console.log(`${fine ? 'detail' : 'low'}: ${MATS.reduce((s, [k]) => s + P[k].triangles, 0)} triangles, ${glb.length} bytes; ${MATS.map(([k, m]) => `${m.name} ${P[k].triangles}`).join(', ')}`)
  }
}
