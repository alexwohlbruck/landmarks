/**
 * Law Courts (Arthur Erickson, 1973-79), 800 Smithe Street, Robson Square,
 * Vancouver: procedural, CC0-1.0, no textures.
 *   bun generators/van-law-courts.ts
 *
 * The courthouse block between Smithe and Nelson, Hornby and Howe: a long
 * board-formed concrete building under one huge sloped glass roof on a
 * white space frame. The roof is an asymmetric gable running the length of
 * the block: a long slope falls about 35 degrees from a flat crest near the
 * Howe Street side down to the Hornby Street side over the Great Hall and
 * the stepped, planted courtroom terraces; a short steep slope drops to the
 * Howe side. Lower concrete blocks close each end, with planted terraces
 * along Hornby. Robson Square (the plaza, the bridge over Smithe and the
 * government offices to the north) is not drawn: it is its own OSM
 * building (way/1384440657).
 *
 * Map frame: x east', y north', z up, metres, turned to bearing 44.5 (the
 * downtown grid): +y is Smithe Street (north-east), -y Nelson Street, -x
 * Hornby Street, +x Howe Street. Anchor: the area centroid of OSM
 * way/137903324, lng -123.1236744, lat 49.2806998. Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/137903324 (Law Courts, Q6503009, 7 levels, concrete,
 *    roof #bdb6b0) and its parts: way/327005467 (skillion, 10 m eave rising
 *    25 m, x -34..6.7: the long glass slope), way/361956889 (35 m, the
 *    crest), way/361655450 (skillion, the Howe slope), way/361956890 and
 *    way/361956891 (the Nelson end, 10 and 25 m), way/1493438673 (the
 *    Smithe end, 5 levels).
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence - Vancouver),
 *    bldgid 145241, tops above sea level: the long west roof facet 64.1
 *    (x -33..14, the full length), the crest facet 63.1 (x 14..30), the Howe
 *    facet 57.8 (x 30..35); the Hornby terrace 37.4; the Nelson end blocks
 *    38.8, 47.9, 54.5; the Smithe end blocks 53.9, 54.4, 57.2, 42.5, 41.4,
 *    and the low corner 42.0. Ground (base) 28.0-29.6.
 *  - Mapterhorn terrain (tools/terrain.ts check): the lowest drawn ground
 *    under the footprint is 24.4 m above sea level (y = 0), at the Howe /
 *    Smithe corner; most of the site stands 4-7 m over it, falling from
 *    Hornby to Howe, which matches the lidar base (28.0-29.6). Heights are
 *    the lidar tops less 24.4.
 *  - Photos (EVIDENCE):
 *    - ab1, ab2, ab3: Ash-M-Bishop, "Vancouver Law Courts 1/2/3.jpg", CC0
 *      (the long slope from the Hornby terraces, the space frame, the
 *      concrete frames under the glass).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Law_Courts_1.jpg
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Law_Courts_2.jpg
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Law_Courts_3.jpg
 *    - jm1, jmp: Joe Mabel, "Vancouver - law courts 01.jpg" and "... pano
 *      01.jpg", CC BY-SA 3.0 (the entrance steps under the low end of the
 *      roof; the ribbon windows under deep concrete bands).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_-_law_courts_01.jpg
 *      https://commons.wikimedia.org/wiki/File:Vancouver_-_law_courts_pano_01.jpg
 *    - aer: UBCRobs, "Aerial Shot of Robson Square Vancouver, BC.jpg", CC
 *      BY-SA 4.0 (from the Art Gallery: the roof's cross-section, crest on
 *      the Howe side, slope down to Hornby).
 *      https://commons.wikimedia.org/wiki/File:Aerial_Shot_of_Robson_Square_Vancouver,_BC.jpg
 *    - st: Sam Town, "Vancouver Law Courts", CC BY 2.0 (Flickr; the planted
 *      Hornby terraces in front of the glass).
 *      https://www.flickr.com/photos/49733124@N08/52446679610
 *  No lidar point cloud or aerial orthophoto (Canada); no commercial imagery.
 *
 * Estimated, and doubts:
 *  - The roof read from the lidar facets and OSM parts together: crest
 *    37.7 m over y = 0 from x 6.5 to 28, the Hornby eave at x -30 and
 *    12.2 m, the Howe eave 30.1 m at x 34.3. The facets only give each
 *    plane's top, so the eave heights rest on OSM's 10 m skillion base and
 *    the photos. The ridge is drawn level along the block.
 *  - The crest is drawn glazed like the slopes (ab1, jm1 show the frame
 *    and glass over it); the glass is drawn opaque, so the concrete
 *    terraces and frames seen through it in reality are not modelled.
 *  - The end blocks are simplified to the lidar facets' boxes; the Howe and
 *    Nelson facades have no close photo, so they carry the ribbon windows of
 *    jmp.
 *  - The space frame is drawn as white bands on the edges and ribs every
 *    ~6 m on the glass (lead review: denser and bolder), far coarser than the real frame.
 *  - Colours: concrete from jmp and ab2 (warm grey, about #b9b1a6 in sun)
 *    lifted to #cdc6bb; glass a dark green-grey from ab2 and jm1 (#5f7f80; lead review, the pale tone read as a greenhouse); the
 *    terraces' planting a muted green.
 *  - Night: windows glow; the glass roof stays dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, onWall, rect, type XY } from './chi-aon-center'

export const BEARING = 44.5
export const ANCHOR = { lng: -123.1236744, lat: 49.2806998 }
const Y0 = 24.4
const h = (asl: number) => asl - Y0
/** Ground over y = 0 (Mapterhorn): about 5.5 m on Hornby, 3.5 m on Howe. */
const ground = (x: number) => Math.max(0, 4.4 - 0.03 * x)

// the roof's cross-section
const XW = -30, XE = 34.3, XC0 = 6.5, XC1 = 28 // Hornby eave, Howe eave, the crest
const ZW = h(38.6), ZE = h(56.5), ZC = h(64.1)
const YS = -58.3, YN = 55.5 // the hall's ends
const roofZ = (x: number) => (x <= XC0 ? ZW + (ZC - ZW) * (x - XW) / (XC0 - XW) : x <= XC1 ? ZC : ZC + (ZE - ZC) * (x - XC1) / (XE - XC1))

function build() {
  const conc = new Part(), glass = new Part(), frame = new Part(), win = new Part(), green = new Part(), door = new Part()

  // ---- the hall under the glass, as a prism of its cross-section --------------------
  const sec: XY[] = [[XW, 0], [XE, 0], [XE, ZE], [XC1, ZC], [XC0, ZC], [XW, ZW]]
  const kind = [null, conc, glass, glass, glass, conc] // per edge: bottom, Howe wall, Howe slope, crest, long slope, Hornby wall
  for (let i = 0; i < sec.length; i++) {
    const p = kind[i]
    if (!p) continue
    const [px, pz] = sec[i], [qx, qz] = sec[(i + 1) % sec.length]
    p.quad([px, YS, pz], [px, YN, pz], [qx, YN, qz], [qx, YS, qz])
  }
  // the gable ends: glass, closed by the end blocks below
  for (let i = 1; i < sec.length - 1; i++) {
    glass.tri([sec[0][0], YS, sec[0][1]], [sec[i][0], YS, sec[i][1]], [sec[i + 1][0], YS, sec[i + 1][1]])
    glass.tri([sec[0][0], YN, sec[0][1]], [sec[i + 1][0], YN, sec[i + 1][1]], [sec[i][0], YN, sec[i][1]])
  }

  // ---- the space frame: white bands on the edges, ribs down the slopes -------------
  const T = 0.35 // how far the frame stands over the glass
  const lift = (x: number, z: number, k = T): [number, number] => [x, z + k]
  /** A band of width w along the roof surface at fixed y, from x0 to x1, following the section. */
  const rib = (y: number, w: number, x0: number, x1: number) => {
    const xs = [x0, ...[XC0, XC1].filter((x) => x > x0 && x < x1), x1]
    for (let i = 0; i < xs.length - 1; i++) {
      const [a, za] = lift(xs[i], roofZ(xs[i])), [b, zb] = lift(xs[i + 1], roofZ(xs[i + 1]))
      frame.quad([a, y - w / 2, za], [b, y - w / 2, zb], [b, y + w / 2, zb], [a, y + w / 2, za])
      frame.quad([a, y - w / 2, za - T - 0.1], [b, y - w / 2, zb - T - 0.1], [b, y - w / 2, zb], [a, y - w / 2, za])
      frame.quad([b, y + w / 2, zb - T - 0.1], [a, y + w / 2, za - T - 0.1], [a, y + w / 2, za], [b, y + w / 2, zb])
    }
  }
  /** A band along y at section point x (eave, crest edges). */
  const rail = (x: number, w: number, dz = 0) => {
    const z = roofZ(x) + T + dz
    frame.quad([x - w / 2, YS - 0.4, z], [x + w / 2, YS - 0.4, z], [x + w / 2, YN + 0.4, z], [x - w / 2, YN + 0.4, z])
    frame.quad([x + w / 2, YN + 0.4, z], [x + w / 2, YS - 0.4, z], [x + w / 2, YS - 0.4, z - 1.2], [x + w / 2, YN + 0.4, z - 1.2])
    frame.quad([x - w / 2, YS - 0.4, z], [x - w / 2, YN + 0.4, z], [x - w / 2, YN + 0.4, z - 1.2], [x - w / 2, YS - 0.4, z - 1.2])
  }
  rail(XW + 0.5, 1.0, 0.3); rail(XC0, 1.6, 0.4); rail(XC1, 1.6, 0.4); rail(XE - 0.5, 1.0, 0.3)
  const NR = 18
  for (let k = 0; k <= NR; k++) {
    const y = YS + 0.5 + (YN - YS - 1.0) * k / NR
    rib(y, k === 0 || k === NR ? 1.2 : 0.7, XW, XE)
  }
  // purlins across the long slope at thirds, as the frame's chords read from afar
  for (const t of [1 / 4, 2 / 4, 3 / 4]) rail(XW + (XC0 - XW) * t, 0.6)

  // ---- the Hornby terraces, planted (st, ab1) --------------------------------------
  {
    const r = rect(-34.2, -57.6, XW, 37.7), z = h(37.4)
    block(conc, null, r, 0, z, 0.3)
    cap(green, rect(-33.9, -57.3, XW, 37.4), z + 0.05)
    // glazing at street level under the terrace's deep band (st)
    const { P } = onWall([-34.2, 37.7], [-34.2, -57.6])
    for (let s = 2; s < 95; s += 13) win.quad(P(s, ground(-34) + 0.3, 0.05), P(s + 11, ground(-34) + 0.3, 0.05), P(s + 11, ground(-34) + 3.4, 0.05), P(s, ground(-34) + 3.4, 0.05))
  }

  // ---- the end blocks (City 2009 facets) -------------------------------------------
  type Box = [number, number, number, number, number] // x0, y0, x1, y1, top (asl)
  const ends: Box[] = [
    // Nelson (south) end
    [-21.0, -70.0, 26.6, -58.3, 38.8],
    [-15.0, -66.4, 3.0, -58.3, 47.9],
    [3.0, -65.0, 24.0, -58.3, 54.5],
    // Smithe (north) end
    [-6.0, YN, 14.0, 70.1, 53.9],
    [14.0, YN, 22.4, 65.4, 54.4],
    [11.0, YN, 22.4, 59.0, 57.2],
    [22.3, YN, 34.3, 58.1, 42.5],
    [-26.3, YN, -6.0, 70.2, 42.0],
    [-34.0, 37.7, -26.3, 62.5, 41.4],
  ]
  for (const [x0, y0, x1, y1, top] of ends) {
    const z = h(top)
    block(conc, conc, rect(x0, y0, x1, y1), 0, z, 0.4)
    // planting on the low roofs, as on the Hornby terraces
    if (z < 17) cap(green, rect(x0 + 0.6, y0 + 0.6, x1 - 0.6, y1 - 0.6), z + 0.05)
    // ribbon windows under deep concrete bands (jmp): one broad band per two storeys, set back
    const r = rect(x0, y0, x1, y1)
    for (let i = 0; i < 4; i++) {
      const a = r[i], b = r[(i + 1) % 4]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 6) continue
      // skip faces hidden against the hall or another block
      const nx = b[1] - a[1], ny = -(b[0] - a[0]) // outward normal (unnormalised)
      const outward = (y0 < -58 && ny < 0) || (y0 >= YN - 0.1 && ny > 0) || (nx > 0 && x1 > 34) || (nx < 0 && x0 < -33)
      if (!outward) continue
      const g = ground((a[0] + b[0]) / 2)
      for (let z0 = g + 1.0; z0 + 3.2 < z - 1.6; z0 += 7.0) {
        const { P } = onWall(a, b)
        win.quad(P(1.2, z0, 0.05), P(L - 1.2, z0, 0.05), P(L - 1.2, z0 + 3.2, 0.05), P(1.2, z0 + 3.2, 0.05))
      }
    }
  }
  // the Howe wall of the hall: ribbon bands between the end blocks
  {
    const a: XY = [XE, YS], b: XY = [XE, YN], { P } = onWall(a, b), g = ground(XE)
    for (let z0 = g + 1.0; z0 + 3.2 < ZE - 2; z0 += 7.0) win.quad(P(2, z0, 0.05), P(YN - YS - 2, z0, 0.05), P(YN - YS - 2, z0 + 3.2, 0.05), P(2, z0 + 3.2, 0.05))
  }
  // the main entrance at the Smithe/Hornby corner, under the low end of the roof (jm1): glazed doors
  {
    const a: XY = [-26.3, 62.5], b: XY = [-34.0, 62.5], { P } = onWall(a, b), g = ground(-30)
    door.quad(P(1.0, g, 0.06), P(6.7, g, 0.06), P(6.7, g + 4.5, 0.06), P(1.0, g + 4.5, 0.06))
    const c: XY = [-6.0, 70.1], d: XY = [-26.3, 70.2], w = onWall(c, d)
    door.quad(w.P(3, g, 0.06), w.P(17, g, 0.06), w.P(17, g + 4.5, 0.06), w.P(3, g + 4.5, 0.06))
  }

  return [
    { part: conc, material: finish('lc-concrete', 0xcdc6bb) as MaterialSpec },
    { part: glass, material: { name: 'glass', color: 0x5f7f80, roughness: 0.24 } as MaterialSpec },
    { part: frame, material: PALETTE.trim as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: green, material: finish('lc-planting', 0x8e9c74) as MaterialSpec },
    { part: door, material: PALETTE.entrance as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Law Courts', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-law-courts.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
