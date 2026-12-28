/**
 * Carolina Cyclone, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-carolina-cyclone.ts
 * Writes models/carowinds-carolina-cyclone.glb and .detail.glb.
 *
 * Arrow Development looping coaster, opened 22 March 1980. The track is not
 * built from a list of elements but from its measured rails (ROWS), so plan,
 * height and roll are the real ones: a left hairpin out of the station, lift,
 * level turn, drop, two vertical loops, a hill and banked turn, two corkscrews
 * over the walkway, a helix in a walled trench, a climb to the brakes.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Park frame and helpers from
 * ./carowinds-fury-325.ts and ./carowinds-vortex.ts; model origin at ANCHOR;
 * heights in the data are NAVD88 metres, DATUM is the model's y = 0.
 *
 * Sources
 * - USGS 3DEP lidar, USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019, public
 *   domain, about 25 returns per m2 here: track, roll, the track's section,
 *   columns, lift towers with their ties and braces, trench, struts, decks,
 *   station roof, the sign's place and size. The denser flight of December 2024
 *   stops at the state line, just short of this ride.
 * - NC OneMap orthoimagery (latest), NC OneMap terms: free and unrestricted
 *   use: the same layout today, footings, colours.
 * - OpenStreetMap (ODbL): order and direction of the track, the station.
 * - Published (RCDB 81, Wikipedia "Carolina Cyclone"): 95 ft (29 m) high, a 65 ft
 *   (20 m) drop, 2,100 ft (640 m) long, 41 mph (66 km/h), four inversions.
 *
 * Photos (Wikimedia Commons, category "Carolina Cyclone")
 * - ThrillZing, October 2024, CC BY 4.0: "The Carolina Cyclone sign beside the teal
 *   track with an orange train on the lift behind it" (the sign's letters are
 *   traced from it), "The Carolina Cyclone tornado sign in front of the teal track,
 *   loops and wooden station building", "Looking up at Carolina Cyclone's loop and
 *   white supports with a train on the far side", "Carolina Cyclone's twin vertical
 *   loops and a train crossing the structure above the trees": today's colours,
 *   ties, columns and their caps, station.
 * - Jeremy Thompson, 2023, CC BY 2.0, "Carolina Cyclone 1": corkscrew, box saddles.
 * - Martin Lewison, 2012, CC BY-SA 2.0, "Carolina Cyclone loops and corkscrew", and
 *   Coasterman1234, 2007, CC BY-SA 3.0, "Carolina Cyclone (Double Loop)" and
 *   "Carolina Cyclone (Drop)": towers, station front, lamps on the lift; the
 *   paint has changed since.
 *
 * Measured: rails and roll (about 0.1 m and 5 degrees; the 30 m through the
 * station and beside the parked train are interpolated between their ends), the
 * track's section (gauge 1.22 m, a spine tube 0.46 m thick, 0.82 m under the
 * rails), the loops' and corkscrews' columns, the towers. The loops' tops are
 * 21 and 18 m over the ground, not the 85 ft Wikipedia gives. Drawn length is
 * 654 m along the rails against 640 m published.
 * Check: at the speeds the heights give, 75 km/h at most, the riders weigh about
 * 1.4 g on top of the first loop and are never short of speed.
 * Estimated: columns straight under low track, which the lidar cannot see and
 * the photos show; where bracing is too thin for the lidar, one cross to a panel;
 * the station's walls, floor and posts behind the front; the transfer track's
 * end; what the trench walls are made of. Left out: fences, planting,
 * the mesh under the corkscrews, the path lamps.
 *
 * The close-up model moves (STYLE.md, "Animation"): the orange one of the ride's two trains, seven
 * cars of two rows of two, runs the measured track in a loop of about 95 s, empty, at
 * the speed the energy check gives; lift, station and brakes are paced by estimate.
 * Frame 0 has it standing in the station. Its form and colours are from "An orange Carolina
 * Cyclone train rolling through an inversion above the giant blue Carowinds chair",
 * "... diving down the vertical loop" and "A yellow Carolina Cyclone train rounding a
 * banked curve" (ThrillZing, 2024; the same cars) and the nose from "Carolina Cyclone 1" (2023).
 *
 * Materials: track and columns are painted steel and the station's tin roof is
 * dull, so nothing is drawn as bare metal; the station's one pane is `window`.
 *
 * Sign: lettered in its real letterforms, although STYLE.md keeps lettering for
 * famous signs: this rework letters each ride's own name sign. No open night
 * photo shows the ride; the floodlights on the lift are in the photos and lit.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import type { TrackFrame } from './coaster-kit'
import { add, clearOf, dot, mul, nearest, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { broadTrack, cutout, report, toPark } from './carowinds-fury-325'
import { framesOf, on, rail, shell, walkway } from './carowinds-vortex'
import { train, type CarParts } from './coaster-train'

/** The catalog's anchor in the lidar's frame, which lies 0.75 m east and 1.5 m south of the state aerials and OSM (see ./carowinds-fury-325.ts). */
const ANCHOR = add([...toPark([-80.943571, 35.1040581]), 0], [0.75, -1.5, 0])
/** How far the legs run on under their ground: the map's terrain is smoother than the lidar's. */
const SUNK = 0.4
/** The floor of the trench. */
const DATUM = 189.5
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z: number): V3 => sub([x, y, z], O)
/** Frames to a metre of track. */
const SUB = 2

// The middle of the rail tops, every 2 m from the brakes in the direction of travel: x, y, z, and the riders' up.
const ROWS = [
  -73.09,96.48,196.51,.02,.03,1, -72.27,98.3,196.44,.01,.03,1, -71.42,100.11,196.36,.01,.04,1, -70.57,101.92,196.29,.01,.04,1,
  -69.72,103.72,196.21,.01,.04,1, -68.87,105.53,196.13,.01,.03,1, -68.02,107.35,196.06,.01,.03,1, -67.18,109.16,196,.01,.03,1,
  -66.34,110.97,195.93,.01,.03,1, -65.5,112.79,195.86,.02,.03,1, -64.66,114.6,195.78,.02,.03,1, -63.82,116.41,195.71,.02,.03,1,
  -62.98,118.22,195.64,.01,.03,1, -62.14,120.04,195.57,.01,.03,1, -61.3,121.85,195.5,.02,.03,1, -60.46,123.66,195.42,.02,.04,1,
  -59.62,125.48,195.33,.02,.04,1, -58.78,127.29,195.22,.02,.05,1, -57.94,129.1,195.11,.02,.05,1, -57.1,130.91,195,.02,.05,1,
  -56.26,132.72,194.89,.02,.05,1, -55.41,134.53,194.78,.02,.05,1, -54.57,136.34,194.67,.02,.05,1, -53.73,138.15,194.56,.02,.05,1,
  -52.89,139.97,194.45,.02,.05,1, -52.05,141.78,194.34,.02,.05,1, -51.21,143.59,194.22,.02,.05,1, -50.37,145.4,194.1,.03,.06,1,
  -49.53,147.21,193.96,.03,.07,1, -48.7,149.02,193.8,.04,.08,1, -47.87,150.83,193.62,.05,.08,1, -47.03,152.64,193.46,.06,.06,1,
  -46.17,154.44,193.33,.06,.03,1, -45.28,156.23,193.25,.03,.02,1, -44.4,158.02,193.2,.02,.01,1, -43.64,159.87,193.17,0,.02,1,
  -43.16,161.81,193.13,0,.02,1, -43.16,163.8,193.09,-.01,.02,1, -43.76,165.7,193.04,-.01,.02,1, -44.96,167.29,193,-.02,.01,1,
  -46.61,168.39,192.95,-.02,.01,1, -48.54,168.87,192.91,-.02,.02,1, -50.52,168.64,192.87,-.02,0,1, -52.29,167.75,192.82,-.01,-.02,1,
  -53.72,166.36,192.79,0,-.03,1, -54.81,164.69,192.75,.02,-.03,1, -55.7,162.89,192.71,.02,-.03,1, -56.49,161.06,192.66,.02,-.04,1,
  -57.28,159.22,192.6,.02,-.04,1, -58.08,157.39,192.56,.02,-.01,1, -58.89,155.56,192.6,.04,.04,1, -59.69,153.74,192.77,.07,.11,.99,
  -60.47,151.93,193.1,.1,.19,.98, -61.24,150.16,193.62,.13,.27,.95, -61.98,148.43,194.29,.15,.34,.93, -62.72,146.74,195.08,.17,.37,.91,
  -63.45,145.08,195.92,.17,.39,.91, -64.18,143.43,196.77,.17,.39,.9, -64.92,141.78,197.63,.17,.39,.9, -65.66,140.13,198.48,.17,.39,.9,
  -66.4,138.48,199.34,.18,.39,.9, -67.14,136.83,200.2,.17,.39,.9, -67.88,135.18,201.05,.17,.39,.9, -68.59,133.52,201.9,.16,.39,.91,
  -69.29,131.84,202.73,.16,.38,.91, -69.99,130.16,203.56,.16,.38,.91, -70.71,128.49,204.39,.17,.38,.91, -71.45,126.83,205.23,.18,.39,.91,
  -72.22,125.19,206.08,.18,.39,.9, -72.98,123.55,206.94,.18,.39,.9, -73.73,121.91,207.79,.17,.39,.91, -74.47,120.25,208.63,.17,.38,.91,
  -75.2,118.59,209.47,.17,.38,.91, -75.92,116.92,210.31,.17,.38,.91, -76.65,115.26,211.15,.17,.38,.91, -77.39,113.6,211.99,.17,.39,.91,
  -78.14,111.96,212.84,.18,.39,.9, -78.91,110.32,213.69,.18,.39,.9, -79.67,108.68,214.55,.18,.39,.9, -80.41,107.04,215.41,.18,.39,.9,
  -81.15,105.39,216.27,.17,.39,.91, -81.89,103.72,217.1,.16,.36,.92, -82.64,102.02,217.84,.13,.3,.94, -83.42,100.27,218.39,.08,.19,.98,
  -84.21,98.45,218.62,.01,.02,1, -85.01,96.63,218.47,-.07,-.16,.98, -85.79,94.87,217.94,-.14,-.3,.94, -86.55,93.19,217.17,-.17,-.38,.91,
  -87.3,91.54,216.32,-.16,-.38,.91, -88.04,89.86,215.54,-.12,-.32,.94, -88.79,88.09,214.99,-.06,-.2,.98, -89.53,86.26,214.7,-.01,-.1,1,
  -90.3,84.41,214.6,.01,-.03,1, -91.11,82.58,214.58,.02,0,1, -91.96,80.77,214.59,.02,0,1, -92.81,78.97,214.61,.03,-.01,1,
  -93.61,77.13,214.62,.06,-.02,1, -94.24,75.24,214.64,.09,-.01,1, -94.58,73.27,214.67,.11,.01,.99, -94.48,71.28,214.7,.15,.04,.99,
  -93.89,69.38,214.73,.18,.1,.98, -92.85,67.68,214.76,.19,.17,.97, -91.43,66.28,214.79,.18,.25,.95, -89.71,65.27,214.81,.12,.31,.94,
  -87.8,64.71,214.82,.05,.33,.94, -85.81,64.66,214.83,-.03,.32,.95, -83.87,65.11,214.81,-.09,.28,.95, -82.1,66.03,214.78,-.13,.23,.96,
  -80.58,67.32,214.74,-.14,.17,.98, -79.31,68.86,214.69,-.12,.12,.99, -78.24,70.54,214.63,-.08,.08,.99, -77.26,72.29,214.56,-.03,.07,1,
  -76.32,74.04,214.43,.02,.1,1, -75.36,75.78,214.17,.07,.16,.99, -74.41,77.48,213.73,.13,.24,.96, -73.47,79.12,213.07,.21,.33,.92,
  -72.59,80.68,212.19,.28,.41,.87, -71.75,82.15,211.13,.32,.48,.82, -70.97,83.54,209.92,.34,.53,.78, -70.23,84.87,208.63,.34,.57,.75,
  -69.5,86.17,207.3,.33,.59,.74, -68.78,87.47,205.95,.32,.59,.74, -68.05,88.77,204.62,.32,.58,.75, -67.32,90.09,203.31,.31,.56,.77,
  -66.57,91.46,202.06,.29,.53,.8, -65.79,92.89,200.9,.26,.48,.84, -64.96,94.4,199.89,.21,.41,.89, -64.09,96,199.06,.15,.33,.93,
  -63.17,97.66,198.44,.09,.24,.97, -62.21,99.37,198.06,.04,.13,.99, -61.22,101.1,197.9,.02,.02,1, -60.23,102.83,197.95,-.01,-.09,1,
  -59.25,104.56,198.21,-.06,-.18,.98, -58.3,106.25,198.68,-.14,-.26,.96, -57.39,107.89,199.38,-.22,-.34,.91, -56.54,109.43,200.31,-.28,-.44,.85,
  -55.77,110.86,201.48,-.32,-.56,.77, -55.11,112.12,202.88,-.36,-.67,.65, -54.6,113.16,204.5,-.41,-.77,.5, -54.28,113.88,206.33,-.46,-.84,.27,
  -54.24,114.15,208.3,-.51,-.86,-.04, -54.58,113.82,210.23,-.46,-.78,-.42, -55.32,112.86,211.78,-.27,-.57,-.78, -56.38,111.4,212.6,-.01,-.22,-.97,
  -57.56,109.81,212.53,.18,.18,-.97, -58.64,108.4,211.63,.31,.54,-.78, -59.43,107.41,210.1,.42,.79,-.45, -59.81,107.04,208.19,.48,.88,-.06,
  -59.77,107.31,206.22,.46,.84,.28, -59.43,108.04,204.4,.42,.75,.51, -58.9,109.08,202.78,.38,.67,.64, -58.25,110.3,201.34,.33,.6,.73,
  -57.51,111.63,200.04,.29,.54,.79, -56.71,113.06,198.89,.24,.48,.84, -55.84,114.56,197.89,.19,.41,.89, -54.92,116.13,197.07,.15,.34,.93,
  -53.97,117.76,196.42,.1,.27,.96, -53,119.44,195.94,.06,.18,.98, -52,121.15,195.65,.02,.1,.99, -50.99,122.87,195.56,-.03,.01,1,
  -49.98,124.59,195.68,-.07,-.09,.99, -49.01,126.3,196.03,-.1,-.21,.97, -48.09,127.98,196.61,-.13,-.32,.94, -47.23,129.59,197.42,-.19,-.43,.89,
  -46.44,131.1,198.46,-.25,-.52,.81, -45.73,132.47,199.73,-.32,-.62,.72, -45.15,133.63,201.25,-.39,-.72,.58, -44.74,134.51,202.99,-.47,-.8,.38,
  -44.58,134.98,204.92,-.54,-.84,.09, -44.77,134.88,206.89,-.56,-.78,-.29, -45.37,134.14,208.62,-.46,-.59,-.67, -46.32,132.83,209.76,-.26,-.27,-.93,
  -47.45,131.23,210.06,-.01,.1,-1, -48.52,129.68,209.47,.25,.44,-.86, -49.37,128.49,208.13,.44,.69,-.58, -49.86,127.89,206.31,.54,.82,-.2,
  -49.98,127.96,204.32,.52,.84,.17, -49.77,128.59,202.44,.45,.77,.45, -49.3,129.58,200.78,.39,.68,.63, -48.66,130.81,199.33,.34,.57,.75,
  -47.91,132.2,198.11,.29,.47,.83, -47.1,133.73,197.11,.23,.38,.9, -46.23,135.35,196.33,.17,.29,.94, -45.29,137.03,195.79,.12,.18,.98,
  -44.31,138.74,195.48,.07,.07,1, -43.31,140.47,195.41,0,-.03,1, -42.33,142.21,195.58,-.06,-.13,.99, -41.38,143.92,195.99,-.12,-.23,.97,
  -40.45,145.58,196.61,-.17,-.3,.94, -39.54,147.19,197.35,-.19,-.34,.92, -38.63,148.79,198.13,-.18,-.33,.92, -37.73,150.42,198.86,-.15,-.3,.94,
  -36.8,152.09,199.46,-.09,-.25,.96, -35.85,153.79,199.92,0,-.22,.98, -34.88,155.51,200.23,.1,-.19,.98, -33.9,157.24,200.42,.17,-.17,.97,
  -32.9,158.97,200.49,.25,-.16,.96, -31.83,160.66,200.46,.34,-.19,.92, -30.62,162.25,200.34,.45,-.29,.85, -29.24,163.68,200.14,.5,-.43,.75,
  -27.66,164.88,199.91,.46,-.56,.69, -25.9,165.79,199.65,.36,-.66,.65, -24.01,166.38,199.4,.25,-.73,.63, -22.05,166.64,199.13,.13,-.77,.62,
  -20.07,166.6,198.85,.02,-.78,.63, -18.12,166.26,198.57,-.09,-.75,.65, -16.24,165.64,198.29,-.2,-.71,.67, -14.48,164.73,198.02,-.31,-.67,.67,
  -12.89,163.56,197.74,-.42,-.63,.65, -11.49,162.16,197.46,-.53,-.58,.63, -10.28,160.59,197.21,-.62,-.5,.61, -9.3,158.86,197.01,-.71,-.39,.59,
  -8.55,157.01,196.94,-.78,-.26,.58, -8.04,155.08,197.04,-.83,-.11,.55, -7.77,153.12,197.36,-.87,.05,.49, -7.76,151.2,197.9,-.89,.19,.41,
  -7.97,149.37,198.66,-.91,.3,.29, -8.39,147.66,199.61,-.91,.39,.15, -9.03,146.11,200.7,-.89,.45,0, -9.9,144.73,201.86,-.85,.5,-.17,
  -11.05,143.54,202.97,-.76,.52,-.4, -12.51,142.52,203.87,-.58,.5,-.64, -14.24,141.68,204.4,-.31,.43,-.85, -16.09,140.95,204.42,.01,.28,-.96,
  -17.9,140.26,203.95,.36,.03,-.93, -19.52,139.49,203.08,.64,-.25,-.72, -20.86,138.58,201.91,.8,-.45,-.39, -21.87,137.5,200.56,.84,-.54,-.04,
  -22.5,136.22,199.17,.78,-.55,.3, -22.76,134.72,197.88,.63,-.48,.61, -22.68,133.02,196.85,.39,-.36,.85, -22.39,131.16,196.19,.12,-.2,.97,
  -22.03,129.21,195.98,-.17,-.02,.99, -21.75,127.26,196.23,-.44,.17,.88, -21.68,125.38,196.9,-.65,.34,.68, -21.92,123.67,197.89,-.78,.48,.41,
  -22.53,122.17,199.06,-.81,.57,.11, -23.53,120.93,200.26,-.77,.61,-.19, -24.86,119.92,201.34,-.67,.59,-.45, -26.46,119.09,202.19,-.51,.5,-.7,
  -28.25,118.35,202.66,-.22,.28,-.93, -30.12,117.66,202.62,.18,-.05,-.98, -31.91,116.97,202.07,.49,-.29,-.82, -33.5,116.23,201.13,.68,-.42,-.6,
  -34.82,115.34,199.93,.79,-.52,-.32, -35.81,114.25,198.58,.81,-.58,.04, -36.42,112.9,197.25,.73,-.55,.4, -36.66,111.29,196.1,.55,-.44,.71,
  -36.61,109.49,195.25,.3,-.29,.91, -36.36,107.57,194.78,.07,-.14,.99, -36.01,105.61,194.64,-.09,-.01,1, -35.65,103.65,194.77,-.19,.08,.98,
  -35.35,101.69,195.08,-.24,.15,.96, -35.14,99.75,195.49,-.28,.2,.94, -35.04,97.81,195.97,-.29,.23,.93, -35.04,95.87,196.46,-.28,.24,.93,
  -35.12,93.93,196.93,-.25,.23,.94, -35.3,91.98,197.35,-.24,.21,.95, -35.58,90.03,197.68,-.25,.18,.95, -35.98,88.09,197.9,-.28,.15,.95,
  -36.51,86.16,198.01,-.31,.12,.94, -37.16,84.27,197.99,-.32,.08,.94, -37.92,82.43,197.85,-.33,.04,.94, -38.81,80.66,197.57,-.36,.02,.93,
  -39.81,78.98,197.18,-.41,.02,.91, -40.94,77.39,196.71,-.46,.06,.89, -42.17,75.91,196.19,-.5,.12,.86, -43.5,74.53,195.63,-.51,.18,.84,
  -44.94,73.26,195.06,-.51,.24,.83, -46.48,72.13,194.48,-.49,.31,.81, -48.14,71.15,193.94,-.44,.39,.81, -49.9,70.33,193.48,-.37,.47,.8,
  -51.76,69.69,193.14,-.27,.55,.79, -53.7,69.25,192.91,-.17,.6,.78, -55.68,69.05,192.76,-.07,.64,.77, -57.67,69.13,192.65,.03,.64,.76,
  -59.63,69.5,192.54,.13,.63,.76, -61.51,70.16,192.43,.22,.61,.76, -63.27,71.1,192.31,.32,.58,.75, -64.85,72.32,192.19,.42,.52,.74,
  -66.2,73.79,192.08,.52,.44,.73, -67.25,75.48,191.99,.61,.34,.71, -67.96,77.34,191.9,.68,.22,.7, -68.3,79.31,191.81,.72,.09,.68,
  -68.27,81.3,191.72,.74,-.05,.68, -67.88,83.25,191.62,.72,-.18,.68, -67.13,85.1,191.52,.67,-.31,.68, -66.06,86.79,191.42,.59,-.41,.69,
  -64.71,88.25,191.33,.5,-.51,.7, -63.11,89.44,191.23,.4,-.6,.69, -61.32,90.3,191.12,.28,-.67,.68, -59.38,90.79,191.02,.14,-.72,.68,
  -57.39,90.91,190.93,0,-.72,.69, -55.41,90.65,190.9,-.16,-.69,.71, -53.52,90.04,190.98,-.32,-.61,.72, -51.78,89.08,191.2,-.48,-.49,.73,
  -50.29,87.82,191.59,-.61,-.35,.71, -49.1,86.31,192.11,-.69,-.19,.7, -48.21,84.62,192.72,-.71,-.05,.7, -47.61,82.83,193.37,-.69,.08,.72,
  -47.28,80.98,194.04,-.65,.2,.73, -47.26,79.1,194.71,-.58,.32,.75, -47.58,77.25,195.39,-.47,.42,.78, -48.24,75.49,196.05,-.34,.47,.81,
  -49.24,73.87,196.66,-.22,.48,.85, -50.53,72.43,197.18,-.14,.46,.88, -52.08,71.24,197.57,-.09,.41,.91, -53.84,70.33,197.81,-.07,.37,.93,
  -55.74,69.74,197.9,-.06,.35,.94, -57.73,69.51,197.89,-.03,.35,.94, -59.72,69.62,197.81,.01,.35,.94, -61.67,70.05,197.73,.06,.34,.94,
  -63.53,70.77,197.65,.11,.32,.94, -65.28,71.73,197.58,.15,.29,.95, -66.9,72.9,197.52,.17,.25,.95, -68.38,74.24,197.45,.18,.23,.96,
  -69.7,75.74,197.37,.19,.2,.96, -70.85,77.37,197.29,.2,.17,.96, -71.83,79.12,197.2,.2,.14,.97, -72.62,80.95,197.12,.19,.11,.98,
  -73.24,82.85,197.05,.16,.08,.98, -73.73,84.78,196.98,.12,.06,.99, -74.14,86.74,196.94,.06,.04,1, -74.45,88.72,196.88,-.01,.03,1,
  -74.56,90.71,196.8,-.04,.05,1, -74.35,92.69,196.7,-.01,.06,1, -73.82,94.62,196.59,.01,.05,1,
]
/** The columns: the metre of track each carries, then its feet with the ground measured there. */
const SUPPORTS: [number, ...V3[]][] = [
  [261, [-60.7, 102.0, 192.2]],
  [265, [-58.8, 105.4, 192.2]],
  [273, [-55.4, 111.5, 192.4]],
  [280, [-50.7, 120.8, 192.6], [-47.9, 117.2, 192.7]],
  [294, [-66.7, 103.3, 191.2], [-63.5, 100.1, 192.1]],
  [302, [-58.2, 110.3, 192.1]],
  [306, [-56.7, 113.1, 192.3]],
  [312, [-54.0, 117.8, 192.5]],
  [318, [-51.0, 122.9, 191.6]],
  [324, [-48.1, 128.0, 191.1]],
  [330, [-45.7, 132.5, 191.2]],
  [337, [-41.3, 140.6, 192.4], [-38.5, 137.8, 192.2]],
  [351, [-53.2, 122.0, 192.3], [-56.4, 124.4, 191.1]],
  [358, [-48.7, 130.8, 191.1]],
  [364, [-46.2, 135.4, 191.1]],
  [371, [-42.8, 141.3, 191.9]],
  [377, [-40.0, 146.4, 192.7]],
  [385, [-36.3, 152.9, 192.5], [-37.8, 153.5, 192.5]],
  [403, [-25.0, 166.1, 192.6]],
  [418, [-11.5, 162.2, 192.3]],
  [429, [-7.7, 152.2, 192.4]],
  [437, [-9.4, 145.4, 193.1]],
  [456, [-22.5, 136.2, 192.4]],
  [473, [-23.0, 121.5, 193.1]],
  [491, [-36.2, 113.6, 192.9]],
  [503, [-35.5, 102.7, 192.5]],
  [516, [-35.6, 90.0, 192.7]],
  [530, [-40.9, 77.4, 192.8]],
  [543, [-50.8, 70.0, 191.3]],
  [612, [-50.2, 68.3, 191.3]],
  [624, [-64.2, 69.5, 192.1]],
  [648, [-74.6, 90.7, 191.5]],
  [66, [-45.3, 156.2, 190.3]],
  [75, [-43.4, 164.8, 190.5]],
  [84, [-50.5, 168.6, 190.3]],
  [93, [-56.1, 162.0, 190.2]],
  [101, [-59.3, 154.6, 190.6]],]
/** The lift, turn and drop towers' bents: the metre of track, and the ground under the left and right post. Neighbours marked `true` are braced to the one before. */
const BENTS: [number, number, number, boolean?][] = [
  [123, 190.8, 190.6], [131, 190.5, 190.4], [139, 190.4, 190.5, true], [147, 190.4, 190.5], [155, 190.6, 190.6, true], [164, 190.6, 190.7], [171, 190.9, 190.8, true],
  [176, 190.9, 190.9], [183, 191, 191, true], [190, 191.1, 191.1], [198, 191.3, 191.4, true], [205, 191.6, 191.9], [214, 191.6, 191.7], [220, 192.2, 192.3, true],
  [228, 192.3, 192.3, true], [237, 192.3, 192.3, true], [246, 192, 191.5, true], [255, 192, 192.2],
]

const TEAL = finish('cyclone-teal', 0x3fb3ab), WHITE = finish('cyclone-white', 0xe9ebe8), WOOD = finish('cyclone-wood', 0x6f6459), GREY = finish('cyclone-grey', 0x94979a)
const GOLD = finish('cyclone-gold', 0xd9b548), NAVY = finish('cyclone-navy', 0x3c5478), SKY = finish('cyclone-sky', 0x8fb6da), WINDOW = finish('window', 0x64798a), LAMP = finish('lamp-floods', 0xe9ebe8)
type Parts = Record<'teal' | 'white' | 'wood' | 'grey' | 'gold' | 'navy' | 'sky' | 'window' | 'lamp', Part>
const MATS: [keyof Parts, Swatch][] = [['teal', TEAL], ['white', WHITE], ['wood', WOOD], ['grey', GREY], ['gold', GOLD], ['navy', NAVY], ['sky', SKY], ['window', WINDOW], ['lamp', LAMP]]
const parts = () => Object.fromEntries(MATS.map(([k]) => [k, new Part()])) as Parts
const Z: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** Arrow's track: half the gauge, the rails' radius, the spine tube's depth under the rail tops and its radius. */
const HALF = 0.61, RAIL = 0.075, SPINE = 0.82, TUBE = 0.23

/** Two tube rails and the round spine under them, and the ties: on each side a plate that stands under the rail and runs in to the spine. */
function arrowTrack(p: Part, F: TrackFrame[], every: number, closed = true) {
  const keep = [F[0]]
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 8 || dot(f.t, l.t) < Math.cos(0.15) || dot(f.up, l.up) < Math.cos(0.22)) keep.push(f) }
  keep.push(closed ? F[0] : F[F.length - 1])
  for (const [l, u, r, n] of [[HALF, -RAIL, RAIL, 4], [-HALF, -RAIL, RAIL, 4], [0, -SPINE, TUBE, 6]]) {
    const N = (f: TrackFrame, k: number) => { const a = ((k + 0.5) / n) * 2 * Math.PI; return add(mul(f.left, Math.cos(a)), mul(f.up, Math.sin(a))) }, Q = (f: TrackFrame, k: number) => add(on(f, l, u), mul(N(f, k), r))
    for (let i = 0; i + 1 < keep.length; i++) for (let k = 0; k < n; k++) {
      const f = keep[i], g = keep[i + 1]
      p.tri(Q(f, k), Q(f, k + 1), Q(g, k + 1), undefined, undefined, undefined, [N(f, k), N(f, k + 1), N(g, k + 1)]); p.tri(Q(f, k), Q(g, k + 1), Q(g, k), undefined, undefined, undefined, [N(f, k), N(g, k + 1), N(g, k)])
    }
  }
  for (let run = 0, i = 1; i < F.length; i++) {
    run += Math.hypot(...sub(F[i].p, F[i - 1].p))
    if (run < every) continue
    run = 0
    const f = F[i], h = mul(f.t, 0.06)
    for (const s of [1, -1]) {
      const at = (l: number, u: number) => on(f, s * l, u), A = [at(0.54, -0.1), at(0.72, -0.1), at(0.72, -0.62), at(0.54, -0.5)], B = [at(0.54, -0.5), at(0.72, -0.62), at(0.15, -1), at(0.12, -0.64)]
      for (const q of [A, B]) { poly(p, q.map((c) => add(c, h)), f.t); poly(p, q.map((c) => sub(c, h)), mul(f.t, -1)) }
      for (const [a, b, o] of [[A[1], A[2], mul(f.left, s)], [B[0], B[3], f.up]] as [V3, V3, V3][]) poly(p, [add(a, h), add(b, h), sub(b, h), sub(a, h)], o)
    }
  }
}

/** Columns on banks where the map's terrain lies lower than the lidar's: their feet run on further. */
const DEEP = [318, 351, 371]

function supports(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 0.9, hi: 1.7, w: 1.35, depth: 1.05 }), sides = fine ? 8 : 4, met: string[] = []
  for (const [s, ...feet] of SUPPORTS) {
    const f = F[s * SUB], low = f.p[2] - (feet[0][2] - DATUM) < 3.4, spine = on(f, 0, -SPINE), q = feet.map(([x, y, g]) => { const c = M(x, y, g); return Math.hypot(c[0] - spine[0], c[1] - spine[1]) < 0.85 ? ([spine[0], spine[1], c[2]] as V3) : c }), mid = mul(q.reduce(add), 1 / q.length)
    // The column stops under a cap plate, and the teal saddle fills the gap to the spine.
    if (q.length === 1 && Math.hypot(q[0][0] - spine[0], q[0][1] - spine[1]) > 0.85) {
      // A column beside the track, clear of the lower lap, with an arm under the spine.
      const c = q[0], z = spine[2] - TUBE - 0.3, d = unit([spine[0] - c[0], spine[1] - c[1], 0]), bar = (a: V3, e: V3, k: number) => { tube(P.white, [a, e], [k, k], sides, 'both'); if (!free([a, e], k, s * SUB, 6)) met.push(`${s} arm or post, ${(a[2] + O[2]).toFixed(1)}`) }
      bar([c[0], c[1], c[2] - SUNK], [c[0], c[1], z + 0.1], 0.3); bar(sub([c[0], c[1], z], mul(d, 0.5)), add([spine[0], spine[1], z], mul(d, 0.4)), 0.2); continue
    }
    const down = q.length > 1 && Math.abs(f.up[2]) < 0.5 ? unit(sub(mid, spine)) : ([0, 0, -1] as V3), head = add(spine, mul(down, low ? 0.45 : 1.15)), r = (feet.length > 1 ? 0.42 : low ? 0.3 : 0.4) + (fine ? 0 : 0.06)
    for (const c of q) {
      const foot: V3 = [c[0], c[1], c[2] - SUNK - (DEEP.includes(s) ? 0.8 : 0)]
      if (!free([foot, head], r, s * SUB, 6)) met.push(`${s} (${(c[0] + O[0]).toFixed(1)}, ${(c[1] + O[1]).toFixed(1)})`)
      tube(P.white, [foot, head], [r, r], sides)
      if (fine) { const w = r * 1.7, R: P2[] = [[c[0] - w, c[1] - w], [c[0] + w, c[1] - w], [c[0] + w, c[1] + w], [c[0] - w, c[1] + w]]; walls(P.grey, R, foot[2], c[2] + 0.12); poly(P.grey, R.map(([a, b]) => [a, b, c[2] + 0.12] as V3), Z) }
    }
    const across = unit(cross(f.t, down)), a = mul(f.t, 0.42), b = mul(f.t, 0.72), w = mul(across, 0.28), top = add(spine, mul(down, 0.05))
    if (fine) slab(P.white, head, mul(unit([f.t[0], f.t[1], 0]), r * 1.45), mul(unit(cross(Z, [f.t[0], f.t[1], 0])), r * 1.45), [0, 0, 0.05])
    for (const g of [1, -1]) { poly(P.teal, [add(add(head, a), mul(w, g)), add(sub(head, a), mul(w, g)), add(sub(top, b), mul(w, g)), add(add(top, b), mul(w, g))], mul(across, g)); poly(P.teal, [add(add(head, mul(a, g)), w), sub(add(head, mul(a, g)), w), sub(add(top, mul(b, g)), w), add(add(top, mul(b, g)), w)], mul(f.t, g)) }
  }
  if (met.length) console.log('in the train\'s way:', met.join(' | '))
}

/** The white lattice towers under the lift, the turn and the drop. */
function towers(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 1.05, hi: 1.7, w: 1.35, depth: 1.05 }), met: string[] = [], post = fine ? 0.13 : 0.2, tie = fine ? 0.08 : 0.14, brace = fine ? 0.05 : 0.11
  const bar = (a: V3, b: V3, r: number, own = -1) => { tube(P.white, [a, b], [r, r], r > 0.15 ? 4 : 3); if (own >= 0 && !free([a, b], r, own, 6)) met.push(`${own / SUB}`) }
  let last: { top: number; q: (z: number) => [V3, V3]; g: number; one: boolean } | undefined
  for (const [s, gl, gr, joined] of BENTS) {
    const f = F[s * SUB], l = unit([f.left[0], f.left[1], 0]), c = f.p, top = c[2] - 1.12, g = Math.max(gl, gr) - DATUM
    const q = (z: number): [V3, V3] => [[c[0] + l[0] * 1.25, c[1] + l[1] * 1.25, z], [c[0] - l[0] * 1.25, c[1] - l[1] * 1.25, z]]
    // Ties lie at the same heights all along the lift, and at others along the drop.
    // At 237 the lower laps leave room for one post only, under the lowest tie.
    const levels = (s < 212 ? [195.6, 200.2, 204.8, 209.4] : [197.3, 202.8, 208.2]).map((z) => z - DATUM).filter((z) => z < top - 1.2), foot = [gl, gr].map((z) => z - DATUM - SUNK), [A, B] = q(top)
    const one = s === 237, B0 = q(levels[0])
    ;[A, B].forEach((t, i) => bar([t[0], t[1], one ? levels[0] : foot[i]], t, post, s * SUB))
    if (one) { const m = mul(add(...B0), 0.5); bar([m[0], m[1], foot[0]], m, 0.24, s * SUB) }
    bar(A, B, fine ? 0.16 : 0.24)
    // The spine rests on the cross beam.
    slab(P.teal, [c[0], c[1], top + 0.09], mul(l, 0.2), mul(unit([f.t[0], f.t[1], 0]), 0.2), [0, 0, 0.12], 'dD')
    const rows = [g + 0.3, ...levels, top]
    levels.forEach((z) => { const [a, b] = q(z); bar(a, b, tie) })
    if (fine) for (let i = one ? 1 : 0; i + 1 < rows.length; i++) { const [a] = q(rows[i]), [, b] = q(rows[i + 1]); bar(a, b, brace); { const [, d] = q(rows[i]), [e] = q(rows[i + 1]); bar(d, e, brace) } }
    if (joined && last) {
      const t0 = Math.min(last.top, top), R = [...(one || last.one ? [] : [Math.max(last.g, g) + 0.3]), ...levels.filter((z) => z < last!.top - 1.2)]
      for (const i of [0, 1]) {
        // The lidar shows no lowest tie between 228 and 237: the brakes' track passes there.
        levels.filter((z, k) => z < last!.top - 1.2 && !(one && !k)).forEach((z) => bar(last!.q(z)[i], q(z)[i], tie))
        bar(last.q(last.top)[i], q(top)[i], tie)
        for (let k = 0; k < R.length; k++) { const z = R[k], y = R[k + 1] ?? t0; if (y - z < 1.5) continue; bar(last.q(z)[i], q(y)[i], brace); if (fine) bar(last.q(y)[i], q(z)[i], brace) }
      }
    }
    last = { top, q, g, one }
  }
  if (met.length) console.log('towers in the train\'s way at', met.join(' | '))
}

/** Along the track: walkways, the crest's landing, lamps, the transfer deck, the trench round the helix. */
function yard(P: Parts, F: TrackFrame[], fine: boolean) {
  const span = (a: number, b: number) => F.slice(a * SUB, b * SUB + 1), G = (z: number) => z - DATUM
  walkway(P.teal, span(105, 237), -1, { off: 0.88, w: 0.92, dz: -0.28, rail: fine })
  for (const e of [1, -1]) walkway(P.teal, [...F.slice(638 * SUB), ...F.slice(0, 34 * SUB)], e, { off: 0.8, w: 0.85, dz: -0.42, rail: fine && e < 0 })
  { const f = F[177 * SUB], t = unit([f.t[0], f.t[1], 0]), l: V3 = [-t[1], t[0], 0], c: V3 = [f.p[0], f.p[1], G(214.9)], at = (a: number, b: number) => add(c, add(mul(t, a), mul(l, b)))
    slab(P.teal, at(0, -1.75), mul(t, 1.9), mul(l, 0.6), [0, 0, 0.08]); slab(P.teal, at(0, 1.75), mul(t, 1.9), mul(l, 0.6), [0, 0, 0.08])
    if (fine) for (const e of [1, -1]) rail(P.teal, [at(-1.9, 1.2 * e), at(-1.9, 2.3 * e), at(1.9, 2.3 * e), at(1.9, 1.2 * e)]) }
  // Floodlights on poles along the lift's handrail.
  for (const s of [113, 124, 135, 146, 157, 166, 173]) { const f = F[s * SUB], a = on(f, -1.78, 0.4), b = add(a, [0, 0, 1.9]); if (fine) tube(P.teal, [a, add(b, [0, 0, 0.05])], [0.05, 0.05], 4, true); slab(P.lamp, b, mul(f.left, 0.17), mul(unit([f.t[0], f.t[1], 0]), 0.12), [0, 0, 0.12]) }
  // The chain's return under the lift.
  { const A = F[164 * SUB].p, B = F[116 * SUB].p; tube(P.white, [[A[0], A[1], G(210.4)], [B[0], B[1], G(195.4)]], [0.07, 0.07], 3) }
  // The brakes stand on bents; beside them lies the transfer track, whose far end dips to the shop under the station.
  const flat = (s: number): { p: V3; t: V3; l: V3 } => { const f = F[s * SUB], t = unit([f.t[0], f.t[1], 0]); return { p: f.p, t, l: [-t[1], t[0], 0] } }
  for (const s of [4, 11, 18, 25, 32]) {
    const { p, l } = flat(s), z = p[2] - 1.15, a = s > 5 && s < 20 ? 4.1 : 1.55, A = add(p, mul(l, a)), B = sub(p, mul(l, 1.55)), g = G(190.3) - SUNK
    for (const c of [A, B]) tube(P.white, [[c[0], c[1], g], [c[0], c[1], z]], [fine ? 0.16 : 0.24, fine ? 0.16 : 0.24], fine ? 6 : 4)
    tube(P.teal, [[A[0], A[1], z], [B[0], B[1], z]], [0.17, 0.17], 4, 'both')
  }
  { const side: TrackFrame[] = []
    for (let s = 6; s <= 34; s++) { const { p, l } = flat(s), k = Math.max(0, (s - 21) / 13); side.push({ ...F[s * SUB], p: [p[0] + l[0] * 2.72, p[1] + l[1] * 2.72, p[2] - 0.05 - 2.2 * k * k * (3 - 2 * k)], left: l, up: Z, t: F[s * SUB].t, s }) }
    side.forEach((f, i) => { const a = side[Math.max(0, i - 1)].p, b = side[Math.min(side.length - 1, i + 1)].p; f.t = unit(sub(b, a)); f.up = unit(cross(f.t, f.left)) })
    if (fine) arrowTrack(P.teal, side, 2, false); else for (let i = 0; i + 1 < side.length; i += 4) { const f = side[i], g = side[Math.min(i + 4, side.length - 1)]; poly(P.teal, [on(f, 0.8, 0), on(g, 0.8, 0), on(g, -0.8, 0), on(f, -0.8, 0)], f.up, true) }
    walkway(P.teal, side.slice(0, 15), 1, { off: 0.8, w: 0.75, dz: -0.38, rail: fine }) }
  { const a = flat(7), b = flat(22), at = (q: typeof a, e: number): V3 => { const c = sub(q.p, mul(q.l, e)); return [c[0], c[1], G(194.45)] }, A = at(a, 2.4), B = at(b, 2.4); slab(P.teal, mul(add(A, B), 0.5), mul(sub(B, A), 0.5), mul(a.l, 0.55), [0, 0, 0.07]); if (fine) rail(P.teal, [at(a, 2.9), at(b, 2.9)], 3) }

  // The trench: its floor falls to 189.5 m; the wall outside the curve is on the left, the higher one inside it on the right.
  const pick = (T: P2[]) => (s: number) => { let i = 1; while (i < T.length - 1 && s > T[i][0]) i++; const [a, u] = T[i - 1], [b, v] = T[i]; return G(u + (v - u) * Math.max(0, Math.min(1, (s - a) / (b - a)))) }
  const floor = pick([[549, 191], [566, 190.3], [577, 189.7], [588, 189.6], [597, 190], [604, 190.8]]), outer = pick([[549, 191.5], [553, 192.3], [577, 192.3], [583, 192.65], [597, 192.65], [604, 191.6]]), inner = pick([[549, 191.2], [556, 192.1], [563, 192.8], [597, 192.8], [604, 192.1]])
  for (let s = 549; s < 604; s += fine ? 2.5 : 5.5) for (const [e, top] of [[1.85, outer], [-2.85, inner]] as [number, (s: number) => number][]) {
    const u = Math.min(604, s + (fine ? 2.5 : 5.5)), A = flat(Math.round(s * SUB) / SUB), B = flat(Math.round(u * SUB) / SUB), k = Math.sign(e), at = (q: typeof A, w: number, z: number): V3 => [q.p[0] + q.l[0] * w, q.p[1] + q.l[1] * w, z], o = mul(A.l, -k)
    poly(P.wood, [at(A, e, floor(s) - 0.1), at(B, e, floor(u) - 0.1), at(B, e, top(u) + 0.12), at(A, e, top(s) + 0.12)], o)
    poly(P.wood, [at(A, e, top(s) + 0.12), at(B, e, top(u) + 0.12), at(B, e + 0.25 * k, top(u) + 0.12), at(A, e + 0.25 * k, top(s) + 0.12)], Z)
    poly(P.wood, [at(A, e + 0.25 * k, top(s) + 0.12), at(B, e + 0.25 * k, top(u) + 0.12), at(B, e + 0.25 * k, top(u) - 0.5), at(A, e + 0.25 * k, top(s) - 0.5)], mul(o, -1))
  }
  // The slanted white struts across it, over the riders' heads.
  for (let s = 562; s <= 596; s += fine ? 2 : 4) {
    const { p, l } = flat(s), a: V3 = [p[0] + l[0] * 1.95, p[1] + l[1] * 1.95, p[2] + 2.6], b: V3 = [p[0] - l[0] * 2.95, p[1] - l[1] * 2.95, p[2] + 1.6], r = fine ? 0.08 : 0.14
    tube(P.white, [a, b], [r, r], 4, 'both'); tube(P.white, [[a[0], a[1], outer(s)], a], [r, r], 4)
    if (b[2] > inner(s) + 0.2) tube(P.white, [[b[0], b[1], inner(s)], b], [r, r], 4)
  }
}

/** The timber station: `u` along the track northwards, `a` across it to the west, from the middle of the building. */
function station(P: Parts, fine: boolean) {
  const e: V3 = unit([0.42, 0.907, 0]), n: V3 = [-e[1], e[0], 0], S = (u: number, a: number, z: number): V3 => add(M(-55, 139, z), add(mul(e, u), mul(n, a)))
  const box = (p: Part, u0: number, u1: number, a0: number, a1: number, z0: number, z1: number, skip = '') => slab(p, S((u0 + u1) / 2, (a0 + a1) / 2, (z0 + z1) / 2), mul(e, (u1 - u0) / 2), mul(n, (a1 - a0) / 2), [0, 0, (z1 - z0) / 2], skip)
  const U0 = -11.3, U1 = 10, T = 0.16, FLOOR = 194.7, G0 = 190.7
  /** A sheet of tin: pale above, dark timber under and along its edges. */
  const sheet = (q: V3[]) => { poly(P.white, q, Z); const d = q.map((c) => add(c, [0, 0, -T])); poly(P.wood, d, DOWN); const m = mul(q.reduce(add), 1 / q.length); q.forEach((a, i) => { const j = (i + 1) % q.length, b = q[j], o = cross(sub(b, a), Z); poly(P.wood, [a, b, d[j], d[i]], dot(o, sub(a, m)) > 0 ? o : mul(o, -1)) }) }
  // The roof: a ridge straight over the track, and a flatter lean-to on the west.
  const EAST: P2 = [-5.5, 197.85], RIDGE: P2 = [-1.35, 200.4], VALLEY: P2 = [2.6, 197.9], WEST: P2 = [8.2, 197.35]
  for (const [p, q] of [[EAST, RIDGE], [RIDGE, VALLEY], [VALLEY, WEST]]) sheet([S(U0, ...p), S(U1, ...p), S(U1, ...q), S(U0, ...q)])
  // Its timber gables.
  for (const [u, o] of [[U0 + 0.4, mul(e, -1)], [U1 - 0.4, e]] as [number, V3][]) poly(P.wood, [S(u, -5, 197.95), S(u, -1.35, 200.25), S(u, 2.6, 197.8)], o, true)
  // The cross gable over the way in.
  { const k = (z: number) => -5.5 + ((z - 197.85) / 2.55) * 4.15
    for (const g of [-1, 1]) sheet([S(-8.2, -7.9, 199), S(-8.2 + g * 3.2, -7.9, 197.75), S(-8.2 + g * 3.2, k(197.85), 197.85), S(-8.2, k(199), 199)])
    poly(P.wood, [S(-11.1, -7.6, 197.7), S(-8.2, -7.6, 198.85), S(-5.3, -7.6, 197.7)], mul(n, -1), true)
    for (const u of [-11, -5.4]) box(P.wood, u - 0.1, u + 0.1, -7.6, -7.4, G0 - 0.5, 197.75, 'dD') }
  // The platforms either side of the track, on the timber-clad storey below.
  for (const [a0, a1] of [[-6.6, -2.6], [-0.35, 5.6]]) { box(P.wood, U0 + 0.3, U1 - 0.3, a0 < -3 ? -5.1 : a0, a1, G0 - 0.6, FLOOR - 0.25, 'dD'); box(P.wood, U0 + 0.3, U1 - 0.3, a0, a1, FLOOR - 0.25, FLOOR) }
  sheet([S(-4.2, -5.15, 194.35), S(9, -5.15, 194.35), S(9, -7.1, 193.4), S(-4.2, -7.1, 193.4)])
  for (const u of fine ? [-4, 0.3, 4.6, 8.8] : [-4, 8.8]) box(P.wood, u - 0.09, u + 0.09, -7, -6.82, G0 - 0.4, 193.4, 'dD')
  for (const u of fine ? [-10.8, -5.6, -0.6, 4.4, 9.5] : [-10.8, 9.5]) for (const a of [-5.05, ...(fine ? [2.6] : []), 7.9]) box(P.wood, u - 0.11, u + 0.11, a - 0.11, a + 0.11, a > 6 ? G0 - 0.5 : FLOOR, a > 6 ? 197.3 : 197.9, 'dD')
  // The upper wall on the west, and the operators' cabin with its pane at the north end.
  poly(P.wood, [S(U0 + 0.4, 5.5, FLOOR), S(U1 - 0.4, 5.5, FLOOR), S(U1 - 0.4, 5.5, 197.6), S(U0 + 0.4, 5.5, 197.6)], n, true)
  box(P.wood, 6.4, 9.6, 0.4, 5.5, FLOOR, 197.7, 'dD')
  poly(fine ? P.window : P.grey, [S(9.64, 1.2, 195.6), S(9.64, 3.3, 195.6), S(9.64, 3.3, 196.9), S(9.64, 1.2, 196.9)], e)
  if (fine) {
    rail(P.wood, [S(-4.8, -6.55, FLOOR), S(9.6, -6.55, FLOOR)], 1.5); rail(P.wood, [S(9.6, -2.7, FLOOR), S(9.6, -4.4, FLOOR)], 1.5)
    // Doors and openings of the lower storey.
    for (const [u, w] of [[-3, 1.4], [1.5, 2.4], [6, 1.4]]) poly(P.grey, [S(u - w / 2, -5.13, G0), S(u + w / 2, -5.13, G0), S(u + w / 2, -5.13, G0 + 2.2), S(u - w / 2, -5.13, G0 + 2.2)], mul(n, -1))
  }
  // The wooden ramp down to the north-east.
  const a = M(-46.8, 147.6, FLOOR), b = M(-38, 162.6, 193.45), d = sub(b, a), w = mul(unit(cross(Z, d)), 0.95)
  slab(P.wood, add(mul(add(a, b), 0.5), [0, 0, -0.12]), mul(d, 0.5), w, [0, 0, 0.12]); box(P.wood, 8.6, 11.6, -6.6, -4.4, FLOOR - 0.24, FLOOR)
  for (const g of [1, -1]) { if (fine) rail(P.wood, [add(a, mul(w, g)), add(b, mul(w, g))], 1.6); for (const k of fine ? [0.02, 0.22, 0.42, 0.62, 0.82, 0.985] : [0.1, 0.6, 0.985]) { const c = add(add(a, mul(d, k)), mul(w, g)); tube(P.wood, [[c[0], c[1], 190 - DATUM + 1.9 * Math.max(0, k - 0.3)], c], [0.12, 0.12], 4) } }
}

/** The tornado with CAROLINA CYCLONE round it, traced from ThrillZing's photo; pixels of a 1,020 px wide crop, 443 to the metre. */
function sign(P: Parts, fine: boolean) {
  const r = unit([-0.17, 0.985, 0]), o: V3 = [r[1], -r[0], 0], c = M(-33.05, 153.05, 192.95), at = (u: number, v: number, w: number): V3 => add(add(c, mul(r, u)), add(mul(o, w), [0, 0, v])), px = (q: number[][]): Pt[] => q.map(([x, y]) => [(x - 500) / 443, (1355 - y) / 443])
  const board = [[85, 130], [180, 95], [310, 70], [420, 75], [560, 45], [700, 12], [850, 50], [940, 110], [975, 230], [930, 290], [890, 350], [900, 420], [965, 480], [968, 690], [900, 810], [755, 940], [765, 1050], [750, 1170], [700, 1220], [665, 1300], [610, 1360], [575, 1340], [540, 1290], [470, 1170], [490, 1080], [440, 1020], [385, 960], [345, 840], [230, 900], [60, 850], [30, 740], [50, 600], [100, 530], [70, 480], [35, 370], [55, 250]]
  const banner = [[45, 620], [75, 575], [130, 595], [270, 612], [335, 600], [430, 555], [495, 530], [510, 480], [560, 455], [650, 425], [760, 408], [890, 450], [950, 480], [955, 690], [840, 630], [700, 640], [560, 705], [500, 745], [360, 815], [240, 855], [110, 830], [50, 795]]
  cutout(P.grey, px(board), at, 0.08, -0.08)
  cutout(fine ? P.navy : P.wood, px(banner), at, 0.12)
  for (const x of [215, 790]) { const [u] = px([[x, 0]])[0]; slab(P.wood, at(u, 0.6, -0.18), mul(r, 0.09), mul(o, 0.08), [0, 0, 0.95], 'd') }
  const pen = new Pen(), line = (q: number[][]) => { const p = px(q); pen.moveTo(p[0]); for (const k of p.slice(1)) pen.lineTo(k) }
  const letters = [[[88, 665], [84, 632], [66, 630], [60, 680], [60, 760], [72, 790], [92, 785], [98, 750]], [[112, 795], [128, 655], [148, 830]], [[120, 745], [142, 752]], [[168, 840], [170, 680], [196, 678], [205, 710], [196, 750], [172, 755]], [[190, 755], [206, 840]],
    [[248, 680], [268, 710], [270, 790], [250, 838], [230, 815], [228, 720], [248, 680]], [[296, 690], [300, 825], [325, 815]], [[350, 655], [352, 810]], [[380, 795], [382, 650], [420, 770], [424, 615]], [[440, 760], [470, 590], [490, 735]], [[452, 700], [482, 690]],
    [[568, 560], [560, 520], [540, 530], [534, 590], [540, 670], [556, 685], [570, 640]], [[590, 505], [620, 570]], [[650, 490], [612, 650]], [[690, 520], [686, 480], [664, 482], [652, 540], [660, 610], [682, 615], [694, 570]], [[722, 465], [730, 605], [760, 598]],
    [[787, 460], [806, 490], [808, 560], [794, 605], [774, 590], [768, 500], [787, 460]], [[838, 605], [838, 475], [878, 610], [880, 478]], [[945, 515], [912, 500], [918, 650], [942, 675]], [[916, 570], [940, 580]]]
  letters.forEach(line)
  strokes(P.gold, pen.paths, { width: fine ? 0.06 : 0.07, depth: 0.05, place: (u, v, w) => at(u, v, w + 0.12), flat: true })
  if (!fine) return
  // The blue track that winds round the funnel, and the storm's swirls.
  cutout(P.sky, px([[40, 800], [110, 840], [240, 865], [360, 825], [500, 755], [690, 660], [850, 640], [940, 700], [900, 800], [740, 930], [720, 920], [850, 800], [880, 700], [840, 670], [700, 690], [520, 770], [360, 850], [240, 895], [100, 885], [45, 840]]), at, 0.11)
  cutout(P.sky, px([[390, 930], [420, 925], [430, 985], [600, 1010], [730, 1060], [745, 1140], [710, 1170], [700, 1080], [590, 1035], [410, 1005]]), at, 0.11)
  for (const [p, L] of [[P.wood, [[[190, 160], [330, 150], [580, 105]], [[120, 250], [280, 275], [470, 235]], [[330, 370], [450, 395]], [[300, 470], [480, 455]], [[570, 265], [720, 210], [890, 235]], [[500, 400], [640, 350], [770, 365]], [[430, 790], [580, 800], [720, 850]], [[520, 1120], [600, 1130], [680, 1190]]]], [P.white, [[[140, 200], [300, 225], [500, 170], [680, 95]], [[110, 330], [260, 370]], [[560, 310], [760, 260], [900, 290]], [[150, 440], [260, 470]], [[420, 880], [600, 880], [740, 900]], [[540, 1070], [640, 1110], [700, 1140]]]]] as [Part, number[][][]][]) {
    const q = new Pen(); for (const l of L) { const k = px(l); q.moveTo(k[0]); for (const m of k.slice(1)) q.lineTo(m) }
    strokes(p, q.paths, { width: p === P.wood ? 0.07 : 0.05, depth: 0.02, place: (u, v, w) => at(u, v, w + 0.08), flat: true })
  }
}

const ORANGE = finish('cyclone-orange', 0xdd6430), DARK = finish('cyclone-dark', 0x35363b)
/** Metres from one car to the next. */
const PITCH = 2.4
/**
 * The train: seven Arrow cars of two rows of two, orange tubs with a yellow band on a black
 * chassis, orange seat backs with round head rests, a pair of wheels showing at the front
 * of each side, and a sloping yellow front with orange rays. x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const make = (nose: boolean): CarParts => {
    const orange = new Part(), gold = new Part(), dark = new Part(), w = 0.66
    // The tub: its open top dark, the scuttle in front of the first row orange.
    const front: P2[] = nose ? [[1.42, 0.3], [1.02, 1.04]] : [[1.22, 0.36], [1, 0.98]]
    shell(orange, [[-1.05, 0.34], ...front, [0.72, 0.98], [-1.08, 0.8]], w, [3])
    poly(dark, [[0.72, w, 0.98], [0.72, -w, 0.98], [-1.08, -w, 0.8], [-1.08, w, 0.8]], [0, 0, 1])
    for (const s of [1, -1]) {
      poly(gold, [[-1.06, s * (w + 0.012), 0.52], [1.12, s * (w + 0.012), 0.56], [1.04, s * (w + 0.012), 0.76], [-1.07, s * (w + 0.012), 0.68]], [0, s, 0])
      for (const x of [0.62, 0.95]) slab(dark, [x, s * 0.68, 0.15], [0.14, 0, 0], [0, 0.06, 0], [0, 0, 0.15], 'd')
    }
    slab(dark, [-0.05, 0, 0.24], [0.95, 0, 0], [0, 0.5, 0], [0, 0, 0.11], 'D')
    for (const x of [-0.02, -0.95]) {
      slab(orange, [x, 0, 1.02], [0.06, 0, 0], [0, w - 0.03, 0], [-0.05, 0, 0.2], 'd')
      for (const y of [0.31, -0.31]) { slab(orange, [x - 0.06, y, 1.32], [0.08, 0, 0], [0, 0.15, 0], [-0.02, 0, 0.14], 'd'); slab(dark, [x + 0.24, y, 1.1], [0.13, 0, -0.05], [0, 0.2, 0], [0.03, 0, 0.1], 'd') }
    }
    if (nose) {
      const at = (y: number, k: number): V3 => [1.42 - 0.4 * k + 0.013, y, 0.3 + 0.74 * k + 0.007], out: V3 = [0.74, 0, 0.4]
      for (const [a, b, c, d] of [[-0.6, -0.42, -0.6, -0.28], [-0.3, -0.05, -0.16, -0.03], [0.05, 0.3, 0.03, 0.16], [0.42, 0.6, 0.28, 0.6]]) poly(gold, [at(a, 0.96), at(b, 0.96), at(d, 0.06), at(c, 0.06)], out)
    }
    return [{ part: orange, material: ORANGE }, { part: gold, material: GOLD }, { part: dark, material: DARK }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 7 }, (_, i) => (i ? rest : first))
}

if (import.meta.main) {
  const F = framesOf(ROWS, O, 2 * SUB)
  report(F, F.reduce((b, f, i) => (f.p[2] > F[b].p[2] ? i : b), 0), 30, [0.008, 0.0005])
  const crest = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a)).s, platform = nearest(F, M(-55, 139, 194.7)).s
  for (const fine of [false, true]) {
    const run = fine ? train(F, trainCars(), { start: platform, lift: F[103 * SUB].s, crest, brake: F[8].s, creep: 3, chain: 2.8, losses: [0.008, 0.0005], dwell: 10 }, { pitch: PITCH, base: 1.6, off: 0.05, twist: 1.5 }) : undefined
    const P = parts()
    if (fine) arrowTrack(P.teal, F, 2)
    else broadTrack(P.teal, P.teal, F, { W: 1.75, keel: 0.7, depth: 1.05, deg: 18 })
    supports(P, F, fine); towers(P, F, fine); yard(P, F, fine); station(P, fine); sign(P, fine)
    // The slanted ends of the lowest legs stop at y = 0.
    for (const [k] of MATS) { const q = P[k].pos; for (let i = 1; i < q.length; i += 3) q[i] = Math.max(0, q[i]) }
    const used = MATS.filter(([k]) => P[k].triangles), out = new URL(`../models/carowinds-carolina-cyclone${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    const glb = writeGlb('Carolina Cyclone', used.map(([k, material]) => ({ part: P[k], material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, height: 29, trackLength: 640 }, run)
    if (run) console.log(run.report)
    await Bun.write(out, glb)
    console.log(`${fine ? 'detail' : 'low'}: ${MATS.reduce((s, [k]) => s + P[k].triangles, 0)} triangles, ${glb.length} bytes; ${used.map(([k, m]) => `${m.name} ${P[k].triangles}`).join(', ')}; ${F.length} frames`)
  }
}
