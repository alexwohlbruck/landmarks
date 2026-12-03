/**
 * Sala São Paulo (Estação Júlio Prestes), São Paulo — procedural, CC0-1.0,
 * no textures.
 * bun generators/sao-paulo-sala-sao-paulo.ts
 *
 * Writes two levels of detail in the same frame and materials:
 *  - models/sao-paulo-sala-sao-paulo.glb (low, under 250 KB): the masses,
 *    the giant order, every bay with its upper two window rows grouped in
 *    one panel over a stone spandrel, the balcony parapets between the
 *    column pedestals, the attic's pedestals over the columns, the entrance
 *    marquees (praça front and under the north arch), the concourse's
 *    pitched roof, the tower's stages with its window pairs grouped two
 *    floors at a time, cupola and lantern;
 *  - models/sao-paulo-sala-sao-paulo.detail.glb (detailZoom 16, the detail
 *    bar of STYLE.md): the same one step finer — every window on its own
 *    floor with its surround, the ground storey's rustication, column bases
 *    and capitals, the balustrades as rails on posts, finials on the attic
 *    pedestals, the marquee's brackets, the tower's per-floor window pairs,
 *    corner brackets, urns, clock hood and cartouche, the cupola's ribs and
 *    the lantern's railing.
 *
 * Rework 3 (detail bar): per-floor windows moved to the detail model; added
 * from s7 the balustrades, attic pedestals and the praça marquee, and from
 * s19 the north arch's marquee and the pitched metal roof behind its
 * pediment (about 17 m deep, ridge ~28 m, ESTIMATED from s19).
 *
 * Frame: y along the building (model north = compass 325.4°, towards the
 * platforms), x across it (model west faces Praça Júlio Prestes, model east
 * the tracks), z up, metres. Placed at bearing -34.6°. Anchor -46.639788,
 * -23.534316, the middle of the OSM outline way/51414740 (height 23.7 m,
 * Prefeitura survey), which in this frame runs x -26.5..31.4, y -72..72.
 *
 * Christiano Stockler das Neves's Sorocabana terminal (1926–1938), whose
 * great hall became the Sala São Paulo concert hall in 1999. Masses:
 * - the main block, x -26.5..31.4, y -31..72: a rusticated ground storey of
 *   arched openings to 8.6 m, a balcony band, the giant order to 19.6 m,
 *   the entablature to 21.5 m and an attic to 23.7 m (OSM; storeys read off
 *   s1 against that height — the old model's ground storey was 5.6 m);
 * - the praça (west) front: fourteen bays of engaged giant columns with
 *   three rows of windows between them, between two end pavilions, each
 *   with a great two-storey arched window and a raised attic aedicule with
 *   a segmental pediment and cartouche (s1, s6, s18, o20, o25);
 * - the north end: the great lettered arch ("ESTAÇÃO JÚLIO PRESTES") under
 *   a pediment over the old concourse (s6);
 * - the clock tower at that front's south-east corner, on the shoulder of
 *   the curved end: a 9.6 m shaft with stacked window pairs between broad
 *   corner piers to 34.5 m; the clock stage to 42.2 m, the dial under an
 *   arched hood and a carved cartouche, with corner brackets; a narrower
 *   belfry stage with urns at its corners to 48.3 m; an octagonal drum to
 *   53 m; the ribbed dome with oculi to 56.6 m; the lantern behind its
 *   railing to 59.3 m, its cap to 60.2 m and the flagpole to 62 m. Measured
 *   from the close-up s1 (and s2–s5) against the 23.7 m attic; the
 *   old model's crown (54.6 m) was too short;
 * - the south-east end, rounded with chamfered corners (outline), carrying
 *   the giant order round its curve as free-standing columns over the
 *   ground arcade, before a recessed loggia whose shaded back wall is drawn
 *   in the roof grey, at the main cornice height (s1);
 * - the track (east) front, rows of punched windows (o1);
 * - the concert hall's raised roof over the old great hall, about 25 m inside
 *   (pt.wikipedia, "Sala São Paulo"), rising over the attic (o1). Its plan
 *   is ESTIMATED.
 * The platform shed to the north-west (way/173544445) is a separate
 * building and is not modelled.
 *
 * Colours: pale grey-beige stone throughout, lighter trim on the columns and
 * cornices, grey metal roofs. Night: the stone and tower are floodlit and
 * the clock faces glow, as the lit dials do after dark (s8).
 *
 * Photos (Wikimedia Commons and Flickr via Openverse; evidence):
 *  s1 Júlio Prestes Station in São Paulo, Brazil.jpg — Wilfredor, CC BY-SA 4.0
 *  s2–s4 Estação Júlio Prestes - Detalhe da torre 01–03.jpg — Sturm, CC BY-SA 4.0
 *  s5 Estação Júlio Prestes - torre.jpg — Dornicke, public domain
 *  s6 Estação Júlio Prestes - fachada.jpg — Dornicke, public domain
 *  s8 Julio Prestes (7848426172).jpg — Marcos Nozella, CC BY 2.0 (night)
 *  s17 Werner Haberkorn - Vista pontual da Estação Júlio Prestes. São Paulo-Sp.jpg — Werner Haberkorn, public domain
 *  s18 Estação, Santa Ifigênia SP. - panoramio.jpg — Paulo JC Nogueira, CC BY-SA 3.0
 *  o1 flickr.com/photos/32864615@N00/3408761950 — gaf.arq, CC BY-SA 2.0
 *  o3 flickr.com/photos/69102917@N06/9520248132 — Mauro Cateb, CC BY 2.0
 *  o20 flickr.com/photos/8865243@N02/3407307540 — Rodrigo_Soldon, CC BY 2.0
 *  o23 flickr.com/photos/22155587@N02/6022083493 — Mílton Jung, CC BY 2.0
 *  o25 flickr.com/photos/8865243@N02/3407311094 — Rodrigo_Soldon, CC BY 2.0
 *  s7 Estaçao Julio Prestes,visao lateral,antiga Sorocabana,Sao Paulo,Brasil. 04.jpg — Luiz coelho, CC BY-SA 3.0
 *  s19 Entrega das Obras de Restauração da Estação Júlio Prestes - Linha 8 - Diamante - 55068671831.jpg — Governo do Estado de São Paulo, CC BY 4.0 (from above)
 *  s20 Entrega das Obras de Restauração da Estação Júlio Prestes - Linha 8 - Diamante.jpg — Governo do Estado de São Paulo, CC BY 4.0 (aerial, far)
 * Look-only sources: none. Doubts: the tower's upper stages are scaled from
 * photos looking up at them (they may be a little taller); the concert hall
 * roof is placed from the descriptions, not measured; the north end's great
 * arch is drawn from one oblique photo (s6), without its lettering.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { fp } from './berlin-kit'
import {
  box, cylinder, dome, faceOf, faces, farch, fblock, fdisc, fpanel, fgable, frail, fsym, hip, ledge, parapet, rect, saveLods, spike, windowRow, type Face, type Parts,
} from './sao-paulo-luz-kit'

const X0 = -26.5, X1 = 31.4, YS = -31, YN = 72
const GROUND = 8.6, ORDER = 19.6, CORNICE = 21.5, ATTIC = 23.7

function build(D: boolean): Parts {
  const stone = new Part(), trim = new Part(), win = new Part(), roof = new Part(), clock = new Part()
  const an = D ? 8 : 4, cs = D ? 12 : 8
  const flen = (f: Face) => Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
  const at = (f: Face, s: number, d: number): [number, number] => { const p = fp(f, s, 0, d); return [p[0], p[1]] }

  /** A giant column standing d out from a face at s, with base and capital blocks in the detail model. */
  function column(f: Face, s: number, d: number, r: number, z0: number, z1: number) {
    const [x, y] = at(f, s, d)
    cylinder(trim, x, y, r, z0 + (D ? 0.5 : 0), z1 - (D ? 0.7 : 0), cs)
    if (D) {
      box(trim, rect(x - r - 0.15, x + r + 0.15, y - r - 0.15, y + r + 0.15), z0, z0 + 0.5)
      box(trim, rect(x - r - 0.25, x + r + 0.25, y - r - 0.25, y + r + 0.25), z1 - 0.7, z1, { bottom: true })
    }
  }
  /** A window with, in the detail model, its stone surround. */
  function framed(f: Face, s: number, w: number, z0: number, z1: number) {
    if (D) fpanel(trim, f, s - w / 2 - 0.2, s + w / 2 + 0.2, z0 - 0.2, z1 + 0.2, 0.05)
    fpanel(win, f, s - w / 2, s + w / 2, z0, z1, 0.09)
  }
  /** The ground storey's arched opening, and its rustication joints in the detail model. */
  function groundArch(f: Face, s: number, w: number) {
    farch(win, f, s, w, 0.6, 6.0, 0.08, an)
    if (D) fblock(trim, f, s - 0.3, s + 0.3, 6.0 + w / 2 - 0.4, 6.0 + w / 2 + 0.5, 0, 0.18) // keystone
  }
  function rustication(f: Face, s0: number, s1: number) {
    if (!D) return
    for (let z = 1.2; z < GROUND - 0.4; z += 1.1) fpanel(trim, f, s0, s1, z, z + 0.12, 0.03)
  }
  /** The attic's pedestals over the columns (s7): bold blocks in the low model, capped with finials in the detail model. */
  function attic(f: Face, s0: number, s1: number, z0: number, z1: number, n = Math.max(1, Math.round((s1 - s0) / 4))) {
    for (let i = 0; i <= n; i++) {
      const s = s0 + ((s1 - s0) * i) / n
      fblock(trim, f, s - 0.5, s + 0.5, z0, z1 + 0.5, 0, 0.3)
      if (D) {
        const [x, y] = at(f, s, 0.15)
        box(trim, rect(x - 0.32, x + 0.32, y - 0.32, y + 0.32), z1 + 0.5, z1 + 0.8)
        spike(trim, x, y, 0.26, z1 + 0.8, z1 + 1.6)
      }
    }
  }
  /**
   * The separate framed windows of one bay (detail), or in the low model the
   * top two rows grouped in one panel over a stone spandrel and any lower row
   * on its own, so no dark stripe runs the full height (s7).
   */
  function windows(f: Face, s: number, w: number, rows: Array<[number, number]>) {
    if (D) { for (const [z0, z1] of rows) framed(f, s, w, z0, z1); return }
    const k = Math.max(0, rows.length - 2)
    for (let i = 0; i < k; i++) fpanel(win, f, s - w / 2, s + w / 2, rows[i][0], rows[i][1], 0.09)
    if (rows.length > 2) fpanel(win, f, s - w / 2 - 0.1, s + w / 2 + 0.1, rows[k][0], rows[rows.length - 1][1], 0.09)
    else for (const [z0, z1] of rows) fpanel(win, f, s - w / 2, s + w / 2, z0, z1, 0.09)
  }

  // ---------------------------------------------------------------------------
  // Main block

  const main = rect(X0, X1, YS, YN)
  box(stone, main, 0, CORNICE, { top: false })
  ledge(trim, main, 0.4, 0.2, 0.4)
  ledge(trim, main, GROUND, 0.45, 0.6)
  ledge(trim, main, ORDER, 0.35, 0.6)
  ledge(trim, main, CORNICE - 0.8, 0.8, 0.8)
  parapet(stone, rect(X0 + 0.1, X1 - 0.1, YS + 0.1, YN - 0.1), CORNICE, ATTIC, 0.5)
  roof.cap([[X0 + 0.5, YS + 0.5, 22.6], [X1 - 0.5, YS + 0.5, 22.6], [X1 - 0.5, YN - 0.5, 22.6], [X0 + 0.5, YN - 0.5, 22.6]], true)
  const F = faces(main)
  const sOf = (y: number) => YN - y // praça front runs north to south

  // End pavilions: proud, with a great arched window over three ground arches and a raised attic aedicule.
  for (const [y0, y1] of [[YS, YS + 14], [YN - 14, YN]]) {
    const p = rect(X0 - 1.2, X0, y0, y1)
    box(stone, p, 0, CORNICE, { top: false })
    ledge(trim, p, GROUND, 0.4, 0.6)
    ledge(trim, p, CORNICE - 0.8, 0.8, 0.8, true)
    const PF = faces(p)
    farch(trim, PF.w, 7, 9.4, 9.4, 15.6, 0.05, D ? 14 : 8)
    farch(win, PF.w, 7, 8.2, 9.8, 15.6, 0.1, D ? 14 : 8)
    if (D) for (const s of [5.6, 8.4]) fpanel(trim, PF.w, s - 0.1, s + 0.1, 9.8, 19.0, 0.13) // mullions
    if (D) fpanel(trim, PF.w, 3.0, 11.0, 14.6, 14.8, 0.13)
    for (const s of [3.4, 7, 10.6]) groundArch(PF.w, s, 2.2)
    rustication(PF.w, 0.2, 13.8)
    for (const s of [0.7, 13.3]) fblock(trim, PF.w, s - 0.7, s + 0.7, GROUND + 0.6, ORDER, 0, 0.3, { top: false })
    // the attic aedicule: a block with a segmental pediment and a cartouche
    const a = rect(X0 - 1.0, X0 + 3, y0 + 3.4, y1 - 3.4)
    box(stone, a, CORNICE, 25.4)
    const AF = faces(a)
    const seg: [number, number][] = []
    for (let k = 0; k <= (D ? 6 : 3); k++) { const t = k / (D ? 6 : 3); seg.push([25.4 + 1.6 * Math.sin((Math.PI / 2) * t), 3.8 * Math.cos((Math.PI / 2) * t)]) }
    fsym(trim, AF.w, (y1 - y0 - 6.8) / 2, [[25.4, 3.8], ...seg], -0.2, 0.2)
    fblock(trim, AF.w, (y1 - y0 - 6.8) / 2 - 1.3, (y1 - y0 - 6.8) / 2 + 1.3, 22.2, 25.0, 0, 0.35) // cartouche
    for (const s of [0.5, y1 - y0 - 7.3]) fblock(trim, AF.w, s - 0.5, s + 0.5, CORNICE, 25.6, 0, 0.3)
  }
  // The giant colonnade between them: engaged columns over the ground arcade, three rows of windows.
  {
    const s0 = sOf(YN - 14), s1 = sOf(YS + 14), n = 14, pitch = (s1 - s0) / n
    for (let i = 0; i <= n; i++) column(F.w, s0 + pitch * i, 0.95, 0.85, GROUND + 0.6, ORDER)
    for (let i = 0; i < n; i++) {
      const s = s0 + pitch * (i + 0.5)
      groundArch(F.w, s, 2.4)
      windows(F.w, s, 2.2, [[9.9, 12.4], [13.3, 15.8], [16.7, 18.8]])
      // the balustrade between the column pedestals (s7)
      if (D) frail(trim, F.w, s - pitch / 2 + 1.0, s + pitch / 2 - 1.0, GROUND + 0.6, GROUND + 1.6, 0.35, 0.14, 0.75)
      else fblock(trim, F.w, s - pitch / 2 + 0.9, s + pitch / 2 - 0.9, GROUND + 0.6, GROUND + 1.5, 0, 0.6)
    }
    rustication(F.w, s0, s1)
    box(trim, rect(X0 - 0.4, X0 + 0.2, YS + 14, YN - 14), CORNICE, CORNICE + 1.0)
    attic(F.w, s0, s1, CORNICE, ATTIC, n)
    // the entrance marquee over the middle six bays: a stone slab on brackets (s7, s18)
    const m0 = s0 + pitch * 4, m1 = s0 + pitch * 10
    fblock(trim, F.w, m0, m1, 5.7, 6.4, 0, 4.2, { bottom: true })
    if (D) {
      fblock(trim, F.w, m0, m1, 6.4, 6.7, 3.9, 4.2) // its raised edge
      for (let i = 0; i <= 6; i++) fblock(trim, F.w, m0 + pitch * i - 0.25, m0 + pitch * i + 0.25, 4.6, 5.7, 0, 1.6, { bottom: true }) // brackets
    }
  }
  // The north end: the great arch under a pediment (s6), with plain windows to the east.
  {
    const L = X1 - X0, sc = L - 12
    farch(trim, F.n, sc, 15.8, 4.4, 13.2, 0.06, D ? 16 : 10)
    farch(win, F.n, sc, 14.0, 5.0, 13.2, 0.12, D ? 16 : 10)
    if (D) for (const e of [-4.2, 0, 4.2]) fpanel(trim, F.n, sc + e - 0.15, sc + e + 0.15, 5.0, 13.2 + Math.sqrt(49 - e * e) - 0.3, 0.15)
    fblock(trim, F.n, sc - 10, sc + 10, CORNICE, CORNICE + 0.8, 0, 0.6)
    fgable(trim, F.n, sc - 10, sc + 10, CORNICE + 0.8, 4.2, -0.5, 0.6)
    for (const s of [sc - 9, sc + 9]) fblock(trim, F.n, s - 0.9, s + 0.9, 0, CORNICE, 0, 0.5, { top: false })
    windowRow(win, F.n, 1, sc - 10.5, 6, 1.9, 1.2, 4.6)
    for (let i = 0; i < 6; i++) windows(F.n, 1 + ((sc - 11.5) / 6) * (i + 0.5), 1.9, [[9.9, 12.4], [13.3, 15.8], [16.7, 18.8]])
    // the dark iron marquee under the arch (s19)
    fblock(roof, F.n, sc - 6.5, sc + 6.5, 4.0, 4.6, 0, 3.0, { bottom: true })
    fblock(roof, F.n, sc - 6.5, sc + 6.5, 4.6, 5.6, 0.6, 3.0) // its sloping glazed top, drawn as a low box
    // the concourse behind the arch: a pitched metal roof running back from the pediment (s19)
    {
      const xc = X1 - sc, hw = 9.6, yb = YN - 17, ye = YN - 0.6, z0 = ATTIC - 1.1, zr = CORNICE + 6.8
      roof.quad([xc - hw, yb, z0], [xc, yb, zr], [xc, ye, zr], [xc - hw, ye, z0])
      roof.quad([xc + hw, ye, z0], [xc, ye, zr], [xc, yb, zr], [xc + hw, yb, z0])
      roof.tri([xc - hw, yb, z0], [xc + hw, yb, z0], [xc, yb, zr])
      roof.tri([xc + hw, ye, z0], [xc - hw, ye, z0], [xc, ye, zr])
      if (D) for (const y of [yb + 0.2, ye - 0.2]) box(trim, rect(xc - 0.25, xc + 0.25, y - 0.2, y + 0.2), zr, zr + 0.6) // ridge finials
    }
  }
  // Track front: plain rows of punched windows over the ground arches.
  {
    const s0 = 1, s1 = YN - YS - 1, n = Math.round((s1 - s0) / 4.2), pitch = (s1 - s0) / n
    for (let i = 0; i < n; i++) farch(win, F.e, s0 + pitch * (i + 0.5), 2.0, 0.8, 5.6, 0.08, an)
    for (let i = 0; i < n; i++) windows(F.e, s0 + pitch * (i + 0.5), 1.9, [[9.9, 12.4], [13.3, 15.8], [16.7, 18.8]])
  }

  // South-east end: rounded, chamfered corners, from the outline; free-standing columns round its curve (s1).
  {
    const ring: [number, number][] = [[X1, YS], [X0, YS], [X0, -41.7], [-22, -55.3], [-4.9, -69], [2.4, -70.6], [10.2, -72.1], [14.6, -69.2], [31.3, -48]]
    const H = 21.0
    const lv = (z: number): V3[] => ring.map(([x, y]) => [x, y, z])
    stone.loft([lv(0), lv(H)])
    trim.loft([lv(H), lv(H + 0.9)])
    roof.cap(lv(H + 0.9), true)
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      const f = faceOf(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 5 || (a[1] === YS && b[1] === YS)) continue
      const n = Math.max(1, Math.round(L / 3.8)), pitch = L / n
      const colonnade = (b[1] - a[1]) / L < 0.3 // the giant order wraps the curve's west and south faces, not the track side (s1)
      for (let k = 0; k < n; k++) {
        const s = pitch * (k + 0.5)
        groundArch(f, s, Math.min(2.4, pitch - 1.2))
        windows(f, s, Math.min(1.9, pitch - 1.6), [[10.2, 13.6], [14.8, 18.4]])
      }
      if (colonnade) {
        for (let k = 0; k <= n; k++) if ((k > 0 && k < n) || L > 20) column(f, pitch * k + (k === 0 ? 0.9 : k === n ? -0.9 : 0), 1.3, 0.62, GROUND + 0.6, ORDER)
        fpanel(roof, f, 0.3, L - 0.3, GROUND + 0.6, ORDER, 0.03) // the loggia's shaded back wall behind the columns
        fblock(trim, f, 0, L, GROUND, GROUND + 0.6, 0, 1.9, { bottom: true }) // the colonnade's floor
        fblock(trim, f, 0, L, ORDER, ORDER + 0.9, 0, 1.9, { bottom: true }) // and its entablature
      }
      rustication(f, 0.2, L - 0.2)
      attic(f, 0.4, L - 0.4, H + 0.9, H + 1.8)
      if (!D) fblock(trim, f, 0.4, L - 0.4, H + 0.9, H + 1.6, -0.3, 0)
      else frail(trim, f, 0.4, L - 0.4, H + 0.9, H + 1.7, 0.45, 0.14, -0.15)
    }
  }

  // Concert hall roof over the old great hall.
  hip(roof, rect(-8, 16, -18, 54), ATTIC - 0.6, 4.4, 4.0)

  // ---------------------------------------------------------------------------
  // Clock tower (s1–s5)

  const TY = -36, cx = -25.4
  {
    const T = rect(cx - 4.8, cx + 4.8, TY - 4.8, TY + 4.8)
    box(stone, T, 0, 34.5)
    ledge(trim, T, GROUND, 0.3, 0.6)
    const TF = faces(T)
    for (const f of [TF.w, TF.n, TF.s, TF.e]) {
      // stacked window pairs between broad corner piers, a spandrel panel at each floor
      if (D) for (let z = 10; z < 33; z += 3.4) for (const s of [3.7, 5.9]) fpanel(win, f, s - 0.8, s + 0.8, z, z + 2.4, 0.07)
      else for (const [z0, z1] of [[10, 15.8], [16.8, 22.6], [23.6, 29.4], [30.4, 32.8]]) fpanel(win, f, 2.9, 6.7, z0, z1, 0.07) // low: the pairs grouped two floors at a time
      for (const s of [1.4, 8.2]) fblock(trim, f, s - 1.4, s + 1.4, GROUND + 0.6, 34.5, 0, 0.35, { top: false })
      if (D) for (let z = 12.6; z < 33; z += 3.4) fpanel(trim, f, 2.8, 6.8, z, z + 0.5, 0.05)
    }
    ledge(trim, T, 34.5, 0.7, 0.9)
    // Clock stage: the dial under an arched hood, a cartouche over it, corner brackets.
    const C = rect(cx - 4.6, cx + 4.6, TY - 4.6, TY + 4.6)
    box(stone, C, 35.4, 42.2)
    for (const f of Object.values(faces(C))) {
      const L = flen(f)
      fdisc(trim, f, L / 2, 38.4, 2.4, 0.06, D ? 24 : 14)
      fdisc(clock, f, L / 2, 38.4, 1.9, 0.1, D ? 24 : 14)
      farch(trim, f, L / 2, 6.0, 36.0, 38.6, 0.03, an)
      fblock(trim, f, L / 2 - 1.2, L / 2 + 1.2, 41.0, 43.2, 0, 0.5) // the cartouche
      for (const s of [0.6, L - 0.6]) fblock(trim, f, s - 0.6, s + 0.6, 35.4, 42.2, 0, D ? 0.8 : 0.4, { top: false }) // brackets
      if (D) {
        fpanel(stone, f, L / 2 - 0.07, L / 2 + 0.07, 38.4, 39.9, 0.14) // hands
        fpanel(stone, f, L / 2 - 1.1, L / 2, 38.33, 38.47, 0.14)
      }
    }
    ledge(trim, C, 42.2, 0.6, 0.7)
    // Belfry stage, narrower, with urns at its corners.
    const B = rect(cx - 4.1, cx + 4.1, TY - 4.1, TY + 4.1)
    box(stone, B, 42.9, 48.3)
    for (const f of Object.values(faces(B))) {
      for (const s of [3.4, 4.8]) fpanel(win, f, s - 0.55, s + 0.55, 44.0, 47.0, 0.07)
      for (const s of [0.6, 7.6]) fblock(trim, f, s - 0.6, s + 0.6, 42.9, 48.3, 0, 0.3, { top: false })
    }
    for (const [x, y] of [[-4.3, -4.3], [4.3, -4.3], [4.3, 4.3], [-4.3, 4.3]]) {
      box(trim, rect(cx + x - 0.4, cx + x + 0.4, TY + y - 0.4, TY + y + 0.4), 42.9, 43.8)
      cylinder(trim, cx + x, TY + y, 0.42, 43.8, 45.2, D ? 10 : 6)
      dome(trim, cx + x, TY + y, 0.42, 45.2, 0.7, D ? 10 : 6, 2)
    }
    ledge(trim, B, 48.3, 0.5, 0.7)
    // Octagonal drum, ribbed dome with oculi, lantern behind a railing, cap and flagpole.
    const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => [cx + r * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), TY + r * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), z] as V3)
    stone.loft([oct(3.7, 49.0), oct(3.7, 53.0)])
    trim.loft([oct(3.7, 53.0), oct(4.0, 53.3), oct(3.6, 53.6)])
    for (let k = 0; k < 8; k++) {
      const a = oct(3.7, 0)[k], b = oct(3.7, 0)[(k + 1) % 8]
      const f = faceOf([a[0], a[1]], [b[0], b[1]]), L = flen(f)
      fpanel(win, f, L / 2 - 0.45, L / 2 + 0.45, 50.0, 52.0, 0.06)
      fblock(trim, faceOf([a[0], a[1]], [b[0], b[1]]), -0.3, 0.3, 49.0, 53.0, 0, 0.35, { top: false }) // corner buttress
    }
    dome(stone, cx, TY, 3.5, 53.6, 3.0, D ? 24 : 12, D ? 6 : 4)
    if (D) for (let k = 0; k < 8; k++) {
      // ribs down the dome
      const a = Math.PI / 8 + (k * Math.PI) / 4, pts: V3[] = []
      for (let j = 0; j <= 6; j++) { const b = (Math.PI / 2) * (j / 6) * 0.92; pts.push([cx + 3.58 * Math.cos(b) * Math.cos(a), TY + 3.58 * Math.cos(b) * Math.sin(a), 53.6 + 3.05 * Math.sin(b)]) }
      for (let j = 0; j < 6; j++) {
        const t: V3 = [-Math.sin(a) * 0.12, Math.cos(a) * 0.12, 0]
        const p0 = pts[j], p1 = pts[j + 1]
        trim.quad([p0[0] - t[0], p0[1] - t[1], p0[2]], [p0[0] + t[0], p0[1] + t[1], p0[2]], [p1[0] + t[0], p1[1] + t[1], p1[2]], [p1[0] - t[0], p1[1] - t[1], p1[2]])
      }
    }
    for (const a of [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2]) {
      // oculi in the dome
      const r = 3.3, z = 54.6
      const o: V3 = [cx + r * Math.cos(a), TY + r * Math.sin(a), z]
      const u: V3 = [-Math.sin(a), Math.cos(a), 0]
      for (let k = 0; k < 6; k++) {
        const t0 = (2 * Math.PI * k) / 6, t1 = (2 * Math.PI * (k + 1)) / 6
        const P = (t: number): V3 => [o[0] + 0.45 * Math.cos(t) * u[0] + 0.1 * Math.cos(a), o[1] + 0.45 * Math.cos(t) * u[1] + 0.1 * Math.sin(a), o[2] + 0.45 * Math.sin(t)]
        win.tri([o[0] + 0.1 * Math.cos(a), o[1] + 0.1 * Math.sin(a), o[2]], P(t0), P(t1))
      }
    }
    cylinder(trim, cx, TY, 1.6, 56.4, 56.8, 12, true)
    cylinder(stone, cx, TY, 1.05, 56.8, 59.3, D ? 12 : 8)
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2, f = faceOf([cx + 1.1 * Math.cos(a - 0.4), TY + 1.1 * Math.sin(a - 0.4)], [cx + 1.1 * Math.cos(a + 0.4), TY + 1.1 * Math.sin(a + 0.4)])
      fpanel(win, f, 0.1, flen(f) - 0.1, 57.4, 58.8, 0.02)
    }
    if (D) for (let k = 0; k < 12; k++) {
      const a = (2 * Math.PI * k) / 12, x = cx + 1.5 * Math.cos(a), y = TY + 1.5 * Math.sin(a)
      box(trim, rect(x - 0.06, x + 0.06, y - 0.06, y + 0.06), 56.8, 57.6, { top: false })
    }
    dome(trim, cx, TY, 1.25, 59.3, 0.9, D ? 12 : 8, 2)
    spike(trim, cx, TY, 0.08, 60.1, 62)
  }

  const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : p[0] < -18 ? 0.9 : 0.4)
  return [
    { part: stone, material: { ...finish('julio-stone', 0xe2dbcb), floodlight: lit } },
    { part: trim, material: { ...PALETTE.trim, floodlight: lit } },
    { part: win, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
    { part: clock, material: finish('neon-julio-clock', 0xf3ecd9) },
  ]
}

await saveLods('sao-paulo-sala-sao-paulo', 'Sala São Paulo (Estação Júlio Prestes)', build(false), build(true), { bearing: -34.6, osm: 'way/51414740', footprint: [58, 144], height: 62 }, 6500)
