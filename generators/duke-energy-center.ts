/**
 * Duke Energy Center (550 South Tryon, 2010, Thompson, Ventulett, Stainback &
 * Associates), Charlotte — original procedural geometry, CC0-1.0.
 * bun generators/duke-energy-center.ts
 *
 * Anchor: the centroid of OSM way/1550692284 (-80.84874, 35.22416). Bearing
 * 50.3°, the azimuth of the tower's faces in OSM, so model x and y run along
 * the faces: -y faces south-west, +x south-east, +y north-east and -x
 * north-west. Coordinates below are OSM vertices rotated into that frame.
 *
 * Massing. The tower is a 48.6 m square (OSM) with chamfered corners. Its
 * crown is a gable laid along the diagonal: the two corners on the ridge
 * (true north and south) rise to 240 m and the other two drop, so every face
 * ends in a single steep slope, and seen across a low corner the crown reads
 * as a V. Inside the screen walls the roof climbs in steps from the low
 * corners to a flat deck, leaving the top open, with a beam spanning the
 * ridge. The 53 m podium sits on the north-west side, its south-west wall in
 * line with the tower's.
 *
 * Heights. y = 0 is the street at the south and west corners (lidar ground,
 * ~1 m above the lowest return in the box).
 * - ridge 240 m: published 786 ft (240 m); lidar 241-242 m above ground_min,
 *   so 240-241 above the street. Measured and published agree.
 * - low corners: lidar, Mecklenburg 2016 (USGS 3DEP NC Phase 4). The west
 *   corner's coping is a flat 188 m above ground_min (187 m), the east
 *   corner's 176 m (175 m). The two are really unequal, by about 12 m; the
 *   OSM parts (min 180) average them. Each face's coping is a straight slope
 *   between those and the ridge, which lidar confirms cell by cell.
 * - inner deck 218.5 m and beam top 239.5 m: lidar (deck reads 219-220 above
 *   ground_min, the beam line 241 along the whole ridge diagonal).
 * - podium roof 53 m, parapet 54.4 m: lidar (53-56 above ground_min across
 *   the roof). OSM tags 60, which is too high.
 *
 * What makes it recognisable, each drawn as plain geometry:
 * - every face is light reflective glass inside a broad pale stone frame
 *   that runs up both edges and along the sloped top;
 * - the corners are recessed slots, full height, between the two faces'
 *   frames (lit orange at night; mid grey-blue glass by day, not a dark
 *   stripe);
 * - the two south faces carry stone sunshades that step out from the low
 *   (east and west) corners, so they make a staircase triangle that widens
 *   downwards (photos from Tryon St and from the south-west);
 * - the V crown with its stepped inner roof and ridge beam;
 * - the podium: a pale stone frame with a solid panelled top band on its
 *   south-west face, glass floors below, a colonnade at the street, and a
 *   planted roof garden on the half next to the tower (NAIP shows the
 *   garden, with mechanical plant on the north-west half; the night photo
 *   shows trees along the roof edge).
 *
 * Facade. The curtain wall is ribbon glass with a pale spandrel every floor
 * (Commons photo from Tryon St), which reads as horizontal banding with no
 * strong verticals. Drawn per STYLE.md as light glass panels three
 * floors (12.6 m) tall between thin pale spandrel bands (two floors
 * shimmered at 80 px). The sunshades are broad
 * stone ledges, one per two floors, thick enough that the shaded part
 * of the face reads paler, as it does in photos. The lobby is two storeys of glass between stone
 * piers under a stone lintel.
 *
 * Estimated: floor height 4.2 m (54 floors), the lobby and podium band
 * heights (read from photos), where the sunshades reach full width (66 m),
 * the garden's outline (NAIP, corrected for lean by eye).
 *
 * Photos: Duke_Energy_Center_Charlotte.jpg (City Dweller 2, CC BY-SA 4.0,
 * Commons; the south-west face, sunshades, lobby and podium);
 * Duke_Energy_Center_2020.jpg (Jt12081988, CC BY-SA 4.0, Commons; from the
 * west, V crown, slot and podium); Duke_Energy_Center_and_The_Westin_Charlotte,
 * _2010.jpg (Justin Cozart, CC BY-SA 2.0, Commons; from the south); Flickr
 * 4356679366 and 3759375083, 4274251424 (James Willamor, CC BY-SA 2.0; crown
 * and beam). USGS NAIP (public domain) for the podium roof. No commercial
 * imagery or 3D tiles were used.
 *
 * SIGN (December 2026 rework; lettered as the exception STYLE.md allows for
 * famous signs, at the owner's request). Duke Energy left in 2021 and took its
 * signs down; the tower is now 550 South Tryon. WELLS FARGO has stood on both
 * sides of the crown beam since June 2025 (Wikipedia, "550 South Tryon"): red
 * slab-serif letters, lit red at night, on a beam floodlit white.
 * - Letterforms: "Wells Fargo Logo (2020).svg" (public domain,
 *   https://commons.wikimedia.org/wiki/File:Wells_Fargo_Logo_(2020).svg),
 *   its two lines set on one, as on the building.
 * - East side, by day: Flickr 55177715380 and 55177709135 (xiquinho, CC BY 4.0,
 *   27 December 2025). North-east, at night: "550 South Tryon on South Tryon St
 *   Late December 2025.jpg" (City Dweller 2, CC BY-SA 4.0, Wikimedia Commons).
 *   No open photo shows the west side; Wikipedia says both carry the words.
 * - Measured in 55177709135, a long and nearly level view, scaled by the 240 m
 *   ridge over the 175 m east corner: letters 46 m long and 4.4 m high, beam
 *   9 m deep. The beam was 4.5 m deep here, too shallow for the sign; it is
 *   deepened downwards to 9.2 m. Its top, the ridge and the outline stay.
 * The spandrels now share the frames' stone, to free a material for the red.
 * The detail model has every spandrel and sunshade instead of every third and
 * second.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { extrudeRings, svgRings } from './clt-duke-energy-plaza'

type XY = [number, number]
/** The crown beam: its half-thickness, underside and top. */
const BEAM = { half: 1.4, z0: 230.3, z1: 239.5 }
/** WELLS FARGO on it: overall length, depth of the letters, and the gap between the words in cap heights. */
const SIGN = { length: 46, depth: 0.6, gap: 0.55 }
/** "Wells Fargo Logo (2020).svg", its two lines of letters; y up. */
const WELLS_FARGO = [
  'm113.38 698.373c0 3.219-1.328 5.093-3.783 5.093-2.456 0-3.783-1.874-3.783-5.093 0-3.238 1.309-5.093 3.783-5.093 2.473 0 3.783 1.855 3.783 5.093m2.983 0c0-3.965-2.819-6.748-6.766-6.748-3.929',
  ' 0-6.766 2.783-6.766 6.748 0 3.947 2.855 6.748 6.766 6.748 3.928 0 6.766-2.801 6.766-6.748m-20.445-.5819c0-.3631.055-.6001.2-.8911h2.165v-3.219c-.709-.292-1.419-.419-2.146-.419-2.62',
  ' 0-3.984 1.873-3.984 5.111s1.364 5.111 3.838 5.111c1.655 0 2.619-.819 3.183-2.237l.2-.509h1.31v3.255c-1.637.782-3.11 1.128-4.82 1.128-4.002 0-6.693-2.674-6.693-6.766',
  ' 0-4.111 2.619-6.73 6.693-6.73 1.618 0 3.292.455 5.092 1.346v5.675h-4.838c-.145-.291-.2-.51-.2-.8549m-11.059 3.31c0 1.328-.819 2.0369-2.456 2.0369h-2.146v-4.092h2.146c1.619',
  ' 0 2.456.746 2.456 2.0551m-14.242-3.7101-1.783 4.82-1.782-4.82zm17.77-3.965c.11-.1999.164-.4369.164-.746 0-.309-.054-.546-.164-.746-.4-.054-.909-.09-1.418-.09-1.764',
  ' 0-2.619.727-2.82 2.419l-.072.636c-.218 1.837-.819 2.546-2.819 2.546h-1.001v-3.874h1.728v-1.5819h-11.441v1.5819h1.492l-.837 2.274h-4.729l-.837-2.274h1.528v-1.5819h-4.82v1.5819h1.273l4.456',
  ' 11.15h2.419l4.548-11.15h2.51v9.567h-1.546v1.583h7.312c2.601 0 4.292-1.2919 4.292-3.365 0-2.055-1.691-3.147-3.328-3.22v-.054c1.655-.127 2.328-1.055 2.492-2.492l.072-.673c.109-1.055.328-1.528',
  ' 1.164-1.528.146 0 .273.019.382.037m-27.72 9.712c1.218 0 1.637-.527 2.037-2.055l.127-.491h1.31v4.129h-10.967v-1.583h1.546v-9.567h-1.546v-1.5819h6.074v1.5819h-1.819v3.711h3.747c.146.309.2.545.2.909',
  ' 0 .346-.054.564-.2.873h-3.747v4.074zm55.26 11.697c0 2.001-1.219 3.383-3.511 3.91l-2.31.528c-1.346.309-1.909.837-1.909 1.727 0 1.074.855 1.747 2.528 1.747s2.655-.601',
  ' 3.037-2.019l.164-.618h1.309v3.146c-1.473.7461-3.037 1.127-4.62 1.127-3.11 0-5.11-1.491-5.11-3.891 0-1.856 1.163-3.22 3.401-3.711l2.31-.509c1.473-.328',
  ' 2.019-.91 2.019-1.874 0-1.182-.892-1.837-2.674-1.837-2.019 0-3.056.801-3.51 2.328l-.237.783h-1.309v-3.566c1.655-.818 3.237-1.1819 5.365-1.1819 3.056 0',
  ' 5.057 1.5279 5.057 3.9109m-11.642.8h-1.309l-.146-.637c-.364-1.618-.873-2.127-2.073-2.127h-2.528v9.5661h1.728v1.5829h-5.985v-1.5829h1.547v-9.5661h-1.547v-1.583h10.313zm-11.459',
  ' 0h-1.31l-.145-.637c-.364-1.618-.873-2.127-2.073-2.127h-2.529v9.5661h1.728v1.5829h-5.984v-1.5829h1.546v-9.5661h-1.546v-1.583h10.313zm-37.015-4.347-3.202',
  ' 11.1491h-1.455v1.5829h5.93v-1.5829h-1.71l2.128-7.6751 2.546 9.258h2.62l2.6-9.276 2.092 7.6931h-1.782v1.5829h15.425v-4.129h-1.31l-.127.491c-.401 1.528-.819',
  ' 2.0551-2.037 2.0551h-3.019v-3.8371h3.656c.145-.309.199-.528.199-.873 0-.364-.054-.5999-.199-.91h-3.656v-3.946h3.146c1.182 0 1.71.509 2.074 2.127l.145.637h1.31v-4.347h-10.931v1.583h1.546v9.5661h-2.512l-3.183-11.1491h-2.528l-2.583',
  ' 9.239-2.655-9.239z',
].join('')

/** The two words set on one line, y down, centred on the origin and scaled to SIGN.length. */
function wordmark(detail: boolean): XY[][] {
  const rings = svgRings(WELLS_FARGO, 4, detail ? .003 : .03), CAP = 12.7
  const lines = [rings.filter(r => r[0][1] > 708), rings.filter(r => r[0][1] <= 708)]
  const box = lines.map(l => { const x = l.flat().map(p => p[0]); return [Math.min(...x), Math.max(...x)] })
  const first = box[0][1] - box[0][0], total = first + SIGN.gap * CAP + box[1][1] - box[1][0], k = SIGN.length / total
  // The baselines and cap heights of the two lines.
  const mid = [711.3 + CAP / 2, 692 + CAP / 2]
  return lines.flatMap((l, i) => l.map(r => r.map(([x, y]) =>
    [(x - box[i][0] + (i ? first + SIGN.gap * CAP : 0) - total / 2) * k, (mid[i] - y) * k] as XY)))
}

function build(detail: boolean) {
  const glass = new Part(), slotGlass = new Part(), stone = new Part(), sign = new Part()
  // The spandrels share the frames' stone, to leave a material for the sign.
  const trim = stone
  const roof = new Part(), garden = new Part()

  const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return v.map(n => n / l) as V3 }
  const add = (a: XY, b: XY, k = 1): XY => [a[0] + b[0] * k, a[1] + b[1] * k]
  const lerp2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

  /** Offset a counter-clockwise ring inwards along each corner's bisector. */
  function inset(ring: XY[], d: number): XY[] {
    return ring.map((b, i) => {
      const a = ring[(i + ring.length - 1) % ring.length], c = ring[(i + 1) % ring.length]
      const u = unit([b[1] - a[1], a[0] - b[0], 0]), v = unit([c[1] - b[1], b[0] - c[0], 0])
      const k = 1 + u[0] * v[0] + u[1] * v[1]
      return [b[0] - (u[0] + v[0]) * d / k, b[1] - (u[1] + v[1]) * d / k]
    })
  }

  /**
   * A vertical prism over a counter-clockwise plan ring, with per-point bottom
   * and top heights. Walls meeting at less than `crease` degrees share normals,
   * so a 45° plan chamfer reads as a rounded edge.
   */
  function prism(p: Part, ring: XY[], zb: (q: XY) => number, zt: (q: XY) => number,
    opts: { top?: boolean; bottom?: boolean; crease?: number } = {}) {
    const { top = true, bottom = false, crease = 50 } = opts
    const n = ring.length
    const en = ring.map((a, i) => {
      const b = ring[(i + 1) % n]
      return unit([b[1] - a[1], a[0] - b[0], 0])
    })
    const cos = Math.cos(crease * Math.PI / 180)
    const vn = (i: number, e: number): V3 => {
      const other = e === i ? en[(i + n - 1) % n] : en[(i + 1) % n]
      const own = en[e]
      return own[0] * other[0] + own[1] * other[1] > cos ? unit([own[0] + other[0], own[1] + other[1], 0]) : own
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = ring[i], b = ring[j]
      const na = vn(i, i), nb = vn(j, i)
      const A: V3 = [a[0], a[1], zb(a)], B: V3 = [b[0], b[1], zb(b)]
      const At: V3 = [a[0], a[1], zt(a)], Bt: V3 = [b[0], b[1], zt(b)]
      p.tri(A, B, Bt, undefined, undefined, undefined, [na, nb, nb])
      p.tri(A, Bt, At, undefined, undefined, undefined, [na, nb, na])
    }
    const pts = (z: (q: XY) => number) => ring.map(q => [q[0], q[1], z(q)] as V3)
    if (top) { const t = pts(zt); for (let i = 1; i < n - 1; i++) p.tri(t[0], t[i], t[i + 1]) }
    if (bottom) { const t = pts(zb); for (let i = 1; i < n - 1; i++) p.tri(t[0], t[i + 1], t[i]) }
  }

  /** Walls only, from a ring's bottom heights to its top heights. */
  const walls = (p: Part, ring: XY[], zb: (q: XY) => number, zt: (q: XY) => number) =>
    prism(p, ring, zb, zt, { top: false, crease: 0 })

  /** Fan cap of a convex (or star-shaped about its centroid) ring. */
  function cap(p: Part, ring: XY[], z: (q: XY) => number, star = false) {
    const pts = ring.map(q => [q[0], q[1], z(q)] as V3)
    if (!star) { for (let i = 1; i < pts.length - 1; i++) p.tri(pts[0], pts[i], pts[i + 1]); return }
    const c: XY = [ring.reduce((s, q) => s + q[0], 0) / ring.length, ring.reduce((s, q) => s + q[1], 0) / ring.length]
    const C: V3 = [c[0], c[1], z(c)]
    for (let i = 0; i < pts.length; i++) p.tri(C, pts[i], pts[(i + 1) % pts.length])
  }

  /**
   * A bevelled strip standing proud of a face between s0 and s1 along edge
   * a→b: depth runs from the outer line (n = 0) back to the glass (n = depth).
   */
  function strip(a: XY, b: XY, s0: number, s1: number, depth: number, bevel: number): XY[] {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], inward: XY = [-d[1], d[0]]
    const at = (s: number, n: number) => add(add(a, d, s), inward, n)
    return [at(s0 + bevel, 0), at(s1 - bevel, 0), at(s1, bevel), at(s1, depth), at(s0, depth), at(s0, bevel)]
  }



  const RECESS = .7
  const flat = (z: number) => () => z

  // ---------------------------------------------------------------- tower
  const CX = 34.5, CY = .25, H = 24.35, CH = 4
  const TOP = 240, LOW_W = 187, LOW_E = 175
  const D = 2 * H - CH
  /** Distance along the low diagonal: zero on the ridge, negative towards the west corner. */
  const sOf = (q: XY) => (q[0] - CX) + (q[1] - CY)
  const lowOf = (s: number) => s < 0 ? LOW_W : LOW_E
  const rim = (q: XY) => { const s = sOf(q); return TOP - (TOP - lowOf(s)) * Math.min(1, Math.abs(s) / D) }

  const P = (u: number, v: number): XY => [CX + u, CY + v]
  // Counter-clockwise from the west chamfer's south end. The two high chamfers
  // carry a midpoint on the ridge so the rim peaks there.
  const ring10: XY[] = [
    P(-H + CH, -H), P(H - CH, -H), P(H - CH / 2, -H + CH / 2), P(H, -H + CH),
    P(H, H - CH), P(H - CH, H), P(-H + CH, H), P(-H + CH / 2, H - CH / 2), P(-H, H - CH), P(-H, -H + CH),
  ]
  type Face = { name: string; i: number; j: number; base: number; shades?: 'start' | 'end' }
  const PODIUM = 53, PARAPET = 54.4
  const faces: Face[] = [
    // The sunshades start at each south face's low corner: the west end of
    // the south-west face, the east end of the south-east face.
    { name: 'south-west', i: 0, j: 1, base: 0, shades: 'start' },
    { name: 'south-east', i: 3, j: 4, base: 0, shades: 'end' },
    { name: 'north-east', i: 5, j: 6, base: 0 },
    { name: 'north-west', i: 8, j: 9, base: PODIUM },
  ]
  // The corner chamfers, each [start, (ridge midpoint), end] along the ring.
  const corners = [[1, 2, 3], [4, 5], [6, 7, 8], [9, 0]]

  // The inner deck sits DROP below the rim plane and levels off at DECK, which
  // happens at |s| = K on each side. Every ring is split there so walls and
  // roof agree.
  const DECK = 218.5, DROP = 3
  const KW = D * (TOP - DROP - DECK) / (TOP - LOW_W), KE = D * (TOP - DROP - DECK) / (TOP - LOW_E)
  function split(ring: XY[], cuts: number[]): XY[] {
    const out: XY[] = []
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      out.push(a)
      const sa = sOf(a), sb = sOf(b)
      const ts = cuts.map(c => (c - sa) / (sb - sa)).filter(t => t > 1e-3 && t < 1 - 1e-3).sort((x, y) => x - y)
      for (const t of ts) out.push(lerp2(a, b, t))
    })
    return out
  }
  const outer = split(ring10, [KE, -KW])
  /** The screen walls above the roof are this thick, frame front to inner face. */
  const SCREEN = 2.1
  const inner = inset(outer, SCREEN)
  const deck = (q: XY) => Math.min(DECK, rim(q) - DROP)

  // Frame proportions. The coping is measured vertically; on a face sloping
  // ~50° that leaves a band about as broad as the side frames.
  const FW = 4.6, BEV = .45, COPE = 6.5, SLOT = 1.8
  const under = (q: XY) => rim(q) - COPE

  /** A face's local frame: s along it from ring[i], n inwards from its line. */
  function frameOf(f: Face) {
    const a = ring10[f.i], b = ring10[f.j]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], inward: XY = [-d[1], d[0]]
    const at = (s: number, n: number) => add(add(a, d, s), inward, n)
    return { L, at }
  }

  /**
   * One face's stone frame at one end. The outer edge is bevelled, and the side
   * towards the corner is cut back along the slot, so the slot's two walls are
   * the frames' own sides.
   */
  function cornerFrame(at: (s: number, n: number) => XY, corner: number, dir: 1 | -1): XY[] {
    const k = SLOT / Math.SQRT2
    const sn: XY[] = [
      [FW - BEV, 0], [.3, 0], [.21, .21], [k, k], [FW, k], [FW, BEV],
    ]
    const ring = sn.map(([s, n]) => at(corner - dir * s, n))
    return dir === 1 ? ring : ring.reverse()
  }

  // The lobby: two storeys of glass between stone piers, under a stone lintel.
  const LOBBY = 9.5, LINTEL = 2.2
  // Glass, frames and lobby on each face. Every face edge runs from a high
  // corner to a low one, so the rim is linear along it and a face's glass is a
  // single sloped-top panel.
  for (const f of faces) {
    const { L, at } = frameOf(f)
    const z0 = f.base
    const g = [at(FW, RECESS), at(L - FW, RECESS)]
    glass.quad([g[0][0], g[0][1], z0], [g[1][0], g[1][1], z0], [g[1][0], g[1][1], under(g[1])], [g[0][0], g[0][1], under(g[0])])
    // Frames run from the street (they are buried in the podium on its side).
    prism(stone, cornerFrame(at, 0, -1), flat(0), q => under(q) + .1, { top: false })
    prism(stone, cornerFrame(at, L, 1), flat(0), q => under(q) + .1, { top: false })
    if (f.base !== 0) continue
    prism(stone, strip(at(0, 0), at(L, 0), FW - .1, L - FW + .1, RECESS + .05, .35), flat(LOBBY), flat(LOBBY + LINTEL), { crease: 0 })
    const piers = 6
    for (let k = 1; k < piers; k++) {
      const s = FW + (L - 2 * FW) * k / piers
      prism(stone, strip(at(0, 0), at(L, 0), s - .8, s + .8, RECESS + .05, .3), flat(0), flat(LOBBY), { top: false })
    }
  }

  // The corner slots: a recessed strip of glass between the frames, from the
  // street to the coping that bridges over it.
  for (const c of corners) {
    const a = ring10[c[0]], b = ring10[c[c.length - 1]]
    const m = unit([(b[1] - a[1]), -(b[0] - a[0]), 0])
    const inw: XY = [-m[0], -m[1]]
    const back = c.map(i => add(ring10[i], inw, SLOT))
    for (let k = 0; k + 1 < back.length; k++) {
      const p = back[k], q = back[k + 1]
      slotGlass.quad([p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], under(q) + .3], [p[0], p[1], under(p) + .3])
    }
  }

  // The coping: a broad stone band along the sloped top of every face, carried
  // across the slots as a lintel, and capped back to the screens' inner face.
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    prism(stone, [outer[i], outer[j], inner[j], inner[i]], under, rim, { crease: 0, bottom: true })
  }
  // The screens' inner face, glazed like the faces, down into the solid tower
  // so every tread below meets it.
  walls(glass, [...inner].reverse(), flat(LOW_E - 6), under) // the coping takes it from there

  // The roof inside the screens: two stepped slopes rising from the low corners
  // to a flat deck. Clip the convex inner ring into convex pieces.
  function clip(ring: XY[], keep: (s: number) => number): XY[] {
    const out: XY[] = []
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length], fa = keep(sOf(a)), fb = keep(sOf(b))
      if (fa >= 0) out.push(a)
      if ((fa >= 0) !== (fb >= 0)) out.push(lerp2(a, b, fa / (fa - fb)))
    })
    return out
  }
  // Flat treads, each at the height the slope reaches at its outer edge, with
  // glazed risers between (the real crown's glazed steps).
  const sMaxE = Math.max(...inner.map(q => sOf(q))), sMaxW = Math.max(...inner.map(q => -sOf(q)))
  const STEPS = 5
  cap(roof, clip(clip(inner, s => s + KW), s => KE - s), deck)
  for (const side of [1, -1]) {
    const K = side > 0 ? KE : KW, sMax = side > 0 ? sMaxE : sMaxW
    const at = (s: number): XY => [CX + s / 2, CY + s / 2]
    for (let k = 0; k < STEPS; k++) {
      const c0 = K + (sMax - K) * k / STEPS, c1 = K + (sMax - K) * (k + 1) / STEPS
      const z = deck(at(side * c1)), zUp = deck(at(side * c0))
      const band = clip(clip(inner, s => side * s - c0), s => c1 - side * s)
      cap(roof, band, flat(z))
      const ends = band.filter(q => Math.abs(side * sOf(q) - c0) < 1e-6)
      if (ends.length === 2) {
        let [a, b] = ends
        const n: XY = [side, side]
        if ((b[0] - a[0]) * n[1] - (b[1] - a[1]) * n[0] < 0) [a, b] = [b, a]
        glass.quad([b[0], b[1], z], [a[0], a[1], z], [a[0], a[1], zUp], [b[0], b[1], zUp])
      }
    }
  }
  // The beam spanning the open crown between the two high corners, deep enough
  // to carry the sign on both sides. Its ends stop inside the corners' coping.
  {
    const a = ring10[2], b = ring10[7], w = BEAM.half
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], side: XY = [-d[1], d[0]]
    const at = (s: number, n: number): XY => [CX + d[0] * s + side[0] * n, CY + d[1] * s + side[1] * n]
    const e = L / 2 - 1.9
    prism(stone, [at(-e, -w), at(e, -w), at(e, w), at(-e, w)], flat(BEAM.z0), flat(BEAM.z1), { bottom: true, crease: 0 })
    // WELLS FARGO, once to the east (reading from the south end to the north)
    // and once to the west.
    for (const k of [1, -1]) {
      extrudeRings(sign, wordmark(detail), SIGN.depth, (u, v, n) => {
        const p = at(k * u, -k * (w + n))
        return [p[0], p[1], (BEAM.z0 + BEAM.z1) / 2 - v]
      }, detail ? sign : null)
    }
  }

  // ---------------------------------------------------------------- facade
  // Spandrel bands every three floors from the lobby lintel up, stopping under
  // the coping.
  const FLOOR = 4.2, EVERY = detail ? FLOOR : 3 * FLOOR, BAND = detail ? .5 : .8
  const bandZ: number[] = []
  for (let z = LOBBY + LINTEL + EVERY; z < TOP; z += EVERY) bandZ.push(z)

  // Sunshades: stone ledges flush with the frames (so the bounds stay the OSM
  // footprint), one per two floors (the real ones are one a floor, which
  // shimmers at map distance). Each is longer than the one above, so their free
  // ends step down diagonally across the face from a few metres under the low
  // corner's coping; from SHADE_FULL down to the lobby they run full width.
  const SHADE_FULL = 66, SHADE_EVERY = detail ? FLOOR : 2 * FLOOR, SHADE = detail ? .9 : 2
  function shadeTop(f: Face) {
    const { L, at } = frameOf(f)
    return under(f.shades === 'start' ? at(FW, RECESS) : at(L - FW, RECESS)) - 3
  }
  function shadeSpan(f: Face, L: number, z: number): [number, number] | null {
    if (!f.shades) return null
    const top = shadeTop(f), span = L - 2 * FW
    const len = Math.min(span, 2.5 + (span - 2.5) * (top - z) / (top - SHADE_FULL))
    return f.shades === 'start' ? [FW, FW + len] : [L - FW - len, L - FW]
  }
  const shadeZ = (f: Face) => {
    const out: number[] = []
    if (f.shades) for (let z = shadeTop(f); z > LOBBY + LINTEL + 2; z -= SHADE_EVERY) out.push(z)
    return out
  }

  for (const f of faces) {
    const { L, at } = frameOf(f)
    const u0 = under(at(FW, RECESS)), u1 = under(at(L - FW, RECESS))
    const uAt = (s: number) => u0 + (u1 - u0) * (s - FW) / (L - 2 * FW)
    const shades = shadeZ(f)
    for (const z of shades) {
      const [s0, s1] = shadeSpan(f, L, z)!
      prism(stone, [at(s0, 0), at(s1, 0), at(s1, RECESS), at(s0, RECESS)], flat(z), flat(z + SHADE), { crease: 0, bottom: true })
    }
    for (const z of bandZ) {
      if (z < f.base + 2) continue
      // the trim band where it clears the coping and the nearest sunshade
      const clear = (s: number) => uAt(s) - (z + BAND) - .4
      let s0 = FW, s1 = L - FW
      if (clear(s0) < 0 && clear(s1) < 0) continue
      if (clear(s0) < 0) s0 = FW + (L - 2 * FW) * (-clear(FW)) / (clear(L - FW) - clear(FW))
      if (clear(s1) < 0) s1 = FW + (L - 2 * FW) * (clear(FW)) / (clear(FW) - clear(L - FW))
      const near = shades.find(zs => Math.abs(zs - z) < SHADE_EVERY / 2 + 1)
      const sh = near !== undefined ? shadeSpan(f, L, near) : null
      if (sh) { if (f.shades === 'start') s0 = Math.max(s0, sh[1] + .6); else s1 = Math.min(s1, sh[0] - .6) }
      if (s1 - s0 < 1) continue
      prism(trim, [at(s0, RECESS - .2), at(s1, RECESS - .2), at(s1, RECESS), at(s0, RECESS)], flat(z), flat(z + BAND), { crease: 0, bottom: true })
    }
  }

  // ---------------------------------------------------------------- podium
  const podium: XY[] = [
    [-58.3, -24.9], [1.9, -24.5], [1.9, -21.3], [7.1, -21.3], [7.1, -19.9],
    [12, -19.9], [12, 23.9], [-58.3, 23.8],
  ]
  const podShell = inset(podium, RECESS)
  walls(glass, podShell, flat(0), flat(PODIUM))
  // The south-west face (edge 0) wears a solid panelled top band inside its
  // stone frame; the other faces are glass to the top (photos from the west).
  const COLONNADE = 10, TOPBAND = 41
  for (let i = 0; i < podium.length; i++) {
    const j = (i + 1) % podium.length, a = podium[i], b = podium[j]
    // The edge buried in the tower carries no facade.
    if (a[0] >= 12 && b[0] >= 12) continue
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const slab = (z0: number, z1: number) => prism(stone, [a, b, podShell[j], podShell[i]], flat(z0), flat(z1), { crease: 0 })
    if (L < 8) { slab(0, PODIUM); continue }
    const front = i === 0
    // Colonnade piers and the lintel over them.
    const count = Math.round(L / 8)
    for (let k = 0; k <= count; k++) {
      const s = L * k / count, w = k === 0 || k === count ? 2.2 : .9
      prism(stone, strip(a, b, Math.max(0, s - w), Math.min(L, s + w), RECESS, .35), flat(0), flat(COLONNADE), { top: false })
    }
    slab(COLONNADE, COLONNADE + 1.4)
    // Corner frames run the full height.
    prism(stone, strip(a, b, 0, 2.2, RECESS, .35), flat(COLONNADE), flat(PODIUM), { top: false })
    prism(stone, strip(a, b, L - 2.2, L, RECESS, .35), flat(COLONNADE), flat(PODIUM), { top: false })
    // Spandrels every two to three floors.
    const zTop = front ? TOPBAND : PODIUM - 1
    for (let z = COLONNADE + 1.4 + 9.5; z < zTop - 4; z += 10)
      prism(trim, strip(a, b, 2.2, L - 2.2, RECESS * .7, .2), flat(z), flat(z + 1), { top: true })
    if (front) {
      prism(stone, strip(a, b, 2.2, L - 2.2, RECESS, .3), flat(TOPBAND), flat(PODIUM), { top: false })
      // Two faint panel joints across the band.
      for (const z of [TOPBAND + 4, TOPBAND + 8])
        prism(trim, strip(a, b, 2.6, L - 2.6, -.08, .05), flat(z), flat(z + .45), { top: true })
    }
  }
  // Roof: a parapet ring, membrane, and the planted garden by the tower.
  const parapet = inset(podium, 1.2)
  for (let i = 0; i < podium.length; i++) {
    const j = (i + 1) % podium.length
    const v = (q: XY, z: number): V3 => [q[0], q[1], z]
    stone.quad(v(podShell[i], PODIUM), v(podShell[j], PODIUM), v(podium[j], PODIUM), v(podium[i], PODIUM))
    prism(stone, [podShell[i], podShell[j], parapet[j], parapet[i]], flat(PODIUM), flat(PARAPET), { crease: 0 })
  }
  cap(roof, parapet, flat(PODIUM), true)
  cap(garden, [[-24, -14], [8, -14], [8, 18], [-24, 18]], flat(PODIUM + .05))
  // Two plant rooms on the north-west half of the roof (NAIP).
  prism(roof, strip([-52, -10], [-30, -10], 0, 22, 9, .4).map(q => q) as XY[], flat(PODIUM), flat(PODIUM + 3.5), { crease: 0 })
  prism(roof, [[-52, 4], [-34, 4], [-34, 16], [-52, 16]], flat(PODIUM), flat(PODIUM + 2.5), { crease: 0 })

  // ---------------------------------------------------------------- materials
  return [
    // Light, reflective curtain wall, as the tower reads in daylight.
    { part: glass, material: windowVariant(2, 0xa9bfd1) },
    // The corner slots' glass: a step deeper than the faces, never dark.
    { part: slotGlass, material: { ...PALETTE.window, color: 0x97adc0 } },
    // The crown beam and the frames' upper ends are floodlit at night.
    { part: stone, material: { ...PALETTE.stone, floodlight: (p: V3) => p[2] > 229 ? 0.55 : 0 } },
    { part: roof, material: PALETTE.roof },
    { part: garden, material: finish('duke-roof-garden', 0xa7b593) },
    { part: sign, material: finish('neon-wells-fargo-red', 0xc4202e) },
  ]
}

async function save(detail: boolean, maxTriangles: number, maxBytes: number) {
  const parts = build(detail)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > maxTriangles) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Duke Energy Center', parts, {
    license: 'CC0-1.0', bearing: 50.3, elevation: 0, anchor: [35.22415675, -80.84873993], height: 240,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    osm: 'way/1550692284 with its building:parts',
  })
  if (glb.length > maxBytes) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/duke-energy-center${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

await save(false, 6500, 256000)
await save(true, 40000, 1500000)
