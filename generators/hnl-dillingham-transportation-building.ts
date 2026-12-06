/**
 * Dillingham Transportation Building, 735 Bishop Street, downtown Honolulu
 * (1929, Lincoln Rogers; restored 1980) — original procedural geometry,
 * CC0-1.0, no textures.
 *   bun generators/hnl-dillingham-transportation-building.ts
 * writes models/hnl-dillingham-transportation-building.glb and .detail.glb.
 *
 * Frame: x across the building (+x = bearing 143.2, the back), y along it
 * (+y = bearing 53.2, mauka along Bishop Street); catalog bearing 53.2. The
 * Bishop Street front is the -x face. Anchor: the centre of the lidar
 * footprint, -157.8630270, 21.3071526 (the OSM outline way/288994868 sits
 * about 3.5 m west and 1 m north of the lidar building, as do its
 * neighbours; the plan here is the OSM shape moved onto the lidar).
 *
 * Identity, in order: a long four-storey Italian Renaissance block on
 * Bishop Street; a tall ground storey of tan cast stone, arcaded, under three
 * storeys of pale grey-green stucco with red-framed windows; three
 * pavilions (the two end wings and the entrance in the middle) stand
 * forward, and between them the arcade runs out as a one-storey loggia
 * with a balustraded terrace and urns on its roof; tan quoins at the
 * pavilion corners; a deep painted eave and low hipped roofs of red tile.
 *
 * Evidence
 * - OSM way/288994868 (outline, 4 levels, height 20; no parts).
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020), 1 m grid. Base:
 *   NAVD88 2.3 m (z = 0). Measured: eaves 18.0; the hipped roofs' ridges
 *   20.0-20.2 along the middle; a raised block behind the entrance pavilion
 *   to 22-23; the loggia roof 6.7-7.0 (with urns to 9) in front of the
 *   upper wall, which stands 3.6 m back from the pavilions; footprint 23 x
 *   88 m.
 * - Colours sampled from sunlit photos: stucco #d9d8c2, cast stone
 *   #c6a286-#d0b38f, red tile and the painted soffit at the eave.
 *
 * Photos (evidence), all w_lemay, CC BY-SA 2.0, "Dillingham Transportation
 * Building, Bishop Street, Honolulu, HI" (May 2022):
 *  - https://www.flickr.com/photos/59081381@N03/52248301474 (the south-west
 *    end wing and the long front receding)
 *  - https://www.flickr.com/photos/59081381@N03/52248521745 (the entrance
 *    pavilion, the loggia and terrace)
 *  - https://www.flickr.com/photos/59081381@N03/52247049757 (the front, a
 *    bay of the loggia and the north-east wing)
 * and Dillingham-transportation-building-upperside.JPG, Joel Bradshaw,
 * public domain (the terrace, urns and upper wall)
 * https://commons.wikimedia.org/wiki/File:Dillingham-transportation-building-upperside.JPG
 * No commercial imagery.
 *
 * Estimated: storey heights (ground 5.6 m to the cornice, three of 3.7 m to
 * the eave, fitted to the measured eave); window sizes and spacing; the
 * arcade counts (five arches a bay, three on each wing front) from the
 * photos; the back (south-east) face, which abuts other buildings.
 *
 * Low model: the stepped plan, stone ground storey with the arcades and
 * doors as panels, terrace and balustrade, stucco upper storeys with
 * windows grouped three storeys to a panel, quoins and the frieze, hipped tile roofs with the eave soffit.
 * Detail model adds: the projecting cornice and frieze, window sills and
 * heads, balustrade posts and urns, the arcade piers.
 * Left out: the painted soffit pattern, roundels, lettering, lamps, palms.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, archPanel, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-dillingham-transportation-building'
const ANCHOR: [number, number] = [21.3071526, -157.863027]
const BEARING = 53.2

type M = { stucco: Part; stone: Part; tile: Part; win: Part; shade: Part; door: Part }
const mats = (): M => ({ stucco: new Part(), stone: new Part(), tile: new Part(), win: new Part(), shade: new Part(), door: new Part() })

// plan (metres): pavilion fronts at x = -11.6, the upper wall between them at -8.0
const XW = -11.6, XB = -8.0, XE = 11.6, XM = 9.0, Y1 = 43.0, YW = 27.7, YC = 7.9
const CORNICE = 6.2, GROUND = 5.6, BAL = 7.1, FL = 3.73, EAVE = 17.4, SLOPE = 0.24, OVER = 0.7

const UPPER: XY[] = [[XE, -Y1], [XE, -YW], [XM, -YW], [XM, YW], [XE, YW], [XE, Y1], [XW, Y1], [XW, YW], [XB, YW], [XB, YC], [XW, YC], [XW, -YC], [XB, -YC], [XB, -YW], [XW, -YW], [XW, -Y1]]
const GROUND_RING: XY[] = [[XE, -Y1], [XE, -YW], [XM, -YW], [XM, YW], [XE, YW], [XE, Y1], [XW, Y1], [XW, -Y1]]

const edgeFrame = (a: XY, b: XY): [F, number] => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L]), L]
}
const quad = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))

/** A hipped roof over a rectangle, eave at z0, with its soffit and fascia. */
function hip(m: M, x0: number, x1: number, y0: number, y1: number, z0: number, fascia = 0.25) {
  const alongY = y1 - y0 >= x1 - x0
  const h = (alongY ? x1 - x0 : y1 - y0) / 2, zr = z0 + h * SLOPE
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const A: V3 = [x0, y0, z0], B: V3 = [x1, y0, z0], C: V3 = [x1, y1, z0], D: V3 = [x0, y1, z0]
  if (alongY) {
    const R0: V3 = [cx, y0 + h, zr], R1: V3 = [cx, y1 - h, zr]
    face(m.tile, [A, D, R1, R0], [-1, 0, 1]); face(m.tile, [B, C, R1, R0], [1, 0, 1])
    face(m.tile, [A, B, R0], [0, -1, 1]); face(m.tile, [D, C, R1], [0, 1, 1])
  } else {
    const R0: V3 = [x0 + h, cy, zr], R1: V3 = [x1 - h, cy, zr]
    face(m.tile, [A, B, R1, R0], [0, -1, 1]); face(m.tile, [D, C, R1, R0], [0, 1, 1])
    face(m.tile, [A, D, R0], [-1, 0, 1]); face(m.tile, [B, C, R1], [1, 0, 1])
  }
  const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  walls(m.tile, r, z0 - fascia, z0)
  cap(m.tile, r, z0 - fascia, false)
}

function ground(m: M, det: boolean) {
  walls(m.stone, GROUND_RING, 0, CORNICE)
  for (let i = 0; i < GROUND_RING.length; i++) {
    const [f, L] = edgeFrame(GROUND_RING[i], GROUND_RING[(i + 1) % GROUND_RING.length])
    const nx = f.n[0], ny = f.n[1]
    if (det && L > 4) fbox(m.stone, f, -0.2, L + 0.2, 0, 0.25, GROUND, CORNICE, 'bk')
    if (nx < -0.9) {
      // the Bishop Street front, s = 0 at the north end
      const arches = (s0: number, s1: number, n: number, w: number) => {
        const pitch = (s1 - s0) / n
        for (let k = 0; k < n; k++) {
          const s = s0 + (k + 0.5) * pitch
          archPanel(m.shade, f, s, w, 0, 3.5, 0.05, det ? 10 : 6)
          if (det) fbox(m.stone, f, s - pitch / 2 - 0.35, s - pitch / 2 + 0.35, 0, 0.3, 0, GROUND, 'bk')
        }
      }
      const wing = Y1 - YW, bay = YW - YC
      arches(0.8, wing - 0.8, 3, 3.2)
      arches(wing, wing + bay, 5, 2.9)
      const c0 = wing + bay, cm = c0 + YC
      archPanel(m.door, f, cm, 3.0, 0, 3.4, 0.05, det ? 10 : 6)
      quad(m.door, f, cm - 5.0, cm - 3.2, 0.05, 0, 3.6)
      quad(m.door, f, cm + 3.2, cm + 5.0, 0.05, 0, 3.6)
      arches(c0 + 2 * YC, c0 + 2 * YC + bay, 5, 2.9)
      arches(L - wing + 0.8, L - 0.8, 3, 3.2)
    } else if (Math.abs(ny) > 0.9) {
      // the end faces: arched windows
      for (let k = 0; k < 4; k++) archPanel(m.win, f, 3.5 + k * ((L - 7) / 3), 1.6, 1.0, 3.1, 0.05, det ? 8 : 4)
    } else if (L > 6) {
      for (let s = 2.5; s < L - 1.5; s += 3.2) quad(m.win, f, s - 0.6, s + 0.6, 0.05, 1.2, 3.8)
    }
  }
  // the loggia roofs: terraces with a balustrade and urns
  for (const sg of [1, -1]) {
    const ya = sg > 0 ? YC : -YW, yb = sg > 0 ? YW : -YC
    cap(m.stone, [[XW, ya], [XB, ya], [XB, yb], [XW, yb]], CORNICE)
    const f = frame([XW, yb], [0, -1])
    const L = yb - ya
    fbox(m.stone, f, 0, L, -0.35, 0.05, CORNICE, BAL, 'b')
    if (det) for (let k = 0; k <= 4; k++) {
      const s = 0.5 + (k * (L - 1)) / 4
      fbox(m.stone, f, s - 0.35, s + 0.35, -0.4, 0.1, BAL, BAL + 0.5, 'b')
      fbox(m.stone, f, s - 0.3, s + 0.3, -0.35, 0.05, BAL + 0.5, BAL + 1.4, 'b')
    }
  }
}

function upper(m: M, det: boolean) {
  walls(m.stucco, UPPER, CORNICE, EAVE)
  for (let i = 0; i < UPPER.length; i++) {
    const [f, L] = edgeFrame(UPPER[i], UPPER[(i + 1) % UPPER.length])
    // the frieze under the eave
    if (det) fbox(m.stone, f, -0.15, L + 0.15, 0, 0.15, EAVE - 0.8, EAVE, 'bk')
    else quad(m.stone, f, 0, L, 0.04, EAVE - 0.8, EAVE)
    if (L < 6) continue
    // quoins at the corners
    for (const s of [0, L - 0.9]) {
      if (det) for (let z = CORNICE; z < EAVE - 0.8 - 0.1; z += 0.7) fbox(m.stone, f, s + ((Math.round((z - CORNICE) / 0.7) % 2) ? 0.2 : 0), s + 0.9, 0, 0.06, z, z + 0.6, 'bk')
      else quad(m.stone, f, s, s + 0.9, 0.04, CORNICE, EAVE - 0.8)
    }
    // windows, three storeys (counted in the photos; OSM says 4 levels with
    // the ground storey): one panel a window in detail, the three storeys as
    // one panel in low (STYLE: no dot grids at map distance)
    const c = Math.max(1, Math.round((L - 2.4) / 2.7)), pitch = (L - 2.4) / c
    for (let k = 0; k < 3; k += det ? 1 : 3) {
      const z = CORNICE + k * FL
      for (let j = 0; j < c; j++) {
        const s = 1.2 + (j + 0.5) * pitch
        quad(m.win, f, s - 0.52, s + 0.52, 0.03, z + 0.7, z + (det ? 0 : 2 * FL) + 2.85)
        if (det) {
          fbox(m.stone, f, s - 0.7, s + 0.7, 0, 0.12, z + 0.57, z + 0.7, 'bk')
          fbox(m.stone, f, s - 0.62, s + 0.62, 0, 0.08, z + 2.85, z + 3.05, 'bk')
        }
      }
    }
  }
}

function roofs(m: M) {
  hip(m, XB - OVER, XM + OVER, -Y1 - OVER, Y1 + OVER, EAVE)
  for (const sg of [1, -1]) hip(m, XW - OVER, XE + OVER, sg > 0 ? YW - OVER : -Y1 - OVER, sg > 0 ? Y1 + OVER : -YW + OVER, EAVE)
  hip(m, XW - OVER, XM + OVER, -YC - OVER, YC + OVER, EAVE)
  // the raised block behind the entrance pavilion (lidar 22-23 m)
  const r: XY[] = [[2, -8], [10, -8], [10, 8], [2, 8]]
  walls(m.stucco, r, EAVE, 21.6)
  hip(m, 1.6, 10.4, -8.4, 8.4, 21.6, 0.2)
}

function build(det: boolean): M {
  const m = mats()
  ground(m, det)
  upper(m, det)
  roofs(m)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.stucco, material: finish('dillingham-stucco', 0xd5d5bf) },
    { part: m.stone, material: finish('dillingham-cast-stone', 0xcaa785) },
    { part: m.tile, material: finish('dillingham-tile', 0x9a5538) },
    { part: m.win, material: PALETTE.window },
    { part: m.shade, material: finish('dillingham-arcade-shade', 0x4a3f36) },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Dillingham Transportation Building', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 22.7 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
