/**
 * Theatre of Marcellus (Teatro di Marcello), with the Palazzo Orsini built
 * on top of it, Rome: procedural, CC0-1.0, no textures. One model.
 *   bun generators/rome-theatre-of-marcellus.ts
 *
 * Map frame: x east, y north, z up, metres (bearing 0: the building is a
 * curve). Origin: the centroid of the OSM outline way/86217821 at
 * 12.4797049, 41.8919599. The curved outer wall is an arc of radius 59.3 m
 * about (-34.4, -30.1), fitted to OSM's outer points, running from 0 to 82
 * degrees (east round to north). y = 0 is the lowest ground the map draws.
 *
 * Modelled: the body on OSM's plan; on the curved outer face the two
 * surviving storeys of the travertine arcade, 14 bays (round arches framed
 * by Doric half-columns below and Ionic above, the entablature bands between
 * and over them); above them the Renaissance palace storeys (Peruzzi's
 * Palazzo Savelli, later Orsini) in brown render with three rows of windows
 * and the roof.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: way/86217821 (building=yes, "Teatro di
 *   Marcello", wikidata Q659138). The rest of Palazzo Orsini
 *   (relation/1689647) is a separate OSM building inside the cavea, left to
 *   the map; only the storeys on the arc are drawn.
 * - Published (Wikipedia en/it "Theatre of Marcellus"): the outer wall's two
 *   surviving orders, Doric and Ionic, in travertine (the third, Corinthian,
 *   is lost); the palace built on the ruins in the 16th century.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Rabax63, "Theatre of Marcellus (NO).jpg", CC BY-SA 4.0 (the whole
 *     curve from the north-east: both orders, the palace storeys, the roof);
 *     https://commons.wikimedia.org/wiki/File:Theatre_of_Marcellus_(NO).jpg
 *   2 Daderot, "Theatre of Marcellus - Rome, Italy - DSC00585.jpg", CC0 (the
 *     arcade close: arch proportions, half-columns, entablatures);
 *     https://commons.wikimedia.org/wiki/File:Theatre_of_Marcellus_-_Rome,_Italy_-_DSC00585.jpg
 * - Terrain: Mapterhorn z13 only. Elevation 0.
 *
 * Numbers
 * - From OSM: the plan and the arc.
 * - Measured on photo 1 (bay 6.1 m along the arc): lower order to 10.2 m,
 *   entablature 10.2-12.0, upper order to 19.8, its entablature to 21.0;
 *   the palace to 31.5, the roof ridge 33; arches 3.8 m wide, springing at
 *   6.4 (lower) and 15.9 (upper).
 *
 * Night: the arcade is floodlit; the palace windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, prism, rect, save, type XY } from './dc-wwii-memorial'

const trav = new Part()
const dark = new Part()
const render = new Part()
const win = new Part()
const tile = new Part()

const CX = -34.4, CY = -30.1, R = 59.3, A0 = 0.5, A1 = 82.0
const rad = (d: number) => (d * Math.PI) / 180
const P = (r: number, deg: number, z: number): V3 => [CX + r * Math.cos(rad(deg)), CY + r * Math.sin(rad(deg)), z]
/** A curved panel on the cylinder of radius r, from deg0 to deg1, z0..z1, facing out. */
function band(p: Part, r: number, d0: number, d1: number, z0: number, z1: number, n = 1) {
  for (let i = 0; i < n; i++) {
    const a = d0 + ((d1 - d0) * i) / n, b = d0 + ((d1 - d0) * (i + 1)) / n
    p.quad(P(r, a, z0), P(r, b, z0), P(r, b, z1), P(r, a, z1))
  }
}
/** A curved ring slab between radii r0..r1, deg0..deg1, z0..z1 (outer face, top, bottom, ends). */
function slab(p: Part, r0: number, r1: number, d0: number, d1: number, z0: number, z1: number, n = 12) {
  const ring: XY[] = []
  for (let i = 0; i <= n; i++) { const v = P(r1, d0 + ((d1 - d0) * i) / n, 0); ring.push([v[0], v[1]]) }
  for (let i = n; i >= 0; i--) { const v = P(r0, d0 + ((d1 - d0) * i) / n, 0); ring.push([v[0], v[1]]) }
  extrude(p, ring, z0, z1)
}

const PLAN: XY[] = [[9.8, -27.9], [21.1, -26.1], [23.0, -30.4], [24.9, -30.0], [24.0, -20.8], [22.1, -12.7], [19.4, -5.2], [15.6, 1.9], [9.9, 9.1], [2.7, 15.9], [-3.3, 20.2], [-10.3, 24.2], [-18.1, 27.0], [-26.7, 28.5], [-27.4, 23.3], [-29.6, 12.7], [-25.7, 11.9], [-20.5, 10.3], [-16.2, 8.7], [-11.2, 6.0], [-13.9, 2.2], [-2.7, -5.6], [-8.6, -16.5], [7.6, -23.2], [5.4, -28.6]]
const ORD1 = 10.2, ENT1 = 12.0, ORD2 = 19.8, ENT2 = 21.0, PAL = 31.5

// The body: travertine to the second entablature, render above (set back).
extrude(trav, PLAN, 0, ENT2, undefined, { caps: [false, false] })
const inset = PLAN.map(([x, y]) => {
  const dx = x - CX, dy = y - CY, r = Math.hypot(dx, dy)
  return r > 57 ? [CX + (dx / r) * (r - 0.7), CY + (dy / r) * (r - 0.7)] as XY : [x, y] as XY
})
extrude(render, inset, ENT2, PAL, undefined, { caps: [false, false] })
// Roof: the top as a terracotta lid with a low ridge along the arc.
extrude(tile, inset, PAL, PAL + 0.3, undefined, { caps: [false, true] })
slab(tile, 47, 54, A0 + 3, A1 - 3, PAL + 0.3, PAL + 1.6, 10)

// The arcade on the curved face: arches dark, half-columns and bands.
const BAYS = 14, STEP = (A1 - A0) / BAYS
for (let i = 0; i < BAYS; i++) {
  const mid = A0 + STEP * (i + 0.5), half = (1.9 / R) * (180 / Math.PI)
  for (const [z0, spring] of [[0, 6.4], [ENT1 + 0.6, 15.9]] as [number, number][]) {
    // The arch as a fan of thin curved quads (rectangle + semicircle).
    const r = R + 0.04
    band(dark, r, mid - half, mid + half, z0, spring, 2)
    const n = 6
    for (let k = 0; k < n; k++) {
      const t0 = Math.PI - (Math.PI * k) / n, t1 = Math.PI - (Math.PI * (k + 1)) / n
      const u = (t: number) => mid + half * Math.cos(t), v = (t: number) => spring + 1.9 * Math.sin(t)
      dark.tri(P(r, u(t0), spring), P(r, u(t1), spring), P(r, u(t1), v(t1)))
      dark.tri(P(r, u(t0), spring), P(r, u(t1), v(t1)), P(r, u(t0), v(t0)))
    }
  }
}
for (let i = 0; i <= BAYS; i++) {
  const a = A0 + STEP * i, c = P(R + 0.35, a, 0)
  prism(trav, rect(c[0], c[1], 0.5, 0.4, rad(a) + Math.PI / 2), 0, ORD1, 0)
  prism(trav, rect(c[0], c[1], 0.45, 0.35, rad(a) + Math.PI / 2), ENT1, ORD2, 0)
}
slab(trav, R - 0.3, R + 0.9, A0, A1, ORD1, ENT1, 14)
slab(trav, R - 0.3, R + 0.8, A0, A1, ORD2, ENT2, 14)

// The palace windows: three rows, one per bay.
for (let i = 0; i < BAYS; i++) {
  const mid = A0 + STEP * (i + 0.5), half = (0.65 / R) * (180 / Math.PI)
  for (const z of [22.4, 25.6, 28.8]) band(win, R - 0.7 + 0.04, mid - half, mid + half, z, z + 1.9)
}

const up = (n: V3) => (n[2] > 0.7 ? 0.4 : 1)
const lit = (k: number) => (_p: V3, n: V3) => k * up(n)
console.log({ trav: trav.triangles, dark: dark.triangles, render: render.triangles, win: win.triangles, tile: tile.triangles })
await save('rome-theatre-of-marcellus', 'Theatre of Marcellus', [
  // Colours from photos 1 and 2, pulled to the palette's lightness: the grey
  // weathered travertine, the dark arches, the palace's brown render.
  { part: trav, material: { ...finish('marcellus-travertine', 0xd6ccba), floodlight: lit(1) } },
  { part: dark, material: finish('marcellus-dark', 0x5f554c) },
  { part: render, material: { ...finish('orsini-render', 0xb59a82), floodlight: lit(0.5) } },
  { part: win, material: PALETTE.window },
  { part: tile, material: PALETTE.terracotta },
], { bearing: 0, osm: 'way/86217821' })
