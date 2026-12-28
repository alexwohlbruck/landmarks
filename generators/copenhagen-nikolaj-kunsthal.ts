/**
 * Nikolaj Kunsthal (the former St Nicholas Church), Copenhagen — procedural,
 * CC0-1.0, no textures. Writes the low model and the detail model.
 * bun generators/copenhagen-nikolaj-kunsthal.ts
 *
 * A square brick tower with a gallery, stepped buttresses under curved copper
 * and an octagonal copper spire in open stages; behind it a clerestoried nave
 * with a ridge turret, lean-to aisles, a twin-gabled block on each side (curved
 * gables south, straight ones north) and a tall curved east gable with a
 * sandstone-traceried window between two domed stair turrets.
 *
 * Map frame: x = model east along the nave, y = model north, z up, metres.
 * Placed at bearing 343.8°. The origin is at 12.5816028, 55.6786518.
 *
 * Evidence
 * - OSM way/25822596 (outline) and way/783769334 (the tower, a building:part):
 *   the plan. Its tower height of 45 m is the brickwork only and is not used.
 * - Published: 90 m to the top of the spire (da.wikipedia, Wikidata P2048).
 * - The map's terrain (Mapterhorn): flat within 0.8 m, no hole; no footing.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Orf3us, "Skt Nicolai Kirke (København).jpg", CC BY 3.0 — from above, south-west; camera fitted; the main source for spire, tower and roofs.
 *     https://commons.wikimedia.org/wiki/File:Skt_Nicolai_Kirke_(K%C3%B8benhavn).jpg
 *   - Leif Jørgensen, "Views from Christiansborg Palace 17.JPG", CC BY-SA 4.0 — from above, south-west; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Views_from_Christiansborg_Palace_17.JPG
 *   - Mahlum, "Sankt Nikolaj Kirke København.jpg", Public domain — south side; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Sankt_Nikolaj_Kirke_K%C3%B8benhavn.jpg
 *   - Guillaume Baviere from Copenhagen, Denmark, "Copenhagen 2014-06-08 (14404653143).jpg", CC BY-SA 2.0 — the tower from the south; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_2014-06-08_(14404653143).jpg
 *   - Guillaume Baviere from Copenhagen, Denmark, "Copenhagen 2016-10-15 (30577195452).jpg", CC BY-SA 2.0 — the east gable; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_2016-10-15_(30577195452).jpg
 *   - Orf3us, "Nikolaj Kirke.JPG", Public domain — the east end; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Nikolaj_Kirke.JPG
 *   - Ib Rasmussen, "Nikolaj Copenhagen.jpg", Public domain — south side, near; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Nikolaj_Copenhagen.jpg
 *   - Guillaume Baviere from Copenhagen, Denmark, "Copenhagen 2016-10-15 (30577194932).jpg", CC BY-SA 2.0 — the north side from the north-east; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_2016-10-15_(30577194932).jpg
 *   - Lunna Campos, "Copenhague (23097745383).jpg", CC BY 2.0 — the tower; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Copenhague_(23097745383).jpg
 *   - Daderot, "Sankt Nicolai Kirke - Copenhagen - DSC07752.JPG", CC0 — the south aisle and the south-east turret; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Sankt_Nicolai_Kirke_-_Copenhagen_-_DSC07752.JPG
 *   - Ramblersen2, "Nikolaj Plads - outdoor service 01.jpg", CC BY-SA 4.0 — the south aisle; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Nikolaj_Plads_-_outdoor_service_01.jpg
 *   - Ramblersen2, "Nikolaj Plads - outdoor service 02.jpg", CC BY-SA 4.0 — the corner of the south block; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Nikolaj_Plads_-_outdoor_service_02.jpg
 *   - cofiem from Brisbane, Australia, "Nikolaj Plads, Copenhagen.jpg", CC BY 2.0 — the north side and the domed turret, from the north-west.
 *     https://commons.wikimedia.org/wiki/File:Nikolaj_Plads,_Copenhagen.jpg
 *   - Guillaume Baviere from Copenhagen, Denmark, "Copenhagen 2014-10-05 (15423644328).jpg", CC BY-SA 2.0 — the west face of the tower.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_2014-10-05_(15423644328).jpg
 *   - MrsVanDort, "Copenhaguen building.JPG", CC BY-SA 4.0 — the lancets and the monument on the west face.
 *     https://commons.wikimedia.org/wiki/File:Copenhaguen_building.JPG
 *
 * Measured with cameras fitted to twelve photos together on the OSM tower plan,
 * residuals a few pixels at 1280 wide on the tower, up to about 50 on the
 * south-east turret; the vane then comes out at 90.1 m. String
 * course 16.7, gallery 24.2, brick top 42.3, the spire's stages, nave eaves 16.0
 * and ridge 22.2, ridge turret 38.2, east gable 25.2. Openings were read off the
 * same photos on their wall planes. The aisle side was scaled from close photos
 * and is good to about 0.4 m: eaves 7.1, blocks 7.55 and ridges 12.7.
 *
 * Estimated: the place of the domed turret in the north-west angle (one photo,
 * 12 m high); the exact place of the south block's gables within the OSM
 * outline; depths of cornices, copings and buttresses.
 *
 * Invented: the bay between tower and south block is repeated on the north,
 * where trees hide it, and the north buttresses and aisle bays repeat what the
 * photos show of each side. The south block's west window mirrors the north's.
 *
 * Simplified: brick all one colour, tiled roofs plain, the panels and statue of
 * stone as plain masses, the pale blue clock faces in the copper colour, the red
 * turret door in brick. Left out: the arched lean-to and low parapet before the
 * east gable, whose extent no photo shows, the entrance passage between the
 * north buttresses, wall ties, lamps, banners and downpipes on the aisles. The
 * low model drops leading, railing, corbels, roof vents and glazing bars.
 *
 * Doubts: the spire's arcades look darker in photos than in the open model.
 * Night photos show no floodlighting of the tower, so only the windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Wall, arc, arched, course, face, ngon, prism, profile, rectRing, ship, turned as spun, up, wallsOf, type XY } from './copenhagen-rosenborg'

/** `turned`, with a real point where the profile ends at 0. */
function turned(p: Part, x: number, y: number, prof: XY[], n = 8, smooth = false) {
  const [z, r] = prof[prof.length - 1]
  if (smooth || r > 0) return spun(p, x, y, prof, n, smooth)
  const [zb, rb] = prof[prof.length - 2], ring = up(ngon(x, y, rb, n), zb)
  spun(p, x, y, prof.slice(0, -1), n)
  ring.forEach((a, i) => p.tri(a, ring[(i + 1) % n], [x, y, z]))
}

function build(D: boolean) {
  const brick = new Part(), stone = new Part(), tile = new Part(), copper = new Part(), win = new Part(), gilt = new Part()

  // ---- levels and plan, metres; +x runs east along the nave, +y north
  const TX0 = -24.75, TX1 = -13.25, TY0 = -4.3, TY1 = 6.2, TX = -19, TY = 0.95 // tower, lower stage
  const STR = 16.7, GAL = 24.2, TOP = 42.3 // string course, gallery, eaves
  const NW = 5, EA = 16, RI = 22.2, XE = 22.5 // nave: half width, eaves, ridge, east front
  const AW = 11.7, AE = 7.1, AT = 11.4, XW = -14.9 // aisles: wall, eaves, roof top, west end
  const BX0 = -9.5, BX1 = 3.9, BM = (BX0 + BX1) / 2, BY = 19.3, BE = 7.55, BR = 12.7 // cross blocks
  const ALL = 0.45 // eaves overhang

  // ---- small parts
  /** A pointed opening: jambs to the spring, then two arcs that meet at `top`. */
  const pointed = (u: number, hw: number, z0: number, top: number, rise = hw * 1.45, n = D ? 5 : 3): XY[] => {
    const R = (hw * hw + rise * rise) / (2 * hw), zs = top - rise, a = Math.asin(rise / R)
    const half = Array.from({ length: n + 1 }, (_, i): XY => { const t = (a * i) / n; return [hw - R + R * Math.cos(t), zs + R * Math.sin(t)] })
    return [[u - hw, z0], [u + hw, z0], ...half.map(([x, z]): XY => [u + x, z]), ...half.slice(0, -1).reverse().map(([x, z]): XY => [u - x, z])]
  }
  /** A leaded pointed window in its splayed brick reveal, with iron bars and a sloped sill. */
  function church(w: Wall, u: number, hw: number, z0: number, top: number, rise?: number, tracery = false) {
    if (D) {
      // Two dark orders of the reveal around the glass.
      w.poly(tile, pointed(u, hw + 0.3, z0, top + 0.36, (rise ?? hw * 1.45) + 0.2), 0.03)
      w.poly(brick, pointed(u, hw + 0.24, z0, top + 0.3, (rise ?? hw * 1.45) + 0.17), 0.06)
      w.poly(tile, pointed(u, hw + 0.07, z0, top + 0.08, (rise ?? hw * 1.45) + 0.04), 0.09)
    }
    w.poly(win, pointed(u, hw, z0, top, rise), D ? 0.12 : 0.05)
    if (!D) return
    w.solid(brick, [[u - hw - 0.3, z0 - 0.4], [u + hw + 0.3, z0 - 0.4], [u + hw + 0.3, z0], [u - hw - 0.3, z0]], 0, 0.2)
    const sp = top - (rise ?? hw * 1.45), m = hw > 0.8 ? [-hw / 3, hw / 3] : [0]
    for (const k of m) w.rect(tile, u + k - 0.04, u + k + 0.04, z0, sp + (hw > 0.8 ? 0.75 : 0.6) * (top - sp), 0.15)
    const n = Math.max(2, Math.round((sp - z0) / 1.1))
    for (let i = 1; i <= n; i++) { const z = z0 + ((sp - z0) * i) / n; w.rect(tile, u - hw, u + hw, z - 0.04, z + 0.04, 0.15) }
    if (tracery) for (const s of [-1, 1]) w.poly(tile, [[u + s * hw * 0.33 - 0.05, sp], [u + s * hw * 0.33 + 0.05, sp], [u + s * hw * 0.7 + 0.05, sp + (top - sp) * 0.5], [u + s * hw * 0.7 - 0.05, sp + (top - sp) * 0.5]], 0.15)
  }
  /** A box that is seen from behind too. */
  function free(w: Wall, p: Part, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) {
    w.box(p, u0, u1, z0, z1, d0, d1); face(p, [w.at(u0, z0, d0), w.at(u1, z0, d0), w.at(u1, z1, d0), w.at(u0, z1, d0)], [-w.n[0], -w.n[1], 0])
  }
  /** A brick hood over a tower window: two dark sloping ledges, a brick field, stone stops. */
  function hood(w: Wall, u: number, hw: number, z: number, h: number, d = 0) {
    if (D) w.solid(brick, [[u - hw + 0.1, z], [u + hw - 0.1, z], [u, z + h - 0.05]], d, d + 0.14)
    for (const s of [-1, 1]) {
      const p: XY[] = [[u + s * hw, z], [u + s * hw * 0.62, z], [u, z + h - 0.24], [u, z + h], [u + s * hw * 0.66, z + 0.24], [u + s * hw, z + 0.24]]
      if (D) { w.solid(tile, [p[1], p[2], p[3], p[4]], d, d + 0.26); w.solid(tile, [p[0], p[1], p[4], p[5]], d, d + 0.26); w.box(tile, u + s * (hw - 0.14) - 0.13, u + s * (hw - 0.14) + 0.13, z - 0.75, z, d, d + 0.16) } else { w.poly(tile, [p[0], p[1], p[4], p[5]], d + 0.05); w.poly(tile, [p[1], p[2], p[3], p[4]], d + 0.05) }
    }
  }
  /** A square brick pier with a stone head and a ball. */
  function pin(x: number, y: number, z0: number, z1: number, h = 0.36, ball = true) {
    const k = h / 0.32
    if (!D) { stone.loft([up(rectRing(x - h, y - h, x + h, y + h), z0), up(rectRing(x - h, y - h, x + h, y + h), z1)]); stone.cap(up(rectRing(x - h, y - h, x + h, y + h), z1), true); if (ball) turned(stone, x, y, [[z1, 0.12 * k], [z1 + 0.4 * k, 0.33 * k], [z1 + 0.75 * k, 0]], 4); return }
    const r = rectRing(x - h, y - h, x + h, y + h), m = z0 + (z1 - z0) * 0.5
    prism(stone, r, z0, m, null); prism(brick, r, m, z1 - 0.2, null)
    profile(stone, r, [[m - 0.06, 0], [m, 0.08], [m + 0.08, 0]]); profile(stone, r, [[z1 - 0.2, 0], [z1 - 0.12, 0.12], [z1, 0.12], [z1 + 0.06, -0.1]], true)
    if (ball) turned(stone, x, y, [[z1 + 0.05, 0.14 * k], [z1 + 0.18 * k, 0.12 * k], [z1 + 0.25 * k, 0.26 * k], [z1 + 0.45 * k, 0.34 * k], [z1 + 0.68 * k, 0.26 * k], [z1 + 0.82 * k, 0]], 8)
  }
  /** A buttress with a tiled weathering: `zf` at its front, `zb` at the wall. */
  function buttress(w: Wall, u: number, hw: number, d: number, zf: number, zb: number) {
    const P = (a: number, z: number, o: number) => w.at(u + a, z, o)
    face(brick, [P(-hw, 0, d), P(hw, 0, d), P(hw, zf, d), P(-hw, zf, d)], w.out)
    for (const s of [-1, 1]) face(brick, [P(s * hw, 0, 0), P(s * hw, 0, d), P(s * hw, zf, d), P(s * hw, zb, 0)], [w.t[0] * s, w.t[1] * s, 0])
    const o = D ? 0.12 : 0.04, e = o * ((zb - zf) / d)
    face(tile, [P(-hw - o, zf - e + 0.06, d + o), P(hw + o, zf - e + 0.06, d + o), P(hw + o, zb + 0.06, 0), P(-hw - o, zb + 0.06, 0)], [w.n[0], w.n[1], 1])
    if (D) {
      face(tile, [P(-hw - o, zf - e - 0.06, d + o), P(hw + o, zf - e - 0.06, d + o), P(hw + o, zf - e + 0.06, d + o), P(-hw - o, zf - e + 0.06, d + o)], w.out)
      face(tile, [P(-hw - o, zf - e - 0.06, d + o), P(hw + o, zf - e - 0.06, d + o), P(hw + o, zf - 0.06, d), P(-hw - o, zf - 0.06, d)], [0, 0, -1])
      for (const s of [-1, 1]) face(tile, [P(s * (hw + o), zf - e - 0.06, d + o), P(s * (hw + o), zb - 0.06, 0), P(s * (hw + o), zb + 0.06, 0), P(s * (hw + o), zf - e + 0.06, d + o)], [w.t[0] * s, w.t[1] * s, 0])
      w.box(brick, u - hw - 0.07, u + hw + 0.07, zf - 0.42, zf - 0.22, 0, d + 0.07)
    }
  }
  /** A shaped gable: brick front and back, a stone coping on its edge and along its face. */
  function shaped(w: Wall, uc: number, prof: XY[], thick: number, rim: number) {
    const f = D ? 0.1 : 0.05, bk = -thick - 0.05 // the coping stands proud of the brick on both faces
    for (let k = 0; k < prof.length - 1; k++) {
      const [z0, h0] = prof[k], [z1, h1] = prof[k + 1], dz = z1 - z0
      for (const s of [-1, 1]) {
        face(stone, [w.at(uc + s * h0, z0, f), w.at(uc + s * h1, z1, f), w.at(uc + s * h1, z1, bk), w.at(uc + s * h0, z0, bk)], [w.t[0] * s * dz, w.t[1] * s * dz, h0 - h1])
        if (dz < 0.01 || Math.min(h0, h1) <= rim) continue
        for (const [dd, d0, q] of [[f, 0, 1], [bk, -thick, -1]]) {
          face(stone, [w.at(uc + s * h0, z0, dd), w.at(uc + s * h1, z1, dd), w.at(uc + s * (h1 - rim), z1, dd), w.at(uc + s * (h0 - rim), z0, dd)], [w.n[0] * q, w.n[1] * q, 0])
          if (!D) continue
          // The coping's inner edge and its foot.
          face(stone, [w.at(uc + s * (h0 - rim), z0, dd), w.at(uc + s * (h1 - rim), z1, dd), w.at(uc + s * (h1 - rim), z1, d0), w.at(uc + s * (h0 - rim), z0, d0)], [-w.t[0] * s * dz, -w.t[1] * s * dz, h1 - h0])
          if (!k) face(stone, [w.at(uc + s * h0, z0, dd), w.at(uc + s * (h0 - rim), z0, dd), w.at(uc + s * (h0 - rim), z0, d0), w.at(uc + s * h0, z0, d0)], [0, 0, -1])
        }
      }
      if (dz < 0.01) continue
      for (const [dd, q] of [[0, 1], [-thick, -1]]) face(brick, [w.at(uc - h0, z0, dd), w.at(uc + h0, z0, dd), w.at(uc + h1, z1, dd), w.at(uc - h1, z1, dd)], [w.n[0] * q, w.n[1] * q, 0])
    }
    const [zt, ht] = prof[prof.length - 1]
    if (ht > 0.01) face(stone, [w.at(uc - ht, zt, f), w.at(uc + ht, zt, f), w.at(uc + ht, zt, bk), w.at(uc - ht, zt, bk)], [0, 0, 1])
  }
  /** One arched light in a face of an open stage, seen through to the other side. */
  function openFace(p: Part, w: Wall, z0: number, z1: number, hw: number, sill: number, top: number, t: number) {
    if (!D && w.L < 1.6) { p.quad(w.at(0, z0), w.at(w.L, z0), w.at(w.L, z1), w.at(0, z1)); w.poly(tile, [[w.L / 2 - hw, sill], [w.L / 2 + hw, sill], [w.L / 2 + hw, top - hw * 0.5], [w.L / 2, top], [w.L / 2 - hw, top - hw * 0.5]], 0.05); return }
    const u = w.L / 2, sp = top - hw, n = D ? 6 : 2, O = arc(u, sp, hw, 180, 0, n), back: V3 = [-w.n[0], -w.n[1], 0]
    const both = (pts: XY[]) => { w.poly(p, pts); face(p, pts.map(([a, z]) => w.at(a, z, -t)), back) }
    both([[0, z0], [w.L, z0], [w.L, sill], [0, sill]])
    both([[0, sill], [u - hw, sill], [u - hw, z1], [0, z1]]); both([[u + hw, sill], [w.L, sill], [w.L, z1], [u + hw, z1]])
    for (let i = 0; i < n; i++) both([O[i], O[i + 1], [O[i + 1][0], z1], [O[i][0], z1]])
    face(p, [w.at(u - hw, sill), w.at(u + hw, sill), w.at(u + hw, sill, -t), w.at(u - hw, sill, -t)], [0, 0, 1])
    for (const s of [-1, 1]) face(p, [w.at(u + s * hw, sill), w.at(u + s * hw, sill, -t), w.at(u + s * hw, sp, -t), w.at(u + s * hw, sp)], [-w.t[0] * s, -w.t[1] * s, 0])
    for (let i = 0; i < n; i++) face(p, [w.at(O[i][0], O[i][1]), w.at(O[i + 1][0], O[i + 1][1]), w.at(O[i + 1][0], O[i + 1][1], -t), w.at(O[i][0], O[i][1], -t)], [0, 0, -1])
  }
  /** The floor and the ceiling of an open stage. */
  const decks = (p: Part, x: number, y: number, r: number, z0: number, z1: number) => { p.cap(up(ngon(x, y, r), z0), true); p.cap(up(ngon(x, y, r), z1), false) }

  // ================================================================ tower
  const lowR = rectRing(TX0, TY0, TX1, TY1), upR = rectRing(TX0 + 0.15, TY0 + 0.15, TX1 - 0.15, TY1 - 0.15)
  brick.loft([up(lowR, 0), up(lowR, 23.2)])
  brick.loft([up(upR, GAL), up(upR, TOP)])
  const LO = wallsOf(lowR), UP = wallsOf(upR) // S, E, N, W
  const mid = (w: Wall) => (Math.abs(w.t[0]) > 0.5 ? w.ux(TX) : w.uy(TY))
  if (D) course(tile, lowR, STR, 0.32, 0.16); else for (const w of LO) if (w !== LO[1]) w.rect(tile, 0, w.L, STR - 0.16, STR + 0.16, 0.05)
  // The gallery on its table of little arches.
  profile(brick, lowR, [[23.05, D ? 0.3 : 0.05], [23.1, 0.5], [23.6, 0.55]])
  profile(brick, lowR, D ? [[23.6, 0.55], [23.65, 0.72], [23.85, 0.75], [23.95, 0.95], [24.1, 0.95], [GAL, 0.8]] : [[23.6, 0.55], [23.7, 0.8], [GAL, 0.95]])
  { const o = D ? 0.8 : 0.95, a = rectRing(TX0 - o, TY0 - o, TX1 + o, TY1 + o); tile.cap(up(a, GAL), true) }
  for (const w of LO) {
    const n = 9, st = (w.L + 0.7) / n
    for (let i = 0; i < n; i++) {
      const u = -0.35 + (i + 0.5) * st
      if (!D) { w.rect(tile, u - st * 0.3, u + st * 0.3, 22.25, 22.95, 0.05); continue }
      // Arch: brick webs between the openings, standing on stone corbels.
      const r = st * 0.36, O = arc(u, 22.45, r, 180, 0, 6)
      w.poly(tile, [[u - r, 22.12], [u + r, 22.12], ...arc(u, 22.45, r, 0, 180, 6)], 0.03)
      for (let k = 0; k < 6; k++) { w.poly(brick, [O[k], O[k + 1], [O[k + 1][0], 23.1], [O[k][0], 23.1]], 0.42); if (i === 0 || i === n - 1) face(brick, [w.at(O[k][0], O[k][1]), w.at(O[k + 1][0], O[k + 1][1]), w.at(O[k + 1][0], 23.1), w.at(O[k][0], 23.1)], [-w.n[0], -w.n[1], 0]); face(brick, [w.at(O[k][0], O[k][1], 0.42), w.at(O[k + 1][0], O[k + 1][1], 0.42), w.at(O[k + 1][0], O[k + 1][1], 0), w.at(O[k][0], O[k][1], 0)], [0, 0, -1]) }
    }
    if (D) for (let i = 0; i <= n; i++) {
      const u = -0.35 + i * st, h = st * 0.14
      const b = (...q: [number, number, number, number, number, number]) => (i % n ? w.box(brick, ...q) : free(w, brick, ...q)) // the end ones pass the corner
      b(u - h, u + h, 22.35, 23.1, 0, 0.42); b(u - h - 0.06, u + h + 0.06, 22.12, 22.35, 0, 0.46); b(u - h, u + h, 21.75, 22.12, 0, 0.24)
    }
    if (D) for (let i = 0; i <= 10; i++) { // the iron rail on the gallery
      const a = w.at(-0.6 + (i * (w.L + 1.2)) / 10, 0, 0.62); turned(tile, a[0], a[1], [[GAL, 0.04], [GAL + 0.95, 0.04]], 4)
      if (i < 10) free(w, tile, -0.6 + (i * (w.L + 1.2)) / 10, -0.6 + ((i + 1) * (w.L + 1.2)) / 10, GAL + 0.88, GAL + 0.95, 0.59, 0.65)
    }
  }
  // Upper stage, alike on all four sides.
  UP.forEach((w, side) => {
    const c = mid(w)
    for (const s of [-1, 1]) {
      // Belfry openings with railings.
      const b = c + s * 2.15
      w.poly(tile, arched(b, 0.95, 31.6, 34.85, D ? 8 : 3), 0.05); hood(w, b, 1.6, 35.55, 1.05)
      if (D) {
        const O = arc(b, 34.85, 1.22, 0, 180, 8), I = arc(b, 34.85, 0.95, 0, 180, 8)
        for (let k = 0; k < 8; k++) w.poly(brick, [O[k], O[k + 1], I[k + 1], I[k]], 0.15)
        w.box(tile, b - 0.95, b + 0.95, 32.7, 32.8, 0.05, 0.2); for (let k = 0; k < 6; k++) w.rect(stone, b - 0.8 + k * 0.32 - 0.035, b - 0.8 + k * 0.32 + 0.035, 31.65, 32.7, 0.1)
      }
      // Blind twin lights with a small round pane in each head.
      for (const e of [-1, 1]) {
        const x = b + e * 0.55
        if (D) { w.poly(tile, arched(x, 0.42, 25.1, 27.95, 6), 0.03); w.poly(brick, arched(x + 0.06, 0.34, 25.16, 27.95, 6), 0.06) }
        w.poly(D ? win : tile, D ? arc(x, 27.95, 0.3, 0, 360, 8).slice(0, 8) : arched(x, 0.36, 25.4, 27.95, 2), D ? 0.09 : 0.05)
      }
      hood(w, b, 1.6, 28.45, 0.95)
      // Small windows beside the clock.
      const m = c + s * 2.95
      w.poly(tile, arched(m, 0.42, 39.35, 40.6, D ? 6 : 2), 0.05); if (D) hood(w, m, 0.78, 41.05, 0.55)
    }
    // The clock: a dark plate, a gilt ring of numerals, a pale blue face.
    const z = 40.7, n = D ? 24 : 8, disc = (r: number) => arc(c, z, r, 0, 360, n).slice(0, n)
    w.rect(tile, c - 1.45, c + 1.45, z - 1.45, z + 1.45, D ? 0.06 : 0.05)
    if (D) {
      const O = arc(c, z, 1.38, 0, 360, n), I = arc(c, z, 1.28, 0, 360, n), J = arc(c, z, 0.97, 0, 360, n), H = arc(c, z, 0.88, 0, 360, n)
      for (let k = 0; k < n; k++) { w.poly(gilt, [O[k], O[k + 1], I[k + 1], I[k]], 0.12); w.poly(gilt, [J[k], J[k + 1], H[k + 1], H[k]], 0.12) }
      for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6, C = Math.cos(a), S = Math.sin(a), t = 0.07; w.poly(gilt, [[c + C * 1.0 - S * t, z + S * 1.0 + C * t], [c + C * 1.0 + S * t, z + S * 1.0 - C * t], [c + C * 1.27 + S * t, z + S * 1.27 - C * t], [c + C * 1.27 - S * t, z + S * 1.27 + C * t]], 0.12) }
      w.poly(copper, disc(0.88), 0.09)
      w.poly(tile, [[c - 0.05, z - 0.1], [c + 0.05, z - 0.1], [c + 0.04, z + 0.78], [c - 0.04, z + 0.78]], 0.15); w.poly(tile, [[c, z + 0.06], [c, z - 0.06], [c + 0.56, z - 0.36], [c + 0.52, z - 0.28]], 0.15)
      for (const a of [-1, 1]) for (const b of [-1, 1]) w.poly(gilt, arc(c + a * 1.22, z + b * 1.22, 0.14, 0, 360, 6).slice(0, 6), 0.12)
    } else { w.poly(gilt, disc(1.32), 0.1); w.poly(copper, disc(0.98), 0.15) }
    if (D) { w.box(brick, 0, w.L, 31.15, 31.4, 0, 0.12); w.box(brick, -0.05, w.L + 0.05, TOP - 0.35, TOP, 0, 0.2) }
    if (side === 3 && D) { w.box(brick, c - 0.8, c + 0.8, 29.75, 30.35, 0, 0.16); w.solid(tile, arc(c, 30.75, 0.45, 180, 360, 5), 0, 0.14) } // the tablet on the west side
  })
  // Lower windows: two on the south and north, a pair under one hood on the west.
  for (const w of [LO[0], LO[2]]) for (const s of [-1, 1]) {
    const c = mid(w) + s * 2.1
    if (w === LO[0] && s > 0 && !D) continue
    w.poly(tile, arched(c, 0.52, 17.15, 19.1, D ? 8 : 2), 0.05); hood(w, c, 1.0, 19.7, 0.75)
  }
  {
    const w = LO[3], c = w.uy(2.65)
    for (const s of [-1, 1]) w.poly(win, arched(c + s * 0.92, 0.42, 17.15, 19.1, D ? 8 : 2), 0.05)
    hood(w, c, 1.85, 19.7, 1.0)
    // Two tall lancets, and the sandstone monument with its niche below them.
    for (const s of [-1, 1]) { w.poly(win, arched(c + s * 0.68, 0.32, 6.2, 11.1, D ? 8 : 4), 0.05); if (D) for (let z = 7.1; z < 11; z += 0.95) w.rect(tile, c + s * 0.68 - 0.32, c + s * 0.68 + 0.32, z - 0.03, z + 0.03, 0.08) }
    hood(w, c, 1.35, 11.8, 0.8)
    if (D) {
      w.box(stone, c - 1.95, c + 1.95, 2.2, 2.45, 0, 0.5); w.box(stone, c - 0.85, c + 0.85, 2.45, 4.2, 0, 0.25); w.poly(tile, arched(c, 0.5, 2.6, 3.55, 6), 0.28)
      turned(stone, w.at(c, 0, 0.42)[0], w.at(c, 0, 0.42)[1], [[2.45, 0.24], [3.2, 0.2], [3.55, 0.24], [3.65, 0.1], [3.8, 0.13], [3.95, 0]], 6)
      w.solid(stone, [[c - 0.95, 4.2], [c + 0.95, 4.2], [c, 4.75]], 0, 0.35); w.solid(stone, [[c - 0.14, 4.7], [c + 0.14, 4.7], [c, 6.0]], 0, 0.2)
      for (const s of [-1, 1]) { w.solid(stone, [[c + s * 0.85, 2.45], [c + s * 1.3, 2.45], [c + s * 1.2, 2.9], [c + s * 0.85, 3.6]], 0, 0.22); const p = w.at(c + s * 1.65, 0, 0.25); turned(stone, p[0], p[1], [[2.45, 0.2], [2.9, 0.16], [3.05, 0.26], [3.3, 0.22], [3.5, 0]], 6) }
    } else w.poly(stone, [[c - 1.5, 2.3], [c + 1.5, 2.3], [c + 0.9, 3.4], [c + 0.9, 4.2], [c, 4.9], [c - 0.9, 4.2], [c - 0.9, 3.4]], 0.05)
  }
  if (D) { LO[0].poly(tile, arched(LO[0].ux(-20.7), 0.2, 3.6, 4.6, 4), 0.05); LO[0].poly(tile, arched(LO[0].ux(-16.0), 0.5, 0, 1.9, 6), 0.05); LO[0].box(stone, LO[0].ux(-16.7), LO[0].ux(-15.4), 2.75, 2.95, 0, 0.2) }
  // The stepped buttresses, two to a side, under curved copper.
  const LIP: XY[] = D ? [[0, 14.85], [0.35, 14.78], [0.7, 14.45], [0.95, 13.95], [1.1, 13.4]] : [[0, 14.85], [0.7, 14.45], [1.1, 13.4]]
  const LIP2: XY[] = D ? [[1.0, 13.0], [1.45, 12.85], [1.9, 12.4], [2.25, 11.8], [2.45, 11.1]] : [[1.0, 13.0], [1.9, 12.4], [2.45, 11.1]]
  function big(w: Wall, a: number, b: number, passage: boolean) {
    const P = (u: number, d: number, z: number) => w.at(u, z, d), out = w.out
    face(brick, [P(a, 2.85, 0), P(b, 2.85, 0), P(b, 2.4, 11.15), P(a, 2.4, 11.15)], out)
    face(brick, [P(a, 1.0, 12.9), P(b, 1.0, 12.9), P(b, 1.0, 13.45), P(a, 1.0, 13.45)], out)
    for (const [L, g] of [[LIP, D ? 0.08 : 0.03], [LIP2, D ? 0.08 : 0.03]] as [XY[], number][]) {
      for (let k = 0; k < L.length - 1; k++) {
        const [d0, z0] = L[k], [d1, z1] = L[k + 1]
        face(copper, [P(a - g, d0, z0), P(b + g, d0, z0), P(b + g, d1, z1), P(a - g, d1, z1)], [out[0] * (z0 - z1), out[1] * (z0 - z1), d1 - d0])
      }
      if (D) for (const [u, q] of [[a, -g], [b, g]]) for (let k = 0; k < L.length - 1; k++) { const [d0, z0] = L[k], [d1, z1] = L[k + 1]; face(copper, [P(u, d0, z0), P(u + q, d0, z0), P(u + q, d1, z1), P(u, d1, z1)], [out[0] * (z1 - z0), out[1] * (z1 - z0), d0 - d1]) } // the overhang from below
      const [de, ze] = L[L.length - 1]
      if (D) { w.box(copper, a - g, b + g, ze - 0.12, ze + 0.02, de - 0.1, de + 0.1); for (let u = a + 0.35; u < b - 0.1; u += 0.4) for (let k = 0; k < L.length - 1; k++) { const [d0, z0] = L[k], [d1, z1] = L[k + 1]; face(copper, [P(u, d0, z0 + 0.06), P(u + 0.05, d0, z0 + 0.06), P(u + 0.05, d1 + 0.03, z1 + 0.05), P(u, d1 + 0.03, z1 + 0.05)], [out[0] * (z0 - z1), out[1] * (z0 - z1), d1 - d0]) } }
    }
    for (const [u, s] of [[a, -1], [b, 1]]) {
      const n: V3 = [w.t[0] * s, w.t[1] * s, 0], A = LIP.map(([d, z]) => P(u, Math.min(d, 1), z)), B = LIP2.map(([d, z]) => P(u, Math.min(d, 2.41), z))
      face(brick, [P(u, 0, 0), P(u, 1.0, 0), P(u, 1.0, 13.4), ...[...A].reverse()], n)
      face(brick, [P(u, 1.0, 0), P(u, 2.85, 0), P(u, 2.4, 11.15), ...[...B].reverse()], n)
      if (passage) { const f = (d: number, z: number): V3 => { const p = P(u, d, z); return [p[0] + n[0] * 0.05, p[1] + n[1] * 0.05, p[2]] }; face(tile, [f(0.55, 0), f(1.95, 0), ...arc(1.25, 1.75, 0.7, 0, 180, D ? 6 : 3).map(([d, z]) => f(d, z))], n) }
    }
    if (D) for (const u of [a + 0.25, b - 0.25]) { w.box(tile, u - 0.14, u + 0.14, 14.8, 15.65, 0, 0.3); w.box(tile, u - 0.12, u + 0.12, 15.65, 15.95, 0, 0.16) }
  }
  const S = LO[0], N = LO[2], W = LO[3]
  big(S, S.ux(-24.6), S.ux(-22.3), false); big(S, S.ux(-18.95), S.ux(-16.7), false)
  big(N, N.ux(-22.3), N.ux(-24.6), false); big(N, N.ux(-16.7), N.ux(-18.95), false)
  big(W, W.uy(6.05), W.uy(3.75), true); big(W, W.uy(-1.85), W.uy(-4.15), true)

  // The octagonal stair turret at the south-east corner.
  {
    const x = -14.8, y = -4.9
    brick.loft([up(ngon(x, y, 1.25), 0), up(ngon(x, y, 1.25), 25.0)])
    profile(brick, ngon(x, y, 1.25), D ? [[24.9, 0], [25.0, 0.1], [25.2, 0.1], [25.3, 0.02], [26.4, 0.02]] : [[25.0, 0.04], [26.4, 0.04]])
    if (D) { course(tile, ngon(x, y, 1.25), STR, 0.3, 0.12); wallsOf(ngon(x, y, 1.27)).forEach((w, i) => { if (i % 2 === 0) w.rect(tile, 0.3, w.L - 0.3, 25.55, 26.1, 0.03) }) }
    turned(tile, x, y, [[26.4, 1.28], [26.5, 1.62], [26.6, 1.62]], 8)
    turned(copper, x, y, D ? [[26.55, 1.68], [26.8, 1.42], [27.2, 1.22], [27.7, 1.22], [28.3, 1.1], [28.9, 0.72], [29.3, 0.5], [29.5, 0.62], [29.62, 0.62], [29.65, 0.4], [29.7, 0.12]] : [[26.55, 1.68], [27.2, 1.22], [28.2, 1.14], [29.4, 0.48], [29.6, 0.5]], 8)
    for (const w of wallsOf(ngon(x, y, 0.46))) openFace(copper, w, 29.6, 30.75, 0.1, 29.75, 30.6, 0.1)
    if (D) decks(copper, x, y, 0.46, 29.7, 30.72); else copper.cap(up(ngon(x, y, 0.5), 29.6), true)
    turned(copper, x, y, D ? [[30.7, 0.46], [30.75, 0.75], [30.85, 0.74], [31.1, 0.5], [31.5, 0.42], [31.9, 0.12], [32.1, 0.1], [32.2, 0.22], [32.4, 0.22], [32.6, 0]] : [[30.7, 0.46], [30.8, 0.75], [31.4, 0.45], [32.6, 0]], 8)
  }

  // ---------------------------------------------------------------- the spire
  {
    const r = rectRing(TX0 - 0.35, TY0 - 0.35, TX1 + 0.35, TY1 + 0.35), O = ngon(TX, TY, 4.42)
    // Skirt from the square eaves up to the octagon.
    tile.loft([up(upR, TOP - 0.05), up(r, TOP + 0.05), up(r, TOP + 0.22)])
    const e = up(r, TOP + 0.22), o = up(O, 43.75)
    // O starts at the south-east end of the south side: two octagon corners belong to each square side.
    for (let k = 0; k < 4; k++) {
      const a = e[k], b = e[(k + 1) % 4], p = o[(2 * k + 7) % 8], q = o[(2 * k) % 8], q2 = o[(2 * k + 1) % 8]
      const w = new Wall([a[0], a[1]], [b[0], b[1]])
      face(copper, [a, b, q, p], [w.n[0], w.n[1], 1]); face(copper, [b, q2, q], [Math.sign(b[0] - TX), Math.sign(b[1] - TY), 1])
    }
    const T = (p: XY[], n = 8) => turned(copper, TX, TY, p, n)
    T(D ? [[43.7, 4.42], [43.9, 4.45], [44.15, 4.75], [44.6, 5.02], [45.2, 5.08], [45.7, 5.0], [46.3, 4.6], [47.0, 4.2], [47.3, 4.15], [47.5, 4.3], [47.75, 4.75], [48.1, 4.85], [48.2, 4.7], [48.25, 3.85], [50.6, 3.85], [50.75, 4.1], [50.9, 4.18], [51.3, 3.8], [53.0, 3.75], [53.15, 4.05], [53.4, 4.15], [53.55, 3.95], [53.6, 3.1]]
      : [[43.7, 4.42], [44.2, 4.85], [45.2, 5.08], [46.2, 4.6], [47.2, 4.15], [47.8, 4.8], [48.2, 4.8], [49.2, 4.6], [49.2, 3.85], [50.6, 3.85], [50.9, 4.18], [51.3, 3.8], [53.0, 3.75], [53.4, 4.15], [53.6, 3.1]])
    T(D ? [[58.05, 3.1], [58.15, 3.4], [58.35, 3.45], [58.5, 3.72], [58.65, 3.75], [59.2, 3.15], [59.45, 3.1], [59.7, 3.4], [60.1, 3.6], [60.6, 3.58], [61.1, 3.35], [61.7, 2.98], [61.9, 2.95], [62.05, 3.2], [62.3, 3.25], [62.4, 3.1], [62.45, 1.7]]
      : [[58.05, 3.1], [58.5, 3.75], [59.3, 3.1], [60.2, 3.6], [61.0, 3.4], [61.8, 2.95], [62.3, 3.2], [62.45, 1.7]])
    T(D ? [[62.45, 1.7], [64.0, 1.7], [64.05, 3.05], [64.15, 3.22], [64.35, 3.22], [64.5, 3.1], [65.1, 2.55], [65.3, 2.5], [65.4, 2.0]] : [[62.45, 1.7], [64.0, 1.7], [64.15, 3.22], [64.4, 3.15], [65.2, 2.5], [65.4, 2.0]])
    T(D ? [[69.1, 2.0], [69.2, 2.2], [69.5, 2.45], [69.65, 2.48], [70.0, 2.2], [70.6, 2.05], [71.1, 1.75], [71.3, 1.5], [71.4, 1.62], [71.6, 1.62], [71.65, 1.25]] : [[69.1, 2.0], [69.6, 2.48], [70.5, 2.08], [71.2, 1.55], [71.6, 1.6], [71.65, 1.25]])
    T(D ? [[73.5, 1.22], [73.6, 1.6], [73.75, 1.82], [73.85, 1.82], [74.2, 1.5], [74.9, 1.4], [75.5, 1.05], [75.85, 0.72], [75.95, 0.42]] : [[73.5, 1.22], [73.8, 1.82], [74.4, 1.48], [75.2, 1.3], [75.95, 0.5]])
    T(D ? [[75.95, 0.42], [76.95, 0.42], [77.0, 0.6], [77.1, 0.78], [77.2, 0.74], [77.7, 0.45], [82.3, 0.07], [82.4, 0.14], [82.6, 0.14], [82.7, 0.06]] : [[75.95, 0.5], [76.95, 0.5], [77.1, 0.78], [77.8, 0.44], [82.7, 0.06]], D ? 8 : 6)
    // Open arcades of the two bell stages and the lanterns.
    decks(copper, TX, TY, 3.1, 53.6, 58.05); decks(copper, TX, TY, 2, 65.4, 69.1); if (D) decks(copper, TX, TY, 1.25, 71.65, 73.5)
    for (const w of wallsOf(ngon(TX, TY, 3.1))) {
      openFace(copper, w, 53.6, 58.05, 0.52, 54.7, 57.35, 0.35)
      if (!D) continue
      for (const s of [-1, 1]) for (const [a, b] of [[0.72, 0.98]]) { w.box(copper, w.L / 2 + (s < 0 ? -b : a), w.L / 2 + (s < 0 ? -a : b), 54.75, 57.6, 0, 0.12) }
      w.box(copper, w.L / 2 - 0.75, w.L / 2 + 0.75, 54.45, 54.65, 0, 0.15); w.box(copper, w.L / 2 - 0.13, w.L / 2 + 0.13, 57.3, 57.75, 0, 0.18)
    }
    for (const w of wallsOf(ngon(TX, TY, 2.0))) openFace(copper, w, 65.4, 69.1, 0.36, 66.3, 68.6, 0.25)
    for (const w of wallsOf(ngon(TX, TY, 1.25))) { openFace(copper, w, 71.65, 73.5, 0.27, 71.85, 73.3, 0.15) }
    const C = (rr: number, k: number): XY => { const a = ((k + 0.5) * Math.PI) / 4 - Math.PI / 2; return [TX + rr * Math.cos(a), TY + rr * Math.sin(a)] }
    for (let k = 0; k < 8; k++) {
      // Obelisks on the corners, the ring of balls, the scrolls higher up.
      const [x, y] = C(3.95, k)
      turned(copper, x, y, D ? [[53.5, 0.3], [53.75, 0.3], [53.8, 0.16], [53.95, 0.3], [54.3, 0.3], [54.4, 0.24], [57.9, 0.11], [58.05, 0]] : [[53.5, 0.3], [54.3, 0.27], [58.1, 0]], 4)
      const [bx, by] = C(2.98, k)
      turned(copper, bx, by, D ? [[62.42, 0.1], [62.6, 0.36], [62.95, 0.52], [63.3, 0.54], [63.7, 0.42], [64.0, 0.1]] : [[62.42, 0.25], [63.25, 0.54], [64.1, 0.25]], D ? 8 : 5, D)
      if (!D) continue
      const [px, py] = C(4.02, k); prism(copper, ngon(px, py, 0.3, 4), 51.2, 53.2) // pedestals under the obelisks
      const [vx, vy] = C(4.98, k); prism(copper, ngon(vx, vy, 0.2, 4), 48.2, 49.3)
      const w = new Wall([TX, TY], C(1, k)), P: XY[] = [[2.1, 65.5], [2.9, 65.3], [3.0, 65.9], [2.78, 66.4], [2.45, 66.7], [2.5, 67.3], [2.72, 67.7], [2.6, 68.1], [2.35, 68.2], [2.1, 68.9]]
      // A flat scroll standing on edge: drawn as three convex blocks.
      for (const Q of [[P[0], P[1], P[2], P[3], P[4]], [P[0], P[4], P[5], P[9]], [P[5], P[6], P[7], P[8]]]) w.solid(copper, Q, -0.12, 0.12), face(copper, Q.map(([u, z]) => w.at(u, z, -0.12)), [-w.n[0], -w.n[1], 0])
    }
    if (D) for (const [i, w] of wallsOf(ngon(TX, TY, 4.75)).entries()) { // the balustrade
      free(w, copper, 0, w.L, 49.1, 49.28, -0.12, 0.08); face(copper, [w.at(0, 48.25, -0.1), w.at(w.L, 48.25, -0.1), w.at(w.L, 48.4, -0.1), w.at(0, 48.4, -0.1)], w.out)
      for (let k = 1; k < 9; k++) free(w, copper, (w.L * k) / 9 - 0.09, (w.L * k) / 9 + 0.09, 48.2, 49.1, -0.12, 0)
      const d = new Wall(ngon(TX, TY, 3.85)[i], ngon(TX, TY, 3.85)[(i + 1) % 8]) // oval lights in the drum, panels above
      d.poly(copper, arc(d.L / 2, 49.95, 0.46, 0, 360, 8).slice(0, 8), 0.08); d.poly(tile, arc(d.L / 2, 49.95, 0.3, 0, 360, 8).slice(0, 8), 0.12)
      const g = new Wall(ngon(TX, TY, 3.78)[i], ngon(TX, TY, 3.78)[(i + 1) % 8]); g.box(copper, g.L / 2 - 0.85, g.L / 2 + 0.85, 51.7, 52.6, 0, 0.16); g.rect(tile, g.L / 2 - 0.6, g.L / 2 + 0.6, 51.95, 52.35, 0.19)
    }
    // Lucarnes on the bulges, on the four sides that face the walls.
    for (const [ap, z, h, k] of [[4.9, 44.9, 0.55, 1.35], [3.45, 60.2, 0.42, 1.05]]) wallsOf(ngon(TX, TY, ap)).forEach((w) => {
      if (Math.abs(w.n[0]) > 0.1 && Math.abs(w.n[1]) > 0.1) return
      const u = w.L / 2
      if (D) {
        w.box(copper, u - h, u + h, z, z + k, -0.6, 0.4); w.solid(copper, [[u - h - 0.2, z + k], [u + h + 0.2, z + k], [u, z + k + 0.45]], -0.7, 0.5)
        for (const s of [-1, 1]) w.poly(tile, arched(u + s * h * 0.45, h * 0.28, z + 0.25, z + k * 0.66, 4), 0.43)
        w.solid(copper, [[u - h * 0.8, z], [u, z - 0.45], [u + h * 0.8, z]], -0.2, 0.35)
      } else { w.box(copper, u - h, u + h, z, z + k, -0.5, 0.4); w.rect(tile, u - h * 0.65, u + h * 0.65, z + 0.25, z + k * 0.8, 0.44) }
    })
    // Gilt ball, wrought iron and the vane.
    turned(gilt, TX, TY, D ? [[82.6, 0.05], [82.75, 0.28], [83.1, 0.42], [83.4, 0.44], [83.7, 0.36], [83.95, 0.05]] : [[82.6, 0.1], [83.3, 0.46], [84.0, 0.1]], D ? 10 : 6, D)
    turned(tile, TX, TY, [[83.9, 0.07], [89.9, 0.05], [90, 0]], 4)
    const v = new Wall([TX, TY], [TX + 0.8, TY - 0.6]), flat = (p: Part, pts: XY[]) => { v.poly(p, pts, 0.03); face(p, pts.map(([u, z]) => v.at(u, z, -0.03)), [-v.n[0], -v.n[1], 0]) }
    flat(copper, [[-0.35, 86.8], [0.75, 87.1], [0.75, 87.85], [0, 87.75]])
    if (D) { for (const s of [-1, 1]) { flat(tile, [[s * 0.08, 84.75], [s * 0.65, 85.05], [s * 0.65, 85.15], [s * 0.08, 85.45]]); flat(tile, [[s * 0.05, 89.3], [s * 0.3, 89.3], [s * 0.3, 89.4], [s * 0.05, 89.4]]) } turned(copper, TX, TY, [[88.15, 0.05], [88.35, 0.2], [88.55, 0.05]], 6) }
  }

  // ================================================================ nave
  const nS = new Wall([TX1, -NW], [XE, -NW]), nN = new Wall([XE, NW], [TX1, NW]), east = new Wall([XE, -5.25], [XE, 5.25])
  const CL = [-10.4, -4.55, 1.2, 7.0, 12.8, 18.6]
  for (const w of [nS, nN]) {
    const s = w === nS ? -1 : 1
    w.rect(brick, 0, w.L, AT - 0.6, EA)
    if (D) { w.box(brick, 0, w.L, EA - 0.7, EA - 0.4, 0, 0.12); w.box(stone, 0, w.L, EA - 0.3, EA - 0.15, 0, 0.2); w.rect(stone, 0, w.L, AT - 0.02, AT + 0.13, 0.05) } else w.rect(stone, 0, w.L, EA - 0.35, EA - 0.12, 0.05)
    for (const x of CL) church(w, w.ux(x), 0.68, 12.35, 15.0, 0.85)
    if (D) for (const x of [-1.6, 9.9]) w.box(tile, w.ux(x) - 0.06, w.ux(x) + 0.06, AT, EA - 0.1, 0, 0.17)
    const ye = s * (NW + ALL), x1 = XE - 0.4
    face(tile, [[TX1, ye, EA], [x1, ye, EA], [x1, 0, RI], [TX1, 0, RI]], [0, s, 1])
    face(tile, [[TX1, ye, EA], [x1, ye, EA], [x1, ye, EA - 0.16], [TX1, ye, EA - 0.16]], [0, s, 0])
    if (D) face(tile, [[TX1, ye, EA - 0.16], [x1, ye, EA - 0.16], [x1, s * NW, EA - 0.16], [TX1, s * NW, EA - 0.16]], [0, 0, -1])
    // The ends of the eaves: beside the east gable, and on the south beside the tower, which is narrower than the nave there.
    const zy = (y: number) => EA + ((NW + ALL - y) * (RI - EA)) / (NW + ALL)
    face(brick, [[x1, ye, EA - 0.16], [x1, s * 4.1, EA - 0.16], [x1, s * 4.1, zy(4.1)], [x1, ye, EA]], [1, 0, 0])
    if (s < 0) { face(brick, [[TX1, ye, EA - 0.16], [TX1, TY0, EA - 0.16], [TX1, TY0, zy(-TY0)], [TX1, ye, EA]], [-1, 0, 0]); face(brick, [[TX1, -NW, AT - 0.6], [TX1, TY0, AT - 0.6], [TX1, TY0, EA - 0.16], [TX1, -NW, EA - 0.16]], [-1, 0, 0]) }
    // Little hipped vents on the slope.
    for (const x of D ? [-10.3, -6.6, 1.2, 4.7, 12.0, 15.5] : []) {
      const y = s * 3.5, zr = RI - ((RI - EA) * 3.5) / (NW + ALL), r = rectRing(x - 0.3, y - 0.35, x + 0.3, y + 0.35)
      prism(brick, r, zr - 0.5, zr + 0.75, null); tile.loft([up(rectRing(x - 0.42, y - 0.47, x + 0.42, y + 0.47), zr + 0.7), up(rectRing(x - 0.03, y - 0.03, x + 0.03, y + 0.03), zr + 1.7)])
      const f = new Wall(s < 0 ? [x - 0.3, y - 0.35] : [x + 0.3, y + 0.35], s < 0 ? [x + 0.3, y - 0.35] : [x - 0.3, y + 0.35]); f.rect(win, 0.12, 0.48, zr + 0.2, zr + 0.6, 0.03)
    }
  }
  if (D) { const c = [0.16, 0, -0.16]; for (let k = 0; k < 2; k++) face(tile, [[TX1, c[k], RI - 0.08 + (k ? 0.2 : 0)], [XE - 0.4, c[k], RI - 0.08 + (k ? 0.2 : 0)], [XE - 0.4, c[k + 1], RI - 0.08 + (k ? 0 : 0.2)], [TX1, c[k + 1], RI - 0.08 + (k ? 0 : 0.2)]], [0, k ? -1 : 1, 1]) }
  // The turret on the ridge.
  {
    const x = 15.5
    turned(brick, x, 0, [[20.4, 1.2], [22.65, 1.2]], 8)
    for (const w of wallsOf(ngon(x, 0, 1.2))) openFace(copper, w, 22.6, 24.35, 0.24, 22.95, 24.0, 0.15)
    if (D) decks(copper, x, 0, 1.2, 22.65, 24.3)
    turned(copper, x, 0, [[22.55, 1.2], [22.62, 1.32], [22.72, 1.2]], 8)
    turned(copper, x, 0, D ? [[24.3, 1.2], [24.4, 1.5], [24.5, 1.7], [24.6, 1.68], [24.85, 1.36], [25.3, 1.3], [25.8, 1.3], [26.4, 1.08], [27.0, 0.82], [27.8, 0.66], [28.8, 0.56], [35.4, 0.08], [35.55, 0.08]] : [[24.3, 1.2], [24.5, 1.7], [25.0, 1.32], [25.8, 1.3], [27.0, 0.82], [28.6, 0.57], [35.5, 0.08]], 8)
    turned(gilt, x, 0, [[35.5, 0.06], [35.85, 0.26], [36.2, 0.04]], D ? 8 : 4); turned(tile, x, 0, [[36.1, 0.05], [38.2, 0.03]], 4)
    if (D) { for (const g of [-1, 1]) face(tile, [[x - 0.3, 0, 37.5], [x + 0.3, 0, 37.5], [x + 0.3, 0, 37.6], [x - 0.3, 0, 37.6]], [0, g, 0]) }
  }

  // ---- the great east gable
  {
    const w = east, c = w.L / 2
    w.rect(brick, 0, w.L, 0, 15.75)
    for (const s of [-1, 1]) {
      face(brick, [[XE, s * 5.25, AT - 1], [XE - 0.6, s * 5.25, AT - 1], [XE - 0.6, s * 5.25, 15.75], [XE, s * 5.25, 15.75]], [0, s, 0])
      face(brick, [[XE - 0.6, s * NW, AT - 1], [XE - 0.6, s * 5.25, AT - 1], [XE - 0.6, s * 5.25, 15.75], [XE - 0.6, s * NW, 15.75]], [-1, 0, 0]) // its back, past the nave wall
    }
    const g: XY[] = D
      ? [[15.75, 5.25], [15.8, 4.35], [17.2, 4.3], [17.9, 4.12], [18.45, 3.75], [18.85, 3.25], [19.2, 2.85], [19.7, 2.5], [20.4, 2.32], [21.05, 2.3], [21.05, 2.65], [21.55, 2.75], [21.6, 1.75], [22.1, 1.7], [22.6, 1.52], [23.0, 1.2], [23.2, 0.95], [23.6, 0.9], [23.65, 1.2], [23.95, 1.25], [24.0, 0.7], [24.75, 0.65], [24.8, 0.85], [25.0, 0.85], [25.2, 0.6]]
      : [[15.75, 5.25], [15.75, 4.35], [17.6, 4.25], [18.6, 3.6], [19.6, 2.55], [21.05, 2.3], [21.05, 2.7], [21.55, 2.7], [21.55, 1.75], [22.5, 1.6], [23.2, 0.95], [23.6, 1.2], [23.95, 1.2], [23.95, 0.7], [25.2, 0.7]]
    shaped(w, c, g, 0.6, 0.17)
    for (const s of [-1, 1]) { pin(XE - 0.3, s * 4.85, 15.75, 16.55, 0.24); if (D) turned(stone, XE - 0.3, s * 2.3, [[21.55, 0.12], [21.75, 0.3], [21.95, 0.3], [22.15, 0]], 6) }
    if (D) {
      w.box(stone, c - 2.68, c + 2.68, 21.05, 21.55, 0, 0.14); w.box(stone, c - 2.4, c + 2.4, 20.7, 20.85, 0, 0.1); w.solid(stone, [[c - 0.2, 20.0], [c + 0.2, 20.0], [c + 0.42, 20.5], [c + 0.35, 21.1], [c - 0.35, 21.1], [c - 0.42, 20.5]], 0, 0.28)
      w.box(stone, c - 1.2, c + 1.2, 23.65, 23.95, 0, 0.2)
      w.box(brick, c - 0.45, c + 0.45, 21.55, 23.65, 0, 0.12)
    }
    const line = (u0: number, u1: number, z0: number, z1: number) => (D ? w.box(stone, c + u0, c + u1, z0, z1, 0, 0.08) : w.rect(stone, c + u0, c + u1, z0, z1, 0.05))
    for (const s of [-1, 1]) { const [a, b] = s < 0 ? [-5.3, -2.65] : [2.65, 5.3]; line(a, b, 15.65, 15.85); line(s < 0 ? -2.75 : 2.55, s < 0 ? -2.55 : 2.75, 15.65, 17.3) }
    line(-2.75, 2.75, 17.1, 17.3)
    // Twin attic light under a carved crest.
    w.rect(stone, c - 0.62, c + 0.62, 17.3, 19.05, D ? 0.09 : 0.05); for (const s of [-1, 1]) w.poly(tile, arched(c + s * 0.29, 0.18, 17.45, 18.6, D ? 5 : 2), D ? 0.13 : 0.1)
    w.poly(stone, D ? [[c - 0.72, 19.05], [c + 0.72, 19.05], [c + 0.66, 19.45], [c + 0.3, 19.6], [c, 20.1], [c - 0.3, 19.6], [c - 0.66, 19.45]] : [[c - 0.7, 19.05], [c + 0.7, 19.05], [c, 20.0]], D ? 0.09 : 0.05)
    // The great window, a little south of the middle: three lancets, a storey of carved panels, three more under the tracery.
    const g0 = c - 0.35, top = 16.0, rise = 3.1, z0 = 4.5
    if (D) { w.poly(tile, pointed(g0, 2.12, z0, top + 0.75, 3.75, 8), 0.03); w.poly(brick, pointed(g0, 2.0, z0, top + 0.62, 3.65, 8), 0.06); w.poly(tile, pointed(g0, 1.78, z0, top + 0.34, 3.4, 8), 0.09); w.poly(brick, pointed(g0, 1.7, z0, top + 0.22, 3.3, 8), 0.12) }
    const k = D ? 0.11 : 0
    w.poly(stone, pointed(g0, 1.6, z0, top, rise, D ? 8 : 4), 0.05 + k)
    const lt = (u: number, hw: number, a: number, b: number) => { w.poly(win, pointed(g0 + u, hw, a, b, hw * 1.5, D ? 4 : 2), D ? 0.2 : 0.1) }
    for (const u of [-1, 0, 1]) lt(u, 0.38, z0 + 0.15, 9.3)
    lt(0, 0.4, 11.75, 14.3); lt(-1.02, 0.33, 11.75, 13.1); lt(1.02, 0.33, 11.75, 13.1)
    if (D) {
      // Glass between the tracery's gables, the panels' frames and arms, the shafts.
      for (const s of [-1, 1]) {
        w.poly(win, [[g0 + s * 0.62, 14.35], [g0 + s * 1.12, 13.75], [g0 + s * 1.2, 14.35], [g0 + s * 0.8, 15.1], [g0 + s * 0.5, 15.45]], 0.2)
        w.box(stone, g0 + s * 0.5 - 0.09, g0 + s * 0.5 + 0.09, z0, 13.6, 0.16, 0.3)
        for (const [a, b] of [[9.75, 10.35], [10.55, 11.45]]) { w.rect(tile, g0 + s * 1.02 - 0.36, g0 + s * 1.02 + 0.36, a, b, 0.19); w.box(stone, g0 + s * 1.02 - 0.3, g0 + s * 1.02 + 0.3, a + 0.06, b - 0.06, 0.16, 0.24) }
        w.solid(stone, [[g0 + s * 1.02 - 0.42, 13.15], [g0 + s * 1.02 + 0.42, 13.15], [g0 + s * 1.02, 14.1]], 0.16, 0.26)
      }
      w.poly(win, [[g0 - 0.32, 15.45], [g0 + 0.32, 15.45], [g0, 16.0]], 0.2)
      w.solid(stone, arc(g0, 10.75, 0.46, 0, 360, 10).slice(0, 10), 0.16, 0.3); w.box(stone, g0 - 1.6, g0 + 1.6, 11.5, 11.68, 0.16, 0.3); w.box(stone, g0 - 1.6, g0 + 1.6, 9.42, 9.55, 0.16, 0.26)
      w.solid(stone, [[g0 - 0.5, 14.35], [g0 + 0.5, 14.35], [g0, 15.4]], 0.16, 0.28)
      for (const u of [-1, 0, 1]) for (let z = 5.6; z < 9; z += 0.95) w.rect(tile, g0 + u - 0.38, g0 + u + 0.38, z - 0.03, z + 0.03, 0.24)
      w.box(tile, g0 - 1.9, g0 + 1.9, z0 - 0.35, z0, 0, 0.3)
    }
    // Buttresses at the corners, in two stages.
    for (const s of [-1, 1]) {
      const a = Math.min(c + s * 4.75, c + s * 6.05), b = a + 1.3
      const r = (d: number): XY[] => [w.at(a, 0, -0.9), w.at(a, 0, d), w.at(b, 0, d), w.at(b, 0, -0.9)].map(([x, y]) => [x, y] as XY).reverse()
      const R = r(0.85), R2 = r(0.55), cc = (q: XY[]) => { let t = 0; q.forEach((p, i) => { const n = q[(i + 1) % 4]; t += p[0] * n[1] - n[0] * p[1] }); return t > 0 ? q : [...q].reverse() }
      brick.loft([up(cc(R), 0), up(cc(R), 8.4)]); brick.loft([up(cc(R2), 8.4), up(cc(R2), 13.7)])
      w.poly(tile, [[a - 0.08, 8.35], [b + 0.08, 8.35], [b + 0.08, 8.5], [a - 0.08, 8.5]], 0.95)
      face(tile, [w.at(a - 0.08, 8.5, 0.95), w.at(b + 0.08, 8.5, 0.95), w.at(b + 0.08, 9.2, 0.5), w.at(a - 0.08, 9.2, 0.5)], [1, 0, 1])
      face(tile, [w.at(a - 0.08, 13.65, 0.65), w.at(b + 0.08, 13.65, 0.65), w.at(b + 0.08, 14.6, 0), w.at(a - 0.08, 14.6, 0)], [1, 0, 1])
      for (const e of [a, b]) face(brick, [w.at(e, 13.7, 0.55), w.at(e, 14.5, 0), w.at(e, 13.7, 0)], [0, e === a ? -1 : 1, 0])
      const o = s < 0 ? a : b; face(brick, [w.at(o, 13.7, 0.55), w.at(o, 13.7, -0.9), w.at(o, 14.5, 0)], [0, s, 0])
      face(tile, [w.at(o, 13.7, 0.6), w.at(o, 13.7, -0.9), w.at(c + s * 5.25, 14.5, -0.9), w.at(c + s * 5.25, 14.5, 0)], [0, s, 1])
      face(brick, [w.at(o, 13.7, -0.9), w.at(c + s * 5.25, 13.7, -0.9), w.at(c + s * 5.25, 14.5, -0.9)], [-1, 0, 0])
      face(brick, [w.at(o + s * 0.08, 13.7, 0), w.at(o + s * 0.08, 14.6, 0), w.at(c + s * 5.25, 14.6, 0), w.at(c + s * 5.25, 14.5, 0)], [-1, 0, 0])
      for (const e of [a, b]) face(brick, [w.at(e, 8.4, 0.85), w.at(e, 8.4, 0.55), w.at(e, 9.12, 0.55), w.at(e, 8.66, 0.85)], [0, e === a ? -1 : 1, 0])
    }
    // The gabled stone doorway left of the window.
    const p = c - 3.35
    w.solid(stone, [[p - 0.65, 0], [p + 0.65, 0], [p + 0.65, 2.4], [p, 3.65], [p - 0.65, 2.4]], 0, D ? 0.3 : 0.1)
    w.poly(tile, pointed(p, 0.36, 0.48, 2.35, 0.6), D ? 0.33 : 0.15)
    if (D) { w.box(stone, p - 0.75, p + 0.75, 0, 0.48, 0, 0.8); for (const s of [-1, 1]) w.solid(tile, [[p + s * 0.76, 2.25], [p + s * 0.62, 2.25], [p, 3.55], [p, 3.8]], 0, 0.4) }
  }

  // ================================================================ aisles
  for (const s of [-1, 1]) {
    const mk = (x0: number, y0: number, x1: number, y1: number) => (s < 0 ? new Wall([x0, -y0], [x1, -y1]) : new Wall([x1, y1], [x0, y0]))
    const ye = s * (AW + ALL), L = (AT - AE) / (AW + ALL - NW)
    const side = mk(BX1, AW, XE, AW), wbay = mk(XW, AW, BX0, AW)
    for (const w of [side, wbay]) {
      w.rect(brick, 0, w.L, 0, AE)
      if (D) { w.box(brick, 0, w.L, AE - 0.75, AE - 0.45, 0, 0.12); w.box(brick, 0, w.L, AE - 0.45, AE - 0.15, 0, 0.24); w.box(brick, 0, w.L, 0, 0.7, 0, 0.1) }
    }
    // Lean-to roof.
    face(tile, [[XW, ye, AE], [XE - 0.4, ye, AE], [XE - 0.4, s * NW, AT], [XW, s * NW, AT]], [0, s, 1])
    for (const [a, b] of [[XW, BX0], [BX1, XE - 0.4]]) { face(tile, [[a, ye, AE], [b, ye, AE], [b, ye, AE - 0.16], [a, ye, AE - 0.16]], [0, s, 0]); if (D) face(tile, [[a, ye, AE - 0.16], [b, ye, AE - 0.16], [b, s * AW, AE - 0.16], [a, s * AW, AE - 0.16]], [0, 0, -1]) }
    // The east wall with its sloping coping, a scroll and a ball.
    const g = (y: number) => 7.42 + (AW - Math.abs(y)) * 0.76
    face(brick, [[XE, s * AW, 0], [XE, s * 5.2, 0], [XE, s * 5.2, g(5.2)], [XE, s * AW, g(AW)]], [1, 0, 0])
    face(brick, [[XE - 0.45, s * AW, AE - 1], [XE - 0.45, s * 5, AT - 1], [XE - 0.45, s * 5, g(5)], [XE - 0.45, s * AW, g(AW)]], [-1, 0, 0])
    face(brick, [[XE, s * AW, AE - 0.6], [XE - 0.45, s * AW, AE - 0.6], [XE - 0.45, s * AW, g(AW)], [XE, s * AW, g(AW)]], [0, s, 0])
    const AC = AW + 0.06
    face(stone, [[XE + 0.1, s * AC, g(AC) + 0.02], [XE - 0.55, s * AC, g(AC) + 0.02], [XE - 0.55, s * 5.2, g(5.2) + 0.02], [XE + 0.1, s * 5.2, g(5.2) + 0.02]], [0, s, 1])
    face(stone, [[XE + 0.1, s * AC, g(AC) + 0.02], [XE + 0.1, s * 5.2, g(5.2) + 0.02], [XE + 0.1, s * 5.2, g(5.2) - 0.22], [XE + 0.1, s * AC, g(AC) - 0.22]], [1, 0, 0])
    face(stone, [[XE + 0.1, s * AC, g(AC) + 0.02], [XE - 0.55, s * AC, g(AC) + 0.02], [XE - 0.55, s * AC, g(AC) - 0.22], [XE + 0.1, s * AC, g(AC) - 0.22]], [0, s, 0])
    // The eaves' two ends.
    for (const [x, o] of [[XW, -1], [XE - 0.4, 1]]) face(brick, [[x, ye, AE - 0.16], [x, s * AW, AE - 0.16], [x, s * AW, AE + ALL * L], [x, ye, AE]], [o, 0, 0])
    pin(XE - 0.16, s * (AW - 0.35), g(AW) - 0.1, g(AW) + 0.6, 0.22)
    if (D) { 
      const q: XY[] = [[6.5, 11.4], [6.42, 12.1], [6.2, 12.5], [5.8, 12.75], [5.25, 12.8], [5.25, 11.4]]
      face(brick, q.map(([y, z]) => [XE, s * y, z] as V3), [1, 0, 0]); face(brick, q.map(([y, z]) => [XE - 0.45, s * y, z] as V3), [-1, 0, 0])
      for (let i = 0; i < 4; i++) { const [a, b] = [q[i], q[i + 1]]; face(stone, [[XE + 0.12, s * a[0], a[1]], [XE - 0.55, s * a[0], a[1]], [XE - 0.55, s * b[0], b[1]], [XE + 0.12, s * b[0], b[1]]], [0, s * (b[1] - a[1]), a[0] - b[0]]); face(stone, [[XE + 0.12, s * a[0], a[1]], [XE + 0.12, s * b[0], b[1]], [XE + 0.12, s * (b[0] - 0.05), b[1] - 0.24], [XE + 0.12, s * (a[0] - 0.24), a[1] - 0.05]], [1, 0, 0]) }
    }
    // West end of the aisle against the tower.
    face(brick, [[XW, s * AW, 0], [XW, s * 3, 0], [XW, s * 5, AT], [XW, s * AW, AE + ALL * L]], [-1, 0, 0])
    // Windows and buttresses.
    for (const x of [6.55, 12.6, 18.6]) church(side, side.ux(x), 0.93, 1.55, 6.1, 1.6)
    church(wbay, wbay.ux(-11.7), 0.75, 1.55, 5.4, 1.25)
    for (const x of [9.6, 15.65, 21.75]) buttress(side, side.ux(x), 0.6, 1.15, 5.2, 6.35)
    buttress(wbay, wbay.ux(-14.25), 0.62, 1.1, 5.2, 6.35)
    { const e = mk(XE, AW, XE, 5.25); buttress(e, e.uy(s * 11.05), 0.6, 0.9, 5.2, 6.2) }
    if (D) for (const x of [6.55, 12.6, 18.6]) for (const k of [-0.7, 0.7]) side.poly(tile, arched(side.ux(x) + k, 0.36, 0.05, 0.3, 5), 0.14)
    // Roof lights in the lean-to.
    if (D && s < 0) for (const x of [5.9, 11.6, 16.9]) { const P = (a: number, y: number): V3 => [a, s * y, AT - (y - NW) * L + 0.06]; face(win, [P(x - 0.85, 9.4), P(x + 0.85, 9.4), P(x + 0.85, 7.6), P(x - 0.85, 7.6)], [0, s, 1]) }

    // The octagonal stair turret in the angle of the east front.
    {
      const x = XE + 0.1, y = s * 8.3, o = ngon(x, y, 1.13)
      brick.loft([up(o, 0), up(o, 5.65)])
      if (D) { course(stone, o, 4.92, 0.12, 0.07); profile(stone, o, [[5.62, 0], [5.64, 0.08], [5.78, 0.1], [5.82, 0.03]]); prism(brick, o, 5.8, 6.2, null); profile(stone, o, [[6.12, 0.02], [6.2, 0.14], [6.4, 0.2]]) } else profile(stone, o, [[5.65, 0.05], [6.4, 0.15]])
      wallsOf(o).forEach((w) => {
        if (w.n[0] < -0.5) return
        w.poly(tile, arched(w.L / 2, 0.19, 5.05, 5.38, D ? 5 : 2), 0.05)
        if (D) for (const u of [0.1, w.L - 0.1]) w.rect(stone, u - 0.1, u + 0.1, 5.8, 6.14, 0.05)
      })
      turned(tile, x, y, [[6.36, 1.3], [6.44, 1.45]], 8)
      turned(copper, x, y, D ? [[6.42, 1.5], [6.6, 1.34], [6.95, 1.24], [7.4, 1.12], [7.75, 0.9], [7.98, 0.55], [8.15, 0.27], [8.45, 0.15], [8.78, 0.11], [8.82, 0]] : [[6.42, 1.5], [6.85, 1.27], [7.45, 1.07], [7.92, 0.6], [8.2, 0.22], [8.82, 0.08]], 8)
      // Its red door, seen in the photos on the south one.
      if (s < 0) { const w = wallsOf(o).find((v) => v.n[0] > 0.9)!; w.poly(tile, arched(w.L / 2, 0.45, 0.2, 1.85, D ? 6 : 3), 0.05); w.poly(brick, arched(w.L / 2, 0.38, 0.2, 1.85, D ? 6 : 3), 0.1); if (D) { w.box(stone, w.L / 2 - 0.1, w.L / 2 + 0.1, 2.4, 2.68, 0, 0.12); w.rect(tile, w.L / 2 - 0.1, w.L / 2 + 0.1, 3.2, 3.7, 0.04) } }
    }

    // ================================================== the twin-gabled block
    const W1 = mk(BX0, BY, BX1, BY), eW = s < 0 ? new Wall([BX1, -BY], [BX1, -AW]) : new Wall([BX1, AW], [BX1, BY]), wW = s < 0 ? new Wall([BX0, -AW], [BX0, -BY]) : new Wall([BX0, BY], [BX0, AW])
    for (const w of [W1, eW, wW]) { w.rect(brick, 0, w.L, 0, BE); if (D && w !== W1) { w.box(brick, 0, w.L, BE - 0.75, BE - 0.45, 0, 0.12); w.box(brick, 0, w.L, BE - 0.45, BE - 0.15, 0, 0.24) } if (D) w.box(brick, 0, w.L, 0, 0.7, 0, 0.1) }
    const H = (BX1 - BX0) / 4, y1 = s * (BY - 0.45)
    for (const c of [BX0 + H, BX1 - H]) {
      for (const e of [-1, 1]) {
        const over = (e < 0) === (c < BM) ? ALL : 0
        const zl = BE, zz = over ? zl - 0 : zl
        const xo = c + e * (H + over)
        // Run the slopes in until they meet the aisle roof behind.
        const yAt = (z: number) => (z <= AE ? AW + ALL : z >= AT ? NW : NW + (AT - z) / L)
        face(tile, [[xo, y1, zz], [c, y1, BR], [c, s * AW, BR], [xo, s * Math.max(AW, yAt(zz) - 0.05), zz]], [e, 0, 1])
        // The eave ends stand past the gables.
        if (over) for (const [y, o] of [[y1, s], [s * AW, -s]]) face(brick, [[xo, y, zz - 0.16], [c + e * H, y, zz - 0.16], [c + e * H, y, zz + (over * (BR - zz)) / (H + over)], [xo, y, zz]], [0, o, 0])
        if (over) { face(tile, [[xo, y1, zz], [xo, s * AW, zz], [xo, s * AW, zz - 0.16], [xo, y1, zz - 0.16]], [e, 0, 0]); if (D) face(tile, [[xo, y1, zz - 0.16], [xo, s * AW, zz - 0.16], [c + e * H, s * AW, zz - 0.16], [c + e * H, y1, zz - 0.16]], [0, 0, -1]) }
      }
      const u = W1.ux(c)
      const curvy: XY[] = D
        ? [[BE, H], [9.0, H], [9.05, 2.95], [9.4, 2.62], [9.9, 2.35], [10.6, 2.15], [11.2, 2.08], [11.6, 1.9], [11.9, 1.55], [12.02, 1.15], [12.1, 1.0], [12.5, 1.0], [12.9, 0.92], [13.2, 0.7], [13.42, 0.35]]
        : [[BE, H], [9.0, H], [9.0, 2.9], [10.0, 2.3], [11.3, 2.05], [11.95, 1.4], [12.1, 1.0], [12.7, 0.98], [13.4, 0.35]]
      const straight: XY[] = D ? [[BE, H], [8.6, H], [8.65, H - 0.15], [12.95, 0.62], [13.0, 0.4], [14.1, 0.4]] : [[BE, H], [8.6, H], [8.6, H - 0.15], [12.95, 0.62], [12.95, 0.4], [14.1, 0.4]]
      const inner = s < 0 ? new Wall([BX1, -AW], [BX0, -AW]) : new Wall([BX0, AW], [BX1, AW])
      shaped(W1, u, s < 0 ? curvy : straight, 0.45, 0.15)
      shaped(inner, inner.ux(c), (s < 0 ? curvy : straight).map(([z, h]) => [Math.max(z, AE + 0.02), h] as XY), 0.45, 0.15)
      // The inner gable stands with its back to the nave; turn it to sit inside the block.
      if (s < 0) { pin(c, -(BY - 0.22), 13.35, 14.35, 0.2); pin(c, -(AW + -0.22), 13.35, 14.35, 0.2) } else { pin(c, BY - 0.22, 14.05, 14.35, 0.34, false); pin(c, AW - 0.22, 14.05, 14.35, 0.34, false) }
      church(W1, u, 1.05, 1.5, 6.4, 1.7)
      if (s < 0) {
        W1.rect(stone, u - 0.62, u + 0.62, 8.35, 9.85, D ? 0.06 : 0.05); for (const a of [-1, 1]) for (const b of [0, 1]) W1.rect(win, u + (a < 0 ? -0.5 : 0.06), u + (a < 0 ? -0.06 : 0.5), 8.47 + b * 0.68, 9.05 + b * 0.68, 0.1)
      } else {
        W1.rect(stone, u - 0.72, u + 0.72, 8.1, 9.7, D ? 0.06 : 0.05); for (const a of [-1, 0, 1]) W1.poly(win, arched(u + a * 0.45, 0.15, 8.22, 9.35, D ? 4 : 2), 0.1)
      }
    }
    for (const x of [BX0 + 0.3, BX1 - 0.3, BM]) { pin(x, s * (BY - 0.19), 8.7, 9.9, 0.24, D); if (x !== BM) pin(x, s * (AW - 0.2), BE - 0.1, 9.7, 0.24, D) }
    const ym = s * 15.6
    church(eW, eW.uy(ym), 1.15, 1.6, 6.7, 1.85, true); church(wW, wW.uy(s * 16.6), 1.0, 1.6, 6.6, 1.7, true)
    buttress(eW, eW.uy(s * 18.7), 0.58, 1.05, 5.3, 6.5); if (s < 0) { // south: a small round-headed door beside the downpipe; north: a broad buttress
      eW.poly(tile, arched(eW.uy(-12.45), 0.5, 0.1, 1.75, D ? 6 : 3), D ? 0.13 : 0.05); if (D) { eW.poly(brick, arched(eW.uy(-12.45), 0.42, 0.1, 1.72, 6), 0.16) }
    } else buttress(eW, eW.uy(12.9), 0.85, 0.9, 5.3, 6.3)
    buttress(wW, wW.uy(s * 18.7), 0.58, 1.05, 5.3, 6.5)
    for (const x of [BX0 + 0.6, BM, BX1 - 0.6]) buttress(W1, W1.ux(x), 0.6, 1.3, 5.3, 6.6)
  }
  // The higher stair turret in the north-west angle.
  {
    const x = -10.75, y = 13.0, o = ngon(x, y, 1.3)
    brick.loft([up(o, 0), up(o, 9.3)])
    if (D) profile(stone, o, [[8.6, 0], [8.65, 0.08], [8.85, 0.08], [8.9, 0]])
    profile(stone, o, [[9.3, 0.04], [9.45, 0.16], [9.7, 0.2]])
    turned(copper, x, y, D ? [[9.68, 1.68], [9.9, 1.5], [10.3, 1.4], [10.8, 1.24], [11.2, 0.92], [11.45, 0.55], [11.65, 0.26], [12.0, 0.14], [12.4, 0]] : [[9.68, 1.68], [10.2, 1.42], [10.9, 1.18], [11.4, 0.6], [12.4, 0]], 8)
    if (D) wallsOf(o).forEach((w) => { if (w.n[0] < 0.4 && w.n[1] > -0.4) w.poly(tile, arched(w.L / 2, 0.2, 7.6, 8.05, 5), 0.04) })
  }

  ship('Nikolaj Kunsthal', D ? 'copenhagen-nikolaj-kunsthal.detail' : 'copenhagen-nikolaj-kunsthal', [
    { part: brick, material: finish('nikolaj-brick', 0xa47861) },
    { part: stone, material: PALETTE.stone },
    { part: tile, material: finish('nikolaj-glazed-tile', 0x55635f) },
    { part: copper, material: finish('nikolaj-copper', 0x98c2b1) },
    { part: win, material: PALETTE.window },
    { part: gilt, material: finish('nikolaj-gilt', 0xc79a52) },
  ], { bearing: 343.8, osm: 'way/25822596', height: 90 }, D ? 40000 : 8000, D ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
