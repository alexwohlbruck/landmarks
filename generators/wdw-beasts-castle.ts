/**
 * Beast's Castle, Fantasyland, Magic Kingdom, Florida: procedural, CC0-1.0.
 * bun generators/wdw-beasts-castle.ts [low|detail]
 * Writes models/wdw-beasts-castle.glb and .detail.glb. The rock is meshed by dlr-big-thunder-rock.ts.
 *
 * A miniature castle in forced perspective on made rock over the Be Our Guest Restaurant (2012): about 10.6 m from
 * its platform to the tip of its rod. In front of it stands its own curtain wall with a gatehouse, 6 m nearer and 3 m lower,
 * from which a small bridge on pointed arches runs down behind the rocks. One model: castle, wall, gate, rock and,
 * under them, the restaurant as a plain body, because the castle stands on its roof.
 *
 * Frame: x east, y north, z up, metres about the catalog's anchor (the keep), bearing 0. Heights in the code are
 * lidar heights over 28.74 m NAVD88; DATUM (0.6 m over that) is y = 0, the lowest ground, behind the restaurant.
 *
 * MEASURED
 * - USGS 3DEP lidar (public domain), FL_Peninsular_FDEM_Orange_2018: the rock every 0.5 m (RELIEF), the restaurant's
 *   roofs, parapets and plant, the keep's roof, the towers' places. Highest return 26.4 m, on the lookout; rods and
 *   most cone tips are too thin for it.
 * - Seven photographs below with one camera fit (17 points, tied to the lidar at the keep, the towers and the
 *   gatehouse; 0.5 to 0.8 pixels rms): every width and height of the castle, to about 0.1 to 0.2 m. The front turns to 165 degrees.
 *   The lidar and the fit agree on the lookout's top to 0.1 m (26.0 m).
 * - OpenStreetMap (ODbL): the restaurant way/296374537, the rock way/296374542, the forecourt's walls. OSM has no outline of the castle.
 * - USGS NAIP aerial (public domain): the roofs and the extent of the rock.
 * PUBLISHED: opened 2012, repainted in summer 2021 (wdwnt.com, blogmickey.com); forced perspective, six gargoyles on the
 * guests' bridge (today.com, 2012).
 *
 * ESTIMATED
 * - The breaking up of the measured rock into boulders, and where the painted snow lies; the cave's depth and arch;
 *   the gate piers' and walls' heights at the landing (from one photo and the lidar).
 * - Colours, from daylight photos of 2012 to 2014. No open daylight photo shows the paint of 2021; the reports of it say the turrets
 *   keep pink-red tiles and the front wall's two turrets their green. The dusk photo of 2022 shows the same shapes.
 * - The castle's back, unseen in every photo: plain walls and roofs. So are the sides and back of the restaurant, and the rock's ends
 *   where Enchanted Tales with Belle and Belle's Cottage (not in this model) stand against them.
 * LEFT OUT: the little snowy firs, the waterfall, trees (the map plants its own); the guests' bridge, way/402092212, which the map draws as a
 * bridge, with its gargoyle lamps; the small conical towers on the rock to the right, seen only at dusk.
 * NIGHT: the castle is floodlit in blue. A map lights it in its own colours; its windows glow, as in the photo of 2022.
 *
 * Photographs:
 * - Be Our Guest, HarshLight, 2014-05-08, CC BY 2.0: https://www.flickr.com/photos/harshlight/14240142046/ (measured)
 * - Be Our Guest, HarshLight, 2014-05-08, CC BY 2.0: https://www.flickr.com/photos/harshlight/14249415155/ (measured)
 * - Beast's Castle, HarshLight, 2014-05-08, CC BY 2.0: https://www.flickr.com/photos/harshlight/14269164653/ (measured)
 * - Be Our Guest, HarshLight, 2014-05-08, CC BY 2.0: https://www.flickr.com/photos/harshlight/14062408137/ (measured)
 * - The Beast's Castle, happyskrappy, 2012-10-16, CC BY 2.0: https://www.flickr.com/photos/happyskrappy/8129786956/ (measured; late 2012, before the opening)
 * - Beast's Castle, HarshLight, 2014-05-08, CC BY 2.0: https://www.flickr.com/photos/harshlight/14062323858/ (measured)
 * - Beast's Castle, HarshLight, 2014-05-08, CC BY 2.0: https://www.flickr.com/photos/harshlight/14062377520/ (measured)
 * - Be Our Guest, HarshLight, 2014-05-08, CC BY 2.0: https://www.flickr.com/photos/harshlight/14062420627/
 * - Beast's Castle, Steven Miller, 2013-03-19, CC BY 2.0: https://www.flickr.com/photos/aloha75/8689590134/
 * - Be Our Guest, HarshLight, 2014-05-08, CC BY 2.0: https://www.flickr.com/photos/harshlight/14245695191/
 * - Be Our Guest, HarshLight, 2014-05-06, CC BY 2.0: https://www.flickr.com/photos/harshlight/14248593854/
 * - BEAST'S CASTLE, Luis Brizzante, 2014-12-13, CC BY-SA 2.0: https://www.flickr.com/photos/lhbrizzante/16141920564/ (the cave, the gate and the bridge)
 * - Clouds Over Beast's Castle, Eden, Janine and Jim, 2022-07-13, CC BY 2.0: https://www.flickr.com/photos/edenpictures/52215681166/ (the newest, July 2022, at dusk)
 * - Fireworks over Beast's Castle - New Fantasyland - Magic Kingdom, Jeff Christiansen, 2012-11-12, CC BY 2.0: https://www.flickr.com/photos/jeffchristiansen/8186429949/ (night)
 */
import { finish } from './palette'
import { Part, cross, len, sub, writeGlb, type V3 } from './mesh'
import { heights, paint, rockMesh, type Bed, type Relief, type RockOptions } from './dlr-big-thunder-rock'

const fine = (process.argv[2] ?? 'low') === 'detail'

// Lidar heights are metres over 28.74 m NAVD88; the ground is lowest, 0.6 m over that, behind the restaurant.
const DATUM = 0.6
// ---------------------------------------------------------------------------------------------- materials
const lilac = new Part(), cream = new Part(), red = new Part(), teal = new Part(), gold = new Part(), pane = new Part()
const rock = new Part(), snow = new Part(), shade = new Part(), roof = new Part(), cave = new Part(), lantern = new Part()
const plain = fine ? roof : snow

// ------------------------------------------------------------------------------------------------- shapes
const unit = (v: V3): V3 => { const l = len(v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
/** A flat convex face turned to look away from `from`. */
function face(p: Part, q: V3[], from: V3) {
  const n = cross(sub(q[1], q[0]), sub(q[2], q[0])), k = q.length === 4 && len(n) < 1e-7 ? cross(sub(q[2], q[1]), sub(q[3], q[1])) : n
  const c = q.reduce((s, v) => [s[0] + v[0] / q.length, s[1] + v[1] / q.length, s[2] + v[2] / q.length] as V3, [0, 0, 0] as V3)
  const o = k[0] * (c[0] - from[0]) + k[1] * (c[1] - from[1]) + k[2] * (c[2] - from[2]), r = o < 0 ? [...q].reverse() : q
  for (let i = 1; i < r.length - 1; i++) if (len(cross(sub(r[i], r[0]), sub(r[i + 1], r[0]))) > 1e-7) p.tri(r[0], r[i], r[i + 1])
}
/** Rings of the same corners joined up: a prism, a hipped roof, a corbel. `top` and `bottom` close it. */
function stack(p: Part, rings: V3[][], top = true, bottom = false) {
  const all = rings.flat(), c = all.reduce((s, v) => [s[0] + v[0] / all.length, s[1] + v[1] / all.length, s[2] + v[2] / all.length] as V3, [0, 0, 0] as V3), n = rings[0].length
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, z = (rings[k][i][2] + rings[k + 1][i][2]) / 2; face(p, [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]], [c[0], c[1], z]) }
  if (top) face(p, rings[rings.length - 1], [c[0], c[1], -1e3])
  if (bottom) face(p, rings[0], [c[0], c[1], 1e3])
}
/** The castle's own frame: u to the right along its front, v out of the front, h the lidar height. It faces 165 degrees. */
const C15 = Math.cos(Math.PI / 12), S15 = Math.sin(Math.PI / 12)
const L = (u: number, v: number, h: number): V3 => [C15 * u + S15 * v, S15 * u - C15 * v, h - DATUM]
const rect = (u0: number, u1: number, v0: number, v1: number, h: number) => [L(u0, v0, h), L(u1, v0, h), L(u1, v1, h), L(u0, v1, h)]
const block = (p: Part, u0: number, u1: number, v0: number, v1: number, h0: number, h1: number, top = true, bottom = false) => stack(p, [rect(u0, u1, v0, v1, h0), rect(u0, u1, v0, v1, h1)], top, bottom)

type RH = [r: number, h: number]
/** A round thing about (u, v), from a profile that runs up its outside: smooth around, each band with its own slope. */
function round(p: Part, u: number, v: number, prof: RH[], seg = fine ? 12 : 7) {
  const [x, y] = L(u, v, 0)
  for (let k = 0; k + 1 < prof.length; k++) {
    const [r0, h0] = prof[k], [r1, h1] = prof[k + 1], l = Math.hypot(h1 - h0, r1 - r0) || 1, nr = (h1 - h0) / l, nz = (r0 - r1) / l
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * 2 * Math.PI, b = ((i + 1) / seg) * 2 * Math.PI, m = (a + b) / 2
      const P = (r: number, h: number, t: number): V3 => [x + r * Math.cos(t), y + r * Math.sin(t), h - DATUM], N = (t: number): V3 => [nr * Math.cos(t), nr * Math.sin(t), nz]
      if (r1 > 1e-4) { if (r0 > 1e-4) p.tri(P(r0, h0, a), P(r0, h0, b), P(r1, h1, b), undefined, undefined, undefined, [N(a), N(b), N(b)]); p.tri(P(r0, h0, a), P(r1, h1, b), P(r1, h1, a), undefined, undefined, undefined, [N(r0 > 1e-4 ? a : m), N(b), N(a)]) }
      else p.tri(P(r0, h0, a), P(r0, h0, b), P(r1, h1, m), undefined, undefined, undefined, [N(a), N(b), N(m)])
    }
  }
}
/** A tower's pointed roof: a flared skirt with a soffit, the cone, a gold tip and its rod. */
function cone(p: Part, u: number, v: number, wall: number, eave: number, h: number, tip: number, rod: number, seg?: number) {
  const t = tip - h
  if (fine) round(cream, u, v, [[wall, h - 0.09], [eave, h - 0.02], [eave, h + 0.02], [eave * 0.86, h + 0.02 + t * 0.06]], seg)
  round(p, u, v, fine ? [[eave * 0.86, h + 0.02 + t * 0.06], [eave * 0.72, h + t * 0.14], [eave * 0.42, h + t * 0.46], [eave * 0.14, h + t * 0.84]] : [[wall, h - 0.08], [eave, h], [eave * 0.6, h + t * 0.24], [0, tip]], seg)
  if (fine) { round(gold, u, v, [[eave * 0.17, h + t * 0.83], [0.03, tip]], 8); round(gold, u, v, [[0.022, tip - 0.05], [0.016, rod]], 4) }
  else round(cream, u, v, [[0.05, tip - 0.12], [0, rod]], 3)
}

/** An arched light on a wall that looks along +v: a cream surround and dark glass before it. */
function light(u: number, v: number, h0: number, h1: number, w: number, side: 'front' | 'left' | 'right' = 'front', surround = true) {
  if (!fine) return
  const at = (s: number, h: number, out: number): V3 => (side === 'front' ? L(u + s, v + out, h) : side === 'left' ? L(u - out, v + s, h) : L(u + out, v + s, h))
  const arch = (hw: number, a: number, b: number, out: number, n: number) => { const q: V3[] = [at(-hw, a, out), at(hw, a, out)]; for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI; q.push(at(hw * Math.cos(t), b - hw + hw * Math.sin(t), out)) } return q }
  const inside = at(0, (h0 + h1) / 2, -1)
  if (surround) { face(cream, arch(w / 2 + 0.035, h0 - 0.02, h1 + 0.035, 0.02, 4), inside); face(cream, [at(-w / 2 - 0.05, h0 - 0.05, 0.04), at(w / 2 + 0.05, h0 - 0.05, 0.04), at(w / 2 + 0.05, h0 - 0.01, 0.04), at(-w / 2 - 0.05, h0 - 0.01, 0.04)], inside) }
  face(pane, arch(w / 2, h0, h1, 0.035, 4), inside)
}
/** A square light on a round wall: `a` is its direction in the castle's frame, 90 the front. */
function slit(u: number, v: number, r: number, a: number, h0: number, h1: number, w: number) {
  if (!fine) return
  const t = (a * Math.PI) / 180, d = w / 2 / r, P = (s: number, h: number): V3 => L(u + (r + 0.012) * Math.cos(t + s), v + (r + 0.012) * Math.sin(t + s), h)
  face(pane, [P(-d, h0), P(d, h0), P(d, h1), P(-d, h1)], L(u, v, (h0 + h1) / 2))
}
/** A balustrade: a rail and a row of posts along a line. */
function rail(p: Part, a: [number, number], b: [number, number], h: number, tall = 0.12) {
  if (!fine) return
  const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.13)), l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (-(b[1] - a[1]) / l) * 0.016, ny = ((b[0] - a[0]) / l) * 0.016
  const q = (h0: number) => [L(a[0] + nx, a[1] + ny, h0), L(b[0] + nx, b[1] + ny, h0), L(b[0] - nx, b[1] - ny, h0), L(a[0] - nx, a[1] - ny, h0)]
  stack(p, [q(h + tall - 0.03), q(h + tall)], true, true)
  for (let i = 0; i <= n; i++) { const u = a[0] + ((b[0] - a[0]) * i) / n, v = a[1] + ((b[1] - a[1]) * i) / n; stack(p, [rect(u - 0.016, u + 0.016, v - 0.016, v + 0.016, h), rect(u - 0.016, u + 0.016, v - 0.016, v + 0.016, h + tall - 0.03)], false) }
}
function chimney(u: number, v: number, h0: number, h1: number, w = 0.055) {
  block(lilac, u - w, u + w, v - w, v + w, h0, h1 - 0.14)
  if (fine) { block(cream, u - w - 0.02, u + w + 0.02, v - w - 0.02, v + w + 0.02, h1 - 0.2, h1 - 0.14, true, true); round(red, u, v, [[0.035, h1 - 0.14], [0.028, h1], [0, h1]], 6) }
}

// --------------------------------------------------------------------------------------------- the castle
const B = 17.5 // the platform on the restaurant's roof
{
  const q = (h: number): V3[] => [[-3.6, -4.0, h - DATUM], [3.6, -4.0, h - DATUM], [3.6, 1.6, h - DATUM], [-3.6, 1.6, h - DATUM]]
  stack(plain, [q(16.2), q(B)])
}
// The keep: three storeys of small lights, a broad cream cornice, a steep shingled roof with a railed flat on top.
block(lilac, -0.41, 0.83, -0.4, 1.5, B, 22.14, false)
stack(cream, [rect(-0.41, 0.83, -0.4, 1.5, 22.05), rect(-0.47, 0.89, -0.46, 1.62, 22.16), rect(-0.47, 0.89, -0.46, 1.62, 22.38)], true)
stack(red, [rect(-0.45, 0.87, -0.44, 1.6, 22.38), rect(-0.37, 0.75, -0.2, 1.4, 22.75), rect(-0.27, 0.57, 0.02, 1.1, 23.43)])
if (fine) block(cream, -0.43, 0.85, -0.42, 1.52, 21.74, 21.79, true, true)
rail(cream, [-0.25, 1.08], [0.55, 1.08], 23.43, 0.07); rail(cream, [-0.25, 0.1], [-0.25, 1.08], 23.43, 0.07); rail(cream, [0.55, 0.1], [0.55, 1.08], 23.43, 0.07)
rail(cream, [-0.41, 1.58], [0.0, 1.58], 21.36, 0.1)
for (const u of [-0.16, 0.19, 0.56]) light(u, 1.5, 21.86, 22.05, 0.1)
for (const u of [-0.16, 0.19, 0.56]) light(u, 1.5, 21.47, 21.66, 0.1)
for (const v of [0.35, 1.05]) { light(-0.41, v, 21.86, 22.05, 0.1, 'left'); light(-0.41, v, 21.47, 21.66, 0.1, 'left') }
/** A gabled dormer that looks along +v out of a roof. */
function dormer(u: number, v: number, h: number, w: number, tall: number, back: number) {
  if (!fine) return
  const g = (d: number): V3[] => [L(u - w / 2, d, h), L(u + w / 2, d, h), L(u + w / 2, d, h + tall * 0.7), L(u, d, h + tall), L(u - w / 2, d, h + tall * 0.7)]
  stack(cream, [g(v - back), g(v)], false); face(cream, g(v), L(u, v - 1, h))
  light(u, v + 0.005, h + 0.03, h + tall * 0.74, w * 0.42, 'front', false)
}
dormer(0.2, 1.56, 22.57, 0.2, 0.3, 0.4); rail(cream, [0.05, 1.62], [0.35, 1.62], 22.55, 0.09)
chimney(-0.33, 0.89, 22.9, 24.11); chimney(0.63, 0.8, 22.9, 24.11)
// The tall tower behind the roof, its corbelled lookout, and the teal-roofed turret that hangs off its corner.
block(lilac, -0.21, 0.155, 0.08, 0.45, 23.2, 25.72, false)
stack(cream, [rect(-0.21, 0.155, 0.08, 0.45, 25.7), rect(-0.27, 0.22, 0.02, 0.51, 25.82), rect(-0.27, 0.22, 0.02, 0.51, 25.97), rect(-0.32, 0.27, -0.03, 0.56, 26.0), rect(-0.32, 0.27, -0.03, 0.56, 26.08)])
if (fine) {
  for (const h of [24.48, 24.87, 25.27]) block(cream, -0.225, 0.17, 0.065, 0.465, h - 0.015, h + 0.015, true, true)
  for (const [u, h] of [[0.05, 24.3], [-0.1, 25.09], [0.05, 25.39]]) light(u, 0.45, h, h + 0.08, 0.04, 'front', false)
  // The lookout's blind panels.
  for (let i = 0; i < 6; i++) { const u = -0.215 + i * 0.076; face(lilac, [L(u - 0.025, 0.525, 25.84), L(u + 0.025, 0.525, 25.84), L(u + 0.025, 0.525, 25.96), L(u - 0.025, 0.525, 25.96)], L(u, 0, 25.9)) }
}
round(teal, -0.21, 0.08, [[0.065, 26.08], [0, 26.31]], fine ? 8 : 4)
round(lilac, 0.23, 0.1, [[0, 25.6], [0.08, 25.67], [0.118, 25.76], [0.118, 26.45]])
if (fine) round(cream, 0.23, 0.1, [[0.118, 25.74], [0.14, 25.77], [0.14, 25.86], [0.118, 25.9]])
cone(teal, 0.23, 0.1, 0.118, 0.185, 26.5, 27.09, 28.08)
// The left tower and the round turret on its flank.
round(lilac, -0.87, -0.46, [[0.205, B], [0.205, 23.46]]); cone(red, -0.87, -0.46, 0.205, 0.295, 23.53, 24.69, 25.36)
round(lilac, -1.2, -0.71, [[0, 22.55], [0.08, 22.62], [0.115, 22.8], [0.115, 23.4]]); cone(red, -1.2, -0.71, 0.115, 0.165, 23.47, 24.17, 24.3)
slit(-0.87, -0.46, 0.205, 100, 22.84, 23.02, 0.07); slit(-1.2, -0.71, 0.115, 100, 23.12, 23.25, 0.05)
// The bay on the keep's front: a corbelled balcony, two gabled storeys and a gold cap.
block(lilac, 0, 0.66, 1.45, 1.9, B, 20.5, false)
stack(cream, [rect(0, 0.66, 1.45, 1.9, 20.42), rect(-0.06, 0.71, 1.4, 1.98, 20.5), rect(-0.06, 0.71, 1.4, 1.98, 20.6)])
block(lilac, 0.06, 0.6, 1.4, 1.86, 20.6, 20.85, false); block(cream, 0.0, 0.64, 1.4, 1.92, 20.83, 20.9, true, true)
stack(red, [rect(0.02, 0.62, 1.42, 1.9, 20.9), rect(0.13, 0.5, 1.45, 1.76, 21.14)]); block(cream, 0.1, 0.52, 1.45, 1.8, 21.1, 21.15, true, true)
stack(fine ? red : lilac, [rect(0.14, 0.48, 1.45, 1.76, 21.15), rect(0.2, 0.42, 1.45, 1.68, 21.32)]); block(cream, 0.19, 0.43, 1.45, 1.7, 21.3, 21.48)
if (fine) { stack(gold, [rect(0.17, 0.45, 1.45, 1.74, 21.48), rect(0.2, 0.42, 1.45, 1.7, 21.54), rect(0.26, 0.36, 1.47, 1.66, 21.57)]); light(0.31, 1.7, 21.33, 21.44, 0.08, 'front', false) }
light(0.33, 1.9, 19.98, 20.18, 0.13); light(0.33, 1.86, 20.63, 20.82, 0.13); rail(cream, [-0.04, 1.96], [0.7, 1.96], 20.6, 0.09)
// The stair tower on the keep's right.
block(lilac, 0.75, 1.19, 0.6, 1.55, B, 21.47); block(cream, 0.72, 1.22, 0.57, 1.58, 21.4, 21.46, true, true)
rail(cream, [0.75, 1.55], [1.19, 1.55], 21.47, 0.09); rail(cream, [1.19, 0.62], [1.19, 1.55], 21.47, 0.09)
block(lilac, 0.79, 1.14, 0.75, 1.35, 21.47, 21.74, false)
stack(red, [rect(0.74, 1.21, 0.7, 1.42, 21.72), rect(0.82, 1.1, 0.85, 1.25, 21.95), rect(0.92, 0.97, 1.02, 1.08, 22.4)], true, true)
chimney(0.94, 1.18, 21.9, 22.67, 0.035)
light(0.97, 1.35, 21.52, 21.68, 0.09); light(0.97, 1.55, 20.85, 21.05, 0.1); light(0.97, 1.55, 20.2, 20.4, 0.1)
// The left wing under a mansard with a railed flat, and the right one behind the red tower.
block(lilac, -1.72, -0.41, 0.1, 1.15, B, 20.6, false)
stack(red, [rect(-1.78, -0.41, 0.04, 1.22, 20.55), rect(-1.7, -0.41, 0.14, 1.1, 21.0), rect(-1.6, -0.41, 0.24, 0.98, 21.46)], true, true)
rail(cream, [-1.6, 0.98], [-0.42, 0.98], 21.46, 0.09); dormer(-1.24, 1.16, 20.86, 0.24, 0.42, 0.25); dormer(-0.62, 1.16, 20.86, 0.24, 0.42, 0.25)
chimney(-1.45, 0.62, 21.3, 22.11, 0.04)
block(lilac, 1.1, 2.05, -0.3, 0.8, B, 20.05, false)
stack(red, [rect(1.1, 2.12, -0.36, 0.86, 20.0), rect(1.1, 1.98, -0.2, 0.7, 20.73)], true, true)
rail(cream, [1.2, 0.68], [1.96, 0.68], 20.73, 0.08); chimney(1.9, 0.34, 20.5, 21.5, 0.045)
// The low range between the round towers.
block(lilac, -0.6, 1.0, 1.4, 2.42, B, 19.26, false); block(cream, -0.6, 1.0, 1.4, 2.5, 19.22, 19.3, true, true)
stack(red, [rect(-0.6, 1.0, 1.4, 2.42, 19.3), rect(-0.6, 1.0, 1.4, 1.95, 19.62)]); rail(cream, [-0.4, 2.47], [0.85, 2.47], 19.28, 0.1)
for (const u of [-0.15, 0.4]) light(u, 2.42, 18.7, 18.95, 0.12)
// The round hall: two rows of tall lights, a corbelled balcony and a teal dome with a gold onion.
round(lilac, -1.42, 1.63, [[0.93, B], [0.93, 19.9]], fine ? 24 : 12)
round(cream, -1.42, 1.63, [[0.93, 19.78], [1.07, 20.08], [1.07, 20.2], [0, 20.2]], fine ? 24 : 12)
if (fine) {
  round(cream, -1.42, 1.63, [[0.93, 19.2], [0.98, 19.24], [0.98, 19.36], [0.93, 19.4]], 24)
  round(cream, -1.42, 1.63, [[1.045, 20.33], [1.045, 20.37], [1.0, 20.37]], 24)
  for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * Math.PI, u = -1.42 + 1.02 * Math.cos(a), v = 1.63 + 1.02 * Math.sin(a); block(cream, u - 0.02, u + 0.02, v - 0.02, v + 0.02, 20.2, 20.34, false) }
  for (let a = 60; a <= 216; a += 19.5) { slit(-1.42, 1.63, 0.93, a, 19.44, 19.74, 0.17); slit(-1.42, 1.63, 0.93, a, 18.72, 19.12, 0.17) }
}
round(teal, -1.42, 1.63, [[0.64, 20.2], [0.6, 20.36], [0.38, 20.5], [0, 20.56]], fine ? 18 : 8)
if (fine) round(gold, -1.42, 1.63, [[0.1, 20.52], [0.15, 20.59], [0.1, 20.66], [0.025, 20.7], [0.0, 20.82]], 10)
// The two broad red towers.
round(lilac, -0.76, 2.67, [[0.38, B], [0.38, 19.93]]); cone(red, -0.76, 2.67, 0.38, 0.47, 20.0, 21.42, 22.23)
for (let a = 40; a <= 160; a += 24) slit(-0.76, 2.67, 0.38, a, 19.77, 19.85, 0.05)
for (const a of [70, 122]) slit(-0.76, 2.67, 0.38, a, 19.25, 19.38, 0.06)
round(lilac, 1.23, 2.11, [[0.435, B], [0.435, 19.46]]); cone(red, 1.23, 2.11, 0.435, 0.58, 19.53, 21.11, 21.9)
for (const a of [55, 85, 115]) slit(1.23, 2.11, 0.435, a, 18.78, 19.08, 0.12)

// The curtain wall in front, on the rock: the gatehouse between two teal-roofed turrets, the wall to either side with its little red bartizans.
const E: [number, number] = [1.335, 8.22], F: [number, number] = [3.28, 7.56]
for (const [u, v] of [E, F]) {
  round(lilac, u, v, [[0.175, 14.6], [0.175, 17.33], [0.245, 17.5], [0.245, 18.2]])
  if (fine) round(cream, u, v, [[0.175, 17.27], [0.27, 17.33], [0.27, 17.41], [0.25, 17.43], [0.28, 17.47], [0.28, 17.53], [0.245, 17.55]])
  cone(teal, u, v, 0.245, 0.345, 18.25, 19.03, 19.51); slit(u, v, 0.245, 98, 17.8, 17.98, 0.07)
}
{
  // Along the gatehouse's front: s from the left turret, d out of the wall.
  const l = Math.hypot(F[0] - E[0], F[1] - E[1]), e = [(F[0] - E[0]) / l, (F[1] - E[1]) / l], n = [-e[1], e[0]]
  const G = (s: number, d: number, h: number): V3 => L(E[0] + e[0] * s + n[0] * d, E[1] + e[1] * s + n[1] * d, h)
  const q = (s0: number, s1: number, d0: number, d1: number, h: number) => [G(s0, d0, h), G(s1, d0, h), G(s1, d1, h), G(s0, d1, h)]
  stack(lilac, [q(0, l, -1.15, 0, 14.6), q(0, l, -1.15, 0, 17.8)], false)
  stack(red, [q(0, l, -1.21, 0.07, 17.79), q(0.1, l - 0.4, -0.65, -0.5, 18.16)], true, true)
  const m = 1.06, wide = 0.185, arch = (w: number, top: number, d: number, k: number) => { const a: V3[] = [G(m - w, d, 16.62), G(m + w, d, 16.62)]; for (let i = 0; i <= k; i++) { const t = (i / k) * Math.PI; a.push(G(m + w * Math.cos(t), d, top - w + w * Math.sin(t))) } return a }
  face(cream, arch(0.34, 17.32, 0.03, fine ? 10 : 6), G(m, -1, 17)); face(fine ? cave : red, arch(wide, 17.13, 0.05, fine ? 10 : 6), G(m, -1, 17))
  if (fine) {
    const g: V3[] = [G(m - 0.17, 0.08, 17.55), G(m + 0.17, 0.08, 17.55), G(m + 0.17, 0.08, 17.85), G(m, 0.08, 18.0), G(m - 0.17, 0.08, 17.85)]
    stack(cream, [g.map((p, i) => G(m + [-0.17, 0.17, 0.17, 0, -0.17][i], -0.4, p[2] + DATUM)), g], false); face(cream, g, G(m, -1, 17.7))
    face(pane, [G(m - 0.05, 0.095, 17.62), G(m + 0.05, 0.095, 17.62), G(m + 0.05, 0.095, 17.82), G(m - 0.05, 0.095, 17.82)], G(m, -1, 17.7))
    // The shield under it: broken away in the story, a plain boss here.
    stack(cream, [[G(m - 0.16, 0.02, 17.54), G(m + 0.16, 0.02, 17.54), G(m + 0.16, 0.1, 17.54), G(m - 0.16, 0.1, 17.54)], [G(m - 0.05, 0.02, 17.38), G(m + 0.05, 0.02, 17.38), G(m + 0.05, 0.05, 17.38), G(m - 0.05, 0.05, 17.38)]].reverse(), true, true)
  }
  // The small stone bridge from the gate down to the rocks in front, on pointed arches.
  const from = G(m, 0, 0), to: V3 = [9.4, -11.3, 0], bl = Math.hypot(to[0] - from[0], to[1] - from[1]), t = [(to[0] - from[0]) / bl, (to[1] - from[1]) / bl], o = [-t[1], t[0]]
  const K = (s: number, d: number, h: number): V3 => [from[0] + t[0] * s + o[0] * d, from[1] + t[1] * s + o[1] * d, h - DATUM]
  const span = (p: Part, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, top = true, bottom = false) => stack(p, [[K(s0, d0, h0), K(s1, d0, h0), K(s1, d1, h0), K(s0, d1, h0)], [K(s0, d0, h1), K(s1, d0, h1), K(s1, d1, h1), K(s0, d1, h1)]], top, bottom)
  span(lilac, 0, bl, -0.45, 0.45, fine ? 16.2 : 14.6, 16.6, true, true)
  for (const d of [-0.45, 0.35]) span(cream, 0, bl, d, d + 0.1, 16.5, 16.82, true, true)
  if (fine) {
    const N = 5
    for (let i = 0; i <= N; i++) span(lilac, (bl * i) / N - 0.18, (bl * i) / N + 0.18, -0.42, 0.42, 14.2, 16.25, false)
    for (const d of [-0.42, 0.42]) for (let i = 0; i < N; i++) {
      const a = (bl * i) / N + 0.18, b = (bl * (i + 1)) / N - 0.18, c = (a + b) / 2, back = K(c, -d * 9, 15.8)
      face(lilac, [K(a, d, 15.4), K(a, d, 16.25), K(c, d, 16.12)], back); face(lilac, [K(b, d, 15.4), K(c, d, 16.12), K(b, d, 16.25)], back); face(lilac, [K(a, d, 16.25), K(b, d, 16.25), K(c, d, 16.12)], back)
    }
  }
}
/** A stretch of the curtain wall with its coping. */
function wall(a: [number, number], b: [number, number], h: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], q = (w: number, k: number) => [L(a[0] - n[0] * w, a[1] - n[1] * w, k), L(b[0] - n[0] * w, b[1] - n[1] * w, k), L(b[0] + n[0] * w, b[1] + n[1] * w, k), L(a[0] + n[0] * w, a[1] + n[1] * w, k)]
  stack(lilac, [q(0.12, 13.4), q(0.12, h - 0.1)], false); stack(cream, [q(0.18, h - 0.12), q(0.18, h)], true, true)
}
wall([-3.1, 8.75], E, 17.34); wall(F, [4.45, 7.05], 17.45); wall([4.45, 7.05], [6.6, 6.5], 17.5)
for (const [u, v, h] of [[0.07, 8.62, 17.4], [4.45, 7.12, 17.52]]) { round(lilac, u, v, [[0, h - 0.36], [0.13, h - 0.2], [0.15, h]], fine ? 10 : 5); round(red, u, v, [[0.15, h - 0.03], [0.19, h], [0, h + 0.4]], fine ? 10 : 5) }

// ------------------------------------------------------------- the restaurant: plain walls and flat roofs
{
  const Q = (r: [number, number][], h: number) => r.map(([x, y]): V3 => [x, y, h - DATUM])
  /** Walls up to a parapet, and the roof inside it, lower. */
  const hall = (r: [number, number][], h: number, top: number, open: number[] = []) => {
    const c = r.reduce((s, p) => [s[0] + p[0] / r.length, s[1] + p[1] / r.length], [0, 0]), inner = r.map(([x, y]): [number, number] => { const l = Math.hypot(x - c[0], y - c[1]); return [x - ((x - c[0]) / l) * 0.6, y - ((y - c[1]) / l) * 0.6] })
    const lo = Q(r, DATUM), up = Q(r, top), it = Q(inner, top), ir = Q(inner, h)
    r.forEach((_, i) => {
      const j = (i + 1) % r.length
      if (!open.includes(i)) face(plain, [lo[i], lo[j], up[j], up[i]], [c[0], c[1], 5])
      face(plain, [up[i], up[j], it[j], it[i]], [c[0], c[1], -1e3])
      { const z = (h + top) / 2 - DATUM, m = [(it[i][0] + it[j][0]) / 2, (it[i][1] + it[j][1]) / 2]; face(plain, [it[i], it[j], ir[j], ir[i]], [2 * m[0] - c[0], 2 * m[1] - c[1], z]) }
    })
    for (let i = 1; i < r.length - 1; i++) face(plain, [ir[0], ir[i], ir[i + 1]], [c[0], c[1], -1e3])
  }
  hall([[-10, -4.2], [10.1, -4.2], [10.1, 23.7], [9.2, 23.7], [4.9, 28], [-5.2, 28], [-10, 23.4]], fine ? 16.3 : 17.2, 17.75)
  hall([[-34.7, -10], [-10, -10], [-10, 23.4], [-34.7, 23.4]], fine ? 12.3 : 12.7, 13.1, [1])
  hall([[10.1, 3.4], [30.3, 3.4], [30.3, 23.6], [10.1, 23.6]], fine ? 13.6 : 14.5, 15, [3])
  // The west hall's east wall south of the main hall.
  face(plain, [[-10, -10, 0], [-10, -4.2, 0], [-10, -4.2, 13.1 - DATUM], [-10, -10, 13.1 - DATUM]], [-20, 0, 5])
  // Roof plant, from the lidar.
  if (fine) for (const [x0, x1, y0, y1, h] of [[-23, -12, 16.8, 18.9, 15.5], [16.8, 25, 17.6, 20.6, 16.4], [-34, -31.5, -10, 21, 13], [-19, -10.6, 5, 7, 14]] as const) stack(plain, [Q([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 12), Q([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], h)])
  // The gravel roof behind the curtain wall, and the pocket behind the right-hand rock.
  face(plain, Q([[-5, -10.6], [13.4, -10.6], [13.4, -4.2], [-5, -4.2]], 13.2), [0, 0, -1e3]); face(plain, Q([[10.1, -4.3], [24.4, -4.3], [24.4, 3.4], [10.1, 3.4]], 12.3), [0, 0, -1e3])
}

// ----------------------------------------------------------------------------------------------- the rock
/** The rock's height every half metre in USGS lidar, trees on its low front taken off and the castle's wall taken out: deflated bytes, 0 where there is none. */
const RELIEF: Relief = {x0: -22.0, y0: -35.0, step: 0.5, nx: 99, ny: 80, base: 5.0, q: 0.08, b64: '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'}
const BEDS: Bed[] = [[5, 0, 0]]
{
  const H = heights(RELIEF, DATUM)
  /** The way in under the rock, at the end of the guests' bridge: an arched cave, 3.4 m deep. */
  const C: [number, number] = [13.9, -14.3], inward = [-0.7, 0.714], floor = 6.2 - DATUM
  const inCave = (x: number, y: number, z: number) => { const a = (x - C[0]) * inward[1] - (y - C[1]) * inward[0], d = (x - C[0]) * inward[0] + (y - C[1]) * inward[1], k = Math.max(0, z - floor); return Math.max(Math.hypot(a / 2.7, k / 4.3) * 2.7 - 2.7, d - 3.4, -d - 8) }
  // The boulders: blunt polyhedra set into the measured surface, so that it breaks into blocks with flat faces, as sculpted.
  const rnd = (i: number, k: number) => { const t = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return t - Math.floor(t) }
  const at = (x: number, y: number) => { const i = Math.round((x - RELIEF.x0) / RELIEF.step), j = Math.round((y - RELIEF.y0) / RELIEF.step); return i < 0 || j < 0 || i >= RELIEF.nx || j >= RELIEF.ny ? -99 : H[j * RELIEF.nx + i] }
  type Boulder = { c: V3; r: number; faces: [V3, number][] }
  const boulders: Boulder[] = [], gap = 3.9
  for (let y = RELIEF.y0; y < RELIEF.y0 + 41; y += 0.5) for (let x = RELIEF.x0; x < RELIEF.x0 + 50; x += 0.5) {
    const top = at(x, y)
    if (top < 0) continue
    const edge = [[1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]].map(([i, j]) => at(x + i, y + j)), low = Math.max(3.2, Math.min(...edge))
    // On top one boulder; down a face one for every storey of it, each a little out of line with the next.
    for (let h = top; h > low - 1 && h > 2.8; h -= gap * 0.95) {
      const n = boulders.length + 1, c: V3 = [x, y, h - gap * (0.42 + 0.2 * rnd(n, 1))]
      if (boulders.some((q) => Math.hypot(q.c[0] - c[0], q.c[1] - c[1], (q.c[2] - c[2]) * 0.9) < gap)) continue
      const r = gap * (0.6 + 0.36 * rnd(n, 2)), faces: [V3, number][] = []
      for (let k = 0; k < 9; k++) { const z = 1 - (2 * (k + 0.5)) / 9, t = k * 2.39996 + rnd(n, 3) * 6.28, q = Math.sqrt(1 - z * z); faces.push([unit([q * Math.cos(t) + 0.5 * (rnd(n, k + 9) - 0.5), q * Math.sin(t) + 0.5 * (rnd(n, k + 29) - 0.5), z * 0.9]), r * (0.72 + 0.3 * rnd(n, k + 49))]) }
      boulders.push({ c, r, faces })
    }
  }
  // The plain surface between them lies deeper.
  const sunk = H.map((h, i) => (h > 0 && !(RELIEF.x0 + (i % RELIEF.nx) * RELIEF.step > -5 && RELIEF.x0 + (i % RELIEF.nx) * RELIEF.step < 10.5 && Math.floor(i / RELIEF.nx) * RELIEF.step + RELIEF.y0 > -14) ? h - 0.7 : h))
  // Behind the front line of the rock nothing may stand out over the restaurant's roofs or Belle's house next door.
  const clear = (x: number, y: number) => Math.max(-19.7 - x, (x - y - 32.7) * 0.707, x - 25.8, Math.min((-33.2 - y - 0.9 * (x + 13)) * 0.74, -9 - x), Math.min(y + 10.6, -10 - x))
  const o: RockOptions = {
    foot: 2.4, top: 20.9 - DATUM, h: fine ? 0.4 : 0.6, hz: fine ? 0.4 : 0.6, beds: BEDS, smooth: 1, strength: 0, column: 4.2, block: 40, cut: 0, knob: 60, swell: 0, rise: [90, 99],
    faces: fine ? 7200 : 2300, bore: (x, y, z) => Math.min(inCave(x, y, z), -clear(x, y)),
    columns: (x, y, z) => { let m = 9; for (const q of boulders) { const a = x - q.c[0], b = y - q.c[1], c = z - q.c[2]; if (a * a + b * b + c * c > 2.2 * q.r * q.r) continue; let d = -9; for (const [n, r] of q.faces) d = Math.max(d, a * n[0] + b * n[1] + c * n[2] - r); m = Math.min(m, d) } return m < 0.5 ? Math.max(m, z - lid(x, y)) : m },
  }
  /** Tops as measured: a boulder may rise a metre over the rock around it, but hardly at all before the gatehouse, which stays in sight. */
  const tops = H.slice(), gate = (x: number, y: number) => x > -5 && x < 10.5 && y < -5 && y > -14
  const near = (x: number, y: number) => { const i = Math.round((x - RELIEF.x0) / RELIEF.step), j = Math.round((y - RELIEF.y0) / RELIEF.step); let m = -99; for (let q = -5; q <= 5; q++) for (let p = -5; p <= 5; p++) if (i + p >= 0 && j + q >= 0 && i + p < RELIEF.nx && j + q < RELIEF.ny && p * p + q * q < 26) m = Math.max(m, tops[(j + q) * RELIEF.nx + i + p]); return m }
  const lids = new Map<number, number>(), lid = (x: number, y: number) => { const k = Math.round(x * 2) * 1000 + Math.round(y * 2); let v = lids.get(k); if (v === undefined) lids.set(k, (v = gate(x, y) ? at(x, y) + 0.2 : near(x, y) + 0.7)); return v }
  paint(rockMesh(RELIEF, sunk, o), (c, n) => {
    if (inCave(c[0], c[1], c[2]) < 0.35 && c[2] < floor + 4.4) return fine ? cave : rock
    // Painted snow lies on the tops, thinner towards the foot; undersides and the seams between boulders are darker.
    if (n[2] > 0.62 - Math.max(0, c[2] - 14) * 0.05 && c[2] > 12.2) return snow
    return n[2] < -0.12 && fine ? shade : rock
  }, fine ? 30 : 36)
}

// ------------------------------------------------------------------------------------------------- output
// The gate at the end of the guests' bridge, below the cave: stone piers with iron leaves standing open, and the wall that curves off either side.
{
  const g = 6.0, run = (p: [number, number][], h: number) => { for (let i = 0; i + 1 < p.length; i++) {
    const [a, b] = [p[i], p[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
    const q = (w: number, k: number): V3[] => [[a[0] - n[0] * w, a[1] - n[1] * w, k - DATUM], [b[0] - n[0] * w, b[1] - n[1] * w, k - DATUM], [b[0] + n[0] * w, b[1] + n[1] * w, k - DATUM], [a[0] + n[0] * w, a[1] + n[1] * w, k - DATUM]]
    stack(rock, [q(0.22, 4), q(0.22, h - 0.15)], false); stack(cream, [q(0.3, h - 0.15), q(0.3, h)], true, true)
  } }
  run([[12.6, -22.4], [8.8, -22.4]], g + 1.9); run([[17.8, -22.4], [21, -22.4], [23, -20.5], [23, -16]], g + 1.9)
  for (const x of [12.7, 17.7]) {
    const q = (w: number, k: number): V3[] => [[x - w, -22.4 - w, k - DATUM], [x + w, -22.4 - w, k - DATUM], [x + w, -22.4 + w, k - DATUM], [x - w, -22.4 + w, k - DATUM]]
    stack(rock, [q(0.45, 4), q(0.45, g + 2.5)], false); stack(cream, [q(0.5, g + 2.45), q(0.6, g + 2.65), q(0.6, g + 2.8), q(0.2, g + 2.95)], true, true)
    if (fine) {
      const s = Math.sign(15.2 - x), iron = (y0: number, y1: number, z0: number, z1: number) => stack(cave, [[[x + s * 0.5 - 0.03, y0, z0 - DATUM], [x + s * 0.5 + 0.03, y0, z0 - DATUM], [x + s * 0.5 + 0.03, y1, z0 - DATUM], [x + s * 0.5 - 0.03, y1, z0 - DATUM]], [[x + s * 0.5 - 0.03, y0, z1 - DATUM], [x + s * 0.5 + 0.03, y0, z1 - DATUM], [x + s * 0.5 + 0.03, y1, z1 - DATUM], [x + s * 0.5 - 0.03, y1, z1 - DATUM]]], true, true)
      for (let i = 0; i < 8; i++) iron(-22.4 + i * 0.28, -22.34 + i * 0.28, g + 0.2, g + 2.1 + 0.4 * Math.sin((i / 7) * Math.PI))
      iron(-22.4, -20.38, g + 0.3, g + 0.37); iron(-22.4, -20.38, g + 1.9, g + 1.97)
      // The amber lantern on the pier's outer face, under an iron cap on its bracket.
      const l = (w: number, k: number): V3[] => [[x - w, -23.1 - w, k - DATUM], [x + w, -23.1 - w, k - DATUM], [x + w, -23.1 + w, k - DATUM], [x - w, -23.1 + w, k - DATUM]]
      stack(lantern, [l(0.08, g + 1.35), l(0.15, g + 1.8)], true, true); stack(cave, [l(0.19, g + 1.8), l(0.03, g + 2.0)], true, true)
      stack(cave, [[[x - 0.03, -23.13, g + 1.95 - DATUM], [x + 0.03, -23.13, g + 1.95 - DATUM], [x + 0.03, -22.8, g + 1.95 - DATUM], [x - 0.03, -22.8, g + 1.95 - DATUM]], [[x - 0.03, -23.13, g + 2.01 - DATUM], [x + 0.03, -23.13, g + 2.01 - DATUM], [x + 0.03, -22.8, g + 2.01 - DATUM], [x - 0.03, -22.8, g + 2.01 - DATUM]]], true, true)
    }
  }
}

/** After dark the castle is floodlit from the rocks in front (blue in every photo; a map lights it in its own colour). */
const lit = (p: V3, n: V3) => { const h = p[2] + DATUM, front = n[0] * S15 - n[1] * C15; return h < 14.4 ? 0 : (0.45 + 0.4 * Math.max(0, front)) * (n[2] > 0.7 ? 0.4 : 1) }
const all = [
  { part: lilac, material: { ...finish('castle-lilac', 0xb4aebd), floodlight: lit } },
  { part: cream, material: { ...finish('castle-cream', 0xd3c8b1), floodlight: lit } },
  { part: red, material: { ...finish('castle-shingle', 0x8c625c), floodlight: (p: V3, n: V3) => 0.45 * lit(p, n) } },
  { part: teal, material: { ...finish('castle-teal', 0x5c918c), floodlight: (p: V3, n: V3) => 0.45 * lit(p, n) } },
  { part: gold, material: finish('castle-gold', 0xd3a94a, 0.6) },
  { part: pane, material: finish('window', 0x59646e, 0.35) },
  { part: rock, material: finish('boulder', 0xa1968a, 0.95) },
  { part: snow, material: finish('boulder-snow', 0xc6c6c3, 0.95) },
  { part: shade, material: finish('boulder-shade', 0x857a70, 0.95) },
  { part: roof, material: finish('restaurant', 0xc3c4c0) },
  { part: cave, material: finish('cave', 0x4d4844) },
  { part: lantern, material: finish('neon-lantern', 0xd9ac5c, 0.6) },
].filter((m) => m.part.triangles)
const triangles = all.reduce((s, m) => s + m.part.triangles, 0)
const glb = writeGlb("Beast's Castle", all, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', height: 28.08 - DATUM })
const out = new URL(`../models/wdw-beasts-castle${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
if (triangles > (fine ? 40000 : 6500) || glb.length > (fine ? 1.5e6 : 250e3)) throw new Error(`Over budget: ${triangles} triangles, ${glb.length} bytes`)
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes;`, all.map((m) => `${m.material.name} ${m.part.triangles}`).join(', '))
if (!process.argv[2]) await Bun.$`bun ${import.meta.path} detail`
