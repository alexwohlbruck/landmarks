/**
 * Mercado Municipal de São Paulo (Mercadão) — procedural, CC0-1.0, no
 * textures.
 * bun generators/sao-paulo-mercado-municipal.ts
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
 * Masses and features:
 * - the long walls, about 17 m, in bays of great round-arched windows (the
 *   stained glass, vitrais, divided by mullions and a transom; interior m16)
 *   over doorways under small pediments, between rusticated pilasters, a
 *   carved coat-of-arms keystone at each arch's crown (m6, m8, m10, m12);
 * - four tower modules, each "with a great round arch" (pt.wikipedia) with
 *   its mullions, archivolt and a large carved keystone, under a segmental
 *   (arched) parapet with ball finials on its corner piers (m7, m8); the
 *   two on the Rua da Cantareira corners carry ribbed copper domes on
 *   octagonal drums with corner piers and small lanterns (m8, m10, m12), up
 *   to the 30 m of OSM; the two on Avenida do Estado flank the recess (m7).
 *   The old model's domes were smooth on round drums and its parapets
 *   stepped blocks;
 * - the hall roof: three long naves with pitched roofs and glazed ridge
 *   monitors, gabled at their ends with lunette windows (interior m15, m16),
 *   in grey metal. The old model drew flat clerestory boxes. Nave widths and
 *   heights are ESTIMATED.
 * Wall height read off m8/m12 against the doorways; tower heights ESTIMATED
 * from the same photos.
 *
 * Colours: sand-ochre render with lighter mouldings, dark glazing, grey
 * roofs, green copper domes. Night: the render is floodlit along the
 * streets.
 *
 * Photos (Wikimedia Commons; evidence):
 *  m6 Fachada Mercado Municipal de São Paulo.jpg — Marcos Silveira, public domain
 *  m7 Mercado Municipal Paulistano, vista da Av. do Estado.JPG — Dornicke, CC BY 3.0
 *  m8 Mercado Municipal, fachada rua da Cantareira 2.JPG — Dornicke, public domain
 *  m10 Mercado Municipal Paulistano - panoramio.jpg — Claudio Oliveira Lima, CC BY-SA 3.0
 *  m12 Mercadão. - panoramio.jpg — joao batista Shimoto, CC BY-SA 3.0
 *  m15 Mercado Municipal@MartimGarcia - panoramio.jpg — Martim D'Avila Garcia, CC BY-SA 3.0
 *  m16 Teto e vitral do Mercadão.jpg — Nanci Medeiros, CC BY-SA 4.0
 * Look-only sources: none. Doubts: the short (north and south) fronts and
 * the roof are seen in no exterior photo found, so they follow the long
 * fronts and the interior; the keystones' carving is a plain shield.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { fp } from './berlin-kit'
import { box, cylinder, dome, faceOf, faces, farch, fblock, fgable, finishModel, fpanel, fsym, ledge, rect, spike, type Face, type Rect } from './sao-paulo-luz-kit'

const render = new Part(), trim = new Part(), win = new Part(), roof = new Part(), copper = new Part(), glass = new Part()

const W = 50.7, L = 76.2, NX = 30.6, NY = 20.5
const WALL = 16.8, TW = 18 // tower module size

/** A carved coat-of-arms keystone: a shield standing out of the face, its point down, at the crown of an arch. */
function shield(f: Face, sc: number, z0: number, w: number, d = 0.45) {
  fsym(trim, f, sc, [[z0, 0], [z0 + w * 0.4, w * 0.45], [z0 + w * 1.2, w * 0.55], [z0 + w * 1.4, w * 0.3]], 0, d)
}
/** One market bay: a great arched window (its stained glass divided by mullions) over a doorway under a small pediment, pilasters either side. */
function bay(f: Face, s: number, pitch: number, top = WALL) {
  const w = Math.min(6.2, pitch - 3.4), zs = 15.6 - (w + 1.0) / 2
  farch(trim, f, s, w + 1.0, 5.4, zs, 0.05, 6)
  farch(win, f, s, w, 6.0, zs, 0.1, 6)
  for (const e of [-w / 6, w / 6]) fpanel(trim, f, s + e - 0.09, s + e + 0.09, 6.0, zs + Math.sqrt(Math.max(0, (w / 2) ** 2 - e * e)) - 0.1, 0.13)
  fpanel(trim, f, s - w / 2, s + w / 2, zs - 0.1, zs + 0.1, 0.13)
  shield(f, s, zs + w / 2 + 0.1, 1.0)
  fpanel(trim, f, s - 2.0, s + 2.0, 0, 4.8, 0.05)
  fpanel(win, f, s - 1.5, s + 1.5, 0, 4.0, 0.1)
  fgable(trim, f, s - 2.1, s + 2.1, 4.8, 0.7, 0, 0.3)
  for (const e of [-1, 1]) fblock(render, f, s + e * pitch / 2 - 1.0, s + e * pitch / 2 + 1.0, 0, top, 0, 0.55, { top: false })
}
function bays(f: Face, s0: number, s1: number, n: number, top = WALL) {
  const pitch = (s1 - s0) / n
  for (let i = 0; i < n; i++) bay(f, s0 + pitch * (i + 0.5), pitch, top)
}

// Hall walls: an L-shaped ring cut into rectangles, so each can be a box.
const walls: Rect[] = [rect(-W, NX, -L, L), rect(NX, W, -L, -NY), rect(NX, W, NY, L)]
for (const r of walls) {
  box(render, r, 0, WALL, { top: false })
  ledge(trim, r, 0.6, 0.25, 0.5)
  ledge(trim, r, WALL, 0.7, 1.0)
}
for (const r of walls) roof.cap([[r.x0, r.y0, WALL + 0.6], [r.x1, r.y0, WALL + 0.6], [r.x1, r.y1, WALL + 0.6], [r.x0, r.y1, WALL + 0.6]], true)

// Bays: the Cantareira front between the corner towers; the short fronts; the Avenida do Estado front.
{
  const F = faces(rect(-W, NX, -L, L))
  bays(F.w, TW, 2 * L - TW, 10) // west face runs north to south
  bays(F.s, TW, W + NX, 5) // south face runs west to east
  bays(F.n, 0, W + NX - TW, 5) // north face runs east to west
  const Fe = faces(rect(-W, NX, -NY, NY)).e
  bays(Fe, 0, 2 * NY, 4)
  const Fs1 = faces(rect(NX, W, -L, -NY)), Fn1 = faces(rect(NX, W, NY, L))
  bays(Fs1.e, 0, L - NY - TW, 3)
  bays(Fn1.e, TW, L - NY, 3)
  bays(Fs1.s, 0, W - NX, 2)
  bays(Fn1.n, 0, W - NX, 2)
}

/** A tower module: taller block, a great arch with its archivolt and keystone on each outer face under a segmental parapet with ball finials; the Cantareira pair carry ribbed copper domes on octagonal drums (m8). */
function towerModule(r: Rect, outer: Face[], domed: boolean) {
  const H = 20.5
  box(render, r, 0, H, { top: true })
  ledge(trim, r, 0.6, 0.25, 0.5)
  ledge(trim, r, H, 0.8, 1.1, true)
  for (const f of outer) {
    const Lf = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), sc = Lf / 2
    for (const e of [0.9, Lf - 0.9]) fblock(render, f, e - 0.9, e + 0.9, 0, H, 0, 0.5, { top: false })
    farch(trim, f, sc, 13.4, 3.4, 18.8 - 6.7, 0.06, 14)
    farch(win, f, sc, 11.8, 4.2, 18.8 - 6.7, 0.12, 14)
    for (const e of [-3.0, 0, 3.0]) fpanel(trim, f, sc + e - 0.12, sc + e + 0.12, 4.2, 12.1 + Math.sqrt(5.9 ** 2 - e * e) - 0.15, 0.16)
    fpanel(trim, f, sc - 5.9, sc + 5.9, 9.6, 9.85, 0.16)
    shield(f, sc, 18.0, 1.6, 0.6)
    fpanel(win, f, sc - 2.2, sc + 2.2, 0, 3.8, 0.12)
    // segmental parapet rising over the arch
    const lv: [number, number][] = [[H + 1.1, Lf / 2 - 1.8]]
    for (let k = 0; k <= 6; k++) { const t = k / 6; lv.push([H + 1.1 + 1.2 + 4.2 * Math.sin((Math.PI / 2) * t), (Lf / 2 - 1.8) * Math.cos((Math.PI / 2) * t)]) }
    lv[1] = [H + 2.3, Lf / 2 - 1.8]
    fsym(render, f, sc, lv, -0.9, 0.1)
    fblock(trim, f, 2.0, Lf - 2.0, H + 1.1, H + 1.5, 0, 0.25)
    for (const e of [0.9, Lf - 0.9]) {
      const [x, y] = [fp(f, e, 0, -0.4)[0], fp(f, e, 0, -0.4)[1]]
      box(trim, rect(x - 0.5, x + 0.5, y - 0.5, y + 0.5), H + 1.1, H + 2.4)
      cylinder(trim, x, y, 0.35, H + 2.4, H + 2.7, 8)
      dome(trim, x, y, 0.35, H + 2.7, 0.55, 8, 2)
    }
  }
  if (domed) {
    const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2
    const oct = (rr: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => [cx + rr * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), cy + rr * Math.sin(Math.PI / 8 + (k * Math.PI) / 4), z] as V3)
    render.loft([oct(7.4, H + 1.1), oct(7.4, H + 3.6)])
    trim.loft([oct(7.4, H + 3.6), oct(7.8, H + 3.9), oct(7.4, H + 4.2)])
    for (let k = 0; k < 8; k++) {
      const a = oct(7.4, 0)[k], b = oct(7.4, 0)[(k + 1) % 8]
      fblock(trim, faceOf([a[0], a[1]], [b[0], b[1]]), -0.5, 0.5, H + 1.1, H + 3.6, 0, 0.4, { top: false })
    }
    dome(copper, cx, cy, 7.2, H + 4.2, 5.4, 16, 5)
    for (let k = 0; k < 8; k++) {
      // ribs down the dome
      const a = Math.PI / 8 + (k * Math.PI) / 4, u: V3 = [-Math.sin(a) * 0.22, Math.cos(a) * 0.22, 0]
      const P = (j: number, o: number): V3 => { const b = (Math.PI / 2) * (j / 5) * 0.95, rr = 7.3 * Math.cos(b); return [cx + rr * Math.cos(a) + o * u[0], cy + rr * Math.sin(a) + o * u[1], H + 4.2 + 5.5 * Math.sin(b)] }
      for (let j = 0; j < 5; j++) trim.quad(P(j, -1), P(j, 1), P(j + 1, 1), P(j + 1, -1))
    }
    const lan: V3[] = oct(1.4, 0)
    render.loft([oct(1.4, H + 9.4), oct(1.4, H + 11.0)])
    for (let k = 0; k < 8; k += 2) {
      const a = lan[k], b = lan[(k + 1) % 8]
      fpanel(win, faceOf([a[0], a[1]], [b[0], b[1]]), 0.15, Math.hypot(b[0] - a[0], b[1] - a[1]) - 0.15, H + 9.7, H + 10.7, 0.03)
    }
    dome(copper, cx, cy, 1.6, H + 11.0, 1.1, 8, 2)
    spike(trim, cx, cy, 0.1, H + 12.0, H + 13.6)
  }
}
{
  const nw = rect(-W - 0.6, -W + TW, L - TW, L + 0.6), sw = rect(-W - 0.6, -W + TW, -L - 0.6, -L + TW)
  towerModule(nw, [faces(nw).w, faces(nw).n], true)
  towerModule(sw, [faces(sw).w, faces(sw).s], true)
  const ne = rect(W - TW, W + 0.6, NY, NY + TW), se = rect(W - TW, W + 0.6, -NY - TW, -NY)
  towerModule(ne, [faces(ne).e, faces(ne).s], false)
  towerModule(se, [faces(se).e, faces(se).n], false)
}

// Hall roof: three long naves with pitched roofs and glazed ridge monitors (interior m5), gabled at their ends.
for (const [x0, x1, h] of [[-38, -16, 5.2], [-12, 12, 6.0], [16, 28, 4.0]] as [number, number, number][]) {
  const y0 = -L + 10, y1 = L - 10, z = WALL + 0.6, xc = (x0 + x1) / 2, mw = (x1 - x0) * 0.16, zm = z + h * (1 - mw / ((x1 - x0) / 2))
  // the two slopes up to the monitor, and the monitor's glazed sides and its own low roof
  roof.quad([x0, y1, z], [x0, y0, z], [xc - mw, y0, zm], [xc - mw, y1, zm])
  roof.quad([x1, y0, z], [x1, y1, z], [xc + mw, y1, zm], [xc + mw, y0, zm])
  glass.quad([xc - mw, y1, zm], [xc - mw, y0, zm], [xc - mw, y0, zm + 1.4], [xc - mw, y1, zm + 1.4])
  glass.quad([xc + mw, y0, zm], [xc + mw, y1, zm], [xc + mw, y1, zm + 1.4], [xc + mw, y0, zm + 1.4])
  roof.quad([xc - mw - 0.4, y1, zm + 1.4], [xc - mw - 0.4, y0, zm + 1.4], [xc, y0, zm + 2.2], [xc, y1, zm + 2.2])
  roof.quad([xc + mw + 0.4, y0, zm + 1.4], [xc + mw + 0.4, y1, zm + 1.4], [xc, y1, zm + 2.2], [xc, y0, zm + 2.2])
  // gable ends
  for (const [y, sgn] of [[y1, 1], [y0, -1]] as [number, number][]) {
    const pts: V3[] = [[x0, y, z], [x1, y, z], [xc + mw, y, zm], [xc + mw, y, zm + 1.4], [xc, y, zm + 2.2], [xc - mw, y, zm + 1.4], [xc - mw, y, zm]]
    const ring = sgn > 0 ? [...pts].reverse() : pts
    for (let k = 1; k < ring.length - 1; k++) render.tri(ring[0], ring[k], ring[k + 1])
    const f = sgn > 0 ? faceOf([x1, y], [x0, y]) : faceOf([x0, y], [x1, y])
    farch(win, f, (x1 - x0) / 2, (x1 - x0) * 0.35, z + 0.4, z + h * 0.35, 0.05, 8)
  }
}

const lit = (p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : n[0] < -0.5 ? 0.85 : 0.45)
await finishModel('sao-paulo-mercado-municipal', 'Mercado Municipal de São Paulo', [
  { part: render, material: { ...finish('merc-render', 0xd3b98a), floodlight: lit } },
  { part: trim, material: { ...finish('merc-trim', 0xe5d0a6), floodlight: lit } },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: copper, material: PALETTE.copper },
  { part: glass, material: PALETTE.glass },
], { bearing: 22, osm: 'relation/4602996', footprint: [101.4, 152.4], height: 30 })
