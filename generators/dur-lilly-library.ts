/**
 * Lilly Library, Duke University East Campus, Durham, North Carolina (1927)
 * — original procedural geometry, CC0-1.0, no textures.
 * bun generators/dur-lilly-library.ts writes both levels, with the Georgian
 * kit in dur-baldwin-auditorium.ts.
 *
 * Frame: x, y, z up, metres, turned to bearing 1.4; the portico looks to +x,
 * over the lawn. The origin is 36.0076, -78.91534. Heights in the code are
 * above the ground at the walls, 0.7 m over the lowest, off the west end (map
 * terrain, z13, the finest there is here). `elevation` is 0.
 *
 * What makes it read as itself: a long, low brick block with marble quoins and
 * a bold bracketed cornice, a six-column Ionic portico under a plain marble
 * attic with LILLY LIBRARY on its frieze, tall round-headed windows under
 * carved swags, shell niches at the ends of the side fronts, and a louvred
 * skylight on a flat roof.
 *
 * STATE, December 2026: the 1927 building stands, and a two-storey addition by
 * Dewing Schmid Kearns (2024-26, reopening in January 2027) now covers its
 * whole west side. No open photo or aerial shows the addition: the newest
 * NC OneMap aerial, of early 2025, shows its site being cleared and the two
 * low 1927 infills in the west corners gutted. So the model is the 1927
 * building without those infills and without the addition, its west walls as
 * the 2019 photos show them. Rework the west side when an open source exists.
 *
 * Evidence
 *  - OpenStreetMap (ODbL): way/27435263, the plan and position (it still draws
 *    the infills).
 *  - NC OneMap orthophotos of 2010 to the latest ("NC OneMap terms: free and
 *    unrestricted use"), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *    roofs, parapets, the raised screen round the front, the skylight.
 *  - Photos, Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Lilly1.jpg
 *    (Bluedog423, public domain, 2006), and by Warren LeMay, 31 August 2019,
 *    CC0, "Lilly Library, East Campus, Duke University, Durham, NC (N).jpg":
 *      48960459018 and 48961006671 the front; 48960459593 from the south-east;
 *      48961191652 the north wing's front; 48960457673 the shell niche;
 *      48961003506 the south windows; 48961002111 and 48961001561 the west
 *      side as it was.
 *  - Office of Horace Trumbauer, 1927: Duke Directory of Buildings, 2017 draft
 *    (https://facilities.duke.edu/sites/default/files/Building-Landscape-Directory-Feb-draft-2017-compressed.pdf);
 *    Trumbauer and Julian Abele: https://www.studiodsk.com/project-process/duke-university-lilly-library.
 *    Also https://ncarchitects.lib.ncsu.edu/people/P000277, which lists it.
 *  - Look-only, for the state today and no shape here:
 *    https://blogs.library.duke.edu/lilly-project/2026/07/14/lilly-renovation-enters-the-home-stretch/
 *
 * Heights: pinhole cameras solved together for four photos on the plan, within
 * about 0.2 m of each other: floor 0.9, capitals 9.5, cornice 11.7, wing
 * parapets 12.95, attic and screen 14.05. No published height and no lidar
 * exist to check them.
 * Estimated: the north front, taken as the south one's mirror; the stack
 * wing's north side likewise; its side windows' sills, which the infill hid;
 * the walls behind the infills, left plain under their cornice; the skylight's height.
 *
 * Nothing here is bare metal. LILLY LIBRARY, carved on the frieze, is traced
 * in the detail model only, beyond STYLE.md "Famous signs", at the user's wish.
 * Left out: the arcades to the halls either side (separate structures), the
 * access ramp and railings, area wells, planting. Night: windows glow and the
 * two lanterns by the door are lit, as a dusk photo shows them.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type XY } from './chi-aon-center'
import { writeLod } from './clt-stadium-kit'
import { EAST, georgian } from './dur-baldwin-auditorium'
import type { Wall } from './dur-allen-building'

const G = 0.7, C = 0.4

async function build(D: boolean) {
  const k = georgian(D, G), { brick, marble, win, quad, poly, box, rect, at, sides, off, mould, level, teeth, cornice, course, coping, round, sash, swag, quoins, ionic, steps, carve } = k
  const roof = k.slate, glass = k.flat, lamp = new Part()

  // ---- the plan: two wings and the front block, the stack wing behind
  const plan: XY[] = [[-12, -21.5], [12.7, -21.5], [12.7, C - 12.8], [13.9, C - 12.8], [13.9, C + 12.8], [12.7, C + 12.8], [12.7, 22.3], [-12, 22.3], [-12, 12], [-4.6, 12], [-4.6, 5.5], [-18.7, 5.5], [-18.7, -4.7], [-4.6, -4.7], [-4.6, -11.2], [-12, -11.2]]
  const face = sides(plan), step = [2, 3, 4], plain = [8, 9, 13, 14]
  face.forEach((w, i) => { quad(brick, w, 0, w.L, 1.05, step.includes(i) ? 11.7 : 12.7); quad(marble, w, 0, w.L, -G, 1.05, 0.1) })
  mould(marble, plan, [[0.1, 1.05], [0, 1.05]])
  course(plan, 4.2, 4.55, 0.1)
  cornice(plan, 10.85, 11.7, 0.72); coping(plan, 12.95, 0.25, 11.9, 0.5, 0.08, step)
  level(roof, off(plan, -0.5), 11.9)
  face.forEach((w, i) => { if (i === 3) { teeth(w, 0.1, 4.1, 11.08, 11.32, 0.22, 0.6, 0.55, 0.15); teeth(w, w.L - 4.1, w.L - 0.1, 11.08, 11.32, 0.22, 0.6, 0.55, 0.15) } else if (!plain.includes(i)) teeth(w, 0.1, w.L - 0.1, 11.08, 11.32, 0.22, 0.6, 0.55, 0.15) })
  // the raised screen round the front block, marble where it is the portico's attic
  const PX = 16.45, PH = 8.7, scr: XY[] = [[5.3, C - 12.8], [13.9, C - 12.8], [13.9, C - PH], [PX, C - PH], [PX, C + PH], [13.9, C + PH], [13.9, C + 12.8], [5.3, C + 12.8], [5.3, C + 12.3], [13.4, C + 12.3], [13.4, C + PH - 0.5], [PX - 0.5, C + PH - 0.5], [PX - 0.5, C - PH + 0.5], [13.4, C - PH + 0.5], [13.4, C - 12.3], [5.3, C - 12.3]]
  sides(scr).forEach((w, i) => quad(i >= 2 && i <= 4 ? marble : brick, w, 0, w.L, 11.7, 13.8))
  mould(marble, scr, D ? [[0, 13.8], [0.1, 13.8], [0.1, 14.05], [0, 14.05]] : [[0.05, 13.8], [0.05, 14.05], [0, 14.05]]); level(marble, scr, 14.05)
  level(roof, rect(13.3, C - PH + 0.4, PX - 0.4, C + PH - 0.4), 11.9)

  // ---- the fronts
  /** A framed bay: a flat or gabled marble tabernacle round a round-headed window or a shell niche. */
  const frame = (w: Wall, s: number, z0: number, z1: number, wd: number, sill: number, zs: number, o: { gable?: boolean; blind?: boolean } = {}) => {
    const h = wd / 2 + 0.58
    if (!D && o.blind) { poly(marble, w, [[s - h, z0], [s + h, z0], [s + h, z1 + 0.2], [s, z1 + 0.85], [s - h, z1 + 0.2]], 0.04); return }
    quad(marble, w, s - h, s + h, z0, z1, D ? 0.06 : 0.04)
    round(w, s, wd, sill, zs, { f: 0.3, off: D ? 0.06 : 0.03, blind: o.blind })
    if (!D) return
    box(marble, w, s - h - 0.22, s + h + 0.22, z1, z1 + 0.2, 0.36, { bottom: true })
    for (const d of [-1, 1]) box(marble, w, s + d * (h - 0.13) - 0.13, s + d * (h - 0.13) + 0.13, z1 - 0.8, z1, 0.26, { bottom: true, top: null })
    if (o.gable) { const a: [number, number][] = [[s - h - 0.22, z1 + 0.2], [s + h + 0.22, z1 + 0.2], [s, z1 + 0.85]]; poly(marble, w, a, 0.3); marble.quad(w.P(...a[1], 0.3), w.P(...a[1], 0), w.P(...a[2], 0), w.P(...a[2], 0.3)); marble.quad(w.P(...a[0], 0), w.P(...a[0], 0.3), w.P(...a[2], 0.3), w.P(...a[2], 0)) }
    if (o.blind) { // the shell: ribs from the springing to the arch
      for (let i = 1; i < 8; i++) { const a = (Math.PI * i) / 8, r = wd / 2 - 0.05; k.bar(w, [s + 0.12 * Math.cos(a), zs - 0.05 + 0.12 * Math.sin(a)], [s + r * Math.cos(a), zs + r * Math.sin(a)], 0.05, 0.12, roof) }
    }
  }
  const Q0 = 1.05, Q1 = 4.2, Q2 = 4.55, Q3 = 10.85, QW = 0.85
  /** Quoins from the plinth to the cornice, broken by the string course. */
  const quoin = (w: Wall, s0: number, s1: number, long: [boolean, boolean]) => { quoins(w, s0, s1, Q0, Q1, long, 5); quoins(w, s0, s1, Q2, Q3, long, 11) }
  const start = (w: Wall) => quoin(w, -0.06, QW, [false, true]), end = (w: Wall) => quoin(w, w.L - QW, w.L + 0.06, [true, false])
  /** One tall window with its sill brackets and swag. */
  const tall = (w: Wall, s: number) => { round(w, s, 1.85, 4.58, 7.95, { f: 0.38 }); swag(w, s, 10.6); if (D) for (const d of [-1.12, 1.12]) box(marble, w, s + d - 0.12, s + d + 0.12, 3.78, 4.2, 0.2, { bottom: true, top: null }) }

  // the side fronts: a niche either end between quoined piers, three windows between
  for (const i of [0, 6]) {
    const w = face[i], m = w.L / 2
    start(w); end(w)
    for (const d of [-7.4, 7.4]) quoin(w, m + d - 0.4, m + d + 0.4, d < 0 ? [true, false] : [false, true])
    for (const d of [-4.75, 0, 4.75]) tall(w, m + d)
    for (const d of [-9.65, 9.65]) frame(w, m + d, 5.1, 9.75, 1.45, 5.45, 8.1, { gable: true, blind: true })
  }
  // the wings' east and west ends: a framed window, a roundel under it to the east
  for (const i of [1, 5, 7, 15]) {
    const w = face[i], m = w.L / 2
    if (i === 1 || i === 7) start(w); else end(w)
    if (i === 7) end(w); if (i === 15) start(w)
    frame(w, m, 4.55, 9.75, 1.85, 4.62, 7.95); swag(w, m, 10.6)
    if (i === 1 || i === 5) { const c = (r: number): [number, number][] => Array.from({ length: D ? 16 : 10 }, (_, j) => { const a = (j * 2 * Math.PI) / (D ? 16 : 10); return [m + r * Math.cos(a), 2.7 + r * Math.sin(a)] }); poly(marble, w, c(0.72), 0.05); if (D) { const a = c(0.72), b = c(0.56); for (let j = 0; j < 16; j++) { const n = (j + 1) % 16; marble.quad(w.P(...a[j], 0.14), w.P(...a[n], 0.14), w.P(...b[n], 0.14), w.P(...b[j], 0.14)); marble.quad(w.P(...a[n], 0.14), w.P(...a[j], 0.14), w.P(...a[j], 0), w.P(...a[n], 0)); marble.quad(w.P(...b[j], 0.14), w.P(...b[n], 0.14), w.P(...b[n], 0.05), w.P(...b[j], 0.05)) } box(marble, w, m - 0.2, m + 0.2, 1.75, 2.15, 0.22, { bottom: true }) } }
  }
  // the stack wing: a framed window on its end, three round-headed ones down each side
  { const w = face[11], m = w.L / 2; start(w); end(w); frame(w, m, 4.55, 9.75, 1.5, 5.6, 8.1); swag(w, m, 10.6); for (const d of [-2.9, 2.9]) sash(w, m + d, 0.95, 1.75, 3.65) }
  for (const i of [10, 12]) { const w = face[i]; i === 10 ? end(w) : start(w); for (const x of [-16.1, -13.5, -10.9]) round(w, w.at(x), 1.15, 6.2, 8.35, { f: 0.3 }) }

  // ---- the front block and the portico
  const f = face[3], y = (v: number) => f.at(C + v)
  start(f); end(f); for (const d of [-10.85, 10.85]) swag(f, y(d), 10.6)
  // jogs beside the wings take the quoins round the corner
  { quad(marble, face[2], face[2].L - 0.7, face[2].L, Q2, Q3, 0.05); quad(marble, face[4], 0, 0.7, Q2, Q3, 0.05) }
  for (const d of [-8.25, 8.25]) box(marble, f, y(d) - 0.55, y(d) + 0.55, 0.9, 9.5, 0.16, { top: null })
  for (const d of [-6.8, -3.4, 0, 3.4, 6.8]) {
    round(f, y(d), 1.3, 5.7, 8.2, { f: 0.36, foot: 4.55 })
    if (d) sash(f, y(d), 1.1, 1.55, 3.75)
  }
  { // the door: panelled and glazed, under a segmental pediment
    const s = y(0)
    quad(marble, f, s - 0.85, s + 0.85, 0.9, 4.55, D ? 0.1 : 0.05); quad(win, f, s - 0.52, s + 0.52, 3.35, 3.95, D ? 0.14 : 0.08)
    for (const d of [-1, 1]) { const a = s + d * 0.27; if (D) for (const [p, q] of [[1.2, 1.75], [1.9, 2.45], [2.6, 3.15]]) quad(win, f, a - 0.17, a + 0.17, p, q, 0.14); else quad(win, f, a - 0.18, a + 0.18, 1.3, 3.15, 0.08) }
    if (D) {
      box(marble, f, s - 1.05, s + 1.05, 4.5, 4.72, 0.4, { bottom: true })
      const n = 6, a: [number, number][] = Array.from({ length: n + 1 }, (_, i) => { const t = 1 - (2 * i) / n; return [s + 1.05 * t, 4.72 + 0.55 * (1 - t * t)] })
      poly(marble, f, [...a.slice().reverse().slice(0, 1), ...a.slice(0, -1)], 0.3); for (let i = 0; i < n; i++) marble.quad(f.P(...a[i], 0.3), f.P(...a[i], 0), f.P(...a[i + 1], 0), f.P(...a[i + 1], 0.3))
      quad(roof, f, s - 0.015, s + 0.015, 0.92, 3.28, 0.145)
    }
    // the lanterns either side: an iron frame, lit after dark
    if (D) for (const d of [-1.62, 1.62]) { const c = s + d; box(roof, f, c - 0.17, c + 0.17, 3.72, 3.86, 0.52, { from: 0.18, bottom: true }); box(roof, f, c - 0.13, c + 0.13, 2.86, 2.98, 0.48, { from: 0.22, bottom: true }); box(roof, f, c - 0.03, c + 0.03, 3.86, 3.95, 0.38, { bottom: true }); for (const e of [-0.13, 0.13]) box(roof, f, c + e - 0.025, c + e + 0.025, 2.98, 3.72, 0.48, { from: 0.22, back: true, top: null }); box(lamp, f, c - 0.12, c + 0.12, 2.98, 3.72, 0.47, { from: 0.23, back: true, top: null }) }
  }
  for (let i = 0; i < 6; i++) ionic(16.35, C + (i - 2.5) * 3.37, 0.9, 9.5, 0.56, [1, 0])
  const EX = 16.95, EH = 8.85, ent: XY[] = [[13.9, C - EH], [EX, C - EH], [EX, C + EH], [13.9, C + EH]], es = sides(ent)
  mould(marble, ent, D ? [[0, 9.5], [0, 9.98], [0.08, 10.02], [0.08, 10.12], [0, 10.12], [0, 10.85]] : [[0, 9.5], [0, 10.85]], [3])
  cornice(ent, 10.85, 11.7, 0.72, [3])
  level(marble, ent, 11.7) // the ledge at the attic's foot
  for (const i of [0, 1, 2]) teeth(es[i], i === 0 ? 0.6 : 0.1, es[i].L - (i === 2 ? 0.6 : 0.1), 11.08, 11.32, 0.22, 0.6, 0.55, 0.15)
  { const [a, b, c, d] = ent.map((v) => at(v, 9.5)); marble.quad(d, c, b, a) }
  carve(roof, es[1], ([['L', 97], ['I', 225], ['L', 350], ['L', 490], ['Y', 637], ['L', 1013], ['I', 1130], ['B', 1255], ['R', 1393], ['A', 1535], ['R', 1665], ['Y', 1790]] as [string, number][]).map(([c, u]) => [c, EH + (u - 943) * 0.0049]), 10.3, 0.42, 0.015)
  steps(f, y(-9.3), y(9.3), 0, 0.9, 3.4, 0.38, D ? 6 : 3, 4.7)
  for (const d of [-1, 1]) box(marble, f, y(d * 9.9) - 0.6, y(d * 9.9) + 0.6, -G, 0.95, 4.7)

  // ---- the hipped skylight: white bars over glass
  { const x0 = -2, x1 = 3.5, y0 = -4.6, y1 = 5.8, z0 = 12.2, z1 = 13.3, xm = 0.75, r0 = y0 + 2.75, r1 = y1 - 2.75
    for (const w of sides(rect(x0, y0, x1, y1))) quad(marble, w, 0, w.L, 11.9, z0)
    const a = at([x0, y0], z0), b = at([x1, y0], z0), c = at([x1, y1], z0), d = at([x0, y1], z0), e = at([xm, r0], z1), g = at([xm, r1], z1)
    glass.tri(a, b, e); glass.quad(b, c, g, e); glass.tri(c, d, g); glass.quad(d, a, e, g)
    const up = 0.05, rib = (p: V3, q: V3, w: number) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = (-(q[1] - p[1]) / l) * w / 2, ny = ((q[0] - p[0]) / l) * w / 2; marble.quad([p[0] - nx, p[1] - ny, p[2] + up], [q[0] - nx, q[1] - ny, q[2] + up], [q[0] + nx, q[1] + ny, q[2] + up], [p[0] + nx, p[1] + ny, p[2] + up]) }
    for (const [p, q] of [[a, e], [b, e], [c, g], [d, g], [e, g]]) rib(p, q, 0.2)
    if (D) { const n = 15, zz = (t: number) => z0 + (z1 - z0) * t
      for (let i = 1; i < n; i++) { const v = y0 + ((y1 - y0) * i) / n, t = Math.min(1, (v - y0) / 2.75, (y1 - v) / 2.75); rib(at([x1, v], z0), at([x1 - 2.75 * t, v], zz(t)), 0.16); rib(at([x0, v], z0), at([x0 + 2.75 * t, v], zz(t)), 0.16) }
      for (let i = 1; i < 8; i++) { const u = x0 + ((x1 - x0) * i) / 8, t = Math.min((u - x0) / 2.75, (x1 - u) / 2.75); rib(at([u, y0], z0), at([u, y0 + 2.75 * t], zz(t)), 0.16); rib(at([u, y1], z0), at([u, y1 - 2.75 * t], zz(t)), 0.16) } } }

  await writeLod('dur-lilly-library', 'Lilly Library', [
    { part: brick, material: EAST.brick }, { part: marble, material: EAST.marble }, { part: roof, material: finish('membrane-roof', 0xa7a59f) },
    { part: win, material: PALETTE.window }, { part: glass, material: PALETTE.glass }, { part: lamp, material: finish('neon-lantern', 0xf0d9a8) },
  ], {}, D)
  console.log(Object.entries({ brick, marble, roof, win, glass, lamp }).map(([n, p]) => `${n}:${p.triangles}`).join(' '))
}

if (import.meta.main) { await build(false); await build(true) }
