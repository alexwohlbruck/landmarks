/**
 * Charminar, Hyderabad. Original procedural geometry, CC0-1.0.
 * Run: bun generators/hyd-charminar.ts
 * To inspect the massing alone, pass a scratch output path as the first argument.
 *
 * OSM (ODbL): https://www.openstreetmap.org/way/238186115 and parts
 * 579939303, 579939304, 579939306, 579939307, 579939310 and 579939314.
 * Measured in local metres: the four long wall runs are 19–20 m between
 * the tower bases; the minaret centres span about 23 m both ways on an
 * approximately square plan, bearing 11° clockwise from north. The mapped
 * galleries are chamfered, about 25 m across and tagged at 25 m and 29 m.
 * The square court's geometry is simplified. Neighbouring buildings are separate.
 *
 * Published evidence: Hyderabad District records a 20 m square side,
 * https://hyderabad.telangana.gov.in/tourist-place/charminar/.
 * The Hyderabad District Census Handbook (Village and Town Directory, p. 98
 * of the PDF), lists 174 feet from ground level, or about 53 m, matching
 * the OSM minaret tags. Telangana Tourism rounds or measures differently
 * at 48.7 m, so the model uses the census and mapped 53 m measurement.
 * https://cdn.s3waas.gov.in/s36c524f9d5d7027454a783c841250ba71/uploads/2019/04/2019042719.pdf#page=98
 * https://www.tourism.telangana.gov.in/attractions/charminar
 *
 * Wikimedia Commons daylight evidence (also credited in the catalog):
 * - DidierTais, CC BY-SA 3.0, Charminar Hyderabad 1.jpg:
 *   https://commons.wikimedia.org/wiki/File:Charminar_Hyderabad_1.jpg
 * - Joydeep, CC BY-SA 3.0, Charminar Hyderabad 111.jpg and Charminar 12032013.jpg:
 *   https://commons.wikimedia.org/wiki/File:Charminar_Hyderabad_111.jpg
 *   https://commons.wikimedia.org/wiki/File:Charminar_12032013.jpg
 * - TheAafi, CC BY-SA 4.0, Charminar, Hyderabad, 11-12-2022.jpg:
 *   https://commons.wikimedia.org/wiki/File:Charminar,_Hyderabad,_11-12-2022.jpg
 * - Joydeep, CC BY-SA 3.0, Minaret of charminar 12032012.jpg:
 *   https://commons.wikimedia.org/wiki/File:Minaret_of_charminar_12032012.jpg
 * - Saikanthkrishna4220, CC BY-SA 4.0, Charminar Aerial View.jpg:
 *   https://commons.wikimedia.org/wiki/File:Charminar_Aerial_View.jpg
 * - iMahesh, CC BY-SA 4.0, Aerial view of Charminar (closeup).jpg:
 *   https://commons.wikimedia.org/wiki/File:Aerial_view_of_Charminar_(closeup).jpg
 * - Thangarajan Dakshinamoorthy, CC BY-SA 4.0, Inner courtyard in Charminar.jpg:
 *   https://commons.wikimedia.org/wiki/File:Inner_courtyard_in_Charminar.jpg
 *
 * Readable features: four open pointed portals; two stacked, arcaded
 * galleries with a clock per face; four corner shafts with stacked projecting
 * balcony drums; and small ribbed onion crowns with finials. The photos set
 * the estimated 12 m portal width, the 8.1 m springline and 13.8 m apex,
 * the gallery rhythm, and the balcony levels. The main opening remains clear
 * at ground level and the recessed galleries retain their dark openings.
 * Night evidence: Rashid Jorvee, CC BY-SA 4.0, Charminar Hyderabad night view.jpg,
 * https://commons.wikimedia.org/wiki/File:Charminar_Hyderabad_night_view.jpg
 * The exterior stone and minarets are lit by floodlights. The openings stay dark.
 * The aerial photograph shows the open roof terrace and a small domed
 * gallery pavilion. The western mosque is documented in Hyderabad Guide,
 * p. 28, https://dspace.mit.edu/bitstream/handle/1721.1/69102/HyderabadGuide_2009.pdf#page=28.
 * The court depth, mosque plan, and pavilion placement are approximations
 * from those views, not measurements. The portal curve, screen thicknesses, railing
 * depth, ribs and clock hands are simplified. This is a map model, not a measured conservation
 * drawing. No ground, nearby shrines, fine carved tracery or text.
 *
 * Preview rounds: the blockout checked the four tower centres and 53 m
 * silhouette. The street pass added the pointed openings and balcony drums.
 * The rooftop pass added recessed arcades, a fluted east pavilion and a
 * stepped plinth. Paving joints and screen patterns are illustrative.
 * The aerial comparison replaced the closed cap with an open terrace and
 * a western prayer hall, and the night image set the upward floodlight
 * falloff. Small floral relief, parapet cutouts and sculpted balconies
 * are still considerably simpler than in the photographs.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bandTris, flat, lathe, ngon, prism, type XY } from './sf-de-young'

const HEIGHT = 53
const TOWER_OFFSET = 11.55
const HALF = 12.25
const BEARING = 11
const cornerBlock: XY[] = [
  [-10, -HALF], [10, -HALF], [HALF, -10], [HALF, 10],
  [10, HALF], [-10, HALF], [-HALF, 10], [-HALF, -10],
]
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] =>
  [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const turn = ([x, y, z]: V3, side: number): V3 => {
  switch (side) {
    case 1: return [-y, x, z]
    case 2: return [-x, -y, z]
    case 3: return [y, -x, z]
    default: return [x, y, z]
  }
}

/** Two circular arcs with separate centres meet at the pointed crown. */
function arch(u: number, half: number, foot: number, spring: number, top: number, segments: number): XY[] {
  const rise = top - spring
  const radius = (half ** 2 + rise ** 2) / (2 * half), centre = half - radius
  const angle = Math.atan2(rise, -centre)
  const right: XY[] = Array.from({ length: segments }, (_, i) => {
    const a = angle * i / segments
    return [u + centre + radius * Math.cos(a), spring + radius * Math.sin(a)]
  })
  return [[u - half, foot], [u + half, foot], ...right, [u, top],
    ...[...right].reverse().map(([x, y]): XY => [2 * u - x, y])]
}

function build(detail: boolean, massing = false) {
  const stone = new Part(), trim = new Part(), roof = new Part(), recess = new Part(), metal = new Part()
  const sandstone = new Part()
  const circle = detail ? 12 : 10
  const steps = detail ? 8 : 4
  if (massing) {
    prism(stone, cornerBlock, 0, 29, trim, 0.35)
  } else {
    // The first slab is the ceiling above the crossed portals. The upper
    // courses surround an open terrace with a lower floor inside.
    prism(stone, cornerBlock, 17.1, 17.75, trim, 0.16, true)
    const court: XY[] = cornerBlock.map(([x, y]) => [x * .81, y * .81])
    const ringCourse = (bottom: number, top: number) => {
      const outer = (z: number): V3[] => cornerBlock.map(([x, y]) => [x, y, z])
      const inner = (z: number): V3[] => court.map(([x, y]) => [x, y, z])
      stone.loft([outer(bottom), outer(top)])
      stone.loft([inner(bottom).reverse(), inner(top).reverse()])
      const outerTop = outer(top), innerTop = inner(top), innerBase = inner(bottom), outerBase = outer(bottom)
      for (let i = 0; i < court.length; i++) {
        const j = (i + 1) % court.length
        stone.quad(innerBase[i], innerBase[j], outerBase[j], outerBase[i])
        trim.quad(outerTop[i], outerTop[j], innerTop[j], innerTop[i])
      }
    }
    prism(stone, cornerBlock, 22.35, 23.1, roof, 0.14, true)
    ringCourse(26.45, 26.94)
    ringCourse(28.6, 29.05)
    ringCourse(23.1, 23.38)
    // The cap is a narrow walkway bounded by two stone copings.
    for (let side = 0; side < 4; side++) {
      const run = (y0: number, y1: number, length: number): XY[] =>
        rect(-length, length, y0, y1).map(([x, y]): XY => {
          const [u, v] = turn([x, y, 0], side)
          return [u, v]
        })
      flat(roof, run(-11.95, -10.27, 9.84), 29.07)
      if (detail) {
        prism(trim, run(-12.26, -11.93, 9.91), 29.04, 29.23)
        prism(stone, run(-10.31, -9.92, 8.18), 29.04, 29.2, trim)
        const chamfer: XY[] = [[8.06, -10.31], [10.31, -8.06], [9.92, -7.92], [7.92, -9.92]]
        prism(stone, chamfer.map(([x, y]): XY => {
          const [u, v] = turn([x, y, 0], side)
          return [u, v]
        }), 29.04, 29.2, trim)
      }
    }
    // The small prayer hall stands along the terrace's west edge.
    const back = -8.1, front = -5.85
    prism(stone, rect(-10.3, back, -7.6, 7.6), 23.1, 29.85, roof)
    for (const sign of [-1, 1]) {
      const y = sign * 7.6
      const [a, b] = sign < 0 ? [back, front] : [front, back]
      stone.quad([a, y, 23.1], [b, y, 23.1], [b, y, 29.85], [a, y, 29.85])
    }
    // The raised portico faces east across the open court.
    prism(sandstone, rect(front - .03, -5.17, -7.6, 7.6), 23.1, 23.58, roof)
    if (detail) {
      prism(roof, rect(-5.19, -4.77, -7.61, 7.61), 23.1, 23.34, stone)
      // A single tessellated paving surface keeps joints flush at grazing angles.
      const paving = rect(-4.45, 8.44, -8.18, 8.18)
      prism(sandstone, paving, 23.1, 23.16, null)
      const margin = rect(-4.25, 8.24, -7.98, 7.98)
      const field = rect(-4.12, 8.11, -7.85, 7.85)
      const pave = (part: Part, rings: XY[][]) => {
        for (const [a, b, c] of bandTris(rings)) part.tri([...a, 23.16], [...b, 23.16], [...c, 23.16])
      }
      pave(sandstone, [paving, margin])
      pave(stone, [margin, field])
      const tiles: XY[][] = []
      for (let i = 0; i < 8; i++) for (let j = 0; j < 10; j++) {
        const x = -4.12 + i * 12.23 / 8, y = -7.85 + j * 1.57
        const tile = rect(x + .022, x + 12.23 / 8 - .022, y + .022, y + 1.548)
        tiles.push(tile)
        flat(roof, tile, 23.16)
      }
      pave(sandstone, [field, ...tiles])
    }
    prism(trim, rect(-10.48, -5.70, -7.78, 7.78), 29.85, 30.26, trim, 0.16, true)
    const mosqueBay = (y: number, border = 0) => arch(y, (y === 0 ? 1.27 : 1.16) + border,
      23.58, 26.12, (y === 0 ? 28.18 : 27.85) + border, detail ? 5 : 1)
    const centres = [-5.8, -2.9, 0, 2.9, 5.8]
    const mosqueBays = centres.map(y => mosqueBay(y))
    const east: V3 = [1, 0, 0]
    for (const [a, b, c] of bandTris([rect(-7.6, 7.6, 23.1, 29.85), ...mosqueBays])) {
      stone.tri([front, ...a], [front, ...b], [front, ...c], undefined, undefined, undefined, [east, east, east])
    }
    for (const [index, bay] of mosqueBays.entries()) {
      if (detail) {
        const frame = mosqueBay(centres[index], .14)
        for (const [a, b, c] of bandTris([frame, bay]))
          trim.tri([front + .045, ...a], [front + .045, ...b], [front + .045, ...c])
      }
      for (const [a, b, c] of bandTris([bay])) {
        recess.tri([back + .02, ...a], [back + .02, ...b], [back + .02, ...c], undefined, undefined, undefined, [east, east, east])
      }
      for (let i = 0; i < bay.length; i++) {
        const a = bay[i], b = bay[(i + 1) % bay.length]
        sandstone.quad([front, ...a], [front, ...b], [back + .02, ...b], [back + .02, ...a])
      }
    }
    if (detail) {
      prism(trim, rect(-6.14, -5.49, -7.7, 7.7), 28.37, 28.61, trim, 0, true)
      for (let i = -10; i <= 10; i++) {
        const y = i * .7
        sandstone.quad([front + .02, y - .22, 28.77], [front + .02, y + .22, 28.77],
          [front + .02, y + .22, 29.6], [front + .02, y - .22, 29.6])
      }
      for (let i = -12; i <= 12; i++) {
        const y = i * .59
        const a: V3 = [-5.58, y - .12, 29.87], b: V3 = [-5.58, y + .12, 29.87]
        const tip: V3 = [front, y, 29.56]
        trim.tri(tip, a, b)
        trim.tri(tip, b, [front, y + .12, 29.87])
        trim.tri(tip, [front, y - .12, 29.87], a)
      }
      for (const y of [-7.3, -4.35, -1.45, 1.45, 4.35, 7.3]) {
        lathe(trim, [[.31, 23.55], [.31, 23.97], [.19, 24.12], [.19, 25.94],
          [.33, 26.18], [.24, 26.45], [0, 26.52]], 6, [front, y])
      }
      // Raised central crest and pinnacles on the west prayer hall.
      const crest = arch(0, 1.29, 30.24, 31.07, 32.55, 5)
      for (const [a, b, c] of bandTris([crest])) {
        trim.tri([-6, ...a], [-6, ...b], [-6, ...c])
        trim.tri([-6.42, ...a], [-6.42, ...c], [-6.42, ...b])
      }
      crest.forEach((a, i) => {
        const b = crest[(i + 1) % crest.length]
        trim.quad([-6, ...b], [-6, ...a], [-6.42, ...a], [-6.42, ...b])
      })
      for (const y of [-7.38, -4.4, -1.52, 1.52, 4.4, 7.38]) {
        lathe(trim, [[.19, 30.2], [.14, 31.05], [.22, 31.24], [0, 31.81]], 8, [-6.22, y])
      }
      // A raised border follows the central crest on both sides.
      const inset = arch(0, 1.07, 30.46, 31.07, 32.31, 5)
      for (const [a, b, c] of bandTris([inset])) {
        stone.tri([-5.98, ...a], [-5.98, ...b], [-5.98, ...c])
        stone.tri([-6.44, ...a], [-6.44, ...c], [-6.44, ...b])
      }
      // Two rails tie the pierced parapet to the six pinnacles.
      for (const z of [30.55, 30.98])
        prism(stone, rect(-6.32, -6.12, -7.45, 7.45), z, z + .12, trim, 0, true)
      for (let i = -15; i <= 15; i++) {
        if (Math.abs(i) < 3) continue
        const y = i * .47
        lathe(trim, [[.1, 30.24], [.1, 31.15], [0, 31.38]], 4, [-6.22, y])
      }
      prism(sandstone, rect(-10.1, -6.67, -7.39, 7.39), 30.25, 30.33, roof)
    }
    // The pavilion seen above the gallery reads as its own much smaller dome.
    const pavilion: XY = [11.0, -1.25]
    prism(stone, ngon(...pavilion, 1.48, 8, Math.PI / 8), 28.53, 30.79, trim, 0, true)
    const profile: XY[] = [[1.36, 30.79], [1.59, 31.01], [1.49, 31.62],
      [1.12, 32.21], [.38, 32.78], [0, 33.1]]
    lathe(detail ? sandstone : trim, profile, detail ? 16 : 8, pavilion)
    if (detail) {
      lathe(trim, [[1.31, 30.38], [1.58, 30.47], [1.61, 30.66], [1.36, 30.81]], 16, pavilion)
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4
        const at = (u: number, z: number): V3 => [
          pavilion[0] + 1.38 * Math.cos(a) - u * Math.sin(a),
          pavilion[1] + 1.38 * Math.sin(a) + u * Math.cos(a), z]
        for (const [p, q, r] of bandTris([arch(0, .32, 29.21, 29.85, 30.26, 3)]))
          recess.tri(at(...p), at(...q), at(...r))
      }
      lathe(trim, [[1.44, 30.84], [1.71, 30.99], [1.71, 31.07], [1.51, 31.16]], 16, pavilion)
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8
        const rib = (k: number, delta: number): V3 => {
          const [r, z] = profile[k]
          const radius = r + (delta === 0 && k !== 4 ? .11 : 0)
          return [pavilion[0] + radius * Math.cos(a + delta), pavilion[1] + radius * Math.sin(a + delta), z]
        }
        for (let k = 1; k < 4; k++) for (const d of [-.11, 0])
          trim.quad(rib(k, d), rib(k, d + .11), rib(k + 1, d + .11), rib(k + 1, d))
      }
      lathe(trim, [[.38, 32.74], [.46, 33.07], [.29, 33.4], [0, 33.57]], 12, pavilion)
      lathe(metal, [[.13, 33.43], [0, 34.17]], 8, pavilion)
    }
    for (let side = 0; side < 4; side++) {
      const point = (u: number, z: number, depth = 0) => turn([u, -HALF + depth, z], side)
      const normal = turn([0, -1, 0], side)
      const fill = (part: Part, rings: XY[][], depth = 0, outward = true) => {
        const n = outward ? normal : turn([0, 1, 0], side)
        for (const [a, b, c] of bandTris(rings)) {
          part.tri(point(...a, depth), point(...b, depth), point(...c, depth),
            undefined, undefined, undefined, [n, n, n])
        }
      }
      const reveal = (part: Part, hole: XY[], depth: number, start = 0, openBottom = false) => {
        for (let i = openBottom ? 1 : 0; i < hole.length; i++) {
          const a = hole[i], b = hole[(i + 1) % hole.length]
          part.quad(point(...a, start), point(...b, start), point(...b, depth), point(...a, depth))
        }
      }
      // The passages meet at a square crossing. Each return runs all the
      // way to the crossing, leaving no sightline through a corner pier.
      const foot = rect(6, HALF, 6, HALF).map(([x, y]): XY => {
        const [u, v] = turn([x, y, 0], side)
        return [u, v]
      })
      flat(stone, foot, 0, false)
      const passage = HALF - 6
      const gateway = (extra: number): XY[] => {
        // A vertical jamb blends into a shallow shoulder and an upswept point.
        const w = 6 + extra, h = 5.7 + extra
        const flank: XY[] = [[w, 0], [w, 8.1]]
        for (let i = 1; i < steps; i++) {
          const t = i / steps
          const v = 1 - t
          flank.push([w * (v ** 3 + 3 * v * v * t + .72 * v * t * t),
            8.1 + h * (1.86 * v * v * t + 2.34 * v * t * t + t ** 3)])
        }
        const left = [...flank].reverse().map(([x, z]): XY => [-x, z])
        return [left.pop()!, ...flank, [0, 8.1 + h], ...left]
      }
      const portal = gateway(0)
      const wall = rect(-10.15, 10.15, 0, 17.1)
      fill(stone, [wall, portal])
      fill(stone, [rect(-6, 6, 0, 17.1), portal], passage, false)
      reveal(sandstone, portal, passage, 0, true)
      const moulding = (part: Part, width: number, depth: number) => {
        const outer = gateway(width)
        fill(part, [outer, portal], -depth)
        reveal(part, portal, 0, -depth, true)
        reveal(part, [...outer].reverse(), 0, -depth, true)
      }
      moulding(sandstone, .61, .14)
      if (detail) {
        moulding(trim, .38, .23)
        fill(sandstone, [ngon(0, 15.41, .44, 8)], -.2)
        fill(trim, [ngon(0, 15.41, .26, 8)], -.24)
        fill(sandstone, [[[-.12, 15.17], [0, 14.22], [.12, 15.17]]], -.25)
        // Narrow inner bead along the pointed arch.
        const bead = gateway(.13)
        fill(metal, [bead, portal], -.25)
        for (const d of [1.1, 4.95]) {
          const inner = gateway(-.21)
          fill(trim, [portal, inner], d)
          fill(trim, [portal, inner], d + .25, false)
          reveal(trim, inner, d + .25, d, true)
        }
      }
      // Continuous courtyard walls close the backs of the recessed bays.
      fill(stone, [rect(-10.1, 10.1, 17.75, 22.35)], 2.3275, false)
      const innerBays = detail && side !== 3
        ? Array.from({ length: 11 }, (_, i) => arch((i - 5) * 1.56, .56, 23.49, 25.1, 25.94, 3))
        : []
      fill(stone, [rect(-10.1, 10.1, 23.38, 26.45), ...innerBays], 2.3275, false)
      fill(stone, [rect(-10.1, 10.1, 26.94, 28.6)], 2.3275, false)
      if (innerBays.length) {
        for (const [i, bay] of innerBays.entries()) {
          const u = (i - 5) * 1.56
          reveal(roof, [...bay].reverse(), 1.53, 2.3275)
          fill(recess, [bay], 1.53, false)
          fill(roof, [rect(u - .55, u + .55, 27.1, 28.41)], 2.35, false)
        }
      }
      for (const [bottom, top, count, half] of [[17.75, 22.35, 7, .92], [23.1, 26.45, 13, .49]]) {
        const openings = Array.from({ length: count }, (_, i) => {
          const x = (i - (count - 1) / 2) * 18.1 / count
          if (bottom > 20) return arch(x, half, 23.92, 24.94, 25.54, detail ? 3 : 1)
          if (i === (count - 1) / 2) return null
          return arch(x, half, 18.14, 19.74, 21.02, detail ? 4 : 2)
        }).filter((hole): hole is XY[] => hole !== null)
        fill(stone, [rect(-10.15, 10.15, bottom, top), ...openings])
        for (const hole of openings) {
          reveal(sandstone, hole, .72)
          fill(bottom > 20 && side === 3 ? roof : recess, [hole], .72)
        }
      }
      fill(stone, [rect(-10.15, 10.15, 26.94, 28.6)])
      const band = (part: Part, x0: number, x1: number, z0: number, z1: number, d: number) =>
        part.quad(point(x0, z0, -d), point(x1, z0, -d), point(x1, z1, -d), point(x0, z1, -d))
      // The two long corbelled cornices define the horizontal gallery levels.
      for (const z of [17.1, 22.35]) {
        band(sandstone, -9.48, 9.48, z - .82, z + .15, .045)
        if (!detail) continue
        for (let i = -10; i <= 10; i++) {
          const x = i * .88
          const a = point(x - .17, z, -.56), b = point(x + .17, z, -.56)
          const tip = point(x, z - .94, -.15)
          const l = point(x - .19, z, 0), h = point(x + .19, z, 0)
          trim.tri(tip, a, b)
          trim.tri(tip, l, a)
          trim.tri(tip, b, h)
          band(trim, x - .19, x + .19, z - .19, z + .08, .57)
        }
      }
      if (detail) {
        for (let i = -6; i <= 6; i++) {
          const x = i * 1.38
          fill(metal, [rect(x - .49, x + .49, 27.1, 28.45)], -.035)
          for (const dx of [-.24, 0, .24])
            fill(trim, [rect(x + dx - .04, x + dx + .04, 27.1, 28.45)], -.06)
          for (const z of [27.53, 28])
            fill(trim, [rect(x - .49, x + .49, z, z + .08)], -.075)
        }
        for (const z of [17.1, 22.35, 26.45, 28.6]) {
          const ledge = rect(-9.65, 9.65, -HALF - .48, -HALF + .06)
            .map(([x,y]): XY => { const [a,b] = turn([x,y,0], side); return [a,b] })
          prism(trim, ledge, z, z + .31, trim, .09, true)
          band(sandstone, -9.5, 9.5, z + .05, z + .15, .49)
        }
      }
      // The clock and two marker hands are geometry; tick marks are high LOD.
      const face = (part: Part, radius: number, depth: number) => {
        const ring = ngon(0, 20.03, radius, detail ? 16 : 8)
        fill(part, [ring], depth)
      }
      if (detail) {
        face(sandstone, 1.18, -.08)
        fill(trim, [arch(0, 1.14, 18.02, 19.8, 21.39, 5)], -.09)
      }
      face(metal, 1.04, -0.11)
      face(trim, 0.87, -0.14)
      fill(metal, [rect(-.055, .055, 19.98, 20.61)], -.16)
      fill(metal, [[[0, 19.99], [.41, 19.76], [.46, 19.85], [.03, 20.07]]], -.162)
      if (detail) {
        for (const z of [17.61, 23.45, 26.16]) {
          band(sandstone, -9.38, 9.38, z, z + .21, .08)
          for (let i = -15; i <= 15; i++) {
            const u = i * .596
            band(trim, u - .085, u + .085, z, z + .21, .105)
          }
        }
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6
          const x = Math.sin(a) * 0.70, z = 20.03 + Math.cos(a) * 0.70
          fill(metal, [rect(x - .044, x + .044, z - .053, z + .053)], -0.16)
        }
        for (const x of [-4.31, 4.31]) {
          fill(trim, [ngon(x, 14.14, .89, 12)], -.07)
          fill(metal, [ngon(x, 14.14, .72, 16)], -.09)
          for (let k = 0; k < 12; k++) {
            const a = k * Math.PI / 6
            const petal = (r: number, t: number): XY => [x + r * Math.cos(t), 14.14 + r * Math.sin(t)]
            fill(trim, [[petal(.12, a), petal(.42, a - .19), petal(.68, a), petal(.42, a + .19)]], -.12)
          }
        }
        for (let i = -3; i <= 3; i++) {
          const u = i * 18.1 / 7
          for (const dx of [-.84, .84]) {
            const x = u + dx
            fill(sandstone, [ngon(x, 20.95, .24, 6)], -.055)
          }
        }
        for (const x of [-8.71, -6.73, 6.73, 8.71]) {
          const plan = rect(x - .11, x + .11, -HALF - .25, -HALF + .04)
            .map(([u, v]): XY => { const [a, b] = turn([u, v, 0], side); return [a, b] })
          prism(trim, plan, 0, 17.13, trim, .06)
        }
        for (let i = -3; i <= 3; i++) {
          const x = i * 18.1 / 7
          for (const dx of [-1.09, 1.09]) {
            band(trim, x + dx - .11, x + dx + .11, 17.88, 20.43, .12)
            for (const z of [18.1, 20.32])
              band(sandstone, x + dx - .18, x + dx + .18, z, z + .2, .17)
          }
        }
        for (const x of [-7.68, 7.68]) for (const bottom of [.85, 4.88, 8.91, 12.94]) {
          const niche = arch(x, 0.62, bottom, bottom + 1.74, bottom + 2.6, 4)
          const frame = arch(x, 0.82, bottom - .15, bottom + 1.77, bottom + 2.91, 4)
          fill(trim, [frame, niche], -.13)
          fill(bottom < 6 ? roof : recess, [niche], -.08)
          band(sandstone, x - .88, x + .88, bottom - .27, bottom - .12, .15)
          for (const dx of [-.54, .54]) {
            const u = x + dx, z = bottom + 2.65
            fill(sandstone, [[[u - .18, z], [u, z - .23], [u + .18, z], [u, z + .23]]], -.16)
          }
        }
      }
    }
  }

  for (const x of [-TOWER_OFFSET, TOWER_OFFSET]) for (const y of [-TOWER_OFFSET, TOWER_OFFSET]) {
    const centre: XY = [x, y]
    if (massing) {
      lathe(stone, [[2.42, 0], [2.12, 19], [1.9, 27], [1.59, 45], [1.45, 49], [0, HEIGHT]], circle, centre)
      continue
    }
    prism(stone, ngon(x, y, 2.52, 8, Math.PI / 8), 0, 1.25, trim, 0.2, true)
    const shaftRadius = (z: number) => 2.36 - z * .012
    if (detail) {
      // Paired fillets delineate the broad panels on the octagonal base.
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4
        const panel = (t: number, z: number): V3 => {
          const radius = shaftRadius(z) * Math.cos(Math.PI / 8) + .02
          return [x + radius * Math.cos(a) - t * Math.sin(a),
            y + radius * Math.sin(a) + t * Math.cos(a), z]
        }
        for (const t of [-.74, .74]) {
          trim.quad(panel(t - .055, 1.23), panel(t + .055, 1.23),
            panel(t + .055, 16.28), panel(t - .055, 16.28))
        }
      }
    }
    let last = 1.25
    for (const level of [17.45, 20.86, 31.65, 40.95]) {
      const radius = shaftRadius(level), gallery = radius + (level > 25 ? .68 : .76)
      lathe(stone, [[shaftRadius(last), last - .13], [radius, level - .59]], level < 32 ? 8 : circle, centre, Math.PI / 8, level >= 32)
      lathe(sandstone, detail ? [[radius - .26, level - .74], [radius + .25, level - .56], [gallery, level], [gallery, level + .34]]
        : [[radius - .26, level - .74], [gallery, level + .34]], circle, centre)
      const deck = ngon(x, y, detail ? gallery : gallery + .035, circle)
      const sill = level + .34, top = level + (level > 25 ? 2.73 : 2.21)
      const backing = detail ? gallery - .38 : gallery
      lathe(detail ? recess : stone, [[backing, sill], [backing, top]], circle, centre)
      if (detail) {
        flat(trim, deck, sill)
        flat(trim, deck, top, false)
      }
      for (let i = 0; i < circle; i++) {
        const a = deck[i], b = deck[(i + 1) % circle]
        const project = (u: number, z: number, inset = 0): V3 => {
          const px = a[0] + (b[0] - a[0]) * u, py = a[1] + (b[1] - a[1]) * u
          return [px + (x - px) * inset, py + (y - py) * inset, z]
        }
        const l = .16, r = .84, shoulder = top - .66, point = top - .32
        if (!detail) {
          recess.quad(project(l, sill + .25), project(r, sill + .25), project(r, shoulder), project(l, shoulder))
          recess.tri(project(l, shoulder), project(r, shoulder), project(.5, point))
          continue
        }
        // A pierced stone rail on the balcony sill.
        for (const u of [.25, .5, .75]) {
          const p = (du: number, dz: number) => project(u + du, sill + .115 + dz, -.009)
          metal.quad(p(-.068, 0), p(0, -.077), p(.068, 0), p(0, .077))
        }
        const opening: XY[] = [[l, sill + .22], [r, sill + .22], [r, shoulder], [.5, point], [l, shoulder]]
        for (let k = 0; k < opening.length; k++) {
          const u = opening[k], v = opening[(k + 1) % opening.length]
          const inset = 1 - backing / gallery
          stone.quad(project(...u), project(...v), project(...v, inset), project(...u, inset))
        }
        const quad = (part: Part, u0: number, u1: number, z0: number, z1: number) =>
          part.quad(project(u0, z0), project(u1, z0), project(u1, z1), project(u0, z1))
        quad(stone, 0, l, sill, top)
        quad(stone, r, 1, sill, top)
        quad(stone, l, r, sill, sill + .22)
        quad(stone, l, r, point, top)
        stone.tri(project(l, shoulder), project(.5, point), project(l, point))
        stone.tri(project(.5, point), project(r, shoulder), project(r, point))
      }
      lathe(sandstone, [[gallery, top], [gallery + .08, top + .19],
        [shaftRadius(top + .45) - .22, top + .45]], circle, centre)
      if (detail) {
        if (level !== 20.86) {
          lathe(sandstone, [[radius - .1, level - 1.32], [radius + .15, level - 1.18],
            [radius + .19, level - .85], [radius + .39, level - .57]], circle, centre)
          lathe(trim, [[radius + .08, level - 1.22], [radius + .22, level - 1.14],
            [radius + .12, level - 1.02]], circle, centre)
        }
        // The balcony skirts have a narrow string course above and below.
        for (const z of [level - .12, top + .1]) {
          lathe(trim, [[gallery - .18, z - .13], [gallery + .13, z],
            [gallery + .13, z + .11], [gallery - .07, z + .17]], circle, centre)
        }
        for (let i = 0; i < circle; i++) {
          const a = (i + .5) * 2 * Math.PI / circle
          const c: XY = [x + gallery * Math.cos(a), y + gallery * Math.sin(a)]
          lathe(trim, [[0, level - .58], [.18, level - .07], [0, level + .03]], 5, c)
          const edge = (offset: number, z: number): V3 => [
            x + (gallery + .03) * Math.cos(a + offset),
            y + (gallery + .03) * Math.sin(a + offset), z]
          sandstone.quad(edge(-.11, top - .13), edge(0, top - .24),
            edge(.11, top - .13), edge(0, top - .02))
        }
      }
      last = top + .45
    }
    // Above the lantern a band of pointed petals cups the fluted dome.
    lathe(stone, [[1.69, last - .12], [1.69, 46.46], [1.91, 46.88],
      [1.82, 47.21]], circle, centre)
    lathe(sandstone, [[1.82, 47.21], [1.98, 47.53], [1.94, 47.78]], circle, centre)
    const dome: XY[] = [[1.94, 47.78], [1.96, 48.41], [1.68, 49.16], [.98, 49.8], [.23, 50.31]]
    if (detail) {
      const ring = (radius: number, z: number): V3[] => Array.from({ length: 24 }, (_, i) => {
        const a = i * Math.PI / 12
        const r = radius * (i % 2 ? (z > 48 ? 1.054 : Math.cos(Math.PI / 12)) : 1)
        return [x + r * Math.cos(a), y + r * Math.sin(a), z]
      })
      roof.loft(dome.map(([r, z]) => ring(r, z)))
      for (let i = 0; i < circle; i++) {
        const at = (t: number, r: number, z: number): V3 => {
          const a = (i + t) * 2 * Math.PI / circle
          return [x + r * Math.cos(a), y + r * Math.sin(a), z]
        }
        const a = at(.23, 1.71, 44.57), b = at(.77, 1.71, 44.57)
        const c = at(.76, 1.71, 45.83), d = at(.24, 1.71, 45.83)
        recess.quad(a, b, c, d)
        recess.tri(d, c, at(.5, 1.71, 46.14))
        const base = at(.5, 2.04, 47.32), tip = at(.5, 2.05, 48.29)
        trim.tri(at(0, 1.96, 47.92), base, tip)
        trim.tri(base, at(1, 1.96, 47.92), tip)
      }
      lathe(sandstone, [[1.65, 46.17], [1.79, 46.32], [1.75, 46.53],
        [1.99, 46.73], [1.9, 46.89]], circle, centre)
    } else lathe(stone, [dome[0], dome[1], dome[2], dome[4]], circle, centre)
    lathe(metal, detail ? [[.26, 50.28], [.33, 50.63], [.14, 51], [.29, 51.26],
      [.12, 51.5], [.19, 51.72], [0, HEIGHT]] : [[.26, 50.28], [0, HEIGHT]], circle, centre)
  }

  const flood = (p: V3, n: V3) => n[2] > .65 ? .14 : Math.max(.27, .81 - p[2] * .0105)
  return [
    { part: stone, material: { ...PALETTE.stone, color: 0xe5d4be, floodlight: flood } },
    { part: trim, material: { ...PALETTE.trim, color: 0xf4e5cd, floodlight: flood } },
    { part: sandstone, material: { ...finish('carved-stone', 0xb39377), floodlight: flood } },
    { part: roof, material: finish('terrace-stone', 0xb6a28d) },
    { part: recess, material: finish('opening', 0x393332) },
    { part: metal, material: finish('clock-metal', 0x69513f) },
  ].filter(({ part }) => part.triangles)
}

async function write(path: string, detail: boolean, massing = false) {
  const parts = build(detail, massing)
  const glb = writeGlb('Charminar', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres', bearing: BEARING, height: HEIGHT,
  })
  const triangles = parts.reduce((total, { part }) => total + part.triangles, 0)
  if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1536 * 1024 : 250000)) {
    throw new Error(`${path} exceeds its budget: ${triangles} triangles, ${glb.length} bytes`)
  }
  await Bun.write(path, glb)
  console.log(`${path}: ${triangles} triangles, ${glb.length} bytes`)
}

const massing = Bun.argv[2]
if (massing) await write(massing, false, true)
else {
  await write(new URL('../models/hyd-charminar.glb', import.meta.url).pathname, false)
  await write(new URL('../models/hyd-charminar.detail.glb', import.meta.url).pathname, true)
}
