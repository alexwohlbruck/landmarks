/**
 * MorumBIS, Estádio Cícero Pompeu de Toledo (São Paulo; Vilanova Artigas,
 * opened 2 October 1960, completed 1970) — procedural, CC0-1.0, no
 * textures.  bun generators/sao-paulo-morumbis.ts
 *
 * Writes two levels of detail in the same frame: models/sao-paulo-morumbis.glb
 * (low: smooth rakes, light trusses) and models/sao-paulo-morumbis.detail.glb
 * (from zoom 16: stepped tiers, every facade pier, the trusses' full
 * lattice and their lamp banks at real spacing).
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
 *   d 0-14     lower tier, z 1.5-9 (red seats);
 *   d 14-16    the ring of boxes under the upper tier, glazed face z 9-12;
 *   d 16-34.5  upper tier, z 13-31.5 (red seats);
 *   d 34.5-36  the plain concrete parapet and fascia, z 29.8-33;
 *   d 27-36    the upper tier's underside, raked out over the street, with
 *              72 radial ribs under it (fachada, mtv, enio1);
 *   d 25.5     the concourse wall (dark, glazed), z 0-19.5, behind four
 *              deep concrete floor bands at z 4, 8.6, 13.2, 17.6 and the piers.
 *   d 14-16    the walkway, the camarotes' dark glazed front and their red
 *              fascia band (mueseler, estadio2014);
 *   the press tribune: a red-roofed box at the front of the upper tier on
 *              the west side (mueseler: red roof; estadio2014: its canopy);
 *   24 vomitory hoods half-way up the upper tier (mueseler: pale boxes).
 * Floodlights (mueseler close-up, patinhas, horcoff, estadio2014, enio1):
 * on each long side a straight box truss about 110 m long, 5 m wide and 5.5 m deep
 * runs past the rim, its top 46.5 m up, on three supports: two twin
 * concrete pylons (two columns either side of the truss, a cross-head under
 * it) and between them a pylon carrying the old scoreboard cabin; it
 * cantilevers on past the last pylon. The aerial puts the east truss south
 * of the centre line and the west one north of it; the pylons stand just
 * outside the facade. Lamp banks line the truss's inner bottom chord
 * (horcoff, at night). The video screen stands on the west rim south of
 * the west truss (mueseler: the black board).
 * Heights: ESTIMATED from the photos. The street facade (mtv, fachada)
 * shows three floor bands, the soffit and the parapet over about 24 m; the
 * field is about 9 m below the west street (the map's terrain, below, and
 * the aerial, where the lower tier drops below the concourse), so the rim
 * stands about 33 m above the field. The truss tops are about 46.5 m,
 * from the pylons' height against the rim in patinhas and estadio2014.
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
 * glazed concourse behind the bands; pale grey steel trusses.
 *
 * terrain.ts check (z12): 7,200 of 42,200 m² of tops end up under the
 * drawn terrain, deepest 7.9 m: the lower facade bands on the west, which
 * really are below the street there, and the front of the east lower
 * tier, where the 30 m terrain pixels smooth the pit's steep east side.
 * Kept true to the photos (docs/evidence.md, terrain wrong for the site).
 *
 * Evidence (all EVIDENCE):
 *  - OSM: building relation/9943539 (outer way/715674754, inner
 *    way/715674753), leisure=stadium way/715674760 (Q821761, capacity
 *    67,052, opened 1960-10-02).
 *  - Photos, Wikimedia Commons:
 *    - mueseler: Arne Müseler, "Estádio do Morumbi.jpg", CC BY-SA 3.0 de:
 *      aerial from the south-east: the bowl, seats, trusses, facade bands.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi.jpg
 *    - mtv, fachada: Mtvdanilo, "Estádio do Morumbi em 2023.jpg" and
 *      "Fachada do Estádio do Morumbi em 2023.jpg", CC BY-SA 4.0: the main
 *      facade (Portão 1): parapet, raked ribs under the upper tier, bands.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi_em_2023.jpg
 *      https://commons.wikimedia.org/wiki/File:Fachada_do_Est%C3%A1dio_do_Morumbi_em_2023.jpg
 *    - enio1: enioprado, "Estádio Cícero Pompeu de Toledo - Morumbi -
 *      panoramio (1).jpg", CC BY-SA 3.0: a floodlight pylon and its truss.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_-_Morumbi_-_panoramio_(1).jpg
 *    - horcoff: Horcoff, "Estádio do Morumbi, 2018.jpg", CC BY 4.0: inside
 *      at night: the two tiers, the box ring, the truss on two pylons.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi,_2018.jpg
 *    - afm1: Arte Fora do Museu, "Estádio Cícero Pompeu de Toledo (Estádio
 *      do Morumbi) João Batista Vilanova Artigas (5878286281).jpg",
 *      CC BY 2.0: the facade at dusk, long side.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_C%C3%ADcero_Pompeu_de_Toledo_(Est%C3%A1dio_do_Morumbi)Jo%C3%A3o_Batista_Vilanova_Artigas_(5878286281).jpg
 *  - No lidar, NAIP or commercial imagery. Mapterhorn z12 terrain only.
 *
 *    - patinhas: Renato Patinhas, "Patinhas esteve aqui - Estadio do Morumbi 1 -
 *      panoramio.jpg", CC BY 3.0: a truss on its twin pylons and the cabin pylon.
 *      https://commons.wikimedia.org/wiki/File:Patinhas_esteve_aqui_-_Estadio_do_Morumbi_1_-_panoramio.jpg
 *    - estadio2014: Hendless, "Estadio Morumbi 2014.jpg", CC BY-SA 4.0:
 *      inside: the camarote ring, the press canopy, a truss.
 *      https://commons.wikimedia.org/wiki/File:Estadio_Morumbi_2014.jpg
 *  - No lidar, NAIP or commercial imagery. Mapterhorn z12 terrain only.
 *
 * Invented or simplified: the seats are all red, as the recent aerial
 * shows them (the white and black of the pitch surround is ground, the
 * map's); the trusses are box trusses where the real ones are deeper space
 * frames; the cabin is a plain box; the "SÃO PAULO FUTEBOL CLUBE" letters
 * on the parapet, the ramps and the low annexes are left out. The truss
 * positions are read from one aerial (the east one partly hidden). Doubts:
 * every height (no published section found); the field depth below each
 * street.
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

export function build(L: Lod) {
  const B = bowl(75, 99.5, 2.2)
  const { P, outN, loft } = B
  const concrete = new Part(), red = new Part(), dark = new Part(), steel = new Part(), soffit = new Part(), lamp = new Part()
  const N = L.n, D = L.detail

  // --- The bowl: pitch wall, lower tier, the box ring (camarotes), upper tier, parapet.
  loft(concrete, N, [[0, 0], [0, 1.5]], 1)
  loft(red, N, rakeProfile(0, 1.5, 14, 9, D ? 16 : 0), 1)
  // the walkway behind the lower tier, the boxes' dark glazed front, their red fascia band and the lip under the upper tier
  loft(concrete, N, [[14, 9], [14.6, 9]], 1)
  loft(dark, N, [[14.6, 9], [14.6, 11.3]], 1)
  loft(red, N, [[14.6, 11.3], [14.2, 11.4], [14.2, 12.4], [14.6, 12.5]], 1)
  loft(concrete, N, [[14.6, 12.5], [16, 13]], 1)
  loft(red, N, rakeProfile(16, 13, 34.5, 31.5, D ? 22 : 0), 1)
  // parapet: inner face, top, outer fascia
  loft(concrete, N, [[34.5, 31.5], [34.5, 33], [36, 33], [36, 29.8]], 1)
  // the fascia's underside lip, then the raked soffit down and in to the concourse
  loft(soffit, N, [[36, 29.8], [35.4, 29.8], [27.4, 19.6], [25.5, 19.6]], 1)

  // --- The street facade (fachada, mtv): the dark concourse wall behind four deep floor bands.
  loft(dark, N, [[25.5, 0], [25.5, 19.6]], -1)
  for (const z of [4, 8.6, 13.2, 17.6]) loft(concrete, N, D ? [[25.5, z + 1.0], [28.2, z + 1.0], [28.2, z - 0.9], [25.5, z - 0.9]] : [[25.5, z + 1.0], [28.2, z + 1.0], [28.2, z - 0.9]], 1)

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
  aisle(48, 16.2, 13.2, 34.3, 31.3, D ? 0.95 : 0.12)
  aisle(24, 0.3, 1.6, 13.8, 8.9, D ? 7.5 / 16 + 0.1 : 0.12)

  // --- Vomitories: 24 concrete hoods with dark mouths, half-way up the upper tier, one in every other seat
  // block (mueseler: the pale boxes in the upper tier).
  for (let k = 0; k < 24; k++) {
    const t = (k / 24) * 2 * Math.PI + Math.PI / 48
    const o = outN(t, 24), c = P(23, t, 0), side: V3 = [-o[1], o[0], 0]
    const zf = 13 + (23 - 16) * (18.5 / 18.5) // seat height at d 23
    const front = vadd(c, vmul(o, -2.2))
    obox(concrete, c, o, side, 2.2, 2.4, zf - 2, zf + 2.2)
    face(dark, [vadd(front, vadd(vmul(side, -1.7), [0, 0, zf - 0.6])), vadd(front, vadd(vmul(side, 1.7), [0, 0, zf - 0.6])), vadd(front, vadd(vmul(side, 1.7), [0, 0, zf + 1.6])), vadd(front, vadd(vmul(side, -1.7), [0, 0, zf + 1.6]))].map((q) => vadd(q, vmul(o, -0.05))), vmul(o, -1))
  }

  // --- The press tribune on the west side: a long box at the front of the upper tier with a red roof
  // (mueseler: the red-roofed block on the far side; estadio2014: its canopy).
  {
    const t0 = Math.PI - 0.32, t1 = Math.PI + 0.32, m = D ? 16 : 8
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
  }

  // --- Radial ribs under the upper tier (one per bay), and the facade's piers.
  for (let k = 0; k < 72; k++) {
    const t = ((k + 0.5) / 72) * 2 * Math.PI
    const o = outN(t, 30)
    if (D) beam(soffit, [P(26.6, t, 18.4), P(35.0, t, 29.2)], 0.9, 2.2, [o[0], o[1], 0.3])
    else {
      // low model: the rib as its two sides and its underside, closed against the soffit
      const tg: V3 = [-o[1], o[0], 0], a = P(26.6, t, 19.6), b = P(35.4, t, 29.8), dn: V3 = [0, 0, -2.0]
      const sh = (q: V3, j: number): V3 => vadd(q, vmul(tg, j * 0.45))
      for (const j of [-1, 1]) face(soffit, [sh(a, j), sh(b, j), sh(vadd(b, dn), j), sh(vadd(a, dn), j)], vmul(tg, j))
      face(soffit, [sh(vadd(a, dn), -1), sh(vadd(b, dn), -1), sh(vadd(b, dn), 1), sh(vadd(a, dn), 1)], [o[0] * -0.8, o[1] * -0.8, -0.6])
    }
    if (D || k % 3 === 1) beam(concrete, [P(28.6, t, 0), P(28.6, t, 19.6)], k % 3 === 1 ? 1.6 : 0.9, 1.2, o)
  }

  // --- Floodlight trusses (mueseler, enio1, horcoff, patinhas, estadio2014): a straight box truss over the rim on
  // each long side, held up by two twin concrete pylons and, between them, a pylon carrying the old
  // scoreboard cabin, cantilevering on past the last pylon. The east one sits south of the centre line and
  // the west one north of it (mueseler).
  const trusses: Array<[number, number]> = [[-0.22, -1], [Math.PI - 0.12, 1]]
  for (const [tc, flip] of trusses) {
    const o = outN(tc, 38), tg: V3 = vmul([-o[1], o[0], 0], flip)
    const C = P(40.5, tc, 0) // far enough out that the inner columns clear the parapet (d 36)
    const along = (u: number, z: number): V3 => [C[0] + tg[0] * u, C[1] + tg[1] * u, z]
    const ZT = 46.5, H = 5.5, W = 5
    boxTruss(steel, along(-56, ZT), along(54, ZT), W, H, D ? 22 : 8, D, D ? 0.8 : 1.0, D ? 0.45 : 0.65)
    for (const [u, cabin] of [[-52, false], [-6, true], [36, false]] as const) {
      // twin columns either side of the truss, joined under it by a cross-head
      for (const j of [-1, 1]) {
        const f = vadd(along(u, 0), vmul(o, j * (W / 2 + 0.9)))
        beam(concrete, [f, [f[0], f[1], ZT - H]], 1.5, 1.5, tg)
      }
      beam(concrete, [vadd(along(u, ZT - H - 0.8), vmul(o, -(W / 2 + 1.7))), vadd(along(u, ZT - H - 0.8), vmul(o, W / 2 + 1.7))], 1.6, 1.6, [0, 0, 1])
      if (cabin) {
        // the cabin platform under the truss, with a dark screen face toward the pitch
        obox(soffit, along(u, 0), tg, o, 4.5, 3.2, ZT - H - 7.5, ZT - H - 1.6, soffit, false)
        const fc = vadd(along(u, 0), vmul(o, -3.25))
        face(dark, [vadd(fc, vadd(vmul(tg, -4), [0, 0, ZT - H - 7])), vadd(fc, vadd(vmul(tg, 4), [0, 0, ZT - H - 7])), vadd(fc, vadd(vmul(tg, 4), [0, 0, ZT - H - 2.2])), vadd(fc, vadd(vmul(tg, -4), [0, 0, ZT - H - 2.2]))], vmul(o, -1))
      }
    }
    // the lamp banks along the truss's inner bottom chord (horcoff, at night)
    const step = D ? 3.5 : 10.4
    for (let u = -52; u <= 52; u += step) {
      const c = vadd(along(u, 0), vmul(o, -(W / 2 + 0.7)))
      obox(lamp, c, tg, o, D ? 1.2 : 1.6, 0.6, ZT - H - 1.3, ZT - H + 0.3, lamp, false)
    }
  }

  // --- The video screen standing on the west rim, south of the truss (mueseler: a black board over the far stand).
  {
    const t = Math.PI + 0.1, o = outN(t, 35), tg: V3 = [-o[1], o[0], 0], c = P(35.2, t, 0)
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
    bearing: 354, elevation: 0, height: 47,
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
