/**
 * Hawaii Theatre ("The Pride of the Pacific"), 1130 Bethel Street at
 * Pauahi Street, downtown Honolulu (1922, Walter Emory and Marshall Webb;
 * the 1938 marquee and blade sign restored and replicated) — original
 * procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-hawaii-theatre.ts
 * writes models/hnl-hawaii-theatre.glb and .detail.glb.
 *
 * Frame: x across (+x = bearing 57.9, toward Pauahi Street), y along (+y =
 * bearing 327.9, away from Bethel Street); catalog bearing 327.9. Anchor
 * -157.8612335, 21.3110027: the centre of the building as the lidar shows
 * it (OSM way/290245000 is drawn about 3 m west and 2 m north of it, as the
 * other OSM outlines downtown are).
 *
 * Identity, in order: the vertical HAWAII blade sign standing off the
 * Pauahi Street wall near the corner, its letters in red neon edged in
 * white on a grey face, with a stepped crown and a finned point below; the
 * Bethel Street front of three tall arched windows between paired
 * Corinthian pilasters under a deep modillioned cornice; the 1938 marquee
 * wrapping the corner, its boards in a cream frame and the HAWAII panel on
 * its west end; the plainer Pauahi side with two tiers of windows and
 * paired Moorish arched windows further back; the auditorium block behind,
 * with the dome housing and the fly tower standing over the roof.
 *
 * Famous sign (STYLE.md "Famous signs"): the blade sign's H A W A I I and
 * the marquee's HAWAII are drawn with lettering.ts as the real letters'
 * strokes, traced from the photos below: plain bold capitals, pointed A
 * and W, the W's middle apex at full height. The frieze's small "HAWAII
 * THEATRE" and the marquee boards' changing text are left out.
 *
 * Evidence
 * - OSM way/290245000 (building, 2 levels, height 25; no parts).
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020), 1 m grid. Street
 *   level about NAVD88 7.3 (z = 0). Measured: the block 37.5 m on Bethel by
 *   44 m on Pauahi; its roof 18.9 behind a parapet; the dome housing 21.6
 *   over the middle of the auditorium; the fly tower 24 at the back, one
 *   end of it 25.5.
 * - Colours sampled from sunlit photos and pulled to the palette: the pale
 *   ivory walls, the sign's warm grey face, the cream frames.
 *
 * Photos (evidence):
 *  - Hawaii Theatre, Bethel Street and Pauahi Street, w_lemay, CC BY-SA 2.0
 *    (Flickr 52248059533: the blade sign face-on and the marquee end;
 *    52247075367: the whole corner, the sign edge-on, the side windows)
 *    https://www.flickr.com/photos/59081381@N03/52248059533
 *    https://www.flickr.com/photos/59081381@N03/52247075367
 *  - Hawaii-Theatre-daytime.JPG, Joel Bradshaw, public domain (the front)
 *    https://commons.wikimedia.org/wiki/File:Hawaii-Theatre-daytime.JPG
 *  - Hawaii Theatre sign at night.jpg, Mordomo, CC BY-SA 4.0 (the sign lit)
 *    https://commons.wikimedia.org/wiki/File:Hawaii_Theatre_sign_at_night.jpg
 *  - Hawaii theatre.jpg, Tophoto, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Hawaii_theatre.jpg
 *  - Oblique view of southeast elevation - Hawaii Theatre (HABS, Commons),
 *    public domain
 * No commercial imagery.
 *
 * Estimated: storey heights; window sizes and spacing on the side; the
 * marquee's length round the corner; the west and back walls (not seen in
 * a photo: plain); the roof colour; the sign's stand-off from the wall
 * (about 0.8 m, from the ladder in the photos).
 *
 * Low model: the blocks, the front's arched windows, pilaster pairs and
 * cornice, the side windows two storeys to a panel, the marquee with its
 * boards, the blade sign with its letters and border.
 * Detail model adds: single pilasters with capitals and pedestals, the
 * modillions, the arched windows' mullions and keystones, a window a
 * storey, the Moorish windows' columns, the marquee's cream scrolls.
 * Left out: the frieze lettering, the side's iron balconettes, the lamps.
 *
 * Materials: the marquee boards are `window`, dark by day and lit at
 * night as the real boards are (six materials in all).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, archPanel, faces, slab, P, N, type F } from './hnl-royal-hawaiian-hotel'
import { Pen, strokes } from './lettering'

const ID = 'hnl-hawaii-theatre'
const ANCHOR: [number, number] = [21.3110027, -157.8612335]
const BEARING = 327.9

type M = { wall: Part; grey: Part; win: Part; door: Part; red: Part; white: Part }
const mats = (): M => ({ wall: new Part(), grey: new Part(), win: new Part(), door: new Part(), red: new Part(), white: new Part() })

// the main block (lidar)
const X0 = -18, X1 = 19.5, Y0 = -21, Y1 = 23
const ROOF = 18.9, PARAPET = 19.6
// marquee
const MZ0 = 4.6, MZ1 = 7.4, MD = 3.0, MW = -17, MN = -10

const quad = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A plain flat-roofed block with a parapet. */
function block(m: M, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, par = 0.5) {
  const r = rect(x0, x1, y0, y1)
  walls(m.wall, r, z0, z1 + par)
  cap(m.wall, r, z1)
  if (par > 0) { walls(m.wall, [...r].reverse(), z1, z1 + par); cap(m.wall, r, z1 + par) }
}

function main(m: M, det: boolean) {
  const r = rect(X0, X1, Y0, Y1)
  walls(m.wall, r, 0, PARAPET)
  cap(m.wall, r, ROOF) // roof colour not known: pale, like the other flat roofs
  walls(m.wall, [...r].reverse(), ROOF, PARAPET)
  // the dome housing and the fly tower (lidar)
  block(m, -7, 4.5, -11, 0, ROOF, 21.3, 0.3)
  block(m, -16.5, 13, 12.5, 22.5, ROOF, 23.6, 0.4)
  block(m, -16.5, -9.5, 12.5, 22.5, 24.0, 25.1, 0.4)
  walls(m.wall, rect(-16.5, -9.5, 12.5, 22.5), 23.6, 24.0)

  const F4 = faces(X0, X1, Y0, Y1)
  const S = F4.S.f, E = F4.E.f, W = F4.W.f
  const LS = F4.S.L, LE = F4.E.L

  // dark plinth on the two streets
  for (const [f, L] of [[S, LS], [E, LE]] as const) quad(m.grey, f, 0, L, 0.03, 0, 0.6) // flush: the street slopes

  // --- the Bethel front ---
  const pairs = [5.5, 14.3, 23.1, 31.9]
  const arches = [9.9, 18.7, 27.5]
  for (const c of pairs) {
    if (det) {
      for (const d of [-0.58, 0.58]) {
        fbox(m.wall, S, c + d - 0.38, c + d + 0.38, 0, 0.32, MZ1 + 0.8, 16.2, 'bk') // shaft
        fbox(m.wall, S, c + d - 0.5, c + d + 0.5, 0, 0.5, 16.2, 17.0, 'bk') // capital
      }
      fbox(m.wall, S, c - 1.15, c + 1.15, 0, 0.45, MZ1, MZ1 + 0.8, 'bk') // pedestal
    } else {
      fbox(m.wall, S, c - 1.0, c + 1.0, 0, 0.45, MZ1, 16.2, 'bk')
      fbox(m.wall, S, c - 1.15, c + 1.15, 0, 0.7, 16.2, 17.0, 'bk')
    }
  }
  for (const c of arches) {
    archPanel(m.win, S, c, 4.2, 7.9, 14.7, 0.05, det ? 10 : 6)
    if (det) {
      // mullions, transoms, the keystone
      for (const d of [-0.7, 0.7]) fbox(m.wall, S, c + d - 0.07, c + d + 0.07, 0, 0.1, 7.9, 14.7 + Math.sqrt(4.41 - d * d), 'bk')
      for (const z of [10.6, 12.4, 14.7]) fbox(m.wall, S, c - 2.1, c + 2.1, 0, 0.1, z - 0.08, z + 0.08, 'bk')
      fbox(m.wall, S, c - 0.35, c + 0.35, 0, 0.3, 16.6, 17.0, 'bk')
    }
  }
  // the end bays' narrow windows
  for (const c of [2.4, LS - 2.4]) {
    if (det) { quad(m.win, S, c - 0.55, c + 0.55, 0.05, 8.4, 11.8); quad(m.win, S, c - 0.55, c + 0.55, 0.05, 13.2, 16.0) }
    else quad(m.win, S, c - 0.55, c + 0.55, 0.05, 8.4, 16.0)
  }
  // ground storey: lobby doors in the arched bays, shops in the end bays
  for (const c of arches) quad(m.door, S, c - 2.6, c + 2.6, 0.05, 0.6, 3.7)
  for (const c of [2.6, LS - 2.6]) quad(m.win, S, c - 1.7, c + 1.7, 0.05, 0.9, 3.9)
  // the entablature: frieze, modillioned cornice, blocking course
  fbox(m.wall, S, -0.2, LS + 0.2, 0, 0.3, 17.0, 18.2, 'bk')
  fbox(m.wall, S, -0.9, LS + 0.9, 0, 0.95, 18.2, 19.0, 'k')
  fbox(m.wall, S, -0.3, LS + 0.3, 0, 0.35, 19.0, PARAPET + 0.2, 'bk')
  if (det) for (let s = 0.4; s < LS; s += 0.95) fbox(m.wall, S, s - 0.12, s + 0.12, 0.3, 0.85, 17.9, 18.2, 'k')

  // --- the Pauahi side ---
  fbox(m.wall, E, 0, LE + 0.9, 0, 0.6, 18.3, 19.0, 'k')
  fbox(m.wall, W, -0.9, LE, 0, 0.6, 18.3, 19.0, 'k')
  fbox(m.wall, E, 0, LE, 0, 0.1, 13.0 - 0.6, 13.0 - 0.4, 'bk') // sill course
  const rectBays = [2.8, 9.8, 15.6, 20.8, 40.8]
  const moorish = [26.3, 31.0, 35.7]
  for (const c of rectBays) {
    if (det) { quad(m.win, E, c - 0.85, c + 0.85, 0.05, 8.3, 11.9); quad(m.win, E, c - 0.85, c + 0.85, 0.05, 13.2, 16.6) }
    else quad(m.win, E, c - 0.85, c + 0.85, 0.05, 8.3, 16.6)
    if (det) fbox(m.wall, E, c - 1.05, c + 1.05, 0, 0.15, 16.6, 17.0, 'bk')
  }
  for (const c of moorish) {
    // paired arched openings over louvred grilles
    for (const d of [-0.5, 0.5]) archPanel(m.win, E, c + d, 0.78, 13.3, 15.6, 0.05, det ? 8 : 4)
    if (det) { quad(m.grey, E, c - 0.95, c - 0.1, 0.05, 8.3, 11.9); quad(m.grey, E, c + 0.1, c + 0.95, 0.05, 8.3, 11.9) }
    else quad(m.grey, E, c - 0.95, c + 0.95, 0.05, 8.3, 11.9)
    fbox(m.wall, E, c - 1.2, c + 1.2, 0, 0.45, 12.9, 13.2, 'k') // the balconette slab
    if (det) fbox(m.wall, E, c - 0.06, c + 0.06, 0, 0.1, 13.3, 15.6, 'bk')
  }
  // ground storey shops and the long canopy beyond the marquee
  for (let s = 2.5; s < LE - 1; s += 5.0) quad(m.win, E, s - 1.6, s + 1.6, 0.05, 0.9, 3.8)
  const canopy = frame([X1, MN], [0, 1])
  fbox(m.grey, canopy, 0, Y1 - 3 - MN, 0, 2.0, 4.2, 4.55, 'k')
}

/** The marquee wrapping the corner, with its boards and the HAWAII panel. */
function marquee(m: M, det: boolean) {
  const yf = Y0 - MD, xs = X1 + MD, r0 = 1.5
  const ring: XY[] = [[MW, yf]]
  for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + (Math.PI / 2) * (i / 4); ring.push([xs - r0 + r0 * Math.cos(a), yf + r0 + r0 * Math.sin(a)]) }
  ring.push([xs, MN], [X1, MN], [X1, Y0], [MW, Y0])
  walls(m.wall, ring, MZ0, MZ1)
  cap(m.wall, ring, MZ1)
  cap(m.wall, ring, MZ0, false)
  // boards
  const front = frame([MW, yf], [1, 0]), side = frame([xs, Y0], [0, 1])
  const end = frame([xs, MN], [-1, 0]), west = frame([MW, Y0], [0, -1])
  const fl = xs - r0 - MW
  quad(m.grey, front, 3.4, 12.6, 0.04, MZ0 + 0.4, MZ1 - 0.4) // the HAWAII panel
  quad(m.win, front, 0.3, 3.0, 0.04, MZ0 + 0.4, MZ1 - 0.4)
  quad(m.win, front, 13.0, fl - 0.2, 0.04, MZ0 + 0.4, MZ1 - 0.4)
  quad(m.win, side, r0 - MD + 0.2, MN - Y0 - 0.3, 0.04, MZ0 + 0.4, MZ1 - 0.4)
  quad(m.win, end, 0.2, MD - 0.2, 0.04, MZ0 + 0.4, MZ1 - 0.4)
  quad(m.win, west, 0.2, MD - 0.2, 0.04, MZ0 + 0.4, MZ1 - 0.4)
  // the panel's lettering, white
  const word = new Pen()
  let wl = 0
  for (const ch of 'HAWAII') { const w = ch === 'I' ? 0.36 : ch === 'W' ? 1.02 : 0.98; word.add(letter(ch), wl - (ch === 'I' ? 0.22 : 0), 0); wl += w }
  wl -= 0.18
  const LH = 0.95, sc = 0.9
  const place = (u: number, v: number, w: number): V3 => {
    const p = P(front, 8.0 + (u - wl / 2) * LH * sc, 0.04 + w * LH, MZ0 + 0.95 + v * LH)
    return p
  }
  strokes(m.white, word.paths, { width: 0.16, depth: 0.06, place })
  if (det) {
    // the cream scrolls standing up at the board ends
    for (const s of [3.2, 12.8, fl - 0.1]) fbox(m.wall, front, s - 0.25, s + 0.25, -0.1, 0.25, MZ1, MZ1 + 0.7, 'b')
    fbox(m.wall, side, MN - Y0 - 0.3, MN - Y0 + 0.2, -0.1, 0.25, MZ1, MZ1 + 0.7, 'b')
    // cream bands top and bottom
    for (const [f, a, b] of [[front, 0, fl], [side, r0 - MD, MN - Y0]] as const) {
      fbox(m.wall, f, a, b, 0, 0.08, MZ1 - 0.25, MZ1 - 0.1, 'bk')
      fbox(m.wall, f, a, b, 0, 0.08, MZ0 + 0.1, MZ0 + 0.25, 'bk')
    }
  }
}

/** A letter of the sign, cap height 1, in its own unit box. */
function letter(ch: string): Pen {
  const p = new Pen()
  switch (ch) {
    case 'H':
      p.moveTo([0.08, 0]).lineTo([0.08, 1]); p.moveTo([0.72, 0]).lineTo([0.72, 1]); p.moveTo([0.08, 0.52]).lineTo([0.72, 0.52])
      break
    case 'A':
      p.moveTo([0.02, 0]).lineTo([0.4, 1]).lineTo([0.78, 0]); p.moveTo([0.17, 0.36]).lineTo([0.63, 0.36])
      break
    case 'W':
      p.moveTo([0, 1]).lineTo([0.22, 0]).lineTo([0.42, 1]).lineTo([0.62, 0]).lineTo([0.84, 1])
      break
    case 'I':
      p.moveTo([0.4, 0]).lineTo([0.4, 1])
      break
  }
  return p
}

/** The blade sign on the Pauahi wall: grey face, cream frame, neon letters. */
function sign(m: M, det: boolean) {
  const SX0 = X1 + 0.8, SW = 1.45, SY = -15.5, ST = 0.42
  const f = frame([SX0, SY + ST / 2], [1, 0]) // s = x - SX0, o toward -y
  const h = SW / 2
  const prof: XY[] = [
    [h, 8.1], [SW - 0.25, 8.9], [SW - 0.1, 9.4], [SW, 9.6], [SW, 19.8], [SW - 0.12, 19.8], [SW - 0.12, 20.2], [SW - 0.3, 20.2],
    [SW - 0.3, 20.55], [h + 0.12, 20.55], [h, 21.0], [h - 0.12, 20.55], [0.3, 20.55], [0.3, 20.2], [0.12, 20.2], [0.12, 19.8],
    [0, 19.8], [0, 9.6], [0.1, 9.4], [0.25, 8.9],
  ]
  slab(m.grey, f, prof, 0, ST)
  // brackets and the ladder's stiles back to the wall
  for (const z of [10.0, 15.0, 19.4]) fbox(m.grey, f, -0.86, 0.02, ST / 2 - 0.05, ST / 2 + 0.05, z, z + 0.12, '') // run into the wall
  if (det) for (const d of [-0.35, 0.35]) fbox(m.grey, f, -0.45, -0.39, ST / 2 + d - 0.03, ST / 2 + d + 0.03, 8.4, 20.0, 'b')
  // per face: the white border, then the letters (white edge, red neon)
  const border = new Pen()
  border.moveTo([0.1, 9.75]).lineTo([SW - 0.1, 9.75]).lineTo([SW - 0.1, 19.68]).lineTo([0.1, 19.68]).lineTo([0.1, 9.75])
  border.moveTo([0.25, 19.95]).lineTo([SW - 0.25, 19.95]); border.moveTo([0.42, 20.35]).lineTo([SW - 0.42, 20.35])
  border.moveTo([h, 20.55]).lineTo([h, 20.9])
  border.moveTo([0.35, 9.3]).lineTo([h, 8.35]).lineTo([SW - 0.35, 9.3])
  if (det) border.moveTo([h, 8.35]).lineTo([h, 9.6])
  const word = new Pen()
  const LH = 1.05, PITCH = 1.62, TOP = 19.25
  'HAWAII'.split('').forEach((ch, i) => {
    const w = ch === 'W' ? 0.84 : ch === 'I' ? 0.8 : 0.8
    word.add(letter(ch), (SW / LH - w) / 2, (TOP - LH - i * PITCH) / LH)
  })
  for (const side of [-1, 1]) {
    // side -1: the face toward Bethel Street (-y); +1 the face up Pauahi
    const yF = SY + (side * ST) / 2
    const mirror = (u: number) => (side < 0 ? SX0 + u : SX0 + SW - u)
    const placeB = (u: number, v: number, w: number): V3 => [mirror(u), yF + side * w, v]
    strokes(m.white, border.paths, { width: 0.09, depth: 0.04, place: placeB })
    const placeL = (u: number, v: number, w: number): V3 => [mirror(u * LH), yF + side * w * LH, v * LH]
    strokes(m.white, word.paths, { width: 0.2, depth: 0.025, place: placeL })
    // the red tube stands off the white edge, so their end caps never share a plane
    strokes(m.red, word.paths, { width: 0.09, depth: 0.06, place: (u, v, w) => placeL(u, v, w + 0.03) })
  }
}

function build(det: boolean): M {
  const m = mats()
  main(m, det)
  marquee(m, det)
  sign(m, det)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.wall, material: finish('hawaii-theatre-ivory', 0xe3ddcb) },
    { part: m.grey, material: finish('hawaii-theatre-grey', 0x7d7a70) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: PALETTE.entrance },
    { part: m.red, material: finish('neon-hawaii-red', 0xe0445a) },
    { part: m.white, material: finish('neon-hawaii-white', 0xf2efe6) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Hawaii Theatre', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 25.5 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
