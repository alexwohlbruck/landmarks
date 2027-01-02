/**
 * Hurler, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-hurler.ts
 * Writes models/carowinds-hurler.glb and models/carowinds-hurler.detail.glb.
 *
 * Wooden triple out-and-back by International Coasters, Inc., opened 4 June
 * 1994, with its first name and layout today (its twin at Kings Dominion was
 * rebuilt as Twisted Timbers). Frame: x east, y north, z up, metres; bearing 0.
 * Park frame about 80.943 W, 35.103 N (carowinds-fury-325.ts); heights in the
 * data are NAVD88 metres, DATUM is the model's y = 0.
 *
 * MEASURED in USGS 3DEP lidar, USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019
 * (public domain, 17 returns per m2, classes 3 to 5): the rail tops and the bank
 * every 2 m, by fitting the track's cross-section (two rails, level walkways,
 * two handrails) to the returns; the bents of the lift, crest turn and first
 * drop, one by one, about 2.9 m apart; the side frames with their raking
 * legs; the ledgers, 1.8 m apart; the portals over crossing track; the station
 * box, its roof tank and canopies; the place and height of the sign. The lidar
 * lies 0.75 m east and 1.5 m south of the state aerials and OSM, so the
 * catalog places the anchor that much back. The first model's plan was already right.
 * PUBLISHED (RCDB 85, Wikipedia "Hurler (roller coaster)"): 83 ft (25.3 m)
 * high, 3,157 ft (962 m) long, 50 mph (80 km/h). The model has 27.4 m from the
 * ground to the rails at the crest, 960 m and 78 km/h.
 * The ride in order, rails over the ground: station 3.5, lift 27.4, crest turn
 * dipping to 25, first drop at 48 degrees to 2.4, low south-west turn, hills 10
 * and 11.7, a hop of 7, low north-east turn, hills 10.5 and 8.6, the elevated
 * turn 9.9, a hop of 7, low turn, a last hill of 7, brakes.
 * AERIALS: NC OneMap orthoimagery (latest), NC OneMap terms, free and
 * unrestricted use: colours, the raking struts of the low turns, the blue roof,
 * and that all of it still stands. Order of the track and the station's
 * outline: OpenStreetMap (ODbL).
 *
 * SIMPLIFIED: members are left out evenly and the rest drawn about half as
 * thick again as they are, so that they read as beams (the user's wish). The
 * detail model has every bent of the tall part, two for every three
 * elsewhere, every second ledger and one diagonal to a panel for the real X.
 * ESTIMATED: the track inside the station (931 m on); the few metres under
 * other track; the legs of the canopies; which way the storage track's posts stand.
 * Left out: fences, lockers, lighting poles, the diner.
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the ride's trains, seven cars of two
 * rows of two by the Philadelphia Toboggan Company, runs the measured track in a loop of
 * about 2 min, empty, at the speed the energy check gives; lift, station and brakes are
 * paced by estimate. Frame 0 has it standing in the station, inside the building. Blue panels, tall
 * black seats and red cushions are from photos 08 and 10; the sides of the cars from
 * photo 20, the same train at Kings Dominion.
 *
 * SIGN (beyond STYLE.md "Famous signs", as the coaster rework asks): HURLER
 * across a globe on a steel tower is traced from photo 17, its identical twin at
 * Kings Dominion, and checked against photo 11, Carowinds' own. The flames are
 * simplified. Its face is turned to the path, about 30 degrees by the lidar; the
 * back is plain, as no photo shows it. The 31 on the station is in photo 09.
 * NIGHT: white globes on the lift's handrail posts (photos 07 and 19), drawn
 * every second post on both sides, though the photos show only the near one.
 *
 * Photos (Wikimedia Commons; the numbers are this work's own)
 *   04 "Carowinds 014 (3145042300).jpg", Jeremy Thompson, 2008, CC BY 2.0
 *   07 "Dinner Diner 0644 (7470259088).jpg", mliu92, 2012, CC BY-SA 2.0
 *   08 "Hands Up 0502 (7470301606).jpg", mliu92, 2012, CC BY-SA 2.0
 *   09 "Hurler (Carowinds) 1.jpg", Jeremy Thompson, 2023, CC BY 2.0
 *   10 "Hurler (Drop).JPG", Coasterman1234, 2007, CC BY-SA 3.0
 *   11 "Hurler sign with Drop Tower.jpg", Martin Lewison, 2012, CC BY-SA 2.0
 *   16 "The Hurler 0494 (7470306548).jpg", mliu92, 2012, CC BY-SA 2.0
 *   17 "The Hurler entrance sign with its globe logo at Kings Dominion, July 2001 - ThrillZing.jpg", ThrillZing, CC BY 4.0
 *   18 "The Scaffold Steps 0497 (7470303836).jpg", mliu92, 2012, CC BY-SA 2.0
 *   20 "The Hurler from Kings Dominion.jpg", Kaitlyn Fisk Photography Offical, 2014, CC BY 2.0
 *   19 "Twilight Juke Box 0659 (7470254046).jpg", mliu92, 2012, CC BY-SA 2.0
 */
import { ORIGIN, cutout, measured, report, toPark } from './carowinds-fury-325'
import { shell } from './carowinds-vortex'
import type { TrackFrame } from './coaster-kit'
import { driveThrough } from './coaster-doorway'
import { train, type CarParts } from './coaster-train'
import { add, clearOf, dot, mul, openWalls, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { strokes, type Pt } from './lettering'
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

/** The anchor in the lidar's frame; the catalog places it 0.75 m west and 1.5 m north of this (see the header). */
const ANCHOR = toPark([-80.9428985, 35.1057087])
/** The level the timber's ledgers are counted from: the ground under the ride is 190.4 to 191.2. */
const GROUND = 190.8
/** The model's y = 0. */
const DATUM = 190.2
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z = DATUM): V3 => sub([x, y, z], O)
const G0 = GROUND - DATUM

// The rail tops, every 4 m from the station's exit in the direction of travel: x, y, z (NAVD88), bank in degrees (see `measured`).
const ROWS = [
  -77.88,245.47,194.29,-0.1, -81.65,245.2,194.12,-0.7, -85.28,246.12,193.94,-1.7, -88.35,248.36,193.75,-2.6, -90.39,251.77,193.57,-2.9,
  -91.1,255.81,193.38,-2.9, -90.2,259.88,193.2,-2.3, -87.72,263.27,193.03,-1.2, -84.22,265.52,193,-0.3, -80.47,266.97,193.48,0,
  -76.88,268.26,194.64,0, -73.39,269.48,196.22,0, -69.95,270.61,197.91,0, -66.5,271.74,199.6,0, -63.04,272.83,201.28,0, -59.62,273.98,202.97,0,
  -56.19,275.15,204.66,0, -52.75,276.29,206.36,0, -49.31,277.41,208.06,0, -45.9,278.57,209.76,0, -42.45,279.71,211.43,0, -38.98,280.81,213.07,0,
  -35.55,281.98,214.76,0, -32.11,283.14,216.39,0, -28.51,284.31,217.64,-0.1, -24.77,285.56,218.17,-0.5, -21.03,286.85,217.97,-1.3,
  -17.19,288.11,217.29,-2.4, -13.01,288.74,216.6,-3.5, -8.87,287.29,216.24,-4.2, -5.64,284.16,216.06,-4.5, -3.68,280.15,216.19,-4.5,
  -3.62,275.72,216.62,-3.8, -5.68,271.96,217.09,-2.4, -8.86,269.33,217.17,-0.8, -12.23,267.31,216.47,0.2, -15.44,265.43,215.08,0.3,
  -18.39,263.63,213.14,-0.6, -21.12,261.97,210.73,-1.2, -23.62,260.4,208.03,-1.2, -25.94,258.93,205.13,-1.4, -28.26,257.51,202.2,-1.9,
  -30.83,255.94,199.58,-1.5, -33.68,254.17,197.44,-0.8, -36.77,252.3,195.77,-1, -40.02,250.27,194.66,-1.1, -43.33,248.15,194.13,-0.6,
  -46.72,246.08,193.97,-0.2, -50.09,243.97,193.95,-0.4, -53.5,241.92,193.92,-1.7, -57.02,240.03,193.87,-4.2, -60.62,238.28,193.79,-7.6,
  -64.32,236.75,193.66,-12.1, -68.18,235.6,193.52,-17.6, -72.13,234.83,193.49,-22, -76.18,234.54,193.52,-23.7, -80.23,234.98,193.55,-24,
  -84.14,236.16,193.57,-24, -87.8,238.03,193.65,-24, -90.98,240.66,193.68,-24, -93.48,243.97,193.67,-24, -95.18,247.78,193.66,-24,
  -96.01,251.86,193.63,-24, -95.89,256.06,193.61,-24, -94.81,260.1,193.57,-23.8, -93,263.77,193.51,-22.7, -90.68,267.17,193.48,-19.4,
  -87.97,270.24,193.55,-14.2, -84.98,272.97,193.73,-9.6, -81.79,275.43,193.93,-6.4, -78.48,277.72,194.17,-3.7, -75.13,279.9,194.55,-1.5,
  -71.74,281.98,195.12,-0.4, -68.34,283.96,195.88,0, -64.98,285.89,196.87,0, -61.63,287.76,198,0, -58.26,289.62,199.11,0, -54.87,291.51,200.01,0,
  -51.44,293.46,200.47,0, -47.95,295.4,200.48,-0.1, -44.45,297.26,200.03,-0.7, -41.07,299.06,199.13,-1.6, -37.84,301.01,197.92,-2,
  -34.67,302.81,196.71,-1.2, -31.35,304.57,195.69,-0.4, -27.85,306.49,194.98,-0.1, -24.33,308.5,194.73,0, -20.82,310.46,194.96,0,
  -17.34,312.37,195.66,0, -13.96,314.23,196.82,0, -10.7,316.04,198.31,0, -7.48,317.83,199.9,0, -4.19,319.66,201.26,0, -0.74,321.53,202.12,0,
  2.82,323.46,202.38,0, 6.39,325.45,201.96,0.1, 9.81,327.39,200.89,0.3, 13.05,329.14,199.43,0.4, 16.19,330.9,197.89,0.2, 19.4,332.78,196.48,-0.1,
  22.8,334.64,195.44,-0.1, 26.25,336.51,194.81,0, 29.7,338.44,194.61,0, 33.19,340.37,194.88,0, 36.64,342.28,195.51,0, 40.06,344.2,196.33,0,
  43.48,346.1,197.11,0, 46.93,348.02,197.65,0, 50.42,349.97,197.83,0, 53.92,351.89,197.63,0, 57.37,353.79,197.06,0, 60.78,355.72,196.28,-0.1,
  64.23,357.62,195.48,-0.7, 67.71,359.48,194.8,-1.8, 71.26,361.3,194.29,-3, 74.88,363.02,193.96,-4.5, 78.58,364.58,193.78,-6.7,
  82.42,365.87,193.67,-9.4, 86.41,366.71,193.55,-12.3, 90.46,367.04,193.45,-15.5, 94.51,366.88,193.43,-19.1, 98.49,366.16,193.41,-21.5,
  102.3,364.85,193.34,-21.8, 105.82,362.96,193.32,-22, 108.74,360.41,193.36,-23, 110.85,357.27,193.36,-23.7, 112.26,353.76,193.31,-24,
  112.95,349.99,193.28,-24, 112.83,346.19,193.35,-23.8, 111.91,342.53,193.4,-23, 110.4,338.98,193.38,-21.2, 108.43,335.61,193.41,-18.3,
  106.04,332.54,193.46,-15.1, 103.3,329.75,193.54,-12.2, 100.26,327.27,193.67,-9.4, 96.97,325.13,193.78,-6.6, 93.51,323.23,193.92,-4,
  89.95,321.45,194.08,-2, 86.36,319.76,194.31,-0.7, 82.74,318.11,194.56,-0.1, 79.09,316.49,194.83,0, 75.43,314.92,195.18,0, 71.79,313.37,195.77,0,
  68.26,311.82,196.79,0, 64.85,310.32,198.19,0, 61.45,308.84,199.7,0, 57.98,307.32,200.95,0, 54.38,305.78,201.55,0, 50.74,304.19,201.37,0.2,
  47.21,302.65,200.51,0.7, 43.69,301.2,199.35,1, 40.16,299.65,198.42,0.6, 36.57,297.99,197.97,0.1, 32.88,296.39,198.04,0, 29.24,294.82,198.48,0,
  25.62,293.21,199.01,0, 21.97,291.64,199.3,0, 18.38,290.09,199.07,-0.1, 14.85,288.57,198.26,-0.4, 11.33,287.07,197.07,-0.5, 7.77,285.53,195.9,-0.2,
  4.12,283.89,195.12,0, 0.38,282.19,194.86,-0.1, -3.37,280.54,195.09,-1.9, -7.08,278.96,195.71,-6.9, -10.71,277.36,196.56,-9.1,
  -14.41,276.13,197.5,-9.8, -18.2,275.5,198.36,-11.5, -22.03,275.66,199.15,-14.7, -25.67,276.84,199.9,-17.9, -29.03,278.95,200.48,-19,
  -31.84,281.91,200.79,-18.7, -33.68,285.62,200.84,-19.4, -34.37,289.77,200.52,-19.1, -33.83,293.9,199.9,-17.2, -32.29,297.67,199.11,-14.9,
  -29.97,300.97,198.2,-12.3, -27,303.64,197.24,-9.5, -23.68,305.78,196.25,-6.3, -20.24,307.7,195.41,-3.9, -16.76,309.59,194.99,-2.8,
  -13.25,311.5,195.09,-1.8, -9.79,313.39,195.71,-0.6, -6.4,315.27,196.67,-0.1, -2.98,317.18,197.44,0, 0.49,319.11,197.68,0, 3.95,321.05,197.3,-0.3,
  7.37,322.92,196.43,-1.2, 10.8,324.76,195.45,-2.3, 14.33,326.52,194.69,-3.2, 17.96,328.19,194.21,-4.3, 21.68,329.7,193.97,-6,
  25.52,330.98,193.84,-8.3, 29.54,331.73,193.73,-10.8, 33.61,331.92,193.62,-13.8, 37.69,331.66,193.57,-17.1, 41.73,330.85,193.54,-20.4,
  45.56,329.2,193.52,-22.1, 48.77,326.49,193.5,-22.1, 51.02,322.91,193.49,-22.1, 52.06,318.81,193.52,-22.9, 51.76,314.58,193.52,-23,
  50.41,310.72,193.52,-21.6, 48.58,307.16,193.52,-18.9, 46.36,303.79,193.54,-16.3, 43.78,300.81,193.63,-14.5, 40.76,298.38,193.84,-13,
  37.37,296.37,193.99,-7.9, 33.83,294.49,194.29,-1.6, 30.36,292.59,194.91,-0.2, 26.94,290.8,195.63,0, 23.4,289.25,196.55,0, 19.82,287.73,197.51,0,
  16.19,286.16,198.08,0, 12.54,284.56,198.13,0, 8.91,282.99,197.7,0, 5.26,281.41,197.13,0, 1.64,279.79,196.79,0, -2,278.25,196.63,0,
  -5.69,276.68,196.51,0, -9.36,275.04,196.41,0, -13.02,273.42,196.29,0, -16.66,271.83,196.17,0, -20.31,270.25,196.06,0, -23.98,268.67,195.95,0,
  -27.67,267.09,195.86,-0.1, -31.32,265.46,195.78,-0.4, -34.98,263.89,195.67,-0.7, -38.66,262.32,195.58,-0.6, -42.33,260.69,195.48,-0.5,
  -45.96,259.09,195.34,-0.4, -49.63,257.5,195.19,-0.1, -53.28,255.79,195.13,0, -56.91,254.14,195.04,0, -60.54,252.55,194.92,0,
  -64.18,250.97,194.79,0, -67.81,249.39,194.67,0, -71.45,247.81,194.55,0, -75.09,246.3,194.41,0,
]
const F = measured(ROWS, O), N = F.length
const wrap = (i: number) => ((Math.round(i) % N) + N) % N
/** Frame numbers, about metres from the station's exit. */
const LIFT: P2 = [38, 99], BRAKES = 905, INDOORS: P2 = [931, N - 1]
const indoors = (i: number) => i >= INDOORS[0] || i < 1

// ----------------------------------------------------------- the track -----
/** The track's section at a frame: level directions, and how far it is banked. */
const SEC = F.map((f) => {
  const l = unit([f.left[0], f.left[1], 0]), u = cross(f.t, l), b = Math.atan2(dot(f.left, u), dot(f.left, l)), k = Math.min(1, Math.abs(b) / 0.3)
  const side = (sg: number) => { // the walkway on one side: its level, inner and outer edge
    const high = b * sg > 0, r = 0.53 * Math.sin(Math.abs(b))
    return { z: high ? r - 0.27 + 0.94 * k : -r - 0.27, e: high ? 1.5 - 0.1 * k : 1.5 + 0.5 * k }
  }
  return { l, u, c: Math.cos(b), s: Math.sin(b), L: side(1), R: side(-1) }
})
const at = (i: number, a: number, h: number): V3 => add(F[i].p, add(mul(SEC[i].l, a), mul(SEC[i].u, h)))
/** A point of the banked track bed, in level offsets. */
const bed = (i: number, a: number, h: number): P2 => [a * SEC[i].c - h * SEC[i].s, a * SEC[i].s + h * SEC[i].c]
const walk = (i: number, sg: number) => (sg > 0 ? SEC[i].L : SEC[i].R)

function sections(deg: number, far: number) {
  const out = [0], c = Math.cos((deg * Math.PI) / 180)
  for (let i = 1; i < N; i++) { const a = F[out[out.length - 1]], b = F[i]; if (i - out[out.length - 1] >= far || dot(a.t, b.t) < c || dot(a.up, b.up) < c) out.push(i) }
  return [...out, 0]
}
/** Sweeps a ring of section points, running from the left over the top to the right and back underneath; each edge goes to its own part. */
function sweep(keep: number[], ring: (i: number) => P2[], parts: (Part | null)[], on = (_: number) => true) {
  for (let k = 0; k + 1 < keep.length; k++) {
    const i = keep[k], j = keep[k + 1]
    if (!on(i) || !on(j)) continue
    const a = ring(i), b = ring(j)
    parts.forEach((p, e) => {
      if (!p) return
      const g = (e + 1) % a.length, nrm = (q: P2[], m: number) => { const d = [q[g][0] - q[e][0], q[g][1] - q[e][1]]; return unit(add(mul(SEC[m].l, d[1]), mul(SEC[m].u, -d[0]))) }
      const [A, B, C, D] = [at(i, ...a[e]), at(i, ...a[g]), at(j, ...b[g]), at(j, ...b[e])], n = nrm(a, i), m = nrm(b, j)
      const face = (q: V3[], w: V3[]) => { const o = dot(cross(sub(q[1], q[0]), sub(q[2], q[0])), add(n, m)) >= 0 ? [0, 1, 2] : [0, 2, 1]; p.tri(q[o[0]], q[o[1]], q[o[2]], undefined, undefined, undefined, [w[o[0]], w[o[1]], w[o[2]]]) }
      face([A, B, C], [n, n, m]); face([A, C, D], [n, m, m])
    })
  }
}

type Parts = Record<'track' | 'timber' | 'wall' | 'roof' | 'blue' | 'teal' | 'red' | 'yellow' | 'dark' | 'lamp', Part>

function track(P: Parts, fine: boolean) {
  const { track: t, timber: w } = P
  if (!fine) {
    const keep = sections(13, 14)
    sweep(keep, (i) => { const { L, R } = SEC[i]; return [[L.e, L.z + 0.25], bed(i, 0.75, 0.02), bed(i, -0.75, 0.02), [-R.e, R.z + 0.25], [-R.e, R.z - 0.4], [L.e, L.z - 0.4]] }, [w, t, w, w, w, w])
    return
  }
  const keep = sections(8, 9)
  // Two laminated rails with the plank between them, a level walkway either side, and the underside.
  sweep(keep, (i) => {
    const { L, R } = SEC[i], x = bed(i, 0.7, 0)[0], y = bed(i, -0.7, 0)[0]
    return [[L.e, L.z], [x, L.z], bed(i, 0.7, 0), bed(i, 0.35, 0), bed(i, 0.35, -0.24), bed(i, -0.35, -0.24), bed(i, -0.35, 0), bed(i, -0.7, 0), [y, R.z], [-R.e, R.z], [-R.e, R.z - 0.3], bed(i, -0.6, -0.55), bed(i, 0.6, -0.55), [L.e, L.z - 0.3]]
  }, [w, w, t, t, t, t, t, w, w, w, w, w, w, w])
  // The handrails: a flat board on the posts.
  for (const sg of [1, -1]) sweep(keep, (i) => { const { z, e } = walk(i, sg), a = sg * (e - 0.32), b = sg * (e + 0.02), h = z + 1.02; return sg > 0 ? [[b, h], [a, h], [b, h - 0.2]] : [[a, h], [b, h], [b, h - 0.2]] }, [w, w, w], (i) => !indoors(i))
  // Ties across the plank, and the lift's chain.
  for (let i = 0; i < N; i += 3) if (!indoors(i)) { const c = (a: number, d: number) => add(at(i, ...bed(i, a, -0.14)), mul(F[i].t, d)); poly(w, [c(-0.35, -0.13), c(0.35, -0.13), c(0.35, 0.13), c(-0.35, 0.13)], F[i].up) }
  for (let i = LIFT[0]; i < LIFT[1]; i += 10) { const j = Math.min(LIFT[1], i + 10), c = (m: number, a: number) => at(m, ...bed(m, a, -0.14)); poly(P.dark, [c(i, 0.09), c(i, -0.09), c(j, -0.09), c(j, 0.09)], F[i].up) }
}

// ----------------------------------------------------------- the timber ----
/** A square beam, its edges shaded soft, open at the ends. */
function beam(p: Part, a: V3, b: V3, side: V3, w: number, h = w) {
  const ax = unit(sub(b, a)), u = unit(sub(side, mul(ax, dot(side, ax)))), v = cross(ax, u)
  const n = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => ({ o: add(mul(u, (i * w) / 2), mul(v, (j * h) / 2)), n: unit(add(mul(u, i), mul(v, j))) }))
  for (let k = 0; k < 4; k++) {
    const x = n[k], y = n[(k + 1) % 4], A = add(a, x.o), B = add(a, y.o), C = add(b, y.o), D = add(b, x.o)
    p.tri(A, B, C, undefined, undefined, undefined, [x.n, y.n, y.n]); p.tri(A, C, D, undefined, undefined, undefined, [x.n, y.n, x.n])
  }
}
/** A three-sided beam, for ledgers and bracing. */
function rod(p: Part, a: V3, b: V3, w: number) {
  const ax = unit(sub(b, a)), u = unit(cross(ax, Math.abs(ax[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), v = cross(ax, u), r = w * 0.58
  const n = [0, 1, 2].map((k) => add(mul(u, Math.cos((k * 2 * Math.PI) / 3 + Math.PI / 6)), mul(v, Math.sin((k * 2 * Math.PI) / 3 + Math.PI / 6))))
  for (let k = 0; k < 3; k++) {
    const x = n[k], y = n[(k + 1) % 3], A = add(a, mul(x, r)), B = add(a, mul(y, r)), C = add(b, mul(y, r)), D = add(b, mul(x, r))
    p.tri(A, B, C, undefined, undefined, undefined, [x, y, y]); p.tri(A, C, D, undefined, undefined, undefined, [x, y, x])
  }
}

/** The bents of the lift, the crest turn and the first drop, at their measured places. */
const TALL = [56.2, 59.2, 62.2, 65.2, 68.2, 71.5, 74.5, 77.5, 80.5, 83.8, 86.5, 89.5, 92.8, 95.8, 98.2, 101, 103.8, 106.8, 109.5, 112.2, 114.8, 117.5, 120, 122.5, 125, 127.8, 130.6, 133.2, 135.7, 138.2, 141, 143.8, 146.8, 150, 153.2, 156.8, 160.5, 164.5, 169.5]
const within = (s: number, ...r: P2[]) => r.some(([a, b]) => s >= a && s <= b)
/**
 * The side frames of a bent, from the lidar's cross-sections: raking legs from
 * [offset, height] to [offset, height], heights over the ground, each standing on a column
 * where it ends above it. `h` is the height of the rails.
 */
function rakes(s: number, sg: number, h: number): [P2, P2][] {
  const left = sg > 0, A = 1.45, B = 4.2, C = 6.95
  if (s > 55 && s < 172) {
    if (h > 21.5) return [[[A, 21], [B, 16.6]], s > 82 && s < 91 ? [[B, 15], [C, 11.8]] : left && s > 131 && s < 153 ? [[B, 10.4], [9.2, 0]] : [[B, 10.4], [C, 5.6]]]
    if (h > 17) return [[[A, 15.6], [B, 11.2]], [[B, 6.8], [7.9, 0]]]
    if (h > 12) return [[[A, 10.4], [B, 5.8]]]
    return []
  }
  const to = (z: number, slope: number): [P2, P2][] => (z > 1.2 ? [[[A, z], [A + z * slope, 0]]] : [])
  if (left) {
    if (within(s, [186, 296], [456, 546], [774, 816])) return to(h + 0.55 * Math.min(1, Math.abs(SEC[wrap(s)].s) * 4) - 0.2, 1.35)
    if (within(s, [296, 330])) return to(h - 1.2, 0.5)
    if (within(s, [384, 401])) return to(Math.min(h - 1.2, 6.6), 0.5)
    if (within(s, [428, 456], [555, 600])) return to(Math.min(h - 1.2, 5.6), 0.5)
    if (within(s, [674, 713])) return [[[A, h + 0.5], [B, h - 1.9]]]
  } else if (within(s, [662, 676], [704, 718])) return to(Math.min(h - 0.8, 6.8), 0.55)
  return []
}

interface Column { o: number; lo: number; hi: number }
interface Bent { i: number; s: number; h: number; d: V3; cols: Column[] }
function timber(P: Parts, fine: boolean) {
  const p = P.timber, LV = fine ? 3.6 : 9, W = fine ? { post: 0.3, ledger: 0.27, brace: 0.24 } : { post: 0.45, ledger: 0.42, brace: 0.38 }
  const free = clearOf(F, { hw: 0.95, hi: 2.1, w: 1.6, depth: 0.55 })
  const roofed = (q: V3) => { const [u, v] = local(q); return u > -0.4 && u < WALLS[0] + 0.4 && v > -0.4 && v < WALLS[1] + 0.4 }
  const clear = (a: V3, b: V3, own: number, r = W.post / 2) => free([a, b], r, own, 5) && !roofed(a) && !roofed(b)
  const spots: number[] = []
  if (fine) spots.push(...TALL); else TALL.forEach((s, k) => k % 2 || spots.push(s))
  const step = fine ? 4.2 : 12
  for (let s = 4; s < 53; s += step) spots.push(s)
  for (let s = 173; s < INDOORS[0] - 1; s += step) spots.push(s)
  const list = spots.map((s) => ({ s, i: wrap(s) })).sort((a, b) => F[b.i].p[2] - F[a.i].p[2])
  const posts: { x: number; y: number; top: number }[] = [], bents: Bent[] = [], lost: string[] = []
  for (const { s, i } of list) {
    const f = F[i], l = SEC[i].l, d: V3 = [-l[1], l[0], 0], h = f.p[2] - G0
    if (h < 1.2) continue
    const q = (o: number, z: number): V3 => [f.p[0] + l[0] * o, f.p[1] + l[1] * o, z], cols: Column[] = []
    /** How low a post can go before it meets another track. */
    const foot = (o: number, z: number) => { for (let y = z; y > 0; y -= 0.4) if (!clear(q(o, y), q(o, Math.max(0, y - 0.4)), i)) return y; return 0 }
    const post = (o: number, z: number, rail?: number) => {
      const c = q(o, 0), shared = posts.find((e) => e.top > z - 0.3 && Math.hypot(e.x - c[0], e.y - c[1]) < 0.75)
      const lo = foot(o, z)
      if (shared && lo === 0) { cols.push({ o, lo, hi: z }); if (fine && rail && free([q(o, z), q(o, rail)], 0.1, i, 5)) beam(p, q(o, z - 0.2), q(o, rail), d, 0.16); return lo }
      if (z - lo < 0.5) return z
      beam(p, q(o, lo), q(o, rail && (lo > 0 || free([q(o, z), q(o, rail)], 0.1, i, 5)) ? rail : z), d, W.post)
      cols.push({ o, lo, hi: z }); if (lo === 0) posts.push({ x: c[0], y: c[1], top: z })
      return lo
    }
    let hang = Infinity
    const under: number[] = []
    for (const sg of [1, -1]) {
      const w = walk(i, sg), e = sg * Math.min(1.5, w.e - 0.05), z = at(i, e, w.z - 0.3)[2]
      under.push(z)
      const lo = post(e, z, fine ? at(i, e, w.z + 0.95)[2] : undefined)
      if (lo > 0) hang = Math.min(hang, lo)
      for (const [[a, za], [b, zb]] of rakes(s, sg, h)) {
        const A = q(sg * a, za + G0), B = q(sg * b, zb ? zb + G0 : 0)
        if (!clear(A, B, i)) continue
        beam(p, A, B, d, W.post)
        if (zb) { const y = post(sg * b, zb + G0); if (y > 0) hang = Math.min(hang, y) }
      }
    }
    // Over another track the posts end on a portal: a beam out to columns that stand clear either side.
    if (hang < Infinity) {
      const z = Math.min(...under) - 0.15, y = Math.min(z, Math.max(...cols.filter((c) => c.lo > 0).map((c) => c.lo), hang) + 0.1), ends: number[] = []
      for (const sg of [1, -1]) {
        const have = cols.filter((c) => c.lo === 0 && c.o * sg > 0 && c.hi >= y - 0.2).sort((a, b) => Math.abs(a.o) - Math.abs(b.o))[0]
        if (have) { ends.push(have.o); continue }
        for (const o of [1.5, 2.2, 2.85, 3.5, 4.2, 4.9, 5.6, 6.3, 6.95, 7.7, 8.4]) if (foot(sg * o, y) === 0 && clear(q(0, y), q(sg * o, y), i, 0.12)) { beam(p, q(sg * o, 0), q(sg * o, y), d, W.post); cols.push({ o: sg * o, lo: 0, hi: y }); ends.push(sg * o); break }
      }
      const cut = cols.filter((c) => c.lo > 0).map((c) => c.o)
      if (ends.length === 1 && cut.length) ends.push(cut.reduce((a, b) => (Math.abs(b - ends[0]) > Math.abs(a - ends[0]) ? b : a)))
      if (ends.length === 2) beam(p, q(ends[0], y), q(ends[1], y), [0, 0, 1], W.post, W.post)
      else lost.push(`${s.toFixed(0)} (${f.p.map((c, k) => (c + O[k]).toFixed(0)).join(',')})`)
    }
    // The cap under the track.
    if (fine) beam(p, at(i, 1.45, SEC[i].L.z - 0.42), at(i, -1.45, SEC[i].R.z - 0.42), [0, 0, 1], 0.27, 0.24)
    cols.sort((a, b) => a.o - b.o)
    bents.push({ i, s, h, d, cols })
    // Ties across at the common levels, and one diagonal to a storey.
    for (let z = LV + G0, m = 0; z < f.p[2] - 1.2; z += LV, m++) {
      const on = cols.filter((c) => c.lo <= z && c.hi >= z - 0.1)
      if (on.length < 2) continue
      if (fine) {
        const a = on[0].o, b = on[on.length - 1].o
        if (clear(q(a, z), q(b, z), i, 0.15)) rod(p, q(a, z), q(b, z), W.ledger)
      }
      const inner = on.filter((c) => Math.abs(c.o) < 2.1)
      if (inner.length === 2 && fine) { const g = (m + bents.length) % 2 ? 1 : -1, A = q(inner[0].o * g, z), B = q(inner[1].o * g, z - LV); if (clear(A, B, i, 0.12) && inner.every((c) => c.lo <= z - LV + 0.05)) rod(p, A, B, W.brace) }
    }
  }
  // Ledgers from bent to bent along every line of columns, and the long diagonals.
  bents.sort((a, b) => a.s - b.s)
  bents.forEach((b, k) => {
    const c = bents[k + 1]
    if (!c || c.s - b.s > step * 1.6) return
    const fl = SEC[b.i].l, gl = SEC[c.i].l
    const B = (o: number, z: number): V3 => [F[b.i].p[0] + fl[0] * o, F[b.i].p[1] + fl[1] * o, z], C = (o: number, z: number): V3 => [F[c.i].p[0] + gl[0] * o, F[c.i].p[1] + gl[1] * o, z]
    for (const x of b.cols) {
      const y = c.cols.filter((e) => e.o * x.o > 0 && Math.abs(e.o - x.o) < 0.9).sort((e, g) => Math.abs(e.o - x.o) - Math.abs(g.o - x.o))[0]
      if (!y) continue
      const lo = Math.max(x.lo, y.lo), hi = Math.min(x.hi, y.hi), outer = Math.abs(x.o) > 2.1
      for (let z = LV + G0; z < hi - 0.4; z += LV) if (z > lo && clear(B(x.o, z), C(y.o, z), b.i, 0.15)) rod(p, B(x.o, z), C(y.o, z), W.ledger)
      // A post cut short over another track is carried by a beam to the posts either side of it.
      for (const z of [x.lo, y.lo]) if (z > 0 && z + 0.1 > lo && z < hi && clear(B(x.o, z + 0.2), C(y.o, z + 0.2), b.i, 0.12)) beam(p, B(x.o, z + 0.1), C(y.o, z + 0.1), [0, 0, 1], W.post)
      if (outer && !fine) continue
      for (let z = G0, m = 0; z < hi - 1.3; z += LV, m++) {
        if (outer ? (k + m) % 3 : (fine ? b.h > 6 : b.h > 6 || x.o < 0) && (k + m + (x.o > 0 ? 1 : 0)) % 2) continue
        const t = Math.min(z + LV, hi)
        if (z < lo) continue
        const [A, D] = k % 2 ? [B(x.o, z), C(y.o, t)] : [B(x.o, t), C(y.o, z)]
        if (clear(A, D, b.i, 0.12)) rod(p, A, D, W.brace)
      }
    }
    // The raking legs of the low turns are tied by a rail along them.
    if (fine && b.h < 5) { const r = rakes(b.s, 1, b.h)[0], t = rakes(c.s, 1, c.h)[0]; if (r && t) { const on = ([[a, za], [e]]: [P2, P2]): P2 => [a + (e - a) * 0.45, za * 0.55 + G0]; const [u, v] = [on(r), on(t)], A = B(...u), D = C(...v); if (clear(A, D, b.i, 0.12)) rod(p, A, D, W.brace) } }
  })
  if (lost.length) console.log('portals without two clear columns at', lost.join(' '))
  console.log(`${fine ? 'detail' : 'low'}: ${bents.length} bents, ${posts.length} columns on the ground`)
}

// ---------------------------------------------------------- the station ----
// The box's south-west corner, its long side running 23 degrees north of east.
const CORNER = M(-71.83, 239.12), EA: V3 = [Math.cos((23 * Math.PI) / 180), Math.sin((23 * Math.PI) / 180), 0], NA: V3 = [-EA[1], EA[0], 0]
const WALLS: P2 = [21.1, 17.6]
const TOP = 201.5 - DATUM
const local = (q: V3): P2 => { const d = sub(q, CORNER); return [dot(d, EA), dot(d, NA)] }
const st = (u: number, v: number, z: number): V3 => { const q = add(CORNER, add(mul(EA, u), mul(NA, v))); return [q[0], q[1], z] }

function station(P: Parts, fine: boolean) {
  const [L, D] = WALLS, ring = ([[0, 0], [L, 0], [L, D], [0, D]] as P2[]).map(([u, v]) => st(u, v, 0).slice(0, 2) as P2)
  // The box, open where the track comes in from the brakes and leaves at the other end.
  const door = { half: 1.9, under: 1, over: 2.7 }
  if (fine) driveThrough(P.wall, P.dark, ring, 0, TOP, F, door)
  else openWalls(P.wall, P.track, ring, 0, TOP, F, door)
  // Darkness a little way in behind each opening; the close-up model's train runs through, so there a dark passage follows the track.
  if (!fine) for (const [u, s] of [[L, 1], [0, -1]]) {
    const f = F.reduce((a, b) => (Math.abs(local(b.p)[0] - u) + (local(b.p)[1] > 0 && local(b.p)[1] < D ? 0 : 99) < Math.abs(local(a.p)[0] - u) + (local(a.p)[1] > 0 && local(a.p)[1] < D ? 0 : 99) ? b : a)), v = local(f.p)[1], z = f.p[2], w = u - s * 0.4
    poly(P.track, [st(w, v - 3.6, z - 1.6), st(w, v + 3.6, z - 1.6), st(w, v + 3.6, z + 3.4), st(w, v - 3.6, z + 3.4)], mul(EA, s))
  }
  poly(P.roof, [st(0, 0, TOP), st(L, 0, TOP), st(L, D, TOP), st(0, D, TOP)], [0, 0, 1])
  if (fine) {
    // The coping, the downpipes on the midway side, a door.
    for (const [a, b, n] of [[[0, 0], [L, 0], mul(NA, -1)], [[L, 0], [L, D], EA], [[L, D], [0, D], NA], [[0, D], [0, 0], mul(EA, -1)]] as [P2, P2, V3][]) {
      const c = add(st((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, TOP - 0.1), mul(n, 0.06)), along = sub(st(...b, 0), st(...a, 0)), h = Math.hypot(...along) / 2 + 0.17
      slab(P.wall, c, mul(unit(along), h), mul(n, 0.11), [0, 0, 0.25])
    }
    for (const u of [3.4, 7.2, 13.5, 17]) slab(P.wall, st(u, -0.1, TOP / 2), mul(EA, 0.11), mul(NA, 0.11), [0, 0, TOP / 2 - 0.3], 'dD')
    poly(P.dark, [st(L + 0.03, 0.9, G0 + 0.1), st(L + 0.03, 2.1, G0 + 0.1), st(L + 0.03, 2.1, G0 + 2.3), st(L + 0.03, 0.9, G0 + 2.3)], EA)
  }
  // The tank on the roof, on its plinth.
  const c = local(M(-57.2, 249.3)), tk = st(...c, 0)
  slab(P.wall, [tk[0], tk[1], TOP + 0.25], mul(EA, 2), mul(NA, 1.3), [0, 0, 0.12], fine ? '' : 'D')
  tube(P.wall, [[tk[0], tk[1], TOP + 0.35], [tk[0], tk[1], 205.6 - DATUM]], [1.35, 1.35], fine ? 14 : 8)
  tube(P.wall, [[tk[0], tk[1], 205.6 - DATUM], [tk[0], tk[1], 205.95 - DATUM]], [1.35, 0.1], fine ? 14 : 8, true)
  // The park's number for the building, on the wall towards the lift.
  const no = (u: number, v: number, w: number) => add(st(L, D - 4 + u, TOP - 4.4 + v), mul(EA, 0.05 + w))
  strokes(P.blue, [[[0.15, 2.75], [0.5, 3.15], [1, 3.2], [1.35, 2.75], [1.2, 2.1], [0.75, 1.8], [1.3, 1.45], [1.45, 0.85], [1.1, 0.35], [0.5, 0.3], [0.1, 0.7]], [[2.15, 2.75], [2.7, 3.2], [2.7, 0.25]], [[2.15, 0.25], [3.25, 0.25]]], { width: 0.42, depth: 0.02, place: no, flat: true })
  // The white stair cage at the midway corner, and the landing at the far end.
  const cg = local(M(-70.6, 238.6))
  slab(P.roof, st(cg[0], cg[1] - 0.35, (198.3 - DATUM) / 2), mul(EA, 0.85), mul(NA, 0.75), [0, 0, (198.3 - DATUM) / 2], 'D')
  if (fine) for (let k = 0; k < 3; k++) for (const [n, m, r] of [[mul(NA, -1), EA, 0.76], [mul(EA, -1), NA, 0.86]] as [V3, V3, number][]) {
    const o = add(st(cg[0], cg[1] - 0.35, 0), mul(n, r)), z = 1.1 + k * 2.35, g = (a: number, h: number): V3 => add(o, add(mul(m, a), [0, 0, h]))
    poly(P.dark, [g(-0.55, z), g(0.55, z), g(0.55, z + 2), g(-0.55, z + 2)], n)
  }
  const ld = M(-79.7, 253.2)
  slab(P.timber, [ld[0], ld[1], 194.7 - DATUM], mul(EA, 1.1), mul(NA, 2.6), [0, 0, 0.12])
  for (const [a, b] of [[-1, 2.4], [-1, -2.4]]) { const q = add(ld, add(mul(EA, a), mul(NA, b))); beam(P.timber, [q[0], q[1], 0], [q[0], q[1], 194.6 - DATUM], EA, fine ? 0.25 : 0.45) }

  // The queue's blue roof: down the stair beside the station and out along the lift.
  const way: V3[] = [M(-69.7, 261.5, 198.3), M(-66.2, 262.9, 198.2), M(-60.4, 265.2, 194.7), M(-50, 269.3, 194.65), M(-39.8, 273.4, 194.65)]
  for (let k = 0; k + 1 < way.length; k++) {
    const [a, b] = [way[k], way[k + 1]], g = (q: V3, o: number, z: number): V3 => add(q, add(mul(NA, o), [0, 0, z]))
    for (const s of [1, -1]) { poly(P.blue, [g(a, 0, 0.3), g(b, 0, 0.3), g(b, s * 1.15, -0.15), g(a, s * 1.15, -0.15)], [NA[0] * s, NA[1] * s, 2]); if (fine) poly(P.blue, [g(a, 0, 0.3), g(b, 0, 0.3), g(b, s * 1.15, -0.15), g(a, s * 1.15, -0.15)], [-NA[0] * s, -NA[1] * s, -2]) }
    if (!fine) poly(P.blue, [g(a, 1.15, -0.15), g(b, 1.15, -0.15), g(b, -1.15, -0.15), g(a, -1.15, -0.15)], [0, 0, -1])
    const n = fine ? Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3.6)) : 1
    for (let j = k ? 1 : 0; j <= n; j++) for (const s of [1, -1]) { const q = add(a, mul(sub(b, a), j / n)); beam(P.wall, [...(g(q, s * 1, 0).slice(0, 2) as P2), 0], g(q, s * 1, -0.12), EA, fine ? 0.13 : 0.3) }
  }
  // The flat canopy over the maintenance platform beside the brakes.
  const cn = M(-47.6, 265), z = 199.25 - DATUM
  slab(P.roof, [cn[0], cn[1], z - 0.1], mul(EA, 2.5), mul(NA, 2.5), [0, 0, 0.12])
  for (const a of [-2, 2]) for (const b of [-2, 2]) { const q = add(cn, add(mul(EA, a), mul(NA, b))); if (FREE([[q[0], q[1], 0], [q[0], q[1], z]], 0.12, 0, 0)) beam(P.wall, [q[0], q[1], 0], [q[0], q[1], z - 0.15], EA, fine ? 0.2 : 0.4) }
  // The storage track beside the brakes, a timber deck on posts.
  const a = M(-45.2, 264.4, 195.15), b = M(-32.6, 269.6, 195.3), ax = unit(sub(b, a)), sd: V3 = [-ax[1], ax[0], 0], mid = mul(add(a, b), 0.5)
  slab(P.timber, [mid[0], mid[1], mid[2] - 0.2], mul(sub(b, a), 0.5), mul(sd, 1.35), [0, 0, 0.2])
  for (let k = 0; k <= (fine ? 4 : 2); k++) for (const s of [1, -1]) { const q = add(add(a, mul(sub(b, a), 0.02 + (0.96 * k) / (fine ? 4 : 2))), mul(sd, s * 1.2)); if (FREE([[q[0], q[1], 0], [q[0], q[1], q[2] - 0.4]], 0.15, 0, 0)) beam(P.timber, [q[0], q[1], 0], [q[0], q[1], a[2] - 0.35], ax, fine ? 0.3 : 0.45) }
  if (fine) for (const s of [1, -1]) beam(P.track, add(add(a, mul(sd, s * 0.53)), [0, 0, 0.08]), add(add(b, mul(sd, s * 0.53)), [0, 0, 0.08]), sd, 0.3, 0.2)
}
const FREE = clearOf(F, { hw: 0.95, hi: 2.1, w: 2.6, depth: 0.55 })

// ------------------------------------------------------------- the sign ----
// Traced in pixels from photo 17 (see the header): 416 to the metre, the globe's middle at 845, 640.
type Quad = [number, number][]
const LETTERS: Quad[] = [
  [[402, 392], [500, 378], [500, 718], [432, 718]], [[560, 392], [655, 395], [625, 725], [570, 725]], [[500, 522], [560, 520], [560, 605], [500, 605]], // H
  [[705, 405], [775, 470], [715, 600], [660, 590]], [[660, 590], [715, 600], [740, 660], [740, 745], [690, 715]], [[740, 660], [772, 640], [830, 700], [790, 755], [740, 745]], [[778, 515], [855, 510], [850, 640], [830, 700], [772, 640]], // U
  [[805, 400], [880, 405], [885, 695], [832, 695]], [[880, 405], [930, 410], [975, 440], [915, 470], [880, 465]], [[975, 440], [985, 495], [960, 540], [905, 555], [915, 470]], [[880, 545], [945, 560], [1025, 810], [1005, 820], [883, 640]], // R
  [[995, 425], [1050, 430], [1040, 630], [1000, 710], [985, 560]], [[1040, 630], [1115, 628], [1100, 708], [1000, 710]], // L
  [[1075, 430], [1140, 428], [1135, 735], [1105, 725]], [[1140, 428], [1208, 425], [1200, 515], [1140, 520]], [[1138, 580], [1200, 575], [1195, 620], [1137, 625]], [[1136, 665], [1225, 665], [1205, 750], [1135, 735]], // E
  [[1218, 440], [1265, 440], [1285, 755], [1235, 740]], [[1265, 440], [1330, 432], [1375, 480], [1290, 495], [1262, 480]], [[1375, 480], [1370, 540], [1330, 605], [1280, 595], [1290, 495]], [[1275, 595], [1330, 605], [1385, 845], [1365, 840], [1282, 700]], // R
]
const PLATE: Quad = [[393, 385], [505, 368], [545, 385], [660, 385], [705, 392], [800, 392], [940, 400], [1215, 415], [1330, 425], [1388, 480], [1345, 610], [1392, 860], [1350, 897], [1278, 792], [1190, 795], [1060, 760], [1015, 850], [925, 765], [780, 790], [700, 768], [430, 765]]
/** The part of a convex piece between two heights. */
function strip(q: Quad, y0: number, y1: number): Quad {
  const cut = (r: Quad, y: number, s: number) => r.flatMap((a, i): Quad => { const b = r[(i + 1) % r.length], ia = (a[1] - y) * s >= 0, ib = (b[1] - y) * s >= 0, t = (y - a[1]) / (b[1] - a[1]), x: [number, number] = [a[0] + (b[0] - a[0]) * t, y]; return ia ? (ib ? [a] : [a, x]) : ib ? [x] : [] })
  return cut(cut(q, y0, 1), y1, -1)
}
function sign(P: Parts, fine: boolean) {
  const C = M(-60.8, 227.1), R: V3 = unit([0.62, 0.78, 0]), n: V3 = [R[1], -R[0], 0], zc = G0 + 4.7
  const put = (u: number, v: number, w: number): V3 => add(C, add(add(mul(R, u), mul(n, w)), [0, 0, zc + v]))
  const px = (q: Quad): Pt[] => q.map(([x, y]) => [(x - 845) / 416, (640 - y) / 416])
  const disc = Array.from({ length: fine ? 24 : 12 }, (_, k): Pt => { const a = (k / (fine ? 24 : 12)) * 2 * Math.PI; return [0.94 * Math.cos(a), 0.94 * Math.sin(a)] })
  cutout(P.wall, disc, put, 0.08, -0.08)
  cutout(P.red, px(PLATE), put, 0.34, fine ? 0.08 : undefined)
  // The word: turquoise above, a yellow flame line, red below, on the dark of its own shadow.
  if (fine) cutout(P.dark, px(PLATE), put, 0.35)
  const face = (p: Part, q: Quad, w: number) => { if (q.length > 2) poly(p, px(q).map(([u, v]) => put(u, v, w)), n) }
  for (const q of LETTERS) {
    // The low model saves two colours: pale letters, as their outlines are, on the red.
    if (!fine) { face(P.roof, q, 0.37); continue }
    face(P.teal, strip(q, 0, 575), 0.37); face(P.yellow, strip(q, 575, 605), 0.37); face(P.red, strip(q, 605, 2000), 0.37)
  }
  // Tongues of flame licking up from the line.
  if (fine) for (const x of [455, 610, 688, 812, 858, 940, 1012, 1112, 1250, 1318]) { face(P.yellow, [[x - 26, 576], [x + 26, 576], [x + 6, 530]], 0.372); face(P.red, [[x - 17, 606], [x + 17, 606], [x + 4, 556]], 0.374) }
  if (fine) {
    // Continents, and the yellow track that loops round the globe with its train.
    for (const q of [[[765, 265], [880, 262], [900, 300], [980, 360], [960, 392], [800, 392], [765, 380]], [[950, 268], [1020, 285], [1000, 350], [965, 320]], [[1090, 330], [1160, 385], [1150, 412], [1110, 408]], [[590, 905], [690, 935], [745, 990], [735, 1005], [640, 955]], [[810, 860], [900, 850], [830, 950], [790, 960]]] as Quad[]) cutout(P.teal, px(q), put, 0.1)
    cutout(P.dark, px([[470, 180], [540, 135], [610, 158], [772, 250], [745, 385], [560, 385], [500, 330]]), put, 0.12, 0.02)
    cutout(P.dark, px([[815, 845], [965, 845], [1060, 915], [1200, 905], [1262, 1000], [1215, 1105], [1130, 1135], [1040, 1090]]), put, 0.12, 0.02)
    const line = (...q: Quad[]) => strokes(P.yellow, q.map(px), { figure: true, width: 0.035, depth: 0.02, place: (u, v, w) => put(u, v, 0.13 + w), flat: true })
    line([[690, 395], [600, 270], [572, 190], [620, 167], [768, 252]], [[620, 210], [700, 250]], [[600, 262], [745, 325]], [[640, 330], [745, 375]], [[700, 215], [640, 330]], [[750, 260], [690, 390]])
    line([[812, 845], [960, 1020], [1060, 1105], [1150, 1130], [1215, 1040], [1200, 910]], [[985, 845], [1090, 940], [1210, 1035]], [[870, 905], [935, 850]], [[930, 975], [1010, 875]], [[985, 1040], [1075, 935]], [[1045, 1095], [1140, 985]], [[1120, 1125], [1195, 1025]])
  }
  // The pole and the grey steel tower, corner on to the path.
  const g = fine ? 0.14 : 0.26, h = G0 + 3.45, k = 0.75, c4 = [[k, k], [k, -k], [-k, -k], [-k, k]].map(([a, b]): V3 => add(C, add(mul(R, a), mul(n, b))))
  tube(P.wall, [add(C, [0, 0, h - 0.1]), add(C, [0, 0, zc - 0.85])], [0.09, 0.09], fine ? 6 : 4)
  c4.forEach((a, i) => {
    const b = c4[(i + 1) % 4], up = (q: V3, z: number): V3 => [q[0], q[1], z]
    beam(P.wall, up(a, 0), up(a, h), R, g); beam(P.wall, up(a, h - 0.07), up(b, h - 0.07), [0, 0, 1], g)
    if (fine) for (const [s, t] of [[G0 + 0.2, G0 + 1.75], [G0 + 3.3, G0 + 1.75]]) rod(P.wall, up(i % 2 ? a : b, s), up(i % 2 ? b : a, t), 0.08)
  })
  beam(P.wall, add(c4[0], [0, 0, h - 0.07]), add(c4[2], [0, 0, h - 0.07]), [0, 0, 1], g)
}

/** Small white globes on the lift's handrail posts. */
function lamps(P: Parts, fine: boolean) {
  for (let i = LIFT[0] + 3; i < 104; i += fine ? 6 : 13) for (const sg of [1, -1]) {
    const w = walk(i, sg), c = at(i, sg * (w.e - 0.15), w.z + 1.25), r = fine ? 0.17 : 0.3, q: V3[] = [[r, 0, 0], [0, r, 0], [-r, 0, 0], [0, -r, 0]]
    for (let k = 0; k < 4; k++) for (const z of [r, -r]) { const a = q[k], b = q[(k + 1) % 4]; poly(P.lamp, [add(c, a), add(c, b), add(c, [0, 0, z])], [a[0] + b[0], a[1] + b[1], z]) }
  }
}

// --------------------------------------------------------------- build -----
const MATS = {
  track: finish('hurler-track', 0x80664f), timber: finish('hurler-timber', 0x92887a), wall: finish('hurler-steel', 0x93a5ad), roof: finish('hurler-roof', 0xcdc4b6),
  blue: finish('hurler-blue', 0x3f97cf), teal: finish('hurler-teal', 0x62b7b1), red: finish('hurler-red', 0xbf3a3c), yellow: finish('hurler-yellow', 0xdcb23a), dark: finish('hurler-dark', 0x34343c), lamp: finish('lamp', 0xe9e4da),
}
type Key = keyof typeof MATS
/** Metres from one car to the next. */
const PITCH = 2.3
/**
 * The train: seven PTC cars of two rows of two on a black chassis; each row has blue
 * side panels, a blue bulkhead before it, red cushions and two tall black seats, and the first car a
 * flat blue front. x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const make = (nose: boolean): CarParts => {
    const blue = new Part(), dark = new Part(), red = new Part()
    slab(dark, [0, 0, 0.31], [1.06, 0, 0], [0, 0.56, 0], [0, 0, 0.09])
    for (const s of [1, -1]) for (const x of [0.72, -0.72]) slab(dark, [x, s * 0.53, 0.13], [0.17, 0, 0], [0, 0.07, 0], [0, 0, 0.13], 'dD')
    for (const x of [0.46, -0.56]) {
      for (const s of [1, -1]) {
        poly(blue, [[x - 0.42, s * 0.62, 0.36], [x + 0.14, s * 0.62, 0.36], [x + 0.1, s * 0.62, 0.86], [x - 0.02, s * 0.62, 0.95], [x - 0.46, s * 0.62, 0.95]], [0, s, 0], true)
        slab(dark, [x - 0.4, s * 0.29, 1.02], [0.07, 0, 0], [0, 0.25, 0], [-0.08, 0, 0.42], 'd')
      }
      slab(red, [x - 0.1, 0, 0.64], [0.24, 0, 0.02], [0, 0.55, 0], [0, 0, 0.06], 'dbB')
      slab(blue, [x + 0.48, 0, 0.62], [0.035, 0, 0], [0, 0.6, 0], [-0.02, 0, 0.26], 'd')
    }
    if (nose) { shell(blue, [[0.98, 0.34], [1.24, 0.34], [1.16, 0.94], [0.94, 0.94]], 0.63); slab(dark, [1.12, 0, 0.3], [0.17, 0, 0], [0, 0.66, 0], [0, 0, 0.05]) }
    return [{ part: blue, material: MATS.blue }, { part: dark, material: MATS.dark }, { part: red, material: MATS.red }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 7 }, (_, i) => (i ? rest : first))
}

if (import.meta.main) {
  report(F, 100, BRAKES, [0.012, 0.0004])
  const top = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a))
  console.log(`crest ${(top.p[2] + DATUM).toFixed(1)} NAVD88, ${(top.p[2] - G0).toFixed(1)} m over the ground; origin ${ORIGIN.join(', ')}`)
  for (const fine of [false, true]) {
    const run = fine ? train(F, trainCars(), { start: F[944].s, lift: F[LIFT[0]].s, crest: top.s, brake: F[BRAKES].s, creep: 3, chain: 2.6, losses: [0.012, 0.0004], dwell: 10 }, { pitch: PITCH, base: 1.44, off: 0.05, twist: 1.5 }) : undefined
    const keys = Object.keys(MATS) as Key[], P = Object.fromEntries(keys.map((k) => [k, new Part()])) as Parts
    track(P, fine); timber(P, fine); station(P, fine); sign(P, fine); lamps(P, fine)
    for (const k of keys) for (let i = 1; i < P[k].pos.length; i += 3) P[k].pos[i] = Math.max(0, P[k].pos[i])
    const parts = keys.filter((k) => P[k].triangles).map((k) => ({ part: P[k], material: MATS[k] }))
    const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Hurler', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 27.4, trackLength: 960 }, run)
    if (run) console.log(run.report)
    console.log(`${fine ? 'detail' : 'low'}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
    await Bun.write(new URL(`../models/carowinds-hurler${fine ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  }
}
