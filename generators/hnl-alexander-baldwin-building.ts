/**
 * Alexander & Baldwin Building, 822 Bishop Street, downtown Honolulu
 * (1929, C. W. Dickey and Hart Wood) — original procedural geometry,
 * CC0-1.0, no textures.
 *   bun generators/hnl-alexander-baldwin-building.ts
 * writes models/hnl-alexander-baldwin-building.glb and .detail.glb.
 *
 * Frame: x across the building (+x = bearing 142.9, the Bishop Street
 * front), y along it (+y = bearing 52.9); catalog bearing 52.9. Anchor: the
 * centre of the lidar roof, -157.8626438, 21.3079774 (the OSM outline
 * way/822303130 sits about 2.5 m west and 1.5 m north of the lidar
 * building, as do its neighbours; the plan here is the lidar's).
 *
 * Identity, in order: a long four-storey block of buff cast stone under a
 * deep hipped roof with very wide bracketed eaves; the top storey an open
 * lanai all round, behind a pierced balustrade and a row of posts; a
 * two-storey recessed portico of four square columns in the middle of the
 * Bishop Street front, under an entablature with roundels; windows in
 * pilastered bays, a heavy cornice under the lanai.
 *
 * Evidence
 * - OSM way/822303130 (outline, 4 levels, height 26, roof:shape hipped; no
 *   parts).
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020), 1 m grid. Base:
 *   NAVD88 2.3 m (z = 0). Measured: the roof 24.8 x 63.5 m over the eaves;
 *   eave edge about 19-20; ridge 26.1, 40 m long (y -20 to +21), so a
 *   hipped roof of even pitch (about 29 degrees). A separate two-storey
 *   building (10-12 m) adjoins the back (north-west) side.
 * - Colours sampled from sunlit photos: wall #d2bda1-#d8c7a3; the roof
 *   tile from the eave edge (reddish brown); the roof itself is not seen
 *   in any open photo, so its colour is estimated.
 *
 * Photos (evidence), all w_lemay, CC BY-SA 2.0, "Alexander and Baldwin
 * Building, Bishop Street, Honolulu, HI" (May 2022):
 *  - https://www.flickr.com/photos/59081381@N03/52247046497 (the whole
 *    Bishop Street front)
 *  - https://www.flickr.com/photos/59081381@N03/52247063547 (the west
 *    corner: lanai, eaves and brackets)
 *  - https://www.flickr.com/photos/59081381@N03/52248303499 (the portico)
 * and HABS HI-531 (James W. Rosenthal, public domain), "Perspective view of
 * northeast and southeast elevations"
 * https://commons.wikimedia.org/wiki/File:Perspective_view_of_northeast_and_southeast_elevations_-_Alexander_and_Baldwin_Building,_822_Bishop_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI-531-1.tif
 * No commercial imagery.
 *
 * Estimated: the eave depth (2.4 m) and so the wall line inside the
 * measured roof; storey heights (ground 5.2, second 4.0, entablature 1.6,
 * third 3.6, cornice 0.6, lanai 3.6 to the soffit at 18.6); the portico
 * (18 m wide, 3 m deep, four 1.3 m columns); window sizes and spacing; the
 * slight skew of the south-west end in OSM is left square.
 *
 * Low model: the block with its portico and columns, windows (ground and
 * second storey one panel a bay), the cornice, the dark lanai behind its
 * balustrade and posts, the soffit, fascia and hipped roof.
 * Detail model adds: a window a storey, the entablature over the portico,
 * the eave brackets, pilasters between the window bays, column caps.
 * Left out: the roundels and fretwork, lanterns, flags, the downspouts.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-alexander-baldwin-building'
const ANCHOR: [number, number] = [21.3079774, -157.8626438]
const BEARING = 52.9

type M = { stone: Part; shade: Part; tile: Part; win: Part; door: Part }
const mats = (): M => ({ stone: new Part(), shade: new Part(), tile: new Part(), win: new Part(), door: new Part() })

const X = 10.0, Y = 29.3, RX = 12.4, RY = 31.75 // walls and roof edge, half sizes
const PY = 9.0, PD = 3.0 // portico half width and depth
const G = 5.2, S2 = 9.2, ENT = 10.8, T3 = 14.4, CORN = 15.0, BAL = 16.0, TOP = 18.6, EAVE = 19.0, RIDGE = 26.1
const LANAI = 1.6 // the lanai's depth behind the balustrade

const RECT: XY[] = [[X, -Y], [X, Y], [-X, Y], [-X, -Y]]
const NOTCH: XY[] = [[X, -Y], [X, -PY], [X - PD, -PY], [X - PD, PY], [X, PY], [X, Y], [-X, Y], [-X, -Y]]

const edgeFrame = (a: XY, b: XY): [F, number] => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L]), L]
}
const quad = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
const grow = (r: XY[], d: number): XY[] => r.map(([x, y]) => [x + Math.sign(x) * d, y + Math.sign(y) * d])

function body(m: M, det: boolean) {
  walls(m.stone, NOTCH, 0, S2)
  walls(m.stone, RECT, S2, CORN)
  // portico: ceiling, columns, doors and the windows over them
  cap(m.stone, [[X - PD, -PY], [X, -PY], [X, PY], [X - PD, PY]], S2, false)
  const back = frame([X - PD, -PY], [0, 1])
  for (const y of [-5.4, -1.8, 1.8, 5.4]) {
    const r: XY[] = [[X - 1.35, y - 0.65], [X - 0.05, y - 0.65], [X - 0.05, y + 0.65], [X - 1.35, y + 0.65]]
    walls(m.stone, r, 0, S2)
    if (det) { const c: XY[] = [[X - 1.5, y - 0.8], [X, y - 0.8], [X, y + 0.8], [X - 1.5, y + 0.8]]; walls(m.stone, c, S2 - 0.6, S2); cap(m.stone, c, S2 - 0.6, false) }
  }
  // the portico's back wall stands in shade behind the columns
  quad(m.shade, back, 0, 2 * PY, 0.06, 0, S2)
  for (const y of [-3.6, 0, 3.6]) {
    quad(m.door, back, y + PY - 0.9, y + PY + 0.9, 0.12, 0, 3.6)
    quad(m.win, back, y + PY - 1.1, y + PY + 1.1, 0.12, 4.8, 8.4)
  }
  if (det) {
    const f = frame([X, -PY - 1.2], [0, 1])
    fbox(m.stone, f, 0, 2 * PY + 2.4, 0, 0.35, S2, ENT, 'k')
  }
  // windows on every face
  for (let i = 0; i < 4; i++) {
    const [f, L] = edgeFrame(RECT[i], RECT[(i + 1) % 4])
    const front = f.n[0] > 0.9, back = f.n[0] < -0.9
    const c = Math.round((L - 2) / 3.4), pitch = (L - 2) / c
    for (let j = 0; j < c; j++) {
      const s = 1 + (j + 0.5) * pitch
      const inPortico = front && Math.abs(s - L / 2) < PY + 1.2
      // the back faces a two-storey neighbour: windows only above it
      if (!inPortico && !back) {
        if (det) { quad(m.win, f, s - 0.65, s + 0.65, 0.04, 1.2, 4.2); quad(m.win, f, s - 0.65, s + 0.65, 0.04, 5.8, 8.4) }
        else quad(m.win, f, s - 0.65, s + 0.65, 0.04, 1.2, 8.4)
      }
      quad(m.win, f, s - 0.65, s + 0.65, 0.04, ENT + 0.6, T3 - 0.6)
      if (det && j > 0 && !inPortico) fbox(m.stone, f, s - pitch / 2 - 0.3, s - pitch / 2 + 0.3, 0, 0.12, 0.6, T3, 'bk')
    }
    // the cornice under the lanai, and a band at the second-storey head
    fbox(m.stone, f, -0.4, L + 0.4, 0, 0.4, T3, CORN, 'k')
    if (det) fbox(m.stone, f, -0.1, L + 0.1, 0, 0.12, S2, S2 + 0.5, 'k')
  }
}

function lanai(m: M, det: boolean) {
  const inner = grow(RECT, -LANAI)
  walls(m.win, inner, CORN, TOP)
  // the lanai floor (top of the cornice band) between the face and the back wall
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    face(m.stone, [[RECT[i][0], RECT[i][1], CORN], [RECT[j][0], RECT[j][1], CORN], [inner[j][0], inner[j][1], CORN], [inner[i][0], inner[i][1], CORN]], [0, 0, 1])
  }
  for (let i = 0; i < 4; i++) {
    const [f, L] = edgeFrame(RECT[i], RECT[(i + 1) % 4])
    // the pierced balustrade
    fbox(m.stone, f, 0, L, -0.3, 0, CORN, BAL, 'b')
    if (det) for (let s = 0.9; s < L - 0.6; s += 0.9) quad(m.win, f, s - 0.3, s, 0.03, CORN + 0.35, BAL - 0.25)
    // posts
    const n = Math.round(L / 3.6)
    for (let k = 0; k <= n; k++) {
      const s = Math.min(L - 0.3, Math.max(0.3, (k * L) / n))
      if (k === n) continue
      fbox(m.stone, f, s - 0.3, s + 0.3, -0.6, 0, BAL, TOP, 'bt')
    }
  }
}

function roof(m: M, det: boolean) {
  const r: XY[] = [[-RX, -RY], [RX, -RY], [RX, RY], [-RX, RY]]
  cap(m.stone, r, TOP, false) // the soffit, and the lanai ceiling
  walls(m.tile, r, TOP, EAVE)
  const A: V3 = [-RX, -RY, EAVE], B: V3 = [RX, -RY, EAVE], C: V3 = [RX, RY, EAVE], D: V3 = [-RX, RY, EAVE]
  const R0: V3 = [0, -RY + RX, RIDGE], R1: V3 = [0, RY - RX, RIDGE]
  face(m.tile, [A, D, R1, R0], [-1, 0, 1]); face(m.tile, [B, C, R1, R0], [1, 0, 1])
  face(m.tile, [A, B, R0], [0, -1, 1]); face(m.tile, [D, C, R1], [0, 1, 1])
  // the brackets under the eave
  if (det) for (let i = 0; i < 4; i++) {
    const [f, L] = edgeFrame(RECT[i], RECT[(i + 1) % 4])
    for (let s = 0.9; s < L; s += 1.8) fbox(m.stone, f, s - 0.12, s + 0.12, 0, RX - X - 0.1, TOP - 0.45, TOP, 'kt')
  }
}

function build(det: boolean): M {
  const m = mats()
  body(m, det)
  lanai(m, det)
  roof(m, det)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.stone, material: finish('ab-cast-stone', 0xd6c3a3) },
    { part: m.shade, material: finish('ab-portico-shade', 0x9c8a70) },
    { part: m.tile, material: finish('ab-tile', 0x8a5a48) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Alexander & Baldwin Building', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: RIDGE })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
