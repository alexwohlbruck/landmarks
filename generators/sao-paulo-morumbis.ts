/**
 * MorumBIS, Estádio Cícero Pompeu de Toledo (São Paulo; Vilanova Artigas,
 * opened 2 October 1960, completed 1970) — procedural, CC0-1.0, no
 * textures.  bun generators/sao-paulo-morumbis.ts
 *
 * Writes two levels of detail in the same frame: models/sao-paulo-morumbis.glb
 * (low: smooth rakes, the facade's bands over grouped glazing, every third
 * strut and pier, light trusses with grouped lamp bars) and
 * models/sao-paulo-morumbis.detail.glb (from zoom 16: stepped tiers, every
 * facade pier and strut, the portholes, the trusses' full lattice and their
 * lamp banks at real spacing, the cabins' masts, the parapet's lamp
 * housings, sector boards, the stadium's name board and the crests).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 354: model +y
 * runs along the bowl's long axis. The OSM outline (building=stadium
 * relation/9943539) fits a superellipse of exponent 2.2 best at 354 (174):
 * outer way/715674754 half-axes 110.9 x 133.6 m, inner way/715674753 (the
 * seat front, the top of the pitch wall) 75 x 99.5 m. Anchor -46.720130,
 * -23.600091, the centre of both fits (within a metre of each other).
 *
 * Plan. The stands are a family of offset superellipses about the centre,
 * P(d, t) = ((75 + d) c(t), (99.5 + d) s(t)), with c, s the superellipse's
 * cos/sin (exponent 2.2). d is the distance out from the seat front; the
 * outline is d = 35.5 (110.5 x 135 here, against 110.9 x 133.6 in OSM).
 *   d 0-14     lower tier, z 1.5-9 (red seats), in two blocks either side of
 *              a cross walkway at d 5-6 with its fascia of advertising
 *              boards (mueseler, estadio2014);
 *   d 14-16    the ring of boxes under the upper tier, glazed face z 9-12,
 *              with the camarotes' red fascia band;
 *   d 16-34.5  upper tier, z 13-31.5 (red seats);
 *   d 34.5-36  the plain concrete parapet and fascia, z 29.8-33;
 *   d 27-36    the upper tier's underside, raked out over the street, with
 *              72 radial struts under it (fachada, mtv, enio1);
 *   d 25.5     the concourse wall: a plain concrete ground storey (round
 *              portholes, afm3, mueseler), then dark glazing to z 19.6,
 *              behind four deep concrete floor bands at z 4, 8.6, 13.2, 17.6
 *              that run unbroken in every street photo; the piers stand
 *              back behind the bands' faces;
 *   two pale metal barrel canopies on the band at z 13.2 on the north-east
 *              front by the main gate (mtv, mueseler);
 *   the club's red name board on the parapet over the main gate, bearings
 *              4-32 from the centre (mtv, fachada, enio0, mueseler);
 *   the press tribune: a red-roofed box at the front of the upper tier on
 *              the west side (mueseler: red roof; estadio2014: its canopy);
 *   24 vomitory hoods half-way up the upper tier (mueseler: pale boxes with
 *              red sector boards).
 * Floodlights (mueseler, patinhas, estadio2014, enio1, afm3, afm4, horcoff):
 * on each long side a straight box truss about 110 m long, 5 m wide and
 * 4.5 m deep runs along the rim just outside it, its cantilever to the
 * north tapering to a point (patinhas, estadio2014). The west one, centred
 * at bearing 286 from the centre, stands on two twin concrete pylons, the
 * north one capped by a steel pyramid (estadio2014, patinhas, mueseler), with
 * a cabin platform on twin columns between them under a lattice mast. The
 * east one stands at the south-east curve, centred at bearing 132: a single
 * massive tapering pier with a flared head at its south end (mueseler, afm3,
 * enio1), a cabin pylon and a twin pylon of tapering blades. Lamp banks line
 * each truss's inner bottom chord (horcoff, at night). The video screen
 * stands on the west rim in front of the truss, between its south pylon and
 * its cabin (mueseler).
 * Rework 3 (December 2026) moved, from the photos: the east truss from
 * bearing 101 to the south-east curve, and its supports (it had the west
 * truss's), both cantilevers to the north end; the screen from south to
 * north of the west axis, the press tribune a little north (mueseler is taken from the
 * east, not the south-east as first read: the pools to the south of the
 * stadium in OSM stand top left in it, the avenue to the north-west top
 * right). The bearing 132 is held a few degrees north of where the aerial
 * puts the pier so the truss stays off the restaurant building beside it
 * (way/1300078938).
 * Heights: ESTIMATED from the photos. The street facade (mtv, fachada)
 * shows three floor bands, the soffit and the parapet over about 24 m; the
 * field is about 9 m below the west street (the map's terrain, below, and
 * the aerial, where the lower tier drops below the concourse), so the rim
 * stands about 33 m above the field. The truss tops were 46.5 m; rework 3
 * raised them to 62 m (underside 57.5): in estadio2014 the pylon stands
 * about 1.4 times the upper tier's height over the rim, and in mueseler
 * the west truss's top stands about 2.3 screen heights over the rim, and
 * in patinhas, scaled by the pylon spacing, the pylon stands 15-20 m over
 * the rim. The cabin platforms are at z 44-47.6 (estadio2014).
 *
 * Elevation 0: the map's Mapterhorn terrain (z12 only here; z13-15 404)
 * already shows the pit: about 1-2 m under the field, 9-14 m round the
 * west and north, up to 20-25 m on the east hillside. y = 0 is the field,
 * the lowest ground under the footprint, so the outer walls run down to
 * the field's level and sink into the higher ground round them, as the
 * real bowl is dug into the hill.
 *
 * Colours from the daylight photos, pulled to the palette's lightness:
 * raw grey-beige concrete; red seats in both tiers (mueseler); the dark
 * glazed concourse behind the bands; pale grey steel trusses and canopies.
 *
 * terrain.ts check (z12): 7,413 of 42,117 m² of tops end up under the
 * drawn terrain, deepest 8.2 m: the lower facade bands on the west, which
 * really are below the street there, and the front of the east lower
 * tier, where the 30 m terrain pixels smooth the pit's steep east side.
 * No base floats. Kept true to the photos (docs/evidence.md, terrain wrong
 * for the site).
 *
 * Evidence (all EVIDENCE):
 *  - OSM: building relation/9943539 (outer way/715674754, inner
 *    way/715674753), leisure=stadium way/715674760 (Q821761, capacity
 *    67,052, opened 1960-10-02); the pools, streets and the restaurant
 *    building round it, for the aerial's orientation.
 *  - Photos, Wikimedia Commons:
 *    - mueseler: Arne Müseler, "Estádio do Morumbi.jpg", CC BY-SA 3.0 de:
 *      aerial from the east: the bowl, seats, trusses, screen, facade bands.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi.jpg
 *    - mtv, fachada: Mtvdanilo, "Estádio do Morumbi em 2023.jpg" and
 *      "Fachada do Estádio do Morumbi em 2023.jpg", CC BY-SA 4.0: the main
 *      facade (Portão 1): parapet, sign, raked struts, bands, canopy.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi_em_2023.jpg
 *      https://commons.wikimedia.org/wiki/File:Fachada_do_Est%C3%A1dio_do_Morumbi_em_2023.jpg
 *    - enio0, enio1: enioprado, "Estádio Cícero Pompeu de Toledo - Morumbi -
 *      panoramio.jpg" and "... panoramio (1).jpg", CC BY-SA 3.0: the main
 *      gate and sign; a floodlight pier with its flared head and its truss.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_-_Morumbi_-_panoramio.jpg
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_-_Morumbi_-_panoramio_(1).jpg
 *    - horcoff: Horcoff, "Estádio do Morumbi, 2018.jpg", CC BY 4.0: inside
 *      at night: the two tiers, the box ring, the truss and its lamps.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi,_2018.jpg
 *    - afm1-4: Arte Fora do Museu, "Estádio Cícero Pompeu de Toledo (Estádio
 *      do Morumbi) João Batista Vilanova Artigas (5878286281, 5877879305,
 *      5877877663, 5878448046).jpg", CC BY 2.0: the facade at dusk from
 *      several sides, the bands, portholes and a pier's flared head.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_(Est%C3%A1dio_do_Morumbi)Jo%C3%A3o_Batista_Vilanova_Artigas_(5878286281).jpg
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_(Est%C3%A1dio_do_Morumbi)Jo%C3%A3o_Batista_Vilanova_Artigas_(5877879305).jpg
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_(Est%C3%A1dio_do_Morumbi)Jo%C3%A3o_Batista_Vilanova_Artigas_(5877877663).jpg
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_(Est%C3%A1dio_do_Morumbi)Jo%C3%A3o_Batista_Vilanova_Artigas_(5878448046).jpg
 *    - patinhas: Renato Patinhas, "Patinhas esteve aqui - Estadio do Morumbi 1 -
 *      panoramio.jpg", CC BY 3.0: the west truss on its twin pylons, the
 *      pyramid cap, the cabin platform and the tapered cantilever.
 *      https://commons.wikimedia.org/wiki/File:Patinhas_esteve_aqui_-_Estadio_do_Morumbi_1_-_panoramio.jpg
 *    - estadio2014: Hendless, "Estadio Morumbi 2014.jpg", CC BY-SA 4.0:
 *      inside: the camarote ring, the press canopy, the west truss.
 *      https://commons.wikimedia.org/wiki/File:Estadio_Morumbi_2014.jpg
 *  - No lidar, NAIP or commercial imagery. Mapterhorn z12 terrain only.
 *
 * Invented or simplified: the seats are all red, as the recent aerial
 * shows them (the white and black of the pitch surround is ground, the
 * map's); the trusses are box trusses where the real ones are deeper space
 * frames, and the east cabin is drawn like the west one, a platform on twin
 * columns (the aerial shows a concrete housing and a dark cage); the
 * lettering on the parapet is a plain red board (the sign isn't the
 * landmark: STYLE.md "Famous signs"); the portholes run round the whole
 * ground storey, where photos show them only on the east and south; the
 * ramps, the low annexes, the rim's thin lamp poles and the event tents are
 * left out. Doubts: every height (no published section found); the field
 * depth below each street; the trusses' exact ends.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { face, strip, beam as openBeam, nrm3, crs, vsub, vadd, vmul } from './seoul-world-cup-stadium'

/**
 * The Seoul kit's box beam, which closes only its far end, with its start
 * closed too, so no member shows a hollow end. Used by this batch's
 * São Paulo stadiums.
 */
export function beam(p: Part, path: V3[], w: number, d: number, upHint: V3 = [0, 0, 1]) {
  openBeam(p, path, w, d, upHint)
  const t = nrm3(vsub(path[Math.min(1, path.length - 1)], path[0]))
  const s = nrm3(crs(t, upHint)), u = crs(s, t), c = path[0]
  const corner = (a: number, b: number) => vadd(c, vadd(vmul(s, (a * w) / 2), vmul(u, (b * d) / 2)))
  face(p, [corner(1, 1), corner(-1, 1), corner(-1, -1), corner(1, -1)], vmul(t, -1))
}

/**
 * An oval bowl as a family of offset superellipses: P(d, t) for offset d
 * out from (a0, b0) at parameter t, exponent e.
 */
function bowl(a0: number, b0: number, e: number) {
  const c = (t: number) => Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), 2 / e)
  const s = (t: number) => Math.sign(Math.sin(t)) * Math.pow(Math.abs(Math.sin(t)), 2 / e)
  const P = (d: number, t: number, z: number): V3 => [(a0 + d) * c(t), (b0 + d) * s(t), z]
  /** Outward horizontal normal at t (the superellipse's gradient), at offset d. */
  const outN = (t: number, d = 0): V3 => {
    const x = (a0 + d) * c(t), y = (b0 + d) * s(t)
    const gx = Math.sign(x) * Math.pow(Math.abs(x / (a0 + d)), e - 1) / (a0 + d)
    const gy = Math.sign(y) * Math.pow(Math.abs(y / (b0 + d)), e - 1) / (b0 + d)
    return nrm3([gx, gy, 0])
  }
  const ts = (n: number, range?: [number, number]) => range
    ? Array.from({ length: n + 1 }, (_, k) => range[0] + ((range[1] - range[0]) * k) / n)
    : Array.from({ length: n }, (_, k) => (k / n) * 2 * Math.PI)
  /**
   * Lofts a (d, z) profile round the ring at n samples (or over a range of
   * t). side +1 shows the profile's left: up and inward for a line rising
   * outward, so seats and roofs take +1 and outer walls -1.
   */
  const loft = (p: Part, n: number, prof: [number, number][], side: 1 | -1, range?: [number, number], flat = false) => {
    const tt = ts(n, range)
    for (let i = 0; i < prof.length - 1; i++) {
      const [d0, z0] = prof[i], [d1, z1] = prof[i + 1]
      const nd = -(z1 - z0) * side, nz = (d1 - d0) * side
      const r0 = tt.map((t) => P(d0, t, z0)), r1 = tt.map((t) => P(d1, t, z1))
      strip(p, r0, r1, (q) => {
        const t = Math.atan2(q[1] / (b0 + d0), q[0] / (a0 + d0))
        const o = outN(t, (d0 + d1) / 2)
        return [o[0] * nd, o[1] * nd, nz]
      }, !range, flat)
    }
  }
  return { P, outN, loft, ts }
}


/** A level of detail: ring samples round the bowl, and whether this is the detail model. */
export type Lod = { n: number; detail: boolean }
export const LOW: Lod = { n: 60, detail: false }
export const DETAIL: Lod = { n: 120, detail: true }

/**
 * A rake's (d, z) profile from (da, za) to (db, zb): a straight line for
 * the low model, or `steps` risers and treads for the detail model.
 */
export function rakeProfile(da: number, za: number, db: number, zb: number, steps = 0): [number, number][] {
  if (!steps) return [[da, za], [db, zb]]
  const dd = (db - da) / steps, dz = (zb - za) / steps
  const out: [number, number][] = [[da, za]]
  for (let s = 0; s < steps; s++) out.push([da + s * dd, za + (s + 1) * dz], [da + (s + 1) * dd, za + (s + 1) * dz])
  return out
}

/** An oriented box: centre c, unit axes u (length), v (width), w (up), half-sizes a, b, h. Bottom face left off when `open`. */
export function obox(p: Part, c: V3, u: V3, v: V3, a: number, b: number, h0: number, h1: number, top: Part | null = p, open = true) {
  const w: V3 = [0, 0, 1]
  const q = (i: number, j: number, k: number): V3 => vadd(c, vadd(vmul(u, i * a), vadd(vmul(v, j * b), vmul(w, k ? h1 : h0))))
  face(p, [q(-1, -1, 0), q(1, -1, 0), q(1, -1, 1), q(-1, -1, 1)], vmul(v, -1))
  face(p, [q(1, 1, 0), q(-1, 1, 0), q(-1, 1, 1), q(1, 1, 1)], v)
  face(p, [q(-1, 1, 0), q(-1, -1, 0), q(-1, -1, 1), q(-1, 1, 1)], vmul(u, -1))
  face(p, [q(1, -1, 0), q(1, 1, 0), q(1, 1, 1), q(1, -1, 1)], u)
  if (top) face(top, [q(-1, -1, 1), q(1, -1, 1), q(1, 1, 1), q(-1, 1, 1)], w)
  if (!open) face(p, [q(-1, -1, 0), q(1, -1, 0), q(1, 1, 0), q(-1, 1, 0)], [0, 0, -1])
}

/**
 * A straight box truss from a to b: four chords at the corners of a w x h
 * section (its top at a's and b's height), `m` panels, with diagonals in
 * both side planes, and, in `full` mode, verticals and diagonals in the top
 * and bottom planes too. Member sizes are drawn a little over the real ones.
 */
export function boxTruss(p: Part, a: V3, b: V3, w: number, h: number, m: number, full: boolean, chord = 0.7, web = 0.4) {
  const t = nrm3(vsub(b, a)), s = nrm3(crs(t, [0, 0, 1])), up: V3 = [0, 0, 1]
  const at = (i: number, j: number, k: number): V3 => vadd(vadd(a, vmul(vsub(b, a), i / m)), vadd(vmul(s, (j * w) / 2), vmul(up, k ? 0 : -h)))
  for (const j of [-1, 1]) for (const k of [0, 1]) beam(p, [at(0, j, k), at(m, j, k)], chord, chord, up)
  for (let i = 0; i < m; i++) {
    for (const j of [-1, 1]) beam(p, [at(i + (i % 2), j, 1), at(i + 1 - (i % 2), j, 0)], web, web, s) // side Warren diagonals
    if (full) {
      beam(p, [at(i, -1, 0), at(i + 1, 1, 0)], web * 0.8, web * 0.8, up) // top plane
      beam(p, [at(i, 1, 1), at(i + 1, -1, 1)], web * 0.8, web * 0.8, up) // bottom plane
    }
  }
  for (let i = 0; i <= m; i += full ? 1 : m) {
    for (const j of [-1, 1]) beam(p, [at(i, j, 1), at(i, j, 0)], web, web, s)
    beam(p, [at(i, -1, 0), at(i, 1, 0)], web, web, up)
    if (full) beam(p, [at(i, -1, 1), at(i, 1, 1)], web, web, up)
  }
}

/**
 * A straight box truss like `boxTruss`, whose depth falls off over its last
 * `taper` metres toward b, to `hEnd` at the tip: the floodlight trusses'
 * cantilevers (patinhas, estadio2014). Panels as `boxTruss`.
 */
function taperTruss(p: Part, a: V3, b: V3, w: number, h: number, hEnd: number, taper: number, m: number, full: boolean, chord: number, web: number) {
  const t = nrm3(vsub(b, a)), s = nrm3(crs(t, [0, 0, 1])), up: V3 = [0, 0, 1]
  const len = Math.hypot(b[0] - a[0], b[1] - a[1])
  const depth = (i: number) => {
    const u = (i / m) * len, k = Math.max(0, (u - (len - taper)) / taper)
    return h + (hEnd - h) * k
  }
  const at = (i: number, j: number, k: number): V3 => vadd(vadd(a, vmul(vsub(b, a), i / m)), vadd(vmul(s, (j * w) / 2), vmul(up, k ? 0 : -depth(i))))
  for (const j of [-1, 1]) {
    beam(p, [at(0, j, 1), at(m, j, 1)], chord, chord, up)
    // the bottom chord, bent where the taper starts
    const iT = Math.round(((len - taper) / len) * m)
    beam(p, [at(0, j, 0), at(iT, j, 0)], chord, chord, up)
    beam(p, [at(iT, j, 0), at(m, j, 0)], chord, chord, up)
  }
  for (let i = 0; i < m; i++) {
    for (const j of [-1, 1]) beam(p, [at(i + (i % 2), j, 1), at(i + 1 - (i % 2), j, 0)], web, web, s)
    if (full) {
      beam(p, [at(i, -1, 0), at(i + 1, 1, 0)], web * 0.8, web * 0.8, up)
      beam(p, [at(i, 1, 1), at(i + 1, -1, 1)], web * 0.8, web * 0.8, up)
    }
  }
  for (let i = 0; i <= m; i += full ? 1 : m) {
    if (i < m) for (const j of [-1, 1]) beam(p, [at(i, j, 1), at(i, j, 0)], web, web, s)
    beam(p, [at(i, -1, 0), at(i, 1, 0)], web, web, up)
    if (full) beam(p, [at(i, -1, 1), at(i, 1, 1)], web, web, up)
  }
}

/** A frustum (n-sided, flat-shaded) from radius r0 at z0 to r1 at z1 about (x, y), turned by `rot`; top closed. */
function frustum(p: Part, x: number, y: number, r0: number, r1: number, z0: number, z1: number, n: number, rot = 0, top = true, bottom = false) {
  const ring = (r: number, z: number) => Array.from({ length: n }, (_, k) => {
    const a = rot + (k / n) * 2 * Math.PI
    return [x + r * Math.cos(a), y + r * Math.sin(a), z] as V3
  })
  const A = ring(r0, z0), B = ring(r1, z1)
  for (let k = 0; k < n; k++) {
    const j = (k + 1) % n, mid = (Math.PI * 2 * (k + 0.5)) / n + rot
    face(p, [A[k], A[j], B[j], B[k]], [Math.cos(mid), Math.sin(mid), (r0 - r1) / Math.max(0.1, z1 - z0)])
  }
  if (top) face(p, B, [0, 0, 1])
  if (bottom) face(p, A, [0, 0, -1])
}

export function build(L: Lod) {
  const B = bowl(75, 99.5, 2.2)
  const { P, outN, loft } = B
  const concrete = new Part(), red = new Part(), dark = new Part(), steel = new Part(), soffit = new Part(), lamp = new Part()
  const N = L.n, D = L.detail
  // the seat rakes take fewer ring samples in the detail model, whose stepped rows carry most of its triangles
  const NS = D ? 72 : N

  /** The bowl parameter t facing compass bearing `deg` from the centre (the model is turned to bearing 354). */
  const tAt = (deg: number) => {
    const phi = ((deg - 354) * Math.PI) / 180, want = Math.atan2(Math.cos(phi), Math.sin(phi))
    let best = 0, err = 9
    for (let k = 0; k < 3600; k++) {
      const t = (k / 3600) * 2 * Math.PI, q = P(0, t, 0)
      const e = Math.abs(Math.atan2(Math.sin(Math.atan2(q[1], q[0]) - want), Math.cos(Math.atan2(q[1], q[0]) - want)))
      if (e < err) { err = e; best = t }
    }
    return best
  }

  // --- The bowl. The lower tier in two blocks either side of a cross walkway with a fascia of
  // advertising boards (mueseler, estadio2014), the box ring (camarotes), the upper tier, the parapet.
  loft(concrete, N, [[0, 0], [0, 1.5]], 1)
  loft(red, NS, rakeProfile(0, 1.5, 5, 3.8, D ? 6 : 0), 1)
  loft(concrete, N, [[5, 3.8], [6.2, 3.8]], 1)
  loft(red, N, [[6.2, 3.8], [6.2, 4.9]], 1) // the boards' face (red and white in the photos)
  loft(red, NS, rakeProfile(6.2, 4.9, 14, 9, D ? 10 : 0), 1)
  // the walkway behind the lower tier, the boxes' dark glazed front, their red fascia band and the lip under the upper tier
  loft(concrete, N, [[14, 9], [14.6, 9]], 1)
  loft(dark, N, [[14.6, 9], [14.6, 11.3]], 1)
  loft(red, N, [[14.6, 11.3], [14.2, 11.4], [14.2, 12.4], [14.6, 12.5]], 1)
  loft(concrete, N, [[14.6, 12.5], [16, 13]], 1)
  loft(red, NS, rakeProfile(16, 13, 34.5, 31.5, D ? 18 : 0), 1)
  // parapet: inner face, top, outer fascia
  loft(concrete, N, [[34.5, 31.5], [34.5, 33], [36, 33], [36, 29.8]], 1)
  // the fascia's underside lip, then the raked soffit down and in to the concourse
  loft(soffit, N, [[36, 29.8], [35.4, 29.8], [27.4, 19.6], [25.5, 19.6]], 1)

  // --- The street facade (fachada, mtv, afm1-4): a plain concrete ground storey (round portholes in the
  // detail model, afm3, mueseler), then the dark glazed concourse behind three deep floor bands and the
  // walkway band under the soffit.
  loft(concrete, N, [[25.5, 0], [25.5, 3.1]], -1)
  loft(dark, N, [[25.5, 3.1], [25.5, 19.6]], -1)
  for (const z of [4, 8.6, 13.2, 17.6]) loft(concrete, N, D ? [[25.5, z + 1.0], [28.2, z + 1.0], [28.2, z - 0.9], [25.5, z - 0.9]] : [[25.5, z + 1.0], [28.2, z + 1.0], [28.2, z - 0.9]], 1)
  if (D) {
    // portholes: three to a bay on the ground storey, as dark octagons proud of the wall
    for (let k = 0; k < 72; k++) for (const f of [0.28, 0.5, 0.72]) {
      const t = ((k + f) / 72) * 2 * Math.PI, o = outN(t, 25.5), c = vadd(P(25.5, t, 1.6), vmul(o, 0.05)), tg: V3 = [-o[1], o[0], 0]
      face(dark, Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * 2 * Math.PI
        return vadd(c, vadd(vmul(tg, 0.55 * Math.cos(a)), [0, 0, 0.55 * Math.sin(a)]))
      }), o)
    }
  }

  // --- The barrel canopies over the walkway on the north-east front by the main gate (mtv, mueseler: two
  // long pale metal vaults on the band at z 13.2).
  for (const [d0, d1] of [[62, 48], [40, 14]] as const) {
    const n = D ? 24 : 8
    loft(steel, n, D
      ? [[28.4, 14.2], [28.3, 15.0], [27.9, 15.8], [27.2, 16.4], [26.4, 16.7], [25.5, 16.8]]
      : [[28.4, 14.2], [27.9, 15.8], [26.6, 16.7], [25.5, 16.8]], -1, [tAt(d0), tAt(d1)])
  }

  // --- The club's name on the parapet over the main gate (mtv, fachada, enio0): a plain red sign board, as
  // STYLE.md asks of signs that aren't the landmark, and in the detail model the stadium's name under it as
  // a dark board and the two crests.
  {
    const ta = tAt(32), tb = tAt(4), n = D ? 20 : 8
    const ts = Array.from({ length: n + 1 }, (_, i) => ta + ((tb - ta) * i) / n)
    const OUT = (q: V3): V3 => { const t = Math.atan2(q[1] / 135.5, q[0] / 111); const o = outN(t, 36); return [o[0], o[1], 0] }
    const ring = (d: number, z: number, ts2 = ts) => ts2.map((t) => P(d, t, z))
    strip(red, ring(36.15, 30.7), ring(36.15, 32.8), OUT, false, true)
    if (D) {
      strip(dark, ring(36.1, 29.95), ring(36.1, 30.55), OUT, false, true)
      for (const t of [ta - 0.03 * Math.sign(tb - ta), tb + 0.03 * Math.sign(tb - ta)]) {
        const o = outN(t, 36), c = P(36.15, t, 0), tg: V3 = [-o[1], o[0], 0]
        const q = (u: number, z: number): V3 => vadd(c, vadd(vmul(tg, u), [0, 0, z]))
        face(red, [q(-0.9, 32.7), q(0.9, 32.7), q(0.9, 31.2), q(0, 30.2), q(-0.9, 31.2)], o)
      }
    }
  }

  // --- Grey radial stairways dividing the seat blocks (mueseler: 48 in the upper tier, half that below). On the
  // detail model's steps they ride on the nosings.
  const aisle = (n: number, d0: number, z0: number, d1: number, z1: number, lift: number) => {
    for (let k = 0; k < n; k++) {
      const t = ((k + 0.5) / n) * 2 * Math.PI
      const w = 0.9 / (75 + (d0 + d1) / 2) // half-width as an angle, ~0.9 m
      const q = (d: number, z: number, dt: number) => P(d, t + dt, z + lift)
      face(concrete, [q(d0, z0, -w), q(d0, z0, w), q(d1, z1, w), q(d1, z1, -w)], [0, 0, 1])
    }
  }
  aisle(48, 16.2, 13.2, 34.3, 31.3, D ? 18.5 / 18 + 0.05 : 0.12)
  aisle(24, 6.4, 5.0, 13.8, 8.9, D ? 4.1 / 10 + 0.05 : 0.12)
  aisle(24, 0.3, 1.6, 4.8, 3.7, D ? 2.3 / 6 + 0.05 : 0.12)

  // --- Vomitories: 24 concrete hoods with dark mouths, half-way up the upper tier, one in every other seat
  // block (mueseler: the pale boxes in the upper tier), each with its red sector board in the detail model.
  for (let k = 0; k < 24; k++) {
    const t = (k / 24) * 2 * Math.PI + Math.PI / 48
    const o = outN(t, 24), c = P(23, t, 0), side: V3 = [-o[1], o[0], 0]
    const zf = 13 + (23 - 16) // seat height at d 23
    const front = vadd(c, vmul(o, -2.2))
    obox(concrete, c, o, side, 2.2, 2.4, zf - 2, zf + 2.2)
    const plate = (p: Part, hw: number, z0: number, z1: number, off: number) => face(p, [vadd(front, vadd(vmul(side, -hw), [0, 0, z0])), vadd(front, vadd(vmul(side, hw), [0, 0, z0])), vadd(front, vadd(vmul(side, hw), [0, 0, z1])), vadd(front, vadd(vmul(side, -hw), [0, 0, z1]))].map((q) => vadd(q, vmul(o, -off))), vmul(o, -1))
    plate(dark, 1.7, zf - 0.6, zf + 1.3, 0.05)
    if (D) plate(red, 1.9, zf + 1.45, zf + 2.05, 0.08)
  }

  // --- The press tribune on the west side: a long box at the front of the upper tier with a red roof
  // (mueseler: the red-roofed block on the far side, under the screen; estadio2014: its canopy).
  {
    const tc = tAt(272), t0 = tc - 0.3, t1 = tc + 0.3, m = D ? 16 : 8
    const ts = Array.from({ length: m + 1 }, (_, i) => t0 + ((t1 - t0) * i) / m)
    const ring = (d: number, z: number) => ts.map((t) => P(d, t, z))
    const IN = (q: V3): V3 => { const t = Math.atan2(q[1] / 99.5, q[0] / 75); const o = outN(t); return [-o[0], -o[1], 0] }
    strip(dark, ring(16.3, 13.2), ring(16.3, 17), IN, false, true)
    strip(red, ring(15.6, 17.6), ring(22.5, 19.4), () => [0, 0, 1], false, true)
    strip(red, ring(15.6, 17), ring(15.6, 17.6), IN, false, true)
    for (const t of [t0, t1]) {
      const o = outN(t), tg: V3 = [-o[1], o[0], 0], sgn = t === t0 ? -1 : 1
      face(concrete, [P(16.3, t, 17), P(16.3, t, 13.2), P(22.5, t, 19.4), P(15.6, t, 17.6)], vmul(tg, sgn))
    }
    if (D) for (let i = 1; i < m; i += 2) { // the glazed front's mullion piers, one per bay
      const t = ts[i], o = outN(t), tg: V3 = [-o[1], o[0], 0]
      obox(concrete, P(16.1, t, 0), tg, o, 0.25, 0.25, 13.2, 17, null)
    }
  }

  // --- Radial ribs under the upper tier (one per bay), and the facade's piers.
  for (let k = 0; k < 72; k++) {
    const t = ((k + 0.5) / 72) * 2 * Math.PI
    const o = outN(t, 30)
    if (D) beam(soffit, [P(26.6, t, 18.4), P(35.0, t, 29.2)], 0.9, 2.2, [o[0], o[1], 0.3])
    else if (k % 3 === 1) {
      // low model: every third rib, over the big piers, drawn bold as its two sides and its underside,
      // closed against the soffit
      const tg: V3 = [-o[1], o[0], 0], a = P(26.6, t, 19.6), b = P(35.4, t, 29.8), dn: V3 = [0, 0, -2.2]
      const sh = (q: V3, j: number): V3 => vadd(q, vmul(tg, j * 0.8))
      for (const j of [-1, 1]) face(soffit, [sh(a, j), sh(b, j), sh(vadd(b, dn), j), sh(vadd(a, dn), j)], vmul(tg, j))
      face(soffit, [sh(vadd(a, dn), -1), sh(vadd(b, dn), -1), sh(vadd(b, dn), 1), sh(vadd(a, dn), 1)], [o[0] * -0.8, o[1] * -0.8, -0.6])
    }
    // the facade's piers, set back behind the bands' faces (the bands run unbroken in every street photo)
    if (D || k % 3 === 1) beam(concrete, [P(26.6, t, 0), P(26.6, t, 19.6)], k % 3 === 1 ? 1.4 : 0.8, 1.2, o)
  }
  // the lamp housings along the parapet top (pat1, mueseler: small pale boxes about every 16 m)
  if (D) for (let k = 0; k < 48; k++) {
    const t = ((k + 0.25) / 48) * 2 * Math.PI, o = outN(t, 35), tg: V3 = [-o[1], o[0], 0]
    obox(concrete, P(35.2, t, 0), tg, o, 0.7, 0.6, 33, 34.2)
  }

  // --- Floodlights (mueseler, patinhas, estadio2014, enio1, afm3, afm4). On each long side a straight box
  // truss runs just outside the rim, its cantilever to the north tapering to a point. The west one stands on
  // two twin concrete pylons, the north one capped by a steel pyramid, with a cabin platform on twin columns
  // between them; the east one on a single massive pier with a flared head at its south end, a cabin pylon
  // and a twin pylon.
  const ZT = 62, H = 4.5, W = 5, ZB = ZT - H, ZC = 44 // truss top, depth, width, underside; cabin floor
  type Sup = { u: number; kind: 'twin' | 'pyramid' | 'pier' | 'cabin' }
  // Each truss runs along the rim, tangent to the bowl at `deg` (bearing from the centre) at offset 40.5,
  // far enough out that its columns clear the parapet (d 36), from u = -len0 at its south end to its north
  // tip at +len1; supports at u. The east one stands at the south-east curve (mueseler: from above its
  // tip seems to reach over the seats, but that is its height, 24 m over the rim).
  const trusses: Array<{ deg: number; len0: number; len1: number; sups: Sup[] }> = [
    { deg: 132, len0: 54, len1: 54, sups: [{ u: -49, kind: 'pier' }, { u: -12, kind: 'cabin' }, { u: 30, kind: 'twin' }] },
    { deg: 286, len0: 56, len1: 52, sups: [{ u: -46, kind: 'twin' }, { u: -6, kind: 'cabin' }, { u: 34, kind: 'pyramid' }] },
  ]
  for (const T of trusses) {
    const tc = tAt(T.deg), o = outN(tc, 40.5), C = P(40.5, tc, 0)
    const tg: V3 = [-o[1], o[0], 0] // anticlockwise: north on the east side, south on the west
    const sgn = tg[1] >= 0 ? 1 : -1 // so that +u runs north on both
    const A = vadd(C, vmul(tg, -T.len0 * sgn))
    const dir = vmul(tg, sgn)
    const along = (u: number, z: number): V3 => [A[0] + dir[0] * (u + T.len0), A[1] + dir[1] * (u + T.len0), z]
    const T_u0 = -T.len0, T_u1 = T.len1
    taperTruss(steel, along(T_u0, ZT), along(T_u1, ZT), W, H, 1.2, 18, D ? 22 : 8, D, D ? 0.8 : 1.0, D ? 0.45 : 0.65)
    for (const s of T.sups) {
      if (s.kind === 'pier') {
        // the single pier, tapering, with a flared head under the truss (afm3, enio1)
        const c = along(s.u, 0)
        frustum(concrete, c[0], c[1], 2.4, 1.6, 0, ZB - 4.5, D ? 8 : 4, Math.PI / 4 + Math.atan2(tg[1], tg[0]), false)
        frustum(concrete, c[0], c[1], 1.6, 3.9, ZB - 4.5, ZB, D ? 8 : 4, Math.PI / 4 + Math.atan2(tg[1], tg[0]), true)
        continue
      }
      // twin tapering columns either side of the truss (mueseler: two blades, about 2 m at the foot),
      // joined under it by a cross-head
      for (const j of [-1, 1]) {
        const f = vadd(along(s.u, 0), vmul(o, j * (W / 2 + 0.9)))
        frustum(concrete, f[0], f[1], 1.55, 1.0, 0, s.kind === 'cabin' ? ZC : s.kind === 'pyramid' ? ZB - 4 : ZB, 4, Math.PI / 4 + Math.atan2(tg[1], tg[0]), s.kind !== 'cabin')
      }
      if (s.kind === 'twin') beam(concrete, [vadd(along(s.u, ZB - 0.8), vmul(o, -(W / 2 + 1.7))), vadd(along(s.u, ZB - 0.8), vmul(o, W / 2 + 1.7))], 1.6, 1.6, [0, 0, 1])
      if (s.kind === 'pyramid') {
        // a steel pyramid from the column heads up to the truss's bottom chords (estadio2014, patinhas)
        const apexes = [-1, 1].map((j) => vadd(along(s.u, ZB), vmul(o, (j * W) / 2)))
        for (const j of [-1, 1]) for (const k of [-1, 1]) {
          const foot = vadd(along(s.u + k * 1.2, ZB - 4), vmul(o, j * (W / 2 + 0.9)))
          beam(steel, [foot, apexes[(j + 1) / 2]], 0.6, 0.6, tg)
        }
        beam(steel, [vadd(along(s.u, ZB - 4), vmul(o, -(W / 2 + 0.9))), vadd(along(s.u, ZB - 4), vmul(o, W / 2 + 0.9))], 0.7, 0.7, [0, 0, 1])
      }
      if (s.kind === 'cabin') {
        // the cabin platform on the twin columns, a dark glazed band round it, and a lattice mast up to the truss
        const c = along(s.u, 0)
        obox(concrete, c, tg, o, 5.2, 4.2, ZC, ZC + 1, concrete, false)
        obox(dark, c, tg, o, 4.6, 3.6, ZC + 1, ZC + 3, null)
        obox(concrete, c, tg, o, 5.2, 4.2, ZC + 3, ZC + 3.6, concrete, false)
        if (D) for (const j of [-1, 1]) for (const k of [-1, 1]) beam(steel, [vadd(along(s.u + k * 1, ZC + 3.6), vmul(o, j * 1)), vadd(along(s.u + k * 1, ZB), vmul(o, j * 1))], 0.35, 0.35, tg)
        else beam(steel, [along(s.u, ZC + 3.6), along(s.u, ZB)], 1.6, 1.6, tg)
        if (D) for (let z = ZC + 5; z < ZB - 1; z += 2) beam(steel, [vadd(along(s.u - 1, z), vmul(o, -1)), vadd(along(s.u + 1, z + 1.6), vmul(o, -1))], 0.25, 0.25, o)
      }
    }
    // the lamp banks along the truss's inner bottom chord (horcoff, at night): grouped bars in the low model,
    // one per bank in the detail model
    const ZL = ZB
    if (D) for (let u = T_u0 + 4; u <= T_u1 - 18; u += 3.5) {
      const c = vadd(along(u, 0), vmul(o, -(W / 2 + 0.7)))
      obox(lamp, c, tg, o, 1.2, 0.6, ZL - 1.3, ZL + 0.3, lamp, false)
    }
    else for (let u = T_u0 + 9; u <= T_u1 - 22; u += 22) {
      const c = vadd(along(u, 0), vmul(o, -(W / 2 + 0.7)))
      obox(lamp, c, tg, o, 9, 0.6, ZL - 1.3, ZL + 0.3, lamp, false)
    }
  }

  // --- The video screen standing on the west rim in front of the truss (mueseler: the black board, between
  // the truss's south pylon and its cabin).
  {
    const t = tAt(281), o = outN(t, 35), tg: V3 = [-o[1], o[0], 0], c = P(35.2, t, 0)
    for (const j of [-1, 1]) beam(steel, [vadd(vadd(c, vmul(tg, j * 6)), [0, 0, 33]), vadd(vadd(c, vmul(tg, j * 6)), [0, 0, 33 + 11])], 0.8, 0.8, o)
    obox(soffit, vadd(c, vmul(o, 0.6)), tg, o, 9, 0.9, 33 + 2.5, 33 + 11.5, soffit, false)
    const f = vadd(c, vmul(o, -0.35))
    face(dark, [vadd(f, vadd(vmul(tg, -8.4), [0, 0, 36])), vadd(f, vadd(vmul(tg, 8.4), [0, 0, 36])), vadd(f, vadd(vmul(tg, 8.4), [0, 0, 44.1])), vadd(f, vadd(vmul(tg, -8.4), [0, 0, 44.1]))], vmul(o, -1))
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.6)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: concrete, material: { ...finish('morumbi-concrete', 0xd2cdc2), floodlight: lit } },
    { part: red, material: finish('morumbi-seat-red', 0xc45f4e) },
    { part: dark, material: { ...PALETTE.window, color: 0x667078 } },
    { part: steel, material: finish('morumbi-steel', 0xb9bcbe) },
    // the raked underside of the upper tier and its ribs, which read as a deep shadow band from the street
    { part: soffit, material: finish('morumbi-soffit', 0x7b7873) },
    { part: lamp, material: finish('lamp', 0x9a9ea2) },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (process.env.DEBUG) console.log(file, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('MorumBIS', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 354, elevation: 0, height: 62,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('sao-paulo-morumbis.glb', build(LOW), 6500, 250_000)
  await write('sao-paulo-morumbis.detail.glb', build(DETAIL), 40_000, 1536 * 1024)
}
