/**
 * Mülheimer Brücke, Köln (1949-51, Leonhardt, Riphahn and others) - procedural, CC0-1.0, no textures.
 * bun generators/cologne-muelheimer-bruecke.ts
 *
 * Road and tram suspension bridge: two cables on two riveted portals, one hanger every tenth metre or so, footways led
 * round the pylon legs, the stone anchor pier, the bridge over the flood plain, the one over the dyke and the eastern
 * abutment with its stairs. Writes the low model and models/cologne-muelheimer-bruecke.detail.glb. Helpers come from
 * cologne-severinsbruecke.ts.
 *
 * Frame: x along the bridge towards Mülheim, y across (downstream), z up, metres. Anchor 6.9955639, 50.9642544 (middle of
 * the main span), bearing 26.07: cables, guard rails and deck edges of the point cloud lie even about that axis from end to end
 * (the OSM outline way/583391135 gives 26.15). z = 0 is the drawn Rhine, 38.2 m a.s.l. Feet run straight down to z = 0.
 *
 * State shown: the bridge is being renewed in halves until about 2028. The model is the finished bridge, without scaffolds
 * or enclosures: fresh green paint as in the photos of 2024 and 2026, both halves of the new dyke bridge.
 *   https://www.stadt-koeln.de/leben-in-koeln/verkehr/bruecken/gesamtinstandsetzung-der-muelheimer-bruecke
 *
 * Roadway heights (map's road, metres above z = 0), the mean of the lanes in catalog/roadways/cologne-muelheimer-bruecke.json,
 *   which agree within 0.1: -470 11.74, -420 12.62, -362 13.78, -310 14.9, -251 16.04, -200 16.8, -150 17.56, -100 18.1,
 *   0 18.52, 100 18.08, 150 17.54, 200 16.77, 240 16.21, 275 15.66. The bed lies 0.3 lower.
 * Published: main span 315 m, 682.8 m long, 27.2 m wide, footways round the pylons, tram bed in the middle, 112 LED
 *   floodlights since 2012 on the pylons and part of the cables (city page above; de.wikipedia.org/wiki/Mülheimer_Brücke).
 * Measured, Geobasis NRW (dl-de/zero-2-0), DOM https://www.wcs.nrw.de/geobasis/wcs_nw_dom, bare earth
 *   https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, orthophoto https://www.wms.nrw.de/geobasis/wms_nw_dop: footway edges,
 *   pylon tops 56.9, cable line (22 at mid-span, straight side spans with 3 m of sag), beam 49.4 to 54.2, masts, stairs.
 *   Point cloud https://www.opengeodata.nrw.de/produkte/geobasis/hm/3dm_l_las/, flown February to April 2022: road, axis, edges,
 *   lamp masts (places along the bridge, tops 11.8 above the road).
 *   The southern half of the dyke bridge was down then; the model gives it the northern half's heights.
 * OSM: outline, pier plans way/1416128950, way/1416128951, way/1416128952, stairs way/26316609, way/888640737, way/321023426.
 * Photos (Wikimedia Commons):
 *   Cologne Germany Mülheimer-Brücke-01.jpg, -02.jpg (CEphoto, Uwe Aranas, CC BY-SA 3.0): whole bridge, hangers counted
 *   Köln Mülheim - Mülheimer Brücke.jpg (Wolfram.eberius, CC BY-SA 4.0, 2026); Mülheimer Brücke Köln 2024.jpg (Nicola, CC BY-SA 4.0)
 *   Mülheimer Brücke Köln mit linksrheinischer Vorlandbrücke - Luftaufnahme-0796.jpg and ... und Zubringer - Luftaufnahme-0803.jpg;
 *   Mülheimer Brücke, linksrheinischer Pylon-7849.jpg; Rechtsrheinische Rampe der Mülheimer Brücke, Köln-7767.jpg (Raimond Spekking, CC BY-SA 4.0)
 *   Mülheimer Brücke, Köln, während Sanierung in nordwestlicher Richtung-7084.jpg (Raimond Spekking, CC BY-SA 4.0): masts, lamp heads
 *   Typisch für die Nachkriegsversion der Mülheimer Brücke in Köln.jpg (Gerd Franke, CC BY-SA 3.0): underside, footway, girder
 *   Mühlheimer Brücke, 5, Mülheim, Köln.jpg (GeorgDerReisende, CC BY-SA 4.0): railing, foot of the leg
 *   Muelheimer-bruecke-pano.jpg (A.Savin, CC BY-SA 3.0): anchor pier, pier in the flood plain
 *
 * Estimated: girder depth 3.1 and its place 9 m from the axis, cross girders and ribs, leg sections below the deck, position of
 *   the pier in the flood plain (from photos, +-3 m), hangers of the side spans at the spacing of the main span.
 * Invented for want of photos: girders and columns of the new dyke bridge (published only as four spans of steel boxes),
 *   the front of the eastern abutment under the deck.
 * Simplified: hexagonal cables without their strands, railings with a post every two metres, courses instead of ashlar, one taper
 *   for the lamp masts, whose tubes really narrow by a few centimetres at a collar. The low
 *   model has four-sided cables, plain railing bands and fewer ribs.
 * Left out: tram wires, signs, rivets, graffiti, the openings in the anchor pier's river side, the lift boxes on the dyke, the
 *   eastern ramp beyond the outline (the map draws it).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { bead, face, piecewise, stations } from './bridge-kit'
import { closeUp, roomFor } from './close-backs'
import { bar, box, layer, post, round, slim, solid, type Layer, type P2 } from './cologne-severinsbruecke'

// ---- Heights and lines, metres above the drawn Rhine (38.2 m a.s.l.) -----------------
/** The roadway's axis. */
const ROAD = piecewise([[-470, 11.74], [-451, 12.05], [-440, 12.25], [-420, 12.62], [-400, 13.01], [-380, 13.41], [-362, 13.78], [-350, 14.05], [-330, 14.48], [-310, 14.9], [-290, 15.32], [-270, 15.73], [-251, 16.04], [-240, 16.22],
  [-200, 16.8], [-165, 17.35], [-150, 17.56], [-100, 18.1], [-50, 18.41], [0, 18.52], [50, 18.39], [100, 18.08], [150, 17.54], [165, 17.32], [200, 16.77], [240, 16.21], [255, 15.99], [275, 15.66]])
const T = 157.25, PLANE = 10.65, PANEL = (2 * T) / 29, J = 243.4, WALK = 0.2
const PIER = [259.5, 251.3, 243.5] // the western anchor pier: ends and the point between them
/** The deck's edges: straight, led round the pylons, over the pointed anchor pier, and fanned out over the dyke. */
const bulge: P2[] = [[-T - 9.9, 13.75], [-T - 4.7, 16.1], [-T + 4.7, 16.1], [-T + 9.9, 13.75], [T - 9.9, 13.75], [T - 4.7, 16.1], [T + 4.7, 16.1], [T + 9.9, 13.75]]
const NORTH = piecewise([[-460.5, 27.7], [-456.3, 25.7], [-450.5, 23.2], [-444.7, 20.9], [-438.8, 19.0], [-433, 17.5], [-422.9, 15.4], [-411, 14.0], [-405, 13.75], ...bulge])
const SOUTH = piecewise([[-460.5, -30.8], [-451, -26.4], [-442, -22.3], [-433.7, -19.4], [-420, -15.6], [-411, -13.9], [-400, -13.75], ...bulge.map(([x, y]): P2 => [x, -y])])
const DIKE = [-460.35, -451, -442, -433.5, -422.9, -411, -403, -385, -366.65], FLOOD = [-361.35, -312, -259.75]
const FAN = [[-5.0, -3.3, -2.05, -1.8, -1.6], [-2.0, -0.3, -0.05, -0.7, -1.5], [4.8, 2.5, 1.6, 1.4, 1.5], [8.1, 5.8, 4.0, 2.7, 1.75]]
  .map((y) => piecewise([...[-460.35, -451, -442, -433.5, -422.9].map((x, i): P2 => [x, y[i]]), [-411, Math.sign(y[4]) * 1.55]]))
const EDGE = (s: number, x: number) => (s > 0 ? NORTH(x) : SOUTH(x))

type F = number | ((x: number) => number)
const at = (f: F, x: number) => (typeof f === 'number' ? f : f(x))
/** A closed band along the bridge: `a` to `b` across, `z0` to `z1` above the road, both ends pushed out by `g`. */
function band(p: Part, xs: number[], a: F, b: F, z0: F, z1: F, g = 0) {
  solid(p, xs.map((x, i) => { const u = i ? (i === xs.length - 1 ? x + g : x) : x - g, r = ROAD(x); return [[u, at(a, x), r + at(z0, x)], [u, at(b, x), r + at(z0, x)], [u, at(b, x), r + at(z1, x)], [u, at(a, x), r + at(z1, x)]] as V3[] }), true)
}
/** The same on side `s`, with offsets measured outward from the bridge's axis or, with `e`, inward from its edge. */
const side = (p: Part, s: number, xs: number[], a: number, b: number, z0: F, z1: F, g = 0, e = false) =>
  e ? band(p, xs, (x) => EDGE(s, x) - s * a, (x) => EDGE(s, x) - s * b, z0, z1, g) : band(p, xs, s * a, s * b, z0, z1, g)

/** An open channel along x-wide `w`: the line a-b is buried in a plate, `d` points out of it; both ends die into other parts. */
function fin(p: Part, a: V3, b: V3, w: number, d: V3, tip = false) {
  const h = w / 2, q = (c: V3, s: number, o: number): V3 => [c[0] + s * h + o * d[0], c[1] + o * d[1], c[2] + o * d[2]]
  face(p, q(a, -1, 1), q(a, 1, 1), q(b, 1, 1), q(b, -1, 1), d)
  if (tip) face(p, q(b, -1, 0), q(b, 1, 0), q(b, 1, 1), q(b, -1, 1), [0, b[1] - a[1], 0]) // an end that shows
  for (const s of [-1, 1]) face(p, q(a, s, 0), q(b, s, 0), q(b, s, 1), q(a, s, 1), [s, 0, 0])
}

/**
 * Roadbeds, tram bed, rails and guard rails over a pier. `xs` starts and ends at the stations of the decks beside it:
 * each layer stops exactly where the same layer of `top` ends there, so no slit opens and no faces share a plane.
 */
function across(L: Layer, xs: number[], fine: boolean, short = 0) {
  band(L.deck, xs, -3.2, 3.2, -0.62, 0.02, -0.08)
  for (const s of [1, -1]) {
    band(L.deck, xs, s * 3.1, s * 10.03, -0.9, -0.3, -0.08)
    if (!fine) continue
    band(L.concrete, xs, s * 9.97, s * 10.17, 0.42, 0.72, -0.1)
    const a = xs[0], l = xs[xs.length - 1] - a, n = Math.max(2, Math.round(l / 6))
    for (let k = 0; k < n; k++) { const x = a + (l * (k + 0.5)) / n; post(L.concrete, x, s * 10.07, ROAD(x) - 0.05, ROAD(x) + 0.5, 0.09) }
    const rail = xs.map((x, i) => (i === xs.length - 1 ? x - short : x)) // `short` of a free end
    for (const r of [-0.72, 0.72]) band(L.path, rail, s * 1.55 + r - 0.045, s * 1.55 + r + 0.045, 0, 0.14, -0.06)
  }
}

/** Everything that lies on top: roadbeds, tram bed, rails, footways, fascia, railings. */
function top(L: Layer, xs: number[], fine: boolean, solidDeck = true) {
  const fan = xs[0] < -400, tn = (x: number) => (x < -412 ? 3.2 + (-412 - x) * 0.116 : 3.2), ts = (x: number) => (x < -412 ? -3.2 - (-412 - x) * 0.077 : -3.2)
  band(L.deck, xs, ts, tn, -0.62, 0.02, 0.08)
  for (const s of [1, -1]) {
    const inner = (x: number) => (s > 0 ? tn(x) : ts(x)) - s * 0.1, walkIn = (x: number) => EDGE(s, x) - s * (EDGE(1, 0) - 9.95) * (Math.abs(Math.abs(x) - T) < 11 ? 0 : 1)
    const w = (x: number) => (fan ? walkIn(x) : s * 9.95)
    band(L.deck, xs, inner, (x) => w(x) + s * 0.08, -0.62, -0.3, 0.08)
    band(L.path, xs, w, (x) => EDGE(s, x) - s * 0.3, -0.7, WALK, 0.15)
    side(L.concrete, s, xs, 0, 0.36, -0.85, WALK + 0.09, 0.22, true) // the pale fascia, a kerb above the footway
    if (!fine) { side(L.steel, s, xs, 0.12, 0.24, WALK, WALK + 1.05, 0.12, true); continue }
    for (const [z, h, d] of [[1.1, 0.11, 0.09], [0.2, 0.07, 0.04]]) side(L.steel, s, xs, 0.18 - d, 0.18 + d, WALK + z - h, WALK + z, 0.1, true)
    band(L.concrete, xs, (x) => w(x) + s * 0.02, (x) => w(x) + s * 0.22, 0.42, 0.72, 0.1) // guard rail between road and footway
    for (let i = 1; i < xs.length; i++) {
      const n = Math.max(1, Math.round((xs[i] - xs[i - 1]) / 2.05))
      for (let k = 0; k < n; k++) {
        const x = xs[i - 1] + ((xs[i] - xs[i - 1]) * (k + 0.5)) / n, y = EDGE(s, xs[i - 1]) + ((EDGE(s, xs[i]) - EDGE(s, xs[i - 1])) * (k + 0.5)) / n, z = ROAD(xs[i - 1]) + ((ROAD(xs[i]) - ROAD(xs[i - 1])) * (k + 0.5)) / n + WALK
        post(L.steel, x, y - s * 0.18, z + 0.04, z + 1.04, k % 3 === 1 ? 0.075 : 0.045)
        if (k % 3 === 1) { const v = fan ? w(xs[i - 1]) + ((w(xs[i]) - w(xs[i - 1])) * (k + 0.5)) / n : w(x); post(L.concrete, x, v + s * 0.12, z - 0.25, z + 0.3, 0.09) }
      }
    }
  }
  // two tracks; in the fan each parts in two (axes from OSM)
  if (fine) for (const c0 of fan ? FAN : [() => 1.55, () => -1.55]) for (const r of [-0.72, 0.72]) {
    const c = (x: number) => c0(x) + r
    band(L.path, xs, (x) => c(x) - 0.045, (x) => c(x) + 0.045, 0, 0.14, 0.06)
  }
  if (solidDeck) band(L.steel, xs, (x) => SOUTH(x) + 0.2, (x) => NORTH(x) - 0.2, -0.98, -0.55, -0.03)
}

// ---- The steel deck ---------------------------------------------------------------------------
const DEPTH = 3.1
function deck(L: Layer, fine: boolean) {
  const p = L.steel, turn = bulge.map(([x]) => x)
  const xs = [...new Set([...(fine ? stations(-J, J, 44) : [-J, -200, -100, -45, 0, 45, 100, 200, J]).filter((x) => !turn.some((t) => Math.abs(t - x) < 6)), ...turn])].sort((a, b) => a - b)
  top(L, xs, fine)
  const straight = fine ? stations(-J, J, 44) : [-J, -200, -150, -100, -45, 0, 45, 100, 150, 200, J]
  for (const s of [1, -1]) {
    side(p, s, straight, 8.7, 9.1, -DEPTH, -0.5) // stiffening girder
    if (fine) { side(p, s, straight, 8.4, 9.3, -DEPTH - 0.08, -DEPTH + 0.08, 0.05); }
    for (let i = -22; i <= 22; i++) { // brackets that carry the footway, one per hanger and one between
      const x = (i / 1) * PANEL + (i < 0 ? PANEL / 2 : i > 0 ? -PANEL / 2 : 0); if (!i || Math.abs(x) > J - 2 || Math.abs(Math.abs(x) - T) < 3) continue
      const w = 0.14, z = ROAD(x), y = (v: number) => s * v
      if (!fine) { if (i % 2) for (const [e, h] of [[-1, x - 0.2], [1, x + 0.2]]) p.tri(...((e * s > 0 ? [[h, y(9.0), z - 2.7], [h, y(13.3), z - 0.9], [h, y(9.0), z - 0.9]] : [[h, y(9.0), z - 2.7], [h, y(9.0), z - 0.9], [h, y(13.3), z - 0.9]]) as [V3, V3, V3])); if (i % 2) face(p, [x - 0.2, y(9.0), z - 2.7], [x + 0.2, y(9.0), z - 2.7], [x + 0.2, y(13.3), z - 0.9], [x - 0.2, y(13.3), z - 0.9], [0, 0, -1]); continue }
      solid(p, [x - w, x + w].map((u) => [[u, y(9.0), z - 2.9], [u, y(9.6), z - 2.75], [u, y(10.5), z - 1.75], [u, y(13.35), z - 1.25], [u, y(13.35), z - 0.6], [u, y(9.0), z - 0.6]] as V3[]))
    }
    if (fine) for (let k = -66; k <= 66; k++) { // light ribs under the footway, stiffeners on the web
      const x = (k * PANEL) / 3, z = ROAD(x); if (Math.abs(Math.abs(x) - T) < 2.6) continue
      fin(p, [x, s * 9.05, z - 0.6], [x, s * 13.37, z - 0.6], 0.13, [0, 0, -0.67], true)
      fin(p, [x, s * 9.05, z - DEPTH + 0.02], [x, s * 9.05, z - 0.6], 0.1, [0, s * 0.18, 0])
    }
  }
  if (!fine) { for (const x of stations(-J + 14, J - 14, 36)) fin(p, [x, -8.8, ROAD(x) - 0.5], [x, 8.8, ROAD(x) - 0.5], 0.6, [0, 0, -2]); return }
  for (let k = -66; k <= 66; k++) { const x = (k * PANEL) / 3; fin(p, [x, -8.8, ROAD(x) - 0.5], [x, 8.8, ROAD(x) - 0.5], 0.26, [0, 0, -1.5]) } // cross girders
  for (const y of [-4.6, 0, 4.6]) band(p, straight, y - 0.1, y + 0.1, -1.5, -0.5)
}

// ---- Pylons --------------------------------------------------------------------------------------
const CAP = 55.3, PLINTH = 7.9, legX = (z: number) => 2.35 - ((z - PLINTH) / (CAP - PLINTH)) * 0.6
/** Across the bridge the legs narrow and lean in, as the point cloud has them: 9.8 to 12.75 from the axis at the road, 9.45 to 12.05 at the beam. */
const legY = (z: number) => 11.28 - (z - 19) * 0.0163, legH = (z: number) => 1.475 - (z - 19) * 0.0053
function pylon(L: Layer, X: number, fine: boolean) {
  const p = L.steel
  const level = (s: number, z: number, d = 0): V3[] => { const a = legX(z) + d, c = s * legY(z), h = legH(z) + d; return [[X - a, c - h, z], [X + a, c - h, z], [X + a, c + h, z], [X - a, c + h, z]] }
  for (const s of [-1, 1]) {
    solid(p, [level(s, PLINTH - 0.2), level(s, CAP)])
    if (fine) { // the riveted seams between the plates
      for (const e of [-1, 1]) {
        for (const k of [-0.5, 0, 0.5]) solid(p, [PLINTH, CAP - 0.05].map((z) => { const a = legX(z), x = X + k * a, c = s * legY(z), hy = legH(z); return [[x - 0.09, c + e * (hy - 0.1), z], [x + 0.09, c + e * (hy - 0.1), z], [x + 0.09, c + e * (hy + 0.07), z], [x - 0.09, c + e * (hy + 0.07), z]] as V3[] }))
        for (const k of [-0.34, 0.34]) solid(p, [PLINTH, CAP - 0.05].map((z) => { const a = X + e * legX(z), y = s * legY(z) + k * legH(z); return [[a - e * 0.1, y - 0.08, z], [a + e * 0.07, y - 0.08, z], [a + e * 0.07, y + 0.08, z], [a - e * 0.1, y + 0.08, z]] as V3[] }))
      }
      solid(p, [level(s, PLINTH - 0.2, 0.22), level(s, PLINTH + 0.35, 0.22)]); solid(p, [level(s, CAP - 0.12, 0.1), level(s, CAP + 0.1, 0.1)])
    }
    // the saddle: a gable across the leg, its ridge an arc under the cable
    const n = fine ? 8 : 4, a = legX(CAP), c = s * legY(CAP), hy = legH(CAP), ridge = (u: number) => 56.95 - 1.0 * (u / a) ** 2
    solid(p, Array.from({ length: n + 1 }, (_, i): V3[] => { const u = -a + (2 * a * i) / n, z = ridge(u); return [[X + u, c - hy, CAP], [X + u, c + hy, CAP], [X + u, c + 0.42, z], [X + u, c - 0.42, z]] }))
    if (fine) for (const u of [-0.62, 0, 0.62]) solid(p, [X + u * a - 0.07, X + u * a + 0.07].map((x) => { const z = ridge(u * a); return [[x, c - hy - 0.08, CAP], [x, c + hy + 0.08, CAP], [x, c + 0.52, z - 0.05], [x, c - 0.52, z - 0.05]] as V3[] }))
  }
  // the beam between the legs, ribbed, with a railing on top
  box(p, X - 0.75, X + 0.75, -PLANE + 1.1, PLANE - 1.1, 49.4, 54.2)
  if (fine) {
    for (const [z0, z1] of [[49.25, 49.5], [54.1, 54.32]]) box(p, X - 0.95, X + 0.95, -PLANE + 1.1, PLANE - 1.1, z0, z1)
    for (let k = 1; k < 14; k++) for (const s of [-1, 1]) { const y = -9.33 + (18.66 * k) / 14; box(p, Math.min(X + s * 0.7, X + s * 0.88), Math.max(X + s * 0.7, X + s * 0.88), y - 0.06, y + 0.06, 49.4, 54.2) }
    for (const s of [-1, 1]) { for (const z of [54.75, 55.3]) bar(p, [X + s * 0.8, -9.4, z], [X + s * 0.8, 9.4, z], 0.08, 0.08); for (let k = 0; k <= 8; k++) post(p, X + s * 0.8, -9.2 + 2.3 * k, 54.2, 55.3, 0.05) }
  }
  // the pier: long, pointed at both ends (OSM), in courses, with a plinth under each leg
  const plan: P2[] = [[3.05, 15.1], [0, 18.15], [-3.05, 15.1], [-3.05, -15.1], [0, -18.15], [3.05, -15.1]], lv = (g: number, z: number): V3[] => plan.map(([x, y]) => [X + x + Math.sign(x) * g, y + Math.sign(y) * g, z])
  const rings = [lv(0.12, 0)]
  if (fine) for (const z of X < 0 ? [1.6, 2.8, 4, 5.2, 6.2] : [5.2, 6.2]) rings.push(lv(0.12, z - 0.1), lv(0.02, z - 0.05), lv(0.02, z), lv(0.12, z + 0.05))
  solid(L.stone, [...rings, lv(0.12, 6.6), lv(0.25, 6.65), lv(0.25, 7.0)])
  for (const s of [-1, 1]) box(L.stone, X - 2.9, X + 2.9, s * legY(PLINTH) - 1.95, s * legY(PLINTH) + 1.95, 6.9, PLINTH - 0.1)
}

// ---- Cables and hangers -------------------------------------------------------------------------
const HEAD = 56.35, LOW = 22.1, END = 251.2
/** Axis of the cable: a parabola between the pylons, slack side spans down to the anchorages. */
const cable = (x: number) => {
  const a = Math.abs(x); if (a <= T) return LOW + (HEAD - LOW) * (a / T) ** 2
  const t = (a - T) / (END - T); return HEAD + (15.6 - HEAD) * t - 4 * 2.9 * t * (1 - t)
}
function cables(L: Layer, fine: boolean) {
  const p = L.steel, n = fine ? 6 : 4, hang: number[] = []
  for (let i = -21.5; i <= 21.5; i++) { const x = i * PANEL; if (Math.abs(Math.abs(x) - T) > 1) hang.push(x) }
  const xs = fine ? [-END, ...hang, -T, T, END].sort((a, b) => a - b) : [-END, -215, -186, -T, -125, -95, -63, -31, 0, 31, 63, 95, 125, T, 186, 215, END]
  for (const s of [-1, 1]) {
    const y = s * PLANE
    const ring = (x: number, r: number): V3[] => { const k = cable(x + 0.5) - cable(x - 0.5), f = Math.sqrt(1 + (Math.abs(Math.abs(x) - T) < 1 ? 0 : k * k)); return Array.from({ length: n }, (_, i): V3 => { const g = ((i + 0.5) * 2 * Math.PI) / n; return [x, y + r * Math.cos(g), cable(x) + r * f * Math.sin(g)] }) }
    solid(p, xs.map((x) => ring(x, fine ? 0.36 : 0.42)), true)
    for (const e of [-1, 1]) { // the casing each cable ends in, dying into the footway's edge
      const c = [237, 243, 249, 252.5]; solid(p, (fine ? c : [237, 252.5]).map((u) => { const w = 0.44 + ((u - 237) / 15.5) * 0.16, z = cable(e * Math.min(u, END)); return [[e * u, y - w, z - 0.5], [e * u, y - w * 0.4, z - 0.75], [e * u, y + w * 0.4, z - 0.75], [e * u, y + w, z - 0.5], [e * u, y + w, z + 0.15], [e * u, y + w * 0.4, z + 0.62], [e * u, y - w * 0.4, z + 0.62], [e * u, y - w, z + 0.15]] as V3[] }))
    }
    for (const x of hang) {
      const z = cable(x), z0 = ROAD(x)
      if (z - z0 < 1.5 || Math.abs(x) > 237) continue
      if (!fine) { slim(p, [x, y, z0], [x, y, z], 0.13); continue }
      const k = cable(x + 0.45) - cable(x - 0.45)
      bar(p, [x - 0.42, y, z - k * 0.47], [x + 0.42, y, z + k * 0.47], 0.9, 0.9)
      solid(p, [[0.42, 0.2, z - 0.3], [0.1, 0.1, Math.max(z - 1.35, z0 + 0.6)]].map(([a, b, h]) => [[x - a, y - b, h], [x + a, y - b, h], [x + a, y + b, h], [x - a, y + b, h]] as V3[]))
      post(p, x, y, z0 + 0.1, z - 1.0, 0.085)
      box(p, x - 0.3, x + 0.3, y - 0.28, y + 0.28, z0 + 0.1, z0 + 0.75)
    }
  }
}

// ---- Anchor pier, flood bridge, dyke bridge, eastern abutment -------------------------------------
/** A closed prism over a plan, from the ground to the road less `dz`. */
const prism = (p: Part, plan: P2[], z0: number, dz: number) => solid(p, [plan.map(([x, y]): V3 => [x, y, z0]), plan.map(([x, y]): V3 => [x, y, ROAD(x) - dz])])
function west(L: Layer, fine: boolean) {
  const S = L.stone, [a, m, b] = PIER, hex = (g: number): P2[] => [[-a - g, -15 - g], [-m, -20.1 - g * 1.3], [-b + g, -15 - g], [-b + g, 15 + g], [-m, 20.1 + g * 1.3], [-a - g, 15 + g]]
  prism(S, hex(0), 0, 0.95)
  if (fine) solid(S, [0, ...[2, 4, 6, 8, 10, 12, 13.9].flatMap((z) => [z - 0.1, z - 0.04, z + 0.04, z + 0.1])].slice(0, -2).map((z, i) => hex(i % 4 === 2 || i % 4 === 3 ? 0.02 : 0.11).map(([x, y]): V3 => [x, y, z]))) // courses
  // its paved top: the footways widen to the points, a parapet railing stands on a pale coping
  const xs = [-a + 0.06, -m, -b - 0.06], e = (x: number) => 20.1 - (Math.abs(x + m) / 8.2) * 5.1
  const run = [FLOOD[2], -m, -J]; across(L, run, fine)
  for (const s of [1, -1]) {
    band(L.path, run, s * 9.95, (x) => s * (e(x) - 0.3), -0.76, WALK, -0.15); band(L.concrete, [xs[0], -m, -J - 0.02], (x) => s * (e(x) - 0.45), (x) => s * (e(x) + 0.22), -1.05, WALK + 0.1, 0.02)
    if (!fine) { band(L.steel, xs, (x) => s * (e(x) - 0.2), (x) => s * (e(x) - 0.08), WALK, WALK + 1.1, -0.08); continue }
    for (const [h0, h1, d] of [[1.0, 1.11, 0.09], [0.16, 0.23, 0.04]]) band(L.steel, xs, (x) => s * (e(x) - 0.14 - d), (x) => s * (e(x) - 0.14 + d), WALK + h0, WALK + h1)
    for (let k = 0; k < 14; k++) { const x = -a + 0.6 + (k * 15) / 13; post(L.steel, x, s * (e(x) - 0.14), ROAD(x) + WALK + 0.05, ROAD(x) + WALK + 1.05, k % 3 ? 0.045 : 0.075) }
  }
  // flood bridge: two spans of plate girders over one pier
  top(L, FLOOD, fine)
  for (const s of [1, -1]) {
    side(L.steel, s, FLOOD, 10.7, 11.1, -3.1, -0.5); side(L.steel, s, FLOOD, 3.4, 3.8, -3.0, -0.5)
    if (fine) { side(L.steel, s, FLOOD, 10.5, 11.35, -3.18, -3.02, 0.07); for (const x of stations(-360.6, -260.8, 2.6)) { fin(L.steel, [x, s * 11.0, ROAD(x) - 3.1], [x, s * 11.0, ROAD(x) - 0.6], 0.12, [0, s * 0.28, 0]); fin(L.steel, [x, s * 11.0, ROAD(x) - 0.6], [x, s * 13.37, ROAD(x) - 0.6], 0.13, [0, 0, -0.75], true) } }
  }
  for (const x of stations(-360, -261, fine ? 5.5 : 25)) fin(L.steel, [x, -10.8, ROAD(x) - 0.5], [x, 10.8, ROAD(x) - 0.5], 0.24, [0, 0, -1.6])
  const pl = (g: number, z: number): V3[] => ([[1.6, 13], [0, 14.8], [-1.6, 13], [-1.6, -13], [0, -14.8], [1.6, -13]] as P2[]).map(([x, y]) => [-312 + x + Math.sign(x) * g, y + Math.sign(y) * g, z])
  solid(S, [pl(0, 0), pl(0, 9.4), pl(0.18, 9.45), pl(0.18, 9.9)])
  if (fine) for (const z of [2.2, 4.0, 5.8, 7.6]) solid(S, [pl(0.09, z), pl(0.09, z + 1.68)])
  for (const y of [-10.9, -3.6, 3.6, 10.9]) box(L.concrete, -312.9, -311.1, y - 0.9, y + 0.9, 9.8, ROAD(-312) - (fine ? 3.1 : 2.99))
  // separating pier with its two stairs
  const C = L.concrete
  box(C, -366.4, -361.6, -13.6, 13.6, 0, ROAD(-364) - 1.0)
  const gap = [DIKE[DIKE.length - 1], FLOOD[0]]; across(L, gap, fine)
  for (const s of [1, -1]) {
    band(L.path, gap, s * 9.95, s * 16.02, -0.76, WALK, -0.15)
    const Z = ROAD(-364) + WALK, n = fine ? 34 : 1, y0 = 16.1, y1 = 30.5, bot = 7.35
    if (!fine) solid(C, [-366.4, -361.8].map((x) => [[x, s * y0, 0], [x, s * y1, 0], [x, s * y1, bot], [x, s * y0, Z]] as V3[]))
    else for (let k = 0; k < n; k++) { // treads and risers between two walls that hide what is under them
      const u = s * (y0 + ((y1 - y0) * k) / n), v = s * (y0 + ((y1 - y0) * (k + 1)) / n), z = Z - ((k + 1) * (Z - bot)) / n, q = k === n - 1 ? 0 : z - (Z - bot) / n
      face(C, [-366.2, u, z], [-362, u, z], [-362, v, z], [-366.2, v, z], [0, 0, 1]); face(C, [-366.2, v, q], [-362, v, q], [-362, v, z], [-366.2, v, z], [0, s, 0])
    }
    box(C, -366.4, -361.8, Math.min(s * 13.5, s * 16.15), Math.max(s * 13.5, s * 16.15), 0, Z - 0.12)
    if (fine) for (const x of [-366.25, -361.95]) {
      solid(C, [x - 0.17, x + 0.17].map((u) => [[u, s * y0, 0], [u, s * y1, 0], [u, s * y1, bot + 0.25], [u, s * y0, Z + 0.25]] as V3[]))
      for (const h of [1.2, 0.75]) bar(L.steel, [x, s * y0, Z + h], [x, s * y1, bot + h], 0.08, 0.08)
      for (let k = 0; k <= 6; k++) { const t = k / 6; post(L.steel, x, s * (y0 + 0.1 + (y1 - y0 - 0.2) * t), Z + (bot - Z) * t + 0.2, Z + (bot - Z) * t + 1.2, 0.05) }
    }
  }
  // dyke bridge: four spans of box girders on round columns, fanning out to the west
  const xs2 = fine ? DIKE.slice(1) : [-451, -438, -422.9, -407, -366.65]
  top(L, [DIKE[0], ...xs2], fine, false) // on over the abutment, tracks and all
  band(L.concrete, xs2, (x) => SOUTH(x) + 0.2, (x) => NORTH(x) - 0.2, -0.98, -0.55, -0.03)
  for (const k of [0.12, 0.37, 0.63, 0.88]) {
    const c = (x: number) => SOUTH(x) + (NORTH(x) - SOUTH(x)) * k
    band(L.steel, xs2, (x) => c(x) - 1.3, (x) => c(x) + 1.3, -2.1, -0.9, 0.05)
    for (const x of [-387.5, -409, -430.5]) { box(C, x - 0.8, x + 0.8, c(x) - 0.8, c(x) + 0.8, ROAD(x) - 2.35, ROAD(x) - 2.02); post(C, x, c(x), 0, ROAD(x) - 2.3, 0.75) }
  }
  prism(C, [[-460.35, SOUTH(-460.35) + 0.4], [-450.9, SOUTH(-451) + 0.1], [-450.9, NORTH(-451) - 0.1], [-460.35, NORTH(-460.35) - 0.4]], 0, 0.5)
}
function east(L: Layer, fine: boolean) {
  const C = L.concrete, a = J + 0.35, b = 266.6, far = 274.5
  prism(C, [[a, -15], [b, -15], [b, 15], [a, 15]], 0, 0.5)
  across(L, [J, b - 0.02], fine, 0.12)
  if (fine) for (const y of [-8.9, 8.9]) box(C, a - 1.4, a + 0.1, y - 1.1, y + 1.1, 0, ROAD(a) - DEPTH - 0.06) // bearings of the girders
  for (const [s, e] of [[1, 15.3], [-1, 15.3]]) {
    const y = (v: number) => s * v, Bx = (p: Part, x0: number, x1: number, u: number, v: number, z0: number, z1: number) => box(p, x0, x1, Math.min(y(u), y(v)), Math.max(y(u), y(v)), z0, z1)
    band(L.path, [J, 268.24], y(9.95), y(e - 0.1), -0.76, WALK, -0.15)
    band(C, [a, 268], y(e - 0.25), y(e + 0.1), -1.2, WALK + 0.09, 0.02)
    // the stair along the wall, up from the street to the footway
    const x0 = 242.5, x1 = 268, bot = s > 0 ? 6.1 : 5.2, Z = ROAD(268) + WALK, u = e + 0.12, v = e + 4.1
    if (!fine) solid(C, [y(u - 0.2), y(v)].map((q) => [[x0, q, 0], [x1, q, 0], [x1, q, Z], [x0, q, bot]] as V3[]))
    else for (let k = 0; k < 32; k++) {
      const p = x0 + ((x1 - x0) * k) / 32, q = p + (x1 - x0) / 32, z = bot + ((k + 1) * (Z - bot)) / 32, o = k ? z - (Z - bot) / 32 : 0, a = y(u - 0.3), c = y(v - 0.2)
      face(C, [p, a, z], [q, a, z], [q, c, z], [p, c, z], [0, 0, 1]); face(C, [p, a, o], [p, c, o], [p, c, z], [p, a, z], [-1, 0, 0])
    }
    // a wall closes the stair's inner flank, low where the stair starts ahead of the abutment
    if (fine) for (const [p, q, h, k] of [[a + 0.3, 268.2, ROAD(a) - 0.45, ROAD(268) - 0.45], [x0 - 0.08, a + 0.4, bot + 0.45, bot + 1.15]]) solid(C, [y(e - 0.19), y(e - 0.02)].map((v) => [[p, v, 0], [q, v, 0], [q, v, k], [p, v, h]] as V3[]))
    Bx(C, 268, far, e - 0.3, v, 0, Z - 0.14); Bx(L.path, 268.1, far - 0.1, e - 0.2, v - 0.3, Z - 0.16, Z)
    if (fine) solid(C, [y(v - 0.36), y(v)].map((q) => [[x0, q, 0], [x1, q, 0], [x1, q, Z + 0.35], [x0, q, bot + 0.45]] as V3[]))
    const g = 0.18
    if (!fine) { band(L.steel, [a, 268], y(e - 0.13), y(e - 0.01), WALK, WALK + 1.09, -0.1); solid(L.steel, [y(v - 0.24), y(v - 0.12)].map((q) => [[x0 + 0.1, q, bot - 0.1], [x1 - 0.1, q, Z - 0.2], [x1 - 0.1, q, Z + 1.05], [x0 + 0.1, q, bot + 1.1]] as V3[])); Bx(L.steel, x1 - 0.1, far - 0.1, v - 0.24, v - 0.12, Z - 0.2, Z + 1.05); continue }
    for (const h of [1.12, 0.5]) { bar(L.steel, [x0 + 0.1, y(v - g), bot + h + 0.12], [x1, y(v - g), Z + h], 0.1, 0.1); bar(L.steel, [x1, y(v - g), Z + h], [far - 0.1, y(v - g), Z + h], 0.1, 0.1); band(L.steel, [a, 268], y(e - 0.13), y(e - 0.01), WALK + h - 0.1, WALK + h) }
    for (let k = 0; k <= 24; k++) { const x = x0 + 0.2 + (k * (far - x0 - 0.4)) / 24, z = x < x1 ? bot + ((x - x0) * (Z - bot)) / (x1 - x0) : Z; post(L.steel, x, y(v - g), z + (x < x1 ? 0.15 : -0.2), z + 1.1, k % 3 ? 0.045 : 0.075); if (x > a && x < 268) post(L.steel, x, y(e - 0.07), ROAD(x) + WALK, ROAD(x) + WALK + 1.1, 0.05) }
  }
}

/**
 * Green tube masts behind the guard rail that carry the lamps and the tram's wires (wires left out): blunt tops 11.8 above
 * the road, a flat pale head on a short bracket just under the top. The `lamp` part is the lens, a rim wider than its
 * housing, so that it shows from above at night; the map hides it by day and the housing stays.
 */
function masts(L: Layer, fine: boolean) {
  const spots = [-433, -409.6, -380.4, -342.5, -311.5, -281.2, -252.8, -226.8, -202.8, -173.5, ...[-13, -10, -7, -4, -1.25, 1.25, 4, 7, 10, 13].map((k) => k * PANEL), 173.5, 202.6, 226.5, 253]
  for (const x of spots) for (const s of [1, -1]) {
    const y = x < -400 ? EDGE(s, x) - s * 3.4 : s * 10.2, z = ROAD(x), t = z + 11.8, h = t - 0.2
    /** A closed block of the head from `u` to `v` out from the mast, half as wide as `w0` below and `w1` above. */
    const head = (p: Part, u: number, v: number, w0: number, w1: number, z0: number, z1: number, slope = 0) =>
      solid(p, [[w0, z0, 0], [w1, z1, slope]].map(([w, k, e]) => ([[-w, u], [w, u], [w, v - e], [-w, v - e]] as P2[]).map(([i, j]): V3 => [x + i, y - s * j, k])))
    if (!fine) {
      const r = 0.2, a = 0.1, c = 0.866, e = y - s * 1.05
      post(L.steel, x, y, z, t, 0.24, r); L.steel.tri([x - r, y, t], [x + r / 2, y - r * c, t], [x + r / 2, y + r * c, t])
      slim(L.concrete, [x, y, h], [x, e, h], a) // the head: flat on top, a keel below, its end closed
      const end: V3[] = [[x - a * c, e, h + a / 2], [x, e, h - a], [x + a * c, e, h + a / 2]]
      if (s > 0) L.concrete.tri(end[0], end[1], end[2]); else L.concrete.tri(end[0], end[2], end[1])
      // the light: a rim round the head, seen from above and from below
      for (const d of [1, -1]) face(L.lamp, [x - 0.25, y - s * 0.25, h], [x + 0.25, y - s * 0.25, h], [x + 0.25, y - s * 1.2, h], [x - 0.25, y - s * 1.2, h], [0, 0, d])
      continue
    }
    round(L.steel, x, y, [[0.17, z - 0.2], [0.13, t]], 6)
    bar(L.steel, [x, y, h + 0.03], [x, y - s * 0.3, h + 0.03], 0.07, 0.07)
    head(L.concrete, 0.24, 0.98, 0.15, 0.09, h - 0.03, h + 0.08, 0.14); head(L.lamp, 0.27, 1.01, 0.18, 0.18, h - 0.1, h - 0.02)
  }
}

// ---- Night: the pylons are floodlit, the cables catch part of it (112 LED floodlights since 2012) ----
const lit = (q: V3, n: V3) => {
  const [x, y, z] = q, d = Math.abs(Math.abs(x) - T)
  if (d < 3.2 && z > ROAD(x) + 0.5) return (n[2] > 0.7 ? 0.15 : 0.95) * (1 - 0.3 * Math.min(1, (z - 17) / 40))
  if (Math.abs(Math.abs(y) - PLANE) < 0.6 && z > ROAD(x) + 3.4 && Math.abs(z - cable(x)) < 0.8) return n[2] > 0.7 ? 0.2 : 0.55
  return 0
}

if (import.meta.main) for (const fine of [false, true]) {
  const L = layer()
  deck(L, fine); pylon(L, -T, fine); pylon(L, T, fine); cables(L, fine); west(L, fine); east(L, fine); masts(L, fine)
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: L.steel, material: { name: 'bridge-green', color: 0x8fb99c, floodlight: lit } },
    { part: L.stone, material: { name: 'stone', color: 0xb18d7b } },
    { part: L.concrete, material: { name: 'concrete', color: 0xd9d5cc } },
    { part: L.path, material: { name: 'path', color: 0xa9a7a4 } },
    { part: L.deck, material: { name: 'road-bed', color: 0x96918c } },
    { part: L.lamp, material: { name: 'lamp', color: 0xd9d5cc } },
  ]
  const file = `cologne-muelheimer-bruecke${fine ? '.detail' : ''}.glb`, [maxT, maxB] = fine ? [38000, 1520 * 1024] : [6400, 249 * 1024]
  const count = () => list.reduce((n, { part }) => n + part.triangles, 0), own = count(), size = writeGlb('Mülheimer Brücke', list).length
  const room = roomFor(own, maxT, size, maxB), added = process.env.FAST ? 0 : closeUp(list.filter(({ part }) => part !== L.lamp), { tris: Math.max(0, Math.min(room.tris, 300)), bytes: Math.max(0, room.bytes) })
  const glb = writeGlb('Mülheimer Brücke', list, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at mid-river on the water', bearing: 26.07 })
  console.log(`${file}: ${own} + ${added} triangles, ${(glb.length / 1024).toFixed(0)} KB;`, Object.entries(L).map(([k, v]) => `${k} ${v.triangles}`).join(', '))
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  if (!process.env.FAST && (count() > (fine ? 40000 : 6500) || glb.length > (fine ? 1536 : 250) * 1024)) throw new Error(`${file} is over budget`)
}
