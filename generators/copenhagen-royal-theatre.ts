/**
 * Royal Danish Theatre, Old Stage (Det Kongelige Teater, Gamle Scene), with
 * Stærekassen — procedural, CC0-1.0, no textures. Writes the low model and the
 * detail model. bun generators/copenhagen-royal-theatre.ts
 *
 * The theatre of 1874 on Kongens Nytorv: a sandstone palazzo with a loggia of
 * three arches, a bronze group on the attic and the grey metal vault of the
 * auditorium behind; its back of house towards Holmens Kanal and
 * Tordenskjoldsgade; and Stærekassen of 1931, whose stage tower stands on an
 * arch over the street and joins the theatre above ground, so both are one
 * model.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 342.2: +y is the front to Kongens Nytorv, -x Holmens Kanal, +x Stærekassen.
 * Anchor 12.5864156, 55.6790337, the centroid of way/25466133. The wall,
 * turning and shipping helpers come from copenhagen-rosenborg.ts.
 *
 * Evidence
 * - OSM way/25466133 (theatre), way/44438207 (stage tower) and way/44438209
 *   (Stærekassen's foyers and auditorium): the plan. No building:part is mapped.
 *   Relations 325910 and 8033591 beside them are separate neighbours.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - European Commission, "The Royal Danish Theatre 2.jpg", CC BY 4.0 — from above the square, the main source for the roofs
 *     https://commons.wikimedia.org/wiki/File:The_Royal_Danish_Theatre_2.jpg
 *   - European Commission, "The Royal Danish Theatre.jpg", CC BY 4.0 — from above the square, closer
 *     https://commons.wikimedia.org/wiki/File:The_Royal_Danish_Theatre.jpg
 *   - Johan Wessman / News Oresund, "20191213 Det Kongelige Teater Kongens Nytorv Kopenhamn 0189 (49214684913).jpg", CC BY 2.0 — the front at dusk, straight on; the night lighting
 *     https://commons.wikimedia.org/wiki/File:20191213_Det_Kongelige_Teater_Kongens_Nytorv_Kopenhamn_0189_(49214684913).jpg
 *   - Dornum72, "Det Kongelige Teater, Kopenhagen Mai 2009.jpg", CC BY-SA 3.0 — the front from the west
 *     https://commons.wikimedia.org/wiki/File:Det_Kongelige_Teater,_Kopenhagen_Mai_2009.jpg
 *   - Alf Melin from Glasgow, United Kingdom, "Holmens Kanal - Royal Danish Theatre.jpg", CC BY-SA 2.0 — the Holmens Kanal front
 *     https://commons.wikimedia.org/wiki/File:Holmens_Kanal_-_Royal_Danish_Theatre.jpg
 *   - Leif Jørgensen, "Det Kongelige Teater set fra Magasin.jpg", CC BY-SA 4.0 — the Holmens Kanal front from the department store opposite
 *     https://commons.wikimedia.org/wiki/File:Det_Kongelige_Teater_set_fra_Magasin.jpg
 *   - Jan M, "Det Kongelige Teater 2015, København.jpg", CC BY-SA 3.0 — the Holmens Kanal front from the south, with the glazed link
 *     https://commons.wikimedia.org/wiki/File:Det_Kongelige_Teater_2015,_K%C3%B8benhavn.jpg
 *   - Leif Jørgensen, "Det Kongelige Teater, Holmens Kanal.jpg", CC BY-SA 4.0 — the rear ranges on Holmens Kanal
 *     https://commons.wikimedia.org/wiki/File:Det_Kongelige_Teater,_Holmens_Kanal.jpg
 *   - Heje, "Kgl Teater Oct 06.JPG", CC BY-SA 3.0 — the front at night
 *     https://commons.wikimedia.org/wiki/File:Kgl_Teater_Oct_06.JPG
 *   - Illya Kondratyuk from Warsaw, Poland, "Stærekassen stage tower.jpg", CC BY 2.0 — the stage tower from the square
 *     https://commons.wikimedia.org/wiki/File:St%C3%A6rekassen_stage_tower.jpg
 *   - Leif Jørgensen, "August Bournonvilles Passage 02.JPG", CC BY-SA 4.0 — the front in the passage
 *     https://commons.wikimedia.org/wiki/File:August_Bournonvilles_Passage_02.JPG
 *   - discosour from New York, NY, "Tordenskjoldsgade from Stærekassen.jpg", CC BY-SA 2.0 — the rear range on Tordenskjoldsgade
 *     https://commons.wikimedia.org/wiki/File:Tordenskjoldsgade_from_St%C3%A6rekassen.jpg
 *   - Susanne Nilsson from Trelleborg, Sweden, "Stærekassen passageway.jpg", CC BY-SA 2.0 — the passage under the tower
 *     https://commons.wikimedia.org/wiki/File:St%C3%A6rekassen_passageway.jpg
 *   - Leif Jørgensen, "Heibergsgade 01.jpg", CC BY-SA 4.0 — Stærekassen on Heibergsgade
 *     https://commons.wikimedia.org/wiki/File:Heibergsgade_01.jpg
 *   - Leif Jørgensen, "Heibergsgade 02.jpg", CC BY-SA 4.0 — Stærekassen on Heibergsgade, east end
 *     https://commons.wikimedia.org/wiki/File:Heibergsgade_02.jpg
 *   - Leif Jørgensen, "August Bournonvilles Passage 04.jpg", CC BY-SA 4.0 — the stage tower from the south
 *     https://commons.wikimedia.org/wiki/File:August_Bournonvilles_Passage_04.jpg
 *
 * Measured: cameras of ten of these photos were solved together against the
 * OSM corners, which gives every height, bay and roof edge they show to about
 * 0.3 m: storeys, windows, attics, drum (cornice 25), vault and lantern
 * (34.2, spikes 37.3), bronze group (24.7), the tower (eaves 33.7), its arch,
 * curtains and pattern, the glass sheds and barrel roofs at the back. No
 * published height was found or used.
 *
 * Estimated: the 1874 house's side in August Bournonvilles Passage repeats the
 * Holmens Kanal side (photos show the same design at an angle); window rows of
 * Stærekassen's east block; the last 19 m of the Tordenskjoldsgade front;
 * depth of the loggia; the vault's hipped rear end.
 *
 * Simplified: reliefs as plain shapes, no lettering, glazing bars thinned,
 * metal seams at half their number, figures as smooth bodies.
 * Plain because no photo shows them: the south walls against the next block,
 * the wall of Stærekassen behind the neighbours, the theatre's wall behind the
 * stage tower.
 *
 * Night: warm light in the loggia and at the doors, a fainter wash on the front.
 *
 * Left out: the two seated bronze statues on plinths before the front, which
 * are monuments of their own, and the changing billboards. The ground is not
 * modelled; it rises about a metre from the back to the square, so everything
 * above the ground line stands FOOT higher and the walls run down to the lowest
 * ground. The heights above are over the square.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, arc, arched, face, grow, ngon, prism, rectRing, ship, turned, up, wallsOf } from './copenhagen-rosenborg'

function build(detail: boolean) {
  const sand = new Part(), pale = new Part(), zinc = new Part(), dark = new Part(), win = new Part(), lamp = new Part(), copper = new Part()
  const D = detail, Q = D ? 8 : 5

  // ---------------------------------------------------------------- shared pieces
  const AX = 0.75 // the 1874 house's axis
  const wallTo = (w: Wall, z1: number, z0 = 0, p = sand) => w.rect(p, 0, w.L, z0, z1)
  /** Convex polygon at a height or with per-corner heights, facing up. */
  const roof = (p: Part, pts: V3[], out: V3 = [0, 0, 1]) => face(p, pts, out)
  /** A small block seen from the front and the sides (a bracket, a pier) and, with `top`, from above. */
  function tab(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, d0 = 0, top = false) {
    w.rect(p, u0, u1, z0, z1, d)
    if (top) roof(p, [w.at(u0, z1, d), w.at(u1, z1, d), w.at(u1, z1, d0), w.at(u0, z1, d0)])
    for (const [u, q] of [[u0, -1], [u1, 1]]) face(p, [w.at(u, z0, d0), w.at(u, z1, d0), w.at(u, z1, d), w.at(u, z0, d)], [w.t[0] * q, w.t[1] * q, 0])
  }
  /** A cornice bracket: the slope of the cornice hides its top and the upper half of its sides. */
  function bracket(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, d0 = 0) {
    w.rect(p, u0, u1, z0, z1, d)
    for (const [u, q] of [[u0, -1], [u1, 1]]) face(p, [w.at(u, z0, d0), w.at(u, z0, d), w.at(u, z1, d)], [w.t[0] * q, w.t[1] * q, 0])
  }
  /** A half ring on a wall, standing `d` proud. */
  function archRing(p: Part, w: Wall, u: number, z: number, r0: number, r1: number, d: number, d0 = 0) {
    const a = arc(u, z, r1, 0, 180, Q), b = arc(u, z, r0, 0, 180, Q)
    for (let i = 0; i < Q; i++) {
      w.poly(p, [a[i], a[i + 1], b[i + 1], b[i]], d)
      if (D && d > d0) face(p, [w.at(...a[i], d0), w.at(...a[i + 1], d0), w.at(...a[i + 1], d), w.at(...a[i], d)], [w.t[0] * (a[i][0] - u), w.t[1] * (a[i][0] - u), a[i][1] - z])
    }
  }
  /** A baluster: three sides, smooth, open at both ends. */
  function tube(x: number, y: number, prof: XY[]) {
    const at = (i: number, [z, r]: XY): V3 => { const a = (i / 3) * 2 * Math.PI + 0.3; return [x + r * Math.cos(a), y + r * Math.sin(a), z] }, nm = (i: number): V3 => { const a = (i / 3) * 2 * Math.PI + 0.3; return [Math.cos(a), Math.sin(a), 0] }
    for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < 3; i++) {
      pale.tri(at(i, prof[k]), at(i + 1, prof[k]), at(i + 1, prof[k + 1]), undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i + 1)])
      pale.tri(at(i, prof[k]), at(i + 1, prof[k + 1]), at(i, prof[k + 1]), undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i)])
    }
  }
  /** Glazing bars over a pane: `n` uprights, cross bars at the given heights. */
  function bars(w: Wall, u: number, hw: number, z0: number, z1: number, n: number, zs: number[], d: number, p = dark) {
    if (!D) return
    for (let i = 1; i <= n; i++) { const x = u - hw + (2 * hw * i) / (n + 1); w.rect(p, x - 0.05, x + 0.05, z0, z1, d) }
    for (const z of zs) w.rect(p, u - hw, u + hw, z - 0.05, z + 0.05, d)
  }
  /** A round window in its moulded ring. */
  function oculus(w: Wall, u: number, z: number, r: number, d = 0, ringOf = sand) {
    const n = D ? 10 : 6, disc = (q: number) => arc(u, z, q, 0, 360, n).slice(0, n)
    if (D) { w.solid(ringOf, disc(r + 0.34), 0, d + 0.12); w.poly(win, disc(r), d + 0.16); w.rect(dark, u - 0.04, u + 0.04, z - r, z + r, d + 0.19); w.rect(dark, u - r, u + r, z - 0.04, z + 0.04, d + 0.19) }
    else w.poly(win, disc(r), d + 0.05)
  }
  /** A fluted pilaster between the string course and the frieze. */
  function pilaster(w: Wall, u: number, hw = 0.5, p = sand, d = 0.28) {
    if (!D) { w.solid(pale, [[u - hw, Z.sill], [u + hw, Z.sill], [u + hw, Z.cap], [u - hw, Z.cap]], 0, 0.2); return }
    tab(p, w, u - hw - 0.12, u + hw + 0.12, Z.str, Z.sill + 0.15, d + 0.14, 0, true)
    tab(p, w, u - hw, u + hw, Z.sill + 0.15, Z.cap - 0.55, d)
    for (const k of [-0.5, 0, 0.5]) w.rect(pale, u + k * hw - 0.045, u + k * hw + 0.045, Z.sill + 0.7, Z.cap - 0.75, d + 0.035)
    tab(p, w, u - hw - 0.1, u + hw + 0.1, Z.cap - 0.55, Z.cap, d + 0.14, 0.12, true)
    for (const s of [-1, 1]) w.poly(pale, arc(u + s * (hw - 0.05), Z.cap - 0.33, 0.2, 0, 360, 6).slice(0, 6), d + 0.17)
  }
  /** Rock-faced blocks under a pilaster. */
  function quoin(w: Wall, u: number, hw: number) { for (let i = 0; i < 5; i++) tab(sand, w, u - hw, u + hw, 1.66 + i * 0.82, 2.36 + i * 0.82, 0.15, 0, true) }
  // Heights of the 1874 house, above the pavement of the square.
  const Z = { base: 1.6, rust: 5.75, str: 6.35, sill: 7.65, wtop: 11.35, imp: 12.5, cap: 14.75, fr0: 15.1, fr1: 15.95, cor0: 16.3, cor1: 16.9 }

  /** String course, frieze and cornice round an open or closed run of walls. */
  function orders(w: Wall, a = 0, b = 0, plain = false) { // a, b: 1 to carry the mouldings round an outer corner, -1 to stop short in an inner one
    const L = w.L
    if (plain) w.box(sand, -a * 0.4, L + b * 0.4, Z.rust + 0.35, Z.str, 0, 0.4)
    else if (D) {
      w.solid(sand, [[-a * 0.16, 0], [L + b * 0.16, 0], [L + b * 0.16, Z.base], [-a * 0.16, Z.base]], 0, 0.16)
      w.box(sand, -a * 0.22, L + b * 0.22, Z.rust, Z.rust + 0.35, 0, 0.12)
      w.box(sand, -a * 0.4, L + b * 0.4, Z.rust + 0.35, Z.str, 0, 0.4)
      for (let z = 2.42; z < 5.6; z += 0.82) w.rect(pale, 0, L, z - 0.035, z + 0.035, 0.035)
      w.box(sand, -a * 0.12, L + b * 0.12, Z.cap, Z.fr0, 0, 0.12)
      w.rect(pale, a > 0 ? -0.05 : 0, L + (b > 0 ? 0.05 : 0), Z.fr0 + 0.05, Z.fr1, 0.05)
      const n = Math.max(2, Math.round(L / 1.3))
      for (let i = 0; i < n; i++) { const u = ((i + 0.5) * L) / n; w.poly(sand, [[u - 0.27, Z.fr0 + 0.12], [u + 0.27, Z.fr0 + 0.12], [u + 0.2, Z.fr1 - 0.25], [u, Z.fr1 - 0.1], [u - 0.2, Z.fr1 - 0.25]], 0.09) }
      const m = Math.max(2, Math.round(L / 1.35))
      for (let i = 0; i < m; i++) { const u = ((i + 0.5) * L) / m; bracket(sand, w, u - 0.17, u + 0.17, Z.fr1 + 0.05, Z.cor0, 0.62) }
    } else {
      w.rect(sand, -a * 0.4, L + b * 0.4, Z.rust + 0.2, Z.str, 0.4)
      roof(sand, [w.at(-a * 0.4, Z.str, 0.4), w.at(L + b * 0.4, Z.str, 0.4), w.at(L, Z.str, 0), w.at(0, Z.str, 0)])
      w.rect(pale, a > 0 ? -0.05 : 0, L + (b > 0 ? 0.05 : 0), Z.fr0, Z.fr1, 0.05)
    }
    const o = 0.95
    const at = (d: number, z: number): V3[] => [w.at(-a * d, z, d), w.at(L + b * d, z, d)]
    const steps: XY[] = D ? [[0.12, Z.fr1], [0.7, Z.cor0], [o, Z.cor0 + 0.25], [o, Z.cor1 - 0.05]] : [[0, Z.fr1], [o, Z.cor0 + 0.2], [o, Z.cor1 - 0.05]]
    for (let k = 0; k < steps.length - 1; k++) {
      const p = at(...steps[k]), q = at(...steps[k + 1]), dz = steps[k + 1][1] - steps[k][1], dd = steps[k + 1][0] - steps[k][0]
      face(sand, [p[0], p[1], q[1], q[0]], [w.n[0] * dz, w.n[1] * dz, -dd])
    }
    const e = at(o, Z.cor1 - 0.05), f = at(-0.45, Z.cor1 + 0.1) // back under the parapet, past the roof's edge
    face(zinc, [e[0], e[1], f[1], f[0]], [w.n[0] * 0.1, w.n[1] * 0.1, 1])
  }
  /** Parapet of balusters between pedestals. */
  function balustrade(w: Wall, n: number, z0 = Z.cor1, z1 = 18.0, inset = 0.35, u0 = 0, u1 = w.L) {
    const d = -inset
    w.rect(sand, u0, u1, z0, z0 + 0.3, d); roof(sand, [w.at(u0, z0 + 0.3, d), w.at(u1, z0 + 0.3, d), w.at(u1, z0 + 0.3, d - 0.35), w.at(u0, z0 + 0.3, d - 0.35)])
    face(sand, [w.at(u0, z0, d - 0.35), w.at(u1, z0, d - 0.35), w.at(u1, z0 + 0.3, d - 0.35), w.at(u0, z0 + 0.3, d - 0.35)], [-w.n[0], -w.n[1], 0])
    for (const [dd, s] of [[d, 1], [d - 0.35, -1]]) face(sand, [w.at(u0, z1 - 0.25, dd), w.at(u1, z1 - 0.25, dd), w.at(u1, z1, dd), w.at(u0, z1, dd)], [w.n[0] * s, w.n[1] * s, 0])
    roof(sand, [w.at(u0, z1, d), w.at(u1, z1, d), w.at(u1, z1, d - 0.35), w.at(u0, z1, d - 0.35)])
    if (D) roof(sand, [w.at(u0, z1 - 0.25, d), w.at(u1, z1 - 0.25, d), w.at(u1, z1 - 0.25, d - 0.35), w.at(u0, z1 - 0.25, d - 0.35)], [0, 0, -1])
    const step = (u1 - u0) / n, ph = 0.42
    for (let i = 0; i <= n; i++) { const u = Math.min(u1 - ph, Math.max(u0 + ph, u0 + i * step)); if (D) tab(sand, w, u - ph, u + ph, z0 + 0.3, z1 - 0.25, d + 0.03, d - 0.35); else w.rect(sand, u - ph, u + ph, z0 + 0.3, z1 - 0.25, d); face(sand, [w.at(u - ph, z0 + 0.3, d - 0.35), w.at(u + ph, z0 + 0.3, d - 0.35), w.at(u + ph, z1 - 0.25, d - 0.35), w.at(u - ph, z1 - 0.25, d - 0.35)], [-w.n[0], -w.n[1], 0]) }
    if (!D) { for (const [dd, s] of [[d - 0.07, 1], [d - 0.28, -1]]) face(pale, [w.at(u0, z0 + 0.3, dd), w.at(u1, z0 + 0.3, dd), w.at(u1, z1 - 0.25, dd), w.at(u0, z1 - 0.25, dd)], [w.n[0] * s, w.n[1] * s, 0]); return }
    for (let i = 0; i < n; i++) {
      const a = u0 + i * step + ph + 0.1, b = u0 + (i + 1) * step - ph - 0.1, m = Math.max(1, Math.round((b - a) / 0.5))
      for (let k = 0; k < m; k++) { const p = w.at(a + ((k + 0.5) * (b - a)) / m, 0, d - 0.17); tube(p[0], p[1], [[z0 + 0.3, 0.09], [z0 + 0.5, 0.13], [z1 - 0.25, 0.06]]) }
    }
  }
  /** An arched ground-floor window or door in its rusticated surround. */
  function ground(w: Wall, u: number, hw: number, spring: number, door: boolean, z0 = door ? 0.55 : 1.75, leaf: Part = dark) {
    if (D) {
      archRing(sand, w, u, spring, hw, hw + 0.42, 0.14)
      for (const s of [-1, 1]) tab(sand, w, u + s * (hw + 0.21) - 0.21, u + s * (hw + 0.21) + 0.21, Math.max(z0, 0.1), spring, 0.14)
      w.solid(pale, [[u - 0.16, spring + hw + 0.1], [u + 0.16, spring + hw + 0.1], [u + 0.24, spring + hw + 0.75], [u - 0.24, spring + hw + 0.75]], 0, 0.26)
    } else archRing(pale, w, u, spring, hw, hw + 0.42, 0.05)
    w.poly(win, arched(u, hw, door ? spring - 0.35 : z0, spring, Q), 0.07)
    if (door) { w.rect(leaf, u - hw, u + hw, z0, spring - 0.35, 0.07); w.rect(sand, u - hw, u + hw, 0, z0, 0.07) }
    bars(w, u, hw, door ? spring - 0.35 : z0, spring + hw * 0.92, 2, door ? [spring - 0.3] : [spring - 0.3, (z0 + spring) / 2], 0.11)
    if (door && D) w.rect(leaf === dark ? sand : dark, u - 0.07, u + 0.07, z0, spring - 0.35, 0.11)
  }
  /** Tall first-floor window with a flat head. */
  function tall(w: Wall, u: number, hw: number, z0 = Z.sill, z1 = Z.wtop, frame = true) {
    if (D && frame) {
      for (const s of [-1, 1]) tab(sand, w, u + s * (hw + 0.17) - 0.17, u + s * (hw + 0.17) + 0.17, z0, z1, 0.12)
      w.rect(pale, u - hw - 0.4, u + hw + 0.4, z1, z1 + 0.35, 0.12); w.box(sand, u - hw - 0.55, u + hw + 0.55, z1 + 0.35, z1 + 0.5, 0, 0.3)
    } 
    w.rect(win, u - hw, u + hw, z0, z1, 0.07)
    bars(w, u, hw, z0, z1, 2, [z0 + (z1 - z0) * 0.35, z0 + (z1 - z0) * 0.68], 0.11)
  }
  /** Lunette under a moulded arch, above a tall window. */
  function lunette(w: Wall, u: number, r: number, R: number) {
    if (D) { archRing(sand, w, u, Z.imp, r + 0.3, R, 0.22); archRing(pale, w, u, Z.imp, r, r + 0.3, 0.1, 0.1); tab(pale, w, u - 0.17, u + 0.17, Z.imp + R - 0.15, Z.cap, 0.34, 0.12, true) }
    else archRing(pale, w, u, Z.imp, r, R, 0.05)
    w.poly(win, arched(u, r, Z.imp, Z.imp + 0.02, Q), 0.07)
    bars(w, u, r, Z.imp, Z.imp + r * 0.9, 2, [], 0.11)
  }

  // ---------------------------------------------------------------- the 1874 house: long fronts
  const HM = 21.7, HC = 23.8, Y1 = 67.2, C0 = 25.2, C1 = 43.0
  /** One long front; s = -1 to Holmens Kanal, +1 to August Bournonvilles Passage. */
  function flank(s: number) {
    const X = AX + s * HM, XC = AX + s * HC
    const mk = (x: number, y0: number, y1: number) => s < 0 ? new Wall([x, y1], [x, y0]) : new Wall([x, y0], [x, y1])
    const south = mk(X, 0, C0), north = mk(X, C1, Y1), mid = mk(XC, C0, C1)
    for (const w of [south, north, mid]) wallTo(w, Z.fr1)
    orders(south, s < 0 ? -0.42 : 1, s < 0 ? 1 : -0.42, s > 0); orders(north, s < 0 ? 1 : -0.42, s < 0 ? -0.42 : 1); orders(mid, 1, 1)
    for (const y of [C0, C1]) {
      const out = y === C0 ? -1 : 1, r = out < 0 ? new Wall(s < 0 ? [XC, y] : [X, y], s < 0 ? [X, y] : [XC, y]) : new Wall(s < 0 ? [X, y] : [XC, y], s < 0 ? [XC, y] : [X, y])
      wallTo(r, Z.fr1); const outer = (s < 0) === (out < 0); orders(r, outer ? 1 : -0.2, outer ? -0.2 : 1)
    }
    const open = (w: Wall) => s > 0 && w === south // hidden behind the stage tower: kept plain
    for (const w of [south, north]) {
      if (open(w)) continue
      const five = (w === south ? [22.6, 19.31, 16.03, 12.74, 9.45] : [57.75, 54.46, 51.18, 47.9, 44.6]), single = w === south ? 4.3 : 62.9
      five.forEach((y, i) => {
        const u = w.uy(y), door = w === north && i > 0 && i < 4
        tall(w, u, 1.0, Z.sill, 11.45, false); lunette(w, u, 1.02, 1.55); ground(w, u, 0.8, 3.75, door)
        if (D) w.rect(sand, u - 1.6, u + 1.6, Z.imp - 0.45, Z.imp, 0.24)
      })
      // Columns between the five bays.
      for (let i = -1; i < 5; i++) {
        const y = five[0] - 3.285 * (i + 0.5), u = w.uy(i < 0 ? five[0] + 1.64 : y)
        if (D) {
          const e = i < 0 || i === 4, p = w.at(u, 0, 0.12)
          tab(sand, w, u - 0.36, u + 0.36, Z.str, Z.sill + 0.1, 0.42, 0, true)
          if (e) w.box(sand, u - 0.2, u + 0.2, Z.sill, Z.imp - 0.45, 0, 0.24)
          else { turned(sand, p[0], p[1], [[Z.sill + 0.1, 0.34], [Z.sill + 0.35, 0.27], [11.4, 0.23], [11.75, 0.38]], 7, true); w.box(sand, u - 0.42, u + 0.42, 11.75, 12.05, 0, 0.5) }
        } else if (i >= 0 && i < 4) w.rect(pale, u - 0.3, u + 0.3, Z.sill, 11.9, 0.12)
      }
      const u = w.uy(single)
      tall(w, u, 0.82, 7.75, 11.15); oculus(w, u, 13.42, 0.66); ground(w, u, 0.85, 3.75, w === north)
      pilaster(w, w.uy(single + 2.45)); pilaster(w, w.uy(single - 2.5))
      if (w === north) pilaster(w, w.uy(Y1 - 0.62)); else pilaster(w, w.uy(0.62))
      if (D) for (const y of [single + 2.45, single - 2.5]) { const v = w.uy(y); quoin(w, v, 0.55) }
    }
    // The centre bay with its attic, urns and canopy.
    const c = (C0 + C1) / 2, um = mid.uy(c)
    for (const k of [-8.05, -3.85, 3.85, 8.05]) { pilaster(mid, um + k, 0.48); if (D) quoin(mid, um + k, 0.55) }
    for (const k of [-5.95, 5.95]) { tall(mid, um + k, 0.9, Z.sill, 11.15); oculus(mid, um + k, 13.45, 0.6); if (s < 0 || k > 0) ground(mid, um + k, 0.95, 3.65, false) } // the porch hides one
    tall(mid, um, 1.17, Z.sill, 11.45); lunette(mid, um, 1.2, 1.9)
    if (D) for (const k of [-2.55, 2.55]) { mid.rect(pale, um + k - 0.3, um + k + 0.3, 8.0, 11.3, 0.05); mid.rect(pale, um + k - 0.3, um + k + 0.3, 12.6, 14.4, 0.05) }
    ground(mid, um, 1.05, 3.5, true, 1.0)
    {
      const a0 = um - 8.45, a1 = um + 8.45, at0 = -0.9, zt = 20.15, back = -HC + (s < 0 ? 15.1 : 14.65) // just inside the drum's wall
      mid.rect(sand, a0, a1, Z.cor1 - 0.1, zt, at0)
      for (const [u, q] of [[a0, -1], [a1, 1]]) face(sand, [mid.at(u, Z.cor1 - 0.1, at0), mid.at(u, zt, at0), mid.at(u, zt, back), mid.at(u, Z.cor1 - 0.1, back)], [mid.t[0] * q, mid.t[1] * q, 0])
      if (D) mid.box(sand, a0 - 0.15, a1 + 0.15, zt - 0.3, zt, at0, at0 + 0.3)
      const e = [mid.at(a0 - 0.2, zt, at0 + 0.3), mid.at(a1 + 0.2, zt, at0 + 0.3), mid.at(a1 + 0.2, zt, back), mid.at(a0 - 0.2, zt, back)], r0 = mid.at(a0 + 4.5, zt + 1.3, at0 - 4), r1 = mid.at(a1 - 4.5, zt + 1.3, at0 - 4), b0 = mid.at(a0 + 4.5, zt + 1.3, back), b1 = mid.at(a1 - 4.5, zt + 1.3, back)
      roof(zinc, [e[0], e[1], r1, r0], [mid.n[0], mid.n[1], 2]); roof(zinc, [e[1], e[2], b1, r1]); roof(zinc, [e[3], e[0], r0, b0]); roof(zinc, [r0, r1, b1, b0])
      for (const k of [-6.35, 6.35]) for (const j of D ? [-0.68, 0.68] : [0]) { const h = D ? 0.55 : 1.3; mid.rect(win, um + k + j - h, um + k + j + h, 17.95, 19.05, at0 + 0.05); if (D) { mid.rect(sand, um + k + j - 0.04, um + k + j + 0.04, 17.95, 19.05, at0 + 0.09); mid.rect(sand, um + k + j - h, um + k + j + h, 18.46, 18.54, at0 + 0.09) } }
      mid.rect(pale, um - 1.9, um + 1.9, 17.9, 19.2, at0 + 0.05)
      if (D) {
        for (const k of [-3.1, 3.1]) { mid.rect(pale, um + k - 0.6, um + k + 0.6, 17.9, 19.2, at0 + 0.05); mid.poly(sand, arc(um + k, 18.55, 0.36, 0, 360, 8).slice(0, 8), at0 + 0.1) }
        for (const k of [-4.15, 4.15, -7.7, 7.7]) tab(sand, mid, um + k - 0.25, um + k + 0.25, Z.cor1, zt - 0.3, at0 + 0.14, at0)
        for (const k of [-1.2, 0, 1.2]) mid.poly(sand, arc(um + k, 18.55, k ? 0.38 : 0.5, 0, 360, 8).slice(0, 8), at0 + 0.1)
      }
      for (const k of [-8.1, -4.1, 4.1, 8.1]) { const p = mid.at(um + k, 0, at0 - 0.2); turned(dark, p[0], p[1], D ? [[zt, 0.4], [zt + 0.15, 0.4], [zt + 0.45, 0.13], [zt + 0.65, 0.36], [zt + 1.0, 0.48], [zt + 1.2, 0.44], [zt + 1.32, 0.62], [zt + 1.36, 0.02]] : [[zt, 0.35], [zt + 0.5, 0.2], [zt + 1.35, 0.62], [zt + 1.35, 0.02]], D ? 8 : 5, D) }
    }
    if (s < 0) {
      // Entrance canopy and steps to Holmens Kanal.
      const u0 = um - 3.6, u1 = um + 4.4
      mid.solid(dark, [[u0, 3.1], [u1, 3.1], [u1, 3.3], [u0, 3.3]], 0, 3.4)
      roof(dark, [mid.at(u0, 3.3, 3.4), mid.at(u1, 3.3, 3.4), mid.at(u1, 3.75, 0), mid.at(u0, 3.75, 0)], [mid.n[0] * 0.1, 0, 1])
      if (D) for (const k of [-3.3, 4.1]) { const p = mid.at(um + k, 0, 3.0); prism(dark, ngon(p[0], p[1], 0.08, 4), 0, 3.15) }
      for (let i = 0; i < (D ? 4 : 1); i++) mid.box(sand, um - 4.2, um + 4.2, 0, 1.0 - i * 0.25, 0.1, 1.6 + i * 0.4)
      mid.rect(dark, um - 2.9, um + 2.9, 1.0, 3.0, 0.2)
      if (D) for (const k of [-2.9, -1.05, 1.05, 2.9]) mid.box(sand, um + k - 0.3, um + k + 0.3, 1.0, 3.05, 0, 0.3)
    }
    if (s > 0 || D) { const n = north; for (let i = 0; i < (D ? 3 : 1); i++) n.box(sand, n.uy(51.18) - 5.3, n.uy(51.18) + 5.3, 0, 0.55 - i * 0.18, 0.1, 1.0 + i * 0.4) }
    // Balustrades.
    // They run into the attic at one end and meet the next one's face at the corner.
    const rails = (w: Wall, inner0: boolean) => balustrade(w, D ? 6 : 4, Z.cor1, 18.0, 0.35, inner0 ? -0.5 : 0.35, w.L + (inner0 ? -0.35 : 0.5))
    if (s < 0) { rails(south, true); rails(north, false) } else { rails(north, true); roof(sand, [south.at(0.35, 17.7, -0.35), south.at(south.L + 0.5, 17.7, -0.35), south.at(south.L + 0.5, 17.7, -0.7), south.at(0.35, 17.7, -0.7)]); south.rect(sand, 21, south.L + 0.5, Z.cor1, 17.7, -0.35); face(sand, [south.at(0.35, Z.cor1, -0.7), south.at(south.L + 0.5, Z.cor1, -0.7), south.at(south.L + 0.5, 17.7, -0.7), south.at(0.35, 17.7, -0.7)], [-1, 0, 0]) }
  }
  flank(-1); flank(1)

  // ---------------------------------------------------------------- the front to Kongens Nytorv
  const HP = 13.55, YP = 74.9, XW = AX - HM, XE = AX + HM
  for (const s of [-1, 1]) {
    const w = s > 0 ? new Wall([XE, Y1], [AX + HP, Y1]) : new Wall([AX - HP, Y1], [XW, Y1])
    wallTo(w, Z.fr1); orders(w, s > 0 ? 1 : -0.42, s > 0 ? -0.42 : 1)
    const u = w.ux(AX + s * 17.0)
    tall(w, u, 1.0, Z.sill, 11.25); lunette(w, u, 1.05, 1.75); pilaster(w, w.ux(AX + s * (HM - 0.62)))
    balustrade(w, D ? 3 : 2, Z.cor1, 18.0, 0.35, s > 0 ? 0.35 : -0.15, w.L - (s > 0 ? -0.15 : 0.35))
    if (D) {
      // The billboard's place is left as wall; the stone area railing below it.
      const a = AX + s * 14.4, b = AX + s * 20.6, u0 = Math.min(w.ux(a), w.ux(b)), u1 = Math.max(w.ux(a), w.ux(b))
      post(w, u0, u1, 0, 0.35, 0.6, 1.0, sand); post(w, u0, u1, 1.15, 1.35, 0.6, 1.0, sand)
      for (let i = 0; i <= 12; i++) { const v = u0 + 0.1 + ((u1 - u0 - 0.2) * i) / 12; tab(sand, w, v - 0.1, v + 0.1, 0.35, 1.15, 0.9, 0.7) }
    }
    // The pavilion's return: narrow window over a side door.
    const r = s > 0 ? new Wall([AX + HP, Y1], [AX + HP, YP]) : new Wall([AX - HP, YP], [AX - HP, Y1])
    wallTo(r, Z.fr1); orders(r, s > 0 ? -0.42 : 1, s > 0 ? 1 : -0.42)
    const v = r.L / 2 + (s > 0 ? -0.7 : 0.7)
    tall(r, v, 0.65, Z.sill, 11.15); ground(r, v, 0.8, 3.6, true); pilaster(r, s > 0 ? r.L - 0.62 : 0.62)
    if (D) r.rect(pale, v - 0.7, v + 0.7, 12.9, 14.1, 0.05)
  }
  {
    const f = new Wall([AX + HP, YP], [AX - HP, YP]), m = HP, L = f.L
    const arches = [-4.75, 0, 4.75], R = 1.74, a0 = m - 6.7, a1 = m + 6.7
    f.rect(sand, 0, L, 0, Z.str); orders(f, 1, 1)
    f.rect(sand, 0, a0, Z.str, Z.fr1); f.rect(sand, a1, L, Z.str, Z.fr1); f.rect(sand, a0, a1, Z.cap, Z.fr1)
    // Loggia: three arches on paired columns, a coffered vault and a painted wall behind.
    let last = a0
    for (const c of arches) {
      f.rect(sand, last, m + c - R, Z.imp, Z.cap)
      const A = arc(m + c, Z.imp, R, 180, 0, Q)
      for (let i = 0; i < Q; i++) {
        f.poly(sand, [A[i], A[i + 1], [A[i + 1][0], Z.cap], [A[i][0], Z.cap]])
        face(sand, [f.at(...A[i], 0), f.at(...A[i + 1], 0), f.at(...A[i + 1], -0.9), f.at(...A[i], -0.9)], [f.t[0] * (m + c - (A[i][0] + A[i + 1][0]) / 2), 0, -(A[i][1] + A[i + 1][1]) / 2 + Z.imp])
      }
      archRing(pale, f, m + c, Z.imp, R, R + 0.42, D ? 0.16 : 0.05)
      if (D) f.box(sand, m + c - 0.2, m + c + 0.2, Z.imp + R + 0.1, Z.cap, 0, 0.34)
      last = m + c + R
    }
    f.rect(sand, last, a1, Z.imp, Z.cap)
    const back = -4.0, zf = 6.5
    f.rect(sand, a0, a1, zf, Z.cap, back)
    f.rect(sand, a0, a1, zf - 0.4, zf, -0.02) // the edge of the loggia floor
    for (const [u, q] of [[a0, 1], [a1, -1]]) face(sand, [f.at(u, zf, 0), f.at(u, zf, back), f.at(u, Z.cap, back), f.at(u, Z.cap, 0)], [f.t[0] * q, f.t[1] * q, 0])
    roof(pale, [f.at(a0, zf, 0), f.at(a1, zf, 0), f.at(a1, zf, back), f.at(a0, zf, back)])
    roof(sand, [f.at(a0, Z.cap - 0.02, 0), f.at(a1, Z.cap - 0.02, 0), f.at(a1, Z.cap - 0.02, back), f.at(a0, Z.cap - 0.02, back)], [0, 0, -1])
    for (const c of arches) {
      f.rect(win, m + c - 0.8, m + c + 0.8, zf, 10.6, back + 0.06)
      archRing(pale, f, m + c, 12.4, 1.05, 1.6, back + 0.05, back + 0.05); f.poly(pale, arc(m + c, 13.0, 0.4, 0, 360, D ? 10 : 6).slice(0, D ? 10 : 6), back + 0.06)
      if (D) {
        for (const s of [-1, 1]) tab(sand, f, m + c + s * 1.1 - 0.25, m + c + s * 1.1 + 0.25, zf, 10.9, back + 0.2, back)
        f.box(sand, m + c - 1.6, m + c + 1.6, 10.9, 11.4, back, back + 0.4); f.rect(dark, m + c - 0.05, m + c + 0.05, zf, 10.6, back + 0.1); f.rect(dark, m + c - 0.8, m + c + 0.8, 9.2, 9.3, back + 0.1)
        for (const s of [-1, 1]) f.rect(dark, m + c + s * 2.05 - 0.25, m + c + s * 2.05 + 0.25, 7.2, 11.6, back + 0.05)
      }
    }
    const col = (u: number) => {
      const p = f.at(u, 0, -0.45)
      if (D) { prism(sand, rectRing(p[0] - 0.36, p[1] - 0.36, p[0] + 0.36, p[1] + 0.36), 7.6, 7.85); turned(sand, p[0], p[1], [[7.85, 0.34], [8.0, 0.28], [10.9, 0.24], [11.05, 0.32], [11.3, 0.36]], 10, true); prism(sand, rectRing(p[0] - 0.36, p[1] - 0.36, p[0] + 0.36, p[1] + 0.36), 11.3, 11.55) }
      else turned(sand, p[0], p[1], [[7.6, 0.32], [11.55, 0.28]], 6)
    }
    for (const [u, w2] of [[m - 2.375, 0.83], [m + 2.375, 0.83]]) { for (const s of [-1, 1]) col(u + s * 0.38); f.box(sand, u - w2, u + w2, 11.55, Z.imp, -0.9, D ? 0.1 : 0); face(sand, [f.at(u - w2, 11.55, 0), f.at(u + w2, 11.55, 0), f.at(u + w2, 11.55, -0.9), f.at(u - w2, 11.55, -0.9)], [0, 0, -1]); f.box(sand, u - 0.8, u + 0.8, zf - 0.1, 7.6, -0.9, 0.1) }
    for (const s of [-1, 1]) { const u = m + s * 6.72; if (D) col(m + s * 6.62 + (s > 0 ? -0.1 : 0.1)); f.box(sand, u - 0.3 - (s > 0 ? 0.3 : 0), u + 0.3 + (s < 0 ? 0.3 : 0), 11.55, Z.imp, -0.9, D ? 0.1 : 0.02) }
    for (const c of arches) {
      const u0 = m + c - 1.6, u1 = m + c + 1.6
      f.box(sand, u0, u1, 7.35, 7.6, -0.6, -0.1); f.box(sand, u0, u1, zf - 0.1, 6.75, -0.6, -0.1)
      if (D) { roof(sand, [f.at(u0, 7.35, -0.6), f.at(u1, 7.35, -0.6), f.at(u1, 7.35, -0.1), f.at(u0, 7.35, -0.1)], [0, 0, -1]); for (let i = 0; i < 8; i++) { const p = f.at(u0 + 0.2 + i * 0.4, 0, -0.35); tube(p[0], p[1], [[6.75, 0.09], [6.95, 0.13], [7.35, 0.06]]) } }
      else f.rect(pale, u0, u1, 6.75, 7.35, -0.3)
      ground(f, m + c * 0.965, 1.13, 3.5, true, 0.5, win)
    }
    for (const s of [-1, 1]) {
      for (const k of [8.0, 13.0]) { pilaster(f, m + s * k, 0.5); if (D) quoin(f, m + s * k, 0.6) }
      const u = m + s * 10.5, n = D ? 14 : 8, disc = (r: number) => arc(u, 13.4, r, 0, 360, n).slice(0, n)
      tall(f, u, 0.86, Z.sill, 11.12)
      f.rect(pale, u - 1.05, u + 1.05, 12.45, 14.4, 0.06); f.poly(sand, disc(0.62), D ? 0.1 : 0.1)
      if (D) { for (const k of [-0.2, 0, 0.2]) f.rect(dark, u + k - 0.03, u + k + 0.03, 13.05, 13.75, 0.13); f.rect(dark, u - 0.3, u + 0.3, 13.0, 13.06, 0.13) }
    }
    // Steps and the lamps between the doors.
    for (let i = 0; i < (D ? 3 : 1); i++) f.box(sand, m - 8.2 - i * 0.35, m + 8.2 + i * 0.35, 0, 0.5 - i * 0.16, 0.1, 1.3 + i * 0.4)
    if (D) for (const c of [-2.3, 2.3]) { const p = f.at(m + c, 0, 0.75); f.box(dark, m + c - 0.05, m + c + 0.05, 2.7, 2.85, 0.1, 0.75); for (const k of [-0.42, 0, 0.42]) { turned(lamp, p[0] + k, p[1], [[k ? 3.0 : 3.5, 0.1], [k ? 3.35 : 3.95, 0.17], [k ? 3.45 : 4.05, 0.02]], 6); turned(dark, p[0] + k, p[1], [[2.75, 0.04], [k ? 3.0 : 3.5, 0.06]], 4) } f.box(dark, m + c - 0.45, m + c + 0.45, 2.7, 2.8, 0.7, 0.8) }

    // Attic with its dated panels and inscription tablet.
    const at0 = -0.35, zt = 19.4, HA = 13.45, deep = Y1 - 0.7 - YP // back to the wing roof, whose metal upstand goes on in the same plane
    f.rect(sand, m - HA, m + HA, Z.cor1 - 0.1, zt, at0)
    for (const s of [-1, 1]) face(sand, [f.at(m + s * HA, Z.cor1 - 0.1, at0), f.at(m + s * HA, zt, at0), f.at(m + s * HA, zt, deep), f.at(m + s * HA, Z.cor1 - 0.1, deep)], [f.t[0] * s, 0, 0])
    if (D) { f.box(sand, m - HA - 0.12, m + HA + 0.12, zt - 0.22, zt, at0, at0 + 0.25); f.box(sand, m - HA - 0.05, m + HA + 0.05, Z.cor1 - 0.1, 17.25, at0, at0 + 0.15); for (const k of [-13, -8, 8, 13]) f.box(sand, m + k - 0.4, m + k + 0.4, 17.25, zt - 0.22, at0, at0 + 0.2) }
    for (const [u, hw] of [[-10.5, 2.05], [10.5, 2.05], [-4.7, 2.75], [4.7, 2.75]]) {
      f.rect(pale, m + u - hw, m + u + hw, 17.45, 18.8, at0 + 0.05)
      if (!D) continue
      if (hw < 2.5) { f.rect(dark, m + u - 0.55, m + u + 0.55, 17.9, 18.35, at0 + 0.1); for (const s of [-1, 1]) f.poly(sand, [[m + u + s * 0.8, 17.65], [m + u + s * 1.7, 17.65], [m + u + s * 1.5, 18.6], [m + u + s * 0.9, 18.3]], at0 + 0.1) }
      else for (const k of [-1.3, 1.3]) { f.poly(sand, arc(m + u + k, 18.2, 0.85, 180, 360, 8), at0 + 0.1); for (const e of [-1.25, 0, 1.25]) f.rect(sand, m + u + e - 0.11, m + u + e + 0.11, 17.55, 18.7, at0 + 0.12) }
    }
    f.rect(dark, m - 1.75, m + 1.75, 17.5, 18.65, at0 + 0.08)
    // Four tripod braziers.
    for (const k of [-13, -8, 8, 13]) {
      const p = f.at(m + k, 0, at0 - 0.35)
      if (D) { prism(sand, rectRing(p[0] - 0.36, p[1] - 0.36, p[0] + 0.36, p[1] + 0.36), zt, zt + 0.2); turned(dark, p[0], p[1], [[zt + 0.2, 0.3], [zt + 0.35, 0.1], [zt + 0.8, 0.09], [zt + 0.9, 0.24], [zt + 1.0, 0.09], [zt + 1.35, 0.2], [zt + 1.6, 0.5], [zt + 1.72, 0.5], [zt + 1.62, 0.02]], 9); for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3 + 0.5; prism(dark, ngon(p[0] + 0.33 * Math.cos(a), p[1] + 0.33 * Math.sin(a), 0.05, 4), zt + 0.2, zt + 2.0) } }
      else turned(dark, p[0], p[1], [[zt, 0.3], [zt + 1.2, 0.22], [zt + 1.8, 0.5], [zt + 1.8, 0.02]], 5)
    }
    // Roofs: pavilion, then the wings rising gently to the drum.
    roof(zinc, [[XW + 0.3, 0.3, 17.05], [XE - 0.3, 0.3, 17.05], [XE - 0.3, Y1 - 0.4, 17.05], [XW + 0.3, Y1 - 0.4, 17.05]])
    const zr = zt, X0 = AX - HA, X1 = AX + HA
    roof(zinc, [[X0, YP + at0, zr], [X1, YP + at0, zr], [AX + 7, 67.5, 20.1], [AX - 7, 67.5, 20.1]], [0, 0.1, 1])
    for (const s of [-1, 1]) {
      const x0 = AX + s * HA, x1 = AX + s * 7, xo = AX + s * (HM - 0.7), xi = AX + s * 14.6
      roof(zinc, [[x0, YP + at0, zr], [x1, 67.5, 20.1], [x1, 48, 20.1], [x0, 41.5, zr]], [s * 0.1, 0, 1])
      roof(zinc, [[xo, Y1 - 0.7, 17.1], [x0, Y1 - 0.7, 17.1], [x0, 61, 18.9], [AX + s * 16.5, 61, 18.6]], [0, 0.3, 1])
      face(zinc, [[x0, Y1 - 0.7, 17.05], [x0, 41.5, 17.05], [x0, 41.5, zr], [x0, Y1 - 0.7, zr]], [s, 0, 0]); roof(zinc, [[xo, Y1 - 0.7, 17.1], [AX + s * 16.5, 61, 18.6], [AX + s * 16.5, 41.5, 18.6], [xo, 41.5, 17.1]], [s * 0.3, 0, 1])
      roof(zinc, [[AX + s * 16.5, 61, 18.6], [x0, 61, 18.9], [x0, 41.5, 18.9], [AX + s * 16.5, 41.5, 18.6]])
      roof(zinc, [[xo, 0.7, 17.1], [xo, 26, 17.1], [xi, 26, 18.7], [xi, 0.7, 18.7]], [s * 0.3, 0, 1])
      face(zinc, [[xi, 0.7, 17], [xi, 8.1, 17], [xi, 8.1, 18.7], [xi, 0.7, 18.7]], [-s, 0, 0]); face(zinc, [[xo, 0.7, 17], [xi, 0.7, 17], [xi, 0.7, 18.7], [xo, 0.7, 17.1]], [0, -1, 0])
    }
    roof(zinc, [[AX - 7, 67.5, 20.1], [AX + 7, 67.5, 20.1], [AX + 7, 48, 20.1], [AX - 7, 48, 20.1]])
    if (D) for (const [x, y] of [[-15, 62], [16, 60], [6, 70], [-4, 66], [10, 58], [-10, 60]]) turned(zinc, x, y, [[18, 0.25], [20.4, 0.25], [20.5, 0.4], [20.8, 0.02]], 5)
    for (const s of [-1, 1]) { const a = AX + s * (HM - 0.4), b = AX + s * (HC - 0.05); roof(zinc, [[a, C0 + 0.05, 17], [b, C0 + 0.05, 17], [b, C1 - 0.05, 17], [a, C1 - 0.05, 17]]) }
    // Flagpole behind the group.
    turned(pale, AX, 69.4, [[19.6, 0.16], [32.7, 0.07]], D ? 6 : 4)
    group(AX, 73.2, zt - 0.05)
  }

  /** A thin leaf, a wing, seen from both sides: the same triangles back to back. */
  function leaf(p: Part, q: V3[]) { for (let i = 1; i < q.length - 1; i++) { p.tri(q[0], q[i], q[i + 1]); p.tri(q[0], q[i + 1], q[i]) } }
  /** An ellipsoid between two points, for limbs, bodies and heads. */
  function limb(p: Part, a: V3, b: V3, r0: number, r1: number, n = 6) {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t: V3 = [d[0] / l, d[1] / l, d[2] / l]
    const h: V3 = Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    let u: V3 = [t[1] * h[2] - t[2] * h[1], t[2] * h[0] - t[0] * h[2], t[0] * h[1] - t[1] * h[0]]; const m = Math.hypot(...u); u = [u[0] / m, u[1] / m, u[2] / m]
    const v: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]
    const prof: XY[] = !D ? [[-r0 * 0.4, r0 * 0.8], [l + r1 * 0.4, r1 * 0.8]] : [[-r0 * 0.5, r0 * 0.5], [l * 0.1, r0], [l * 0.9, r1], [l + r1 * 0.6, r1 * 0.45]]
    const rings = prof.map(([s, r]) => Array.from({ length: n }, (_, i) => { const q = (i / n) * 2 * Math.PI, c = r * Math.cos(q), e = r * Math.sin(q); return [0, 1, 2].map((k) => a[k] + t[k] * s + u[k] * c + v[k] * e) as V3 }))
    p.loft(rings)
    if (t[2] > -0.3) p.cap(rings[rings.length - 1], true) // ends that point down are never seen
    if (t[2] < 0.3) p.cap(rings[0], false)
  }
  /** The bronze group on the attic: a standing muse with raised lyre, the rearing winged horse behind her, two seated figures. */
  function group(x: number, y: number, z: number) {
    const P = (a: number, b: number, c: number): V3 => [x + a, y + b, z + c] // a towards Bournonvilles Passage, b forwards
    prism(dark, rectRing(x - 3.0, y - 2.0, x + 3.0, y + 1.1), z, z + 0.5)
    prism(dark, rectRing(x - 1.5, y - 1.9, x + 1.5, y + 0.9), z + 0.5, z + 1.1)
    const n = D ? 6 : 4, L = (a: V3, b: V3, r0: number, r1: number) => D ? limb(dark, a, b, r0, r1, n) : (() => { limb(dark, a, b, r0 * 1.1, r1 * 1.1, 4) })()
    // Muse.
    turned(dark, x + 0.45, y + 0.4, D ? [[z + 1.0, 0.72], [z + 1.3, 0.62], [z + 2.5, 0.44], [z + 2.9, 0.34], [z + 3.5, 0.46], [z + 3.75, 0.16], [z + 3.85, 0.14]] : [[z + 1.0, 0.68], [z + 2.8, 0.38], [z + 3.5, 0.46], [z + 3.8, 0.1]], D ? 10 : 6, D)
    L(P(0.45, 0.45, 3.9), P(0.45, 0.45, 4.2), 0.24, 0.24)
    L(P(0.1, 0.4, 3.5), P(-0.15, 0.4, 4.45), 0.15, 0.1); if (D) { L(P(0.85, 0.45, 3.4), P(1.2, 0.8, 2.75), 0.14, 0.09); L(P(0.0, 0.1, 1.2), P(0.0, 0.2, 3.3), 0.4, 0.2) }
    // Lyre.
    if (D) { L(P(-0.32, 0.4, 4.4), P(-0.4, 0.4, 5.25), 0.07, 0.03); L(P(0.05, 0.4, 4.4), P(0.12, 0.4, 5.25), 0.07, 0.03); L(P(-0.36, 0.4, 5.0), P(0.08, 0.4, 5.0), 0.05, 0.05) } else dark.loft([up(rectRing(x - 0.35, y + 0.3, x + 0.05, y + 0.5), z + 4.3), up(rectRing(x - 0.38, y + 0.35, x + 0.08, y + 0.45), z + 5.2)])
    // Horse: haunches back, chest, neck, head, legs, tail and wings.
    const h = -0.95
    L(P(h, -2.6, 2.35), P(h, -0.6, 2.75), 0.62, 0.68); L(P(h, -0.5, 2.9), P(h, 0.15, 3.75), 0.5, 0.26); L(P(h, 0.15, 3.85), P(h, 0.75, 3.35), 0.25, 0.14)
    for (const s of [-0.3, 0.3]) { L(P(h + s, -2.7, 2.1), P(h + s, -2.9, 1.2), 0.32, 0.14); L(P(h + s, -2.9, 1.2), P(h + s, -2.4 - s, 0.5), 0.14, 0.12); L(P(h + s, -0.4, 2.4), P(h + s, 0.5, 2.0 + s), 0.24, 0.13); if (D) L(P(h + s, 0.5, 2.0 + s), P(h + s, 0.45, 1.3 + s), 0.13, 0.1) }
    L(P(h, -3.1, 2.6), P(h, -3.9, 1.8), 0.16, 0.12)
    for (const s of [-1, 1]) {
      const r = P(h + s * 0.45, -0.7, 3.0), t = P(h + s * 1.35, -3.0, 4.75), q = P(h + s * 0.95, -2.6, 3.2), e = P(h + s * 0.6, -1.5, 2.7), g = P(h + s * 0.8, -1.5, 4.0)
      leaf(dark, [r, g, t, q, e])
    }
    // Seated figures at both ends.
    for (const s of [-1, 1]) {
      L(P(s * 1.7, 0.2, 0.9), P(s * 1.65, 0.1, 1.85), 0.5, 0.36); L(P(s * 1.65, 0.15, 2.15), P(s * 1.65, 0.15, 2.35), 0.22, 0.2)
      L(P(s * 1.8, 0.45, 0.95), P(s * 2.5, 0.75, 1.0), 0.36, 0.26); L(P(s * 2.5, 0.75, 0.9), P(s * 2.95, 0.8, 0.45), 0.26, 0.18)
      if (D) L(P(s * 1.95, 0.3, 1.7), P(s * 2.45, 0.4, s > 0 ? 1.35 : 1.9), 0.14, 0.09)
      if (D && s > 0) L(P(2.4, 0.45, 1.5), P(2.4, 0.45, 1.65), 0.24, 0.22)
    }
  }

  // ---------------------------------------------------------------- auditorium and stage: drum, vault and lantern
  {
    const x0 = 0.45, H = 15.0, R = 13.8, yc = 41.6, y0 = 8.0, zb = 16.8, z1 = 24.05, zc = 25.05, N = D ? 24 : 12
    const pt = (r: number, i: number, z: number): V3 => { const a = (i / N) * Math.PI; return [x0 + r * Math.cos(a), yc + r * Math.sin(a), z] }
    // Curved front.
    for (let i = 0; i < N; i++) {
      const n = pt(1, i + 0.5, 0), o: V3 = [n[0] - x0, n[1] - yc, 0]
      const strip = (p: Part, r0: number, za: number, r1: number, zb2: number, out: V3) => face(p, [pt(r0, i, za), pt(r0, i + 1, za), pt(r1, i + 1, zb2), pt(r1, i, zb2)], out)
      strip(sand, R, zb, R, z1, o); strip(sand, R, z1 - 0.25, R + 0.85, z1 + 0.45, [o[0], o[1], -1]); strip(sand, R + 0.85, z1 + 0.45, R + 0.85, zc, o); strip(zinc, R + 0.85, zc, 13.1, zc + 0.12, [0, 0, 1])
      if (D) strip(pale, R + 0.05, z1 - 0.75, R + 0.05, z1 - 0.3, o)
    }
    const chord = (deg: number, hw: number) => { // a short tangent wall for a window or a pilaster
      const a = (deg * Math.PI) / 180, r = R * Math.cos(Math.PI / N / 2) + 0.06, c: XY = [x0 + r * Math.cos(a), yc + r * Math.sin(a)], t: XY = [-Math.sin(a), Math.cos(a)]
      return new Wall([c[0] - t[0] * hw, c[1] - t[1] * hw], [c[0] + t[0] * hw, c[1] + t[1] * hw])
    }
    for (let k = -3; k <= 3; k++) oculus(chord(90 + k * 23.5, 1.4), 1.4, 21.7, 0.78, 0.06, pale)
    if (D) {
      for (let k = -4; k < 4; k++) { const w = chord(90 + (k + 0.5) * 23.5, 0.9); if (Math.abs(k + 0.5) < 3.8) for (const e of [0.45, 1.35]) tab(sand, w, e - 0.28, e + 0.28, 17.4, z1 - 0.3, 0.14, -0.1) }
      for (let k = 0; k < 32; k++) { const w = chord(2 + (176 * k) / 31, 0.16); bracket(sand, w, 0, 0.32, z1 - 0.15, z1 + 0.35, 0.6, -0.1) }
      for (let k = -4; k <= 4; k++) { const a = ((90 + k * 21.5) * Math.PI) / 180; turned(pale, x0 + 13.9 * Math.cos(a), yc + 13.9 * Math.sin(a), [[zc, 0.32], [zc + 0.5, 0.34], [zc + 0.8, 0.02]], 6) }
    }
    // Straight sides, the corner blocks beside the curve, and the rear gable.
    const we = new Wall([x0 + H, y0], [x0 + H, yc + 0.8]), ww = new Wall([x0 - H, yc + 0.8], [x0 - H, y0]), rear = new Wall([x0 - H, y0], [x0 + H, y0])
    const cE = new Wall([x0 + H, yc + 0.8], [x0 + R - 0.6, yc + 0.8]), cW = new Wall([x0 - R + 0.6, yc + 0.8], [x0 - H, yc + 0.8])
    for (const w of [we, ww, rear, cE, cW]) {
      w.rect(sand, 0, w.L, zb, z1)
      const a = w === cW ? 0 : 1, b = w === cE ? 0 : 1
      for (const [d0, za, d1, zz] of [[0, z1 - 0.25, 0.85, z1 + 0.45], [0.85, z1 + 0.45, 0.85, zc]]) face(sand, [w.at(-a * d0, za, d0), w.at(w.L + b * d0, za, d0), w.at(w.L + b * d1, zz, d1), w.at(-a * d1, zz, d1)], [w.n[0] * (zz - za), w.n[1] * (zz - za), -(d1 - d0)])
      roof(zinc, [w.at(-a * 0.85, zc, 0.85), w.at(w.L + b * 0.85, zc, 0.85), w.at(w.L, zc + 0.12, -2), w.at(0, zc + 0.12, -2)])
      if (D && w.L > 5) { const m = Math.round(w.L / 1.0); for (let i = 0; i < m; i++) { const u = ((i + 0.5) * w.L) / m; bracket(sand, w, u - 0.16, u + 0.16, z1 - 0.15, z1 + 0.35, 0.62) } }
    }
    for (const w of [we, ww]) {
      for (const y of [11.4, 16.9, 22.4]) oculus(w, w.uy(y), 21.7, 0.78, 0, pale)
      if (D) for (const y of [8.7, 14.1, 19.7, 41.8]) for (const e of y === 14.1 || y === 19.7 ? [-0.45, 0.45] : [0]) w.box(sand, w.uy(y) + e - 0.3, w.uy(y) + e + 0.3, 17.4, z1 - 0.3, 0, 0.14)
      if (D) for (const y of [14.1, 19.7, 25.5, 31, 36.5]) { const p = w.at(w.uy(y), 0, 0.5); turned(pale, p[0], p[1], [[zc, 0.32], [zc + 0.5, 0.34], [zc + 0.8, 0.02]], 6) }
    }
    for (const x of [-7.5, 0, 7.5]) oculus(rear, rear.ux(x0 + x), 21.7, 0.78, 0, pale)
    // The vault: an elliptical section run back, turned round the front.
    const E = 13.2, B = 6.9, hip = (q: number) => y0 - 0.2 + (E - q) * 0.75, M = D ? 8 : 5, r1 = 3.0, zs = zc + 0.1
    const prof: XY[] = Array.from({ length: M + 1 }, (_, k) => { const a = (k / M) * Math.acos(r1 / E); return [E * Math.cos(a), zs + B * Math.sin(a)] })
    for (let k = 0; k < M; k++) {
      const [ra, za] = prof[k], [rb, zb2] = prof[k + 1]
      const nr = (r: number, z: number): XY => { const a = r / (E * E), b = (z - zs) / (B * B), l = Math.hypot(a, b); return [a / l, b / l] }
      const na = nr(ra, za), nb = nr(rb, zb2)
      for (let i = 0; i < N; i++) {
        const V = (r: number, j: number, z: number, q: XY): [V3, V3] => { const p = pt(r, j, z), a = (j / N) * Math.PI; return [p, [Math.cos(a) * q[0], Math.sin(a) * q[0], q[1]]] }
        const a = V(ra, i, za, na), b = V(ra, i + 1, za, na), c = V(rb, i + 1, zb2, nb), d = V(rb, i, zb2, nb)
        zinc.tri(a[0], b[0], c[0], undefined, undefined, undefined, [a[1], b[1], c[1]]); zinc.tri(a[0], c[0], d[0], undefined, undefined, undefined, [a[1], c[1], d[1]])
      }
      for (const s of [-1, 1]) {
        const a: V3 = [x0 + s * ra, hip(ra), za], b: V3 = [x0 + s * ra, yc, za], c: V3 = [x0 + s * rb, yc, zb2], d: V3 = [x0 + s * rb, hip(rb), zb2], A: V3 = [s * na[0], 0, na[1]], C: V3 = [s * nb[0], 0, nb[1]]
        zinc.tri(a, b, c, undefined, undefined, undefined, [A, A, C]); zinc.tri(a, c, d, undefined, undefined, undefined, [A, C, C])
      }
      face(zinc, [[x0 - ra, hip(ra), za], [x0 + ra, hip(ra), za], [x0 + rb, hip(rb), zb2], [x0 - rb, hip(rb), zb2]], [0, -1, 0.5])
    }
    { const [q, z] = prof[M]; face(zinc, [[x0 - q, hip(q), z], [x0 + q, hip(q), z], [x0 + q, 17.5, z], [x0 - q, 17.5, z]], [0, 0, 1]) } // the crown before the lantern
    // Standing seams, at about half their real number.
    if (D) {
      const seam = (f: (k: number, d: number, e: number) => V3, out: (e: number) => V3) => {
        for (let k = 0; k < M; k += 2) for (const e of [-1, 1]) face(zinc, [f(k, 0, e), f(k + 2 > M ? M : k + 2, 0, e), f(k + 2 > M ? M : k + 2, 0.16, 0), f(k, 0.16, 0)], out(e))
      }
      for (let i = 1; i < 24; i++) { const a = (i / 24) * Math.PI, c = Math.cos(a), s = Math.sin(a); seam((k, d, e) => { const r = prof[k][0] + d * 0.7; return [x0 + r * c - e * 0.07 * s, yc + r * s + e * 0.07 * c, prof[k][1] + d - 0.02] }, (e) => [-e * s, e * c, 0.3]) }
      for (const s of [-1, 1]) for (let y = 17.4; y < yc; y += 1.9) seam((k, d, e) => [x0 + s * (prof[k][0] + d * 0.7), y + e * 0.07, prof[k][1] + d - 0.02], (e) => [0, e, 0.3])
    }
    // The ventilation lantern along the ridge.
    const yl = 42.6, ye = 16.9, zl = zs + B * Math.sin(Math.acos(r1 / E)) - 0.15, n = D ? 12 : 5, xl = x0 + 0.15
    const plan = (r: number, z: number): V3[] => [[xl - r, ye - (r > 3.05 ? r - 3.05 : 0), z], [xl + r, ye - (r > 3.05 ? r - 3.05 : 0), z], ...Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI; return [xl + r * Math.cos(a), yl + r * Math.sin(a), z] as V3 })]
    zinc.loft([plan(3.05, zl), plan(3.05, 33.25)]); zinc.loft([plan(3.05, 33.25), plan(3.5, 33.45), plan(3.5, 33.7)])
    const top = plan(3.5, 33.7)
    for (let i = 2; i < top.length - 1; i++) face(zinc, [top[i], top[i + 1], [xl, yl, 34.3]], [0, 0, 1])
    face(zinc, [top[1], top[2], [xl, yl, 34.3], [xl, ye - 0.45, 34.3]], [0.2, 0, 1]); face(zinc, [top[0], top[top.length - 1], [xl, yl, 34.3], [xl, ye - 0.45, 34.3]], [-0.2, 0, 1]); face(zinc, [top[0], top[1], [xl, ye - 0.45, 34.3]], [0, -1, 0])
    if (D) for (const s of [-1, 1]) for (const y of [20, 24.5, 29, 33.5, 38]) face(dark, [[xl + s * 3.1, y - 1.2, 32.35], [xl + s * 3.1, y + 1.2, 32.35], [xl + s * 3.1, y + 1.2, 33.05], [xl + s * 3.1, y - 1.2, 33.05]], [s, 0, 0])
    for (const y of [19.2, 42.6]) turned(dark, xl, y, D ? [[34.2, 0.3], [34.6, 0.12], [35.4, 0.1], [35.6, 0.16], [35.8, 0.08], [37.3, 0.02]] : [[34.2, 0.22], [37.3, 0.04]], D ? 6 : 4)
    // White winged sphinxes on the drum's edge, looking outwards.
    for (const s of [-1, 1]) for (const y of [8.9, 24.2, 41.3]) {
      const x = x0 + s * 14.5, z = zc + 0.05
      prism(pale, rectRing(x - 0.75, y - 0.45, x + 0.75, y + 0.45), z - 0.1, z + 0.25)
      const S = (a: number, b: number, c: number): V3 => [x + s * a * 1.25, y + b * 1.25, z + 0.25 + c * 1.25]
      if (D) {
        limb(pale, S(-0.45, 0, 0.35), S(0.2, 0, 0.75), 0.33, 0.26, 5); limb(pale, S(0.22, 0, 0.85), S(0.35, 0, 1.25), 0.24, 0.14, 5); limb(pale, S(0.4, 0, 1.5), S(0.42, 0, 1.6), 0.2, 0.18, 5)
        for (const e of [-0.17, 0.17]) { limb(pale, S(0.3, e, 0.7), S(0.55, e, 0.08), 0.11, 0.09, 4); leaf(pale, [S(0.1, e, 0.9), S(-0.25, e * 1.6, 1.3), S(-0.35, e * 2, 2.05), S(-0.6, e * 1.8, 1.9), S(-0.5, e * 1.2, 0.7)]) }
      } else { const q = [[S(-0.6, -0.3, 0), S(0.6, -0.3, 0), S(0.6, 0.3, 0), S(-0.6, 0.3, 0)], [S(-0.5, -0.25, 0.9), S(0.5, -0.25, 1.0), S(0.5, 0.25, 1.0), S(-0.5, 0.25, 0.9)], [S(-0.45, -0.1, 2.0), S(0.2, -0.1, 1.7), S(0.2, 0.1, 1.7), S(-0.45, 0.1, 2.0)]].map((r) => s > 0 ? r : [...r].reverse()); pale.loft(q); pale.cap(q[2], true) }
    }
  }
  // South end of the 1874 house beside the glazed link.
  {
    const w = new Wall([XW, 0], [x_(14.6), 0]), e = new Wall([AX + 14.6, 0], [XE, 0])
    function x_(k: number) { return AX - k }
    wallTo(w, Z.fr1); orders(w, 1, 0); balustrade(w, 2, Z.cor1, 18.0, 0.35, 0.35); e.rect(sand, 0, e.L, 0, 17.7)
    face(sand, [w.at(w.L, Z.cor1, -0.35), w.at(w.L, 18, -0.35), w.at(w.L, 18, -0.7), w.at(w.L, Z.cor1, -0.7)], [1, 0, 0])
    roof(sand, [e.at(0, 17.7, 0), e.at(e.L, 17.7, 0), e.at(e.L, 17.7, -0.35), e.at(0, 17.7, -0.35)]); face(sand, [e.at(0, 17, -0.35), e.at(e.L, 17, -0.35), e.at(e.L, 17.7, -0.35), e.at(0, 17.7, -0.35)], [0, 1, 0])
  }

  // ---------------------------------------------------------------- the back of house: roofs over the rehearsal block
  const G = 0.6 // the pavement behind stands a little higher
  {
    const zc = 17.6
    roof(zinc, [[-16.6, -62.9, zc], [22.7, -63.6, zc], [22.7, 0, zc], [-16.3, 0, zc]])
    roof(zinc, [[-14.3, 0, zc], [22.4, 0, zc], [22.4, 8, zc], [-14.3, 8, zc]])
    // Glazed sheds, each a steep light and a sloping back.
    const sheds = (xa: number, xb: number, ya: number, yb: number, n: number) => {
      const s = (yb - ya) / n
      for (let i = 0; i < n; i++) {
        const y = ya + i * s, h = 1.5
        face(dark, [[xa, y + s * 0.3, zc + h], [xb, y + s * 0.3, zc + h], [xb, y + s * 0.99, zc + 0.02], [xa, y + s * 0.99, zc + 0.02]], [0, 1, 0.8])
        face(zinc, [[xa, y + 0.02, zc], [xb, y + 0.02, zc], [xb, y + s * 0.3, zc + h], [xa, y + s * 0.3, zc + h]], [0, -1, 0.3])
        for (const [x, q] of [[xa, -1], [xb, 1]]) face(pale, [[x, y, zc], [x, y + s * 0.3, zc + h], [x, y + s, zc]], [q, 0, 0])
        if (D) for (let k = 0; k <= 3; k++) { const x = xa + ((xb - xa) * k) / 3; face(pale, [[x - 0.09, y + s * 0.3, zc + h + 0.06], [x + 0.09, y + s * 0.3, zc + h + 0.06], [x + 0.09, y + s * 0.95, zc + 0.21], [x - 0.09, y + s * 0.95, zc + 0.21]], [0, 1, 0.8]) }
      }
    }
    sheds(-13.6, -3.6, -60.5, -20.5, D ? 14 : 6); sheds(2.2, 14.5, -62, -46, D ? 6 : 3)
    /** A barrel-vaulted metal roof along x or y. */
    const vault = (a: XY, b: XY, r: number, z: number, h: number) => {
      const w = new Wall(a, b), n = D ? 8 : 5, S = (k: number): XY => { const t = (k / n) * Math.PI; return [r * Math.cos(t), z + h * Math.sin(t)] }
      for (let k = 0; k < n; k++) { const p = S(k), q = S(k + 1), m = ((k + 0.5) / n) * Math.PI; face(zinc, [w.at(0, p[1], p[0]), w.at(w.L, p[1], p[0]), w.at(w.L, q[1], q[0]), w.at(0, q[1], q[0])], [w.n[0] * Math.cos(m), w.n[1] * Math.cos(m), Math.sin(m)]) }
      for (const [u, q] of [[0, -1], [w.L, 1]]) face(zinc, Array.from({ length: n + 1 }, (_, k) => w.at(u, S(k)[1], S(k)[0])), [w.t[0] * q, w.t[1] * q, 0])
    }
    vault([-0.9, -20], [-0.9, -64], 2.5, zc, 4.1); vault([12.2, -18.5], [12.2, -43], 2.4, zc, 3.9); vault([14.6, -20.4], [-2, -20.4], 2.4, zc, 3.9)
    prism(dark, rectRing(1.2, -44.5, 10.4, -22), zc, zc + 2.6)
    if (D) for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) turned(pale, 3 + j * 2.8, -41 + i * 5, [[zc + 2.6, 0.8], [zc + 3.2, 0.5], [zc + 3.25, 0.02]], 6)
    if (D) { const g: XY[] = [2, 3, 4].map((k) => { const t = (k / 8) * Math.PI; return [-0.9 - 2.57 * Math.cos(t), zc + (k < 4 ? 4.17 : 4.1) * Math.sin(t)] }); for (const i of [0, 1]) face(win, [[g[i][0], -47, g[i][1]], [g[i][0], -53, g[i][1]], [g[i + 1][0], -53, g[i + 1][1]], [g[i + 1][0], -47, g[i + 1][1]]], [-1, 0, 1]) }
    prism(zinc, rectRing(16.2, -58, 20.5, -52), zc, zc + 3); prism(zinc, rectRing(-15.6, -57, -12.4, -53), zc, zc + 2.6)
    // Lean-to beside the stage tower.
    roof(zinc, [[14.9, 8.2, 19], [22.4, 8.2, 17.7], [22.4, 25, 17.7], [14.9, 25, 19]], [0.1, 0, 1])
    prism(zinc, rectRing(15.6, -14, 21.5, -2), zc, 20)
  }
  /** A free-standing member, closed all round. */
  function post(w: Wall, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, p = dark) {
    w.box(p, u0, u1, z0, z1, d0, d1); face(p, [w.at(u0, z0, d0), w.at(u1, z0, d0), w.at(u1, z1, d0), w.at(u0, z1, d0)], [-w.n[0], -w.n[1], 0])
  }
  /** One tilted louvre blade: its face and its underside. */
  function blade(w: Wall, u0: number, u1: number, z: number) {
    face(dark, [w.at(u0, z + 0.24, 0.1), w.at(u1, z + 0.24, 0.1), w.at(u1, z - 0.13, 0.36), w.at(u0, z - 0.13, 0.36)], [w.n[0], w.n[1], 1])
    face(dark, [w.at(u0, z - 0.13, 0.36), w.at(u1, z - 0.13, 0.36), w.at(u1, z - 0.08, 0.06), w.at(u0, z - 0.08, 0.06)], [0, 0, -1])
  }
  /** Louvred glazing of the links: dark panes behind bold horizontal blades. */
  function louvres(w: Wall, u0: number, u1: number, z0: number, z1: number) {
    w.rect(win, u0, u1, z0, z1, 0.05)
    const n = D ? Math.round((z1 - z0) / 0.62) : 5
    for (let i = 0; i < n; i++) { const z = z0 + ((i + 0.5) * (z1 - z0)) / n, h = D ? 0.17 : 0.5; if (D) blade(w, u0, u1, z); else w.rect(dark, u0, u1, z - h, z + h, 0.12) }
    const m = Math.max(1, Math.round((u1 - u0) / 3)); if (D) for (let i = 0; i <= m; i++) { const u = u0 + ((u1 - u0) * i) / m; w.box(dark, u - 0.08, u + 0.08, z0, z1 + 0.3, 0.05, 0.5) }
  }
  {
    const X = -16.5, lk = new Wall([X, 0.1], [X, -15.2]), T = 19.4
    lk.rect(pale, 0, lk.L, 0, T); roof(zinc, [[X, 0.1, T], [X, -15.2, T], [-13, -15.2, T], [-13, 0.1, T]])
    face(pale, [[X, 0.1, 17], [-13, 0.1, 17], [-13, 0.1, T], [X, 0.1, T]], [0, 1, 0]); face(pale, [[X, -15.2, 17], [-13, -15.2, 17], [-13, -15.2, T], [X, -15.2, T]], [0, -1, 0]); face(pale, [[-13, 0.1, 17], [-13, -15.2, 17], [-13, -15.2, T], [-13, 0.1, T]], [1, 0, 0])
    louvres(lk, 1.6, 12.8, 5.5, 18.4); lk.rect(dark, 1.6, 12.8, G, 5.5, 0.05)
    for (const u of [4.4, 8.2]) lk.rect(win, u - 1.2, u + 1.2, G, 4.2, 0.1)
    if (D) { lk.box(dark, 1.6, 12.8, 4.3, 5.5, 0, 0.5); for (let z = 1.6; z < 19; z += 0.75) for (const [a, b] of [[0.42, 1.6], [12.8, lk.L]]) lk.rect(sand, a, b, z - 0.03, z + 0.03, 0.035) }
    // The same on Tordenskjoldsgade, between the stage tower and the older range.
    const e = new Wall([22.8, -14.1], [22.9, -3.05]), f = new Wall([25.5, -17.6], [22.8, -14.1])
    roof(zinc, [[21.4, -17.7, 18.6], [25.5, -17.6, 18.6], [22.8, -14.1, 18.6], [22.9, -3.05, 18.6], [21.4, -3.05, 18.6]]); face(zinc, [[21.4, -17.7, 17.6], [21.4, -3.05, 17.6], [21.4, -3.05, 18.6], [21.4, -17.7, 18.6]], [-1, 0, 0]); face(zinc, [[21.4, -17.7, 17.3], [25.5, -17.6, 17.3], [25.5, -17.6, 18.6], [21.4, -17.7, 18.6]], [0, -1, 0])
    e.rect(dark, 0, e.L, 0, 18.6); f.rect(dark, 0, f.L, 0, 18.6); louvres(e, 0.1, e.L - 0.1, 5.5, 18.0); if (D) louvres(f, 0.1, f.L - 0.1, 5.5, 18.0)
  }
  /** The palazzo front of the older ranges: arched ground floor, mezzanine pairs, tall arched windows, attic pairs. */
  function palazzo(w: Wall, us: number[], groundArch: boolean, zt = 17.3) {
    w.rect(pale, 0, w.L, 0, zt)
    const L = w.L, line = (z0: number, z1: number, d: number) => D ? w.box(pale, 0, L, z0, z1, 0, d) : w.rect(sand, -0.05, L + 0.05, z0, z1, 0.05)
    line(7.95, 8.35, 0.35); line(16.6, 17.3, 0.6); if (D) { line(14.0, 14.25, 0.22); line(4.75, 4.95, 0.1); line(9.35, 9.5, 0.12) }
    us.forEach((u, i) => {
      if (groundArch) { w.poly(win, arched(u, 0.9, G + 1.2, 3.35, Q), 0.06); if (D) bars(w, u, 0.9, G + 1.2, 4.1, 1, [3.3], 0.1) }
      else { if (D) w.box(sand, u - 1.15, u + 1.15, G + 0.7, 4.6, 0, 0.1); w.rect(win, u - 0.9, u + 0.9, G + 1.0, 4.4, D ? 0.13 : 0.06); if (D) w.rect(sand, u - 0.14, u + 0.14, G + 1.0, 4.4, 0.17) }
      w.rect(win, u - 0.9, u + 0.9, 5.5, 7.35, 0.06); if (D) { tab(pale, w, u - 0.17, u + 0.17, 5.5, 7.35, 0.22); w.box(dark, u - 1.05, u + 1.05, 7.35, 7.55, 0, 0.14) }
      w.poly(win, arched(u, 0.9, 9.55, 11.75, Q), 0.06)
      if (D) { archRing(pale, w, u, 11.75, 0.9, 1.15, 0.14); for (const s of [-1, 1]) tab(pale, w, u + s * 1.02 - 0.12, u + s * 1.02 + 0.12, 9.5, 11.75, 0.14); bars(w, u, 0.9, 9.55, 12.5, 1, [11.7, 10.6], 0.1); for (let k = 0; k < 4; k++) w.rect(dark, u - 0.8 + k * 0.45, u - 0.55 + k * 0.45, 8.45, 9.3, 0.03) }
      if (D) for (const s of [-1, 1]) w.rect(win, u + s * 0.52 - 0.4, u + s * 0.52 + 0.4, 14.55, 15.95, 0.06); else w.rect(win, u - 0.92, u + 0.92, 14.55, 15.95, 0.06)
      if (D && i < us.length - 1) { const m = (u + us[i + 1]) / 2; tab(pale, w, m - 0.3, m + 0.3, 8.35, 14.0, 0.14) }
    })
  }
  {
    const A: XY = [-27, -15.1], C: XY = [-31.6, -62.7], tb = 24.0 / 47.8, B: XY = [A[0] + (C[0] - A[0]) * tb, A[1] + (C[1] - A[1]) * tb]
    const w = new Wall(A, B), side = new Wall([-16.5, -15.2], A), dk = new Wall(B, C)
    palazzo(w, Array.from({ length: 7 }, (_, i) => 2.1 + i * 3.33), true, 17.75); palazzo(side, [2.4, 5.4, 8.4], true, 17.6) // the walls run up behind the eaves to the roofs
    // Slate roof to a ridge, hipped at the link; metal over the framed block, both easing back to the sheds.
    const ze = 17.35, zr = 22.8, o = 0.6
    const eA = w.at(-o, ze, o), eB = w.at(w.L, ze, o), rA: V3 = [-21.6, -21.5, zr], rB: V3 = [-23.4, B[1], zr], iA: V3 = [-15.9, -21.5, 21], iB: V3 = [-16.4, B[1], 21], eS: V3 = [-16.4, -14.6, ze]
    roof(dark, [eA, eB, rB, rA], [-1, 0, 1]); roof(dark, [eS, eA, rA, iA], [0, 1, 1]); roof(dark, [rA, rB, iB, iA])
    const eC = dk.at(dk.L, 18.1, 0.3), eD = dk.at(0, 18.1, 0.3), rC: V3 = [-26.2, C[1], zr], iC: V3 = [-16.4, C[1], 21]
    face(zinc, [eB, eD, rB], [0, 1, 0]) // the metal roof starts higher
    roof(zinc, [eD, eC, rC, rB], [-1, 0, 1]); roof(zinc, [rB, rC, iC, iB])
    face(zinc, [iA, iB, [iB[0], iB[1], 17.6], [iA[0], iA[1], 17.6]], [1, 0, 0]); face(zinc, [iB, iC, [iC[0], iC[1], 17.6], [iB[0], iB[1], 17.6]], [1, 0, 0]); face(zinc, [eS, iA, [iA[0], iA[1], 17.3]], [1, 0, 0])
    if (D) for (let i = 0; i < 6; i++) { const t = (i + 0.6) / 6.4, P = (a: number, b: number): V3 => [0, 1, 2].map((k) => (eA[k] + (eB[k] - eA[k]) * a) * (1 - b) + (rA[k] + (rB[k] - rA[k]) * a) * b + [-0.05, 0, 0.08][k]) as V3; face(win, [P(t - 0.017, 0.33), P(t + 0.017, 0.33), P(t + 0.017, 0.58), P(t - 0.017, 0.58)], [-1, 0, 1]) }
    // The framed block: concrete below, three storeys behind dark screens.
    dk.rect(pale, 0, dk.L, 0, 18.3); dk.rect(win, 0.3, dk.L - 0.3, 6.1, 8.6, 0.05); dk.rect(win, 0.3, dk.L - 0.3, 9.5, 17.6, 0.05)
    for (const z of D ? [6.3, 7.0, 7.7, 8.4, 9.8, 10.7, 11.6, 12.5, 13.4, 14.3, 15.2, 16.1, 17.0, 17.6] : [7.3, 10.8, 13.4, 16]) { const h = D ? 0.13 : 0.35; if (D) blade(dk, 0.2, dk.L - 0.2, z); else dk.rect(dark, 0.2, dk.L - 0.2, z - h, z + h, 0.1) }
    const nb = 8; for (let i = 0; i <= nb; i++) { const u = 0.35 + ((dk.L - 0.7) * i) / nb; if (D) dk.box(dark, u - 0.14, u + 0.14, 5.9, 17.9, 0, 0.45); else if (i === nb) tab(dark, dk, u - 0.18, u + 0.18, 6, 17.8, 0.14); else dk.rect(dark, u - 0.18, u + 0.18, 6, 17.8, 0.14) }
    for (const [u, h, a, b] of [[2.8, 0.7, 1.9, 3.6], [8.0, 2.2, 1.9, 5.8], [14.6, 1.0, 1.2, 4.8], [20.5, 0.6, 2.4, 3.6]]) dk.rect(win, u - h, u + h, a + G - 0.6, b, 0.06)
    if (D) { const P = (u: number, t: number): V3 => { const a = dk.at(u, 18.1, 0.3), b: V3 = [rB[0] + ((rC[0] - rB[0]) * u) / dk.L, rB[1] + ((rC[1] - rB[1]) * u) / dk.L, zr]; return [a[0] + (b[0] - a[0]) * t - 0.05, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t + 0.08] }; for (let i = 0; i < 9; i++) face(win, [P(1 + i * 2.4, 0.12), P(2.7 + i * 2.4, 0.12), P(2.7 + i * 2.4, 0.3), P(1 + i * 2.4, 0.3)], [-1, 0, 1]) }
    new Wall(C, [0.2, -65.3]).rect(pale, 0, 32, 0, 17.55); new Wall([0.2, -65.3], [27.2, -64.2]).rect(pale, 0, 27.02, 0, 17.55)
    face(pale, [[C[0], C[1], 17.6], [eC[0], eC[1], 18.1], [rC[0], rC[1], zr], [iC[0], iC[1], 21], [iC[0], iC[1], 17.5]], [0, -1, 0])
    roof(zinc, [[C[0], C[1], 17.55], [0.2, -65.3, 17.55], [27.2, -64.2, 17.55], [22, -60, 17.55], [-14, -60, 17.55]])
    // Tordenskjoldsgade: the same palazzo front over eight bays, then a plain rendered house.
    const a: XY = [25.5, -17.6], c: XY = [27.2, -64.2], k = 27.6 / 46.63, m: XY = [a[0] + (c[0] - a[0]) * k, a[1] + (c[1] - a[1]) * k]
    const p1 = new Wall(m, a), p2 = new Wall(c, m)
    palazzo(p1, Array.from({ length: 8 }, (_, i) => p1.L - 2.0 - i * 3.37), false, 17.6)
    p2.rect(pale, 0, p2.L, 0, 18.8)
    for (let i = 0; i < 5; i++) for (const z of D ? [1.8, 5.0, 8.1, 11.2, 14.4] : [1.8, 6.5, 11.5]) p2.rect(win, 1.2 + i * 3.7, 3.4 + i * 3.7, z, z + (D ? 1.7 : 3), 0.06)
    const q = (w: Wall, z: number, zr2: number) => { const o2 = 0.5; roof(zinc, [w.at(0, z, o2), w.at(w.L, z, o2), w.at(w.L, zr2, -5), w.at(0, zr2, -5)], [1, 0, 1]); roof(zinc, [w.at(0, zr2, -5), w.at(w.L, zr2, -5), w.at(w.L, 17.6, -7), w.at(0, 17.6, -7)], [-1, 0, 1]) ; for (const [u, s, zb] of w === p1 ? [[w.L, 1, 17.3]] : [[0, -1, 17.6], [w.L, 1, 17.3]]) face(zinc, [w.at(u, zb, 0), w.at(u, z, o2), w.at(u, zr2, -5), w.at(u, zb, -7)], [w.t[0] * s, w.t[1] * s, 0]) }
    q(p1, 17.35, 21); q(p2, 18.6, 21.6)
  }

  // ---------------------------------------------------------------- Stærekassen: the stage tower over the street
  const TX0 = 22.4, TX1 = 40.05, TY0 = -3.1, TY1 = 22.35, TM = (TX0 + TX1) / 2, STRIP = 1.15
  {
    const IMP = 4.2, CR = 6.45, hw = 6.55, z1 = 33.3
    const n = new Wall([TX1, TY1], [TX0, TY1]), s = new Wall([TX0, TY0], [TX1, TY0]), e = new Wall([TX1, TY0], [TX1, TY1]), w = new Wall([TX0, TY1], [TX0, TY0])
    const R = (hw * hw + (CR - IMP) ** 2) / (2 * (CR - IMP)), half = Math.asin(hw / R), N = D ? 12 : 6
    const crown = (u: number): XY[] => Array.from({ length: N + 1 }, (_, i) => { const a = -half + (2 * half * i) / N; return [u + R * Math.sin(a), CR - R + R * Math.cos(a)] })
    for (const f of [n, s]) {
      const m = f.L / 2, A = crown(m)
      for (let i = 0; i < N; i++) { f.poly(pale, [A[i], A[i + 1], [A[i + 1][0], 13.5], [A[i][0], 13.5]]); if (D) f.poly(pale, [A[i], A[i + 1], [A[i + 1][0], A[i + 1][1] + 0.3], [A[i][0], A[i][1] + 0.3]], 0.12) }
      f.rect(pale, STRIP, m - hw, IMP, 13.5); f.rect(pale, m + hw, f.L - STRIP, IMP, 13.5); f.rect(pale, STRIP, f.L - STRIP, 13.5, z1)
      for (const [a, b] of [[0, m - hw], [m + hw, f.L]]) { f.rect(dark, a, b, 0, IMP); if (D) f.box(dark, a, b, IMP - 0.2, IMP, 0, 0.15) }
      for (const [a, b] of [[0, STRIP], [f.L - STRIP, f.L]]) tab(dark, f, a, b, IMP, z1, 0.15)
      // Curtains of green copper between slim piers, each with a gilt figure.
      const c0 = [-3.3, 0.05, 3.3]
      f.rect(dark, m - 5.6, m + 5.6, 17.3, 17.9, D ? 0.35 : 0.1)
      if (D) { f.box(dark, m - 5.6, m + 5.6, 17.5, 17.9, 0, 0.45); f.box(dark, m - 5.4, m + 5.4, 26.6, 26.85, 0, 0.3); f.box(dark, STRIP, f.L - STRIP, 16.4, 16.75, 0, 0.35); f.rect(dark, m - 0.28, m + 0.28, 27.0, 28.6, 0.05); f.rect(sand, STRIP, f.L - STRIP, 31.05, 31.25, 0.1) } else f.rect(dark, m - 5.4, m + 5.4, 26.6, 26.95, 0.1)
      c0.forEach((k, j) => {
        const u = m + k, h = 1.4, z0 = 17.95
        if (D) {
          // Folds: alternating narrow planes.
          for (let i = 0; i < 8; i++) { const a = u - h + (i * 2 * h) / 8, b = a + (2 * h) / 8, d0 = i % 2 ? 0.16 : 0.04, d1 = i % 2 ? 0.04 : 0.16; face(copper, [f.at(a, z0, d0), f.at(b, z0, d1), f.at(b, 26.5, d1), f.at(a, 26.5, d0)], f.out) }
          for (const q of [-1, 1]) f.box(pale, u + q * (h + 0.13) - 0.13, u + q * (h + 0.13) + 0.13, z0 - 0.1, 26.6, 0, 0.35)
        } else f.rect(copper, u - h, u + h, z0, 26.5, 0.07)
        // The figures.
        const p = f.at(u + (j === 0 ? 0.1 : j === 2 ? -0.1 : 0), z0, 0.45), F = (a: number, b: number, c: number): V3 => [p[0] + f.t[0] * a + f.n[0] * b, p[1] + f.t[1] * a + f.n[1] * b, z0 + c]
        prism(sand, ngon(p[0], p[1], 0.38, 4).map(([x, y]) => [x, y] as XY), z0, z0 + 1.35)
        const seg = D ? 7 : 4
        if (f === n || j === 1) {
          limb(sand, F(0, 0, 1.6), F(0.05, 0, 2.6), 0.42, 0.44, seg); limb(sand, F(0.05, 0.05, 3.05), F(0.05, 0.05, 3.2), 0.25, 0.25, seg)
          limb(sand, F(0.1, 0.2, 1.65), F(j === 2 ? -0.7 : 0.75, 0.45, 1.6), 0.32, 0.24, seg)
          if (D) { limb(sand, F(j === 2 ? -0.7 : 0.75, 0.45, 1.6), F(j === 2 ? -0.65 : 0.8, 0.4, 0.75), 0.23, 0.14, seg); limb(sand, F(-0.1, 0.2, 1.5), F(-0.3, 0.45, 0.6), 0.2, 0.1, seg); limb(sand, F(-0.35, 0.05, 2.6), F(j === 1 ? -0.85 : -0.4, 0.2, j === 1 ? 3.3 : 1.9), 0.13, 0.08, seg); limb(sand, F(0.4, 0.05, 2.6), F(j === 1 ? 0.8 : 0.2, 0.3, j === 1 ? 3.1 : 2.6), 0.13, 0.08, seg); if (j === 1) limb(sand, F(0.85, 0.25, 3.1), F(0.85, 0.25, 3.5), 0.2, 0.22, seg) }
        } else { limb(sand, F(0, 0, 1.4), F(0, 0, 2.3), 0.24, 0.26, seg); limb(sand, F(0, 0, 2.4), F(0, 0, 3.0), 0.3, 0.3, seg); limb(sand, F(0, 0, 3.4), F(0, 0, 3.5), 0.18, 0.18, seg) }
      })
      // Five louvres under the eaves.
      for (let i = 0; i < 5; i++) { const u = m + (i - 2) * 2.95; f.rect(sand, u - 1.2, u + 1.2, 31.45, 32.75, 0.05); if (D) for (let q = 0; q < 4; q++) f.rect(pale, u - 1.15, u + 1.15, 31.55 + q * 0.32, 31.7 + q * 0.32, 0.09) }
      if (f === n) {
        // The lit foyer band, on this side only.
        tab(pale, f, 0.4, f.L - 0.4, 13.5, 16.3, D ? 0.35 : 0.12, 0, true)
        for (const k of c0) f.rect(win, m + k - 1.35, m + k + 1.35, 14.15, 15.95, D ? 0.4 : 0.18)
        if (D) for (const q of [-1, 1]) { const u = m + q * 6.5; for (const [a, b, c, d] of [[-1.3, 1.3, 15.5, 15.65], [-1.3, 1.3, 14.2, 14.35], [-1.3, -1.15, 14.35, 15.5], [1.15, 1.3, 14.35, 15.5]]) f.rect(dark, u + a, u + b, c, d, 0.4) }
      }
      // Incised render: double uprights, lozenges and crosses.
      const cols = [-6.6, -3.3, 0, 3.3, 6.6], rows = f === n ? [11.6, 8.8] : [14.2, 11.3, 8.4], g = D ? 0.075 : 0.13
      const stroke = (a: XY, b: XY) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * g, y = ((b[0] - a[0]) / l) * g; f.poly(sand, [[a[0] + x, a[1] + y], [b[0] + x, b[1] + y], [b[0] - x, b[1] - y], [a[0] - x, a[1] - y]], 0.04) }
      const arcZ = (u: number) => { const d = Math.abs(u); return d < hw ? CR - R + Math.sqrt(R * R - d * d) : IMP }
      if (!D) for (const c of cols) for (const z of rows) for (const [q, part, d] of [[0.85, sand, 0.05], [0.5, pale, 0.09]] as [number, Part, number][]) f.poly(part, [[m + c - q, z], [m + c, z - q], [m + c + q, z], [m + c, z + q]], d)
      if (D) for (const c of cols) for (const z of rows.concat(Math.abs(c) > 6 ? [rows[rows.length - 1] - 2.8] : [])) for (const [a, b] of [[[-0.75, 0], [0, 0.75]], [[0, 0.75], [0.75, 0]], [[0.75, 0], [0, -0.75]], [[0, -0.75], [-0.75, 0]]] as [XY, XY][]) stroke([m + c + a[0], z + a[1]], [m + c + b[0], z + b[1]])
      if (D) for (const c of [-4.95, -1.65, 1.65, 4.95]) {
        for (const q of [-0.14, 0.14]) f.rect(sand, m + c + q - g, m + c + q + g, arcZ(c) + 0.35, f === n ? 13.5 : 16.3, 0.04)
        for (const z of rows.map((v) => v - 1.4)) for (const [a, b] of [[-0.95, -0.25], [0.95, 0.25]]) for (const v of [-0.7, 0.7]) if (z + v > arcZ(c) + 0.4) stroke([m + c + a, z + v], [m + c + b, z + Math.sign(v) * 0.06])
      }
    }
    // Passage: soffit and side walls, with the dark oval ring of its mosaic vault.
    const A = crown(TM), L = n.L
    for (let i = 0; i < N; i++) face(sand, [[A[i][0], TY0, A[i][1]], [A[i + 1][0], TY0, A[i + 1][1]], [A[i + 1][0], TY1, A[i + 1][1]], [A[i][0], TY1, A[i][1]]], [0, 0, -1])
    for (const q of [-1, 1]) { const x = TM + q * hw; face(dark, [[x, TY0, 0], [x, TY1, 0], [x, TY1, IMP], [x, TY0, IMP]], [-q, 0, 0]) }
    // Side walls where they show above the neighbours.
    for (const f of [e, w]) { f.rect(pale, 0, L * 1.44, 0, z1); for (const [a, b] of f === e ? [[0, 1.2]] : [[0, 1.2], [f.L - 1.2, f.L]]) tab(dark, f, a, b, IMP, z1, 0.12) }
    // The low curved roof with its upturned corners.
    const o = 1.3, x0 = TX0 - 0.75, x1 = TX1 + o, y0 = TY0 - o, y1 = TY1 + o, ze = 33.55, rise = 1.45, M = D ? 14 : 6
    const zc = (t: number) => ze + 0.35 + rise * (1 - (2 * t - 1) ** 2)
    const under = (a: XY, b: XY, c: XY, d: XY, out: V3) => face(dark, [[...a, z1 - 0.35], [...b, z1 - 0.35], [...c, ze], [...d, ze]], out)
    under([TX0, TY1], [TX1, TY1], [x1, y1], [x0, y1], [0, 1, -1]); under([TX0, TY0], [TX1, TY0], [x1, y0], [x0, y0], [0, -1, -1]); under([TX1, TY0], [TX1, TY1], [x1, y1], [x1, y0], [1, 0, -1]); under([TX0, TY0], [TX0, TY1], [x0, y1], [x0, y0], [-1, 0, -1])
    for (const [y, q] of [[y1, 1], [y0, -1]]) { face(dark, [[x0, y, ze], [x1, y, ze], [x1, y, ze + 0.35], [x0, y, ze + 0.35]], [0, q, 0]); for (let i = 0; i < M; i++) { const xa = x0 + ((x1 - x0) * i) / M, xb = x0 + ((x1 - x0) * (i + 1)) / M; face(dark, [[xa, y - q * 0.5, ze + 0.2], [xb, y - q * 0.5, ze + 0.2], [xb, y - q * 0.5, zc((i + 1) / M)], [xa, y - q * 0.5, zc(i / M)]], [0, q, 0]) } roof(dark, [[x0, y, ze + 0.35], [x1, y, ze + 0.35], [x1, y - q * 0.5, ze + 0.35], [x0, y - q * 0.5, ze + 0.35]]) }
    for (const [x, q] of [[x0, -1], [x1, 1]]) face(dark, [[x, y0, ze], [x, y1, ze], [x, y1, ze + 0.35], [x, y0, ze + 0.35]], [q, 0, 0])
    for (let i = 0; i < M; i++) { const xa = x0 + ((x1 - x0) * i) / M, xb = x0 + ((x1 - x0) * (i + 1)) / M; face(dark, [[xa, y0 + 0.5, zc(i / M)], [xb, y0 + 0.5, zc((i + 1) / M)], [xb, y1 - 0.5, zc((i + 1) / M)], [xa, y1 - 0.5, zc(i / M)]], [0, 0, 1]) }
    for (const y of [y0, y1]) for (const x of [x0, x1]) { const sx = x === x0 ? 1 : -1, sy = y === y0 ? 1 : -1; if (!D) continue; const r = [[x, y], [x + sx * 2.7, y], [x + sx * 2.7, y + sy * 1.4], [x, y + sy * 1.4]] as XY[]; prism(dark, sx * sy > 0 ? r : [...r].reverse(), ze + 0.3, ze + 1.15) }
    if (D) for (let i = 0; i < 4; i++) prism(pale, rectRing(29.2, 1.2 + i * 2.1, 32.4, 2.8 + i * 2.1), 35, 35.75)
    prism(pale, rectRing(TX1 - 2.0, 1.5, TX1 - 0.6, 18), 34, 34.75)
    // The copper-roofed porch against the theatre, beside the arch.
    const px0 = 22.9 + 1.7, px1 = 27.3, py0 = TY1, py1 = 34.5
    prism(dark, rectRing(24.65, py0, px1 - 0.2, py1 - 0.2), 0, 4.3); prism(copper, rectRing(px0, py0, px1, py1), 4.3, 4.8)
  }
  // ---------------------------------------------------------------- Stærekassen: foyers and auditorium to Heibergsgade
  {
    const x0 = TX1, x1 = 75.0, ys = -2.35, y1 = 3.2, y2 = 20.8, y3 = 23.4, zl = 26.7, zu = 33.1, zn = 27.6
    const s = new Wall([x0, -2.8], [x1, -1.9]), e = new Wall([x1, -1.9], [74.4, y3]), nl = new Wall([74.4, y3], [x0, y3 - 0.7]), nu = new Wall([74.46, y2], [46.8, y2]), nr = new Wall([46.8, 22.9], [x0, 22.75]), su = new Wall([x0, y1], [74.88, y1])
    s.rect(pale, 0, s.L, 3.9, zl); e.rect(pale, 0, 5.3, 3.9, zl); e.rect(pale, 5.3, 22.7, 0, zu); e.rect(pale, 22.7, e.L, 0, zn); nl.rect(pale, 0, nl.L, 0, zn); nu.rect(pale, 0, nu.L, zn, zu); nr.rect(pale, 0, nr.L, zn, zu); su.rect(pale, 0, su.L, zl, zu)
    face(pale, [[46.8, y2, zn], [46.8, 22.9, zn], [46.8, 22.9, zu], [46.8, y2, zu]], [1, 0, 0])
    roof(dark, [[x0, -2.8, zl], [x1, -1.9, zl], [x1, y1, zl], [x0, y1, zl]]); roof(dark, [[x0, y1, zu], [74.88, y1, zu], [74.46, y2, zu], [x0, y2, zu]]); roof(dark, [[x0, y2, zu], [46.8, y2, zu], [46.8, 22.9, zu], [x0, 22.8, zu]]); roof(dark, [[46.8, y2, zn], [74.46, y2, zn], [74.4, y3, zn], [46.8, 22.9, zn]])
    if (D) { for (const [w, z] of [[s, zl], [su, zu], [nu, zu]] as [Wall, number][]) w.box(dark, 0, w.L, z - 0.25, z, 0, 0.15); s.rect(dark, 0, s.L, zl, zl + 0.05, -0.1) }
    face(pale, [[x0, 22.2, 0], [x0, 22.7, 0], [x0, 22.7, zu], [x0, 22.2, zu]], [-1, 0, 0]) // the slip beside the tower
    // Arcade of square piers along the pavement.
    const back = new Wall([x0, 0.6], [x1 - 0.1, 1.5]); back.rect(dark, 0, back.L, 0, 3.9); roof(dark, [[x0, -2.8, 3.9], [x1, -1.9, 3.9], [x1 - 0.1, 1.5, 3.9], [x0, 0.6, 3.9]], [0, 0, -1])
    const np = D ? 14 : 7; for (let i = 0; i < np; i++) { const u = 0.4 + ((s.L - 0.8) * i) / (np - 1); tab(dark, s, u - 0.4, u + 0.4, 0, 3.9, -0.05, -0.8) }
    face(dark, [[x1 - 0.1, -1.9, 0], [x1 - 0.1, 1.5, 0], [x1 - 0.1, 1.5, 3.9], [x1 - 0.1, -1.9, 3.9]], [-1, 0, 0]) // the arcade's closed end
    s.rect(dark, 0, s.L, 3.7, 4.15, 0.12); face(dark, [e.at(0, 0, 0), e.at(5.3, 0, 0), e.at(5.3, 3.9, 0), e.at(0, 3.9, 0)], [1, 0, 0])
    // Dark band and strips; windows in even rows above it, alternating below.
    s.rect(dark, 0, s.L, 16.6, 17.3, D ? 0.11 : 0.06); e.rect(dark, 0, 5.3, 16.6, 17.3, D ? 0.11 : 0.06)
    const sd = D ? 0.14 : 0.07 // the strips meet round the corner
    s.rect(dark, s.L - 1, s.L + sd, 4, zl, sd); tab(dark, s, s.L - 6.1, s.L - 5.1, 4, zl, sd); if (D) face(dark, [s.at(s.L - 1, 4, 0), s.at(s.L - 1, zl, 0), s.at(s.L - 1, zl, sd), s.at(s.L - 1, 4, sd)], [-1, 0, 0])
    e.rect(dark, -sd, 0.9, 4, zl, sd); if (D) { face(dark, [e.at(0.9, 4, 0), e.at(0.9, zl, 0), e.at(0.9, zl, sd), e.at(0.9, 4, sd)], [0, 1, 0]) }
    tab(dark, e, e.L - 0.8, e.L, 0, zn, sd)
    roof(dark, [s.at(s.L - 1, zl, 0), s.at(s.L - 1, zl, sd), s.at(s.L + sd, zl, sd), s.at(s.L, zl, 0)]); roof(dark, [e.at(-sd, zl, sd), e.at(0.9, zl, sd), e.at(0.9, zl, 0), e.at(0, zl, 0)])
    const pane = (w: Wall, u: number, h: number, z0: number, z1: number) => { if (D) w.rect(dark, u - h - 0.1, u + h + 0.1, z0 - 0.1, z1 + 0.1, 0.05); w.rect(win, u - h, u + h, z0, z1, D ? 0.09 : 0.06); if (D) { w.rect(pale, u - 0.05, u + 0.05, z0, z1, 0.12) } }
    for (let i = 0; i < 9; i++) {
      const u = 2.2 + i * 3.15
      for (const z of [18.0, 21.2, 24.1]) pane(s, u, 0.75, z, z + 1.4)
      if (i % 2) for (const z of [7.6, 10.4, 13.2]) pane(s, u, 0.75, z, z + 1.7); if (D) pane(s, u, 0.7, 4.7, 6.0)
      if (D && i % 2 === 0) for (let q = 0; q < 4; q++) { const z = 7.4 + q * 2.2; for (const k of [-1, 1]) for (const v of [-1, 1]) s.poly(sand, [[u + k * 0.75, z], [u + k * 0.6, z], [u, z + v * 0.95], [u, z + v * 1.1]], 0.04) }
    }
    for (const z of [18.0, 21.2, 24.1]) pane(s, s.L - 3.05, 1.3, z, z + 1.4); for (const z of [7.6, 10.4, 13.2]) pane(s, s.L - 3.05, 0.75, z, z + 1.7)
    for (const z of [5.0, 7.6, 10.4, 13.2]) pane(e, 2.7, 1.15, z, z + 1.7)
    for (const [u, z, h] of [[8.6, 23.6, 0.9], [12.6, 26.6, 0.9], [16.4, 23.4, 0.9], [14.2, 19.6, 1.0], [17.0, 19.0, 0.6], [15.4, 13.6, 0.9]]) pane(e, u, h, z, z + 1.7)
    if (D) { e.box(dark, 13.0, 18, 18.4, 18.7, 0, 0.9); e.rect(dark, 5.3, 11.6, 27.1, 27.4, 0.1); e.rect(dark, 13.6, 22.7, 27.1, 27.4, 0.1); e.rect(dark, 5.3, 22.7, 16.6, 17.2, 0.1) }
    // Two octagonal flues corbelled out of the gable.
    for (const [u, z0] of [[6.2, 16.8], [18.9, 16.8]]) { const p = e.at(u, 0, 0.2); turned(pale, p[0], p[1], [[z0 - 1.0, 0.3], [z0, 1.15], [34.0, 0.95]], D ? 8 : 5); turned(dark, p[0], p[1], [[34.0, 1.05], [34.7, 1.05], [34.9, 0.7], [35.2, 0.02]], D ? 8 : 5) }
    // North side over the neighbours' roofs.
    for (let i = 0; i < 5; i++) pane(nl, nl.ux(49.5 + i * 3.0), 0.8, 22.5, 25.7)
    for (const x of [42.5, 45.4]) { pane(nr, nr.ux(x), 0.7, 29.4, 31.6); pane(nl, nl.ux(x), 0.7, 23.9, 26.8) }
    for (const x of [64, 67, 70]) pane(nu, nu.ux(x), 0.75, 29.4, 31.5)
    if (D) { for (const x of [51, 57.9]) ring(nu, nu.ux(x)); nl.box(dark, 9, nl.L - 7, zn, zn + 0.1, -0.2, 0); for (let i = 0; i <= 18; i++) post(s, 0.3 + i * 1.6, 0.4 + i * 1.6, zl, zl + 1.9, -0.6, -0.5); post(s, 0.3, 29.2, zl + 1.8, zl + 1.9, -0.6, -0.5) }
    function ring(w: Wall, u: number) { const n = 14, a = arc(u, 30.4, 1.15, 0, 360, n), b = arc(u, 30.4, 0.98, 0, 360, n); for (let i = 0; i < n; i++) w.poly(sand, [a[i], a[i + 1], b[i + 1], b[i]], 0.05) }
  }

  // Everything above the ground line stands FOOT higher; the walls run down.
  const FOOT = 1.35
  for (const p of [sand, pale, zinc, dark, win, lamp, copper]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += FOOT

  // Night: the front is washed from the square, brightest at the doors and inside the loggia.
  const lit = (q: V3, n: V3) => {
    const p: V3 = [q[0], q[1], q[2] - FOOT]
    if (p[1] < 66.5 || p[2] > 20) return 0
    if (p[1] < 74.6 && Math.abs(p[0] - AX) < 6.8 && p[2] > 6.4 && p[2] < 14.8) return 1
    if (n[1] < 0.3) return 0
    return p[1] > 74 ? (p[2] < 6.4 ? 0.6 : 0.36 - (p[2] - 6) * 0.01) : 0.16
  }
  ship('Royal Danish Theatre', D ? 'copenhagen-royal-theatre.detail' : 'copenhagen-royal-theatre', [
    { part: sand, material: { ...finish('teater-sandstone', 0xd8c7a2), floodlight: lit } },
    { part: pale, material: { ...PALETTE.stone, color: 0xd9cfbe, name: 'stone', ...(D ? { floodlight: lit } : {}) } },
    { part: zinc, material: { ...PALETTE.roof, color: 0x9ba5aa } },
    { part: dark, material: finish('teater-bronze', 0x55585e) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: finish('neon-lantern', 0xf3ead2) },
    { part: copper, material: finish('teater-copper', 0x4a7a70) },
  ], { bearing: 342.2, osm: 'way/25466133', height: 38.65 }, D ? 40000 : 6500, D ? 1_500_000 : 250_000)
}
if (import.meta.main) { build(false); build(true) }
