/**
 * The Colgate Clock (1924), on the Hudson waterfront in Jersey City, NJ:
 * once on the Colgate plant's roof, moved to the ground in the 1980s, moved
 * again for the Goldman Sachs tower, taken down in 2013, given LED lighting
 * and put up on a new base. Procedural, CC0-1.0.
 *   bun generators/nyc-colgate-clock.ts       (writes the low and the detail model)
 *
 * Lettering: STYLE.md's "Famous signs" exception; the sign is part of the
 * landmark. The Colgate wordmark and its registered mark are traced from
 * photo A, rectified by the clock's own octagon.
 *
 * Frame: x toward the reader (east), y to the reader's right (north), z up,
 * metres; the origin is on the ground under the dial. OSM has only a clock
 * node (node/2525734185) and no building, so nothing is replaced.
 *
 * Moved 3.7 m from the first model. That was placed on a NAIP image, where
 * so tall a dial leans east. The USGS lidar of 2014 (NJ_SdL5_2014, flown with
 * the clock on its present base) puts the dial's centre at
 * -74.033902, 40.712023, turned 6.6 degrees from north, and the OSM node, at
 * the middle of the base, agrees.
 *
 * Published: dial 50 ft, minute hand 25 ft 10 in, hour hand 20 ft (New Jersey
 * City University, "Colgate Clock",
 * https://web.archive.org/web/20141021151700/http://www.njcu.edu/programs/jchistory/pages/C_Pages/Colgate_Palmolive.htm).
 * Measured: octagon 17.4 m across, dial centre 16.3 m up, base 3.55 m high
 * and 7.3 m deep, cabin 15.2 to 18.1 m, poles to 27.4 m (lidar); the sign
 * 17.7 x 3.95 m, marks, hands, columns and bulbs from A, B and C, each
 * rectified by the octagon (they agree to 0.1 m). The first model had a
 * sign 0.9 m too long on a base 12.7 m deep with 16 posts and three columns;
 * it has two rows of four posts, four columns and four raking struts (D).
 * Estimated: member sizes, the depth of the rim (0.8 m), the braces.
 *
 * The dial is level slats with sky between: the detail model draws 26, half
 * the real number, open; the low one a disc in their average tone. The hands
 * stand at 8:04, as in E; they really turn. Left out: the flags on the two
 * poles, ladder cages, bench.
 *
 * Night (E, after the LED refit): marks solid red, red tubes round the black
 * hands, warm bulbs along the octagon and round the dial, and the sign a lit
 * red box with white letters. Dial, octagon and steel are dark, and so are
 * the two lamp arms over the sign in that photo.
 * No bare metal: the slats are weathered to a dull grey, the steel is
 * galvanised or painted.
 *
 * Photos (Wikimedia Commons, all evidence):
 * - A "9.30.22ColgateClockByLuigiNovi1.jpg", Luigi Novi, CC BY 4.0, 2022: front.
 * - B "9.30.22ColgateClockByLuigiNovi3.jpg", Luigi Novi, CC BY 4.0, 2022: from the south-east.
 * - C, E "Colgate Clock Jersey City.jpg", Hij802, CC BY-SA 4.0, 2021: dusk.
 * - D "9.23.22ColgateClockByLuigiNovi2.jpg", Luigi Novi, CC BY 4.0, 2022: the back.
 * - F "Colgate Clock Jersey City 001.jpg", Kidfly182, CC BY 4.0, 2024: the dial.
 * - G "Jersey City skyline with the Colgate Clock, Jersey City, New Jersey.jpg", Christian David, CC BY-SA 4.0,
 *   April 2026: still there, unchanged.
 */
import { Part, writeGlb, cross, len, sub, type V3 } from './mesh'
import { finish } from './palette'
import { outlines, type Glyph, type Pt } from './outline-letters'

/** Traced letters in centimetres: each is its outline, then its holes, as u, z, u, z, … */
type Trace = number[][][]
/** A closed ring thinned to `eps` metres (Douglas-Peucker), for the low model. */
function thin(ring: Pt[], eps: number): Pt[] {
  const far = ring.reduce((b, p, i) => (Math.hypot(p[0] - ring[0][0], p[1] - ring[0][1]) > Math.hypot(ring[b][0] - ring[0][0], ring[b][1] - ring[0][1]) ? i : b), 0)
  const dp = (p: Pt[]): Pt[] => {
    const a = p[0], b = p[p.length - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    let k = 0, d = eps
    for (let i = 1; i < p.length - 1; i++) { const e = Math.abs((p[i][0] - a[0]) * (b[1] - a[1]) - (p[i][1] - a[1]) * (b[0] - a[0])) / l; if (e > d) { d = e; k = i } }
    return k ? [...dp(p.slice(0, k + 1)).slice(0, -1), ...dp(p.slice(k))] : [a, b]
  }
  return [...dp(ring.slice(0, far + 1)).slice(0, -1), ...dp([...ring.slice(far), ring[0]]).slice(0, -1)]
}
const glyphs = (t: Trace, eps: number): Glyph[] => t.map((g) => {
  const [ring, ...holes] = g.map((r) => { const p = Array.from({ length: r.length / 2 }, (_, i): Pt => [r[2 * i] / 100, r[2 * i + 1] / 100]); return eps ? thin(p, eps) : p })
  return { ring, holes: holes.filter((h) => h.length > 2) }
})

// ------------------------------------------------------------ the wordmark (reader's right, height over the dial's centre; cm)
const WORDMARK: Trace = [
  [[-511,-915,-534,-907,-557,-904,-587,-904,-622,-908,-674,-923,-706,-938,-729,-953,-748,-968,-770,-993,-783,-1013,-793,-1036,-797,-1056,-797,-1079,-791,-1102,-782,-1116,-767,-1132,-755,-1141,-738,-1149,-714,-1157,-685,-1161,-660,-1161,-609,-1153,-593,-1120,-589,-1108,-628,-1119,-668,-1120,-696,-1111,-712,-1096,-719,-1083,-722,-1068,-722,-1048,-713,-1022,-695,-993,-672,-972,-650,-958,-627,-949,-593,-943,-560,-945,-530,-953,-510,-918]],
  [[-325,-1007,-338,-993,-351,-984,-367,-978,-389,-972,-435,-972,-460,-978,-483,-986,-517,-1005,-534,-1021,-550,-1041,-561,-1063,-566,-1084,-567,-1102,-562,-1121,-553,-1136,-543,-1145,-526,-1154,-500,-1161,-451,-1161,-423,-1155,-400,-1147,-364,-1124,-343,-1102,-333,-1088,-324,-1068,-318,-1042,-319,-1021], [-396,-1007,-385,-1020,-384,-1044,-395,-1079,-410,-1104,-430,-1122,-451,-1130,-477,-1129,-489,-1123,-498,-1112,-500,-1091,-493,-1064,-478,-1036,-462,-1019,-438,-1006,-423,-1002,-408,-1002]],
  [[-167,-907,-227,-907,-324,-1157,-262,-1156,-166,-910]],
  [[67,-973,46,-977,25,-977,-18,-969,-70,-970,-105,-980,-123,-989,-145,-1004,-165,-1024,-175,-1038,-191,-1070,-196,-1092,-196,-1108,-192,-1123,-184,-1137,-176,-1145,-164,-1152,-138,-1158,-96,-1155,-75,-1149,-50,-1136,-47,-1137,-47,-1139,-56,-1154,-72,-1170,-90,-1181,-108,-1188,-136,-1192,-174,-1192,-204,-1186,-220,-1225,-200,-1230,-170,-1232,-114,-1228,-92,-1223,-67,-1214,-47,-1203,-29,-1190,-11,-1170,4,-1144], [-13,-1012,-10,-1017,-25,-1060,-40,-1086,-58,-1105,-72,-1115,-93,-1122,-112,-1122,-125,-1113,-130,-1102,-130,-1086,-126,-1068,-118,-1050,-98,-1025,-82,-1013,-55,-1003,-33,-1003]],
  [[119,-974,105,-1014,162,-1003,212,-1002,228,-1007,233,-1010,239,-1019,238,-1029,237,-1031,168,-1030,137,-1033,112,-1039,90,-1048,69,-1066,58,-1087,56,-1113,58,-1123,65,-1135,76,-1145,87,-1151,112,-1157,160,-1156,209,-1148,241,-1148,266,-1152,265,-1138,267,-1122,301,-1029,302,-1009,294,-993,282,-982,272,-976,235,-967,177,-966,132,-971], [224,-1066,212,-1102,208,-1107,177,-1117,144,-1118,128,-1113,121,-1104,121,-1091,126,-1081,145,-1069,190,-1063,212,-1063]],
  [[443,-931,379,-941,367,-966,340,-966,337,-970,329,-995,356,-996,357,-998,321,-1089,316,-1109,316,-1121,321,-1135,337,-1148,353,-1152,387,-1152,415,-1147,420,-1140,430,-1112,407,-1118,392,-1118,384,-1112,382,-1100,385,-1086,422,-996,466,-995,476,-969,475,-967,433,-966,433,-961,444,-933]],
  [[667,-991,655,-979,642,-972,614,-966,584,-966,562,-969,534,-978,508,-991,497,-999,478,-1018,466,-1036,458,-1053,453,-1078,453,-1092,456,-1106,463,-1123,478,-1141,503,-1155,526,-1162,539,-1163,578,-1162,603,-1158,623,-1152,640,-1115,614,-1122,586,-1127,565,-1127,548,-1122,533,-1112,526,-1102,522,-1092,523,-1073,526,-1071,672,-1071,678,-1047,679,-1021,675,-1004], [620,-1013,621,-1026,618,-1038,616,-1040,536,-1040,534,-1038,540,-1025,552,-1011,573,-1000,588,-998,601,-998,614,-1004]],
  [[727,-901,709,-910,698,-922,694,-932,692,-947,694,-965,702,-980,716,-993,735,-999,755,-998,773,-990,785,-978,792,-960,791,-935,783,-919,770,-907,749,-899], [735,-911,748,-911,763,-918,774,-931,778,-942,778,-957,772,-972,762,-982,750,-988,736,-988,722,-982,712,-972,707,-956,707,-941,712,-928,722,-917]],
  [[723,-922,722,-975,733,-976,734,-974,734,-955,738,-953,752,-975,763,-976,764,-974,752,-954,760,-950,764,-944,762,-929,751,-922], [733,-933,736,-931,748,-932,752,-937,752,-941,748,-944,736,-944]],
]
/** An axis-aligned steel member. */
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([r(z0), r(z1)])
  p.cap(r(z1), true)
  p.cap(r(z0), false)
}
/** A square strut between two points, 2h across, its ends buried in what it joins. */
function strut(p: Part, A: V3, B: V3, h: number) {
  const d = sub(B, A), l = len(d), u: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const c = cross(u, Math.abs(u[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]), m = len(c), s: V3 = [c[0] / m, c[1] / m, c[2] / m], t = cross(u, s)
  const ring = (P: V3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => [0, 1, 2].map((i) => P[i] + (s[i] * a + t[i] * b) * h) as V3)
  p.loft([ring(A), ring(B)])
}

const R = 7.62, APO = 8.7 // the dial (published) and the octagon's half width across the flats
const ZC = 16.3 // the dial's centre
const RIM_F = 0.4, RIM_B = -0.4 // the octagon's front and back
const Z0 = 3.55, Z1 = 7.5, HALF = 8.83 // the sign: its foot, head and half length
const POST_Y = [-8.25, -2.75, 2.75, 8.25], FRONT = 0.05, REAR = -7.25, DECK = 3.55

/** r from the dial's centre at angle t, clockwise from 12 as the reader sees it. */
const polar = (r: number, t: number): Pt => [r * Math.sin(t), ZC + r * Math.cos(t)]
/** The dial plane: u to the reader's right (north), z up, w toward the reader (east). */
const at = (x: number) => (u: number, z: number, w: number): V3 => [x + w, u, z]
const behind = (x: number) => (u: number, z: number, w: number): V3 => [x - w, u, z]

export function build(det: boolean) {
  const black = new Part(), dial = new Part(), red = new Part(), white = new Part(), bulb = new Part(), galv = new Part(), border = new Part()
  const flat = (p: Part, g: Glyph[], x: number) => outlines(p, g, { depth: 0, flat: true, place: at(x) })
  const solid = (p: Part, g: Glyph[], x0: number, x1: number) => outlines(p, g, { depth: x1 - x0, flat: !det, place: det ? at(x0) : (u, z) => at(x1)(u, z, 0) })
  const N = det ? 64 : 32
  const circle = Array.from({ length: N }, (_, i) => polar(R, (2 * Math.PI * i) / N))
  const octagon = Array.from({ length: 8 }, (_, i) => polar(APO / Math.cos(Math.PI / 8), Math.PI / 8 + (i * Math.PI) / 4))

  // ---- the octagon, and the dial of level slats that the sky shows through
  outlines(black, [{ ring: octagon, holes: [circle] }], { depth: RIM_F - RIM_B, place: at(RIM_B) })
  outlines(black, [{ ring: octagon, holes: [circle] }], { depth: 0, flat: true, place: behind(RIM_B) })
  if (det) {
    const SLATS = 26, p = (2 * R) / SLATS
    for (let i = 0; i < SLATS; i++) {
      const z0 = -R + (i + 0.2) * p, z1 = z0 + 0.6 * p, h0 = Math.sqrt(Math.max(0.01, R * R - z0 * z0)), h1 = Math.sqrt(Math.max(0.01, R * R - z1 * z1))
      const g = [{ ring: [[-h0, ZC + z0], [h0, ZC + z0], [h1, ZC + z1], [-h1, ZC + z1]] as Pt[] }]
      flat(dial, g, 0)
      outlines(dial, g, { depth: 0, flat: true, place: behind(-0.02) })
    }
  } else {
    flat(dial, [{ ring: circle }], 0)
    outlines(dial, [{ ring: circle }], { depth: 0, flat: true, place: behind(-0.02) })
  }

  // ---- the hour marks: long hexagons, broad toward the rim
  for (let h = 0; h < 12; h++) {
    const t = (h * Math.PI) / 6
    const q = (r: number, s: number): Pt => [r * Math.sin(t) + s * Math.cos(t), ZC + r * Math.cos(t) - s * Math.sin(t)]
    solid(red, [{ ring: [q(5.4, 0), q(5.75, -0.2), q(7.2, -0.37), q(7.58, 0), q(7.2, 0.37), q(5.75, 0.2)] }], 0.12, 0.34)
  }

  // ---- the hands, at 8:04 as in the dusk photo: black, edged with a red tube, a lattice counterweight behind
  const hand = (t: number, half: Pt[], tail: number, x: number) => {
    const q = (s: number, w: number): Pt => [s * Math.sin(t) + w * Math.cos(t), ZC + s * Math.cos(t) - w * Math.sin(t)]
    const shape = (d: number): Pt[] => {
      const r = 0.6 - d, a0 = Math.asin(Math.min(1, (half[0][1] - d) / r)), n = det ? 14 : 7
      const hub = Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((2 * Math.PI - 2 * a0) * i) / n; return q(r * Math.cos(a), r * Math.sin(a)) })
      const side = half.map(([s, w], i): Pt => [i === half.length - 1 ? s - d : s, Math.max(0.03, w - d)])
      return [...hub, ...side.map(([s, w]) => q(s, -w)), ...[...side].reverse().map(([s, w]) => q(s, w))]
    }
    solid(red, [{ ring: shape(0) }], x, x + 0.2)
    outlines(black, [{ ring: shape(det ? 0.11 : 0.14) }], { depth: 0, flat: true, place: at(x + 0.24) })
    outlines(black, [{ ring: shape(0) }], { depth: 0, flat: true, place: behind(x) })
    const bar = (s0: number, w0: number, s1: number, w1: number, b: number) => solid(galv, [{ ring: [q(s0, w0 - b), q(s1, w1 - b), q(s1, w1 + b), q(s0, w0 + b)] }], x + 0.05, x + 0.15)
    if (det) { // two rails and their lacing
      const e = tail - 0.75, m = (s: number) => 0.17 + 0.1 * (s / e)
      for (const k of [-1, 1]) bar(-0.5, k * m(0.5), -e, k * m(e), 0.05)
      for (let i = 0; i < 4; i++) { const a = 0.6 + ((e - 0.6) * i) / 4, b = 0.6 + ((e - 0.6) * (i + 1)) / 4, k = i % 2 ? 1 : -1; bar(-a, k * m(a), -b, -k * m(b), 0.04) }
    } else bar(-0.5, 0, -tail + 0.7, 0, 0.17)
    solid(galv, [{ ring: [q(-tail + 0.8, -0.32), q(-tail, -0.32), q(-tail, 0.32), q(-tail + 0.8, 0.32)] }], x + 0.02, x + 0.3)
  }
  hand(((8 + 4 / 60) / 12) * 2 * Math.PI, [[0.62, 0.3], [1.2, 0.36], [2.3, 0.45], [2.9, 0.38], [3.3, 0.3], [3.55, 0.36], [4.0, 0.47], [4.5, 0.4], [5.2, 0.22], [5.95, 0.13], [6.1, 0.05]], 2.9, 0.5)
  hand((4 / 60) * 2 * Math.PI, [[0.62, 0.28], [1.2, 0.33], [2.8, 0.3], [4.4, 0.23], [4.65, 0.27], [5.15, 0.43], [5.7, 0.38], [6.6, 0.23], [7.72, 0.12], [7.87, 0.05]], 3.7, 0.95)
  outlines(black, [{ ring: Array.from({ length: 8 }, (_, i) => polar(0.42, (i * Math.PI) / 4)) }], { depth: 0.95, place: at(0) }) // the arbor

  // ---- bulbs along the octagon's edge and round the dial
  const bead = ([u, z]: Pt, r: number) => {
    const e = [[u + r, z], [u, z + r], [u - r, z], [u, z - r]], tip: V3 = [RIM_F + r, u, z]
    for (let i = 0; i < 4; i++) { const a = e[i], b = e[(i + 1) % 4]; bulb.tri([RIM_F, a[0], a[1]], [RIM_F, b[0], b[1]], tip) }
  }
  const per = det ? 18 : 6, k = (APO - 0.16) / APO, round = det ? 60 : 30, size = det ? 0.1 : 0.16
  for (let i = 0; i < 8; i++) for (let j = 0; j < per; j++) {
    const a = octagon[i], b = octagon[(i + 1) % 8], f = j / per
    bead([(a[0] + (b[0] - a[0]) * f) * k, ZC + (a[1] + (b[1] - a[1]) * f - ZC) * k], size)
  }
  for (let j = 0; j < round; j++) bead(polar(R + 0.16, (2 * Math.PI * (j + 0.5)) / round), size)

  // ---- the sign: a lit red box in a darker frame
  const edge = det ? border : red, SX = 0.3, BX = -0.25
  outlines(edge, [{ ring: [[-HALF, Z0], [HALF, Z0], [HALF, Z1], [-HALF, Z1]], ...(det ? { holes: [[[-HALF + 0.14, Z0 + 0.14], [HALF - 0.14, Z0 + 0.14], [HALF - 0.14, Z1 - 0.14], [-HALF + 0.14, Z1 - 0.14]] as Pt[]] } : {}) }], { depth: SX - BX, place: at(BX) })
  if (det) flat(red, [{ ring: [[-HALF + 0.14, Z0 + 0.14], [HALF - 0.14, Z0 + 0.14], [HALF - 0.14, Z1 - 0.14], [-HALF + 0.14, Z1 - 0.14]] }], SX - 0.04)
  outlines(black, [{ ring: [[-HALF, Z0], [HALF, Z0], [HALF, Z1], [-HALF, Z1]] }], { depth: 0, flat: true, place: behind(BX) })
  const word = glyphs(WORDMARK, det ? 0 : 0.035).map((g) => ({ ring: g.ring.map(([u, z]): Pt => [u, ZC + z]), holes: g.holes?.map((h) => h.map(([u, z]): Pt => [u, ZC + z])) }))
  flat(white, word, det ? SX : SX + 0.03)

  // ---- the steel: two rows of four posts, a table of beams, four columns and four raking struts
  const b = 0.24
  for (const y of POST_Y) {
    for (const x of [FRONT, REAR]) box(galv, x - b, y - b, 0, x + b, y + b, DECK - 0.05)
    box(galv, REAR, y - 0.16, DECK - 0.75, FRONT, y + 0.16, DECK - 0.1)
    const outer = Math.abs(y) > 5, C = -0.75
    box(black, C - 0.28, y - b, DECK - 0.1, C + 0.28, y + b, outer ? 19.8 : ZC + APO)
    strut(galv, [C, y, 17.2], [REAR + 0.1, y, DECK - 0.1], 0.2)
  }
  for (const x of [FRONT, REAR]) box(galv, x - 0.16, -8.6, DECK - 0.72, x + 0.16, 8.6, DECK - 0.07)
  // the movement's cabin and the walk along the top
  box(galv, -3.2, -2.1, 15.2, -1.0, 2.4, 18.1)
  box(black, -2.1, -3.1, 23.5, -0.95, 3.1, 23.75)
  for (const s of [-1, 1]) box(black, -1.35, s * 2.7 - 0.07, 23.7, -1.2, s * 2.7 + 0.07, 27.4) // flagpoles
  if (det) {
    for (const z of [24.3, 24.8]) { box(black, -2.12, -3.1, z, -2.04, 3.1, z + 0.08); for (const y of [-3.1, 3.02]) box(black, -2.1, y, z, -1, y + 0.08, z + 0.08) }
    for (const y of [-3.1, -1.05, 1, 3.02]) box(black, -2.12, y, 23.7, -2.04, y + 0.08, 24.85)
    for (const s of [-1, 1]) {
      for (const [z0, z1] of [[18.5, 16.5], [13.8, 15.5]]) strut(black, [-0.72, s * 8.1, z0], [-0.72, s * 2.9, z1], 0.12) // braces seen through the slats
      strut(black, [-0.72, s * 2.9, 6.9], [-0.72, s * 8.1, 4], 0.12)
      strut(galv, [-0.6, s * 8.1, 7.75], [2.2, s * 9.3, 9], 0.07) // the arms over the sign, their lamps unlit in the night photos
      box(black, 2.1, s * 9.3 - 0.15, 8.95, 2.45, s * 9.3 + 0.15, 9.25)
    }
    for (const y of [0.35, 0.85]) { box(galv, -3.35, y - 0.04, DECK, -3.27, y + 0.04, 16.2); box(galv, -2.3, y - 0.04, 18.1, -2.22, y + 0.04, 24.8) } // ladders
    for (let z = 4.2; z < 24.6; z += 0.8) if (z < 15.2 || z > 18.3) { const x = z < 16 ? -3.33 : -2.28; box(galv, x, 0.35, z, x + 0.05, 0.85, z + 0.06) }
  }
  return { black, dial, red, white, bulb, galv, border }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  const parts = [
    { part: m.black, material: finish('colgate-black', 0x4a4f57) },
    { part: m.dial, material: finish('colgate-dial', det ? 0xe3e6e7 : 0xd3d7d9) },
    { part: m.red, material: finish('neon-colgate-red', 0xcb3035) },
    { part: m.white, material: finish('neon-colgate-white', 0xf1f1ee) },
    { part: m.bulb, material: finish('lamp-colgate-bulb', 0x5a5f66) },
    { part: m.galv, material: finish('galvanized-steel', 0x929aa0) },
    { part: m.border, material: finish('colgate-sign-frame', 0x96272d) },
  ].filter((x) => x.part.pos.length)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('Colgate Clock', parts, {
    license: 'CC0-1.0', bearing: 6.6, elevation: 0, height: top,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', replaces: [],
  })
  console.log(`nyc-colgate-clock${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes, top ${top.toFixed(2)}; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/nyc-colgate-clock${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
