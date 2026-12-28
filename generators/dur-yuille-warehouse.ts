/**
 * Yuille Warehouse, the northern of the two tobacco warehouses of Brightleaf
 * Square, 905 West Main Street, Durham, North Carolina, 1904. Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-yuille-warehouse.ts
 *
 * Writes the low model and, from the same massing, the detail model. The two
 * warehouses were built to one design, so dur-watts-warehouse.ts builds its
 * model with `warehouse` below.
 *
 * TWO MODELS: the warehouses stand 17 m apart across a courtyard and never
 *   touch, so each is a model. The arched BRIGHTLEAF SQUARE sign over the
 *   courtyard's entrance goes with this one, which carries the other name signs.
 * IDENTITY: OSM way/30284476. The Historic American Engineering Record puts the
 *   Watts Warehouse at Gregson and West Peabody Streets, so the one on West
 *   Main Street is Yuille. (The nomination swaps the two streets.)
 *
 * Frame: x towards South Gregson Street (128 degrees), y towards West Main
 * Street (38 degrees), z up; placement bearing 38.24. z = 0 is the lowest ground,
 * at the corner of Main and Gregson.
 *
 * MEASURED DRAWINGS: HAER NC-5, "Liggett & Myers Tobacco Company, Watts Tobacco
 *   Warehouse", two sheets, Michelle Lewis and Patti Stammer, 1977, Library of
 *   Congress, public domain, https://www.loc.gov/pictures/item/nc0024/
 *   From them come, to +/- 0.05 m: length 91.4 (300 ft), depth 35.7 (117 ft 8
 *   in), the bays, every storey, window, door and corbel, the parapets' seven
 *   steps, the 72 chimneys, and the 9 in drop from each unit to the next. The
 *   top chimneys reach 13.9 above the plinth (44 ft 3 in above the floor). The
 *   NC OneMap aerial gives the same length; the OSM outline is 1 m short.
 * PUBLISHED: National Register nomination DH0087 (C. R. Brown, 1984),
 *   https://files.nc.gov/ncdcr/nr/DH0087.pdf: four units of five bays, seven
 *   bays wide, 72 identical chimneys, and the 1980-81 conversion.
 * ARCHITECTS: the same nomination, item 8: W. J. Hicks (first plan) and Albert
 *   F. Hunt (Huntt) of Richmond (refinement). It queries S. L. Leary for the
 *   brickwork, so Leary is not credited.
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *  1 Watts_and_Yuille_Warehouses.jpg, Mx. Granger, CC0 (north-east corner)
 *  2 Brightleaf_Square,_Brightleaf,_Durham,_NC_(49140240796).jpg, Warren LeMay, CC0 (Gregson Street, letters)
 *  3 STRT014_Brightleaf_Square_DiscoverDurham.jpg, Discover Durham, CC BY 4.0 (north-east corner)
 *  4 Brightleaf_Square_-_panoramio.jpg, dreid1987, CC BY 3.0 (Main Street)
 *  5 Brightleaf_Square_-_panoramio_(1).jpg, dreid1987, CC BY 3.0 (gate, letters)
 *  6 Brightleaf_Square_courtyard.jpg, Mx. Granger, CC0 (south-east corner, gate)
 *  7 Brightleaf_Square,_Brightleaf,_Durham,_NC_(49139741803).jpg and
 *    (49140431257).jpg, Warren LeMay, CC0 (courtyard front, lanterns, chimneys)
 *  8 STRT011_Brightleaf_Square_DiscoverDurham.jpg, Discover Durham, CC BY 4.0 (gate)
 *  Aerial: NC OneMap, https://services.nconemap.gov, "free and unrestricted use".
 *
 * SIGNS: the two white BRIGHTLEAF SQUARE signs at the corner are traced from photo
 *   2, the gate's gold letters from photo 5. This goes beyond STYLE.md, "Famous
 *   signs", as the user asked for real lettering. All are drawn flat.
 * ESTIMATED: the plinth's height over the ground, from photos 2 and 6 (1.4 m at
 *   the Gregson end); the gate's size (7.4 x 0.7 m, 3.2 m clear at its ends, +/-
 *   10%), from people in photo 5; the courtyard terrace and the Main Street
 *   docks, from photos and the aerial; roof plant heights.
 * TERRAIN: at the west end the ground of the z13 terrain lies up to 0.2 m over the
 *   sunk bays' sills (0.3 m on the twin); the drawings show it just below them.
 * NOT SHOWN BY ANY PHOTO: the west end, drawn blind as the drawings have it.
 * LEFT OUT: tenants' signs and banners, the glazed shop entrances, planting and
 *   lamp posts in the courtyard, the cornerstone (too small to read).
 */
import { Kit, Wall, ledge, type XY } from './dur-hill-building'
import { triangulate } from './chi-aon-center'
import { finish, PALETTE } from './palette'
import type { Part, V3 } from './mesh'

/** Outlines in metres: loops counter-clockwise, holes clockwise. */
export type Loops = XY[][]
export const loops = (text: string): Loops => text.split('|').map((l) => l.split(' ').map((p) => p.split(',').map((v) => Number(v) / 200) as XY))
/** The white name sign, traced from photo 2; u = 2.65 is the bay's centre, v = 0 is 4.85 above the plinth. */
const NAME = {
  bold: loops('31,492 19,487 35,481 33,353 15,345 120,349 136,367 139,391 125,411 100,421 127,444 123,476 101,491|67,465 71,487 99,479 91,425 69,423|68,379 69,416 103,408 104,367 96,351 69,349|155,457 141,455 149,448 151,357 136,344 181,343 173,349 177,396 208,344 235,343 196,399 213,415 213,443 193,457|197,424 188,403 173,403 173,452 192,449|233,300 208,287 201,260 215,236 248,216 249,199 236,187 219,189 203,227 201,181 241,180 265,203 263,236 228,259 221,277 235,291 247,289 268,256 267,296|251,460 256,359 243,347 291,345 279,360 281,457|348,299 315,287 295,259 296,220 320,189 297,161 275,159 256,168 275,144 303,140 325,149 351,185 383,196 405,227 407,253 395,277 377,292|384,461 379,452 331,459 303,443 291,392 309,357 332,347 357,347 379,359 393,349 399,400 355,396 364,388 360,355 335,353 323,367 323,441 335,452 357,451 377,425 387,427|328,259 329,279 343,292 361,292 375,279 376,243 344,236 331,212|376,220 369,200 353,193 369,233 376,236|409,461 419,449 419,360 404,348 461,349 445,360 445,403 481,400 481,363 469,348 516,348 505,363 509,460 469,461 480,451 480,411 447,409 445,452 455,461|508,299 497,297 507,285 507,211 484,193 469,196 456,215 455,287 465,297 419,295 428,284 429,212 449,189 487,185 512,204 515,284 531,297|593,464 520,460 517,427 537,453 553,451 555,364 539,348 592,351 579,360 577,453 599,453 616,431 612,463|572,301 547,272 555,261 521,185 556,187 541,199 547,217 575,216 579,196 571,185 615,188|551,224 560,252 569,224|663,297 616,295 625,285 628,184 669,184 656,195 656,233 664,235 703,155 733,139 764,145 780,172 757,159 724,171 697,221 675,236 699,253 701,277 683,297|627,464 629,363 620,351 708,352 715,395 693,360 657,361 655,452 667,463|681,259 672,241 656,243 656,291 676,285|764,467 717,464 733,451 729,355 809,352 816,392 797,363 760,363 761,405 793,387 793,437 761,416 749,432 760,435 760,457 781,460 809,441 799,467|735,300 743,291 743,193 732,187 821,187 829,227 805,195 772,195 772,240 787,239 796,220 801,225 801,269 773,247 772,291 804,289 823,269 815,296|868,473 845,443 853,429 827,353 856,355 843,367 847,387 869,389 883,369 872,355 916,357|851,395 860,423 869,395|933,472 936,357 980,356 971,364 969,408 987,405 999,389 999,441 985,423 971,419 969,461 983,468 1001,460 1015,440 1020,448 1008,471'),
  fine: loops('31,492 19,491 19,487 32,487 35,481 33,353 29,349 16,349 15,345 104,344 120,349 136,367 139,391 125,411 113,417 100,419 100,421 115,428 127,444 129,460 123,476 113,485 101,491|67,465 71,487 89,487 99,479 99,440 91,425 69,423 69,464|68,379 69,416 95,415 103,408 104,367 96,351 69,349|155,457 141,455 149,448 151,357 144,348 136,344 181,343 181,347 173,349 172,395 177,396 208,344 235,343 236,348 228,352 208,389 196,399 213,415 216,425 213,443 193,457|197,424 195,411 188,403 173,403 173,452 192,449|233,300 216,295 208,287 201,260 215,236 248,216 249,199 236,187 219,189 209,204 208,225 203,227 201,181 211,185 219,179 241,180 252,185 265,203 267,225 263,236 249,249 228,259 221,268 221,277 227,287 235,291 247,289 255,283 263,259 268,256 267,296 259,299 255,292 243,300|251,460 247,456 256,451 256,359 243,347 291,345 292,348 284,351 279,360 281,457|348,299 332,296 315,287 303,275 295,259 296,220 304,207 320,193 320,189 315,176 297,161 275,159 256,168 259,157 275,144 285,140 303,140 325,149 336,159 351,185 363,187 383,196 397,211 405,227 407,253 395,277 377,292|384,461 379,452 369,452 356,459 331,459 303,443 292,420 291,392 299,371 309,357 332,347 357,347 379,359 388,348 393,349 392,388 400,396 399,400 355,396 364,388 364,357 360,355 335,353 323,367 320,427 323,441 335,452 357,451 375,437 377,425 387,427 387,459|328,259 329,279 343,292 361,292 375,279 376,243 356,241 344,236 336,228 331,212 327,213|376,220 369,200 353,193 352,197 369,233 376,236|409,461 408,457 413,457 419,449 419,360 412,353 405,353 404,348 461,349 448,355 445,360 445,403 479,403 481,400 481,363 479,356 468,351 469,348 516,348 517,352 509,355 505,363 504,452 509,460 469,461 468,459 480,451 480,411 447,409 445,452 455,457 455,461 437,457 432,461|508,299 497,297 497,292 504,291 507,285 507,211 496,197 484,193 469,196 456,215 455,287 465,297 419,295 419,291 428,284 429,212 437,199 449,189 459,185 487,185 499,189 512,204 515,284 521,291 529,291 531,297|593,464 520,460 517,427 523,429 527,443 537,453 549,456 553,451 555,364 551,355 540,353 539,348 592,351 591,355 584,355 579,360 577,453 580,456 599,453 608,444 611,432 616,431 612,463|572,301 559,281 547,272 555,267 555,261 533,199 520,189 521,185 556,187 555,192 545,193 541,199 547,217 575,216 579,196 569,189 571,185 615,188 615,195 605,208 588,252|551,224 556,249 560,252 569,224|663,297 616,295 617,289 625,285 628,184 669,184 668,189 661,189 656,195 656,233 664,235 672,227 685,180 703,155 723,141 733,139 748,139 764,145 775,156 780,172 777,173 771,164 757,159 737,160 724,171 697,221 675,236 689,243 699,253 701,277 697,285 683,297|627,464 624,460 629,456 629,363 620,355 620,351 708,352 715,395 711,393 711,384 704,369 693,360 665,356 657,361 655,367 655,452 667,463|681,259 672,241 656,243 656,291 669,291 676,285 681,275|764,467 717,464 719,459 728,459 733,451 733,363 729,355 809,352 813,357 816,392 812,389 808,373 797,363 783,357 760,363 761,405 776,401 788,385 793,387 793,437 787,436 785,429 776,420 761,416 760,425 752,427 749,432 751,437 760,435 760,457 781,460 799,451 805,440 809,441 799,467|735,300 732,297 743,291 743,193 733,191 732,187 821,187 829,227 823,225 820,209 805,195 793,191 772,195 772,240 787,239 796,220 801,225 801,269 795,268 795,260 787,251 773,247 772,291 793,293 804,289 812,283 816,272 823,269 824,275 815,296 812,299|868,473 859,456 845,443 845,439 853,436 853,429 835,364 825,357 827,353 856,355 856,359 847,360 843,367 847,387 869,389 875,388 883,369 883,361 873,359 872,355 916,357 871,459 871,473|851,395 856,423 860,423 869,395|933,472 928,468 939,465 939,365 936,357 980,356 979,361 971,364 969,408 977,409 987,405 992,399 992,389 999,389 999,441 993,441 992,432 985,423 971,419 969,461 983,468 1001,460 1011,451 1015,440 1021,440 1020,448 1008,471'),
}
/** The gate's letters, traced from photo 5 with the arch taken out; u = 3.45 is the board's centre. */
const GATE = loops('23,78 17,75 26,63 29,53 27,49 18,49 20,15 51,14 77,18 84,27 81,43 74,47 82,58 80,70 67,78|64,58 60,54 38,53 36,64 59,65 63,63|67,32 61,27 38,26 36,41 42,43 63,41 67,37|111,81 103,80 104,16 124,16 124,40 135,40 148,17 168,16 155,37 155,40 169,52 170,65 167,73 154,80|124,59 123,64 126,67 144,67 151,62 147,54 125,53|204,82 192,80 194,17 214,19 214,81|263,82 249,78 238,69 232,52 237,32 247,23 264,17 282,17 307,24 310,27 309,54 271,54 272,41 289,40 289,34 286,32 269,31 253,40 251,55 259,67 276,69 295,63 301,74 300,77 287,81|329,84 326,82 328,20 348,20 347,44 350,46 375,45 375,21 378,19 395,21 396,83 375,83 375,61 349,60 346,64 348,82|415,86 412,83 414,69 431,72 437,68 436,21 456,21 456,68 479,69 480,86|497,85 497,23 561,21 560,39 518,37 517,85|637,88 578,85 579,23 624,21 640,23 639,40 599,38 601,49 625,49 625,63 600,62 599,71 638,72|677,87 655,24 672,23 678,36 689,38 704,36 708,23 727,24 727,30 705,86|682,48 688,70 691,71 700,48|810,90 807,87 747,86 750,23 770,24 769,45 775,49 799,49 798,65 794,62 770,62 769,71 798,74 810,72|885,87 871,82 866,77 865,60 871,54 876,56 898,48 911,47 912,41 901,36 890,36 875,41 870,47 862,27 897,22 915,24 923,28 930,38 928,54 915,62 883,66 882,71 891,76 899,76 901,73 909,74 921,70 927,83 908,87|977,86 961,83 948,73 943,61 944,43 954,29 965,22 995,20 1002,9 1007,10 1013,17 1007,24 1007,29 1013,35 1018,51 1015,67 1005,79 997,83|963,49 963,61 974,71 988,70 998,60 999,49 995,41 984,47 974,46 984,36 983,33 969,37|1038,85 1036,82 1039,41 1043,31 1049,29 1051,24 1065,19 1094,24 1105,40 1105,83 1083,83 1084,40 1080,36 1067,35 1060,40 1058,47 1059,83|1147,82 1126,19 1143,20 1151,34 1169,34 1175,30 1179,20 1197,19 1198,23 1176,72 1175,81|1152,43 1158,65 1161,66 1169,43|1217,81 1218,18 1238,18 1238,39 1244,42 1250,39 1262,22 1262,17 1283,18 1269,38 1284,54 1284,66 1278,76 1262,81|1264,58 1260,54 1239,54 1238,65 1260,68 1263,66|1361,81 1302,78 1304,15 1364,15 1363,32 1359,29 1350,29 1325,30 1323,33 1325,40 1349,41 1348,57 1324,55 1323,62 1330,65 1353,63 1355,66 1362,62')

export type Side = 'south' | 'east' | 'north' | 'west'
export type Options = {
  /** The plinth line of the unit nearest Gregson Street, above the lowest ground. */
  plinth: number
  /** The side that faces the courtyard; the other long side is on a street. */
  court: Side
  /** Bays of the Gregson Street end that have shop windows, counted from the south. */
  shops: number[]
  /** Units, counted from the west, with a dock and a red awning at the street door. */
  docks: number[]
  awnings: number[]
  /** Slanting red awnings over the shop windows. */
  shades?: boolean
  /** Air handlers on the roof: x, y, length, width. */
  plant: [number, number, number, number][]
  /** Ventilators along the ridge. */
  vents: number[]
}

export const X0 = -46.1, X1 = 45.3, HY = 17.85, UNIT = (X1 - X0) / 4, BAY = UNIT / 5, END = 4.957
/** Heights above a unit's plinth line. */
const SILL = 0.18, STRING = 4.46, UPPER = 8.25, EAVE = 9, RIDGE = 9.9, SUNK = 0.16, T = 0.62
/** The pavement on Main Street at each unit's door, from the terrain grid. */
const GRADE = [1.6, 1.15, 0.8, 0.5]
const STEPS = [10.33, 11.05, 11.64, 12.36, 11.64, 11.05, 10.33]

export const swatches = (fine: boolean) => ({
  brick: finish('red-brick', 0xbd7760),
  window: PALETTE.window,
  roof: finish('white-roof', 0xe9e7e1),
  black: finish('black-metal', 0x4a4d52, 0.6),
  red: finish('red-awning', 0xa8434c),
  gold: finish('sign-gold', 0xe0b94f),
  ...(fine ? {
    shade: finish('shadowed-brick', 0x8c5546),
    stone: finish('concrete', 0xb9b4aa),
    lantern: finish('neon-lantern', 0xffe2ae),
  } : {}),
})

/** Traced outlines, holes joined to the letter round them, as one flat face. */
export function ink(part: Part, loops: Loops, at: (u: number, v: number) => V3) {
  const area = (p: XY[]) => p.reduce((n, q, i) => { const o = p[(i + p.length - 1) % p.length]; return n + o[0] * q[1] - q[0] * o[1] }, 0) / 2
  const has = (p: XY[], [x, y]: XY) => p.reduce((c, a, i) => { const b = p[(i + 1) % p.length]; return (a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0] ? !c : c }, false)
  const holes = loops.filter((l) => area(l) < 0)
  for (const outer of loops.filter((l) => area(l) > 0)) {
    let ring = outer.slice()
    for (const h of holes.filter((q) => has(outer, q[0])).sort((a, b) => Math.max(...b.map((p) => p[0])) - Math.max(...a.map((p) => p[0])))) {
      // Bridge from the hole's rightmost corner to the nearest corner it can see.
      const j = h.reduce((m, p, i) => (p[0] > h[m][0] ? i : m), 0), p = h[j]
      const cross = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      const clear = (q: XY) => [...ring.map((a, i) => [a, ring[(i + 1) % ring.length]]), ...h.map((a, i) => [a, h[(i + 1) % h.length]])].every(([a, b]) => a === q || b === q || a === p || b === p || cross(p, q, a) * cross(p, q, b) >= 0 || cross(a, b, p) * cross(a, b, q) >= 0)
      const near = ring.map((q, i) => [Math.hypot(q[0] - p[0], q[1] - p[1]), i]).sort((a, b) => a[0] - b[0]).find(([, i]) => clear(ring[i]))![1]
      ring = [...ring.slice(0, near + 1), ...h.slice(j), ...h.slice(0, j + 1), ...ring.slice(near)]
    }
    for (const t of triangulate(ring)) { const [a, b, c] = t.map((i) => at(...ring[i])); part.tri(a, b, c) }
  }
}

/** An opening with a segmental head: crown at z1, rising r over its springing. */
export function opening(w: Wall, m: string, s: number, hw: number, z0: number, z1: number, d: number, r: number, n: number) {
  const p: XY[] = [[s - hw, z0], [s + hw, z0]]
  if (n) for (let i = 0; i <= n; i++) { const u = 1 - (2 * i) / n; p.push([s + hw * u, z1 - r * u * u]) } else p.push([s + hw, z1], [s - hw, z1])
  for (let i = 1; i < p.length - 1; i++) w.k.parts[m].tri(w.p(...p[0], d), w.p(...p[i], d), w.p(...p[i + 1], d))
}

/** A brick chimney with its flared, corbelled cap; `turn` sets it across the roof. */
function chimney(k: Kit, x: number, y: number, z: number, turn: boolean) {
  const ring = (o: number, h: number): V3[] => { const [a, b] = turn ? [0.33 + o, 0.52 + o] : [0.52 + o, 0.33 + o]; return [[x - a, y - b, z + h], [x + a, y - b, z + h], [x + a, y + b, z + h], [x - a, y + b, z + h]] }
  const prof = k.detail ? [[0, 0], [0, 0.95], [0.17, 1.04], [0.17, 1.24], [-0.04, 1.57]] : [[0, 0], [0, 0.95], [0.18, 1.12], [-0.04, 1.57]]
  const rings = prof.map(([o, h]) => ring(o, h))
  k.parts.brick.loft(rings); k.parts.brick.cap(rings.at(-1)!, true)
  if (!k.detail) return
  // Two pointed slots in each broad face.
  const [a, b] = turn ? [[y - 0.52, y + 0.52], x] as const : [[x - 0.52, x + 0.52], y] as const
  const walls = turn ? [new Wall(k, [b + 0.33, a[0]], [b + 0.33, a[1]]), new Wall(k, [b - 0.33, a[1]], [b - 0.33, a[0]])] : [new Wall(k, [a[0], b - 0.33], [a[1], b - 0.33]), new Wall(k, [a[1], b + 0.33], [a[0], b + 0.33])]
  for (const w of walls) for (const s of [0.32, 0.72]) {
    w.rect('shade', s - 0.1, s + 0.1, z + 0.28, z + 0.72, 0.02)
    k.parts.shade.tri(w.p(s - 0.1, z + 0.72, 0.02), w.p(s + 0.1, z + 0.72, 0.02), w.p(s, z + 0.88, 0.02))
  }
}

/** Corbelled teeth hanging in the head of a sunk bay. */
function teeth(w: Wall, a: number, b: number, z: number) {
  const n = 5, g = (b - a) / n
  w.rect('shade', a, b, z - 0.2, z, -SUNK + 0.015)
  for (let i = 0; i < n; i++) {
    const s = a + (i + 0.22) * g, e = a + (i + 0.78) * g
    w.rect('brick', s, e, z - 0.2, z); w.level('brick', s, e, z - 0.2, -SUNK, 0, false)
    w.cross('brick', s, z - 0.2, z, -SUNK, 0, false); w.cross('brick', e, z - 0.2, z, -SUNK, 0, true)
  }
}

/**
 * The wall's foot, cut at every bay's edges. The map tells a flat base from one
 * built down a slope by the lowest corners it finds along the walls, so these
 * have to be at z = 0, not only at the bays' sills, which step with the street.
 */
function foot(w: Wall, s0: number, s1: number, top: number, bays: { a: number; b: number }[]) {
  const cuts = [s0, ...bays.flatMap(({ a, b }) => [a, b]), s1]
  for (let i = 0; i + 1 < cuts.length; i++) w.rect('brick', cuts[i], cuts[i + 1], 0, top)
}

export function warehouse(fine: boolean, o: Options) {
  const k = new Kit(swatches(fine), 'brick', fine)
  const base = [3, 2, 1, 0].map((i) => o.plinth + 0.23 * i)
  const box = (x0: number, x1: number, y0: number, y1: number, a: number, b: number, m: string, top = m, under = false) => k.box([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], a, b, m, top, under)
  const long = { south: k.wall([X0, -HY], [X1, -HY]), north: k.wall([X1, HY], [X0, HY]) }

  // ---- The long fronts: four units of five bays
  for (const side of ['south', 'north'] as const) {
    const w = long[side], court = side === o.court
    for (let i = 0; i < 4; i++) {
      const z = base[i], s0 = side === 'south' ? i * UNIT : (3 - i) * UNIT
      const at = (j: number) => s0 + (j + 0.5) * BAY, hw = (j: number) => [j ? 0.54 : 0.46, j < 4 ? 0.54 : 0.46]
      const holes = Array.from({ length: 5 }, (_, j) => {
        const [l, r] = hw(j), a = s0 + j * BAY + l, b = s0 + (j + 1) * BAY - r
        return { a, b, rows: fine ? [[SILL, STRING - 0.16], [STRING, UPPER]] : [[SILL, UPPER]] }
      })
      foot(w, s0, s0 + UNIT, z + SILL, holes)
      w.face(s0, s0 + UNIT, z + SILL, z + EAVE, holes.flatMap(({ a, b, rows }) => rows.map(([lo, hi]) => ({ s: (a + b) / 2, w: b - a, z0: z + lo, z1: z + hi, depth: SUNK, sheet: 'brick' }))))
      holes.forEach(({ a, b }, j) => {
        const s = at(j), d = -SUNK + 0.03
        if (!fine) { w.rect('brick', a, b, z + STRING - 0.2, z + STRING, 0); w.level('brick', a, b, z + STRING - 0.2, -SUNK, 0, false) }
        for (const c of j === 2 ? [-0.745, 0.745] : [0]) {
          const h = j === 2 ? 0.44 : 0.5
          if (fine) { opening(w, 'black', s + c, h, z + 5.34, z + 7.27, d, 0.15, 4); w.block('brick', s + c - h - 0.08, s + c + h + 0.08, z + 5.13, z + 5.34, -SUNK, -0.02) }
          opening(w, 'window', s + c, h - (fine ? 0.09 : 0), z + (fine ? 5.43 : 5.34), z + (fine ? 7.18 : 7.27), d + 0.025, 0.12, fine ? 4 : 0)
          if (fine) w.rect('black', s + c - h + 0.09, s + c + h - 0.09, z + 5.95, z + 6.03, d + 0.04)
        }
        if (j !== 2) {
          if (fine) { opening(w, 'black', s, 0.5, z + 1.23, z + 3.42, d, 0.15, 4); w.block('brick', s - 0.58, s + 0.58, z + 1.02, z + 1.23, -SUNK, -0.02) }
          opening(w, 'window', s, fine ? 0.41 : 0.5, z + (fine ? 1.32 : 1.23), z + (fine ? 3.33 : 3.42), d + 0.025, 0.12, fine ? 4 : 0)
          // The iron-clad shutters stand open on the street side, away from the door.
          if (!court) { const q = s + (j < 2 ? -1.06 : 1.06); if (fine) w.block('black', q - 0.5, q + 0.5, z + 1.2, z + 3.4, -SUNK, -0.04, true); else w.rect('black', q - 0.5, q + 0.5, z + 1.2, z + 3.4, -SUNK + 0.05) }
        } else {
          opening(w, 'black', s, 1.2, z, z + 3.3, d, 0.36, fine ? 6 : 2)
          if (fine) {
            opening(w, 'window', s, 1.08, z + 2.3, z + 3.2, d + 0.025, 0.32, 6)
            for (const c of [-0.56, 0.56]) w.rect('window', s + c - 0.44, s + c + 0.44, z + 0.25, z + 2.15, d + 0.025)
          } else w.rect('window', s - 1, s + 1, z + 0.2, z + 2.9, d + 0.03)
        }
        if (fine) {
          teeth(w, a, b, z + UPPER); w.rect('shade', a, b, z + STRING - 0.24, z + STRING - 0.16, -SUNK + 0.015)
          for (const v of [1.21, 5.3]) if (j) w.rect('shade', s0 + j * BAY - 0.2, s0 + j * BAY + 0.2, z + v, z + v + 0.92, 0.015)
        }
      })
      if (fine) {
        ledge(k, [new Wall(k, w.p(s0 + 0.35, 0).slice(0, 2) as XY, w.p(s0 + UNIT - 0.35, 0).slice(0, 2) as XY)], 0, [[0, z + 8.55], [0.12, z + 8.62], [0.12, z + EAVE - 0.05]])
        for (const j of [1, 4]) w.block('black', s0 + j * BAY + 0.3, s0 + j * BAY + 0.42, z + SILL, z + EAVE, 0, 0.12)
      }
      // The gutter, and the white roof behind it.
      w.block('black', s0 + 0.31, s0 + UNIT - 0.31, z + EAVE - 0.05, z + EAVE + 0.12, 0, 0.32, true)
    }
  }
  const { roof } = k.parts
  for (let i = 0; i < 4; i++) {
    const a = X0 + i * UNIT, b = a + UNIT, z = base[i]
    roof.quad([a, -HY, z + EAVE + 0.12], [b, -HY, z + EAVE + 0.12], [b, 0, z + RIDGE], [a, 0, z + RIDGE])
    roof.quad([b, HY, z + EAVE + 0.12], [a, HY, z + EAVE + 0.12], [a, 0, z + RIDGE], [b, 0, z + RIDGE])
    for (let j = 1; j < 5; j++) for (const y of [-1, 1]) chimney(k, a + j * BAY, y * (HY - 0.75), z + EAVE + 0.05, false)
  }

  // ---- The ends: seven bays, blind but for the shop windows
  for (const [w, z, shops] of [[k.wall([X1, -HY], [X1, HY]), base[3], o.shops], [k.wall([X0, HY], [X0, -HY]), base[0], []]] as [Wall, number, number[]][]) {
    const line = (j: number) => 0.5 + j * END
    const bays = Array.from({ length: 7 }, (_, j) => ({ a: line(j) + 0.5, b: line(j + 1) - 0.5 }))
    foot(w, 0, w.L, z + SILL, bays)
    w.face(0, w.L, z + SILL, z + EAVE, bays.flatMap(({ a, b }) => (fine ? [[SILL, STRING - 0.16], [STRING, UPPER]] : [[SILL, UPPER]]).map(([lo, hi]) => ({ s: (a + b) / 2, w: b - a, z0: z + lo, z1: z + hi, depth: SUNK, sheet: 'brick' }))))
    bays.forEach(({ a, b }, j) => {
      const s = (a + b) / 2, d = -SUNK + 0.03
      if (fine) { teeth(w, a, b, z + UPPER); w.rect('shade', a, b, z + STRING - 0.24, z + STRING - 0.16, -SUNK + 0.015) }
      else { w.rect('brick', a, b, z + STRING - 0.2, z + STRING, 0); w.level('brick', a, b, z + STRING - 0.2, -SUNK, 0, false) }
      if (!shops.includes(j)) return
      w.rect('black', s - 1.55, s + 1.55, z + 0.35, z + 3.87, d)
      w.rect('window', s - 1.45, s + 1.45, z + 0.45, z + 2.72, d + 0.03); w.rect('window', s - 1.45, s + 1.45, z + 3.12, z + 3.77, d + 0.03)
      if (fine) {
        w.rect('black', s - 0.05, s + 0.05, z + 0.45, z + 2.72, d + 0.045)
        for (const c of [-0.72, 0, 0.72]) w.rect('black', s + c - 0.035, s + c + 0.035, z + 3.12, z + 3.77, d + 0.045)
      }
      if (o.shades) shade(w, s, z)
    })
    if (fine) {
      for (let j = 0; j < 8; j++) for (const v of [1.21, 5.3]) w.rect('shade', line(j) - 0.2, line(j) + 0.2, z + v, z + v + 0.92, 0.015)
      w.rect('shade', 0, w.L, z + 8.47, z + 8.55, 0.01)
      ledge(k, [w], 0, [[0, z + 8.55], [0.12, z + 8.62], [0.12, z + 8.85], [0, z + 8.92]])
    }
  }
  function shade(w: Wall, s: number, z: number) {
    const p = k.parts.red, [a, b] = [s - 1.75, s + 1.75], q = (u: number, v: number, d: number) => w.p(u, z + v, d)
    p.quad(q(a, 2.95, 1.1), q(b, 2.95, 1.1), q(b, 4.1, 0), q(a, 4.1, 0)); p.quad(q(b, 2.95, 1.1), q(a, 2.95, 1.1), q(a, 4.1, -0.02), q(b, 4.1, -0.02))
    p.tri(q(a, 2.95, 0), q(a, 2.95, 1.1), q(a, 4.1, 0)); p.tri(q(b, 2.95, 1.1), q(b, 2.95, 0), q(b, 4.1, 0))
  }

  // ---- The five fire walls: seven steps, corbelled ends, eight chimneys each
  const edge = (j: number) => (j <= 3 ? -HY + 0.5 + j * END - 0.6 : HY - 0.5 - (7 - j) * END + 0.6)
  for (let i = 0; i < 5; i++) {
    const z = base[Math.min(i, 3)], x = X0 + i * UNIT, x0 = i === 0 ? X0 : i === 4 ? X1 - T : x - T / 2, x1 = x0 + T, foot = z + EAVE - 0.35
    const east = new Wall(k, [x1, 0], [x1, 1]), west = new Wall(k, [x0, 0], [x0, -1])
    STEPS.forEach((h, j) => {
      const a = j ? edge(j) : -HY - 0.8, b = j < 6 ? edge(j + 1) : HY + 0.8, top = z + h
      east.rect('brick', a, b, foot, top); west.rect('brick', -b, -a, foot, top)
      if (j < 1 || STEPS[j - 1] < h) k.parts.brick.quad([x0, a, j ? z + STEPS[j - 1] : foot], [x1, a, j ? z + STEPS[j - 1] : foot], [x1, a, top], [x0, a, top])
      if (j > 5 || STEPS[j + 1] < h) k.parts.brick.quad([x1, b, j < 6 ? z + STEPS[j + 1] : foot], [x0, b, j < 6 ? z + STEPS[j + 1] : foot], [x0, b, top], [x1, b, top])
      if (!fine) { k.parts.brick.quad([x0, a, top], [x1, a, top], [x1, b, top], [x0, b, top]); return }
      const g = [j < 1 || STEPS[j - 1] < h ? 0.1 : 0, j > 5 || STEPS[j + 1] < h ? 0.1 : 0]
      box(x0 - 0.1, x1 + 0.1, a - g[0], b + g[1], top - 0.42, top - 0.06, 'brick', 'brick', true)
      box(x0 - 0.16, x1 + 0.16, a - g[0] * 1.6, b + g[1] * 1.6, top - 0.06, top + 0.04, 'stone', 'stone', true)
    })
    if (fine && (i === 0 || i === 4)) {
      // Pilasters and teeth carry on up the outer face of the end walls.
      const w = i ? new Wall(k, [X1, -HY], [X1, HY]) : new Wall(k, [X0, HY], [X0, -HY])
      for (let j = 0; j < 7; j++) {
        const s = 0.5 + j * END, h = z + STEPS[j] - 0.42
        const n = 5, a = s + 0.62, g = (END - 1.24) / n
        w.rect('shade', a, a + n * g, h - 0.18, h, 0.015)
        for (let t = 0; t < n; t++) w.block('brick', a + (t + 0.22) * g, a + (t + 0.78) * g, h - 0.18, h, 0, 0.1, true)
      }
      for (let j = 0; j < 8; j++) { const s = 0.5 + j * END, h = z + STEPS[Math.min(j, 7 - j, 3)] - 0.42; w.block('brick', s - 0.42, s + 0.42, z + 8.9, h, 0, 0.1) }
    }
    // The kneelers, corbelled out over the long fronts.
    for (const y of [-1, 1]) {
      const p = k.parts.brick, q = (xx: number, d: number, h: number): V3 => [xx, y * (HY + d), h], lo = z + 7.04
      const f = [q(x0, 0, lo), q(x1, 0, lo), q(x1, 0.8, foot), q(x0, 0.8, foot)] as const
      if (y > 0) p.quad(f[3], f[2], f[1], f[0]); else p.quad(f[0], f[1], f[2], f[3])
      const s = [q(x1, 0, lo), q(x1, 0.8, foot), q(x1, 0, foot)] as const, t = [q(x0, 0, lo), q(x0, 0.8, foot), q(x0, 0, foot)] as const
      if (y > 0) { p.tri(s[0], s[1], s[2]); p.tri(t[2], t[1], t[0]) } else { p.tri(s[2], s[1], s[0]); p.tri(t[0], t[1], t[2]) }
    }
    for (let j = 0; j < 8; j++) chimney(k, (x0 + x1) / 2, -HY + 0.5 + j * END, z + STEPS[Math.min(j, 7 - j, 3)], true)
  }

  // ---- Roof plant
  const roofAt = (x: number, y: number) => base[Math.max(0, Math.min(3, Math.floor((x - X0) / UNIT)))] + RIDGE - (Math.abs(y) / HY) * (RIDGE - EAVE - 0.12)
  for (const [x, y, l, d] of o.plant) box(x - l / 2, x + l / 2, y - d / 2, y + d / 2, roofAt(x, y) - 0.2, roofAt(x, y) + 1.7, fine ? 'stone' : 'roof')
  if (fine) for (const x of o.vents) {
    const ring = (r: number, h: number): V3[] => Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return [x + r * Math.cos(a), r * Math.sin(a), roofAt(x, 0) + h] })
    const r = [ring(0.4, -0.1), ring(0.4, 0.4), ring(0.65, 0.6), ring(0.65, 0.95), ring(0.3, 1.2)]
    k.parts.shade.loft(r); k.parts.shade.cap(r[4], true)
  }

  // ---- Doors: the courtyard's brick terrace, and the docks and awnings on the street
  for (let i = 0; i < 4; i++) {
    const z = base[i], c = long[o.court as 'north' | 'south'], sc = o.court === 'south' ? i * UNIT : (3 - i) * UNIT
    const a = sc + (sc < 1 ? 2.5 : 0), b = sc + UNIT - (sc > 3 * UNIT - 1 ? 2.5 : 0)
    c.block('brick', a, b, 0, z - 0.1, 0, 4); if (fine) { c.level('stone', a, b, z - 0.08, 3.6, 4.02); c.rect('stone', a, b, z - 0.28, z - 0.08, 4.02) }
    if (fine) for (const e of [-1.85, 1.85]) lantern(c, sc + UNIT / 2 + e, z + 3.55)
    const street = o.court === 'south' ? 'north' : 'south', w = long[street], s = (street === 'south' ? i * UNIT : (3 - i) * UNIT) + UNIT / 2, m = fine ? 'stone' : 'roof'
    if (o.docks.includes(i)) {
      // A dock with steps down towards Gregson Street, on the reader's left.
      const f = street === 'north' ? 1 : -1, run = (p: number, q: number) => [s + f * p, s + f * q].sort((x, y) => x - y) as XY
      w.block(m, ...run(-1.7, 6.5), 0, z - 0.02, 0, 2.2)
      const n = fine ? 5 : 2, drop = z - 0.02 - GRADE[i]
      for (let j = 1; j <= n; j++) w.block(m, ...run(-1.7 - j * (2 / n), -1.7 - (j - 1) * (2 / n)), 0, z - 0.02 - (j * drop) / (n + 1), 0, 2.2)
      if (fine) {
        const rail = w.out(2.1)
        for (const h of [0.5, 1]) { const [p, q] = run(1.6, 6.5); rail.block('black', p, q, z + h - 0.05, z + h, -0.03, 0.03, true); rail.behind('black', p, q, z + h - 0.05, z + h, -0.03) }
        for (let j = 0; j < 5; j++) { const p = s + f * (1.65 + j * 1.2); rail.block('black', p - 0.03, p + 0.03, z, z + 0.95, -0.03, 0.03); rail.behind('black', p - 0.03, p + 0.03, z, z + 0.95, -0.03) }
      }
    }
    if (o.awnings.includes(i)) {
      const prof = fine ? [[0, 3.95], [0.75, 3.8], [1.4, 3.4], [1.7, 2.95], [1.7, 2.7]] : [[0, 3.95], [1.2, 3.55], [1.7, 2.7]], p = k.parts.red, [a, b] = [s - 1.75, s + 1.75]
      for (let j = 0; j + 1 < prof.length; j++) {
        const [d0, h0] = prof[j], [d1, h1] = prof[j + 1]
        p.quad(w.p(a, z + h1, d1), w.p(b, z + h1, d1), w.p(b, z + h0, d0), w.p(a, z + h0, d0))
        p.quad(w.p(b, z + h1, d1), w.p(a, z + h1, d1), w.p(a, z + h0, d0), w.p(b, z + h0, d0))
        p.tri(w.p(a, z + 2.7, 0), w.p(a, z + h1, d1), w.p(a, z + h0, d0)); p.tri(w.p(b, z + h1, d1), w.p(b, z + 2.7, 0), w.p(b, z + h0, d0))
      }
    }
  }
  /** A caged lantern hung from a bracket beside a door. */
  function lantern(w: Wall, s: number, z: number) {
    const c = w.p(s, 0, 0.75), ring = (r: number, h: number): V3[] => Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z + h] })
    w.block('black', s - 0.06, s + 0.06, z + 0.05, z + 0.75, 0, 0.07, true); w.block('black', s - 0.045, s + 0.045, z + 0.42, z + 0.52, 0.07, 0.8, true)
    const cap = [ring(0.3, 0), ring(0.13, 0.12), ring(0.1, 0.44)]
    k.parts.black.loft(cap); k.parts.black.cap(cap[0], false)
    const glow = [ring(0.07, -0.42), ring(0.16, -0.3), ring(0.16, -0.01)]
    k.parts.lantern.loft(glow); k.parts.lantern.cap(glow[0], false)
  }
  return { k, base, long }
}

/** The arched name board, gold on black: centre, foot of the board at its ends, scale. */
function board(k: Kit, w: Wall, s: number, z: number, scale: number, deep: number, d: number) {
  const n = k.detail ? 10 : 6, W = 7.4 * scale, H = 0.68 * scale, sag = 0.28 * scale
  const lift = (u: number) => z + sag * (1 - ((2 * u) / W) ** 2), { black, gold } = k.parts
  const strip = (p: Part, u0: number, u1: number, v0: number, v1: number, o: number, m = n) => {
    for (let i = 0; i < m; i++) { const a = u0 + ((u1 - u0) * i) / m, b = u0 + ((u1 - u0) * (i + 1)) / m; p.quad(w.p(s + a, lift(a) + v0, o), w.p(s + b, lift(b) + v0, o), w.p(s + b, lift(b) + v1, o), w.p(s + a, lift(a) + v1, o)) }
  }
  strip(black, -W / 2, W / 2, 0, H, d)
  for (let i = 0; i < n; i++) {
    const a = -W / 2 + (W * i) / n, b = a + W / n, e = d - deep
    black.quad(w.p(s + a, lift(a) + H, d), w.p(s + b, lift(b) + H, d), w.p(s + b, lift(b) + H, e), w.p(s + a, lift(a) + H, e))
    black.quad(w.p(s + b, lift(b), d), w.p(s + a, lift(a), d), w.p(s + a, lift(a), e), w.p(s + b, lift(b), e))
    black.quad(w.p(s + b, lift(b), e), w.p(s + a, lift(a), e), w.p(s + a, lift(a) + H, e), w.p(s + b, lift(b) + H, e))
  }
  w.cross('black', s - W / 2, z, z + H, d - deep, d, false); w.cross('black', s + W / 2, z, z + H, d - deep, d, true)
  const t = 0.05 * scale, i = 0.03 * scale
  strip(gold, -W / 2 + i, W / 2 - i, i, i + t, d + 0.02); strip(gold, -W / 2 + i, W / 2 - i, H - i - t, H - i, d + 0.02)
  strip(gold, -W / 2 + i, -W / 2 + i + t, i + t, H - i - t, d + 0.02, 1); strip(gold, W / 2 - i - t, W / 2 - i, i + t, H - i - t, d + 0.02, 1)
  // The letters are traced off the flattened board, so they bend with it here.
  // Too small to read in the low model, which keeps the board and its border.
  if (k.detail) ink(gold, GATE, (u, v) => w.p(s + (u - 3.45) * scale, lift((u - 3.45) * scale) + (v + 0.105) * scale, d + 0.03))
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const { k, base, long } = warehouse(fine, {
      plinth: 1.4, court: 'south', shops: [0, 1, 5, 6], docks: [1, 2, 3], awnings: [2, 3],
      plant: [[-32, -3.5, 6, 2.2], [-4.6, -5, 3.2, 2.2], [3.3, -3.6, 2.2, 6.5], [26.6, -2.7, 2.4, 6]],
      vents: [-43.2, -37.6, -27, -20.5, -15, -4, 2, 7.5, 13, 18.5],
    })
    // ---- BRIGHTLEAF SQUARE, white on the brick, on both sides of the street corner
    const letters = NAME[fine ? 'fine' : 'bold'], east = k.wall([X1, -HY], [X1, HY])
    ink(k.parts.roof, letters, (u, v) => east.p(east.L - 0.5 - END / 2 + u - 2.65, base[3] + 4.85 + v, 0.05))
    ink(k.parts.roof, letters, (u, v) => long.north.p(0.1 + (u - 0.13) * 0.94, base[3] + 3.05 + v * 0.94, 0.05))
    // ---- The sign over the way into the courtyard, on two posts
    const gate = new Wall(k, [43.5, -26.7 - 3.7], [43.5, -26.7 + 3.7])
    board(k, gate, 3.7, 3.7, 1, 0.35, 0.17)
    for (const y of [-2.32, 2.32]) {
      const ring = (z: number): V3[] => Array.from({ length: fine ? 8 : 4 }, (_, i) => { const a = ((i + 0.5) * Math.PI * 2) / (fine ? 8 : 4); return [43.5 + 0.11 * Math.cos(a), -26.7 + y + 0.11 * Math.sin(a), z] })
      k.parts.black.loft([ring(0), ring(3.95)])
    }
    // The same board, smaller, over the third door from the west on Main Street.
    if (fine) board(k, long.north, UNIT * 1.5, base[2] + 4.1, 0.46, 0.1, 0.12)
    console.log(Object.entries(k.parts).map(([n, p]) => `${n} ${p.triangles}`).join(', '))
    await k.write('dur-yuille-warehouse', `dur-yuille-warehouse${fine ? '.detail' : ''}.glb`, 0, 0)
  }
}
