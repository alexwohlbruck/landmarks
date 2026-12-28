/**
 * Z. Smith Reynolds Library, Wake Forest University, Winston-Salem (1956,
 * rear wing 1991): procedural, CC0-1.0.
 * bun generators/wsnc-reynolds-library.ts writes models/wsnc-reynolds-library.glb
 * and models/wsnc-reynolds-library.detail.glb (same frame and materials).
 *
 * Identity: OSM way/31273727, name and website zsr.wfu.edu; the lettering
 * over the portico reads "THE Z. SMITH REYNOLDS LIBRARY" (z3, z4). The 1991
 * wing (the date is cut in the portico's base, z3) joins the old block along
 * its whole back under a roofed-over atrium, so the two are one model.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 322 (mirror
 * fit of the lidar roof); x = 0 on the portico's axis, the portico faces +y
 * (north-west). OSM's outline is the lidar's shape set about 3 m to +x and
 * 4 m to -y of it; the anchor puts the model on OSM's outline.
 * Ground: about 7.7 beside the front, 6.2 at the portico's door and 5.5 to
 * 6.0 round the back, in metres above the lidar grid's lowest ground (278.94 m).
 * L(h) turns those into model heights. y = 0 is where the map stands the model:
 * 0.3 m under the lowest ground its terrain has there (281.4 m), a dip inside
 * the building about 3 m below the ground outside; walls run down to it. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017).
 * Old block 70 x 33 m, parapet 22.2, flat roof 21.5; main gable 53 m long,
 * eaves 24.5, ridge 28.9; four chimneys 31.9; the lower end roofs 24.0;
 * portico and rear cross gable 12.4 m wide, ridge 26.7; cupola pedestal
 * 30.9, cornice 35.9, drum 37.7, dome 39.4, tip 45.4; atrium roof ridge
 * 24.6; rear block 22.2; rear gable 26.9 with a plant well in its north
 * slope; bow-fronted terrace 22.2 with a recess at 17.3; shoulders 17.2;
 * loading-dock roof 10. A 12 m strip beside the dock is in the lidar but not
 * in the aerial (a parked lorry) and is left out.
 * Measured from z2 and z3 against the lidar heights: storey, string-course,
 * window, column, entablature and balcony heights; window spacing 3.07 m.
 *
 * Photos (evidence):
 *  z1 "ZSR ACB.jpg", Jijithecat, public domain
 *     https://commons.wikimedia.org/wiki/File:ZSR_ACB.jpg
 *     — the front in daylight: brick, cream, limestone, green roof, cupola.
 *  z2 "ZSR Library at Twilight.jpg", Z. Smith Reynolds Library, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:ZSR_Library_at_Twilight.jpg
 *     — the whole front: bays, quoins, bands, chimneys, cupola; lit at night.
 *  z3 "ZSR Wake Forest Library in 2025.jpg", Matcasti, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:ZSR_Wake_Forest_Library_in_2025.jpg
 *     — the portico close up: paired Ionic columns, balcony, both doorways.
 *  z4 "Z. Smith Reynolds Library - Wake Forest University.jpg", Matcasti, CC0
 *     https://commons.wikimedia.org/wiki/File:Z._Smith_Reynolds_Library_-_Wake_Forest_University.jpg
 *     — the same portico.
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: green copper roofs, tan flat
 * roofs, white atrium roof.
 * Night (z2): warm windows, the cupola floodlit from inside.
 *
 * Estimated: no open photo shows the sides or the back. Their windows repeat
 * the front's rhythm and bands; no doors are drawn there. The atrium's end
 * walls are plain.
 * Left out: the frieze lettering, fluting, roof vents, wall lanterns, the
 * planter walls in front.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, archBand, archShape, capRing, extrudeShape, flatShape, lathe, prism, rect } from './sea-tacoma-union-station'
import { box, column } from './nash-tennessee-state-capitol'
import { type Glazing, emit, parapet, rectS, roundWindow, sash, slab } from './wsnc-wait-chapel'

const L = (h: number) => h - 2.15

/**
 * A gabled roof with closed ends. Across: from c0 to c1 (eave to eave);
 * along: from a0 to a1, running east-west (`x`) or north-south (`y`). The
 * metal slopes stand on a cream cornice; the gable ends are filled with
 * `infill`, set `lip` metres back at each end.
 */
export function gableRoof(metal: Part, trim: Part, infill: Part, axis: 'x' | 'y', a0: number, a1: number, c0: number, c1: number, ze: number, zr: number, o: { t?: number; lip?: number; band?: number } = {}) {
  const t = o.t ?? 0.2, lip = o.lip ?? 0.5, band = o.band ?? 0.35, m = (c0 + c1) / 2, k = (zr - ze) / (m - c0)
  const sweep = (p: Part, sec: XY[], u0: number, u1: number) => {
    const hi: Face = axis === 'x' ? { o: [u1, 0, 0], n: [1, 0] } : { o: [0, u1, 0], n: [0, 1] }
    const lo: Face = axis === 'x' ? { o: [u0, 0, 0], n: [-1, 0] } : { o: [0, u0, 0], n: [0, -1] }
    const flip = (s: XY[]) => s.map(([c, z]) => [-c, z] as XY)
    // on a face looking east s runs north; on one looking north it runs west
    extrudeShape(p, hi, axis === 'x' ? sec : flip(sec), u0 - u1, 0)
    flatShape(p, lo, axis === 'x' ? flip(sec) : sec, 0)
  }
  const chev = (dz: number, th: number, g: number): XY[] => [[c0 + g, ze + dz + k * g], [c0 + g, ze + dz + k * g - th], [m, zr + dz - th], [c1 - g, ze + dz + k * g - th], [c1 - g, ze + dz + k * g], [m, zr + dz]]
  sweep(metal, chev(0, t, 0), a0, a1)
  sweep(trim, chev(-t, band, 0.08), a0 + 0.06, a1 - 0.06)
  const g = 0.5, zi = ze - t - band + k * g + 0.02
  sweep(infill, [[c0 + g, zi], [c1 - g, zi], [m, zr - t - band + 0.02]], a0 + lip, a1 - lip)
}

function build(D: boolean) {
  const brick = new Part(), trim = new Part(), stone = new Part(), copper = new Part(), flat = new Part(), win = new Part()
  const g: Glazing = { trim, win, detail: D }
  const N = (y: number, x = 0): Face => ({ o: [x, y, 0], n: [0, 1] }), Sf = (y: number, x = 0): Face => ({ o: [x, y, 0], n: [0, -1] })
  const EW = (sx: number, x: number, y = 0): Face => ({ o: [sx * x, y, 0], n: [sx, 0] })
  /** The three storeys of sash windows at s. */
  const stack = (f: Face, s: number, ground = true) => {
    sash(g, f, s, 1.5, L(17.55), L(20.4))
    sash(g, f, s, 1.5, L(12.75), L(15.6))
    if (ground) sash(g, f, s, 1.45, L(8.3), L(10.4))
  }
  /** The limestone bands round a ring: plinth, two string courses and the band above the top windows. */
  const bands = (r: XY[]) => {
    const grow = (d: number): XY[] => { const cx = (r[0][0] + r[2][0]) / 2, cy = (r[0][1] + r[2][1]) / 2; return r.map(([x, y]) => [x + Math.sign(x - cx) * d, y + Math.sign(y - cy) * d] as XY) }
    slab(stone, grow(0.1), L(7.55), L(7.85))
    slab(stone, grow(0.14), L(11.3), L(11.75))
    if (D) slab(stone, grow(0.08), L(12.2), L(12.42))
    slab(stone, grow(0.12), L(20.75), L(21.05))
  }
  /** A flat-roofed brick block with a limestone coping. */
  const block = (r: XY[]) => {
    prism(brick, null, r, 0, L(21.5), 0)
    capRing(flat, r, L(21.5))
    parapet(brick, r, L(21.5), L(21.9), 0.45)
    parapet(stone, r, L(21.9), L(22.2), 0.45)
    bands(r)
  }

  // ------------------------------------------------------------ the 1956 block
  const FY = 34.2
  const old = rect(-35, 1.4, 35, FY)
  block(old)
  for (const sx of [-1, 1]) {
    // the quoined bay near each end stands a little forward
    const x0 = sx > 0 ? 20.9 : -25.4, x1 = x0 + 4.5
    box(brick, x0, FY - 0.5, x1, FY + 0.3, 0, L(21.9), null)
    slab(stone, rect(x0 - 0.05, FY - 0.5, x1 + 0.05, FY + 0.38), L(21.88), L(22.28))
    for (const [a, b] of [[7.55, 7.85], [11.3, 11.75], [20.75, 21.05]]) box(stone, x0 - 0.04, FY - 0.4, x1 + 0.04, FY + 0.42, L(a), L(b))
    const q = (x: number, inner: number) => {
      if (!D) box(stone, Math.min(x, x + inner * 0.75), FY - 0.2, Math.max(x, x + inner * 0.75), FY + 0.37, L(11.75), L(20.75))
      else for (let k = 0; k < 15; k++) { const w = k % 2 ? 0.55 : 0.95; box(stone, Math.min(x - inner * 0.05, x + inner * w), FY - 0.2, Math.max(x - inner * 0.05, x + inner * w), FY + 0.37, L(11.78 + k * 0.6), L(11.78 + k * 0.6 + 0.52)) }
    }
    q(x0, 1); q(x1, -1)
    for (const s of [6.95, 9.95, 13.0, 16.1, 19.1, 27.5, 30.8]) stack(N(FY), -sx * s)
    stack(N(FY + 0.3), -sx * 23.15)
    // sides: the front's rhythm, estimated
    for (const y of [4.6, 7.9, 11.2, 24.5, 27.8, 31.1]) stack(EW(sx, 35), sx * y)
    for (const y of [14.6, 17.7, 20.8]) stack(EW(sx, 35), sx * y)
    // back walls beside the atrium
    for (const s of [28.9, 32.2]) stack(Sf(1.4), sx * s)
    // the low roof running out to each end, and the plant boxes on the flat roof
    gableRoof(copper, trim, brick, 'x', sx > 0 ? 26 : -35.05, sx > 0 ? 35.05 : -26, 13.9, 21.5, L(22.45), L(24.05), { lip: 0.35, band: 0.25 })
    box(brick, sx > 0 ? 27 : -35 + 0.1, 14.4, sx > 0 ? 35 - 0.1 : -27, 21, L(21.4), L(22.1), null)
    box(flat, sx > 0 ? 20.9 : -26.0, 26.0, sx > 0 ? 26.0 : -20.9, 32.2, L(21.4), L(22.8), flat)
    box(flat, sx > 0 ? 20.9 : -26.0, 5.6, sx > 0 ? 26.0 : -20.9, 9.4, L(21.4), L(22.8), flat)
  }
  // the long main gable on its attic wall
  box(brick, -26.2, 10.4, 26.2, 24.9, L(21.4), L(24.24), null)
  for (const [a, b] of [[10.1, 10.6], [24.7, 25.2]]) box(trim, -26.1, a, 26.1, b, L(23.35), L(24.1), null)
  gableRoof(copper, trim, brick, 'x', -26.7, 26.7, 9.75, 25.55, L(24.5), L(28.95))
  // chimneys: a pair at each gable end, joined by a lower wall
  for (const sx of [-1, 1]) {
    for (const [y0, y1] of [[13.4, 16.6], [18.6, 21.9]]) {
      box(brick, sx * 25.5 - 0.85, y0, sx * 25.5 + 0.85, y1, L(22), L(31.2), null)
      slab(stone, rect(sx * 25.5 - 0.98, y0 - 0.13, sx * 25.5 + 0.98, y1 + 0.13), L(31.2), L(31.55))
      slab(stone, rect(sx * 25.5 - 0.78, y0 + 0.07, sx * 25.5 + 0.78, y1 - 0.07), L(31.55), L(31.9))
    }
    box(brick, sx * 25.5 - 0.6, 16.5, sx * 25.5 + 0.6, 18.7, L(22), L(29.25), stone)
  }
  // rear cross gable, down to the atrium
  box(brick, -5.8, 0.4, 5.8, 12, L(21.4), L(24.1), null)
  gableRoof(copper, trim, brick, 'y', -0.5, 17.6, -6.3, 6.3, L(24.5), L(26.7))

  // ------------------------------------------------------------ portico
  const PF = 40.3, DECK = L(11.65), COL = L(12.45), CAP = L(20.8), W = 5.95
  box(stone, -W, FY - 0.3, W, PF, 0, DECK)
  for (const [a, b] of [[-W - 0.12, -1.35], [1.35, W + 0.12]]) slab(stone, rect(a, FY - 0.2, b, PF + 0.12), L(6.0), L(7.4))
  // doorway: leaves and transom under an entablature on half columns, carrying the balcony
  const door = N(PF)
  extrudeShape(trim, door, rectS(0, 2.45, L(6.2), L(10.35)), 0, 0.08)
  flatShape(win, door, rectS(0, 2.0, L(8.95), L(10.15)), 0.12)
  for (const s of [-0.5, 0.5]) flatShape(win, door, rectS(s, 0.62, L(7.1), L(8.35)), 0.12)
  if (D) {
    for (const u of [-0.5, 0, 0.5]) flatShape(trim, door, rectS(u, 0.06, L(8.95), L(10.15)), 0.15)
    flatShape(trim, door, rectS(0, 2.0, L(9.52), L(9.58)), 0.15)
    flatShape(stone, door, rectS(0, 0.05, L(6.2), L(8.6)), 0.12)
  }
  for (const sx of [-1, 1]) {
    lathe(stone, sx * 1.75, PF + 0.12, [[0.33, L(7.0)], [0.29, L(10.15)]], D ? 14 : 8)
    box(stone, sx * 1.75 - 0.42, PF - 0.1, sx * 1.75 + 0.42, PF + 0.52, 0, L(7.0))
    box(stone, sx * 1.75 - 0.42, PF - 0.1, sx * 1.75 + 0.42, PF + 0.46, L(10.15), L(10.4))
  }
  box(stone, -2.35, PF - 0.1, 2.35, PF + 0.55, L(10.4), L(11.2))
  box(stone, -2.6, PF - 0.1, 2.6, PF + 0.75, L(11.2), DECK)
  // balustrade between the pedestals
  box(stone, -2.6, PF + 0.3, 2.6, PF + 0.6, L(12.3), L(12.5))
  box(stone, -2.6, PF + 0.32, 2.6, PF + 0.58, DECK, L(11.8))
  if (D) for (let k = 0; k <= 12; k++) { const x = -2.4 + k * 0.4; lathe(stone, x, PF + 0.45, [[0.07, L(11.8)], [0.12, L(11.98)], [0.06, L(12.3)]], 6) }
  else box(stone, -2.5, PF + 0.4, 2.5, PF + 0.5, L(11.8), L(12.3), null)
  for (const sx of [-1, 1]) box(stone, sx * 2.55 - 0.15, PF - 0.1, sx * 2.55 + 0.15, PF + 0.62, DECK, L(12.5))
  // paired columns on pedestals, with quoins on the wall behind
  for (const x of [-5.0, -3.25, 3.25, 5.0]) {
    box(stone, x - 0.75, PF - 1.45, x + 0.75, PF, DECK, COL)
    column(stone, stone, x, PF - 0.75, 0.54, COL, CAP, { segs: D ? 20 : 10, flare: true, capH: 0.6, base: 0.22, ax: 1.3, ay: 1.2 })
    if (D) for (const sy of [-1, 1]) for (const v of [-0.52, 0.52]) // the volutes
      extrudeShape(stone, sy > 0 ? N(PF - 0.75, x) : Sf(PF - 0.75, x), arc(v, L(20.42), 0.27, 0, 360, 10).slice(0, -1) as XY[], 0, 0.62)
  }
  for (const sx of [-1, 1]) {
    if (!D) box(stone, sx * 5.5 - 0.4, FY - 0.2, sx * 5.5 + 0.4, FY + 0.12, DECK, CAP, null)
    else for (let k = 0; k < 15; k++) { const w = k % 2 ? 0.6 : 0.95; box(stone, sx > 0 ? 5.9 - w : -5.9, FY - 0.2, sx > 0 ? 5.9 : -5.9 + w, FY + 0.1, DECK + 0.05 + k * 0.6, DECK + 0.57 + k * 0.6) }
  }
  // entablature, brick attic with quoins and a fan window, pediment
  slab(stone, rect(-W, FY - 0.4, W, PF), CAP, L(22.05))
  slab(stone, rect(-W - 0.12, FY - 0.4, W + 0.12, PF + 0.14), L(22.05), L(22.3))
  if (D) slab(stone, rect(-W - 0.06, FY - 0.4, W + 0.06, PF + 0.06), L(21.15), L(21.25))
  box(brick, -W, 12, W, FY - 0.4, L(21.4), L(23.95), null)
  box(brick, -W, FY - 0.5, W, PF - 0.05, L(22.2), L(23.95), null)
  for (const sx of [-1, 1]) for (let k = 0; k < (D ? 4 : 1); k++) {
    const w = D ? (k % 2 ? 0.55 : 0.9) : 0.75, z0 = D ? 22.32 + k * 0.42 : 22.3, z1 = D ? z0 + 0.36 : 23.95
    box(stone, sx > 0 ? W - w : -W - 0.07, PF - 0.7, sx > 0 ? W + 0.07 : -W + w, PF + 0.03, L(z0), L(z1))
  }
  roundWindow(g, N(PF - 0.05), 0, 1.7, L(22.42), L(22.5), { b: 0.18, key: 0.45, lights: 4 })
  slab(trim, rect(-W - 0.1, 25, W + 0.1, PF + 0.12), L(23.9), L(24.1))
  gableRoof(copper, trim, brick, 'y', 17.6, PF + 0.4, -6.4, 6.4, L(24.5), L(26.75), { lip: 0.45, band: 0.42 })
  slab(trim, rect(-W - 0.35, PF - 0.6, W + 0.35, PF + 0.36), L(24.0), L(24.28))
  // the wall behind the columns: three bays, the middle one a pedimented doorway to the balcony
  const back = N(FY)
  for (const s of [-3.3, 0, 3.3]) sash(g, back, s, 1.5, L(17.55), L(20.3))
  for (const s of [-3.3, 3.3]) sash(g, back, s, 1.5, L(12.6), L(15.6))
  extrudeShape(stone, back, rectS(0, 3.5, DECK, L(16.3)), 0, 0.12)
  for (const s of [-1.35, 1.35]) extrudeShape(stone, back, rectS(s, 0.55, DECK, L(15.75)), 0, 0.4)
  extrudeShape(stone, back, rectS(0, 3.6, L(15.75), L(16.5)), 0, 0.45)
  extrudeShape(stone, back, rectS(0, 4.0, L(16.5), L(16.75)), 0, 0.7)
  for (const s of [-1, 1]) extrudeShape(stone, back, [[s * 2.0, L(16.75)], [s * 0.75, L(16.75)], [s * 0.75, L(17.42)], [s * 1.2, L(17.32)], [s * 1.65, L(17.08)]], 0, 0.65) // the broken segmental pediment
  extrudeShape(trim, back, rectS(0, 1.75, DECK, L(15.5)), 0.12, 0.18)
  flatShape(win, back, rectS(0, 1.45, L(13.85), L(15.3)), 0.22)
  for (const s of [-0.37, 0.37]) flatShape(win, back, rectS(s, 0.5, L(12.4), L(13.5)), 0.22)

  // ------------------------------------------------------------ cupola
  const CY = 17.6, SEG = D ? 28 : 16
  box(trim, -3.0, CY - 3.0, 3.0, CY + 3.0, L(26), L(30.6))
  slab(trim, rect(-3.12, CY - 3.12, 3.12, CY + 3.12), L(30.6), L(30.9))
  const disc = (r: number, z: number, up: boolean) => capRing(trim, arc(0, CY, r, 0, 360, SEG).slice(0, -1), z, up)
  lathe(trim, 0, CY, [[2.7, L(30.9)], [2.7, L(31.2)]], SEG); disc(2.7, L(31.2), true)
  for (let k = 0; k < 8; k++) {
    const a = ((k + 0.5) * Math.PI) / 4
    lathe(trim, 2.3 * Math.cos(a), CY + 2.3 * Math.sin(a), [[0.29, L(31.2)], [0.25, L(34.8)]], D ? 12 : 6)
    if (D) for (const [z0, z1] of [[31.2, 31.35], [34.6, 34.8]]) lathe(trim, 2.3 * Math.cos(a), CY + 2.3 * Math.sin(a), [[0.36, L(z0)], [0.36, L(z1)]], 12)
  }
  disc(2.65, L(34.8), false)
  lathe(trim, 0, CY, [[2.65, L(34.8)], [2.65, L(35.35)]], SEG)
  disc(2.95, L(35.35), false)
  lathe(trim, 0, CY, [[2.95, L(35.35)], [2.95, L(35.75)]], SEG); lathe(trim, 0, CY, [[2.95, L(35.75)], [2.45, L(35.95)]], SEG)
  lathe(trim, 0, CY, [[2.4, L(35.9)], [2.4, L(37.55)]], SEG); lathe(trim, 0, CY, [[2.4, L(37.55)], [2.55, L(37.6)], [2.55, L(37.75)]], SEG); disc(2.55, L(37.75), true)
  const dome: [number, number][] = []
  for (let k = 0; k <= (D ? 8 : 5); k++) { const a = ((k / (D ? 8 : 5)) * 0.94 * Math.PI) / 2; dome.push([2.4 * Math.cos(a), L(37.7) + 1.8 * Math.sin(a)]) }
  lathe(copper, 0, CY, dome, SEG)
  const s6 = D ? 10 : 6
  lathe(copper, 0, CY, [[0.42, L(39.3)], [0.36, L(40.4)]], s6); lathe(copper, 0, CY, [[0.46, L(40.4)], [0.46, L(40.55)], [0.02, L(40.6)]], s6)
  lathe(copper, 0, CY, [[0.27, L(40.5)], [0.13, L(43.2)]], s6)
  lathe(copper, 0, CY, [[0.08, L(43.05)], [0.3, L(43.3)], [0.08, L(43.55)]], s6)
  lathe(copper, 0, CY, [[0.09, L(43.5)], [0.07, L(45.4)]], s6)
  for (const n of [[0, 1], [0, -1]] as XY[]) flatShape(copper, { o: [0, CY, 0], n }, [[-0.42, L(45.3)], [-0.3, L(44.85)], [0, L(44.6)], [0.3, L(44.85)], [0.42, L(45.3)], [0.2, L(45.0)], [0, L(44.9)], [-0.2, L(45.0)]], 0.06)
  // the bell on its frame
  lathe(copper, 0, CY, [[0.62, L(32.4)], [0.42, L(32.8)], [0.34, L(33.3)], [0.05, L(33.55)]], D ? 14 : 8)
  capRing(copper, arc(0, CY, 0.62, 0, 360, D ? 14 : 8).slice(0, -1), L(32.4), false)
  for (const a of [0, Math.PI / 2]) if (D) box(copper, -0.06 - (a ? 0 : 1.1), CY - 0.06 - (a ? 1.1 : 0), 0.06 + (a ? 0 : 1.1), CY + 0.06 + (a ? 1.1 : 0), L(33.5), L(33.65))
  box(copper, -0.07, CY - 0.07, 0.07, CY + 0.07, L(33.5), L(34.8), null)
  if (D) for (let k = 0; k < 8; k++) { // the railing between the columns
    const a = ((k + 0.5) * Math.PI) / 4, b = a + Math.PI / 4, r = 2.3, p: XY = [r * Math.cos(a), r * Math.sin(a)], q: XY = [r * Math.cos(b), r * Math.sin(b)]
    const m = (a + b) / 2, f: Face = { o: [(p[0] + q[0]) / 2, CY + (p[1] + q[1]) / 2, 0], n: [Math.cos(m), Math.sin(m)] }
    extrudeShape(copper, f, rectS(0, 1.3, L(32.05), L(32.15)), -0.04, 0.04)
    flatShape(copper, { o: f.o, n: [-f.n[0], -f.n[1]] }, rectS(0, 1.3, L(32.05), L(32.15)), 0.04)
    for (const s of [-0.4, 0, 0.4]) { extrudeShape(copper, f, rectS(s, 0.06, L(31.2), L(32.05)), -0.03, 0.03); flatShape(copper, { o: f.o, n: [-f.n[0], -f.n[1]] }, rectS(-s, 0.06, L(31.2), L(32.05)), 0.03) }
  }

  // ------------------------------------------------------------ the 1991 wing: atrium, rear block, rear gable, bow
  box(brick, -26.6, -7.6, 26.6, 2.0, 0, L(22.3), null)
  gableRoof(trim, trim, trim, 'x', -26.7, 26.7, -7.4, 3.0, L(22.6), L(24.65), { lip: 0.2 })
  const rear = rect(-26.7, -17.6, 26.7, -7.2)
  block(rear)
  for (const sx of [-1, 1]) {
    for (const y of [-10.3, -13.9]) stack(EW(sx, 26.7), sx * y)
    // shoulders beside the rear gable
    const x0 = sx > 0 ? 16.3 : -20.6, x1 = x0 + 4.3, r = rect(x0, -25.6, x1, -17.0)
    prism(brick, null, r, 0, L(16.5), 0); capRing(flat, r, L(16.5)); parapet(stone, r, L(16.5), L(17.2), 0.4)
    slab(stone, rect(x0 - 0.1, -25.7, x1 + 0.1, -17.3), L(11.3), L(11.75))
    // on the west the loading dock stands where the lowest windows would be
    for (const y of [-19.6, -23.0]) { sash(g, EW(sx, 20.6), sx * y, 1.5, L(12.75), L(15.6)); if (sx > 0 || y < -22) sash(g, EW(sx, 20.6), sx * y, 1.45, L(8.3), L(10.4)) }
    stack(Sf(-17.6), sx * 23.6, sx > 0)
  }
  // loading-dock roof
  box(brick, -26.6, -20.9, -20.4, -17.4, 0, L(9.5), null)
  slab(copper, rect(-27.6, -21.9, -20.5, -17.5), L(9.5), L(10.1))
  // the bow, with a recessed bay in its middle
  const half: XY[] = [[2.45, -34.2], [5, -33.85], [8, -32.95], [11.5, -31.3], [14.2, -29.4], [16.4, -27.2], [16.4, -16.5]]
  const bow: XY[] = [...half, ...([[-16.4, -16.5], [-16.4, -27.2], [-14.2, -29.4], [-11.5, -31.3], [-8, -32.95], [-5, -33.85], [-2.45, -34.2]] as XY[]), [-2.45, -31.6], [2.45, -31.6]]
  prism(brick, null, bow, 0, L(21.5), 0); capRing(flat, bow, L(21.5))
  const bandAt = (pts: XY[], d: number, z0: number, z1: number, t = 0.3) => {
    // a stone band standing d proud of the bow, closed all round
    for (let i = 0; i + 1 < pts.length; i++) {
      const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], e = d * 0.35
      const f: Face = { o: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], n }
      extrudeShape(stone, f, rectS(0, l + 2 * e, z0, z1), -t, d)
      if (d - t < -0.2 && z1 > L(21.6)) flatShape(stone, { o: f.o, n: [-n[0], -n[1]] }, rectS(0, l + 2 * e, z0, z1), t)
    }
  }
  const right = half, leftB = bow.slice(8, 14) // south-facing runs, each counter-clockwise
  for (const run of [right, [[-16.4, -16.5], ...leftB] as XY[]]) {
    bandAt(run, 0.08, L(21.5), L(22.2), 0.45)
    bandAt(run, 0.12, L(20.75), L(21.05)); bandAt(run, 0.14, L(11.3), L(11.75)); bandAt(run, 0.1, L(7.55), L(7.85))
    if (D) bandAt(run, 0.08, L(12.2), L(12.42))
    for (let i = 0; i + 1 < run.length; i++) {
      const a = run[i], b = run[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (l < 2.3 || l > 6) continue
      stack({ o: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], n: [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }, 0)
    }
  }
  for (const e of [[[-2.45, -34.2], [-2.45, -31.6]], [[-2.45, -31.6], [2.45, -31.6]], [[2.45, -31.6], [2.45, -34.2]]] as XY[][]) bandAt(e, 0.08, L(21.5), L(22.2), 0.45)
  box(brick, -2.5, -34.2, 2.5, -31.5, 0, L(16.9), null)
  slab(stone, rect(-2.55, -34.32, 2.55, -31.5), L(16.9), L(17.3))
  sash(g, Sf(-31.6), 0, 1.7, L(17.8), L(20.4))
  sash(g, Sf(-34.2), 0, 1.5, L(12.75), L(15.6)); sash(g, Sf(-34.2), 0, 1.45, L(8.3), L(10.4))
  // the gable behind the bow; the plant well is cut out of its north slope
  const zN = (y: number) => 23.15 + ((y + 9.6) / -7.1) * 3.75
  box(brick, -16.1, -23.2, 16.1, -13.0, L(21.4), L(22.75), null)
  for (const sx of [-1, 1]) box(brick, sx > 0 ? 11.1 : -16.1, -13.2, sx > 0 ? 16.1 : -11.1, -10.1, L(21.4), L(22.75), null)
  const across = (y0: number, y1: number, z0: number, z1: number, xs: [number, number][]) => {
    for (const [a, b] of xs) { copper.quad([a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1]); copper.quad([a, y1, z1 - 0.3], [b, y1, z1 - 0.3], [b, y0, z0 - 0.3], [a, y0, z0 - 0.3]) }
  }
  const YR = -16.7, ZR = L(26.9), YS = -23.75, ZS = L(23.2), YN = -9.6, ZN = L(23.15), YW = -13.0, ZW = L(zN(-13.0))
  across(YS, YR, ZS, ZR, [[-16.6, 16.6]]); across(YR, YW, ZR, ZW, [[-16.6, 16.6]]); across(YW, YN, ZW, ZN, [[-16.6, -11], [11, 16.6]])
  const fascia = (f: Face, s: number, w: number, z: number) => flatShape(trim, f, rectS(s, w, z - 0.3, z), 0)
  fascia(Sf(YS), 0, 33.2, ZS)
  for (const s of [-13.8, 13.8]) fascia(N(YN), s, 5.6, ZN)
  flatShape(brick, N(YW), rectS(0, 22, L(21.4), ZW), 0)
  for (const sx of [-1, 1]) {
    flatShape(brick, EW(-sx, -11), [[sx * -YW, L(21.4)], [sx * -YN, L(21.4)], [sx * -YN, ZN], [sx * -YW, ZW]], 0) // the well's side walls
    const f = EW(sx, 16.6), pt = (y: number, z: number): XY => [sx * y, z]
    flatShape(trim, f, [pt(YS, ZS - 0.3), pt(YR, ZR - 0.3), pt(YN, ZN - 0.3), pt(YN, ZN), pt(YR, ZR), pt(YS, ZS)], 0)
    flatShape(brick, EW(sx, 16.1), [pt(-23.2, L(22.7)), pt(-10.1, L(22.7)), pt(-10.1, ZN - 0.05), pt(YR, ZR - 0.3), pt(-23.2, ZS)], 0)
  }
  box(brick, -5.9, -30.8, 5.9, -20, L(21.4), L(22.8), null)
  gableRoof(copper, trim, brick, 'y', -31.3, YR, -6.4, 6.4, L(23.1), L(26.4), { lip: 0.4 })

  const lit = (p: V3, n: V3) => (p[2] > L(30.95) && Math.hypot(p[0], p[1] - CY) < 3.3 ? (n[2] > 0.7 ? 0.35 : 0.9) : 0)
  return [
    { part: brick, material: finish('zsr-brick', 0xbd7b64) },
    { part: trim, material: { ...finish('zsr-cream', 0xf4ecd8), floodlight: lit } },
    { part: stone, material: finish('zsr-limestone', 0xcfc9bf) },
    { part: copper, material: finish('zsr-green-copper', 0x8fbdae) },
    { part: flat, material: finish('zsr-tan-roof', 0xd9c8ab) },
    { part: win, material: PALETTE.window },
  ]
}

if (import.meta.main)
  await emit('wsnc-reynolds-library', 'Z. Smith Reynolds Library', build, { bearing: 322, height: L(45.4), replaces: ['way/31273727'] }, 6500)
