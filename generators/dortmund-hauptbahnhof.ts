/**
 * Dortmund Hauptbahnhof, the reception building of 1952 on Koenigswall: a tall
 *   hall with five etched glass bays, a three-storey west wing over a terrace
 *   and a two-storey east wing over a row of shops. Low and detail models.
 *   Uses the drawing kit exported by dortmund-opernhaus.ts.
 *
 * Frame while drawing: x along the front to the east, y back to the tracks, z
 *   up, metres, bearing 348.1. Origin 7.45944 E 51.51731 N. Heights are given
 *   above sea level and lowered by DATUM (76.25 m).
 *
 * Also replaces relation/11725355 ("Bahnsteigebene"), a 4 m slab the map would
 *   otherwise draw through the ground floor and the terrace.
 * Scope: OSM way/23028131 with its parts, and the roof slab way/230009621 that
 *   is joined to the west end and the rear. The pedestrian tunnel to the
 *   platforms (way/320802117 and others, layer -1) is underground: there is no
 *   link above ground. That way is listed in replaces only because its outline
 *   runs under the hall plan. Left out as separate structures: the glass roofs
 *   on the forecourt (way/232183360, way/232184321, way/699270702,
 *   way/699270703), which stand on their own posts with a gap to the building,
 *   the bicycle station (way/61974349), the high-rise (way/29052450,
 *   way/29052451), platforms and platform roofs.
 *
 * Sources
 *
 * - OpenStreetMap, ODbL: the ways named above.
 *
 * - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *   orthophoto, LoD2 solids. https://www.opengeodata.nrw.de/produkte/geobasis/
 *
 * - Wikimedia Commons photos (those before 2010 show the old red brick wings
 *   and are used for form only):
 *
 *   Dortmund Main Station building.jpg — MOs810, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Main_Station_building.jpg
 *   Dortmund hauptbahnhof empfangsgebaeude 20220514.jpg — Diskusfisch, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_hauptbahnhof_empfangsgebaeude_20220514.jpg
 *   2021-11-04-Dortmund-Hauptbahnhof.jpg — Gunnar Klack, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:2021-11-04-Dortmund-Hauptbahnhof.jpg
 *   Dortmund Hauptbahnhof - 52634391736.jpg — Jorge Franganillo, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Hauptbahnhof_-_52634391736.jpg
 *   Dortmunder U, Hbf.jpg — MOs810, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Dortmunder_U,_Hbf.jpg
 *   Dortmund - Hauptbahnhof, Empfangsgebäude (1952) (41003480231).jpg — onnola from Berlin | Koblenz (Germany), CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_-_Hauptbahnhof,_Empfangsgeb%C3%A4ude_(1952)_(41003480231).jpg
 *   Bahnhof Dortmund Hbf 170326.jpg — Clic, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Dortmund_Hbf_170326.jpg
 *   Bahnhof Dortmund Hauptbahnhof 190323.jpg — Clic, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Dortmund_Hauptbahnhof_190323.jpg
 *   Dortmund Hbf - 33177164474.jpg — SounderBruce, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Hbf_-_33177164474.jpg
 *   Dortmund Hauptbahnhof - sunny day - Jan 2 2015 - various 1.jpg — Nesnad, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Hauptbahnhof_-_sunny_day_-_Jan_2_2015_-_various_1.jpg
 *   Dortmund Hauptbahnhof - sunny day - Jan 2 2015 - various 2.jpg — Nesnad, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Hauptbahnhof_-_sunny_day_-_Jan_2_2015_-_various_2.jpg
 *   Dortmund Hauptbahnhof - sunny day - Jan 2 2015 - various 8.jpg — Nesnad, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Hauptbahnhof_-_sunny_day_-_Jan_2_2015_-_various_8.jpg
 *   Dortmund Hauptbahnhof - sunny day - Jan 2 2015 - various 9.jpg — Nesnad, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Hauptbahnhof_-_sunny_day_-_Jan_2_2015_-_various_9.jpg
 *   Clp 20140802 2171 Bf Dortmund Hbf EG.jpg — Christian Liebscher (Platte), CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Clp_20140802_2171_Bf_Dortmund_Hbf_EG.jpg
 *   Dortmund-Hauptbahnhof-Abends-2013.jpg — Tuxyso, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund-Hauptbahnhof-Abends-2013.jpg
 *   Dortmund-Hauptbahnhof-Abends-2013-02.jpg — Tuxyso, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund-Hauptbahnhof-Abends-2013-02.jpg
 *   Hauptbahnhof Dortmund 662-ah.jpg — Pedelecs, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hauptbahnhof_Dortmund_662-ah.jpg
 *   Dortmund Station - panoramio.jpg — zeisel, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Station_-_panoramio.jpg
 *   Hauptbahnhof-IMG 2352.JPG — Mathias Bigge, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hauptbahnhof-IMG_2352.JPG
 *   Dortmund central station seen from RWE tower 018.jpg — Matrixplay, Public domain
 *     https://commons.wikimedia.org/wiki/File:Dortmund_central_station_seen_from_RWE_tower_018.jpg
 *
 * Look-only sources: none used.
 *
 * Measured: plan of every part, yards and roof slab; forecourt 79.4 m, hall
 *   eaves 91.4 and ridge 92.2, west wing parapet 91.9, east wing parapet 88.9,
 *   its east end 87.7, shop roof 84.15, terrace 83.7, rear slab 88.0 m;
 *   rooflights and plant (orthophoto).
 *
 * Read off photos: five bays of 3.74 m glass with 0.6 m piers; three by three
 *   lights in each; the etched figures, traced as simplified lines from the
 *   2021 photo; clock, sign, doors; 29 windows in each row of the west wing,
 *   19 in the east wing; panel joints.
 *
 * Estimated: depths of reveals and canopy edges, column positions under the
 *   terrace, stair flights, rear windows of the hall (seen only through the
 *   hall), yard windows (from the 2006 aerial).
 *
 * Not seen in any photo: west end, rear and yard walls as they are now; kept
 *   plain. Supports of the rear roof slab are not known and not drawn.
 *
 * Left out: shop names, masts and overhead lines, light well in the yard, the
 *   glass roofs named above.
 *
 * Night: photos from 2011, 2013 and 2021 show the DB sign, the white letters,
 *   the S sign, the clock, the hall glass and the shops lit.
 *
 * Ground: y = 0 is a dip in the map's terrain under the east wing, so the
 *   forecourt lies at 3.15 m. In front of the west wing the map's terrain
 *   stands almost at terrace level and hides most of the shops below it. The
 *   terrace is drawn 0.1 m high to clear that terrain.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { at, bar, block, box, face, flat, panel, poly, reveal, wall, type Face, type Rect, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

// ===== Heights: metres above sea level, turned into model heights ===========
const DATUM = 76.25
const Z = (asl: number) => asl - DATUM
const ST = Z(79.4) // forecourt
const DECK = Z(83.8), LOW = Z(84.35)

type Parts = { stone: Part; trim: Part; clad: Part; win: Part; red: Part; green: Part }

/** A closed ring of coping along an outline: `w` wide inwards, `h` up from the roof, over the wall top. */
function coping(p: Part, line: XY[], z0: number, z1: number, w: number, closed = true) {
  const n = line.length
  const inn = line.map((b: XY, i: number): XY => {
    const a = line[(i + n - 1) % n], c = line[(i + 1) % n]
    const F = !closed && i === 0 ? face(b, c) : face(a, b), G = !closed && i === n - 1 ? face(a, b) : face(b, c)
    const k = 1 + F.n[0] * G.n[0] + F.n[1] * G.n[1]
    return [b[0] - (w * (F.n[0] + G.n[0])) / k, b[1] - (w * (F.n[1] + G.n[1])) / k]
  })
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n, F = face(line[i], line[j])
    poly(p, [at(line[i], z1), at(line[j], z1), at(inn[j], z1), at(inn[i], z1)], [0, 0, 1])
    poly(p, [at(inn[i], z0), at(inn[j], z0), at(inn[j], z1), at(inn[i], z1)], [-F.n[0], -F.n[1], 0])
  }
}
/** A flat slab over an outline (counter-clockwise), closed on every side. */
function slab(p: Part, o: XY[], z0: number, z1: number, under: Part = p, skip: number[] = []) {
  flat(p, o, z1); flat(under, o, z0, false)
  o.forEach((a: XY, i: number) => { const b = o[(i + 1) % o.length], F = face(a, b); if (!skip.includes(i)) panel(p, F, { s0: 0, s1: F.L, z0, z1 }, 0) })
}
/** An eight or more sided round post. */
function drum(p: Part, x: number, y: number, r: number, z0: number, z1: number, n: number) {
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
    const q = (t: number, z: number): V3 => [x + r * Math.cos(t), y + r * Math.sin(t), z], N = (t: number): V3 => [Math.cos(t), Math.sin(t), 0]
    p.tri(q(a, z0), q(b, z0), q(b, z1), [0, 0], [0, 0], [0, 0], [N(a), N(b), N(b)])
    p.tri(q(a, z0), q(b, z1), q(a, z1), [0, 0], [0, 0], [0, 0], [N(a), N(b), N(a)])
  }
}
/** A disc standing on a face: rim, front and back. */
function disc(p: Part, F: Face, s: number, z: number, r: number, d0: number, d1: number, n: number) {
  const q = (i: number, d: number) => F.P(s + r * Math.cos((2 * Math.PI * i) / n), z + r * Math.sin((2 * Math.PI * i) / n), d)
  const idx = Array.from({ length: n }, (_: unknown, i: number) => i)
  poly(p, idx.map((i: number) => q(i, d1)), [F.n[0], F.n[1], 0]); poly(p, idx.map((i: number) => q(i, d0)), [-F.n[0], -F.n[1], 0])
  for (const i of idx) { const a = (2 * Math.PI * (i + 0.5)) / n; poly(p, [q(i, d0), q(i + 1, d0), q(i + 1, d1), q(i, d1)], [F.t[0] * Math.cos(a), F.t[1] * Math.cos(a), Math.sin(a)]) }
}

// ===== The etched glass of the hall: lines read off the 2021 photo ==========
// Coordinates are pixels of the 1280 px photo; [window, line].
const PX = [376, 506.5, 637.5, 769, 899.5], PPM = 29.8
type Fig = { fine: string[]; bold: string[] }
const ART: Fig[] = [
  { // miner with lamp
    fine: ['371,191 376,188 382,187 387,190', '373,189 373,184 381,183 382,187', '373,191 374,198 378,203 382,198 382,190', '374,200 366,203 360,207 362,220 364,231', '381,200 388,204 391,210 391,226 387,230 383,226 383,212',
      '366,209 390,209', '370,204 371,231', '375,206 375,231', '380,211 381,231', '372,222 382,223', '367,234 367,250 363,276', '374,238 370,260 369,276', '379,236 374,262 372,279', '383,236 386,255 388,276',
      '366,258 372,257', '381,258 388,257', '361,281 361,277 366,275 370,278 367,283 361,281', '382,284 382,280 387,278 390,282 386,287 382,284', '358,285 366,290 376,294 388,300', '358,292 372,297 382,301', '358,198 366,194 369,176 373,174 374,170 377,174', '384,166 390,167 391,200', ],
    bold: ['371,192 373,184 381,184 384,192 378,203 371,192', '374,202 362,207 363,231 366,250 363,280', '381,202 390,207 390,230 386,250 388,280', '376,209 376,280', '358,287 388,299'],
  },
  { // worker with crossed arms
    fine: ['502,187 508,183 513,184 512,188 502,191', '504,191 505,198 509,202 512,196 512,189', '505,199 498,201 490,204 492,217 493,230', '512,198 518,201 522,206 520,218 516,229 506,231', '491,215 498,220 512,219 518,215', '495,224 508,228 517,224', '496,193 497,207 499,218',
      '503,201 506,214 511,202', '493,234 492,250 492,264', '499,234 500,255 500,272', '505,234 507,255 510,272', '513,234 515,255 519,274', '492,264 502,264 505,268', '492,264 492,273 500,273', '505,284 509,277 513,284 509,291 505,284', '513,284 520,281 521,285 514,288', '498,292 506,295 521,292', '497,294 510,295 520,293 514,288', '511,276 520,273'],
    bold: ['503,187 512,185 512,198 508,203 504,198 503,187', '504,201 491,206 493,231 491,264 500,272', '512,201 521,207 518,230 515,250 519,274', '492,219 518,221', '506,232 509,280', '497,296 520,293'],
  },
  { // blast furnace stack, city church, cog wheel, locomotive
    fine: ['629,177 636,177', '626,193 624,234 619,298', '630,178 630,298', '637,178 638,240 640,298', '640,216 645,219 647,234 651,298', '643,234 644,298', '629,186 637,186', '629,208 638,208', '625,256 648,256', '622,279 650,279', '632,224 637,224', '632,240 637,240', '632,262 637,262', '641,246 647,246', '641,273 649,274', '641,291 650,292',
      '635,273 633,287 632,296 636,300 639,296 637,287 635,273', '645,191 655,189 656,226', '660,194 668,200 668,235', '661,205 662,230', '664,236 667,248', '597,333 597,327 602,323 623,323 623,333 597,333', '600,337 631,337', '623,327 628,327 628,334', '623,317 621,311 625,308 629,311 629,317', '630,320 632,315 636,313 638,320', '640,313 655,308', '642,320 655,318', '644,326 653,326', '640,306 640,330'],
    bold: ['630,177 624,232 619,298', '637,177 639,240 641,298', '640,216 646,220 651,298', '597,333 597,326 623,323 623,333 597,333'],
  },
  { // woman with wheel, town hall and arcade
    fine: ['766,170 768,163 770,170 769,175 767,175 766,170', '760,176 784,171', '768,188 770,181 776,178 782,182 784,188 781,196 775,199', '772,181 777,196', '760,193 761,188 764,186 768,190 767,196 764,199 760,193', '761,200 755,206 759,216 765,221 775,216', '768,200 772,206 782,204', '783,200 784,212 782,220 778,222', '760,208 782,209', '762,222 780,227',
      '759,226 757,240', '753,244 765,239 769,246 769,262', '753,250 769,248', '753,256 769,254', '753,244 753,262', '753,264 766,261 773,263 773,275', '753,275 773,277', '760,263 760,275', '766,262 766,276', '775,228 776,276', '781,228 785,276', '753,289 753,282 756,280 759,283 759,289', '761,289 761,282 764,280 767,283 767,289', '769,288 769,282 772,280 775,283', '751,292 765,290 786,289', '753,293 786,293', '760,301 786,301'],
    bold: ['761,194 762,187 768,188 766,199 761,194', '770,182 778,179 784,188 780,197', '761,201 755,207 765,221 783,218 783,201', '760,224 757,240', '754,245 765,240 769,246 769,275 754,275 754,245', '776,228 777,288', '782,226 785,276', '752,294 786,293'],
  },
  { // engineer with spanner, bridge
    fine: ['889,190 892,182 898,179 903,184 905,190', '894,192 896,187 900,187 903,192 901,199 898,201 895,198 894,192', '893,200 884,203 883,212 886,221 890,231', '903,200 912,204 913,214 911,222 908,231', '893,204 904,204', '889,209 894,222 894,231', '908,209 903,222 902,231', '888,227 906,228', '884,239 890,242 895,238', '900,237 910,240 912,236', '890,234 887,256', '898,243 893,262', '901,243 906,262', '911,234 913,260',
      '882,260 888,257 896,262 904,276 912,298', '882,266 889,263 899,275 908,299', '883,256 916,256', '908,254 895,275', '897,263 913,263', '904,271 916,271', '904,275 907,272 910,275 913,272 916,275', '882,291 890,293 902,291', '883,297 892,299 904,297', '886,268 884,288', '884,166 913,171', '885,172 908,178', '908,173 909,196', '912,173 912,196'],
    bold: ['891,190 894,181 902,181 905,190 902,199 895,199 891,190', '894,202 884,205 884,222 890,232 887,256', '903,202 913,206 911,224 908,234 913,260', '888,223 907,223', '882,262 889,258 898,265 912,298', '884,293 902,293'],
  },
]
const line = (s: string): Pt[] => s.split(' ').map((q: string) => q.split(',').map(Number) as Pt)

// ===== Lettering of the sign, small letters of a humanist sans ==============
/** Centre lines of "Hauptbahnhof"; 1 = height of the capital. */
function word(pen: Pen, n: number) {
  let x = 0
  const X = 0.72
  const bowl = (o: number, w: number) => pen.circle([o + w / 2, X / 2], w / 2, X / 2, 2 * n)
  const G: Record<string, [number, (o: number) => void]> = {
    H: [0.66, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]); pen.moveTo([o + 0.66, 0]).lineTo([o + 0.66, 1]); pen.moveTo([o, 0.52]).lineTo([o + 0.66, 0.52]) }],
    a: [0.46, (o: number) => { pen.moveTo([o + 0.04, 0.62]).quadTo([o + 0.2, 0.76], [o + 0.34, 0.7], 3).quadTo([o + 0.46, 0.64], [o + 0.46, 0.46], 3).lineTo([o + 0.46, 0]); pen.moveTo([o + 0.46, 0.42]).quadTo([o, 0.42], [o, 0.2], n).quadTo([o + 0.02, 0], [o + 0.2, 0], 3).quadTo([o + 0.36, 0.02], [o + 0.46, 0.16], 3) }],
    u: [0.46, (o: number) => { pen.moveTo([o, X]).lineTo([o, 0.24]).quadTo([o, 0], [o + 0.2, 0], 4).quadTo([o + 0.36, 0], [o + 0.46, 0.16], 3); pen.moveTo([o + 0.46, X]).lineTo([o + 0.46, 0]) }],
    p: [0.5, (o: number) => { bowl(o, 0.5); pen.moveTo([o, X]).lineTo([o, -0.28]) }],
    t: [0.3, (o: number) => { pen.moveTo([o + 0.1, 0.92]).lineTo([o + 0.1, 0.14]).quadTo([o + 0.12, 0], [o + 0.3, 0.02], 3); pen.moveTo([o - 0.02, X]).lineTo([o + 0.3, X]) }],
    b: [0.5, (o: number) => { bowl(o, 0.5); pen.moveTo([o, 1.02]).lineTo([o, 0]) }],
    h: [0.46, (o: number) => { pen.moveTo([o, 1.02]).lineTo([o, 0]); pen.moveTo([o, 0.52]).quadTo([o + 0.12, X], [o + 0.28, X], 3).quadTo([o + 0.46, X], [o + 0.46, 0.46], 4).lineTo([o + 0.46, 0]) }],
    n: [0.46, (o: number) => { pen.moveTo([o, X]).lineTo([o, 0]); pen.moveTo([o, 0.52]).quadTo([o + 0.12, X], [o + 0.28, X], 3).quadTo([o + 0.46, X], [o + 0.46, 0.46], 4).lineTo([o + 0.46, 0]) }],
    o: [0.54, (o: number) => { bowl(o, 0.54) }],
    f: [0.32, (o: number) => { pen.moveTo([o + 0.36, 1]).quadTo([o + 0.1, 1.04], [o + 0.1, 0.8], 4).lineTo([o + 0.1, 0]); pen.moveTo([o - 0.03, X]).lineTo([o + 0.3, X]) }],
  }
  for (const c of 'Hauptbahnhof') { G[c][1](x); x += G[c][0] + 0.235 }
  return x - 0.235
}

export function build(D: boolean) {
  const P: Parts = { stone: new Part(), trim: new Part(), clad: new Part(), win: new Part(), red: new Part(), green: new Part() }
  const { stone, trim, clad, win, red, green } = P
  const rect = (x0: number, x1: number, y0: number, y1: number, z: number, p = clad) => flat(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z)
  const side = (p: Part, a: XY, b: XY, z0: number, z1: number) => { const F = face(a, b); panel(p, F, { s0: 0, s1: F.L, z0, z1 }, 0); return F }

  // ===== Reception hall =====
  const HF = -17.9, HX = 11.5, HN = 15.2, HT = Z(91.05), LIP = Z(91.5)
  const south = face([-HX, HF], [HX, HF])
  const pitch = 4.34, ww = 3.74, gz0 = Z(83.75), gz1 = Z(90.9), REC = 0.45
  const bays = [0, 1, 2, 3, 4].map((k: number): [number, number] => [HX + (k - 2) * pitch - ww / 2, HX + (k - 2) * pitch + ww / 2])
  const top: Rect[] = bays.map(([s0, s1]: [number, number]) => ({ s0, s1, z0: gz0, z1: gz1 }))
  const doors: Rect[] = bays.map(([s0, s1]: [number, number]) => ({ s0, s1, z0: 0, z1: Z(82.8) }))
  wall(stone, south, 0, 2 * HX, 0, HT, [...top, ...doors])
  for (const r of top) {
    panel(win, south, r, -REC); reveal(stone, south, r, -REC, 0)
    // frame and glazing bars: three lights, three tiers
    const b = D ? 0.05 : 0.07, d0 = -REC, d1 = -REC + 0.16
    for (const f of [1 / 3, 2 / 3]) { const s = r.s0 + (r.s1 - r.s0) * f; box(clad, south, s - b, s + b, r.z0, r.z1, d0, d1, 'tb') }
    for (const f of [0.338, 0.662]) { const z = r.z0 + (r.z1 - r.z0) * f; box(clad, south, r.s0, r.s1, z - b, z + b, d0, d1 + 0.04, 'lr') }
    if (D) {
      box(clad, south, r.s0, r.s0 + 0.1, r.z0, r.z1, d0, d1 + 0.08, 'ltb'); box(clad, south, r.s1 - 0.1, r.s1, r.z0, r.z1, d0, d1 + 0.08, 'rtb')
      box(clad, south, r.s0 + 0.1, r.s1 - 0.1, r.z0, r.z0 + 0.1, d0, d1 + 0.08, 'blr'); box(clad, south, r.s0 + 0.1, r.s1 - 0.1, r.z1 - 0.1, r.z1, d0, d1 + 0.08, 'tlr')
      // projecting stone frame round each opening
      box(stone, south, r.s0 - 0.13, r.s0, r.z0, r.z1 + 0.13, 0, 0.09); box(stone, south, r.s1, r.s1 + 0.13, r.z0, r.z1 + 0.13, 0, 0.09)
      box(stone, south, r.s0, r.s1, r.z1, r.z1 + 0.13, 0, 0.09, 'lr')
    }
  }
  // etched figures; line ends keep clear of the lower glazing bar
  const clear = (v: number) => (D && v > 291.5 && v < 298 ? 291.5 : D && v >= 298 && v < 304.5 ? 304.5 : v)
  bays.forEach(([s0, s1]: [number, number], k: number) => {
    const c = (s0 + s1) / 2, w = D ? 0.085 : 0.19
    const place = (u: number, v: number, d: number): V3 => south.P(c + (u - PX[k]) / PPM, ST + 1.6 + (452 - v) / PPM, d - REC)
    // drawn upside up: v runs down in the photo, so flip it before the strokes are laid out
    const paths = (D ? ART[k].fine : ART[k].bold).map((s: string) => line(s).map(([u, v]: Pt): Pt => [u / PPM, -clear(v) / PPM]))
    strokes(trim, paths, { width: w, depth: 0.09, place: (u: number, v: number, d: number): V3 => place(u * PPM, -v * PPM, d) })
    if (k === 2) {
      // cog wheel
      const g: Pt = [637.5 / PPM, -314 / PPM], r = 0.82, a0 = D ? 150 : 175, a1 = D ? 372 : 365, m = D ? 20 : 10
      const arc = Array.from({ length: m + 1 }, (_: unknown, i: number): Pt => { const a = ((a0 + ((a1 - a0) * i) / m) * Math.PI) / 180; return [g[0] + r * Math.cos(a), g[1] + r * Math.sin(a)] })
      const teeth = Array.from({ length: D ? 12 : 6 }, (_: unknown, i: number): Pt[] => { const a = ((a0 + 6 + ((a1 - a0 - 12) * i) / (D ? 11 : 5)) * Math.PI) / 180, q = D ? 0.05 : 0.08; return [[g[0] + (r + q) * Math.cos(a), g[1] + (r + q) * Math.sin(a)], [g[0] + (r + 0.2) * Math.cos(a), g[1] + (r + 0.2) * Math.sin(a)]] })
      strokes(trim, [arc, ...teeth], { width: D ? 0.1 : 0.17, depth: 0.09, place: (u: number, v: number, d: number): V3 => place(u * PPM, -v * PPM, d) })
    }
    if (D) {
      // the leaded panes under the figures
      const r = top[k], zz = r.z0 + (r.z1 - r.z0) * 0.338, t = (s1 - s0) / 3
      if (k !== 2) for (const f of [0.35, 0.62, 0.86]) box(trim, south, s0 + t + 0.05, s1 - t - 0.05, r.z0 + (zz - r.z0) * f - 0.025, r.z0 + (zz - r.z0) * f + 0.025, -REC, -REC + 0.08, 'lr')
      if (k !== 2) for (const f of [0.36, 0.67]) box(trim, south, s0 + t + t * f - 0.025, s0 + t + t * f + 0.025, r.z0 + 0.1, r.z0 + (zz - r.z0) * 0.86, -REC, -REC + 0.11, 'tb')
    }
  })
  // doors: glazed bays with a transom and a wide pair of leaves
  for (const r of doors) {
    const back = -0.8
    panel(win, south, r, back); reveal(stone, south, r, back, 0)
    const b = 0.07, d1 = back + 0.16, zt = ST + 2.45, c = (r.s0 + r.s1) / 2
    box(clad, south, r.s0, r.s1, zt - b, zt + b, back, d1 + 0.04, 'lr')
    for (const s of [c - 0.95, c + 0.95]) box(clad, south, s - b, s + b, 0, r.z1, back, d1, 'tb')
    if (D) {
      for (const s of [c - 0.95 - 0.46, c + 0.95 + 0.46]) box(clad, south, s - 0.04, s + 0.04, 0, zt - b, back, d1, 'tb')
      box(clad, south, c - 0.04, c + 0.04, 0, zt - b, back, d1, 'tb')
      box(clad, south, r.s0, r.s1, r.z1 - 0.12, r.z1, back, d1 + 0.04, 'lrt')
      for (const s of [c - 0.14, c + 0.14]) box(trim, south, s - 0.025, s + 0.025, ST + 0.75, ST + 1.65, back, back + 0.13)
    }
  }
  // sides and rear; a tall window behind each front corner
  const east = face([HX, HF], [HX, HN]), west = face([-HX, -14.1], [-HX, HF]), nw = face([-HX, HN], [-HX, 6.9])
  const ew: Rect = { s0: 0.55, s1: 2.75, z0: gz0, z1: gz1 }, wo: Rect = { s0: west.L - 2.75, s1: west.L - 0.55, z0: gz0, z1: gz1 }
  wall(stone, east, 0, east.L, 0, HT, [ew]); wall(stone, west, 0, west.L, 0, HT, [wo])
  for (const [F, r] of [[east, ew], [west, wo]] as [Face, Rect][]) {
    panel(win, F, r, -0.25); reveal(stone, F, r, -0.25, 0)
    const c = (r.s0 + r.s1) / 2
    box(clad, F, c - 0.06, c + 0.06, r.z0, r.z1, -0.25, -0.09, 'tb')
    for (const f of [0.338, 0.662]) { const z = r.z0 + (r.z1 - r.z0) * f; box(clad, F, r.s0, r.s1, z - 0.06, z + 0.06, -0.25, -0.05, 'lr') }
  }
  if (D) box(clad, east, 3.1, 4.5, Z(85.5), Z(89.2), 0, 0.35)
  panel(stone, nw, { s0: 0, s1: nw.L, z0: 0, z1: HT }, 0)
  side(stone, [-HX, 6.9], [-10.9, 6.9], 0, HT)
  const north = face([HX, HN], [-HX, HN])
  const rear: Rect[] = [0, 1, 2, 3].map((k: number) => ({ s0: 0.95 + k * pitch, s1: 0.95 + k * pitch + ww, z0: Z(87.3), z1: Z(89.1) }))
  wall(stone, north, 0, north.L, 0, HT, rear)
  for (const r of rear) { panel(win, north, r, -0.2); reveal(stone, north, r, -0.2, 0); if (D) for (const f of [1 / 3, 2 / 3]) { const s = r.s0 + ww * f; box(clad, north, s - 0.05, s + 0.05, r.z0, r.z1, -0.2, -0.05, 'tb') } }

  // the projecting roof plate, its soffit rising outwards
  const O = 0.85
  const lip: XY[] = [[-12.35, -18.95], [12.35, -18.95], [12.35, HN + O], [-12.35, HN + O], [-12.35, 6.9], [-10.9, 6.9], [-10.9, -14.1], [-12.35, -14.1]]
  const wl: XY[] = [[-HX, HF], [HX, HF], [HX, HN], [-HX, HN], [-HX, 6.9], [-10.9, 6.9], [-10.9, -14.1], [-HX, -14.1]]
  lip.forEach((a: XY, i: number) => {
    const j = (i + 1) % lip.length, b = lip[j], F = face(a, b)
    if (i !== 4 && i !== 6) panel(trim, F, { s0: 0, s1: F.L, z0: i === 5 ? Z(90.9) : HT + 0.06, z1: LIP }, 0)
    else panel(trim, F, { s0: 0, s1: F.L, z0: HT, z1: LIP }, 0)
    if (i < 4 || i === 7) poly(trim, [at(wl[i], HT), at(wl[j], HT), at(b, HT + 0.06), at(a, HT + 0.06)], [0, 0, -1])
  })
  poly(trim, [at(wl[4], HT), at(lip[4], HT), at(lip[4], HT + 0.06)], [0, -1, 0]); poly(trim, [at(wl[7], HT), at(lip[7], HT), at(lip[7], HT + 0.06)], [0, 1, 0])
  // hipped roof on it, and the raised front edge that carries the sign
  const ring: XY[] = [[-11.95, -17.75], [11.95, -17.75], [11.95, HN + 0.45], [-11.95, HN + 0.45]]
  const RT = Z(92.25), ez = LIP + 0.12
  const wring: XY[] = [ring[0], ring[1], ring[2], ring[3], [-11.95, 6.9], [-10.9, 6.9], [-10.9, -14.1], [-11.95, -14.1]]
  lip.forEach((a: XY, i: number) => { const j = (i + 1) % lip.length; poly(trim, [at(a, LIP), at(lip[j], LIP), at(wring[j], LIP), at(wring[i], LIP)], [0, 0, 1]) })
  wring.forEach((a: XY, i: number) => { const b = wring[(i + 1) % 8], F = face(a, b); panel(clad, F, { s0: 0, s1: F.L, z0: LIP, z1: ez }, 0) })
  const rise = (x: number) => ez + (RT - ez) * (1 - Math.abs(x) / 11.95)
  // east slope and west slope (stepped round the west wing), hips front and back
  poly(clad, [at(ring[1], ez), at(ring[2], ez), [0, 10, RT], [0, -13, RT]], [0.1, 0, 1])
  poly(clad, [at(ring[0], ez), at(ring[1], ez), [0, -13, RT]], [0, -0.1, 1]); poly(clad, [at(ring[2], ez), at(ring[3], ez), [0, 10, RT]], [0, 0.1, 1])
  const wz = (x: number, y: number): V3 => {
    const m = Math.min(rise(x), y < -13 ? ez + ((RT - ez) * (y + 17.75)) / 4.75 : RT, y > 10 ? ez + ((RT - ez) * (HN + 0.45 - y)) / (HN - 9.55) : RT)
    return [x, y, m]
  }
  // west slope as three strips so that the notch keeps its edge
  poly(clad, [at(ring[3], ez), at([-11.95, 6.9], ez), wz(-10.9, 6.9), [0, 10, RT]], [-0.1, 0, 1])
  poly(clad, [[0, 10, RT], wz(-10.9, 6.9), wz(-10.9, -14.1), [0, -13, RT]], [-0.1, 0, 1])
  poly(clad, [[0, -13, RT], wz(-10.9, -14.1), at([-11.95, -14.1], ez), at(ring[0], ez)], [-0.1, 0, 1])
  // slivers between the notch wall and the slope
  { const a = wz(-10.9, 6.9), b = wz(-10.9, -14.1)
    poly(clad, [at([-10.9, 6.9], ez), at([-10.9, -14.1], ez), b, a], [-1, 0, 0])
    poly(clad, [at([-11.95, 6.9], ez), at([-10.9, 6.9], ez), a], [0, -1, 0]); poly(clad, [at([-10.9, -14.1], ez), at([-11.95, -14.1], ez), b], [0, 1, 0]) }
  const PAR = Z(92.12)
  block(clad, -11.95, 11.95, -18.6, -17.85, LIP, PAR, 'b')
  // entrance canopy, wrapping the front corners
  const cz0 = Z(82.8), cz1 = Z(83.55)
  slab(trim, [[-13, -20.1], [13, -20.1], [13, -15.2], [HX, -15.2], [HX, HF], [-HX, HF], [-HX, -14.4], [-13, -14.4]], cz0, cz1)

  // ===== Sign on the roof edge =====
  const S = face([-12, -18.45], [12, -18.45]), sx = (px: number) => 12 + (px - 638.5) / 31, sb = PAR
  const cap = 1.0
  { // DB: a white plate with a red frame and letters
    const a = sx(461), b = sx(517), z0 = sb + 0.12, z1 = z0 + 1.36, d = 0.35
    box(trim, S, a + 0.1, b - 0.1, z0 + 0.1, z1 - 0.1, 0.05, d - 0.08, 'K')
    for (const [u0, u1, v0, v1, sk] of [[a, a + 0.12, z0, z1, 'K'], [b - 0.12, b, z0, z1, 'K'], [a + 0.12, b - 0.12, z0, z0 + 0.12, 'Klr'], [a + 0.12, b - 0.12, z1 - 0.12, z1, 'Klr']] as [number, number, number, number, string][]) box(red, S, u0, u1, v0, v1, -0.02, d, sk)
    const pen = new Pen(), n = D ? 6 : 3
    pen.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.28, 1]).quadTo([0.68, 1], [0.68, 0.5], n).quadTo([0.68, 0], [0.28, 0], n).lineTo([0, 0])
    pen.moveTo([1.0, 0]).lineTo([1.0, 1]).lineTo([1.32, 1]).quadTo([1.58, 0.98], [1.56, 0.76], n).quadTo([1.54, 0.53], [1.3, 0.53], n).lineTo([1.0, 0.53]); pen.moveTo([1.3, 0.53]).quadTo([1.66, 0.53], [1.66, 0.27], n).quadTo([1.66, 0], [1.32, 0], n).lineTo([1.0, 0])
    strokes(red, pen.paths, { width: 0.15, depth: 0.16, place: (u: number, v: number, w: number): V3 => S.P(a + 0.34 + u * 0.68, z0 + 0.32 + v * 0.72, d - 0.08 + w) })
  }
  { // the word
    const pen = new Pen(), wid = word(pen, D ? 5 : 3), a = sx(532), b = sx(746), k = (b - a) / wid
    strokes(trim, pen.paths, { width: 0.155, depth: 0.22, back: true, place: (u: number, v: number, w: number): V3 => S.P(a + u * k, sb + 0.3 + v * cap, w - 0.02) })
    const m = D ? 0.05 : 0.07
    box(clad, S, a - 0.05, b, sb + 0.27, sb + 0.27 + 2 * m, -0.16, -0.05, 'K'); if (D) box(clad, S, a - 0.05, b, sb + 0.27 + cap * 0.62, sb + 0.27 + cap * 0.62 + 2 * m, -0.16, -0.05, 'K')
    for (const px of D ? [549, 612, 675, 736] : [549, 736]) box(clad, S, sx(px) - m, sx(px) + m, sb, sb + 0.95, -0.24, -0.16, 'bK')
  }
  { // S: green disc
    const c = sx(790.5), z = sb + 0.83, r = 0.71, d = 0.3
    disc(green, S, c, z, r, 0, d, D ? 28 : 16)
    const pen = new Pen()
    pen.moveTo([0.3, 0.3]).cubicTo([0.12, 0.48], [-0.34, 0.48], [-0.33, 0.22], D ? 7 : 4).cubicTo([-0.32, -0.02], [0.36, 0.04], [0.34, -0.24], D ? 7 : 4).cubicTo([0.32, -0.5], [-0.16, -0.48], [-0.34, -0.3], D ? 7 : 4)
    strokes(trim, pen.paths, { width: 0.17, depth: 0.09, place: (u: number, v: number, w: number): V3 => S.P(c + u * 1.12, z + v * 1.15, d + w) })
    for (const s of [c - 0.35, c + 0.35]) box(clad, S, s - 0.05, s + 0.05, sb, sb + 0.32, 0.08, 0.18, 'bK')
  }
  for (const px of [470, 508]) box(clad, S, sx(px) - 0.05, sx(px) + 0.05, sb, sb + 0.2, 0.08, 0.18, 'bK')
  if (D) for (const x of [-1.9, 2.6, 6.8]) bar(clad, [x, -17.6, PAR - 0.12], [x, -13.2, wz(x, -13.2)[2] + 0.1], 0.18)
  // clock standing on the canopy
  { const C = face([-1.5, -18.75], [1.5, -18.75]), z = Z(84.42), n = D ? 28 : 16
    disc(clad, C, 1.5, z, 0.56, -0.1, 0.12, n); disc(trim, C, 1.5, z, 0.49, 0.05, 0.19, n)
    // hands as in the 2021 photo
    bar(clad, C.P(1.5, z, 0.23), C.P(1.31, z + 0.13, 0.23), 0.08); bar(clad, C.P(1.5, z, 0.24), C.P(1.6, z + 0.37, 0.24), 0.07)
    if (D) for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, u = Math.sin(a), v = Math.cos(a); bar(clad, C.P(1.5 + u * 0.35, z + v * 0.35, 0.21), C.P(1.5 + u * 0.44, z + v * 0.44, 0.21), 0.05) }
    for (const s of [1.2, 1.8]) box(clad, C, s - 0.05, s + 0.05, cz1, z - 0.4, -0.05, 0.05, 'bK') }

  const lipBack = (F: Face, z: number) => poly(trim, [F.P(0, z, 0), F.P(F.L, z, 0), F.P(F.L, z + 0.06, 0), F.P(0, z + 0.06, 0)], [-F.n[0], -F.n[1], 0])

  // ===== West wing: two window rows over a terrace =====
  const WT = Z(91.9), WR = Z(91.25), x0 = -68.8, yf = -14.1
  const WF = face([x0, yf], [-HX, yf])
  const NW = 29, wp = (WF.L - 1.3) / NW, wb = 1.3
  const rows: [number, number][] = [[Z(88.1), Z(89.6)], [Z(84.95), Z(86.45)]]
  const bandS1 = WF.L
  const shop: Rect[] = Array.from({ length: 13 }, (_: unknown, k: number) => ({ s0: 1.2 + k * 4.3, s1: 1.2 + k * 4.3 + 3.5, z0: ST + 0.12, z1: ST + 3.1 }))
  wall(clad, WF, 0, WF.L, 0, WT, [...shop, ...rows.map(([a, b]: [number, number]) => ({ s0: wb, s1: bandS1, z0: a - 0.12, z1: b }))])
  for (const r of shop) { panel(win, WF, r, -0.25); reveal(clad, WF, r, -0.25, 0) }
  rows.forEach(([a, b]: [number, number]) => {
    const r = { s0: wb, s1: bandS1, z0: a - 0.12, z1: b }, dep = -0.12
    // corrugated aluminium between the windows, sill strip below
    const holes = Array.from({ length: NW }, (_: unknown, i: number): Rect => { const c = wb + (i + 0.5) * wp; return { s0: c - 0.62, s1: Math.min(c + 0.62, bandS1), z0: a, z1: b - 0.06 } })
    wall(trim, WF, r.s0, r.s1, r.z0, r.z1, D ? holes : [], dep)
    reveal(clad, WF, r, dep, 0)
    for (const h of holes) {
      panel(win, WF, h, D ? dep - 0.1 : dep + 0.06); if (D) reveal(trim, WF, h, dep - 0.1, dep)
      if (D) box(clad, WF, h.s0, h.s0 + 0.09, h.z0, h.z1, dep - 0.1, dep - 0.02, 'ltb')
    }
    if (D) {
      box(trim, WF, r.s0, r.s1, a - 0.12, a - 0.02, dep, 0.08, 'r')
      for (let i = 0; i <= NW; i++) { // five ribs hint at the corrugation
        const s0 = i ? holes[i - 1].s1 : wb, s1 = i < NW ? holes[i].s0 : bandS1
        if (s1 - s0 > 0.3) for (const f of [0.18, 0.34, 0.5, 0.66, 0.82]) box(clad, WF, s0 + 0.04, s1 - 0.04, a + (b - a) * f - 0.035, a + (b - a) * f + 0.035, dep, dep + 0.07)
      }
    }
  })
  const joint = (F: Face, s0: number, s1: number, zs: number[], z0: number, z1: number, step: number) => {
    for (const z of zs) box(trim, F, s0, s1, z - 0.013, z + 0.013, 0, 0.04)
    for (let s = s0 + step; s < s1 - 0.5; s += step) box(trim, F, s - 0.013, s + 0.013, z0, z1, 0, 0.07)
  }
  if (D) { // panel joints of the cladding, drawn as thin raised lines
    joint(WF, 0, WF.L, [Z(90.3), Z(91.15)], Z(89.66), Z(91.72), 3 * wp); joint(WF, 0, WF.L, [Z(87.25)], Z(86.52), Z(87.92), 3 * wp)
  }
  box(trim, WF, 0, WF.L, WT - 0.16, WT + 0.06, 0, 0.1, 'r'); lipBack(WF, WT)
  { const J = face([-11.95, yf], [-10.9, yf]); poly(clad, [J.P(0.45, LIP, 0), J.P(J.L, LIP, 0), J.P(J.L, WT + 0.06, 0), J.P(0.45, WT + 0.06, 0)], [0, -1, 0]) }
  poly(trim, [[-HX, 7.05, WR], [-HX, 7.5, WR], [-HX, 7.5, WT], [-HX, 7.05, WT]], [1, 0, 0]); poly(clad, [[-10.9, yf, LIP], [-10.9, yf + 0.45, LIP], [-10.9, yf + 0.45, WT], [-10.9, yf, WT + 0.06]], [1, 0, 0]) // edge strip of the roof
  // other outer walls
  side(clad, [x0, 19.3], [x0, yf], 0, WT); side(clad, [-45.1, 19.3], [x0, 19.3], 0, WT); side(clad, [-45.1, 6.2], [-45.1, 19.3], 0, WT)
  side(clad, [-HX, 7.5], [-40.1, 7.5], 0, WT)
  // yard walls with the few windows the 2006 aerial shows
  const yard = (a: XY, b: XY, z0: number, z1: number, n: number, rowz: number[], w = 1.1, h = 1.3) => {
    const F = face(a, b), ho: Rect[] = []
    for (const z of rowz) for (let i = 0; i < n; i++) { const c = (F.L * (i + 0.5)) / n; ho.push({ s0: c - w / 2, s1: c + w / 2, z0: z, z1: z + h }) }
    wall(clad, F, 0, F.L, z0, z1, D ? ho : [])
    for (const r of ho) { panel(win, F, r, D ? -0.14 : 0.06); if (D) reveal(trim, F, r, -0.14, 0) }
  }
  yard([-60.6, 6.2], [-45.1, 6.2], 0, WT, 5, [Z(85.4), Z(88.4)])
  yard([-40.1, -6.9], [-60.6, -6.9], 0, WT, 6, [Z(85.4), Z(88.4)])
  side(clad, [-60.6, -6.9], [-60.6, 6.2], 0, WT); side(clad, [-40.1, 7.5], [-40.1, -6.9], 0, WT)
  // roofs
  rect(x0 + 0.5, -10.9, yf + 0.5, -6.9, WR); rect(-40.1, -10.9, -6.9, 7.5, WR); rect(x0 + 0.5, -60.6, -6.9, 6.2, WR); rect(x0 + 0.5, -45.1, 6.2, 18.8, WR)
  {
    const outer: XY[] = [[-HX, 7.5], [-40.1, 7.5], [-40.1, -6.9], [-60.6, -6.9], [-60.6, 6.2], [-45.1, 6.2], [-45.1, 19.3], [x0, 19.3], [x0, yf], [-10.9, yf]]
    coping(trim, outer, WR, WT, 0.45, false)
  }
  // the low roof in the yard and behind the wing
  flat(clad, [[-60.6, -6.9], [-40.1, -6.9], [-40.1, 7.5], [-HX, 7.5], [-HX, 19.3], [-45.1, 19.3], [-45.1, 6.2], [-60.6, 6.2]], LOW)
  side(clad, [-HX, 19.3], [-45.1, 19.3], 0, LOW); side(clad, [-HX, HN], [-HX, 19.3], 0, LOW)
  // flat roof over the way to platforms 2 to 5, carried round the west end and the rear
  slab(trim, [[-77, -11.3], [x0, -11.3], [x0, 19.3], [-26, 19.3], [-26, 13.6], [-HX, 13.6], [-HX, HN], [-7.4, HN], [-7.4, 22.3], [-77, 22.3]], Z(87.75), Z(88.2))

  // ===== Terrace on columns, with its stair =====
  const TS = -17.3, tz0 = Z(82.95), up = Z(83.98)
  const deck: XY[] = [[x0, TS], [-30.5, TS], [-26.8, -20.2], [-24.4, -20.3], [-24.4, TS], [-13, TS], [-13, yf], [x0, yf]]
  slab(trim, deck, tz0, DECK, trim, [6])
  if (D) for (const [a, b] of [[deck[0], deck[1]], [deck[4], deck[5]]] as [XY, XY][]) { const F = face(a, b); box(trim, F, 0, F.L, tz0 - 0.18, tz0 + 0.42, -0.6, -0.18, 'tK') }
  // upstand
  const kerb = (a: XY, b: XY) => { const F = face(a, b); box(trim, F, 0, F.L, DECK, up, -0.22, 0, 'bK') }
  kerb(deck[0], deck[1]); kerb(deck[1], deck[2]); kerb(deck[2], deck[3]); kerb(deck[4], deck[5])
  for (let k = 0; k < 9; k++) drum(trim, -17.9 - 5.8 * k, -16.3, 0.36, 0, tz0, D ? 14 : 6)
  drum(trim, -25.6, -19.2, 0.36, 0, tz0, D ? 14 : 6)
  const rail = (a: XY, b: XY, z: number, z2 = z) => {
    const F = face(a, b), H = 1.1, d = -0.1, n = Math.max(1, Math.round(F.L / 2.9)), h = (s: number) => z + ((z2 - z) * s) / F.L
    bar(clad, F.P(0, h(0) + H, d), F.P(F.L, h(F.L) + H, d), D ? 0.1 : 0.16)
    if (D) { bar(clad, F.P(0, h(0) + 0.14, d), F.P(F.L, h(F.L) + 0.14, d), 0.06)
      const m = Math.max(2, Math.round(F.L / 0.42)); for (let i = 1; i < m; i++) { const s = (F.L * i) / m; box(clad, F, s - 0.02, s + 0.02, h(s) + 0.14, h(s) + H, d - 0.02, d + 0.02, 'tbK') } }
    for (let i = 0; i <= n; i++) { const s = Math.min(Math.max((F.L * i) / n, 0.12), F.L - 0.12); box(clad, F, s - 0.06, s + 0.06, h(s) - (D ? 0.5 : 0.1), h(s) + H, -0.16, 0.06, 'K') }
  }
  rail(deck[0], deck[1], up); rail(deck[1], deck[2], up); rail(deck[2], deck[3], up); rail(deck[4], deck[5], up)
  // stair: east from the bulge to a landing, then down to the forecourt
  const LZ = Z(81.6), n1 = D ? 13 : 5, n2 = D ? 13 : 5
  const flight = (a0: XY, b0: XY, a1: XY, b1: XY, zt: number, zb: number, n: number) => {
    const L = (p: XY, q: XY, t: number): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
    const zf = zt - (zt - zb) / (n + 1)
    poly(trim, [at(a0, zf), at(b0, zf), at(b0, zt), at(a0, zt)], [a1[0] - a0[0], a1[1] - a0[1], 0])
    for (let i = 0; i < n; i++) {
      const A = L(a0, a1, i / n), B = L(b0, b1, i / n), C = L(b0, b1, (i + 1) / n), E = L(a0, a1, (i + 1) / n), z = zt - ((zt - zb) * (i + 1)) / (n + 1)
      const zn = i + 1 < n ? zt - ((zt - zb) * (i + 2)) / (n + 1) : 0
      poly(trim, [at(A, z), at(B, z), at(C, z), at(E, z)], [0, 0, 1])
      const out: V3 = [a1[0] - a0[0], a1[1] - a0[1], 0]
      poly(trim, [at(E, zn), at(C, zn), at(C, z), at(E, z)], out)
      poly(trim, [at(A, 0), at(E, 0), at(E, z), at(A, z)], [A[0] - B[0], A[1] - B[1], 0]); poly(trim, [at(B, 0), at(C, 0), at(C, z), at(B, z)], [B[0] - A[0], B[1] - A[1], 0])
    }
  }
  const s1a: XY = [-24.4, -20.25], s1b: XY = [-24.4, -17.95], l0a: XY = [-20.7, -20.25], l0b: XY = [-20.7, -17.95], l1a: XY = [-19.4, -20.25], l1b: XY = [-18.3, -17.95], ea: XY = [-15.9, -22.3], eb: XY = [-14.5, -20.4]
  flight(s1a, s1b, l0a, l0b, DECK, LZ, n1)
  { const q: XY[] = [l0a, l1a, l1b, l0b]; flat(trim, q, LZ); side(trim, l0a, l1a, 0, LZ); side(trim, l1b, l0b, 0, LZ) }
  side(trim, s1b, s1a, 0, tz0)
  flight(l1a, l1b, ea, eb, LZ, ST, n2)
  for (const [a, b, c, d] of [[s1a, l0a, l1a, ea]] as XY[][]) { rail(a, b, DECK, LZ + 0.1); rail(b, c, LZ + 0.1); rail(c, d, LZ + 0.1, ST + 0.05) }
  rail(l0b, s1b, LZ + 0.1, DECK); rail(l1b, l0b, LZ + 0.1); rail(eb, l1b, ST + 0.05, LZ + 0.1)

  // ===== East wing: shops under a deep flat roof, one storey set back =====
  const EX = 74.7, gy = -15.3, ey = -7.6, FA = Z(83.62), FT = Z(84.15), ET = Z(88.9), ER = Z(88.35)
  const GF = face([HX, gy], [EX, gy])
  const NS = 16, sp = (GF.L - 1.9) / NS
  const shops: Rect[] = []
  for (let i = 0; i < NS; i++) shops.push({ s0: 1.7 + i * sp, s1: 1.7 + i * sp + sp - 0.42, z0: ST + 0.3, z1: Z(83.3) })
  wall(clad, GF, 0, GF.L, 0, FA, shops)
  shops.forEach((r: Rect, i: number) => {
    panel(win, GF, r, -0.2); reveal(clad, GF, r, -0.2, 0)
    if (!D) return
    const z = ST + 2.55, c = (r.s0 + r.s1) / 2
    box(clad, GF, r.s0, r.s1, z - 0.05, z + 0.05, -0.2, -0.04, 'lr'); box(clad, GF, c - 0.04, c + 0.04, r.z0, r.z1, -0.2, -0.07, 'tb')
    if (i % 5 === 0) for (const [s0, s1] of [[r.s0 + 0.12, r.s0 + 0.2], [c - 0.14, c - 0.06]] as [number, number][]) box(trim, GF, s0, s1, r.z0, z - 0.05, -0.2, 0.02, 'tb')
  })
  side(clad, [EX, gy], [EX, 3.2], 0, FA)
  slab(trim, [[HX, -16.1], [EX + 0.25, -16.1], [EX + 0.25, ey], [HX, ey]], FA, FT)
  if (D) { const F = face([13.1, -16.1], [EX + 0.25, -16.1]); box(trim, F, 0, F.L, FT - 0.02, FT + 0.12, -0.35, 0.06, 'K') }
  const EF = face([HX, ey], [EX + 0.1, ey]), er: [number, number] = [Z(84.85), Z(86.72)]
  const eb0 = 0.4, ew2: Rect[] = Array.from({ length: 19 }, (_: unknown, k: number): Rect => { const c = 1.35 + k * 3.31; return { s0: c - 0.52, s1: c + 0.52, z0: er[0], z1: er[1] - 0.05 } })
  const bnd: Rect = { s0: eb0, s1: EF.L - 0.6, z0: er[0] - 0.12, z1: er[1] }
  wall(clad, EF, 0, EF.L, FT, ET, [bnd]); reveal(clad, EF, bnd, -0.12, 0)
  wall(trim, EF, bnd.s0, bnd.s1, bnd.z0, bnd.z1, D ? ew2 : [], -0.12)
  for (const h of ew2) { panel(win, EF, h, D ? -0.22 : -0.06); if (D) reveal(trim, EF, h, -0.22, -0.12); if (D) box(clad, EF, h.s0, h.s0 + 0.09, h.z0, h.z1, -0.22, -0.14, 'ltb') }
  if (D) {
    for (let i = 0; i < 18; i++) for (const f of [0.18, 0.34, 0.5, 0.66, 0.82]) box(clad, EF, ew2[i].s1 + 0.05, ew2[i + 1].s0 - 0.05, er[0] + (er[1] - er[0]) * f - 0.045, er[0] + (er[1] - er[0]) * f + 0.045, -0.12, -0.05)
    joint(EF, 0, EF.L, [Z(87.6), Z(88.35)], Z(86.78), Z(88.7), 3.31 * 0.75)
  }
  box(trim, EF, 0, EF.L, ET - 0.16, ET + 0.06, 0, 0.1); lipBack(EF, ET)
  // outer walls of the east wing
  const e = EX + 0.1, EB = Z(88.35), EBR = Z(87.8)
  side(clad, [e, ey], [e, 3.2], FA, ET - 0.55); side(clad, [e, 3.2], [67.8, 3.2], FA, ET - 0.55); side(clad, [EX, 3.2], [67.8, 3.2], 0, FA); side(clad, [67.8, 3.2], [67.8, 5.2], 0, ET - 0.55); side(clad, [67.8, 5.2], [65.3, 5.2], 0, ET - 0.55)
  poly(clad, [[e, 3.2, FA], [EX, 3.2, FA], [EX, ey, FA], [e, ey, FA]], [0, 0, -1])
  side(clad, [65.3, 5.2], [65.3, 15.5], 0, ET); side(clad, [65.3, 15.5], [HX, 15.5], 0, ET)
  side(stone, [HX, 15.5], [HX, HN], 0, ET) // sliver beside the hall
  // roofs, split round the two yards
  rect(HX, 42.4, ey + 0.45, 1, ER); rect(42.4, 65.3, ey + 0.45, 0.3, ER); rect(23.3, 42.4, 1, 14.6, ER); rect(HX, 18, 6.3, 14.6, ER); rect(HX, 65.3, 14.6, 15.05, ER); rect(42.4, 64.9, 8.9, 14.6, ER)
  rect(65.3, e - 0.45, ey + 0.45, 2.75, EBR); rect(65.3, 67.35, 2.75, 4.75, EBR)
  poly(clad, [[65.3, ey, ER], [65.3, 5.2, ER], [65.3, 5.2, EBR], [65.3, ey, EBR]], [1, 0, 0])
  coping(trim, [[e, ey], [e, 3.2], [67.8, 3.2], [67.8, 5.2], [65.3, 5.2]], EBR, EB, 0.45, false)
  coping(trim, [[65.3, 5.2], [65.3, 15.5], [HX, 15.5]], ER, ET, 0.45, false)
  poly(trim, [[64.85, 5.2, ER], [65.3, 5.2, ER], [65.3, 5.2, ET], [64.85, 5.2, ET]], [0, -1, 0]); 
  poly(clad, [[65.3, 5.2, EB], [65.3, 5.2, ET], [65.3, 5.65, ET], [65.3, 5.65, EB]], [1, 0, 0])
  coping(trim, [[HX, ey], [e, ey]], EBR, ET, 0.45, false)
  poly(clad, [[e, ey, EB], [e, ey + 0.45, EB], [e, ey + 0.45, ET], [e, ey, ET]], [1, 0, 0])
  // yard beside the hall
  const EY = Z(84.05)
  flat(clad, [[HX, 1], [23.3, 1], [23.3, 14.6], [18, 14.6], [18, 6.3], [HX, 6.3]], EY)
  side(clad, [23.3, 1], [HX, 1], EY, ER); yard([23.3, 14.6], [23.3, 1], EY, ER, 3, [Z(85.6)]); side(clad, [18, 14.6], [23.3, 14.6], EY, ER); side(clad, [18, 6.3], [18, 14.6], EY, ER); side(clad, [HX, 6.3], [18, 6.3], EY, ER)
  // yard further east, with a lower block in it
  const BY = Z(83.6), BL = Z(86.9)
  rect(42.4, 56.6, 0.3, 8.9, BY); rect(56.6, 64, 0.3, 8.9, BL)
  side(clad, [56.6, 0.3], [42.4, 0.3], BY, ER); side(clad, [64, 0.3], [56.6, 0.3], BL, ER); yard([42.4, 8.9], [56.6, 8.9], BY, ER, 5, [Z(84.3), Z(86.6)], 1, 1.2); side(clad, [56.6, 8.9], [64, 8.9], BL, ER)
  yard([42.4, 0.3], [42.4, 8.9], BY, ER, 3, [Z(86.2)], 1, 1.2); side(clad, [56.6, 8.9], [56.6, 0.3], BY, BL); side(clad, [64, 8.9], [64, 0.3], BL, ER)
  rect(64, 65.3, 0.3, 8.9, ER)
  // upstands round the yards
  for (const [a, b] of [[[HX, 1], [23.3, 1]], [[42.4, 0.3], [64.9, 0.3]]] as [XY, XY][]) block(trim, a[0], b[0], a[1] - 0.45, a[1], ER, ER + 0.35, 'b')
  block(trim, 41.95, 42.4, 0.3, 15.05, ER, ER + 0.35, 'b')

  // ===== On the roofs =====
  const dome = (x: number, y: number, z: number, w = 0.9, h = 0.42) => block(trim, x - w / 2, x + w / 2, y - w / 2, y + w / 2, z, z + h, 'b')
  if (D) {
    for (const [x, s] of [[-66.8, -16.9], [-64.3, -14.9], [-57, -14.8], [-50.3, -14.9], [-47.8, -16.7], [-64.3, -10.3], [-57, -10.2], [-50.4, -10.2], [-48.3, -7.6], [-64.2, -3.6], [-64.2, 2.6], [-64, 9.9], [-57.1, 9.9], [-50.7, 9.9], [-44.2, 9.9], [-37.6, 9.9], [-31, 9.9], [-24.3, 9.9], [-18, 9.9], [-66.7, 11.8], [-38, -5.5], [-38, 1], [-38, 6.3], [-30, -5.4], [-30, -3.3], [-22.7, -3.3], [-14.7, -3.3]]) dome(x, -s, WR)
    for (const [x, s] of [[20, 4.1], [27.5, 4.1], [34.9, 4.1], [42.2, 4.1], [49.7, 4.1], [57.2, 4.1], [40.1, 2.8], [26.9, -11.3], [33.3, -11.4], [40.1, -11.3], [26.7, -6.2], [31.1, -6.5], [39.9, -4.4], [26.8, -1.7], [45.4, -11.4], [50.9, -11.4], [56.6, -11.4], [62.2, -11.3], [51.2, -13.6], [15.6, -11]]) dome(x, -s, ER)
    for (const [x, s] of [[68.2, -0.9], [72, -0.9], [72, 4]]) dome(x, -s, EBR)
    for (const [x, s] of [[14.8, 13.4], [20.8, 13.4], [28.3, 13.4], [35.7, 13.4], [43, 13.4], [50.5, 13.4], [57.8, 13.4], [65.3, 13.4], [72.4, 13.4], [72.4, 9.2]]) dome(x, -s, FT)
    for (const [x, y] of [[0, 12], [7.6, 12], [7.6, 5.2], [7.6, -1], [7.6, -7.5], [-7.3, -14.6], [0, -14.7], [7.4, -14.8], [-7.3, 12]]) { const z = wz(x, y)[2]; block(trim, x - 0.45, x + 0.45, y - 0.45, y + 0.45, z - 0.12, z + 0.36, 'b') }
    for (const y of [4.5, 2, -2.2, -4.2]) dome(-34.9, y, WR, 0.8, 1.2)
  }
  block(trim, -18, -12.6, -5.1, -3.4, WR, WR + 1.1, 'b'); block(trim, 26.7, 28.7, 2.6, 4.9, ER, ER + 1.5, 'b')
  return P
}

const lit = (p: V3) => (p[2] > Z(92.2) && p[1] < -17.9 ? 1 : Math.abs(p[0]) < 0.6 && p[1] < -18.7 && p[2] > 7.6 && p[2] < 8.8 ? 0.8 : 0)
export function specs(D: boolean): { part: Part; material: MaterialSpec }[] {
  const P = build(D)
  return [
    { part: P.clad, material: finish('station-cladding', 0x878b91) },
    { part: P.trim, material: { ...finish('station-white', 0xe6e4df), floodlight: lit } },
    { part: P.stone, material: finish('station-limestone', 0xd3ccc0) },
    { part: P.win, material: PALETTE.window },
    { part: P.red, material: finish('neon-db-red', 0xd0383a) },
    { part: P.green, material: finish('neon-s-green', 0x43914f) },
  ]
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const file = `models/dortmund-hauptbahnhof${D ? '.detail' : ''}.glb`, s = specs(D)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-hauptbahnhof', s, { license: 'CC0-1.0' }))
    console.log(file, s.reduce((n: number, p: { part: Part }) => n + p.part.triangles, 0), 'triangles', s.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
