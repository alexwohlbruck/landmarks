/**
 * Thrive City, San Francisco: the plaza and retail round Chase Center at
 * Mission Bay. The pavilion on the Third Street plaza (a glass rotunda under
 * a white disc, its blue LED ribbon under the disc); the two-storey retail
 * podium round the arena's north and bay sides, its terrace at 8.5 m, the
 * bay-side lobby under the terrace's fascia and the stair down to 16th
 * Street; Che Fico's glass room and pergola on the terrace with its two
 * canopies; the two retail blocks on South Street; the five steel spheres on
 * the Terry A. François Blvd sidewalk. Original procedural geometry, CC0-1.0.
 *   bun generators/sf-thrive-city.ts
 * writes models/sf-thrive-city.glb (low) and models/sf-thrive-city.detail.glb.
 *
 * Built with `sf-chase-center-kit.ts` in the block frame shared with
 * `sf-chase-center` (the arena), `sf-uber-hq-building-3` and
 * `sf-uber-hq-building-4`, and shifted to its own anchor, the pavilion's
 * centre (way/760209335), so it lands where it stood when the block was one
 * model. The podium's inner edge stops just inside the arena's drum and
 * glass, where the arena hides it.
 *
 * Evidence (open sources only):
 * - OSM, fetched 2026-12: the pavilion way/760209335; Che Fico
 *   way/1372789570 with its canopies 1372789557/560 and the stair parts
 *   1372789561/569; the South Street retail blocks 760209330 and 760209329;
 *   760209327, the north-east prow's overhang (building:min_level), which the
 *   podium runs under, so it is listed here and by the arena.
 * - Heights: USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023), DSM minus 3.4 m
 *   (Terry François Blvd, NAVD88): a two-storey podium, top 8.5 m, runs round
 *   the north and east and is not mapped in OSM; the retail blocks 13 m; the
 *   pavilion disc 12-12.7 m.
 * - Photos (Wikimedia Commons): 9yz "Chase Center Thrive City & West Plaza -
 *   May 2025" and "UCSF-Chase Center Station - May 2025 Aerial (1)" (CC BY
 *   4.0); Christopher Michel "Chase Center - Warriors" (CC BY 2.0, aerial
 *   from the SSE); Tony Wasserman "Chase Center - East Side" (CC BY-SA 2.0);
 *   Gregory Varnum "Chase Center - July 2019" 7576, 7729, 7904 (CC BY-SA 4.0).
 * Estimates: the pavilion's ribbon and disc, the podium edge on the bay side
 * (read from lidar alone), the sphere sizes and spacing.
 * Placement: elevation 2.1: the podium's inner edge runs into the arena's
 *   bowl, where Mapterhorn dips about 2.5 m, and the map puts y = 0 at the
 *   lowest ground under the footprint; 2.1 m puts z = 0 back on Terry François
 *   Blvd, on the arena's grade (within 4 cm). Third St and South St are 0.4-1
 *   m higher, so the pavilion's and the retail blocks' feet run into the drawn
 *   ground there, as the real streets are higher.
 * Materials (the kit's): chase-white for the roofs and the disc; window for
 *   the glass; metal for soffits and pergolas; chase-grey for the cladding
 *   and the stair; neon for the LED ribbon.
 * Doubts: the pavilion disc is drawn symmetric (the real one cantilevers
 * further toward Third St); no trees, lawn or kiosks; the ribbon's night
 * glow is a guess.
 */
import type { Part, V3 } from './mesh'
import {
  R, D2R, PODIUM_TOP, NE_TIP, gAt, ring, centroid, newParts, mats, save, prism, flat, offset, column, ringBand, ringCap,
  wallQuad, soffitQuad, edgeNormal, storefront, retailBlock, type Parts, type XY,
} from './sf-chase-center-kit'

/** The pavilion's centre in the block frame: this model's anchor. */
export const ORIGIN: XY = centroid('760209335')
/** See Placement above. */
const ELEVATION = 2.1

export function build(p: Parts, detail: boolean) {
  const { white, glass, bronze, grey, neon } = p
  const roof = white

  // ── the retail podium round the north and bay sides, terrace at 8.5 ──
  {
    const outer: XY[] = [[78, -28.3], [82, -27.6], [82, -6.6], [88.5, -6.6], [88.3, 24], [86.2, 26.5], [83.5, 70.5], [85, 72], [84.5, 100], [80.5, 106], [79, 113.0],
      [15.2, 108.6], [-36.2, 102.6], [-35.6, 95.3], [-34.4, 80.3]]
    const arc: XY[] = []
    // the inner edge, hidden in the arena: 0.4 m behind the bay-side glass,
    // inside the drum's flare (2.5 m out at the terrace's height) round the
    // north, and 10 m in at both ends, where the podium's end edges run in
    // under the rim
    const angles: number[] = []
    for (let a = 122; a >= -20; a -= detail ? 4 : 8) angles.push(a)
    const edge = (i: number, t: number) => i === 0 || i === angles.length - 1 ? -10 : angles[i] > NE_TIP ? 2 : gAt(t, PODIUM_TOP) - 0.4
    angles.forEach((a, i) => { const t = a * D2R, r = R(t) + edge(i, t); arc.push([r * Math.cos(t), r * Math.sin(t)]) })
    const poly = [...outer, ...arc]
    flat(roof, poly, PODIUM_TOP)
    // walls on the street sides only (the arc is inside the drum)
    for (let i = 0; i < outer.length; i++) {
      const a = outer[i], b = i + 1 < outer.length ? outer[i + 1] : arc[0]
      const isEast = a[0] > 86 && b[0] > 86 && a[1] < 25 && b[1] < 25 && a[1] > -7
      if (isEast) {
        // the bay-side lobby: glass under the terrace's fascia
        wallQuad(white, a, b, 6.6, PODIUM_TOP)
        const n = edgeNormal(a, b), ia: XY = [a[0] - n[0] * 1.6, a[1] - n[1] * 1.6], ib: XY = [b[0] - n[0] * 1.6, b[1] - n[1] * 1.6]
        wallQuad(glass, ia, ib, 0, 6.6)
        soffitQuad(bronze, a, b, ia, ib, 6.6)
        if (detail) for (let k = 0; k <= 8; k++) { const u = k / 8; column(grey, [a[0] + (b[0] - a[0]) * u - n[0] * 0.5, a[1] + (b[1] - a[1]) * u - n[1] * 0.5], 0.35, 0, 6.6, 8) }
      } else {
        wallQuad(grey, a, b, 0, PODIUM_TOP)
        const len = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (len > 4) storefront(glass, a, b, 0.4, 5.2)
      }
    }
    // the bay-side stair down to 16th Street (1372789561, 1372789569)
    const steps = detail ? 14 : 5
    for (let k = 0; k < steps; k++) {
      const y0 = -6.6 - (21.1 * k) / steps, y1 = -6.6 - (21.1 * (k + 1)) / steps, z = PODIUM_TOP * (1 - k / steps) - 0.2
      prism(grey, [[82, y1], [89.3, y1], [89.3, y0], [82, y0]], 0, z, roof)
    }
  }

  // the two retail blocks on South Street
  for (const id of ['760209330', '760209329']) retailBlock(p, ring(id), 13, true)

  // Che Fico on the terrace: a glass room under a pergola roof, its canopies
  {
    const g = ring('1372789570')
    prism(glass, offset(g, -1.2), PODIUM_TOP, 12.1, null)
    prism(grey, g, 12.1, 13, roof)
    flat(bronze, g, 12.1, false)
    for (const id of ['1372789557', '1372789560']) { const h = ring(id); prism(grey, h, 11.4, 12, roof); flat(bronze, h, 11.4, false) }
    if (detail) for (const q of offset(g, -0.4)) column(grey, q, 0.18, PODIUM_TOP, 12.1, 6)
  }

  // ── the Thrive City pavilion: a glass rotunda under a white disc ──
  {
    const g = detail ? ring('760209335') : ring('760209335').filter((_, i) => i % 3 === 0)
    const core = offset(g, -4.2)
    prism(glass, core, 0, 11.4, null)
    // the disc: a thin white blade overhanging the glass all round
    prism(white, g, 11.4, 12.0, null)
    prism(white, offset(g, -1.5), 12.0, 12.7, roof, 0.5)
    ringCap(white, offset(g, -1.5), g, 12.0)
    flat(white, g, 11.4, false)
    // the blue LED ribbon round the glass, under the disc
    ringBand(neon, core, 8.6, 10.4, 0.08)
  }

  // the five steel spheres on the bay-side sidewalk (detail only)
  if (detail) for (const [x, y, r] of [[91.6, -13, 2.0], [93.4, -7.2, 2.2], [91.4, -1.4, 1.8], [93.2, 7.6, 2.1], [91.6, 13.4, 1.9]] as [number, number, number][]) sphere(roof, x, y, r)
}

function sphere(part: Part, x: number, y: number, r: number) {
  const nu = 12, nv = 7
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const pt = (ii: number, jj: number): [V3, V3] => {
      const th = (2 * Math.PI * ii) / nu, ph = -Math.PI / 2 + (Math.PI * jj) / nv
      const n: V3 = [Math.cos(ph) * Math.cos(th), Math.cos(ph) * Math.sin(th), Math.sin(ph)]
      return [[x + r * n[0], y + r * n[1], r + r * n[2]], n]
    }
    const [a, na] = pt(i, j), [b, nb] = pt(i + 1, j), [c, nc] = pt(i + 1, j + 1), [d, nd] = pt(i, j + 1)
    if (j > 0) part.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    if (j < nv - 1) part.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
  }
}

if (import.meta.main) {
  const opts = { name: 'Thrive City', origin: ORIGIN, elevation: ELEVATION, height: 13 }
  for (const detail of [false, true]) {
    const p = newParts()
    build(p, detail)
    if (detail) await save('sf-thrive-city.detail.glb', mats(p), { ...opts, maxTris: 40_000, maxBytes: 1_536_000 })
    else await save('sf-thrive-city.glb', mats(p), { ...opts, maxTris: 6500, maxBytes: 250_000 })
  }
}
