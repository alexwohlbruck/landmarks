/**
 * Edifício do Parlamento Latino-Americano (Parlatino), Memorial da América
 * Latina, São Paulo — procedural, CC0-1.0, no textures.
 * bun generators/sao-paulo-memorial-parlatino.ts
 * Writes models/sao-paulo-memorial-parlatino.glb (low) and .detail.glb
 * (detail: the drum's glass in 1.6 m panels with a transom at each storey,
 * rounder curves, a finer dome).
 *
 * Oscar Niemeyer, added to the Memorial for the Latin American Parliament
 * (seat 1989-2007, pt.wikipedia). A black-glass drum under a white roof
 * crown. Frame: x east, y north; bearing 0. Anchor -46.663495, -23.526787,
 * the centre of the OSM outline way/171487609, a circle 42 m across,
 * height 20.6 m.
 *
 * The drum's glass to 16.4 m and the white roof band to 18.2 m are read off
 * p1 and p6 (the glass in tall panels about 1.6 m wide, in five storeys,
 * p5). The crown (rework 3, made bolder from p1, p3 and the aerial p7): ten
 * radial ribs are tall white walls, about 1 m thick, rising from 3.4 m above
 * the roof at the rim, where each ends in a flat-topped "ear" with a vertical
 * outer face (seen side-on as a block in p1, and as a triangle from below in
 * p3), to 6 m at the hub; between them a full white dome, 5 m high at the
 * hub, shows as a hump between each pair of ears from below (p3); a tall thin
 * blade stands at the hub (p2, p3, p6); a low parapet runs round the rim
 * (p7). The dome is floodlit from the rim at night and glows (p3).
 *
 * The entrance, on the west (p6, p1): a white canopy whose front edge is two
 * arches meeting in a point, like a gull's wings, springing from the
 * ground at each end and vaulting back to the drum. It stands where OSM maps
 * the annex way/520834177 (18 m across, 6 m deep, 5.4 m), which this model
 * therefore replaces; the small annex way/520834179 on the east (3.1 m)
 * stays on the map.
 *
 * Colours: black glass (pulled to charcoal), white concrete.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Memorial da América Latina, Oscar Niemeyer (5878280020).jpg — Arte Fora do Museu, CC BY 2.0
 *  p2 Parlatino.jpg — Nselmo, CC BY-SA 4.0
 *  p3 Parlamento Latino-Americano, Memorial 1.jpg — Dennis Fidalgo, CC BY-SA 2.0 (night)
 *  p4 Buergerplatz,NiemeyerS.P..jpg — JanManu, CC BY-SA 3.0
 *  p5 Parlamento Latino-Americano, Memorial 3.jpg — Priscila Darre, CC BY-SA 2.0
 *  p6 Antiga sede do Parlamento Latino Americano.jpg — Cfortsilva, CC BY-SA 4.0
 *  p7 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 * Look-only sources: none. Doubts: the rib count (ten) is read from one
 * oblique aerial; the dome's height (23.2 m at the hub), the ribs' and the
 * blade's (25 m) are estimated from p1 and p3 against the 16.4 m glass;
 * the canopy's arch heights (6.5 m, 2.1 m at the middle point) and its
 * 22.6 m width are read from p6, wider than the OSM annex.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { annulus, cylinder, finishModel } from './sao-paulo-ipiranga-west-kit'

const ID = 'sao-paulo-memorial-parlatino'
const R = 21, GLASS = 16.4, ROOF = 18.2

function build(D: boolean) {
  const white = new Part(), glass = new Part(), lamp = new Part(), frame = new Part()
  const NC = D ? 96 : 48

  // --- The drum, its white band and the roof deck.
  cylinder(glass, 0, 0, R, 0, GLASS, NC)
  cylinder(white, 0, 0, R + 0.5, GLASS, ROOF, NC)
  annulus(white, 0, 0, R - 0.01, R + 0.5, GLASS, false, NC)
  annulus(white, 0, 0, 0, R + 0.5, ROOF, true, NC)
  // The parapet round the roof's rim (p1, p3): a low upstand, its inner face seen from above.
  {
    const n = NC, r0 = R - 0.2, r1 = R + 0.5, z0 = ROOF, z1 = ROOF + 0.5
    for (let i = 0; i < n; i++) {
      const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
      const P = (a: number, r: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
      const ni = (a: number): V3 => [-Math.cos(a), -Math.sin(a), 0]
      white.tri(P(a1, r0, z0), P(a0, r0, z0), P(a0, r0, z1), undefined, undefined, undefined, [ni(a1), ni(a0), ni(a0)])
      white.tri(P(a1, r0, z0), P(a0, r0, z1), P(a1, r0, z1), undefined, undefined, undefined, [ni(a1), ni(a0), ni(a1)])
      white.quad(P(a0, r0, z1), P(a0, r1, z1), P(a1, r1, z1), P(a1, r0, z1))
    }
    cylinder(white, 0, 0, r1, ROOF, z1, n)
  }
  if (D) {
    // Tall glass panels about 1.6 m wide (p5): mullions round the drum, and a transom at each of the five storeys.
    const n = Math.round((2 * Math.PI * R) / 1.6)
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * (i + 0.5)) / n, c = Math.cos(a), s = Math.sin(a), w = 0.06, r = R + 0.05
      const nn: V3 = [c, s, 0]
      const P = (u: number, z: number): V3 => [c * r - s * u, s * r + c * u, z]
      frame.tri(P(-w, 0), P(w, 0), P(w, GLASS), undefined, undefined, undefined, [nn, nn, nn])
      frame.tri(P(-w, 0), P(w, GLASS), P(-w, GLASS), undefined, undefined, undefined, [nn, nn, nn])
    }
    for (let k = 1; k < 5; k++) {
      const z = (GLASS * k) / 5
      cylinder(frame, 0, 0, R + 0.04, z - 0.07, z + 0.07, NC)
    }
  }

  // --- The crown: a low dome cusped by radial ribs, ears at the rim, a blade at the hub.
  const NR = 10, RD = R - 1.2, DH = 5.0 // ribs; dome radius and height
  const domeZ = (r: number, a: number) => {
    // A full, round dome (seen from below as a hump between each pair of ribs, p3), cusped a little at the ribs.
    const t = Math.sqrt(Math.max(0, 1 - (r / RD) ** 2)), cusp = 1 - 0.2 * Math.abs(Math.sin((NR * a) / 2)) * (r / RD)
    return ROOF + DH * t * cusp
  }
  {
    const nr = D ? 10 : 6, na = NR * (D ? 8 : 4)
    for (let j = 0; j < nr; j++) for (let i = 0; i < na; i++) {
      const r0 = (RD * j) / nr, r1 = (RD * (j + 1)) / nr, a0 = (2 * Math.PI * i) / na, a1 = (2 * Math.PI * (i + 1)) / na
      const P = (r: number, a: number): V3 => [r * Math.cos(a), r * Math.sin(a), domeZ(r, a)]
      if (j === 0) lamp.tri(P(0, 0), P(r1, a0), P(r1, a1))
      else lamp.quad(P(r0, a0), P(r1, a0), P(r1, a1), P(r0, a1))
    }
  }
  for (let k = 0; k < NR; k++) {
    const a = (2 * Math.PI * (k + 0.25)) / NR, c = Math.cos(a), s = Math.sin(a)
    // The rib's side profile (r, z): from the hub down over the dome, then up into the ear at the rim.
    const prof: [number, number][] = [[0.8, ROOF + DH + 1.0], [R - 5.5, ROOF + 3.4], [R - 0.3, ROOF + 3.4], [R - 0.3, ROOF]]
    const w0 = 0.5, w1 = 1.1 // half-thickness at the hub and at the rim
    const P = (r: number, z: number, side: number): V3 => { const w = (w0 + (w1 - w0) * (r / R)) * side; return [c * r - s * w, s * r + c * w, z] }
    // Two flat sides and the top edge strip.
    for (const side of [-1, 1]) {
      const nn: V3 = [-s * side, c * side, 0]
      const pts = prof.map(([r, z]) => P(r, z, side))
      const floor = (r: number) => P(r, ROOF, side)
      for (let q = 0; q < prof.length - 1; q++) {
        const [ra] = prof[q], [rb] = prof[q + 1]
        if (Math.abs(rb - ra) < 1e-6) continue
        white.tri(floor(ra), floor(rb), pts[q + 1], undefined, undefined, undefined, [nn, nn, nn])
        white.tri(floor(ra), pts[q + 1], pts[q], undefined, undefined, undefined, [nn, nn, nn])
      }
    }
    {
      // The rib's inner end, facing the hub.
      const [r0, z0] = prof[0], nn: V3 = [-c, -s, 0]
      white.tri(P(r0, ROOF, 1), P(r0, ROOF, -1), P(r0, z0, -1), undefined, undefined, undefined, [nn, nn, nn])
      white.tri(P(r0, ROOF, 1), P(r0, z0, -1), P(r0, z0, 1), undefined, undefined, undefined, [nn, nn, nn])
    }
    for (let q = 0; q < prof.length - 1; q++) {
      const [ra, za] = prof[q], [rb, zb] = prof[q + 1]
      const dr = rb - ra, dz = zb - za, l = Math.hypot(dr, dz) || 1
      const nn: V3 = [(-dz / l) * c, (-dz / l) * s, dr / l]
      white.tri(P(ra, za, -1), P(rb, zb, -1), P(rb, zb, 1), undefined, undefined, undefined, [nn, nn, nn])
      white.tri(P(ra, za, -1), P(rb, zb, 1), P(ra, za, 1), undefined, undefined, undefined, [nn, nn, nn])
    }
  }
  // The blade at the hub (p2, p6).
  {
    const nn = (x: number, y: number): V3 => [x, y, 0]
    const hx = 1.0, hy = 0.35, z0 = ROOF + DH, z1 = 25.0
    const q = (a: V3, b: V3, c2: V3, d: V3, n: V3) => { white.tri(a, b, c2, undefined, undefined, undefined, [n, n, n]); white.tri(a, c2, d, undefined, undefined, undefined, [n, n, n]) }
    q([-hx, -hy, z0], [hx, -hy, z0], [hx, -hy, z1], [-hx, -hy, z1], nn(0, -1))
    q([hx, hy, z0], [-hx, hy, z0], [-hx, hy, z1], [hx, hy, z1], nn(0, 1))
    q([hx, -hy, z0], [hx, hy, z0], [hx, hy, z1], [hx, -hy, z1], nn(1, 0))
    q([-hx, hy, z0], [-hx, -hy, z0], [-hx, -hy, z1], [-hx, hy, z1], nn(-1, 0))
    q([-hx, -hy, z1], [hx, -hy, z1], [hx, hy, z1], [-hx, hy, z1], [0, 0, 1])
  }

  // --- The gull-wing entrance canopy on the west (p6), where OSM maps way/520834177.
  {
    const ac = Math.atan2(1.9, -21.0), c = Math.cos(ac), s = Math.sin(ac) // its axis, out from the drum
    const tx = -s, ty = c // across it
    const HW = 11.3, Hc = 6.5, ca = 5.5, aa = 5.8, depth = 6.0, T = 0.6
    const edge = (w: number) => { const cc = w < 0 ? -ca : ca, u = (w - cc) / aa; return Hc * Math.sqrt(Math.max(0, 1 - u * u)) }
    const n = D ? 28 : 14
    const ws = Array.from({ length: n + 1 }, (_, k) => -HW + (2 * HW * k) / n)
    // Out from the drum's surface (at each w) to the front edge.
    const rIn = (w: number) => Math.sqrt(Math.max(0, R * R - w * w)) - 0.2
    const P = (w: number, r: number, z: number): V3 => [c * r + tx * w, s * r + ty * w, z]
    const rows: V3[][] = [0, 0.5, 1].map((t) => ws.map((w) => P(w, rIn(w) + (R + depth - rIn(w)) * t, Math.max(0, edge(w)))))
    const outside: V3 = [c * (R + depth / 2), s * (R + depth / 2), 40]
    // The canopy's skin, drawn both sides, and its thick front edge.
    const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < n; j++) {
      const A = rows[i][j], B = rows[i + 1][j], C = rows[i + 1][j + 1], E = rows[i][j + 1]
      const u = sub(B, A), v = sub(E, A)
      let nn: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
      const l = Math.hypot(...nn) || 1
      nn = [nn[0] / l, nn[1] / l, nn[2] / l]
      if (nn[0] * (outside[0] - A[0]) + nn[1] * (outside[1] - A[1]) + nn[2] * (outside[2] - A[2]) < 0) nn = [-nn[0], -nn[1], -nn[2]]
      const m: V3 = [-nn[0], -nn[1], -nn[2]]
      white.tri(A, B, C, undefined, undefined, undefined, [nn, nn, nn]); white.tri(A, C, E, undefined, undefined, undefined, [nn, nn, nn])
      white.tri(A, C, B, undefined, undefined, undefined, [m, m, m]); white.tri(A, E, C, undefined, undefined, undefined, [m, m, m])
    }
    // The thick front edge: its outer face, its inner face 0.3 m back, and the soffit between them.
    const out: V3 = [c, s, 0], inn: V3 = [-c, -s, 0], rF = R + depth, rB = rF - 0.3, down: V3 = [0, 0, -1]
    const q = (A: V3, B: V3, C: V3, E: V3, nn: V3) => { white.tri(A, B, C, undefined, undefined, undefined, [nn, nn, nn]); white.tri(A, C, E, undefined, undefined, undefined, [nn, nn, nn]) }
    for (let j = 0; j < n; j++) {
      const a = ws[j], b = ws[j + 1], za = edge(a), zb = edge(b), la = Math.max(0, za - T), lb = Math.max(0, zb - T)
      q(P(a, rF, za), P(b, rF, zb), P(b, rF, lb), P(a, rF, la), out)
      q(P(b, rB, zb), P(a, rB, za), P(a, rB, la), P(b, rB, lb), inn)
      if (la > 0 || lb > 0) q(P(a, rF, la), P(b, rF, lb), P(b, rB, lb), P(a, rB, la), down)
    }
  }

  const lit = (p: V3) => (p[2] > GLASS ? 0.7 : 0)
  return [
    { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
    { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
    { part: lamp, material: { ...finish('niemeyer-white-discs', 0xe9e5dc), floodlight: () => 1 } },
    { part: frame, material: finish('glazing-frame', 0x6f757c) },
  ]
}

const extras = { osm: 'way/171487609', footprint: [48.5, 43], height: 25.0 }
await finishModel(ID, 'Parlamento Latino-Americano', build(false), extras, 5000)
await finishModel(ID, 'Parlamento Latino-Americano', build(true), extras, 40000, true)
