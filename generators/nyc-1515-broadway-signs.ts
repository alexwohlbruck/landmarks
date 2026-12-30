/**
 * The signs of One Astor Plaza, 1515 Broadway (1972; Der Scutt of Kahn &
 * Jacobs), on the west side of Times Square between 44th and 45th Streets, as
 * they were in May 2026. Procedural, CC0-1.0.
 *   bun generators/nyc-1515-broadway-signs.ts   (writes the low and the detail GLB)
 *
 * Signage only: replaces nothing. The building stays the map's extrusion of
 * OSM way/157835453 and its parts. South to north:
 * - the Palladium's marquee on 44th Street, one screen bowed at both ends;
 * - over each corner entrance a big screen turned across the corner with a
 *   narrow return face, and under it the PARAMOUNT script on navy glass;
 * - on the glass front the Lion King banner, and the CBS NEWS band with its eye;
 * - the low screen that wraps the 45th Street end of the glass;
 * - on 45th Street the Minskoff Theatre: the marquee, its name, the blade.
 *
 * What the old model had wrong: it drew one corner screen, flat on the front,
 * with a blue marquee under it for the script, one of two; it had the banner
 * and the band one screen's width too far north, the low screen on the
 * set-back end wall, and nothing on 45th Street.
 *
 * Lettering: STYLE.md letters only famous signs. The exception asked for in
 * the sign sweep of December 2026: the owner's script, CBS NEWS (there in 2021
 * and 2026) and the theatre's name, all permanent. Screens, the Lion King
 * artwork and the shops' signs are passing adverts or tenants: plain or left out.
 *
 * Frame: x out of the Broadway front, y north along it (bearing 28.8), z up;
 * the origin is the middle of the front. The GLB is turned to the compass, so
 * its placement keeps bearing 0. z = 0 is the street, NAVD88 15.0 m;
 * the GLB starts at the lowest sign, 2.45 m up, which is its `elevation`.
 *
 * Measured: a joint fit of four photos' cameras (a26, sky, n13, and p26 of the
 * Paramount Building next door) to OSM's corners and the lidar's roof heights
 * (USGS NY_NewYorkCity, flown 2014):
 * - corner screens 10.4-26 m, their faces about 12 and 11 m wide;
 * - low screen 3.9-9.6 m; CBS band 4.3-9.4 m, letters 2.9 m high;
 * - Palladium screen 2.55-5.9 m; Minskoff marquee 2.45-4.5 m, blade 7.6-14.4 m.
 * Points repeat to within about 1.5 m in plan and 1 m in height.
 * Estimated: cabinet depths, the marquee's length on 45th Street, the banner's
 * height on the glass (a26 only), the widths of the CBS letters' strokes.
 *
 * Night: the screens, banner and script glow; the CBS film is unlit. No open
 * night photo of this front since 2025 was found; colours are those of the day.
 * Bare metal: none claimed.
 *
 * Photos (all EVIDENCE):
 * - a26 "One Astor Plaza (55283615616).jpg", Ajay Suresh, CC BY 4.0, May 2026.
 *   https://commons.wikimedia.org/wiki/File:One_Astor_Plaza_(55283615616).jpg
 * - sky "Paramount Skydance One Astor Plaza.jpg", Nielsoncaetanosalmeron, CC BY
 *   4.0, August 2025: the 44th Street corner; the script is traced from it.
 *   https://commons.wikimedia.org/wiki/File:Paramount_Skydance_One_Astor_Plaza.jpg
 * - n13 "NASA Artemis II Crew Visits Times Square Skywalk
 *   (NHQ202604300013).jpg", NASA/Bill Ingalls, public domain, April 2026: the
 *   front from above.
 * - f02 "Times Sq Feb 2022 02.jpg", Epicgenius, CC BY-SA 4.0: the Palladium.
 *
 * Doubts: OSM's outline has a thin spur at the 44th Street entrance, so the
 * script there is 4.2 m long, not the 5.8 m measured. The Palladium marquee's
 * west end is seen only obliquely. The sidewalk shed of 2026 is left out.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes } from './lettering'
import { arc, outlines, type Pt } from './outline-letters'
import { PARAMOUNT_SCRIPT, SCRIPT_U } from './paramount-script'
import { bead, box, face, on, strut, wall, type Wall } from './nyc-two-times-square-signs'

const TILT = 28.8 * Math.PI / 180
const FOOT = 2.45 // the lowest sign's underside over the street: y = 0 in the GLB and the placement's elevation
/** OSM way/157835453 in this frame, counter-clockwise, without its far (west) half. */
export const ASTOR_OUTLINE: Pt[] = [[0.1, -23.8], [-0.1, 23.8], [-5.8, 22.4], [-9.1, 33.5], [-42.3, 33.5], [-47.8, 32.9], [-47.6, -29.4], [-40.4, -29.3], [-9, -28.8], [-5.1, -28.7], [-5.2, -27.4], [-9, -27.2], [-9, -22]]

/**
 * A cabinet on any plan (counter-clockwise from above) between two heights.
 * `lit` names the edges that carry a screen, set in a border `b` wide;
 * `hidden` the edges against the building, left out.
 */
function block(frame: Part, plan: Pt[], z0: number, z1: number, lit: Record<number, Part>, hidden: number[] = [], b = 0.35) {
  outlines(frame, [{ ring: plan }], { depth: 0, flat: true, place: (u, v) => [u, v, z1] })
  outlines(frame, [{ ring: plan }], { depth: 0, flat: true, place: (u, v, w) => [u, v, z0 - w] })
  plan.forEach((p, i) => {
    if (hidden.includes(i)) return
    const q = plan[(i + 1) % plan.length], w = wall(p, q), l = Math.hypot(q[0] - p[0], q[1] - p[1])
    const out: V3 = [w.u[1], -w.u[0], 0], P = (s: number, z: number) => on(w, s, z, 0)
    if (!lit[i]) return face(frame, [P(0, z0), P(l, z0), P(l, z1), P(0, z1)], out)
    face(lit[i], [P(b, z0 + b), P(l - b, z0 + b), P(l - b, z1 - b), P(b, z1 - b)], out)
    const o = [P(0, z0), P(l, z0), P(l, z1), P(0, z1)], n = [P(b, z0 + b), P(l - b, z0 + b), P(l - b, z1 - b), P(b, z1 - b)]
    for (let k = 0; k < 4; k++) face(frame, [o[k], o[(k + 1) % 4], n[(k + 1) % 4], n[k]], out)
  })
}

export function build(det: boolean) {
  const frame = new Part(), blue = new Part(), yellow = new Part(), red = new Part(), white = new Part(), film = new Part(), navy = new Part(), steel = new Part(), lamp = new Part()

  // The corner screens: each closes over the recess of its corner, its face
  // across the corner and a short return face past the glass.
  const north: Pt[] = [[2.55, 27.4], [-8.2, 32.9], [-8.5, 32.4], [-5.45, 22.8], [0.3, 24.15], [0.3, 26.5]]
  const south: Pt[] = [[-6.3, -29.7], [3.3, -24.1], [0.45, -24.1], [-8.7, -22.35], [-8.7, -26.9], [-4.85, -27.05], [-4.75, -28.95], [-6.3, -29.1]]
  block(frame, north, 10.4, 25.9, { 0: blue, 5: yellow })
  block(frame, south, 10.35, 26, { 0: blue, 1: yellow })
  // the low screen on the Broadway glass, turned into 45th Street
  block(frame, [[1.2, 13.1], [2.8, 29.5], [-5, 27.3], [-5.1, 22.95], [0.3, 24.15], [0.3, 13.1]], 3.9, 9.6, { 0: red, 1: red }, [3, 4])

  // On the glass front: the Lion King banner and the CBS NEWS band, printed film.
  const glass = wall([0.1, -23.8], [-0.1, 23.8]), G = 0.22
  const sheet = (p: Part, s0: number, s1: number, z0: number, z1: number) => box(p, glass, s0, s1, z0, z1, 0.205, G, det ? 'b' : 'btulr')
  sheet(yellow, 10, 39.8, 14.9, 24.9)
  sheet(film, 5.4, 33.7, 4.3, 9.4)
  if (det) {
    sheet(navy, 0.1, 5.2, 4.3, 9.4)
    sheet(red, 33.9, 36.8, 4.3, 9.4)
    // the glazing bars run on over the film
    for (let k = 1; k < 16; k++) {
      const s = k * 47.6 / 16
      if (s > 9.9 && s < 39.9) box(steel, glass, s - 0.07, s + 0.07, 14.9, 24.9, G, G + 0.12, 'b')
      if (s < 36.8) box(steel, glass, s - 0.07, s + 0.07, 4.3, 9.4, G, G + 0.12, 'b')
    }
    box(steel, glass, 10, 39.8, 19.8, 19.95, G, G + 0.1, 'b')
  }
  // CBS NEWS with its eye: heavy sans capitals (a26), 2.9 m high.
  const H = 2.9, W = 0.62, letters = new Pen(), S = 23.8, n = det ? 7 : 4
  const ess = (a: number, b: number) => {
    const w = b - a - W, x = a + W / 2, t = H - W / 2, r = W / 2
    letters.moveTo([x + w * 0.96, H * 0.76]).cubicTo([x + w * 0.85, t + 0.25], [x, t + 0.25], [x + 0.02 * w, H * 0.72], n).cubicTo([x, H * 0.46], [x + w, H * 0.58], [x + w, H * 0.29], n).cubicTo([x + w, r - 0.25], [x + w * 0.1, r - 0.25], [x, H * 0.24], n)
  }
  letters.moveTo([S - 12.55, H * 0.79]).cubicTo([S - 13.3, H + 0.15], [S - 15.25, H - 0.05], [S - 15.25, H / 2], n).cubicTo([S - 15.25, 0.05], [S - 13.3, -0.15], [S - 12.55, H * 0.21], n)
  const bx = S - 11.4, bt = H - W / 2
  letters.moveTo([bx, W / 2]).lineTo([bx, bt]).lineTo([bx + 1.1, bt]).cubicTo([bx + 2.05, bt], [bx + 2.05, H * 0.54], [bx + 1.1, H * 0.54], n).lineTo([bx, H * 0.54])
  letters.moveTo([bx + 1.1, H * 0.54]).cubicTo([bx + 2.4, H * 0.54], [bx + 2.4, W / 2], [bx + 1.1, W / 2], n).lineTo([bx, W / 2])
  ess(S - 8.75, S - 6.35)
  letters.moveTo([S - 4.5, 0]).lineTo([S - 4.5, H]); letters.moveTo([S - 4.35, H - 0.25]).lineTo([S - 2.35, 0.25]); letters.moveTo([S - 2.2, 0]).lineTo([S - 2.2, H])
  letters.moveTo([S + 1.2, W / 2]).lineTo([S - 0.7, W / 2]).lineTo([S - 0.7, H - W / 2]).lineTo([S + 1.2, H - W / 2]); letters.moveTo([S - 0.7, H / 2]).lineTo([S + 1, H / 2])
  for (const [a, b, c] of [[1.95, 3, 4.1], [4.1, 5.2, 6.3]]) letters.moveTo([S + a, H]).lineTo([S + b, 0.1]).lineTo([S + c, a < 3 ? H * 0.94 : H])
  ess(S + 6.95, S + 9.15)
  const at = (u: number, v: number, w: number) => on(glass, u, 5.4 + v, G + 0.01 + w)
  strokes(frame, letters.paths, { width: W, depth: 0.03, place: at, flat: true })
  const eye: Pt = [S - 17.75, 1.5], k = det ? 20 : 12
  const lens = [...arc([eye[0], eye[1] - 0.95], 1.75, 2.0, 27, 153, k / 2), ...arc([eye[0], eye[1] + 0.95], 1.75, 2.0, 207, 333, k / 2)]
  outlines(frame, [{ ring: arc(eye, 1.75, 1.75, 0, 360 - 360 / k, k - 1), holes: [lens] }, { ring: arc(eye, 0.78, 0.78, 0, 360 - 360 / k, k - 1) }], { depth: 0.03, place: at, flat: true })

  // The Paramount script over both corner entrances, on its navy glass.
  const script = (w: Wall, s0: number, s1: number, z: number, panel: [number, number, number, number]) => {
    box(det ? navy : frame, w, panel[0], panel[1], panel[2], panel[3], 0.06, 0.2, 'b')
    const m = (s1 - s0) / (SCRIPT_U[1] - SCRIPT_U[0])
    if (det) box(steel, w, s0 + m * 0.1, s1 - m * 0.1, z - 0.12, z + 0.12, 0.2, 0.32, 'b')
    outlines(white, PARAMOUNT_SCRIPT, { depth: 0.24, flat: !det, side: steel, place: (u, v, d) => on(w, s0 + (u - SCRIPT_U[0]) * m, z + v * m, 0.32 + d) })
  }
  script(wall([-5.5, 22.45], [-8.8, 33.6]), 4.3, 10.5, 8.25, [0.4, 11.3, 7.75, 10.4])
  script(wall([-7.8, -27.05], [-6.1, -22.85]), 0.15, 4.3, 8.5, [0, 4.5, 7.9, 10.35])

  // The Palladium's marquee on 44th Street: one screen bowed round at both ends.
  const bow: Pt[] = [], back: Pt[] = []
  const kn = det ? 5 : 3
  for (let i = 0; i <= kn; i++) { const t = (Math.PI / 2) * i / kn; bow.push([-30.4 - 1.4 * Math.sin(Math.PI / 2 - t), -29.75 - 1.5 * Math.sin(t)]) }
  for (let i = 0; i <= kn; i++) { const t = (Math.PI / 2) * i / kn; bow.push([-8.6 + 1.6 * Math.sin(t), -29.75 - 1.5 * Math.cos(t)]) }
  const plan: Pt[] = [...bow, [-7, -29.62], [-31.8, -29.62]]
  back.push(...bow)
  for (const [za, zb, p] of [[2.55, 3.05, frame], [3.05, 5.55, red], [5.55, 5.9, frame]] as [number, number, Part][])
    for (let i = 0; i < back.length - 1; i++) {
      const w = wall(back[i], back[i + 1]), l = Math.hypot(back[i + 1][0] - back[i][0], back[i + 1][1] - back[i][1])
      face(p, [on(w, 0, za, 0), on(w, l, za, 0), on(w, l, zb, 0), on(w, 0, zb, 0)], [w.u[1], -w.u[0], 0])
    }
  for (const [z, s] of [[2.55, -1], [5.9, 1]]) outlines(frame, [{ ring: plan }], { depth: 0, flat: true, place: (u, v, w) => [u, v, z + s * w] })

  // The Minskoff Theatre on 45th Street: the marquee standing out over the
  // pavement with its name on top, and the upright blade beyond it.
  const M0 = -20.2, M1 = -31.5, out = 38.4
  block(frame, [[M0, 33.82], [M0, out], [M1, out], [M1, 33.82]], 2.45, 4.5, { 0: yellow, 1: yellow, 2: yellow }, [3], 0.25)
  block(frame, [[-27.7, 33.9], [-27.7, 36], [-28.4, 36], [-28.4, 33.9]], 7.6, 14.4, {}, [])
  for (const w of [wall([-27.7, 33.9], [-27.7, 36]), wall([-28.4, 36], [-28.4, 33.9])]) box(yellow, w, 0.2, 1.9, 7.8, 12.9, 0, 0.03, 'b')
  if (det) {
    const name = new Pen(), GL: Record<string, [number, (p: Pen) => unknown]> = {
      M: [0.8, (p) => p.moveTo([0, 0]).lineTo([0.06, 1]).lineTo([0.4, 0.25]).lineTo([0.74, 1]).lineTo([0.8, 0])],
      I: [0, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
      N: [0.62, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.62, 0]).lineTo([0.62, 1])],
      S: [0.46, (p) => p.moveTo([0.44, 0.82]).cubicTo([0.36, 1.06], [0.02, 1.08], [0.02, 0.76], 4).cubicTo([0.02, 0.46], [0.46, 0.56], [0.46, 0.26], 4).cubicTo([0.46, -0.08], [0.06, -0.08], [0, 0.18], 4)],
      K: [0.54, (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.52, 1]).lineTo([0.04, 0.45]); p.moveTo([0.18, 0.6]).lineTo([0.54, 0]) }],
      O: [0.76, (p) => p.circle([0.38, 0.5], 0.38, 0.5, 10)],
      F: [0.44, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.44, 1]); p.moveTo([0, 0.5]).lineTo([0.38, 0.5]) }],
      T: [0.6, (p) => { p.moveTo([0, 1]).lineTo([0.6, 1]); p.moveTo([0.3, 1]).lineTo([0.3, 0]) }],
      H: [0.6, (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.6, 0]).lineTo([0.6, 1]); p.moveTo([0, 0.5]).lineTo([0.6, 0.5]) }],
      E: [0.46, (p) => { p.moveTo([0.46, 0]).lineTo([0, 0]).lineTo([0, 1]).lineTo([0.46, 1]); p.moveTo([0, 0.5]).lineTo([0.4, 0.5]) }],
      A: [0.7, (p) => { p.moveTo([0, 0]).lineTo([0.35, 1]).lineTo([0.7, 0]); p.moveTo([0.12, 0.34]).lineTo([0.58, 0.34]) }],
      R: [0.52, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.26, 1]).quadTo([0.5, 1], [0.5, 0.75], 3).quadTo([0.5, 0.5], [0.26, 0.5], 3).lineTo([0, 0.5]); p.moveTo([0.28, 0.5]).lineTo([0.52, 0]) }],
    }
    let u = 0
    for (const ch of 'MINSKOFF THEATRE') {
      if (ch === ' ') { u += 0.45; continue }
      const [w, d] = GL[ch], p = new Pen(); d(p); name.add(p, u); u += w + 0.24
    }
    const w = wall([M0, 33.82], [M0, out]), f = 4.1 / u
    // the name stands on the marquee's edge, over its east end (a26)
    strokes(white, name.paths, { width: 0.2, depth: 0.12, back: true, place: (a, b, d) => on(w, 0.25 + a * f, 4.6 + b * 0.62, d - 0.2) })
    box(frame, w, 0.2, 4.4, 4.5, 4.6, -0.25, -0.05, 'b')
    for (let i = 0; i < 9; i++) bead(lamp, on(w, 0.3 + i * 0.5, 2.56, 0.02), 0.07)
    for (let i = 0; i < 22; i++) bead(lamp, [M0 - 0.3 - i * 0.5, out + 0.02, 2.56], 0.07)
    // the rack left standing over the Palladium's marquee
    const rack: V3[] = [[-13.5, -31.1, 0], [-11, -31, 0], [-9, -30.4, 0], [-8, -29.75, 0]]
    for (const z of [6.6, 7.9]) for (let i = 0; i < 3; i++) strut(frame, [rack[i][0], rack[i][1], z], [rack[i + 1][0], rack[i + 1][1], z], 0.05)
    for (const r of rack) strut(frame, [r[0], r[1], 5.9], [r[0], r[1], 7.95], 0.05)
  }
  return { frame, blue, yellow, red, white, film, navy, steel, lamp }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  const parts = [
    { part: m.frame, material: finish('screen-frame', 0x4a4f57) },
    { part: m.blue, material: finish('neon-astor-blue', 0x4a63d6) },
    { part: m.yellow, material: finish('neon-astor-yellow', 0xeebf33) },
    { part: m.red, material: finish('neon-astor-red', 0xd9483c) },
    { part: m.white, material: finish('neon-paramount-white', 0xf0eef2) },
    { part: m.film, material: finish('astor-film', 0xc3d8da) },
    { part: m.navy, material: finish('astor-navy', 0x2f4074) },
    { part: m.steel, material: finish('astor-steel', 0x9aa0a6) },
    { part: m.lamp, material: finish('lamp-marquee', 0x4a4f57) },
  ]
  // nothing may stand inside the map's extrusion; then turn the Broadway frame to the compass
  const inside = (x: number, y: number) => ASTOR_OUTLINE.reduce((c, a, i) => {
    const b = ASTOR_OUTLINE[(i + 1) % ASTOR_OUTLINE.length]
    return (a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0] ? !c : c
  }, false)
  const c = Math.cos(TILT), s = Math.sin(TILT)
  for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) {
    const x = part.pos[i], y = -part.pos[i + 2]
    if (inside(x, y)) throw new Error(`a sign stands inside the building at ${x.toFixed(2)}, ${y.toFixed(2)}, ${part.pos[i + 1].toFixed(2)}`)
    part.pos[i + 1] -= FOOT
    for (const a of [part.pos, part.nrm]) { const e = a[i], n = -a[i + 2]; a[i] = e * c + n * s; a[i + 2] = e * s - n * c }
  }
  const id = 'nyc-1515-broadway-signs', used = parts.filter((p) => p.part.triangles), n = used.reduce((t, p) => t + p.part.triangles, 0)
  let top = 0
  for (const { part } of used) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('One Astor Plaza signs', used, {
    license: 'CC0-1.0', bearing: 0, elevation: FOOT, height: top, replaces: [],
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor, y = 0 at the lowest sign, 2.45 m above the street',
  })
  console.log(`${id}${det ? '.detail' : ''}: ${n} triangles, ${glb.length} bytes; ${used.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (n > maxT || glb.length > maxB) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
