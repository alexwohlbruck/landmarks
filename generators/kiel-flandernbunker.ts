/**
 * Flandernbunker, Kiel-Wik, Germany: the naval bunker built 1943-1944, blasted open in 1950, since 2001 a
 * memorial and exhibition site of the association Mahnmal Kilian. Built as it stood in the photos of September 2025.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-flandernbunker.glb and models/kiel-flandernbunker.detail.glb.
 * The wall helpers come from kiel-rathaus.ts, the banner's letters from lettering.ts.
 *
 * Sources (all looked at for this model; nothing copied from any map or 3D imagery):
 *  - LoD2 building model (outline, heights), DGM1 (ground) and DOP20 (roof plan), GeoBasis-DE/LVermGeo SH, CC BY 4.0,
 *    https://www.schleswig-holstein.de/LVERMGEOSH/
 *  - OpenStreetMap way/135782286, relation/13747500 and their parts, OpenStreetMap contributors, ODbL 1.0
 *  - "Flandernbunker", de.wikipedia.org, CC BY-SA 4.0 (dates, use, storeys)
 *  - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Frontseite Flandernbunker.jpg", "Frontseite FlandernbunkerEingang.jpg", "Rueckseite Flandernbunker.jpg" (umlaut),
 *    "Seite Flandernbunker.jpg", "Seitenansicht Flandernbunker.jpg", "Seitenansicht Flandernbunker mit Baeumen.jpg" (umlaut),
 *    "Dach Flandernbunker mit Lueftungsschacht und Propeller eines Bombers.jpg" (umlaut), Navigator25, CC BY-SA 4.0 (2025)
 *    "20250702 flandernbunker.kiel foto.senenko.jpg", Niqel, CC BY-SA 4.0
 *    "Flandernbunker (Kiel)-msu-2023-0I9A-9018-.jpg", "...-9029-.jpg", "...-9104-9104.jpg", "...-9116-9116.jpg",
 *    "Matthias Suessen -5384.jpg" (back, 2017), Matthias Suessen, CC BY-SA 4.0
 *    "KI Flandernbunker.JPG", Wusel007, CC BY-SA 3.0 (the south side square on)
 *    "Museumsnacht Kiel (05) Flandernbunker-1 (36758875691).jpg" (ventilator), "Museumsnacht Kiel (13) Flandernbunker
 *    (36804393631).jpg" (lit rooms behind the tall openings at dusk), Ruediger Stehn, CC BY-SA 2.0
 *
 * Measured: outline and roof (LoD2), openings, embrasures, vent holes, banners and pour joints (three nearly square-on
 * photos rectified on the LoD2 corners), roof cabin and skylight (DOP20). Published: dates. Estimated: how deep the
 * openings go, the ventilator's height, the stains' exact outlines (where they lie and where they start follow the photos;
 * single runs of lime are drawn together into broad pale zones).
 * Doubts: the north side is hidden by trees in every photo; it gets the two tall openings OpenStreetMap maps there and
 * plain concrete between them. The banners change with the exhibitions; these are the ones of September 2025.
 * The canopy over the entrance is steel and glass in the photos; it is drawn in the light metal so that it does not glow.
 * The upper block corners are slightly cut off in the photos; they are drawn square.
 * Left out: climbing plants, trees, fences, forecourt, notice boards, the one-man shelter beside the bunker, rubble, the
 * loose steel plates at the back, flags on the two roof poles, the pictures and small print of the banners (the blue TRAUMATA on the back one is drawn dark).
 *
 * Local frame: -y is the entrance front to the west-north-west (bearing 297.4), +x the south-south-west side; heights in
 * metres above 4.44 m above sea level, the lowest ground at the walls. The forecourt lies about 1.1 m above that, so the
 * doorways run on down to y = 0 and the map's terrain is their floor.
 */
import { Pen, strokes } from './lettering'
import { finish, PALETTE } from './palette'
import type { MaterialSpec, V3 } from './mesh'
import { type Face, Kit, write, type Hole, type P2 } from './kiel-rathaus'

const C = 'concrete', D = 'stain', L = 'lime', G = 'window', M = 'steel', R = 'red'
const MATS: Record<string, MaterialSpec> = {
  concrete: finish('kiel-flandernbunker-concrete', 0x7a756a),
  stain: finish('kiel-flandernbunker-dark-weathering', 0x625d54),
  lime: finish('kiel-flandernbunker-lime', 0x888275),
  window: PALETTE.window,
  steel: finish('kiel-flandernbunker-steel', 0x9da1a1, 0.6),
  red: finish('kiel-flandernbunker-banner-red', 0xa8352f),
}
const X0 = -10.2, X1 = 11.4, Y0 = -10.9, Y1 = 10, TOP = 12.8
/** The annexes: x from, x to, how far out; tops. */
const AX0 = -5.25, AX1 = 6.65, AF = -14.8, AB = 14.1, AT = 5.85

/** Every face has its own fixed run of numbers, so one change does not reshuffle the others. */
function rng(seed: number) { let s = seed; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff } }

type Box = [number, number, number, number]

function build(detail: boolean) {
  const k = new Kit(0, 0, detail)

  /** Staining: skins this thin, so that nothing shows along a grazing view. They never overlap, and the board marks stop at them. */
  const SKIN = 0.045
  type Edge = { u: number; t: number; b: number }
  const skins: { f: Face; e: Edge[] }[] = []
  const at = (e: Edge[], u: number): Edge | null => { for (let i = 0; i + 1 < e.length; i++) if (u >= e[i].u && u <= e[i + 1].u) { const s = (u - e[i].u) / (e[i + 1].u - e[i].u); return { u, t: e[i].t + (e[i + 1].t - e[i].t) * s, b: e[i].b + (e[i + 1].b - e[i].b) * s } } return null }
  /** One stain, given by its upper and lower edge from left to right. */
  const skin = (f: Face, m: string, e: Edge[]) => { const d = SKIN
    for (const o of skins) if (o.f === f) for (let u = e[0].u; u <= e[e.length - 1].u; u += 0.04) { const a = at(e, u), b = at(o.e, u); if (a && b && a.b < b.t && a.t > b.b) throw new Error(`stains overlap at ${u.toFixed(2)}, ${a.t.toFixed(2)}`) }
    skins.push({ f, e }); for (let i = 0; i + 1 < e.length; i++) { const p = e[i], q = e[i + 1]
      k.quad(m, f.at(p.u, p.b, d), f.at(q.u, q.b, d), f.at(q.u, q.t, d), f.at(p.u, p.t, d)); k.quad(m, f.at(p.u, p.t, d), f.at(q.u, q.t, d), f.at(q.u, q.t, 0), f.at(p.u, p.t, 0)); k.quad(m, f.at(p.u, p.b, 0), f.at(q.u, q.b, 0), f.at(q.u, q.b, d), f.at(p.u, p.b, d)) }
    const p = e[0], q = e[e.length - 1]; k.quad(m, f.at(p.u, p.b, 0), f.at(p.u, p.b, d), f.at(p.u, p.t, d), f.at(p.u, p.t, 0)); k.quad(m, f.at(q.u, q.b, d), f.at(q.u, q.b, 0), f.at(q.u, q.t, 0), f.at(q.u, q.t, d)) }
  /** Weathering of one wall after its photos: [kind, from, to, top, mean foot]. Each is one broad zone within a pour, level at the joint or roof edge above, reaching from one corner or opening to the next, with a slightly uneven foot: no single runs, which at this scale read as things fixed to the wall. */
  type Stain = ['dark' | 'pale', number, number, number, number]
  const weather = (f: Face, list: Stain[], keep: Box[], seed: number) => list.forEach(([kind, u0, u1, z, foot], n) => { const r = rng(seed * 7 + n * 131), c = Math.max(2, Math.round((u1 - u0) / (detail ? 1.1 : 2.6))), a = Math.min(0.24, (z - foot) * 0.14)
    for (const q of keep) if (q[0] < u1 && q[1] > u0 && q[2] < z && q[3] > foot - a) throw new Error(`stain ${n} runs over the opening at ${q[0].toFixed(2)}, ${q[2].toFixed(2)}`)
    skin(f, kind === 'dark' ? D : L, Array.from({ length: c + 1 }, (_, i): Edge => ({ u: u0 + ((u1 - u0) * (i + (i && i < c ? (r() - 0.5) * 0.7 : 0))) / c, t: z, b: foot + (r() * 2 - 1) * a }))) })
  /** The formwork boards: fine ledges of the same concrete, broken at openings and stains; the pour joints stand out a little more. */
  const boards = (f: Face, u0: number, u1: number, z0: number, z1: number, keep: Box[], joints: number[], step = 0.42) => {
    const line = (z: number, h: number, d: number) => { const e0 = u0 + 0.06, e1 = u1 - 0.06, cut: P2[] = keep.filter((q) => q[2] < z + h + 0.02 && q[3] > z - 0.02).map((q) => [q[0], q[1]]); let u = e0
      for (const s of skins) if (s.f === f) for (let i = 0; i + 1 < s.e.length; i++) { const p = s.e[i], q = s.e[i + 1]; if (Math.min(p.b, q.b) < z + h + 0.03 && Math.max(p.t, q.t) > z - 0.02) cut.push([p.u - 0.05, q.u + 0.05]) }
      for (const q of [...cut.filter((q) => q[1] > e0 && q[0] < e1).sort((a, b) => a[0] - b[0]), [e1, e1] as P2]) { if (q[0] > u + 0.15) f.block(C, u, q[0], z, z + h, d, 0, 'b'); u = Math.max(u, q[1]) } }
    if (detail) for (let z = z0 + step; z < z1 - 0.1; z += step) if (!joints.some((j) => Math.abs(j - z) < 0.16)) line(z, 0.035, 0.03)
    for (const j of joints) line(j - 0.05, 0.1, 0.045)
  }
  /** An opening blasted through the wall: a ragged mouth in the outer rectangle, narrowing to a clean glazed one inside. */
  const breach = (f: Face, o: Box, q: Box, depth: number, seed: number, n: number, sill = false) => {
    const r = rng(seed), P: P2[] = [], Q: P2[] = [], side: number[] = [], c = (b: Box): P2[] => [[b[0], b[2]], [b[1], b[2]], [b[1], b[3]], [b[0], b[3]]], a = c(o), b = c(q)
    for (let s = 0; s < 4; s++) for (let i = 0; i < n; i++) { const t = i / n, e = (s + 1) % 4; P.push([a[s][0] + (a[e][0] - a[s][0]) * t, a[s][1] + (a[e][1] - a[s][1]) * t]); Q.push([b[s][0] + (b[e][0] - b[s][0]) * t, b[s][1] + (b[e][1] - b[s][1]) * t]); side.push(s) }
    const E = P.map((p, i): P2 => { const t = side[i] === 0 && sill ? 0.03 : 0.08 + 0.5 * r(), m = Math.hypot(Q[i][0] - p[0], Q[i][1] - p[1]) || 1, s = Math.min(1, (t * 0.75) / m); return [p[0] + (Q[i][0] - p[0]) * s, p[1] + (Q[i][1] - p[1]) * s] })
    const F = E.map((p, i) => { const d = side[i] === 0 && sill ? 0.5 : 0.25 + 0.55 * r(), s = 0.45; return { p: [p[0] + (Q[i][0] - p[0]) * s, p[1] + (Q[i][1] - p[1]) * s] as P2, d } })
    for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length, W = (p: P2, d: number) => f.at(p[0], p[1], -d)
      k.quad(C, W(P[i], 0), W(P[j], 0), W(E[j], 0), W(E[i], 0)); k.quad(C, W(E[i], 0), W(E[j], 0), W(F[j].p, F[j].d), W(F[i].p, F[i].d)); k.quad(C, W(F[i].p, F[i].d), W(F[j].p, F[j].d), W(Q[j], depth), W(Q[i], depth)) }
    f.rect(G, q[0], q[1], q[2], q[3], -depth)
  }
  /** Steel glazing bars before the glass at depth -d. */
  const glazing = (f: Face, q: Box, d: number, us: number[], zs: number[]) => { const e = -d + 0.1, w = 0.05
    f.block(M, q[0], q[0] + 0.09, q[2], q[3], e, -d, 'btul'); f.block(M, q[1] - 0.09, q[1], q[2], q[3], e, -d, 'btur'); f.block(M, q[0] + 0.09, q[1] - 0.09, q[3] - 0.1, q[3], e, -d, 'btlr'); f.block(M, q[0] + 0.09, q[1] - 0.09, q[2], q[2] + 0.1, e, -d, 'bulr')
    for (const z of zs) f.block(M, q[0] + 0.09, q[1] - 0.09, z - 0.1, z + 0.1, e, -d, 'blr'); for (const u of us) { let z = q[2] + 0.1; for (const t of [...zs, q[3]]) { f.block(M, u - w, u + w, z, t - 0.1, e - 0.02, -d, 'btu'); z = t + 0.1 } } }
  /** The mouth of a vent pipe: a ring and the dark inside. */
  const pipe = (f: Face, u: number, z: number, r0: number, d = 0) => { const n = detail ? 12 : 6, p = (i: number, r: number, e: number) => { const a = (i / n) * 2 * Math.PI; return f.at(u + r * Math.cos(a), z + r * Math.sin(a), e) }, r1 = r0 + 0.07
    for (let i = 0; i < n; i++) { k.quad(C, p(i, r0, d + 0.13), p(i, r1, d + 0.13), p(i + 1, r1, d + 0.13), p(i + 1, r0, d + 0.13)); k.quad(C, p(i, r1, d), p(i + 1, r1, d), p(i + 1, r1, d + 0.13), p(i, r1, d + 0.13)); if (detail) k.quad(D, p(i + 1, r0, d + 0.06), p(i, r0, d + 0.06), p(i, r0, d + 0.13), p(i + 1, r0, d + 0.13)) }
    k.poly(D, Array.from({ length: n }, (_, i) => p(i, r0, d + 0.06))) }
  const vent = (f: Face, u: number, z: number, r0: number): Box => { if (detail || r0 > 0.2) pipe(f, u, z, r0); return [u - r0 - 0.12, u + r0 + 0.12, z - r0 - 0.12, z + r0 + 0.12] }

  // ---------------------------------------------------------------- the block
  const J = [11.85, 9.62, 5.95, 2.6]
  const front = k.face([X0, Y0], [X1, Y0]), south = k.face([X1, Y0], [X1, Y1]), back = k.face([X1, Y1], [X0, Y1]), north = k.face([X0, Y1], [X0, Y0])
  const cut = (b: Box): Hole => ({ u0: b[0], u1: b[1], z0: b[2], z1: b[3], depth: 0.001, back: null })
  const wall = (f: Face, hs: Box[], more: Hole[] = []) => f.wall(C, 0, f.L, 0, TOP, [...hs.map(cut), ...more])
  /** An exhibition banner: pale ground, a dark field for the picture, its large words [text, from, to, foot, height, colour]. */
  const banner = (f: Face, u0: number, u1: number, z0: number, z1: number, words: [string, number, number, number, number, string][], pic: Box): Box => {
    f.block(M, u0, u1, z0, z1, 0.12, 0, 'b'); f.block(D, pic[0], pic[1], pic[2], pic[3], 0.19, 0.12, 'b')
    for (const [t, a, b, z, h, m] of words) if (detail) word(f, m, t, a, b, z, h); else f.block(m, a, b, z, z + h, 0.19, 0.12, 'b')
    return [u0 - 0.1, u1 + 0.1, z0 - 0.1, z1 + 0.1] }
  /** Bold sans-serif letters across a banner, spread from u0 to u1. */
  const word = (f: Face, m: string, text: string, u0: number, u1: number, z: number, cap: number) => { const ws = [...text].map((c) => GLYPHS[c][0]), sum = ws.reduce((a, b) => a + b, 0) + 0.16 * (text.length - 1), s = (u1 - u0) / sum; let u = u0
    ;[...text].forEach((c, i) => { const p = new Pen(); for (const l of GLYPHS[c][1]) { p.moveTo(l[0]); for (const q of l.slice(1)) p.lineTo(q) } const a = u; strokes(k.part(m), p.paths, { width: 0.17, depth: 0.07, place: (x, v, d) => f.at(a + x * s, z + v * cap, 0.12 + d) as V3 }); u += (ws[i] + 0.16) * s }) }

  { // the entrance front
    const o: Box = [9.3, 12.95, 6.7, 9.5], keep: Box[] = [o, [AX0 - X0 - 0.05, AX1 - X0 + 0.05, 0, AT + 0.45]]
    wall(front, [o]); breach(front, o, [9.75, 12.5, 7.05, 8.75], 1.7, 11, detail ? 5 : 2, true); if (detail) glazing(front, [9.75, 12.5, 7.05, 8.75], 1.7, [10.2, 12.05], [])
    for (const [u, z] of [[7.3, 10.13], [11.7, 10.15], [12.56, 10.16], [7.3, 7.55], [14.86, 7.62]]) keep.push(vent(front, u, z, 0.15))
    keep.push(banner(front, 18.2, 20.65, 5, 8.74, [['FLAKHELFER', 18.34, 20.5, 8.02, 0.36, R], ['Flandernbunker', 18.36, 20.49, 5.42, 0.34, R]], [18.32, 20.53, 5.92, 7.55]))
    weather(front, [['dark', 0.12, 21.48, 12.64, 10.75], ['pale', 0.12, 9.2, 9.54, 8.12], ['pale', 13.05, 18, 9.54, 8.12], ['pale', 17, 21.48, 4.8, 3.4]], keep, 31); boards(front, 0, front.L, 1.26, TOP - 0.15, keep, J)
  }
  { // the south side: two tall glazed breaches, the embrasures of the old ventilation between them
    const a: Box = [3.05, 6.3, 1.25, 9.75], b: Box = [14.5, 17.6, 1.25, 9.75], qa: Box = [3.7, 5.95, 1.62, 8.9], qb: Box = [14.9, 17.1, 1.62, 8.9], keep: Box[] = [a, b], sq: Hole[] = []
    const em = (u0: number, u1: number, z0: number, z1: number, tube: number) => { sq.push({ u0, u1, z0, z1, depth: 0.5, back: D, reveal: D, cut: true }); keep.push([u0 - 0.06, u1 + 0.06, z0 - 0.06, z1 + 0.06]); if (tube && (detail || tube > 0.2)) pipe(south, (u0 + u1) / 2 - 0.04, (z0 + z1) / 2, tube, -0.5) }
    for (const u of [8.3, 11.87]) { em(u, u + 0.62, 9.68, 10.42, 0.13); em(u, u + 0.62, 7.15, 8.06, 0.13) }
    em(6.52, 7.3, 4.65, 5.65, 0.24); em(8.18, 9.07, 4.62, 5.65, 0.24); em(9.96, 10.85, 4.6, 5.65, 0); em(11.8, 12.7, 4.6, 5.63, 0); em(13.62, 14.38, 4.62, 5.6, 0)
    wall(south, [a, b], sq); for (const [o, q, s] of [[a, qa, 41], [b, qb, 46]] as [Box, Box, number][]) { breach(south, o, q, 1.9, s, detail ? 9 : 3, true); if (detail) glazing(south, q, 1.9, [q[0] + (o === a ? 0.45 : 0.5), q[1] - 0.5], [4.3, 6.6]); else for (const z of [4.3, 6.6]) south.block(M, q[0], q[1], z - 0.12, z + 0.12, -1.8, -1.9, 'blr') }
    keep.push([0, 1, 6.6, 10.6]); weather(south, [['dark', 0.12, 20.78, 12.64, 12.05], ['pale', 1.1, 17.6, 11.77, 10.75], ['dark', 17.75, 20.78, 11.77, 5], ['pale', 6.42, 14.4, 9.54, 8.4], ['pale', 6.42, 14.4, 4.5, 3]], keep, 57); boards(south, 0, south.L, 1.26, TOP - 0.15, keep, J)
    // the stainless flue at the front corner
    const cx = X1 + 0.42, cy = Y0 + 0.45, n = detail ? 14 : 6, ring = (z: number, r = 0.27): V3[] => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) / n) * 2 * Math.PI, q = detail && i % 2 ? r - 0.035 : r; return [cx + q * Math.cos(t), cy + q * Math.sin(t), z] })
    k.loft(M, [ring(6.9), ring(10.35)], true, true); for (const z of [7.3, 9.9]) k.box(M, X1 - 0.02, X1 + 0.3, cy - 0.06, cy + 0.06, z, z + 0.1, 'lr')
  }
  { // the back
    const o: Box = [9.2, 12.75, 7.3, 9.85], q: Box = [9.6, 12.35, 7.55, 9.3], keep: Box[] = [o, [X1 - AX1 - 0.05, X1 - AX0 + 0.05, 0, AT + 0.45]]
    wall(back, [o]); breach(back, o, q, 1.4, 71, detail ? 5 : 2, true); if (detail) glazing(back, q, 1.4, [10.5, 11.45], [])
    for (const [u, z, r0] of [[7.05, 10.35, 0.13], [10.12, 10.35, 0.13], [7.15, 7.85, 0.13], [2.75, 4.95, 0.13], [14.4, 10.32, 0.24], [17.7, 10.3, 0.24]]) keep.push(vent(back, u, z, r0))
    keep.push(banner(back, 18.65, 21.15, 4.65, 8.12, [['Flandernbunker', 18.8, 21, 7.72, 0.3, D], ['BOMBEN', 19.02, 20.36, 7.3, 0.3, R], ['TRAUMATA', 19.3, 21, 6.86, 0.3, D]], [18.95, 20.85, 5.3, 6.7]))
    weather(back, [['dark', 0.12, 21.48, 12.64, 10.95], ['pale', 0.12, 9.2, 9.54, 8.3], ['pale', 12.95, 18.4, 9.54, 8.12]], keep, 83); boards(back, 0, back.L, 1.26, TOP - 0.15, keep, J)
  }
  { // the north side, hidden by trees: the two mapped openings only
    const a: Box = [3.05, 6.15, 1.25, 9.75], b: Box = [14.6, 17.85, 1.25, 9.75], keep: Box[] = [a, b]
    wall(north, [a, b]); for (const [o, s] of [[a, 91], [b, 95]] as [Box, number][]) { const q: Box = [o[0] + 0.45, o[1] - 0.45, 1.62, 8.9]; breach(north, o, q, 1.9, s, detail ? 9 : 3, true); if (detail) glazing(north, q, 1.9, [(q[0] + q[1]) / 2], [4.3, 6.6]); else for (const z of [4.3, 6.6]) north.block(M, q[0], q[1], z - 0.12, z + 0.12, -1.8, -1.9, 'blr') }
        boards(north, 0, north.L, 1.26, TOP - 0.15, keep, J)
  }

  // ---------------------------------------------------------------- the roof
  k.quad(L, [X0, Y0, TOP], [X1, Y0, TOP], [X1, Y1, TOP], [X0, Y1, TOP])
  for (const f of [front, south, back, north]) f.block(M, -0.1, f.L + 0.1, TOP - 0.14, TOP + 0.13, 0.1, -0.22, 'lrb'), f.rect(M, 0, 0.001, TOP, TOP + 0.001, -0.3), k.quad(M, f.at(f.L - 0.22, TOP, -0.22), f.at(0.22, TOP, -0.22), f.at(0.22, TOP + 0.13, -0.22), f.at(f.L - 0.22, TOP + 0.13, -0.22))
  { // the mushroom of the ventilator
    const x = -5.6, y = -5.8, sq = (h: number, z: number): V3[] => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]]
    k.loft(C, [sq(1, TOP), sq(1, 13.95)], false); if (detail) k.loft(M, [sq(1.1, TOP), sq(1.02, 13)], false)
    k.poly(C, sq(1.5, 13.9).reverse()); k.loft(C, [sq(1.5, 13.9), sq(1.5, 14.9), sq(1.32, 15.15)])
    const fs = [k.face([x - 1.5, y - 1.5], [x + 1.5, y - 1.5]), k.face([x + 1.5, y - 1.5], [x + 1.5, y + 1.5]), k.face([x + 1.5, y + 1.5], [x - 1.5, y + 1.5]), k.face([x - 1.5, y + 1.5], [x - 1.5, y - 1.5])]
    fs.forEach((f, i) => { const r = rng(130 + i); skin(f, D, [[0.15, 0.3], [0.7, 0.6], [1.3, 0.4], [2, 0.75], [2.6, 0.45], [2.85, 0.3]].map(([u, h]) => ({ u, t: 14.85, b: 14.85 - h * (0.7 + 0.5 * r()) }))) })
    if (detail) { const g = k.face([x - 1, y - 1], [x + 1, y - 1]); g.block(D, 0.8, 1.2, 13.4, 13.75, 0.07, 0, 'b'); for (const [a, b] of [[x + 1.75, y - 0.4], [x - 0.6, y + 1.8]]) k.lathe(M, a, b, [[0.045, TOP], [0.045, 17.4]], 5) }
  }
  { // the glazed cabin over the stairs, and the skylight
    const x0 = -1.8, x1 = 0.8, y0 = 0.25, y1 = 3.4, z1 = 14.55, sides = [k.face([x0, y0], [x1, y0]), k.face([x1, y0], [x1, y1]), k.face([x1, y1], [x0, y1]), k.face([x0, y1], [x0, y0])]
    for (const f of sides) { f.rect(G, 0, f.L, TOP, z1); if (detail) { const n = 3; f.block(M, -0.07, f.L + 0.07, TOP, TOP + 0.22, 0.07, 0, 'b'); f.block(M, -0.07, f.L + 0.07, z1 - 0.12, z1, 0.07, 0, 'bt'); for (let i = 0; i <= n; i++) { const u = (f.L * i) / n; f.block(M, i ? u - 0.05 - (i === n ? 0.02 : 0) : -0.07, i === n ? f.L + 0.07 : u + 0.05, TOP + 0.22, z1 - 0.12, 0.07, 0, 'btu') } } else f.block(M, -0.07, f.L + 0.07, z1 - 0.16, z1, 0.07, 0, 'bt') }
    k.quad(M, [x0 - 0.07, y0 - 0.07, z1], [x1 + 0.07, y0 - 0.07, z1], [x1 + 0.07, y1 + 0.07, z1], [x0 - 0.07, y1 + 0.07, z1])
    k.box(M, 0.8, 3.2, -4.6, -1.7, TOP, TOP + 0.28, 'ut'); const e = 0.13, z = TOP + 0.28; k.quad(G, [0.8 + e, -4.6 + e, z - 0.03], [3.2 - e, -4.6 + e, z - 0.03], [3.2 - e, -1.7 - e, z - 0.03], [0.8 + e, -1.7 - e, z - 0.03])
    const ring = (a: V3, b: V3, c: V3, d: V3) => k.quad(M, a, b, c, d); ring([0.8, -4.6, z], [3.2, -4.6, z], [3.2 - e, -4.6 + e, z], [0.8 + e, -4.6 + e, z]); ring([3.2, -4.6, z], [3.2, -1.7, z], [3.2 - e, -1.7 - e, z], [3.2 - e, -4.6 + e, z]); ring([3.2, -1.7, z], [0.8, -1.7, z], [0.8 + e, -1.7 - e, z], [3.2 - e, -1.7 - e, z]); ring([0.8, -1.7, z], [0.8, -4.6, z], [0.8 + e, -4.6 + e, z], [0.8 + e, -1.7 - e, z])
    if (detail) { for (const x of [1.6, 2.4]) k.box(M, x - 0.04, x + 0.04, -4.6 + e, -1.7 - e, z - 0.03, z + 0.05, 'ufb')
      // the bomber's propeller lying against its hub
      const f = k.face([-2.6, -4.2], [0.2, -5]), hub: P2 = [1.45, 13.2], n = 10; for (let i = 0; i < 3; i++) { const a = [1.35, 3.35, -0.2][i], len = [1.6, 1.25, 1.35][i], dir: P2 = [Math.cos(a), Math.sin(a)], nor: P2 = [-dir[1], dir[0]], pt = (s: number, w: number): P2 => [hub[0] + dir[0] * s + nor[0] * w, Math.max(TOP - 0.02, hub[1] + dir[1] * s + nor[1] * w)], v: P2[] = [pt(0.1, -0.09), pt(len * 0.55, -0.17), pt(len, -0.05), pt(len, 0.05), pt(len * 0.55, 0.15), pt(0.1, 0.09)]; f.slab(D, v, 0.05, -0.05); k.poly(D, v.map((q) => f.at(q[0], q[1], -0.05)).reverse()) }
      const c = Array.from({ length: n }, (_, i): P2 => [hub[0] + 0.2 * Math.cos((i / n) * 2 * Math.PI), hub[1] + 0.2 * Math.sin((i / n) * 2 * Math.PI)]); f.slab(D, c, 0.14, -0.14); k.poly(D, c.map((q) => f.at(q[0], q[1], -0.14)).reverse()) }
  }

  // ---------------------------------------------------------------- the annexes
  /** A low block before a door, split down the middle by the blast: `le` and `ri` are the broken edges [u, z] from the ground up. */
  const annex = (f: Face, depth: number, le: P2[], ri: P2[], iu: P2, dRec: number, doors: [number, number, boolean][], seed: number, sideL: boolean, sideR: boolean, stains: Stain[]) => {
    const A = f.L, r = rng(seed), rough = (e: P2[]) => { if (!detail) return e; const o: P2[] = []; e.forEach((p, i) => { if (i) { const q = e[i - 1], n = Math.max(1, Math.round((p[1] - q[1]) / 0.55)); for (let j = 1; j < n; j++) o.push([q[0] + ((p[0] - q[0]) * j) / n + (r() - 0.5) * 0.28, q[1] + ((p[1] - q[1]) * j) / n]) } o.push(p) }); return o }, l = rough(le), g = rough(ri)
    const mid = (e: P2[], u: number, s: number) => e.map(([a, z]) => ({ u: a + (u - a) * 0.4 + s * 0.05, z, d: 0.35 + 0.4 * r() })), ml = mid(l, iu[0], 1), mr = mid(g, iu[1], -1)
    const strip = (e: P2[], m: { u: number; z: number; d: number }[], u: number, left: boolean) => { const far = left ? 0 : A; for (let i = 0; i + 1 < e.length; i++) { const [a, z0] = e[i], [b, z1] = e[i + 1]
      const q = (...v: V3[]) => k.poly(C, left ? v : v.reverse())
      q(f.at(far, z0), f.at(a, z0), f.at(b, z1), f.at(far, z1))
      q(f.at(a, z0), f.at(m[i].u, z0, -m[i].d), f.at(m[i + 1].u, z1, -m[i + 1].d), f.at(b, z1)); q(f.at(m[i].u, z0, -m[i].d), f.at(u, z0, -dRec), f.at(u, z1, -dRec), f.at(m[i + 1].u, z1, -m[i + 1].d)) }
      const t = e.length - 1, v = [f.at(far, AT), f.at(e[t][0], AT), f.at(m[t].u, AT, -m[t].d), f.at(u, AT, -dRec), f.at(u, AT, -depth), f.at(far, AT, -depth)]; k.poly(C, left ? v : v.reverse()) }
    strip(l, ml, iu[0], true); strip(g, mr, iu[1], false)
    const s0 = k.face([f.at(0, 0, -depth)[0], f.at(0, 0, -depth)[1]], [f.a[0], f.a[1]]), s1 = k.face([f.b[0], f.b[1]], [f.at(A, 0, -depth)[0], f.at(A, 0, -depth)[1]])
    const door = (u0: number): Hole => ({ u0, u1: u0 + 1.05, z0: 0, z1: 3.1, depth: 0.9, back: D })
    s0.wall(C, 0, depth, 0, AT, sideL ? [door(0.35)] : []); s1.wall(C, 0, depth, 0, AT, sideR ? [door(depth - 1.4)] : [])
    const ks0: Box[] = sideL ? [[0.25, 1.5, 0, 3.2]] : [], ks1: Box[] = sideR ? [[depth - 1.5, depth - 0.25, 0, 3.2]] : []
    // the recess: rough slope above the doors, then the cross wall with two doorways
    const w = k.face([f.at(iu[0], 0, -dRec)[0], f.at(iu[0], 0, -dRec)[1]], [f.at(iu[1], 0, -dRec)[0], f.at(iu[1], 0, -dRec)[1]]), H = 3.35
    w.wall(C, 0, w.L, 0, H, doors.map(([a, b]) => ({ u0: a, u1: b, z0: 0, z1: 3.15, depth: detail ? 1 : 0.6, back: D }))); if (detail) for (const [a, b, shut] of doors) if (shut) { w.block(D, a, b, 0, 3.15, -0.18, -0.3, 'blr'); for (const z of [1.45, 2.3]) w.block(D, a + 0.1, b - 0.1, z, z + 0.1, -0.11, -0.18, 'b') }
    const lip = 0.45, zt = 5.35, n = detail ? 5 : 2, row = (z: number, d: number) => Array.from({ length: n + 1 }, (_, i) => w.at((w.L * i) / n, z + (i && i < n ? (r() - 0.5) * 0.3 : 0), d + (i && i < n ? (r() - 0.5) * 0.3 : 0))), base = Array.from({ length: n + 1 }, (_, i) => w.at((w.L * i) / n, H, 0)), nose = row(H + 0.25, lip), up = row(4.4, 0.15), end = Array.from({ length: n + 1 }, (_, i) => w.at((w.L * i) / n, zt, -0.2)), rows = [base, nose, up, end]
    for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i < n; i++) k.quad(C, rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i])
    k.quad(C, w.at(0, zt, -0.2), w.at(w.L, zt, -0.2), w.at(w.L, zt, dRec - depth), w.at(0, zt, dRec - depth))
    for (const [u, left] of [[iu[0], true], [iu[1], false]] as [number, boolean][]) { const v = [f.at(u, zt - 0.6, -dRec), f.at(u, zt - 0.6, -depth), f.at(u, AT, -depth), f.at(u, AT, -dRec)]; k.poly(C, left ? v : v.reverse()) }
    const uL = Math.min(...l.map((p) => p[0])) - 0.1, uR = Math.max(...g.map((p) => p[0])) + 0.1, jn = [5.3, 2.6]
    const lowL = Math.min(...l.filter((p) => p[1] < 4.3).map((p) => p[0])) - 0.12, lowR = Math.max(...g.filter((p) => p[1] < 4.3).map((p) => p[0])) + 0.12
    for (const [n, [kind, u0, u1, z, foot]] of stains.entries()) { // a band under the roof edge, its inner end cut along the broken edge of the recess
      const left = u1 < A / 2, line = (left ? l : g).filter((p) => p[1] > 4).map((p): P2 => [p[0] + (left ? -0.2 : 0.2), p[1]]).sort((a, b) => a[0] - b[0])
      const cap = (u: number) => { if (left ? u <= line[0][0] : u >= line[line.length - 1][0]) return z; for (let i = 0; i + 1 < line.length; i++) { const [a, b] = [line[i], line[i + 1]]; if (u >= a[0] && u <= b[0]) return Math.min(z, a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0])) } return 0 }
      const q = rng(seed + 50 + n), us = [...line.map((p) => p[0]), ...Array.from({ length: detail ? 5 : 3 }, (_, i, c = detail ? 4 : 2) => u0 + ((u1 - u0) * i) / c)].sort((a, b) => a - b).filter((u, i, v) => u >= u0 && u <= u1 && (!i || u - v[i - 1] > 0.12))
      skin(f, kind === 'dark' ? D : L, us.map((u): Edge => ({ u, t: cap(u), b: foot + (line.some((p) => p[0] === u) ? 0 : (q() * 2 - 1) * 0.12) })).filter((e) => e.t - e.b > 0.12)) }
    weather(s0, [['dark', 0.12, depth - 0.12, 5.7, 4.6]], ks0, seed + 5); weather(s1, [['dark', 0.12, depth - 0.12, 5.7, 4.6]], ks1, seed + 6)
    boards(f, 0, uL, 1.68, AT - 0.05, [], jn); boards(f, uR, A, 1.68, AT - 0.05, [], jn); boards(s0, 0, depth, 1.68, AT - 0.05, ks0, jn); boards(s1, 0, depth, 1.68, AT - 0.05, ks1, jn)
  }
  const fa = k.face([AX0, AF], [AX1, AF]), ba = k.face([AX1, AB], [AX0, AB])
  annex(fa, Y0 - AF, [[5, 0], [5.05, 2.6], [5, 4.1], [4.35, 5.3], [4.2, AT]], [[7.15, 0], [7.1, 2.6], [7, 4.4], [7.35, 5.2], [7.85, AT]], [5.05, 7.05], 2.3, [[0.1, 0.92, false], [1.2, 1.95, false]], 201, true, true, [
    ['pale', 0.12, 4.9, 5.2, 3.9], ['dark', 7, 11.78, 5.7, 4.1]])
  annex(ba, AB - Y1, [[5.35, 0], [5.3, 2.4], [5.5, 4], [4.9, 5.2], [3.5, AT]], [[7.35, 0], [7.35, 2.6], [7.3, 4.6], [7.5, 5.3], [8.6, AT]], [5.4, 7.3], 2.4, [[0.05, 0.9, true], [1.2, 1.85, false]], 231, true, false, [
    ['dark', 0.12, 4.9, 5.7, 4.5], ['dark', 7, 11.78, 5.7, 4.5]])
  { // the glass canopy over the entrance, resting on the broken tops
    const a = fa.a, u0 = 4.0, u1 = 7.95, z0 = 5.92, z1 = 6.35, P = (u: number, t: number, e: number): V3 => [a[0] + u, AF - 0.3 + (Y0 + 0.05 - AF + 0.3) * t, z0 + (z1 - z0) * t + e]
    k.quad(M, P(u0, 0, 0.08), P(u1, 0, 0.08), P(u1, 1, 0.08), P(u0, 1, 0.08)); k.quad(M, P(u0, 1, 0), P(u1, 1, 0), P(u1, 0, 0), P(u0, 0, 0))
    const n = detail ? 5 : 1; for (let i = 0; i <= n; i++) { const c = u0 + ((u1 - u0) * i) / n, h = 0.06, v = (u: number, e: number) => [P(u, 0, e), P(u, 1, e)] as [V3, V3], [a0, a1] = v(c - h, -0.12), [b0, b1] = v(c + h, -0.12), [c0, c1] = v(c + h, 0.16), [d0, d1] = v(c - h, 0.16)
      k.quad(M, d0, c0, c1, d1); k.quad(M, a1, b1, b0, a0); k.quad(M, b0, b1, c1, c0); k.quad(M, a1, a0, d0, d1); k.quad(M, a0, b0, c0, d0) }
    const e = k.face([a[0] + u0 - 0.06, AF - 0.3], [a[0] + u1 + 0.06, AF - 0.3]); e.block(M, 0, e.L, z0 - 0.16, z0 + 0.18, 0.1, 0, '')
  }
  if (detail) { // the railing on the back annex and the steel steps down to it from the window
    const y = AB - 0.5, x0 = AX0 + 0.25, x1 = AX0 + 3.6, z = AT, post = (x: number, yy: number, zz: number) => k.box(M, x - 0.03, x + 0.03, yy - 0.03, yy + 0.03, zz, zz + 1.05, 'u'), bar = (xa: number, xb: number, ya: number, yb: number, zz: number) => k.box(M, xa, xb, ya, yb, zz, zz + 0.05)
    for (let i = 0; i <= 3; i++) post(x0 + ((x1 - x0) * i) / 3, y, z); for (const h of [0.5, 1.0]) { bar(x0 - 0.03, x1 + 0.03, y - 0.025, y + 0.025, z + h); bar(x0 - 0.025, x0 + 0.025, Y1, y - 0.025, z + h) } post(x0, Y1 + 1.5, z)
    const lx0 = -1.3, lx1 = 0.2, lz = 7.06; k.box(M, lx0, lx1, Y1 - 0.02, Y1 + 1.15, lz - 0.14, lz); for (const x of [lx0 + 0.05, lx1 - 0.05]) { k.box(M, x - 0.05, x + 0.05, Y1 + 1, Y1 + 1.1, 5.3, lz - 0.14, 'tu'); post(x, Y1 + 1.05, lz) } for (const h of [0.5, 1.0]) { bar(lx0, lx1 + 0.02, Y1 + 1.03, Y1 + 1.08, lz + h); bar(lx1 - 0.075, lx1 - 0.025, Y1, Y1 + 1.03, lz + h) }
    for (let i = 0; i < 5; i++) k.box(M, lx0 - 0.28 * (i + 1), lx0 - 0.28 * i + 0.03, Y1 + 0.2, Y1 + 1.05, lz - 0.2 * (i + 1) - 0.05, lz - 0.2 * (i + 1)); for (const yy of [Y1 + 0.15, Y1 + 1.05]) { const p = (x: number, zz: number, d: number): V3 => [x, yy + d, zz], v: [number, number][] = [[lx0 - 1.72, AT - 0.02], [lx0 - 1.45, AT - 0.02], [lx0, lz - 0.16], [lx0, lz]]; k.poly(M, v.map(([x, zz]) => p(x, zz, 0))); k.poly(M, v.map(([x, zz]) => p(x, zz, 0.05)).reverse()); v.forEach(([x, zz], i) => { const [b, c] = v[(i + 1) % 4]; k.quad(M, p(x, zz, 0.05), p(b, c, 0.05), p(b, c, 0), p(x, zz, 0)) }) }
    k.box(M, 8.3, 8.38, Y0 + 0.2, Y0 + 0.28, TOP, 13.5, 'u'); k.box(M, 8.24, 8.44, Y0 - 0.15, Y0 + 0.3, 13.5, 13.6)
  }
  return k
}

/** The banner's bold letters as centre lines, cap height 1: width, strokes. */
const O: P2[] = [[0.08, 0.3], [0.08, 0.7], [0.18, 0.88], [0.34, 0.92], [0.5, 0.88], [0.58, 0.7], [0.58, 0.3], [0.5, 0.12], [0.34, 0.08], [0.18, 0.12], [0.08, 0.3]]
const bowl: P2[] = [[0.08, 0.34], [0.12, 0.52], [0.26, 0.58], [0.4, 0.52], [0.42, 0.34], [0.4, 0.14], [0.26, 0.08], [0.12, 0.14], [0.08, 0.34]]
const arch: P2[] = [[0.08, 0.42], [0.2, 0.57], [0.36, 0.56], [0.42, 0.42], [0.42, 0]]
const GLYPHS: Record<string, [number, P2[][]]> = {
  F: [0.52, [[[0.52, 0.92], [0.08, 0.92], [0.08, 0]], [[0.16, 0.5], [0.46, 0.5]]]],
  L: [0.5, [[[0.08, 1], [0.08, 0.08], [0.5, 0.08]]]],
  A: [0.66, [[[0.06, 0], [0.33, 0.95], [0.6, 0]], [[0.17, 0.3], [0.49, 0.3]]]],
  K: [0.6, [[[0.08, 0], [0.08, 1]], [[0.56, 1], [0.14, 0.46]], [[0.26, 0.6], [0.58, 0]]]],
  H: [0.62, [[[0.08, 0], [0.08, 1]], [[0.54, 0], [0.54, 1]], [[0.16, 0.5], [0.46, 0.5]]]],
  E: [0.52, [[[0.52, 0.92], [0.08, 0.92], [0.08, 0.08], [0.52, 0.08]], [[0.16, 0.5], [0.46, 0.5]]]],
  R: [0.6, [[[0.08, 0], [0.08, 0.92], [0.38, 0.92], [0.5, 0.82], [0.5, 0.58], [0.38, 0.48], [0.16, 0.48]], [[0.34, 0.42], [0.54, 0]]]],
  B: [0.6, [[[0.08, 0.08], [0.08, 0.92], [0.36, 0.92], [0.47, 0.82], [0.47, 0.64], [0.36, 0.54], [0.16, 0.54]], [[0.36, 0.46], [0.52, 0.38], [0.52, 0.18], [0.4, 0.08], [0.16, 0.08]]]],
  O: [0.66, [O]],
  M: [0.78, [[[0.08, 0], [0.08, 0.95], [0.39, 0.3], [0.7, 0.95], [0.7, 0]]]],
  T: [0.56, [[[0, 0.92], [0.56, 0.92]], [[0.28, 0.84], [0.28, 0]]]],
  U: [0.62, [[[0.08, 1], [0.08, 0.26], [0.18, 0.1], [0.31, 0.07], [0.44, 0.1], [0.54, 0.26], [0.54, 1]]]],
  N: [0.64, [[[0.08, 0], [0.08, 0.95], [0.56, 0.05], [0.56, 1]]]],
  l: [0.16, [[[0.08, 0], [0.08, 1]]]],
  a: [0.5, [bowl, [[0.42, 0.62], [0.42, 0]]]],
  n: [0.5, [[[0.08, 0], [0.08, 0.64]], arch]],
  d: [0.5, [bowl, [[0.42, 1], [0.42, 0]]]],
  e: [0.5, [[[0.12, 0.32], [0.42, 0.32], [0.4, 0.5], [0.26, 0.58], [0.12, 0.5], [0.08, 0.34], [0.12, 0.14], [0.26, 0.08], [0.42, 0.14]]]],
  r: [0.34, [[[0.08, 0], [0.08, 0.64]], [[0.08, 0.42], [0.18, 0.55], [0.34, 0.57]]]],
  b: [0.5, [bowl, [[0.08, 1], [0.08, 0]]]],
  u: [0.5, [[[0.08, 0.64], [0.08, 0.22], [0.14, 0.08], [0.3, 0.08], [0.42, 0.24]], [[0.42, 0.64], [0.42, 0]]]],
  k: [0.46, [[[0.08, 0], [0.08, 1]], [[0.42, 0.64], [0.14, 0.32]], [[0.22, 0.42], [0.44, 0]]]],
}

if (import.meta.main) {
  write('kiel-flandernbunker', 'Flandernbunker', build(false), MATS, 6500, 244900)
  write('kiel-flandernbunker', 'Flandernbunker', build(true), MATS, 39900, 1490000)
}
