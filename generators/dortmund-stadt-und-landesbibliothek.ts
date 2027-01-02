/**
 * Stadt- und Landesbibliothek Dortmund (Mario Botta, opened 1999): a leaning
 * glass half-cone in front of a long red sandstone slab, joined by a glazed
 * bridge over an open passage. Low and detail models.
 *
 * Frame while drawing: x along the slab (east-north-east), y towards the
 * station, z up, metres; bearing 348. Origin 7.46088 E 51.51659 N. Heights are
 * given above sea level and lowered by DATUM (80.4 m).
 *
 * One model: cone and slab are two OSM buildings (way/1020283783, way/155858523)
 * that share the bridge above ground. Left to the map: way/229656270, the
 * underground station level that OSM draws below the lawn.
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/1020283783, 155858523, parts 1344685086 to
 *    1344685088 and 699177233 to 699177239.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2 solids. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Wikimedia Commons photos:
 *  - Dortmund - Stadt- und Landesbibliothek.jpg — Fred Romero from Paris, France, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Stadt-_und_Landesbibliothek.jpg
 *  - Dortmund - Stadt- und Landesbibliothek (1).jpg — Fred Romero from Paris, France, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Stadt-_und_Landesbibliothek_(1).jpg
 *  - Dortmund Stadt- und Landesbibliothek.jpg — Unukorno, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Stadt-_und_Landesbibliothek.jpg
 *  - Dortmund-Bibliothek-1-Asio.JPG — Asio otus, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Bibliothek-1-Asio.JPG
 *  - Dortmund-Bibliothek-2-Asio.JPG — Asio otus, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Bibliothek-2-Asio.JPG
 *  - Dortmund landesbibliothek.jpg — Klaus Graf, CC0
 *    https://commons.wikimedia.org/wiki/File:Dortmund_landesbibliothek.jpg
 *  - Max-von-der-Grün-Platz in Dortmund.jpg — MOs810, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Max-von-der-Gr%C3%BCn-Platz_in_Dortmund.jpg
 *  - Schauraum comic + cartoon, Dortmund 03.jpg — Joehawkins, CC0
 *    https://commons.wikimedia.org/wiki/File:Schauraum_comic_%2B_cartoon,_Dortmund_03.jpg
 *  - Stadtbibliothek Dortmund (1).jpg — Immanuel Giel, CC0
 *    https://commons.wikimedia.org/wiki/File:Stadtbibliothek_Dortmund_(1).jpg
 *  - Stadtbibliothek Dortmund (4).jpg — Immanuel Giel, CC0
 *    https://commons.wikimedia.org/wiki/File:Stadtbibliothek_Dortmund_(4).jpg
 *  - StLB Dortmund.jpg — Stadt- und Landesbibliothek Dortmund (uploaded by Nigredo), CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:StLB_Dortmund.jpg
 *  - Biblitohek-0013-entzerrt.jpg — Mathias Bigge, CC BY-SA 2.5
 *    https://commons.wikimedia.org/wiki/File:Biblitohek-0013-entzerrt.jpg
 *  - Biblitohek-0016.JPG — Mathias Bigge, CC BY-SA 2.5
 *    https://commons.wikimedia.org/wiki/File:Biblitohek-0016.JPG
 *  - Biblitohek-0017.JPG — Mathias Bigge, CC BY-SA 2.5
 *    https://commons.wikimedia.org/wiki/File:Biblitohek-0017.JPG
 *  - Dortmund-Innenstadt Bibliothek und RWE Tower.jpg — grafkoks2002, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Innenstadt_Bibliothek_und_RWE_Tower.jpg
 *  - Mit Wikipedia unterwegs Dortmund 01.jpg — Itti, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Mit_Wikipedia_unterwegs_Dortmund_01.jpg
 *  - Platz der Deutschen Einheit.jpg — Lucas Kaufmann, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Platz_der_Deutschen_Einheit.jpg
 *
 * Measured
 *  - Plan of both buildings (OSM; the slab's lowest south wall stands 0.5 m
 *    inside its outline, off the small service building way/474129869); roofs, steps, link, lantern and terrace
 *    (surface model); rim 96.65 m, inner edge 95.25, terrace 93.6, long block
 *    101.45, tall block 108.15 m above sea level.
 *  - Cone: 17 leaning and 16 standing triangles; outline radius 30.25 m at the
 *    head from OSM's corners, 26.4 m at the foot by fitting a camera to the
 *    2016 photo from the lawn (residuals about 1 to 4 px of 1280). The same camera gives
 *    the slots: 1.066 m apart, 2.35 m high, 3.70 m from row to row; and the
 *    two air shafts: 2 m thick, 5.8 m high.
 * Counted in photos: 17 rows of panes, middle bars over 8 rows, 57 slots in
 *    the long block's top row, 28 in the tall block's, 27 portholes, paired
 *    portholes in the end walls, bays of the end wedges.
 * Estimated: pane set back 0.5 m, soffit 84.45 m, depth of the arcade, pitch
 *    of its columns (6.4 m), slot pitch of the tall block (1.17 m), depth of
 *    the trenches behind the stepped south screens, rise of the bowed roofs.
 *    Which stones are lighter is random; the course height is read from photos.
 * Not seen in any photo: the south side (yard towards the savings bank) and
 *    most of the east gable. Built from the surface model and orthophoto as
 *    plain stone screens with dark trenches; no windows invented there.
 * The west end wedge copies the east one, mirrored; the photos show both ends
 *    of the leaning post but only one wedge close up.
 * Left out: parasols, shop signs, posters, blinds, books and columns behind
 *    the glass, the savings bank's old sign on the east gable.
 *
 * Night: cone, link, slots, portholes and shop fronts are lit (StLB
 *    Dortmund.jpg); the glass roofs stay dark. The real glow was greenish.
 * Ground: y = 0 is the lowest map terrain under the building; the square lies at 80.85 m.
 *    South of the slab the real ground and the map's terrain rise to 85.2 m
 *    and cover the foot of the wall. The two air shafts stand free on the lawn.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { at, bar, block, box, face, flat, panel, poly, railing, reveal, roofed, wall, type Face, type Rect, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

// ===== Heights: metres above sea level, turned into model heights ===========
const DATUM = 80.4
const Z = (asl: number) => asl - DATUM
const STREET = Z(80.85) // the square and the lawn
const SOFFIT = Z(84.45) // underside of the slab and of the link
const DECK = Z(93.6) // flat roof inside the glass ring and over the link
const RIM = Z(96.65), INNER = Z(95.25) // glass ring: outer edge, inner edge
const GLASS0 = Z(81.35), GLASS1 = Z(96.2) // facade glass, foot and head
const TOPS = [20.6, 16.88, 13.18, 9.48].map((h: number) => Z(79 + h)) // heads of the four rows of slots
const SLOT = 2.35 // height of a slot
const WTOP = Z(101.45), ETOP = Z(108.15) // parapets of the long and the tall block

// ===== The cone: 17 leaning triangles and 16 standing ones =================
const C: XY = [-1.7, -10.45], R = 30.25, RB = 26.39, RI = 17, ROWS = 17
const rad = (d: number) => (d * Math.PI) / 180
const polar = (r: number, deg: number): XY => [C[0] + r * Math.cos(rad(deg)), C[1] + r * Math.sin(rad(deg))]
const head = (k: number) => polar(R, -5.625 + 11.25 * k) // k 0..17, east to west
const foot = (k: number): XY => { const p = polar(RB, 11.25 * k); return k === 0 || k === 16 ? [p[0], -10.6] : p }
const ENDX = [15.3, -18.7] // inner ends of the glass ring

// ===== The slab ============================================================
const N = -17, S = -29.6, X0 = -68.4, XW = -5.2, XE = 1.4, X1 = 37.1
const LINK: XY = [-12.4, 9.1]

const V = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cr = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l] }
const add = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]

/** A flat glazing bar on a leaning pane: from p to q, `w` wide, standing `d` off the plane with normal n. */
function strip(part: Part, p: V3, q: V3, n: V3, w: number, d: number) {
  const u = norm(cr(n, minus(q, p))), h = w / 2
  const c = (a: V3, s: number, o: number) => add(add(a, u, s * h), n, o)
  poly(part, [c(p, -1, d), c(q, -1, d), c(q, 1, d), c(p, 1, d)], n)
  for (const s of [-1, 1]) poly(part, [c(p, s, 0), c(q, s, 0), c(q, s, d), c(p, s, d)], [u[0] * s, u[1] * s, u[2] * s])
}
/** An upright round shaft. */
function shaft(part: Part, x: number, y: number, z0: number, z1: number, r: number, n: number, top = false) {
  const c = (i: number, z: number): V3 => [x + r * Math.cos((2 * Math.PI * i) / n), y + r * Math.sin((2 * Math.PI * i) / n), z]
  for (let i = 0; i < n; i++) { const m = (2 * Math.PI * (i + 0.5)) / n; poly(part, [c(i, z0), c(i + 1, z0), c(i + 1, z1), c(i, z1)], [Math.cos(m), Math.sin(m), 0]) }
  if (top) poly(part, Array.from({ length: n }, (_: unknown, i: number) => c(i, z1)), [0, 0, 1])
}
/** Repeatable scatter for the lighter stones. */
function dice(seed: number) { let s = Math.abs(seed) * 7919 + 17; return () => { s = (s * 16807) % 2147483647; return s / 2147483647 } }

export function build(detail: boolean) {
  const stone = new Part(), pale = new Part(), steel = new Part(), win = new Part(), green = new Part(), roof = new Part()
  const up: V3 = [0, 0, 1], down: V3 = [0, 0, -1]

  // ----- the glass cone
  const T3 = (k: number, z = GLASS1): V3 => at(head(k), z), B3 = (k: number, z = GLASS0): V3 => at(foot(k), z)
  const glazed = (a: V3, b: V3, apex: V3) => { // a, b: the level edge; apex: the point above or below it
    let n = norm(cr(minus(b, a), minus(apex, a)))
    const m: V3 = [(a[0] + b[0] + apex[0]) / 3 - C[0], (a[1] + b[1] + apex[1]) / 3 - C[1], 0]
    if (n[0] * m[0] + n[1] * m[1] < 0) n = [-n[0], -n[1], -n[2]]
    poly(green, [a, b, apex], n)
    const step = detail ? 1 : 4
    for (let r = step; r < ROWS; r += step) strip(steel, V(a, apex, r / ROWS), V(b, apex, r / ROWS), n, detail ? 0.09 : 0.16, 0.08)
    const mid = V(a, b, 0.5), full = 8 / ROWS // the middle bar stops half-way
    if (detail) strip(steel, mid, V(mid, apex, full), n, 0.09, 0.1)
    return n
  }
  for (let k = 0; k < 17; k++) glazed(T3(k), T3(k + 1), B3(k))
  for (let k = 0; k < 16; k++) glazed(B3(k), B3(k + 1), T3(k + 1))
  const seam = detail ? 0.24 : 0.34
  for (let k = 0; k <= 16; k++) {
    if (k > 0) bar(steel, T3(k, GLASS1 + 0.1), B3(k, GLASS0 - 0.1), seam, false)
    if (k < 16) bar(steel, T3(k + 1, GLASS1 + 0.1), B3(k, GLASS0 - 0.1), seam, false)
  }
  // foot of the wall and the paving's edge
  for (let k = 0; k < 16; k++) {
    const F = face(foot(k), foot(k + 1)), a = foot(k), b = foot(k + 1), g = 0.12
    const o = (p: XY): XY => { const l = Math.hypot(p[0] - C[0], p[1] - C[1]); return [C[0] + ((p[0] - C[0]) * (l + g)) / l, C[1] + ((p[1] - C[1]) * (l + g)) / l] }
    poly(steel, [at(o(a), 0), at(o(b), 0), at(o(b), GLASS0 + 0.05), at(o(a), GLASS0 + 0.05)], [F.n[0], F.n[1], 0])
    poly(steel, [at(o(a), GLASS0 + 0.05), at(o(b), GLASS0 + 0.05), at(b, GLASS0 + 0.05), at(a, GLASS0 + 0.05)], up)
  }
  // rim, glass roof falling to the inner edge, inner wall
  const outer = Array.from({ length: 18 }, (_: unknown, k: number) => head(k))
  const inner = outer.map((_: XY, k: number): XY => (k === 0 ? [ENDX[0], -10.6] : k === 17 ? [ENDX[1], -10.6] : polar(RI, -5.625 + 11.25 * k)))
  const off = (k: number, d: number): XY => { const p = outer[k], l = R; return [p[0] + ((p[0] - C[0]) * d) / l, p[1] + ((p[1] - C[1]) * d) / l] }
  for (let k = 0; k < 17; k++) {
    const F = face(outer[k], outer[k + 1]), nn: V3 = [F.n[0], F.n[1], 0], ni: V3 = [-F.n[0], -F.n[1], 0], z0 = GLASS1 - 0.02
    const [a, b, c, d] = [off(k, 0.14), off(k + 1, 0.14), off(k + 1, -0.3), off(k, -0.3)]
    poly(steel, [at(a, z0), at(b, z0), at(b, RIM), at(a, RIM)], nn)
    poly(steel, [at(outer[k], z0), at(outer[k + 1], z0), at(b, z0), at(a, z0)], down)
    poly(steel, [at(a, RIM), at(b, RIM), at(c, RIM), at(d, RIM)], up)
    const zr = RIM - 0.16
    poly(steel, [at(d, RIM), at(c, RIM), at(c, zr), at(d, zr)], ni)
    const p = at(inner[k], INNER), q = at(inner[k + 1], INNER)
    roof.tri(at(d, zr), at(c, zr), q); roof.tri(at(d, zr), q, p)
    poly(steel, [p, q, at(inner[k + 1], DECK), at(inner[k], DECK)], ni)
    // bars on the glass roof: one on every seam, cross bars between them
    const n = norm(cr(minus(at(c, zr), at(d, zr)), minus(q, at(d, zr)))), nz: V3 = n[2] < 0 ? [-n[0], -n[1], -n[2]] : n
    if (k > 0) strip(steel, at(off(k, -0.2), zr - 0.01), p, nz, detail ? 0.14 : 0.26, 0.09)
    const rows = detail ? 5 : 1
    for (let r = 1; r < rows; r++) strip(steel, V(at(d, zr), p, r / rows), V(at(c, zr), q, r / rows), nz, detail ? 0.08 : 0.2, 0.075)
    if (detail) { strip(steel, at(off(k, -0.25), zr), q, nz, 0.1, 0.085) }
  }
  // the two ends: a glass wedge between the leaning steel and a stone wall with portholes
  for (const e of [0, 1]) {
    const sgn = e ? -1 : 1, t = outer[e ? 17 : 0], b = foot(e ? 16 : 0), i: XY = [ENDX[e], -10.6]
    const a = at(t, GLASS1), g = at(i, INNER - 0.05), apex = at(b, GLASS0)
    let n = norm(cr(minus(g, a), minus(apex, a))); if (n[1] > 0) n = [-n[0], -n[1], -n[2]]
    poly(green, [a, g, apex], n)
    const step = detail ? 1 : 4
    for (let r = step; r < ROWS; r += step) strip(steel, V(a, apex, r / ROWS), V(g, apex, r / ROWS), n, detail ? 0.09 : 0.16, 0.08)
    if (detail) for (const s of [1 / 3, 2 / 3]) strip(steel, V(a, g, s), V(apex, g, s), n, 0.09, 0.1)
    // head of the wedge under the roof's edge
    poly(steel, [at(t, RIM), at(i, INNER + 0.35), at(i, INNER - 0.05), at(t, GLASS1 - 0.02)], n)
    { const h = add([0, 0, 0], n, 0.14), A = at(t, RIM), I = at(i, INNER + 0.35), o = (p: V3): V3 => [p[0] + h[0], p[1] + h[1], p[2]]
      poly(steel, [o(A), o(I), o(at(i, INNER - 0.2)), o(at(t, GLASS1 - 0.15))], n); poly(steel, [o(A), o(I), [I[0], I[1] + 0.3, I[2]], [A[0], A[1] + 0.3, A[2]]], up)
      poly(steel, [o(at(i, INNER - 0.2)), o(at(t, GLASS1 - 0.15)), at(t, GLASS1 - 0.15), at(i, INNER - 0.2)], down)
      poly(steel, [[I[0], I[1] + 0.3, I[2]], [A[0], A[1] + 0.3, A[2]], [A[0], A[1] + 0.3, RIM - 0.5], [I[0], I[1] + 0.3, INNER - 0.3]], [0, 1, 0])
      poly(steel, [o(I), [I[0], I[1] + 0.3, I[2]], [I[0], I[1] + 0.3, INNER - 0.3], o(at(i, INNER - 0.2))], [-sgn, 0, 0])
      poly(steel, [at(t, GLASS1 - 0.15), at(i, INNER - 0.2), [I[0], I[1] + 0.3, INNER - 0.3], [A[0], A[1] + 0.3, RIM - 0.5]], down) }
    // the heavy leaning post, from the ground to just over the rim
    const low = V(a, apex, 1 + (GLASS0 - 0.12) / (GLASS1 - GLASS0)), high = V(apex, a, 1 + 0.75 / (GLASS1 - GLASS0))
    bar(steel, low, high, detail ? 0.62 : 0.7)
    if (detail) for (const s of [-1, 1]) bar(steel, add(low, [s * 0.3, -s * 0.3 * sgn, 0], 1), add(high, [s * 0.3, -s * 0.3 * sgn, -0.45], 1), 0.4)
    // stone wall, up to the terrace, cut along the wedge
    const top = DECK + 0.35, k = (INNER - top) / (INNER - GLASS0), cut: XY = [ENDX[e] + (b[0] - ENDX[e]) * k, -10.6], l = LINK[e ? 0 : 1]
    poly(stone, [[l, -10.6, 0], [b[0], -10.6, 0], [b[0], -10.6, GLASS0], [cut[0], -10.6, top], [l, -10.6, top]], [0, -1, 0])
    poly(steel, [[ENDX[e], -10.6, top], [cut[0], -10.6, top], [ENDX[e], -10.6, INNER + 0.05]], [0, -1, 0]) // between coping and wedge
    poly(stone, [[l, -10.6, top], [cut[0], -10.6, top], [cut[0], -10.25, top], [l, -10.25, top]], up)
    poly(stone, [[l, -10.25, top], [cut[0], -10.25, top], [cut[0], -10.25, DECK - 0.1], [l, -10.25, DECK - 0.1]], [0, 1, 0])
    poly(stone, [[l, -10.6, DECK - 0.1], [l, -10.25, DECK - 0.1], [l, -10.25, top], [l, -10.6, top]], [-sgn, 0, 0])
    strip(steel, [cut[0], -10.6, top], [b[0], -10.6, GLASS0], [0, -1, 0], detail ? 0.16 : 0.3, 0.12)
    const F = e ? face([-40, -10.6], [40, -10.6]) : face([-40, -10.6], [40, -10.6]), pr = detail ? 0.27 : 0.36
    for (const z of [92.5, 88.8, 85.1]) for (const d of [-0.42, 0.42]) disc(win, steel, F, 40 + l + sgn * 2.9 + d, Z(z), pr, detail)
    if (detail) scatter(pale, F, (s: number, z: number) => { const x = s - 40; const xe = z < GLASS0 ? b[0] : ENDX[e] + (b[0] - ENDX[e]) * ((INNER - z) / (INNER - GLASS0)); return sgn * (x - l) > 0.3 && sgn * (xe - x) > 0.4 && Math.abs(sgn * (x - l) - 2.9) > 0.95 }, 40 + Math.min(l, b[0]), 40 + Math.max(l, b[0]), Z(81.6), DECK, 9 + e, 46)
  }

  /** A round window in a flat wall: a dark ring standing proud and the pane in it. */
  function disc(pane: Part, rim: Part, F: Face, s: number, z: number, r: number, ring: boolean) {
    const n = ring ? 12 : 8, c = (q: number, i: number, d: number) => F.P(s + q * Math.cos((2 * Math.PI * i) / n), z + q * Math.sin((2 * Math.PI * i) / n), d), nn: V3 = [F.n[0], F.n[1], 0]
    poly(pane, Array.from({ length: n }, (_: unknown, i: number) => c(r, i, 0.065)), nn)
    for (let i = 0; i < n; i++) {
      const m = (2 * Math.PI * (i + 0.5)) / n, o: V3 = [F.t[0] * Math.cos(m), F.t[1] * Math.cos(m), Math.sin(m)], q = r + 0.07, h = ring ? 0.105 : 0.065
      if (!ring) { poly(rim, [c(r, i, 0), c(r, i + 1, 0), c(r, i + 1, h), c(r, i, h)], o); continue }
      poly(rim, [c(r, i, h), c(r, i + 1, h), c(q, i + 1, h), c(q, i, h)], nn)
      poly(rim, [c(q, i, 0), c(q, i + 1, 0), c(q, i + 1, h), c(q, i, h)], o)
      poly(rim, [c(r, i, 0.065), c(r, i + 1, 0.065), c(r, i + 1, h), c(r, i, h)], [-o[0], -o[1], -o[2]])
    }
  }
  /** Lighter blocks standing a little proud in the stone's 0.41 m courses. */
  function scatter(part: Part, F: Face, ok: (s: number, z: number) => boolean, s0: number, s1: number, z0: number, z1: number, seed: number, count: number) {
    const d = dice(seed), H = 0.412, used: Record<string, boolean> = {}
    for (let i = 0; i < count; i++) {
      const w = 0.8 + 2.2 * d(), s = s0 + d() * (s1 - s0 - w), j = Math.floor((d() * (z1 - z0 - H)) / H), z = z0 + j * H
      const c0 = Math.floor(s / 0.5) - 1, c1 = Math.floor((s + w) / 0.5) + 1
      let free = z + H < z1 && [0, 0.25, 0.5, 0.75, 1].every((k: number) => ok(s + w * k, z) && ok(s + w * k, z + H))
      for (let c = c0; c <= c1; c++) for (const e of [-1, 0, 1]) if (used[`${j + e},${c}`]) free = false
      if (!free) continue
      for (let c = c0; c <= c1; c++) used[`${j},${c}`] = true
      box(part, F, s, s + w, z + 0.02, z + H - 0.02, 0, 0.06)
    }
  }

  // ----- the terrace inside the ring and the roof of the link
  {
    const p: XY[] = [[LINK[0], N], [LINK[1], N], [LINK[1], -10.6], ...inner, [LINK[0], -10.6]]
    flat(roof, p, DECK)
    for (const e of [0, 1]) { const x = LINK[e], s = e ? -1 : 1; poly(steel, [[x, -10.6, DECK - 0.05], [x + s * 0.3, -10.6, DECK - 0.05], [x + s * 0.3, -10.6, DECK + 0.3], [x, -10.6, DECK + 0.3]], [0, 1, 0]); poly(steel, [[x, N, DECK + 0.3], [x, -10.6, DECK + 0.3], [x + s * 0.3, -10.6, DECK + 0.3], [x + s * 0.3, N, DECK + 0.3]], up); poly(steel, [[x + s * 0.3, N, DECK + 0.3], [x + s * 0.3, -10.6, DECK + 0.3], [x + s * 0.3, -10.6, DECK], [x + s * 0.3, N, DECK]], [s, 0, 0]) }
    // track of the cleaning crane: two curved rails with ties, and the crane's arm
    const zr = DECK + 0.45, r0 = 13.4, r1 = 15.9, n = 18
    if (detail) for (let i = 0; i < n; i++) for (const r of [r0, r1]) bar(steel, at(polar(r, 6 + (168 * i) / n), zr), at(polar(r, 6 + (168 * (i + 1)) / n), zr), 0.16, i === 0 || i === n - 1)
    if (detail) for (let i = 0; i <= n; i++) {
      const g = 6 + (168 * i) / n, a = polar(r0, g), b = polar(r1, g)
      bar(steel, at(a, zr), at(b, zr), 0.14, false)
      for (const q of [a, b]) bar(steel, at(q, DECK - 0.05), at(q, zr), 0.14, false)
    }
    const A: V3 = [-4.9, -1.7, Z(97.4)], B: V3 = [12.6, -2.3, Z(97.4)]
    if (detail) {
      for (const [dy, dz] of [[-0.35, 0], [0.35, 0], [0, 0.6]]) bar(roof, [A[0], A[1] + dy, A[2] + dz], [B[0], B[1] + dy, B[2] + dz], 0.13)
      for (let i = 0; i < 14; i++) { const p0 = V(A, B, i / 14), p1 = V(A, B, (i + 0.5) / 14), p2 = V(A, B, (i + 1) / 14); for (const dy of [-0.35, 0.35]) { bar(roof, [p0[0], p0[1] + dy, p0[2]], [p1[0], p1[1], p1[2] + 0.6], 0.08, false); bar(roof, [p1[0], p1[1], p1[2] + 0.6], [p2[0], p2[1] + dy, p2[2]], 0.08, false) } bar(roof, [p0[0], p0[1] - 0.35, p0[2]], [p0[0], p0[1] + 0.35, p0[2]], 0.08, false) }
    } else bar(roof, [A[0], A[1], A[2] + 0.25], [B[0], B[1], B[2] + 0.25], 0.6)
    block(steel, 11.3, 12.2, -2.7, -1.8, DECK - 0.05, Z(97.3), 'b'); block(steel, 10.7, 12.8, -3.3, -1.2, DECK - 0.05, DECK + 0.9, 'b')
    if (detail) for (const x of [-17.3, 14]) block(roof, x - 0.6, x + 0.6, -9.6, -8.4, DECK - 0.05, DECK + 1.0, 'b')
  }
  /** A bowed glass roof with its lens-shaped end truss. */
  function bow(x0: number, x1: number, y0: number, y1: number, z: number, rise: number, base: number, ends: number[]) {
    if (y0 > y1) [y0, y1] = [y1, y0]
    const n = detail ? 10 : 6, L = x1 - x0, h = (x: number) => z + rise * (1 - ((2 * (x - x0)) / L - 1) ** 2)
    const xs = Array.from({ length: n + 1 }, (_: unknown, i: number) => x0 + (L * i) / n), t = 0.16
    for (let i = 0; i < n; i++) {
      const [a, b] = [xs[i], xs[i + 1]], nn: V3 = [h(a) - h(b), 0, b - a]
      poly(roof, [[a, y0, h(a)], [b, y0, h(b)], [b, y1, h(b)], [a, y1, h(a)]], nn)
      poly(roof, [[a, y0, h(a) - t], [b, y0, h(b) - t], [b, y1, h(b) - t], [a, y1, h(a) - t]], [-nn[0], 0, -nn[2]])
      for (const [y, s] of [[y0, -1], [y1, 1]] as XY[]) poly(steel, [[a, y, h(a) - t], [b, y, h(b) - t], [b, y, h(b)], [a, y, h(a)]], [0, s, 0])
      if (i % 2 === 1 && detail) {
        strip(steel, [a, y0 + 0.02, h(a)], [a, y1 - 0.02, h(a)], up, 0.1, 0.08)
        for (const [y, s] of [[y0 + 0.02, -1], [y1 - 0.02, 1]] as XY[]) poly(steel, [[a - 0.05, y, h(a) - 0.03], [a + 0.05, y, h(a) - 0.03], [a + 0.05, y, h(a) + 0.08], [a - 0.05, y, h(a) + 0.08]], [0, s, 0])
      }
    }
    for (const x of [x0, x1]) poly(steel, [[x, y0, z - t], [x, y1, z - t], [x, y1, z], [x, y0, z]], [x === x0 ? -1 : 1, 0, 0])
    if (detail) for (let k = 1; k < 5; k++) for (let i = 0; i < n; i++) strip(steel, [xs[i], y0 + ((y1 - y0) * k) / 5, h(xs[i])], [xs[i + 1], y0 + ((y1 - y0) * k) / 5, h(xs[i + 1])], up, 0.08, 0.065)
    // glazed box under it
    const i0 = x0 + 0.7, i1 = x1 - 0.7, a = Math.min(y0, y1) + 0.35, b = Math.max(y0, y1) - 0.35, zt = z - 0.25
    const ring: XY[] = [[i0, a], [i1, a], [i1, b], [i0, b]]
    ring.forEach((p: XY, i: number) => { const F = face(p, ring[(i + 1) % 4]); panel(green, F, { s0: 0, s1: F.L, z0: base, z1: zt }, 0); const m = Math.max(2, Math.round(F.L / (detail ? 1.4 : 2.8))); for (let k = 0; k <= m; k++) box(steel, F, Math.max(0, (F.L * k) / m - 0.06), Math.min(F.L, (F.L * k) / m + 0.06), base, zt, 0, 0.08, 'b') })
    flat(steel, ring, zt)
    for (const y of ends) {
      const zz = (x: number) => z - 0.18 * rise * (1 - ((2 * (x - x0)) / L - 1) ** 2) - t - 0.02
      for (let i = 0; i < n; i++) bar(steel, [xs[i], y, zz(xs[i])], [xs[i + 1], y, zz(xs[i + 1])], detail ? 0.12 : 0.2)
      if (detail) for (let i = 1; i < n; i++) bar(steel, [xs[i], y, zz(xs[i])], [xs[i + (i % 2 ? 1 : 0)], y, h(xs[i + (i % 2 ? 1 : 0)]) - 0.1], 0.07)
    }
  }
  bow(-5.7, 2.1, -10.2, N - 0.05, Z(95.75), 0.95, DECK - 0.05, [-10.0])

  // ----- the link: a glazed bridge over the passage, with the library's name
  for (const e of [0, 1]) {
    const x = LINK[e], F = e ? face([x, N], [x, -10.6]) : face([x, -10.6], [x, N]), sill = Z(85.4), tb = DECK + 0.3
    panel(green, F, { s0: 0, s1: F.L, z0: sill, z1: tb }, 0)
    box(steel, F, 0, F.L, SOFFIT, sill, 0, 0.12, 'lr')
    box(steel, F, 0, F.L, tb - 0.35, tb, 0, 0.12, 'lr')
    const m = detail ? 9 : 3
    for (let i = 1; i < m; i++) { const z = sill + ((tb - 0.35 - sill) * i) / m, w = detail ? 0.045 : 0.08; box(steel, F, 0, F.L, z - w, z + w, 0, 0.08, 'lr') }
    for (const s of [0.09, F.L / 2, F.L - 0.09]) box(steel, F, s - 0.09, s + 0.09, sill, tb - 0.35, 0, 0.1, 'tb')
    if (detail) name(roof, { ...F, P: (s: number, z: number, d: number): V3 => F.P(s, z, d + 0.12) }, 0.75, SOFFIT + 0.27, 4.9)
  }
  // passage: soffit, glazed library front, step of paving
  flat(steel, [[LINK[0], N], [LINK[1], N], [LINK[1], -10.6], [LINK[0], -10.6]], SOFFIT, false)
  {
    const F = face([LINK[0], -10.6], [LINK[1], -10.6])
    panel(stone, F, { s0: 0, s1: F.L, z0: 0, z1: SOFFIT }, 0)
    front(F, 0.4, F.L - 0.4, detail ? 8 : 4, 0)
  }
  /** A shop or entrance front: a dark frame with panes standing in it. */
  function front(F: Face, s0: number, s1: number, bays: number, d: number) {
    const z1 = SOFFIT - 0.12, z0 = STREET + 0.1
    box(steel, F, s0, s1, 0, z1, d, d + 0.1)
    const w = (s1 - s0) / bays
    for (let i = 0; i < bays; i++) {
      const a = s0 + w * i + 0.09, b = s0 + w * (i + 1) - 0.09
      if (detail) { box(win, F, a, b, z0 + 0.05, STREET + 2.35, d + 0.1, d + 0.17); box(win, F, a, b, STREET + 2.5, z1 - 0.1, d + 0.1, d + 0.17) }
      else box(win, F, a, b, z0, z1 - 0.15, d + 0.1, d + 0.17)
    }
  }

  // ----- the slab: windows of the north face
  const northS = (x: number) => X1 - x // position along the north face
  const NF = face([X1, N], [X0, N])
  const slotsW = Array.from({ length: 57 }, (_: unknown, k: number) => -66.54 + 1.066 * k)
  const slotsE = Array.from({ length: 28 }, (_: unknown, k: number) => 3.3 + 1.172 * k)
  const free = (x: number, r: number) => r === 0 || x < LINK[0] - 0.8 || x > LINK[1] + 0.8 // rows 2 to 4 stop at the link
  const north = (x0: number, x1: number, xs: number[], top: number) => {
    const s0 = northS(x1), s1 = northS(x0), w = detail ? 0.23 : 0.42
    const use = detail ? xs : xs.filter((_: number, i: number) => i % 2 === 0)
    const holes: Rect[] = []
    TOPS.forEach((t: number, r: number) => { for (const x0 of use) { const x = detail ? x0 : x0 + (xs[1] - xs[0]) / 2; if (free(x, r) && x < x1 - 1) holes.push({ s0: northS(x) - w, s1: northS(x) + w, z0: t - SLOT, z1: t }) } })
    if (detail) {
      wall(stone, NF, s0, s1, SOFFIT, top, holes)
      for (const h of holes) {
        reveal(stone, NF, h, -0.5, 0); panel(win, NF, h, -0.5)
        box(steel, NF, h.s0, h.s1, h.z0 + 0.45, h.z0 + 0.53, -0.5, -0.38, 'lrb')
      }
    } else {
      panel(stone, NF, { s0, s1, z0: SOFFIT, z1: top }, 0)
      for (const h of holes) panel(win, NF, h, 0.065)
    }
    // lighter stones: in the walls between the rows of slots
    const clear = (s: number, z: number) => { const x = X1 - s; return !(x > -6.3 && x < 2.7 && z < Z(97.6)) && z > SOFFIT + 0.05 && (z > DECK + 0.3 || x < LINK[0] - 0.4 || x > LINK[1] + 0.4) && !holes.some((h: Rect) => s > h.s0 - 0.25 && s < h.s1 + 0.25 && z > h.z0 - 0.07 && z < h.z1 + 0.05) }
    if (detail) scatter(pale, NF, (s: number, z: number) => clear(s, z) && !(top > WTOP + 1 && Math.abs(z - Z(102.2)) < 0.8), s0 + 0.1, s1 - 0.1, SOFFIT, top - 0.4, x0 < 0 ? 3 : 4, x0 < 0 ? 620 : 420)
    else for (const t of TOPS.slice(0, 3)) for (const [a, b, dz] of [[0.04, 0.3, 0.75], [0.36, 0.63, 0.3], [0.7, 0.95, 0.75]]) { const p = s0 + (s1 - s0) * a, q = s0 + (s1 - s0) * b, z = t - SLOT - dz; if (clear(p, z) && clear(q, z) && clear((p + q) / 2, z)) box(pale, NF, p, q, z - 0.2, z + 0.2, 0, 0.06) }
  }
  north(X0, XW, slotsW, WTOP)
  north(XE, X1, slotsE, ETOP)
  // the row of portholes over the tall block's slots
  for (let k = 0; k < 27; k += detail ? 1 : 2) disc(win, steel, NF, northS(3.6 + 1.196 * k), Z(102.2), detail ? 0.27 : 0.4, detail)

  // ----- ground floor: glass set back behind round stone columns
  {
    const back = -19.0, F = face([X1 - 0.8, back], [X0 + 0.8, back])
    flat(steel, [[X0 + 0.8, back], [X1 - 0.8, back], [X1 - 0.8, N], [X0 + 0.8, N]], SOFFIT, false)
    panel(stone, F, { s0: 0, s1: F.L, z0: 0, z1: SOFFIT }, 0)
    for (const [x, s] of [[X0 + 0.8, 1], [X1 - 0.8, -1]] as XY[]) poly(stone, [[x, N, 0], [x, back, 0], [x, back, SOFFIT], [x, N, SOFFIT]], [s, 0, 0])
    for (const [a, b] of [[X0, X0 + 0.8], [X1 - 0.8, X1]] as XY[]) panel(stone, NF, { s0: northS(b), s1: northS(a), z0: 0, z1: SOFFIT }, 0)
    const cols = Array.from({ length: 17 }, (_: unknown, k: number) => -65.7 + 6.396 * k).filter((x: number) => x < X1 - 2)
    for (const x of cols) shaft(stone, x, N - 0.55, 0, SOFFIT, 0.42, detail ? 12 : 6)
    const edges = [X0 + 0.8, ...cols, X1 - 0.8]
    for (let i = 0; i + 1 < edges.length; i++) { const a = edges[i] + 0.35, b = edges[i + 1] - 0.35, o = X1 - 0.8; if (b - a > 1.2) front(F, o - b, o - a, Math.max(1, Math.round((b - a) / (detail ? 1.45 : 2.9))), 0) }
  }

  // ----- roofs, stepped south side, blank gables
  type Step = { a: number; b: number; top: number } // a stone screen from y = a (north) to b (south)
  const stepped = (x0: number, x1: number, y: number, top: number, steps: Step[], close: (k: number) => [boolean, boolean]) => {
    const e = 0.45, deep = 2.2
    const south = (yy: number, a: number, b: number, z0: number, z1: number) => { const F = face([a, yy], [b, yy]); panel(stone, F, { s0: 0, s1: F.L, z0, z1 }, 0) }
    let py = y, pt = top
    steps.forEach((s: Step, k: number) => {
      const ends = close(k), i0 = ends[0] ? x0 + e : x0, i1 = ends[1] ? x1 - e : x1, fl = s.top - deep
      south(py, x0, x1, s.top, pt); south(py, i0, i1, fl, s.top)
      poly(steel, [[i0, py, fl], [i1, py, fl], [i1, s.a, fl], [i0, s.a, fl]], up)
      poly(stone, [[i0, s.a, fl], [i1, s.a, fl], [i1, s.a, s.top], [i0, s.a, s.top]], [0, 1, 0])
      poly(stone, [[x0, s.a, s.top], [x1, s.a, s.top], [x1, s.b, s.top], [x0, s.b, s.top]], up)
      if (ends[0]) { poly(stone, [[i0, py, fl], [i0, s.a, fl], [i0, s.a, s.top], [i0, py, s.top]], [1, 0, 0]); poly(stone, [[x0, py, s.top], [i0, py, s.top], [i0, s.a, s.top], [x0, s.a, s.top]], up) }
      if (ends[1]) { poly(stone, [[i1, py, fl], [i1, s.a, fl], [i1, s.a, s.top], [i1, py, s.top]], [-1, 0, 0]); poly(stone, [[i1, py, s.top], [x1, py, s.top], [x1, s.a, s.top], [i1, s.a, s.top]], up) }
      py = s.b; pt = s.top
    })
    south(py, x0, x1, 0, pt)
    const F = face([x0, S], [x1, S])
    if (detail) scatter(pale, F, (q: number) => x0 + q < 32.5, 0.3, F.L - 0.3, Z(85.6), pt - 0.7, 21 + Math.round(x0), Math.round(F.L * 2.4))
  }
  const gable = (x: number, west: boolean, y: number, top: number, steps: Step[], z0: number) => {
    const z9 = steps.length ? steps[steps.length - 1].b : y, F = west ? face([x, N], [x, z9]) : face([x, z9], [x, N]), n: V3 = [west ? -1 : 1, 0, 0]
    let py = N, t = top, edge = y
    const levels: [number, number, number][] = [[py, edge, t]]
    for (const q of steps) { levels.push([edge, q.b, q.top]); edge = q.b }
    for (const [a, b, h] of levels) poly(stone, [[x, a, z0], [x, b, z0], [x, b, h], [x, a, h]], n)
    if (z0 === 0 || detail) { const hAt = (yy: number) => (levels.find((l: [number, number, number]) => yy <= l[0] && yy >= l[1]) ?? levels[0])[2]
      const ok = (ss: number, z: number) => { const yy = west ? N - ss : z9 + ss; return yy < N - 0.2 && yy > z9 + 0.2 && !levels.some((l: [number, number, number]) => Math.abs(yy - l[1]) < 0.12) && z < hAt(yy) - 0.3 && !(!west && z > Z(105.4) && yy > -21.6) }
      if (detail) scatter(pale, F, ok, 0.2, F.L - 0.2, z0 ? z0 + 0.3 : Z(84.2), top - 0.3, 30 + Math.round(x), z0 ? 40 : 200)
      else if (!z0) for (const [z, a, b] of [[87.9, 0.8, 4.2], [84.8, 1.2, 8.6], [87.05, 4.6, 12.2], [91.2, 0.8, 7.4], [94, 5.2, 12], [97.2, 1.2, 6.8]]) { const [p, q] = west ? [a, b] : [F.L - b, F.L - a]; box(pale, F, p, q, Z(z), Z(z) + 0.41, 0, 0.06) } }
  }
  const lowSteps: Step[] = [{ a: -27.3, b: -28.0, top: Z(98.1) }, { a: -28.95, b: S, top: Z(94.6) }]
  const eastSteps: Step[] = [{ a: -24.5, b: -25.3, top: Z(104.5) }, { a: -26.05, b: -26.85, top: Z(101.45) }, ...lowSteps]
  roofed(stone, roof, [[X0, -26.4], [XW, -26.4], [XW, N], [X0, N]], WTOP - 2, WTOP, { h: 0.8, w: 0.42, skip: [0, 1, 2, 3] })
  stepped(X0, XW, -26.4, WTOP, lowSteps, () => [true, false]); gable(X0, true, -26.4, WTOP, lowSteps, 0); gable(XW, false, -26.4, WTOP, [], Z(90))
  // tall block, with an open terrace let into its east end
  const PIT = 25.4
  roofed(stone, roof, [[XE, -23.5], [PIT, -23.5], [PIT, N], [XE, N]], ETOP - 2, ETOP, { h: 0.45, w: 0.42, skip: [0, 1, 2, 3] })
  roofed(stone, roof, [[PIT, -23.5], [X1, -23.5], [X1, N], [PIT, N]], ETOP - 2, ETOP, { h: 4.15, w: 0.42, skip: [0, 1, 2, 3] })
  for (const x of detail ? [28.2, 31, 33.8] : [31]) block(stone, x - 0.18, x + 0.18, -23.1, -17.4, ETOP - 0.6, ETOP - 0.1)
  stepped(XE, X1, -23.5, ETOP, eastSteps, (k: number) => [k < 2, true]); gable(X1, false, -23.5, ETOP, eastSteps, 0); gable(XE, true, -23.5, ETOP, eastSteps.slice(0, 2), Z(90))
  { const F = face([X1, S], [X1, N]); for (const z of [106.1, 107.0]) box(steel, F, F.L - 4.2, F.L - 0.6, Z(z), Z(z) + 0.42, 0, 0.07) }
  // the glazed gap between the two blocks, on the axis of the cone
  stepped(XW, XE, -26.4, Z(98.1), lowSteps, () => [false, false])
  flat(roof, [[XW, -26.4], [XE, -26.4], [XE, N - 0.25], [XW, N - 0.25]], Z(97.2))
  { const F = face([XE, N - 0.25], [XW, N - 0.25]); panel(green, F, { s0: 0, s1: F.L, z0: DECK - 0.05, z1: Z(101.5) }, 0)
    poly(green, [[XW, N - 0.33, Z(97.1)], [XE, N - 0.33, Z(97.1)], [XE, N - 0.33, Z(101.5)], [XW, N - 0.33, Z(101.5)]], [0, -1, 0])
    block(stone, XW, XE, -26.4, -26.1, Z(97.1), Z(98.1), 'b')
    for (let i = 1; i < (detail ? 5 : 3); i++) { const s = (F.L * i) / (detail ? 5 : 3); box(steel, F, s - 0.07, s + 0.07, DECK, Z(101.4), 0, 0.09, 'tb') }
    for (const z of detail ? [95.2, 96.8, 98.4, 100] : [97.5]) box(steel, F, 0, F.L, Z(z) - 0.06, Z(z) + 0.06, 0, 0.075, 'lr') }
  flat(roof, [[XW, N - 0.33], [XE, N - 0.33], [XE, N], [XW, N]], DECK)
  bow(XW + 0.03, XE - 0.03, -23.6, N + 0.75, Z(101.6), 0.55, Z(97.15), [N + 0.6])

  // plant on the long roof
  {
    const f = WTOP - 0.85
    block(roof, -48.3, -45.4, -22.4, -18.2, f, f + 1.15, 'b'); block(roof, -20.2, -17.4, -23.9, -21.3, f, f + 1.1, 'b')
    block(steel, 9.5, 11.4, -21.6, -20.2, ETOP - 0.5, ETOP + 0.45, 'b')
    block(roof, 26.2, 30, -21.2, -18.6, Z(103.95), ETOP + 0.75, 'b')
    const z = f + 0.45, w = detail ? 0.5 : 0.6, loop: XY[] = [[-33.4, -20.6], [-33.4, -18.2], [-43.9, -18.2], [-43.9, -24.9], [-33.4, -24.9], [-33.4, -22.4]]
    for (let i = 0; i + 1 < loop.length; i++) { const [a, b] = [loop[i], loop[i + 1]], x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]); block(roof, x - w / 2, Math.max(a[0], b[0]) + w / 2, y - w / 2, Math.max(a[1], b[1]) + w / 2, f, z + w / 2, 'b') }
    if (detail) { for (const [x, y] of [[-51.4, -20.6], [-24.6, -20], [-22.6, -20.4], [-13.6, -20.2], [-11, -20.6], [-9, -20.4], [14, -20], [18, -20.8], [21, -20.4]] as XY[]) shaft(roof, x, y, x < 0 ? f : ETOP - 0.5, (x < 0 ? f : ETOP - 0.5) + 0.9, 0.28, 8, true)
      railing(steel, [[LINK[0] + 0.6, -10.9], [LINK[0] + 0.6, N + 0.4]], DECK, 1.0, 2, 1); railing(steel, [[LINK[1] - 0.6, -10.9], [LINK[1] - 0.6, N + 0.4]], DECK, 1.0, 2, 1) }
  }

  // ----- two bent air shafts on the lawn, back to back
  {
    const D: XY = [Math.SQRT1_2, Math.SQRT1_2], M: XY = [-25.2, 14.6], r = 1.0, n = detail ? 18 : 8, z1 = Z(83.7), bend = 1.95, m = detail ? 7 : 3
    for (const s of [-1, 1]) {
      const c: XY = [M[0] + D[0] * s * 1.1, M[1] + D[1] * s * 1.1]
      const P = (q: number, v: number, z: number): V3 => [c[0] + D[0] * s * q - D[1] * v, c[1] + D[1] * s * q + D[0] * v, z]
      const cs = Array.from({ length: n }, (_: unknown, i: number): XY => [Math.cos((2 * Math.PI * i) / n) * r, Math.sin((2 * Math.PI * i) / n) * r])
      const rings: V3[][] = [cs.map(([u, v]: XY) => P(u, v, 0))]
      for (let k = 0; k <= m; k++) { const g = (Math.PI / 2) * (k / m); rings.push(cs.map(([u, v]: XY) => P(bend - (bend - u) * Math.cos(g), v, z1 + (bend - u) * Math.sin(g)))) }
      // the mouth rakes: its upper lip reaches 0.8 m further out than the lower one
      rings.push(cs.map(([u, v]: XY) => P(bend + 0.4 + 0.4 * (1 - u / r), v, z1 + bend - u)))
      const heart = rings.map((q: V3[]) => q.reduce((t: V3, p: V3): V3 => add(t, p, 1 / n), [0, 0, 0] as V3))
      for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, a = rings[k][i], b = rings[k][j], e = rings[k + 1][j], f = rings[k + 1][i], o = V(heart[k], heart[k + 1], 0.5)
        const w: V3 = [(a[0] + b[0] + e[0] + f[0]) / 4 - o[0], (a[1] + b[1] + e[1] + f[1]) / 4 - o[1], (a[2] + b[2] + e[2] + f[2]) / 4 - o[2]]
        poly(steel, [a, b, e], w); poly(steel, [a, e, f], w)
      }
      const q = rings[rings.length - 1], axis = norm([D[0] * s, D[1] * s, -0.4])
      poly(steel, q, axis)
      if (detail) strip(roof, add(q[0], axis, 0.01), add(q[n / 2], axis, 0.01), axis, 0.1, 0.07)
    }
  }

  return [
    { part: stone, material: finish('dortmund-red-sandstone', 0xb18d87) },
    { part: pale, material: finish('dortmund-pale-sandstone', 0xc3a49d) },
    { part: steel, material: finish('library-black-steel', 0x4a4f57) },
    { part: win, material: PALETTE.window },
    { part: green, material: { ...PALETTE.window, name: 'window-2', color: 0x7a918d } },
    { part: roof, material: PALETTE.roof },
  ] as { part: Part; material: MaterialSpec }[]
}

/** The name on the link, in upright sans letters: "Stadt- und Landesbibliothek". */
function name(part: Part, F: Face, s0: number, z: number, width: number) {
  const pen = new Pen(), X = 0.72 // x-height
  const o = (x: number) => { pen.circle([x + 0.27, X / 2], 0.27, X / 2, 10) }
  const G: Record<string, [number, (x: number) => void]> = {
    S: [0.52, (x: number) => { pen.moveTo([x + 0.5, 0.86]).lineTo([x + 0.36, 0.98]).lineTo([x + 0.16, 0.98]).lineTo([x + 0.03, 0.84]).lineTo([x + 0.06, 0.64]).lineTo([x + 0.44, 0.42]).lineTo([x + 0.52, 0.24]).lineTo([x + 0.4, 0.03]).lineTo([x + 0.14, 0.02]).lineTo([x, 0.14]) }],
    L: [0.46, (x: number) => { pen.moveTo([x, 1]).lineTo([x, 0]).lineTo([x + 0.46, 0]) }],
    t: [0.32, (x: number) => { pen.moveTo([x + 0.12, 0.95]).lineTo([x + 0.12, 0.1]).lineTo([x + 0.32, 0]); pen.moveTo([x, X]).lineTo([x + 0.32, X]) }],
    a: [0.5, (x: number) => { pen.moveTo([x + 0.05, 0.62]).lineTo([x + 0.25, X]).lineTo([x + 0.5, 0.58]).lineTo([x + 0.5, 0]); pen.moveTo([x + 0.5, 0.42]).lineTo([x + 0.12, 0.38]).lineTo([x, 0.2]).lineTo([x + 0.14, 0]).lineTo([x + 0.5, 0.14]) }],
    d: [0.54, (x: number) => { o(x); pen.moveTo([x + 0.54, 1]).lineTo([x + 0.54, 0]) }],
    b: [0.54, (x: number) => { o(x); pen.moveTo([x, 1]).lineTo([x, 0]) }],
    '-': [0.28, (x: number) => { pen.moveTo([x, 0.36]).lineTo([x + 0.28, 0.36]) }],
    u: [0.48, (x: number) => { pen.moveTo([x, X]).lineTo([x, 0.2]).lineTo([x + 0.18, 0]).lineTo([x + 0.48, 0.18]); pen.moveTo([x + 0.48, X]).lineTo([x + 0.48, 0]) }],
    n: [0.48, (x: number) => { pen.moveTo([x, X]).lineTo([x, 0]); pen.moveTo([x, 0.54]).lineTo([x + 0.28, X]).lineTo([x + 0.48, 0.52]).lineTo([x + 0.48, 0]) }],
    h: [0.48, (x: number) => { pen.moveTo([x, 1]).lineTo([x, 0]); pen.moveTo([x, 0.54]).lineTo([x + 0.28, X]).lineTo([x + 0.48, 0.52]).lineTo([x + 0.48, 0]) }],
    e: [0.52, (x: number) => { pen.moveTo([x, 0.38]).lineTo([x + 0.52, 0.38]).lineTo([x + 0.4, 0.68]).lineTo([x + 0.14, 0.7]).lineTo([x, 0.38]).lineTo([x + 0.14, 0.03]).lineTo([x + 0.48, 0.08]) }],
    s: [0.42, (x: number) => { pen.moveTo([x + 0.4, 0.64]).lineTo([x + 0.14, X]).lineTo([x + 0.03, 0.54]).lineTo([x + 0.38, 0.28]).lineTo([x + 0.3, 0.02]).lineTo([x, 0.08]) }],
    i: [0.02, (x: number) => { pen.moveTo([x, X]).lineTo([x, 0]); pen.moveTo([x, 0.9]).lineTo([x, 1.02]) }],
    l: [0.02, (x: number) => { pen.moveTo([x, 1]).lineTo([x, 0]) }],
    o: [0.54, (x: number) => { o(x) }],
    k: [0.46, (x: number) => { pen.moveTo([x, 1]).lineTo([x, 0]); pen.moveTo([x + 0.44, X]).lineTo([x + 0.03, 0.34]); pen.moveTo([x + 0.16, 0.45]).lineTo([x + 0.46, 0]) }],
  }
  let x = 0
  for (const c of 'Stadt- und Landesbibliothek') { if (c === ' ') { x += 0.42; continue } G[c][1](x); x += G[c][0] + 0.24 }
  const k = width / (x - 0.24)
  strokes(part, pen.paths, { width: 0.13, depth: 0.05, place: (u: number, v: number, w: number): V3 => F.P(s0 + u * k, z + v * k, w) })
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const file = `models/dortmund-stadt-und-landesbibliothek${detail ? '.detail' : ''}.glb`
    const parts = build(detail)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb('dortmund-stadt-und-landesbibliothek', parts, { license: 'CC0-1.0' }))
    console.log(file, parts.reduce((n: number, p) => n + p.part.triangles, 0), 'triangles', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
