/**
 * Rathaus Dortmund (Friedensplatz 1, opened 1989). Low and detail models.
 *
 * Frame while drawing: the square plan's middle is the origin, X east, Y north, both turned by the placement's bearing of
 * 2.9 degrees; heights over the terrace the arcades stand on. The four fronts come from one function. The main entrance
 * is to the east, on Friedensplatz; the bow with the council chamber looks south, over the Stadtgarten.
 *
 * One model: OSM way/17424916 with all its parts (arcades, roof drums, hall roof and bow). The two
 * white lattice gates stand 2 m clear of the walls before the east and west doors. They belong to the building's design and
 * are not in OSM, so they are drawn here. No OSM building touches the outline, so no wall is pulled back; the nearest one is 16 m away.
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/17424916 and its parts.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true orthophoto, LoD2 solids.
 *    https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Wikimedia Commons photos:
 *  - Dortmund Rathaus IMGP6046.jpg, Smial, CC BY-SA 2.0 de
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Rathaus_IMGP6046.jpg
 *  - Kirchentag-Dortmund-2019-DSC00892 (3).jpg, 11tes-gebot.de, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Kirchentag-Dortmund-2019-DSC00892_(3).jpg
 *  - Rathaus Dortmund.jpg, Lucas Kaufmann, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Rathaus_Dortmund.jpg
 *  - Rathaus Dortmund.2.jpg, Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Rathaus_Dortmund.2.jpg
 *  - Rathaus Dortmund.1.jpg, Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Rathaus_Dortmund.1.jpg
 *  - Neues Rathaus Dortmund.jpg, Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Neues_Rathaus_Dortmund.jpg
 *  - IMG 9662-Dortmund-Stadtgarten.JPG, M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:IMG_9662-Dortmund-Stadtgarten.JPG
 *  - Rathaus-Dortmund-IMG 1219.jpg, M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Rathaus-Dortmund-IMG_1219.jpg
 *  - Dortmund Neues Rathaus Kuppel.jpg, M Bigge, stitched by Marku1988, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Neues_Rathaus_Kuppel.jpg
 *  - IMG 9605-Dortmund-Rathaus.JPG, M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:IMG_9605-Dortmund-Rathaus.JPG
 *  - IMG 9606-Dortmund-Rathaus.JPG, M Bigge, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:IMG_9606-Dortmund-Rathaus.JPG
 *  - Rathaus Dortmund 2012.jpg, GFHund, CC BY 3.0
 *    https://commons.wikimedia.org/wiki/File:Rathaus_Dortmund_2012.jpg
 *  - U-Bahnhof Stadtgarten.jpg, Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:U-Bahnhof_Stadtgarten.jpg
 *  - Dortmund Rathaus.jpg, Lucas Kaufmann, CC BY-SA 2.5
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Rathaus.jpg
 *  - Friedensplatz rathaus dortmund.jpg, Tbachner, Public domain
 *    https://commons.wikimedia.org/wiki/File:Friedensplatz_rathaus_dortmund.jpg
 *
 * Measured: plan 57.7 m square (OSM); roof 21.1 m, low roofs 17 m, drums 25 m, hall roof 21.5 to 28.6 m, gates 20.8 m over
 *    the terrace (surface model); roof terraces, drums, roof lights and the hall roof's two tiers and bars (orthophoto).
 * Read off photos: storey and window heights, scaled by the measured roof height and the bay widths.
 * Counted in photos: ten piers per front, nine window bays (the middle one double), four lights a window and nine in the middle, the
 *    openings to the roof terraces, which differ from front to front. The gates: seven girder bays, nine panels and a foot panel down each tower.
 * Estimated: the glazing set back 5.85 m behind the arcades (OSM part way/699511722), bow depth 4 m (OSM and orthophoto),
 *    gates 12.6 m wide and 2.5 m deep (orthophoto), white columns, spiral stairs.
 * Not seen in any photo: the north front. It repeats the south front's bays, with the middle of the other two.
 * Simplified: escape stairs in the corner bays, slab joints, sun blinds, plant tubs, and the steps before the east front
 *    are left out. At the north-east corner the real steps run down into the arcade; here the terrace edge is a plain wall.
 *
 * Night: no photo by night was found, so nothing is floodlit; windows and doors glow.
 * Ground: y = 0 is the lowest map terrain below the building (90.78 m a.s.l., north side). The terrace is drawn 3.26 m over it (3 m in the surface model; the map terrain has humps up to there), about level
 *    with the ground to the east, south and west; to the north the street lies up to 2.5 m lower and the base shows.
 */
import { ShapeUtils, Vector2 } from 'three'
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, facing, grow, lid, plane, poly, prism, rect, relief, rim, ring, saveModel, type Cut, type Face, type Spec, type XY } from './dortmund-reinoldikirche'

const ID = 'dortmund-rathaus'

// Frame: X east, Y north, both turned by the placement's bearing; the origin is the middle of the square plan. Heights
// are metres over the terrace on which the arcades stand; `specs` adds G.
const G = 3.26 // terrace over y = 0 (90.78 m a.s.l.)
const H = 28.85 // half the plan
const TH = 0.75 // thickness of the front wall where one looks through it
const Z1 = 4.4, Z1b = 5.35 // beam over the ground floor
const Z2 = 9.15 // underside of the office floors
const ZR = 21.1, ZP = 21.3 // roof, parapet
const ZL = 17.05 // low roofs round the hall and floors of the roof terraces
const ARM = 5.1, DG = 17 // the low roofs' arms: half width, and where they widen round the hall
const INN = 23 // the glazed ground floor stands back behind the arcade
const PIERS = [6.1, 11.75, 17.4, 23.05] // axes of the piers, mirrored; the corner piers stand in the corners
const BAY = [8.9, 14.6, 20.2, 25.6] // axes of the window bays, mirrored
const PW = 0.7 // half a pier

type M = { gran: Part; white: Part; win: Part; glass: Part; roof: Part; door: Part }

function build(D: boolean): M {
  const m: M = { gran: new Part(), white: new Part(), win: new Part(), glass: new Part(), roof: new Part(), door: new Part() }
  const { gran, white, win, glass, roof, door } = m
  const LOW = 0.07
  const face = (deg: number, d = H): Face => { const a = (deg * Math.PI) / 180, x = Math.round(Math.cos(a)), y = Math.round(Math.sin(a)); return { x: x * d, y: y * d, nx: x, ny: y } }
  const E = face(0), N = face(90), W = face(180), S = face(270)
  /** A square steel or timber bar between two points of space. */
  const rod = (p: Part, a: V3, b: V3, w: number, caps = false) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2])
    if (l < 1e-3) return
    const flatDir = Math.hypot(d[0], d[1]) / l
    const sx: V3 = flatDir > 0.02 ? [-d[1] / Math.hypot(d[0], d[1]), d[0] / Math.hypot(d[0], d[1]), 0] : [1, 0, 0]
    const up: V3 = [(d[1] * sx[2] - d[2] * sx[1]) / l, (d[2] * sx[0] - d[0] * sx[2]) / l, (d[0] * sx[1] - d[1] * sx[0]) / l]
    const h = w / 2, sect: XY[] = D ? [[-1, -1], [1, -1], [1, 1], [-1, 1]] : [[-1.1, -0.75], [1.1, -0.75], [0, 1.3]], n = sect.length // three sides will do in the low model
    const q = (c: V3): V3[] => sect.map(([i, j]: XY): V3 => [c[0] + h * (i * sx[0] + j * up[0]), c[1] + h * (i * sx[1] + j * up[1]), c[2] + h * (i * sx[2] + j * up[2])])
    const A = q(a), B = q(b), mid: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]
    const out = (s: V3[]) => { const c = [0, 1, 2].map((k: number) => s.reduce((t: number, v: V3) => t + v[k] / s.length, 0)); facing(p, s, [c[0] + (c[0] - mid[0]) * 99, c[1] + (c[1] - mid[1]) * 99, c[2] + (c[2] - mid[2]) * 99]) }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; out([A[i], A[j], B[j], B[i]]) }
    if (caps) { out(A); out(B) }
  }
  /** A level surface with holes. */
  const deck = (p: Part, out: XY[], holes: XY[][], z: number, up = true) => {
    const v = (q: XY[]) => q.map(([x, y]: XY) => new Vector2(x, y)), all = [out, ...holes].flat()
    for (const t of ShapeUtils.triangulateShape(v(out), holes.map(v))) { const q = t.map((i: number): V3 => [all[i][0], all[i][1], z]); facing(p, q, [q[0][0], q[0][1], z + (up ? 9 : -9)]) }
  }
  /** Four faces of an upright box: walls only, seen from outside or from inside. */
  const shaft = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, inside = false) => { const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; prism(p, inside ? r.reverse() : r, z0, z1) }
  const block = (p: Part, x: number, y: number, hx: number, hy: number, z0: number, z1: number, topPart: Part | null = p) => { shaft(p, x - hx, x + hx, y - hy, y + hy, z0, z1); if (topPart) lid(topPart, [[x - hx, y - hy], [x + hx, y - hy], [x + hx, y + hy], [x - hx, y + hy]], z1) }

  // ---- windows
  /** A strip window: white frame, `lights` panes, and a railing of thin rods across the tall ones. */
  const strip4 = (f: Face, u: number, hw: number, z0: number, z1: number, lights: number, railing: boolean): Cut[] => {
    if (!D) {
      plane(white, f, rect(u - hw - 0.1, u + hw + 0.1, z0 - 0.1, z1 + 0.1), LOW)
      if (Math.abs(u) > 25) { const g = Math.sign(u), e = u + g * (hw + 0.1); facing(white, [at(f, e, z0 - 0.1, 0), at(f, e, z1 + 0.1, 0), at(f, e, z1 + 0.1, LOW * 2), at(f, e, z0 - 0.1, LOW * 2)], at(f, g * 99, z0, 0)); facing(white, [at(f, e, z0 - 0.1, LOW), at(f, e, z1 + 0.1, LOW), at(f, e, z1 + 0.1, LOW * 2), at(f, e, z0 - 0.1, LOW * 2)], at(f, -g * 99, z0, 0)) } // hides the plate's back round the corner
      const k = Math.max(2, Math.floor(lights / 2)), w = (2 * hw) / k
      for (let i = 0; i < k; i++) plane(win, f, rect(u - hw + w * i + 0.1, u - hw + w * (i + 1) - 0.1, z0 + 0.12, z1 - 0.12), LOW * 2)
      return []
    }
    const fr = 0.12, dp = 0.32, w = (2 * hw) / lights
    for (const [a, b, c, d] of [[u - hw, u + hw, z0, z0 + fr], [u - hw, u + hw, z1 - fr, z1]] as [number, number, number, number][]) box(white, f, a, b, c, d, -dp, 0.05)
    for (const x of [u - hw, u + hw - fr]) box(white, f, x, x + fr, z0 + fr, z1 - fr, -dp, 0.05, 'tb')
    for (let i = 1; i < lights; i++) box(white, f, u - hw + w * i - 0.09, u - hw + w * i + 0.09, z0 + fr, z1 - fr, -dp, -dp + 0.16, 'tb')
    if (railing) for (let i = 0; i < 4; i++) box(white, f, u - hw + fr, u + hw - fr, z0 + 0.26 + i * 0.24, z0 + 0.32 + i * 0.24, -0.09, -0.02, 'lr')
    return [{ p: rect(u - hw, u + hw, z0, z1), d: -dp, m: win, side: gran }]
  }

  // ================================================================ the four fronts
  const HB = 2.22 // half a bay's window
  const front = (f: Face, side: 'E' | 'N' | 'W' | 'S') => {
    const cuts: Cut[] = [], south = side === 'S', open: [number, number][] = []
    for (const g of [-1, 1]) {
      for (const b of south ? [14.6, 20.2] : side === 'N' ? [8.9, 14.6, 20.2] : BAY) cuts.push(...strip4(f, g * b, HB, 10.7, 13.05, 4, true)) // third row
      for (const b of [14.6, 20.2]) cuts.push(...strip4(f, g * b, HB, 14.95, 16.5, 4, false)) // low windows of the fourth
      for (const b of side === 'E' ? [8.9] : [8.9, 25.6]) cuts.push(...strip4(f, g * b, HB, 14.4, 16.7, 4, true))
      // openings to the roof terraces
      for (const b of side === 'E' ? [14.6, 20.2] : side === 'W' ? [14.6, 20.2, 25.6] : south ? [8.9, 25.6] : [25.6]) open.push([g * b, HB])
    }
    if (!south) cuts.push(...strip4(f, 0, 5.0, 10.7, 13.05, 9, true))
    cuts.push(...strip4(f, 0, 5.0, 14.4, 16.7, 9, true))
    if (side === 'N' || south) open.push([0, 4.9])
    const holes = open.map(([u, w]: [number, number]): Cut => ({ p: rect(u - w, u + w, 18.05, 20.4), d: -TH, open: true, side: gran }))
    if (south) cuts.push({ p: rect(-11.5, 11.5, Z2, 13.3), d: -0.3, m: win, side: gran })
    // in two bands, so that the triangles stay tidy
    relief(gran, f, rect(-H, H, Z2, 17.4), 0, cuts)
    relief(gran, f, rect(-H, H, 17.4, ZP), 0, holes)
    // back of the wall over the terraces
    const b: Face = { x: f.x - f.nx * TH, y: f.y - f.ny * TH, nx: -f.nx, ny: -f.ny }
    plane(gran, b, rect(-H + TH, H - TH, ZL, ZP), 0, holes.map((h: Cut) => h.p.map(([u, z]: XY): XY => [-u, z]).reverse()).map((q: XY[]): XY[] => { const u = q.map((p: XY) => p[0]), z = q.map((p: XY) => p[1]); return rect(Math.min(...u), Math.max(...u), Math.min(...z), Math.max(...z)) }))
    // white sills and a rail in the openings
    for (const [u, w] of open) {
      box(white, f, u - w, u + w, 18.05, 18.2, -TH, 0.05, 'lr')
      if (D) { rod(white, at(f, u - w, 18.75, -0.35), at(f, u + w, 18.75, -0.35), 0.08); if (w > 3) for (let i = 1; i < 8; i++) rod(white, at(f, u - w + (2 * w * i) / 8, 18.2, -0.35), at(f, u - w + (2 * w * i) / 8, 18.75, -0.35), 0.06) }
    }

    // first floor, flush in the middle over the open ground floor
    const mid: Cut[] = []
    if (!south) { mid.push(...strip4(f, 0, 5.0, 5.5, 9.0, 9, false)); for (const g of [-1, 1]) mid.push(...strip4(f, g * 8.9, HB, 5.5, 9.0, 4, false)) }
    const MW = 11.75 + PW
    relief(gran, f, rect(-MW, MW, Z1, Z2), 0, mid)
    facing(white, [at(f, -MW, Z1, 0), at(f, MW, Z1, 0), at(f, MW, Z1, -H + INN), at(f, -MW, Z1, -H + INN)], at(f, 0, -99, 0))
    for (const g of [-1, 1]) {
      // the cheeks of that part: granite at the front, glass behind
      facing(gran, [at(f, g * MW, Z1, 0), at(f, g * MW, Z2, 0), at(f, g * MW, Z2, -1.4), at(f, g * MW, Z1, -1.4)], at(f, g * 99, 5, 0))
      facing(win, [at(f, g * MW, Z1, -1.4), at(f, g * MW, Z2, -1.4), at(f, g * MW, Z2, -H + INN), at(f, g * MW, Z1, -H + INN)], at(f, g * 99, 5, 0))
      // piers of the arcade and the beams between them
      for (const u of PIERS) { const p = at(f, g * u, 0, -PW), top = u < 12 ? Z1 : Z2; shaft(gran, p[0] - PW, p[0] + PW, p[1] - PW, p[1] + PW, 0, top) }
      for (const [a, b2] of [[11.75, 17.4], [17.4, 23.05]] as XY[]) {
        const u0 = g > 0 ? a + PW : -b2 + PW, u1 = g > 0 ? b2 - PW : -a - PW
        box(gran, f, u0, u1, Z1, Z1b, -1.2, -0.06, 'lr')
        const q: Face = { x: f.x - f.nx * 1.2, y: f.y - f.ny * 1.2, nx: -f.nx, ny: -f.ny }
        plane(gran, q, rect(-u1, -u0, Z1, Z1b), 0)
      }
    }
    // ceiling of the arcade
    for (const g of [-1, 1]) facing(white, [at(f, g * MW, Z2, -0.0), at(f, g * H, Z2, 0), at(f, g * INN, Z2, -H + INN), at(f, g * MW, Z2, -H + INN)], at(f, g * 20, -99, 0))

    // the glazed rooms behind
    const i: Face = { x: f.nx * INN, y: f.ny * INN, nx: f.nx, ny: f.ny }
    plane(win, i, rect(-MW, MW, 0, Z1), 0)
    for (const g of [-1, 1]) {
      plane(win, i, g > 0 ? rect(MW, INN, 0, Z2) : rect(-INN, -MW, 0, Z2), 0)
      box(white, i, g > 0 ? MW : -INN, g > 0 ? INN : -MW, Z1, Z1b, 0, 0.12, 'lr')
      box(white, i, g > 0 ? INN - 0.35 : -INN, g > 0 ? INN : -INN + 0.35, 0, Z2, 0, 0.1, 'tb')
      if (D) for (let k = 0; k < 4; k++) { const u = g * (MW + 1.4 + k * 2.4); box(white, i, u - 0.07, u + 0.07, 0, Z1, 0, 0.12, 'tb'); box(white, i, u - 0.07, u + 0.07, Z1b, Z2, 0, 0.12, 'tb') }
      // round white columns before the glass
      for (const u of D ? [5.75, 11.75, 17.4, 22.3] : [11.75, 17.4]) { const p = at(i, g * u, 0, 0.75); if (u > 22) continue; white.loft([ring(p[0], p[1], 0.38, D ? 12 : 6, 0, 0), ring(p[0], p[1], 0.38, D ? 12 : 6, 0, u < 12 ? Z1 : Z2)]) }
    }
    if (D) for (let k = -4; k <= 4; k++) if (k || south || side === 'N') box(white, i, k * 2.35 - 0.07, k * 2.35 + 0.07, 0, Z1, 0, 0.12, 'tb')
    if (side === 'E' || side === 'W') { // the doors under the gates
      const ud = -1.8 // left of the middle, seen from outside
      box(white, i, ud - 1.3, ud + 1.3, 0, 2.75, 0, 0.18, 'b')
      for (const g of [-1, 1]) plane(door, i, rect(ud + g * 0.6 - 0.5, ud + g * 0.6 + 0.5, 0.05, 2.55), 0.25)
      if (D) for (const g of [-1, 1]) for (const [u0, u1] of [[0.1, 0.22], [0.98, 1.1]] as XY[]) box(white, i, ud + Math.min(g * u0, g * u1), ud + Math.max(g * u0, g * u1), 0.05, 2.55, 0.18, 0.32, 'b')
    }
  }
  front(E, 'E'); front(N, 'N'); front(W, 'W'); front(S, 'S')
  for (const x of [-1, 1]) for (const y of [-1, 1]) { const c = H - PW; shaft(gran, x * c - PW, x * c + PW, y * c - PW, y * c + PW, 0, Z2) }
  // the terrace under the arcades, down to the lowest ground
  shaft(gran, -H, H, -H, H, -G, 0)
  for (const f of [E, N, W, S]) poly(gran, [at(f, -H, 0, 0), at(f, H, 0, 0), at(f, INN, 0, -H + INN), at(f, -INN, 0, -H + INN)])

  // ================================================================ roofs
  const HI = H - TH
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const T = (p: XY[]): XY[] => { const q = p.map(([x, y]: XY): XY => [x * sx, y * sy]); return sx * sy > 0 ? q : q.reverse() }
    const plan = T([[ARM, H], [ARM, DG], [DG, ARM], [H, ARM], [H, H]])
    // terraces sunk into the roof, behind the openings
    const pits: XY[][] = [[[22.9, 22.9], [HI, 22.9], [HI, HI], [22.9, HI]], [[26, 12.1], [HI, 12.1], [HI, 17.1], [26, 17.1]], [[26, 17.7], [HI, 17.7], [HI, 22.45], [26, 22.45]]]
    if (sy < 0) pits.push([[6.0, 26], [11.4, 26], [11.4, HI], [6.0, HI]])
    const holes = pits.map(T)
    deck(roof, plan, holes, ZR)
    for (const h of holes) { deck(roof, h, [], ZL + 0.05); for (let i = 0; i < 4; i++) { const a = h[i], b = h[(i + 1) % 4], outer = (Math.abs(a[0]) > HI - 0.01 && Math.abs(b[0]) > HI - 0.01) || (Math.abs(a[1]) > HI - 0.01 && Math.abs(b[1]) > HI - 0.01)
      if (!outer) white.quad([b[0], b[1], ZL], [a[0], a[1], ZL], [a[0], a[1], ZP], [b[0], b[1], ZP]) } }
    // walls towards the hall
    for (const [a, b] of [[[ARM, H - TH], [ARM, DG]], [[ARM, DG], [DG, ARM]], [[DG, ARM], [H - TH, ARM]]] as [XY, XY][]) { const q = T([a, b]); const [p, r] = sx * sy > 0 ? q : [q[0], q[1]]; facing(white, [[p[0], p[1], ZL], [r[0], r[1], ZL], [r[0], r[1], ZP], [p[0], p[1], ZP]], [0, 0, 19]) }
    // white copings round the roof and the pits
    {
      const p = plan, q = T([[ARM + 0.45, HI], [ARM + 0.45, DG + 0.19], [DG + 0.19, ARM + 0.45], [HI, ARM + 0.45], [HI, HI]])
      for (let i = 0; i < p.length; i++) { const j = (i + 1) % p.length; facing(white, [[...p[i], ZP], [...p[j], ZP], [...q[j], ZP], [...q[i], ZP]] as V3[], [p[i][0], p[i][1], 99]); if (!((Math.abs(q[i][0]) > HI - 0.01 && Math.abs(q[j][0]) > HI - 0.01) || (Math.abs(q[i][1]) > HI - 0.01 && Math.abs(q[j][1]) > HI - 0.01))) white.quad([q[j][0], q[j][1], ZR], [q[i][0], q[i][1], ZR], [q[i][0], q[i][1], ZP], [q[j][0], q[j][1], ZP]) }
    }
    for (const h of holes) { const q = grow(h, 0.35).map(([x, y]: XY): XY => [Math.max(-HI, Math.min(HI, x)), Math.max(-HI, Math.min(HI, y))]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if ((Math.abs(h[i][0] - h[j][0]) < 0.01 ? Math.abs(h[i][0]) > HI - 0.01 : Math.abs(h[i][1]) > HI - 0.01)) continue
      facing(white, [[...h[i], ZP], [...h[j], ZP], [...q[j], ZP], [...q[i], ZP]] as V3[], [h[i][0], h[i][1], 99]); white.quad([q[i][0], q[i][1], ZR], [q[j][0], q[j][1], ZR], [q[j][0], q[j][1], ZP], [q[i][0], q[i][1], ZP]) } }
    // stair and lift drums on the diagonal
    for (const [x, y] of [[8.9, 14.4], [14.4, 8.9]] as XY[]) {
      const n = D ? 24 : 10, cx = x * sx, cy = y * sy, r = (k: number, z: number) => ring(cx, cy, k, n, 0, z)
      white.loft([r(2.55, ZL), r(2.55, 25)])
      if (D) { white.loft([r(2.55, 25), r(2.15, 25)]); white.loft([r(2.15, 24.7).reverse(), r(2.15, 25).reverse()]); roof.cap(r(2.15, 24.7), true); white.loft([r(1.05, 24.7), r(1.05, 24.95)]); glass.loft([r(1.05, 24.95), r(0.7, 25.3)]); glass.cap(r(0.7, 25.3), true) }
      else { white.loft([r(2.55, 25), r(2.0, 25)]); roof.cap(r(2.0, 25), true) }
    }
    // smaller roof structures
    if (D) block(white, 12.9 * sx, 24.7 * sy, 0.6, 1.7, ZR, 22.2)
    if (D) for (const [x, y] of [[21.9, 20.2], [19.8, 26.2], [20.6, 13]] as XY[]) block(white, x * sx, y * sy, 0.7, 0.7, ZR, 21.95)
  }
  // low roofs round the hall
  deck(roof, [[ARM, H - TH], [-ARM, H - TH], [-ARM, DG], [-DG, ARM], [-H + TH, ARM], [-H + TH, -ARM], [-DG, -ARM], [-ARM, -DG], [-ARM, -H + TH], [ARM, -H + TH], [ARM, -DG], [DG, -ARM], [H - TH, -ARM], [H - TH, ARM], [DG, ARM], [ARM, DG]], [], ZL)
  // parapets across the arms: the front wall's top
  for (const f of [E, N, W, S]) poly(white, [at(f, -ARM, ZP, 0), at(f, ARM, ZP, 0), at(f, ARM, ZP, -TH), at(f, -ARM, ZP, -TH)])
  // roof lights on the arms: glass strips behind the east and west walls, domes, and a box to the north and south
  for (const g of [-1, 1]) {
    const x0 = g * (HI - 0.02), x1 = g * (HI - 2.5)
    facing(glass, [[x0, -4.9, 18.0], [x0, 4.9, 18.0], [x1, 4.9, 17.35], [x1, -4.9, 17.35]], [x1, 0, 99])
    facing(white, [[x1, -4.9, ZL], [x1, 4.9, ZL], [x1, 4.9, 17.35], [x1, -4.9, 17.35]], [0, 0, 17])
    for (const s of [-1, 1]) facing(white, [[x0, s * 4.9, ZL], [x0, s * 4.9, 18.0], [x1, s * 4.9, 17.35], [x1, s * 4.9, ZL]], [x1, s * 99, 17])
    if (D) for (let i = 0; i <= 7; i++) rod(white, [x0, -4.9 + i * 1.4, 18.05], [x1, -4.9 + i * 1.4, 17.4], 0.12)
    block(white, 0, g * 16.6, 2.3, 1.1, ZL, 18.3, glass)
    for (const s of [-1, 1]) {
      const x = g * 15.6, y = s * 2.4, n = D ? 14 : 7
      block(white, x, y, 1.4, 1.4, ZL, 17.4)
      glass.loft([ring(x, y, 1.1, n, 0, 17.4), ring(x, y, 0.85, n, 0, 17.9), ring(x, y, 0.4, n, 0, 18.15)]); glass.cap(ring(x, y, 0.4, n, 0, 18.15), true)
    }
  }

  // ================================================================ the hall's glass roof: two tiers over an octagon
  {
    const O: XY[] = [[5.7, 11.7], [-5.7, 11.7], [-11.7, 5.7], [-11.7, -5.7], [-5.7, -11.7], [5.7, -11.7], [11.7, -5.7], [11.7, 5.7]]
    const lev = (k: number, z: number): V3[] => O.map(([x, y]: XY): V3 => [x * k, y * k, z])
    const a = lev(1, 21.55), b = lev(0.58, 26.1), c = lev(0.075, 28.6)
    // drum with its band of upper windows
    white.loft([lev(1.03, ZL), lev(1.03, 21.45)]); white.loft([lev(1.03, 21.45), lev(0.98, 21.45)])
    for (let i = 0; i < 8; i++) {
      const p = O[i], q = O[(i + 1) % 8], l = Math.hypot(q[0] - p[0], q[1] - p[1]), f: Face = { x: ((p[0] + q[0]) / 2) * 1.03, y: ((p[1] + q[1]) / 2) * 1.03, nx: (q[1] - p[1]) / l, ny: -(q[0] - p[0]) / l }
      const n = D ? Math.round(l / 2.1) : 2, w = (l - 0.8) / n
      for (let k = 0; k < n; k++) { const r = rect(-l / 2 + 0.4 + w * k + 0.12, -l / 2 + 0.4 + w * (k + 1) - 0.12, 18.6, 20.7); plane(win, f, r, LOW) }
    }
    glass.loft([a, b, c])
    // white glazing bars
    const up = 0.06, mix = (p: V3, q: V3, t: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t + up]
    const w0 = D ? 0.2 : 0.34, w1 = D ? 0.1 : 0.2
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8
      rod(white, mix(a[i], b[i], 0), mix(a[i], b[i], 1), w0); rod(white, mix(b[i], c[i], 0), mix(b[i], c[i], 1), w0)
      rod(white, mix(a[i], a[j], 0), mix(a[i], a[j], 1), w0, true); rod(white, mix(b[i], b[j], 0), mix(b[i], b[j], 1), w0)
      const long = i % 2 === 0, n0 = D ? (long ? 10 : 7) : 1
      for (let k = 1; k < n0; k++) {
        // rafters run square to the eaves and end on the hips, as the orthophoto shows
        const t = k / n0
        const A = mix(a[i], a[j], t), eave = [a[j][0] - a[i][0], a[j][1] - a[i][1]], el = Math.hypot(eave[0], eave[1])
        const s = t * el, inset = (z: V3[], y: V3[]) => { const dx = y[i][0] - z[i][0], dy = y[i][1] - z[i][1]; return Math.abs(dx * eave[0] + dy * eave[1]) / el }
        const side = inset(a, b), len0 = Math.min(1, Math.min(s, el - s) / side)
        const p0: V3 = [(a[i][0] + a[j][0]) / 2, (a[i][1] + a[j][1]) / 2, a[i][2]], p1: V3 = [(b[i][0] + b[j][0]) / 2, (b[i][1] + b[j][1]) / 2, b[i][2]]
        rod(white, A, [A[0] + (p1[0] - p0[0]) * len0, A[1] + (p1[1] - p0[1]) * len0, A[2] + (p1[2] - p0[2]) * len0], w1)
        if (len0 >= 1) {
          const bl = Math.hypot(b[j][0] - b[i][0], b[j][1] - b[i][1]), sb = s - side, side2 = Math.abs((c[i][0] - b[i][0]) * eave[0] + (c[i][1] - b[i][1]) * eave[1]) / el, len1 = Math.min(1, Math.min(sb, bl - sb) / side2)
          const c1: V3 = [(c[i][0] + c[j][0]) / 2, (c[i][1] + c[j][1]) / 2, c[i][2]], B0: V3 = [A[0] + p1[0] - p0[0], A[1] + p1[1] - p0[1], A[2] + p1[2] - p0[2]]
          if (len1 > 0.05) rod(white, B0, [B0[0] + (c1[0] - p1[0]) * len1, B0[1] + (c1[1] - p1[1]) * len1, B0[2] + (c1[2] - p1[2]) * len1], w1)
        }
      }
      if (D) { for (const t of [0.33, 0.66]) rod(white, mix(a[i], b[i], t), mix(a[j], b[j], t), w1); rod(white, mix(b[i], c[i], 0.45), mix(b[j], c[j], 0.45), w1) }
    }
    white.loft([ring(0, 0, 1.0, D ? 16 : 8, 0, 28.3), ring(0, 0, 1.0, D ? 16 : 8, 0, 28.95), ring(0, 0, 0.55, D ? 16 : 8, 0, 29.2)]); white.cap(ring(0, 0, 0.55, D ? 16 : 8, 0, 29.2), true)
    if (D) { // the travelling ladder on the north-east side
      for (const s of [-0.35, 0.35]) { const o = (p: V3): V3 => [p[0] + s, p[1] - s, p[2] + 0.35]; const e0: V3 = [8.7, 8.7, 21.55], e1: V3 = [8.7 * 0.58, 8.7 * 0.58, 26.1], e2: V3 = [0.8, 0.8, 28.45]; rod(white, o(e0), o(e1), 0.12, true); rod(white, o(e1), o(e2), 0.12, true); for (let k = 0; k < 8; k++) { const t = k / 8, p: V3 = [8.7 + (e1[0] - 8.7) * t, 8.7 + (e1[1] - 8.7) * t, 21.55 + (26.1 - 21.55) * t + 0.35]; if (s > 0) rod(white, [p[0] + 0.35, p[1] - 0.35, p[2]], [p[0] - 0.35, p[1] + 0.35, p[2]], 0.07) } }
    }
  }

  // ================================================================ the glazed bow and side bays of the south front
  {
    const f = S, hw = 6.7, sag = 4.0, R = (hw * hw + sag * sag) / (2 * sag), n = D ? 14 : 10, a0 = Math.asin(hw / R)
    const arc = (g: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = -a0 + (2 * a0 * i) / n; return [(R + g) * Math.sin(a), (R + g) * Math.cos(a) - (R - sag)] }) // u, d
    const band = (p: Part, g0: number, z0: number, g1: number, z1: number) => { const A = arc(g0), B = arc(g1); for (let i = 0; i < n; i++) p.quad(at(f, A[i][0], z0, A[i][1]), at(f, A[i + 1][0], z0, A[i + 1][1]), at(f, B[i + 1][0], z1, B[i + 1][1]), at(f, B[i][0], z1, B[i][1])) }
    const under = (p: Part, g: number, z: number, up: boolean, d1 = 0) => { const A = arc(g); for (let i = 0; i < n; i++) facing(p, [at(f, A[i][0], z, A[i][1]), at(f, A[i + 1][0], z, A[i + 1][1]), at(f, A[i + 1][0], z, d1), at(f, A[i][0], z, d1)], at(f, 0, up ? 99 : -99, 0)) }
    band(gran, 0.12, Z1, 0.12, 5.3); under(gran, 0.12, Z1, false); under(gran, 0.12, 5.3, true, 1.0)
    band(win, 0, 5.3, 0, 13.2)
    for (const [z0, z1] of [[5.3, 5.5], [8.15, 8.5], [11.55, 11.8], [13.05, 13.3]] as XY[]) { band(white, 0.12, z0, 0.12, z1); const A = arc(0.12), B = arc(0); for (let i = 0; i < n; i++) { facing(white, [at(f, ...swap(A[i], z1)), at(f, ...swap(A[i + 1], z1)), at(f, ...swap(B[i + 1], z1)), at(f, ...swap(B[i], z1))], at(f, 0, 99, 0)); if (z0 > 5.3) facing(white, [at(f, ...swap(A[i], z0)), at(f, ...swap(A[i + 1], z0)), at(f, ...swap(B[i + 1], z0)), at(f, ...swap(B[i], z0))], at(f, 0, -99, 0)) } }
    const A = arc(0), P = arc(0.1)
    for (let i = 0; i <= n; i++) if (D || i % 2 === 0) rod(white, at(f, (A[i][0] + P[i][0]) / 2, 5.5, (A[i][1] + P[i][1]) / 2), at(f, (A[i][0] + P[i][0]) / 2, 13.05, (A[i][1] + P[i][1]) / 2), D ? 0.13 : 0.2)
    if (D) for (const z of [9.5, 10.5]) for (let i = 0; i < n; i++) rod(white, at(f, P[i][0], z, P[i][1] - 0.03), at(f, P[i + 1][0], z, P[i + 1][1] - 0.03), 0.09)
    // spiral stairs in the arcade beside the bow
    if (D) for (const g of [-1, 1]) {
      const c = at(f, g * 13.9, 0, -2.9)
      white.loft([ring(c[0], c[1], 0.2, 8, 0, 0), ring(c[0], c[1], 0.2, 8, 0, Z2)])
      for (const z of [1.2, 3.4, 6.9]) {
        const o = (k: number, h: number) => ring(c[0], c[1], k, 12, 0, h)
        white.loft([o(1.05, z - 0.15), o(1.05, z)]); white.cap(o(1.05, z), true); white.cap(o(1.05, z - 0.15), false)
        const t = o(1.0, 0)
        for (const h of [0.45, 0.95]) for (let i = 0; i < 12; i++) { const a = t[i], b = t[(i + 1) % 12]; rod(white, [a[0], a[1], z + h], [b[0], b[1], z + h], 0.06) }
        for (let i = 0; i < 12; i += 2) rod(white, [t[i][0], t[i][1], z], [t[i][0], t[i][1], z + 0.95], 0.06)
      }
    }
    // granite band, flat roof and railing
    band(gran, 0.16, 13.3, 0.16, 14.15); under(gran, 0.16, 13.3, false); under(roof, -0.24, 13.7, true)
    { const o = arc(0.16), q = arc(-0.24); for (let i = 0; i < n; i++) { facing(gran, [at(f, ...swap(o[i], 14.15)), at(f, ...swap(o[i + 1], 14.15)), at(f, ...swap(q[i + 1], 14.15)), at(f, ...swap(q[i], 14.15))], at(f, 0, 99, 0)); gran.quad(at(f, ...swap(q[i + 1], 13.7)), at(f, ...swap(q[i], 13.7)), at(f, ...swap(q[i], 14.15)), at(f, ...swap(q[i + 1], 14.15))) } }
    if (D) {
      const r = arc(-0.1)
      for (const z of [14.45, 14.75, 15.15]) for (let i = 0; i < n; i++) rod(white, at(f, r[i][0], z, r[i][1]), at(f, r[i + 1][0], z, r[i + 1][1]), 0.07)
      for (let i = 1; i < n; i++) rod(white, at(f, r[i][0], 14.15, r[i][1]), at(f, r[i][0], 15.18, r[i][1]), 0.07)
    }
    // side bays: flush glass above, a shallow glazed box with a sloping roof below
    for (const g of [-1, 1]) {
      const u0 = g > 0 ? 5.0 : -11.5, u1 = g > 0 ? 11.5 : -5.0, d = 1.15
      box(gran, f, u0, u1, Z1, 5.3, 0, d + 0.1)
      box(win, f, u0, u1, 5.3, 7.8, 0, d, 'bt')
      facing(white, [at(f, u0, 8.0, d + 0.15), at(f, u1, 8.0, d + 0.15), at(f, u1, 9.0, 0), at(f, u0, 9.0, 0)], at(f, 0, 99, 5))
      box(white, f, u0, u1, 7.8, 8.0, 0, d + 0.15, 't')
      facing(white, [at(f, g * 11.5, 8.0, 0), at(f, g * 11.5, 8.0, d + 0.15), at(f, g * 11.5, 9.0, 0)], at(f, g * 99, 8, 0))
      const k = D ? 4 : 3
      for (let i = 0; i <= k; i++) { const u = g * (6.6 + ((11.42 - 6.6) * i) / k), w = D ? 0.07 : 0.11; if (i && (D || i < k)) box(white, f, u - w, u + w, 5.3, 7.8, d, d + 0.12, 'tb'); box(white, f, u - w, u + w, 9.0, 13.3, -0.3, D ? 0.05 : -0.1, 'tb') }
      for (const [z0, z1] of [[9.0, 9.2], [11.55, 11.8], [13.1, 13.3]] as XY[]) box(white, f, g > 0 ? 6.5 : -11.5, g > 0 ? 11.5 : -6.5, z0, z1, -0.3, D ? 0.08 : -0.06)
      if (D) for (const z of [9.95, 10.75]) box(white, f, g > 0 ? 6.5 : -11.5, g > 0 ? 11.5 : -6.5, z, z + 0.1, -0.3, 0.0)
    }
  }
  function swap(p: XY, z: number): [number, number, number] { return [p[0], z, p[1]] }

  // ================================================================ the two white lattice gates before the east and west doors
  for (const f of [E, W]) {
    // counted in IMGP6046: a girder of seven bays, its lowest strip, nine square panels down each tower and a low foot panel
    const top = 20.8, uo = 6.3, bay = (2 * uo) / 7, ui = uo - bay, d0 = 2.0, d1 = 4.5, zg = 18.3, zb = 17.9, z9 = 0.97
    const w = D ? 0.17 : 0.3, wd = D ? 0.1 : 0.2, P = (u: number, z: number, d: number) => at(f, u, z, d), ds = [d0, d1]
    const bar3 = (a: V3, b: V3, t: number, caps = false) => rod(white, a, b, t, caps)
    const foot = -1 // down into the paving, which falls away a little to the east
    const lev = D ? [0, ...Array.from({ length: 10 }, (_: unknown, i: number) => z9 + ((zb - z9) * i) / 9)] : [foot, 4.6, 9.2, 13.5, zb]
    for (const g of [-1, 1]) {
      const us = [g * ui, g * uo]
      for (const u of us) for (const d of ds) rod(white, P(u, foot, d), P(u, top, d), w, true)
      for (let k = 0; k + 1 < lev.length; k++) {
        const z0 = lev[k], z1 = lev[k + 1]
        for (const d of ds) { bar3(P(us[0], z1, d), P(us[1], z1, d), w); if (D) { bar3(P(us[0], z0, d), P(us[1], z1, d), wd); bar3(P(us[1], z0, d), P(us[0], z1, d), wd) } else bar3(P(us[k % 2], z0, d), P(us[1 - (k % 2)], z1, d), wd) }
        for (const u of us) { bar3(P(u, z1, d0), P(u, z1, d1), w); if (D) { bar3(P(u, z0, d0), P(u, z1, d1), wd); bar3(P(u, z0, d1), P(u, z1, d0), wd) } else if (u === us[1]) bar3(P(u, z0, ds[k % 2]), P(u, z1, ds[1 - (k % 2)]), wd) }
      }
      if (D) for (const u of us) { bar3(P(u, top, d0), P(u, top, d1), w); bar3(P(u, zg, d0), P(u, zg, d1), w); bar3(P(u, zg, d0), P(u, top, d1), wd); bar3(P(u, zg, d1), P(u, top, d0), wd) }
    }
    if (D) {
      for (const d of ds) {
        for (const z of [top, zg]) bar3(P(-uo, z, d), P(uo, z, d), w)
        bar3(P(-ui, zb, d), P(ui, zb, d), w)
        for (let i = 0; i < 7; i++) { const a = -uo + bay * i, b = a + bay; if (i > 1) bar3(P(a, zb, d), P(a, top, d), w); bar3(P(a, zg, d), P(b, top, d), wd); bar3(P(b, zg, d), P(a, top, d), wd) }
      }
      for (let i = 0; i < 7; i++) { const a = -uo + bay * i, b = a + bay; for (const z of [top, zb]) { if (i > 1) bar3(P(a, z, d0), P(a, z, d1), w); bar3(P(a, z, d0), P(b, z, d1), wd); bar3(P(b, z, d0), P(a, z, d1), wd) } }
    } else for (const d of ds) {
      bar3(P(-uo, top, d), P(uo, top, d), w); bar3(P(-ui, zb, d), P(ui, zb, d), w)
      for (let i = 0; i < 3; i++) { const a = -ui + 3 * i, b = a + 3; if (i) bar3(P(a, zb, d), P(a, top, d), w); bar3(P(a, zb, d), P(b, top, d), wd) }
    }
    // the arch truss below it, from tower to tower
    const zs = 12.9, n = D ? 14 : 6, A = (k: number, i: number): XY => { const t = Math.PI - (Math.PI * i) / n; return [(ui - 0.02 + k) * Math.cos(t), zs + (3.6 + k) * Math.sin(t)] }
    for (const d of ds) for (let i = 0; i < n; i++) {
      const p = A(0, i), q = A(0, i + 1); bar3(P(p[0], p[1], d), P(q[0], q[1], d), D ? 0.14 : 0.26, i === 0 || i === n - 1)
      if (!D) continue
      const p1 = A(0.8, i), q1 = A(0.8, i + 1), inP = Math.abs(p1[0]) < ui, inQ = Math.abs(q1[0]) < ui
      if (inP && inQ) bar3(P(p1[0], p1[1], d), P(q1[0], q1[1], d), 0.12)
      if (inQ) bar3(P(p[0], p[1], d), P(q1[0], q1[1], d), 0.09)
      if (inP) bar3(P(p1[0], p1[1], d), P(q[0], q[1], d), 0.09)
    }
    if (D) for (let i = 1; i < n; i++) { const p = A(0, i), q = A(0, i + 1); bar3(P(p[0], p[1], d0), P(p[0], p[1], d1), 0.12); if (i < n - 1) { bar3(P(p[0], p[1], d0), P(q[0], q[1], d1), 0.08); bar3(P(p[0], p[1], d1), P(q[0], q[1], d0), 0.08) } }
    for (const u of [-bay / 2, bay / 2]) for (const d of ds) bar3(P(u, zb, d), P(u, zs + 3.6 * Math.sqrt(1 - (u / ui) ** 2) + (D ? 0.8 : 0), d), D ? 0.12 : 0.24)
  }
  return m
}

export function specs(D: boolean): Spec[] {
  const m = build(D)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = p.pos[i] < -G + 1e-6 ? 0 : p.pos[i] + G
  return [
    [m.gran, finish('red-granite', 0xae7d6b)],
    [m.white, finish('white-steel', 0xf1ede4)],
    [m.win, PALETTE.window],
    [m.glass, PALETTE.glass],
    [m.roof, finish('planted-roof', 0x94796c)],
    [m.door, PALETTE.entrance],
  ]
}
if (import.meta.main) {
  saveModel(ID, 'Rathaus Dortmund', specs(false))
  saveModel(`${ID}.detail`, 'Rathaus Dortmund', specs(true))
}
