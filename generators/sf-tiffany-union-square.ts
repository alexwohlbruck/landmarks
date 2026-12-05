/**
 * Tiffany & Co., 350 Post Street, San Francisco: the grey granite office
 * block on the north side of Union Square, between Saks Fifth Avenue (west)
 * and Williams-Sonoma (east), with the Tiffany store in its base.
 *
 * What people know it by:
 *  - a plain ten-storey box faced in pale grey granite, its front a grid of
 *    seven bays of square windows on eight floors;
 *  - the recessed top-floor loggia, seven deep openings with steel railings;
 *  - "TIFFANY & CO." in silver roman capitals on the parapet over it;
 *  - the base: a rose-granite string course with rosettes, a mezzanine of
 *    small square windows in rose-granite frames, and at the foot the
 *    rose-granite portal with "TIFFANY & CO." over its deep steel doors,
 *    between shop windows under grey awnings.
 *
 * Sources (open evidence only):
 *  - OSM way/35536963 (building=yes, height 42): the outline, a 22.3 m front
 *    on Post, the west half running back 40.5 m, the east half 18.6 m.
 *    Neighbours on shared walls: Saks way/32863589 (west, 27 m), Williams-
 *    Sonoma way/148758720 (east, 17 m), ways 148758716 and 148758717
 *    (north, 26 and 34 m).
 *  - USGS lidar USGS_LPC_CA_NoCAL_Wildfires_B5b_2018 (flight 2018), 0.5 m
 *    grid: parapet 44.0 m and roof 43.0 m over the whole outline; a
 *    penthouse at the rear of the west half to 49.1 m; a plant box at
 *    46.5 m. The lidar outline is the same size as OSM's but sits about
 *    1.5 m east of it; OSM is kept for the walls shared with the
 *    neighbours. Heights from the lowest ground under the outline, the Post
 *    sidewalk at the east corner; Post falls 0.6 m eastward along the front.
 *  - Photos (Wikimedia Commons, Flickr):
 *    · Tiffany & Co. SF exterior.JPG, BrokenSphere, CC BY 3.0 (the portal,
 *      its lettering and doors, the rose-granite window frames);
 *    · "Reaching for Tiffanys", wisdomeur, CC BY 2.0 (Flickr 2534074451):
 *      the front square on from above, the grid, the loggia and the parapet
 *      lettering;
 *    · "Saks Fifth Avenue and Tiffany & Co", Glen Bowman, CC BY 2.0 (Flickr
 *      21001742889): the whole front with the string course and mezzanine;
 *    · "Tiffany, 5th Avenue, Williams-Sonoma", ping ping, CC BY-SA 2.0
 *      (Flickr 57700858): the east side over Williams-Sonoma;
 *    · Worm's eye view from Union Square, San Francisco.jpg and (1).jpg,
 *      Another Believer, CC BY-SA 4.0 (the blank west side over Saks);
 *    · Dewey Monument, Union Square.jpg, Supercarwaar, CC BY-SA 4.0;
 *    · Union Square, San Francisco - panoramio (1).jpg, Alen Ištoković,
 *      CC BY 3.0.
 *  - Colours from those daylight photos, pulled to the palette's lightness:
 *    the granite a light warm grey #c4c3be; the rose granite #a88a80; the
 *    windows dark grey #5d656c; steel letters and railings #dfe2e4.
 *  - Measured on the square-on photo (wisdomeur), scaled to the 22.3 m front
 *    and the lidar parapet: bay pitch 3.0 m, windows 2.3 by 2.5 m, storey
 *    3.65 m, the lowest grid floor's sills at 9.9 m, the loggia openings
 *    39.1 to 41.3 m, the letters 0.9 m high and 8.4 m long.
 *  - Estimated: the ground floor (5.4 m) and mezzanine (3.5 m) from
 *    Bowman's photo; the portal's place in the middle bay (no square-on
 *    street photo of the base). The side walls are blank granite (ping ping,
 *    Another Believer).
 *
 * Doubts: no licensed photo shows the whole ground floor square on; the
 * portal is put in the middle bay and the shop windows either side. The
 * north side and the rear east face above the neighbours are seen only
 * obliquely.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, rect, inset, walls, cap } from './chi-aon-center'
import { Pen, strokes } from './lettering'

const ID = 'sf-tiffany-union-square'
const ANCHOR: [number, number] = [37.7886571, -122.4077105]
const BEARING = 350.8

const GRANITE = finish('tiffany-granite', 0xc4c3be)
const ROSE = finish('tiffany-rose-granite', 0xa88a80)
const WIN: Swatch = { name: 'window', color: 0x5d656c, roughness: 0.35 }
const STEEL = finish('tiffany-steel', 0xdfe2e4, 0.4)
const ROOF = PALETTE.roof
const DOOR = PALETTE.entrance

// ---------------------------------------------------------------- the plan
const XW = -9.7, XE = 12.6, XR = 6.3, YS = -18.6, YN = 21.9, YSTEP = 0
const OUTLINE: XY[] = [[XW, YS], [XE, YS], [XE, YSTEP], [XR, YSTEP], [XR, YN], [XW, YN]]
const PARAPET = 44.0, ROOF_Z = 43.0
const GROUND = 5.4, MEZZ = 8.9, GRID0 = 9.4, STOREY = 3.65, ROWS = 8
const LOGGIA0 = 39.1, LOGGIA1 = 41.3
const PITCH = 3.0, EDGE = (XE - XW - 7 * PITCH) / 2
const bayC = (i: number) => XW + EDGE + PITCH * (i + 0.5) // bay centres along Post
const PORTAL = 3 // the middle bay

/** Sidewalk height above the base: Post falls east. */
const g = (x: number) => Math.max(0, 0.33 - 0.026 * x)

type F = (du: number, o: number, z: number) => V3
function frame(base: XY, u: XY): F {
  const n: XY = [u[1], -u[0]]
  return (du, o, z) => [base[0] + u[0] * du + n[0] * o, base[1] + u[1] * du + n[1] * o, z]
}
function panel(p: Part, f: F, du0: number, du1: number, z0: number, z1: number, o = 0.04) {
  p.quad(f(du0, o, z0), f(du1, o, z0), f(du1, o, z1), f(du0, o, z1))
}
function proud(p: Part, f: F, du0: number, du1: number, z0: number, z1: number, d: number, o0 = 0, bottom = true) {
  p.quad(f(du0, o0 + d, z0), f(du1, o0 + d, z0), f(du1, o0 + d, z1), f(du0, o0 + d, z1))
  p.quad(f(du0, o0, z0), f(du0, o0 + d, z0), f(du0, o0 + d, z1), f(du0, o0, z1))
  p.quad(f(du1, o0 + d, z0), f(du1, o0, z0), f(du1, o0, z1), f(du1, o0 + d, z1))
  p.quad(f(du0, o0 + d, z1), f(du1, o0 + d, z1), f(du1, o0, z1), f(du0, o0, z1))
  if (bottom) p.quad(f(du0, o0, z0), f(du1, o0, z0), f(du1, o0 + d, z0), f(du0, o0 + d, z0))
}
/** A recess cut into a wall that stands `d` proud of frame f: back panel, reveals. */
function recess(back: Part, side: Part, f: F, du0: number, du1: number, z0: number, z1: number, d: number) {
  back.quad(f(du0, -0.02, z0), f(du1, -0.02, z0), f(du1, -0.02, z1), f(du0, -0.02, z1))
  side.quad(f(du0, d, z0), f(du0, -0.02, z0), f(du0, -0.02, z1), f(du0, d, z1)) // facing +u
  side.quad(f(du1, -0.02, z0), f(du1, d, z0), f(du1, d, z1), f(du1, -0.02, z1))
  side.quad(f(du0, -0.02, z1), f(du1, -0.02, z1), f(du1, d, z1), f(du0, d, z1)) // soffit
  side.quad(f(du0, d, z0), f(du1, d, z0), f(du1, -0.02, z0), f(du0, -0.02, z0)) // sill
}
function disc(p: Part, f: F, du: number, z: number, r: number, o: number, seg: number) {
  for (let k = 0; k < seg; k++) {
    const a = (2 * Math.PI * k) / seg, b = (2 * Math.PI * (k + 1)) / seg
    p.tri(f(du, o, z), f(du + r * Math.cos(a), o, z + r * Math.sin(a)), f(du + r * Math.cos(b), o, z + r * Math.sin(b)))
  }
}

export function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const q = { granite: new Part(), rose: new Part(), win: new Part(), steel: new Part(), roof: new Part(), door: new Part() }
  const front = frame([0, YS], [1, 0]) // du = x, out = south

  // ---- the box: side and rear walls whole; the front built in bands so the
  // loggia (and in the detail model the windows) can be cut into it
  for (let i = 1; i < OUTLINE.length; i++) {
    const A = OUTLINE[i], B = OUTLINE[(i + 1) % OUTLINE.length]
    q.granite.quad([A[0], A[1], 0], [B[0], B[1], 0], [B[0], B[1], PARAPET], [A[0], A[1], PARAPET])
  }
  // the parapet: coping, inner face, roof 1 m down
  const IN = inset(OUTLINE, 0.5)
  for (let i = 0; i < OUTLINE.length; i++) {
    const j = (i + 1) % OUTLINE.length
    q.granite.quad([OUTLINE[i][0], OUTLINE[i][1], PARAPET], [OUTLINE[j][0], OUTLINE[j][1], PARAPET], [IN[j][0], IN[j][1], PARAPET], [IN[i][0], IN[i][1], PARAPET])
  }
  walls(q.granite, [...IN].reverse(), ROOF_Z, PARAPET)
  cap(q.roof, IN, ROOF_Z)

  const fw = 2.3, fh = 2.5, lw = 2.6, ld = 1.2, rd = 0.3
  const gridTop = GRID0 + ROWS * STOREY
  const sill = (k: number) => GRID0 + k * STOREY + 0.5
  panel(q.granite, front, XW, XE, 0, GRID0, 0)
  panel(q.granite, front, XW, XE, gridTop, LOGGIA0, 0)
  panel(q.granite, front, XW, XE, LOGGIA1, PARAPET, 0)
  // ---- the front grid: eight floors of square windows
  if (!D) {
    panel(q.granite, front, XW, XE, GRID0, gridTop, 0)
    for (let k = 0; k < ROWS; k++) for (let i = 0; i < 7; i++) panel(q.win, front, bayC(i) - fw / 2, bayC(i) + fw / 2, sill(k), sill(k) + fh, 0.04)
  } else {
    // piers and spandrels flush, the windows set 0.3 m back with pale transoms
    const back = frame([0, YS + rd], [1, 0])
    for (let i = 0; i <= 7; i++) {
      const a = i === 0 ? XW : bayC(i - 1) + fw / 2, b = i === 7 ? XE : bayC(i) - fw / 2
      panel(q.granite, front, a, b, GRID0, gridTop, 0)
    }
    for (let k = 0; k <= ROWS; k++) {
      const z0 = k === 0 ? GRID0 : sill(k - 1) + fh, z1 = k === ROWS ? gridTop : sill(k)
      for (let i = 0; i < 7; i++) panel(q.granite, front, bayC(i) - fw / 2, bayC(i) + fw / 2, z0, z1, 0)
    }
    for (let k = 0; k < ROWS; k++) for (let i = 0; i < 7; i++) {
      const c = bayC(i)
      recess(q.win, q.granite, back, c - fw / 2, c + fw / 2, sill(k), sill(k) + fh, rd)
    }
  }

  // ---- the loggia, its railings, the parapet and the name
  {
    const back = frame([0, YS + ld], [1, 0])
    for (let i = 0; i <= 7; i++) {
      const a = i === 0 ? XW : bayC(i - 1) + lw / 2, b = i === 7 ? XE : bayC(i) - lw / 2
      panel(q.granite, front, a, b, LOGGIA0, LOGGIA1, 0)
    }
    for (let i = 0; i < 7; i++) {
      const c = bayC(i)
      recess(q.win, q.granite, back, c - lw / 2, c + lw / 2, LOGGIA0, LOGGIA1, ld)
      if (D) {
        panel(q.steel, back, c - lw / 2, c + lw / 2, LOGGIA0 + 1.0, LOGGIA0 + 1.08, ld - 0.2)
        for (let k = 0; k <= 4; k++) {
          const x = c - lw / 2 + 0.05 + k * ((lw - 0.1) / 4)
          panel(q.steel, back, x - 0.03, x + 0.03, LOGGIA0, LOGGIA0 + 1.08, ld - 0.2)
        }
      } else {
        panel(q.steel, back, c - lw / 2, c + lw / 2, LOGGIA0 + 0.95, LOGGIA0 + 1.1, ld - 0.2)
      }
    }
  }
  {
    const { pen, width } = line('TIFFANY & CO.', 0.22, 0.75)
    const H = 8.4 / width, x0 = (XW + XE) / 2 - 4.2, z0 = (LOGGIA1 + PARAPET) / 2 - H / 2
    strokes(q.steel, pen.paths, { width: 0.16, depth: 0.08, place: (u, v, w) => [x0 + u * H, YS - w, z0 + v * H] })
  }

  // ---- the base: string course with rosettes, mezzanine, ground floor
  proud(q.rose, front, XW, XE, MEZZ, GRID0, 0.2)
  if (D) for (let i = 0; i <= 7; i++) disc(q.granite, front, i === 0 ? XW + EDGE / 2 + 0.2 : i === 7 ? XE - EDGE / 2 - 0.2 : bayC(i) - PITCH / 2, (MEZZ + GRID0) / 2, 0.2, 0.22, 8)
  for (let i = 0; i < 7; i++) {
    const c = bayC(i), w = 1.4, z0 = GROUND + 0.9
    proud(q.rose, front, c - w / 2 - 0.3, c + w / 2 + 0.3, z0 - 0.3, z0 + w + 0.3, 0.12)
    panel(q.win, front, c - w / 2, c + w / 2, z0, z0 + w, 0.15)
  }
  if (D) proud(q.rose, front, XW, XE, g(XW), g(XW) + 0.6, 0.1) // a rose plinth
  for (let i = 0; i < 7; i++) {
    if (i === PORTAL) continue
    const c = bayC(i), w = 2.3, z0 = g(c) + 0.6, z1 = 3.9
    proud(q.rose, front, c - w / 2 - 0.25, c + w / 2 + 0.25, z0 - 0.1, z1 + 0.3, 0.12)
    panel(q.win, front, c - w / 2, c + w / 2, z0, z1, 0.15)
    awning(q.roof, front, c - w / 2 - 0.15, c + w / 2 + 0.15, z1 + 0.25, 0.12, D)
  }
  {
    // the rose-granite portal and its deep doors
    const c = bayC(PORTAL), pw = 3.6, dw = 2.2, gz = g(c), zt = GROUND - 0.1, pd = 0.7, dt = gz + 3.9
    proud(q.rose, front, c - pw / 2, c - dw / 2, gz, zt, pd, 0, false)
    proud(q.rose, front, c + dw / 2, c + pw / 2, gz, zt, pd, 0, false)
    proud(q.rose, front, c - dw / 2, c + dw / 2, dt, zt, pd)
    panel(q.door, front, c - dw / 2, c + dw / 2, gz, dt, 0.03)
    if (D) {
      const { pen, width } = line('TIFFANY & CO.', 0.22, 0.75)
      const H = 0.3, L = width * H
      strokes(q.steel, pen.paths, { width: 0.14, depth: 0.04, place: (u, v, w) => [c - L / 2 + u * H, YS - pd - w, dt + 0.45 + v * H] })
    }
  }

  // ---- the roof: penthouse at the rear of the west half, a plant box
  box(q.granite, q.roof, -8.3, -2.5, -0.4, YN - 0.3, PARAPET, 49.1)
  box(q.roof, q.roof, -5.5, -12, 0, -4, PARAPET, 46.5)
  if (D) {
    box(q.roof, q.roof, 2, -14, 6, -10, PARAPET, 45.2)
    box(q.roof, q.roof, 2, 6, 5, 12, PARAPET, 45.0)
  }

  return [
    { part: q.granite, material: GRANITE },
    { part: q.rose, material: ROSE },
    { part: q.win, material: WIN },
    { part: q.steel, material: STEEL },
    { part: q.roof, material: ROOF },
    { part: q.door, material: DOOR },
  ]
}

function box(p: Part, top: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const r = rect(x0, y0, x1, y1)
  walls(p, r, z0, z1)
  cap(top, r, z1)
}
function awning(p: Part, f: F, du0: number, du1: number, z: number, o: number, D: boolean) {
  const out = 1.0, drop = 0.7, val = 0.3
  const a0 = f(du0, o, z), a1 = f(du1, o, z), b0 = f(du0, o + out, z - drop), b1 = f(du1, o + out, z - drop)
  p.quad(b0, b1, a1, a0)
  p.quad(a0, a1, b1, b0)
  p.quad(f(du0, o + out, z - drop - val), f(du1, o + out, z - drop - val), b1, b0)
  if (D) {
    p.tri(a0, f(du0, o + out, z - drop - val), b0)
    p.tri(a1, b1, f(du1, o + out, z - drop - val))
  }
}

// ---------------------------------------------------------------- lettering
// "TIFFANY & CO." in the house's roman capitals (BrokenSphere, wisdomeur):
// centre-lines, cap height 1, with short bracket-less serifs on the stems.
const serif = (p: Pen, x: number, y: number, h = 0.11) => p.moveTo([x - h, y]).lineTo([x + h, y])
const G: Record<string, { w: number; draw: (p: Pen) => void }> = {
  T: { w: 0.66, draw: (p) => { p.moveTo([0, 0.86]).lineTo([0, 1]).lineTo([0.66, 1]).lineTo([0.66, 0.86]); p.moveTo([0.33, 1]).lineTo([0.33, 0]); serif(p, 0.33, 0) } },
  I: { w: 0, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); serif(p, 0, 0); serif(p, 0, 1) } },
  F: { w: 0.5, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.5, 1]).lineTo([0.5, 0.88]); p.moveTo([0, 0.5]).lineTo([0.36, 0.5]); serif(p, 0, 0) } },
  A: { w: 0.76, draw: (p) => { p.moveTo([0, 0]).lineTo([0.38, 1]).lineTo([0.76, 0]); p.moveTo([0.15, 0.36]).lineTo([0.61, 0.36]); serif(p, 0, 0, 0.09); serif(p, 0.76, 0, 0.09) } },
  N: { w: 0.7, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.7, 0]).lineTo([0.7, 1]); serif(p, 0, 0); serif(p, 0.7, 1) } },
  Y: { w: 0.68, draw: (p) => { p.moveTo([0, 1]).lineTo([0.34, 0.48]).lineTo([0.68, 1]); p.moveTo([0.34, 0.48]).lineTo([0.34, 0]); serif(p, 0.34, 0); serif(p, 0, 1, 0.09); serif(p, 0.68, 1, 0.09) } },
  '&': { w: 0.74, draw: (p) => { p.moveTo([0.74, 0]).lineTo([0.2, 0.62]).cubicTo([0.04, 0.82], [0.14, 1.02], [0.32, 1.0]).cubicTo([0.5, 0.98], [0.52, 0.76], [0.36, 0.64]).lineTo([0.14, 0.48]).cubicTo([-0.04, 0.32], [0.04, 0.0], [0.3, 0.0]).cubicTo([0.5, 0.0], [0.62, 0.18], [0.68, 0.4]) } },
  C: { w: 0.64, draw: (p) => { p.moveTo([0.64, 0.82]).cubicTo([0.56, 1.02], [0.0, 1.06], [0.0, 0.5]).cubicTo([0.0, -0.06], [0.56, -0.02], [0.66, 0.2]) } },
  O: { w: 0.76, draw: (p) => { p.circle([0.38, 0.5], 0.38, 0.5, 14) } },
  '.': { w: 0.06, draw: (p) => { p.moveTo([0, 0.0]).lineTo([0.06, 0.06]) } },
}
function line(text: string, gap: number, space: number) {
  const pen = new Pen()
  let x = 0
  for (const ch of text) {
    if (ch === ' ') { x += space - gap; continue }
    const g1 = new Pen(); G[ch].draw(g1)
    pen.add(g1, x)
    x += G[ch].w + gap
  }
  return { pen, width: x - gap }
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Tiffany & Co., 350 Post Street', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 49.1,
    replaces: ['way/35536963'],
  })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
