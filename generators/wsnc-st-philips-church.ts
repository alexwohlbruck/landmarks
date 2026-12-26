/**
 * St. Philips Moravian Church, Old Salem, Winston-Salem (brick church 1861,
 * front addition 1890; the oldest African American church standing in North
 * Carolina): procedural, CC0-1.0.
 * bun generators/wsnc-st-philips-church.ts  (writes the low and detail GLBs)
 *
 * OSM names it "Saint Philips African Moravian Church"; the congregation, the
 * National Historic Landmark nomination and Wikipedia say St. Philips Moravian
 * Church. The reconstructed 1823 log church to the south-west
 * (way/168186693) is a separate building and is not drawn.
 *
 * Map frame: x east (the long axis), y north, z up, metres, turned to bearing
 * -8.5, the axis of OSM way/168186699. Origin: that outline's centroid
 * (-80.240215, 36.084148). The front faces west. Elevation 0.
 *
 * Measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017) at 0.5 m.
 * Z() takes lidar metres above 230.90 m and subtracts B = 8.3, the lowest
 * ground at the walls (south-east corner; the front stands 0.45 m higher).
 * Ridge 18.5, eaves 15.4, belfry top 22.75, apse roof 14.0-14.4, brick stacks
 * 17.3. The outline is the roof's edge, so the walls stand inside it by the
 * overhang; the lidar roof sits 0.35 m south of it and the model keeps to OSM.
 * Measured from photos (the front scaled from the wall's width, the south side
 * from a projective fit through its corners): every window, the door, hood,
 * cornice returns and the flue pipe. The joint between the two builds is
 * x = -5.9, also a pair of nodes in the outline.
 *
 * Published: Old Salem Historic District National Historic Landmark nomination
 * (https://files.nc.gov/historic-preservation/nr/FY0009.pdf, Lot 249) and the
 * church's own National Register nomination
 * (https://files.nc.gov/ncdcr/nr/FY2125.pdf): the 1890 addition is the front;
 * north and south sides alike, two 12/12 windows with a terra cotta flue
 * between them, then four 9/9 windows with a brick chimney midway; a small
 * shed-roofed apse at the rear with a window in each side wall.
 *
 * Photos (evidence, all https://commons.wikimedia.org/wiki/File:...):
 *  St._Philips_Moravian_Church,_Old_Salem,_2025-03-01.jpg (south-west), ...-1.jpg
 *  (north-west), ...-2.jpg (front), ...-3.jpg (south-west, belfry),
 *  Entrance_to_St._Philips_Moravian_Church,_Old_Salem,_2025-03-01.jpg, Cbaile19, CC0
 * Roof: NC OneMap state orthophotos (terms: free and unrestricted use).
 * Look-only: none.
 *
 * Estimated: the east end (no photo): the apse's size is from the lidar, its
 * windows are from the nominations, and the cornice returns repeat the front's.
 * The north side mirrors the south, as the nominations say.
 * Left out: the plaque's lettering, handrails, door lamp, lightning rod,
 * earthquake bolts, fences.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, archBand, rect } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { prismX, roofX } from './ral-holy-name-of-jesus-cathedral'
import { bar, sash, solid, writePair } from './wsnc-home-moravian-church'

const B = 8.3 // lidar metres (above 230.90) of the model's y = 0
const Z = (l: number) => l - B
const HW = 6.45, XW = -13.55, XJ = -5.9, XE = 13.4 // walls: half width, front, joint, rear
const K = 0.43, RIDGE = Z(18.55), OV = 0.65 // roof pitch, ridge, eaves overhang

function build(detail: boolean) {
  const brick = new Part(), old = new Part(), trim = new Part(), win = new Part(), roof = new Part(), rust = new Part()
  const W: Face = { o: [XW, 0, 0], n: [-1, 0] } // s runs south
  const E: Face = { o: [XE, 0, 0], n: [1, 0] } // s runs north

  // ============================================================ walls and roof
  const top = RIDGE - 0.22
  const sec: XY[] = [[-HW, 0], [HW, 0], [HW, top - HW * K], [0, top], [-HW, top - HW * K]]
  prismX(brick, XW, XJ, sec)
  prismX(old, XJ, XE, sec)
  roofX(roof, XW - 0.5, XE + 0.38, 0, HW, RIDGE - HW * K, RIDGE, OV, 0.16)

  // the white box cornice along the sides, with its returns on both gable ends
  for (const sg of [-1, 1]) {
    prismX(trim, XW - 0.42, XE + 0.3, [[sg * HW, Z(14.85)], [sg * (HW + 0.12), Z(14.85)], [sg * (HW + 0.14), Z(15.05)], [sg * (HW + 0.56), Z(15.12)], [sg * (HW + 0.6), Z(15.42)], [sg * HW, Z(15.7)]])
    for (const [f, d] of [[W, 0.42], [E, 0.3]] as [Face, number][]) {
      const a = sg * 5.35, b = sg * (HW + 0.1)
      extrudeShape(trim, f, bar(Math.min(a, b), Z(15.1), Math.max(a, b), Z(15.45)), 0, d)
      const c = sg * 5.6
      extrudeShape(trim, f, bar(Math.min(c, b), Z(14.85), Math.max(c, b), Z(15.1)), 0, 0.14)
    }
  }
  // the raking cornice: a deep outer moulding over a broad board
  for (const [f, d] of [[W, 0.44], [E, 0.32]] as [Face, number][]) for (const sg of [-1, 1]) {
    const at = (s: number, o: number): XY => [sg * s, RIDGE - s * K - o]
    extrudeShape(trim, f, [at(0, 0.14), at(HW + 0.56, 0.14), at(HW + 0.56, 0.42), at(0, 0.42)], 0, d)
    solid(trim, f, [at(0, 0.42), at(HW, 0.42), at(HW, 0.78), at(0, 0.78)], -0.02, 0.14)
  }

  // ============================================================ the front
  for (const s of [-3.78, 3.78]) sash(trim, win, W, s, 1.0, Z(10.6), Z(14.4), detail, false, false)
  {
    // white double doors under a wide transom
    extrudeShape(trim, W, bar(-0.95, Z(9.45), 0.95, Z(12.72)), 0, 0.05)
    flatShape(win, W, bar(-0.8, Z(11.85), 0.8, Z(12.57)), 0.072)
    if (detail) {
      for (const s of [-0.48, -0.16, 0.16, 0.48]) flatShape(trim, W, bar(s - 0.03, Z(11.85), s + 0.03, Z(12.57)), 0.09)
      flatShape(trim, W, bar(-0.8, Z(12.18), 0.8, Z(12.24)), 0.09)
      flatShape(roof, W, bar(-0.02, Z(9.52), 0.02, Z(11.72)), 0.062)
      for (const s of [-0.41, 0.41]) extrudeShape(trim, W, bar(s - 0.24, Z(9.75), s + 0.24, Z(11.5)), 0.05, 0.08)
    }
    // the Moravian hood on its scrolled brackets
    const n = detail ? 14 : 8, zs = Z(12.33), r = 1.33
    solid(trim, W, archBand(0, zs, r - 0.16, r, zs - 0.12, n), 0, 1.15)
    extrudeShape(roof, W, archBand(0, zs, r, r + 0.06, zs - 0.08, n), 0, 1.05)
    for (const s of [-r + 0.08, r - 0.08]) prismY2(trim, s - 0.08, s + 0.08, [[XW, zs - 0.12], [XW - 1.0, zs - 0.12], [XW - 0.85, zs - 0.26], [XW - 0.3, zs - 0.34], [XW - 0.18, zs - 0.5], [XW, zs - 0.5]])
    // granite landing and four steps
    box(roof, XW - 0.55, -1.02, XW, 1.02, 0, Z(9.45))
    const m = detail ? 4 : 2
    for (let i = 0; i < m; i++) box(roof, XW - 0.55 - (i + 1) * 1.4 / m, -1.02, XW - 0.55 - i * 1.4 / m, 1.02, 0, Z(9.45 - (i + 1) * 0.6 / (m + 0.5)))
    // the memorial stone along the foundation, left of the door
    box(rust, XW - 0.09, 1.02, XW, HW, 0, Z(9.5))
  }

  // ============================================================ the sides, alike
  for (const sg of [-1, 1]) {
    const f: Face = { o: [0, sg * HW, 0], n: [0, sg] } // s = -sg * x
    for (const x of [-11.2, -7.75]) sash(trim, win, f, -sg * x, 1.0, Z(10.6), Z(14.4), detail, false, false)
    for (const x of [-1.42, 2.1, 5.7, 9.3]) sash(trim, win, f, -sg * x, 0.95, Z(10.65), Z(13.5), detail, false, false)
    // the terra cotta flue on its bracket, up past the eaves
    const x = -9.2, y = (a: number) => sg * (HW + a), w = 0.15
    const pipe = (y0: number, y1: number, z0: number, z1: number, h = w) => box(rust, x - h, Math.min(y(y0), y(y1)), x + h, Math.max(y(y0), y(y1)), z0, z1)
    pipe(0, 0.4, Z(11.35), Z(11.5), 0.26)
    pipe(0.05, 0.35, Z(11.5), Z(14.9))
    pipe(0.05, 0.35, Z(15.55), Z(16.55))
    if (detail) pipe(0, 0.4, Z(16.4), Z(16.6), 0.2)
    // the brick stack midway along the 1861 church
    const yc = sg * 5.75
    box(brick, 2.85, yc - 0.36, 3.55, yc + 0.36, Z(15.7), Z(17.35))
    box(brick, 2.78, yc - 0.43, 3.62, yc + 0.43, Z(17.05), Z(17.25))
    // brown downpipes at the ends and past the joint
    if (detail) for (const x of [XW + 0.14, 1.0, XE - 0.14]) box(rust, x - 0.055, Math.min(y(0), y(0.12)), x + 0.055, Math.max(y(0), y(0.12)), Z(8.5), Z(14.86))
  }

  // ============================================================ the shed-roofed apse at the rear
  {
    const h = 2.3, x1 = XE + 1.45
    prismY2(old, -h, h, [[XE, 0], [x1, 0], [x1, Z(13.85)], [XE, Z(14.4)]])
    prismY2(roof, -h - 0.2, h + 0.2, [[XE, Z(14.55)], [x1 + 0.25, Z(13.9)], [x1 + 0.25, Z(13.76)], [XE, Z(14.4)]])
    for (const sg of [-1, 1]) sash(trim, win, { o: [XE + 0.75, sg * h, 0], n: [0, sg] }, 0, 0.6, Z(10.9), Z(12.6), false)
  }

  // ============================================================ the belfry, over the west end of the 1861 church
  {
    const cx = -3.5
    const frustum = (h0: number, z0: number, h1: number, z1: number) => {
      const a = rect(cx - h0, -h0, cx + h0, h0), b = rect(cx - h1, -h1, cx + h1, h1), outs: [number, number][] = [[0, -1], [1, 0], [0, 1], [-1, 0]]
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quadO(trim, [...a[i], z0], [...a[j], z0], [...b[j], z1], [...b[i], z1], [...outs[i], 0]) }
    }
    const sq = (p: Part, h: number, z0: number, z1: number) => box(p, cx - h, -h, cx + h, h, z0, z1)
    sq(trim, 1.42, Z(17.3), Z(19.35)) // the plain base
    sq(roof, 1.52, Z(19.35), Z(19.45))
    frustum(1.3, Z(19.45), 1.12, Z(21.95)) // the tapering stage
    box(trim, cx - 1.22, -1.22, cx + 1.22, 1.22, Z(21.75), Z(21.98)); sq(trim, 1.42, Z(22.1), Z(22.45)); sq(trim, 1.32, Z(21.98), Z(22.1))
    sq(roof, 1.3, Z(22.45), Z(22.72))
    // a tall louvre in each face, leaning with it
    const t = (1.3 - 1.12) / 2.5
    const o: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]]
    for (const n of o) {
      const put = (p: Part, s0: number, s1: number, l0: number, l1: number, d: number) => {
        const v = (s: number, l: number): [number, number, number] => { const r = 1.3 - (l - 19.45) * t + d; return [cx + n[0] * r - n[1] * s, n[1] * r + n[0] * s, Z(l)] }
        quadO(p, v(s0, l0), v(s1, l0), v(s1, l1), v(s0, l1), [n[0], n[1], 0])
      }
      put(roof, -0.34, 0.34, 19.95, 21.5, 0.03)
      if (detail) {
        for (let i = 0; i < 6; i++) put(trim, -0.34, 0.34, 20.02 + i * 0.26, 20.16 + i * 0.26, 0.055)
        for (const s of [-0.98, 0.98]) put(trim, s - 0.09, s + 0.09, 19.55, 21.7, 0.05)
      }
    }
  }

  return [
    { part: brick, material: finish('addition-brick', 0xbb7f63) },
    { part: old, material: finish('church-brick', 0xb37359) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('weathered-shingle', 0x9a9995) },
    { part: rust, material: finish('terra-cotta-brown', 0x8d665b) },
  ]
}
/** A closed prism with an (x, z) section between two y values. */
function prismY2(p: Part, y0: number, y1: number, sec: XY[]) {
  solid(p, { o: [0, y0, 0], n: [0, -1] }, sec, y0 - y1, 0)
}

if (import.meta.main) await writePair('wsnc-st-philips-church', 'St. Philips Moravian Church', build, { bearing: -8.5, height: Z(22.72), replaces: ['way/168186699'] })
