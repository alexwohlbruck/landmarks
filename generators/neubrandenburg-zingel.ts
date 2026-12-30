/**
 * Zingel, Neubrandenburg: the brick artillery tower that stands free in front of
 * the Friedländer Tor, built around 1500 (Anaconda74's photo captions on Commons).
 * It is a horseshoe, not a full circle: a round brick shell some 4 m thick
 * towards the field, open towards the gate. Inside, two weathered ledges
 * step the wall back into three storeys of arched gun niches; the two
 * wing ends rise as flat walls to the full height, with toothed inner edges where
 * masonry was broken off. A sheet-metal roof slopes inward over the thick wall.
 *
 * Frame: +y the field side (true bearing 61 degrees), +x the south-east wing,
 * placed with bearing 61. y = 0 is the lowest map terrain under the footprint;
 * the ground lies about G over it. Heights below count from that ground.
 *
 * Evidence
 *  - OpenStreetMap (ODbL), way 110658109: position (the anchor is its centroid)
 *    and horseshoe plan. Its height of 8 m and its flat roof are close; the
 *    roof slopes about 1 m inward.
 *  - (c) GeoBasis-DE/M-V, DOP orthophoto: outer radius 7.1 m, the chord across the
 *    open side 2.1 m behind the centre, opening 6.1 to 6.4 m wide, axis 61.5 degrees
 *    true (OSM's coarser outline gives 58). DOM1 surface model and DGM1 terrain:
 *    8.4 m at the outer edge; about 7.4 m near the roof's inner edge, where the photos give 7.15.
 *  - Section of 1903, Wikimedia Commons, public domain,
 *    https://commons.wikimedia.org/wiki/File:Friedland_Gate,_Neubrandenburg_-_diagram_(side_view).jpg
 *    : depth 8.9 m, ledges, niches and embrasures. Its ledges stand
 *    0.5 to 0.7 m higher over the ground than in today's photos, so the
 *    ground has probably risen; the photos decide.
 *  - Reconstruction drawing of 1903, public domain, for the rhythm of the slits:
 *    https://commons.wikimedia.org/wiki/File:Friedland_Gate,_Neubrandenburg_-_diagrame.jpg
 *  - Photographs, Wikimedia Commons:
 *    Anaconda74, CC0, 2018: https://commons.wikimedia.org/wiki/File:Neubrandenburg_Zingel.JPG
 *      (west) and https://commons.wikimedia.org/wiki/File:Neubrandenburg_Friedl%C3%A4nder_Tor.JPG (south-east)
 *    Botaurus, public domain, 2007: NB-Friedlaender-Tor-11-IV-2007-046.jpg (open side),
 *      -049.jpg (south) and NB-Friedlaender-Tor-Zingel-11-VI-07-048.jpg (field side),
 *      all under https://commons.wikimedia.org/wiki/File:<name>
 *    Bundesarchiv Bild 183-17168-0009, CC BY-SA 3.0 de, and a postcard of about 1900
 *      (Zeno, public domain): background only, before the restoration.
 *
 * Measured: plan and top heights. Estimated from the photos: every storey, niche,
 * slit, frieze and door size, about 0.1 m; the angles of the openings, about 5 degrees.
 * Mirrored: the slits and holes of the north flank, which no photo shows, placed
 * where the niches behind them are. Invented: the depth of the outer
 * holes and of the niches, which end blind (the real embrasures run through).
 *
 * Left out: the floodlight box in the top storey (2007 only), the small blue
 * heritage sign, a drain hole in the parapet, single bricks.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import {
  archRows, band, bandSlab, backBand, box, closedBox, faceAt, fp, holedWall, niche, nz, poly, raised, rim, segRows, tunnel, writeModel,
  type Face, type Mat, type Rows, type XY,
} from './neubrandenburg-friedlaender-tor'

/** Ground over y = 0. */
const G = 0.1
/** The circle's centre from the anchor, outer radius, and how far the open side lies behind the centre. */
const CX = 0.2, CY = -2.5, R = 7.1, E = 2.1
/** Inner half-width of the three storeys, thickness of the wings' end walls and their inner edge. */
const R1 = 2.95, R2 = 3.2, R3 = 3.45, TW = 0.4, WX = 3.14
/** Ledges: front and back height; the roof's inner and outer edge; the wall top. */
const L1: XY = [G + 1.86, G + 2.13], L2: XY = [G + 4.28, G + 4.58], EAVE = G + 7.15, TOP = G + 8.4

const rad = (d: number) => (d * Math.PI) / 180

/** A place along a sweep: the point at radius r, and the direction in which r grows. */
type Station = { at: (r: number) => XY; dir: XY }

export function build(D: boolean): Mat[] {
  const brick = new Part(), deep = new Part(), plaster = new Part(), wood = new Part(), metal = new Part(), stone = new Part()

  /** Round the outside: every radius ends in the plane of the open side. */
  const corner = Math.acos(-E / R)
  const outside: Station[] = Array.from({ length: (D ? 44 : 24) + 1 }, (_, i) => {
    const t = (2 * i) / (D ? 44 : 24) - 1, a = t * corner
    return { at: (r) => { const q = t * Math.acos(-E / r); return [CX + r * Math.sin(q), CY + r * Math.cos(q)] }, dir: [Math.sin(a), Math.cos(a)] }
  })
  /** Along the inside: straight from `e` behind the centre, the half circle, straight again. */
  const inside = (e: number): Station[] => {
    const n = D ? 28 : 16
    const arc: Station[] = Array.from({ length: n + 1 }, (_, i) => {
      const a = (i / n - 0.5) * Math.PI, d: XY = [Math.sin(a), Math.cos(a)]
      return { at: (r) => [CX + r * d[0], CY + r * d[1]], dir: d }
    })
    const end = (s: number): Station => ({ at: (r) => [CX + s * r, CY - e], dir: [s, 0] })
    return [end(-1), ...arc, end(1)]
  }

  /** Sweep a profile of (radius, height) along stations; the solid lies to the profile's left. Radius may depend on the station. */
  function sweep(p: Part, path: Station[], prof: [number | ((s: Station) => number), number][], caps = false) {
    const rr = (r: number | ((s: Station) => number), s: Station) => (typeof r === 'number' ? r : r(s))
    const pt = (s: Station, k: number): V3 => [...s.at(rr(prof[k][0], s)), prof[k][1]]
    const nrm = (s: Station, k: number): V3 => {
      const dr = rr(prof[k + 1][0], s) - rr(prof[k][0], s), dz = prof[k + 1][1] - prof[k][1]
      return nz([s.dir[0] * dz, s.dir[1] * dz, -dr])
    }
    for (let i = 0; i + 1 < path.length; i++) for (let k = 0; k + 1 < prof.length; k++) {
      const s = path[i], t = path[i + 1], a = pt(s, k), b = pt(t, k), c = pt(t, k + 1), d = pt(s, k + 1), m = nrm(s, k), n = nrm(t, k), o = [0, 0]
      p.tri(a, b, c, o, o, o, [m, n, n])
      p.tri(a, c, d, o, o, o, [m, n, m])
    }
    if (caps) for (const s of [path[0], path[path.length - 1]]) poly(p, prof.map((_, k) => pt(s, k)), [0, -1, 0])
  }

  /**
   * A round wall between two angles, cut into flat facets so that every opening sits
   * in one of its own; shaded round. `sign` 1 faces out, -1 in.
   */
  type Hole = { a: number; w: number; rows: Rows; cut: (f: Face, rows: Rows) => void }
  function round(p: Part, r: number, sign: 1 | -1, a0: number, a1: number, z0: number, z1: number, holes: Hole[], step: number) {
    const own = new Map<number, number>()
    for (const h of holes) own.set(h.a, Math.max(own.get(h.a) ?? 0, (Math.asin((h.w / 2 + 0.03) / r) * 180) / Math.PI))
    const facets: [number, number][] = []
    let from = a0
    const fill = (to: number) => {
      const n = Math.ceil((to - from) / step - 1e-6)
      for (let i = 0; i < n; i++) facets.push([from + ((to - from) * i) / n, from + ((to - from) * (i + 1)) / n])
      from = to
    }
    for (const [a, h] of [...own].sort((x, y) => x[0] - y[0])) {
      if (a - h < from - 1e-6) throw new Error(`openings overlap at ${a}`)
      fill(a - h); facets.push([a - h, a + h]); from = a + h
    }
    fill(a1)
    const q = new Part()
    for (const [b, c] of facets) {
      const m = rad((b + c) / 2), h = rad((c - b) / 2), d = r * Math.cos(h), u = r * Math.sin(h)
      const f = faceAt(CX + d * Math.sin(m), CY + d * Math.cos(m), sign * Math.sin(m), sign * Math.cos(m))
      const mine = holes.filter((x) => Math.abs(x.a - (b + c) / 2) < 1e-6)
      holedWall(q, f, box(-u, u, z0, z1), mine.map((x) => x.rows))
      for (const x of mine) x.cut(f, x.rows)
    }
    for (let i = 0; i < q.pos.length; i += 9) {
      const v = [0, 3, 6].map((k): V3 => [q.pos[i + k], -q.pos[i + k + 2], q.pos[i + k + 1]])
      const n = v.map(([x, y]) => nz([sign * (x - CX), sign * (y - CY), 0]))
      p.tri(v[0], v[1], v[2], [0, 0], [0, 0], [0, 0], n)
    }
  }

  outerShell()
  innerStoreys()
  roof()
  wings()
  return [
    { part: brick, material: finish('neubrandenburg-brick', 0xa96f5a) },
    { part: deep, material: finish('neubrandenburg-brick-recess', 0x8f5b4a) },
    { part: plaster, material: finish('neubrandenburg-plaster', 0xeee6d8) },
    { part: wood, material: finish('neubrandenburg-timber', 0x5d4c44) },
    { part: metal, material: finish('neubrandenburg-sheet-metal', 0x74777a) },
    { part: stone, material: finish('neubrandenburg-fieldstone', 0xa79d90) },
  ]

  function outerShell() {
    const sunk = (rise: number) => (f: Face, rows: Rows) => {
      const [a, b, z] = rows[0], d = -0.35
      tunnel(wood, f, rows, 0, d)
      band(wood, f, rows, d)
      poly(brick, [fp(f, a, z, 0), fp(f, b, z, 0), fp(f, b, z + rise, d), fp(f, a, z + rise, d)], nz([f.n[0] * rise, f.n[1] * rise, -d]))
    }
    const hole = (a: number, w: number, z0: number, z1: number): Hole => ({ a, w, rows: box(-w / 2, w / 2, G + z0, G + z1), cut: sunk(0) })
    /** A slit under a square sighting hole, its sill falling outwards. */
    const slit = (a: number, z0: number, z1: number): Hole => ({
      a, w: 0.32, cut: sunk(0.3),
      rows: [[-0.08, 0.08, G + z0], [-0.08, 0.08, G + z1 - 0.26], [-0.16, 0.16, G + z1 - 0.26], [-0.16, 0.16, G + z1]],
    })
    const both = (f: (a: number) => Hole, a: number) => [f(-a), f(a)]
    const holes: Hole[] = [
      slit(0, 2.3, 3.65),
      ...both((a) => slit(a, 2.3, 3.65), 54.5), ...both((a) => slit(a, 4.85, 6.15), 54.5),
      ...both((a) => hole(a, 0.24, 5.85, 6.12), 25.5), ...both((a) => hole(a, 0.24, 5.85, 6.12), 72),
      ...both((a) => hole(a, 0.48, 0.66, 0.92), 25.5), ...both((a) => hole(a, 0.48, 0.66, 0.92), 79),
      hole(66, 0.24, 3.35, 3.6),
    ]
    const c = (corner * 180) / Math.PI
    round(brick, R, 1, -c, c, 0, G + 7.05, holes, D ? 5 : 10)

    // the frieze: dentils, a plain band, two rolls, the parapet standing slightly proud
    const roll = (z: number): XY[] => [[R + 0.08, z], [R + 0.15, z + 0.03], [R + 0.17, z + 0.07], [R + 0.15, z + 0.11], [R + 0.08, z + 0.14]]
    const rolls: XY[] = D ? [...roll(G + 7.32), ...roll(G + 7.46).slice(1)] : [[R + 0.17, G + 7.36], [R + 0.17, G + 7.56]]
    sweep(brick, outside, [[R - 0.08, G + 7.0], [R + 0.08, G + 7.0], ...(D ? [] : [[R + 0.08, G + 7.32] as XY]), ...rolls, [R + 0.1, G + 7.62], [R + 0.1, TOP - 0.06], [R - 0.08, TOP - 0.06]], true)
    if (D) {
      const n = 86, da = (2 * c) / n
      for (let i = 0; i < n; i++) {
        const a = rad(-c + da * (i + 0.5)), f = faceAt(CX + R * Math.sin(a), CY + R * Math.cos(a), Math.sin(a), Math.cos(a))
        bandSlab(brick, f, box(-0.075, 0.075, G + 6.85, G + 7.02), -0.05, 0.08, true)
      }
    }
    // sheet-metal edge
    sweep(metal, outside, [[R - 0.1, TOP - 0.06], [R + 0.16, TOP - 0.06], [R + 0.16, TOP + 0.02], [R - 0.2, TOP + 0.02]])

    // the memorial stone and the two plates at the foot of the south-east side
    const spot = (a: number) => faceAt(CX + R * Math.sin(rad(a)), CY + R * Math.cos(rad(a)), Math.sin(rad(a)), Math.cos(rad(a)))
    bandSlab(stone, spot(48.5), archRows(0, 0.38, 0, G + 0.5, 0.5, D ? 8 : 4), -0.06, 0.2)
    if (D) for (const a of [59.2, 62]) raised(plaster, spot(a), [[-0.15, G + 1.1], [0.15, G + 1.1], [0.15, G + 1.52], [-0.15, G + 1.52]], -0.05, 0.06)
  }

  function innerStoreys() {
    const seg = D ? 8 : 4, step = D ? 8 : 15
    /** An arched gun niche. */
    const gun = (a: number, w: number, z0: number, zs: number, rise: number, depth: number, sill: boolean): Hole => ({
      a, w, rows: segRows(0, w / 2, z0, zs, rise, seg),
      cut: (f, rows) => { (sill ? niche : tunnel)(deep, f, rows, 0, -depth); band(wood, f, rows, -depth) },
    })
    const s1 = L1[1] + 0.04, s2 = L2[1] + 0.04
    round(brick, R1, -1, -90, 90, 0, L1[0] - 0.05, [-77, -26, 26, 77].map((a) => gun(a, Math.abs(a) > 50 ? 1.15 : 1.35, 0, G + 1.1, 0.38, 2.6, false)), step)
    round(brick, R2, -1, -90, 90, L1[1] - 0.15, L2[0] - 0.05, [-53, 0, 53].map((a) => gun(a, 1.18, s1, G + 3.68, 0.28, 2, true)), step)
    // the top storey, with a shallow upright recess on the axis
    const recess: Hole = {
      a: 0, w: 0.9, rows: box(-0.45, 0.45, s2, EAVE + 0.03),
      cut: (f, rows) => { niche(brick, f, rows, 0, -0.25); band(brick, f, rows, -0.25) },
    }
    round(brick, R3, -1, -90, 90, L2[1] - 0.15, EAVE + 0.03, [recess, ...[-72, -26, 26, 72].map((a) => gun(a, 1.12, s2, G + 6.1, 0.28, 1.8, true))], step)
    // straight on to the open side
    for (const s of [-1, 1]) for (const [r, e, z0, z1] of [[R1, E, 0, L1[0] - 0.05], [R2, E - TW, L1[1] - 0.15, L2[0] - 0.05], [R3, E - TW, L2[1] - 0.15, EAVE + 0.03]])
      band(brick, faceAt(CX + s * r, CY - e / 2, -s, 0), box(-e / 2, e / 2, z0, z1), 0)
    // the weathered ledges: soffit, lip, slope
    const ledge = (a: number, b: number, z: XY, e: number) =>
      sweep(deep, inside(e), ([[a + 0.12, z[0] - 0.08], [a - 0.09, z[0] - 0.08], [a - 0.09, z[0]], [b + 0.12, z[1] + (0.12 * (z[1] - z[0])) / (b - a + 0.09)]] as XY[]).reverse(), true)
    ledge(R1, R2, L1, E - 0.1)
    for (const t of [-1, 1]) { // the foot of the wing in front of the lowest ledge's end
      const x0 = CX + t * R1, x1 = CX + t * (R2 + 0.05), y0 = CY - E, y1 = y0 + 0.12
      poly(brick, [[x0, y0, L1[0]], [x1, y0, L1[0]], [x1, y1, L1[0]], [x0, y1, L1[0]]], [0, 0, 1])
      band(brick, faceAt(x0, y0 + 0.06, -t, 0), box(-0.06, 0.06, L1[0] - 0.05, L1[0]), 0)
    }
    ledge(R2, R3, L2, E - TW - 0.02)
  }

  function roof() {
    const path = inside(E - TW + 0.02), out = (s: Station) => { const y = s.at(1)[1] - CY; return s.dir[1] < 1e-9 ? Math.sqrt(R * R - y * y) - 0.05 : R - 0.05 }
    const T = 0.08, r0 = R3 - 0.1
    sweep(metal, path, [[out, TOP], [r0, EAVE + T], [r0, EAVE - T / 2], [R3 + 0.35, EAVE - T / 2]])
    if (!D) return
    // standing seams
    for (let i = 0; i < 19; i++) {
      const a = rad(-90 + i * 10), d: XY = [Math.sin(a), Math.cos(a)], w = 0.03, h = 0.06
      const v = (r: number, u: number, z: number): V3 => [CX + d[0] * r + d[1] * u, CY + d[1] * r - d[0] * u, z]
      const z0 = EAVE + T, z1 = TOP - 0.02, q = R - 0.15
      poly(metal, [v(r0, -w, z0 + h), v(r0, w, z0 + h), v(q, w, z1 + h), v(q, -w, z1 + h)], [0, 0, 1])
      for (const s of [-1, 1]) poly(metal, [v(r0, s * w, z0 - 0.05), v(q, s * w, z1 - 0.05), v(q, s * w, z1 + h), v(r0, s * w, z0 + h)], [d[1] * s, -d[0] * s, 0])
      poly(metal, [v(r0, -w, z0 - 0.05), v(r0, w, z0 - 0.05), v(r0, w, z0 + h), v(r0, -w, z0 + h)], [-d[0], -d[1], 0])
    }
  }

  function wings() {
    const f = faceAt(CX, CY - E, 0, -1), X = Math.sqrt(R * R - E * E), zt = TOP - 0.06
    for (const s of [-1, 1]) {
      const side = (rows: Rows): Rows => (s > 0 ? rows : rows.map(([a, b, z]) => [-b, -a, z]))
      // inner edge: the thicker foot, then the broken edge, toothed in the detail model
      const foot: Rows = [[R1, X, 0], [R1, X, L1[0]]]
      const n = D ? 19 : 1, h = (zt - L1[0]) / n, upper: Rows = []
      for (let i = 0; i < n; i++) { const x = D && i % 2 ? WX - 0.1 : WX; upper.push([x, X, L1[0] + i * h], [x, X, L1[0] + (i + 1) * h]) }
      const strip = side(box(WX + 0.1, X - 0.32, G + 7.38, G + 7.66))
      const holes: Rows[] = [strip]
      niche(brick, f, strip, 0, -0.07)
      band(plaster, f, strip, -0.07)
      if (D) {
        const x0 = WX + 0.12, x1 = X - 0.42, z0 = G + 6.88, z1 = G + 7.12, k = 11, pitch = (x1 - x0) / k, t = side(box(x0, x1, z0, z1))
        holes.push(t)
        niche(brick, f, t, 0, -0.09)
        band(deep, f, t, -0.09)
        for (let i = 0; i < k; i++) bandSlab(brick, f, side(box(x0 + pitch * (i + 0.27), x0 + pitch * (i + 0.73), z0, z1)), -0.09, 0)
      }
      if (s > 0) {
        const door = segRows(4.45, 0.65, 0, G + 2.05, 0.3, D ? 8 : 4)
        holes.push(door)
        tunnel(brick, f, door, 0, -0.35)
        band(wood, f, door, -0.35)
      }
      holedWall(brick, f, side([...foot, ...upper]), holes)
      rim(brick, f, side(upper), -TW, 0)
      backBand(brick, f, side(upper), -TW)
      const c = side(box(D ? WX - 0.13 : WX - 0.04, X + 0.14, 0, 0))[0]
      closedBox(metal, f, c[0], c[1], zt, TOP + 0.02, 0.05, -TW - 0.05)
    }
  }
}

if (import.meta.main) {
  const id = 'neubrandenburg-zingel', src = `generators/${id}.ts`
  await writeModel('Zingel', `${id}.glb`, build(false), 8000, 250_000, src)
  await writeModel('Zingel', `${id}.detail.glb`, build(true), 40_000, 1_500_000, src)
}
