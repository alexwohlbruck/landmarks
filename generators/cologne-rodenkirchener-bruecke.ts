/**
 * Rodenkirchener Brücke, Köln (1938-41, Fritz Leonhardt and Paul Bonatz; rebuilt 1952-54, doubled 1990-94) - procedural,
 * CC0-1.0, no textures.   bun generators/cologne-rodenkirchener-bruecke.ts   (FAST=1 skips the search for open backs)
 *
 * Motorway suspension bridge: three cable planes on two portals of three legs each, paired hangers, three stiffening
 * girders on cross girders, two river piers and the stone anchorages with terraces, outer stairs, blind niches and
 * eagles. Writes the low model and models/cologne-rodenkirchener-bruecke.detail.glb. Helpers come from cologne-severinsbruecke.ts.
 *
 * Frame: x along the bridge (toward Poll, north-east), y across (downstream, north-west), z up, metres. Anchor 6.990526238,
 * 50.899674602, bearing -53.77286 (OSM outline). z = 0 is the drawn Rhine (41.76 m a.s.l.); piers, anchorages and stairs
 * run straight down to it.
 * Roadway for the map, middle of each carriageway: 18.3-18.4 at mid-bridge, 17.4 at the portals, 16.8 at the abutments, 16.3
 *   where the anchorages end (ROAD). The model draws the bed 0.3 m below it, median and footways, no road surface.
 *
 * Published (de.wikipedia.org/wiki/Rodenkirchener_Brücke): 567 m, spans 94.5 / 378 / 94.5 m, 52.3 m wide, pylons 59.4 m high,
 *   legs at most 3.6 x 4.5 m and 26.4 m apart, cable sag 42 m, hangers every 10.5 m, stiffening girders 3.3 m and cross
 *   girders 1.65 m deep, anchorages clad in Muschelkalk.
 * Measured, Geobasis NRW (dl-de/zero-2-0), DOM https://www.wcs.nrw.de/geobasis/wcs_nw_dom, bare earth
 *   https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, orthophoto https://www.wms.nrw.de/geobasis/wms_nw_dop: road, cross-fall and footway
 *   heights, cable curve (main and side spans), portal top, terraces, parapets and walls of the anchorages, pier tops.
 *   The DOM shows the southern cable 3 m higher at mid-span; photos show all three alike, which is followed.
 * OSM (ODbL): outline way/375987759, piers way/824218836 and way/824218837, stairs way/375135838 to way/375135842, way/150133077, way/31671380.
 * Photos (Wikimedia Commons):
 *   Cologne Germany Rodenkirchener-Brücke-01 (CEphoto, Uwe Aranas, CC BY-SA 3.0): whole bridge from upstream
 *   Cologne Germany Rodenkirchener-Brücke-03 (CEphoto, Uwe Aranas, CC BY-SA 3.0): portal, cables, median, screens
 *   Cologne Germany Rodenkirchener-Brücke-04 (CEphoto, Uwe Aranas, CC BY-SA 3.0): east portal, pier, underside
 *   Cologne Germany Rodenkirchener-Brücke-05 (CEphoto, Uwe Aranas, CC BY-SA 3.0): cap, cable, clamps, paired hangers
 *   Cologne Germany Rodenkirchener-Brücke-06 (CEphoto, Uwe Aranas, CC BY-SA 3.0): eagle and blind niche
 *   Cologne Germany Rodenkirchener-Brücke-07 (CEphoto, Uwe Aranas, CC BY-SA 3.0): second eagle and niche
 *   Rodenkirchener-bruecke-panorama (A.Savin, CC BY-SA 3.0): whole bridge from downstream
 *   Rodenkirchener Brücke Luftaufnahme (thinking pixels mediendesign - André M., CC BY-SA 4.0): from above, south-west
 *   2020-04-12-Rodenkirchener Autobahnbrücke-0350 (Superbass, CC BY-SA 4.0): from above, east
 *   Rodenkirchen Bridge-1 (Rvw, CC BY 2.0): leg, beam and girder close up
 *   Ballonfahrt über Köln - Rodenkirchener Autobahnbrücke - A4-RS-4188 (Raimond Spekking, CC BY-SA 3.0): from above
 *   Rodenkirchener Autobahnbrücke - denkmalgeschützte Treppenanlage-1446 (Raimond Spekking, CC BY-SA 4.0): niche
 *   Rodenkirchener Autobahnbrücke - denkmalgeschützte Treppenanlage-1448 (Raimond Spekking, CC BY-SA 4.0): landing and upper flight
 *   Rodenkirchener Autobahnbrücke - denkmalgeschützte Treppenanlage-1449 (Raimond Spekking, CC BY-SA 4.0): upper flight
 *   Rodenkirchener Autobahnbrücke - denkmalgeschützte Treppenanlage-1450 (Raimond Spekking, CC BY-SA 4.0): lower flight and wall
 *   On Cologne Rodenkirchen Bridge (Leonhard Lenz, CC BY-SA 4.0): footway and screen, unlit at dusk
 *
 * Estimated: portal beam 4.7 m deep, caps, plates on the legs, spacing of cross girders (5.25 m) and stringers, height of the
 *   noise screens (2 m), stone courses, cable shoes, bearings and
 *   the pillars that carry them. The upper stairs start 2.6 m early so that the map's coarser terrain stays below them.
 * Doubt: photos show two different eagle niches without saying on which walls. All four stair landings have one here.
 * Simplified: hangers and cables are a little thicker than real, cable bundles are smooth, screens are open above
 *   their foot because glass cannot be drawn, the lower stairs have a quarter of their steps.
 * Left out: gantries and road signs, hanger yokes, inspection rails, trees, car parks on the banks.
 * Night: no floodlight and no street lamps, as on the photo at dusk and in OSM (lit=no).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { face, piecewise, stations } from './bridge-kit'
import { closeUp, roomFor } from './close-backs'
import { bar, box, grow, layer, post, railing, rect, slim, solid, sweep, walk, type Layer, type P2, type St } from './cologne-severinsbruecke'

// ---- Heights and lines, metres above the drawn Rhine (41.76 m a.s.l.) -----------------
/** Mean height of the two carriageways' axes. The northern one lies 7 cm lower, the southern 7 cm higher; both fall to the south. */
const ROAD = piecewise([[-355, 16.24], [-330, 16.41], [-300, 16.62], [-284, 16.78], [-240, 17.03], [-200, 17.37], [-150, 17.74], [-100, 18.1], [-50, 18.33], [0, 18.36],
  [50, 18.3], [100, 18.06], [150, 17.73], [200, 17.42], [240, 17.08], [284, 16.82], [300, 16.7], [330, 16.47], [355, 16.3]])
const EDGE = 26.9, W0 = -284.3, E0 = 284.7, T = 189, PLANES = [26.45, 0, -26.45]
const st = (x: number): St => ({ n: [x, EDGE], s: [x, -EDGE], zn: ROAD(x), zs: ROAD(x) })
const north = (y: number) => -0.07 + 0.0236 * (y - 11), south = (y: number) => 0.07 + 0.026 * (y + 11)
const FOOT = { 1: 0.38, [-1]: 0.02 } as Record<number, number>
/** A section given by y and height above ROAD. */
const Y = (pts: P2[]): P2[] => pts.map(([y, z]) => [EDGE - y, z])
const slab = (L: Part, sts: St[], y0: number, y1: number, z0: number, z1: number) => sweep(L, sts, () => rect(EDGE - y1, EDGE - y0, z0, z1))

/** What runs through from one anchorage to the other: the bed under the map's roads, median, footways, screens. */
function top(L: Layer, all: St[], fine: boolean) {
  const bed = grow(all, 0.07), sts = grow(all, 0.14), walks = grow(all, 0.21)
  sweep(L.deck, bed, () => Y([[21.8, north(21.8) - 0.3], [2.0, north(2) - 0.3], [2.0, -1.0], [21.8, -1.0]]))
  sweep(L.deck, bed, () => Y([[-2.3, south(-2.3) - 0.3], [-21.8, south(-21.8) - 0.3], [-21.8, -1.0], [-2.3, -1.0]]))
  slab(L.concrete, sts, -2.4, 2.1, -0.86, 0.3)
  if (fine) { slab(L.concrete, sts, 1.75, 2.1, 0.2, 0.75); slab(L.concrete, sts, -2.4, -2.05, 0.2, 1.05) }
  for (const s of [1, -1]) {
    const f = FOOT[s], y = (a: number, b: number): P2 => (s > 0 ? [a, b] : [-b, -a])
    slab(L.path, walks, ...y(21.6, 26.3), -0.86, f)
    if (!fine) continue
    // the noise screen between road and footway: posts, a closed foot, a rail on top
    slab(L.steel, sts, ...y(21.72, 21.82), f - 0.05, f + 0.75); slab(L.steel, sts, ...y(21.69, 21.85), f + 1.85, f + 1.97); slab(L.steel, sts, ...y(21.72, 21.82), f + 1.27, f + 1.34)
    for (const [px, py, pz] of walk(sts, () => EDGE - s * 21.77, 3.5)) post(L.steel, px, py, pz + f + 0.7, pz + f + 1.9, 0.08)
  }
}

// ---- The steel deck ---------------------------------------------------------------------------
function deck(L: Layer, fine: boolean) {
  const p = L.steel, sts = (fine ? stations(W0, E0, 26) : [W0, -200, -100, -40, 40, 100, 200, E0]).map(st)
  top(L, sts, fine)
  slab(p, sts, -26.1, 26.1, -1.2, -0.97)
  slab(p, sts, -0.5, 0.5, -3.2, -1.1) // the middle stiffening girder
  for (const s of [1, -1]) {
    const f = FOOT[s], y = (a: number, b: number): P2 => (s > 0 ? [a, b] : [-b, -a])
    slab(p, sts, ...y(25.95, 26.85), f - 3.2, f + 0.12) // outer stiffening girder, 3.3 m deep
    if (!fine) continue
    slab(p, sts, ...y(25.9, 27.08), f - 0.02, f + 0.2); slab(p, sts, ...y(25.8, 27.02), f - 3.28, f - 3.14)
    railing(L, sts, s > 0 ? 0 : 1, f + 0.12)
    for (let i = -26; i <= 26; i++) { const x = i * 10.5; if (Math.abs(Math.abs(x) - T) > 3) box(p, x - 0.08, x + 0.08, Math.min(s * 26.7, s * 27.0), Math.max(s * 26.7, s * 27.0), ROAD(x) + f - 3.2, ROAD(x) + f) }
  }
  if (!fine) { for (const x of stations(W0 + 15, E0 - 15, 31.5)) box(p, x - 0.3, x + 0.3, -26.2, 26.2, ROAD(x) - 2.85, ROAD(x) - 1.1); return }
  for (const x of stations(W0 + 2.6, E0 - 2.6, 5.25)) { // cross girders, ends inside the outer girders, tops against the plate
    const [z0, z1, w] = [ROAD(x) - 2.85, ROAD(x) - 1.1, 26.2]
    face(p, [x - 0.14, -w, z0], [x + 0.14, -w, z0], [x + 0.14, w, z0], [x - 0.14, w, z0], [0, 0, -1])
    for (const d of [-1, 1]) face(p, [x + d * 0.14, -w, z0], [x + d * 0.14, w, z0], [x + d * 0.14, w, z1], [x + d * 0.14, -w, z1], [d, 0, 0])
  }
  for (const y of [4.4, 8.7, 13, 17.4, 21.2]) for (const s of [-1, 1]) slab(p, sts, s * y - 0.11, s * y + 0.11, -1.75, -1.1) // stringers
}

// ---- Portals ------------------------------------------------------------------------------------
const FOOTZ = 4.4, SHOULDER = 62.2
function portal(L: Layer, X: number, fine: boolean) {
  const p = L.steel, hx = 2.25, hy = 1.75
  for (const c of PLANES) {
    const peak = c ? 64.1 : 65.0, g = fine ? 0.13 : 0
    box(p, X - hx + g, X + hx - g, c - hy + g, c + hy - g, FOOTZ - 0.3, SHOULDER)
    if (fine) { // plates standing proud between the grooves of the riveted leg
      for (const s of [-1, 1]) {
        for (const [a, b] of [[-hx, -hx + 0.75], [-hx + 0.95, -0.1], [0.1, hx - 0.95], [hx - 0.75, hx]]) box(p, X + a, X + b, Math.min(c + s * (hy - 0.4), c + s * hy), Math.max(c + s * (hy - 0.4), c + s * hy), FOOTZ, SHOULDER - 0.1)
        for (const [a, b] of [[-hy + 0.4, -0.55], [-0.4, 0.4], [0.55, hy - 0.4]]) box(p, Math.min(X + s * (hx - 0.4), X + s * hx), Math.max(X + s * (hx - 0.4), X + s * hx), c + a, c + b, FOOTZ, SHOULDER - 0.1)
      }
      box(p, X - hx - 0.2, X + hx + 0.2, c - hy - 0.2, c + hy + 0.2, FOOTZ - 0.3, FOOTZ + 0.3)
    }
    // the cap: a low hipped roof over the cable saddle
    const q = (a: number, b: number, z: number): V3[] => [[X - a, c - b, z], [X + a, c - b, z], [X + a, c + b, z], [X - a, c + b, z]]
    solid(p, [q(hx + 0.2, hy + 0.15, SHOULDER - 0.3), q(hx + 0.2, hy + 0.15, SHOULDER + 0.12), q(0.75, 0.42, peak)])
  }
  for (const [a, b] of [[1.6, 24.8], [-24.8, -1.6]]) {
    box(p, X - 0.95, X + 0.95, a, b, 57.2, 61.95)
    if (!fine) continue
    for (const [z0, z1] of [[57.05, 57.3], [61.85, 62.08]]) box(p, X - 1.15, X + 1.15, a, b, z0, z1)
    for (let k = 1; k < 15; k++) for (const s of [-1, 1]) { const y = a + ((b - a) * k) / 15; box(p, Math.min(X + s * 0.9, X + s * 1.08), Math.max(X + s * 0.9, X + s * 1.08), y - 0.06, y + 0.06, 57.2, 61.95) }
    for (const s of [-1, 1]) { bar(p, [X + s * 0.95, a, 63.05], [X + s * 0.95, b, 63.05], 0.1, 0.1); bar(p, [X + s * 0.95, a, 62.55], [X + s * 0.95, b, 62.55], 0.07, 0.07); for (let k = 0; k <= 8; k++) post(p, X + s * 0.95, a + 0.3 + ((b - a - 0.6) * k) / 8, 62.0, 63.05, 0.06) }
  }
  // the pier: a long island with pointed-round heads (OSM), granite courses
  const half: P2[] = [[6.15, 30.5], [5.9, 33], [4.1, 36], [1.2, 37.8]], plan = [...half, ...half.map(([x, y]) => [-x, y] as P2).reverse(), ...half.map(([x, y]) => [-x, -y] as P2), ...half.map(([x, y]) => [x, -y] as P2).reverse()]
  const lv = (g: number, z: number): V3[] => plan.map(([x, y]) => [X + x + Math.sign(x) * g, y + Math.sign(y) * g, z])
  const rings = [lv(0.1, 0)]
  if (fine) for (const z of [1.0, 2.0, 3.0]) rings.push(lv(0.1, z - 0.12), lv(0, z - 0.06), lv(0, z), lv(0.1, z + 0.06))
  solid(L.stone, [...rings, lv(0.1, 3.6), lv(0.22, 3.65), lv(0.22, 4.25), lv(0.08, 4.35)])
  if (fine && X < 0) for (const s of [-1, 1]) { post(p, X + 0.5, s * 36.4, 4.2, 7.0, 0.16); bar(p, [X + 0.5, s * 35.4, 7.0], [X + 0.5, s * 42.4, 7.0], 0.24, 0.28); box(p, X + 0.15, X + 0.85, Math.min(s * 42.3, s * 42.9), Math.max(s * 42.3, s * 42.9), 6.6, 7.4) }
}

// ---- Cables --------------------------------------------------------------------------------------
const HEAD = 63.6, LOW = 21.9, END = 294.5
/** Cable axis: a parabola of 41.7 m sag between the portals, slack side spans down to the anchorages. */
const cable = (x: number) => {
  const a = Math.abs(x); if (a <= T) return LOW + (HEAD - LOW) * (a / T) ** 2
  const t = (a - T) / (END - T); return HEAD + (17.0 - HEAD) * t - 4 * 4.0 * t * (1 - t)
}
function cables(L: Layer, fine: boolean) {
  const p = L.steel, n = fine ? 6 : 4, r = fine ? 0.3 : 0.34, xs: number[] = []
  if (fine) for (let i = -28; i <= 28; i++) xs.push(i * 10.5); else xs.push(-END, -252, -220, -T, -157.5, -126, -94.5, -63, -31.5, 0, 31.5, 63, 94.5, 126, 157.5, T, 220, 252, END)
  if (fine) { xs[0] = -END; xs[xs.length - 1] = END }
  for (const [k, y] of PLANES.entries()) {
    solid(p, xs.map((x) => { // upright rings, stretched so the cable keeps its girth on the slope
      const s = (cable(x + 0.5) - cable(x - 0.5)), f = Math.sqrt(1 + s * s)
      return Array.from({ length: n }, (_, i): V3 => { const g = ((i + 0.5) * 2 * Math.PI) / n; return [x, y + r * Math.cos(g), cable(x) + r * f * Math.sin(g)] })
    }), true)
    const base = (x: number) => ROAD(x) + (k === 0 ? 0.5 : k === 1 ? 0.2 : 0.14)
    for (let i = -26; i <= 26; i++) {
      const x = i * 10.5, z = cable(x)
      if (Math.abs(Math.abs(x) - T) < 3) continue
      if (!fine) { slim(p, [x, y, base(x) - 0.1], [x, y, z], 0.11); continue }
      const s = cable(x + 0.4) - cable(x - 0.4); bar(p, [x - 0.32, y, z - s * 0.4], [x + 0.32, y, z + s * 0.4], 0.78, 0.78) // clamp
      for (const d of [-0.3, 0.3]) post(p, x, y + d, base(x) - 0.1, z, 0.075)
      box(p, x - 0.35, x + 0.35, y - 0.48, y + 0.48, base(x) - 0.2, base(x) + 0.3)
    }
    for (const s of [-1, 1]) { // the shoe each cable dives into
      const z = ROAD(s * 293), x: P2 = s < 0 ? [-297.5, -289] : [289, 297.5], f = k === 0 ? 0.38 : k === 1 ? 0.3 : 0.02
      if (k === 0) box(p, x[0] + 0.5, x[1] - 0.5, 26.35, 29.1, z - 0.2, z + f + 0.42)
      solid(p, [[x[0], 0.55], [(x[0] + x[1]) / 2, 0.55], [x[1], 0.55]].map(([u, w], i) => { const h = s < 0 ? [0.5, 0.95, 1.5][i] : [1.5, 0.95, 0.5][i]; return [[u, y - w, z - 0.2], [u, y + w, z - 0.2], [u, y + w, z + f + h], [u, y - w, z + f + h]] as V3[] }))
    }
  }
}

// ---- Anchorages: stone blocks with terraces, outer stairs and eagles over blind niches ------------
const U0 = 328.4, UL = 14.8, B0 = 284.3, BR = 339, B1 = 347 // BR: where the terrain comes up to the road bed
/** Paving beside the outer wall by distance from mid-bridge: a little above the terrain the map draws. */
const WALK = { [-1]: piecewise([[284, 7.1], [296, 8.0], [308, 9.4], [316, 10.3], [331, 10.45]]), 1: piecewise([[286, 4.3], [290, 4.7], [300, 6.6], [308, 8.4], [313, 9.5], [319, 10.4]]) } as Record<number, (x: number) => number>
function eagle(p: Part, x: number, y: number, z: number, s: number) {
  const q = (w: number, d0: number, d1: number, h: number, dx = 0): V3[] => [[x + dx - w, y + s * d0, h], [x + dx + w, y + s * d0, h], [x + dx + w, y + s * d1, h], [x + dx - w, y + s * d1, h]]
  solid(p, [q(0.42, -0.1, 0.45, z), q(0.46, -0.1, 0.62, z + 0.6)])
  solid(p, [q(0.28, -0.1, 0.4, z + 0.55), q(0.4, -0.1, 0.62, z + 1.5), q(0.17, -0.1, 0.45, z + 2.05), q(0.15, -0.1, 0.42, z + 2.4)])
  for (const e of [-1, 1]) solid(p, [q(0.12, -0.1, 0.25, z + 0.2, e * 0.62), q(0.26, -0.1, 0.42, z + 1.5, e * 0.62), q(0.24, -0.1, 0.36, z + 2.2, e * 0.66)])
}
function anchorage(L: Layer, e: -1 | 1, fine: boolean) {
  const S = L.stone, xs = (fine ? [B0 + 0.1, 300, 315, 330, B1] : [B0 + 0.1, 315, B1]).map((x) => e * x).sort((a, b) => a - b), sts = xs.map(st), x = (a: number, b: number): P2 => (e > 0 ? [a, b] : [-b, -a])
  const mid = [...sts.filter((t) => Math.abs(t.n[0]) < BR), st(e * BR)].sort((a, b) => a.n[0] - b.n[0])
  top(L, mid, fine)
  sweep(S, mid, (t) => Y([[21.9, -t.zn], [-21.9, -t.zn], [-21.9, -0.9], [21.9, -0.9]]))
  const wall: Record<number, number> = e < 0 ? { 1: 33.0, [-1]: 31.3 } : { 1: 30.8, [-1]: 32.5 }
  for (const s of [1, -1]) {
    const f = FOOT[s], w = wall[s], y = (a: number, b: number): P2 => (s > 0 ? [a, b] : [-b, -a]), sl = (p: Part, a: number, b: number, z0: number, z1: number) => slab(p, sts, ...y(a, b), z0, z1), bx = (p: Part, a: number, b: number, c: number, d: number, z0: number, z1: number) => box(p, ...x(a, b), ...y(c, d), z0, z1)
    sweep(S, sts, (t) => { const [a, b] = y(21.4, w - 0.02); return Y([[b, -t.zn], [a, -t.zn], [a, f - 0.14], [b, f - 0.14]]) })
    slab(L.path, grow(sts, -0.12), ...y(26.1, w - 0.4), f - 0.16, f); slab(L.path, [BR - 0.1, B1 - 0.12].map((v) => st(e * v)).sort((p, q) => p.n[0] - q.n[0]), ...y(21.6, 26.2), f - 0.16, f)
    sl(S, w - 0.5, w + 0.12, f - 0.3, f + 1.0); sl(S, w - 0.6, w + 0.34, f - 0.75, f - 0.1) // parapet over its cornice
    bx(S, B0 + 0.12, B0 + 0.62, s > 0 ? 29.3 : 27.6, w - 0.1, ROAD(e * B0) + f - 0.2, ROAD(e * B0) + f + 0.97)
    // stairs along the wall: a stepped ramp, a landing, a steep flight up to the terrace
    const g = WALK[e], a = w + 0.02, b = w + 3.1, topz = ROAD(e * B1) + f
    if (!fine) { solid(L.concrete, [B0 + 2, 319, U0, U0 + UL, 346.6].map((u) => { const [c, d] = y(a, b), z = u > 340 ? topz + 0.02 : u === U0 ? 10.75 : g(u); return [[e * u, c, 0], [e * u, d, 0], [e * u, d, z], [e * u, c, z]] as V3[] })); continue }
    const steps: V3[] = [[B0, B0 + 2, 0]] // from, to, top
    for (let k = 0; k < 24; k++) steps.push([B0 + 2 + (k * 33) / 24, B0 + 2 + ((k + 1) * 33) / 24, g(B0 + 2 + ((k + 0.7) * 33) / 24)])
    steps.push([319.3, U0, 10.45])
    for (let k = 0; k < 22; k++) steps.push([U0 + (k * UL) / 22, k === 21 ? 346.6 : U0 + ((k + 1) * UL) / 22, 10.6 + ((k + 1) * (topz - 10.6)) / 22])
    for (const [u, v, z] of steps.slice(1)) bx(L.concrete, u, v, a, b, 0, z)
    const cheek = [U0 - 0.1, U0 + 1.2, U0 + UL].map((u, i) => { const [c, d] = y(b, b + 0.38), z = i ? 10.9 + ((u - U0 - 1.2) * (topz - 10.4)) / (UL - 1.2) : 10.9; return [[e * u, c, 0], [e * u, d, 0], [e * u, d, z], [e * u, c, z]] as V3[] }); solid(S, cheek)
    const rail = (u: number, z: number): V3 => [e * u, s * (a + 0.12), z]; bar(L.steel, rail(U0 + 0.4, 11.45), rail(U0 + UL, topz + 0.95), 0.08, 0.08)
    for (let k = 0; k < 6; k++) { const u = U0 + ((1.5 + k * 4) * UL) / 22; post(L.steel, e * u, s * (a + 0.12), 10.3 + ((u - U0) * (topz - 10.4)) / UL, 11.45 + ((u - U0 - 0.4) * (topz - 10.5)) / (UL - 0.4), 0.05) }
    // rusticated courses, set 14 cm proud, open round the blind niche on the landing
    const nx = 325.2, nw = 2.15, spring = 14.1, crown = 14.75, H = ROAD(e * nx) + f - 0.7
    for (let z = e < 0 ? 6.8 : 3.9; z < H - 0.3; z += 0.86) {
      const z1 = Math.min(z + 0.8, H - 0.02), u0 = B0 + 0.1
      const stop = steps.find((q) => q[2] > z1 - 0.06) ?? [B1 - 0.3, 0, 99], at = stop[0] + (stop[2] < z1 + 0.06 ? -0.07 : stop[2] < 99 ? 0.15 : 0) // a course ends where the stairs reach it
      if (at < u0 + 1) continue
      if (z1 < 10.5) { bx(S, u0, at, w - 0.1, w + 0.12, z, z1); continue }
      if (z < crown) { bx(S, u0, nx - nw, w - 0.1, w + 0.12, z, z1); bx(S, nx + nw, at, w - 0.1, w + 0.12, z, z1) } else bx(S, u0, at, w - 0.1, w + 0.12, z, z1)
    }
    const arch = 8, zu = (k: number) => spring + (crown - spring) * (1 - ((2 * k) / arch - 1) ** 2)
    const hi = Math.min(H - 0.02, 16.0)
    for (let k = 0; k < arch; k++) { const [u, v] = [nx - nw + (k * 2 * nw) / arch, nx - nw + ((k + 1) * 2 * nw) / arch]
      solid(S, [w - 0.1, w + 0.18].map((d) => [[e * u, s * d, zu(k)], [e * v, s * d, zu(k + 1)], [e * v, s * d, hi], [e * u, s * d, hi]] as V3[])) }
    eagle(S, e * nx, s * (w + 0.18), 14.2, s)
  }
  if (fine) for (let z = e < 0 ? 7.2 : 4.4; z < 12.6; z += 0.86) box(S, ...x(B0 - 0.02, B0 + 0.2), -31, 30.6, z, z + 0.8) // courses on the wall under the deck
  if (fine) for (const y of PLANES) box(L.steel, ...x(B0 - 1.7, B0 + 0.1), y - 0.7, y + 0.7, 13.0, 13.62), box(S, ...x(B0 - 1.9, B0 + 0.3), y - 1.1, y + 1.1, 0, 13.02) // bearings
}

if (import.meta.main) for (const fine of [false, true]) {
  const L = layer()
  deck(L, fine); portal(L, -T, fine); portal(L, T, fine); cables(L, fine); anchorage(L, -1, fine); anchorage(L, 1, fine)
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: L.steel, material: { name: 'bridge-green', color: 0xb7c79a } },
    { part: L.stone, material: { name: 'stone', color: 0xc4b9a2 } },
    { part: L.concrete, material: { name: 'concrete', color: 0xb5b2aa } },
    { part: L.path, material: { name: 'path', color: 0xa9a7a4 } },
    { part: L.deck, material: { name: 'road-bed', color: 0x96918c } },
  ]
  const file = `cologne-rodenkirchener-bruecke${fine ? '.detail' : ''}.glb`, [maxT, maxB] = fine ? [38000, 1460 * 1024] : [6400, 243 * 1024]
  const count = () => list.reduce((n, { part }) => n + part.triangles, 0), own = count(), size = writeGlb('Rodenkirchener Brücke', list).length
  const room = roomFor(own, maxT, size, maxB), added = process.env.FAST ? 0 : closeUp(list, { tris: Math.max(0, Math.min(room.tris, 300)), bytes: Math.max(0, room.bytes) })
  const glb = writeGlb('Rodenkirchener Brücke', list, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at mid-bridge on the water', bearing: -53.77286 })
  console.log(`${file}: ${own} + ${added} triangles, ${(glb.length / 1024).toFixed(0)} KB;`, Object.entries(L).map(([k, v]) => `${k} ${v.triangles}`).join(', '))
  if (count() > (fine ? 40000 : 6500) || glb.length > (fine ? 1536 : 250) * 1024) throw new Error(`${file} is over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
}
