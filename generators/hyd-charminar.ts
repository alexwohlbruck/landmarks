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
 * the estimated 12 m portal width, the 9.2 m springline and 17.6 m apex,
 * the gallery rhythm, and the balcony levels. The main opening remains clear
 * at ground level and the recessed galleries retain their dark openings.
 * Night evidence: Rashid Jorvee, CC BY-SA 4.0, Charminar Hyderabad night view.jpg,
 * https://commons.wikimedia.org/wiki/File:Charminar_Hyderabad_night_view.jpg
 * The exterior stone and minarets are lit by floodlights. The openings stay dark.
 * The aerial photograph shows the open roof terrace and a small domed
 * gallery pavilion. The western mosque is documented in Hyderabad Guide,
 * p. 28, https://dspace.mit.edu/bitstream/handle/1721.1/69102/HyderabadGuide_2009.pdf#page=28.
 * The court depth, mosque plan, and pavilion placement are approximations
 * from those views, not measurements. The screen thicknesses, railing
 * depth, ribs and clock hands are simplified. This is a map model, not a measured conservation
 * drawing. No ground, nearby shrines, carved floral tracery or text.
 *
 * Preview rounds: the blockout checked the four tower centres and 53 m
 * silhouette; the street pass added the pointed openings and balcony drums;
 * the aerial comparison replaced the closed cap with an open terrace and
 * a western prayer hall, and the night image set the upward floodlight
 * falloff. Small floral relief, parapet cutouts and sculpted balconies
 * are still considerably simpler than in the photographs.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bandTris, beam, flat, lathe, ngon, prism, type XY } from './sf-de-young'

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
  const circle = detail ? 16 : 12
  const steps = detail ? 8 : 5
  if (massing) {
    prism(stone, cornerBlock, 0, 29, trim, 0.35)
  } else {
    // The first slab is the ceiling above the crossed portals. The upper
    // courses surround an open terrace with a lower floor inside.
    prism(stone, cornerBlock, 18.9, 19.65, trim, 0.24)
    const court: XY[] = cornerBlock.map(([x, y]) => [x * .81, y * .81])
    const ringCourse = (bottom: number, top: number) => {
      const outer = (z: number): V3[] => cornerBlock.map(([x, y]) => [x, y, z])
      const inner = (z: number): V3[] => court.map(([x, y]) => [x, y, z])
      stone.loft([outer(bottom), outer(top)])
      stone.loft([inner(bottom).reverse(), inner(top).reverse()])
      const outerTop = outer(top), innerTop = inner(top)
      for (let i = 0; i < court.length; i++) {
        const j = (i + 1) % court.length
        trim.quad(outerTop[i], outerTop[j], innerTop[j], innerTop[i])
      }
    }
    prism(stone, cornerBlock, 23.75, 24.5, roof, 0.14)
    ringCourse(28.55, 29.05)
    ringCourse(24.5, 24.83)
    // The small prayer hall stands along the terrace's west edge.
    prism(stone, rect(-10.3, -6.74, -7.6, 7.6), 24.5, 29.85, roof, 0.2)
    prism(trim, rect(-10.48, -5.70, -7.78, 7.78), 29.85, 30.26, trim, 0.16)
    const mosqueBays = [-5.8, -2.9, 0, 2.9, 5.8].map(y => arch(y, 1, 25.1, 27.56, 29.12, detail ? 5 : 2))
    const east: V3 = [1, 0, 0]
    for (const [a, b, c] of bandTris([rect(-7.6, 7.6, 24.5, 29.85), ...mosqueBays])) {
      stone.tri([-5.85, ...a], [-5.85, ...b], [-5.85, ...c], undefined, undefined, undefined, [east, east, east])
    }
    for (const bay of mosqueBays) {
      for (const [a, b, c] of bandTris([bay])) {
        recess.tri([-6.72, ...a], [-6.72, ...b], [-6.72, ...c], undefined, undefined, undefined, [east, east, east])
      }
      for (let i = 0; detail && i < bay.length; i++) {
        const a = bay[i], b = bay[(i + 1) % bay.length]
        stone.quad([-5.85, ...a], [-5.85, ...b], [-6.74, ...b], [-6.74, ...a])
      }
    }
    // The pavilion seen above the gallery reads as its own much smaller dome.
    const pavilion: XY = [11.0, -1.25]
    prism(stone, ngon(...pavilion, 1.13, 8), 28.45, 30.05, trim, 0.14)
    lathe(trim, [[1.18, 30.05], [1.24, 30.42], [1.19, 31.03], [.76, 31.9],
      [.21, 32.35], [0, 32.72]], detail ? 12 : 8, pavilion)
    if (detail) {
      for (let i = -6; i <= 6; i++) {
        const start = i * 1.48 - .31, end = i * 1.48 + .31
        prism(trim, rect(start, end, -12.15, -11.65), 29.03, 29.47, trim, .075)
        prism(trim, rect(start, end, 11.65, 12.15), 29.03, 29.47, trim, .075)
        prism(trim, rect(-12.15, -11.65, start, end), 29.03, 29.47, trim, .075)
        prism(trim, rect(11.65, 12.15, start, end), 29.03, 29.47, trim, .075)
      }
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
      const portal = arch(0, 6, 0, 9.2, 17.6, steps)
      const wall = rect(-10.15, 10.15, 0, 19.2)
      fill(stone, [wall, portal])
      fill(stone, [wall, portal], 1.8, false)
      reveal(stone, portal, 1.8, 0, true)
      // The projecting moulding follows the opening without closing it.
      const surround = arch(0, 6.55, 0, 9.25, 18.35, steps)
      fill(trim, [surround, portal], -0.13)
      reveal(trim, portal, 0, -0.13, true)
      // Ordered two-tier arcades, with the clock in the main central bay.
      for (const [bottom, top, count, half] of [[19.65, 23.8, 7, 0.91], [24.5, 28.55, 11, 0.55]]) {
        const openings = Array.from({ length: count }, (_, i) => {
          const x = (i - (count - 1) / 2) * 19.2 / count
          return bottom < 20 && i === (count - 1) / 2
            ? null : arch(x, half, bottom + 0.4, bottom + 2.15, top - 0.68, detail ? 4 : 2)
        }).filter((hole): hole is XY[] => hole !== null)
        fill(stone, [rect(-10.15, 10.15, bottom, top), ...openings])
        for (const hole of openings) {
          if (detail) reveal(stone, hole, 0.72)
          fill(recess, [hole], detail ? 0.72 : 0.06)
        }
      }
      // The clock and two marker hands are geometry; tick marks are high LOD.
      const face = (part: Part, radius: number, depth: number) => {
        const ring = ngon(0, 22.03, radius, detail ? 16 : 12)
        fill(part, [ring], depth)
      }
      face(trim, 0.96, -0.11)
      face(metal, 0.78, -0.14)
      fill(trim, [rect(-.045, .045, 21.98, 22.55)], -.16)
      fill(trim, [[[0, 21.99], [.41, 21.76], [.46, 21.85], [.03, 22.07]]], -.162)
      if (detail) {
        for (let i = -5; i <= 5; i++) {
          const u = i * 1.71
          const plan = rect(u - .2, u + .2, -HALF - .32, -HALF + .08)
            .map(([x, y]): XY => { const [a, b] = turn([x, y, 0], side); return [a, b] })
          prism(trim, plan, 18.37, 19.02, trim, .07)
        }
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6
          const x = Math.sin(a) * 0.70, z = 22.03 + Math.cos(a) * 0.70
          fill(metal, [rect(x - 0.02, x + 0.02, z - 0.025, z + 0.025)], -0.16)
        }
        for (const x of [-5.9, 5.9]) {
          fill(trim, [ngon(x, 16.28, .47, 12)], -.07)
          fill(metal, [ngon(x, 16.28, .27, 10)], -.09)
        }
        for (const x of [-8.4, 8.4]) for (const bottom of [4.1, 8.1, 12.1]) {
          const niche = arch(x, 0.51, bottom, bottom + 0.9, bottom + 1.4, 4)
          const frame = arch(x, 0.71, bottom - .15, bottom + 0.93, bottom + 1.65, 4)
          fill(trim, [frame, niche], -.13)
          fill(recess, [niche], -.08)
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
    prism(stone, ngon(x, y, 2.58, 8, Math.PI / 8), 0, 1.25, trim, 0.2)
    const shaftRadius = (z: number) => 2.28 - z * .016
    let last = 1.25
    for (const level of [18.05, 23.5, 34.8, 43.35]) {
      const radius = shaftRadius(level), gallery = radius + .67
      lathe(stone, [[shaftRadius(last), last], [radius, level - .8]], circle, centre)
      lathe(trim, detail ? [[radius, level - .8], [gallery, level], [gallery, level + .34]]
        : [[radius, level - .8], [gallery, level + .34]], circle, centre)
      flat(trim, ngon(x, y, gallery, circle), level + .34)
      const drum = detail ? radius * .83 : gallery - .10
      lathe(stone, [[drum, level + .34], [drum, level + 2.31]], circle, centre)
      const openings = circle
      // Small stone piers around each projecting balcony, with a shadow behind the gaps.
      const deck = ngon(x, y, detail ? gallery - .11 : drum + .03, openings)
      for (let i = 0; i < openings; i++) {
        const a = deck[i], b = deck[(i + 1) % openings]
        const sill = level + .34, top = level + 2.21
        const project = (u: number, z: number, inset = 0): V3 => {
          const px = a[0] + (b[0] - a[0]) * u, py = a[1] + (b[1] - a[1]) * u
          return [px + (x - px) * inset, py + (y - py) * inset, z]
        }
        const l = .22, r = .78, shoulder = top - .62, point = top - .27
        if (!detail) {
          if (i % 2) continue
          recess.quad(project(l, sill + .25), project(r, sill + .25), project(r, shoulder), project(l, shoulder))
          recess.tri(project(l, shoulder), project(r, shoulder), project(.5, point))
          continue
        }
        const quad = (part: Part, u0: number, u1: number, z0: number, z1: number) =>
          part.quad(project(u0, z0), project(u1, z0), project(u1, z1), project(u0, z1))
        quad(stone, 0, l, sill, top)
        quad(stone, r, 1, sill, top)
        quad(stone, l, r, sill, sill + .22)
        quad(stone, l, r, point, top)
        stone.tri(project(l, shoulder), project(.5, point), project(l, point))
        stone.tri(project(.5, point), project(r, shoulder), project(r, point))
        const inset = detail ? .085 : .05
        recess.quad(project(l, sill + .18, inset), project(r, sill + .18, inset),
          project(r, shoulder, inset), project(l, shoulder, inset))
        recess.tri(project(l, shoulder, inset), project(r, shoulder, inset), project(.5, point, inset))
      }
      lathe(trim, [[gallery, level + 2.17], [gallery + .08, level + 2.4],
        [radius, level + 2.66]], circle, centre)
      last = level + 2.66
    }
    const shoulder = last + .55
    lathe(stone, detail ? [[shaftRadius(last), last], [1.37, shoulder], [1.56, 47.2], [1.59, 48.15],
      [1.41, 49.05], [1.02, 49.9], [.56, 50.57], [.28, 51.03]]
      : [[shaftRadius(last), last], [1.59, 48.15], [1.39, 49.25], [.28, 51.03]], circle, centre)
    lathe(trim, detail ? [[.28, 51.03], [.38, 51.34], [.26, 51.68], [.32, 51.9], [.16, 52.23], [0, HEIGHT]]
      : [[.28, 51.03], [.30, 51.77], [0, HEIGHT]], circle, centre)
    if (detail) {
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6
        const at = (r: number, z: number): V3 => [x + r * Math.cos(a), y + r * Math.sin(a), z]
        beam(trim, at(1.61, 48.13), at(1.44, 49.04), .072, .07)
        beam(trim, at(1.44, 49.04), at(1.05, 49.88), .072, .07)
      }
    }
  }

  const flood = (p: V3, n: V3) => n[2] > .65 ? .14 : Math.max(.27, .81 - p[2] * .0105)
  return [
    { part: stone, material: { ...PALETTE.stone, floodlight: flood } },
    { part: trim, material: { ...PALETTE.trim, floodlight: flood } },
    { part: roof, material: finish('terrace-stone', 0xc0b19a) },
    { part: recess, material: finish('opening', 0x595047) },
    { part: metal, material: finish('clock-metal', 0x6c635a) },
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
