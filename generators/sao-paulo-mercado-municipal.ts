/**
 * Mercado Municipal de São Paulo (Mercadão) — procedural, CC0-1.0, no
 * textures.
 * bun generators/sao-paulo-mercado-municipal.ts
 *
 * Writes two levels of detail in the same frame and materials:
 *  - models/sao-paulo-mercado-municipal.glb (low): the hall, its wings,
 *    corner blocks and the low ranges on the short ends; every great arched
 *    window as one panel in its archivolt, with its keystone and the
 *    doorway under it; the bold rusticated pilasters; the attic with its
 *    pedestal blocks; the four tower modules with their great arches,
 *    segmental parapets and finials; the two domes with their copper ribs,
 *    drums and lanterns; the three-nave roof with its ridge monitors;
 *  - models/sao-paulo-mercado-municipal.detail.glb (detailZoom 16): the same
 *    plus the stained-glass windows' mullions and transoms, the bays'
 *    Ceres keystones and the doorways' pediments, rustication courses on
 *    the pilasters and tower piers, a second archivolt ring on the towers,
 *    the attic's recessed panels, the low ranges' windows storey by storey,
 *    the drums' lunettes and the lanterns' open colonnettes.
 *
 * Frame: y along the building (model north = compass 22°), x across it
 * (model west is the Rua da Cantareira front, model east Avenida do Estado),
 * z up, metres. Placed at bearing 22°. Anchor -46.629421, -23.541739, the
 * centre of the OSM multipolygon relation/4602996 (height 30 m), which in
 * this frame is a 101 x 152 m rectangle, x -50.7..50.7, y -76.2..76.2, with
 * a 20 x 41 m recess in the middle of the east side (x 30.6..50.7,
 * y -20.5..20.5).
 *
 * Ramos de Azevedo's office, Felisberto Ranzini, 1933, "modelled on Berlin's
 * central market: a covered hall with towers at its sides" (pt.wikipedia).
 * pt.wikipedia: the body's modules each have "a great arch, its keystone a
 * mask of Ceres" under low walls round a terrace; the taller tower modules
 * "a great round arch with the city's arms in place of the keystone; of the
 * four towers, two, facing the Rua da Cantareira, carry drum domes clad in
 * copper"; "the side buildings, first the offices and restaurant, follow
 * the main building with simplified ornament". Masses and features:
 * - REWORK 3: the Cantareira front, read from m8, m9, m13 and m14 and the
 *   breaks of the OSM outline's west side, runs: a 13 m corner block, two
 *   bays, a domed tower (y ±26.6..44.3), five bays, a domed tower, two
 *   bays, a corner block. The old model put the domes on the corners;
 *   m8/m9 show tall undomed corner blocks with two bays before each dome;
 * - the long walls, about 17 m, in bays of great round-arched windows (the
 *   stained glass, vitrais, divided by mullions and a transom; interior
 *   m16) in deep archivolts over doorways, between rusticated pilasters,
 *   a carved keystone at each arch's crown, under a heavy cornice and an
 *   attic with pedestal blocks over the pilasters (m6, m8, m13, m19);
 * - four tower modules, each with a great arch under a segmental parapet
 *   with ball finials on its corner piers (m7, m8, m13): the domed pair on
 *   the Cantareira front, the other two on Avenida do Estado at the
 *   recess (m7, m17); the domes are dark grey, their ribs and base copper
 *   green (m9, m11, m13), on octagonal drums with small lanterns;
 * - the recess wall on Avenida do Estado: a central pavilion with a great
 *   arch under a segmental parapet, two arches either side (m18, from
 *   above);
 * - REWORK 3: the short (north and south) ends are fronted by a lower
 *   two-storey range, arched windows over square ones under a cornice,
 *   against the hall's wall (m9 left, m11 right), between the corner
 *   blocks. Its depth (10 m) and height (12.4 m) are ESTIMATED from those
 *   two oblique photos;
 * - the hall roof: three long naves with pitched roofs and glazed ridge
 *   monitors, gabled at their ends with lunette windows (interior m15,
 *   m16), in grey metal. Nave widths and heights are ESTIMATED.
 * Wall height read off m8/m13 against the doorways; tower heights
 * ESTIMATED from the same photos; the domes, taller on taller drums in
 * rework 3 (m8, m9, m11), reach 38 m to the finial, ESTIMATED (OSM's 30 m
 * is the building, not the lantern).
 *
 * Colours: sand-ochre render with lighter mouldings, dark glazing, grey
 * roofs and dome shells, copper-green dome ribs. Night: the render is
 * floodlit along the streets (m10).
 *
 * Photos (Wikimedia Commons; evidence):
 *  m6 Fachada Mercado Municipal de São Paulo.jpg — Marcos Silveira, public domain
 *  m7 Mercado Municipal Paulistano, vista da Av. do Estado.JPG — Dornicke, CC BY 3.0
 *  m8 Mercado Municipal, fachada rua da Cantareira 2.JPG — Dornicke, public domain
 *  m9 Mercado Municipal, fachada rua da Cantareira 1.JPG — Dornicke, CC BY 3.0
 *  m10 Mk0015.jpg — Marcuskuhl, CC BY-SA 4.0 (night, floodlit front)
 *  m11 Mercado Municipal - Externamente.jpg — Edilaine Fortunato, CC BY-SA 4.0
 *  m12 Mercadão. - panoramio.jpg — joao batista Shimoto, CC BY-SA 3.0
 *  m13 Mercado Municipal - Entrada.jpg — Edilaine Fortunato, CC BY-SA 4.0
 *  m14 Mercado Municipal Paulistano - panoramio.jpg — Claudio Oliveira Lima, CC BY-SA 3.0
 *  m15 Mercado Municipal@MartimGarcia - panoramio.jpg — Martim D'Avila Garcia, CC BY-SA 3.0
 *  m16 Teto e vitral do Mercadão.jpg — Nanci Medeiros, CC BY-SA 4.0
 *  m17 Mercado Municipal Paulistano, Av. do Estado x Av. Mercúrio.JPG — Dornicke, public domain
 *  m18 Mercado - Centro paulistano.JPG — Lukaaz, CC BY-SA 3.0 (from above, east)
 *  m19 Mercado Municipal de São Paulo EXT002.jpg — Renato Santiago Rodrigues, CC BY-SA 4.0
 * Look-only sources: none. Doubts: no photo shows the roof from above, so
 * it follows the interior; the short ends are seen only obliquely; the
 * keystones' carving is a plain shield.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { fp } from './berlin-kit'
import { box, cylinder, dome, faceOf, faces, farch, fblock, fgable, fpanel, fsym, ledge, rect, saveLods, spike, type Face, type Parts, type Rect } from './sao-paulo-luz-kit'

const W = 50.7, L = 76.2, NX = 30.6, NY = 20.5
const WALL = 16.8, H = 20.5 // wall cornice; tower module cornice
const LI = 66.2, RANGE = 12.4 // the hall's end walls behind the low ranges; the ranges' cornice
const CB = 62.9, CX = 38 // corner blocks: |y| > CB, and |x| > CX
const flen = (f: Face) => Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])

function build(D: boolean): Parts {
  const render = new Part(), trim = new Part(), win = new Part(), roof = new Part(), copper = new Part(), glass = new Part()
  const an = D ? 8 : 5 // segments in a bay's arch head

  /** A carved keystone: a shield standing out of the face, its point down, at the crown of an arch. */
  function shield(f: Face, sc: number, z0: number, w: number, d = 0.45) {
    fsym(trim, f, sc, [[z0, 0], [z0 + w * 0.4, w * 0.45], [z0 + w * 1.2, w * 0.55], [z0 + w * 1.4, w * 0.3]], 0, d)
  }
  /** Detail: rustication courses on a pier from z0 to z1, every `step`. */
  function rusticate(f: Face, s0: number, s1: number, z0: number, z1: number, d: number, step = 1.1) {
    if (!D) return
    for (let z = z0 + step; z < z1 - 0.3; z += step) fblock(trim, f, s0 - 0.04, s1 + 0.04, z, z + 0.16, d - 0.1, d + 0.05, { bottom: true })
  }
  /**
   * One market bay: a great arched window in its archivolt over a doorway,
   * rusticated pilasters either side, a keystone at the crown. Low: the
   * window as one panel. Detail: its mullions and transom, a Ceres
   * keystone, the doorway's pediment and frame.
   */
  function bay(f: Face, s: number, pitch: number, top = WALL) {
    const w = Math.min(6.4, pitch - 3.0), zs = 15.4 - (w + 1.2) / 2
    farch(trim, f, s, w + 1.2, 5.4, zs, 0.06, an)
    farch(win, f, s, w, 6.0, zs, 0.12, an)
    fpanel(trim, f, s - 2.0, s + 2.0, 0, 4.9, 0.05)
    fpanel(win, f, s - 1.5, s + 1.5, 0, 4.1, 0.1)
    if (D) {
      for (const e of [-w / 6, w / 6]) fpanel(trim, f, s + e - 0.09, s + e + 0.09, 6.0, zs + Math.sqrt(Math.max(0, (w / 2) ** 2 - e * e)) - 0.1, 0.15)
      fpanel(trim, f, s - w / 2, s + w / 2, zs - 0.1, zs + 0.1, 0.15)
      fpanel(trim, f, s - w / 2, s + w / 2, 8.4, 8.6, 0.15)
      shield(f, s, zs + w / 2 + 0.15, 1.0)
      fgable(trim, f, s - 2.1, s + 2.1, 4.9, 0.7, 0, 0.3)
      fblock(trim, f, s - 2.1, s + 2.1, 4.6, 4.9, 0, 0.3, { bottom: true })
    } else fblock(trim, f, s - 0.45, s + 0.45, zs + w / 2 + 0.2, zs + w / 2 + 1.5, 0, 0.35)
    for (const e of [-1, 1]) {
      const sp = s + e * pitch / 2
      fblock(render, f, sp - 1.0, sp + 1.0, 0, top, 0, 0.55, { top: false })
      rusticate(f, sp - 1.0, sp + 1.0, 0.6, top - 0.8, 0.55)
    }
  }
  function bays(f: Face, s0: number, s1: number, n: number, top = WALL) {
    const pitch = (s1 - s0) / n
    for (let i = 0; i < n; i++) bay(f, s0 + pitch * (i + 0.5), pitch, top)
  }
  /** The cornice and the attic over a wall: a heavy ledge, a low parapet with pedestal blocks every `pitch` (detail: recessed panels between). */
  function attic(f: Face, s0: number, s1: number, z: number, pitch: number) {
    fblock(render, f, s0, s1, z + 1.0, z + 2.3, -0.4, 0.1, { ends: false })
    const n = Math.max(1, Math.round((s1 - s0) / pitch)), p = (s1 - s0) / n
    for (let i = 0; i <= n; i++) {
      const s = s0 + p * i
      fblock(render, f, Math.max(s0, s - 0.8), Math.min(s1, s + 0.8), z + 1.0, z + 3.0, -0.4, 0.3)
      if (D && i < n) fpanel(trim, f, s + 1.2, s + p - 1.2, z + 1.35, z + 2.0, 0.13)
    }
    fblock(trim, f, s0, s1, z + 2.3, z + 2.5, -0.4, 0.2, { bottom: true, ends: false })
  }

  // Masses: the hall, the east wings, the corner blocks and the low ranges on the short ends.
  const hall = rect(-W, NX, -LI, LI), wingN = rect(NX, W, NY, LI), wingS = rect(NX, W, -LI, -NY)
  for (const r of [hall, wingN, wingS]) {
    box(render, r, 0, WALL, { top: false })
    if (D) ledge(trim, r, 0.6, 0.25, 0.5) // plinth
    ledge(trim, r, WALL, 0.7, 1.0)
    roof.cap([[r.x0, r.y0, WALL + 0.6], [r.x1, r.y0, WALL + 0.6], [r.x1, r.y1, WALL + 0.6], [r.x0, r.y1, WALL + 0.6]], true)
  }
  {
    const F = faces(hall)
    // Cantareira front (the west face runs north to south, s = LI - y): bays between the corner blocks and the towers, and between the towers.
    const s = (y: number) => LI - y
    bays(F.w, s(CB), s(44.3), 2); bays(F.w, s(26.6), s(-26.6), 5); bays(F.w, s(-44.3), s(-CB), 2)
    for (const [a, b] of [[CB, 44.3], [26.6, -26.6], [-44.3, -CB]]) attic(F.w, s(a), s(b), WALL, s(b) - s(a) > 20 ? 10.6 : 9.3)
    // Recess wall on Avenida do Estado (the east face of the hall between the wings): two bays either side of the central pavilion.
    const Fe = faces(rect(-W, NX, -NY, NY)).e
    bays(Fe, 0, NY - 6.6, 2); bays(Fe, NY + 6.6, 2 * NY, 2)
    attic(Fe, 0, 2 * NY, WALL, 6.8)
    // The hall's end walls over the low ranges: a clerestory of arched windows.
    // F.n runs east to west from x = NX, F.s west to east from x = -W; the low ranges cover x -CX..CX.
    for (const [f, s0] of [[F.n, 0], [F.s, W - CX]] as [Face, number][]) {
      const s1 = s0 + NX + CX
      for (let i = 0; i < 7; i++) {
        const at = s0 + ((s1 - s0) / 7) * (i + 0.5)
        farch(trim, f, at, 5.2, RANGE + 0.9, 14.6, 0.05, an)
        farch(win, f, at, 4.4, RANGE + 1.1, 14.6, 0.1, an)
      }
      attic(f, s0, s1, WALL, 9.8)
    }
    // Wings: their Avenida do Estado faces between the towers and the corner blocks.
    for (const [r, n] of [[wingN, true], [wingS, false]] as [Rect, boolean][]) {
      const e = faces(r).e, Le = flen(e)
      if (n) { bays(e, 18, Le - (LI - CB), 2); attic(e, 18, Le - (LI - CB), WALL, 12.2) }
      else { bays(e, LI - CB, Le - 18, 2); attic(e, LI - CB, Le - 18, WALL, 12.2) }
    }
  }
  // The low ranges on the short ends (m9, m11): arched windows over square ones, grouped per bay in the low model.
  for (const sgn of [-1, 1]) {
    const r = sgn > 0 ? rect(-CX, CX, LI, L) : rect(-CX, CX, -L, -LI)
    box(render, r, 0, RANGE, { top: false })
    if (D) ledge(trim, r, 0.6, 0.25, 0.5) // plinth
    ledge(trim, r, RANGE, 0.6, 0.8)
    roof.cap([[r.x0, r.y0, RANGE + 0.5], [r.x1, r.y0, RANGE + 0.5], [r.x1, r.y1, RANGE + 0.5], [r.x0, r.y1, RANGE + 0.5]], true)
    const f = sgn > 0 ? faces(r).n : faces(r).s, Lf = flen(f), n = 9, p = Lf / n
    for (let i = 0; i < n; i++) {
      const s = p * (i + 0.5)
      if (D) {
        fpanel(trim, f, s - 1.35, s + 1.35, 1.2, 5.6, 0.05)
        fpanel(win, f, s - 1.05, s + 1.05, 1.5, 5.3, 0.1)
        fblock(trim, f, s - 1.5, s + 1.5, 6.2, 6.6, 0, 0.2, { bottom: true })
        farch(trim, f, s, 2.9, 7.0, 9.6, 0.05, an)
        farch(win, f, s, 2.3, 7.3, 9.6, 0.1, an)
        fblock(trim, f, s - 0.2, s + 0.2, 10.6, 11.2, 0, 0.2)
      } else {
        farch(trim, f, s, 2.9, 1.2, 9.6, 0.05, an)
        farch(win, f, s, 2.3, 1.5, 9.6, 0.1, an)
        fblock(render, f, s - 1.2, s + 1.2, 5.6, 7.2, 0, 0.12, { bottom: true })
      }
      if (i > 0 && D) {
        fblock(render, f, p * i - 0.45, p * i + 0.45, 0, RANGE, 0, 0.3, { top: false })
        rusticate(f, p * i - 0.45, p * i + 0.45, 0.6, RANGE - 0.5, 0.3, 0.9)
      }
    }
    attic(f, 0, Lf, RANGE - 0.4, p * 2)
  }

  // Corner blocks (m8, m9): tall, with rusticated corner piers, a tall arched window over a door on each outer face.
  for (const [x0, x1] of [[-W - 0.3, -CX], [CX, W + 0.3]]) for (const [y0, y1] of [[CB, L + 0.3], [-L - 0.3, -CB]]) {
    const r = rect(x0, x1, y0, y1), Z = 19.4
    box(render, r, 0, Z, { top: false })
    if (D) ledge(trim, r, 0.6, 0.25, 0.5) // plinth
    ledge(trim, r, Z - 1.4, 0.7, 1.0)
    ledge(trim, r, Z - 0.4, 0.4, 0.4) // a rim only: the roof cap is the top
    const F = faces(r)
    const outer = [x0 < 0 ? F.w : F.e, y0 > 0 ? F.n : F.s]
    for (const f of outer) {
      const Lf = flen(f), sc = Lf / 2
      farch(trim, f, sc, 4.4, 6.0, 13.6, 0.05, an)
      farch(win, f, sc, 3.6, 6.4, 13.6, 0.1, an)
      fpanel(trim, f, sc - 1.8, sc + 1.8, 0, 4.6, 0.05)
      fpanel(win, f, sc - 1.4, sc + 1.4, 0, 4.0, 0.1)
      if (D) {
        fgable(trim, f, sc - 1.9, sc + 1.9, 4.6, 0.6, 0, 0.3)
        shield(f, sc, 15.9, 0.8)
        fpanel(trim, f, sc - 1.8, sc + 1.8, 10.0, 10.2, 0.14)
      }
      for (const e of [1.1, Lf - 1.1]) {
        fblock(render, f, e - 1.1, e + 1.1, 0, Z - 1.4, 0, 0.6, { top: false })
        rusticate(f, e - 1.1, e + 1.1, 0.6, Z - 1.6, 0.6)
      }
    }
    roof.cap([[x0, y0, Z], [x1, y0, Z], [x1, y1, Z], [x0, y1, Z]], true)
  }

  /**
   * A tower module: a block standing proud, a great arch with its archivolt
   * and arms keystone on each outer face under a segmental parapet with
   * ball finials; the Cantareira pair carry ribbed domes on octagonal
   * drums (m8, m9, m13).
   */
  function towerModule(r: Rect, outer: Face[], domed: boolean, top = H) {
    box(render, r, 0, top, { top: true })
    if (D) ledge(trim, r, 0.6, 0.25, 0.5) // plinth
    ledge(trim, r, top, 0.8, 1.1, true)
    for (const f of outer) {
      const Lf = flen(f), sc = Lf / 2, aw = Math.min(13.4, Lf - 4.6), gw = aw - 1.6, zs = 18.8 - aw / 2
      for (const e of [0.9, Lf - 0.9]) {
        fblock(render, f, e - 0.9, e + 0.9, 0, top, 0, 0.5, { top: false })
        rusticate(f, e - 0.9, e + 0.9, 0.6, top - 0.6, 0.5)
      }
      farch(trim, f, sc, aw, 3.4, zs, 0.06, D ? 14 : 10)
      if (D) farch(trim, f, sc, aw - 0.7, 3.7, zs, 0.1, 14) // inner archivolt ring
      farch(win, f, sc, gw, 4.2, zs, 0.14, D ? 14 : 10)
      if (D) {
        for (const e of [-gw / 4, 0, gw / 4]) fpanel(trim, f, sc + e - 0.12, sc + e + 0.12, 4.2, zs + Math.sqrt((gw / 2) ** 2 - e * e) - 0.15, 0.18)
        fpanel(trim, f, sc - gw / 2, sc + gw / 2, 9.6, 9.85, 0.18)
        fpanel(trim, f, sc - gw / 2, sc + gw / 2, zs - 0.1, zs + 0.15, 0.18)
      }
      shield(f, sc, 18.0, Math.min(1.6, aw / 8), 0.6)
      fpanel(win, f, sc - 2.2, sc + 2.2, 0, 3.8, 0.12)
      // segmental parapet rising over the arch
      const hw = Lf / 2 - 1.8, lv: [number, number][] = [[top + 1.1, hw], [top + 2.3, hw]]
      const k1 = D ? 8 : 5
      for (let k = 1; k <= k1; k++) { const t = k / k1; lv.push([top + 2.3 + 4.2 * Math.sin((Math.PI / 2) * t), hw * Math.cos((Math.PI / 2) * t)]) }
      fsym(render, f, sc, lv, -0.9, 0.1)
      fblock(trim, f, 2.0, Lf - 2.0, top + 1.1, top + 1.5, 0, 0.25)
      for (const e of [0.9, Lf - 0.9]) {
        const [x, y] = [fp(f, e, 0, -0.4)[0], fp(f, e, 0, -0.4)[1]]
        box(trim, rect(x - 0.5, x + 0.5, y - 0.5, y + 0.5), top + 1.1, top + 2.4)
        cylinder(trim, x, y, 0.35, top + 2.4, top + 2.7, D ? 8 : 6)
        dome(trim, x, y, 0.35, top + 2.7, 0.55, D ? 8 : 6, 2)
      }
    }
    if (!domed) return
    const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2
    const oct = (rr: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => [cx + rr * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), cy + rr * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), z] as V3)
    const z0 = top + 1.1
    render.loft([oct(7.0, z0), oct(7.0, z0 + 3.4)])
    trim.loft([oct(7.0, z0 + 3.4), oct(7.4, z0 + 3.7), oct(7.0, z0 + 4.0)])
    for (let k = 0; k < 8; k++) {
      const a = oct(7.0, 0)[k], b = oct(7.0, 0)[(k + 1) % 8], f = faceOf([a[0], a[1]], [b[0], b[1]]), Lk = flen(f)
      fblock(trim, f, -0.45, 0.45, z0, z0 + 3.4, 0, 0.4, { top: false })
      if (D) farch(win, f, Lk / 2, 1.2, z0 + 0.8, z0 + 2.2, 0.05, 6) // drum windows
    }
    const zd = z0 + 4.0, R = 6.8, HD = 6.6
    copper.loft([oct(7.05, zd - 0.05), oct(7.05, zd + 0.4)]) // the copper skirt at the dome's foot (m11)
    dome(roof, cx, cy, R, zd + 0.4, HD, 16, D ? 6 : 4)
    const ribs = 8, rw = D ? 0.22 : 0.3 // eight ribs, one per drum face (m9, m11)
    for (let k = 0; k < ribs; k++) {
      const a = Math.PI / 8 + (k * Math.PI) / 4, u: V3 = [-Math.sin(a) * rw, Math.cos(a) * rw, 0]
      const P = (j: number, o: number): V3 => { const b = (Math.PI / 2) * (j / 5) * 0.93, rr = (R + 0.1) * Math.cos(b); return [cx + rr * Math.cos(a) + o * u[0], cy + rr * Math.sin(a) + o * u[1], zd + 0.4 + (HD + 0.1) * Math.sin(b)] }
      for (let j = 0; j < 5; j++) copper.quad(P(j, -1), P(j, 1), P(j + 1, 1), P(j + 1, -1))
    }
    // lantern: low, a glazed drum; detail, open colonnettes round a glazed core (m11, m13)
    const zl = zd + 0.4 + HD - 0.3, lan = oct(1.5, 0)
    if (D) {
      win.loft([oct(1.1, zl), oct(1.1, zl + 2.3)])
      for (let k = 0; k < 8; k++) box(render, rect(lan[k][0] - 0.12, lan[k][0] + 0.12, lan[k][1] - 0.12, lan[k][1] + 0.12), zl, zl + 2.3, { top: false })
      trim.loft([oct(1.75, zl + 2.3), oct(1.75, zl + 2.6)])
      trim.cap(oct(1.75, zl + 2.6), true)
    } else {
      render.loft([oct(1.5, zl), oct(1.5, zl + 2.6)])
      for (let k = 0; k < 8; k += 2) {
        const a = lan[k], b = lan[(k + 1) % 8]
        fpanel(win, faceOf([a[0], a[1]], [b[0], b[1]]), 0.15, Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.15, zl + 0.4, zl + 2.2, 0.03)
      }
    }
    dome(roof, cx, cy, 1.8, zl + 2.6, 1.6, 8, 2)
    spike(trim, cx, cy, 0.1, zl + 4.1, zl + 6.0)
  }
  {
    const nw = rect(-W - 0.6, -W + 17.1, 26.6, 44.3), sw = rect(-W - 0.6, -W + 17.1, -44.3, -26.6)
    towerModule(nw, [faces(nw).w], true)
    towerModule(sw, [faces(sw).w], true)
    const ne = rect(W - 18, W + 0.6, NY, NY + 18), se = rect(W - 18, W + 0.6, -NY - 18, -NY)
    towerModule(ne, [faces(ne).e, faces(ne).s], false)
    towerModule(se, [faces(se).e, faces(se).n], false)
    // the recess wall's central pavilion (m18)
    const c = rect(NX - 3, NX + 0.6, -6.6, 6.6)
    towerModule(c, [faces(c).e], false, 19.2)
  }

  // Hall roof: three long naves with pitched roofs and glazed ridge monitors (interior m15, m16), gabled at their ends.
  for (const [x0, x1, h] of [[-38, -16, 5.2], [-12, 12, 6.0], [16, 28, 4.0]] as [number, number, number][]) {
    const y0 = -LI + 4, y1 = LI - 4, z = WALL + 0.6, xc = (x0 + x1) / 2, mw = (x1 - x0) * 0.16, zm = z + h * (1 - mw / ((x1 - x0) / 2))
    roof.quad([x0, y1, z], [x0, y0, z], [xc - mw, y0, zm], [xc - mw, y1, zm])
    roof.quad([x1, y0, z], [x1, y1, z], [xc + mw, y1, zm], [xc + mw, y0, zm])
    glass.quad([xc - mw, y1, zm], [xc - mw, y0, zm], [xc - mw, y0, zm + 1.4], [xc - mw, y1, zm + 1.4])
    glass.quad([xc + mw, y0, zm], [xc + mw, y1, zm], [xc + mw, y1, zm + 1.4], [xc + mw, y0, zm + 1.4])
    roof.quad([xc - mw - 0.4, y1, zm + 1.4], [xc - mw - 0.4, y0, zm + 1.4], [xc, y0, zm + 2.2], [xc, y1, zm + 2.2])
    roof.quad([xc + mw + 0.4, y0, zm + 1.4], [xc + mw + 0.4, y1, zm + 1.4], [xc, y1, zm + 2.2], [xc, y0, zm + 2.2])
    if (D) {
      // the monitors' glazing bays (interior m15: a bay per truss)
      const n = Math.round((y1 - y0) / 6.5)
      for (let i = 1; i < n; i++) {
        const y = y0 + ((y1 - y0) * i) / n
        for (const sx of [-1, 1]) box(roof, rect(xc + sx * mw - 0.15, xc + sx * mw + 0.15, y - 0.15, y + 0.15), zm, zm + 1.4, { top: false })
      }
    }
    for (const [y, sgn] of [[y1, 1], [y0, -1]] as [number, number][]) {
      const pts: V3[] = [[x0, y, z], [x1, y, z], [xc + mw, y, zm], [xc + mw, y, zm + 1.4], [xc, y, zm + 2.2], [xc - mw, y, zm + 1.4], [xc - mw, y, zm]]
      const ring = sgn > 0 ? [...pts].reverse() : pts
      for (let k = 1; k < ring.length - 1; k++) render.tri(ring[0], ring[k], ring[k + 1])
      const f = sgn > 0 ? faceOf([x1, y], [x0, y]) : faceOf([x0, y], [x1, y])
      farch(win, f, (x1 - x0) / 2, (x1 - x0) * 0.35, z + 0.4, z + h * 0.35, 0.05, an)
    }
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : n[0] < -0.5 ? 0.85 : 0.45)
  return [
    { part: render, material: { ...finish('merc-render', 0xd3b98a), floodlight: lit } },
    { part: trim, material: { ...finish('merc-trim', 0xe5d0a6), floodlight: lit } },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('merc-roof', 0x7f878c) },
    { part: copper, material: PALETTE.copper },
    { part: glass, material: PALETTE.glass },
  ]
}

await saveLods('sao-paulo-mercado-municipal', 'Mercado Municipal de São Paulo', build(false), build(true),
  { bearing: 22, osm: 'relation/4602996', footprint: [101.4, 152.4], height: 30 }, 6500)
