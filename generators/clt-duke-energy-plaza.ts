/**
 * Duke Energy Plaza (525 S Tryon St, 2023, Childress Klein; Goettsch
 * Partners), Charlotte — original procedural geometry, CC0-1.0.
 * bun generators/clt-duke-energy-plaza.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor (the
 * centroid of the OSM outline way/1332536425) on the lowest ground. Placed at
 * bearing 48.7, square to Uptown's grid: -x faces South Tryon Street, +y faces
 * St. Peter's Catholic Church, -y faces the Gantt Center and Brooklyn
 * Village Avenue.
 *
 * Identity, in order:
 *  - a sheer 40-storey tower of blue reflective glass, a near-square shaft
 *    with clipped corners, on the Tryon half of the block;
 *  - each face two equal sheets of glass either side of a dark recessed slot,
 *    and the clipped corners dark and recessed too, so the shaft reads as eight
 *    sheets hung round a dark core;
 *  - the sheets run past the flat roof as free-standing screens, all cut by one
 *    plane that rises towards Tryon Street, with gaps at the slots and corners;
 *  - silver-white posts on the sheets' edges;
 *  - a lower podium behind (south-east), 10 to 37 m.
 *
 * Evidence:
 *  - OSM: outline way/1332536425 (192 m, 40 levels); parts way/1332536426
 *    (the tower, 184 m skillion, a 52 x 49 m plan with clipped corners),
 *    way/1332536429 (37 m), way/1332536447 (25 m), way/1332536446 and
 *    way/1332536448 (10 m). Plan measured from these.
 *  - Published: 629 ft / 191.7 m, 40 floors, completed 2023 (CTBUH,
 *    https://www.skyscrapercenter.com/building/duke-energy-plaza/35102;
 *    Wikipedia "Duke Energy Plaza"). Taken as the top of the tallest prism.
 *  - Lidar: USGS_LPC_NC_Phase4_Mecklenburg_2016 (flown 2016-17) predates the
 *    tower; not used.
 *  - Terrain (Mapterhorn): the site falls about 5 m from Tryon (west) to the
 *    south-east corner; elevation 0.
 *  - Photos (Wikimedia Commons, daylight, all by City Dweller 2, CC BY-SA 4.0):
 *    "Duke Energy Plaza January 2023.jpg" (from the north across Tryon, over
 *    St. Peter's: the slots, the stepped top, the logo panel,
 *    https://commons.wikimedia.org/wiki/File:Duke_Energy_Plaza_January_2023.jpg);
 *    "Duke Energy Plaza November 2022.jpg" (from the north-east, the slot full
 *    height and the screens,
 *    https://commons.wikimedia.org/wiki/File:Duke_Energy_Plaza_November_2022.jpg);
 *    "Duke Energy Plaza September 2022.jpg" (from Brooklyn Village Avenue,
 *    south: two faces, their slots and the corner fins,
 *    https://commons.wikimedia.org/wiki/File:Duke_Energy_Plaza_September_2022.jpg).
 *    No commercial imagery. No look-only sources.
 *
 * Measured (December 2026): one joint fit of three cameras, the January 2023,
 * November 2022 and September 2022 photos, to the tower's edges on OSM's plan
 * (1.2 to 1.5 px rms). Sheets 21.3 +- 1 m wide on every face, slots 3.0 +- 0.5
 * m, corners clipped 2.3 to 2.8 m; the glass's top falls 0.27 +- 0.02 m per
 * metre away from Tryon Street, 14 m in all, which is OSM's skillion roof; the
 * dark core stops at 177 +- 1.5 m; storeys 4.2 m. Heights are tied to the
 * published 191.7 m. Before this the model had four prisms of unlike widths
 * with level tops (192, 189, 186 and 184 m) and pale corners.
 * Estimated: how far the core stands back (0.8 m), the plain flat roof (no open
 * photo shows it), a pale line every three storeys and four bays to a sheet
 * standing in for the fine mullion grid (fourteen panes).
 * Doubts: the podium (37, 25 and 10 m parts) is not well photographed; it is
 * drawn plainly in pale grey with two-storey window bands. OSM's part way/1332536427 (28 m) lies on
 * the Gantt Center and is not drawn.
 *
 * SIGNS (December 2026 rework; lettered as the exception STYLE.md allows for
 * famous signs, at the owner's request). The Duke Energy mark and two-line
 * name stand near the top of the north-east and south-west faces, on the panel
 * nearer Tryon Street, since September 2022 (WSOC-TV; Wikipedia). White faces
 * with near-black returns, lit white at night, on a paler glass screen round
 * the plant that is not lit like the offices.
 *  - Letterforms: "Duke Energy logo.svg" (public domain,
 *    https://commons.wikimedia.org/wiki/File:Duke_Energy_logo.svg), checked
 *    against the September and November 2022 photos above.
 *  - Today and at night: "550 South Tryon on South Tryon St Late December
 *    2025.jpg" (City Dweller 2, CC BY-SA 4.0, Wikimedia Commons), the north-
 *    east sign; Flickr 55177715380 (xiquinho, CC BY 4.0, 27 December 2025).
 *    The south-west sign was last seen in the September 2022 photo.
 *  - Size, from the same fit: 16.3 +- 0.5 m wide on the north-east and 15.9 +-
 *    0.5 m on the south-west, drawn 16.1 m on both, 0.76 of a sheet; top at 178
 *    +- 1.5 m.
 *  - The crown screen was magenta in December 2025 and changes colour; it is
 *    left dark. The slots are now dark at night, as in that photo.
 * The detail model adds the storey lines, mullions and podium panes.
 */
import { ShapeUtils, Vector2 } from 'three'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { area, cap, onWall, panel, walls, type XY } from './chi-aon-center'

/**
 * Outlines of a sign, extruded: the exact letterforms of a published mark
 * rather than strokes of even width. `d` is SVG path data (absolute or
 * relative M L H V C S Z), y down; curves are cut into `n` segments, and points that
 * stand out by less than `tol` (an area, in the path's units) are dropped. The other
 * Charlotte crown signs (`duke-energy-center`, `truist-center-charlotte`)
 * use this too.
 */
export function svgRings(d: string, n: number, tol = 1e-4): XY[][] {
  const rings: XY[][] = [], tok = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? []
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, ring: XY[] = []
  const num = () => Number(tok[i++])
  const close = () => { if (ring.length > 2) rings.push(ring); ring = [] }
  while (i < tok.length) {
    if (/[a-zA-Z]/.test(tok[i])) cmd = tok[i++]
    const up = cmd.toUpperCase(), rel = cmd !== up, ox = rel ? x : 0, oy = rel ? y : 0
    if (up === 'Z') { close(); x = sx; y = sy; ring = [[x, y]]; continue }
    if (up === 'M') { close(); x = sx = ox + num(); y = sy = oy + num(); ring = [[x, y]]; cmd = rel ? 'l' : 'L' }
    else if (up === 'L') { x = ox + num(); y = oy + num(); ring.push([x, y]) }
    else if (up === 'H') { x = ox + num(); ring.push([x, y]) }
    else if (up === 'V') { y = oy + num(); ring.push([x, y]) }
    else if (up === 'C' || up === 'S') {
      const [x1, y1] = up === 'C' ? [ox + num(), oy + num()] : [cx, cy]
      const x2 = ox + num(), y2 = oy + num(), x3 = ox + num(), y3 = oy + num()
      for (let k = 1; k <= n; k++) {
        const t = k / n, q = 1 - t, a = q * q * q, b = 3 * q * q * t, c = 3 * q * t * t, e = t * t * t
        ring.push([a * x + b * x1 + c * x2 + e * x3, a * y + b * y1 + c * y2 + e * y3])
      }
      x = x3; y = y3; cx = 2 * x3 - x2; cy = 2 * y3 - y2
      continue
    } else throw new Error(`svgRings: ${cmd}`)
    cx = x; cy = y
  }
  close()
  // Drop repeated points, then those whose triangle with their neighbours is smallest.
  return rings.map(r => {
    const u = r.filter((p, k) => { const q = r[(k + 1) % r.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-4 })
    while (u.length > 3) {
      const size = u.map((p, k) => Math.abs(area([u[(k + u.length - 1) % u.length], p, u[(k + 1) % u.length]])))
      const least = size.indexOf(Math.min(...size))
      if (size[least] > tol) break
      u.splice(least, 1)
    }
    return u
  }).filter(r => r.length > 2)
}

/**
 * Extrudes even-odd nested rings (y down) `depth` out of a sign face. `place`
 * maps the rings' own x and y, and w metres out of the face, into the model;
 * `side` takes the returns when they are another colour than the faces.
 */
export function extrudeRings(part: Part, rings: XY[][], depth: number, place: (x: number, y: number, w: number) => V3, side: Part | null = part) {
  const inside = (p: XY, r: XY[]) => r.reduce((o, a, i) => {
    const b = r[(i + 1) % r.length]
    return (a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0] ? !o : o
  }, false)
  const level = rings.map((r, i) => rings.filter((q, j) => j !== i && inside(r[0], q)).length)
  const turned = (r: XY[], ccw: boolean) => area(r) > 0 === ccw ? r : [...r].reverse()
  rings.forEach((r, i) => {
    if (level[i] % 2) return
    // Seen by the reader y runs down, so a ring clockwise in x, y is counter-clockwise to them.
    const outer = turned(r, false)
    const holes = rings.filter((q, j) => level[j] === level[i] + 1 && inside(q[0], r)).map(q => turned(q, true))
    const flat = [outer, ...holes].flat()
    const faces = ShapeUtils.triangulateShape(outer.map(p => new Vector2(...p)), holes.map(h => h.map(p => new Vector2(...p))))
    for (const [a, b, c] of faces) {
      const t = [flat[a], flat[b], flat[c]], q = area(t) < 0 ? t : [t[0], t[2], t[1]]
      part.tri(place(...q[0], depth), place(...q[1], depth), place(...q[2], depth))
    }
    if (side) for (const e of [outer, ...holes]) e.forEach((p, k) => {
      const q = e[(k + 1) % e.length]
      side.quad(place(p[0], p[1], 0), place(q[0], q[1], 0), place(q[0], q[1], depth), place(p[0], p[1], depth))
    })
  })
}

const BEARING = 48.7
const ANCHOR: [number, number] = [35.2232334, -80.8474495]

/** "Duke Energy logo.svg", without its registered mark; 593.7 wide and 195.2 high. */
const MARK = [
  'm 229.29954,10.798378 -17.2025,0 0,80.29751 16.90875,0 c 27.88125,0 45.225,-15.55625 45.225,-40.58621 0,-24.1063 -17.6375,-39.7113 -44.93125,-39.7113 z',
  ' m -5.36625,10.9663 2.3675,0 c 16.475,0 36.09375,4.8287 36.09375,28.9887 0,24.15626 -19.61875,28.98501 -36.09375,28.98501 l -2.3675,0 0,-57.97371 z m 104.59875,36.1862',
  ' c 0,15.84501 -5.795,23.53001 -17.8275,23.53001 -12.03,0 -17.875,-7.63625 -17.875,-23.53001 l 0,-47.1525 -11.83625,0 0,50.4875 c 0,18.79376 11.885,31.45001',
  ' 29.6625,31.45001 17.78375,0 29.66875,-12.6075 29.66875,-31.45001 l 0,-50.4875 -11.7925,0 0,47.1525 z m 45.415,-10.9175 36.23625,-36.2837 -15.70375,0 -31.69,32.4162',
  ' 0,-32.4162 -11.84,0 0,80.34621 11.84,0 0,-33.14501 2.755,-2.6562 28.98375,35.94246 16.1375,0 -36.71875,-44.20376 m 85.035,33.04626 -32.2275,0 0,-27.48996',
  ' 31.3575,0 0,-11.015 -31.3575,0 0,-19.81 32.2275,0 0,-11.015 -44.01375,0 0,80.34621 44.01375,0 0,-11.01625 m -246.885,113.437512 43.965,0 0,-11.015 -32.12875,0',
  ' 0,-27.49 31.3075,0 0,-10.9675 -31.3075,0 0,-19.85375 32.12875,0 0,-10.97125 -43.965,0 0,80.2975 m 134.36,0 44.11125,0 0,-11.015 -32.275,0 0,-27.49 31.3575,0',
  ' 0,-10.9675 -31.3575,0 0,-19.85375 32.275,0 0,-10.97125 -44.11125,0 0,80.2975 m -22.12875,-80.2975 0,56.24 -51.40125,-56.24 -7.2025,0 0,80.2975 11.83625,0',
  ' 0,-56.7675 50.97125,56.7675 7.53875,0 0,-80.2975 -11.7425,0 m 121.41625,23.34 c 0.01,-7.905 -4.11625,-15.235 -10.87375,-19.32625 -6.61625,-3.04625 -13.9025,-4.34125',
  ' -21.1625,-3.77 l -12.705,0 0,80.05375 11.83625,0 0,-33.095 2.66,0 22.99375,33.095 14.4975,0 -25.22,-34.10625 c 10.835,-2.09875 18.48625,-11.83125 17.97375,-22.85125',
  ' z m -11.21125,0.435 c 0,9.17875 -6.08875,13.28625 -19.7125,13.28625 l -2.075,0 0,-26.285 1.54375,0 c 13.8175,0 20.24375,4.155 20.24375,12.95 l 0,0.0488',
  ' z m 63.09625,25.99125 20.195,0 c -1.10875,12.03125 -13.81375,21.16125 -24.54125,21.16125 -16.48,-0.8 -29.43875,-14.375 -29.4725,-30.87375 -0.4,-13.09125',
  ' 7.7925,-24.9125 20.195,-29.13625 12.4025,-4.21875 26.10375,0.15625 33.77,10.7775 l 0.7275,0.96625 8.115,-8.0175 -0.58125,-0.77625 c -12.13875,-14.99 -32.96375,-19.72125',
  ' -50.39,-11.45 -17.4275,8.27125 -26.92875,27.3975 -22.99375,46.28375 3.93625,18.8825 20.28875,32.6225 39.565,33.2425 20.58125,0.43 37.6225,-15.89875 38.07125,-36.48',
  ' l 0,-6.665 -32.66,0 0,10.9675 z m 82.475,-49.76625 -18.60375,32.37375 -18.55,-32.37375 -13.6275,0 26.28375,45.5125 0,34.785 11.83625,0 0,-34.785 26.28375,-45.5125',
  ' -13.6225,0 M 119.67454,171.4859 c -4.41875,4.6975 -10.2925,7.75875 -16.67,8.69625 -9.662497,0.58125 -19.081247,-5.36125 -21.933747,-26.9575 l -39.0375,-11.49875',
  ' c 17.05625,60.7325 64.257497,58.60375 80.493747,32.1775 1.1075,-1.73875 0.77125,-2.6075 0,-3.0425 -0.7775,-0.43375 -1.73875,-0.43375 -2.8525,0.625 z m',
  ' 0,-159.432522 c -15.7025,-31.4025 -71.357497,-0.3862 -81.019997,80.68251 -0.80125,3.72125 0.9525,7.520012 4.29625,9.326262 4.94125,2.69125 10.3275,4.4725',
  ' 15.89875,5.26375 4.2675,1.00125 8.6625,1.3725 13.0425,1.11375 3.925,-0.17125 7.1775,-3.115 7.72875,-7.0075 8.31125,-86.962472 28.168747,-106.6737718 37.397497,-87.977472',
  ' 1.06,2.1725 3.77,1.015 2.6075,-1.4013 l 0.0487,0 z M 110.06079,39.494678 c -3.90625,-0.62 -7.8175,1.0987 -10,4.3987 -2.304997,4.1463 -3.808747,8.6813',
  ' -4.448747,13.3838 -1.03,4.7562 -1.3425,9.6437 -0.9175,14.49246 0.75125,2.5875 3.105,4.375 5.801247,4.395 17.7775,1.1125 69.955,8.55375 77.29875,23.725',
  ' 4.835,10.435012 -9.6625,13.091262 -20.385,15.845012 -3.57,0.64375 -6.3625,3.4375 -7.0075,7.00625 -1.22,5.39625 -0.17,11.05 2.90125,15.655 1.3575,2.29',
  ' 4.32125,3.04625 6.61625,1.68875 l 0.63,-0.43375 c 5.52625,-3.6425 10.42375,-8.16 14.49125,-13.38375 34.88375,-48.652512 -38.26125,-86.241272 -64.98,-86.772472',
  ' z M 127.98579,119.16215 C 40.490793,128.82465 -28.552957,88.824638 23.723293,79.113388 c 0,0 6.66875,-1.5475 7.92375,-5.3175 1.255,-3.765 1.64125,-4.82871',
  ' 3.09125,-10.38621 0.9175,-3.4275 1.73875,-5.3613 2.6125,-8.0175 1.39625,-4.1063 -1.21125,-6.5713 -7.0075,-3.72 -47.7825,23.33496 -33.8175,66.913722 5.17125,88.749972',
  ' 25.5275,14.92125 55.645,19.96125 84.643747,14.155 4.815,-0.9125 9.00875,-3.8275 11.5475,-8.0175 3.93125,-5.90375 5.645,-13.0075 4.83,-20.05375 0.0725,-2.1825',
  ' -0.855,-4.2775 -2.525,-5.68875 -1.665,-1.41125 -3.88625,-1.9875 -6.025,-1.5575 l 0,-0.0975 z',
].join('')
const MARK_W = 593.7

function build(detail: boolean) {
  const glass = new Part(), slot = new Part(), fin = new Part(), roof = new Part(), crown = new Part(), lit = new Part()

  // --- Tower plan (OSM way/1332536426, squared): x -54.4..-2.4, y -24.3..24.6.
  const X0 = -54.4, X1 = -2.4, Y0 = -24.3, Y1 = 24.6
  const CLIP = 2.6, SLOT = 3, DEPTH = 0.8, EDGE = detail ? 0.35 : 0.45
  const LOBBY = 12, STOREY = 4.2
  const PALE = 170.3 // the paler glass round the plant starts here
  const CORE = 176.5 // the flat roof; above it the glass stands free, as screens
  /** One plane cuts off all the glass: 191.8 m at Tryon Street, 0.27 m lower for every metre away from it. */
  const top = (x: number) => 191.8 - 0.27 * (x - X0)
  const at = (p: XY, z: number): V3 => [p[0], p[1], z]

  // The dark core shows in the slot in the middle of each face and at the four clipped corners.
  {
    const x0 = X0 + DEPTH, x1 = X1 - DEPTH, y0 = Y0 + DEPTH, y1 = Y1 - DEPTH, c = 1.7
    const ring: XY[] = [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]]
    walls(slot, ring, 0, CORE)
    cap(roof, ring, CORE)
  }

  // Eight sheets of glass, two to a face, counter-clockwise from the south-west face's Tryon end.
  const xm = (X0 + X1) / 2, ym = (Y0 + Y1) / 2, h = SLOT / 2
  const sheets: [XY, XY][] = [
    [[X0 + CLIP, Y0], [xm - h, Y0]], [[xm + h, Y0], [X1 - CLIP, Y0]],
    [[X1, Y0 + CLIP], [X1, ym - h]], [[X1, ym + h], [X1, Y1 - CLIP]],
    [[X1 - CLIP, Y1], [xm + h, Y1]], [[xm - h, Y1], [X0 + CLIP, Y1]],
    [[X0, Y1 - CLIP], [X0, ym + h]], [[X0, ym - h], [X0, Y0 + CLIP]],
  ]
  for (const [a, b] of sheets) {
    const { L } = onWall(a, b), ta = top(a[0]), tb = top(b[0]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const back = (p: XY): XY => [p[0] - t[1] * DEPTH, p[1] + t[0] * DEPTH]
    const along = (u: number, off = 0): XY => [a[0] + t[0] * u + t[1] * off, a[1] + t[1] * u - t[0] * off]
    const topAt = (u: number) => ta + (tb - ta) * u / L
    const A = back(a), B = back(b)
    walls2(glass, a, b, 0, PALE)
    crown.quad(at(a, PALE), at(b, PALE), at(b, tb), at(a, ta))
    // its edges are pale posts, and so is the rim; above the roof its back shows
    fin.quad(at(b, 0), at(B, 0), at(B, tb), at(b, tb))
    fin.quad(at(A, 0), at(a, 0), at(a, ta), at(A, ta))
    fin.quad(at(a, ta), at(b, tb), at(B, tb), at(A, ta))
    crown.quad(at(B, CORE), at(A, CORE), at(A, ta), at(B, tb))
    /** A pale line up the glass from z0 to the sloping rim. */
    const post = (u0: number, u1: number, z0: number, off: number) =>
      fin.quad(at(along(u0, off), z0), at(along(u1, off), z0), at(along(u1, off), topAt(u1)), at(along(u0, off), topAt(u0)))
    post(0, EDGE, 0, 0.05)
    post(L - EDGE, L, 0, 0.05)
    // Every storey line and every other mullion close up; every third storey and four bays from afar.
    const n = detail ? 7 : 4, half = detail ? 0.07 : 0.1
    for (let k = 1; k < n; k++) post(L * k / n - half, L * k / n + half, LOBBY + 0.3, 0.05)
    const step = detail ? STOREY : 3 * STOREY, line = detail ? 0.1 : 0.18
    for (let z = PALE; z > LOBBY + 2; z -= step) panel(fin, a, b, EDGE, L - EDGE, z - line, z + line, 0.04)
    if (detail) for (let z = PALE + STOREY; z < Math.max(ta, tb) - 2; z += STOREY) {
      // level lines over the pale glass, as far as the rim allows
      const end = ta === tb ? L : (z + 1 - ta) / (tb - ta) * L
      const [u0, u1] = ta === tb || (end <= 0 || end >= L) ? [EDGE, L - EDGE] : ta > tb ? [EDGE, end] : [end, L - EDGE]
      if (Math.min(topAt(u0), topAt(u1)) > z + 0.5) panel(fin, a, b, u0, u1, z - line, z + line, 0.04)
    }
    panel(fin, a, b, EDGE, L - EDGE, LOBBY - 0.3, LOBBY + 0.3, 0.04)
  }
  function walls2(part: Part, a: XY, b: XY, z0: number, z1: number) { part.quad(at(a, z0), at(b, z0), at(b, z1), at(a, z1)) }

  // --- Podium (OSM parts), pale grey with two-storey window bands.
  const podium: [XY[], number][] = [
    // way/1332536429, 37 m
    [[[-3.1, -22.1], [-5.8, -24.7], [-5.8, -32.2], [51.4, -32.2], [51.7, 31.7], [49.0, 31.6], [6.6, 30.8], [6.1, 23.4], [-4.1, 23.8], [-1.7, 20.8]], 37],
    // way/1332536447, 25 m
    [[[-4.1, 23.8], [6.1, 23.4], [6.6, 30.8], [49.0, 31.6], [49.1, 38.2], [-4.1, 37.1]], 25],
    // way/1332536446, 10 m
    [[[-23.3, 30.4], [-23.1, 24.3], [-4.1, 23.8], [-4.2, 31.0]], 10],
    // way/1332536448, 10 m
    [[[-55.0, -13.6], [-61.3, -13.2], [-61.6, -28.4], [-60.4, -32.2], [-5.8, -31.4], [-5.8, -24.7], [-52.5, -24.1], [-55.3, -20.9]], 10],
  ]
  for (const [r0, h] of podium) {
    const area = r0.reduce((s, a, i) => { const b = r0[(i + 1) % r0.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
    const r = area < 0 ? [...r0].reverse() : r0
    walls(fin, r, 0, h)
    cap(roof, r, h)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], { L } = onWall(a, b)
      if (L < 6) continue
      const n = Math.max(1, Math.round(L / 7)), w = (L - (n + 1) * 1.2) / n
      for (let k = 0; k < n; k++) {
        const s0 = 1.2 + k * (w + 1.2)
        for (let z = 1; z + 6 <= h; z += 8) for (const [u0, u1] of detail ? [[s0, s0 + w / 2 - 0.15], [s0 + w / 2 + 0.15, s0 + w]] : [[s0, s0 + w]])
          for (const [v0, v1] of detail ? [[z, z + 2.5], [z + 3.1, z + 5.6]] : [[z, z + 5.6]]) panel(glass, a, b, u0, u1, v0, v1)
      }
    }
  }

  // --- The signs, on the Tryon panel of the north-east and south-west faces:
  // white faces on dark returns, both 16.1 m wide.
  const SIGN_DEPTH = 0.7, SIGN_W = 16.1, SIGN_TOP = 178, k = SIGN_W / MARK_W
  const rings = svgRings(MARK, 4, detail ? .5 : 4)
  extrudeRings(lit, rings, SIGN_DEPTH, (u, v, out) => [xm - h - 2.1 - u * k, Y1 + out, SIGN_TOP - v * k], detail ? slot : null)
  extrudeRings(lit, rings, SIGN_DEPTH, (u, v, out) => [X0 + CLIP + 2.2 + u * k, Y0 - out, SIGN_TOP - v * k], detail ? slot : null)

  return [
    { part: glass, material: { ...PALETTE.window, color: 0x6f9bcc } },
    { part: crown, material: { ...PALETTE.glass, color: 0x83b0cf } },
    // The slots, which stay dark at night, and the letters' returns.
    { part: slot, material: finish('glass-slot', 0x2c4868) },
    { part: fin, material: finish('duke-plaza-fin', 0xe4e8ea) },
    { part: roof, material: PALETTE.roof },
    { part: lit, material: finish('neon-duke-sign', 0xf4f7fa) },
  ]
}

async function write(detail: boolean, maxTriangles: number, maxBytes: number) {
  const parts = build(detail), triangles = parts.reduce((n, p) => n + p.part.triangles, 0)
  const glb = writeGlb('Duke Energy Plaza', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
  if (triangles > maxTriangles || glb.length > maxBytes) throw new Error(`budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/clt-duke-energy-plaza${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(false, 5000, 250_000)
  await write(true, 40_000, 1_500_000)
}
